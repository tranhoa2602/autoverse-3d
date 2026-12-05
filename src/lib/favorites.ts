import { cache } from "react";
import { currentCustomer } from "./auth";
import { db } from "./db";

// The signed-in customer's saved car ids, read once per request however many cards ask.
export const favoriteIds = cache(async (): Promise<Set<string>> => {
  const me = await currentCustomer();
  if (!me) return new Set();
  const rows = await db.favorite.findMany({ where: { customerId: me.id }, select: { carId: true } });
  return new Set(rows.map((r) => r.carId));
});
