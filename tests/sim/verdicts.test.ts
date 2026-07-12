import { describe, expect, it } from "vitest";
import { tickVerdicts } from "../../src/core/tick/verdicts";
import { q } from "../../src/core/fixed";
import { makeState, setRegion } from "../helpers";

const noEmit = () => {};

describe("victory / defeat (canon §5.4, 03 step 12)", () => {
  it("12a: Exposure 100 -> The Reckoning Completes", () => {
    const s = makeState();
    s.globals.exposure = q(100);
    tickVerdicts(s, noEmit);
    expect(s.ended?.verdict).toBe("The Reckoning Completes");
  });

  it("12b: 12+ regions in Collapse -> World Collapse (and beats victory by order)", () => {
    const s = makeState();
    for (let i = 1; i <= 24; i++) setRegion(s, i, { influence: 95, resistance: 0 });
    for (let i = 1; i <= 12; i++) setRegion(s, i, { stability: 5 });
    tickVerdicts(s, noEmit);
    expect(s.ended?.verdict).toBe("World Collapse");
  });

  it("12c: Eradication only after Day 30", () => {
    const s = makeState();
    setRegion(s, 3, { influence: 2 });
    s.day = 30;
    tickVerdicts(s, noEmit);
    expect(s.ended).toBeNull();
    s.day = 31;
    tickVerdicts(s, noEmit);
    expect(s.ended?.verdict).toBe("Eradication");
  });

  it("12d: all 24 regions Influence >= 60 -> Silent Hegemony", () => {
    const s = makeState();
    for (let i = 1; i <= 24; i++) setRegion(s, i, { influence: 60 });
    tickVerdicts(s, noEmit);
    expect(s.ended?.verdict).toBe("Silent Hegemony");
  });

  it("12e: Mandate of Silence needs 365 consecutive qualifying days", () => {
    const s = makeState();
    // Control the giants: enough population share >= 80%
    for (const i of [13, 14, 15, 18, 19, 17, 1, 24, 5, 11, 20, 3, 6, 16, 23, 10]) {
      setRegion(s, i, { influence: 95, resistance: 0 });
    }
    s.ratchets.mandateStreak = 363;
    tickVerdicts(s, noEmit);
    expect(s.ended).toBeNull();
    expect(s.ratchets.mandateStreak).toBe(364);
    tickVerdicts(s, noEmit);
    expect(s.ended?.verdict).toBe("Mandate of Silence");
  });

  it("mandate streak resets when Exposure >= 50 even at 80%+ pop share", () => {
    const s = makeState();
    // 80%+ of population Controlled, but NOT all 24 regions >= 60 (no 12d)
    for (const i of [13, 14, 15, 18, 19, 17, 1, 24, 5, 11, 20, 3, 6, 16, 23, 10]) {
      setRegion(s, i, { influence: 95, resistance: 0 });
    }
    s.globals.exposure = q(55);
    s.ratchets.mandateStreak = 100;
    tickVerdicts(s, noEmit);
    expect(s.ended).toBeNull();
    expect(s.ratchets.mandateStreak).toBe(0);
  });
});
