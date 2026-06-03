import type { Metadata } from "next";
import { BadgeCheck, CheckCircle2, Star } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare Celeva membership plans for premium celebrity booking access, priority requests, and concierge support.",
};

const plans = [
  {
    name: "Silver",
    price: "$49",
    cta: "Select Silver",
    featured: false,
    items: ["Standard Booking Access", "Community Forum Entry", "Monthly Newsletter"],
  },
  {
    name: "Gold",
    price: "$99",
    cta: "Start Gold Trial",
    featured: true,
    items: ["Priority Booking", "5% Discount on Fees", "Early Event Access", "Dedicated Support"],
  },
  {
    name: "Platinum",
    price: "$249",
    cta: "Go Platinum",
    featured: false,
    items: ["Exclusive Access", "15% Discount on All Fees", "VIP Concierge Service", "Unrestricted Talent Access"],
  },
];

export default function PricingPage() {
  const features = [
    ["Fee discount", "0%", "5%", "15%"],
    ["Exclusive content", "Monthly", "Weekly", "Unlimited"],
    ["Personal concierge", "Add-on", "Standard", "Dedicated"],
    ["Backstage invites", "Limited", "Seasonal", "Priority"],
    ["Booking window", "14 days", "7 days", "48 hours"],
    ["Priority requests", "Basic", "Included", "First access"],
    ["VIP service fees", "Standard", "Reduced", "Lowest"],
  ];

  return (
    <>
      <SiteHeader active="pricing" />
      <main className="bg-[color:var(--background)] pb-20">
        <section className="mx-auto max-w-none px-4 py-[36px] text-center sm:px-6">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.35em] text-[color:var(--primary)]">
            Membership plans
          </p>
          <h1 className="mt-[14px] text-[36px] font-extrabold leading-tight">Elevate Your Experience</h1>
          <p className="mx-auto mt-[14px] max-w-[535px] text-[14px] leading-6 text-[color:var(--muted)]">
            Join our exclusive community and gain direct access to world-class
            talent, bespoke events, and concierge-level service.
          </p>

          <div className="mt-[40px] grid gap-4 text-left lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`relative rounded-[8px] border bg-white p-[24px] ${
                  plan.featured
                    ? "border-emerald-300 shadow-[0_22px_42px_rgba(0,122,82,0.12)]"
                    : "border-[#e2e8e4]"
                }`}
              >
                {plan.featured ? (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--primary)] px-5 py-1 text-[10px] font-extrabold uppercase text-white">
                    Best Value
                  </span>
                ) : null}
                <h2 className="text-[18px] font-bold text-[#555f6f]">
                  {plan.name}
                </h2>
                <p className="mt-1 text-[30px] font-extrabold leading-tight">
                  {plan.price}
                  <span className="text-[12px] font-medium text-[color:var(--muted)]">
                    /month
                  </span>
                </p>
                <ul className="mt-7 space-y-5 text-[13px]">
                  {plan.items.map((item, index) => (
                    <li key={item} className="flex items-center gap-3">
                      {index === 0 && plan.featured ? (
                        <BadgeCheck
                          aria-hidden="true"
                          size={18}
                          className="fill-[color:var(--primary)] text-[color:var(--primary)]"
                        />
                      ) : index === 0 && plan.name === "Platinum" ? (
                        <Star
                          aria-hidden="true"
                          size={18}
                          className="fill-[color:var(--primary)] text-[color:var(--primary)]"
                        />
                      ) : (
                        <CheckCircle2
                          aria-hidden="true"
                          size={18}
                          className="text-[color:var(--primary)]"
                        />
                      )}
                      <span
                        className={
                          index === 0 ? "font-bold text-[color:var(--ink)]" : ""
                        }
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`mt-10 h-9 w-full rounded-[6px] border text-[12px] font-extrabold ${
                    plan.featured
                      ? "border-emerald-600 bg-[color:var(--primary)] text-white hover:bg-emerald-700"
                      : "border-[#b8c4bd] bg-white text-[color:var(--primary)] hover:border-[color:var(--primary)]"
                  }`}
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-none px-4 pb-12 sm:px-6">
          <h2 className="text-center text-[26px] font-extrabold">Compare All Features</h2>
          <div className="mt-9 overflow-hidden rounded-[8px] border border-[#e2e8e4] bg-white">
            <div className="grid grid-cols-4 bg-[color:var(--surface)] text-[12px] font-semibold">
              <div className="p-5">Feature</div>
              <div className="p-5 text-center">Silver</div>
              <div className="p-5 text-center text-[color:var(--primary)]">Gold</div>
              <div className="p-5 text-center">Platinum</div>
            </div>
            {features.map(([feature, silver, gold, platinum]) => (
              <div
                key={feature}
                className="grid grid-cols-4 border-t border-[#edf1ee] text-[13px]"
              >
                <div className="p-5 font-semibold">{feature}</div>
                <div className="p-5 text-center text-[color:var(--muted)]">{silver}</div>
                <div className="p-5 text-center font-semibold text-[color:var(--primary)]">
                  {gold}
                </div>
                <div className="p-5 text-center font-semibold">{platinum}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-[8px] border border-[#e2e8e4] bg-white p-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
              Need a custom solution?
            </p>
            <h2 className="mt-3 text-[28px] font-semibold">
              Build a concierge plan around your event calendar.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-7 text-[color:var(--muted)]">
              For agencies, campus programs, and enterprise campaigns, Celeva
              can create custom booking windows, service fees, and VIP support.
            </p>
            <button className="mt-6 h-11 rounded-[8px] bg-[color:var(--primary)] px-6 text-[13px] font-semibold text-white transition hover:bg-emerald-700">
              Contact Concierge
            </button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
