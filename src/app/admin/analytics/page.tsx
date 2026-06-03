import { AdminShell } from "@/components/dashboard/AdminShell";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { ChartCard } from "@/components/dashboard/ChartCard";

export default function AdminAnalyticsPage() {
  return (
    <AdminShell title="Analytics" subtitle="Growth and revenue insights">
      <SectionHeader
        eyebrow="Analytics"
        title="Platform performance"
        subtitle="Track growth, revenue, and engagement"
      />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ChartCard
          title="Bookings analytics"
          description="Weekly booking volume"
          data={[12, 22, 18, 26, 34, 30, 28, 38]}
        />
        <ChartCard
          title="Revenue analytics"
          description="Monthly revenue performance"
          data={[20, 35, 40, 32, 45, 50, 58, 62]}
        />
        <ChartCard
          title="User growth"
          description="New users per week"
          data={[15, 20, 18, 24, 28, 26, 30, 34]}
        />
        <ChartCard
          title="Subscription growth"
          description="Active subscriptions trend"
          data={[10, 12, 16, 18, 20, 24, 26, 30]}
        />
      </div>
    </AdminShell>
  );
}
