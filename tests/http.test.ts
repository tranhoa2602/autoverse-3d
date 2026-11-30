import assert from "node:assert/strict";
import { test } from "node:test";
import { clientIp, isAdmin, rateLimit } from "../src/lib/http.ts";

const req = (headers: Record<string, string>) => new Request("http://x/", { headers });

test("isAdmin: exact token only, and refuses when the server token is missing or weak", () => {
  process.env.ADMIN_TOKEN = "a".repeat(32);
  assert.equal(isAdmin(req({ authorization: `Bearer ${"a".repeat(32)}` })), true);
  assert.equal(isAdmin(req({ authorization: `Bearer ${"a".repeat(31)}b` })), false);
  assert.equal(isAdmin(req({ authorization: "Bearer " })), false);
  assert.equal(isAdmin(req({})), false);
  process.env.ADMIN_TOKEN = "short";
  assert.equal(isAdmin(req({ authorization: "Bearer short" })), false);
  delete process.env.ADMIN_TOKEN;
  assert.equal(isAdmin(req({ authorization: "Bearer " })), false);
});

test("clientIp: trusts the proxy-appended last hop, not the client-supplied first one", () => {
  assert.equal(clientIp(req({ "x-forwarded-for": "6.6.6.6, 203.0.113.7" })), "203.0.113.7");
  assert.equal(clientIp(req({ "x-real-ip": "198.51.100.1" })), "198.51.100.1");
});

test("rateLimit: 6th call in the window is blocked; a flood of new keys does not reset live counters", () => {
  for (let i = 0; i < 9_990; i++) rateLimit(`old-${i}`);
  for (let i = 0; i < 5; i++) assert.equal(rateLimit("spammer"), true);
  assert.equal(rateLimit("spammer"), false);
  // Pushing the map past its cap must evict the oldest keys, not wipe the spammer's live counter.
  for (let i = 0; i < 100; i++) rateLimit(`new-${i}`);
  assert.equal(rateLimit("spammer"), false);
});
