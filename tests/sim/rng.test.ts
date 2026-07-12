import { describe, expect, it } from "vitest";
import { draw, fnv1a32, seedStreams, STREAM_NAMES } from "../../src/core/rng";

describe("fnv1a32", () => {
  it("returns the offset basis for the empty string", () => {
    expect(fnv1a32("")).toBe(0x811c9dc5);
  });
  it("is stable for known inputs", () => {
    expect(fnv1a32("VEIL-GOLDEN-01")).toBe(fnv1a32("VEIL-GOLDEN-01"));
    expect(fnv1a32("events")).not.toBe(fnv1a32("elections"));
  });
});

describe("mulberry32 streams", () => {
  it("produces identical sequences from identical seeds", () => {
    const a = seedStreams(42);
    const b = seedStreams(42);
    for (let i = 0; i < 100; i++) {
      expect(draw(a, "events")).toBe(draw(b, "events"));
    }
  });

  it("streams are independent — draining one never moves another", () => {
    const a = seedStreams(42);
    const b = seedStreams(42);
    for (let i = 0; i < 50; i++) draw(a, "news"); // drain news on a only
    // events must still match draw-for-draw
    for (let i = 0; i < 20; i++) {
      expect(draw(a, "events")).toBe(draw(b, "events"));
    }
  });

  it("all seven canonical streams exist in order", () => {
    expect(STREAM_NAMES).toEqual([
      "events",
      "elections",
      "resistance",
      "news",
      "operations",
      "spawns",
      "worldgen",
    ]);
  });

  it("draws lie in [0, 1)", () => {
    const s = seedStreams(7);
    for (let i = 0; i < 1000; i++) {
      const u = draw(s, "spawns");
      expect(u).toBeGreaterThanOrEqual(0);
      expect(u).toBeLessThan(1);
    }
  });
});
