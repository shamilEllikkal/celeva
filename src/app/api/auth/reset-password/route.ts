import { z } from "zod";
import { createPasswordHash, consumePasswordReset } from "@/lib/auth";

const ResetSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = ResetSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    const passwordHash = await createPasswordHash(parsed.data.password);
    const success = await consumePasswordReset(parsed.data.token, passwordHash);

    if (!success) {
      return Response.json({ error: "Reset token invalid or expired." }, { status: 400 });
    }

    return Response.json({ data: { ok: true } });
  } catch (error) {
    return Response.json({ error: "Failed to reset password." }, { status: 500 });
  }
}
