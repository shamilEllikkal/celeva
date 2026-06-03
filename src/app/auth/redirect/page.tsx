import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export default async function AuthRedirectPage() {
  const session = await getServerSession(authOptions);
  const userType = session?.user?.type;

  redirect(userType === "admin" ? "/admin" : "/explore");
}
