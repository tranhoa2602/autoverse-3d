import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// Runtime uploads live outside public/ (Next only serves public files present at build time) and are
// streamed by src/app/uploads/models/[file]/route.ts. In Docker, mount a volume on UPLOAD_DIR.
const defaultUploadDir = process.env.VERCEL ? "/tmp/uploads" : path.join(/* turbopackIgnore: true */ process.cwd(), "uploads");
export const UPLOAD_DIR = process.env.UPLOAD_DIR ? path.resolve(/* turbopackIgnore: true */ process.env.UPLOAD_DIR) : defaultUploadDir;
export const MODEL_MAX_BYTES = 50 * 1024 * 1024;
export const MODEL_FILE = /^[a-z0-9-]+\.glb$/;

// A binary glTF starts with the ASCII magic "glTF" followed by version 2.
export const isGlb = (b: Uint8Array) => b.length >= 12 && b[0] === 0x67 && b[1] === 0x6c && b[2] === 0x54 && b[3] === 0x46 && b[4] === 2;

// Returns the public URL, or an error message for the form. The file name is ours, never the uploader's.
export async function saveModel(file: File, slug: string): Promise<{ url: string } | { error: string }> {
  if (file.size > MODEL_MAX_BYTES) return { error: "File .glb tối đa 50 MB" };
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!isGlb(bytes)) return { error: "File không phải .glb (glTF 2.0 nhị phân)" };
  const name = `${slug.replace(/[^a-z0-9-]/g, "").slice(0, 60)}-${randomBytes(4).toString("hex")}.glb`;
  await mkdir(path.join(UPLOAD_DIR, "models"), { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, "models", name), bytes);
  return { url: `/uploads/models/${name}` };
}
