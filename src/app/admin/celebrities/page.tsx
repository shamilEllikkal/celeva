import { AdminShell } from "@/components/dashboard/AdminShell";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { FilterBar } from "@/components/forms/FilterBar";
import { CelebrityManager } from "@/components/forms/CelebrityManager";
import { CelebritiesTable } from "@/components/tables/CelebritiesTable";
import { headers } from "next/headers";



export default async function AdminCelebritiesPage() {
  const headerList = await headers();
  const host = headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "http";
  const baseUrl = host ? `${protocol}://${host}` : "";

  const [celebritiesResponse, categoriesResponse] = await Promise.all([
    fetch(`${baseUrl}/api/celebrities`, { cache: "no-store" }),
    fetch(`${baseUrl}/api/categories`, { cache: "no-store" }),
  ]);

  const celebritiesPayload = celebritiesResponse.ok ? await celebritiesResponse.json() : { data: [] };
  const categoriesPayload = categoriesResponse.ok ? await categoriesResponse.json() : { data: [] };
  const categories = Array.isArray(categoriesPayload.data) ? categoriesPayload.data : [];
  const categoryOptions = ["All categories", ...categories];

  return (
    <AdminShell
      title="Celebrity management"
      subtitle="Curate verified talent and maintain availability"
      action={<CelebrityManager categories={categories} />}
    >
      <SectionHeader
        eyebrow="Celebrities"
        title="Talent roster"
        subtitle="Approve, edit, and update celebrity profiles"
      />
      <div className="mt-6 grid gap-6">
        <FilterBar
          placeholder="Search celebrities"
          options={categoryOptions}
        />
        <CelebritiesTable rows={celebritiesPayload.data ?? []} />
      </div>
    </AdminShell>
  );
}
