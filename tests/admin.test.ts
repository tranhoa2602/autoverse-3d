import assert from "node:assert/strict";
import test from "node:test";
import { carFromForm, dealerFromForm } from "../src/lib/admin-forms.ts";
import { isGlb, MODEL_FILE } from "../src/lib/uploads.ts";
import { carCreateSchema, carUpdateSchema, dealerSchema } from "../src/lib/validation.ts";

const form = (o: Record<string, string>) => { const fd = new FormData(); for (const [k, v] of Object.entries(o)) fd.set(k, v); return fd; };
const car = { make: "Toyota", model: "Camry 2.5HV", year: "2025", priceVnd: "1.460.000.000", bodyType: "SEDAN", fuel: "HYBRID",
  transmission: "AUTOMATIC", condition: "NEW", status: "DRAFT", colors: "#ffffff, #1b1d22", imageUrl: "", description: "" };

test("admin car form: dotted price, colour list, blanks become undefined", () => {
  const v = carFromForm(form(car));
  assert.equal(v.priceVnd, 1_460_000_000);
  assert.deepEqual(v.colors, ["#ffffff", "#1b1d22"]);
  assert.equal(v.imageUrl, undefined);
  assert.equal(v.mileageKm, 0);
  assert.equal(carCreateSchema.safeParse({ ...v, slug: "toyota-camry-2025", dealerId: "d1" }).success, true);
  assert.equal(carUpdateSchema.safeParse(v).success, true);
  assert.equal(carUpdateSchema.safeParse({ ...v, slug: "x" }).success, false, "slug is not editable");
  assert.equal(carUpdateSchema.safeParse(carFromForm(form({ ...car, colors: "red" }))).success, false);
});

test("uploaded model URLs and files: only our own names, only real GLB bytes", () => {
  assert.equal(carUpdateSchema.safeParse({ modelUrl: "/uploads/models/camry-1a2b3c4d.glb" }).success, true);
  assert.equal(carUpdateSchema.safeParse({ modelUrl: "/uploads/models/../../.env" }).success, false);
  assert.equal(MODEL_FILE.test("camry-1a2b.glb"), true);
  assert.equal(MODEL_FILE.test("..%2f.env"), false);
  const glb = new Uint8Array([0x67, 0x6c, 0x54, 0x46, 2, 0, 0, 0, 12, 0, 0, 0]);
  assert.equal(isGlb(glb), true);
  assert.equal(isGlb(new TextEncoder().encode("<html>not a model</html>")), false);
});

test("dealer form: VN phone, lower-cased email, slug shape", () => {
  const ok = dealerSchema.safeParse(dealerFromForm(form({ slug: "toyota-ha-dong", name: "Toyota Hà Đông", phone: "0243 1234567".replace(" ", ""), email: "Sale@Dealer.VN", city: "Hà Nội" })));
  assert.equal(ok.success, true);
  assert.equal(ok.success && ok.data.email, "sale@dealer.vn");
  assert.equal(dealerSchema.safeParse({ slug: "Bad Slug", name: "X Y", phone: "0901234567", email: "a@b.vn", city: "HN" }).success, false);
});
