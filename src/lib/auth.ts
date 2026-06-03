import crypto from "crypto";
import { dbConnect } from "@/lib/mongodb";
import User from "@/models/Users";
import Session from "@/models/Session";
import PasswordReset from "@/models/PasswordReset";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";

const SESSION_COOKIE = "celeva_session";
const SESSION_TTL_DAYS = 7;
const RESET_TOKEN_TTL_MINUTES = 30;

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function createPasswordHash(password: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (error, key) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(key as Buffer);
    });
  });

  return `${salt}:${derivedKey.toString("hex")}`;
}

export async function verifyPasswordHash(password: string, storedHash: string) {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) {
    return false;
  }

  const derivedKey = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (error, buf) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(buf as Buffer);
    });
  });

  return crypto.timingSafeEqual(Buffer.from(key, "hex"), derivedKey);
}

function parseCookies(header: string | null) {
  if (!header) {
    return {} as Record<string, string>;
  }

  return header.split(";").reduce<Record<string, string>>((acc, part) => {
    const [rawKey, ...rest] = part.trim().split("=");
    if (!rawKey) {
      return acc;
    }
    acc[rawKey] = decodeURIComponent(rest.join("="));
    return acc;
  }, {});
}

export function buildSessionCookie(token: string, expiresAt: Date) {
  const maxAge = Math.max(0, Math.floor((expiresAt.getTime() - Date.now()) / 1000));
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
}

export function clearSessionCookie() {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function getSessionTokenFromRequest(request: Request) {
  const authHeader = request.headers.get("authorization") || "";
  if (authHeader.startsWith("Bearer ")) {
    return authHeader.slice("Bearer ".length).trim();
  }

  const cookies = parseCookies(request.headers.get("cookie"));
  return cookies[SESSION_COOKIE] || null;
}

export type SafeUser = {
  _id: string;
  name: string;
  email: string;
  type: "admin" | "user";
  createdAt?: string;
  updatedAt?: string;
};

export function sanitizeUser(user: Record<string, unknown>): SafeUser {
  const safeUser = { ...user } as Record<string, unknown>;
  delete safeUser.passwordHash;
  return safeUser as unknown as SafeUser;
}

export async function createSessionForUser(userId: string) {
  await dbConnect();

  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);

  await Session.create({
    userId,
    tokenHash: hashToken(token),
    expiresAt,
  });

  return { token, expiresAt };
}

export async function getSessionFromRequest(request: Request) {
  const token = getSessionTokenFromRequest(request);
  if (token) {
    await dbConnect();
    const tokenHash = hashToken(token);
    const session = await Session.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    }).lean();

    if (session) {
      const user = await User.findById(session.userId).lean();
      if (user) {
        return { session, user: sanitizeUser(user as Record<string, unknown>) };
      }
    }
  }

  try {
    const nextAuthSession = await getServerSession(authOptions);
    if (nextAuthSession?.user) {
      return {
        session: { 
          userId: nextAuthSession.user.id, 
          expiresAt: new Date() 
        },
        user: {
          _id: nextAuthSession.user.id,
          name: nextAuthSession.user.name ?? "",
          email: nextAuthSession.user.email ?? "",
          type: (nextAuthSession.user.type as "admin" | "user") ?? "user",
        }
      };
    }
  } catch (error) {
    // Ignore NextAuth retrieval errors in non-standard contexts
  }

  return null;
}

export async function getSessionFromToken(token: string) {
  if (!token) {
    return null;
  }

  await dbConnect();

  const tokenHash = hashToken(token);
  const session = await Session.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  }).lean();

  if (!session) {
    return null;
  }

  const user = await User.findById(session.userId).lean();
  if (!user) {
    return null;
  }

  return { session, user: sanitizeUser(user as Record<string, unknown>) };
}

export async function revokeSessionFromRequest(request: Request) {
  const token = getSessionTokenFromRequest(request);
  if (!token) {
    return;
  }

  await dbConnect();
  await Session.deleteOne({ tokenHash: hashToken(token) });
}

export async function createPasswordReset(userId: string) {
  await dbConnect();

  const token = crypto.randomBytes(24).toString("hex");
  const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000);

  await PasswordReset.create({
    userId,
    tokenHash: hashToken(token),
    expiresAt,
  });

  return { token, expiresAt };
}

export async function consumePasswordReset(token: string, nextPasswordHash: string) {
  await dbConnect();

  const reset = await PasswordReset.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
    usedAt: { $exists: false },
  });

  if (!reset) {
    return false;
  }

  await User.findByIdAndUpdate(reset.userId, { passwordHash: nextPasswordHash });
  reset.usedAt = new Date();
  await reset.save();

  await Session.deleteMany({ userId: reset.userId });
  return true;
}
