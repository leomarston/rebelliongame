import { newGame, type NewGameOptions } from "../src/core/init";
import type { SimState } from "../src/core/types";
import { q } from "../src/core/fixed";

export const SOLMARA = 3;
export const VELGRAD = 5;
export const CHANDARA = 13;
export const PATAGORA = 23;

export function makeState(opts?: Partial<NewGameOptions>): SimState {
  return newGame({
    runSeed: 12345,
    difficulty: "Standard",
    startRegion: SOLMARA,
    ...opts,
  });
}

/** Set a region's stats in POINTS for fixture clarity. */
export function setRegion(
  s: SimState,
  region: number,
  stats: Partial<{
    influence: number;
    resistance: number;
    stability: number;
    economy: number;
    infrastructure: number;
    publicConfidence: number;
    intelligenceActivity: number;
  }>,
  extra?: Partial<{ devTier: 1 | 2 | 3 | 4 | 5; resistanceTier: 0 | 1 | 2 | 3 }>,
): void {
  const r = s.regions[region - 1]!;
  for (const [k, v] of Object.entries(stats)) {
    (r.stats as unknown as Record<string, number>)[k] = q(v as number);
  }
  if (extra?.devTier) r.devTier = extra.devTier;
  if (extra?.resistanceTier !== undefined) r.resistanceTier = extra.resistanceTier;
}
