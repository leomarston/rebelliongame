/**
 * Tuning constants — the machine mirror of the TUNING: tables in
 * docs/design/03-simulation.md, 04-influence-economy.md, and 16-balancing.md.
 * Table IDs are preserved in comments so drift can be audited doc-by-doc.
 */
import type { Difficulty } from "../types";

// ——— SIM-T04 — Influence growth ———
export const INFLUENCE = {
  // b(I) by derived band (points/day)
  baseFoothold: 0.15, // I in [1, 25)
  baseEntrenched: 0.25, // [25, 60)
  baseDominated: 0.18, // [60, 90)
  baseControlledBand: 0.08, // [90, 100]
  kfSlope: 0.008,
  kfFloor: 0.6,
  kdPenaltyPerTier: 0.06,
  kdFloor: 0.7,
  knSlope: 0.003,
  knCap: 1.3,
  kaCoeff: 0.012,
  kpBase: 1.2,
  kpSlope: 0.006,
  kpClamp: [0.6, 1.2] as const,
  krSlope: 0.006,
  krFloor: 0.4,
  // SIM-T05
  erosionPerResistancePt: 0.004,
  unrestErosion: 0.05, // Stability < 20
  collapseErosion: 0.1, // Stability < 10 (stacks)
  frontErosionMult: 2, // Resistance >= 60
  spreadInCoeff: 0.1,
} as const;

// ——— SIM-T06 — Groundwork & seeding ———
export const GROUNDWORK = {
  fillCoeff: 3.0,
  decayPerDay: 1.0,
  conversionThreshold: 100,
  convertedInfluence: 1.0,
  infiltrateBypassInfluence: 3.0,
  startRegionInfluence: 10.0,
} as const;

// ——— SIM-T07 — Resistance daily rates ———
export const RESISTANCE = {
  usWeight: 0.1,
  usPivot: 35,
  uoccWeight: 0.14,
  tierMults: [1.0, 1.15, 1.3, 1.5] as const, // Embers/Cell/Movement/Front (stored tier)
  baseDecay: 0.05,
  contentmentDecay: 0.08, // S>=70 && PC>=60
  tierGain: [20, 40, 60] as const,
  tierLose: [15, 35, 55] as const,
  frontLeakCoeff: 0.03,
  // SIM-T08 — weekly planning
  spawnBaseP: 0.02,
  spawnLowStability: 0.06, // S < 40
  spawnOccupied: 0.06, // I >= 40 && PC < 50
  spawnPerHotNeighbor: 0.03, // per neighbor R >= 40, cap 2
  spawnBrutalWeakestBonus: 0.04,
  spawnValue: 5.0,
  spreadPMovement: 0.35,
  spreadPFront: 0.55,
  spreadNewValue: 5.0,
  spreadExistingAdd: 3.0,
} as const;

// ——— SIM-T09 — Stability ———
export const STABILITY = {
  eqEconomy: 0.35,
  eqInfrastructure: 0.2,
  eqPublicConfidence: 0.25,
  eqConst: 20,
  eqResistance: -0.3,
  convergence: 0.05,
  dailyClamp: [-0.5, 0.4] as const,
  unrestThreshold: 20,
  collapseThreshold: 10,
} as const;

// ——— SIM-T12 — Public Confidence ———
export const PUBLIC_CONFIDENCE = {
  eqStability: 0.45,
  eqEconomy: 0.25,
  eqInfrastructure: 0.1,
  eqConst: 10,
  convergence: 0.05,
  dailyClamp: [-0.5, 0.5] as const,
  frontPenalty: 0.15, // R >= 60
  collapsePenalty: 0.2, // S < 10
} as const;

// ——— SIM-T13 — Intelligence Activity ———
export const INTEL = {
  defaultBasePerTier: (devTier: number) => 8 + 6 * devTier,
  influencePull: 0.25,
  phaseBump: [0, 10, 20] as const, // Quiet / Pattern / Reckoning
  recentExposeBump: 15, // expose in region <= 60 days ago
  exposeWindowDays: 60,
  captureRelief: 30, // I >= 90
  convergence: 0.04,
  dailyClamp: [-0.5, 0.5] as const,
} as const;

// ——— SIM-T10 — Economy (monthly) ———
export const ECONOMY_STAT = {
  anchorPull: 0.2,
  anchorClamp: [-2, 2] as const,
  stabilityCoeff: 1.5,
  resistanceDrag: 2.5,
  collapsePenalty: 3.0,
  monthlyClamp: [-6, 6] as const,
} as const;

// ——— SIM-T11 — Infrastructure (monthly) ———
export const INFRA_STAT = {
  buildHigh: 0.5, // E >= 60
  buildMid: 0.2, // 40 <= E < 60
  unrestDecay: 0.5, // S < 20
  collapseDecay: 1.0, // S < 10 (stacks)
  monthlyClamp: [-3, 3] as const,
} as const;

// ——— SIM-T14 — Cohesion ———
export const COHESION = {
  day1: 70,
  baseEq: 55,
  reckoningFearPenalty: 10, // Exposure >= 80
  payrollBonus: 5, // IP >= 100
  convergence: 0.04,
  dailyClamp: [-0.4, 0.4] as const,
  overstretchPerOp: 0.02,
  leakThreshold: 40,
  leakPPerPoint: 0.004,
  leakExposure: 1.0,
  defectionThreshold: 25,
  defectionPPerPoint: 0.015,
  defectionDisableDays: 30,
  defectionExposure: 2.0,
} as const;

// ——— SIM-T15 — WSI & event chaos ———
export const WSI = {
  chaosPivot: 60,
  chaosSlope: 0.01,
  chaosClamp: [1.0, 1.6] as const,
} as const;

// ——— SIM-T16 — Exposure ———
export const EXPOSURE = {
  heatToExposure: 0.004,
  dripPerRegion: 0.006,
  dripWeights: { untouched: 0.5, foothold: 1.0, entrenchedPlus: 1.5 } as const,
  dripQualEconomy: 60,
  dripQualDevTier: 4,
  dripCap: 0.15,
  patternThreshold: 40,
  patternThresholdMythic: 25,
  patternGainMult: 1.25,
  reckoningThreshold: 80,
  reckoningPassive: 0.2,
  reckoningHysteresis: 78,
  netDeclineFloor: -0.5,
} as const;

// ——— SIM-T17 — Reach / Grip / Heat ———
export const AGGREGATES = {
  reachGripBase: 30,
  kReachClamp: [0.5, 3.0] as const,
  kGripSlope: 0.008,
  kGripClamp: [0.4, 1.25] as const,
  heatBase: 10,
  heatPerOp: 2,
  heatPerEntrenchedRegion: 0.15,
  heatPattern: 5,
} as const;

// ——— SIM-T18 — Route weights, tier matching, chokepoint fallback gates ———
export const SPREAD = {
  wLand: 1.0,
  wSea: 0.55,
  wAir: 0.4,
  kTierPenalty: 0.15,
  kTierFloor: 0.4,
  senderThreshold: 25, // Influence_s >= 25 (Entrenched)
} as const;

// ——— SIM-T20/21 — Operations ———
export const OPS = {
  pClamp: [5, 95] as const,
  critBand: 0.15, // u < 0.15 * P -> crit (payload x1.5)
  critPayloadMult: 1.5,
  botchBand: 0.25, // u >= 100 - 0.25*(100-P) -> botch
  failureExposure: { Low: 2.0, Medium: 5.0, High: 8.0 } as const,
  abortRefundRate: 0.5,
  minDuration: 3,
  poolStart: 2,
  poolHardMax: 10,
  burnedSpikeAmount: 6.0,
  burnedSpikeDelayDays: 5,
  extractionFailureEvidence: 2.0, // +8 total = spike 6 + evidence 2
} as const;

// ——— SIM-T24 — Windfall timing ———
export const WINDFALL_TIMING = {
  spawnBaseP: 0.1,
  spawnPerDominated: 0.02,
  spawnPCap: 0.4,
  concurrentCap: 3,
  lifetimeDays: 20,
  decayWindowDays: 5, // ECO-T04: value -1/day over final 5 days, floor 1
} as const;

// ——— SIM-T25 — Flashpoint escalation ———
export const FLASHPOINT = {
  clockDays: { Casual: 15, Standard: 10, Brutal: 8, Mythic: 7 } as const,
  maxEscalations: 3,
  effects: {
    "tier-up": { resistanceAdd: 5.0 },
    expose: { exposureAdd: 1.0 },
    crisis: { stabilityAdd: -5.0 },
    botch: { intelAdd: 10.0 },
  } as const,
} as const;

// ——— SIM-T26 — Event cadence ———
export const EVENTS = {
  dailyPBase: 0.06,
  dailyPPerPhase: 0.02,
  popupCapPerDay: 1,
} as const;

// ——— SIM-T27 — Election hook (INTERIM until 07 math lands, M6) ———
export const ELECTIONS = {
  friendlyPayload: { infGrowthMult: 1.15, intelDailyAdd: -0.1 },
  hostilePayload: { intelDailyAdd: 0.2, resDecayAdd: -0.02 },
  leversSwing: 12,
} as const;

// ——— SIM-T23 + ECO-T13 — Difficulty ———
export interface DifficultyMods {
  exposureGain: number;
  ipGainMult: number;
  resGrowth: number;
  resSpawn: number;
  opSuccessAdd: number;
  electionLean: number; // swing pts
  flashpointClock: number;
  meridianThreshold: number;
  mythicCohesionDecay: number; // coh.daily.add
  startGrantIP: number;
  saturationFullEnd: number; // ECO-T05/T13: last collection at full value
  saturationHalfEnd: number;
  repeatOpSurchargeStep: number;
  windfallExpiryMercy: boolean;
}

export const DIFFICULTY: Record<Difficulty, DifficultyMods> = {
  Casual: {
    exposureGain: 0.75, ipGainMult: 1.25, resGrowth: 0.7, resSpawn: 0.5,
    opSuccessAdd: 3, electionLean: 8, flashpointClock: 15, meridianThreshold: 40,
    mythicCohesionDecay: 0, startGrantIP: 40, saturationFullEnd: 6, saturationHalfEnd: 10,
    repeatOpSurchargeStep: 0.2, windfallExpiryMercy: true,
  },
  Standard: {
    exposureGain: 1.0, ipGainMult: 1.0, resGrowth: 1.0, resSpawn: 1.0,
    opSuccessAdd: 0, electionLean: 0, flashpointClock: 10, meridianThreshold: 40,
    mythicCohesionDecay: 0, startGrantIP: 30, saturationFullEnd: 4, saturationHalfEnd: 8,
    repeatOpSurchargeStep: 0.25, windfallExpiryMercy: false,
  },
  Brutal: {
    exposureGain: 1.25, ipGainMult: 1.0, resGrowth: 1.0, resSpawn: 1.0,
    opSuccessAdd: -5, electionLean: -8, flashpointClock: 8, meridianThreshold: 40,
    mythicCohesionDecay: 0, startGrantIP: 30, saturationFullEnd: 4, saturationHalfEnd: 8,
    repeatOpSurchargeStep: 0.25, windfallExpiryMercy: false,
  },
  Mythic: {
    exposureGain: 1.25, ipGainMult: 1.0, resGrowth: 1.0, resSpawn: 1.0,
    opSuccessAdd: -5, electionLean: -8, flashpointClock: 7, meridianThreshold: 25,
    mythicCohesionDecay: -0.1, startGrantIP: 30, saturationFullEnd: 4, saturationHalfEnd: 8,
    repeatOpSurchargeStep: 0.3, windfallExpiryMercy: false,
  },
};

// ——— ECO-T02 — Direct IP awards ———
export const IP_AWARDS = {
  foothold: 2,
  entrenched: 3,
  organicElectionWin: 3,
  wsiStreakBase: 5,
  wsiStreakCap: 8,
  wsiStreakThreshold: 65,
  controlledTricklePerRegion: 1,
  controlledTrickleCap: 5,
} as const;

// ——— ECO-T03 — Windfall base values (by Exposure phase at spawn) ———
export const WINDFALL_VALUES = {
  timed: [5, 4, 3] as const, // Quiet / Pattern / Reckoning
  firstContinentFoothold: 8,
  dominatedPromotion: 5,
  controlledPromotion: 10,
  electionViaLevers: 6,
  flashpointBeforeEscalation: 4,
  crisisManaged: 6,
  modelProvince: 6,
} as const;

// ——— ECO-T05 — Saturation ledger multipliers ———
export const SATURATION = {
  windowDays: 30,
  fullMult: 1.0,
  halfMult: 0.5,
  quarterMult: 0.25,
} as const;

// ——— ECO-T10 — Repeat-op surcharge ———
export const REPEAT_OP = {
  windowDays: 30,
  cap: 1.0, // +100%
  exemptOp: "Extraction",
} as const;
