import { test } from "node:test";
import assert from "node:assert/strict";
import { pose } from "../src/lib/hero.ts";

test("intro starts head-on with lamps fully lit", () => assert.deepEqual(pose(0), { lights: 1, yaw: -0 }));
test("intro ends lamps off, turned to three-quarter", () => assert.deepEqual(pose(1), { lights: 0, yaw: -0.8 }));
test("lamps go out before the car turns", () => {
  assert.ok(pose(0.3).lights < 1 && pose(0.3).yaw === -0);
  assert.equal(pose(0.6).lights, 0);
});
