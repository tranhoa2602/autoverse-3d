import { carCreateSchema } from "../../src/lib/validation.ts";
import type { CarSeed } from "./cars.ts";

const seedSchema = carCreateSchema.omit({ dealerId: true });

// Returns every problem at once (not just the first) so a long data entry session can be fixed in one pass.
export function validateCarSeeds(cars: CarSeed[], brandNames: string[]): string[] {
  const brands = new Set(brandNames);
  const seen = new Set<string>();
  const errors: string[] = [];
  for (const { source: _source, ...car } of cars) {
    const id = car.slug || `(${car.make} ${car.model})`;
    if (seen.has(car.slug)) errors.push(`${id}: slug bị trùng`);
    seen.add(car.slug);
    if (car.imageUrl && !car.imageCredit?.trim()) errors.push(`${id}: có imageUrl nhưng thiếu imageCredit`);
    if (!brands.has(car.make)) errors.push(`${id}: hãng "${car.make}" không có trong prisma/data/brands.ts`);
    const r = seedSchema.safeParse(car);
    if (!r.success) for (const i of r.error.issues) errors.push(`${id}: ${i.path.join(".")} — ${i.message}`);
  }
  return errors;
}
