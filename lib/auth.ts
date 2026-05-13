import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPrisma, hasDatabaseUrl } from "@/lib/prisma";

export const AUTH_COOKIE = "jasterka_session";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "MANAGER" | "KITCHEN" | "DELIVERY";
};

function secretKey() {
  const secret = process.env.NEXTAUTH_SECRET || "local-development-secret-change-me";
  return new TextEncoder().encode(secret);
}

export async function createSession(user: SessionUser) {
  const token = await new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secretKey());

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secretKey());
    return {
      id: String(payload.id),
      name: String(payload.name),
      email: String(payload.email),
      role: payload.role as SessionUser["role"],
    };
  } catch {
    return null;
  }
}

export async function requireUser(roles?: SessionUser["role"][]) {
  const user = await getCurrentUser();
  if (!user || (roles && !roles.includes(user.role))) {
    redirect("/admin/login");
  }
  return user;
}

export async function authenticateUser(email: string, password: string) {
  if (hasDatabaseUrl()) {
    const user = await getPrisma().user.findUnique({ where: { email } });
    if (!user || !user.isActive) return null;
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return null;
    return { id: user.id, name: user.name, email: user.email, role: user.role } satisfies SessionUser;
  }

  const adminEmail = process.env.ADMIN_EMAIL || "admin@jasterka.local";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin12345!";
  if (email === adminEmail && password === adminPassword) {
    return { id: "local-admin", name: "Test admin", email: adminEmail, role: "ADMIN" } satisfies SessionUser;
  }
  return null;
}
