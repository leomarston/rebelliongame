/**
 * SimCommands — 15-architecture.md §2.5. Validated pure; applied
 * synchronously between ticks. Rejection returns a reason for the UI's
 * disabled state — never a silent no-op.
 */
import { OPERATION_BY_TYPE } from "../content/data/operations";
import { OPS } from "../content/data/tuning";
import type { OpType } from "../content/types";
import { collectWindfall, debitIP, opSurchargeMult, recordOpLaunch } from "./economy";
import { pts } from "./fixed";
import { opTypeScopes, productMult } from "./modifiers";
import { freeOperatives } from "./tick/operations";
import type { EmitFn, SimState } from "./types";

export type CommandResult = { ok: true } | { ok: false; reason: string };

export function opCost(s: SimState, type: OpType): number {
  const def = OPERATION_BY_TYPE.get(type)!;
  const surcharge = opSurchargeMult(s, type);
  const mult = productMult(s, "op.cost.mult", opTypeScopes(type));
  return Math.max(1, Math.round(def.costIP * surcharge * mult));
}

export function validateLaunch(s: SimState, type: OpType, region: number): CommandResult {
  if (s.ended) return { ok: false, reason: "the run has ended" };
  const def = OPERATION_BY_TYPE.get(type);
  if (!def) return { ok: false, reason: "unknown operation" };
  if (region < 1 || region > 24) return { ok: false, reason: "invalid region" };
  if (freeOperatives(s) <= 0) return { ok: false, reason: "no free Operative" };
  const cost = opCost(s, type);
  if (cost > s.globals.ip) return { ok: false, reason: "insufficient IP" };

  // Target validity (SIM-T20)
  const r = s.regions[region - 1]!;
  const I = pts(r.stats.influence);
  const R = pts(r.stats.resistance);
  switch (type) {
    case "Infiltrate":
      if (I >= 60) return { ok: false, reason: "Influence already ≥ 60" };
      break;
    case "Media Blitz":
      if (I < 1) return { ok: false, reason: "requires Influence ≥ 1" };
      break;
    case "Counter-Sweep":
      if (R < 10) return { ok: false, reason: "requires Resistance ≥ 10" };
      break;
    case "Election Levers": {
      const slot = s.queues.electionCalendar.find((e) => e.region === region);
      if (!slot) return { ok: false, reason: "no elections in this region" };
      const daysOut = slot.nextElectionDay - s.day;
      if (daysOut < 15 || daysOut > 45) return { ok: false, reason: "election not in the 15-45 day window" };
      break;
    }
    case "Financial Injection":
      break;
    case "Leverage Dossier":
      // Notables land at M5/M6
      return { ok: false, reason: "no hostile Notable identified (system arrives with the resistance organism)" };
    case "Disinformation":
      break;
    case "Extraction": {
      const spike = s.queues.pendingSpikes.find((sp) => sp.suspendedByOp === null);
      if (!spike) return { ok: false, reason: "no pending burned-asset spike" };
      break;
    }
  }
  return { ok: true };
}

export function launchOperation(s: SimState, type: OpType, region: number, emit: EmitFn): CommandResult {
  const valid = validateLaunch(s, type, region);
  if (!valid.ok) return valid;
  const def = OPERATION_BY_TYPE.get(type)!;
  const cost = opCost(s, type);
  if (!debitIP(s, `op:${type}`, cost, emit)) return { ok: false, reason: "insufficient IP" };
  recordOpLaunch(s, type);

  const duration = Math.max(
    OPS.minDuration,
    Math.round(def.durationDays * productMult(s, "op.duration.mult", opTypeScopes(type))),
  );
  const uid = s.nextUid++;
  s.ops.push({ uid, type, region, launchDay: s.day, duration, progress: 0 });

  // An Extraction suspends the spike it targets (03 §7.4)
  if (type === "Extraction") {
    const spike = s.queues.pendingSpikes.find((sp) => sp.suspendedByOp === null);
    if (spike) spike.suspendedByOp = uid;
  }

  emit({ type: "OperationLaunched", day: s.day, uid, opType: type, region, durationDays: duration, costIP: cost });
  return { ok: true };
}

/** Abort before day 1 completes: 50% refund, Operative released (03 §7.2). */
export function abortOperation(s: SimState, uid: number, emit: EmitFn): CommandResult {
  const op = s.ops.find((o) => o.uid === uid);
  if (!op) return { ok: false, reason: "no such operation" };
  if (op.progress > 1) return { ok: false, reason: "operations cannot be recalled after day 1" };
  const def = OPERATION_BY_TYPE.get(op.type)!;
  s.ops = s.ops.filter((o) => o.uid !== uid);
  const spike = s.queues.pendingSpikes.find((sp) => sp.suspendedByOp === uid);
  if (spike) spike.suspendedByOp = null;
  s.globals.ip = Math.min(9999, s.globals.ip + Math.round(def.costIP * OPS.abortRefundRate));
  emit({ type: "OperationAborted", day: s.day, uid });
  return { ok: true };
}

export function collectWindfallCommand(s: SimState, uid: number, emit: EmitFn): CommandResult {
  const credit = collectWindfall(s, uid, emit);
  if (credit === null) return { ok: false, reason: "no such Windfall" };
  return { ok: true };
}
