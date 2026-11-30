import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const dealer = await db.dealer.upsert({
  where: { slug: "autoverse-hcm" },
  update: {},
  create: { slug: "autoverse-hcm", name: "AutoVerse Sài Gòn", phone: "0901234567", email: "sales@example.com", city: "TP.HCM" },
});

const cars = [
  { slug: "toyota-camry-2024", make: "Toyota", model: "Camry 2.5Q", year: 2024, priceVnd: 1_405_000_000n, mileageKm: 0, bodyType: "SEDAN", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "NEW", colors: ["#f5f5f5", "#1c1c1c", "#8a1c1c"] },
  { slug: "vinfast-vf8-2025", make: "VinFast", model: "VF 8 Plus", year: 2025, priceVnd: 1_199_000_000n, mileageKm: 0, bodyType: "SUV", fuel: "ELECTRIC", transmission: "AUTOMATIC", condition: "NEW", colors: ["#1f3a93", "#c0c0c0", "#0b0b0b"] },
  { slug: "mazda-cx5-2022", make: "Mazda", model: "CX-5 2.0 Premium", year: 2022, priceVnd: 745_000_000n, mileageKm: 32_000, bodyType: "SUV", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "USED", colors: ["#9b111e"] },
  { slug: "ford-ranger-2023", make: "Ford", model: "Ranger Wildtrak", year: 2023, priceVnd: 865_000_000n, mileageKm: 18_500, bodyType: "PICKUP", fuel: "DIESEL", transmission: "AUTOMATIC", condition: "USED", colors: ["#e07b00", "#5a5a5a"] },
  { slug: "honda-civic-2024", make: "Honda", model: "Civic RS", year: 2024, priceVnd: 889_000_000n, mileageKm: 0, bodyType: "SEDAN", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "NEW", colors: ["#c8102e", "#ffffff", "#2b2b2b"] },
  { slug: "kia-carnival-2023", make: "Kia", model: "Carnival 2.2D Signature", year: 2023, priceVnd: 1_389_000_000n, mileageKm: 21_000, bodyType: "MPV", fuel: "DIESEL", transmission: "AUTOMATIC", condition: "USED", colors: ["#3b3b3b", "#e8e8e8"] },
] as const;

// Unsplash License photos (free, commercial use). Only cars with a photo actually showing that model.
const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=75&auto=format&fit=crop`;
const photos: Record<string, { imageUrl: string; imageCredit: string }> = {
  "mazda-cx5-2022": { imageUrl: unsplash("photo-1743114713466-f12a85992a75"), imageCredit: "Ảnh: Ryan Collins / Unsplash" },
  "ford-ranger-2023": { imageUrl: unsplash("photo-1574667283463-546e27f71483"), imageCredit: "Ảnh: Obi / Unsplash" },
  "honda-civic-2024": { imageUrl: unsplash("photo-1605816988069-b11383b50717"), imageCredit: "Ảnh: R Nolan / Unsplash (minh hoạ, đời 10)" },
};

// Sketchfab CC BY 4.0 models, compressed by scripts/optimize-models.mjs (license requires noting changes).
const sf = (title: string, author: string, uid: string) =>
  `“${title}” — ${author}, sketchfab.com/3d-models/${uid}, CC BY 4.0 (đã nén tối ưu)`;
const models: Record<string, { modelUrl: string; modelCredit: string }> = {
  "mazda-cx5-2022": { modelUrl: "/models/mazda-cx5-2022.glb", modelCredit: sf("Mazda CX-5", "tnnv", "0ca0354c7b2a41bbb84c835ff046e8e5") },
  "toyota-camry-2024": { modelUrl: "/models/toyota-camry-2024.glb", modelCredit: sf("Toyota Camry 2020", "ItsDiyor", "236a5a6e2fa6420fbdf641f4800cd544") },
  "honda-civic-2024": { modelUrl: "/models/honda-civic-2024.glb", modelCredit: sf("Honda civic", "Aldios", "ff844e296f214e709c0d0691d031c68b") },
  "kia-carnival-2023": { modelUrl: "/models/kia-carnival-2023.glb", modelCredit: sf("2022 Kia Carnival", "tonielpro520", "d7c438d0d2d64ce092e396fa802d7830") },
  // ford-ranger-2023: Sketchfab upload contains "desirefx.me" asset names (likely re-uploaded paid model) — not used.
};

for (const c of cars) {
  const data = { ...c, imageUrl: null, imageCredit: null, modelUrl: null, modelCredit: null, ...photos[c.slug], ...models[c.slug], colors: [...c.colors], dealerId: dealer.id, status: "PUBLISHED" as const, description: `${c.make} ${c.model} đời ${c.year}, giấy tờ đầy đủ.` };
  await db.car.upsert({ where: { slug: c.slug }, update: data, create: data });
}

console.log(`Seeded ${cars.length} cars for dealer ${dealer.slug}`);
await db.$disconnect();
