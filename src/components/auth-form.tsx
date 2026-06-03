"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { useUserStore } from "@/store/user-store";

export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const isSignUp = mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const fetchUser = useUserStore((state) => state.fetchUser);
  const clearUser = useUserStore((state) => state.clearUser);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload: Record<string, string> = {
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || ""),
    };

    if (isSignUp) {
      payload.name = String(formData.get("name") || "").trim();
    }

    const schema = isSignUp
      ? z.object({
          name: z.string().min(1, "Full name is required."),
          email: z.string().email("Enter a valid email address."),
          password: z.string().min(8, "Password must be at least 8 characters."),
        })
      : z.object({
          email: z.string().email("Enter a valid email address."),
          password: z.string().min(8, "Password must be at least 8 characters."),
        });

    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`/api/auth/${isSignUp ? "register" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(result?.error || "Invalid credentials. Please try again.");
        return;
      }

      const result = await response.json().catch(() => null);
      const userType = result?.data?.type;
      clearUser();
      await fetchUser({ force: true });
      router.push(userType === "admin" ? "/admin" : "/explore");
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
      {error ? (
        <div
          role="alert"
          className="rounded-[6px] border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] text-rose-700"
        >
          {error}
        </div>
      ) : null}
      {isSignUp ? (
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[color:var(--ink)]">
            Full Name
          </span>
          <span className="mt-2 flex h-[42px] items-center gap-3 rounded-[6px] border border-[color:var(--border)] px-4 text-[13px] text-[color:var(--soft-muted)]">
            <User aria-hidden="true" size={18} />
            <input
              type="text"
              name="name"
              placeholder="Alexander Bennett"
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[color:var(--soft-muted)]"
            />
          </span>
          {fieldErrors.name ? (
            <span className="mt-1 block text-[11px] text-rose-600">{fieldErrors.name}</span>
          ) : null}
        </label>
      ) : null}

      <label className="block">
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[color:var(--ink)]">
          Email Address
        </span>
        <span className="mt-2 flex h-[42px] items-center gap-3 rounded-[6px] border border-[color:var(--border)] px-4 text-[13px] text-[color:var(--soft-muted)]">
          {isSignUp ? <Mail aria-hidden="true" size={18} /> : null}
          <input
            type="email"
            name="email"
            placeholder={isSignUp ? "alexander@agency.com" : "name@company.com"}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[color:var(--soft-muted)]"
          />
        </span>
        {fieldErrors.email ? (
          <span className="mt-1 block text-[11px] text-rose-600">{fieldErrors.email}</span>
        ) : null}
      </label>

      <label className="block">
        <span className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] text-[color:var(--ink)]">
          Password
          {!isSignUp ? (
            <Link href="#" className="text-[color:var(--primary)]">
              Forgot password?
            </Link>
          ) : null}
        </span>
        <span className="mt-2 flex h-[42px] items-center gap-3 rounded-[6px] border border-[color:var(--border)] px-4 text-[13px] text-[color:var(--soft-muted)]">
          {isSignUp ? <Lock aria-hidden="true" size={18} /> : null}
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="••••••••••••"
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[color:var(--soft-muted)]"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((value) => !value)}
            className="text-[color:var(--muted)] transition hover:text-[color:var(--primary)]"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" size={18} />
            ) : (
              <Eye aria-hidden="true" size={18} />
            )}
          </button>
        </span>
        {fieldErrors.password ? (
          <span className="mt-1 block text-[11px] text-rose-600">{fieldErrors.password}</span>
        ) : null}
      </label>

      <label className="flex items-center gap-3 text-[12px] text-[color:var(--muted)]">
        <input
          type="checkbox"
          className="size-4 rounded border border-[color:var(--border)] accent-[color:var(--primary)]"
        />
        {isSignUp ? (
          <span>
            I agree to the{" "}
            <Link href="#" className="font-bold text-[color:var(--primary)]">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="font-bold text-[color:var(--primary)]">
              Privacy Policy
            </Link>
            .
          </span>
        ) : (
          "Remember me for 30 days"
        )}
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-[41px] w-full items-center justify-center gap-2 rounded-[6px] bg-[color:var(--primary-bright)] text-[13px] font-semibold text-white shadow-[0_14px_30px_rgba(16,185,129,0.25)] transition hover:bg-[color:var(--primary-dark)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <span className="size-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Please wait...
          </>
        ) : isSignUp ? (
          "Create Account"
        ) : (
          "Sign In"
        )}
        <ArrowRight aria-hidden="true" size={18} />
      </button>
    </form>
  );
}
