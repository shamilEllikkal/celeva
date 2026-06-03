"use client";

import { ReactNode } from "react";
import { MotionFadeIn } from "@/components/dashboard/MotionFadeIn";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  icon?: ReactNode;
  delay?: number;
};

export function StatCard({ title, value, change, icon }: StatCardProps) {
  return (
    <MotionFadeIn>
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-[24px] font-semibold text-slate-900">{value}</p>
          <p className="mt-1 text-[12px] text-emerald-600">{change}</p>
        </div>
        {icon ? (
          <div className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
            {icon}
          </div>
        ) : null}
      </div>
    </MotionFadeIn>
  );
}
