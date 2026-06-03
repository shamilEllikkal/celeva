import type { DefaultSession } from "next-auth";
import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      type?: "admin" | "user";
    } & DefaultSession["user"];
  }

  interface User {
    type?: "admin" | "user";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    type?: "admin" | "user";
  }
}
