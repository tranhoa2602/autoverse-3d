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

for (const c of cars) {
  const data = { ...c, ...photos[c.slug], colors: [...c.colors], dealerId: dealer.id, status: "PUBLISHED" as const, description: `${c.make} ${c.model} đời ${c.year}, giấy tờ đầy đủ.` };
  await db.car.upsert({ where: { slug: c.slug }, update: data, create: data });
}

console.log(`Seeded ${cars.length} cars for dealer ${dealer.slug}`);
await db.$disconnect();
