import { z } from "zod";
import { dbConnect } from "@/lib/mongodb";
import { createPasswordReset } from "@/lib/auth";
import User from "@/models/Users";

const ForgotSchema = z.object({
  email: z.string().email(),
});

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = ForgotSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    await dbConnect();

    const user = await User.findOne({ email: parsed.data.email }).lean();
    if (!user) {
      return Response.json({ data: { ok: true } });
    }

    const reset = await createPasswordReset(user._id.toString());
    const response: Record<string, unknown> = { ok: true };
    if (process.env.NODE_ENV !== "production") {
      response.resetToken = reset.token;
      response.expiresAt = reset.expiresAt;
    }

    return Response.json({ data: response });
  } catch (error) {
    return Response.json({ error: "Failed to start reset." }, { status: 500 });
  }
}
