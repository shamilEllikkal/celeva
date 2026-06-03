type SubscriptionRow = {
  id: string;
  user: string;
  plan: string;
  status: string;
  renewal: string;
  amount: string;
};

type SubscriptionsTableProps = {
  rows: SubscriptionRow[];
};

export function SubscriptionsTable({ rows }: SubscriptionsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
      <table className="w-full text-left text-[13px]">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-[0.18em] text-slate-500">
          <tr>
            <th className="px-5 py-4">User</th>
            <th className="px-5 py-4">Plan</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Renewal</th>
            <th className="px-5 py-4">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-slate-100">
              <td className="px-5 py-4 font-semibold text-slate-900">{row.user}</td>
              <td className="px-5 py-4 text-slate-600">{row.plan}</td>
              <td className="px-5 py-4">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  {row.status}
                </span>
              </td>
              <td className="px-5 py-4 text-slate-500">{row.renewal}</td>
              <td className="px-5 py-4 text-slate-700">{row.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
