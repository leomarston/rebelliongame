/**
 * The spread model — 03-simulation.md §5.
 * Pressure along the atlas graph, chokepoint gates (ATLAS-GATE tables,
 * 02 §6.3), tier matching, and Groundwork seeding of Untouched regions.
 */
import { EDGES } from "../../content/data/edges";
import { REGIONS } from "../../content/data/regions";
import { GROUNDWORK, INFLUENCE, SPREAD } from "../../content/data/tuning";
import { clamp, pts, q } from "../fixed";
import { productMult, regionScopes } from "../modifiers";
import type { EmitFn, SimState } from "./../types";

interface ResolvedEdge {
  a: number; // region index 1-24
  b: number;
  w: number; // route-type weight
  chokepoint: "Maylaru Straits" | "Qassara Canal" | "Kestrel Air Hub" | null;
}

const INDEX_BY_CODE = new Map(REGIONS.map((r) => [r.code, r.index]));

export const RESOLVED_EDGES: ResolvedEdge[] = EDGES.map((e) => ({
  a: INDEX_BY_CODE.get(e.a)!,
  b: INDEX_BY_CODE.get(e.b)!,
  w: e.type === "land" ? SPREAD.wLand : e.type === "sea" ? SPREAD.wSea : SPREAD.wAir,
  chokepoint: e.chokepoint ?? null,
}));

/** Neighbor lists over ALL edge types (used by K_N in §4.1). */
export const NEIGHBORS: number[][] = (() => {
  const n: number[][] = Array.from({ length: 25 }, () => []);
  for (const e of RESOLVED_EDGES) {
    n[e.a]!.push(e.b);
    n[e.b]!.push(e.a);
  }
  return n;
})();

export interface GateMults {
  inf: number;
  res: number;
}

/**
 * Chokepoint gate states per ATLAS-GATE-MAYLARU / -QASSARA / -KESTREL
 * (02 §6.3), evaluated daily from the snapshot. Host regions:
 * Maylaru 15, Qassara 9, Kestrel Isles 4.
 * NOTE (INTERIM): Qassara state D's "+30-day spread lag" is modeled as the
 * x0.25 multiplier only; the lag queue lands with the Canal Blockage event (M7).
 */
export function gateMults(
  snap: { influence: number; resistance: number; stability: number; intel: number }[],
  chokepoint: ResolvedEdge["chokepoint"],
): GateMults {
  if (!chokepoint) return { inf: 1, res: 1 };
  if (chokepoint === "Maylaru Straits") {
    const h = snap[15]!;
    if (pts(h.stability) < 20) return { inf: 0, res: 0 }; // D — Closed
    if (pts(h.influence) >= 60) return { inf: 2.0, res: 0 }; // B — Warden
    if (pts(h.resistance) >= 60) return { inf: 0, res: 1.5 }; // C — Hostile
    return { inf: 0.5, res: 0.5 }; // A — Default
  }
  if (chokepoint === "Qassara Canal") {
    const h = snap[9]!;
    if (pts(h.stability) < 20) return { inf: 0.25, res: 0.25 }; // D — Closed (lag: see note)
    if (pts(h.influence) >= 60) return { inf: 1.5, res: 0.5 }; // B — Tolled
    return { inf: 0.5, res: 0.5 }; // A — Default
  }
  // Kestrel Air Hub — never closes; disposition only
  const h = snap[4]!;
  if (pts(h.influence) >= 60) return { inf: 1.25, res: 1.25 }; // B — Aligned
  if (pts(h.intel) >= 80 && pts(h.influence) < 25) return { inf: 0.5, res: 0.5 }; // C — Screening
  return { inf: 0.5, res: 0.5 }; // A — Default
}

export function kTier(dA: number, dB: number): number {
  return Math.max(SPREAD.kTierFloor, 1 - SPREAD.kTierPenalty * Math.abs(dA - dB));
}

export interface Snapshot {
  influence: number;
  resistance: number;
  stability: number;
  intel: number;
  devTier: number;
}

export function takeSnapshot(s: SimState): Snapshot[] {
  const snap: Snapshot[] = new Array(25);
  for (const rd of REGIONS) {
    const r = s.regions[rd.index - 1]!;
    snap[rd.index] = {
      influence: r.stats.influence,
      resistance: r.stats.resistance,
      stability: r.stats.stability,
      intel: r.stats.intelligenceActivity,
      devTier: r.devTier,
    };
  }
  return snap;
}

/**
 * Influence pressure per target region (03 §5.2), from the snapshot:
 * pressure(t) = Σ over edges (s,t) with I_s >= 25:
 *   (I_s/100) × W × gate.inf × K_tier × Π(spread.out.mult on s)
 */
export function influencePressures(s: SimState, snap: Snapshot[]): number[] {
  const p = new Array<number>(25).fill(0);
  for (const e of RESOLVED_EDGES) {
    const gate = gateMults(snap, e.chokepoint);
    for (const [from, to] of [
      [e.a, e.b],
      [e.b, e.a],
    ] as const) {
      const sender = snap[from]!;
      if (pts(sender.influence) < SPREAD.senderThreshold) continue;
      const outMult = productMult(s, "spread.out.mult", regionScopes(from));
      p[to]! +=
        (pts(sender.influence) / 100) *
        e.w *
        gate.inf *
        kTier(sender.devTier, snap[to]!.devTier) *
        outMult;
    }
  }
  return p;
}

/**
 * Groundwork update for Influence-0 regions (03 §5.3), tick step 6.
 * Fill = 3.0 × pressure × K_reach × K_A(t) × K_P(t); decay 1/day without pressure.
 * Conversion at 100 -> Influence 1.000.
 */
export function updateGroundwork(
  s: SimState,
  snap: Snapshot[],
  pressures: number[],
  kReach: number,
  emit: EmitFn,
): number[] {
  const converted: number[] = [];
  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    if (r.stats.influence !== 0) continue;
    const pressure = pressures[i]!;
    let g = pts(s.groundwork[i - 1]!);
    if (pressure > 0) {
      const kA = 1 / (1 + INFLUENCE.kaCoeff * pts(snap[i]!.intel));
      const regionPC = pts(s.regions[i - 1]!.stats.publicConfidence);
      const kP = clamp(INFLUENCE.kpBase - INFLUENCE.kpSlope * regionPC, INFLUENCE.kpClamp[0], INFLUENCE.kpClamp[1]);
      g += GROUNDWORK.fillCoeff * pressure * kReach * kA * kP;
    } else {
      g = Math.max(0, g - GROUNDWORK.decayPerDay);
    }
    if (g >= GROUNDWORK.conversionThreshold) {
      r.stats.influence = q(GROUNDWORK.convertedInfluence);
      s.groundwork[i - 1] = 0;
      converted.push(i);
      emit({ type: "GroundworkConverted", day: s.day, region: i });
    } else {
      s.groundwork[i - 1] = q(g);
    }
  }
  return converted;
}
