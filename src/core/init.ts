/**
 * New-game initialization — atlas Day-1 stats (02), start conditions
 * (03 §5.3, SIM-T06), start grant (ECO-T01), difficulty & archetype
 * modifiers (SIM-T23; canon §5.2).
 */
import { REGIONS } from "../content/data/regions";
import { COHESION, DIFFICULTY, GROUNDWORK } from "../content/data/tuning";
import type { Difficulty } from "../content/types";
import { q } from "./fixed";
import { addModifier } from "./modifiers";
import { consumeFlag } from "./economy";
import { seedStreams } from "./rng";
import { initElectionCalendar } from "./tick/elections";
import type { RegionState, SimState } from "./types";
import { PERMANENT } from "./types";

export interface NewGameOptions {
  runSeed: number;
  difficulty: Difficulty;
  startRegion: number; // canonical index 1-24
  archetype?: string;
}

export function newGame(opts: NewGameOptions): SimState {
  const regions: RegionState[] = REGIONS.map((rd) => ({
    stats: {
      influence: 0,
      resistance: 0,
      stability: q(rd.start.stability),
      economy: q(rd.start.economy),
      infrastructure: q(rd.start.infrastructure),
      publicConfidence: q(rd.start.publicConfidence),
      intelligenceActivity: q(rd.start.intelligenceActivity),
    },
    populationTenthM: Math.round(rd.start.populationM * 10),
    devTier: rd.start.developmentTier,
    resistanceTier: 0,
    liberated: false,
    everDominated: false,
    collapsedEver: false,
    lastExposeDay: -100000,
    modelProvinceStreak: 0,
    activeEventIds: [...rd.start.regionalEvents],
  }));

  const diff = DIFFICULTY[opts.difficulty];
  const startRegionDef = REGIONS[opts.startRegion - 1]!;

  // WSI at init: population-weighted mean Stability
  let num = 0;
  let den = 0;
  for (const r of regions) {
    num += (r.stats.stability / 1000) * r.populationTenthM;
    den += r.populationTenthM;
  }

  const s: SimState = {
    day: 0,
    regions,
    groundwork: new Array<number>(24).fill(0),
    globals: {
      exposure: 0,
      cohesion: q(COHESION.day1),
      wsi: q(num / den),
      ip: diff.startGrantIP,
      orgTier: startRegionDef.start.developmentTier,
      operativeCapBase: 2,
      operativeDisabledUntil: [],
      pendingDisables: [],
    },
    rngStreams: seedStreams(opts.runSeed),
    modifiers: [],
    nextModifierId: 1,
    nextUid: 1,
    ops: [],
    windfalls: [],
    flashpoints: [],
    ratchets: {
      meridianFormed: false,
      aletheiaFormed: false,
      meridianDay: -1,
      aletheiaDay: -1,
      mandateStreak: 0,
    },
    queues: {
      scheduledEffects: [],
      pendingSpikes: [],
      electionCalendar: initElectionCalendar(),
    },
    economy: {
      onceFlags: {},
      saturationCollections: [],
      opLaunches: {},
      wsiStreak: 0,
      flashpointRewards: {},
    },
    meta: {
      difficulty: opts.difficulty,
      archetype: opts.archetype ?? "The Syndicate",
      runSeed: opts.runSeed,
      startRegion: opts.startRegion,
    },
    ended: null,
  };

  // Start region: Influence 10.000 (SIM-T06). No award for showing up —
  // its Foothold flags are consumed silently (the tutorial's Day-2 seeded
  // Windfall is the compensating first taste).
  regions[opts.startRegion - 1]!.stats.influence = q(GROUNDWORK.startRegionInfluence);
  consumeFlag(s, `foothold:${opts.startRegion}`);
  consumeFlag(s, `continent-foothold:${startRegionDef.continent}`);

  // Difficulty modifiers via the stack (source: "difficulty")
  if (diff.mythicCohesionDecay !== 0) {
    addModifier(s, {
      key: "coh.daily.add",
      op: "ADD",
      value: diff.mythicCohesionDecay,
      scope: "global",
      expiresOnDay: PERMANENT,
      source: "difficulty",
    });
  }

  // Archetype: The Syndicate — Windfalls give +20% IP (canon §5.2)
  if (s.meta.archetype === "The Syndicate") {
    addModifier(s, {
      key: "windfall.ip.mult",
      op: "MULT",
      value: 1.2,
      scope: "global",
      expiresOnDay: PERMANENT,
      source: "archetype:The Syndicate",
    });
  }

  return s;
}
