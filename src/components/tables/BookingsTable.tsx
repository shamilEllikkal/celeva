type BookingRow = {
 _id: string;
  talentSlug: string;
  eventDate: string;
  eventTime: string;
  status: string;
  amount: string; 
};

type BookingsTableProps = {
  rows: BookingRow[];
};

const statusStyles: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-rose-50 text-rose-700",
  Completed: "bg-slate-100 text-slate-600",
};

export function BookingsTable({ rows }: BookingsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
      <table className="w-full text-left text-[13px]">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-[0.18em] text-slate-500">
          <tr>
            <th className="px-5 py-4">Talent</th>
            <th className="px-5 py-4">Client</th>
            <th className="px-5 py-4">Date</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Amount</th>
            <th className="px-5 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id} className="border-t border-slate-100">
              <td className="px-5 py-4 font-semibold text-slate-900">{row.talentSlug}</td>
              <td className="px-5 py-4 text-slate-600">{row.eventTime}</td>
              <td className="px-5 py-4 text-slate-500">{row.eventDate}</td>
              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    statusStyles[row.status] ?? "bg-slate-100 text-slate-600"
                  }`}
                >
                  {row.status}
                </span>
              </td>
              <td className="px-5 py-4 text-slate-700">{row.amount}</td>
              <td className="px-5 py-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <button className="rounded-lg border border-slate-200 px-3 py-1 text-[12px] font-semibold text-emerald-700">
                    Approve
                  </button>
                  <button className="rounded-lg border border-slate-200 px-3 py-1 text-[12px] font-semibold text-rose-600">
                    Reject
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
