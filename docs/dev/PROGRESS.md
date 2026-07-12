# VEIL — Implementation Progress

Tracks milestone status against the roadmap in `docs/design/15-architecture.md` §10,
plus every deliberate interim deviation from the design docs (each tagged with the
milestone that retires it).

## Milestone status

| # | Milestone | Status |
|---|---|---|
| M1 | Bedrock — scaffold, rng/fixed/calendar, modifier stack, tick pipeline, simHash | **done** |
| M2 | Cartography — 24-region content, spread graph, Groundwork, region stats, Reach/Grip/Heat | **done** (content as typed TS, zod lands M7) |
| M3 | The Living Map — Pixi map, HUD, scheduler, tokens | **done (v0)** — procedural map geometry (SVG artist pass at M9), 800 ms recolors, pan/zoom, picking, HUD chrome, keyboard map subset |
| M4 | The Quiet Loop — IP pipeline, Windfalls/Flashpoints, 8 Operations, Exposure phases, Cohesion, verdicts | **playable** — full loop start-to-verdict in browser; Doctrines purchase UI + Media/Economy trees still pending (Doctrines/Network tabs locked) |
| M5-M12 | | not started |

Playable today: `npm install && npx vite` → name your organization, pick a
difficulty, tap a first foothold, and run the world at 1×/2×/4×. Verified
end-to-end with a scripted Playwright drive (title → select → 51 days →
region panel → org/world sheets).

What runs today: a full headless deterministic simulation of Orbis — `newGame()` +
`runTick()` over 1,400 days with commands (launch/abort operations, collect
Windfalls), verified by 64 tests including the two design-doc worked examples
asserted to the milli-point, golden-run repeatability, and save/load invariance.

## Verified against the design docs

- `03-simulation.md` §11.1 (Day 14) and §11.2 (Day 812) worked examples — every
  printed value reproduced exactly (tests/sim/worked-examples.test.ts).
- ARCH-T06 G1 (golden repeatability, 1,400 days) and G2 (save/load every 13 days,
  400 days) — green (tests/golden/determinism.test.ts).
- Atlas integrity: 27+18+9 edges, full connectivity, population 8,061M.

## Interim deviations (each retired by a named milestone)

1. **Election resolution math is INTERIM** — one `elections`-stream draw with a
   probability built from Influence/Resistance/swing/difficulty-lean; SIM-T27
   payloads applied. The full 07 engine (families, polls, turnout, policies,
   annulment, succession, snap elections) replaces it at **M6**.
2. **Resistance action pass**: only the exposé action is implemented (P=0.25 per
   Movement+ per week, magnitude 2/4 by tier). The 06 organism (postures,
   leaders, protest/sabotage/reclaim, Martyrdom, Concord, uprisings) lands **M5**.
3. **Leverage Dossier is unlaunchable** ("no hostile Notable identified") until
   Notables exist — **M5/M6**.
4. **Qassara Canal Closed state** applies ×0.25 without the +30-day spread lag;
   the lag ships with the Canal Blockage event — **M7**.
5. **Content is typed TS modules** (`src/content/data/*.ts`), not JSON+zod;
   the JSON pipeline + content lint arrive with the event catalogs — **M7**.
6. **Canonical serializer** uses sorted keys as its fixed canonical order
   (15 §4.2 names schema-declaration order; either is stable — no external
   compatibility contract exists for the hash).
7. **Late-in-tick Exposure gains** (weekly exposés, Flashpoint escalations firing
   after step 8c) carry to the next day's eventGain through the pending-spike
   queue — consistent with the normative step order, which runs Exposure once.
8. **The start region's Foothold / first-continent awards are consumed silently**
   (no IP for showing up); the tutorial's Day-2 seeded Windfall (14 §Seeds) is
   the compensating first collect — **M11** revisits with FTUE.
9. **Counter-Sweep success resolves the region's Flashpoints** as the interim
   resolution path until 06/08 define the full set — **M5/M7**.
10. **`worldgen` stream draws nothing yet** (start state = exact atlas values);
    reserved for start-state jitter and emblem defaults — **M9/M11**.
11. **Archetype modifiers**: only The Syndicate (+20% Windfall IP). Archetypes
    2-7 with spread overrides (SIM-T19) land **M11**.
12. **No Doctrine content yet**; `PurchaseDoctrine` ships with the Media and
    Economy trees at **M4-UI**.

## Golden-refresh note

Golden hashes are content-relative: M5/M6/M7 each re-record the golden constants
per the ARCH-T06 refresh rule (tests currently assert run-vs-run equality, not a
committed constant, until content stabilizes at M7).
