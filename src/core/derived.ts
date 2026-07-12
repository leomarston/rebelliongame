/**
 * Derived region states per canon §3.2 — recomputed, never stored
 * (except the path-dependent flags on RegionState).
 */
import type { RegionState, SimState } from "./types";
import { pts } from "./fixed";

export type DerivedState =
  | "Untouched"
  | "Foothold"
  | "Entrenched"
  | "Dominated"
  | "Controlled"
  | "Contested"
  | "Defiant"
  | "Liberated"
  | "Collapse";

/** Influence band used for growth base rate and awards (thresholds 1/25/60/90). */
export function influenceBand(influenceMpt: number): 0 | 1 | 2 | 3 | 4 {
  const i = pts(influenceMpt);
  if (i >= 90) return 4;
  if (i >= 60) return 3;
  if (i >= 25) return 2;
  if (i >= 1) return 1;
  return 0;
}

/**
 * Primary derived state for map color / labels. Later states in canon's list
 * override earlier ones; Collapse and Liberated dominate everything.
 */
export function derivedState(r: RegionState): DerivedState {
  const i = pts(r.stats.influence);
  const res = pts(r.stats.resistance);
  const s = pts(r.stats.stability);
  if (s < 10) return "Collapse";
  if (r.liberated) return "Liberated";
  if (res >= 60) return "Defiant";
  if (i >= 25 && res >= 25) return "Contested";
  if (i >= 90 && res < 10) return "Controlled";
  if (i >= 60) return "Dominated";
  if (i >= 25) return "Entrenched";
  if (i >= 1) return "Foothold";
  return "Untouched";
}

export function isDominatedPlus(r: RegionState): boolean {
  return pts(r.stats.influence) >= 60;
}

export function isControlled(r: RegionState): boolean {
  return pts(r.stats.influence) >= 90 && pts(r.stats.resistance) < 10;
}

export function isEntrenchedPlus(r: RegionState): boolean {
  return pts(r.stats.influence) >= 25;
}

export function countDominatedPlus(s: SimState): number {
  return s.regions.filter(isDominatedPlus).length;
}

export function countControlled(s: SimState): number {
  return s.regions.filter(isControlled).length;
}
