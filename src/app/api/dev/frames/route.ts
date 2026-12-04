import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { HERO } from "@/lib/hero";
import { fail, json, readJson } from "@/lib/http";

// Dev-only: saves one frame of the hero intro to public/frames/<slug>/<nn>.webp.
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") return fail(404, "NOT_FOUND", "Not found");
  const body = (await readJson(req, 50_000_000)) as { frame?: unknown; dataUrl?: unknown } | undefined;
  const frame = Number(body?.frame);
  const m = typeof body?.dataUrl === "string" ? body.dataUrl.match(/^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/) : null;
  if (!Number.isInteger(frame) || frame < 0 || frame >= HERO.frames.count || !m) return fail(400, "BAD_REQUEST", "frame + webp dataUrl required");
  const buf = Buffer.from(m[1], "base64");
  if (buf.length > 1_000_000) return fail(413, "TOO_LARGE", "Frame over 1 MB");
  const dir = path.join(process.cwd(), "public", ...HERO.frames.dir.split("/").filter(Boolean));
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, `${String(frame).padStart(2, "0")}.webp`), buf);
  return json({ frame, bytes: buf.length });
}
