/**
 * Weekly resistance planning — 03-simulation.md §4.2.3 (SIM-T08), tick step 9a/9b.
 * Draw order is fixed: pass 1 spawn (regions 1-24), pass 2 spread (1-24),
 * then the 06 action pass. The rich 06 organism (postures, leaders, exposés,
 * reclaim) lands at M5 — the action pass currently executes the exposé action
 * only, as the minimal Exposure feedback loop.
 */
import { DIFFICULTY, RESISTANCE } from "../../content/data/tuning";
import { pts, q } from "../fixed";
import { draw } from "../rng";
import type { EmitFn, SimState } from "../types";
import { addEventGain, type TickCtx } from "./globals";
import { applyTierHysteresis } from "./regionStats";
import { NEIGHBORS, type Snapshot } from "./spread";
import { spawnFlashpoint } from "./spawns";

/** Pass 1 — spawn rolls for every region with Resistance == 0, index order. */
export function resistanceSpawnPass(s: SimState, snap: Snapshot[], emit: EmitFn): void {
  const diff = DIFFICULTY[s.meta.difficulty];
  const brutal = s.meta.difficulty === "Brutal" || s.meta.difficulty === "Mythic";

  // Brutal/Mythic: the single eligible region with the lowest Stability gets +0.04
  let weakest = -1;
  if (brutal) {
    let minStab = Infinity;
    for (let i = 1; i <= 24; i++) {
      if (snap[i]!.resistance !== 0) continue;
      const st = snap[i]!.stability;
      if (st < minStab) {
        minStab = st;
        weakest = i;
      }
    }
  }

  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    if (snap[i]!.resistance !== 0) continue;
    const S = pts(snap[i]!.stability);
    const I = pts(snap[i]!.influence);
    const PC = pts(r.stats.publicConfidence);
    const hotNeighbors = Math.min(
      2,
      NEIGHBORS[i]!.filter((n) => pts(snap[n]!.resistance) >= 40).length,
    );
    let p =
      (RESISTANCE.spawnBaseP +
        (S < 40 ? RESISTANCE.spawnLowStability : 0) +
        (I >= 40 && PC < 50 ? RESISTANCE.spawnOccupied : 0) +
        RESISTANCE.spawnPerHotNeighbor * hotNeighbors) *
      diff.resSpawn;
    if (i === weakest) p += RESISTANCE.spawnBrutalWeakestBonus;
    const u = draw(s.rngStreams, "resistance");
    if (u < p) {
      r.stats.resistance = q(RESISTANCE.spawnValue);
      applyTierHysteresis(s, i, emit);
      spawnFlashpoint(s, i, "tier-up", emit);
      emit({ type: "ResistanceSpawned", day: s.day, region: i, value: RESISTANCE.spawnValue });
    }
  }
}

/** Pass 2 — spread rolls for every region with Resistance >= 40, index order. */
export function resistanceSpreadPass(s: SimState, snap: Snapshot[], emit: EmitFn): void {
  for (let i = 1; i <= 24; i++) {
    const R = pts(snap[i]!.resistance);
    if (R < 40) continue;
    const p = R >= 60 ? RESISTANCE.spreadPFront : RESISTANCE.spreadPMovement;
    const u = draw(s.rngStreams, "resistance");
    if (u >= p) continue;

    // Target: adjacent region with highest (100 − S_t) + 20·(I_t ≥ 60) − R_t; ties → lowest index
    let best = -1;
    let bestScore = -Infinity;
    for (const n of [...NEIGHBORS[i]!].sort((a, b) => a - b)) {
      const score =
        100 -
        pts(snap[n]!.stability) +
        (pts(snap[n]!.influence) >= 60 ? 20 : 0) -
        pts(snap[n]!.resistance);
      if (score > bestScore) {
        bestScore = score;
        best = n;
      }
    }
    if (best < 0) continue;
    const target = s.regions[best - 1]!;
    const tR = pts(target.stats.resistance);
    target.stats.resistance = q(tR < 1 ? RESISTANCE.spreadNewValue : Math.min(100, tR + RESISTANCE.spreadExistingAdd));
    applyTierHysteresis(s, best, emit);
    emit({ type: "ResistanceSpread", day: s.day, from: i, to: best });
  }
}

/**
 * Action pass — budget = 1 action per Movement+ region, drawn on the same
 * stream after pass 2. INTERIM until 06's full organism (M5): the only
 * implemented action is the exposé (Exposure +1..+5 via the event channel),
 * executed with P = 0.25 per Movement+ per week.
 */
export function resistanceActionPass(s: SimState, ctx: TickCtx, emit: EmitFn): void {
  for (let i = 1; i <= 24; i++) {
    const r = s.regions[i - 1]!;
    if (r.resistanceTier < 2) continue; // Movement+
    const u = draw(s.rngStreams, "resistance");
    if (u >= 0.25) continue;
    // exposé magnitude scales with tier: Movement +2, Front +4 (within canon +1..+5)
    const magnitude = r.resistanceTier >= 3 ? 4 : 2;
    addEventGain(ctx, magnitude, i);
    r.lastExposeDay = s.day;
    spawnFlashpoint(s, i, "expose", emit);
    emit({ type: "ExposePublished", day: s.day, region: i, magnitude });
  }
}
