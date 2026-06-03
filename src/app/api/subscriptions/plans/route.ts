import { SUBSCRIPTION_PLANS } from "@/lib/subscriptions";

export async function GET() {
  return Response.json({ data: SUBSCRIPTION_PLANS });
}
