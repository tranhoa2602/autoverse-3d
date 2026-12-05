import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPrice, formatPriceShort, priceParts, toLocalAmount } from "../src/lib/money.ts";
import { LOCALES, getDict } from "../src/lib/i18n.ts";

test("money: VND stays VND, other languages convert to their currency", () => {
  assert.equal(formatPrice(1_234_000_000, "vi").replace(/\s/g, " "), "1.234.000.000 ₫");
  assert.equal(toLocalAmount(26_300_000, "en"), 1000);
  assert.match(formatPrice(26_300_000, "en"), /^\$1,000$/);
  assert.match(formatPrice(30_400_000, "de"), /1\.000\s€/);
  assert.equal(formatPriceShort(1_500_000_000, "vi"), "1,5 tỷ");
  assert.equal(formatPriceShort(500_000_000, "vi"), "500 triệu");
});

test("money: counter parts put the symbol on the right side", () => {
  assert.deepEqual(priceParts("en"), { prefix: "$", suffix: "", separator: "," });
  assert.equal(priceParts("vi").suffix.trim(), "₫");
});

test("i18n: every language has every UI key", () => {
  const keys = (o: object, p = ""): string[] =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
  const vi = keys(getDict("vi")).sort();
  for (const { code } of LOCALES) assert.deepEqual(keys(getDict(code)).sort(), vi, code);
});
