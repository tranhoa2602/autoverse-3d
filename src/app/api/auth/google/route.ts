import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { googleAuthUrl, googleConfig, googleRedirectUri, OAUTH_COOKIE, pkcePair, safeNext } from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/http";

// Step 1: send the browser to Google's account chooser. state + PKCE verifier wait in a short-lived cookie.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const back = (code: string) => Response.redirect(new URL(`/dang-nhap?error=${code}`, url), 303);
  const cfg = googleConfig();
  if (!cfg) return back("google_config");
  if (!rateLimit(`google:${clientIp(req)}`, 20, 15 * 60_000)) return back("rate");
  const state = randomBytes(16).toString("base64url");
  const { verifier, challenge } = pkcePair();
  (await cookies()).set(OAUTH_COOKIE, JSON.stringify({ state, verifier, next: safeNext(url.searchParams.get("next")) }), {
    httpOnly: true,
    sameSite: "lax", // sent on Google's top-level redirect back to us
    secure: process.env.NODE_ENV === "production",
    path: "/api/auth/google",
    maxAge: 600,
  });
  return Response.redirect(googleAuthUrl({ clientId: cfg.clientId, redirectUri: googleRedirectUri(req), state, challenge }), 303);
}
