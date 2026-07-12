# Upgrades — The MEDIA Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Media** Doctrine tree (canon §3.4: "narrative control, press assets, platform algorithms") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the **Backlash tag system** shared with Culture, and the Media capstone promised by `03-simulation.md` §6.1 (`exposure.passive.mult ×0.5`, permanent).
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), Public Confidence tick (`03` §4.4), Exposure model (`03` §6.1), Operation resolution (`03` §7, SIM-T20/T22), cost bands and tier gates (canon §6; `04-influence-economy.md` ECO-T07/T08), cultural tags `state-media` / `press-freedom` / `low-trust` (`02-world-atlas.md` ATLAS-TAGS), regional bonuses CHA-, COR-, TSI-BONUS (`02`), conditional doctrine rider rule and hidden synergy system (`upgrades/economy.md`), `op.payload.rider:<opType>` (`upgrades/economy.md`).
> **Feeds:** `16-balancing.md` (all TUNING tables), `07-politics-elections.md` (swing stack), `08-events-*.md` (the `expose` event tag, binding), `09-news-feed.md` (tone hooks only), `13-meta.md` (Backlash archetype hooks — The Chorus), `upgrades/culture.md` (the paired build).
>
> The organization does not tell Orbis what to think. It decides what Orbis will be thinking about, and sells advertising against it.

> New Canon: The Media tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **455 IP** — a permitted variance from ECO-T07's default 4/4/4/2/1 ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; the T5 capstone requires **both** T4 nodes. A cross-TREE prereq edge (MED-C4's OR-parent in Intelligence) never satisfies a tier gate — gates count Media nodes only. At 455 this tree keeps `upgrades/intelligence.md`'s declared catalog total of **4,613 IP** (final matrix: `16-balancing.md` BAL-T18a) intact.

> New Canon: **Backlash tags.** A Doctrine trade-off may carry the marker `BACKLASH:Media` or `BACKLASH:Culture`. Backlash effects resolve through the normal modifier/event machinery, but `13-meta.md` binds archetype hooks to the tags: **The Chorus** applies `BACKLASH:Media` effects at **×0** (canon §5.2 "immune to Media backlash") and `BACKLASH:Culture` effects at **×2** ("weak to Culture backlash"). No other archetype scales them at release.

> New Canon: New registry keys added to the `03` §3.3 registry: **`expose.exposure.add`** (pts; adds to the Exposure amount of exposé events and 06 exposé actions originating in scoped regions, applied **before** the §6.1 phase/difficulty multipliers; floor +1.0 per exposé; regional surcharges — ARL-BONUS +1, MAR-BONUS +2, `press-freedom` +1 — apply after and are untouched) and **`flashpoint.clock.add`** (days; added to the SIM-T25 escalation clock of scoped Flashpoints, scope-able by source type and region). Binding on `08-events-*.md`: every exposé-class event carries the event tag `expose`, so `event.weight.mult:expose` (existing key family) governs its draw weight; the `press-freedom` +30% chance and `state-media` −40% chance from ATLAS-TAGS compose multiplicatively with it in 08's weighting.

> New Canon: **Clandestine nodes.** Underground Press nodes marked *clandestine* are exempt from the ATLAS-TAGS `state-media` haircut ("Media Doctrine node effects −25% in this region") — samizdat does not run on licensed presses. MED-C5 cancels the haircut for **all** Media nodes in `state-media` regions.

> New Canon: This tree uses the **conditional doctrine rider** rule defined in `upgrades/economy.md` (region-state-scoped modifiers re-evaluated daily at tick step 8b, zero RNG). Tag-scoped riders (e.g., "in `press-freedom` regions") resolve to the fixed region set at purchase — tags are static (`02` §2) — unless a storyline adds a tag, in which case the daily re-evaluation picks the region up.

---

## 1. Tree identity

- **Fantasy:** every editor owes you a favor, every feed owes you its ranking function, and every banned newspaper is printed on your paper. The Director never appears in the news because the Director *is* the news, upstream of it.
- **Strategic role:** the **Public Confidence and narrative tree**. Media is the largest writer of `pc.daily.add` and `election.swing.add` (ECO-T17: "Directorate archetype and Media tree stack swing"), the master of the Media Blitz and Disinformation Operations, and the only tree that touches `exposure.passive.mult` — its capstone is the one `03` §6.1 promises ("one Media doctrine capstone sets ×0.5 permanently"). It manages the K_P dial from both sides: Broadcast Capture raises Public Confidence to bury Resistance (U_occ, `03` §4.2.1), while Platform Algorithms buys raw `inf.growth.mult` so the K_P damping never stalls the map.
- **What it does NOT do:** no `operative.cap.add` (the budget is closed: Intelligence +3 / Security +3 / Administration +2, per `upgrades/intelligence.md`), no `grip.add` or erosion work (Security), no standing `exposure.daily.add` scrub (Economy's Shell branch), no income keys, no route or chokepoint effects (Infrastructure), no election cycles or faction machinery (07 owns those; Media only writes swing and Levers success).
- **Counters (what beats this tree):** `state-media` regions blunt it by −25% until MED-C5; `high-trust` regions halve Disinformation effect (ATLAS-TAGS); `press-freedom` regions punish the loud branches with +30% exposé chance and the MED-B4 backlash; resistance exposé actions (`06`) and hostile elections (SIM-T27: `intel.daily.add +0.20`) attack exactly the stats Media rents rather than owns. The Meridian Files ratchet (×1.25) is untouched by anything in this tree — Media mutes Commission Aletheia's tick, not the consortium.
- **Built-in tension:** attention is Heat. The capture branches run net +3 `heat.add` and their backlash trade-offs make lost ground loud. Media wins the argument; Economy's Shell branch pays for the room.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **A — Broadcast Capture** | mastheads, anchor desks, editorial boards | Public Confidence engine; Media Blitz mastery; exposé defense |
| **B — Platform Algorithms** | feeds, ranking functions, sentiment data | Influence growth in developed regions; the election swing stack |
| **C — Underground Press** | samizdat, pirate radio, deniable wire services | entry into `state-media` autocracies; Exposure attribution control |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:media:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7); hover cards show exact registry writes, the node's synergy-tag keywords, and — for conditional riders — the current qualifying regions; clandestine chips carry a small unmarked-envelope glyph; Backlash trade-offs render in crimson with the tag name. **Interactions:** modifier stack (`03` §3), PC/Influence ticks (`03` §4), Exposure (`03` §6.1), elections (`07`), Heat (`03` §6.4).

---

## 2. Roster

TUNING: **MED-T00 — Media tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| MED-B2 | Sentiment Panels | `sentiment-panels` | Platform Algorithms | T1 | 8 | — | `op.success.add:Election Levers`, `election.swing.add` |
| MED-A1 | The Morning Consensus | `the-morning-consensus` | Broadcast Capture | T1 | 10 | — | `op.success.add:Media Blitz`, `op.cost.mult:Media Blitz` |
| MED-C2 | Pirate Frequencies | `pirate-frequencies` | Underground Press | T1 | 10 | — | `op.success.add:Disinformation` |
| MED-B1 | Feed Placement | `feed-placement` | Platform Algorithms | T1 | 12 | — | `inf.growth.mult`, `heat.add` |
| MED-C1 | Mimeograph Cells | `mimeograph-cells` | Underground Press | T1 | 12 | — | `inf.growth.mult` (state-media scope) |
| MED-B3 | Recommendation Cascade | `recommendation-cascade` | Platform Algorithms | T2 | 15 | B1 **or** B2 | `inf.growth.mult` (DevTier condition) |
| MED-A2 | Anchor Chairs | `anchor-chairs` | Broadcast Capture | T2 | 18 | A1 | `pc.daily.add` |
| MED-C3 | The Grey Wire | `the-grey-wire` | Underground Press | T2 | 18 | C1 **or** C2 | `exposure.region.mult` |
| MED-C4 | Whisper Networks | `whisper-networks` | Underground Press | T2 | 21 | C1 **or** INT-B2 (cross-tree) | `res.growth.mult`, `flashpoint.clock.add` |
| MED-C5 | The Night Edition | `the-night-edition` | Underground Press | T3 | 28 | C3 **or** C4 | state-media haircut cancel, `inf.growth.mult` |
| MED-A3 | The Standards Desk | `the-standards-desk` | Broadcast Capture | T3 | 30 | A2 **or** C3 | `event.weight.mult:expose`, `expose.exposure.add`, `heat.add` |
| MED-B4 | The Amplification Engine | `the-amplification-engine` | Platform Algorithms | T3 | 34 | B3 | `election.swing.add`, `op.payload.rider:Media Blitz` |
| MED-A4 | The Consolidated Signal | `the-consolidated-signal` | Broadcast Capture | T4 | 55 | A3 | `pc.daily.add`, `res.growth.mult` |
| MED-B5 | The Quiet Referendum | `the-quiet-referendum` | Platform Algorithms | T4 | 60 | B4 | `election.swing.add`, `op.success.add:Election Levers` |
| MED-X1 | The Ministry of Attention | `the-ministry-of-attention` | capstone | T5 | 124 | A4 **and** B5 | `exposure.passive.mult`, `inf.growth.mult`, `event.weight.mult:expose` |

Tier subtotals: T1 = 52 (8+10+10+12+12) · T2 = 72 (15+18+18+21) · T3 = 92 (28+30+34) · T4 = 115 (55+60) · T5 = 124 · **Tree total = 455 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓).

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent. `INT-B2` is a cross-TREE parent (Intelligence: Listening Posts) — it satisfies the edge, never the gate.

```
T5                            +----------------------------------------+
                              |  X1  THE MINISTRY OF ATTENTION    124  |
                              +-------------------+--------------------+
                              requires BOTH:     A4  and  B5
                                   |                          |
T4        +------------------------+-------+   +--------------+------------+
          | A4 THE CONSOLIDATED SIGNAL  55 |   | B5 THE QUIET REFERENDUM 60|
          +------------------------+-------+   +--------------+------------+
                                   |                          |
T3   +-----------------------------+--+  +--------------------+------+  +------------------------+
     | A3 THE STANDARDS DESK        30|  | B4 THE AMPLIFICATION      |  | C5 THE NIGHT EDITION 28|
     +---+----------------------+-----+  |    ENGINE              34 |  +---+----------------+---+
    or>  /                       \ <or   +------------+--------------+ or>  /                \ <or
T2  +---+------------+  +--------+-----+  +-----------+----------+  +-----+--------+  +------+---------+
    | A2 ANCHOR      |  | C3 THE GREY  |  | B3 RECOMMENDATION    |  | C3 (same     |  | C4 WHISPER     |
    |    CHAIRS   18 |  |    WIRE   18 |  |    CASCADE        15 |  |  node, left) |  |    NETWORKS 21 |
    +---+------------+  +--+--------+--+  +---+--------------+---+  +--------------+  +--+----------+--+
        |              or> /         \ or>   /                \ <or                  or> /           \ <or
T1  +---+------------+ +--+---------+ +-----+--------+  +------+-------+  +------------+--+   [INT-B2 LISTENING
    | A1 THE MORNING | | C1 MIMEO-  | | B1 FEED      |  | B2 SENTIMENT |  | C2 PIRATE     |    POSTS  — cross-
    |    CONSENSUS 10| |    GRAPH   | |    PLACEMENT |  |    PANELS  8 |  |    FREQUENCIES|    tree OR-parent]
    +----------------+ |    CELLS 12| |           12 |  +--------------+  |            10 |
                       +------------+ +--------------+                    +---------------+
```

Reading: A-branch is a chain, but A3 also opens from C3 (the standards desk can be built on the grey wire's clip files — the cross-branch edge). B3 opens from either Platform T1; C3 from either Underground T1; C4 from Mimeograph Cells **or** Intelligence's Listening Posts (signals feed rumor mills); C5 from either Underground T2. The capstone forces a Broadcast + Platform double-deep — the Underground Press is the tree's independent wing, done at T3.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any; Backlash trade-offs carry their tag) → **Regional / tag modifiers** (where applicable) → **Synergy tags** (hover-card keywords, doc metadata only) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated.

### Branch A — Broadcast Capture

#### MED-A1 — The Morning Consensus — T1 · 10 IP · prereq: none

Six flagship dailies, four breakfast broadcasts, one line to take. By noon it is not a line; it is the weather.

TUNING: MED-A1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.success.add +8` scope `opType:Media Blitz` (base 80% → 88%); `op.cost.mult ×0.75` scope `opType:Media Blitz` (base 8 → 6 IP, before ECO-T10 surcharges) |
| Trade-off | — |
| Synergy tags | `blitz`, `public-confidence`, `tempo` |
| Hidden | HIDDEN: participates in **Bread and Broadcasts** (§6) with CUL-A2 |
| UI surface | Media Blitz launcher shows modified P and struck-through cost |
| Interactions | Operation success (`03` §7.3) and EV (`04` ECO-T17 — the Blitz "cheap tempo" line gets ~40% cheaper per PC point); repeat-op surcharge (`04` ECO-T10: 8 × 1.25 × 0.75 = 7.5 → 8 on chain-casting — the surcharge still bites); `low-trust` tag (+25% Blitz effect) multiplies on the payload side (`02` ATLAS-TAGS) |

#### MED-A2 — Anchor Chairs — T2 · 18 IP · prereq: A1

The trusted face is on a ten-year contract, and the contract is in a drawer in your building. Trust renews annually; the drawer does not open.

TUNING: MED-A2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b); Corvado rider continuous while owned |
| Effect | `pc.daily.add +0.10` in every region with Influence ≥ 25 (Entrenched+) — Public Confidence equilibrium +2 there (SIM-T12 convergence 0.05) |
| Trade-off | — (emergent: +2 PC costs ≈ ×0.988 Influence growth via K_P, `03` §4.1 — the branch's standing tax) |
| Regional / tag | **Corvado**: the COR-BONUS Carnival Pulse hangover modifier (days 181–195) softens from Stability **−5 to −2** — your anchors keep the glow going |
| Synergy tags | `public-confidence`, `stability`, `consolidation` |
| Hidden | HIDDEN: participates in **The Longest Serot** (see `upgrades/culture.md` §6) with CUL-A2 |
| UI surface | Region panel PC trend itemizes the source; Corvado Region panel shows a rider chip on the carnival countdown |
| Interactions | Public Confidence tick (`03` §4.4); U_occ suppression (`03` §4.2.1 — PC ≥ 50 zeroes the "occupied feeling" term); S_eq (`03` §4.3, PC weight 0.25); COR-BONUS (`02`); elections read PC (`07`) |

#### MED-A3 — The Standards Desk — T3 · 30 IP · prereq: A2 or C3

Every newsroom has a desk that decides what is "ready to run." Yours decides what is ready to be forgotten.

TUNING: MED-A3
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | In every region with Influence ≥ 25: `event.weight.mult:expose ×0.70` (08 draws fewer exposé events there) and `expose.exposure.add −1.0` (exposés that do land pay canon +1..+5 minus 1, floor +1.0, before §6.1 multipliers; ARL/MAR/`press-freedom` surcharges unaffected) |
| Trade-off | `heat.add +2` — media ownership registries are public documents |
| Synergy tags | `exposure-control`, `expose`, `consolidation` |
| UI surface | Reckoning tab source breakdown shows the weight and amount discounts per line; Heat bar hover itemizes the +2 |
| Interactions | Exposure event channel (`03` §6.1); 08 event weighting (the `expose` tag binding, header New Canon); resistance exposé actions (`03` §4.2.3 / `06` — the −1.0 applies to those too); `press-freedom` regions half-cancel it (+1 surcharge after the subtraction) |

#### MED-A4 — The Consolidated Signal — T4 · 55 IP · prereq: A3

Forty mastheads, one owner of record, no record. The op-eds disagree with each other on schedule.

TUNING: MED-A4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Backlash fires on state transition |
| Effect | In every region with Influence ≥ 60 (Dominated+): `pc.daily.add +0.15` (with A2: +0.25 → PC equilibrium +5) and `res.growth.mult ×0.90` |
| Trade-off | **BACKLASH:Media** — when a region with Influence ≥ 60 falls below 60 (loses Dominated), the freed press converts: one-time Resistance **+3.000** and an exposé Flashpoint spawns there (deterministic, max once per region per 360 days). When the signal breaks, everyone remembers what it drowned |
| Synergy tags | `public-confidence`, `resistance-control`, `backlash` |
| UI surface | Region panel modifier list; the Backlash firing posts a ticker headline and the Flashpoint pulse |
| Interactions | PC and Resistance ticks (`03` §4.4/§4.2); Flashpoint spawning (`03` §9.2, exposé source: escalations pay +1.0 Exposure each); Mandate of Silence support (canon §5.4 — high PC holds Controlled states); The Chorus ignores the Backlash (13-meta hook, header New Canon) |

### Branch B — Platform Algorithms

#### MED-B1 — Feed Placement — T1 · 12 IP · prereq: none

The third story a person sees decides what the first two meant. You sell the third slot to yourself, at cost.

TUNING: MED-B1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `inf.growth.mult ×1.10` (global, all 24 regions) |
| Trade-off | `heat.add +1` — ranking anomalies are a statistician's breadcrumb. (This node is the "Media T1" worked into `03` §11.1's Day-14 trace — the illustrative example is hereby the real node) |
| Synergy tags | `growth`, `tempo`, `heat` |
| UI surface | Region panel dI/day breakdown; Heat bar hover |
| Interactions | Influence growth (`03` §4.1 — multiplies every K-factor product); Heat → Exposure (`03` §6.4, +1 Heat = +0.004%/day); stacks multiplicatively with INT-B3's ×1.05 and MED-X1's ×1.05 |

#### MED-B2 — Sentiment Panels — T1 · 8 IP · prereq: none

Eleven thousand citizens, paid in coupons, polled nightly, and never once asked what they think. What they *will* think is the deliverable.

TUNING: MED-B2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); swing consumed at election resolution |
| Effect | `op.success.add +5` scope `opType:Election Levers` (base 65% → 70%); `election.swing.add +1` (global; `07` consumes at every election) |
| Trade-off | — |
| Synergy tags | `election`, `swing`, `tempo` |
| UI surface | Election Levers launcher shows modified P; election popups itemize the +1 swing line |
| Interactions | Elections (`07`; SIM-T27 difficulty lean −8 on Brutal — this is the cheapest counterweight); Operation success (`03` §7.3); Chandara Mosaic meter (CHA-BONUS: any owned Media node lights the tree's cell, +0.02/day growth there — this 8 IP chip is the tree's cheapest key to it) |

#### MED-B3 — Recommendation Cascade — T2 · 15 IP · prereq: B1 or B2

The algorithm does not persuade anyone. It introduces people who were going to persuade each other and takes attendance.

TUNING: MED-B3
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (Development can move via `dev.tier.add` events) |
| Effect | `inf.growth.mult ×1.08` in every region with Development Tier ≥ 4 — the cascade needs handsets. Day-1 qualifiers include all four Vespria regions (Arlenne, Norvela, Solmara, Kestrel Isles), Tsingara, and Okaru; the full tier roster lives in `02` |
| Trade-off | — |
| Synergy tags | `growth`, `development`, `platform` |
| Hidden | HIDDEN: **The Second Screen** (§6) drops the threshold to Tier ≥ 3 |
| UI surface | Region panel dI/day breakdown where live; Doctrines tab hover card lists current qualifying regions |
| Interactions | Influence growth (`03` §4.1 — targeted exactly where K_P and Intelligence Activity are worst, the tree's hard-target statement); Development tier system (`03` §5.5); MBA-BONUS Leapfrog (`02` — Mbaza reaching Tier 4 switches this node on there mid-run) |

#### MED-B4 — The Amplification Engine — T3 · 34 IP · prereq: B3

Outrage is a renewable resource. The engine harvests it, refines it, and ships it to the precincts that decide things.

TUNING: MED-B4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); rider fires per successful Media Blitz; Backlash continuous |
| Effect | `election.swing.add +3` (global; with B2: +4); `op.payload.rider:Media Blitz` = `{inf.growth.add, ADD, +0.10, region, 30d}` — every successful Blitz leaves an algorithmic residue on top of its SIM-T22 payload (crit ×1.5 → +0.15) |
| Trade-off | **BACKLASH:Media** — `res.growth.mult ×1.05` in the six `press-freedom` regions (Arlenne, Norvela, Kestrel Isles, Chandara, Australis, Maruwai): the outrage machine feeds both sides |
| Regional / tag | **Chandara**: while owned, Media Doctrine region-scoped modifiers in Chandara are exempt from CHA-BONUS The Unbossable's ×0.5 dampening (the feeds localize in twenty-two languages); they still light the Mosaic meter |
| Synergy tags | `election`, `swing`, `blitz`, `backlash` |
| UI surface | Blitz resolution popup lists the rider; election popups itemize swing; Chandara Region panel shows the exemption chip |
| Interactions | Elections (`07` — stacks with Election Levers' +12, SIM-T22); Operation payloads (`03` SIM-T22); Resistance growth (`03` §4.2 — the Backlash multiplies with `civic-protest` +20% in Chandara: pick your poison); CHA-BONUS (`02`) |

#### MED-B5 — The Quiet Referendum — T4 · 60 IP · prereq: B4

Nobody rigs the count anymore; that was always the crude part. You rig the question, a year in advance, in everyone's pocket.

TUNING: MED-B5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); trade-off fires at each Election Levers launch |
| Effect | `election.swing.add +5` (global; tree total +9; +21 with a successful Election Levers); `op.success.add +10` scope `opType:Election Levers` (base with B2: 65% → 80%) |
| Trade-off | Each Election Levers launch adds Exposure eventGain **+1.0** at launch day, attributed to the target region (`exposure.region.mult` applies) — bought elections leave receipts |
| Synergy tags | `election`, `swing`, `exposure` |
| UI surface | Levers launcher shows modified P and a crimson "+1.0 Exposure on launch" line; Reckoning tab attributes the receipts |
| Interactions | Elections (`07` — a +21 stack beats SIM-T27's Brutal −8 lean with margin; ECO-T02's once-per-cycle Levers Windfall still caps farming); Exposure (`03` §6.1 — the receipt is gross-side, Pattern ×1.25 applies); Disinformation (`03` SIM-T22 regional ×0.3 discounts the receipt if pre-laid) |

### Branch C — Underground Press

#### MED-C1 — Mimeograph Cells — T1 · 12 IP · prereq: none

In five capitals the only paper the censor never reads is the one printed in his brother-in-law's basement. You bought the basement years ago.

TUNING: MED-C1
| Field | Value |
|---|---|
| Trigger | Purchase; region-scoped riders to the five `state-media` regions (Velgrad, Qassara, Ashkara, Tsingara, Okaru) |
| Effect | `inf.growth.mult ×1.08` in `state-media` regions. **Clandestine**: exempt from the state-media −25% haircut — the full ×1.08 lands |
| Trade-off | — |
| Synergy tags | `state-media`, `growth`, `clandestine` |
| UI surface | Region panel dI/day breakdown in the five regions; chip carries the unmarked-envelope glyph |
| Interactions | Influence growth (`03` §4.1); ATLAS-TAGS `state-media` (`02` — this branch is the tree's answer to it); cross-tree OR-parent for CUL-C4 Rumor Cartography (`upgrades/culture.md` — underground presses share distribution) |

#### MED-C2 — Pirate Frequencies — T1 · 10 IP · prereq: none

A trawler-mounted transmitter has no license, no schedule, and no owner. It has excellent ratings.

TUNING: MED-C2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.success.add +6` scope `opType:Disinformation` (base 65% → 71%). **Clandestine** |
| Trade-off | — |
| Synergy tags | `disinformation`, `exposure-control`, `clandestine` |
| UI surface | Disinformation launcher shows modified P |
| Interactions | Operation success (`03` §7.3); Exposure suppression economics (`04` ECO-T17: Disinformation breaks even at P ≈ 55 — this node moves its IP-per-Exposure-point ~15%); the Reckoning global variant (`exposure.passive.mult ×0` for 10d, SIM-T22) succeeds more often when it matters most |

#### MED-C3 — The Grey Wire — T2 · 18 IP · prereq: C1 or C2

A wire service with no address distributes twelve true stories a day and one construction. Subscribing outlets cannot tell which is which, and neither can subpoenas.

TUNING: MED-C3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `exposure.region.mult ×0.90` (global — discounts the wealthy-press drip and every region-attributed Exposure event, including failed ops and exposés). **Clandestine** |
| Trade-off | — |
| Synergy tags | `exposure-control`, `attribution`, `clandestine` |
| Hidden | HIDDEN: participates in **Hall of Mirrors** (§6) with INT-A4 |
| UI surface | Reckoning tab source breakdown shows the wire discount per line |
| Interactions | Exposure drip and exposé math (`03` §6.1); multiplies with ECN-A2's ×0.85 and ECN-X1's ×0.7 (full stack ×0.536) and Disinformation's regional ×0.3; cross-branch parent for MED-A3 |

#### MED-C4 — Whisper Networks — T2 · 21 IP · prereq: C1 or INT-B2 (cross-tree)

Every rumor in a held city passes through six mouths you pay and one you married in. Stories that displease you die of natural causes.

TUNING: MED-C4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | In every region with Influence ≥ 40: `res.growth.mult ×0.93` and `flashpoint.clock.add +3` scope exposé-source Flashpoints (Standard escalation clock 10 → 13 days there; SIM-T25) |
| Trade-off | — |
| Synergy tags | `resistance-control`, `flashpoint`, `rumor` |
| UI surface | Region panel dR/day breakdown; exposé Flashpoint hover shows the stretched clock with the doctrine source |
| Interactions | Resistance growth (`03` §4.2); Flashpoint escalation (`03` §9.2 — three extra days per re-arm is 9 days of slack per Flashpoint, and more ECO-T03 "resolved before escalation" Windfalls inside the 2/region/360d cap); the cross-tree edge (INT-B2 Listening Posts) exists because signals feed rumor mills — it satisfies the drawn edge, not the tier gate |

#### MED-C5 — The Night Edition — T3 · 28 IP · prereq: C3 or C4

The censored papers reprint your banned one to know what they are denying. Circulation figures are a state secret because they exceed the official press.

TUNING: MED-C5
| Field | Value |
|---|---|
| Trigger | Purchase; riders to the five `state-media` regions; Tsingara rider fires per qualifying op success |
| Effect | In `state-media` regions (Velgrad, Qassara, Ashkara, Tsingara, Okaru): the ATLAS-TAGS −25% Media Doctrine haircut is **cancelled for all Media nodes** (not just clandestine ones); `inf.growth.mult ×1.06` in those regions (with C1: ×1.1448) |
| Trade-off | — |
| Regional / tag | **Tsingara**: each successful Media Blitz or Disinformation in Tsingara grants **+2 Standing** (the TSI-BONUS Party Congress currency, normally +5 per Infiltrate success) — the Party reads the Night Edition too |
| Synergy tags | `state-media`, `growth`, `clandestine` |
| UI surface | The five Region panels show the haircut-cancel chip; Tsingara's Standing bar itemizes the rider |
| Interactions | ATLAS-TAGS `state-media` (`02`); TSI-BONUS Standing and Party Congress (`02` §4.14); Influence growth (`03` §4.1); note the tag's exposé chance −40% is untouched — autocracies stay quiet places to work |

### Capstone

#### MED-X1 — The Ministry of Attention — T5 · 124 IP · prereq: A4 and B5 (both T4s)

There is no ministry, no minister, and no building; there is a spreadsheet of what eight billion people will notice this week. Commission Aletheia holds hearings; the Ministry decides their time slot.

TUNING: MED-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `exposure.passive.mult ×0.5` (permanent — Commission Aletheia's Reckoning tick +0.20 → **+0.10**/day before the Meridian ×1.25; this is the capstone promised by `03` §6.1); `inf.growth.mult ×1.05` (global; with B1: ×1.155); `event.weight.mult:expose ×0.85` (global; with A3 in Entrenched+ regions: ×0.595) |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here) |
| Synergy tags | `exposure-control`, `growth`, `capstone` |
| UI surface | Gold-rimmed capstone chip; the Reckoning tab passive-tick line shows the halved value with the capstone source; end-of-game report notes the Ministry in the legacy summary |
| Interactions | Exposure (`03` §6.1 — on Standard during The Reckoning the halving is worth 0.20 × 0.5 × 1.25 = **−0.125%/day**, ≈ 125 extra days per 15.6 points of headroom; stacks multiplicatively with Disinformation's global ×0 window); The Meridian Files ratchet is untouched — the Ministry schedules the Reckoning, it does not repeal it; 08 event weighting; Influence growth (`03` §4.1) |

---

## 5. Regional modifiers (summary)

TUNING: **MED-T20 — Media tree regional riders**

| Region / tag set | Node | Rider (exact) |
|---|---|---|
| **Corvado** | MED-A2 | COR-BONUS hangover Stability modifier −5 → **−2** (days 181–195) |
| **Chandara** | MED-B4 | Media region-scoped modifiers exempt from CHA-BONUS ×0.5 dampening |
| **Tsingara** | MED-C5 | +2 Standing per successful Media Blitz or Disinformation in Tsingara |
| `state-media` set (Velgrad, Qassara, Ashkara, Tsingara, Okaru) | MED-C1 / MED-C5 | ×1.08 growth (clandestine); haircut −25% cancelled tree-wide; +×1.06 growth |
| `press-freedom` set (Arlenne, Norvela, Kestrel Isles, Chandara, Australis, Maruwai) | MED-B4 | BACKLASH:Media `res.growth.mult ×1.05` |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; tag-set riders list on each member region's tag tooltip. **Interactions:** each rider binds this tree to a `02` regional bonus or ATLAS-TAGS entry (COR-, CHA-, TSI-BONUS; `state-media`; `press-freedom`) and through it to Public Confidence, elections, Standing, or Exposure.

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation. **Soft Collateral** (ECN-C3 + any 3 Media nodes → `election.swing.add +2` in Economy < 50 regions) is defined in `upgrades/economy.md` and cross-listed here — any three chips on this page arm it.

TUNING: **MED-T21 — Media hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **Hall of Mirrors** | MED-C3 The Grey Wire + INT-A4 The Cutout Exchange | additional `op.success.add +6` and `op.cost.mult ×0.85` scope `opType:Disinformation` — the wire prints the legend the cutouts need |
| **The Second Screen** | MED-B3 Recommendation Cascade + any **2** Technology Doctrine nodes | B3's qualifying threshold drops from Development Tier ≥ 4 to **Tier ≥ 3** (adds Meknara, Chandara, Patagora, Corvado and peers at Day 1) |
| **Bread and Broadcasts** | MED-A1 The Morning Consensus + CUL-A2 Festival Charters | additional `op.payload.rider:Media Blitz` = `{stab.daily.add, ADD, +0.05, region, 20d}` — the concert special airs right after the news |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Regional broadcasters report record goodwill after festival season"), gold link line between chips, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Intelligence (`upgrades/intelligence.md`), Technology (node count only), Culture (`upgrades/culture.md`), and Economy (Soft Collateral); through them to Disinformation economics (`04` ECO-T17), Development tiers (`03` §5.5), and Stability (`03` §4.3).

---

## 7. Aggregates & audit

TUNING: **MED-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `inf.growth.mult` global | ×1.155 (B1 × X1) | ×1.247 in DevTier ≥ 4; ×1.322 in `state-media` regions (× C1 × C5) |
| `pc.daily.add` | +0.10 (I≥25) +0.15 (I≥60) → +0.25 stacked | PC equilibrium +5 in Dominated+ regions; K_P cost ≈ ×0.97 growth there |
| `election.swing.add` | **+9 global** (B2+B4+B5) | +21 with Election Levers; +11 with Soft Collateral in poor regions |
| Election Levers | success +15 (base 80), +1.0 Exposure per launch | ECO-T02 Windfall still once per region per cycle |
| Media Blitz | success +8 (base 88), cost 6 IP, payload +0.10/30d rider | ×2 payload during Serot in Corvado (COR-BONUS) |
| Disinformation | success +6 (base 71); +12 and ×0.85 cost with Hall of Mirrors | pairs with ECN-A4's ×0.75 cost |
| Exposure kit | `exposure.region.mult ×0.90`; `event.weight.mult:expose ×0.595` (I≥25) / ×0.85 global; `expose.exposure.add −1.0` (I≥25); `exposure.passive.mult ×0.5` | the Meridian ×1.25 ratchet is never touched |
| `res.growth.mult` | ×0.93 (I≥40) × ×0.90 (I≥60) = ×0.837 deep; ×1.05 `press-freedom` (Backlash) | prevention only — no decay keys |
| `flashpoint.clock.add` | +3, exposé source, I≥40 regions | Standard clock 10 → 13 d |
| Heat net | **+3** (+1 B1, +2 A3) | +0.012%/day Exposure; Economy's Shell branch is the intended offset |

**Trigger:** continuous. **UI surface:** Reach/Grip/Heat hover itemization; Reckoning tab source breakdown carries four Media lines late-game. **Interactions:** the whole table routes through `03` §4/§6 and `07`; audit note for `16-balancing.md`: the full-tree Exposure kit (weight ×0.595, amount −1.0, attribution ×0.90, passive ×0.5) is deliberately multiplicative with Economy's Shell branch but **cannot** produce net-negative daily Exposure by itself — it owns no `exposure.daily.add`, so the canon −0.5/day decline cap is reachable only through Operations and Economy. No IP-income keys exist in this tree (the `04` §8.1 anti-snowball posture: Media buys reach, never revenue).

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — The Morning Line (tempo opening).** A1 (10) + B2 (8) → A2 (18) + B3 (15). Total **51 IP**, complete ≈ Day 250 (10 Ombre 2041). Cheap Blitzes at 88%, +1 swing everywhere, PC +2 in everything Entrenched, and ×1.08 growth across the developed world. The generalist opening for a Vespria start; it also lights the Media cell of Chandara's Mosaic for 8 IP. Weakness: nothing here suppresses Exposure — a botch streak hurts exactly as much as before.

**Build 2 — Samizdat First (autocracy entry).** C1 (12) + C2 (10) → C3 (18) + C4 (21) → C5 (28). Total **89 IP**, complete ≈ Day 400 (10 Corun 2042). The five `state-media` regions (Velgrad, Qassara, Ashkara, Tsingara, Okaru) grow at ×1.1448 with the −25% haircut cancelled, region-attributed Exposure runs at ×0.90, and exposé Flashpoints in held regions escalate on a 13-day clock. The correct spine for a Zarova/Khaldera-first map and the natural pair for Intelligence's Faces in the Crowd build (INT-B2 also opens C4's edge).

**Build 3 — The Referendum Machine (election dominance).** B2 (8) + B1 (12) → B3 (15) + A2 (18) → B4 (34) + A3 (30) → B5 (60). Total **177 IP**, complete ≈ Day 650–700 (10 Ender 2042 at median pace). A permanent +9 swing with Levers at 80% success turns SIM-T27's 720-day cycles into a schedule of friendly payloads (`inf.growth.mult ×1.15` + `intel.daily.add −0.10` per win, 720d). This is The Directorate's tree — its election-ops bonus stacks under everything here. Cost of doing business: +1.0 Exposure per Levers launch and the `press-freedom` Backlash; on Brutal, budget a Disinformation before each campaign.

**Counters to expect.** Resistance answers Media with exposé actions (`06`) — every point of PC you rent is repossessed the week a Front forms (−0.15 PC/day at R ≥ 60, SIM-T12). Hostile election results (+0.20 `intel.daily.add`, 720d) directly attack the K_A that Platform growth depends on — the swing stack is therefore defense, not luxury. On Mythic, The Meridian Files forms at Exposure 25 and this tree's ratchet-blindness shows: buy the Underground branch before the Broadcast branch, not after.

**Capstone timing.** A4 + B5 cost 115 together; The Ministry of Attention (124) lands ≈ Day 950–1100 (10 Novem 2043 – 20 Veld 2044) if Media is the primary tree. During The Reckoning it is worth ≈ −0.125%/day against Commission Aletheia's tick plus a ~40% cut in exposé volume across held regions — combined with Mirror Banks and the Silent Exchequer (`upgrades/economy.md`), the three capstones are the only stack in the catalog that makes Exposure 85 a place you can live.

**Archetype notes.** The Chorus (canon §5.2) takes this tree's Backlash rows at ×0 — A4 and B4 become strictly better for it — but remember its Culture weakness is the mirror. The Syndicate profits nothing here (no Windfall keys); The Combine's +15% op Exposure makes B5's receipts pricier.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| MED-T00 | Roster, costs, prereqs |
| MED-A1..A4, MED-B1..B5, MED-C1..C5, MED-X1 | Per-node effect blocks (15) |
| MED-T20 | Regional riders |
| MED-T21 | Hidden synergies |
| MED-T22 | Whole-tree aggregates |
