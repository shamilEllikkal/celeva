type ChartCardProps = {
  title: string;
  description: string;
  data: number[];
};

export function ChartCard({ title, description, data }: ChartCardProps) {
  const max = Math.max(...data, 0);
  const chartData = data.length > 0 ? data : Array.from({ length: 8 }, () => 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[16px] font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-[12px] text-slate-500">{description}</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
          This month
        </span>
      </div>
      <div
        className="mt-6 grid items-end gap-2"
        style={{ gridTemplateColumns: `repeat(${chartData.length}, minmax(0, 1fr))` }}
      >
        {chartData.map((value, index) => (
          <div
            key={`${title}-${index}`}
            className="rounded-full bg-emerald-400/80"
            style={{ height: `${max > 0 ? (value / max) * 120 : 8}px` }}
          />
        ))}
      </div>
    </div>
  );
}
