import assert from "node:assert/strict";
import { test } from "node:test";
import { segment } from "../src/lib/format.ts";

test("segment: <1 tỷ phổ thông, 1–5 tỷ cao cấp, >5 tỷ siêu xe", () => {
  assert.equal(segment(999_000_000n), "Phổ thông");
  assert.equal(segment(1_000_000_000n), "Cao cấp");
  assert.equal(segment(5_000_000_000n), "Cao cấp");
  assert.equal(segment(5_000_000_001n), "Siêu xe");
});
