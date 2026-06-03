"use client";

import { ReactNode, useState } from "react";
import { AdminSidebar } from "@/components/dashboard/AdminSidebar";
import { AdminTopbar } from "@/components/dashboard/AdminTopbar";

type AdminShellProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
};

export function AdminShell({ title, subtitle, action, children }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64">
        <AdminTopbar
          title={title}
          subtitle={subtitle}
          action={action}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="px-4 pb-12 pt-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
