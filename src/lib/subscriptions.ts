export type SubscriptionPlan = {
  id: string;
  name: string;
  priceMonthly: number;
  description: string;
  features: string[];
};

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "starter",
    name: "Starter",
    priceMonthly: 49,
    description: "Priority booking support and faster response times.",
    features: ["Priority booking review", "Faster response time", "Standard support"],
  },
  {
    id: "studio",
    name: "Studio",
    priceMonthly: 129,
    description: "Premium talent access with concierge support.",
    features: ["Concierge booking", "Premium talent access", "Reduced service fees"],
  },
  {
    id: "premiere",
    name: "Premiere",
    priceMonthly: 299,
    description: "Full access for agencies and enterprise clients.",
    features: ["Dedicated manager", "Enterprise invoicing", "White-glove support"],
  },
];
