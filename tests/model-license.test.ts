import assert from "node:assert/strict";
import { test } from "node:test";
import { LICENSED_MODELS, licenseFix } from "../prisma/data/model-license.ts";

const camry = "/models/toyota-camry-2024.glb";

test("licenseFix drops unlicensed bundled models and corrects credits", () => {
  assert.deepEqual(licenseFix({ modelUrl: "/models/Audi_q5_e-tron_2023.glb", modelCredit: "Mô hình 3D AutoVerse" }), { modelUrl: null, modelCredit: null });
  assert.deepEqual(licenseFix({ modelUrl: camry, modelCredit: "Mô hình 3D AutoVerse" }), { modelUrl: camry, modelCredit: LICENSED_MODELS[camry] });
});

test("licenseFix leaves correct, uploaded, external and missing models alone", () => {
  assert.equal(licenseFix({ modelUrl: camry, modelCredit: LICENSED_MODELS[camry] }), null);
  for (const modelUrl of ["/uploads/models/camry-1a2b3c4d.glb", "https://cdn.example.com/car.glb", null])
    assert.equal(licenseFix({ modelUrl, modelCredit: null }), null);
});
