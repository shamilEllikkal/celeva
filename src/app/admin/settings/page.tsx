import { AdminShell } from "@/components/dashboard/AdminShell";
import { SectionHeader } from "@/components/dashboard/SectionHeader";

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Settings" subtitle="Manage admin profile and platform">
      <SectionHeader
        eyebrow="Settings"
        title="Admin settings"
        subtitle="Security and platform preferences"
      />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
          <h3 className="text-[16px] font-semibold text-slate-900">Profile</h3>
          <div className="mt-4 grid gap-3">
            <input
              type="text"
              placeholder="Admin name"
              className="h-11 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-700 outline-none"
            />
            <input
              type="email"
              placeholder="admin@celeva.com"
              className="h-11 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-700 outline-none"
            />
          </div>
          <button className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-[12px] font-semibold text-white">
            Save profile
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
          <h3 className="text-[16px] font-semibold text-slate-900">Security</h3>
          <div className="mt-4 grid gap-3">
            <input
              type="password"
              placeholder="New password"
              className="h-11 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-700 outline-none"
            />
            <input
              type="password"
              placeholder="Confirm password"
              className="h-11 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-700 outline-none"
            />
          </div>
          <button className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600">
            Update password
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_24px_rgba(15,23,42,0.05)] lg:col-span-2">
          <h3 className="text-[16px] font-semibold text-slate-900">Platform settings</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Support email"
              className="h-11 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-700 outline-none"
            />
            <input
              type="text"
              placeholder="Default currency"
              className="h-11 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-700 outline-none"
            />
          </div>
          <button className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-[12px] font-semibold text-white">
            Save settings
          </button>
        </div>
      </div>
    </AdminShell>
  );
}
