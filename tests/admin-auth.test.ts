import assert from "node:assert/strict";
import { test } from "node:test";

process.env.ADMIN_TOKEN = "a-long-random-admin-token-for-tests";
const { isAdmin, readJson } = await import("../src/lib/http.ts");

const req = (token: string, ip: string) =>
  new Request("http://x/api/leads", { headers: { authorization: `Bearer ${token}`, "x-forwarded-for": ip } });

test("isAdmin: right token passes, wrong token fails", () => {
  assert.equal(isAdmin(req(process.env.ADMIN_TOKEN!, "1.1.1.1")), true);
  assert.equal(isAdmin(req("nope", "1.1.1.1")), false);
});

test("isAdmin: 10 wrong guesses lock that IP out, even with the right token; other IPs unaffected", () => {
  for (let i = 0; i < 10; i++) isAdmin(req(`guess-${i}`, "2.2.2.2"));
  assert.equal(isAdmin(req(process.env.ADMIN_TOKEN!, "2.2.2.2")), false);
  assert.equal(isAdmin(req(process.env.ADMIN_TOKEN!, "3.3.3.3")), true);
});

test("isAdmin: rotating forged IPs still hits the global cap", () => {
  for (let i = 0; i < 60; i++) isAdmin(req(`guess-${i}`, `10.0.0.${i}`));
  assert.equal(isAdmin(req(process.env.ADMIN_TOKEN!, "4.4.4.4")), false);
});

test("isAdmin: the public .env.example placeholder token is never accepted", () => {
  const real = process.env.ADMIN_TOKEN;
  process.env.ADMIN_TOKEN = "change-me-to-a-long-random-string";
  assert.equal(isAdmin(req("change-me-to-a-long-random-string", "5.5.5.5")), false);
  process.env.ADMIN_TOKEN = real;
});

test("readJson: refuses bodies over the cap, even without a Content-Length", async () => {
  const big = JSON.stringify({ x: "a".repeat(100_000) });
  const chunked = (s: string) => new Request("http://x", { method: "POST", body: new Blob([s]).stream(), duplex: "half" } as RequestInit);
  assert.equal(await readJson(chunked(big)), undefined);
  assert.deepEqual(await readJson(chunked('{"a":1}')), { a: 1 });
  assert.equal(await readJson(new Request("http://x", { method: "POST", body: big })), undefined);
  assert.equal(await readJson(chunked("not json")), undefined);
});
