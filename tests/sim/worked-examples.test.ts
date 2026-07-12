/**
 * G5 — the 03-simulation.md §11 worked examples, asserted to the milli-point.
 * These are the formula-correctness contract: every expected value below is
 * printed verbatim in the design doc.
 */
import { describe, expect, it } from "vitest";
import { addModifier } from "../../src/core/modifiers";
import { PERMANENT } from "../../src/core/types";
import { computeAggregates, newTickCtx, updateCohesion, updateExposure } from "../../src/core/tick/globals";
import {
  updateEconomyMonthly,
  updateInfluence,
  updateInfrastructureMonthly,
  updateIntelActivity,
  updatePublicConfidence,
  updateResistance,
  updateStability,
} from "../../src/core/tick/regionStats";
import { takeSnapshot } from "../../src/core/tick/spread";
import { opSuccessChance, classifyOutcome, applyOpPayload } from "../../src/core/tick/operations";
import { q } from "../../src/core/fixed";
import { CHANDARA, makeState, PATAGORA, setRegion, SOLMARA, VELGRAD } from "../helpers";

const noEmit = () => {};

describe("worked example 11.1 — Day 14, Solmara (early game)", () => {
  function fixture() {
    const s = makeState();
    s.day = 14;
    // Dawn state per the example (devTier 3 assumed there; real atlas says 4)
    setRegion(
      s,
      SOLMARA,
      { influence: 11.5, resistance: 0, stability: 62, publicConfidence: 52, intelligenceActivity: 18.5, economy: 58, infrastructure: 55 },
      { devTier: 3 },
    );
    s.globals.orgTier = 3;
    s.globals.cohesion = q(69.1);
    s.globals.exposure = q(0.56);
    s.globals.ip = 46;
    // One doctrine: inf.growth.mult x1.10 global + heat.add +1
    addModifier(s, { key: "inf.growth.mult", op: "MULT", value: 1.1, scope: "global", expiresOnDay: PERMANENT, source: "doctrine:test" });
    addModifier(s, { key: "heat.add", op: "ADD", value: 1, scope: "global", expiresOnDay: PERMANENT, source: "doctrine:test" });
    // One active op (Infiltrate -> Arlenne, day 8 of 12)
    s.ops.push({ uid: 99, type: "Infiltrate", region: 1, launchDay: 6, duration: 12, progress: 8 });
    return s;
  }

  it("7a Influence: growth 0.12470 -> I' = 11.625", () => {
    const s = fixture();
    const snap = takeSnapshot(s);
    const pressures = new Array<number>(25).fill(0);
    updateInfluence(s, snap, pressures, 1.0, 1.0, 3);
    expect(s.regions[SOLMARA - 1]!.stats.influence).toBe(11625);
  });

  it("7c Stability: S_eq 64.300 -> S' = 62.115", () => {
    const s = fixture();
    updateStability(s, takeSnapshot(s));
    expect(s.regions[SOLMARA - 1]!.stats.stability).toBe(62115);
  });

  it("7d Public Confidence: P_eq 57.900 -> PC' = 52.295", () => {
    const s = fixture();
    updatePublicConfidence(s, takeSnapshot(s));
    expect(s.regions[SOLMARA - 1]!.stats.publicConfidence).toBe(52295);
  });

  it("7e Intelligence Activity: A_target 28.875 -> A' = 18.915", () => {
    const s = fixture();
    updateIntelActivity(s, takeSnapshot(s), 0);
    expect(s.regions[SOLMARA - 1]!.stats.intelligenceActivity).toBe(18915);
  });

  it("8a Cohesion: clamp fires, minus overstretch -> C' = 68.680", () => {
    const s = fixture();
    const ctx = newTickCtx();
    updateCohesion(s, ctx, noEmit);
    expect(s.globals.cohesion).toBe(68680);
  });

  it("8b Heat = 13 (base 12 + doctrine 1)", () => {
    const s = fixture();
    const agg = computeAggregates(s);
    expect(agg.heat).toBe(13);
    expect(agg.reach).toBe(30);
    expect(agg.grip).toBe(30);
  });

  it("8c Exposure: gross 0.070 -> 0.630 (6 qualifying wealthy regions at w=0.5)", () => {
    const s = fixture();
    // The example assumes exactly 6 qualifying regions (E>=60, Dev>=4), all I=0.
    // Real atlas has 9 qualifiers; trim SOL (fixture already devTier 3), TSI, MAR.
    setRegion(s, 14, { economy: 59 });
    setRegion(s, 22, { economy: 59 });
    const ctx = newTickCtx();
    updateExposure(s, ctx, 13, noEmit);
    expect(s.globals.exposure).toBe(630);
  });
});

describe("worked example 11.2 — Day 812, Reckoning (late game)", () => {
  function fixture() {
    const s = makeState();
    s.day = 812;
    s.ratchets.meridianFormed = true;
    s.ratchets.aletheiaFormed = true;
    s.globals.exposure = q(84.2);
    s.globals.cohesion = q(61.0);
    s.globals.ip = 214;
    s.globals.orgTier = 3;
    // 5 active ops; one (Counter-Sweep Velgrad) resolves in the ops test below
    for (let i = 0; i < 4; i++) s.ops.push({ uid: 100 + i, type: "Infiltrate", region: 1 + i, launchDay: 800, duration: 30, progress: 5 });
    // Doctrine aggregates per the example
    const P = PERMANENT;
    addModifier(s, { key: "inf.growth.mult", op: "MULT", value: 1.45, scope: "global", expiresOnDay: P, source: "d1" });
    addModifier(s, { key: "reach.add", op: "ADD", value: 32, scope: "global", expiresOnDay: P, source: "d2" });
    addModifier(s, { key: "grip.add", op: "ADD", value: 28, scope: "global", expiresOnDay: P, source: "d3" });
    addModifier(s, { key: "heat.add", op: "ADD", value: -8, scope: "global", expiresOnDay: P, source: "d4" });
    addModifier(s, { key: "res.decay.add", op: "ADD", value: 0.05, scope: "global", expiresOnDay: P, source: "d5" });
    addModifier(s, { key: "exposure.daily.add", op: "ADD", value: -0.05, scope: "global", expiresOnDay: P, source: "d6" });
    addModifier(s, { key: "exposure.passive.mult", op: "MULT", value: 0.5, scope: "global", expiresOnDay: P, source: "d7" });
    addModifier(s, { key: "op.success.add", op: "ADD", value: 6, scope: "opType:Counter-Sweep", expiresOnDay: P, source: "d8" });
    addModifier(s, { key: "coh.eq.add", op: "ADD", value: 12, scope: "global", expiresOnDay: P, source: "d9" });
    addModifier(s, { key: "windfall.cap.add", op: "ADD", value: 1, scope: "global", expiresOnDay: P, source: "d10" });
    // Chandara dawn state (Cell tier at R 28)
    setRegion(
      s,
      CHANDARA,
      { influence: 76, resistance: 28, stability: 51, publicConfidence: 44, intelligenceActivity: 55, economy: 62, infrastructure: 58 },
      { devTier: 3, resistanceTier: 1 },
    );
    return s;
  }

  it("7a Influence (Chandara): growth 0.15529 + spreadIn 0.25468 - erosion 0.08691 -> 76.323", () => {
    const s = fixture();
    // Neighbor mean 64: set Chandara's six graph neighbors to I=64
    for (const n of [12, 14, 15, 17, 9, 1]) setRegion(s, n, { influence: 64 });
    const snap = takeSnapshot(s);
    const pressures = new Array<number>(25).fill(0);
    pressures[CHANDARA] = 2.1855; // given by the example
    const kReach = 62 / 30; // Reach 62
    const kGrip = 1 - 28 * 0.008; // Grip 58 -> 0.776
    updateInfluence(s, snap, pressures, kReach, kGrip, 3);
    expect(s.regions[CHANDARA - 1]!.stats.influence).toBe(76323);
  });

  it("7b Resistance (Chandara): dR = -0.08995 -> 27.910, stays Cell", () => {
    const s = fixture();
    updateResistance(s, takeSnapshot(s), 1.0, noEmit);
    const r = s.regions[CHANDARA - 1]!;
    expect(r.stats.resistance).toBe(27910);
    expect(r.resistanceTier).toBe(1);
  });

  it("7c Stability (Chandara): S_eq 55.900 -> 51.245", () => {
    const s = fixture();
    updateStability(s, takeSnapshot(s));
    expect(s.regions[CHANDARA - 1]!.stats.stability).toBe(51245);
  });

  it("7d PC (Chandara): clamp +0.500 fires -> 44.500", () => {
    const s = fixture();
    updatePublicConfidence(s, takeSnapshot(s));
    expect(s.regions[CHANDARA - 1]!.stats.publicConfidence).toBe(44500);
  });

  it("7e Intel (Chandara): A_target 65.000 -> 55.400", () => {
    const s = fixture();
    updateIntelActivity(s, takeSnapshot(s), 2);
    expect(s.regions[CHANDARA - 1]!.stats.intelligenceActivity).toBe(55400);
  });

  it("8a Cohesion: C_eq 62, 4 ops -> 60.960", () => {
    const s = fixture();
    const ctx = newTickCtx();
    updateCohesion(s, ctx, noEmit);
    expect(s.globals.cohesion).toBe(60960);
  });

  it("8b Heat: base 25.550 - 8 = 17.550 with 17 Entrenched+ regions", () => {
    const s = fixture();
    // 17 regions Entrenched+ (I >= 25): Chandara + its 6 neighbors + 10 more
    for (const n of [12, 14, 15, 17, 9, 1]) setRegion(s, n, { influence: 64 });
    for (const n of [2, 3, 4, 6, 7, 8, 10, 11, 16, 18]) setRegion(s, n, { influence: 30 });
    const agg = computeAggregates(s);
    expect(agg.reach).toBe(62);
    expect(agg.grip).toBe(58);
    expect(agg.heat).toBeCloseTo(17.55, 10);
  });

  it("8c Exposure: gross 0.24650, reductions 0.050 -> 84.397 (half-up)", () => {
    const s = fixture();
    // 3 wealthy un-Controlled qualifying regions, all I >= 25
    // Zero out all default qualifiers first (incl. Solmara, the start region), then set exactly three.
    for (const i of [1, 2, 3, 4, 9, 14, 16, 21, 22]) setRegion(s, i, { economy: 50 });
    setRegion(s, 1, { economy: 92, influence: 30 });
    setRegion(s, 4, { economy: 82, influence: 30 });
    setRegion(s, 16, { economy: 80, influence: 30 });
    const ctx = newTickCtx();
    updateExposure(s, ctx, 17.55, noEmit);
    expect(s.globals.exposure).toBe(84397);
  });

  it("step 4 Counter-Sweep (Velgrad): P = 71.05; success drops R 63 -> 42.250, Front dissolves to Movement", () => {
    const s = fixture();
    setRegion(s, VELGRAD, { influence: 41, resistance: 63, intelligenceActivity: 72 }, { resistanceTier: 3 });
    const op = { uid: 500, type: "Counter-Sweep" as const, region: VELGRAD, launchDay: 802, duration: 10, progress: 10 };
    expect(opSuccessChance(s, op)).toBeCloseTo(71.05, 10);
    expect(classifyOutcome(71.05, 22.11)).toBe("SUCCESS");
    expect(classifyOutcome(71.05, 5.0)).toBe("CRITICAL"); // < 10.6575
    expect(classifyOutcome(71.05, 93.0)).toBe("BOTCH"); // >= 92.7625
    expect(classifyOutcome(71.05, 80.0)).toBe("FAILURE");
    const ctx = newTickCtx();
    applyOpPayload(s, ctx, op, "SUCCESS", noEmit);
    const r = s.regions[VELGRAD - 1]!;
    expect(r.stats.resistance).toBe(42250);
    expect(r.resistanceTier).toBe(2); // Front -> Movement (hysteresis: 42.25 in [35, 55))
  });

  it("monthly sidebar (Patagora as anchor-52 region): E 44 -> 44.505; F +0.200", () => {
    const s = fixture();
    setRegion(s, PATAGORA, { economy: 44, stability: 41, resistance: 33, infrastructure: 58 });
    updateEconomyMonthly(s);
    expect(s.regions[PATAGORA - 1]!.stats.economy).toBe(44505);
    updateInfrastructureMonthly(s);
    expect(s.regions[PATAGORA - 1]!.stats.infrastructure).toBe(58200);
  });
});
