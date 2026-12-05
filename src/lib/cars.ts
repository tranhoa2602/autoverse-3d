import type { Prisma } from "@/generated/prisma/client";
import { db } from "./db";
import { mergeBrandCounts } from "./catalog";
import { LABELS } from "./format";
import { localCarPhoto } from "./thumbs";
import type { z } from "zod";
import { BODY_TYPES, type CarQuery, type carCreateSchema, type carUpdateSchema } from "./validation";

const dealerPublic = { select: { slug: true, name: true, phone: true, city: true } } as const;

// id breaks ties so keyset cursors stay stable whatever the sort.
const ORDER: Record<NonNullable<CarQuery["sort"]>, Prisma.CarOrderByWithRelationInput[]> = {
  new: [{ createdAt: "desc" }, { id: "desc" }],
  price_asc: [{ priceVnd: "asc" }, { id: "asc" }],
  price_desc: [{ priceVnd: "desc" }, { id: "desc" }],
  year_desc: [{ year: "desc" }, { id: "desc" }],
  km_asc: [{ mileageKm: "asc" }, { id: "asc" }],
};

// Home "new listings": the newest published car of each make, newest first.
// shortcut: Prisma's distinct runs in memory over every published car; fine for a few thousand, use DISTINCT ON past that.
export async function latestByMake(n: number) {
  const rows = await db.car.findMany({ where: { status: "PUBLISHED" }, orderBy: ORDER.new, distinct: ["make"], include: { dealer: dealerPublic } });
  return rows.slice(0, n);
}

export async function listCars(q: CarQuery) {
  const where: Prisma.CarWhereInput = {
    status: "PUBLISHED",
    make: q.make ? { equals: q.make, mode: "insensitive" } : undefined,
    bodyType: q.bodyType,
    fuel: q.fuel,
    condition: q.condition,
    priceVnd: q.minPrice != null || q.maxPrice != null ? { gte: q.minPrice, lte: q.maxPrice } : undefined,
    // shortcut: ILIKE scans; switch to Postgres FTS / search engine past ~100k listings.
    OR: q.q
      ? [
          { make: { contains: q.q, mode: "insensitive" } },
          { model: { contains: q.q, mode: "insensitive" } },
        ]
      : undefined,
  };

  // Keyset pagination both ways: `cursor` = page after that id, `before` = page before it.
  // A negative take walks backwards from the cursor but Prisma still returns rows in orderBy order.
  const back = !!q.before && !q.cursor;
  const at = back ? q.before : q.cursor;
  const [rows, total] = await Promise.all([
    db.car.findMany({
      where,
      orderBy: ORDER[q.sort ?? "new"],
      take: back ? -(q.limit + 1) : q.limit + 1,
      ...(at ? { cursor: { id: at }, skip: 1 } : {}),
      include: { dealer: dealerPublic },
    }),
    db.car.count({ where }),
  ]);

  const extra = rows.length > q.limit; // one row beyond the page exists in the walking direction
  const items = !extra ? rows : back ? rows.slice(1) : rows.slice(0, q.limit);
  const first = items[0]?.id ?? null;
  const last = items[items.length - 1]?.id ?? null;
  return {
    items,
    total,
    nextCursor: back ? last : extra ? last : null,
    prevCursor: back ? (extra ? first : null) : at ? first : null,
  };
}

export function getCar(slug: string) {
  return db.car.findFirst({
    where: { slug, status: { in: ["PUBLISHED", "SOLD"] } },
    include: { dealer: dealerPublic },
  });
}

// All catalog brands (not only ones with listings) so the brand filter can search every make.
export async function listBrandNames(): Promise<string[]> {
  const rows = await db.brand.findMany({ select: { name: true }, orderBy: { name: "asc" } });
  return rows.map((r) => r.name);
}

export async function getCatalog() {
  const published = { status: "PUBLISHED" } as const;
  const [brands, byMake, byBody, faces] = await Promise.all([
    db.brand.findMany({ select: { slug: true, name: true, country: true } }),
    db.car.groupBy({ by: ["make"], where: published, _count: { _all: true } }),
    db.car.groupBy({ by: ["bodyType"], where: published, _count: { _all: true } }),
    // Priciest first: each body type is shown by its most striking car that has a real photo.
    db.car.findMany({ where: published, select: { slug: true, bodyType: true }, orderBy: [{ priceVnd: "desc" }, { id: "asc" }] }),
  ]);
  return {
    brands: mergeBrandCounts(brands, byMake.map((r) => ({ make: r.make, count: r._count._all }))),
    bodyTypes: BODY_TYPES.map((key) => ({
      key, label: LABELS[key], listingCount: byBody.find((r) => r.bodyType === key)?._count._all ?? 0,
      photo: faces.filter((c) => c.bodyType === key).map((c) => localCarPhoto(c.slug)).find(Boolean) ?? null,
    })),
  };
}

export const brandExists = async (name: string) => !!(await db.brand.findUnique({ where: { name }, select: { id: true } }));

// Shared by the admin API and /admin: Car.make must be a catalog brand. Returns null for an unknown brand.
export async function createCar(data: z.infer<typeof carCreateSchema>) {
  if (!(await brandExists(data.make))) return null;
  return db.car.create({ data: { ...data, priceVnd: BigInt(data.priceVnd) } });
}
// /admin may clear these (null); the API's PATCH leaves an omitted field unchanged.
type Clearable = "modelUrl" | "imageUrl" | "imageCredit" | "modelCredit";
type CarUpdate = Omit<z.infer<typeof carUpdateSchema>, Clearable> & { [K in Clearable]?: string | null };
export async function updateCar(where: Prisma.CarWhereUniqueInput, { priceVnd, ...rest }: CarUpdate) {
  if (rest.make && !(await brandExists(rest.make))) return null;
  return db.car.update({ where, data: { ...rest, ...(priceVnd != null ? { priceVnd: BigInt(priceVnd) } : {}) } });
}

// Cars with a 3D model for the home carousel, priciest first (supercars lead the showcase).
export function listModelCars(take = 12) {
  return db.car.findMany({
    where: { status: "PUBLISHED", modelUrl: { not: null } },
    orderBy: [{ priceVnd: "desc" }, { id: "asc" }],
    take,
    select: { slug: true, make: true, model: true, priceVnd: true, colors: true, modelUrl: true, bodyType: true, fuel: true, condition: true },
  });
}

export type CarWithDealer = NonNullable<Awaited<ReturnType<typeof getCar>>>;

export const countPublished = () => db.car.count({ where: { status: "PUBLISHED" } });
