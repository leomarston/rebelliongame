/**
 * Victory / defeat checks — tick step 12, evaluated in the canon order
 * (03 §1.2; canon §5.4). Defeat beats victory on the same day by ordering.
 */
import { pts } from "../fixed";
import { isControlled } from "../derived";
import type { EmitFn, SimState } from "../types";

export function tickVerdicts(s: SimState, emit: EmitFn): void {
  // 12a — The Reckoning Completes
  if (pts(s.globals.exposure) >= 100) {
    return end(s, "The Reckoning Completes", emit);
  }
  // 12b — World Collapse
  const collapsed = s.regions.filter((r) => pts(r.stats.stability) < 10).length;
  if (collapsed >= 12) {
    return end(s, "World Collapse", emit);
  }
  // 12c — Eradication
  if (s.day > 30) {
    const maxInfluence = Math.max(...s.regions.map((r) => pts(r.stats.influence)));
    if (maxInfluence < 5) {
      return end(s, "Eradication", emit);
    }
  }
  // 12d — Silent Hegemony
  if (s.regions.every((r) => pts(r.stats.influence) >= 60)) {
    return end(s, "Silent Hegemony", emit);
  }
  // 12e — Mandate of Silence
  let controlledPop = 0;
  let totalPop = 0;
  for (const r of s.regions) {
    totalPop += r.populationTenthM;
    if (isControlled(r)) controlledPop += r.populationTenthM;
  }
  const share = controlledPop / totalPop;
  if (share >= 0.8 && pts(s.globals.exposure) < 50) {
    s.ratchets.mandateStreak += 1;
    emit({ type: "MandateProgress", day: s.day, streakDays: s.ratchets.mandateStreak, popShare: share });
    if (s.ratchets.mandateStreak >= 365) {
      return end(s, "Mandate of Silence", emit);
    }
  } else {
    s.ratchets.mandateStreak = 0;
  }
}

function end(s: SimState, verdict: string, emit: EmitFn): void {
  s.ended = { verdict, day: s.day };
  emit({ type: "GameEnded", day: s.day, verdict });
}
