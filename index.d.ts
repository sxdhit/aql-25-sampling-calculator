export type InspectionLevel = "I" | "II" | "III";
export type AqlLimit = "0.65" | "1.0" | "1.5" | "2.5" | "4.0" | "6.5";
export type CodeLetter = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "J" | "K" | "L" | "M" | "N" | "P" | "Q" | "R";
export type AqlPlanResult =
  | {
      ok: true;
      lotSize: number;
      level: InspectionLevel;
      aql: AqlLimit;
      nominalCodeLetter: CodeLetter;
      effectiveCodeLetter: CodeLetter;
      nominalSampleSize: number;
      sampleSize: number;
      ac: number;
      re: number;
      arrowAdjusted: boolean;
      fullInspection: boolean;
    }
  | { ok: false; message: string };

export declare function codeLetterForLot(lotSize: number, level?: InspectionLevel): CodeLetter | null;
export declare function calculateAqlPlan(lotSize: number, level?: InspectionLevel, aql?: AqlLimit): AqlPlanResult;
