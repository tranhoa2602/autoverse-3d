import { existsSync } from "node:fs";
import path from "node:path";

const PHOTO_EXTS = ["webp", "jpg", "jpeg", "png"] as const;

// User-downloaded local car photos in public/images/cars/<slug>.{webp,jpg,jpeg,png}.
// Automatically takes priority over remote URLs; "-used" slugs also fall back to the base slug photo.
export function localCarPhoto(slug: string): string | null {
  const dir = path.join(process.cwd(), "public", "images", "cars");
  const candidates = slug.endsWith("-used") ? [slug, slug.slice(0, -5)] : [slug];
  for (const name of candidates) {
    for (const ext of PHOTO_EXTS) {
      if (existsSync(path.join(dir, `${name}.${ext}`))) {
        return `/images/cars/${name}.${ext}`;
      }
    }
  }
  return null;
}

// Card thumbnails rendered from the 3D model (scripts: /dev/thumbs page). Server-only.
export function thumbFor(slug: string): string | null {
  return existsSync(path.join(process.cwd(), "public", "thumbs", `${slug}.webp`)) ? `/thumbs/${slug}.webp` : null;
}
