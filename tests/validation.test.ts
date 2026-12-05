import assert from "node:assert/strict";
import { test } from "node:test";
import { carCreateSchema, carQuerySchema, carUpdateSchema, leadCreateSchema } from "../src/lib/validation.ts";

test("car query: empty strings from GET forms become undefined, limit defaults and caps", () => {
  const q = carQuerySchema.parse({ q: "", make: "", minPrice: "500000000", limit: "" });
  assert.equal(q.make, undefined);
  assert.equal(q.minPrice, 500_000_000);
  assert.equal(q.limit, 12);
  assert.equal(carQuerySchema.safeParse({ limit: "1000" }).success, false);
  assert.equal(carQuerySchema.safeParse({ bodyType: "TANK" }).success, false);
});

test("lead: valid VN phone required, test drive needs a future time", () => {
  const base = { carId: "c1", name: "Nguyễn An", phone: "0901234567", consent: "true" };
  assert.equal(leadCreateSchema.safeParse({ ...base, type: "CONTACT", email: "" }).success, true);
  assert.equal(leadCreateSchema.safeParse({ ...base, type: "CONTACT", phone: "12345" }).success, false);
  assert.equal(leadCreateSchema.safeParse({ ...base, type: "TEST_DRIVE" }).success, false);
  assert.equal(leadCreateSchema.safeParse({ ...base, type: "TEST_DRIVE", preferredAt: "2000-01-01T00:00:00Z" }).success, false);
  assert.equal(leadCreateSchema.safeParse({ ...base, type: "CONTACT", consent: undefined }).success, false, "consent required");
  const future = new Date(Date.now() + 86_400_000).toISOString();
  assert.equal(leadCreateSchema.safeParse({ ...base, type: "TEST_DRIVE", preferredAt: future }).success, true);
});

test("car create/update: rejects bad colors, javascript: urls, and identity edits", () => {
  const car = { slug: "a-b", dealerId: "d", make: "X", model: "Y", year: 2024, priceVnd: 1e9,
    bodyType: "SUV", fuel: "HYBRID", transmission: "MANUAL", condition: "NEW", colors: ["#ffffff"] };
  assert.equal(carCreateSchema.safeParse(car).success, true);
  assert.equal(carCreateSchema.safeParse({ ...car, colors: ["red"] }).success, false);
  assert.equal(carCreateSchema.safeParse({ ...car, modelUrl: "javascript:alert(1)" }).success, false);
  assert.equal(carUpdateSchema.safeParse({ modelUrl: "/models/kia-carnival-2023.glb" }).success, true);
  assert.equal(carUpdateSchema.safeParse({ modelUrl: "/models/../.env" }).success, false);
  assert.equal(carUpdateSchema.safeParse({ dealerId: "other" }).success, false);
  assert.deepEqual(carUpdateSchema.parse({ status: "SOLD" }), { status: "SOLD" }); // no defaults leak into PATCH
  assert.equal(carCreateSchema.parse(car).status, "DRAFT");
});
