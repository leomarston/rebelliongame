/**
 * SimState — the deterministic block, per 15-architecture.md §4.1
 * (fields implemented so far; the schema grows with milestones M5-M11).
 * All continuous stats are int32 milli-points (SIM-T02).
 */
import type { Difficulty, OpType } from "../content/types";

export type ModifierOp = "ADD" | "MULT" | "CLAMP_MIN" | "CLAMP_MAX";
export type ModifierScope = string; // "global" | "region:<index>" | "continent:<name>" | "opType:<name>"

export interface ModifierRec {
  id: number;
  key: string;
  op: ModifierOp;
  value: number;
  scope: ModifierScope;
  expiresOnDay: number; // Number.MAX_SAFE_INTEGER = PERMANENT
  source: string;
  stackRule: "REFRESH" | "STACK";
}

export const PERMANENT = Number.MAX_SAFE_INTEGER;

export type ResistanceTier = 0 | 1 | 2 | 3; // Embers / Cell / Movement / Front

export interface RegionState {
  stats: {
    influence: number; // mpt
    resistance: number; // mpt
    stability: number; // mpt
    economy: number; // mpt
    infrastructure: number; // mpt
    publicConfidence: number; // mpt
    intelligenceActivity: number; // mpt
  };
  populationTenthM: number; // int, 1/10 million units
  devTier: 1 | 2 | 3 | 4 | 5;
  resistanceTier: ResistanceTier; // stored — hysteresis is path-dependent
  liberated: boolean;
  everDominated: boolean;
  collapsedEver: boolean;
  lastExposeDay: number; // -inf sentinel = -100000; feeds SIM-T13 recent-expose bump
  modelProvinceStreak: number; // days of Stability>=80 while Dominated+ (ECO-T03)
  activeEventIds: string[];
}

export interface ActiveOp {
  uid: number;
  type: OpType;
  region: number; // canonical index 1-24
  launchDay: number;
  duration: number;
  progress: number;
}

export type WindfallSource =
  | "timed"
  | "first-continent-foothold"
  | "dominated"
  | "controlled"
  | "election-levers"
  | "flashpoint-early"
  | "crisis-managed"
  | "model-province";

export interface WindfallRec {
  uid: number;
  region: number;
  source: WindfallSource;
  baseValue: number; // ECO-T03, phase frozen at spawn
  phaseAtSpawn: 0 | 1 | 2;
  spawnDay: number;
  expiresDay: number;
}

export type FlashpointSource = "tier-up" | "expose" | "crisis" | "botch";

export interface FlashpointRec {
  uid: number;
  region: number;
  source: FlashpointSource;
  clockDays: number;
  escalations: number;
  dormant: boolean;
  stackCount: number;
}

export interface PendingSpike {
  uid: number;
  amount: number;
  dueDay: number;
  region: number; // attribution
  suspendedByOp: number | null; // Extraction uid, 03 §7.4
}

export interface ScheduledEffect {
  id: number;
  dueDay: number;
  kind: "modifier";
  modifier: Omit<ModifierRec, "id">;
}

export interface ElectionSlot {
  region: number;
  nextElectionDay: number;
  cadenceDays: number;
  surfaced: boolean; // weekly window check (step 9d)
  leversLandedDay: number; // day a successful Election Levers payload landed, else -1
}

export interface EconomyState {
  onceFlags: Record<string, boolean>; // "foothold:3", "dominated:3", "continent-foothold:Vespria", ...
  saturationCollections: number[]; // days of timed-Windfall collections (rolling 30d window)
  opLaunches: Partial<Record<OpType, number[]>>; // launch days, trailing 30d (ECO-T10)
  wsiStreak: number;
  flashpointRewards: Record<string, number[]>; // region -> reward days (2 per region per 360d)
}

export interface SimState {
  day: number;
  regions: RegionState[]; // length 24, canonical index order (index 0 = region 1)
  groundwork: number[]; // 24 x mpt
  globals: {
    exposure: number; // mpt
    cohesion: number; // mpt
    wsi: number; // mpt
    ip: number; // plain int
    orgTier: number;
    operativeCapBase: number;
    operativeDisabledUntil: number[]; // active disable clocks (days)
    pendingDisables: number[]; // FIFO queue of disable durations (03 §7.1)
  };
  rngStreams: number[]; // [events, elections, resistance, news, operations, spawns, worldgen]
  modifiers: ModifierRec[];
  nextModifierId: number;
  nextUid: number;
  ops: ActiveOp[];
  windfalls: WindfallRec[];
  flashpoints: FlashpointRec[];
  ratchets: {
    meridianFormed: boolean;
    aletheiaFormed: boolean;
    meridianDay: number;
    aletheiaDay: number;
    mandateStreak: number;
  };
  queues: {
    scheduledEffects: ScheduledEffect[];
    pendingSpikes: PendingSpike[];
    electionCalendar: ElectionSlot[];
  };
  economy: EconomyState;
  meta: {
    difficulty: Difficulty;
    archetype: string;
    runSeed: number;
    startRegion: number;
  };
  ended: null | { verdict: string; day: number };
}

/** Exposure phase index: 0 Quiet, 1 Pattern, 2 Reckoning (canon §3.8). */
export function phaseIndex(s: SimState): 0 | 1 | 2 {
  if (s.ratchets.aletheiaFormed) return 2;
  if (s.ratchets.meridianFormed) return 1;
  return 0;
}

// ——— Emitted events (subset of the 59-message catalog, 15 §2.3) ———

export interface SimEvent {
  type: string;
  day: number;
  [key: string]: unknown;
}

export type EmitFn = (e: SimEvent) => void;
