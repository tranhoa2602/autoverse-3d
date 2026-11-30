import type { Prisma } from "@/generated/prisma/client";
import { db } from "./db";
import type { CarQuery } from "./validation";

const dealerPublic = { select: { slug: true, name: true, phone: true, city: true } } as const;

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

  const rows = await db.car.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: q.limit + 1,
    ...(q.cursor ? { cursor: { id: q.cursor }, skip: 1 } : {}),
    include: { dealer: dealerPublic },
  });

  const hasMore = rows.length > q.limit;
  const items = hasMore ? rows.slice(0, q.limit) : rows;
  return { items, nextCursor: hasMore ? items[items.length - 1].id : null };
}

export function getCar(slug: string) {
  return db.car.findFirst({
    where: { slug, status: { in: ["PUBLISHED", "SOLD"] } },
    include: { dealer: dealerPublic },
  });
}

export async function listMakes(): Promise<string[]> {
  // groupBy runs GROUP BY in SQL; findMany+distinct fetched every published row and de-duped in memory.
  const rows = await db.car.groupBy({ by: ["make"], where: { status: "PUBLISHED" }, orderBy: { make: "asc" } });
  return rows.map((r) => r.make);
}

export type CarWithDealer = NonNullable<Awaited<ReturnType<typeof getCar>>>;

export const countPublished = () => db.car.count({ where: { status: "PUBLISHED" } });
