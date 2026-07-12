# VEIL — 16 Balancing (Consolidated Tuning Bible)

> Owns: the single consolidated reference for every numeric constant in VEIL — the master registry of all `TUNING:` tables, the reconciliation record where sibling documents disagreed, the master difficulty matrix, the pacing dashboard, and the playtest checklist.
> Consumes: every other design document. `tuning.json` (15-architecture §content pipeline) is the machine mirror of this file; CI runs a parity check on every merge.
> The organization runs on numbers. This is the room where the numbers are counted twice.

---

## 0. Authority, precedence, and how to read this document

1. **Precedence.** Where any two documents state different values for the same constant, the value printed **in this document** is final. The chain is: `16-balancing.md` → owning doc's TUNING table → canon §6 coarse bands. Canon names and mechanics are never overridden here — only numbers and table bookkeeping.
2. **Two classes of TUNING tables.**
   - **FRAMEWORK tables** — cross-system constants (rates, caps, curves, difficulty rows). These are *consolidated in normalized form in §4–§18* and are authoritative here.
   - **CONTENT tables** — per-item data (24 region profiles, 152 Doctrine node cards, 227 event effect tables, 30 objective templates, UI/audio component metrics). These remain **resident** in their owning documents; this file indexes them (§1), sets their budgets and envelopes, and records any overrides (§2). Duplicating 24 START tables or 227 event cards here would create divergence, not prevent it.
3. **Change protocol.** Any PR that changes a TUNING value updates: (a) the owning doc, (b) this file, (c) `tuning.json`, (d) the golden determinism hash (03 §2.3). Four artifacts or the merge is blocked.
4. Every numeric table in this document carries the `TUNING:` marker and a `BAL-Txx` ID.

> New Canon: The precedence chain above — `16-balancing.md` outranks owning-doc TUNING tables, which outrank canon §6 coarse bands; the FRAMEWORK/CONTENT consolidation policy; the four-artifact change protocol.

---

## 1. Master TUNING table registry

All **683** `TUNING:`-marked tables across the design set, verified complete by marker count. Status: **A** = authoritative values reproduced/normalized in this document (section given); **R** = resident in owning doc, indexed and budgeted here; **O** = resident with an override recorded in §2.

TUNING: BAL-T01 — Master TUNING table registry

| Group (ID range) | Count | Owning doc | Contents | Status |
|---|---|---|---|---|
| SIM-T01…T27 (T25 a/b) | 28 | 03-simulation | tick clock, RNG, all stat formulas, spread, meters, ops, spawns, difficulty | A (§4–§11, §18) |
| ECO-T01…T17 (+T15b) | 18 | 04-influence-economy | IP pipeline, awards, Windfall values, sinks, pacing, objectives, comeback | A (§11–§12), O (T07/T08/T12) |
| ATLAS-TAGS, ATLAS-START-EVENTS | 2 | 02-world-atlas | 20 cultural tags; 8 Day-1 Regional Events | R |
| `<REG>`-START ×24 | 24 | 02-world-atlas | per-region Day-1 stats, government, election cadence | R |
| `<REG>`-BONUS ×24 | 24 | 02-world-atlas | the 24 Regional Bonuses | R |
| ATLAS-ROUTES | 1 | 02-world-atlas | 27 sea/air routes + type multipliers | O (§2 R-01) |
| ATLAS-GATE-MAYLARU / -QASSARA / -KESTREL | 3 | 02-world-atlas | chokepoint gate state tables | A (§5.3) |
| INT-T00, INT-A1…X1, INT-T20/21/22 | 19 | upgrades/intelligence | Intelligence tree (15 nodes, 451 IP) | R (§13 envelope) |
| SEC-T00, SEC-F1…X1, SEC-T20/21/22 | 19 | upgrades/security | Security tree (15 nodes, 478 IP) | R |
| MED-T00, MED-A1…X1, MED-T20/21/22 | 19 | upgrades/media | Media tree (15 nodes, 455 IP) | R |
| CUL-T00, CUL-A1…X1, CUL-T20/21/22 | 19 | upgrades/culture | Culture tree (15 nodes, 455 IP) | R |
| ECN-T00, ECN-A1…X1, ECN-T20/21/22 | 19 | upgrades/economy | Economy tree (15 nodes, 455 IP) | R, O (income cap, §2 R-09) |
| INF-T00, INF-P1…Z2, INF-T20/21/22/23 | 21 | upgrades/infrastructure | Infrastructure tree (16 nodes, 474 IP) + gate deltas | R |
| TEC-T00, TEC-S1…X1, TEC-T20/21/22 | 19 | upgrades/technology | Technology tree (15 nodes, 461 IP) | R |
| RSC-T00, RES-F1…X2, RSC-T20/21/22 | 20 | upgrades/research | Research tree (16 nodes, 474 IP) | R, O (renamed, §2 R-13) |
| DIP-T18/T19, DIP-T00, DIP-S1…X1, DIP-T20/21/22 | 21 | upgrades/diplomacy | Accords layer + Diplomacy tree (15 nodes, 455 IP) | R |
| ADM-T00, ADM-B1…X1, ADM-T18/20/21/22 | 20 | upgrades/administration | Administration tree (15 nodes, 455 IP) | R |
| RES-T01…T14 (+T01b) | 15 | 06-resistance | lifecycle, spawns, actions, Martyrdom, Concord, detection, difficulty, pacing | A (§7, §18–§19) |
| POL-T01…T19 (T08 a/b, T18 a/b/c) | 22 | 07-politics-elections | families, vote model, turnout, outcomes, policies, leaders, succession | A (§14 summary), R (matrices) |
| PE-T01…T03, PE-EVT-01…60 | 63 | 08-events-political-economic | framework + 60 event cards | A (framework §15), R (cards) |
| RSEV-T01…T05, EVT-RS-01…60 | 65 | 08-events-resistance-security | framework + 60 event cards | A (framework §15), R (cards) |
| TM-T01…T03, TM-EVT-01…52 | 55 | 08-events-tech-media-culture | framework + 52 event cards | A (framework §15), R (cards) |
| WS-T01…T07, WS-EVT-01…55, +1 relief table | 63 | 08-events-world-storylines | framework + 55 event cards | A (framework §15), R (cards) |
| NEWS-T01…T12 | 12 | 09-news-feed | feed tiers, registers, fact catalog, leads, Newsprint Windfall, murmurs | R, A (Newsprint §11) |
| UI-T01…T12 | 12 | 10-ui-screens | layout, popup queue, Registrar, emblems, HUD, saves, Legacy conversion | R, A (UI-T12 §17) |
| TOK-T01…06, MOT-T01…05, CMP-T01…10, FX-T01…07, AXS-T01…04, SND-T01…02 | 34 | 11-ui-components-animation | tokens, motion, components, map FX, accessibility, sound bindings | R |
| AUD-T01…T15 | 15 | 12-audio | priorities, ducking, music states, stingers, SFX, buses, budgets | R |
| META-T01…T14 | 14 | 13-meta | achievements, statistics, difficulty grid, saves, victories, mutators, Cipher | R, O (META-T06 → §18) |
| TUT-T01…T09 (+T08b) | 10 | 14-tutorial | Secretary, flow, tips, gates, Lexicon, guidance, Morning Brief | R |
| ARCH-T01…T08 (7 present) | 7 | 15-architecture | frame/tick budgets, storage, content pipeline, FX caps, determinism CI | R |
| **Total** | **683** | | | |

---

## 2. Reconciliations

Every place two documents disagreed, with the final ruling. Rulings follow the brief's preference order (atlas for world facts, 03 for math, 07 for faction families) and canon §6 pacing targets (run 900–1,400 days; total earn 1,200–2,000 IP; catalog 4,200–4,800; per-tree 420–480).

TUNING: BAL-T02 — Reconciliations (overrides are final)

| # | Doc / table | Original value | Final value | Reason |
|---|---|---|---|---|
| R-01 | 02 ATLAS-ROUTES | sea ×0.7, air ×0.5 | **sea ×0.55, air ×0.40** (land ×1.00) | 03 owns spread math (SIM-T18); the whole INF-tree gate/route ledger and worked examples are computed on 0.55/0.40 |
| R-02 | 03 SIM-T18 chokepoint host-state rows | generic ×1.25/×0.75 etc. | **ATLAS-GATE state tables govern the three named gates**; SIM-T18 rows survive only as the fallback for any future untagged chokepoint | Atlas owns world facts; events (Straits Closure, Canal Blockage, Tower Hold) and MAY-/QAS-/KES-BONUS all reference the atlas states A–D |
| R-03 | 04 ECO-T07/T08 | tree shape 4/4/4/2/1; catalog 4,550 | **shape 5/4/3/2/1 (15 nodes); INF and Research 5/4/3/2/2 (16 nodes); catalog 4,613 IP / 152 nodes** | all ten authored trees use the 5/4/3/2/1 family; 4,613 sits inside canon 4,200–4,800; ECO-T07's cost *ladder* remains the default pricing reference |
| R-04 | upgrades/intelligence.md | catalog projection 4,588 IP | 4,613 IP | superseded by technology.md's accounting (TEC 461 + RSC 474) |
| R-05 | upgrades/infrastructure.md | catalog projection 4,569 IP | 4,613 IP | same supersession chain |
| R-06 | 03 SIM-T27 | first election day drawn 60–719 at init (`elections` stream) | **no init draw — election dates deterministic from the atlas calendar** (Tirvala 420/60 … Corvado 720/640) | POL-T11 exhaustively refines SIM-T03; the atlas calendar is richer and already consumed by 08/09/14 |
| R-07 | 03 SIM-T27 | default cycle 720 d | **per-region atlas cadence (420–720 d)**; 720 d retained as fallback for hypothetical content only | atlas owns world facts |
| R-08 | upgrades/research.md `res.occ.mult` | separate key ×0.85 (RES-H4) | **merged into `res.occupied.mult`** (Culture's key; same semantics — multiplies SIM-T07's 0.14 × U_occ term). RES-H4 ×0.85 and The Gentle Curriculum ×0.90 re-keyed | one registry key per semantic; Culture defined it first |
| R-09 | ECN-T22 / SEC-T22 / RSC-T22 income caps | ECN "9/month hard cap"; SEC "raises catalog-wide to 12"; RSC separate 2/month | **catalog-wide combined `ip.monthly.add` cap = 12 IP/month** (ECN ≤9, SEC ≤3, RSC ≤2, positives summed then clamped 12; negative upkeep such as DIP-S5's −1 is exempt and applies after the clamp) | one clamp, applied at the monthly gate before the 04 §1.1 pipeline |
| R-10 | ECN/SEC/RSC/DIP harvest projections | ceilings 2,050 / 2,090 / 2,125 / 2,122; medians 1,780 / 1,810 / 1,850 / 1,720 | **master ledger: ceiling ≤ 2,150 IP, design median ≈ 1,780 IP** (§12) | the four docs each added their own tree to the 04 baseline independently; a real build owns ~28% of the catalog and cannot stack all income sources. Canon's 1,200–2,000 band is ruled the **P10–P90 envelope of winning runs**; the all-source theoretical ceiling may exceed it by ≤ 8% |
| R-11 | 08-PE audit note | event-option IP "counted in ECO-T10 source shares" | counted in **ECO-T12** (lifetime source mix); ECO-T10 is the repeat-op surcharge | label correction |
| R-12 | `flashpoint.clock.add` (media/culture vs technology defs) | "added to escalation clocks" vs "at spawn and each re-arm, floor 3 d" | **merged:** days added at spawn *and* each re-arm; resulting clock never below 3 d; scope-able by Flashpoint source type and region | union of the two definitions; no numeric conflict |
| R-13 | upgrades/research.md table IDs RES-T00/T20/T21/T22 | `RES-` prefix | **renamed RSC-T00/T20/T21/T22** in this registry and in `tuning.json` | collision with 06-resistance's RES-T01…T14 namespace; node IDs (RES-F1…RES-X2) unchanged |
| R-14 | `groundwork.fill.mult` (culture vs technology defs) | "multiplies the fill term" vs "multiplies the coefficient 3.0" | merged — identical semantics (multiplies SIM-T06's 3.0 coefficient) | duplicate definition, no conflict |
| R-15 | Choice timeouts: PE-T02 (7 d → Option A) vs RSEV-T03 (3 d → ◄default; Mythic 2; Casual auto-pause) | divergent | **per-catalog, intentional:** PE + WS catalogs use PE-T02; RS + TM catalogs use RSEV-T03. The countdown header (10 §popups) always displays the live timer | RS/TM beats are the threat's tempo and must press harder; documented divergence, not a bug |
| R-16 | Frequency classes PE-T01 / RSEV-T01 / WS-T01 | different weights/cooldowns/caps | per-catalog constants stand (consolidated side-by-side in BAL-T18) | declared per-catalog tuning by 08-RS; each catalog's recurrence profile is deliberate |
| R-17 | Meknara Voice of the Archives echo (base 25%) | CUL-B3 → 40%; RES-H3 → 35% (Influence ≥ 40); DIP-X1 → 35% (in Bloc) | **echo = max(25, best owned-and-active rider)** — riders never stack additively | three writers of one value; max() keeps each purchase meaningful without runaway echo |
| R-18 | Okaru Formal Channels op-duration surcharge (base +50%) | TEC-A1 → +25%; DIP-A3 → +25% | **surcharge = min over owned riders, floor +25%** — non-stacking | two writers; same rule as R-17, inverted |
| R-19 | Canon §7 "≈220 events" | 220 | **227** (PE 60 + RS 60 + TM 52 + WS 55) | within the "≈" tolerance; all four catalogs audited |
| R-20 | META-T06 note "sources authoritative" | difficulty rows dispersed | **BAL-T24 (§18) is now the single authoritative difficulty grid**; source tables must match it | canon §7 names 16-balancing the single source for every constant |
| R-21 | Windfall lifetime ordering | Australis ×2 rider vs `windfall.lifetime.add` | order fixed: base 20 d → regional multiplier (Australis ×2 → 40) → `windfall.lifetime.add` (+5 → 45); ECO-T04 decay always occupies the final 5 days of the *resulting* lifetime | matches the research/culture worked figure of 45 |
| R-22 | ADM cohesion equilibrium claims | "equilibrium 65" (tree summary) vs SIM-T14 base 55 | base equilibrium 55 (SIM-T14); ADM-T22's `coh.eq.add +10` yields 65 *when the tree is owned* | no conflict; recorded so nobody "fixes" SIM-T14 upward |

> New Canon: Rulings R-01…R-22, including the merged registry keys (`res.occupied.mult`, `flashpoint.clock.add`, `groundwork.fill.mult`), the RSC- table rename, the catalog-wide 12 IP/month doctrine income clamp, the max()/min() non-stacking rules for multi-writer regional riders, and the reading of canon's 1,200–2,000 IP band as the P10–P90 envelope of winning runs.

---

## 3. Canon pacing targets (the contract this document defends)

TUNING: BAL-T03 — Canon §6 targets and final arithmetic

| Target | Canon band | Final value | Check |
|---|---|---|---|
| Winning Standard run length | 900–1,400 days | reference win Day 1,100; fast 900; slow 1,400 | ✓ |
| Total IP earned (winning run) | 1,200–2,000 | median ≈ 1,780; P10 ≈ 1,350; P90 ≈ 1,960; hard ceiling ≤ 2,150 | ✓ (band = P10–P90 per R-10) |
| Doctrine catalog cost | 4,200–4,800 | **4,613 IP** (152 nodes) | ✓ |
| Per-tree total | 420–480 | INT 451 · SEC 478 · MED 455 · CUL 455 · ECN 455 · INF 474 · TEC 461 · RSC 474 · DIP 455 · ADM 455 | ✓ all |
| Earn/catalog ratio | forces build choices | ≈ 0.39 — a winning player affords ~28% of the catalog | ✓ |
| Tier cost bands | T1 8–14 / T2 15–25 / T3 26–45 / T4 50–80 / T5 90–150 | all 152 nodes audited within band | ✓ |

---

## 4. Clock, determinism, representation

TUNING: BAL-T04 — Core clock & numeric constants (normalizes SIM-T01/T02/T03)

| Constant | Value | Source |
|---|---|---|
| Tick | 1 game day; 1000/500/250 ms at 1×/2×/4×; pause = no ticks; speed never changes math | SIM-T01 |
| Calendar | 12 × 30-day months (Veld…Ender); Day 1 = 1 Veld 2041 | SIM-T01 |
| Weekly / monthly gates | `day mod 7 == 0` / `day mod 30 == 0`; Day 1 runs no gates | SIM-T01 |
| Stat storage | int32 milli-points; round-half-up on write; float64 intermediates; IP plain int; Population int (0.1M units) | SIM-T02 |
| RNG | mulberry32; 7 streams — save order `[events, elections, resistance, news, operations, spawns, worldgen]`; seed = `fnv1a32(name) XOR runSeed` | SIM-T03, 15 |
| Draw discipline | RNG only at declared draw sites; one decision = one draw; `Math.random`/wall-clock banned in sim (sole exception: Weekly Cipher in `app/session.ts`) | SIM-T03, 13, 15 |
| State fingerprint | `simHash = fnv1a32(canonicalSerialize(save.sim))` | 15 |
| Region iteration | canonical index 1–24 (canon §4 order, Arlenne = 1 … Corvado = 24) | 03 §0 |

---

## 5. World constants

### 5.1 Start state envelope (CONTENT resident in 02; envelope enforced here)

TUNING: BAL-T05 — World start envelope

| Constant | Value |
|---|---|
| World population | 8,061M across 24 regions (Chandara 1,815M, Tsingara 1,490M) |
| Development tiers | T5: Arlenne, Norvela, Kestrel Isles, Okaru, Australis · T1: Awran only · promotions only via Open Range (Awran 1→2) and Leapfrog (Mbaza 2→4, 90 consecutive days per tier at Economy ≥ 65 ∧ Infrastructure ≥ 50) |
| Autocracies (no elections) | Velgrad (Succession Window / Court Ledger), Qassara (Council of the Ledger, ~Day 900 health window), Tsingara (Party Congress Day 600, then every 720 d; Standing meter) |
| Electoral regions | 21; cadences 420–720 d; first elections staggered Day 60 (Tirvala) → Day 640 (Corvado) |
| Day-1 Regional Events | 8 active: Wage Strikes (Ostrenia), Smuggling Boom (Drazna), Border Standoff (Ashkara), Resource Rush (Awran), Concession Auction (Kwahari), Land Dispute (Zerimba), Migration Wave (Sonhara), Currency Wobble (Patagora) |
| Adjacency | 27 symmetric land borders; Kestrel Isles, Okaru, Australis, Maruwai have none; 27 named routes (S1–S18 sea, A1–A9 air) |
| Day-1 Accord seeds | Ashkara–Drazna −1 · Ashkara–Awran −1 · Velgrad–Tirvala −1 · Tsingara–Maylaru −1 · Okaru–Tsingara (S11) −1 · Arlenne–Norvela +1 · Australis–Maruwai (S10) +1 · Patagora–Corvado +1 (DIP-T18) |
| Start region | player pick; initializes Influence 10.000; ADVISED badge = top 3 by `(100 − IntelligenceActivity) + (100 − PublicConfidence)/2`, ties by region index (UI-T05) |
| Patagora cycle | fixed 360-day Boom-Bust; new game starts at cycle day 200 (mid-Bust) |
| Corvado carnival | month of Serot (days 151–180 each game year) |

### 5.2 Routes and spread graph

TUNING: BAL-T06 — Route & spread constants (final, per R-01)

| Constant | Value |
|---|---|
| W_land / W_sea / W_air | 1.00 / 0.55 / 0.40 |
| Tier-match factor | `max(0.4, 1 − 0.15 × |ΔDevTier|)` |
| Sender threshold | only Influence ≥ 25 regions exert pressure |
| spreadIn coefficient | 0.10 × pressure × K_reach × K_A × K_P |
| Front leak | 0.03 × (R_s/100) × W_edge × gate, daily, into regions with R ≥ 1 |
| Accord multipliers (per edge, DIP-T18) | Feud/Chill/Correct/Entente/Concord = Influence ×0.50/0.75/1.00/1.25/1.50; Resistance & Front leak ×0.50/0.80/1.00/1.10/1.20 |
| Accord drift | 1 step toward 0 per 120 d since last change, weekly (tick step 9e) |
| Charter Corridors | permanent ungated air-type edges, weight 0.40 (0.55 with The Chartered Sky), max 3/run (4 with synergy), +1 Heat each |
| Groundwork | fill 3.0 × pressure × K_reach × K_A × K_P per day; decay 1.0/day; converts at 100 → Influence 1.000 |
| Archetype overrides | Collective: all-region ΔD ≤ 1 pressure ×0.45, no routes/gates; Chorus: W all 0.80, K_pop = clamp(Pop/120, 0.3, 1.6) (SIM-T19) |

### 5.3 Chokepoint gates (authoritative: ATLAS-GATE tables, per R-02)

TUNING: BAL-T07 — Chokepoint gate states (checked daily, top-down)

| Gate | State | Condition | Multiplier | Extra |
|---|---|---|---|---|
| Maylaru Straits (S15, S16) | D Closed | Maylaru Stability <20 or Straits Closure (EVT-PE-15) | ×0 both | Maylaru, Okaru, Australis −2 Economy/month |
| | B Warden | Maylaru Influence ≥60 (≥50 with Harbor Concessions) | ×2.0 Inf, ×0 Res | Straits Warden Windfall rider |
| | C Hostile | Maylaru Resistance ≥60 | ×0 Inf, ×1.5 Res | — |
| | A Default | otherwise | ×0.5 both | — |
| Qassara Canal (S17, S18) | D Closed | Qassara Stability <20 or Canal Blockage (EVT-PE-16) | ×0.25 + 30-day lag | Solmara, Mbaza, Maylaru, Chandara −2 Economy/month; WSI −2 once |
| | B Tolled | Qassara Influence ≥60 (≥50 with Harbor Concessions) | ×1.5 Inf, ×0.5 Res | Sovereign Ledger yield active |
| | A Default | otherwise | ×0.5 both | — |
| Kestrel Air Hub (A4–A9) | B Aligned | Kestrel Influence ≥60 | ×1.25 both | Hub-only-reachable ops: duration −20% |
| | C Screening | Kestrel IA ≥80 ∧ your Kestrel Influence <25 (Day-1 state; also forced by Tower Hold, EVT-PE-14) | ×0.5 both | Hub-route ops +10 pp fail risk; +1 Exposure on failure |
| | A Default | otherwise | ×0.5 both | — |

The Hub never closes. `diaspora-web` leaks 10% spread through any ×0 gate. Gate-modifier keys: `gate.threshold.add:<cp>`, `gate.mult.add:<cp>`, `gate.op.relief:<cp>` (upgrades/infrastructure, INF-T21).

---

## 6. Influence

TUNING: BAL-T08 — Influence growth & erosion (normalizes SIM-T04/T05)

| Constant | Value |
|---|---|
| b(I) by state | Foothold 0.150 / Entrenched 0.250 / Dominated 0.180 / 90+ 0.080 pts/day |
| K_F (Infrastructure) | 0.6 + 0.008 × F (0.60–1.40) |
| K_D (tier fit) | max(floor, 1 − 0.06 × \|DevTier − OrgTier\|); base floor 0.70; `dev.fit.floor.add` raises it (RES-B4 +0.12, RES-X2 +0.06 → 0.88; hard cap 0.95) |
| K_N (neighbors) | 1 + 0.003 × mean adjacent Influence (cap 1.30) |
| K_A (counter-intel) | 1 / (1 + 0.012 × IA) |
| K_P (trust) | clamp(1.2 − 0.006 × PC, 0.6, 1.2) |
| K_R (contest) | clamp(1 − 0.006 × R, 0.4, 1.0) |
| Erosion | 0.004 × R + 0.05·(S<20) + 0.10·(S<10), × K_grip × `inf.erosion.mult` × 2 if R ≥ 60; `erosion.unrest.mult` scales the two surcharges |
| Org Operating Tier | Influence-weighted mean DevTier over Entrenched+ regions, monthly; init = start region tier |
| Okaru floor | once Okaru Influence reaches 40 it never decays below 40 (45 with CUL-A4) |

---

## 7. Resistance

TUNING: BAL-T09 — Resistance core rates (normalizes SIM-T07/T08, RES-T01/T02)

| Constant | Value |
|---|---|
| Growth | (0.10 × U_S + 0.14 × U_occ × `res.occupied.mult` + Σ `res.growth.add`) × tier × Π `res.growth.mult` × K_diff.resGrowth |
| U_S / U_occ | max(0, 35−S)/35 · max(0, I−50)/50 × max(0, 50−PC)/50 |
| Tier multipliers | 1.00 / 1.15 (Cell) / 1.30 (Movement) / 1.50 (Front) |
| Decay | 0.05 + 0.08·(S ≥ 70 ∧ PC ≥ 60) + Σ `res.decay.add` |
| Ladder & hysteresis | Embers (0.001–19.999) → Cell 20 → Movement 40 → Front 60; lose below 15/35/55; `res.tier.threshold.add` shifts all six (security-heavy tag +5) |
| Weekly spawn P | 0.02 + 0.06·(S<40) + 0.06·(I≥40 ∧ PC<50) + 0.03 × min(2, neighbors R≥40) + Σ `res.spawn.add`, clamp pre-difficulty 0.30, × `res.spawn.mult` × K_diff.resSpawn; Brutal/Mythic weakest region +0.04 |
| Spawn / forced-spawn seed | R = 5.000 / R = 8.000 (Iron Response, Stolen Ballot, Martyrdom respawn 5 + 3 × stacks) |
| Spread P (Movement/Front) | 0.35 / 0.55; new R = 5.000, existing +3.000 |
| One network per region | Strength = the region Resistance stat |
| Detection Score | 0–100 deterministic; accrual 0.6 + 0.02 × Influence /day + `res.detect.add`; Suspected 50, Revealed 100 (latch); Counter-Sweep success reveals; friction tell at hidden R ≥ 8 |
| Hidden-cell reveal sources | INT-C4, The Informant State, TEC-S5 (DevTier ≥ 4 ∧ I ≥ 25), RES-F3 (watch-pinned), RES-X1 (all 24) — OR per region |
| Exposé magnitude | clamp(1 + floor(R/25), 1, 5) — canon +1..+5 band |
| Martyrdom | stacks 0–5; respawn seed 5 + 3/stack; `res.growth.mult ×(1 + 0.10 × stacks)` 60 d; decays after 90 d (Standard) at S ≥ 55 ∧ PC ≥ 50; Financial Injection credits 30 d |
| The Concord | ≥3 connected Movement+ networks (−1 with Weaver); 28-day synchronized weeks at ×1.25; pooled exposé min(5, Σ); 14-day warning net |
| Telegraph | General Strike / Uprising / Concord actions resolve one weekly gate after selection; cancel on tier-floor break |
| Liberated entry | `everDominated` ∧ Influence < 10 ∧ Resistance ≥ 40; +2.0 Exposure on entry (max 2×/region/run) |
| Utility AI | RES-T04 scores ^γ (γ = 1/2/4/4 by difficulty); Brutal/Mythic biases: weakest-link +15, blood-in-the-water Exposé +10 at Exposure ≥ 60, chokepoint sense +8 |
| Leader traits | Firebrand, Archivist, Quartermaster, Ghost, Weaver, Tribune, Martyr's Name; potency 1–2; Notable alignment P 0.40; 30-day vacancy after neutralization |

---

## 8. Region secondary stats

TUNING: BAL-T10 — Stability / PC / IA / Economy / Infrastructure (normalizes SIM-T09…T13)

| Stat | Equilibrium | Convergence / clamp | Extra terms |
|---|---|---|---|
| Stability (daily) | 0.35E + 0.20F + 0.25PC + 20 − 0.30R | 0.05/day, [−0.5, +0.4] | + `stab.daily.add`; Unrest <20, Collapse <10 |
| Public Confidence (daily) | 0.45S + 0.25E + 0.10F + 10 | 0.05/day, [−0.5, +0.5] | −0.15·(R≥60), −0.20·(S<10), + `pc.daily.add` |
| Intelligence Activity (daily) | A_base (default 8 + 6 × DevTier) + 0.25I + 10 × phaseIndex + 15·(exposé ≤60 d) − 30·(I≥90) | 0.04/day, [−0.5, +0.5] | + `intel.daily.add`; Mirror Protocol ratchet cap 95 (88 with TEC-S3) |
| Economy (monthly) | anchor = Day-1 Economy (atlas may override) | 0.20 × gap, [−2,+2]; total [−6,+6] | +1.5(S−50)/50 − 2.5R/100 − 3.0·(S<10) + `econ.monthly.add` |
| Infrastructure (monthly) | — | total [−3,+3] | +0.5·(E≥60) / +0.2·(E 40–59) − 0.5·(S<20) − 1.0·(S<10) + `infra.monthly.add` |
| Development | quasi-static; `dev.tier.add` from rare events only (±1, clamp 1–5); Leapfrog/Open Range promotions re-qualify daily-rider conditions (tick step 8b) | | |

---

## 9. Global meters

TUNING: BAL-T11 — Exposure / WSI / Cohesion / Reach-Grip-Heat (normalizes SIM-T14…T17)

| Constant | Value |
|---|---|
| Heat → Exposure | 0.004 %/day per Heat point |
| HeatBase | 10 + 2/active op + 0.15/Entrenched+ region + 5 once The Meridian Files exists; + Σ `heat.add`, × `heat.mult` |
| Reach / Grip | base 30; K_reach = Reach/30 (clamp 0.5–3.0); K_grip = 1 − (Grip−30) × 0.008 (clamp 0.4–1.25) |
| Wealthy-press drip | 0.006 × w per qualifying region (Economy ≥ 60 ∧ DevTier ≥ 4 ∧ not Controlled); w = 0.5/1.0/1.5 by Influence band; global cap 0.15/day |
| Phase thresholds | The Meridian Files at 40 (25 Mythic) — permanent ×1.25 gain ratchet; Commission Aletheia at 80 — +0.20/day passive (× `exposure.passive.mult`) while Exposure ≥ 78; both one-way ratchets; anti-stall floor: region-variant Disinformation cannot take Exposure below 74.0 once formed (BAL-T12) |
| Net decline floor | −0.5 %/day (canon) |
| Aletheia firewall | ADM-L4: once per run, Exposure −12.000 on the day `aletheiaFormed` fires (−16 with The Paper Fortress); never prevents formation |
| WSI | population-weighted mean Stability, monthly; K_chaos = clamp(1 + (60 − WSI) × 0.01, 1.0, 1.6) |
| Cohesion | Day-1 70; C_eq = 55 + `coh.eq.add` − 10·(Exp ≥ 80) + 5·(IP ≥ 100); convergence 0.04 [−0.4,+0.4]; overstretch −0.02/op (× `coh.overstretch.mult`) |
| Leak / defection | <40: P = (40−C) × 0.004/day (× `coh.leak.mult`) → +1.0 Exposure · <25: P = (25−C) × 0.015/week (× `coh.defect.mult`) → −1 Operative 30 d (`defect.duration.add`, floor 10 d), +2.0 Exposure (`defect.exposure.add`, floor +1.0) |

---

## 10. Operations

TUNING: BAL-T12 — Operation master table (normalizes SIM-T20/T21/T22 + ECO-T09)

| Operation | Risk | Base % | Duration | IP cost | c_I / c_A / c_R | Success payload (summary) | Fail Exposure |
|---|---|---|---|---|---|---|---|
| Infiltrate | Low | 80 | 12 d | 10 | +0.10 / −0.12 / −0.08 | Untouched: I = 3.000; else `inf.growth.add +0.25` 60 d | +2.0 |
| Media Blitz | Low | 80 | 6 d | 8 | +0.08 / −0.06 / −0.06 | `pc.daily.add +1.2` 8 d then −0.4 12 d; `inf.growth.add +0.10` 20 d | +2.0 |
| Counter-Sweep | Medium | 65 | 10 d | 12 | +0.10 / −0.10 / +0.05 | R′ = max(0, R − m × (0.25R + 5)); '+x% effect' sources sum once: removal = (0.25R + 5) × (1 + Σx); reveals hidden cells | +5.0 |
| Election Levers | Medium | 65 | 14 d | 25 | +0.12 / −0.12 / −0.08 | `election.swing.add +12`; fail: −6 swing, PC −3 | +5.0 |
| Financial Injection | Low | 80 | 8 d | 18 | +0.10 / −0.05 / −0.04 | `econ.monthly.add +3` 90 d; `stab.daily.add +0.15` 60 d | +2.0 |
| Leverage Dossier | High | 50 | 20 d | 35 | +0.08 / −0.15 / −0.05 | Notable neutralized; `res.growth.mult ×0.7` or `intel.daily.add −0.30` 90 d | +8.0 |
| Disinformation | Medium | 65 | 10 d | 20 | +0.10 / −0.10 / −0.05 | Exposure −2.0 — once `aletheiaFormed`, the region variant cannot take Exposure below 74.0; `exposure.region.mult ×0.3` 45 d; Reckoning global: `exposure.passive.mult ×0` 10 d | +5.0 |
| Extraction | High | 50 | 5 d | 12 | +0.05 / −0.15 / 0 | pending spike cancelled; Cohesion +3.000 | +8.0 (spike 6 + evidence 2) |

TUNING: BAL-T13 — Operation resolution & tempo rules

| Constant | Value |
|---|---|
| Success P | clamp(Base + c-terms + Σ `op.success.add` + K_diff.opSuccessAdd, 5, 95), computed at **completion day** |
| Crit / botch | u < 0.15P → crit (payload ×1.5, after `op.payload.mult:<opType>` and riders) · u ≥ 100 − 0.25(100−P) → botch (+exposé Flashpoint) |
| Operative pool | start 2; doctrine grants INT +3, SEC +3, ADM +2; Directorate +2; hard max 10 |
| Repeat-op surcharge | +25%/prior same-type launch in trailing 30 d (Casual +20, Mythic +30), cap +100%; Extraction exempt; diplomatic actions exempt |
| Abort | before day 1 completes: 50% refund; after: ABORT releases Operative next tick, no refund |
| Burned-asset spikes | `pendingSpike {+6.0, due +5 d}`; unhandled spikes fire at tick step 3a |

> New Canon: the Reckoning anti-stall floor — once `aletheiaFormed`, op-sourced Exposure reduction from region-variant Disinformation cannot take Exposure below 74.0. The global variant (`exposure.passive.mult ×0`) and the one-time ADM-L4 firewall are exempt. Closes the 79.9 hysteresis park tested in §20 item 3.

---

## 11. Windfalls, Flashpoints, collectibles

TUNING: BAL-T14 — Consolidated Windfall value matrix (all sources, base IP before pipeline)

| Source | Quiet / Pattern / Reckoning | Saturation | Cap slot | Cap / flag |
|---|---|---|---|---|
| Timed spawn (SIM-T24) | 5 / 4 / 3 (phase frozen at spawn) | yes | yes | P = 0.10 + 0.02 × Dominated+, cap 0.40; 3 concurrent (+`windfall.cap.add`) |
| First Foothold on continent | 8 | no | no | 6/run |
| Dominated promotion | 5 | no | no | once/region ever |
| Controlled promotion | 10 | no | no | once/region ever |
| Election via Election Levers | 6 | no | no | once/region/cycle |
| Flashpoint saved pre-escalation | 4 | no | no | 2/region/360 d |
| Crisis managed (`crisisManaged`) | 6 | no | no | once/event instance |
| Model Province (S ≥ 80, 90 d, Dominated+) | 6 | no | no | once/region ever |
| Windfall of Necessity | 2 × timed | no | no | 60 d cooldown |
| Newsprint Windfall (NEWS-T10) | 3 / 3 / 2 | no (own ledger: 3 per 30 d) | no | ≈ 70–110 IP/run |
| Patent Windfall (RES-X2) | 8 | no | no | every 90 d (75 with Okaru rider ≥ 40) |
| First-Concord edge (DIP) | 6 | no | no | once/edge, 4/run |
| Continental Bloc formed (DIP-X1) | 8 | no | no | once/continent; DIP Windfall budget ≤ 72 IP/run |
| Tutorial seed (TUT-T03) | 6 | no | no | Day 2, guided first runs only |

Pipeline (ECO §1.1, order fixed): base → regional riders → `windfall.ip.mult` → `ip.gain.mult` → round half-up min 1 → saturation tier → lifetime decay → clamp to 9999.

TUNING: BAL-T15 — Windfall & Flashpoint mechanics

| Constant | Value |
|---|---|
| Lifetime | 20 d base → regional mult (Australis ×2) → `windfall.lifetime.add` (order per R-21); decay −1 IP/day over final 5 days, floor 1 |
| Saturation ledger | rolling 30-day *timed* collections: 1st–4th ×1.00, 5th–8th ×0.50, 9th+ ×0.25 min 1 (Casual 6/10); `windfall.saturation.add` raises both thresholds |
| Auto-collect | Courier Accounts (ADM-B3, T2, 18 IP): Controlled regions, day 4, 90% (day 3 / 95% with Twin Ledgers) · Standing Remittance (TEC, T4, 55 IP): all, day 10, 80% |
| Collect UX | 60 px hit circle (44 px floor), pointer-down, no sweep; ≥ 48 px marker separation; milestone merge, max 2 bubbles/region |
| Flashpoint clocks | 15/10/8/7 d by difficulty (+`flashpoint.clock.add`, floor 3 d, applies at spawn and each re-arm); 3 escalations max (+`flashpoint.max.escalations.add`, min 1; The Velvet Cordon caps at 1 in I ≥ 60 regions) |
| Escalation effects | tier-up: R +5.000 · exposé: Exposure +1.0 · crisis: S −5.000 · botch: IA +10.000 |

---

## 12. IP economy — master ledger

TUNING: BAL-T16 — IP constants

| Constant | Value |
|---|---|
| Range / overflow / warning | 0–9999 int; overflow lost; HUD amber at 9,500 |
| Start grant | 30 IP (40 Casual), Day 1 |
| Direct awards | Foothold +2, Entrenched +3 (once/region ever); organic election win +3 (once/region/cycle); WSI streak +5 (+1/consecutive window, cap +8); Controlled trickle +1/Controlled region/month, cap +5 |
| Doctrine income | `ip.monthly.add`, monthly gate, **combined cap 12 IP/month** (per R-09); RSC-B5 active only while ≥ 10 regions Entrenched+; DIP-S5 upkeep −1 exempt |
| Event options | PE catalog net +35..+60 IP per median run; all option prices ≤ 50 IP; no repeatable purchase cheaper than the equivalent Doctrine node |
| Objectives | 3 slots; deadlines 20–60 d (+`objective.deadline.add`); rewards 4/6/9/12; 5-day slot cooldown; 1 reroll/slot/30 d; no category duplicates; 30 templates OBJ-01…30; step 11c; 2 draws per redraw on `spawns` |
| Comeback | Sympathetic Broker (IP<10 14 d, day>60, Exp<80; +25/+2 Exp or +12; 120 d cd) · Windfall of Necessity (0 collections 30 d ∧ IP<30; 60 d cd) · Regroup (Liberated; reward 12; 1/region/360 d) · Underdog (day ≥ 300 ∧ ≤ 8 Entrenched+; timed +2) — all off on Mythic except Necessity |

TUNING: BAL-T17 — Master lifetime ledger (Standard, Day-1100 reference win; final, per R-10)

| Source block | Ceiling IP | Notes |
|---|---|---|
| 04 base ledger (ECO-T12: grants, Windfalls, awards, objectives, riders) | 1,940 | unchanged |
| Doctrine income (capped 12/month, realistic hold ~15–20 months) | +60–180 | build-dependent |
| Newsprint Windfalls | +70–110 | attention-dependent |
| PE event options (net) | +35–60 | |
| Diplomacy Windfalls | ≤ +72 | build-dependent |
| Patent Windfalls | +24–64 | build-dependent |
| **Theoretical all-source ceiling** | **≤ 2,150** | unreachable by any single build |
| **Design median** | **≈ 1,780** | P10 ≈ 1,350 · P90 ≈ 1,960 — inside canon 1,200–2,000 |
| Spend split | Doctrines ~70% / Operations ~28% / event options + diplomacy ~2% | |

Pacing checkpoints (ECO-T11, unchanged; 04-base sources only): cumulative ceiling 160 / 460 / 990 / 1,740 at Days 100 / 300 / 600 / 1,000; slow 1,400-day win ≤ 2,000. All-source medians live in BAL-T25 (Day-1,400 all-source ceiling ≤ 2,100).

---

## 13. Doctrine catalog

TUNING: BAL-T18a — Catalog matrix (final, per R-03/R-04/R-05)

| Tree | Nodes / shape | Total IP | Operative grants | Income keys | Signature capstone |
|---|---|---|---|---|---|
| Media | 15 · 5/4/3/2/1 | 455 | — | — | The Ministry of Attention (`exposure.passive.mult ×0.5`) |
| Economy | 15 · 5/4/3/2/1 | 455 | — | ≤ 9/month | The Silent Exchequer |
| Technology | 15 · 5/4/3/2/1 | 461 | — | — | The Lattice (`flashpoint.clock.add +3`) |
| Intelligence | 15 · 5/4/3/2/1 | 451 | +3 (A1, B4, A5) | — | (INT-X1) |
| Infrastructure | 16 · 5/4/3/2/2 | 474 | — | — | The Deep Utility · The World Spine |
| Diplomacy | 15 · 5/4/3/2/1 | 455 | — | −1/month upkeep | The Concordat |
| Security | 15 · 5/4/3/2/1 | 478 | +3 (F3, P5, F5) | ≤ 3/month | The Velvet Cordon |
| Administration | 15 · 5/4/3/2/1 | 455 | +2 (O3, B5) | — | The Instrument of Silence |
| Research | 16 · 5/4/3/2/2 | 474 | — | ≤ 2/month | The Ephemeris · Monopoly of Firsts |
| Culture | 15 · 5/4/3/2/1 | 455 | — | — | (CUL-X1) |
| **Catalog** | **152 nodes** | **4,613** | **+8 (pool 10)** | combined cap 12/month | |

TUNING: BAL-T18b — Catalog rules

| Rule | Value |
|---|---|
| Tier gate | own ≥ 2 nodes of the previous tier in-tree; T5 requires both T4s; cross-tree prereq edges never satisfy tier gates |
| Doctrine-tier event requirement | "X Doctrine tier ≥ N" = own ≥ 1 node of tier N+ in tree X |
| Pricing latitude | ±10% per node within canon tier bands; tree total 420–480 |
| Discounts | MEK-BONUS Culture −20% at debit; `doctrine.cost.mult:<tree>` event windows (TM-T01: discount ×0.75–0.90 / surcharge ×1.10–1.15; final price clamp ≥ 50% nominal); archetype discounts (13-meta) — all multiplicative |
| Conditional riders | region-state conditions re-evaluated daily at tick step 8b; REFRESH; zero RNG |
| Hidden synergies | invisible until condition met, then permanent; source `synergy:<name>`; ticker headline + gold link line |
| Rival pairs | either/or nodes; purchase forecloses the rival permanently (crimson strike, CMP-T04) |
| The hydra principle | every Security T3+ suppression node prices a Public Confidence and/or Exposure cost; the full Security tree must be PC-insolvent without external repair — **binding acceptance criterion, verified in §20 item 8** |
| Garrison Compact composition | ASH-BONUS ×1.5 on Security effects in Ashkara: ADD ×1.5; MULT moved 1.5× from ×1.00; org-scalar keys exempt; trade-offs amplify too. Norvela's ×1.5 on Administration resolves identically (ADM-T18) |
| Backlash tags | `BACKLASH:Media` / `BACKLASH:Culture`; The Chorus applies Media ×0, Culture ×2 (13-meta hook) |

### 13.1 Registry key ledger (keys added beyond 03 §3.3; merged names final per §2)

TUNING: BAL-T19 — New modifier registry keys

| Key | Unit | Introduced by | Consumed in |
|---|---|---|---|
| `ip.gain.mult` | × | 04 | every IP credit |
| `ip.monthly.add` | IP/month | upgrades/economy | monthly gate → 04 pipeline; combined clamp 12 |
| `windfall.autocollect` | {day, rate, scope} | 04 | 04 §4.5 |
| `windfall.saturation.add` | pts | upgrades/economy | ECO-T05 thresholds |
| `windfall.lifetime.add` | days | upgrades/culture | SIM-T24 lifetime (after regional mult) |
| `op.payload.rider:<opType>` / `op.payload.mult:<opType>` | payload / × | economy / security | SIM-T22 payloads (before crit ×1.5) |
| `op.fail.exposure.add` | pts | upgrades/intelligence | SIM-T21 (floor +1.0 total) |
| `route.type.mult:<land|sea|air>` | × | upgrades/infrastructure | §5.2 W_type, Influence side |
| `gate.threshold.add:<cp>` / `gate.mult.add:<cp>` / `gate.op.relief:<cp>` | pts / + / struct | upgrades/infrastructure | BAL-T07 gate states |
| `erosion.unrest.mult` | × | upgrades/infrastructure | SIM-T05 surcharges |
| `res.spawn.add` / `res.spawn.mult` | +P / × | 06 / trees | SIM-T08 (pre-difficulty P clamp 0.30) |
| `res.detect.add` | pts/day | 06 | RES-T07 |
| `res.occupied.mult` | × | upgrades/culture (merged, R-08) | SIM-T07 U_occ term |
| `res.tier.threshold.add` | pts | upgrades/culture | RES ladder thresholds |
| `groundwork.fill.mult` | × | culture/technology (merged, R-14) | SIM-T06 coefficient |
| `flashpoint.clock.add` / `flashpoint.max.escalations.add` | days / count | media+tech (merged, R-12) / security | SIM-T25 |
| `expose.exposure.add` / `expose.exposure.mult` / `expose.delay.add` | pts / × / days | media / administration | exposé resolution (add floor +1.0; mult after adds, before `exposure.region.mult`) |
| `coh.leak.mult` / `coh.defect.mult` / `coh.reckoning.add` (cap +10) / `coh.overstretch.mult` / `defect.duration.add` (floor 10 d) / `defect.exposure.add` (floor +1.0) | various | upgrades/administration | SIM-T14 |
| `dev.fit.floor.add` | pts | upgrades/research | K_D floor (cap 0.95) |
| `event.lead.add` | days (clamp 5) | upgrades/research | popup delivery (Signals drawer); never delays elections, fixed beats, exposé actions, pending spikes |
| `election.window.add` | days | upgrades/research | weekly-gate surfacing (30 d) + Levers upper bound (45 d) |
| `objective.deadline.add` | days | Actuarial Habits synergy | ECO-T16 deadlines |
| `doctrine.cost.mult:<tree>` | × | 08-TM | purchase debit (TM-T01) |
| `summit.cost.add` (floor 3) / `summit.cooldown.add` (floor 20) / `accord.drift.mult` / `corridor.cap.add` / `corridor.weight.add` (cap 0.70) | various | upgrades/diplomacy | DIP-T18/T19 |
| `event.weight.mult:<tag>` | × | 03 (tags: see BAL-T21) | 08 selection |
| `heat.mult` | × | 08-WS | §6.4 Heat aggregate |
| `news.volume.mult` / `news.lead.chance.add` | × / +P | 09 | NEWS-T01/T09 |

---

## 14. Politics & elections

TUNING: BAL-T20 — Election framework constants (normalizes POL-T06…T14, SIM-T27)

| Constant | Value |
|---|---|
| Families | The Veritists (VER, hostile) · The Palisade (PAL, exploitable) · The Freehold (FRE, exploitable) · The Common Seam (SEA, indifferent) · The Hearthright (HEA, indifferent) · The Greenward (GRN, hostile) |
| State machine | Docket → The Stump (60 d; 45 snap) → The Count → The Settling (14 d); reports exempt from the 1-popup/day cap |
| Vote model | raw_f = B(f,r) + c_E/c_S/c_P/c_R terms + POL-T05 adjustments + vessel SwingTotal; floor 2; normalize to 100 |
| Vessel | org swing lands on one non-hostile family: argmax(B + 6 if exploitable); participation gate Influence ≥ 10; Back a Bloc free, once/election |
| Shock | σ_E = 6 pts half-width (Okaru 3 via `aging`); W = clamp(50 + 50M/σ_E, 3, 97) |
| Election Levers | swing +12; targeting window 15–45 d out (+`election.window.add`); difficulty lean +8/0/−8/−8 |
| Turnout | T_base by format (BALLOT-P 62, BALLOT-L 58, ASSEMBLY 76, CONCLAVE 97, MANAGED 78) + 0.20(PC−50) + 0.10(S−50) + tag/leader/snap terms, clamp [32, 96]; margin coupling 0.15(T−55)·direction cap ±6; mandate factor μ = clamp(0.75 + 0.005T, 0.90, 1.20) scales ADD payloads |
| Outcomes | FRIENDLY: `inf.growth.mult ×1.15` + `intel.daily.add −0.10` (one cycle) · NEUTRAL: none · HOSTILE: `intel.daily.add +0.20` + `res.decay.add −0.02` · ballot valve: HOSTILE win at R ≥ 40 → R −8 once; FRIENDLY win at R ≥ 40 → `res.growth.add +0.03` one cycle |
| Chandara | always three outcomes; hung band \|m\| < 4 → caretaker (PC −4, S −3) |
| Disputed count | \|m\| < 3 ∧ PC < 65 → Stability −2 |
| Stolen election | Levers-flipped FRIENDLY sets `stolen`; detection base 25% (+15 press-freedom, −15 state-media, +10 Meridian, +10 Aletheia, +10 turnout<45, +10 Veritist incumbent, −10 Disinformation; clamp 5–90); detected → The Stolen Ballot at +5 d: Exposure +4.0, R +8, PC −10, WSI −1, `res.growth.add +0.05` 120 d, exposé Flashpoint |
| Ember slate | at R ≥ 40: base share clamp(0.45R, 5, 45) pp; win converts R −20 into hostile-cycle modifiers |
| Policies | 24-policy catalog POL-T15; 2 on landslide \|m\| ≥ 15, else 1; 8 affinity policies/family |
| Polling | five houses (Quorum House −3, The Standard Count −1, Civic Pulse 0, Ashgrove Panel +1, Harbinger Numbers +3); MoE = 2 + 4 × daysOut/60; 1 poll/weekly gate during The Stump; display-only |
| Succession | Velgrad: Garrison/Chancery/Vault base 40/35/25, +10/backed op, interregnum if S < 25 at window close · Tsingara: P(Current) = clamp(35 + 0.6·Standing + 0.2(E−50), 10, 90); Anvil win at Standing < 60 → purge (IA +10, 180 d) · Ashkara: S < 35 on election day → 40% annulment, junta interregnum (intel +0.10/day, PC −0.08/day, S +0.10/day, WSI −2) |
| Snap elections | guard (topple ≤30 d, or S<30 ∧ PC<35) then P = 0.15 (Kestrel 0.30 on scandal); vote in 45–59 d; turnout −8; cadence re-anchors |
| Cross-system | peaceful transfer at Pop ≥ 500M → WSI +1; annulment/coup/interregnum → WSI −2; forecast(region) pure/deterministic (RES-F2 bands at ±6 pts; RES-X1 exact) |

---

## 15. Events

TUNING: BAL-T21 — Event framework, per catalog (per-catalog values final per R-15/R-16)

| Constant | PE (60) | RS (60) | TM (52) | WS (55) |
|---|---|---|---|---|
| Class weights | common 100 / uncommon 45 / rare 16 / unique 5 | Common 100 / Uncommon 60 / Rare 30 / Arc / Chain | PE-T01 adopted | common 90 / uncommon 40 / rare 14 / unique 5 / storyline 20 / beat |
| Cooldowns | 90/150/300/— d | 60/90/180 d | PE-T01 | 120/200/360/— d; storyline none |
| Per-run caps | 6/3/2/1 | 4/3/2/1 | PE-T01 | 4/2/1/1/1 |
| Choice timeout | 7 d → Option A (free) | 3 d → ◄default (Mythic 2; Casual auto-pauses) | RSEV-T03 | PE-T02 |
| Special | 15 inline second beats | 12 chains / 16 beats; RSEV-T02 phase weights; 9-beat Meridian/Aletheia arc | Doctrine windows (TM-T01); Continental Games (TM-T03) | severity ladder S1/S2/S3 (60/30/10%); 30-day disaster damper; storyline chains ×24; 7 world-order events |

Shared rules (all catalogs): eleven-field template; daily cadence P = (0.06 + 0.02 × phaseIndex) × K_chaos, 1 popup/day cap; 21-day per-region courtesy lockout (weighted picks only; Arc/Chain/beats/global scope exempt); max 3 pending choices; deterministic region targeting, ties by lowest canonical index; sub-rolls on `events`; exposé deltas +1..+5 at source; `crisis` tag → weight × K_chaos + `crisisManaged` eligibility; Option A always 0 IP / 0 Operatives.

Consolidated event tag registry (all bind `event.weight.mult:<tag>`): `boom crash strike currency trade-war scandal summit referendum purge incident topple crisis expose closure breakthrough grid-failure platform cipher surveillance deepfake misinfo viral arts festival games campus science generation celebrity disaster outbreak famine refugee relief storyline world-order` — 36 tags. ATLAS-TAGS `press-freedom` +30% and `state-media` −40% compose multiplicatively on `expose`.

World-order WSI bands: The White Table (WSI<40) · The Caliber Accords (40–70) · The Gray Contraction (<50 ∧ 8 regions E<50) · The Feed Age (day ≥ 400) · The Charter Review (≥65) · The Green Ledger Accord (≥55 ∧ Maruwai PC ≥ 65) · The Orbis Compact (Arc: WSI<30 or 8 regions S<25).

---

## 16. News feed economy

TUNING: BAL-T22 — News constants with economy impact

| Constant | Value |
|---|---|
| Feed tiers | T0 SYSTEM / T1 MILESTONE / T2 MURMUR / T3 AMBIENT (volumes NEWS-T01, × `news.volume.mult`) |
| Severity promotion | facts adding Exposure ≥ +2.0 render one register higher |
| Lead stories | 12% hash-gated, 1/day, stream-free fnv1a32 |
| Newsprint Windfall | 3/3/2 IP by phase; ledger 3 per rolling 30 d; saturation-exempt; ≈ 70–110 IP/run (counted in BAL-T17) |
| Dossier mini-choices | Option A costs +0.1 Exposure paper trail (NEWS-T11) |
| Murmur foreshadows | per-source P, 2/week cap; suppressed by Research forecast surfaces |

---

## 17. UI / meta constants with balance weight

TUNING: BAL-T23 — Cross-system UI/meta constants

| Constant | Value |
|---|---|
| Legacy Marks | victory `floor(totalIPEarned/100)` + 0/+2/+4/+6 by difficulty, min 4; defeat `floor(/200)`; resignation 0 (UI-T12) |
| Achievement Marks | Bronze 2 / Silver 5 / Gold 10 at earn; 66 seals, 15 hidden (META-T01/T02) |
| Assists | Slow Burn (0.5× speed; no achievement penalty) · Long Fuse (+3 d Flashpoint clocks; Windfall lifetime 20 → 25 d; disables Gold-tier and day-bounded seals) |
| Mutators | 8, HARD/SOFT, max 2 active, unlocked at first victory (META-T11) |
| Weekly Cipher | seed `fnv1a32("VEIL-WEEKLY-" + weekIndex)`, weekIndex = floor((unixDay − 20458)/7); score V+T+E+L; the sole wall-clock read |
| Saves | 1 rolling autosave (2 generations) + 3 manual slots; 300 KB budget; versioned JSON + FNV-1a32 checksum |
| Popup queue | P1 choice > P2 reports > P3 info; one visible; 12-deep, P3 overflow to archive; phase-threshold popups are P2 |
| Guided first run | Day-2 seeded 6 IP Windfall; pinned objectives OBJ-01/OBJ-30/OBJ-18; sentinel expiry Day 150, hard stop Day 180; Brutal/Mythic never arm the flow |

---

## 18. Master difficulty multiplier matrix

The single authoritative grid (per R-20). Source tables (SIM-T23, ECO-T13, RES-T13, RSEV-T03, POL, TUT-T08, UI-T12) must match; divergence is a bug against this table.

TUNING: BAL-T24 — Master difficulty matrix

| # | Constant | Casual | Standard | Brutal | Mythic | Consumed in |
|---|---|---|---|---|---|---|
| 1 | K_diff.exposureGain | 0.75 | 1.00 | 1.25 | 1.25 | 03 §6.1 |
| 2 | `ip.gain.mult` | ×1.25 | ×1.00 | ×1.00 | ×1.00 | 04 §1.1 |
| 3 | K_diff.resGrowth | 0.70 | 1.00 | 1.00 | 1.00 | SIM-T07 |
| 4 | K_diff.resSpawn | 0.50 | 1.00 | 1.00 + weakest +0.04 | 1.00 + weakest +0.04 | SIM-T08 |
| 5 | K_diff.opSuccessAdd | +3 | 0 | −5 | −5 | 03 §7.3 |
| 6 | Election lean (swing pts) | +8 | 0 | −8 | −8 | 07 SwingTotal |
| 7 | Flashpoint escalation clock | 15 d | 10 d | 8 d | 7 d | SIM-T25b |
| 8 | The Meridian Files threshold | 40 | 40 | 40 | 25 | 03 §6.1 |
| 9 | Cohesion decay | — | — | — | `coh.daily.add −0.10` | 03 §6.3 |
| 10 | Start grant | 40 | 30 | 30 | 30 | 04 §2 |
| 11 | Saturation thresholds (full/half end) | 6 / 10 | 4 / 8 | 4 / 8 | 4 / 8 | ECO-T05 |
| 12 | Windfall expiry mercy | 50% credit | no | no | no | ECO-T13 |
| 13 | Objective deadline mult | ×1.5 | ×1.0 | ×1.0 | ×0.85 | ECO-T15 |
| 14 | Objective reroll cooldown | 20 d | 30 d | 30 d | 45 d | ECO-T15 |
| 15 | Comeback mechanisms | on | on | on | off (Necessity stays) | ECO-T14 |
| 16 | Repeat-op surcharge step | +20% | +25% | +25% | +30% | ECO-T10 |
| 17 | Resistance utility exponent γ | 1 | 2 | 4 | 4 | RES-T04 |
| 18 | Weakest-link / blood / chokepoint biases | off | off | on | on | RES-T04 |
| 19 | Uprising unlock day | 400 | 250 | 150 | 100 | RES-T03 |
| 20 | Uprising cooldown/region | 120 d | 90 d | 90 d | 60 d | 06 §5.1 |
| 21 | Concord minimum size | 4 | 3 | 2 | 2 | RES-T09 |
| 22 | Concord sync cadence | 35 d | 28 d | 28 d | 21 d | RES-T09 |
| 23 | Detection accrual mult | ×1.25 | ×1.00 | ×0.85 | ×0.70 | RES-T07 |
| 24 | Telegraph visibility floor | Suspected | Revealed | Revealed | Revealed | 06 §3.1 |
| 25 | Exposé magnitude cap before Day 300 | 3 | 5 | 5 | 5 | RES-T03 |
| 26 | Martyrdom decay window | 60 d | 90 d | 120 d | 150 d | RES-T08 |
| 27 | RS/TM choice timeout | auto-pause | 3 d | 3 d | 2 d | RSEV-T03 |
| 28 | PE/WS choice timeout | 7 d | 7 d | 7 d | 7 d | PE-T02 |
| 29 | Guided first-run flow | armed | armed | never | never | TUT-T02 |
| 30 | Guidance mode default | Attentive | Measured | Silent | Silent | TUT-T08 |
| 31 | Legacy Marks victory bonus | +0 | +2 | +4 | +6 | UI-T12 |

---

## 19. Pacing dashboard (Standard, median attentive player)

Targets, not scripts. Batch simulation (ARCH-T06 harness, 200 seeded runs per build) must land medians inside these bands; a band miss is a tuning bug filed against the named lever.

> New Canon: The BAL-T25 pacing dashboard bands are the normative Standard run shape; batch medians outside a band block release.

TUNING: BAL-T25 — Pacing dashboard by day (Standard, median; ± = acceptance band)

| Day | Exposure (±8) | Phase (median) | Entrenched+ (±2) | Dominated+ (±2) | Controlled | Control share (Dom+/24) | Cum IP earned (±15%) | Networks / Mov / Fronts |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | Quiet | 0 | 0 | 0 | 0% | 30 | 0 |
| 100 | 6 | Quiet | 1 | 0 | 0 | 0% | 140 | 0–1 / 0 / 0 |
| 200 | 12 | Quiet | 3 | 0 | 0 | 0% | 265 | 1–3 / 0 / 0 |
| 300 | 18 | Quiet | 5 | 1 | 0 | 4% | 400 | 2–5 / 0–1 / 0 |
| 400 | 25 | Quiet | 7 | 2 | 0 | 8% | 545 | 3–6 / 1–2 / 0 |
| 500 | 32 | Quiet | 9 | 4 | 1 | 17% | 700 | 4–7 / 2–3 / 0 |
| 600 | 41 | Pattern (Meridian ~D560–640) | 12 | 6 | 1 | 25% | 860 | 4–8 / 2–4 / 0–1 |
| 700 | 48 | Pattern | 14 | 8 | 2 | 33% | 1,020 | 5–8 / 3–4 / 1 |
| 800 | 56 | Pattern | 16 | 11 | 3 | 46% | 1,180 | 5–9 / 3–5 / 1–2 |
| 900 | 64 | Pattern | 18 | 14 | 5 | 58% | 1,340 | 5–9 / 3–5 / 1–3 |
| 1,000 | 73 | Pattern → Reckoning edge | 20 | 17 | 8 | 71% | 1,600 | 4–8 / 2–4 / 1–2 |
| 1,100 (win) | 82 | Reckoning (Aletheia ~D1,030–1,120; ~30% of wins finish before it forms) | 24 | 24 | 10–12 | 100% | 1,780 | 3–6 / 1–3 / 0–1 |
| 1,400 (slow win) | ≤ 92 | Reckoning | 24 | 24 | 12+ | 100% | ≤ 2,100 | ≤ 4 / ≤ 2 / ≤ 1 |

The Cum IP column is all-source, reconciled to BAL-T17 (04 base ledger + doctrine income, Newsprint, event options, Diplomacy and Patent Windfalls); the supplemental streams (+90–260 median by Day 1,100) concentrate in the back half of the run, so rows through Day 900 remain within the ±15% band of the 04-base figures. The Day-1,100 median matches BAL-T17's design median ≈ 1,780.

Companion expectations (cross-checked): first resistance spawn Day 40–120; first Cell Day 120–250; first Front Day 450–750; The Meridian Files P25–P75 formation window Day 480–700; RS-event tempo 1.5–2.5 → 3–4.5 → 4.5–6 beats/30 d by phase (RSEV-T05); Exposure daily budget at Reckoning entry: gross ≈ 0.25/day vs max sustained suppression 0.15–0.50 — a Day-1000 Reckoning entry buys 120–200 days of sprint.

Primary levers per band miss: Exposure curve → HeatBase / drip cap / `heat.add` doctrine supply; IP curve → timed-Windfall P ramp and saturation thresholds; control share → b(I) Entrenched rate 0.250 and K_D floor; resistance arc → SIM-T08 spawn adds and RES-T04 γ.

---

## 20. Playtest checklist — the 15 most fragile assumptions

Ordered by blast radius. Each names the assumption, the test, and the red flag that falsifies it.

TUNING: BAL-T26 — Playtest priorities

| # | Assumption | Test | Red flag |
|---|---|---|---|
| 1 | **Heat→Exposure 0.004 sets the run clock.** A no-concealment baseline run reaches Exposure 40 near Day 550–650 | 50-run batch, scripted median play, no Shell/Media nodes | Meridian median < D450 (runs feel rushed) or > D750 (Quiet Phase drags) |
| 2 | **Timed income asymptotes ≈ 0.9 IP/day** under saturation regardless of map size | late-game slice D800–1,000, count timed collections × tier | > 1.3 IP/day (snowball) or < 0.6 (late poverty) |
| 3 | **Reckoning is survivable but terminal.** Passive +0.20 ×1.25 vs suppression stack leaves 120–200 days at Aletheia entry | scripted endgame with Disinformation rotation (3/30 d under the repeat-op surcharge: 20 + 25 + 30 = 75 IP/month ≈ 2.5 IP/day, charged in the script) + MED-X1; verify the 74.0 anti-stall floor (BAL-T12) holds | < 80 days (unwinnable cliff) or indefinite stalling at 79.9 (hysteresis exploit) |
| 4 | **The −0.5/day net-decline floor prevents Exposure farming.** No build sustains net-negative Exposure through the Pattern Phase for > 60 consecutive days | max-suppression build audit | Exposure parked < 40 after Meridian for entire mid-game |
| 5 | **Doctrine income cap 12/month + Newsprint + options keeps P90 ≤ 1,960** | max-harvest bot, all income sources | lifetime earn > 2,150 or median > 1,900 |
| 6 | **Catalog 4,613 vs earn 1,780 forces builds.** Winners own 26–30% of nodes, ≥ 2 trees at T4+ | end-of-run node census | winners routinely completing 4+ trees, or never reaching any T5 |
| 7 | **Groundwork fill 3.0 paces organic expansion.** First unaided seed of an adjacent Untouched region lands D60–140 from one Entrenched sender | single-region opening, no Infiltrate | < D40 (map paints itself) or > D200 (Infiltrate is mandatory) |
| 8 | **The hydra principle holds.** Full Security suppression without PC repair breeds Martyrdom spirals, not quiet | Security-rush bot in `civic-protest` regions | suppression-only play strictly dominates (hydra toothless) or is strictly unplayable (stack 5 death spiral by D500) |
| 9 | **Election Levers at 25 IP + swing 12 is a scalpel, not a hammer.** Win rate on races within ±12 pts lands 60–75%; stolen-flag detection stings ~1 in 4 | 100 simulated Levers launches | > 85% (elections trivial) or backfire rate making the op dead content |
| 10 | **Chokepoint closures wound without cascading.** Canal Blockage (−2 Econ/month × 4 regions + WSI −2 → K_chaos up) self-recovers on Standard within ~180 d | force EVT-PE-16 at D400/D800 | closure chains into 12-region Collapse defeat in > 5% of runs |
| 11 | **Popup tempo respects attention.** Combined PE+RS+TM+WS beats stay under the 1/day cap with ≤ 3 pending choices; RSEV-T05 interleave rule holds | telemetry counters per phase | sustained queue overflow, or Reckoning weeks with 0 beats |
| 12 | **Casual is winnable by a first-time player; Mythic is not by a good one.** Target win rates ≈ 60–70% Casual, 30–40% Standard, 10–15% Brutal, 3–8% Mythic | playtest cohorts + bot floor | Casual < 50% or Mythic > 15% |
| 13 | **Mythic's Meridian-at-25 compresses but doesn't strangle.** ×1.25 ratchet from ~D250 still allows ≥ 20 nodes owned by D600 | Mythic batch | median Mythic loss before D500 (no arc, just a wall) |
| 14 | **Auto-collect is convenience, not a trap.** Standing Remittance wastes < 15% of timed value to quarter-tier collisions in normal play | instrumented saturation ledger | > 25% waste (node is a noob trap) or manual play gaining < 5% (automation strictly optimal) |
| 15 | **Brutal/Mythic Concord + Uprising pressure creates scares, not scripts.** 0–2 Liberated entries per losing-position run; Eradication remains < 3% of all defeats | Brutal batch, weak-play bot | Liberated cascades flipping > 6 regions (doom spiral) or Uprisings never landing (paper tiger) |

---

## Appendix — New Canon declared by this document

1. Precedence chain (16 > owning doc > canon bands), FRAMEWORK/CONTENT policy, four-artifact change protocol (§0).
2. Reconciliation rulings R-01…R-22 (§2), including: final route weights 1.00/0.55/0.40 everywhere; ATLAS-GATE authority over the three named chokepoints; catalog shape 5/4/3/2/1 (INF/RSC 5/4/3/2/2) totaling 4,613 IP / 152 nodes; atlas election calendar replacing SIM-T27's init draw; merged keys `res.occupied.mult`, `flashpoint.clock.add`, `groundwork.fill.mult`; RSC- table rename; the combined 12 IP/month doctrine income clamp; master ledger ceiling ≤ 2,150 / median ≈ 1,780; canon's 1,200–2,000 read as P10–P90; max()/min() non-stacking for multi-writer riders (Meknara echo, Okaru surcharge); 227-event total; per-catalog timeout/class divergence ratified.
3. BAL-T24 as the single authoritative difficulty grid (31 rows).
4. BAL-T25 pacing dashboard bands as release-blocking acceptance criteria, with named levers per band; the Cum IP column is all-source per BAL-T17.
5. BAL-T26 playtest priority list with falsification thresholds, including target win rates ≈ 60–70 / 30–40 / 10–15 / 3–8 % by difficulty.
6. The Reckoning anti-stall floor (§10): once `aletheiaFormed`, region-variant Disinformation cannot take Exposure below 74.0.
