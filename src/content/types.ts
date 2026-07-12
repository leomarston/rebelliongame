/**
 * Content schema types per 15-architecture.md §5.2 (subset implemented so far).
 * Data lives in src/content/data/* as typed TS modules for now; migrates to
 * JSON + zod when the event catalogs land (M7).
 */

export type Continent =
  | "Vespria"
  | "Zarova"
  | "Khaldera"
  | "Suvarna"
  | "Tembala"
  | "Meridios";

export type DevTier = 1 | 2 | 3 | 4 | 5;

export interface RegionDef {
  index: number; // 1-24 canonical (03 §0)
  code: string; // "ARL" ... "COR" (02 §0)
  name: string;
  continent: Continent;
  start: {
    populationM: number;
    stability: number;
    economy: number;
    infrastructure: number;
    publicConfidence: number;
    intelligenceActivity: number;
    developmentTier: DevTier;
    regionalEvents: string[];
    /** "electoral" regions vote on a cadence; "succession" states have no ballots (07 §8). */
    government: "electoral" | "succession";
    electionCadenceDays: number | null;
    firstElectionDay: number | null;
  };
}

export type EdgeType = "land" | "sea" | "air";
export type ChokepointName = "Maylaru Straits" | "Qassara Canal" | "Kestrel Air Hub";

export interface EdgeDef {
  a: string; // region code
  b: string; // region code
  type: EdgeType;
  chokepoint?: ChokepointName;
}

export type OpType =
  | "Infiltrate"
  | "Media Blitz"
  | "Counter-Sweep"
  | "Election Levers"
  | "Financial Injection"
  | "Leverage Dossier"
  | "Disinformation"
  | "Extraction";

export type OpRisk = "Low" | "Medium" | "High";

export interface OperationDef {
  type: OpType;
  risk: OpRisk;
  basePct: number; // SIM-T20 Base %
  durationDays: number; // SIM-T20 base duration
  costIP: number; // ECO-T09
  cI: number;
  cA: number;
  cR: number;
}

export type Difficulty = "Casual" | "Standard" | "Brutal" | "Mythic";
