"use client";

import Image from "next/image";
import { signIn } from "next-auth/react";
import { useState } from "react";

export function AuthSocialButtons() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    if (isLoading) {
      return;
    }

    setIsLoading(true);
    await signIn("google", { callbackUrl: "/auth/redirect" });
  };

  return (
    <div className="grid gap-3">
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={isLoading}
        className="flex h-11 items-center justify-center gap-3 rounded-[10px] border border-[color:var(--border)] bg-white text-[13px] font-semibold text-[color:var(--ink)] shadow-sm transition hover:-translate-y-0.5 hover:border-[color:var(--primary)] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span className="grid size-5 place-items-center rounded-full bg-white">
          <Image src="/google-logo.jpg" alt="" width={18} height={18} loading="eager" />
        </span>
        {isLoading ? "Connecting..." : "Continue with Google"}
      </button>
    </div>
  );
}
