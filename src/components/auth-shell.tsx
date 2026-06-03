import Image from "next/image";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { AuthSocialButtons } from "@/components/auth-social";

type AuthShellProps = {
  mode: "signin" | "signup";
};

export function AuthShell({ mode }: AuthShellProps) {
  const isSignUp = mode === "signup";

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-slate-950 p-[18px] text-white lg:block">
        <Image
          src={isSignUp ? "/images/theater-phone.png" : "/images/auth-spotlight.png"}
          alt=""
          fill
          priority
          loading="eager"
          sizes="50vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/76 via-black/12 to-black/30" />
        <Link
          href="/"
          className="relative z-10 inline-flex items-center gap-2 text-[18px] font-bold"
        >
          <span className="grid size-6 place-items-center rounded-full bg-[color:var(--primary)] text-xs">
            C
          </span>
          Celeva
        </Link>
        <div className="relative z-10 flex h-full max-w-[420px] flex-col justify-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-300">
            {isSignUp ? "The concierge experience" : "Established 2024"}
          </p>
          <h1 className="text-[36px] font-bold leading-[1.05]">
            {isSignUp ? "Access the extraordinary." : "Enter the Center Stage."}
          </h1>
          <p className="mt-3 text-[14px] font-normal leading-6 text-white">
            {isSignUp
              ? "Join a curated network where high-end talent meets seamless execution."
              : "Connect with the world's most influential talent through our exclusive concierge network."}
          </p>
        </div>
        <div className="absolute bottom-7 left-6 z-10 flex gap-8 text-xs font-semibold uppercase text-white/75">
          <span>Curation</span>
          <span>Security</span>
          <span>Excellence</span>
        </div>
      </section>

      <section className="flex items-center justify-center bg-white px-5 py-16">
        <div className="w-full max-w-[322px]">
          <h2 className="text-[25px] font-bold text-[color:var(--ink)]">
            {isSignUp ? "Create your account" : "Sign In"}
          </h2>
          <p className="mt-1 text-[12px] text-[color:var(--muted)]">
            {isSignUp
              ? "Experience the future of talent management."
              : "Please enter your credentials to access the boutique."}
          </p>

          <AuthForm mode={mode} />

          <div className="my-8 flex items-center gap-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
            <span className="h-px flex-1 bg-[color:var(--border)]" />
            Or continue with
            <span className="h-px flex-1 bg-[color:var(--border)]" />
          </div>
          <AuthSocialButtons />

          <p className="mt-10 text-center text-[12px] text-[color:var(--muted)]">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <Link
              href={isSignUp ? "/sign-in" : "/sign-up"}
              className="font-semibold text-[color:var(--primary)]"
            >
              {isSignUp ? "Sign In" : "Join the Waitlist"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
