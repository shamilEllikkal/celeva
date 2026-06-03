export type UserRow = {
  _id: string;
  name: string;
  email: string;
  type: string;
  updatedAt: string;
};

type UsersTableProps = {
  rows: UserRow[];
};

export function UsersTable({ rows }: UsersTableProps) {


  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
      <table className="w-full text-left text-[13px]">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-[0.18em] text-slate-500">
          <tr>
            <th className="px-5 py-4">User</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Type</th>
            <th className="px-5 py-4">Last active</th>
            <th className="px-5 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id} className="border-t border-slate-100">
              <td className="px-5 py-4">
                <p className="font-semibold text-slate-900">{row.name}</p>
              </td>
              <td className="px-5 py-4 text-slate-600">{row.email}</td>
              <td className="px-5 py-4">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  {row.type === "admin" ? "Admin" : row.type === "user" ? "User" : "Unknown"}
                </span>
              </td>
              <td className="px-5 py-4 text-slate-500">{row.updatedAt}</td>
              <td className="px-5 py-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <button className="rounded-lg border border-slate-200 px-3 py-1 text-[12px] font-semibold text-slate-600">
                    Suspend
                  </button>
                  <button className="rounded-lg border border-slate-200 px-3 py-1 text-[12px] font-semibold text-rose-600">
                    Delete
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
