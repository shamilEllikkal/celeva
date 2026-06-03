type ActivityItem = {
  title: string;
  detail: string;
  time: string;
};

type ActivityListProps = {
  items: ActivityItem[];
};

export function ActivityList({ items }: ActivityListProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
      <h3 className="text-[16px] font-semibold text-slate-900">Recent Activity</h3>
      <div className="mt-4 grid gap-3">
        {items.map((item, index) => (
          <div
            key={`${item.title}-${item.detail}-${item.time}-${index}`}
            className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-[12px] text-slate-500">{item.detail}</p>
              </div>
              <span className="text-[11px] text-slate-400">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
