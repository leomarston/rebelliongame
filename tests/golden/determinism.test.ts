/**
 * Determinism CI matrix (15-architecture.md ARCH-T06), the parts that exist
 * pre-content: G1-style golden repeatability, G2 save/load invariance.
 * The committed golden constant is refreshed whenever tick code or TUNING
 * values change (the golden-refresh rule) — M5/M6/M7 will re-record it.
 */
import { describe, expect, it } from "vitest";
import { newGame } from "../../src/core/init";
import { runTick } from "../../src/core/tick/pipeline";
import { fnv1a32 } from "../../src/core/rng";
import { readSave, simHash, writeSave } from "../../src/save/serialize";
import { launchOperation, collectWindfallCommand } from "../../src/core/commands";

const GOLDEN_SEED = fnv1a32("VEIL-GOLDEN-01");

function goldenRun(days: number) {
  const s = newGame({ runSeed: GOLDEN_SEED, difficulty: "Standard", startRegion: 3 });
  const noEmit = () => {};
  for (let d = 0; d < days; d++) {
    // A scripted command layer: collect every Windfall the moment it exists,
    // launch an Infiltrate into Arlenne on day 20 (deterministic script).
    if (s.day === 20) launchOperation(s, "Infiltrate", 1, noEmit);
    for (const w of [...s.windfalls]) collectWindfallCommand(s, w.uid, noEmit);
    runTick(s);
  }
  return s;
}

describe("G1 — golden run repeatability", () => {
  it("two 1,400-day runs from the golden seed produce identical simHash", () => {
    const a = goldenRun(1400);
    const b = goldenRun(1400);
    expect(simHash(a)).toBe(simHash(b));
  });

  it("the sim actually lives: influence spread beyond the start region by day 400", () => {
    const s = goldenRun(400);
    const withInfluence = s.regions.filter((r) => r.stats.influence > 0).length;
    expect(withInfluence).toBeGreaterThan(1);
  });
});

describe("G2 — save/load invariance (03 §2.3a)", () => {
  it("400 scripted days continuous vs save+reload every 13 days: equal simHash", () => {
    const noEmit = () => {};
    // Continuous
    const cont = newGame({ runSeed: 777, difficulty: "Standard", startRegion: 3 });
    for (let d = 0; d < 400; d++) {
      if (cont.day === 20) launchOperation(cont, "Infiltrate", 1, noEmit);
      for (const w of [...cont.windfalls]) collectWindfallCommand(cont, w.uid, noEmit);
      runTick(cont);
    }
    // Save/reload every 13 days
    let hopped = newGame({ runSeed: 777, difficulty: "Standard", startRegion: 3 });
    for (let d = 0; d < 400; d++) {
      if (hopped.day === 20) launchOperation(hopped, "Infiltrate", 1, noEmit);
      for (const w of [...hopped.windfalls]) collectWindfallCommand(hopped, w.uid, noEmit);
      runTick(hopped);
      if (hopped.day % 13 === 0) {
        hopped = readSave(writeSave(hopped)).sim;
      }
    }
    expect(simHash(hopped)).toBe(simHash(cont));
  });
});

describe("save envelope", () => {
  it("checksum tamper detection", () => {
    const s = newGame({ runSeed: 1, difficulty: "Standard", startRegion: 3 });
    const raw = writeSave(s);
    expect(() => readSave(raw)).not.toThrow();
    const tampered = raw.replace('"ip":30', '"ip":9999');
    expect(() => readSave(tampered)).toThrow(/checksum/);
  });
});
