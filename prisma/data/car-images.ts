// Photos for listings, keyed by car slug (see docs/ANTIGRAVITY_BRIEF.md, task A18).
// Kept apart from cars-vn.ts because that file is regenerated from the price list.
//
// Every entry needs a credit, and the photo must show THIS model (right generation). Allowed sources:
//   - Unsplash / Pexels (free licence): credit "Ảnh: <tác giả> / Unsplash"
//   - Wikimedia Commons CC BY / CC BY-SA / CC0: credit "Ảnh: <tác giả> / Wikimedia Commons, CC BY-SA 4.0"
// Not allowed: manufacturer press photos, dealer sites, news sites, Google Images.
// `npm test` fails if a slug does not exist or a credit is missing.

export type CarImage = { imageUrl: string; imageCredit: string };

export const CAR_IMAGES: Record<string, CarImage> = {
  // "vinfast-vf-9-2023": { imageUrl: "https://upload.wikimedia.org/…/VinFast_VF9.jpg", imageCredit: "Ảnh: … / Wikimedia Commons, CC BY-SA 4.0" },
};
