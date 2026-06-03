"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useUserStore } from "@/store/user-store";

type UserInfo = {
  name?: string | null;
  email?: string | null;
  type?: "admin" | "user";
};

type UserMenuProps = {
  variant?: "site" | "admin";
  signInHref?: string;
};

function getInitials(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.split("@")[0] || "";
  if (!source) {
    return "U";
  }

  const parts = source.split(" ").filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function UserMenu({ variant = "site", signInHref = "/sign-in" }: UserMenuProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const isLoading = useUserStore((state) => state.isLoading);
  const setUser = useUserStore((state) => state.setUser);
  const fetchUser = useUserStore((state) => state.fetchUser);
  const clearUser = useUserStore((state) => state.clearUser);
  const [loading, setLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;

    const loadUser = async () => {
      if (session?.user) {
        if (active) {
          setUser({
            name: session.user.name,
            email: session.user.email,
            type: session.user.type,
          });
          setLoading(false);
        }
        return;
      }

      if (user) {
        if (active) {
          setLoading(false);
        }
        return;
      }

      if (isLoading) {
        return;
      }

      await fetchUser();
      if (active) {
        setLoading(false);
      }
    };

    loadUser();

    return () => {
      active = false;
    };
  }, [
    fetchUser,
    isLoading,
    session?.user?.email,
    session?.user?.name,
    session?.user?.type,
    setUser,
    user?.email,
  ]);

  const initials = useMemo(() => getInitials(user?.name, user?.email), [user]);

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore logout errors and still sign out from NextAuth.
    }

    await signOut({ redirect: false });
    clearUser();
    router.push("/");
  };

  if (loading) {
    return (
      <div
        className={
          variant === "admin"
            ? "h-10 w-32 animate-pulse rounded-full bg-slate-100"
            : "h-9 w-28 animate-pulse rounded-full bg-[color:var(--surface)]"
        }
      />
    );
  }

  if (!user) {
    return (
      <Link
        href={signInHref}
        className={
          variant === "admin"
            ? "rounded-lg border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600"
            : "rounded-[14px] bg-[color:var(--primary)] px-5 py-2.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[color:var(--primary-dark)]"
        }
      >
        Sign In
      </Link>
    );
  }

  return (
    <div
      className={
        variant === "admin"
          ? "flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2"
          : "flex items-center gap-3 rounded-full border border-[color:var(--border)] bg-white px-2 py-1.5"
      }
    >
      <div
        className={
          variant === "admin"
            ? "grid size-8 place-items-center rounded-full bg-emerald-100 text-[12px] font-semibold text-emerald-700"
            : "grid size-8 place-items-center rounded-full bg-[color:var(--surface)] text-[11px] font-semibold text-[color:var(--ink)]"
        }
      >
        {initials}
      </div>
      <div className={variant === "admin" ? "hidden text-[12px] leading-4 text-slate-600 sm:block" : "hidden text-[11px] leading-4 text-[color:var(--muted)] md:block"}>
        <p className={variant === "admin" ? "font-semibold text-slate-900" : "font-semibold text-[color:var(--ink)]"}>
          {user.name || user.email}
        </p>
        {user.email ? <p>{user.email}</p> : null}
      </div>
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className={
          variant === "admin"
            ? "grid size-8 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70"
            : "grid size-8 place-items-center rounded-full text-[color:var(--muted)] transition hover:bg-[color:var(--surface)] disabled:cursor-not-allowed disabled:opacity-70"
        }
        aria-label="Log out"
      >
        <LogOut size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
