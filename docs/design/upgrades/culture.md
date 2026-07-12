# Upgrades — The CULTURE Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Culture** Doctrine tree (canon §3.4: "arts patronage, education, memetic engineering") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the Doctrine-side keys for Resistance *prevention* (spawn, occupied-feeling, and organization-threshold math).
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), Resistance model (`03` §4.2, SIM-T07/T08), Groundwork (`03` §5.3, SIM-T06), Windfall timing (`03` §9.1, SIM-T24) and values (`04-influence-economy.md` ECO-T03/T04), cost bands and tier gates (canon §6; `04` ECO-T07/T08), cultural tags `scholarly` / `youth-bulge` / `civic-protest` / `aging` (`02-world-atlas.md` ATLAS-TAGS), regional bonuses MEK-, COR-, OKA-, CHA-BONUS (`02`), conditional doctrine rider rule and hidden synergy system (`upgrades/economy.md`), the **Backlash tag system** (`upgrades/media.md`, New Canon), `res.spawn.mult` (introduced via `upgrades/intelligence.md` INT-T21 / the Security binding).
> **Feeds:** `16-balancing.md` (all TUNING tables), `06-resistance.md` (threshold-shift and spawn-suppression hooks), `13-meta.md` (The Order and The Chorus hooks), `upgrades/media.md` (the paired build).
>
> Security stops the crowd at the square. Culture makes sure the crowd was never coming, because it was at the festival, singing a song the organization commissioned in 2029.

> New Canon: The Culture tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **455 IP** — a permitted variance from ECO-T07's default 4/4/4/2/1 ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; the T5 capstone requires **both** T4 nodes. A cross-TREE prereq edge (CUL-C4's OR-parent in Media) never satisfies a tier gate. At 455 this tree keeps `upgrades/intelligence.md`'s declared catalog total of **4,613 IP** (final matrix: `16-balancing.md` BAL-T18a) intact. The MEK-BONUS Culture discount (−20% node IP cost while Meknara Influence ≥ 40, `02`) applies at debit time; all costs below are nominal.

> New Canon: New registry keys added to the `03` §3.3 registry: **`res.occupied.mult`** (×; multiplies the `0.14 × U_occ` occupied-feeling term of SIM §4.2.1 — the misery term `0.10 × U_S` and `res.growth.add` are untouched), **`res.tier.threshold.add`** (pts; shifts SIM-T07's organization hysteresis — both the gain thresholds 20/40/60 and the lose thresholds 15/35/55 — by its value; stacks additively with the `security-heavy` tag's +5, which is hereby defined as the same mechanism), **`groundwork.fill.mult`** (×; multiplies SIM-T06's Groundwork fill term `3.0 × pressure × K_reach × K_A × K_P`; decay is untouched), **`windfall.lifetime.add`** (days; added to a Windfall's lifetime at spawn, after regional lifetime multipliers — Australis's 2× rider yields 45 days — and only for bubbles spawned while owned; ECO-T04's decay window remains "the final 5 days of lifetime", so the full-value window widens by the same amount).

> New Canon: This tree uses the **conditional doctrine rider** rule (`upgrades/economy.md`) and the **Backlash tag system** (`upgrades/media.md`): The Chorus takes every `BACKLASH:Culture` row below at **×2** (canon §5.2 "weak to Culture backlash"); 13-meta owns the archetype hook.

---

## 1. Tree identity

- **Fantasy:** patron of the opera nobody knows is propaganda, publisher of the textbooks three generations learned the world from, author of the folk songs the police hum while dispersing a protest. The organization does not occupy Orbis; it becomes the furniture of Orbis's mind.
- **Strategic role:** the **Resistance-prevention and legitimacy tree**. Culture is the largest writer of `res.growth.mult` (the `03` §3.3 registry names "Culture doctrine" as its typical source), the only writer of `res.occupied.mult` and `res.tier.threshold.add`, and the only tree that pays down U_occ — the "occupied feeling" — at the formula. Its second business is consent: Public Confidence and Stability standing gains that make Controlled states hold themselves, feeding the Mandate of Silence victory (canon §5.4). Where Security cures Resistance, Culture vaccinates against it.
- **What it does NOT do:** no `operative.cap.add` (budget closed per `upgrades/intelligence.md`); no `op.success.add` / `op.cost.mult` / `op.duration.mult` for **any** Operation — the only Doctrine tree with zero tradecraft keys; no `res.decay.add` (Security's mandate; Culture prevents growth, it never disperses a formed cell); no Exposure keys of any kind; no election swing (Media/Diplomacy — Culture influences elections only through the PC that `07` reads).
- **Counters (what beats this tree):** formed Fronts — nothing here touches Resistance ≥ 60 erosion doubling (SIM-T05) or cell decay, so a map that is already red needs Security and Counter-Sweeps first; `civic-protest` regions (+20% Resistance growth, and the CUL-B4 Backlash) blunt the prevention math; `press-freedom` scrutiny makes B5's curricula a story; low-Economy regions starve the Patronage branch's preconditions (Stability inputs, SIM-T09). Elections counter it obliquely: hostile results write `res.decay.add −0.02` (SIM-T27), eroding the very quiet Culture buys.
- **Built-in tension:** legitimacy raises Public Confidence, and K_P (`03` §4.1) taxes growth for it — until CUL-A4 converts high PC back into growth. The tree's early game is slower maps that never catch fire; its late game is the cheapest Mandate clock in the catalog.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **A — Patronage** | festivals, foundations, honors lists | Public Confidence and Stability engine; Windfall quality-of-life; prestige plays |
| **B — Curriculum** | teacher colleges, archives, ministry syllabi | slow deep Influence growth; Groundwork seeding; Meknara axis |
| **C — Memetic Engineering** | icon design, folklore, engineered nostalgia | Resistance prevention at the formula: spawn, U_occ, tier thresholds |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost (MEK-BONUS −20% applies at debit while Meknara Influence ≥ 40) and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:culture:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7); hover cards show exact registry writes, synergy-tag keywords, and current qualifying regions for conditional riders; the Meknara discount renders as a struck-through price with a speaking-scroll glyph while active; the `scholarly` tag (+25% Culture node effects in Meknara, ATLAS-TAGS) is itemized on Meknara's Region panel per node. **Interactions:** modifier stack (`03` §3), Resistance model (`03` §4.2), PC/Stability ticks (`03` §4.3/§4.4), MEK-BONUS (`02`), Windfall pipeline (`04` §1.1).

---

## 2. Roster

TUNING: **CUL-T00 — Culture tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| CUL-C2 | Icon Design Bureau | `icon-design-bureau` | Memetic Engineering | T1 | 8 | — | `flashpoint.clock.add` |
| CUL-A1 | The Foundation Circuit | `the-foundation-circuit` | Patronage | T1 | 10 | — | `windfall.lifetime.add` |
| CUL-B1 | Teacher Colleges | `teacher-colleges` | Curriculum | T1 | 12 | — | `inf.growth.mult` (youth-bulge scope) |
| CUL-B2 | The Curatorium Fellowship | `the-curatorium-fellowship` | Curriculum | T1 | 12 | — | `groundwork.fill.mult` |
| CUL-C1 | Folk Revival Fronts | `folk-revival-fronts` | Memetic Engineering | T1 | 12 | — | `res.growth.mult` |
| CUL-A2 | Festival Charters | `festival-charters` | Patronage | T2 | 15 | A1 | `pc.daily.add` |
| CUL-B3 | Archive Fellowships | `archive-fellowships` | Curriculum | T2 | 16 | B1 **or** B2 | `inf.growth.mult` |
| CUL-C3 | The Common Story | `the-common-story` | Memetic Engineering | T2 | 18 | C1 **or** C2 | `res.occupied.mult` |
| CUL-C4 | Rumor Cartography | `rumor-cartography` | Memetic Engineering | T2 | 21 | C2 **or** MED-C1 (cross-tree) | `res.spawn.mult` |
| CUL-C5 | Manufactured Nostalgia | `manufactured-nostalgia` | Memetic Engineering | T3 | 26 | C3 **or** C4 | `res.tier.threshold.add`, `heat.add` |
| CUL-A3 | Prestige Commissions | `prestige-commissions` | Patronage | T3 | 30 | A2 **or** B3 | `stab.daily.add`, `pc.daily.add` |
| CUL-B4 | Ministry Curricula | `ministry-curricula` | Curriculum | T3 | 35 | B3 | `res.growth.mult`, `pc.daily.add` |
| CUL-A4 | The Laureate System | `the-laureate-system` | Patronage | T4 | 52 | A3 | `inf.growth.mult` (PC condition), `coh.eq.add`, `heat.add` |
| CUL-B5 | The Long Syllabus | `the-long-syllabus` | Curriculum | T4 | 58 | B4 | `res.growth.mult`, `intel.daily.add` |
| CUL-X1 | The Invisible Anthem | `the-invisible-anthem` | capstone | T5 | 130 | A4 **and** B5 | `res.growth.mult`, `res.spawn.mult`, `res.occupied.mult`, `pc.daily.add` |

Tier subtotals: T1 = 54 (8+10+12+12+12) · T2 = 70 (15+16+18+21) · T3 = 91 (26+30+35) · T4 = 110 (52+58) · T5 = 130 · **Tree total = 455 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓). No Operative grants, no income keys, no Exposure keys — see §1.

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent. `MED-C1` is a cross-TREE parent (Media: Mimeograph Cells) — it satisfies the edge, never the gate.

```
T5                            +--------------------------------------+
                              |  X1  THE INVISIBLE ANTHEM       130  |
                              +------------------+-------------------+
                              requires BOTH:    A4  and  B5
                                   |                        |
T4        +------------------------+-----+   +--------------+----------+
          | A4 THE LAUREATE SYSTEM    52 |   | B5 THE LONG SYLLABUS 58 |
          +------------------------+-----+   +--------------+----------+
                                   |                        |
T3   +-----------------------------+-+  +-------------------+----+  +---------------------------+
     | A3 PRESTIGE COMMISSIONS    30 |  | B4 MINISTRY            |  | C5 MANUFACTURED           |
     +---+----------------------+----+  |    CURRICULA        35 |  |    NOSTALGIA           26 |
    or>  /                       \ <or  +----------+-------------+  +---+-------------------+---+
T2  +---+------------+  +--------+-----+  +--------+-----------+  or>  /                     \ <or
    | A2 FESTIVAL    |  | B3 ARCHIVE   |  | B3 (same node,     |  +---+-------------+  +-----+----------+
    |    CHARTERS 15 |  |    FELLOW-   |  |     left)          |  | C3 THE COMMON  |  | C4 RUMOR       |
    +---+------------+  |    SHIPS  16 |  +--------------------+  |    STORY    18 |  |    CARTOGRAPHY |
        |               +--+--------+--+                          +--+----------+--+  |             21 |
        |              or> /         \ <or                       or> /           \    +--+----------+--+
T1  +---+------------+ +--+--------+ +--+-----------------+  +------+-------+  +------+---+  [MED-C1 MIMEOGRAPH
    | A1 THE FOUNDA- | | B1 TEACHER | | B2 THE CURATORIUM |  | C1 FOLK      |  | C2 ICON  |   CELLS — cross-
    |    TION        | |    COLLEGES| |    FELLOWSHIP  12 |  |    REVIVAL   |  |    DESIGN|   tree OR-parent
    |    CIRCUIT  10 | |         12 | +-------------------+  |    FRONTS 12 |  |    BUREAU|   for C4]
    +----------------+ +------------+                        +--------------+  |        8 |
                                                                               +----------+
```

Reading: A-branch chains A1 → A2 → A3 → A4, but A3 also opens from B3 (commissions endowed through the fellowships — the cross-branch edge). B3 opens from either Curriculum T1; C3 from either of C1/C2; C4 from Icon Design Bureau **or** Media's Mimeograph Cells (underground presses share distribution); C5 from either Memetic T2. The capstone forces a Patronage + Curriculum double-deep — Memetic Engineering is the tree's independent wing, done at T3.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any; Backlash trade-offs carry their tag) → **Regional / tag modifiers** (where applicable) → **Synergy tags** (hover-card keywords, doc metadata only) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated.

### Branch A — Patronage

#### CUL-A1 — The Foundation Circuit — T1 · 10 IP · prereq: none

Nine charitable foundations, forty galas a year, one donor of last resort. Generosity, properly scheduled, is indistinguishable from governance.

TUNING: CUL-A1
| Field | Value |
|---|---|
| Trigger | Per Windfall spawn while owned (permanent, global) |
| Effect | `windfall.lifetime.add +5` — Windfalls live 20 → **25 days** (Australis's 2× rider: 45); ECO-T04's decay stays on the final 5 days, so the full-value window widens 15 → 20 days |
| Trade-off | — |
| Synergy tags | `windfall`, `quality-of-life`, `patronage` |
| UI surface | Windfall tooltips show the extended lifetime with the doctrine source; the fade pulse still owns the last 3 days |
| Interactions | Windfall timing (`03` SIM-T24) and decay (`04` ECO-T04); saturation ledger unchanged (`04` ECO-T05 — collections, not lifetimes, drive it); anti-farm audit note: the 3-slot concurrent cap (`03`) still blocks new timed spawns while hoarding, so `04` §8.3 #9 stays closed |

#### CUL-A2 — Festival Charters — T2 · 15 IP · prereq: A1

Every held city gets a season: music month, harvest week, the night of lanterns. Attendance is voluntary, sincere, and measured.

TUNING: CUL-A2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b); Corvado rider continuous while owned |
| Effect | `pc.daily.add +0.10` in every region with Influence ≥ 25 (Entrenched+) — Public Confidence equilibrium +2 there (SIM-T12) |
| Trade-off | — (emergent: K_P taxes growth ≈ ×0.988 per +2 PC, `03` §4.1) |
| Regional / tag | **Corvado**: the COR-BONUS Carnival Pulse Serot modifier rises from Public Confidence **+10 to +14** — your guilds run the parade order |
| Synergy tags | `public-confidence`, `stability`, `festival` |
| Hidden | HIDDEN: participates in **The Longest Serot** (§6) with MED-A2, and in **Bread and Broadcasts** (see `upgrades/media.md` §6) with MED-A1 |
| UI surface | Region panel PC trend itemizes the source; Corvado's carnival countdown shows the raised rider |
| Interactions | Public Confidence tick (`03` §4.4); U_occ (`03` §4.2.1 — PC ≥ 50 zeroes the occupied term, the branch's real product); COR-BONUS (`02`); S_eq (`03` §4.3) |

#### CUL-A3 — Prestige Commissions — T3 · 30 IP · prereq: A2 or B3

An opera house, a science pavilion, a bridge with a poet's name. Nobody riots in front of the building their daughter graduated in.

TUNING: CUL-A3
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Backlash fires on state transition |
| Effect | In every region with Influence ≥ 60 (Dominated+): `stab.daily.add +0.08` (Stability equilibrium +1.6, SIM-T09) and `pc.daily.add +0.08` (with A2: +0.18 → PC equilibrium +3.6) |
| Trade-off | **BACKLASH:Culture — "White Elephant."** If a qualifying region enters Unrest (Stability < 20) while owned, it immediately gains `res.growth.add +0.05` (region, 90d) — monuments make excellent rally points (deterministic, max once per region per 360 days) |
| Synergy tags | `stability`, `public-confidence`, `prestige`, `backlash` |
| UI surface | Region panel modifier list; the White Elephant firing posts a ticker headline and a crimson chip on the region |
| Interactions | Stability tick (`03` §4.3) and the World Collapse defeat clock (canon §5.4); Resistance growth (`03` §4.2 — the Backlash lands exactly when U_S is already feeding growth); The Chorus takes the Backlash at ×2 (13-meta hook) |

#### CUL-A4 — The Laureate System — T4 · 52 IP · prereq: A3

Prizes, chairs, ribbons, and one very exclusive academy. The elite of Orbis compete for your approval and call it merit.

TUNING: CUL-A4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Okaru rider continuous while owned |
| Effect | `inf.growth.mult ×1.12` in every region with Public Confidence ≥ 60 — legitimacy converts to growth, partially refunding K_P (at PC 70: K_P 0.78 → effective 0.874; at Norvela's PC 91: 0.654 → 0.733). The tree's answer to the high-trust wall; `coh.eq.add +3` (laureates are proud to belong); `heat.add −2` (respectability launders attention) |
| Trade-off | — |
| Regional / tag | **Okaru**: the OKA-BONUS Formal Channels Influence floor rises from **40 to 45** once triggered — the conventions now include you |
| Synergy tags | `growth`, `legitimacy`, `cohesion`, `high-trust` |
| UI surface | Region panel dI/day breakdown where live; Okaru's Influence bar hatch mark moves to 45; Org sheet Cohesion hover itemizes the +3 |
| Interactions | Influence growth vs K_P (`03` §4.1 — this node makes the Broadcast/Festival PC stacks growth-positive instead of growth-negative); Cohesion (`03` §6.3 — cancels ECN-A4's −3); OKA-BONUS (`02`); Heat (`03` §6.4); `high-trust` regions (Norvela, Tirvala, Meknara, Zerimba, Okaru, Australis, Maruwai) are where PC ≥ 60 is cheapest to reach |

### Branch B — Curriculum

#### CUL-B1 — Teacher Colleges — T1 · 12 IP · prereq: none

Whoever trains the teachers sets the questions for the next forty years. The exams are fair; the syllabus is not.

TUNING: CUL-B1
| Field | Value |
|---|---|
| Trigger | Purchase; region-scoped riders to the six `youth-bulge` regions (Ashkara, Chandara, Kwahari, Mbaza, Sonhara, Corvado) |
| Effect | `inf.growth.mult ×1.10` in `youth-bulge` regions — the young are the cheapest converts |
| Trade-off | — (note the tag's own +25% Resistance growth still runs — Culture recruits from the same cohort the street does) |
| Synergy tags | `growth`, `youth-bulge`, `education` |
| UI surface | Region panel dI/day breakdown in the six regions; tag tooltip lists the rider |
| Interactions | Influence growth (`03` §4.1 — stacks with the tag's own +15% growth to ×1.265); Resistance (`03` §4.2 — pair with the C-branch or the tag's +25% eats the gains); ATLAS-TAGS (`02`) |

#### CUL-B2 — The Curatorium Fellowship — T1 · 12 IP · prereq: none

Scholarships for the promising, sabbaticals for the placeable, symposia for everyone in between. The alumni directory is the real archive.

TUNING: CUL-B2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global; applies in tick step 6) |
| Effect | `groundwork.fill.mult ×1.25` — Untouched regions seed ~20% faster (SIM-T06 fill `3.0 × pressure × K_reach × K_A × K_P` becomes 3.75×) |
| Trade-off | — |
| Synergy tags | `groundwork`, `expansion`, `education` |
| UI surface | Region panel "Groundwork n%" line shows the multiplier; the dashed pale-green map ring fills visibly faster |
| Interactions | Groundwork (`03` §5.3); Reach (`03` §6.4 — multiplies under K_reach); the ECO-T02 Foothold (+2) and continent-first Windfall (+8) economy arrives earlier (`04`); named for Meknara's Curatorium (`02` §4.10) but global in effect |

#### CUL-B3 — Archive Fellowships — T2 · 16 IP · prereq: B1 or B2

Every archive wants a benefactor; every benefactor wants a reading room key. Meknara's stacks now open after hours, for certain researchers.

TUNING: CUL-B3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Meknara rider continuous while owned |
| Effect | `inf.growth.mult ×1.06` (global; in Meknara the `scholarly` tag lifts this node's effect +25% → ×1.075 there) |
| Trade-off | — |
| Regional / tag | **Meknara**: the MEK-BONUS Voice of the Archives echo rises from **25% to 40%** — Public Confidence changes in Meknara now carry to Qassara, Ashkara, and Awran at 40% magnitude, same sign |
| Synergy tags | `growth`, `scholarly`, `khaldera` |
| UI surface | Meknara Region panel shows the widened-echo rider; the teal echo ripple FX renders larger |
| Interactions | Influence growth (`03` §4.1); MEK-BONUS (`02` — with the Festival/Broadcast PC stacks, Meknara becomes a Khaldera-wide PC amplifier: +0.18/day echoes as +0.072/day to three neighbors); Public Confidence coupling (`03` §4.4); The Order archetype synergy (canon §5.2) |

#### CUL-B4 — Ministry Curricula — T3 · 35 IP · prereq: B3

The ministry approves the textbooks; you approve the ministry's reading list. Chapter twelve explains why stability has a price, with exercises.

TUNING: CUL-B4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Backlash continuous |
| Effect | In every region with Influence ≥ 40: `res.growth.mult ×0.92` and `pc.daily.add +0.06` |
| Trade-off | **BACKLASH:Culture** — `res.growth.add +0.02` in regions carrying the `civic-protest` tag while at Influence ≥ 40 (Ostrenia, Tirvala, Chandara, Mbaza, Zerimba, Patagora, Corvado): campuses read the annotations |
| Synergy tags | `resistance-control`, `public-confidence`, `education`, `backlash` |
| Hidden | HIDDEN: participates in **Alumni Networks** (§6) with INT-B3 |
| UI surface | Region panel dR/day breakdown itemizes both lines; `civic-protest` tag tooltip shows the Backlash while it applies |
| Interactions | Resistance growth (`03` §4.2 — the ×0.92 multiplies, the +0.02 adds inside the tier multiplier); Public Confidence (`03` §4.4); The Chorus takes the Backlash at ×2 (13-meta); pairs against SIM-T08's "occupied" spawn term by raising PC past 50 |

#### CUL-B5 — The Long Syllabus — T4 · 58 IP · prereq: B4

The colonels, the editors, and the judges were all in the same seminar in 2031. They remember the coursework fondly and quote it under oath.

TUNING: CUL-B5
| Field | Value |
|---|---|
| Trigger | Conditional rider with a residency tracker, daily re-evaluation |
| Effect | In every region that has held Influence ≥ 60 for **120 consecutive days** (per-region tracker; resets on falling below 60): `res.growth.mult ×0.88` and `intel.daily.add −0.02` (Intelligence Activity equilibrium ≈ −0.5, SIM-T13 convergence 0.04) — the graduating class staffs the services |
| Trade-off | **BACKLASH:Culture** — `event.weight.mult:expose ×1.10` in qualifying regions: national curricula are public documents, and education-capture is a story (uses the `expose` event tag binding, `upgrades/media.md`) |
| Synergy tags | `resistance-control`, `intelligence`, `generational`, `backlash` |
| UI surface | Region panel shows a 120-day progress ring beside the Influence bar; qualifying regions list both modifiers with the doctrine source |
| Interactions | Resistance growth (`03` §4.2 — with B4 and the global stack, mature holdings run ×0.692 total, §7); Intelligence Activity (`03` §4.5); 08 event weighting (the Backlash; MED-A3's ×0.70 more than cancels it if both owned — the intended pairing); Mandate of Silence (canon §5.4 — 120-day residency is a natural stepping stone to the 365-day streak) |

### Branch C — Memetic Engineering

#### CUL-C1 — Folk Revival Fronts — T1 · 12 IP · prereq: none

The old songs, restored; the old dances, subsidized; the old grievances, quietly re-lyricized. Authenticity is a production value.

TUNING: CUL-C1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `res.growth.mult ×0.95` (global, all 24 regions) — the canonical Culture key (`03` §3.3) |
| Trade-off | — |
| Synergy tags | `resistance-control`, `memetics` |
| UI surface | Region panel dR/day breakdown itemizes the multiplier |
| Interactions | Resistance growth (`03` §4.2 — multiplies with INT-C5's ×0.95 and Security's stack); weekly resistance planning (`03` §4.2.3 — slower growth delays the 20/40/60 organization ladder); difficulty (`K_diff.resGrowth` multiplies alongside) |

#### CUL-C2 — Icon Design Bureau — T1 · 8 IP · prereq: none

A flag people already recognize, a martyr nobody can name, a slogan that rhymes in nine languages. Crowds disperse faster when the symbols are yours.

TUNING: CUL-C2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global; applies to Flashpoints spawned or re-armed while owned) |
| Effect | `flashpoint.clock.add +2` (all Flashpoint sources, all regions — Standard escalation clock 10 → 12 days; Mythic 7 → 9) |
| Trade-off | — |
| Synergy tags | `flashpoint`, `attention`, `memetics` |
| UI surface | Flashpoint hover shows the stretched clock with the doctrine source |
| Interactions | Flashpoint escalation (`03` §9.2/SIM-T25 — two extra days per re-arm across all 3 escalations); the ECO-T03 "resolved before first escalation" Windfall (+4, cap 2/region/360d) gets easier to earn (`04`); stacks with MED-C4's +3 on exposé-source Flashpoints (exposé clocks in deep regions: 10 → 15); Chandara Mosaic meter (CHA-BONUS — this 8 IP chip is the tree's cheapest cell) |

#### CUL-C3 — The Common Story — T2 · 18 IP · prereq: C1 or C2

Every schoolchild learns the same founding parable, and the organization is one of its unnamed heroes. Occupation feels different when the story was always yours.

TUNING: CUL-C3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global; applies in SIM §4.2.1) |
| Effect | `res.occupied.mult ×0.75` — the `0.14 × U_occ` occupied-feeling term runs at 0.105; the misery term (`0.10 × U_S`) is untouched |
| Trade-off | — |
| Synergy tags | `resistance-control`, `occupied-feeling`, `memetics` |
| Hidden | HIDDEN: participates in **The Quiet Curriculum** (§6) with Administration |
| UI surface | Region panel dR/day breakdown splits U_S and U_occ lines and shows the multiplier on the latter |
| Interactions | Resistance growth (`03` §4.2.1 — U_occ is the dominant driver in high-Influence/low-PC regions, exactly the Dominated-but-unloved profile); the weekly spawn roll's separate `(I≥40 ∧ PC<50)` +0.06 term (SIM-T08) is NOT touched — C4 handles spawns; Public Confidence (`03` §4.4 — raising PC and muting U_occ are independent, stacking defenses) |

#### CUL-C4 — Rumor Cartography — T2 · 21 IP · prereq: C2 or MED-C1 (cross-tree)

A map of who repeats what to whom, updated weekly by folklorists on stipends. Discontent is loudest just before it exists.

TUNING: CUL-C4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global; applies in weekly planning, tick step 9a) |
| Effect | `res.spawn.mult ×0.90` (global — multiplies every SIM-T08 weekly spawn probability, after `K_diff.resSpawn`) |
| Trade-off | — |
| Synergy tags | `resistance-control`, `spawn`, `rumor` |
| UI surface | **Murmur chip** (New Canon): each Region panel shows a display-only readout of that region's current weekly spawn P with modifier itemization — the map of the map |
| Interactions | Weekly resistance planning (`03` §4.2.3); multiplies with The Informant State's ×0.85 and Security's ×0.85 where owned (`upgrades/intelligence.md` INT-T21); the cross-tree edge (MED-C1 Mimeograph Cells) exists because underground presses share distribution — it satisfies the drawn edge, not the tier gate; Brutal's weakest-region +0.04 spawn bonus is added before this multiplier (SIM-T08) |

> New Canon: The **murmur chip** — a display-only weekly spawn-P readout on the Region panel, visible while CUL-C4 is owned — is added to the `10-ui-screens.md` inventory (precedent: the Orrery forecast panel, `upgrades/intelligence.md`).

#### CUL-C5 — Manufactured Nostalgia — T3 · 26 IP · prereq: C3 or C4

A golden age is commissioned: films, reissued biscuits, a restored railway nobody rides. The present cannot organize against a past this comfortable.

TUNING: CUL-C5
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `res.tier.threshold.add +3` in every region with Influence ≥ 40 — Resistance organizes at 23/43/63 and dissolves below 18/38/58 there (SIM-T07 hysteresis, both directions); stacks with `security-heavy` (+5, ATLAS-TAGS) to +8 in Ashkara and Tsingara when held |
| Trade-off | `heat.add +2` — mass-produced heritage leaves procurement trails |
| Synergy tags | `resistance-control`, `tiers`, `nostalgia` |
| UI surface | Region panel tier badge shows the shifted thresholds; Heat bar hover itemizes the +2 |
| Interactions | Resistance tiers (`03` §4.2.1 — a Cell at 21 in a held region never gets its ×1.15 tier multiplier or its tier-up Flashpoint); Flashpoint economy (`03` §9.2 — fewer tier-up spawns); Counter-Sweep timing (`06` — dissolving a Movement at 42 instead of 39 is a full week earlier); Heat (`03` §6.4) |

### Capstone

#### CUL-X1 — The Invisible Anthem — T5 · 130 IP · prereq: A4 and B5 (both T4s)

No one can hum it, and no one can stop humming it. When Commission Aletheia's investigators go home at night, their children are singing the counterargument.

TUNING: CUL-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `res.growth.mult ×0.90` (global; with C1: ×0.855); `res.spawn.mult ×0.80` (global; with C4: ×0.72); `res.occupied.mult ×0.75` (with C3: ×0.5625); `pc.daily.add +0.05` (global, all 24 regions) |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here) |
| Synergy tags | `resistance-control`, `public-confidence`, `capstone` |
| UI surface | Gold-rimmed capstone chip; every Region panel dR/day breakdown carries the Anthem lines; end-of-game report notes the Anthem in the legacy summary |
| Interactions | Resistance model end to end (`03` §4.2, SIM-T07/T08 — mature holdings with the full tree run growth ×0.692, spawns ×0.72, U_occ ×0.5625, thresholds +3); Public Confidence (`03` §4.4); deliberately no answer to formed Fronts (erosion ×2 at R ≥ 60 still applies, SIM-T05) — Security remains load-bearing; Mandate of Silence (canon §5.4 — the Anthem is the cheapest way to hold 80% population Controlled for 365 days) |

---

## 5. Regional modifiers (summary)

TUNING: **CUL-T20 — Culture tree regional riders**

| Region / tag set | Node | Rider (exact) |
|---|---|---|
| **Meknara** | CUL-B3 | MEK-BONUS Voice of the Archives echo 25% → **40%** to Qassara, Ashkara, Awran |
| **Corvado** | CUL-A2 | COR-BONUS Carnival Pulse Serot PC modifier +10 → **+14** |
| **Okaru** | CUL-A4 | OKA-BONUS Formal Channels Influence floor 40 → **45** |
| `youth-bulge` set (Ashkara, Chandara, Kwahari, Mbaza, Sonhara, Corvado) | CUL-B1 | `inf.growth.mult ×1.10` |
| `civic-protest` set (Ostrenia, Tirvala, Chandara, Mbaza, Zerimba, Patagora, Corvado) | CUL-B4 | BACKLASH:Culture `res.growth.add +0.02` while Influence ≥ 40 |
| `scholarly` (Meknara) | all Culture nodes | ATLAS-TAGS +25% node effects there (reference; `02` owns) |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; tag tooltips list set-wide riders. **Interactions:** each rider binds this tree to a `02` regional bonus or tag (MEK-, COR-, OKA-BONUS; `youth-bulge`; `civic-protest`; `scholarly`) and through it to Public Confidence coupling, the Serot calendar, Influence floors, or Resistance growth. Note the purchase-side binding besides: MEK-BONUS prices every chip on this page −20% while Meknara Influence ≥ 40 (up to −91 IP over the full tree — already budgeted in `04` §6.3's cost-rider line).

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation. **Bread and Broadcasts** (MED-A1 + CUL-A2) is defined in `upgrades/media.md` §6 and cross-listed here.

TUNING: **CUL-T21 — Culture hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **The Longest Serot** | CUL-A2 Festival Charters + MED-A2 Anchor Chairs | Corvado: the Carnival Pulse hangover Stability modifier is removed entirely, and the Serot op-risk window (−10 pp) extends through the hangover days (through day 195 of each year) — the party review runs longer than the party |
| **Alumni Networks** | CUL-B4 Ministry Curricula + INT-B3 Diaspora Handlers | additional `inf.growth.mult ×1.05` in every region with Influence ≥ 40 — the graduates hire each other |
| **The Quiet Curriculum** | CUL-C3 The Common Story + any **2** Administration Doctrine nodes | additional `res.occupied.mult ×0.85` (full stack with C3 and X1: ×0.478) — the paperwork and the parable agree |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Ministries report unprecedented alumni cooperation across three continents"), gold link line between chips, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Media (`upgrades/media.md`), Intelligence (`upgrades/intelligence.md`), and Administration (node count only); through them to COR-BONUS (`02`), Influence growth (`03` §4.1), and the U_occ term (`03` §4.2.1).

---

## 7. Aggregates & audit

TUNING: **CUL-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `res.growth.mult` | ×0.855 global (C1 × X1); ×0.787 at I≥40 (× B4); **×0.692** at I≥60 held 120 d (× B5) | multiplies with INT-C5 ×0.95, Security's stack, and K_diff |
| `res.spawn.mult` | **×0.72** (C4 × X1) | ×0.612 with The Informant State (INT-T21) |
| `res.occupied.mult` | **×0.5625** (C3 × X1); ×0.478 with The Quiet Curriculum | U_occ term only; U_S untouched by design |
| `res.tier.threshold.add` | +3 at I≥40 | +8 with `security-heavy`; organization at 23/43/63 |
| `pc.daily.add` | +0.10 (I≥25) +0.08 (I≥60) +0.06 (I≥40) +0.05 global → **+0.29** stacked deep | PC equilibrium ≈ +5.8 in mature holdings |
| `stab.daily.add` | +0.08 (I≥60) | Stability equilibrium +1.6; feeds S_eq's PC loop |
| `inf.growth.mult` | ×1.06 global; ×1.166 in `youth-bulge`; ×1.187 where PC ≥ 60 (× A4); ×1.113 at I≥40 with Alumni Networks | A4 is the K_P refund — see below |
| `groundwork.fill.mult` | ×1.25 | seeding ~20% faster; earlier ECO-T02 milestones |
| `windfall.lifetime.add` / `flashpoint.clock.add` | +5 days / +2 days (all sources) | quality-of-life pair; +15 on exposé clocks with MED-C4 in deep regions |
| `coh.eq.add` / Heat net | +3 / **0** (−2 A4, +2 C5) | the quiet tree, as The Order's canon identity demands |
| Backlash exposure (Chorus ×2) | White Elephant, campus `res.growth.add`, curricula `event.weight.mult:expose ×1.10` | the three `BACKLASH:Culture` rows; no Media-tagged rows here |

**Trigger:** continuous. **UI surface:** Region panel dR/day and PC breakdowns; murmur chip; Reach/Grip/Heat hover. **Interactions:** audit notes for `16-balancing.md`: (1) the anti-Resistance stack is prevention-only — zero `res.decay.add`, zero Counter-Sweep keys — so a formed Front still requires Security/Operations, keeping the trees complementary rather than redundant; (2) K_P audit: the tree adds up to +5.8 equilibrium PC in deep holdings (growth tax ≈ ×0.965) but A4 returns ×1.12 wherever PC ≥ 60 — net growth effect in a mature, consenting region ≈ ×1.081, i.e., the legitimacy loop closes positive **only** if the player buys A4; (3) no Exposure, income, or Operative keys anywhere — Culture's contribution to the Reckoning race is entirely indirect (fewer exposé authors exist because fewer cells exist).

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — The Vaccination Schedule (prevention rush).** C2 (8) + C1 (12) → C3 (18) + C4 (21) → C5 (26). Total **85 IP**, complete ≈ Day 350 (20 Ender 2041). Spawns ×0.72-bound early (C4 alone ×0.90), U_occ at ×0.75, thresholds +3, and every Flashpoint two days slower. On Brutal — where SIM-T08 gives the weakest region +0.04 spawn — this is the build that keeps the map green-on-green instead of green-on-amber. Weakness: does nothing against Resistance that already exists; if a Front formed before Day 100, buy Counter-Sweeps first.

**Build 2 — The Meknara Corridor (The Order's spine).** B2 (12) + B1 (12) → B3 (16) + A2 (15) → A3 (30). Total **85 IP** nominal — but sequence it behind an early Meknara push (Infiltrate + Groundwork via B2) and the MEK-BONUS discount prices the later chips at −20% (A3 at 24). With B3's echo at 40%, Festival Charters' +0.10 PC/day in Meknara ships +0.04/day to Qassara, Ashkara, and Awran — one region's patronage pacifies a continent. This is The Order's canonical opening (canon §5.2 "Culture/Meknara synergy"); its low-Exposure identity is honored — the whole tree carries net 0 Heat.

**Build 3 — The Consent Engine (Mandate line).** A1 (10) + B1 (12) → A2 (15) + B3 (16) → A3 (30) + B4 (35) → A4 (52) → B5 (58). Total **228 IP**, complete ≈ Day 800 (20 Maris 2043 at median pace). Mature holdings run PC +5.8, Stability +1.6, growth ×1.187 where consent is won, and Resistance growth ×0.692 — the numbers behind a Mandate of Silence run (canon §5.4: 80% population Controlled, 365 days, Exposure < 50). Pair with Economy's Market branch for the S_eq floor and keep Exposure work elsewhere: this tree cannot lower the meter by a single point.

**Counters to expect.** Resistance's weekly planner (SIM-T08) routes around prevention by spreading from existing Movements (P 0.35/0.55 spread rolls are NOT touched by `res.spawn.mult`) — kill Movements before they front, or Culture's math never gets to run. Elections counter softly: a hostile result's `res.decay.add −0.02` (SIM-T27) works under all your multipliers, and Culture owns no swing — on election-heavy maps, buy Media's B-branch or lose the ground war at the ballot box. `civic-protest` regions (seven of 24) pay the B4 Backlash; The Chorus pays it twice.

**Capstone timing.** A4 + B5 cost 110 together; The Invisible Anthem (130) lands ≈ Day 1000–1100 (10 Novem 2043 – 20 Veld 2044). It is the strongest single anti-Resistance purchase in the catalog and the only one that scales with *not* fighting: on a 20-region board it suppresses roughly one new Cell spawn per month and holds U_occ below organizing thresholds in every consenting region — bought before The Reckoning, it converts the endgame from whack-a-mole into a countdown you merely have to outlive.

**Archetype notes.** The Order (canon §5.2) is this tree's native speaker — Meknara synergy, low Heat, slow-IP patience matching the 120-day and 365-day clocks. The Chorus should buy the A- and B-branches carefully: all three Backlash rows hit it at ×2 (canon: "weak to Culture backlash"), and White Elephant at −×2 during an Unrest cascade can flip a continent. The Dynasty's Cohesion decay makes A4's `coh.eq.add +3` disproportionately valuable; The Collective's Development-tier spread (SIM-T19) makes B2's Groundwork multiplier worthless to it — skip B2, take C2.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| CUL-T00 | Roster, costs, prereqs |
| CUL-A1..A4, CUL-B1..B5, CUL-C1..C5, CUL-X1 | Per-node effect blocks (15) |
| CUL-T20 | Regional riders |
| CUL-T21 | Hidden synergies |
| CUL-T22 | Whole-tree aggregates |
