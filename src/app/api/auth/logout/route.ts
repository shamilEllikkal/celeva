import { clearSessionCookie, revokeSessionFromRequest } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    await revokeSessionFromRequest(request);
    return Response.json(
      { data: { ok: true } },
      { headers: { "Set-Cookie": clearSessionCookie() } }
    );
  } catch (error) {
    return Response.json({ error: "Failed to logout." }, { status: 500 });
  }
}
