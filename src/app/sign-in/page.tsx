import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to Celeva to manage bookings, saved talent, premium access, and concierge requests.",
};

export default function SignInPage() {
  return <AuthShell mode="signin" />;
}
