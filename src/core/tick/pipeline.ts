/**
 * The daily tick pipeline — 03-simulation.md §1.2. Order is normative.
 * Any system not listed here does not run in the simulation.
 */
import { EVENTS } from "../../content/data/tuning";
import { isMonthlyGate, isWeeklyGate } from "../calendar";
import { countControlled } from "../derived";
import { monthlyControlledTrickle, monthlyWsiStreakAward } from "../economy";
import { expireModifiers } from "../modifiers";
import { addModifier } from "../modifiers";
import { draw } from "../rng";
import type { EmitFn, SimEvent, SimState } from "../types";
import { phaseIndex } from "../types";
import { tickElections, weeklyElectionWindowCheck } from "./elections";
import {
  computeAggregates,
  kChaosFromWsi,
  newTickCtx,
  updateCohesion,
  updateExposure,
  updateOrgTierMonthly,
  updateWsiMonthly,
} from "./globals";
import { tickOperations, tickOperativeDisables, tickPendingSpikes, disableOperative } from "./operations";
import {
  updateEconomyMonthly,
  updateInfluence,
  updateInfrastructureMonthly,
  updateIntelActivity,
  updatePublicConfidence,
  updateResistance,
  updateStability,
} from "./regionStats";
import { resistanceActionPass, resistanceSpawnPass, resistanceSpreadPass } from "./resistance";
import { influencePressures, takeSnapshot, updateGroundwork } from "./spread";
import { spawnFlashpoint, tickFlashpoints, tickWindfalls } from "./spawns";
import { detectTransitions } from "./transitions";
import { tickVerdicts } from "./verdicts";
import { pts } from "../fixed";
import { DIFFICULTY, COHESION } from "../../content/data/tuning";

/** Run one full day. Returns the emitted diff events (flushed at step 13). */
export function runTick(s: SimState): SimEvent[] {
  if (s.ended) return [];
  const events: SimEvent[] = [];
  const emit: EmitFn = (e) => events.push(e);
  const ctx = newTickCtx();

  // 1 — advance the clock
  s.day += 1;
  emit({ type: "DayAdvanced", day: s.day });

  // 2 — modifier expiry (stable id order by construction)
  const expired = expireModifiers(s, s.day);
  for (const m of expired) emit({ type: "ModifierExpired", day: s.day, id: m.id, key: m.key, scope: m.scope, source: m.source });

  // 3 — scheduled resolutions
  // 3a pending Exposure spikes
  tickPendingSpikes(s, ctx, emit);
  // 3a' scheduled effects (e.g. Media Blitz decay modifier)
  const dueFx = s.queues.scheduledEffects.filter((f) => f.dueDay <= s.day);
  if (dueFx.length > 0) {
    s.queues.scheduledEffects = s.queues.scheduledEffects.filter((f) => f.dueDay > s.day);
    for (const fx of dueFx) addModifier(s, fx.modifier);
  }
  // 3b event cadence roll (the 08 catalog lands at M7; the draw site and cap
  // exist now so the stream discipline is already in place)
  {
    const kChaos = kChaosFromWsi(pts(s.globals.wsi));
    const pEvent = (EVENTS.dailyPBase + EVENTS.dailyPPerPhase * phaseIndex(s)) * kChaos;
    const u = draw(s.rngStreams, "events");
    if (u < pEvent) {
      emit({ type: "EventSlotRolled", day: s.day }); // no catalog yet — slot burns
    }
  }
  // 3c election-day resolutions
  tickElections(s, emit);

  // 4 — operations progress + resolution (launch order)
  tickOperativeDisables(s);
  tickOperations(s, ctx, emit);

  // 5 — snapshot (post-op-resolution values)
  const snap = takeSnapshot(s);

  // 8b is needed by steps 6-7 as K_reach/K_grip — compute aggregates from the
  // current modifier stack first (worth noting: Heat uses live op counts, so
  // the step-8b re-emit below reports the same values steps 6-7 consumed)
  const agg = computeAggregates(s);

  // 6 — spread: pressures + Groundwork (no RNG)
  const pressures = influencePressures(s, snap);
  updateGroundwork(s, snap, pressures, agg.kReach, emit);

  // 7 — region updates (all inputs from snap, writes quantized)
  updateInfluence(s, snap, pressures, agg.kReach, agg.kGrip, s.globals.orgTier);
  const tierUps = updateResistance(s, snap, DIFFICULTY[s.meta.difficulty].resGrowth, emit);
  for (const region of tierUps) spawnFlashpoint(s, region, "tier-up", emit);
  updateStability(s, snap);
  updatePublicConfidence(s, snap);
  updateIntelActivity(s, snap, phaseIndex(s));

  // 7' — transition detection (awards, milestone Windfalls, flags)
  detectTransitions(s, snap, emit);

  // 8 — global meters
  updateCohesion(s, ctx, emit); // 8a (+ leak roll)
  const agg2 = computeAggregates(s); // 8b
  emit({ type: "OrgAggregatesChanged", day: s.day, reach: agg2.reach, grip: agg2.grip, heat: agg2.heat });
  updateExposure(s, ctx, agg2.heat, emit); // 8c + 8d ratchets

  // 9 — weekly gate
  if (isWeeklyGate(s.day)) {
    const weekSnap = takeSnapshot(s);
    resistanceSpawnPass(s, weekSnap, emit); // 9a pass 1
    resistanceSpreadPass(s, weekSnap, emit); // 9a pass 2
    resistanceActionPass(s, ctx, emit); // 9b
    // 9c defection roll if Cohesion < 25
    const c = pts(s.globals.cohesion);
    if (c < COHESION.defectionThreshold) {
      const pDef = (COHESION.defectionThreshold - c) * COHESION.defectionPPerPoint;
      if (draw(s.rngStreams, "resistance") < pDef) {
        disableOperative(s, COHESION.defectionDisableDays, emit);
        ctx.eventGain.push({ amount: COHESION.defectionExposure, region: null });
      }
    }
    weeklyElectionWindowCheck(s, emit); // 9d
  }

  // 10 — monthly gate
  if (isMonthlyGate(s.day)) {
    updateEconomyMonthly(s); // 10a
    updateInfrastructureMonthly(s); // 10b
    updateWsiMonthly(s, emit); // 10c
    monthlyWsiStreakAward(s, pts(s.globals.wsi), emit);
    monthlyControlledTrickle(s, countControlled(s), emit);
    updateOrgTierMonthly(s); // 10d
  }

  // 11 — spawns
  tickFlashpoints(s, ctx, emit); // 11a
  tickWindfalls(s, emit); // 11b

  // Late event-gain arrivals (weekly exposés, flashpoint escalations, spikes
  // from Extraction failures) that landed after step 8c queue for tomorrow's
  // exposure update — EXCEPT the spec runs steps in this order with exposure
  // consuming what exists at 8c; anything added later this tick is carried.
  if (ctx.eventGain.length > 0) {
    s.queues.pendingSpikes.push(
      ...ctx.eventGain.map((g) => ({
        uid: s.nextUid++,
        amount: g.amount,
        dueDay: s.day + 1,
        region: g.region ?? 0,
        suspendedByOp: null,
      })),
    );
    ctx.eventGain.length = 0;
  }

  // 12 — victory / defeat checks
  tickVerdicts(s, emit);

  // 13 — emit (news templates land at M8; graph samples land with the stats
  // recorder; autosave check is app-layer)
  return events;
}
