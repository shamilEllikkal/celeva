import { AdminShell } from "@/components/dashboard/AdminShell";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { SubscriptionsTable } from "@/components/tables/SubscriptionsTable";

const subscriptions = [
  {
    id: "1",
    user: "Aarav Mehta",
    plan: "Platinum",
    status: "Active",
    renewal: "Nov 2, 2026",
    amount: "$249",
  },
  {
    id: "2",
    user: "Nisha Rao",
    plan: "Gold",
    status: "Active",
    renewal: "Oct 18, 2026",
    amount: "$99",
  },
  {
    id: "3",
    user: "Elena Rossi",
    plan: "Silver",
    status: "Inactive",
    renewal: "--",
    amount: "$49",
  },
];

export default function AdminSubscriptionsPage() {
  return (
    <AdminShell title="Subscriptions" subtitle="Track premium plans and renewals">
      <SectionHeader
        eyebrow="Subscriptions"
        title="Subscription overview"
        subtitle="Manage active plans and revenue"
      />
      <div className="mt-6">
        <SubscriptionsTable rows={subscriptions} />
      </div>
    </AdminShell>
  );
}
