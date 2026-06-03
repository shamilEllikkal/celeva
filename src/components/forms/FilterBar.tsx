import { ChevronDown } from "lucide-react";

type FilterBarProps = {
  placeholder?: string;
  options: string[];
};

export function FilterBar({ placeholder, options }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
      <input
        type="search"
        placeholder={placeholder ?? "Search"}
        className="h-11 flex-1 rounded-lg border border-slate-200 px-3 text-[13px] text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
      />
      <div className="relative min-w-[170px]">
        <select className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 px-3 pr-9 text-[13px] font-medium text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100">
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
        />
      </div>
    </div>
  );
}
