import assert from "node:assert/strict";
import test from "node:test";
import { calculateAqlPlan, codeLetterForLot } from "./index.mjs";

test("matches ISO 2859-1 Table 2-A standard plans and arrow rules", () => {
  assert.equal(codeLetterForLot(1000, "II"), "J");
  const p = calculateAqlPlan(1000, "II", "2.5");
  assert.equal(p.sampleSize, 80);
  assert.equal(p.ac, 5);
  assert.equal(p.re, 6);

  const small = calculateAqlPlan(50, "II", "2.5");
  assert.equal(small.effectiveCodeLetter, "C");
  assert.equal(small.sampleSize, 5);
  assert.equal(small.ac, 0);
  assert.equal(small.re, 1);
  assert.equal(small.arrowAdjusted, true);
});
