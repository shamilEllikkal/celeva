import { dbConnect } from "@/lib/mongodb";
import { getSessionFromRequest } from "@/lib/auth";
import Subscription from "@/models/Subscription";

export async function GET(request: Request) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    await dbConnect();
    const subscription = await Subscription.findOne({ userId: session.user._id }).lean();

    return Response.json({ data: subscription });
  } catch (error) {
    return Response.json({ error: "Failed to load subscription." }, { status: 500 });
  }
}
