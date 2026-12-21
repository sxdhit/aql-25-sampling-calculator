"""Zero-dependency ISO 2859-1 / ANSI ASQ Z1.4 single sampling plan calculator (normal inspection).

Interactive online browser calculator & full pre-shipment inspection guide:
https://chinasourcingadvisory.com/guides/aql-pre-shipment-inspection
"""

from typing import Dict, Any, Optional

CODE_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "Q", "R"]
SAMPLE_SIZES = {"A": 2, "B": 3, "C": 5, "D": 8, "E": 13, "F": 20, "G": 32, "H": 50, "J": 80, "K": 125, "L": 200, "M": 315, "N": 500, "P": 800, "Q": 1250, "R": 2000}

LOT_BANDS = [
    (2, 8, {"I": "A", "II": "A", "III": "B"}),
    (9, 15, {"I": "A", "II": "B", "III": "C"}),
    (16, 25, {"I": "B", "II": "C", "III": "D"}),
    (26, 50, {"I": "C", "II": "D", "III": "E"}),
    (51, 90, {"I": "C", "II": "E", "III": "F"}),
    (91, 150, {"I": "D", "II": "F", "III": "G"}),
    (151, 280, {"I": "E", "II": "G", "III": "H"}),
    (281, 500, {"I": "F", "II": "H", "III": "J"}),
    (501, 1200, {"I": "G", "II": "J", "III": "K"}),
    (1201, 3200, {"I": "H", "II": "K", "III": "L"}),
    (3201, 10000, {"I": "J", "II": "L", "III": "M"}),
    (10001, 35000, {"I": "K", "II": "M", "III": "N"}),
    (35001, 150000, {"I": "L", "II": "N", "III": "P"}),
    (150001, 500000, {"I": "M", "II": "P", "III": "Q"}),
    (500001, 10**12, {"I": "N", "II": "Q", "III": "R"}),
]

TABLE_2A = {
    "A": {"0.65": "down", "1.0": "down", "1.5": "down", "2.5": "down", "4.0": "down", "6.5": (0, 1)},
    "B": {"0.65": "down", "1.0": "down", "1.5": "down", "2.5": "down", "4.0": (0, 1), "6.5": "up"},
    "C": {"0.65": "down", "1.0": "down", "1.5": "down", "2.5": (0, 1), "4.0": "up", "6.5": "down"},
    "D": {"0.65": "down", "1.0": "down", "1.5": (0, 1), "2.5": "up", "4.0": "down", "6.5": (1, 2)},
    "E": {"0.65": "down", "1.0": (0, 1), "1.5": "up", "2.5": "down", "4.0": (1, 2), "6.5": (2, 3)},
    "F": {"0.65": (0, 1), "1.0": "up", "1.5": "down", "2.5": (1, 2), "4.0": (2, 3), "6.5": (3, 4)},
    "G": {"0.65": "up", "1.0": "down", "1.5": (1, 2), "2.5": (2, 3), "4.0": (3, 4), "6.5": (5, 6)},
    "H": {"0.65": "down", "1.0": (1, 2), "1.5": (2, 3), "2.5": (3, 4), "4.0": (5, 6), "6.5": (7, 8)},
    "J": {"0.65": (1, 2), "1.0": (2, 3), "1.5": (3, 4), "2.5": (5, 6), "4.0": (7, 8), "6.5": (10, 11)},
    "K": {"0.65": (2, 3), "1.0": (3, 4), "1.5": (5, 6), "2.5": (7, 8), "4.0": (10, 11), "6.5": (14, 15)},
    "L": {"0.65": (3, 4), "1.0": (5, 6), "1.5": (7, 8), "2.5": (10, 11), "4.0": (14, 15), "6.5": (21, 22)},
    "M": {"0.65": (5, 6), "1.0": (7, 8), "1.5": (10, 11), "2.5": (14, 15), "4.0": (21, 22), "6.5": "up"},
    "N": {"0.65": (7, 8), "1.0": (10, 11), "1.5": (14, 15), "2.5": (21, 22), "4.0": "up", "6.5": "up"},
    "P": {"0.65": (10, 11), "1.0": (14, 15), "1.5": (21, 22), "2.5": "up", "4.0": "up", "6.5": "up"},
    "Q": {"0.65": (14, 15), "1.0": (21, 22), "1.5": "up", "2.5": "up", "4.0": "up", "6.5": "up"},
    "R": {"0.65": (21, 22), "1.0": "up", "1.5": "up", "2.5": "up", "4.0": "up", "6.5": "up"},
}


def code_letter_for_lot(lot_size: int, level: str = "II") -> Optional[str]:
    if lot_size < 2:
        return None
    for low, high, mapping in LOT_BANDS:
        if low <= lot_size <= high:
            return mapping.get(level)
    return None


def calculate_aql_plan(lot_size: int, level: str = "II", aql: str = "2.5") -> Dict[str, Any]:
    if lot_size < 1:
        return {"ok": False, "message": "Order quantity must be a positive integer."}
    if lot_size == 1:
        return {"ok": True, "lot_size": 1, "level": level, "aql": aql, "nominal_code_letter": "A", "effective_code_letter": "A", "sample_size": 1, "ac": 0, "re": 1, "arrow_adjusted": False, "full_inspection": True}
    nominal = code_letter_for_lot(lot_size, level)
    if not nominal:
        return {"ok": False, "message": "Invalid lot size or level."}
    idx = CODE_LETTERS.index(nominal)
    cell = TABLE_2A[nominal][aql]
    while cell in ("down", "up"):
        idx += 1 if cell == "down" else -1
        cell = TABLE_2A[CODE_LETTERS[idx]][aql]
    effective = CODE_LETTERS[idx]
    plan_n = SAMPLE_SIZES[effective]
    full = plan_n >= lot_size
    return {
        "ok": True,
        "lot_size": lot_size,
        "level": level,
        "aql": aql,
        "nominal_code_letter": nominal,
        "effective_code_letter": effective,
        "sample_size": lot_size if full else plan_n,
        "ac": cell[0],
        "re": cell[1],
        "arrow_adjusted": effective != nominal,
        "full_inspection": full,
    }
