import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANDS } from "../prisma/data/brands.ts";
import { CARS, type CarSeed } from "../prisma/data/cars.ts";
import { validateCarSeeds } from "../prisma/data/validate.ts";

const brandNames = BRANDS.map(([n]) => n);

test("prisma/data/cars.ts is valid (run on every test so bad data entry fails CI, not the deploy)", () => {
  assert.deepEqual(validateCarSeeds(CARS, brandNames), []);
});

test("validateCarSeeds reports unknown brand, duplicate slug and schema errors together", () => {
  const ok: CarSeed = { slug: "kia-k5-2025", make: "Kia", model: "K5", year: 2025, priceVnd: 900_000_000, mileageKm: 0,
    bodyType: "SEDAN", fuel: "GASOLINE", transmission: "AUTOMATIC", condition: "NEW", colors: ["#ffffff"], source: "https://example.com" };
  const errors = validateCarSeeds([ok, ok, { ...ok, slug: "saab-9-3-2010", make: "Saab", colors: ["white"] }], brandNames);
  assert.equal(errors.length, 3, errors.join("\n"));
  assert.match(errors.join("\n"), /kia-k5-2025: slug bị trùng/);
  assert.match(errors.join("\n"), /Saab/);
  assert.match(errors.join("\n"), /colors/);
});
