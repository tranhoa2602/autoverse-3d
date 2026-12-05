import assert from "node:assert/strict";
import test from "node:test";
import { loanPlan } from "../src/lib/loan.ts";

const near = (a: number, b: number, tol = 1) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

test("loan: 1 billion over 60 months at 9%/year", () => {
  const p = loanPlan(1e9, 60, 9);
  near(p.even, 20_758_355); // standard annuity formula, checked against a bank calculator
  near(p.first, 16_666_667 + 7_500_000);
  near(p.last, 16_666_667 * 1.0075);
  near(p.decliningInterest, 228_750_000);
  assert.ok(p.evenInterest > p.decliningInterest, "annuity costs more interest overall");
});

test("loan: zero interest splits evenly", () => {
  const p = loanPlan(600e6, 12, 0);
  near(p.even, 50e6);
  near(p.first, 50e6);
  near(p.evenInterest, 0);
});
