import { AdminShell } from "@/components/dashboard/AdminShell";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { FilterBar } from "@/components/forms/FilterBar";
import { UsersTable, type UserRow } from "@/components/tables/UsersTable";
import { headers } from "next/headers";

type UsersResponse = {
  data: UserRow[];
};



export default async function AdminUsersPage() {
  const headerList = await headers();
  const host = headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "http";
  const baseUrl = host ? `${protocol}://${host}` : "";

  const res = await fetch(`${baseUrl}/api/users`, { cache: "no-store" });
  let users: UsersResponse = { data: [] };

  if (res.ok) {
    users = (await res.json()) as UsersResponse;
  } else {
    const errorText = await res.text();
    console.error("Users fetch failed:", res.status, errorText);
  }

  return (
    <AdminShell title="User management" subtitle="Track user activity and control access">
      <SectionHeader
        eyebrow="Users"
        title="User directory"
        subtitle="Search, filter, and manage platform access"
      />
      <div className="mt-6 grid gap-6">
        <FilterBar placeholder="Sedarch users" options={["All roles", "User", "Admin"]} />
        <UsersTable rows={users.data} />
      </div>
    </AdminShell>
  );
}
