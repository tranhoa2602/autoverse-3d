// Car listings seeded by `npm run db:seed`. Every entry is validated against the API schema
// (src/lib/validation.ts) and `make` must exist in ./brands.ts — the seed stops with the slug on error.
//
// 3D models are NOT set here: drop models-raw/<slug>.glb, run `node scripts/optimize-models.mjs <slug>`,
// then reseed — modelUrl and the license credit are attached automatically by slug.
//
// Rules for new entries (see docs/ANTIGRAVITY_BRIEF.md, task A17):
// - slug: <make>-<model>-<year>, lowercase, hyphens only; unique.
// - priceVnd: official list price (giá niêm yết) from `source`; never guessed. Unknown → don't add the car.
// - description: facts from `source` only. `source` is for reviewers and is not stored.
// - imageUrl only for Unsplash photos that clearly show this exact model (with imageCredit).

export type CarSeed = {
  slug: string; make: string; model: string; year: number; priceVnd: number; mileageKm: number;
  bodyType: "SEDAN" | "SUV" | "HATCHBACK" | "PICKUP" | "COUPE" | "MPV";
  fuel: "GASOLINE" | "DIESEL" | "HYBRID" | "ELECTRIC";
  transmission: "AUTOMATIC" | "MANUAL";
  condition: "NEW" | "USED";
  colors: string[]; description?: string; imageUrl?: string; imageCredit?: string;
  modelUrl?: string; modelCredit?: string; source?: string;
};

import { msrpToShowroomPrice } from "../../src/lib/pricing.ts";
import { CAR_IMAGES } from "./car-images.ts";
import { CARS_VN } from "./cars-vn.ts";
import { CARS_3D, MODEL_URL_BY_EXISTING_SLUG } from "./cars-3d.ts";
import modelCredits from "./model-credits.json" with { type: "json" };
import modelLicenses from "./model-licenses.json" with { type: "json" };

const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=75&auto=format&fit=crop`;

// Hand-made demo listings (some used cars, 3D models attached by slug).
const DEMO: CarSeed[] = [
  { slug: "toyota-camry-2024", make: "Toyota", model: "Camry 2.5Q", year: 2024, priceVnd: 1_405_000_000, mileageKm: 0, bodyType: "SEDAN", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "NEW", colors: ["#f5f5f5", "#1c1c1c", "#8a1c1c"] },
  { slug: "vinfast-vf8-2025", make: "VinFast", model: "VF 8 Plus", year: 2025, priceVnd: 1_199_000_000, mileageKm: 0, bodyType: "SUV", fuel: "ELECTRIC", transmission: "AUTOMATIC", condition: "NEW", colors: ["#1f3a93", "#c0c0c0", "#0b0b0b"] },
  { slug: "mazda-cx5-2022", make: "Mazda", model: "CX-5 2.0 Premium", year: 2022, priceVnd: 745_000_000, mileageKm: 32_000, bodyType: "SUV", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "USED", colors: ["#9b111e"],
    imageUrl: unsplash("photo-1743114713466-f12a85992a75"), imageCredit: "Ảnh: Ryan Collins / Unsplash" },
  { slug: "ford-ranger-2023", make: "Ford", model: "Ranger Wildtrak", year: 2023, priceVnd: 865_000_000, mileageKm: 18_500, bodyType: "PICKUP", fuel: "DIESEL", transmission: "AUTOMATIC", condition: "USED", colors: ["#e07b00", "#5a5a5a"],
    imageUrl: unsplash("photo-1574667283463-546e27f71483"), imageCredit: "Ảnh: Obi / Unsplash" },
  { slug: "honda-civic-2024", make: "Honda", model: "Civic RS", year: 2024, priceVnd: 889_000_000, mileageKm: 0, bodyType: "SEDAN", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "NEW", colors: ["#c8102e", "#ffffff", "#2b2b2b"],
    imageUrl: unsplash("photo-1605816988069-b11383b50717"), imageCredit: "Ảnh: R Nolan / Unsplash (minh hoạ, đời 10)" },
  { slug: "kia-carnival-2023", make: "Kia", model: "Carnival 2.2D Signature", year: 2023, priceVnd: 1_389_000_000, mileageKm: 21_000, bodyType: "MPV", fuel: "DIESEL", transmission: "AUTOMATIC", condition: "USED", colors: ["#3b3b3b", "#e8e8e8"] },
  // Demo listings: prices are indicative, not dealer quotes.
  { slug: "lamborghini-revuelto-2024", make: "Lamborghini", model: "Revuelto", year: 2024, priceVnd: 44_000_000_000, mileageKm: 0, bodyType: "COUPE", fuel: "HYBRID", transmission: "AUTOMATIC", condition: "NEW", colors: ["#ff8a00", "#e6e6e6", "#151515", "#2f7d32"],
    description: "Siêu xe hybrid sạc ngoài đầu tiên của Lamborghini: động cơ V12 6.5L kết hợp 3 mô-tơ điện, tổng công suất khoảng 1.000 mã lực, hộp số ly hợp kép 8 cấp, dẫn động 4 bánh. Giá mang tính tham khảo." },
  { slug: "acura-nsx-2019", make: "Acura", model: "NSX", year: 2019, priceVnd: 8_900_000_000, mileageKm: 12_000, bodyType: "COUPE", fuel: "HYBRID", transmission: "AUTOMATIC", condition: "USED", colors: ["#b0121b", "#f2f2f2", "#1a1a1a"],
    description: "Siêu xe hybrid thế hệ 2: V6 3.5L tăng áp kép đặt giữa cùng 3 mô-tơ điện, hộp số ly hợp kép 9 cấp, dẫn động 4 bánh SH-AWD. Xe nhập, đã qua sử dụng. Giá mang tính tham khảo." },
  { slug: "bmw-m3-2022", make: "BMW", model: "M3 Competition", year: 2022, priceVnd: 4_650_000_000, mileageKm: 15_000, bodyType: "SEDAN", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "USED", colors: ["#3a6b35", "#1f4fa3", "#e9e9e9", "#111111"],
    description: "Sedan thể thao G80 với động cơ 6 xi-lanh thẳng hàng 3.0L tăng áp kép S58, hộp số tự động 8 cấp M Steptronic. Đã qua sử dụng. Giá mang tính tham khảo." },
  { slug: "ford-f150-raptor-2021", make: "Ford", model: "F-150 Raptor", year: 2021, priceVnd: 4_200_000_000, mileageKm: 25_000, bodyType: "PICKUP", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "USED", colors: ["#1d4fa0", "#d9d9d9", "#222222"],
    description: "Bán tải hiệu năng cao thế hệ 3: V6 3.5L EcoBoost tăng áp kép, hộp số tự động 10 cấp, dẫn động 4 bánh, giảm xóc Fox cho địa hình. Xe nhập, đã qua sử dụng. Giá mang tính tham khảo." },
  { slug: "land-rover-evoque-2023", make: "Land Rover", model: "Range Rover Evoque", year: 2023, priceVnd: 3_830_000_000, mileageKm: 0, bodyType: "SUV", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "NEW", colors: ["#2b3a4a", "#ececec", "#7a1f1f"],
    description: "SUV cỡ nhỏ hạng sang, động cơ xăng 2.0L tăng áp, hộp số tự động 9 cấp, dẫn động 4 bánh. Giá mang tính tham khảo." },
  { slug: "toyota-hilux-2026", make: "Toyota", model: "Hilux", year: 2026, priceVnd: 999_000_000, mileageKm: 0, bodyType: "PICKUP", fuel: "DIESEL", transmission: "AUTOMATIC", condition: "NEW", colors: ["#e6e6e6", "#b3121b", "#2a2a2a"],
    description: "Bán tải Toyota Hilux thế hệ mới, máy dầu, số tự động. Thông số chi tiết theo phiên bản sẽ được đại lý cập nhật. Giá mang tính tham khảo." },
];

// Full new-car lineup with official list prices (generated, see cars-vn.ts). Where a slug matches a demo
// listing, the price list wins for model/price/specs; the demo keeps its colors and photo.
const demoBySlug = new Map(DEMO.map((c) => [c.slug, c]));
const vnSlugs = new Set(CARS_VN.map((c) => c.slug));
const baseMerged: CarSeed[] = [
  ...DEMO.filter((c) => !vnSlugs.has(c.slug)),
  ...CARS_VN.map((c) => {
    const d = demoBySlug.get(c.slug);
    return d ? { ...c, colors: d.colors, imageUrl: d.imageUrl, imageCredit: d.imageCredit } : c;
  }),
];
const baseSlugs = new Set(baseMerged.map((c) => c.slug));
const merged: CarSeed[] = [
  ...baseMerged.map((c) => {
    const m = MODEL_URL_BY_EXISTING_SLUG[c.slug];
    return m ? { ...c, modelUrl: m.modelUrl, modelCredit: m.modelCredit } : c;
  }),
  ...CARS_3D.filter((c) => !baseSlugs.has(c.slug)),
];
// Photos from car-images.ts win over everything else.
// Prices are converted from base VN MSRP (đã gồm thuế NK, TTĐB, VAT) to showroom rolling price in Vietnam (TP.HCM).
export const ALL_CARS: CarSeed[] = merged.map((c) => {
  const withImg = CAR_IMAGES[c.slug] ? { ...c, ...CAR_IMAGES[c.slug] } : c;
  return { ...withImg, priceVnd: msrpToShowroomPrice(withImg.priceVnd, withImg) };
});

// Currently only publish cars that already have a 3D model ready; non-3D entries stay in cars-vn.ts
// and car-images.ts so they can be re-enabled automatically once their .glb model is added.
const AUTO_MODEL_SLUGS = new Set(Object.keys(modelCredits));
// Most .glb files in public/models are CC BY-NC: a commercial site may only use the CC BY ones listed in
// model-licenses.json, with their author credited. The other listings stay, with their photo and no 3D.
const CC_BY: Record<string, string> = modelLicenses;
export const CARS: CarSeed[] = ALL_CARS.filter((c) => Boolean(c.modelUrl) || AUTO_MODEL_SLUGS.has(c.slug)).map((c) => {
  if (!c.modelUrl) return c;
  const modelCredit = CC_BY[c.modelUrl];
  return { ...c, modelUrl: modelCredit ? c.modelUrl : undefined, modelCredit };
});
