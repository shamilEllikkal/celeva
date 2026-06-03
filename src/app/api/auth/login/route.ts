import { z } from "zod";
import { dbConnect } from "@/lib/mongodb";
import { buildSessionCookie, createSessionForUser, sanitizeUser, verifyPasswordHash } from "@/lib/auth";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";
import User from "@/models/Users";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateLimit = checkRateLimit({
      key: `auth:login:${ip}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!rateLimit.allowed) {
      return Response.json(
        { error: "Too many login attempts. Please try again later." },
        { status: 429, headers: rateLimitHeaders(rateLimit) }
      );
    }

    const payload = await request.json();
    const parsed = LoginSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Invalid login data." }, { status: 400 });
    }

    await dbConnect();

    const user = await User.findOne({ email: parsed.data.email });
    if (!user) {
      return Response.json({ error: "Invalid credentials." }, { status: 401 });
    }

    if (!user.passwordHash) {
      return Response.json({ error: "Use Google sign-in for this account." }, { status: 401 });
    }

    const valid = await verifyPasswordHash(parsed.data.password, user.passwordHash);
    if (!valid) {
      return Response.json({ error: "Invalid credentials." }, { status: 401 });
    }

    const session = await createSessionForUser(user.id);
    return Response.json(
      { data: sanitizeUser(user.toObject()) },
      { headers: { "Set-Cookie": buildSessionCookie(session.token, session.expiresAt) } }
    );
  } catch (error) {
    return Response.json({ error: "Failed to login." }, { status: 500 });
  }
}
