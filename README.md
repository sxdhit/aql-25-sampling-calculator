# aql-25-sampling-calculator

Zero-dependency **JavaScript / TypeScript** and **Python** calculator for **ISO 2859-1 (ANSI/ASQ Z1.4)** single sampling plans under normal inspection — covering General Inspection Levels **I, II, and III**, lot sizes **2 to 500,001+**, and exact Table 2-A arrow resolution across **AQL 0.65, 1.0, 1.5, 2.5, 4.0, and 6.5**.

> **Try the free online browser calculators (zero login, instant Ac/Re results):**  
> - [Live GitHub Pages Demo](https://sxdhit.github.io/aql-25-sampling-calculator/)  
> - [Full ISO 2859-1 AQL 2.5 Pre-Shipment Inspection Calculator — China Sourcing Advisory](https://chinasourcingadvisory.com/guides/aql-pre-shipment-inspection)

## Standard Level II Quick Reference (Normal Inspection)

| Order Lot Size | Code Letter | Sample Size (`n`) | Major AQL 2.5 (`Ac / Re`) | Minor AQL 4.0 (`Ac / Re`) |
|---|---:|---:|---:|---:|
| 91 – 150 | F | 20 | 1 / 2 | 2 / 3 |
| 151 – 280 | G | 32 | 2 / 3 | 3 / 4 |
| 281 – 500 | H | 50 | 3 / 4 | 5 / 6 |
| 501 – 1,200 | J | 80 | 5 / 6 | 7 / 8 |
| 1,201 – 3,200 | K | 125 | 7 / 8 | 10 / 11 |
| 3,201 – 10,000 | L | 200 | 10 / 11 | 14 / 15 |
| 10,001 – 35,000 | M | 315 | 14 / 15 | 21 / 22 |

## Usage (JavaScript / TypeScript)

```js
import { calculateAqlPlan } from "./index.mjs";

console.log(calculateAqlPlan(1000, "II", "2.5"));
// { ok: true, lotSize: 1000, level: 'II', aql: '2.5', nominalCodeLetter: 'J', effectiveCodeLetter: 'J', sampleSize: 80, ac: 5, re: 6, arrowAdjusted: false, fullInspection: false }
```

## Usage (Python)

```python
from aql_calculator import calculate_aql_plan

print(calculate_aql_plan(1000, "II", "2.5"))
```

### Related pre-shipment QC & China sourcing resources
- [Interactive AQL 2.5 Calculator & Defect Classification Guide](https://chinasourcingadvisory.com/guides/aql-pre-shipment-inspection)
- [Pre-Shipment Quality Inspection & Container Loading Supervision (Guangdong)](https://chinasourcingadvisory.com/services/quality-inspection)
- [Free China USCI / USCC Business License Checker](https://chinasourcingadvisory.com/guides/verify-business-license-uscc)
- [Remote Factory Audit & Live Video Factory Inspection Guide](https://chinasourcingadvisory.com/guides/remote-factory-audit)
- [Guangzhou Sourcing Agent: Pearl River Delta Clusters & Fees](https://chinasourcingadvisory.com/guides/guangzhou-sourcing-agent)

Maintained by [China Sourcing Advisory](https://chinasourcingadvisory.com) (Guangzhou, China). MIT License.
