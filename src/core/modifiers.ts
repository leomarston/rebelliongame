/**
 * The unified modifier stack — 03-simulation.md §3.
 * Resolution: (B + Σ ADD) × Π MULT, then CLAMP_MIN (largest wins), CLAMP_MAX
 * (smallest wins). Scope inheritance: region ⊂ continent ⊂ global.
 * REFRESH default: same source+key resets duration instead of stacking.
 */
import type { ModifierRec, ModifierScope, SimState } from "./types";
import { PERMANENT } from "./types";
import { REGIONS } from "../content/data/regions";

const CONTINENT_OF: string[] = ["", ...REGIONS.map((r) => r.continent)]; // 1-based

/** The scope pool that applies to a region: its own, its continent's, global. */
export function regionScopes(regionIndex: number): string[] {
  return [`region:${regionIndex}`, `continent:${CONTINENT_OF[regionIndex]!}`, "global"];
}

export function addModifier(
  s: SimState,
  m: Omit<ModifierRec, "id" | "stackRule"> & { stackRule?: "REFRESH" | "STACK" },
): ModifierRec {
  const stackRule = m.stackRule ?? "REFRESH";
  if (stackRule === "REFRESH") {
    const existing = s.modifiers.find(
      (x) => x.source === m.source && x.key === m.key && x.scope === m.scope && x.op === m.op,
    );
    if (existing) {
      existing.value = m.value;
      existing.expiresOnDay = m.expiresOnDay;
      return existing;
    }
  }
  const rec: ModifierRec = { ...m, stackRule, id: s.nextModifierId++ };
  s.modifiers.push(rec);
  return rec;
}

/** Tick step 2: remove all modifiers with expiresOnDay <= day (stable id order). */
export function expireModifiers(s: SimState, day: number): ModifierRec[] {
  const expired = s.modifiers.filter((m) => m.expiresOnDay !== PERMANENT && m.expiresOnDay <= day);
  if (expired.length > 0) {
    s.modifiers = s.modifiers.filter((m) => m.expiresOnDay === PERMANENT || m.expiresOnDay > day);
  }
  return expired;
}

function pool(s: SimState, key: string, scopes: ModifierScope[]): ModifierRec[] {
  return s.modifiers.filter((m) => m.key === key && scopes.includes(m.scope));
}

/** Σ ADD over the merged scope pool. */
export function sumAdd(s: SimState, key: string, scopes: ModifierScope[]): number {
  let sum = 0;
  for (const m of pool(s, key, scopes)) if (m.op === "ADD") sum += m.value;
  return sum;
}

/** Π MULT over the merged scope pool. */
export function productMult(s: SimState, key: string, scopes: ModifierScope[]): number {
  let p = 1;
  for (const m of pool(s, key, scopes)) if (m.op === "MULT") p *= m.value;
  return p;
}

/** Full resolution: (B + ΣADD) × ΠMULT, then clamps (03 §3.2). */
export function resolve(s: SimState, base: number, key: string, scopes: ModifierScope[]): number {
  const mods = pool(s, key, scopes);
  let add = 0;
  let mult = 1;
  let clampMin = -Infinity;
  let clampMax = Infinity;
  for (const m of mods) {
    if (m.op === "ADD") add += m.value;
    else if (m.op === "MULT") mult *= m.value;
    else if (m.op === "CLAMP_MIN") clampMin = Math.max(clampMin, m.value);
    else clampMax = Math.min(clampMax, m.value);
  }
  let v = (base + add) * mult;
  if (v < clampMin) v = clampMin;
  if (v > clampMax) v = clampMax;
  return v;
}

export const GLOBAL_SCOPE = ["global"];
export function opTypeScopes(opType: string): string[] {
  return [`opType:${opType}`, "global"];
}
