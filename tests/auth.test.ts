import assert from "node:assert/strict";
import { test } from "node:test";
import { hashPassword, safeNext, sameOrigin, verifyPassword } from "../src/lib/auth-core.ts";
import { loginSchema, registerSchema } from "../src/lib/validation.ts";

test("password: right one verifies, wrong one and junk hashes do not; salts differ", async () => {
  const h = await hashPassword("mật-khẩu-đủ-dài");
  assert.match(h, /^scrypt\$16384\$8\$1\$/);
  assert.equal(await verifyPassword("mật-khẩu-đủ-dài", h), true);
  assert.equal(await verifyPassword("mật-khẩu-sai", h), false);
  assert.notEqual(await hashPassword("mật-khẩu-đủ-dài"), h);
  assert.equal(await verifyPassword("x", "plain-text"), false);
});

test("safeNext: only same-site paths", () => {
  assert.equal(safeNext("/cars?make=BMW"), "/cars?make=BMW");
  for (const bad of ["//evil.com", "/\\evil.com", "https://evil.com", "", undefined, 42]) assert.equal(safeNext(bad), "/");
});

test("sameOrigin: needs an Origin matching the host", () => {
  const r = (h: Record<string, string>) => new Request("http://x/api/auth/login", { method: "POST", headers: h });
  assert.equal(sameOrigin(r({ origin: "http://localhost:3002", host: "localhost:3002" })), true);
  assert.equal(sameOrigin(r({ origin: "https://evil.com", host: "localhost:3002" })), false);
  assert.equal(sameOrigin(r({ host: "localhost:3002" })), false);
  assert.equal(sameOrigin(r({ origin: "null", host: "localhost:3002" })), false);
});

test("register/login schemas: email lower-cased, weak password and bad phone refused", () => {
  const ok = registerSchema.parse({ name: " An Nguyễn ", email: " An@Mail.VN ", phone: "", password: "12345678", consent: "true" });
  assert.equal(ok.email, "an@mail.vn");
  assert.equal(ok.name, "An Nguyễn");
  assert.equal(ok.phone, undefined);
  assert.equal(registerSchema.safeParse({ name: "An", email: "a@b.vn", password: "short" }).success, false);
  assert.equal(registerSchema.safeParse({ name: "An", email: "a@b.vn", phone: "123", password: "12345678" }).success, false);
  assert.equal(registerSchema.safeParse({ name: "An", email: "a@b.vn", password: "12345678" }).success, false, "consent required");
  assert.equal(loginSchema.safeParse({ email: "a@b.vn", password: "x".repeat(129) }).success, false);
});

const { googleAuthUrl, googleProfile, pkcePair } = await import("../src/lib/auth-core.ts");
const { createHash } = await import("node:crypto");
const jwt = (claims: object) => `h.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.s`;
const good = { iss: "https://accounts.google.com", aud: "cid", exp: 2_000_000_000, sub: "123", email: "An@Gmail.com", email_verified: true, name: "An Nguyễn" };

test("google: PKCE challenge is the S256 of the verifier; URL carries state and challenge", () => {
  const { verifier, challenge } = pkcePair();
  assert.equal(challenge, createHash("sha256").update(verifier).digest("base64url"));
  const u = new URL(googleAuthUrl({ clientId: "cid", redirectUri: "http://localhost:3002/api/auth/google/callback", state: "st", challenge }));
  assert.equal(u.searchParams.get("state"), "st");
  assert.equal(u.searchParams.get("code_challenge_method"), "S256");
  assert.equal(u.searchParams.get("scope"), "openid email profile");
});

test("google: ID token accepted only for this app, from Google, unexpired, verified email", () => {
  assert.deepEqual(googleProfile(jwt(good), "cid", 1_000), { sub: "123", email: "an@gmail.com", name: "An Nguyễn" });
  assert.equal(googleProfile(jwt({ ...good, aud: "other" }), "cid", 1_000), null);
  assert.equal(googleProfile(jwt({ ...good, iss: "https://evil.example" }), "cid", 1_000), null);
  assert.equal(googleProfile(jwt({ ...good, exp: 10 }), "cid", 1_000), null);
  assert.equal(googleProfile(jwt({ ...good, email_verified: false }), "cid", 1_000), null);
  assert.equal(googleProfile("not-a-jwt", "cid", 1_000), null);
  assert.equal(googleProfile(undefined, "cid", 1_000), null);
});

test("account schemas: phone optional but valid, new password 8+", async () => {
  const { passwordSchema, profileSchema } = await import("../src/lib/validation.ts");
  assert.equal(profileSchema.parse({ name: " An ", phone: "" }).phone, undefined);
  assert.equal(profileSchema.safeParse({ name: "An", phone: "12" }).success, false);
  assert.equal(passwordSchema.safeParse({ password: "short" }).success, false);
  assert.equal(passwordSchema.parse({ current: "", password: "12345678" }).current, undefined);
});
