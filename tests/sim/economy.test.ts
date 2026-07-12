import { describe, expect, it } from "vitest";
import { collectWindfall, creditIP, opSurchargeMult, recordOpLaunch, saturationMult, spawnWindfall, windfallDecayDays } from "../../src/core/economy";
import { opCost, launchOperation, validateLaunch } from "../../src/core/commands";
import { makeState, SOLMARA } from "../helpers";

const noEmit = () => {};

describe("credit pipeline (ECO-T01 §1.1)", () => {
  it("start grant: 30 Standard, 40 Casual", () => {
    expect(makeState().globals.ip).toBe(30);
    expect(makeState({ difficulty: "Casual" }).globals.ip).toBe(40);
  });

  it("Syndicate windfall.ip.mult x1.20 applies to Windfall credits only", () => {
    const s = makeState();
    s.globals.ip = 0;
    creditIP(s, "test", 5, noEmit, { isWindfall: true });
    expect(s.globals.ip).toBe(6); // 5 x 1.2
    creditIP(s, "test", 5, noEmit);
    expect(s.globals.ip).toBe(11); // direct awards unaffected
  });

  it("Casual ip.gain.mult x1.25 rounds half-up (7.5 -> 8)", () => {
    const s = makeState({ difficulty: "Casual", archetype: "none" });
    s.globals.ip = 0;
    creditIP(s, "test", 6, noEmit);
    expect(s.globals.ip).toBe(8); // 6 x 1.25 = 7.5 -> 8
  });

  it("overflow above 9999 is lost", () => {
    const s = makeState();
    s.globals.ip = 9998;
    creditIP(s, "test", 50, noEmit);
    expect(s.globals.ip).toBe(9999);
  });
});

describe("Windfall value mechanics (ECO-T03/T04/T05)", () => {
  it("decay: -1/day over the final 5 days, floor 1", () => {
    const s = makeState({ archetype: "none" });
    const w = spawnWindfall(s, SOLMARA, "timed", 5, 0, noEmit);
    expect(windfallDecayDays(w, s.day + 15)).toBe(0);
    expect(windfallDecayDays(w, s.day + 16)).toBe(1);
    expect(windfallDecayDays(w, s.day + 20)).toBe(5);
    s.globals.ip = 0;
    s.day += 20;
    collectWindfall(s, w.uid, noEmit);
    expect(s.globals.ip).toBe(1); // 5 - 5 -> floor 1
  });

  it("saturation ledger: 4 full / 4 half / rest quarter in a rolling 30 days", () => {
    const s = makeState({ archetype: "none" });
    expect(saturationMult(s)).toBe(1.0);
    for (let i = 0; i < 4; i++) s.economy.saturationCollections.push(s.day);
    expect(saturationMult(s)).toBe(0.5);
    for (let i = 0; i < 4; i++) s.economy.saturationCollections.push(s.day);
    expect(saturationMult(s)).toBe(0.25);
    // Window rolls off
    s.day += 31;
    expect(saturationMult(s)).toBe(1.0);
  });

  it("milestone Windfalls are saturation-exempt", () => {
    const s = makeState({ archetype: "none" });
    for (let i = 0; i < 8; i++) s.economy.saturationCollections.push(s.day);
    s.globals.ip = 0;
    const w = spawnWindfall(s, SOLMARA, "controlled", 10, 0, noEmit);
    collectWindfall(s, w.uid, noEmit);
    expect(s.globals.ip).toBe(10);
  });
});

describe("operations economy (ECO-T09/T10)", () => {
  it("repeat-op surcharge: +25% per prior launch in 30d, cap +100%, Extraction exempt", () => {
    const s = makeState();
    expect(opSurchargeMult(s, "Media Blitz")).toBe(1);
    recordOpLaunch(s, "Media Blitz");
    expect(opSurchargeMult(s, "Media Blitz")).toBe(1.25);
    for (let i = 0; i < 6; i++) recordOpLaunch(s, "Media Blitz");
    expect(opSurchargeMult(s, "Media Blitz")).toBe(2);
    recordOpLaunch(s, "Extraction");
    expect(opSurchargeMult(s, "Extraction")).toBe(1);
  });

  it("launch validation: Operative and IP governors, SIM-T20 target validity", () => {
    const s = makeState();
    s.day = 10;
    // Media Blitz on the start region is valid (I = 10 >= 1)
    expect(validateLaunch(s, "Media Blitz", SOLMARA).ok).toBe(true);
    // Counter-Sweep requires Resistance >= 10
    expect(validateLaunch(s, "Counter-Sweep", SOLMARA)).toEqual({ ok: false, reason: "requires Resistance ≥ 10" });
    // Media Blitz on an Untouched region is invalid
    expect(validateLaunch(s, "Media Blitz", 1).ok).toBe(false);
    // Launch both available operatives, then a third fails
    expect(launchOperation(s, "Media Blitz", SOLMARA, noEmit).ok).toBe(true);
    expect(launchOperation(s, "Infiltrate", SOLMARA, noEmit).ok).toBe(true);
    expect(launchOperation(s, "Financial Injection", SOLMARA, noEmit)).toEqual({ ok: false, reason: "no free Operative" });
  });

  it("op cost debits IP with surcharge", () => {
    const s = makeState();
    const before = s.globals.ip;
    expect(opCost(s, "Media Blitz")).toBe(8);
    launchOperation(s, "Media Blitz", SOLMARA, noEmit);
    expect(s.globals.ip).toBe(before - 8);
    // Second Blitz within the window costs 10 (8 x 1.25)
    expect(opCost(s, "Media Blitz")).toBe(10);
  });
});
