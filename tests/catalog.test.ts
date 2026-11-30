import assert from "node:assert/strict";
import { test } from "node:test";
import { mergeBrandCounts } from "../src/lib/catalog.ts";

test("catalog: brands without listings get 0, legacy makes are kept, result sorted by name", () => {
  const brands = [
    { slug: "toyota", name: "Toyota", country: "Nhật Bản" },
    { slug: "bmw", name: "BMW", country: "Đức" },
  ];
  const out = mergeBrandCounts(brands, [{ make: "Toyota", count: 3 }, { make: "Saab", count: 1 }]);
  assert.deepEqual(out.map((b) => [b.name, b.listingCount, b.country]), [
    ["BMW", 0, "Đức"],
    ["Saab", 1, "Khác"],
    ["Toyota", 3, "Nhật Bản"],
  ]);
});
