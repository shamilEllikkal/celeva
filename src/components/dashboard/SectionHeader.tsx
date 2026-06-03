import { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
};

export function SectionHeader({ eyebrow, title, subtitle, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-600">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-[22px] font-semibold text-slate-900 sm:text-[24px]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 text-[13px] text-slate-500">{subtitle}</p>
        ) : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
