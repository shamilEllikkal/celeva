import { z } from "zod";
import { dbConnect } from "@/lib/mongodb";
import { buildSessionCookie, createPasswordHash, createSessionForUser, sanitizeUser } from "@/lib/auth";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";
import User from "@/models/Users";

const RegisterSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateLimit = checkRateLimit({
      key: `auth:register:${ip}`,
      limit: 3,
      windowMs: 60 * 60 * 1000,
    });

    if (!rateLimit.allowed) {
      return Response.json(
        { error: "Too many sign-up attempts. Please try again later." },
        { status: 429, headers: rateLimitHeaders(rateLimit) }
      );
    }

    const payload = await request.json();
    const parsed = RegisterSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Invalid registration data." }, { status: 400 });
    }

    await dbConnect();

    const existing = await User.findOne({ email: parsed.data.email }).lean();
    if (existing) {
      return Response.json({ error: "Email already registered." }, { status: 409 });
    }

    const passwordHash = await createPasswordHash(parsed.data.password);
    const user = await User.create({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      type: "user",
    });

    const session = await createSessionForUser(user.id);
    return Response.json(
      { data: sanitizeUser(user.toObject()) },
      { status: 201, headers: { "Set-Cookie": buildSessionCookie(session.token, session.expiresAt) } }
    );
  } catch (error) {
    return Response.json({ error: "Failed to register." }, { status: 500 });
  }
}
