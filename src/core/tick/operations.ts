/**
 * Operatives and Operations — 03-simulation.md §7 (SIM-T20/T21/T22).
 * Success is evaluated at completion from live region stats; one draw per
 * resolution on the `operations` stream, in launch order.
 */
import { OPERATION_BY_TYPE } from "../../content/data/operations";
import { DIFFICULTY, ELECTIONS, OPS } from "../../content/data/tuning";
import { clamp, pts, q } from "../fixed";
import { GLOBAL_SCOPE, addModifier, opTypeScopes, productMult, regionScopes, sumAdd } from "../modifiers";
import { draw } from "../rng";
import type { ActiveOp, EmitFn, SimState } from "../types";
import { PERMANENT } from "../types";
import { addEventGain, type TickCtx } from "./globals";
import { applyTierHysteresis } from "./regionStats";
import { resolveFlashpoints, spawnFlashpoint } from "./spawns";

export type OpOutcome = "CRITICAL" | "SUCCESS" | "FAILURE" | "BOTCH";

/** §7.3 outcome banding: crit band 15% of P; botch band 25% of the failure range. */
export function classifyOutcome(P: number, u100: number): OpOutcome {
  if (u100 < OPS.critBand * P) return "CRITICAL";
  if (u100 < P) return "SUCCESS";
  if (u100 >= 100 - OPS.botchBand * (100 - P)) return "BOTCH";
  return "FAILURE";
}

/** Operative pool accounting (03 §7.1). */
export function operativeCap(s: SimState): number {
  const cap = s.globals.operativeCapBase + sumAdd(s, "operative.cap.add", GLOBAL_SCOPE);
  return Math.min(OPS.poolHardMax, Math.max(0, Math.round(cap)));
}

export function freeOperatives(s: SimState): number {
  return operativeCap(s) - s.ops.length - s.globals.operativeDisabledUntil.length;
}

/** A disable claims a free slot, else queues FIFO (clock starts at claim). */
export function disableOperative(s: SimState, days: number, emit: EmitFn): void {
  if (freeOperatives(s) > 0) {
    s.globals.operativeDisabledUntil.push(s.day + days);
    emit({ type: "OperativeDefected", day: s.day, untilDay: s.day + days });
  } else {
    s.globals.pendingDisables.push(days);
  }
}

/** Release expired disable clocks; claim queued disables from freed slots. */
export function tickOperativeDisables(s: SimState): void {
  s.globals.operativeDisabledUntil = s.globals.operativeDisabledUntil.filter((until) => until > s.day);
  while (s.globals.pendingDisables.length > 0 && freeOperatives(s) > 0) {
    const days = s.globals.pendingDisables.shift()!;
    s.globals.operativeDisabledUntil.push(s.day + days);
  }
}

/** §7.3 success chance, computed at completion from live stats. */
export function opSuccessChance(s: SimState, op: ActiveOp): number {
  const def = OPERATION_BY_TYPE.get(op.type)!;
  const r = s.regions[op.region - 1]!;
  const scopes = opTypeScopes(op.type);
  return clamp(
    def.basePct +
      def.cI * pts(r.stats.influence) +
      def.cA * pts(r.stats.intelligenceActivity) +
      def.cR * pts(r.stats.resistance) +
      sumAdd(s, "op.success.add", scopes) +
      DIFFICULTY[s.meta.difficulty].opSuccessAdd,
    OPS.pClamp[0],
    OPS.pClamp[1],
  );
}

/** Tick step 4: progress all ops in launch order; resolve completions. */
export function tickOperations(s: SimState, ctx: TickCtx, emit: EmitFn): void {
  const resolving: ActiveOp[] = [];
  for (const op of s.ops) {
    op.progress += 1;
    if (op.progress >= op.duration) resolving.push(op);
  }
  for (const op of resolving) {
    const P = opSuccessChance(s, op);
    const u = draw(s.rngStreams, "operations") * 100;
    const outcome = classifyOutcome(P, u);
    applyOpPayload(s, ctx, op, outcome, emit);
    s.ops = s.ops.filter((o) => o.uid !== op.uid);
    emit({ type: "OperationResolved", day: s.day, uid: op.uid, opType: op.type, region: op.region, outcome, pFinal: P });
  }
  if (resolving.length > 0) tickOperativeDisables(s); // freed slots may satisfy queued disables
}

/** §7.4 payloads (SIM-T22); crit multiplies numeric payload magnitudes ×1.5. Exported for tests. */
export function applyOpPayload(s: SimState, ctx: TickCtx, op: ActiveOp, outcome: OpOutcome, emit: EmitFn): void {
  const def = OPERATION_BY_TYPE.get(op.type)!;
  const r = s.regions[op.region - 1]!;
  const success = outcome === "CRITICAL" || outcome === "SUCCESS";
  const m = outcome === "CRITICAL" ? OPS.critPayloadMult : 1;
  const regionScope = `region:${op.region}`;
  const src = `op:${op.type}:${op.uid}`;

  if (!success) {
    // Failure Exposure by risk band (Extraction handles its own arithmetic below)
    if (op.type !== "Extraction") {
      addEventGain(ctx, OPS.failureExposure[def.risk], op.region);
    }
    if (outcome === "BOTCH") {
      spawnFlashpoint(s, op.region, "botch", emit);
    }
  }

  switch (op.type) {
    case "Infiltrate": {
      if (success) {
        if (r.stats.influence === 0) {
          r.stats.influence = q(3.0 * (outcome === "CRITICAL" ? 1 : 1)); // bypass value is fixed
        } else {
          addModifier(s, { key: "inf.growth.add", op: "ADD", value: 0.25 * m, scope: regionScope, expiresOnDay: s.day + 60, source: src });
        }
      } else {
        addModifier(s, { key: "intel.daily.add", op: "ADD", value: 0.1, scope: regionScope, expiresOnDay: s.day + 30, source: src });
      }
      break;
    }
    case "Media Blitz": {
      if (success) {
        addModifier(s, { key: "pc.daily.add", op: "ADD", value: 1.2 * m, scope: regionScope, expiresOnDay: s.day + 8, source: src });
        s.queues.scheduledEffects.push({
          id: s.nextUid++,
          dueDay: s.day + 8,
          kind: "modifier",
          modifier: { key: "pc.daily.add", op: "ADD", value: -0.4, scope: regionScope, expiresOnDay: s.day + 8 + 12, source: src + ":decay", stackRule: "REFRESH" },
        });
        addModifier(s, { key: "inf.growth.add", op: "ADD", value: 0.1 * m, scope: regionScope, expiresOnDay: s.day + 20, source: src + ":inf" });
      } else {
        r.stats.publicConfidence = Math.max(0, r.stats.publicConfidence - q(2.0));
      }
      break;
    }
    case "Counter-Sweep": {
      if (success) {
        const R = pts(r.stats.resistance);
        const reduction = (0.25 * R + 5) * m; // crit scales the reduction term
        r.stats.resistance = q(Math.max(0, R - reduction));
        applyTierHysteresis(s, op.region, emit);
        resolveFlashpoints(s, op.region, emit);
      } else {
        r.stats.resistance = q(Math.min(100, pts(r.stats.resistance) + 3.0));
        applyTierHysteresis(s, op.region, emit);
      }
      break;
    }
    case "Election Levers": {
      const slot = s.queues.electionCalendar.find((e) => e.region === op.region);
      if (success) {
        addModifier(s, {
          key: "election.swing.add",
          op: "ADD",
          value: ELECTIONS.leversSwing * m,
          scope: regionScope,
          expiresOnDay: slot ? slot.nextElectionDay + 1 : s.day + 60,
          source: src,
        });
        if (slot) slot.leversLandedDay = s.day;
      } else {
        addModifier(s, {
          key: "election.swing.add",
          op: "ADD",
          value: -6,
          scope: regionScope,
          expiresOnDay: slot ? slot.nextElectionDay + 1 : s.day + 60,
          source: src,
        });
        r.stats.publicConfidence = Math.max(0, r.stats.publicConfidence - q(3.0));
      }
      break;
    }
    case "Financial Injection": {
      if (success) {
        addModifier(s, { key: "econ.monthly.add", op: "ADD", value: 3 * m, scope: regionScope, expiresOnDay: s.day + 90, source: src });
        addModifier(s, { key: "stab.daily.add", op: "ADD", value: 0.15 * m, scope: regionScope, expiresOnDay: s.day + 60, source: src + ":stab" });
      }
      break;
    }
    case "Leverage Dossier": {
      // Notables land at M5/M6; the leader-removal payload applies then.
      if (success) {
        addModifier(s, { key: "res.growth.mult", op: "MULT", value: 0.7, scope: regionScope, expiresOnDay: s.day + 90, source: src });
      } else {
        addModifier(s, { key: "res.growth.add", op: "ADD", value: 0.05, scope: regionScope, expiresOnDay: s.day + 30, source: src });
      }
      break;
    }
    case "Disinformation": {
      if (success) {
        if (s.ratchets.aletheiaFormed) {
          addModifier(s, { key: "exposure.passive.mult", op: "MULT", value: 0, scope: "global", expiresOnDay: s.day + 10, source: src });
        } else {
          addModifier(s, { key: "exposure.region.mult", op: "MULT", value: 0.3, scope: regionScope, expiresOnDay: s.day + 45, source: src + ":region" });
        }
        // −2.0 delivered smeared so the −0.5/day floor cannot clip it (03 §6.1)
        addModifier(s, { key: "exposure.daily.add", op: "ADD", value: -0.5, scope: "global", expiresOnDay: s.day + 4, source: src });
      }
      break;
    }
    case "Extraction": {
      const spike = s.queues.pendingSpikes.find((sp) => sp.suspendedByOp === op.uid);
      if (success) {
        if (spike) s.queues.pendingSpikes = s.queues.pendingSpikes.filter((sp) => sp.uid !== spike.uid);
        s.globals.cohesion = q(Math.min(100, pts(s.globals.cohesion) + 3.0 * m));
      } else {
        if (spike) {
          addEventGain(ctx, spike.amount, spike.region); // the spike fires today
          s.queues.pendingSpikes = s.queues.pendingSpikes.filter((sp) => sp.uid !== spike.uid);
        }
        addEventGain(ctx, OPS.extractionFailureEvidence, op.region); // +8 total = spike 6 + evidence 2
      }
      break;
    }
  }
}

/** Tick step 3a: pending Exposure spikes due today (suspended ones wait for their op). */
export function tickPendingSpikes(s: SimState, ctx: TickCtx, emit: EmitFn): void {
  const due = s.queues.pendingSpikes.filter((sp) => sp.dueDay <= s.day && sp.suspendedByOp === null);
  for (const sp of due) {
    addEventGain(ctx, sp.amount, sp.region === 0 ? null : sp.region);
    emit({ type: "SpikeFired", day: s.day, amount: sp.amount, region: sp.region });
  }
  if (due.length > 0) {
    s.queues.pendingSpikes = s.queues.pendingSpikes.filter((sp) => !(sp.dueDay <= s.day && sp.suspendedByOp === null));
  }
}
