import { dbConnect } from "@/lib/mongodb";
import { getSessionFromRequest } from "@/lib/auth";
import Subscription from "@/models/Subscription";

export async function PATCH(request: Request) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    await dbConnect();

    const updated = await Subscription.findOneAndUpdate(
      { userId: session.user._id },
      { status: "cancelled", cancelledAt: new Date() },
      { new: true }
    );

    if (!updated) {
      return Response.json({ error: "Subscription not found." }, { status: 404 });
    }

    return Response.json({ data: updated });
  } catch (error) {
    return Response.json({ error: "Failed to cancel subscription." }, { status: 500 });
  }
}
