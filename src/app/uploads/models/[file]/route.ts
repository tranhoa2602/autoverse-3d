import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { MODEL_FILE, UPLOAD_DIR } from "@/lib/uploads";

// Serves .glb files uploaded in /admin. Names are random and never reused, so they cache forever.
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!MODEL_FILE.test(file)) return new Response("Not found", { status: 404 }); // also blocks ../
  const full = path.join(UPLOAD_DIR, "models", file);
  const info = await stat(full).catch(() => null);
  if (!info?.isFile()) return new Response("Not found", { status: 404 });
  return new Response(Readable.toWeb(createReadStream(full)) as ReadableStream, {
    headers: { "Content-Type": "model/gltf-binary", "Content-Length": String(info.size), "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
