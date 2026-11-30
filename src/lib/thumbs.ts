import { existsSync } from "node:fs";
import path from "node:path";

// Card thumbnails rendered from the 3D model (scripts: /dev/thumbs page). Server-only.
export function thumbFor(slug: string): string | null {
  return existsSync(path.join(process.cwd(), "public", "thumbs", `${slug}.webp`)) ? `/thumbs/${slug}.webp` : null;
}
