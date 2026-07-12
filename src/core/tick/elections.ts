/**
 * Election hook — 03-simulation.md §8.2 (SIM-T27).
 * Dates are deterministic from the atlas calendar (no init draw).
 * INTERIM RESOLUTION MATH: the full 07 politics engine (factions, polls,
 * turnout, policies, coups) lands at M6; until then election day resolves
 * friendly/hostile with one draw on the `elections` stream and applies the
 * SIM-T27 payloads. The interim vote model keeps the correct inputs
 * (Influence, Resistance, swing, difficulty lean) so tuning carries over.
 */
import { REGIONS } from "../../content/data/regions";
import { DIFFICULTY, ELECTIONS, IP_AWARDS, WINDFALL_VALUES } from "../../content/data/tuning";
import { clamp, pts } from "../fixed";
import { addModifier, regionScopes, sumAdd } from "../modifiers";
import { draw } from "../rng";
import { creditIP, hasFlag, spawnWindfall } from "../economy";
import type { ElectionSlot, EmitFn, SimState } from "../types";
import { phaseIndex } from "../types";

export function initElectionCalendar(): ElectionSlot[] {
  const slots: ElectionSlot[] = [];
  for (const rd of REGIONS) {
    if (rd.start.government !== "electoral") continue;
    slots.push({
      region: rd.index,
      nextElectionDay: rd.start.firstElectionDay!,
      cadenceDays: rd.start.electionCadenceDays!,
      surfaced: false,
      leversLandedDay: -1,
    });
  }
  return slots;
}

/** Tick step 3c: resolve elections due today. */
export function tickElections(s: SimState, emit: EmitFn): void {
  for (const slot of s.queues.electionCalendar) {
    if (slot.nextElectionDay !== s.day) continue;
    resolveElection(s, slot, emit);
    slot.nextElectionDay = s.day + slot.cadenceDays;
    slot.surfaced = false;
    slot.leversLandedDay = -1;
  }
}

function resolveElection(s: SimState, slot: ElectionSlot, emit: EmitFn): void {
  const r = s.regions[slot.region - 1]!;
  const scopes = regionScopes(slot.region);
  const I = pts(r.stats.influence);
  const R = pts(r.stats.resistance);
  const swing = sumAdd(s, "election.swing.add", scopes) + DIFFICULTY[s.meta.difficulty].electionLean;

  const pFriendly = clamp(0.15 + 0.006 * I - 0.004 * R + swing * 0.01, 0.05, 0.95);
  const u = draw(s.rngStreams, "elections");
  const friendly = u < pFriendly;
  const cycleEnd = s.day + slot.cadenceDays;
  const src = `election:${slot.region}:${s.day}`;

  if (friendly) {
    addModifier(s, { key: "inf.growth.mult", op: "MULT", value: ELECTIONS.friendlyPayload.infGrowthMult, scope: `region:${slot.region}`, expiresOnDay: cycleEnd, source: src });
    addModifier(s, { key: "intel.daily.add", op: "ADD", value: ELECTIONS.friendlyPayload.intelDailyAdd, scope: `region:${slot.region}`, expiresOnDay: cycleEnd, source: src + ":intel" });
  } else {
    addModifier(s, { key: "intel.daily.add", op: "ADD", value: ELECTIONS.hostilePayload.intelDailyAdd, scope: `region:${slot.region}`, expiresOnDay: cycleEnd, source: src + ":intel" });
    addModifier(s, { key: "res.decay.add", op: "ADD", value: ELECTIONS.hostilePayload.resDecayAdd, scope: `region:${slot.region}`, expiresOnDay: cycleEnd, source: src + ":res" });
  }

  // Election awards (ECO-T02 / ECO-T03)
  if (friendly && I >= 25) {
    const viaLevers = slot.leversLandedDay >= 0;
    const cycleFlag = `electionAward:${slot.region}:${slot.nextElectionDay}`;
    if (!hasFlag(s, cycleFlag)) {
      s.economy.onceFlags[cycleFlag] = true;
      if (viaLevers) {
        spawnWindfall(s, slot.region, "election-levers", WINDFALL_VALUES.electionViaLevers, phaseIndex(s), emit);
      } else {
        creditIP(s, "organic-election-win", IP_AWARDS.organicElectionWin, emit);
      }
    }
  }

  // Consume any swing modifiers for this region (the lever was pulled)
  s.modifiers = s.modifiers.filter(
    (m) => !(m.key === "election.swing.add" && m.scope === `region:${slot.region}`),
  );

  emit({
    type: "ElectionResolved",
    day: s.day,
    region: slot.region,
    outcomeClass: friendly ? "favorable" : "hostile",
  });
}

/** Tick step 9d (weekly): surface elections <= 30 days out. */
export function weeklyElectionWindowCheck(s: SimState, emit: EmitFn): void {
  for (const slot of s.queues.electionCalendar) {
    if (!slot.surfaced && slot.nextElectionDay - s.day <= 30) {
      slot.surfaced = true;
      emit({ type: "ElectionWindowOpened", day: s.day, region: slot.region, daysOut: slot.nextElectionDay - s.day });
    }
  }
}
