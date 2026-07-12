/**
 * Map geometry v0 — procedural region silhouettes generated from the atlas
 * layout boxes (02 §1.2). A hand-drawn SVG pass replaces this at M9; the
 * interface (polygon per region) is what the artist will fill.
 *
 * Displacement noise uses a UI-LOCAL mulberry32 seeded per region index —
 * never the seven simulation streams (03 §2.2 draw discipline).
 */

export interface RegionShape {
  index: number; // 1-24
  code: string;
  /** Polygon in world units (0-1600 x 0-900), closed implicitly. */
  points: number[]; // x0,y0,x1,y1,...
  cx: number;
  cy: number;
  isIsland: boolean;
}

// Layout boxes: [code, x0%, x1%, y0%, y1%, island?]
const BOXES: [string, number, number, number, number, boolean?][] = [
  ["ARL", 16, 32, 16, 30],
  ["NOR", 20, 32, 6, 16],
  ["SOL", 18, 34, 30, 38],
  ["KES", 8, 14, 12, 22, true],
  ["VEL", 42, 62, 6, 22],
  ["OST", 32, 42, 12, 26],
  ["TIR", 34, 42, 26, 32],
  ["DRA", 40, 48, 30, 38],
  ["QAS", 32, 36, 48, 54],
  ["MEK", 34, 44, 38, 48],
  ["ASH", 44, 54, 38, 46],
  ["AWR", 50, 68, 34, 48],
  ["CHA", 64, 78, 36, 52],
  ["TSI", 62, 80, 14, 34],
  ["MAY", 72, 84, 50, 62, true],
  ["OKA", 84, 90, 22, 34, true],
  ["KWA", 44, 52, 68, 80],
  ["MBA", 24, 32, 60, 72],
  ["ZER", 32, 44, 64, 76],
  ["SON", 30, 42, 54, 64],
  ["AUS", 70, 84, 72, 88, true],
  ["MAR", 88, 94, 78, 86, true],
  ["PAT", 8, 16, 78, 92],
  ["COR", 8, 18, 66, 78],
];

const WORLD_W = 1600;
const WORLD_H = 900;

function mulberry(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generate an organic blob inside a layout box: sample points around a
 * superellipse-ish ring, displace radially with two octaves of seeded noise.
 */
function blob(seedIdx: number, x0: number, x1: number, y0: number, y1: number, island: boolean): number[] {
  const rand = mulberry(0xbeef + seedIdx * 7919);
  const cx = ((x0 + x1) / 2 / 100) * WORLD_W;
  const cy = ((y0 + y1) / 2 / 100) * WORLD_H;
  const rx = (((x1 - x0) / 2) * 0.94 * WORLD_W) / 100;
  const ry = (((y1 - y0) / 2) * 0.94 * WORLD_H) / 100;
  const n = island ? 18 : 26;
  // Two fixed low-frequency harmonics with random phase/amplitude
  const a1 = 0.10 + rand() * 0.08;
  const p1 = rand() * Math.PI * 2;
  const k1 = 2 + Math.floor(rand() * 2); // 2-3 lobes
  const a2 = 0.05 + rand() * 0.05;
  const p2 = rand() * Math.PI * 2;
  const k2 = 5 + Math.floor(rand() * 3); // 5-7 ripples
  const pts: number[] = [];
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2;
    const wobble = 1 + a1 * Math.sin(k1 * th + p1) + a2 * Math.sin(k2 * th + p2) + (rand() - 0.5) * 0.05;
    // squarish exponent flattens the ellipse toward the box edges
    const ex = Math.sign(Math.cos(th)) * Math.pow(Math.abs(Math.cos(th)), 0.82);
    const ey = Math.sign(Math.sin(th)) * Math.pow(Math.abs(Math.sin(th)), 0.82);
    pts.push(cx + rx * ex * wobble, cy + ry * ey * wobble);
  }
  return pts;
}

import { REGIONS } from "../../content/data/regions";

export const REGION_SHAPES: RegionShape[] = REGIONS.map((rd) => {
  const box = BOXES.find((b) => b[0] === rd.code)!;
  const [, x0, x1, y0, y1, island] = box;
  const points = blob(rd.index, x0, x1, y0, y1, island === true);
  return {
    index: rd.index,
    code: rd.code,
    points,
    cx: ((x0 + x1) / 2 / 100) * WORLD_W,
    cy: ((y0 + y1) / 2 / 100) * WORLD_H,
    isIsland: island === true,
  };
});

export const WORLD_SIZE = { w: WORLD_W, h: WORLD_H };

/** Point-in-polygon picking (24 regions — brute force per 15 §6.1). */
export function pickRegion(x: number, y: number): number | null {
  for (const shape of REGION_SHAPES) {
    if (pointInPolygon(x, y, shape.points)) return shape.index;
  }
  return null;
}

function pointInPolygon(x: number, y: number, pts: number[]): boolean {
  let inside = false;
  const n = pts.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = pts[i * 2]!;
    const yi = pts[i * 2 + 1]!;
    const xj = pts[j * 2]!;
    const yj = pts[j * 2 + 1]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}
