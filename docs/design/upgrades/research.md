# Upgrades — The RESEARCH Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Research** Doctrine tree (canon §3.4: "R&D vantage, forecasting, breakthrough monopolies") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the **forecast suite**: the game's entire "future sight" layer (resistance-cell warning, election forecasts, event foresight, Exposure horizon, Almanac projections) and its binding hooks on `06-resistance.md`, `07-politics-elections.md`, and `08-events-*.md`.
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), conditional doctrine rider rule (`upgrades/economy.md`), tick pipeline and RNG discipline (`03` §1–2), resistance planning math (`03` §4.2.3, SIM-T08), election hooks (`03` §8.2, SIM-T27), event cadence (`03` §8.3, SIM-T26), K_D tier-fit (`03` §4.1/§5.5), cost bands and tier gates (canon §6; `04` ECO-T07/T08), objective system (`04` ECO-T15/T16), regional bonuses (MEK-, NOR-, CHA-, OKA-BONUS), `scholarly` tag (`02` ATLAS-TAGS: Research node effects ×1.25 in tagged regions).
> **Feeds:** `16-balancing.md` (all TUNING tables), `06-resistance.md` (watch pins, reveal-at-warning), `07-politics-elections.md` (the `forecast()` contract), `08-events-*.md` (the `breakthrough` tag; Signals queue delivery rule), `10-ui-screens.md` (Almanac subpanel, Forecast strip, Signals drawer, Exposure horizon), `04-influence-economy.md` (Patent Windfalls, doctrine income audit).
>
> Every other tree changes what Orbis is. This one reads what Orbis is about to be, and sells the margin between the two.

> New Canon: The Research tree uses a **5/4/3/2/2** tier shape (16 nodes, two T5 capstones) totaling **474 IP** — a permitted variance from ECO-T07's default ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; **each** T5 capstone requires **both** T4 nodes (they may be bought in either order). Catalog arithmetic per `upgrades/technology.md`: 4,613 IP total.

> New Canon: **Forecasting is display, never destiny.** Every forecast in this tree is a pure function of current simulation state: no forecast consumes RNG, writes state, or peeks at future stream draws. Coarseness is implemented by deterministic quantization (bands), never by fake noise. A forecast can be wrong only because the world changed after it was computed — which is the game.

> New Canon: Per the Operative capacity budget (`upgrades/intelligence.md`), this tree writes **no** `operative.cap.add`.

---

## 1. Tree identity

- **Strategic role:** the **future-sight tree**. Research converts the simulation's own determinism into player information: where Resistance will spawn (SIM-T08 is computable a week early), how elections are trending (07's outcome math run on today's numbers), what event is inbound (the step-3b draw, delivered late), and when Exposure crosses 40/80 at current rates. Its mechanical spine is smaller but real: tier-fit mastery (`dev.fit.floor.add` — `03` §5.5 names this tree as the K_D-floor widener), spawn suppression, U_occ psychology, and the catalog's only breakthrough-event economy.
- **What it does NOT do:** no Operative capacity; no election *swing* (`election.swing.add` stays with Media/Diplomacy/Economy — Research tells you which elections are worth swinging); no surveillance of the present (Technology's Living Map sees existing cells; Research's Cell Weather warns of unborn ones); no Exposure scrubbing (it forecasts the meter, Economy suppresses it).
- **Built-in tension:** knowing is cheap, acting is not. The tree's information is worth exactly the IP, Operatives, and days you have free when the warning lands — a Research-heavy build with an empty bench reads tomorrow's headline and can do nothing about it. Its two income nodes (B5, X2) run Heat-positive and hand rivals reverse-engineering leads.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **F — Forecasting** | models, polls, signals intercepts of the future | the preview suite: Almanac, election forecasts, watch pins, Signals queue, Exposure horizon |
| **B — Breakthrough Monopolies** | labs, patents, standards capture | Economy in the wealthy rim, K_D floor, breakthrough events, patent income |
| **H — Human Sciences** | polling, psychology, curriculum | Public Confidence, U_occ suppression, Cohesion, Resistance psychology |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:research:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. Panel/preview unlocks are boolean UI capabilities keyed to node ownership (no registry entry needed; saved with the run). **UI surface:** three branch columns of hexagonal chips (canon §5.7); forecast-unlocking chips carry a spyglass glyph; in Meknara the `scholarly` tag renders a ×1.25 halo on this tree's region-scoped effects (`02` ATLAS-TAGS). **Interactions:** modifier stack (`03` §3), the forecast suite hooks (§1.3), CHA-BONUS Mosaic breadth counter (`02`), the Meknara Culture-discount does **not** apply to this tree (MEK-BONUS discounts Culture only).

### 1.3 The forecast suite (binding hooks, defined once)

> New Canon: New registry keys used by this tree, added to the `03` §3.3 registry: **`dev.fit.floor.add`** (pts; raises the SIM-T04 K_D floor 0.70 by its value, cap 0.95 — note the raw formula bottoms at 0.76 for the maximum tier gap of 4, so the base floor never binds; a raised floor is this tree's exclusive lever, per `03` §5.5), **`event.lead.add`** (days, int; total across all sources clamped to **5**), **`election.window.add`** (days; adds to both the weekly-gate election surfacing window, default 30 d, and the Election Levers upper targeting bound, default 45 d — SIM-T20/step 9d), **`res.occ.mult`** (×; multiplies SIM-T07's U_occ weight 0.14), **`res.spawn.mult`** (reused; multiplies SIM-T08 spawn P — key shared with `upgrades/security.md`/INT-T21), **`objective.deadline.add`** (days; adds to every ECO-T16 objective deadline at issuance — introduced by the Actuarial Habits synergy, §6).

> New Canon: **Signals queue (event foresight).** With total event lead L > 0, the step-3b daily cadence roll and event pick execute unchanged on their scheduled day (the *draw day*), but delivery (popup + all effects) defers to `drawDay + L`. Pending events sit in the **Signals drawer** — a slide-down panel under the news ticker listing each pending event's headline, target region, category chip, and days-to-landfall; choice options are hidden until delivery (RES-X1 unhides them read-only). The 1-popup/day cap applies at delivery (oldest first; the rest slip a day). Lead applies only to 08 catalog popup events: election-day resolutions, storyline beats with fixed days, resistance exposé actions, and pending Exposure spikes are never delayed and never appear in Signals. Determinism is unchanged — same draws, same order, shifted delivery; events drawn before purchase are unaffected.

> New Canon: **Election forecast contract.** `07-politics-elections.md` must expose a pure function `forecast(region)` computed from current state with zero RNG: projected friendly margin **M** (07's stat-derived mood term + Σ applicable `election.swing.add` + SIM-T23 difficulty lean) and win probability **W** (07's election-day outcome function evaluated at M). Research gates only display precision and horizon: RES-F2 shows a three-band call (**FRIENDLY** M ≥ +6 / **TOSS-UP** −6 < M < +6 / **HOSTILE** M ≤ −6); RES-X1 shows M to 1 pt, itemized swing sources, and W as a percentage. Forecasts recompute at each weekly gate and on panel open. Chandara's three-outcome elections (CHA-BONUS) forecast all three outcomes (see riders, §5).

> New Canon: **Watch pins (resistance forecast).** At each weekly gate, for every spawn-eligible region (Resistance = 0), compute the full SIM-T08 spawn probability (including `K_diff.resSpawn`, the Brutal/Mythic weakest-region bonus, and all `res.spawn.mult`). Regions with P ≥ **0.08** receive an amber **watch pin** until the next weekly gate; hover shows P to 0.1%. Pins are a map layer shared with `06-resistance.md` (which must render them) and gated by RES-F3 ownership. While RES-F3 is owned, hidden cells (`06`) are revealed in every currently-pinned region; RES-X1 extends the reveal to all 24 regions. All reveal sources OR per region (INT-C4, The Informant State, TEC-S5, RES-F3/X1).

> New Canon: **Almanac panel & Exposure horizon (display-only projections).** The **Almanac** (World sheet → Data tab subpanel, RES-F1-gated) forward-integrates the §4.3/§4.4/§4.6/§4.7 convergence formulas 30 days ahead per region under frozen assumptions: current modifiers persist (expiry days honored), Influence/Resistance held constant, monthly gates applied on schedule, no future ops/events/elections; recomputed on panel open and at the weekly gate. The **Exposure horizon** (RES-X1-gated, HUD Exposure meter hover) shows projected days until Exposure 40 (The Meridian Files), 80 (Commission Aletheia), and 100, extrapolating the trailing 14-day mean net dExp; shows "receding" if the mean is ≤ 0. Both are display-only and consume zero RNG. `10-ui-screens.md` must add both surfaces plus the Forecast strip (World tab) and Signals drawer.

---

## 2. Roster

TUNING: **RES-T00 — Research tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys / unlocks |
|---|---|---|---|---|---|---|---|
| RES-B1 | Endowed Chairs | `endowed-chairs` | Breakthrough Monopolies | T1 | 8 | — | `inf.growth.mult` (DevTier ≥ 4) |
| RES-H1 | Attitude Panels | `attitude-panels` | Human Sciences | T1 | 8 | — | `pc.daily.add` (I ≥ 25) |
| RES-B2 | Standards Committees | `standards-committees` | Breakthrough Monopolies | T1 | 9 | — | `grip.add` |
| RES-F1 | The Baseline Atlas | `the-baseline-atlas` | Forecasting | T1 | 10 | — | Almanac panel, `reach.add` |
| RES-H2 | Compliance Studies | `compliance-studies` | Human Sciences | T1 | 10 | — | `coh.eq.add` |
| RES-H3 | Crowd Calculus | `crowd-calculus` | Human Sciences | T2 | 15 | H1 **or** H2 | `res.growth.mult` |
| RES-B3 | Skunkworks Acquisitions | `skunkworks-acquisitions` | Breakthrough Monopolies | T2 | 15 | B1 **or** B2 | `event.weight.mult:breakthrough`, `econ.monthly.add` (DevTier ≥ 4) |
| RES-H4 | The Grievance Index | `the-grievance-index` | Human Sciences | T2 | 16 | H1 **or** F1 | `res.occ.mult` |
| RES-F2 | Ballot Meteorology | `ballot-meteorology` | Forecasting | T2 | 17 | F1 | `election.window.add`, Forecast strip |
| RES-F3 | Cell Weather | `cell-weather` | Forecasting | T3 | 26 | F2 | watch pins, `res.spawn.mult` |
| RES-B4 | Adaptive Tradecraft | `adaptive-tradecraft` | Breakthrough Monopolies | T3 | 27 | B3 | `dev.fit.floor.add` |
| RES-H5 | The Quiet Curriculum | `the-quiet-curriculum` | Human Sciences | T3 | 29 | H3 **or** H4 | `pc.daily.add`, `res.decay.add` (I ≥ 60) |
| RES-B5 | The Patent Vault | `the-patent-vault` | Breakthrough Monopolies | T4 | 50 | B4 | `ip.monthly.add`, `windfall.ip.mult`, `heat.add` |
| RES-F4 | The Signals Annex | `the-signals-annex` | Forecasting | T4 | 52 | F3 | `event.lead.add`, Signals drawer, `heat.add` |
| RES-X2 | Monopoly of Firsts | `monopoly-of-firsts` | capstone | T5 | 90 | F4 **and** B5 | Patent Windfalls, `dev.fit.floor.add`, `econ.monthly.add` |
| RES-X1 | The Ephemeris | `the-ephemeris` | capstone | T5 | 92 | F4 **and** B5 | `event.lead.add`, `res.spawn.mult`, full-precision forecasts, Exposure horizon |

Tier subtotals: T1 = 45 (8+8+9+10+10) · T2 = 63 (15+15+16+17) · T3 = 82 (26+27+29) · T4 = 102 (50+52) · T5 = 182 (90+92) · **Tree total = 474 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓).

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; each T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent.

```
T5   +-------------------------------+      +-------------------------------+
     |  X1  THE EPHEMERIS        92  |      |  X2  MONOPOLY OF FIRSTS   90  |
     +---------------+---------------+      +---------------+---------------+
     each requires BOTH:  F4  and  B5  (buy capstones in either order)
                      |                                     |
T4   +----------------+------------+       +----------------+--------------+
     | F4 THE SIGNALS ANNEX     52 |       | B5 THE PATENT VAULT        50 |
     +----------------+------------+       +----------------+--------------+
                      |                                     |
T3   +----------------+---------+  +-------+---------+  +---+----------------------+
     | F3 CELL WEATHER       26 |  | B4 ADAPTIVE     |  | H5 THE QUIET             |
     +----------------+---------+  |    TRADECRAFT 27|  |    CURRICULUM         29 |
                      |            +-------+---------+  +---+------------------+---+
                      |                    |          or>   /                   \ <or
T2   +----------------+---------+  +-------+---------+  +-+-----------+  +------+--------+
     | F2 BALLOT METEOROLOGY 17 |  | B3 SKUNKWORKS   |  | H3 CROWD    |  | H4 THE        |
     +----------------+---------+  |    ACQUISITIONS |  |    CALCULUS |  |    GRIEVANCE  |
                      |            |              15 |  |          15 |  |    INDEX   16 |
                      |            +--+-----------+--+  +-+---------+-+  +--+---------+--+
                      |          or>  /            \ <or> /          \ or>  /          \ <or
T1   +----------------+------+  +---+--------+  +---+----+---+  +----+----+---+  +----+------+
     | F1 THE BASELINE       |  | B1 ENDOWED |  | B2 STAND-  |  | H1 ATTITUDE |  | H2 COMPLI- |
     |    ATLAS           10 |--+    CHAIRS  |  |    ARDS    |  |    PANELS 8 |  |    ANCE    |
     +----------------+------+  |          8 |  |    COMMIT- |  +-------------+  |    STUDIES |
                       \ <or    +------------+  |    TEES  9 |                   |         10 |
                        +--> (H4)               +------------+                   +------------+
```

Reading: the F-line is a strict chain (Atlas → Meteorology → Weather → Annex) — each preview builds on the last model. B3 opens from either Breakthrough T1; H3 from either Human Sciences T1; H4 opens from Attitude Panels **or** The Baseline Atlas (the cross-branch edge — the census feeds the grievance model); H5 from either Human Sciences T2. Both capstones sit on the same F4 + B5 pair: full future sight and the monopoly economy share a lab.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes / unlock) → **Trade-off** (if any) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated. In Meknara, region-scoped numeric effects from this tree apply at ×1.25 (`scholarly` tag, `02`).

### Branch F — Forecasting

#### RES-F1 — The Baseline Atlas — T1 · 10 IP · prereq: none

Forty thousand enumerators, none of whom know their employer, count everything that holds still. The model is only as good as the world's paperwork — so you improved the paperwork.

TUNING: RES-F1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); Almanac recomputes on panel open + weekly gate |
| Effect | Unlocks the **Almanac panel** (World sheet → Data): 30-day deterministic projections of Stability, Public Confidence, Economy, and Infrastructure per region under the §1.3 frozen assumptions, rendered as ghost-line extensions of the Data-tab graphs plus a per-region "in 30 d" column; `reach.add +2` (Reach 30 → 32 — the enumerators are also couriers) |
| Trade-off | — |
| UI surface | Data tab gains the Almanac subpanel; Region panel stat rows gain a small "→ n in 30 d" ghost figure |
| Interactions | Stability/PC/Economy/Infrastructure convergence math (`03` §4.3/§4.4/§4.6/§4.7 — the projection is those formulas, run forward); spread (`03` §4.1/§5.3 via K_reach); planning surface for Financial Injection and Media Blitz timing (`03` SIM-T22 — the Almanac shows whether a region converges on its own before you spend) |

#### RES-F2 — Ballot Meteorology — T2 · 17 IP · prereq: F1

Elections are weather: chaotic in the hour, legible in the season. You do not control the rain; you schedule the picnics.

TUNING: RES-F2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); forecasts recompute at weekly gate + panel open; riders continuous while owned |
| Effect | `election.window.add +30` — elections surface at **60 days** out (default 30, `03` step 9d) and Election Levers may target elections **15–75 days** out (default 15–45, SIM-T20); unlocks the **Forecast strip** (World sheet → World tab): each surfaced election shows the §1.3 three-band call (FRIENDLY / TOSS-UP / HOSTILE, band edges ±6 pts of projected margin M) |
| Regional rider | **Norvela**: election forecasts for all four Vespria regions (Arlenne, Norvela, Solmara, Kestrel Isles) render at RES-X1 precision (exact M to 1 pt) regardless of tier — the tax rolls and ministers' calendars are public; **Chandara**: the three-outcome forecast (see §5) activates at this node |
| Trade-off | — |
| UI surface | Forecast strip cards with band color (green/amber/red); Region panel election countdown gains the band chip; Election Levers launcher accepts the extended window |
| Interactions | Elections (`07` `forecast()` contract, §1.3; SIM-T27 difficulty lean is inside M — Brutal's −8 visibly reddens the strip); Election Levers (`03` SIM-T20/T22 — a Levers launched 70 days out resolves ~56 days before the vote; its +12 swing is consumed at election day as usual, and the strip re-bands the week it lands); Media/Economy swing writers (`upgrades/economy.md` ECN-C3) become visible line items on the banded call |

#### RES-F3 — Cell Weather — T3 · 26 IP · prereq: F2

Insurgency has leading indicators: bread prices, funeral attendance, the tone of graffiti. You chart them the way sailors chart barometers.

TUNING: RES-F3
| Field | Value |
|---|---|
| Trigger | Weekly gate (pins recompute); reveal continuous in pinned regions; multiplier permanent |
| Effect | Unlocks **watch pins** (§1.3): every spawn-eligible region whose SIM-T08 spawn P ≥ **0.08** carries an amber pin until the next weekly gate, exact P on hover; hidden Resistance cells (`06-resistance.md`) are revealed in every currently-pinned region; `res.spawn.mult ×0.92` (global — organizers you expected are organizers pre-empted) |
| Trade-off | — |
| UI surface | Amber pins on the map (distinct from red Flashpoints; never pulse — canon §5.6 reserves pulsing for Flashpoints and Windfalls); World sheet → World tab lists pinned regions with P values |
| Interactions | Weekly resistance planning (`03` §4.2.3 — the pin threshold 0.08 catches every region with the low-Stability or occupied-feeling bonus); difficulty (`03` SIM-T23 — on Brutal/Mythic the weakest-region +0.04 shows up as the map's angriest pin); Counter-Sweep/Financial Injection pre-positioning (`03` SIM-T20/T22 — Stability raised above 40 before the gate deletes the +0.06 term, visibly shrinking P); reveal hook OR-rule (`upgrades/technology.md` New Canon) |

#### RES-F4 — The Signals Annex — T4 · 52 IP · prereq: F3

A wing of the building where tomorrow's headlines are read today, in draft. The editors have not written them yet; that is a technicality.

TUNING: RES-F4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); lead applies to popup events drawn after purchase; Norvela rider continuous while owned |
| Effect | `event.lead.add +3` — 08 catalog popup events deliver 3 days after their draw day and sit in the **Signals drawer** meanwhile (§1.3: headline, region, category chip, days-to-landfall; choices hidden) |
| Regional rider | **Norvela**: while Norvela Influence ≥ 25, `event.lead.add +1` additional (total clamp 5) — the world's most transparent society publishes its surprises early |
| Trade-off | `heat.add +2` — interception at this scale rents antennas on four continents |
| UI surface | Signals drawer under the news ticker (badge shows pending count); each pending event renders a small hooded-card icon on its target region |
| Interactions | Event cadence and queueing (`03` §8.3/SIM-T26 — draws unchanged, delivery deferred; the 1/day popup cap applies at delivery, oldest first); Operations (`03` §7.2 — 3–4 days of warning is enough to launch a 5-day Extraction before a burned-asset event lands, or to park an Operative for a crisis); Flashpoints (`03` §9.2 — crisis events flagged by 08 spawn their Flashpoint at delivery, so lead time literally delays the fuse); Heat (`03` §6.4) |

### Branch B — Breakthrough Monopolies

#### RES-B1 — Endowed Chairs — T1 · 8 IP · prereq: none

Every great university in the wealthy rim has a chair named for a foundation nobody can quite place. Tenure is a leash that feels like a laurel.

TUNING: RES-B1
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b) |
| Effect | `inf.growth.mult ×1.05` in every region with Development Tier ≥ 4 (Day 1: Arlenne, Norvela, Solmara, Kestrel Isles, Qassara, Tsingara, Okaru, Maruwai, Australis) — prestige opens the salons money cannot |
| Trade-off | — |
| UI surface | Region panel dI/day breakdown shows the multiplier while active |
| Interactions | Influence growth (`03` §4.1 — the wealthy rim is where K_P and K_A bite hardest; this is the counter-lever, mirror image of ECN-C2's Economy < 50 play and TEC-A2's Tier ≤ 2 play); Development tier as rider condition (`upgrades/economy.md` rule); MBA-BONUS Leapfrog can promote Mbaza into qualification at Tier 4 (`02`) |

#### RES-B2 — Standards Committees — T1 · 9 IP · prereq: none

Whoever writes the standard owns everyone who complies with it. The committee's minutes are dull on purpose.

TUNING: RES-B2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `grip.add +3` (Grip 30 → 33; K_grip erosion damping ×0.976, `03` §6.4) |
| Trade-off | — |
| UI surface | Grip bar hover itemization |
| Interactions | Influence erosion (`03` §4.1); stacks additively with ECN-B2/C4 and Infrastructure's Grip nodes; dependency-through-standards is erosion-proofing for the same wealthy rim B1 grows |

#### RES-B3 — Skunkworks Acquisitions — T2 · 15 IP · prereq: B1 or B2

Every promising lab in Orbis gets the same friendly term sheet before its second prototype. The founders keep the lab coats; you keep the filings.

TUNING: RES-B3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); event weight continuous; econ rider daily re-evaluation |
| Effect | `event.weight.mult:breakthrough ×1.5` (the breakthrough event family fires ~50% more often); `econ.monthly.add +1` in every region with Development Tier ≥ 4 |
| Trade-off | — |
| UI surface | Doctrines tab chip; qualifying regions' monthly delta rows itemize the source |
| Interactions | Event catalog (`08` — tag binding below); Economy tick (`03` §4.6) and through it S_eq/P_eq; the wealthy-press Exposure drip (`03` §6.1 — richer Tier 4–5 regions stay qualified; TEC-D4 / Economy's Shell branch are the counterweights) |

> New Canon: New `08-events-*.md` tag **`breakthrough`** — a discovery/tech-boom event family (materials patents, energy pilots, lab spin-outs, prize races). `08` must stock ≥4 events with this tag, positive-lean (typical effects: `econ.monthly.add`, `dev.tier.add` on its rare roll, Windfall spawns); weights modifiable via the existing `event.weight.mult:<tag>` key.

#### RES-B4 — Adaptive Tradecraft — T3 · 27 IP · prereq: B3

The manual that works in a glass capital fails in a nomad federation, so the lab wrote twenty-four manuals. Your people now arrive pre-translated.

TUNING: RES-B4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `dev.fit.floor.add +0.12` — the SIM-T04 K_D floor rises 0.70 → **0.82**. Since `K_D = max(floor, 1 − 0.06 × |DevTier − OrgTier|)`, the raw value bottoms at 0.76 (gap 4); the raised floor binds at tier gap ≥ 3: gap 3 stays 0.82, gap 4 rises 0.76 → 0.82 (+7.9% growth in the worst-fit regions) |
| Trade-off | — |
| UI surface | Org sheet → Overview Operating Tier line gains "tier-fit floor 0.82"; Region panel dI/day breakdown shows K_D with the floor applied |
| Interactions | Influence growth (`03` §4.1 K_D) and Org Operating Tier (`03` §5.5 — this is the node family that section names); a Tier-3 network stops paying full freight in Norvela (T5) and Awran (T1) simultaneously; The Collective archetype (canon §5.2) spreads by tier gap — its |ΔD| ≤ 1 pressure rule is unaffected (this floor touches only K_D), which the chip tooltip states to prevent confusion |

#### RES-B5 — The Patent Vault — T4 · 50 IP · prereq: B4

Eleven thousand patents, none practiced, all licensed. The vault produces nothing except the obligation to pay it.

TUNING: RES-B5
| Field | Value |
|---|---|
| Trigger | Monthly gate (tick step 10) while owned; condition checked at the gate |
| Effect | `ip.monthly.add +2` while ≥ **10** regions are Entrenched+ (Influence ≥ 25), else +0 — license revenue needs licensees; `windfall.ip.mult ×1.05` (global) |
| Trade-off | `heat.add +2` — royalty streams are traceable by design |
| UI surface | Monthly `+2` flyup from the Org sheet; Doctrines tab shows "license income +2/month (active: n/10 regions)"; Heat bar hover |
| Interactions | IP economy (`04` §1.1 credit pipeline; income audit §7 below); map states (canon §3.2 — the 10-region condition is roughly a mid-game gate, ≈ Day 500–650 at median pace); Windfall pipeline (`04` §1.1 step 3 — stacks with TEC-D3 and Economy's product); Heat → Exposure (`03` §6.4) |

### Branch H — Human Sciences

#### RES-H1 — Attitude Panels — T1 · 8 IP · prereq: none

Twelve thousand households keep diaries for a polling firm that pays in supermarket vouchers. You fix what the diaries complain about, occasionally.

TUNING: RES-H1
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `pc.daily.add +0.02` in every region with Influence ≥ 25 (Entrenched+) |
| Trade-off | — |
| UI surface | Region panel PC trend itemizes the source |
| Interactions | Public Confidence (`03` §4.4 — shifts equilibrium ≈ +0.4 PC against convergence 0.05); U_occ (`03` SIM-T07 — the pivot is PC 50, so held-region PC upkeep starves the "occupied feeling"); K_P (`03` §4.1 — higher PC slows your own growth ~0.24% per PC point: governance costs reach, by design) |

#### RES-H2 — Compliance Studies — T1 · 10 IP · prereq: none

A discreet unit studies why people betray institutions, using the organization as the control group. The findings are applied before they are felt.

TUNING: RES-H2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `coh.eq.add +3` (untended Cohesion equilibrium 55 → 58) |
| Trade-off | — |
| UI surface | Org sheet Cohesion meter hover itemizes the source |
| Interactions | Cohesion (`03` §6.3 — pushes the leak threshold <40 further away; stacks with INT-C1 and TEC-A3 to 63); defections feed Exposure and disable Operatives (`03` §6.3), so this protects the bench the forecast suite needs free; Mythic's −0.10/day decay (SIM-T23) is the buyer's case |

#### RES-H3 — Crowd Calculus — T2 · 15 IP · prereq: H1 or H2

The model knows how many bodies a square holds, which chants convert bystanders, and which evening the police change shift. Protests keep planning against last year's map.

TUNING: RES-H3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Meknara rider continuous while owned |
| Effect | `res.growth.mult ×0.95` (global) |
| Regional rider | **Meknara**: region-scoped effects of this tree already run ×1.25 there (`scholarly`); additionally, while Meknara Influence ≥ 40, the MEK-BONUS Voice of the Archives echo magnitude rises 25% → **35%** — your seminars draft the communiqués the Curatorium signs |
| Trade-off | — |
| UI surface | Region panel dR/day breakdown; Meknara's speaking-scroll badge shows the rider chip |
| Interactions | Resistance growth (`03` §4.2.1 — multiplies with INT-C5's ×0.95, TEC-S4's Dominated ×0.90, and difficulty); MEK-BONUS (`02` — the fattened echo turns every Meknara PC play into a four-region Khaldera play, both directions: guard Meknara's PC); `civic-protest` tag regions (+20% R growth, `02`) are where this node earns its cost |

#### RES-H4 — The Grievance Index — T2 · 16 IP · prereq: H1 or F1

A ranked ledger of everything each population resents, updated nightly. Resentments that top the list are quietly bought, solved, or renamed.

TUNING: RES-H4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `res.occ.mult ×0.85` — SIM-T07's U_occ weight 0.14 → **0.119**; the "occupied feeling" driver of Resistance growth weakens 15% everywhere |
| Trade-off | — |
| UI surface | Region panel dR/day breakdown itemizes U_occ with the multiplier applied |
| Interactions | Resistance growth (`03` §4.2.1 — U_occ is the term high-Influence/low-PC play generates; this is the direct antidote to TEC-S4's PC trade-off and to Dominated-but-distrusted holdings); U_S misery driver is untouched (Stability play stays mandatory); feeds The Gentle Curriculum synergy (§6) |

#### RES-H5 — The Quiet Curriculum — T3 · 29 IP · prereq: H3 or H4

Two generations of textbooks, one gentle thesis: things are complicated, experts are tired, and the present is probably fine. Graduates cite it without knowing they do.

TUNING: RES-H5
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | In every region with Influence ≥ 60 (Dominated+): `pc.daily.add +0.03` and `res.decay.add +0.02` |
| Trade-off | — (emergent: the PC it builds damps your own K_P growth in the same regions, `03` §4.1 — a deliberate consolidation-over-expansion trade) |
| UI surface | Region panel modifier list ("Quiet Curriculum: +0.03 PC/day, +0.02 R decay") |
| Interactions | Public Confidence and Resistance decay (`03` §4.4/§4.2.1); the Mandate of Silence victory (canon §5.4 — 365 days of Controlled-population share is exactly what +PC/+decay in Dominated+ regions manufactures); pairs with TEC-S4 (its −0.03 PC and this +0.03 cancel, leaving both nodes' Resistance suppression — the watched city with the gentle textbook) |

### Capstones

#### RES-X1 — The Ephemeris — T5 · 92 IP · prereq: F4 and B5 (both T4s)

A bound volume, reprinted nightly, tabulating the near future of Orbis to one decimal place. It is never quite right, and never wrong enough to matter.

TUNING: RES-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); forecasts recompute per §1.3 cadences |
| Effect | `event.lead.add +1` (with F4 and the Norvela rider: total 5, the clamp); the Signals drawer now shows each pending event's **choice list and exact effects, read-only**; election forecasts upgrade to full precision (M to 1 pt, itemized swing sources, win probability W) with `election.window.add +30` additional (surfacing 90 d; Election Levers window 15–105 d); **Exposure horizon** unlocked (§1.3: projected days to Exposure 40 / 80 / 100 on the HUD meter hover, trailing-14-day net rate); `res.spawn.mult ×0.92` additional (product with F3 = ×0.8464); hidden-cell reveal extends to **all 24 regions** |
| Trade-off | — (capstone; the tree's Heat was paid at T4) |
| UI surface | Gold-rimmed capstone chip; Signals cards flip to reveal choices; Forecast strip cards show percentage and source itemization; Exposure meter hover gains the horizon lines |
| Interactions | Every forecast hook in §1.3 (`06`/`07`/`08` bindings); The Meridian Files and Commission Aletheia thresholds (`03` §6.1 — the horizon readout is the countdown the Reckoning phase names, canon §3.8); weekly resistance planning (`03` §4.2.3); The Long Ephemeris synergy (§6) extends INT-X1's Orrery panel — the two capstones together are the game's maximum information state |

#### RES-X2 — Monopoly of Firsts — T5 · 90 IP · prereq: F4 and B5 (both T4s)

Whatever is invented next, a subsidiary already owns the prerequisite. The future arrives pre-licensed.

TUNING: RES-X2
| Field | Value |
|---|---|
| Trigger | Every 90 days from purchase day (deterministic, no RNG); modifiers permanent; Okaru rider continuous while owned |
| Effect | A **Patent Windfall** spawns in your highest-Influence region with Development Tier ≥ 3 (tie → lowest canonical region index): milestone-class, base **8 IP**, saturation-exempt, standard 20-day lifetime, standard pipeline multipliers apply; `dev.fit.floor.add +0.06` (K_D floor 0.82 → **0.88** with B4 — tier gaps ≥ 2 all resolve at 0.88); `econ.monthly.add +1` (global) |
| Regional rider | **Okaru**: while Okaru Influence ≥ 40, the Patent Windfall cycle shortens 90 → **75 days** — Chairman Sozen Maru's labs file faster than anyone reads |
| Trade-off | Each Patent Windfall spawn also writes `intel.daily.add +0.02` (its region, 60 d) — rivals reverse-engineer the filing and come looking for the filer |
| UI surface | Patent Windfalls render with a seal-glyph variant of the gold bubble; the spawn posts a ticker headline; Okaru rider chip |
| Interactions | Windfall economy (`04` §1.1/§3 — milestone-class: exempt from the ECO-T05 saturation ledger and the 3-slot timed cap, per ECO-T03's rule); K_D (`03` §4.1 — with B4 the whole map fits your tradecraft at ≥ 0.88); Economy tick (`03` §4.6); Intelligence Activity (`03` §4.5 — the trade-off briefly hardens your best region; TEC-S3/S5 drains cover it); income audit §7 |

> New Canon: **Patent Windfall** — a doctrine-generated milestone-class Windfall (8 IP base, saturation-exempt, cap-exempt, 20-day lifetime), spawned every 90 days (75 with the Okaru rider) by RES-X2 in the owner's highest-Influence DevTier ≥ 3 region. `04-influence-economy.md`'s ECO-T03 matrix gains this row; `16-balancing.md` consolidates.

---

## 5. Regional modifiers (summary)

TUNING: **RES-T20 — Research tree regional riders**

| Region | Node | Rider (exact) |
|---|---|---|
| **Meknara** | RES-H3 | while Meknara Influence ≥ 40: MEK-BONUS echo magnitude 25% → **35%** (plus the atlas-owned `scholarly` ×1.25 on this tree's region-scoped effects) |
| **Norvela** | RES-F2 / RES-F4 | Vespria election forecasts at full precision from F2; while Norvela Influence ≥ 25: `event.lead.add +1` (total clamp 5) |
| **Chandara** | RES-F2 | CHA-BONUS three-outcome elections forecast **all three** projected outcomes with probabilities; `op.cost.mult ×0.85` scope `opType:Election Levers`, region Chandara — which The Unbossable halves to an effective **×0.925** (CHA-BONUS applies per-region Doctrine modifiers at ×0.5; stated here so the launcher math surprises no one) |
| **Okaru** | RES-X2 | while Okaru Influence ≥ 40: Patent Windfall cycle 90 → **75 days** |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; each modified bonus tooltip restates the new number with the doctrine source. **Interactions:** each rider binds this tree to a `02` regional mechanic (MEK-, NOR-, CHA-, OKA-BONUS) and through it to Public Confidence coupling, event foresight, election machinery, or the Windfall economy — the tree's mandate is the scholarly capital, the transparent society, the unbossable democracy, and the lab island.

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation.

TUNING: **RES-T21 — Research hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **The Long Ephemeris** | RES-X1 The Ephemeris + INT-X1 The Orrery | the Orrery's Reckoning-tab 30-day source forecast extends to **60 days**; additional `exposure.gain.mult ×0.97` (gross-side, stacks under difficulty and the Meridian ×1.25 ratchet) — the brass model and the printed one agree, and the agreement is a weapon |
| **Actuarial Habits** | RES-F2 Ballot Meteorology + any **2** Economy Doctrine nodes | `objective.deadline.add +5` (every ECO-T16 objective deadline +5 days at issuance) — you take the bets whose outcomes you have already read |
| **The Gentle Curriculum** | RES-H4 The Grievance Index + any **2** Culture Doctrine nodes | additional `res.occ.mult ×0.90` (product with H4 = **×0.765**; U_occ weight 0.14 → 0.107) — the resentments are catalogued in school, then never taught |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Almanac house declines interview, prints correction to event that has not occurred"), gold link line between chips, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Intelligence (`upgrades/intelligence.md` INT-X1), Economy and Culture (node count only); through them to Exposure (`03` §6.1), the objective economy (`04` ECO-T15/T16 — audit: +5 days lifts objective completion ≈ +5–8%, ≈ +15–25 IP/run, folded into §7), and Resistance psychology (`03` SIM-T07).

---

## 7. Aggregates & income audit

TUNING: **RES-T22 — Whole-tree aggregate deltas (all 16 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| Forecast suite | watch pins (P ≥ 0.08) + reveal all 24 regions; elections surfaced 90 d at full precision, Levers window 15–105 d; event lead 4 (5 with Norvela); Almanac 30 d; Exposure horizon | all display/deterministic per §1.3 |
| `res.spawn.mult` | ×0.8464 (F3 × X1) | multiplies with SEC-P5 ×0.85 and The Informant State ×0.85 where owned |
| `res.growth.mult` / `res.occ.mult` / `res.decay.add` | ×0.95 / ×0.85 (×0.765 w/ synergy) / +0.02 in Dominated+ | psychology stack; U_S misery driver untouched |
| `pc.daily.add` | +0.02 (I ≥ 25) +0.03 (I ≥ 60) | consolidation statement |
| `inf.growth.mult` | ×1.05 in DevTier ≥ 4 | with B4/X2's K_D floor 0.88, wealthy-rim + worst-fit both covered |
| `dev.fit.floor.add` | +0.18 total (floor 0.88) | the `03` §5.5 mandate, delivered by two nodes |
| `grip.add` / `reach.add` | +3 / +2 | |
| `coh.eq.add` | +3 | |
| `econ.monthly.add` | +1 DevTier ≥ 4 (B3), +1 global (X2) | wealthy-press drip qualification pressure — Shell branch or TEC-D4 advised |
| `election.window.add` | +60 (F2 + X1) | surfacing 90 d; Levers 15–105 d |
| `event.lead.add` | 4 (clamp 5 with Norvela rider) | |
| Heat net | **+4** (+2 F4, +2 B5) | the price of antennas and royalties |
| Doctrine income | B5 ≤ +2/month; Patent Windfalls 8 IP base per 90 d (75 Okaru) | audit below |

> New Canon: **Research income budget.** This tree's `ip.monthly.add` is hard-capped at **2 IP/month** (B5), expected ~+30–45 IP per reference run; Patent Windfalls (X2, bought late) add ~2–4 spawns ≈ +16–35 IP after pipeline multipliers; Actuarial Habits adds ≈ +15–25 IP of objective completion. Combined ≤ **+105 IP** at ceiling. Stacked on `upgrades/economy.md`'s ≤ 2,050, the harvest ceiling moves to **≤ 2,125**; median ≈ 0.87 × ceiling ≈ **1,850** — the median player stays inside canon §6's 1,200–2,000 band. `16-balancing.md` must fold both budgets into the ECO-T12 ledger together.

**Trigger:** monthly gate and 90-day cycle for income rows; continuous otherwise. **UI surface:** Doctrines tab "income last 30 d" line (`04` §6.4); end-of-game report itemizes license and patent income. **Interactions:** IP pacing (`04` §6), anti-snowball rules (`04` §8.1 — the 2/month cap and the milestone-class exemption are pre-cleared here), Cohesion's IP ≥ 100 payroll bonus (`03` §6.3).

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — The Weather Desk (pure future sight).** F1 (10) + H2 (10) → F2 (17) + H4 (16) → F3 (26). Total **79 IP**, complete ≈ Day 350 (20 Ender 2041). Almanac projections, elections visible and banded 60 days out with Levers reaching 75, watch pins with exact spawn odds, spawns 8% rarer, U_occ down 15%. This is the anti-Brutal opening: Brutal's smarter resistance (weakest-region targeting) is precisely what watch pins expose, and hostile election leans show up on the strip before they cost you. Weakness: zero growth — pair with an Infiltrate tempo or Media opening, or the foresight watches other people win.

**Build 2 — The Faculty Club (wealthy-rim consolidation).** B1 (8) + B2 (9) → B3 (15) + H3 (15) → B4 (27). Total **74 IP**, complete ≈ Day 330 (30 Frost 2041). Tier 4–5 regions grow 5% faster and richer under +3 Grip, breakthrough events fire half again as often, and the K_D floor at 0.82 lets a mid-tier Operating Tier work Norvela and Okaru without the full fit penalty. The natural Research line for The Order (slow, low-Exposure) and for any run whose first continent is Vespria. In Meknara the `scholarly` ×1.25 makes H3's rider region the tree's loudest quiet room.

**Build 3 — The Gentled Map (Mandate of Silence engine).** H1 (8) + H2 (10) → H3 (15) + H4 (16) → H5 (29). Total **78 IP**, complete ≈ Day 360 (30 Ender 2041). Held regions gain PC, Dominated regions gain more and shed Resistance faster, and the occupied-feeling term runs at 0.119 (0.107 with two Culture nodes). This is the population-share victory build (canon §5.4): it manufactures the Controlled state's Resistance < 10 requirement across big holdings like Chandara and Tsingara, where U_occ is otherwise structural. Anti-synergy note: heavy PC damps your own K_P growth — finish expanding first, then gentle the map.

**Capstone timing.** F4 + B5 cost 102 and land ≈ Day 700–850 (10 Ender 2042 – 10 Junos 2043 at median pace); the Signals Annex alone converts every 08 crisis from an ambush into an appointment. The Ephemeris (92) lands ≈ Day 950–1100: full-precision election calls with a 105-day Levers window, global cell reveal, and the Exposure horizon that tells you — to the day, at current rates — how long until The Meridian Files forms or Commission Aletheia convenes. Monopoly of Firsts (90) is the alternative first capstone for economy-leaning runs: at Day 900 purchase it returns ~3 patents (~25–30 IP) plus the 0.88 K_D floor before a Day-1200 finish. Buying both (182 IP) is a statement reserved for runs that are already winning.

**Pairing note.** Research predicts; **Technology** (`upgrades/technology.md`) verifies — Cell Weather warns where cells will form, The Living Map shows the ones that did, and the two reveal flags OR together into total sight. The deepest information build in the game is RES-X1 + INT-X1 (The Long Ephemeris synergy): a 60-day Exposure source forecast on top of the horizon readout. At that point the Director is no longer playing against the world; the Director is playing against the calendar.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| RES-T00 | Roster, costs, prereqs |
| RES-F1..F4, RES-B1..B5, RES-H1..H5, RES-X1, RES-X2 | Per-node effect blocks (16) |
| RES-T20 | Regional riders |
| RES-T21 | Hidden synergies |
| RES-T22 | Whole-tree aggregates & income audit |
