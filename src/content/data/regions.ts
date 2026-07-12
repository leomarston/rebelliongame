/**
 * The 24 regions of Orbis — starting stats field-for-field from
 * docs/design/02-world-atlas.md TUNING: {CODE}-START tables.
 * Canonical index order = canon §4 listing order (03 §0).
 */
import type { RegionDef } from "../types";

function region(
  index: number,
  code: string,
  name: string,
  continent: RegionDef["continent"],
  populationM: number,
  stability: number,
  economy: number,
  infrastructure: number,
  publicConfidence: number,
  intelligenceActivity: number,
  developmentTier: RegionDef["start"]["developmentTier"],
  government: "electoral" | "succession",
  electionCadenceDays: number | null,
  firstElectionDay: number | null,
  regionalEvents: string[] = [],
): RegionDef {
  return {
    index,
    code,
    name,
    continent,
    start: {
      populationM,
      stability,
      economy,
      infrastructure,
      publicConfidence,
      intelligenceActivity,
      developmentTier,
      regionalEvents,
      government,
      electionCadenceDays,
      firstElectionDay,
    },
  };
}

export const REGIONS: RegionDef[] = [
  region(1, "ARL", "Arlenne", "Vespria", 490, 74, 92, 86, 58, 72, 5, "electoral", 720, 210),
  region(2, "NOR", "Norvela", "Vespria", 34, 92, 84, 90, 91, 66, 5, "electoral", 480, 150),
  region(3, "SOL", "Solmara", "Vespria", 146, 68, 70, 72, 52, 44, 4, "electoral", 540, 320),
  region(4, "KES", "Kestrel Isles", "Vespria", 77, 80, 82, 84, 63, 88, 5, "electoral", 600, 470),
  region(5, "VEL", "Velgrad", "Zarova", 196, 62, 58, 64, 34, 90, 3, "succession", null, null),
  region(6, "OST", "Ostrenia", "Zarova", 146, 48, 46, 58, 30, 52, 3, "electoral", 480, 90, ["Wage Strikes"]),
  region(7, "TIR", "Tirvala", "Zarova", 54, 54, 44, 50, 46, 60, 3, "electoral", 420, 60),
  region(8, "DRA", "Drazna", "Zarova", 18, 42, 32, 28, 25, 38, 2, "electoral", 600, 380, ["Smuggling Boom"]),
  region(9, "QAS", "Qassara", "Khaldera", 17, 84, 88, 92, 60, 74, 4, "succession", null, null),
  region(10, "MEK", "Meknara", "Khaldera", 96, 70, 48, 52, 72, 56, 3, "electoral", 720, 560),
  region(11, "ASH", "Ashkara", "Khaldera", 160, 56, 50, 60, 40, 82, 3, "electoral", 540, 500, ["Border Standoff"]),
  region(12, "AWR", "Awran", "Khaldera", 74, 38, 30, 20, 28, 30, 1, "electoral", 540, 260, ["Resource Rush"]),
  region(13, "CHA", "Chandara", "Suvarna", 1815, 58, 56, 48, 50, 58, 3, "electoral", 600, 130),
  region(14, "TSI", "Tsingara", "Suvarna", 1490, 78, 76, 82, 55, 92, 4, "succession", null, null),
  region(15, "MAY", "Maylaru", "Suvarna", 720, 62, 60, 56, 48, 50, 3, "electoral", 540, 420),
  region(16, "OKA", "Okaru", "Suvarna", 128, 88, 80, 94, 62, 64, 5, "electoral", 480, 450),
  region(17, "KWA", "Kwahari", "Tembala", 400, 46, 42, 34, 32, 40, 2, "electoral", 600, 240, ["Concession Auction"]),
  region(18, "MBA", "Mbaza", "Tembala", 510, 52, 54, 40, 38, 42, 2, "electoral", 540, 180),
  region(19, "ZER", "Zerimba", "Tembala", 680, 50, 38, 30, 36, 32, 2, "electoral", 600, 520, ["Land Dispute"]),
  region(20, "SON", "Sonhara", "Tembala", 360, 44, 34, 26, 30, 34, 2, "electoral", 480, 300, ["Migration Wave"]),
  region(21, "AUS", "Australis", "Meridios", 34, 86, 78, 66, 70, 62, 5, "electoral", 540, 350),
  region(22, "MAR", "Maruwai", "Meridios", 12, 90, 66, 70, 84, 46, 4, "electoral", 480, 110),
  region(23, "PAT", "Patagora", "Meridios", 108, 58, 52, 58, 42, 44, 3, "electoral", 480, 230, ["Currency Wobble"]),
  region(24, "COR", "Corvado", "Meridios", 296, 54, 58, 52, 40, 48, 3, "electoral", 720, 640),
];

export const REGION_BY_CODE: ReadonlyMap<string, RegionDef> = new Map(
  REGIONS.map((r) => [r.code, r]),
);

/** World population check per atlas §7: sums to 8,061M. */
export const WORLD_POPULATION_M = REGIONS.reduce((s, r) => s + r.start.populationM, 0);
