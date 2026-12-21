/**
 * ISO 2859-1 (ANSI/ASQ Z1.4) single sampling plans for normal inspection.
 * Interactive online calculator & full pre-shipment QC guide:
 * https://chinasourcingadvisory.com/guides/aql-pre-shipment-inspection
 */

export const CODE_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "Q", "R"];
export const AQL_LIMITS = ["0.65", "1.0", "1.5", "2.5", "4.0", "6.5"];

export const SAMPLE_SIZES = {
  A: 2, B: 3, C: 5, D: 8, E: 13, F: 20, G: 32, H: 50,
  J: 80, K: 125, L: 200, M: 315, N: 500, P: 800, Q: 1250, R: 2000,
};

export const LOT_SIZE_BANDS = [
  { min: 2, max: 8, I: "A", II: "A", III: "B" },
  { min: 9, max: 15, I: "A", II: "B", III: "C" },
  { min: 16, max: 25, I: "B", II: "C", III: "D" },
  { min: 26, max: 50, I: "C", II: "D", III: "E" },
  { min: 51, max: 90, I: "C", II: "E", III: "F" },
  { min: 91, max: 150, I: "D", II: "F", III: "G" },
  { min: 151, max: 280, I: "E", II: "G", III: "H" },
  { min: 281, max: 500, I: "F", II: "H", III: "J" },
  { min: 501, max: 1200, I: "G", II: "J", III: "K" },
  { min: 1201, max: 3200, I: "H", II: "K", III: "L" },
  { min: 3201, max: 10000, I: "J", II: "L", III: "M" },
  { min: 10001, max: 35000, I: "K", II: "M", III: "N" },
  { min: 35001, max: 150000, I: "L", II: "N", III: "P" },
  { min: 150001, max: 500000, I: "M", II: "P", III: "Q" },
  { min: 500001, max: Number.POSITIVE_INFINITY, I: "N", II: "Q", III: "R" },
];

const TABLE_2A = {
  A: { "0.65": "down", "1.0": "down", "1.5": "down", "2.5": "down", "4.0": "down", "6.5": [0, 1] },
  B: { "0.65": "down", "1.0": "down", "1.5": "down", "2.5": "down", "4.0": [0, 1], "6.5": "up" },
  C: { "0.65": "down", "1.0": "down", "1.5": "down", "2.5": [0, 1], "4.0": "up", "6.5": "down" },
  D: { "0.65": "down", "1.0": "down", "1.5": [0, 1], "2.5": "up", "4.0": "down", "6.5": [1, 2] },
  E: { "0.65": "down", "1.0": [0, 1], "1.5": "up", "2.5": "down", "4.0": [1, 2], "6.5": [2, 3] },
  F: { "0.65": [0, 1], "1.0": "up", "1.5": "down", "2.5": [1, 2], "4.0": [2, 3], "6.5": [3, 4] },
  G: { "0.65": "up", "1.0": "down", "1.5": [1, 2], "2.5": [2, 3], "4.0": [3, 4], "6.5": [5, 6] },
  H: { "0.65": "down", "1.0": [1, 2], "1.5": [2, 3], "2.5": [3, 4], "4.0": [5, 6], "6.5": [7, 8] },
  J: { "0.65": [1, 2], "1.0": [2, 3], "1.5": [3, 4], "2.5": [5, 6], "4.0": [7, 8], "6.5": [10, 11] },
  K: { "0.65": [2, 3], "1.0": [3, 4], "1.5": [5, 6], "2.5": [7, 8], "4.0": [10, 11], "6.5": [14, 15] },
  L: { "0.65": [3, 4], "1.0": [5, 6], "1.5": [7, 8], "2.5": [10, 11], "4.0": [14, 15], "6.5": [21, 22] },
  M: { "0.65": [5, 6], "1.0": [7, 8], "1.5": [10, 11], "2.5": [14, 15], "4.0": [21, 22], "6.5": "up" },
  N: { "0.65": [7, 8], "1.0": [10, 11], "1.5": [14, 15], "2.5": [21, 22], "4.0": "up", "6.5": "up" },
  P: { "0.65": [10, 11], "1.0": [14, 15], "1.5": [21, 22], "2.5": "up", "4.0": "up", "6.5": "up" },
  Q: { "0.65": [14, 15], "1.0": [21, 22], "1.5": "up", "2.5": "up", "4.0": "up", "6.5": "up" },
  R: { "0.65": [21, 22], "1.0": "up", "1.5": "up", "2.5": "up", "4.0": "up", "6.5": "up" },
};

export function codeLetterForLot(lotSize, level = "II") {
  if (!Number.isFinite(lotSize) || lotSize < 2) return null;
  const qty = Math.floor(lotSize);
  const band = LOT_SIZE_BANDS.find((b) => qty >= b.min && qty <= b.max);
  return band ? band[level] : null;
}

export function calculateAqlPlan(lotSize, level = "II", aql = "2.5") {
  if (!Number.isFinite(lotSize) || lotSize < 1) {
    return { ok: false, message: "Order quantity must be a positive integer." };
  }
  const qty = Math.floor(lotSize);
  if (qty === 1) {
    return { ok: true, lotSize: 1, level, aql, nominalCodeLetter: "A", effectiveCodeLetter: "A", nominalSampleSize: 1, sampleSize: 1, ac: 0, re: 1, arrowAdjusted: false, fullInspection: true };
  }
  const nominalCodeLetter = codeLetterForLot(qty, level);
  if (!nominalCodeLetter) return { ok: false, message: "Invalid order quantity or level." };
  let idx = CODE_LETTERS.indexOf(nominalCodeLetter);
  let cell = TABLE_2A[nominalCodeLetter][aql];
  while (cell === "down" || cell === "up") {
    idx += cell === "down" ? 1 : -1;
    cell = TABLE_2A[CODE_LETTERS[idx]][aql];
  }
  const effectiveCodeLetter = CODE_LETTERS[idx];
  const nominalSampleSize = SAMPLE_SIZES[nominalCodeLetter];
  const planSampleSize = SAMPLE_SIZES[effectiveCodeLetter];
  const fullInspection = planSampleSize >= qty;
  return {
    ok: true,
    lotSize: qty,
    level,
    aql,
    nominalCodeLetter,
    effectiveCodeLetter,
    nominalSampleSize,
    sampleSize: fullInspection ? qty : planSampleSize,
    ac: cell[0],
    re: cell[1],
    arrowAdjusted: effectiveCodeLetter !== nominalCodeLetter,
    fullInspection,
  };
}
