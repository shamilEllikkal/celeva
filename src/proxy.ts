import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { getSessionFromToken } from "@/lib/auth";

const USER_PATHS = ["/explore", "/talent"];
const ADMIN_PATH = "/admin";

function isUserPath(pathname: string) {
  return USER_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

function isAdminPath(pathname: string) {
  return pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`);
}

async function resolveUserType(request: NextRequest) {
  try {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    if (token?.type === "admin" || token?.type === "user") {
      return token.type;
    }
  } catch {
    // Ignore NextAuth token failures and fall back to custom session.
  }

  const sessionToken = request.cookies.get("celeva_session")?.value;
  if (!sessionToken) {
    return null;
  }

  const session = await getSessionFromToken(sessionToken);
  return session?.user?.type ?? null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!isUserPath(pathname) && !isAdminPath(pathname)) {
    return NextResponse.next();
  }

  const userType = await resolveUserType(request);
  if (!userType) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (isAdminPath(pathname) && userType !== "admin") {
    return NextResponse.redirect(new URL("/explore", request.url));
  }

  if (isUserPath(pathname) && userType === "admin") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/explore/:path*", "/talent/:path*", "/admin/:path*"],
};
