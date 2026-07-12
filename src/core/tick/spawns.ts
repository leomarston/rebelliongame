/**
 * Windfall & Flashpoint timing — 03-simulation.md §9 (SIM-T24/T25).
 * Windfall IP values come from 04 (ECO-T03, via economy.ts).
 */
import { DIFFICULTY, FLASHPOINT, WINDFALL_TIMING, WINDFALL_VALUES } from "../../content/data/tuning";
import { pts, q } from "../fixed";
import { GLOBAL_SCOPE, sumAdd } from "../modifiers";
import { draw } from "../rng";
import { countDominatedPlus } from "../derived";
import { creditIP, spawnWindfall, timedWindfallValue } from "../economy";
import type { EmitFn, FlashpointRec, FlashpointSource, SimState } from "../types";
import { phaseIndex } from "../types";
import { addEventGain, type TickCtx } from "./globals";
import { applyTierHysteresis } from "./regionStats";

/** One Flashpoint marker per region; extra triggers stack a badge and reset the clock. */
export function spawnFlashpoint(s: SimState, region: number, source: FlashpointSource, emit: EmitFn): void {
  const clock = DIFFICULTY[s.meta.difficulty].flashpointClock;
  const existing = s.flashpoints.find((f) => f.region === region);
  if (existing) {
    existing.stackCount += 1;
    existing.clockDays = clock;
    existing.dormant = false;
    return;
  }
  const rec: FlashpointRec = {
    uid: s.nextUid++,
    region,
    source,
    clockDays: clock,
    escalations: 0,
    dormant: false,
    stackCount: 1,
  };
  s.flashpoints.push(rec);
  emit({ type: "FlashpointSpawned", day: s.day, uid: rec.uid, region, source, clockDays: clock });
}

/**
 * Resolve all Flashpoints in a region (e.g. a successful Counter-Sweep).
 * A Flashpoint resolved before its first escalation awards a Windfall
 * (ECO-T03, 2 rewarded per region per rolling 360 days).
 */
export function resolveFlashpoints(s: SimState, region: number, emit: EmitFn): void {
  const here = s.flashpoints.filter((f) => f.region === region);
  if (here.length === 0) return;
  s.flashpoints = s.flashpoints.filter((f) => f.region !== region);
  for (const f of here) {
    emit({ type: "FlashpointResolved", day: s.day, uid: f.uid, region, beforeEscalation: f.escalations === 0 });
    if (f.escalations === 0) {
      const key = String(region);
      const rewards = (s.economy.flashpointRewards[key] ?? []).filter((d) => d > s.day - 360);
      if (rewards.length < 2) {
        rewards.push(s.day);
        s.economy.flashpointRewards[key] = rewards;
        spawnWindfall(s, region, "flashpoint-early", WINDFALL_VALUES.flashpointBeforeEscalation, phaseIndex(s), emit);
      } else {
        s.economy.flashpointRewards[key] = rewards;
      }
    }
  }
}

/** Tick step 11a: clocks −1; escalate expired clocks (no RNG). */
export function tickFlashpoints(s: SimState, ctx: TickCtx, emit: EmitFn): void {
  for (const f of s.flashpoints) {
    if (f.dormant) continue;
    f.clockDays -= 1;
    if (f.clockDays > 0) continue;
    f.escalations += 1;
    const r = s.regions[f.region - 1]!;
    switch (f.source) {
      case "tier-up":
        r.stats.resistance = q(Math.min(100, pts(r.stats.resistance) + FLASHPOINT.effects["tier-up"].resistanceAdd));
        applyTierHysteresis(s, f.region, emit);
        break;
      case "expose":
        addEventGain(ctx, FLASHPOINT.effects.expose.exposureAdd, f.region);
        break;
      case "crisis":
        r.stats.stability = q(Math.max(0, pts(r.stats.stability) + FLASHPOINT.effects.crisis.stabilityAdd));
        break;
      case "botch":
        r.stats.intelligenceActivity = q(
          Math.min(100, pts(r.stats.intelligenceActivity) + FLASHPOINT.effects.botch.intelAdd),
        );
        break;
    }
    emit({ type: "FlashpointEscalated", day: s.day, uid: f.uid, region: f.region, count: f.escalations });
    if (f.escalations >= FLASHPOINT.maxEscalations) {
      f.dormant = true;
      emit({ type: "FlashpointDormant", day: s.day, uid: f.uid });
    } else {
      f.clockDays = DIFFICULTY[s.meta.difficulty].flashpointClock; // re-arm
    }
  }
}

/** Tick step 11b: Windfall expiry, then the daily timed-spawn roll (spawns stream). */
export function tickWindfalls(s: SimState, emit: EmitFn): void {
  // Expiry
  const expired = s.windfalls.filter((w) => w.expiresDay <= s.day);
  if (expired.length > 0) {
    s.windfalls = s.windfalls.filter((w) => w.expiresDay > s.day);
    for (const w of expired) {
      if (DIFFICULTY[s.meta.difficulty].windfallExpiryMercy) {
        creditIP(s, "windfall-expiry-mercy", Math.max(1, Math.round(w.baseValue / 2)), emit, { isWindfall: true });
      }
      emit({ type: "WindfallExpired", day: s.day, uid: w.uid });
    }
  }

  // Timed roll — only while under the concurrent cap
  const cap = WINDFALL_TIMING.concurrentCap + Math.round(sumAdd(s, "windfall.cap.add", GLOBAL_SCOPE));
  const active = s.windfalls.length;
  if (active >= cap) return;
  const dominated = countDominatedPlus(s);
  const p = Math.min(WINDFALL_TIMING.spawnPCap, WINDFALL_TIMING.spawnBaseP + WINDFALL_TIMING.spawnPerDominated * dominated);
  if (draw(s.rngStreams, "spawns") >= p) return;

  // Placement draw (consumed either way): Influence-weighted over I >= 25;
  // fallback to I >= 1 when no region is Entrenched+ (SIM-T24).
  const u = draw(s.rngStreams, "spawns");
  let candidates = s.regions
    .map((r, idx) => ({ region: idx + 1, w: pts(r.stats.influence) }))
    .filter((c) => c.w >= 25);
  if (candidates.length === 0) {
    candidates = s.regions
      .map((r, idx) => ({ region: idx + 1, w: pts(r.stats.influence) }))
      .filter((c) => c.w >= 1);
  }
  if (candidates.length === 0) return; // success discarded on empty set
  const total = candidates.reduce((a, c) => a + c.w, 0);
  let acc = 0;
  let chosen = candidates[candidates.length - 1]!.region;
  for (const c of candidates) {
    acc += c.w;
    if (u * total < acc) {
      chosen = c.region;
      break;
    }
  }
  const phase = phaseIndex(s);
  spawnWindfall(s, chosen, "timed", timedWindfallValue(phase), phase, emit);
}
