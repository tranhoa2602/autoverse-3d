import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { BRANDS } from "../prisma/data/brands.ts";
import { ALL_CARS, CARS, type CarSeed } from "../prisma/data/cars.ts";
import modelCredits from "../prisma/data/model-credits.json" with { type: "json" };
import modelLicenses from "../prisma/data/model-licenses.json" with { type: "json" };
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

test("car-images.ts: every slug exists (catches typos that would silently drop a photo)", async () => {
  const { CAR_IMAGES } = await import("../prisma/data/car-images.ts");
  const slugs = new Set(ALL_CARS.map((c) => c.slug));
  assert.deepEqual(Object.keys(CAR_IMAGES).filter((s) => !slugs.has(s)), []);
});

test("validateCarSeeds: a photo without credit is rejected", () => {
  const car = { ...CARS[0], imageUrl: "https://images.unsplash.com/photo-1", imageCredit: "" };
  assert.match(validateCarSeeds([car], brandNames).join("\n"), /thiếu imageCredit/);
});

test("published 3D models are CC BY with a credit, and only those files ship", () => {
  const licensed = Object.keys(modelLicenses);
  const auto = Object.keys(modelCredits).map((s) => `/models/${s}.glb`);
  for (const c of CARS) if (c.modelUrl) assert.match(c.modelCredit ?? "", /sketchfab\.com.*CC-BY-4\.0/, c.slug);
  for (const file of [".vercelignore", ".dockerignore"]) {
    const shipped = readFileSync(file, "utf8").split(/\r?\n/).filter((l) => l.startsWith("!public")).map((l) => l.slice("!public".length));
    assert.deepEqual(shipped.sort(), [...licensed, ...auto].sort(), file);
  }
});
