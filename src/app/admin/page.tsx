import { CalendarCheck, CreditCard, Star, Users } from "lucide-react";
import { AdminShell } from "@/components/dashboard/AdminShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ActivityList } from "@/components/dashboard/ActivityList";
import { getAdminOverview } from "@/lib/admin-overview";

const statIcons = [<Users key="users" size={18} />, <Star key="talents" size={18} />, <CalendarCheck key="bookings" size={18} />, <CreditCard key="revenue" size={18} />];
export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const overview = await getAdminOverview();

  return (
    <AdminShell
      title="Dashboard overview"
      subtitle="Real-time platform performance and booking health"
    >
      <div className="grid gap-6 lg:grid-cols-4">
        {overview.stats.map((stat, index) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={statIcons[index]}
          />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <ChartCard
          title="Revenue trend"
          description="Bookings revenue over the last 8 weeks"
          data={overview.revenueTrend}
        />
        <ActivityList items={overview.activities} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ChartCard
          title="Active subscriptions"
          description="Plan distribution by tier"
          data={overview.subscriptionDistribution}
        />
        <ChartCard
          title="Booking velocity"
          description="Requests per day"
          data={overview.bookingVelocity}
        />
      </div>
    </AdminShell>
  );
}
