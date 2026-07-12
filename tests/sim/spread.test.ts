import { describe, expect, it } from "vitest";
import { gateMults, influencePressures, kTier, takeSnapshot, updateGroundwork, NEIGHBORS } from "../../src/core/tick/spread";
import { newTickCtx } from "../../src/core/tick/globals";
import { CHANDARA, makeState, setRegion } from "../helpers";
import { q } from "../../src/core/fixed";
import { EDGES } from "../../src/content/data/edges";
import { REGIONS } from "../../src/content/data/regions";

describe("graph integrity (atlas §6)", () => {
  it("27 land + 18 sea + 9 air edges", () => {
    expect(EDGES.filter((e) => e.type === "land")).toHaveLength(27);
    expect(EDGES.filter((e) => e.type === "sea")).toHaveLength(18);
    expect(EDGES.filter((e) => e.type === "air")).toHaveLength(9);
  });
  it("all 24 regions are reachable (connectivity check)", () => {
    const seen = new Set<number>([1]);
    const stack = [1];
    while (stack.length) {
      const cur = stack.pop()!;
      for (const n of NEIGHBORS[cur]!) {
        if (!seen.has(n)) {
          seen.add(n);
          stack.push(n);
        }
      }
    }
    expect(seen.size).toBe(24);
  });
  it("world population sums to 8,061M (atlas §7)", () => {
    expect(REGIONS.reduce((s, r) => s + r.start.populationM, 0)).toBe(8061);
  });
});

describe("K_tier and chokepoint gates (SIM-T18, ATLAS-GATE)", () => {
  it("tier matching: max(0.4, 1 - 0.15|ΔD|)", () => {
    expect(kTier(3, 3)).toBe(1);
    expect(kTier(3, 4)).toBeCloseTo(0.85);
    expect(kTier(1, 5)).toBe(0.4);
  });

  it("Maylaru Straits states: Closed / Warden / Hostile / Default", () => {
    const s = makeState();
    // Default
    let g = gateMults(takeSnapshot(s), "Maylaru Straits");
    expect(g).toEqual({ inf: 0.5, res: 0.5 });
    // Warden (Maylaru Influence >= 60)
    setRegion(s, 15, { influence: 65 });
    g = gateMults(takeSnapshot(s), "Maylaru Straits");
    expect(g).toEqual({ inf: 2.0, res: 0 });
    // Hostile (Resistance >= 60 — checked after Warden per the table's top-down order)
    setRegion(s, 15, { influence: 10, resistance: 70 });
    g = gateMults(takeSnapshot(s), "Maylaru Straits");
    expect(g).toEqual({ inf: 0, res: 1.5 });
    // Closed (Stability < 20 wins over everything)
    setRegion(s, 15, { stability: 15 });
    g = gateMults(takeSnapshot(s), "Maylaru Straits");
    expect(g).toEqual({ inf: 0, res: 0 });
  });

  it("Kestrel Air Hub opens in state C at game start (A 88, your I 0)", () => {
    const s = makeState();
    const g = gateMults(takeSnapshot(s), "Kestrel Air Hub");
    expect(g).toEqual({ inf: 0.5, res: 0.5 });
    // Aligned at Influence >= 60
    setRegion(s, 4, { influence: 62 });
    expect(gateMults(takeSnapshot(s), "Kestrel Air Hub")).toEqual({ inf: 1.25, res: 1.25 });
  });
});

describe("influence pressure (03 §5.2)", () => {
  it("only Entrenched+ senders (I >= 25) exert pressure", () => {
    const s = makeState();
    // Solmara starts at 10 — below threshold; no pressure anywhere
    const p = influencePressures(s, takeSnapshot(s));
    expect(Math.max(...p.slice(1))).toBe(0);
  });

  it("computes weighted pressure into Chandara over the real graph", () => {
    const s = makeState();
    // AWR (land, dev 1 vs CHA dev 3 -> kTier 0.7), TSI (land, dev 4 -> 0.85),
    // MAY (sea 0.55 ungated S13, dev 3 -> 1.0)
    setRegion(s, 12, { influence: 68 });
    setRegion(s, 14, { influence: 71 });
    setRegion(s, 15, { influence: 82 });
    const p = influencePressures(s, takeSnapshot(s));
    const expected = 0.68 * 1.0 * 0.7 + 0.71 * 1.0 * 0.85 + 0.82 * 0.55 * 1.0;
    expect(p[CHANDARA]).toBeCloseTo(expected, 10);
  });
});

describe("Groundwork (03 §5.3, SIM-T06)", () => {
  it("fills under pressure, decays without, converts at 100 -> Influence 1.000", () => {
    const s = makeState();
    const ctx = newTickCtx();
    void ctx;
    const emit = () => {};
    const target = 7; // Tirvala, Influence 0
    const pressures = new Array<number>(25).fill(0);
    pressures[target] = 1.0;
    // Fill: 3.0 x 1.0 x kReach 1.0 x K_A x K_P
    updateGroundwork(s, takeSnapshot(s), pressures, 1.0, emit);
    expect(s.groundwork[target - 1]).toBeGreaterThan(0);
    // Force to conversion threshold
    s.groundwork[target - 1] = q(99.5);
    updateGroundwork(s, takeSnapshot(s), pressures, 1.0, emit);
    expect(s.regions[target - 1]!.stats.influence).toBe(1000);
    expect(s.groundwork[target - 1]).toBe(0);
    // Decay without pressure
    s.groundwork[8 - 1] = q(5);
    updateGroundwork(s, takeSnapshot(s), new Array<number>(25).fill(0), 1.0, emit);
    expect(s.groundwork[8 - 1]).toBe(q(4));
  });
});
