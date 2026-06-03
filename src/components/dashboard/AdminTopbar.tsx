"use client";

import { ReactNode } from "react";
import { Menu, Search } from "lucide-react";
import { UserMenu } from "@/components/user-menu";

type AdminTopbarProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  onMenuClick: () => void;
};

export function AdminTopbar({ title, subtitle, action, onMenuClick }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="flex flex-wrap items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenuClick}
          className="grid size-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 lg:hidden"
        >
          <Menu size={18} aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="text-[20px] font-semibold text-slate-900 sm:text-[22px]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-1 text-[12px] text-slate-500">{subtitle}</p>
          ) : null}
        </div>

        <div className="hidden w-[220px] items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-[12px] text-slate-500 md:flex">
          <Search size={14} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search..."
            className="w-full bg-transparent text-[12px] text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>

        {action ? <div className="shrink-0">{action}</div> : null}

        <UserMenu variant="admin" />
      </div>
    </header>
  );
}
