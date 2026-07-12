/**
 * Seeded RNG per 03-simulation.md §2.2 (SIM-T03).
 * mulberry32, one stream per subsystem; stream seed = (fnv1a32(name) XOR runSeed) >>> 0.
 * The whole state of a stream is one uint32, stored in SimState.rngStreams
 * in the canonical order below (15-architecture.md §4.1).
 */

export const STREAM_NAMES = [
  "events",
  "elections",
  "resistance",
  "news",
  "operations",
  "spawns",
  "worldgen",
] as const;

export type StreamName = (typeof STREAM_NAMES)[number];

export const STREAM_INDEX: Record<StreamName, number> = {
  events: 0,
  elections: 1,
  resistance: 2,
  news: 3,
  operations: 4,
  spawns: 5,
  worldgen: 6,
};

export function fnv1a32(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function seedStreams(runSeed: number): number[] {
  return STREAM_NAMES.map((name) => (fnv1a32(name) ^ runSeed) >>> 0);
}

/** Advance the named stream in place and return a float64 in [0, 1). */
export function draw(streams: number[], stream: StreamName): number {
  const i = STREAM_INDEX[stream];
  let s = streams[i]!;
  s = (s + 0x6d2b79f5) >>> 0;
  streams[i] = s;
  let t = s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
