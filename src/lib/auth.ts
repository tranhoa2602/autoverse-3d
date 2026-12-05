import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { cache } from "react";
import { db } from "./db";
import type { Role } from "./validation";

export { dummyHash, GOOGLE_TOKEN_URL, googleAuthUrl, googleProfile, hashPassword, pkcePair, safeNext, sameOrigin, verifyPassword } from "./auth-core";

export const SESSION_COOKIE = "av_session";
const SESSION_DAYS = 30;
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export async function startSession(customerId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await db.session.create({ data: { id: sha256(token), customerId, expiresAt } });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.session.deleteMany({ where: { id: sha256(token) } });
  jar.delete(SESSION_COOKIE);
}

// After a password change: keep this browser signed in, sign out every other device.
export async function endOtherSessions(customerId: string) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  await db.session.deleteMany({ where: { customerId, ...(token ? { id: { not: sha256(token) } } : {}) } });
}

export type CurrentCustomer = { id: string; name: string; email: string; phone: string | null; role: Role };

// One lookup per request, however many components ask.
export const currentCustomer = cache(async (): Promise<CurrentCustomer | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  try {
    const s = await db.session.findUnique({
      where: { id: sha256(token) },
      select: { expiresAt: true, customer: { select: { id: true, name: true, email: true, phone: true, role: true } } },
    });
    return s && s.expiresAt > new Date() ? s.customer : null;
  } catch (err) {
    // The header calls this on every page: a DB hiccup shows "logged out" instead of an error page.
    console.error(JSON.stringify({ level: "error", msg: "session_lookup_failed", err: String(err) }));
    return null;
  }
});

// Google sign-in is on only when both keys are set (Google Cloud Console > Credentials > OAuth client ID).
export function googleConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}

// Must match an "Authorized redirect URI" in the Google client exactly. APP_URL pins it behind a proxy.
export const googleRedirectUri = (req: Request) =>
  `${(process.env.APP_URL?.trim() || new URL(req.url).origin).replace(/\/$/, "")}/api/auth/google/callback`;
export const OAUTH_COOKIE = "av_oauth";
