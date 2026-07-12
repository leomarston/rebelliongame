import { describe, expect, it } from "vitest";
import { addModifier, expireModifiers, productMult, regionScopes, resolve, sumAdd } from "../../src/core/modifiers";
import { PERMANENT } from "../../src/core/types";
import { makeState } from "../helpers";

describe("modifier stack (03 §3)", () => {
  it("resolves ADD-sum then MULT-product then clamps", () => {
    const s = makeState();
    addModifier(s, { key: "x", op: "ADD", value: 10, scope: "global", expiresOnDay: PERMANENT, source: "a" });
    addModifier(s, { key: "x", op: "MULT", value: 1.5, scope: "global", expiresOnDay: PERMANENT, source: "b" });
    addModifier(s, { key: "x", op: "CLAMP_MAX", value: 40, scope: "global", expiresOnDay: PERMANENT, source: "c" });
    // (20 + 10) x 1.5 = 45 -> clamp max 40
    expect(resolve(s, 20, "x", ["global"])).toBe(40);
  });

  it("region scope inherits continent and global pools", () => {
    const s = makeState();
    addModifier(s, { key: "k", op: "ADD", value: 1, scope: "global", expiresOnDay: PERMANENT, source: "g" });
    addModifier(s, { key: "k", op: "ADD", value: 2, scope: "continent:Vespria", expiresOnDay: PERMANENT, source: "c" });
    addModifier(s, { key: "k", op: "ADD", value: 4, scope: "region:3", expiresOnDay: PERMANENT, source: "r" });
    // Solmara (region 3, Vespria) sees all three
    expect(sumAdd(s, "k", regionScopes(3))).toBe(7);
    // Velgrad (region 5, Zarova) sees only global
    expect(sumAdd(s, "k", regionScopes(5))).toBe(1);
  });

  it("REFRESH stacking: same source+key resets value/duration instead of stacking", () => {
    const s = makeState();
    addModifier(s, { key: "m", op: "MULT", value: 1.1, scope: "global", expiresOnDay: 10, source: "src" });
    addModifier(s, { key: "m", op: "MULT", value: 1.2, scope: "global", expiresOnDay: 20, source: "src" });
    expect(productMult(s, "m", ["global"])).toBeCloseTo(1.2);
    expect(s.modifiers.filter((m) => m.key === "m")).toHaveLength(1);
  });

  it("STACK stacking adds a second instance", () => {
    const s = makeState();
    addModifier(s, { key: "m", op: "ADD", value: 1, scope: "global", expiresOnDay: 10, source: "src", stackRule: "STACK" });
    addModifier(s, { key: "m", op: "ADD", value: 1, scope: "global", expiresOnDay: 20, source: "src", stackRule: "STACK" });
    expect(sumAdd(s, "m", ["global"])).toBe(2);
  });

  it("expires modifiers with expiresOnDay <= day (tick step 2)", () => {
    const s = makeState();
    addModifier(s, { key: "e", op: "ADD", value: 1, scope: "global", expiresOnDay: 5, source: "a" });
    addModifier(s, { key: "e", op: "ADD", value: 1, scope: "global", expiresOnDay: 6, source: "b" });
    const gone = expireModifiers(s, 5);
    expect(gone).toHaveLength(1);
    expect(sumAdd(s, "e", ["global"])).toBe(1);
  });
});
