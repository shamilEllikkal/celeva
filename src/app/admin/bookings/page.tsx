import { AdminShell } from "@/components/dashboard/AdminShell";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { FilterBar } from "@/components/forms/FilterBar";
import { AdminBookingsTableClient } from "@/components/tables/AdminBookingsTableClient";

export default function AdminBookingsPage() {
  return (
    <AdminShell title="Booking management" subtitle="Approve and track premium requests">
      <SectionHeader
        eyebrow="Bookings"
        title="Booking pipeline"
        subtitle="Monitor approvals, payments, and completion status"
      />
      <div className="mt-6 grid gap-6">
        <FilterBar
          placeholder="Search bookings"
          options={["All statuses", "Pending", "Approved", "Rejected", "Completed"]}
        />
        <AdminBookingsTableClient />
      </div>
    </AdminShell>
  );
}
