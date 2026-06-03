import { AdminShell } from "@/components/dashboard/AdminShell";
import { SkeletonBlock } from "@/components/dashboard/SkeletonBlock";

export default function AdminLoading() {
  return (
    <AdminShell title="Loading" subtitle="Fetching admin data">
      <div className="grid gap-6 lg:grid-cols-3">
        <SkeletonBlock />
        <SkeletonBlock />
        <SkeletonBlock />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SkeletonBlock lines={6} />
        <SkeletonBlock lines={6} />
      </div>
    </AdminShell>
  );
}
