import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fail, json, readJson } from "@/lib/http";

// Dev-only: saves a canvas render as public/thumbs/<slug>.webp. Never writes files in production.
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") return fail(404, "NOT_FOUND", "Not found");
  const body = (await readJson(req, 50_000_000)) as { slug?: unknown; dataUrl?: unknown } | undefined;
  const slug = typeof body?.slug === "string" && /^[a-z0-9-]{1,80}$/.test(body.slug) ? body.slug : null;
  const m = typeof body?.dataUrl === "string" ? body.dataUrl.match(/^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/) : null;
  if (!slug || !m) return fail(400, "BAD_REQUEST", "slug + webp dataUrl required");
  const buf = Buffer.from(m[1], "base64");
  if (buf.length > 2_000_000) return fail(413, "TOO_LARGE", "Thumbnail over 2 MB");
  const dir = path.join(process.cwd(), "public", "thumbs");
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, `${slug}.webp`), buf);
  return json({ slug, bytes: buf.length });
}
