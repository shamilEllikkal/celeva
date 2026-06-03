import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { dbConnect } from "@/lib/mongodb";
import User from "@/models/Users";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/sign-in",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") {
        return true;
      }

      if (!user.email) {
        return false;
      }

      await dbConnect();
      await User.findOneAndUpdate(
        { email: user.email },
        {
          $setOnInsert: {
            name: user.name ?? user.email.split("@")[0],
            email: user.email,
            type: "user",
          },
        },
        { upsert: true }
      );

      return true;
    },
    async jwt({ token }) {
      if (!token.email) {
        return token;
      }

      await dbConnect();
      const dbUser = await User.findOne({ email: token.email }).lean();
      if (dbUser) {
        token.sub = dbUser._id.toString();
        token.name = dbUser.name ?? token.name;
        token.type = dbUser.type;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? session.user.id;
        session.user.type = token.type ?? "user";
      }

      return session;
    },
  },
};
