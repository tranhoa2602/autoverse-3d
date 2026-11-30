import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

// Brands with an official distributor or a meaningful import market in Vietnam (late 2026).
// Name must match Car.make exactly. Edit here, not in the DB, so reseeding keeps them in sync.
const BRANDS: [name: string, country: string][] = [
  ["VinFast", "Việt Nam"],
  ["Toyota", "Nhật Bản"], ["Lexus", "Nhật Bản"], ["Honda", "Nhật Bản"], ["Acura", "Nhật Bản"], ["Mazda", "Nhật Bản"],
  ["Mitsubishi", "Nhật Bản"], ["Nissan", "Nhật Bản"], ["Suzuki", "Nhật Bản"], ["Isuzu", "Nhật Bản"], ["Subaru", "Nhật Bản"],
  ["Hyundai", "Hàn Quốc"], ["Kia", "Hàn Quốc"],
  ["Ford", "Mỹ"], ["Chevrolet", "Mỹ"], ["Jeep", "Mỹ"], ["Tesla", "Mỹ"],
  ["Mercedes-Benz", "Đức"], ["BMW", "Đức"], ["Audi", "Đức"], ["Volkswagen", "Đức"], ["Porsche", "Đức"],
  ["Land Rover", "Anh"], ["Jaguar", "Anh"], ["MINI", "Anh"], ["Bentley", "Anh"], ["Rolls-Royce", "Anh"],
  ["Aston Martin", "Anh"], ["McLaren", "Anh"],
  ["Lamborghini", "Ý"], ["Ferrari", "Ý"], ["Maserati", "Ý"],
  ["Peugeot", "Pháp"],
  ["Volvo", "Thuỵ Điển"],
  ["BYD", "Trung Quốc"], ["MG", "Trung Quốc"], ["Wuling", "Trung Quốc"], ["Haval", "Trung Quốc"], ["Omoda", "Trung Quốc"],
  ["Jaecoo", "Trung Quốc"], ["Lynk & Co", "Trung Quốc"], ["Geely", "Trung Quốc"], ["GAC", "Trung Quốc"],
];
const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
for (const [name, country] of BRANDS) {
  await db.brand.upsert({ where: { name }, update: { country }, create: { slug: slugify(name), name, country } });
}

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
  // Demo listings: prices are indicative, not dealer quotes.
  { slug: "lamborghini-revuelto-2024", make: "Lamborghini", model: "Revuelto", year: 2024, priceVnd: 44_000_000_000n, mileageKm: 0, bodyType: "COUPE", fuel: "HYBRID", transmission: "AUTOMATIC", condition: "NEW", colors: ["#ff8a00", "#e6e6e6", "#151515", "#2f7d32"],
    description: "Siêu xe hybrid sạc ngoài đầu tiên của Lamborghini: động cơ V12 6.5L kết hợp 3 mô-tơ điện, tổng công suất khoảng 1.000 mã lực, hộp số ly hợp kép 8 cấp, dẫn động 4 bánh. Giá mang tính tham khảo." },
  { slug: "acura-nsx-2019", make: "Acura", model: "NSX", year: 2019, priceVnd: 8_900_000_000n, mileageKm: 12_000, bodyType: "COUPE", fuel: "HYBRID", transmission: "AUTOMATIC", condition: "USED", colors: ["#b0121b", "#f2f2f2", "#1a1a1a"],
    description: "Siêu xe hybrid thế hệ 2: V6 3.5L tăng áp kép đặt giữa cùng 3 mô-tơ điện, hộp số ly hợp kép 9 cấp, dẫn động 4 bánh SH-AWD. Xe nhập, đã qua sử dụng. Giá mang tính tham khảo." },
  { slug: "bmw-m3-2022", make: "BMW", model: "M3 Competition", year: 2022, priceVnd: 4_650_000_000n, mileageKm: 15_000, bodyType: "SEDAN", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "USED", colors: ["#3a6b35", "#1f4fa3", "#e9e9e9", "#111111"],
    description: "Sedan thể thao G80 với động cơ 6 xi-lanh thẳng hàng 3.0L tăng áp kép S58, hộp số tự động 8 cấp M Steptronic. Đã qua sử dụng. Giá mang tính tham khảo." },
  { slug: "ford-f150-raptor-2021", make: "Ford", model: "F-150 Raptor", year: 2021, priceVnd: 4_200_000_000n, mileageKm: 25_000, bodyType: "PICKUP", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "USED", colors: ["#1d4fa0", "#d9d9d9", "#222222"],
    description: "Bán tải hiệu năng cao thế hệ 3: V6 3.5L EcoBoost tăng áp kép, hộp số tự động 10 cấp, dẫn động 4 bánh, giảm xóc Fox cho địa hình. Xe nhập, đã qua sử dụng. Giá mang tính tham khảo." },
  { slug: "land-rover-evoque-2023", make: "Land Rover", model: "Range Rover Evoque", year: 2023, priceVnd: 3_830_000_000n, mileageKm: 0, bodyType: "SUV", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "NEW", colors: ["#2b3a4a", "#ececec", "#7a1f1f"],
    description: "SUV cỡ nhỏ hạng sang, động cơ xăng 2.0L tăng áp, hộp số tự động 9 cấp, dẫn động 4 bánh. Giá mang tính tham khảo." },
  { slug: "toyota-hilux-2026", make: "Toyota", model: "Hilux", year: 2026, priceVnd: 999_000_000n, mileageKm: 0, bodyType: "PICKUP", fuel: "DIESEL", transmission: "AUTOMATIC", condition: "NEW", colors: ["#e6e6e6", "#b3121b", "#2a2a2a"],
    description: "Bán tải Toyota Hilux thế hệ mới, máy dầu, số tự động. Thông số chi tiết theo phiên bản sẽ được đại lý cập nhật. Giá mang tính tham khảo." },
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
  "lamborghini-revuelto-2024": { modelUrl: "/models/lamborghini-revuelto-2024.glb", modelCredit: sf("Free Lamborghini Revuelto", "ALIEEEN", "cf52245eb68f48daa909c7ad2a8deaa3") },
  "acura-nsx-2019": { modelUrl: "/models/acura-nsx-2019.glb", modelCredit: sf("Acura NSX", "Nieve5677", "ac10de1a71c54499b339f0927a174d72") },
  "bmw-m3-2022": { modelUrl: "/models/bmw-m3-2022.glb", modelCredit: sf("BMW M3 G80", "Nieve5677", "f505ef3d13a249989dae2100c6ded5d4") },
  "ford-f150-raptor-2021": { modelUrl: "/models/ford-f150-raptor-2021.glb", modelCredit: sf("Ford F150 Raptor", "Nieve5677", "dafa3347ed894b79af1898b7e4749c17") },
  "land-rover-evoque-2023": { modelUrl: "/models/land-rover-evoque-2023.glb", modelCredit: sf("2023 Land Rover Range Rover Evoque", "twr422", "f9997207d55d4f5eb9d02240986bd07f") },
  "toyota-hilux-2026": { modelUrl: "/models/toyota-hilux-2026.glb", modelCredit: sf("TOYOTA HILUX 2026", "GARAGISTA", "61916ef235504a2c8945ed1c2bf8c12b") },
};

for (const c of cars) {
  const data = { ...c, imageUrl: null, imageCredit: null, modelUrl: null, modelCredit: null, ...photos[c.slug], ...models[c.slug], colors: [...c.colors], dealerId: dealer.id, status: "PUBLISHED" as const, description: "description" in c ? c.description : `${c.make} ${c.model} đời ${c.year}, giấy tờ đầy đủ.` };
  await db.car.upsert({ where: { slug: c.slug }, update: data, create: data });
}

console.log(`Seeded ${cars.length} cars for dealer ${dealer.slug}`);
await db.$disconnect();
