import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { NavIndicator } from "@/components/nav-indicator";
import { UserMenu } from "@/components/user-menu";

type SiteHeaderProps = {
  active?: "home" | "categories" | "pricing";
  showSearch?: boolean;
};

export function SiteHeader({ active, showSearch = false }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--border)] bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-none items-center gap-5 px-4 sm:px-5">
        <Link href="/" className="text-[18px] font-bold text-[color:var(--primary)]">
          Celeva
        </Link>

        <NavIndicator active={active} />

        {showSearch ? (
          <label className="hidden h-[42px] w-[185px] items-center gap-3 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 text-[12px] text-[color:var(--soft-muted)] lg:flex">
            <Search aria-hidden="true" size={16} />
            <input
              type="search"
              name="header-search"
              placeholder="Search talent..."
              className="min-w-0 flex-1 bg-transparent text-[12px] text-[color:var(--ink)] outline-none placeholder:text-[color:var(--soft-muted)]"
            />
          </label>
        ) : null}

        <button
          type="button"
          aria-label="Notifications"
          className="ml-auto grid size-9 place-items-center rounded-full text-[color:var(--muted)] transition hover:bg-[color:var(--surface)] md:ml-0"
        >
          <Bell aria-hidden="true" size={16} />
        </button>
        <UserMenu />
      </div>
    </header>
  );
}
