import { test } from "node:test";
import assert from "node:assert/strict";
import { pickTier, type TierSignals } from "../src/lib/device-tier.ts";

const desktop: TierSignals = { reducedMotion: false, saveData: false, webgl: true, renderer: "ANGLE (NVIDIA GeForce RTX 3060)", cores: 12, memoryGb: 8, touch: false };

test("capable desktop gets the full 3D hero", () => assert.equal(pickTier(desktop), "high"));
test("touch devices get the frame sequence", () => assert.equal(pickTier({ ...desktop, touch: true }), "mid"));
test("weak CPU or low memory drops to mid", () => {
  assert.equal(pickTier({ ...desktop, cores: 2 }), "mid");
  assert.equal(pickTier({ ...desktop, memoryGb: 2 }), "mid");
});
test("unknown memory (Safari/Firefox) does not downgrade", () => assert.equal(pickTier({ ...desktop, memoryGb: null }), "high"));
test("reduced motion, save-data, no WebGL and software GPUs get the static hero", () => {
  assert.equal(pickTier({ ...desktop, reducedMotion: true }), "low");
  assert.equal(pickTier({ ...desktop, saveData: true }), "low");
  assert.equal(pickTier({ ...desktop, webgl: false }), "low");
  assert.equal(pickTier({ ...desktop, renderer: "ANGLE (Microsoft Basic Render Driver)" }), "low");
  assert.equal(pickTier({ ...desktop, renderer: "Google SwiftShader" }), "low");
});
