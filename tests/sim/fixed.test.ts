import { describe, expect, it } from "vitest";
import { pts, q, qStat } from "../../src/core/fixed";
import { dateLabel, isMonthlyGate, isWeeklyGate, orbisDate } from "../../src/core/calendar";

describe("fixed-point (SIM-T02)", () => {
  it("quantizes round-half-up on write", () => {
    expect(q(11.6247)).toBe(11625);
    expect(q(76.32306)).toBe(76323);
    expect(q(84.3965)).toBe(84397); // the worked-example half-up case
  });
  it("round-trips stored values", () => {
    expect(pts(q(27.910))).toBeCloseTo(27.91, 10);
  });
  it("clamps stats to [0,100]", () => {
    expect(qStat(115)).toBe(100000);
    expect(qStat(-3)).toBe(0);
  });
});

describe("Orbis calendar (SIM-T01)", () => {
  it("Day 1 = 1 Veld 2041", () => {
    expect(dateLabel(1)).toBe("1 Veld 2041");
  });
  it("Day 812 = 2 Avel 2043 (worked example 11.2)", () => {
    expect(dateLabel(812)).toBe("2 Avel 2043");
  });
  it("months roll every 30 days; years every 360", () => {
    expect(orbisDate(30).monthName).toBe("Veld");
    expect(orbisDate(31).monthName).toBe("Corun");
    expect(orbisDate(361).year).toBe(2042);
  });
  it("weekly gate day mod 7, monthly day mod 30; Day 1 runs no gates", () => {
    expect(isWeeklyGate(1)).toBe(false);
    expect(isWeeklyGate(7)).toBe(true);
    expect(isWeeklyGate(14)).toBe(true);
    expect(isMonthlyGate(30)).toBe(true);
    expect(isMonthlyGate(31)).toBe(false);
  });
});
