import { existsSync } from "node:fs";
import path from "node:path";

const PHOTO_EXTS = ["webp", "jpg", "jpeg", "png"] as const;

// User-downloaded local car photos in public/images/cars/<slug>.{webp,jpg,jpeg,png}.
// Automatically takes priority over remote URLs. A "-used" listing never borrows its new twin's photo,
// so the two listings don't look identical; it uses its own file or its own imageUrl.
export function localCarPhoto(slug: string): string | null {
  const dir = path.join(process.cwd(), "public", "images", "cars");
  for (const ext of PHOTO_EXTS) {
    if (existsSync(path.join(dir, `${slug}.${ext}`))) return `/images/cars/${slug}.${ext}`;
  }
  return null;
}

// Card thumbnails rendered from the 3D model (scripts: /dev/thumbs page). Server-only.
export function thumbFor(slug: string): string | null {
  return existsSync(path.join(process.cwd(), "public", "thumbs", `${slug}.webp`)) ? `/thumbs/${slug}.webp` : null;
}
