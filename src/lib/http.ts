import { timingSafeEqual } from "node:crypto";
import { z } from "zod";

export const PUBLIC_CACHE = "public, s-maxage=60, stale-while-revalidate=300";

// BigInt (priceVnd) is not JSON-serializable; VND values stay well under 2^53.
const replacer = (_k: string, v: unknown) => (typeof v === "bigint" ? Number(v) : v);

export function json(data: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  return new Response(JSON.stringify(data, replacer), { ...init, headers });
}

export function fail(status: number, code: string, message: string, details?: unknown) {
  return json({ error: { code, message, details } }, { status });
}

export function invalid(err: z.ZodError) {
  return fail(400, "VALIDATION_ERROR", "Dữ liệu không hợp lệ", z.flattenError(err).fieldErrors);
}

// Reads at most maxBytes of the body (Content-Length can be missing or lie), so a huge upload cannot exhaust memory.
export async function readJson(req: Request, maxBytes = 64_000): Promise<unknown> {
  if (Number(req.headers.get("content-length")) > maxBytes || !req.body) return undefined;
  try {
    const reader = req.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > maxBytes) {
        await reader.cancel();
        return undefined;
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return undefined;
  }
}

const ADMIN_MAX_FAILS = 10; // per IP per 15 minutes; after that even the right token is refused until the window ends
// X-Forwarded-For can be forged when no proxy sits in front, so also cap failures across all IPs.
const ADMIN_MAX_FAILS_ALL = 50;

export function isAdmin(req: Request): boolean {
  const expected = process.env.ADMIN_TOKEN;
  const got = req.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  // Refuse weak/missing config, including the public placeholder from .env.example.
  if (!expected || expected.length < 16 || expected.includes("change-me")) return false;
  const failKey = `admin-fail:${clientIp(req)}`;
  if (isLimited(failKey, ADMIN_MAX_FAILS) || isLimited("admin-fail:all", ADMIN_MAX_FAILS_ALL)) return false; // stop token guessing
  const a = Buffer.from(got);
  const b = Buffer.from(expected);
  const ok = a.length === b.length && timingSafeEqual(a, b);
  if (!ok && got) {
    rateLimit(failKey, ADMIN_MAX_FAILS, 15 * 60_000);
    rateLimit("admin-fail:all", ADMIN_MAX_FAILS_ALL, 15 * 60_000);
  }
  return ok;
}

// The first X-Forwarded-For entry is whatever the client typed; the last one is appended by our
// own proxy (CDN / load balancer). Assumes exactly one proxy in front of the app.
export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || req.headers.get("x-real-ip") || "unknown";
}

// shortcut: per-instance memory, so limit is N×5 with N instances; move to Redis when scaling out.
const MAX_KEYS = 10_000;
const hits = new Map<string, { count: number; resetAt: number }>();
export function rateLimit(key: string, max = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || h.resetAt < now) {
    if (hits.size >= MAX_KEYS) {
      // Bound memory without wiping live counters: drop expired, then oldest (Map keeps insertion order).
      for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k);
      for (const k of hits.keys()) { if (hits.size < MAX_KEYS) break; hits.delete(k); }
    }
    hits.delete(key);
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  return ++h.count <= max;
}

// Reads a rateLimit bucket without counting a hit.
export function isLimited(key: string, max: number): boolean {
  const h = hits.get(key);
  return !!h && h.resetAt >= Date.now() && h.count >= max;
}
