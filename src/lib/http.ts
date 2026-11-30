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

export async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return undefined;
  }
}

export function isAdmin(req: Request): boolean {
  const expected = process.env.ADMIN_TOKEN;
  const got = req.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  if (!expected || expected.length < 16) return false; // refuse weak/missing config
  const a = Buffer.from(got);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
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
