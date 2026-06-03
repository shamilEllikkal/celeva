import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { getSessionFromRequest, sanitizeUser } from "@/lib/auth";
import { dbConnect } from "@/lib/mongodb";
import User from "@/models/Users";

export async function GET(request: Request) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session) {
      const nextAuthSession = await getServerSession(authOptions);
      const email = nextAuthSession?.user?.email;
      if (!email) {
        return Response.json({ error: "Unauthorized." }, { status: 401 });
      }

      await dbConnect();
      const user = await User.findOne({ email }).lean();
      if (!user) {
        return Response.json({ error: "Unauthorized." }, { status: 401 });
      }

      return Response.json({ data: sanitizeUser(user as Record<string, unknown>) });
    }

    return Response.json({ data: session.user });
  } catch (error) {
    return Response.json({ error: "Failed to load session." }, { status: 500 });
  }
}
