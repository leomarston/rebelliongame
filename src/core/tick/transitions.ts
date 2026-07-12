/**
 * Region state-transition detection — feeds ECO-T02 direct awards,
 * ECO-T03 milestone Windfalls, path-dependent flags (everDominated,
 * liberated, collapsedEver), and RegionStateChanged bus events.
 * Runs after step 7 (region updates) each tick, comparing influence bands
 * dawn -> now.
 */
import { REGIONS } from "../../content/data/regions";
import { IP_AWARDS, WINDFALL_VALUES } from "../../content/data/tuning";
import { pts } from "../fixed";
import { influenceBand, derivedState } from "../derived";
import { awardOnce, hasFlag, spawnWindfall } from "../economy";
import type { EmitFn, SimState } from "../types";
import { phaseIndex } from "../types";
import type { Snapshot } from "./spread";

export function detectTransitions(s: SimState, dawn: Snapshot[], emit: EmitFn): void {
  const phase = phaseIndex(s);
  for (const rd of REGIONS) {
    const i = rd.index;
    const r = s.regions[i - 1]!;
    const before = influenceBand(dawn[i]!.influence);
    const after = influenceBand(r.stats.influence);
    const I = pts(r.stats.influence);
    const R = pts(r.stats.resistance);

    // Dawn derived state, captured before any flag mutation below
    const stateBefore = derivedState({
      ...r,
      stats: {
        ...r.stats,
        influence: dawn[i]!.influence,
        resistance: dawn[i]!.resistance,
        stability: dawn[i]!.stability,
      },
    });

    if (after > before) {
      // Foothold (>=1): +2 once ever; first Foothold on a continent: Windfall 8
      if (before < 1 && after >= 1) {
        awardOnce(s, `foothold:${i}`, "foothold", IP_AWARDS.foothold, emit);
        const contFlag = `continent-foothold:${rd.continent}`;
        if (!hasFlag(s, contFlag)) {
          s.economy.onceFlags[contFlag] = true;
          spawnWindfall(s, i, "first-continent-foothold", WINDFALL_VALUES.firstContinentFoothold, phase, emit);
        }
      }
      // Entrenched (>=25): +3 once ever
      if (before < 2 && after >= 2) {
        awardOnce(s, `entrenched:${i}`, "entrenched", IP_AWARDS.entrenched, emit);
      }
      // Dominated (>=60): Windfall 5 once ever; sets everDominated
      if (before < 3 && after >= 3) {
        r.everDominated = true;
        if (!hasFlag(s, `dominated:${i}`)) {
          s.economy.onceFlags[`dominated:${i}`] = true;
          spawnWindfall(s, i, "dominated", WINDFALL_VALUES.dominatedPromotion, phase, emit);
        }
      }
      // Controlled band (>=90, and R < 10 per canon): Windfall 10 once ever
      if (before < 4 && after >= 4 && R < 10 && !hasFlag(s, `controlled:${i}`)) {
        s.economy.onceFlags[`controlled:${i}`] = true;
        spawnWindfall(s, i, "controlled", WINDFALL_VALUES.controlledPromotion, phase, emit);
      }
    }

    // Liberated flag (canon §3.2): was Dominated+, Resistance forced Influence < 10.
    // INTERIM rule until 06's reclaim action lands (M5): requires active resistance.
    if (r.everDominated && !r.liberated && I < 10 && R >= 25) {
      r.liberated = true;
      emit({ type: "RegionLiberated", day: s.day, region: i });
    }
    if (r.liberated && I >= 25) {
      r.liberated = false;
    }

    // Collapse flag
    const S = pts(r.stats.stability);
    if (S < 10 && !r.collapsedEver) {
      r.collapsedEver = true;
      emit({ type: "RegionCollapsed", day: s.day, region: i });
    }

    // Model Province streak (ECO-T03): Stability >= 80 for 90 consecutive days while Dominated+
    if (S >= 80 && I >= 60) {
      r.modelProvinceStreak += 1;
      if (r.modelProvinceStreak === 90 && !hasFlag(s, `model-province:${i}`)) {
        s.economy.onceFlags[`model-province:${i}`] = true;
        spawnWindfall(s, i, "model-province", WINDFALL_VALUES.modelProvince, phase, emit);
      }
    } else {
      r.modelProvinceStreak = 0;
    }

    const stateNow = derivedState(r);
    if (stateNow !== stateBefore) {
      emit({ type: "RegionStateChanged", day: s.day, region: i, from: stateBefore, to: stateNow });
    }
  }
}
