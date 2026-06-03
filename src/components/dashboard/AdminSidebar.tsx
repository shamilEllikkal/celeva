"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarCheck,
  CreditCard,
  LayoutDashboard,
  LineChart,
  Settings,
  Star,
  Users,
  X,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/celebrities", label: "Celebrities", icon: Star },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
  { href: "/admin/analytics", label: "Analytics", icon: LineChart },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

type AdminSidebarProps = {
  open: boolean;
  onClose: () => void;
};

export function AdminSidebar({ open, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-[color:var(--border)] bg-white px-6 py-6 text-[color:var(--ink)] lg:flex">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-[18px] font-semibold text-[color:var(--ink)]">
            Celeva Admin
          </Link>
        </div>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                  isActive
                    ? "bg-emerald-50 text-[color:var(--primary)]"
                    : "text-[color:var(--muted)] hover:bg-[color:var(--surface)] hover:text-[color:var(--ink)]"
                }`}
              >
                <item.icon size={16} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-xs text-[color:var(--muted)]">
          <p className="font-semibold text-[color:var(--ink)]">Premium Concierge</p>
          <p className="mt-2 leading-5">
            Keep bookings flowing by responding to requests within 24 hours.
          </p>
        </div>
      </aside>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-black/30 lg:hidden"
          onClick={onClose}
        >
          <aside
            className="h-full w-72 border-r border-[color:var(--border)] bg-white px-6 py-6 text-[color:var(--ink)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <Link href="/" className="text-[18px] font-semibold text-[color:var(--ink)]">
                Celeva Admin
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="grid size-9 place-items-center rounded-full text-[color:var(--muted)] hover:bg-[color:var(--surface)]"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <nav className="mt-8 flex flex-1 flex-col gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                      isActive
                        ? "bg-emerald-50 text-[color:var(--primary)]"
                        : "text-[color:var(--muted)] hover:bg-[color:var(--surface)] hover:text-[color:var(--ink)]"
                    }`}
                  >
                    <item.icon size={16} aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      ) : null}
    </>
  );
}
