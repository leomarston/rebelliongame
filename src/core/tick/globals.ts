/**
 * Global meters — 03-simulation.md §6 (SIM-T14..T17) and Org Operating Tier (§5.5).
 */
import { REGIONS } from "../../content/data/regions";
import { AGGREGATES, COHESION, DIFFICULTY, EXPOSURE, WSI } from "../../content/data/tuning";
import { clamp, pts, q, qStat } from "../fixed";
import { GLOBAL_SCOPE, productMult, regionScopes, sumAdd } from "../modifiers";
import { isControlled, isEntrenchedPlus } from "../derived";
import { draw } from "../rng";
import type { EmitFn, SimState } from "../types";

export interface Aggregates {
  reach: number;
  grip: number;
  heat: number;
  kReach: number;
  kGrip: number;
}

/** §6.4 Reach / Grip / Heat — recomputed daily (step 8b). */
export function computeAggregates(s: SimState): Aggregates {
  const reach = clamp(AGGREGATES.reachGripBase + sumAdd(s, "reach.add", GLOBAL_SCOPE), 0, 100);
  const grip = clamp(AGGREGATES.reachGripBase + sumAdd(s, "grip.add", GLOBAL_SCOPE), 0, 100);
  const entrenchedCount = s.regions.filter(isEntrenchedPlus).length;
  const heatBase =
    AGGREGATES.heatBase +
    AGGREGATES.heatPerOp * s.ops.length +
    AGGREGATES.heatPerEntrenchedRegion * entrenchedCount +
    (s.ratchets.meridianFormed ? AGGREGATES.heatPattern : 0);
  const heat = clamp(heatBase + sumAdd(s, "heat.add", GLOBAL_SCOPE), 0, 100);
  const kReach = clamp(reach / AGGREGATES.reachGripBase, AGGREGATES.kReachClamp[0], AGGREGATES.kReachClamp[1]);
  const kGrip = clamp(
    1 - (grip - AGGREGATES.reachGripBase) * AGGREGATES.kGripSlope,
    AGGREGATES.kGripClamp[0],
    AGGREGATES.kGripClamp[1],
  );
  return { reach, grip, heat, kReach, kGrip };
}

/**
 * Per-tick accumulator for one-time Exposure eventGain contributions
 * (op failures, exposés, spikes, leaks), consumed by updateExposure in
 * step 8c the same day. Created fresh by runTick — never module state.
 */
export interface TickCtx {
  eventGain: { amount: number; region: number | null }[];
}

export function newTickCtx(): TickCtx {
  return { eventGain: [] };
}

export function addEventGain(ctx: TickCtx, amount: number, region: number | null): void {
  ctx.eventGain.push({ amount, region });
}

/** §6.3 Cohesion — daily (step 8a); leak roll if C < 40 (events stream). */
export function updateCohesion(s: SimState, ctx: TickCtx, emit: EmitFn): void {
  const C = pts(s.globals.cohesion);
  const cEq = clamp(
    COHESION.baseEq +
      sumAdd(s, "coh.eq.add", GLOBAL_SCOPE) -
      (pts(s.globals.exposure) >= 80 ? COHESION.reckoningFearPenalty : 0) +
      (s.globals.ip >= 100 ? COHESION.payrollBonus : 0),
    0,
    100,
  );
  const dC =
    clamp(COHESION.convergence * (cEq - C), COHESION.dailyClamp[0], COHESION.dailyClamp[1]) +
    sumAdd(s, "coh.daily.add", GLOBAL_SCOPE) -
    COHESION.overstretchPerOp * s.ops.length;
  s.globals.cohesion = qStat(C + dC);

  const cNow = pts(s.globals.cohesion);
  if (cNow < COHESION.leakThreshold) {
    const pLeak = (COHESION.leakThreshold - cNow) * COHESION.leakPPerPoint;
    if (draw(s.rngStreams, "events") < pLeak) {
      addEventGain(ctx, COHESION.leakExposure, null);
      emit({ type: "LeakSprung", day: s.day, exposureAdd: COHESION.leakExposure });
    }
  }
}

/** §6.1 Exposure — daily (step 8c) + §8d phase ratchets. */
export function updateExposure(s: SimState, ctx: TickCtx, heat: number, emit: EmitFn): void {
  const diff = DIFFICULTY[s.meta.difficulty];
  const heatGain = heat * EXPOSURE.heatToExposure;

  let dripGain = 0;
  for (const rd of REGIONS) {
    const r = s.regions[rd.index - 1]!;
    const E = pts(r.stats.economy);
    if (E < EXPOSURE.dripQualEconomy || r.devTier < EXPOSURE.dripQualDevTier) continue;
    if (isControlled(r)) continue;
    const I = pts(r.stats.influence);
    const w =
      I >= 25 ? EXPOSURE.dripWeights.entrenchedPlus : I > 0 ? EXPOSURE.dripWeights.foothold : EXPOSURE.dripWeights.untouched;
    dripGain += EXPOSURE.dripPerRegion * w * productMult(s, "exposure.region.mult", regionScopes(rd.index));
  }
  dripGain = Math.min(dripGain, EXPOSURE.dripCap);

  let eventGain = 0;
  for (const g of ctx.eventGain) {
    const mult = g.region !== null ? productMult(s, "exposure.region.mult", regionScopes(g.region)) : 1;
    eventGain += g.amount * mult;
  }
  ctx.eventGain.length = 0;

  const exposureNow = pts(s.globals.exposure);
  const passive =
    s.ratchets.aletheiaFormed && exposureNow >= EXPOSURE.reckoningHysteresis
      ? EXPOSURE.reckoningPassive * productMult(s, "exposure.passive.mult", GLOBAL_SCOPE)
      : 0;

  const gross =
    (heatGain + dripGain + eventGain + passive) *
    (s.ratchets.meridianFormed ? EXPOSURE.patternGainMult : 1.0) *
    diff.exposureGain;

  // reductions: standing negative exposure.daily.add (one-time cuts are always
  // delivered in smear form per 03 §7.4, so they arrive through this key too)
  const dailyAdd = sumAdd(s, "exposure.daily.add", GLOBAL_SCOPE);
  const reductions = dailyAdd < 0 ? -dailyAdd : 0;
  const positiveDaily = dailyAdd > 0 ? dailyAdd : 0; // rare; treated as ambient gain

  let dExp = gross + positiveDaily - reductions;
  if (dExp < EXPOSURE.netDeclineFloor) dExp = EXPOSURE.netDeclineFloor;
  const before = s.globals.exposure;
  s.globals.exposure = qStat(exposureNow + dExp);
  if (s.globals.exposure !== before) {
    emit({ type: "ExposureChanged", day: s.day, mpt: s.globals.exposure, delta: s.globals.exposure - before });
  }

  // Step 8d — phase threshold ratchets (one-way)
  const expPts = pts(s.globals.exposure);
  if (!s.ratchets.meridianFormed && expPts >= diff.meridianThreshold) {
    s.ratchets.meridianFormed = true;
    s.ratchets.meridianDay = s.day;
    emit({ type: "MeridianFilesFormed", day: s.day });
    emit({ type: "ExposurePhaseChanged", day: s.day, from: "The Quiet Phase", to: "The Pattern Phase" });
  }
  if (!s.ratchets.aletheiaFormed && expPts >= EXPOSURE.reckoningThreshold) {
    s.ratchets.aletheiaFormed = true;
    s.ratchets.aletheiaDay = s.day;
    emit({ type: "CommissionAletheiaConvened", day: s.day });
    emit({ type: "ExposurePhaseChanged", day: s.day, from: "The Pattern Phase", to: "The Reckoning" });
  }
}

/** §6.2 WSI — monthly gate (step 10c). Returns K_chaos. */
export function updateWsiMonthly(s: SimState, emit: EmitFn): number {
  let num = 0;
  let den = 0;
  for (const rd of REGIONS) {
    const r = s.regions[rd.index - 1]!;
    num += pts(r.stats.stability) * r.populationTenthM;
    den += r.populationTenthM;
  }
  s.globals.wsi = q(num / den);
  const kChaos = kChaosFromWsi(pts(s.globals.wsi));
  emit({ type: "WsiRecomputed", day: s.day, mpt: s.globals.wsi, kChaos });
  return kChaos;
}

export function kChaosFromWsi(wsiPts: number): number {
  return clamp(1 + (WSI.chaosPivot - wsiPts) * WSI.chaosSlope, WSI.chaosClamp[0], WSI.chaosClamp[1]);
}

/** §5.5 Org Operating Tier — monthly gate (step 10d), with the empty-set guard. */
export function updateOrgTierMonthly(s: SimState): void {
  let num = 0;
  let den = 0;
  for (const rd of REGIONS) {
    const r = s.regions[rd.index - 1]!;
    const I = pts(r.stats.influence);
    if (I < 25) continue;
    num += r.devTier * I;
    den += I;
  }
  if (den > 0) s.globals.orgTier = Math.round(num / den);
}
