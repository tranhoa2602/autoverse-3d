// Pure helpers (no Next.js or DB imports) so node --test can load them.
import { createHash, randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

const KEY_LEN = 64;
const SCRYPT = { N: 16384, r: 8, p: 1 }; // OWASP minimum for scrypt

const scryptAsync = (pw: string, salt: Buffer, opts: ScryptOptions) =>
  new Promise<Buffer>((ok, no) => scrypt(pw, salt, KEY_LEN, opts, (e, k) => (e ? no(e) : ok(k))));

// Stored as scrypt$N$r$p$salt$key so the cost can be raised later without breaking old hashes.
export async function hashPassword(pw: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scryptAsync(pw, salt, SCRYPT);
  return ["scrypt", SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString("base64url"), key.toString("base64url")].join("$");
}

export async function verifyPassword(pw: string, stored: string): Promise<boolean> {
  const [algo, n, r, p, salt, key] = stored.split("$");
  if (algo !== "scrypt" || !salt || !key) return false;
  const want = Buffer.from(key, "base64url");
  const got = await scryptAsync(pw, Buffer.from(salt, "base64url"), { N: +n, r: +r, p: +p });
  return got.length === want.length && timingSafeEqual(got, want);
}

// Checked against when the email is unknown, so "no such account" takes as long as "wrong password".
let dummy: Promise<string> | undefined;
export const dummyHash = () => (dummy ??= hashPassword("dummy-password-for-timing"));

// Cookie-authenticated POSTs must come from our own pages (CSRF). Browsers always send Origin on POST.
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// Only same-site paths, so ?next= cannot bounce people to another site after login.
export function safeNext(next: unknown): string {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/";
}

// --- Sign in with Google (OAuth 2.0 authorization code + PKCE) ---

export const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
export const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";

export function pkcePair() {
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

export function googleAuthUrl(o: { clientId: string; redirectUri: string; state: string; challenge: string }) {
  const p = new URLSearchParams({
    client_id: o.clientId,
    redirect_uri: o.redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state: o.state,
    code_challenge: o.challenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  });
  return `${GOOGLE_AUTH_URL}?${p}`;
}

export type GoogleProfile = { sub: string; email: string; name: string };

// The ID token comes straight from Google's token endpoint over TLS, so per OpenID Connect its signature
// need not be re-checked; the claims still must be for this app, from Google, unexpired, with a verified email.
export function googleProfile(idToken: unknown, clientId: string, nowSec = Date.now() / 1000): GoogleProfile | null {
  if (typeof idToken !== "string") return null;
  let c: Record<string, unknown>;
  try {
    c = JSON.parse(Buffer.from(idToken.split(".")[1] ?? "", "base64url").toString("utf8"));
  } catch {
    return null;
  }
  const issOk = c.iss === "https://accounts.google.com" || c.iss === "accounts.google.com";
  if (!issOk || c.aud !== clientId || typeof c.exp !== "number" || c.exp < nowSec) return null;
  if (typeof c.sub !== "string" || typeof c.email !== "string" || c.email_verified !== true) return null;
  const email = c.email.trim().toLowerCase();
  const name = (typeof c.name === "string" && c.name.trim()) || email.split("@")[0];
  return { sub: c.sub, email, name: name.slice(0, 80) };
}
