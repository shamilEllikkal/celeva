import { AdminShell } from "@/components/dashboard/AdminShell";
import { SectionHeader } from "@/components/dashboard/SectionHeader";

const notifications = [
  {
    title: "Booking approval needed",
    detail: "Julianne Sterling - Corporate keynote",
    time: "2 minutes ago",
  },
  {
    title: "New celebrity verification",
    detail: "Amara K. requested verification",
    time: "30 minutes ago",
  },
  {
    title: "Subscription renewed",
    detail: "Gold plan renewed by Nisha Rao",
    time: "1 hour ago",
  },
];

export default function AdminNotificationsPage() {
  return (
    <AdminShell title="Notifications" subtitle="Latest alerts and approvals">
      <SectionHeader
        eyebrow="Notifications"
        title="Admin alerts"
        subtitle="Stay on top of approvals and booking changes"
      />
      <div className="mt-6 grid gap-4">
        {notifications.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[14px] font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-1 text-[12px] text-slate-500">{item.detail}</p>
              </div>
              <span className="text-[11px] text-slate-400">{item.time}</span>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
