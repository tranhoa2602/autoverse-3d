import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { GOOGLE_TOKEN_URL, googleConfig, googleProfile, googleRedirectUri, OAUTH_COOKIE, safeNext, startSession } from "@/lib/auth";
import { db } from "@/lib/db";

const sameString = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

// Step 2: Google sends the browser back with ?code&state. Check state, swap the code for an ID token,
// then sign in the matching customer (by Google id, else by verified email) or create one.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const fail = (code = "google") => Response.redirect(new URL(`/dang-nhap?error=${code}`, url), 303);
  const jar = await cookies();
  const raw = jar.get(OAUTH_COOKIE)?.value;
  jar.delete({ name: OAUTH_COOKIE, path: "/api/auth/google" }); // one use only
  const cfg = googleConfig();
  if (!cfg) return fail("google_config");
  if (url.searchParams.get("error")) return fail("google_cancel"); // user closed the chooser or denied
  let saved: { state?: unknown; verifier?: unknown; next?: unknown };
  try {
    saved = JSON.parse(raw ?? "");
  } catch {
    return fail();
  }
  const state = url.searchParams.get("state") ?? "";
  const code = url.searchParams.get("code");
  if (typeof saved.state !== "string" || typeof saved.verifier !== "string" || !code || !sameString(state, saved.state)) return fail();

  try {
    const res = await fetch(GOOGLE_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        redirect_uri: googleRedirectUri(req),
        grant_type: "authorization_code",
        code_verifier: saved.verifier,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return fail();
    const profile = googleProfile((await res.json()).id_token, cfg.clientId);
    if (!profile) return fail();

    const select = { id: true } as const;
    const customer =
      (await db.customer.findUnique({ where: { googleId: profile.sub }, select })) ??
      // Google verified this email, so it is safe to attach Google to an existing password account.
      (await db.customer.update({ where: { email: profile.email }, data: { googleId: profile.sub }, select }).catch(() => null)) ??
      (await db.customer.create({ data: { email: profile.email, name: profile.name, googleId: profile.sub }, select }));
    await startSession(customer.id);
    return Response.redirect(new URL(safeNext(saved.next), url), 303);
  } catch (err) {
    console.error(JSON.stringify({ level: "error", msg: "google_login_failed", err: String(err) }));
    return fail();
  }
}
