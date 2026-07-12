/**
 * Region stat updates — 03-simulation.md §4 (SIM-T04..T13).
 * All inputs come from the step-5 snapshot; writes are quantized live values.
 */
import { REGIONS } from "../../content/data/regions";
import {
  ECONOMY_STAT,
  INFLUENCE,
  INFRA_STAT,
  INTEL,
  PUBLIC_CONFIDENCE,
  RESISTANCE,
  STABILITY,
} from "../../content/data/tuning";
import { clamp, pts, q, qStat } from "../fixed";
import { productMult, regionScopes, sumAdd } from "../modifiers";
import type { EmitFn, SimState } from "../types";
import { gateMults, kTier, NEIGHBORS, RESOLVED_EDGES, type Snapshot } from "./spread";

function bandBase(influencePts: number): number {
  if (influencePts >= 90) return INFLUENCE.baseControlledBand;
  if (influencePts >= 60) return INFLUENCE.baseDominated;
  if (influencePts >= 25) return INFLUENCE.baseEntrenched;
  return INFLUENCE.baseFoothold;
}

/** §4.1 Influence — daily, step 7a, for regions with Influence > 0. */
export function updateInfluence(
  s: SimState,
  snap: Snapshot[],
  pressures: number[],
  kReach: number,
  kGrip: number,
  orgTier: number,
): void {
  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    const sn = snap[i]!;
    if (sn.influence <= 0) continue;
    const I = pts(sn.influence);
    const R = pts(sn.resistance);
    const S = pts(sn.stability);
    const F = pts(r.stats.infrastructure);
    const PC = pts(r.stats.publicConfidence);
    const A = pts(sn.intel);
    const scopes = regionScopes(i);

    const kF = INFLUENCE.kfFloor + INFLUENCE.kfSlope * F;
    const kD = Math.max(INFLUENCE.kdFloor, 1 - INFLUENCE.kdPenaltyPerTier * Math.abs(r.devTier - orgTier));
    const neighborInfluences = NEIGHBORS[i]!.map((n) => pts(snap[n]!.influence));
    const meanNeighborI =
      neighborInfluences.length > 0
        ? neighborInfluences.reduce((a, b) => a + b, 0) / neighborInfluences.length
        : 0;
    const kN = Math.min(INFLUENCE.knCap, 1 + INFLUENCE.knSlope * meanNeighborI);
    const kA = 1 / (1 + INFLUENCE.kaCoeff * A);
    const kP = clamp(INFLUENCE.kpBase - INFLUENCE.kpSlope * PC, INFLUENCE.kpClamp[0], INFLUENCE.kpClamp[1]);
    const kR = clamp(1 - INFLUENCE.krSlope * R, INFLUENCE.krFloor, 1.0);

    // inf.growth.add is EXEMPT from inf.growth.mult (03 §4.1 New Canon)
    const growth =
      bandBase(I) * kF * kD * kN * kA * kP * kR * productMult(s, "inf.growth.mult", scopes) +
      sumAdd(s, "inf.growth.add", scopes);

    const spreadIn =
      INFLUENCE.spreadInCoeff * pressures[i]! * kReach * kA * kP * productMult(s, "spread.in.mult", scopes);

    const erosionBase =
      INFLUENCE.erosionPerResistancePt * R +
      (S < 20 ? INFLUENCE.unrestErosion : 0) +
      (S < 10 ? INFLUENCE.collapseErosion : 0);
    const erosion =
      erosionBase *
      kGrip *
      productMult(s, "inf.erosion.mult", scopes) *
      (R >= 60 ? INFLUENCE.frontErosionMult : 1);

    r.stats.influence = qStat(I + growth + spreadIn - erosion);
  }
}

/** §4.2.1 daily growth/decay + §4.2.2 Front leak + tier hysteresis. */
export function updateResistance(
  s: SimState,
  snap: Snapshot[],
  kDiffResGrowth: number,
  emit: EmitFn,
): number[] {
  const tierUps: number[] = [];

  // §4.2.2 — Front leak along edges into regions with R >= 1 (snapshot reads)
  const leak = new Array<number>(25).fill(0);
  for (const e of RESOLVED_EDGES) {
    const gate = gateMults(snap, e.chokepoint);
    for (const [from, to] of [
      [e.a, e.b],
      [e.b, e.a],
    ] as const) {
      const rs = pts(snap[from]!.resistance);
      if (rs < 60) continue;
      if (pts(snap[to]!.resistance) < 1) continue;
      leak[to]! += RESISTANCE.frontLeakCoeff * (rs / 100) * e.w * gate.res;
    }
  }

  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    const sn = snap[i]!;
    const R = pts(sn.resistance);
    if (R <= 0 && leak[i]! === 0) continue;

    let next = R;
    if (R > 0) {
      const S = pts(sn.stability);
      const I = pts(sn.influence);
      const PC = pts(r.stats.publicConfidence);
      const scopes = regionScopes(i);

      const uS = Math.max(0, RESISTANCE.usPivot - S) / RESISTANCE.usPivot;
      const uOcc = (Math.max(0, I - 50) / 50) * (Math.max(0, 50 - PC) / 50);
      // Tier multiplier follows the stored (hysteresis) tier
      const tierMult = RESISTANCE.tierMults[r.resistanceTier]!;

      const growth =
        (RESISTANCE.usWeight * uS + RESISTANCE.uoccWeight * uOcc + sumAdd(s, "res.growth.add", scopes)) *
        tierMult *
        productMult(s, "res.growth.mult", scopes) *
        kDiffResGrowth;
      const decay =
        RESISTANCE.baseDecay +
        (S >= 70 && PC >= 60 ? RESISTANCE.contentmentDecay : 0) +
        sumAdd(s, "res.decay.add", scopes);
      next = R + growth - decay;
    }
    next = clamp(next + leak[i]!, 0, 100);
    r.stats.resistance = q(next);
    applyTierHysteresis(s, i, emit, tierUps);
  }
  return tierUps;
}

/** Tier transitions: gain at 20/40/60, lose below 15/35/55 (SIM-T07). */
export function applyTierHysteresis(s: SimState, region: number, emit: EmitFn, tierUps?: number[]): void {
  const r = s.regions[region - 1]!;
  const R = pts(r.stats.resistance);
  let tier = r.resistanceTier as number;
  while (tier < 3 && R >= RESISTANCE.tierGain[tier]!) tier++;
  while (tier > 0 && R < RESISTANCE.tierLose[tier - 1]!) tier--;
  if (tier !== r.resistanceTier) {
    const from = r.resistanceTier;
    r.resistanceTier = tier as 0 | 1 | 2 | 3;
    emit({ type: "ResistanceTierChanged", day: s.day, region, from, to: tier });
    if (tier > from) tierUps?.push(region);
  }
}

/** §4.3 Stability — daily. */
export function updateStability(s: SimState, snap: Snapshot[]): void {
  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    const sn = snap[i]!;
    const S = pts(sn.stability);
    const E = pts(r.stats.economy);
    const F = pts(r.stats.infrastructure);
    const PC = pts(r.stats.publicConfidence);
    const R = pts(sn.resistance);
    const scopes = regionScopes(i);

    const sEq = clamp(
      STABILITY.eqEconomy * E +
        STABILITY.eqInfrastructure * F +
        STABILITY.eqPublicConfidence * PC +
        STABILITY.eqConst +
        STABILITY.eqResistance * R,
      0,
      100,
    );
    const dS =
      clamp(STABILITY.convergence * (sEq - S), STABILITY.dailyClamp[0], STABILITY.dailyClamp[1]) +
      sumAdd(s, "stab.daily.add", scopes);
    r.stats.stability = qStat(S + dS);
  }
}

/** §4.4 Public Confidence — daily. */
export function updatePublicConfidence(s: SimState, snap: Snapshot[]): void {
  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    const sn = snap[i]!;
    const S = pts(sn.stability);
    const E = pts(r.stats.economy);
    const F = pts(r.stats.infrastructure);
    const PC = pts(r.stats.publicConfidence);
    const R = pts(sn.resistance);
    const scopes = regionScopes(i);

    const pEq = clamp(
      PUBLIC_CONFIDENCE.eqStability * S +
        PUBLIC_CONFIDENCE.eqEconomy * E +
        PUBLIC_CONFIDENCE.eqInfrastructure * F +
        PUBLIC_CONFIDENCE.eqConst,
      0,
      100,
    );
    const dP =
      clamp(
        PUBLIC_CONFIDENCE.convergence * (pEq - PC),
        PUBLIC_CONFIDENCE.dailyClamp[0],
        PUBLIC_CONFIDENCE.dailyClamp[1],
      ) +
      sumAdd(s, "pc.daily.add", scopes) -
      (R >= 60 ? PUBLIC_CONFIDENCE.frontPenalty : 0) -
      (S < 10 ? PUBLIC_CONFIDENCE.collapsePenalty : 0);
    r.stats.publicConfidence = qStat(PC + dP);
  }
}

/** §4.5 Intelligence Activity — daily. */
export function updateIntelActivity(s: SimState, snap: Snapshot[], phaseIdx: number): void {
  for (let i = 1; i <= 24; i++) {
    const rd = REGIONS[i - 1]!;
    const r = s.regions[i - 1]!;
    const sn = snap[i]!;
    const A = pts(sn.intel);
    const I = pts(sn.influence);
    const scopes = regionScopes(i);

    const aBase = INTEL.defaultBasePerTier(r.devTier);
    const recentExpose = s.day - r.lastExposeDay <= INTEL.exposeWindowDays;
    const aTarget = clamp(
      aBase +
        INTEL.influencePull * I +
        INTEL.phaseBump[phaseIdx as 0 | 1 | 2]! +
        (recentExpose ? INTEL.recentExposeBump : 0) -
        (I >= 90 ? INTEL.captureRelief : 0),
      0,
      100,
    );
    const dA =
      clamp(INTEL.convergence * (aTarget - A), INTEL.dailyClamp[0], INTEL.dailyClamp[1]) +
      sumAdd(s, "intel.daily.add", scopes);
    r.stats.intelligenceActivity = qStat(A + dA);
    void rd;
  }
}

/** §4.6 Economy — monthly gate. Anchor = the region's Day-1 Economy (atlas default). */
export function updateEconomyMonthly(s: SimState): void {
  for (let i = 1; i <= 24; i++) {
    const rd = REGIONS[i - 1]!;
    const r = s.regions[i - 1]!;
    const E = pts(r.stats.economy);
    const S = pts(r.stats.stability);
    const R = pts(r.stats.resistance);
    const scopes = regionScopes(i);
    const anchor = rd.start.economy;

    let dE =
      clamp(ECONOMY_STAT.anchorPull * (anchor - E), ECONOMY_STAT.anchorClamp[0], ECONOMY_STAT.anchorClamp[1]) +
      ECONOMY_STAT.stabilityCoeff * ((S - 50) / 50) -
      ECONOMY_STAT.resistanceDrag * (R / 100) -
      (S < 10 ? ECONOMY_STAT.collapsePenalty : 0) +
      sumAdd(s, "econ.monthly.add", scopes);
    dE = clamp(dE, ECONOMY_STAT.monthlyClamp[0], ECONOMY_STAT.monthlyClamp[1]);
    r.stats.economy = qStat(E + dE);
  }
}

/** §4.7 Infrastructure — monthly gate. */
export function updateInfrastructureMonthly(s: SimState): void {
  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    const F = pts(r.stats.infrastructure);
    const E = pts(r.stats.economy);
    const S = pts(r.stats.stability);
    const scopes = regionScopes(i);

    let dF =
      (E >= 60 ? INFRA_STAT.buildHigh : E >= 40 ? INFRA_STAT.buildMid : 0) -
      (S < 20 ? INFRA_STAT.unrestDecay : 0) -
      (S < 10 ? INFRA_STAT.collapseDecay : 0) +
      sumAdd(s, "infra.monthly.add", scopes);
    dF = clamp(dF, INFRA_STAT.monthlyClamp[0], INFRA_STAT.monthlyClamp[1]);
    r.stats.infrastructure = qStat(F + dF);
  }
}
