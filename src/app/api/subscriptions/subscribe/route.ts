import { z } from "zod";
import { dbConnect } from "@/lib/mongodb";
import { getSessionFromRequest } from "@/lib/auth";
import { SUBSCRIPTION_PLANS } from "@/lib/subscriptions";
import Subscription from "@/models/Subscription";

const SubscribeSchema = z.object({
  planId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    const payload = await request.json();
    const parsed = SubscribeSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Invalid subscription request." }, { status: 400 });
    }

    const plan = SUBSCRIPTION_PLANS.find((item) => item.id === parsed.data.planId);
    if (!plan) {
      return Response.json({ error: "Unknown subscription plan." }, { status: 400 });
    }

    await dbConnect();

    const subscription = await Subscription.findOneAndUpdate(
      { userId: session.user._id },
      { planId: plan.id, status: "active", startedAt: new Date(), cancelledAt: null },
      { upsert: true, new: true }
    );

    return Response.json({ data: subscription });
  } catch (error) {
    return Response.json({ error: "Failed to subscribe." }, { status: 500 });
  }
}
