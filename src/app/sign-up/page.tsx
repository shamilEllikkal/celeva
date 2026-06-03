import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Create a Celeva account to join the premium talent booking concierge network.",
};

export default function SignUpPage() {
  return <AuthShell mode="signup" />;
}
