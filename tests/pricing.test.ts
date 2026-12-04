import assert from "node:assert/strict";
import { test } from "node:test";
import { msrpToShowroomPrice, rollingPriceIn } from "../src/lib/pricing.ts";
import { findProvince, PROVINCES } from "../src/lib/provinces.ts";

const sedan = { make: "Toyota", bodyType: "SEDAN", fuel: "GASOLINE", condition: "NEW" };

test("provinces: 34 units, unique ids and plate codes", () => {
  assert.equal(PROVINCES.length, 34);
  assert.equal(new Set(PROVINCES.map((p) => p.id)).size, 34);
  const plates = PROVINCES.flatMap((p) => p.plates);
  assert.equal(new Set(plates).size, plates.length);
  assert.equal(findProvince("nope").id, "tp-hcm");
});

test("rollingPriceIn: HCM is the stored price; Hà Nội 12% + 14tr plate; other provinces 140k plate", () => {
  const hcm = msrpToShowroomPrice(1_000_000_000, sedan); // 1 tỷ + 10% + 16.5tr
  assert.equal(hcm, 1_117_000_000);
  assert.equal(rollingPriceIn(hcm, sedan, findProvince("tp-hcm")), hcm);
  assert.equal(rollingPriceIn(hcm, sedan, findProvince("ha-noi")), 1_137_000_000);
  assert.equal(rollingPriceIn(hcm, sedan, findProvince("da-nang")), 1_103_000_000);
  assert.equal(rollingPriceIn(hcm, sedan, findProvince("tuyen-quang")), 1_113_000_000); // 11% từ NQ 15/2026
});

test("rollingPriceIn: EVs pay 0% registration; used cars cost the same everywhere", () => {
  const ev = { ...sedan, fuel: "ELECTRIC" };
  const evHcm = msrpToShowroomPrice(800_000_000, ev);
  assert.equal(rollingPriceIn(evHcm, ev, findProvince("ha-noi")), evHcm);
  assert.equal(rollingPriceIn(evHcm, ev, findProvince("hue")), evHcm - 14_000_000);
  const used = { ...sedan, condition: "USED" };
  assert.equal(rollingPriceIn(500_000_000, used, findProvince("ca-mau")), 500_000_000);
});
