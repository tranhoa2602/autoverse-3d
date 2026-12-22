import { PrismaPg } from "@prisma/adapter-pg";
import { existsSync, readFileSync } from "node:fs";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import { BRANDS } from "./data/brands.ts";
import { CARS } from "./data/cars.ts";
import { validateCarSeeds } from "./data/validate.ts";

// Data lives in prisma/data/*; this file only loads it. Fail before touching the DB if any entry is bad.
const errors = validateCarSeeds(CARS, BRANDS.map(([name]) => name));
if (errors.length) {
  console.error(`prisma/data/cars.ts có ${errors.length} lỗi:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

// Written by scripts/optimize-models.mjs from each GLB's embedded license metadata.
const CREDITS_FILE = "prisma/data/model-credits.json";
const credits: Record<string, string> = existsSync(CREDITS_FILE) ? JSON.parse(readFileSync(CREDITS_FILE, "utf8")) : {};

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
for (const [name, country] of BRANDS) {
  await db.brand.upsert({ where: { name }, update: { country }, create: { slug: slugify(name), name, country } });
}

const dealer = await db.dealer.upsert({
  where: { slug: "autoverse-hcm" },
  update: {},
  create: { slug: "autoverse-hcm", name: "AutoVerse Sài Gòn (đại lý mẫu)", phone: "0000 000 000", email: "sales@example.com", city: "TP.HCM" },
});

let withModel = 0;
for (const { source: _source, ...c } of CARS) {
  // Attach explicit modelUrl (if file exists in public/models/) or auto-attach by slug + credit.
  const hasAutoModel = existsSync(`public/models/${c.slug}.glb`) && !!credits[c.slug];
  const explicitModel = c.modelUrl && existsSync(`public${c.modelUrl}`) ? c.modelUrl : null;
  const resolvedModelUrl = explicitModel ?? (hasAutoModel ? `/models/${c.slug}.glb` : null);
  const resolvedModelCredit = c.modelCredit ?? (hasAutoModel ? credits[c.slug] : null);
  if (resolvedModelUrl) withModel++;
  const data = {
    ...c,
    priceVnd: BigInt(c.priceVnd),
    imageUrl: c.imageUrl ?? null,
    imageCredit: c.imageCredit ?? null,
    modelUrl: resolvedModelUrl,
    modelCredit: resolvedModelCredit,
    description: c.description ?? `${c.make} ${c.model} đời ${c.year}, giấy tờ đầy đủ.`,
    dealerId: dealer.id,
    status: "PUBLISHED" as const,
  };
  await db.car.upsert({ where: { slug: c.slug }, update: data, create: data });
}

// Stale listings of the seed dealer without customer leads are deleted so the DB stays clean;
// any stale listing that already has leads is hidden as DRAFT so leads survive.
const activeSlugs = CARS.map((c) => c.slug);
const deleted = await db.car.deleteMany({
  where: { dealerId: dealer.id, slug: { notIn: activeSlugs }, leads: { none: {} } },
});
const hidden = await db.car.updateMany({
  where: { dealerId: dealer.id, status: "PUBLISHED", slug: { notIn: activeSlugs } },
  data: { status: "DRAFT" },
});

console.log(`Seeded ${BRANDS.length} brands, ${CARS.length} cars (${withModel} with 3D model), removed ${deleted.count} non-3D, unpublished ${hidden.count} stale`);
await db.$disconnect();
