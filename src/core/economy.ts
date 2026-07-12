/**
 * The IP economy — 04-influence-economy.md.
 * creditIP pipeline (§1.1), direct awards (ECO-T02), Windfall values &
 * saturation (ECO-T03/T04/T05), repeat-op surcharge (ECO-T10).
 * NOTE: regional Windfall riders (02 atlas bonuses) land with the regional
 * bonus system; pipeline step 2 is a pass-through until then.
 */
import {
  DIFFICULTY,
  IP_AWARDS,
  REPEAT_OP,
  SATURATION,
  WINDFALL_TIMING,
  WINDFALL_VALUES,
} from "../content/data/tuning";
import type { OpType } from "../content/types";
import { GLOBAL_SCOPE, productMult } from "./modifiers";
import type { EmitFn, SimState, WindfallRec } from "./types";

/** §1.1 pipeline steps 3-5 and 8 (steps 2/6/7 are Windfall-specific). */
export function creditIP(
  s: SimState,
  source: string,
  base: number,
  emit: EmitFn,
  opts?: { isWindfall?: boolean; saturationMult?: number; decaySubtract?: number },
): number {
  let v = base;
  if (opts?.isWindfall) {
    v *= productMult(s, "windfall.ip.mult", GLOBAL_SCOPE);
  }
  v *= productMult(s, "ip.gain.mult", GLOBAL_SCOPE) * DIFFICULTY[s.meta.difficulty].ipGainMult;
  v = Math.max(1, Math.round(v)); // round half-up, min 1
  if (opts?.saturationMult !== undefined && opts.saturationMult !== 1) {
    v = Math.max(1, Math.round(v * opts.saturationMult));
  }
  if (opts?.decaySubtract !== undefined && opts.decaySubtract > 0) {
    v = Math.max(1, v - opts.decaySubtract);
  }
  const credit = Math.min(v, 9999 - s.globals.ip);
  if (credit > 0) {
    s.globals.ip += credit;
    emit({ type: "IpCredited", day: s.day, source, base, final: credit });
  }
  return credit;
}

export function debitIP(s: SimState, sink: string, amount: number, emit: EmitFn): boolean {
  if (amount > s.globals.ip) return false;
  s.globals.ip -= amount;
  emit({ type: "IpDebited", day: s.day, sink, amount });
  return true;
}

// ——— ECO-T02 direct awards (once-flags are permanent per region) ———

export function awardOnce(s: SimState, flag: string, source: string, amount: number, emit: EmitFn): boolean {
  if (s.economy.onceFlags[flag]) return false;
  s.economy.onceFlags[flag] = true;
  creditIP(s, source, amount, emit);
  return true;
}

/** Mark a once-flag consumed without paying (e.g. the start region's Foothold). */
export function consumeFlag(s: SimState, flag: string): void {
  s.economy.onceFlags[flag] = true;
}

export function hasFlag(s: SimState, flag: string): boolean {
  return s.economy.onceFlags[flag] === true;
}

// ——— Windfalls ———

export function spawnWindfall(
  s: SimState,
  region: number,
  source: WindfallRec["source"],
  baseValue: number,
  phase: 0 | 1 | 2,
  emit: EmitFn,
): WindfallRec {
  const rec: WindfallRec = {
    uid: s.nextUid++,
    region,
    source,
    baseValue,
    phaseAtSpawn: phase,
    spawnDay: s.day,
    expiresDay: s.day + WINDFALL_TIMING.lifetimeDays,
  };
  s.windfalls.push(rec);
  emit({
    type: "WindfallSpawned",
    day: s.day,
    uid: rec.uid,
    region,
    source,
    valueIP: baseValue,
    expiresDay: rec.expiresDay,
  });
  return rec;
}

export function timedWindfallValue(phase: 0 | 1 | 2): number {
  return WINDFALL_VALUES.timed[phase];
}

/** ECO-T04: −1 IP per elapsed day within the final 5 days of lifetime. */
export function windfallDecayDays(w: WindfallRec, day: number): number {
  const lifetime = w.expiresDay - w.spawnDay;
  const age = day - w.spawnDay;
  const decayStart = lifetime - WINDFALL_TIMING.decayWindowDays;
  return Math.max(0, age - decayStart);
}

/** ECO-T05 saturation tier for the NEXT timed collection (rolling 30 days). */
export function saturationMult(s: SimState): number {
  const diff = DIFFICULTY[s.meta.difficulty];
  const windowStart = s.day - SATURATION.windowDays;
  const n = s.economy.saturationCollections.filter((d) => d > windowStart).length;
  if (n < diff.saturationFullEnd) return SATURATION.fullMult;
  if (n < diff.saturationHalfEnd) return SATURATION.halfMult;
  return SATURATION.quarterMult;
}

/** Collect a Windfall (command or auto-collect). Returns the credit, or null if missing. */
export function collectWindfall(s: SimState, uid: number, emit: EmitFn): number | null {
  const idx = s.windfalls.findIndex((w) => w.uid === uid);
  if (idx < 0) return null;
  const w = s.windfalls[idx]!;
  const isTimed = w.source === "timed";
  const sat = isTimed ? saturationMult(s) : 1;
  const credit = creditIP(s, `windfall:${w.source}`, w.baseValue, emit, {
    isWindfall: true,
    saturationMult: sat,
    decaySubtract: windfallDecayDays(w, s.day),
  });
  if (isTimed) s.economy.saturationCollections.push(s.day);
  s.windfalls.splice(idx, 1);
  emit({ type: "WindfallCollected", day: s.day, uid, credit });
  return credit;
}

// ——— ECO-T10 repeat-op surcharge ———

export function opSurchargeMult(s: SimState, opType: OpType): number {
  if (opType === REPEAT_OP.exemptOp) return 1;
  const windowStart = s.day - REPEAT_OP.windowDays;
  const launches = (s.economy.opLaunches[opType] ?? []).filter((d) => d > windowStart).length;
  const step = DIFFICULTY[s.meta.difficulty].repeatOpSurchargeStep;
  return 1 + Math.min(REPEAT_OP.cap, launches * step);
}

export function recordOpLaunch(s: SimState, opType: OpType): void {
  const arr = s.economy.opLaunches[opType] ?? (s.economy.opLaunches[opType] = []);
  arr.push(s.day);
  // prune outside the window to keep saves small
  const windowStart = s.day - REPEAT_OP.windowDays;
  s.economy.opLaunches[opType] = arr.filter((d) => d > windowStart);
}

// ——— Monthly award hooks (ECO-T02) ———

export function monthlyWsiStreakAward(s: SimState, wsiPts: number, emit: EmitFn): void {
  if (wsiPts >= IP_AWARDS.wsiStreakThreshold) {
    s.economy.wsiStreak += 1;
    const amount = Math.min(IP_AWARDS.wsiStreakCap, IP_AWARDS.wsiStreakBase + (s.economy.wsiStreak - 1));
    creditIP(s, "wsi-streak", amount, emit);
  } else {
    s.economy.wsiStreak = 0;
  }
}

export function monthlyControlledTrickle(s: SimState, controlledCount: number, emit: EmitFn): void {
  const amount = Math.min(IP_AWARDS.controlledTrickleCap, controlledCount * IP_AWARDS.controlledTricklePerRegion);
  if (amount > 0) creditIP(s, "controlled-trickle", amount, emit);
}
