/**
 * Fixed-point discipline per 03-simulation.md §2.1 (SIM-T02).
 * Continuous stats are stored as int32 milli-points (76.323 pts -> 76323).
 * Formulas compute in float64 POINTS; only written values are quantized.
 */

/** Quantize a value in points to stored milli-points (round-half-up via Math.round). */
export function q(points: number): number {
  return Math.round(points * 1000);
}

/** Stored milli-points -> float points. */
export function pts(mpt: number): number {
  return mpt / 1000;
}

export function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}

/** Quantize with the standard [0,100] stat clamp applied last (in points). */
export function qStat(points: number): number {
  return q(clamp(points, 0, 100));
}
