"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

type NavKey = "home" | "categories" | "pricing";

type NavItem = {
  label: string;
  href: string;
  key: NavKey;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Categories", href: "/explore", key: "categories" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
];

const positions: Record<NavKey, string> = {
  home: "translateX(0px)",
  categories: "translateX(96px)",
  pricing: "translateX(192px)",
};

export function NavIndicator({ active }: { active?: NavKey }) {
  const pathname = usePathname();
  const resolved = useMemo<NavKey>(() => {
    if (active) {
      return active;
    }

    if (pathname === "/pricing") {
      return "pricing";
    }

    if (pathname === "/explore") {
      return "categories";
    }

    if (pathname === "/") {
      return "home";
    }

    return "home";
  }, [active, pathname]);

  const [clicked, setClicked] = useState<NavKey | null>(null);
  const selected = clicked ?? resolved;

  return (
    <nav className="relative mx-auto hidden h-[64px] w-[288px] shrink-0 items-center md:grid md:grid-cols-3">
      <span
        aria-hidden="true"
        className="absolute bottom-[9px] left-[12px] h-0.5 w-[72px] rounded-full bg-[color:var(--primary)] transition-transform duration-300 ease-out"
        style={{ transform: positions[selected] }}
      />
      {navItems.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          onClick={() => setClicked(item.key)}
          className={`grid h-full w-24 place-items-center text-[12px] font-normal transition ${
            selected === item.key
              ? "text-[color:var(--primary)]"
              : "text-[color:var(--muted)] hover:text-[color:var(--primary)]"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
