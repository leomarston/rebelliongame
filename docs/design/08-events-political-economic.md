# 08 — Events I: Political & Economic Catalog (EVT-PE-01..60)

> **Owns (per canon §7):** 60 of the ≈220 random events — the political and economic families: booms, crashes, strikes, currency crises, trade wars, corruption scandals, sovereign defaults, chokepoint disruptions, summits, scandals, referendums, secession pushes, purges, diplomatic incidents. Triggers, weights, cooldowns, choices, exact effects.
> **Consumes:** cadence roll and injection API from `03-simulation.md` §8.3 (SIM-T26) and the modifier registry (`03` §3.3); gate tables, tags, Regional Bonuses and starting events from `02-world-atlas.md`; IP pipeline and option-price rules from `04-influence-economy.md` (§5.4: single option price ≤ 50 IP); resistance aftermath modifiers from `06-resistance.md` (RES-T02); election hooks from `07-politics-elections.md`; headline delivery from `09-news-feed.md`. Consolidated constants land in `16-balancing.md`.
> **Sibling handoff:** the `grid-failure` family promised by `upgrades/infrastructure.md` (INF-E4) is **not** in this file; it belongs to the disaster/crisis sibling of `08-events-*.md`. The `breakthrough` family promised by `upgrades/research.md` (RES-B3, ≥4 events, positive-lean) **is** stocked here (EVT-PE-03/04/05/06). The `closure` family referenced by `upgrades/diplomacy.md` (DIP-A3) is stocked here (EVT-PE-14/15/16/18).

---

## 1. Contract with the simulation

### 1.1 What 03 provides, what 08 decides

**Trigger:** `03-simulation.md` §8.3 rolls the daily event cadence (`P_event = (0.06 + 0.02 × phaseIndex) × K_chaos`, max one popup event queued per day) on the `events` stream. When the roll succeeds, control passes to this catalog.
**Effect:** this file owns the candidate pool, weights, cooldowns, target selection, choice resolution, and every effect number. Effects are one-time stat deltas plus modifiers with `source = event:EVT-PE-<nn>` per the `03` §3.1 record (default `stackRule = REFRESH`).
**UI surface:** event popups (info / choice, canon §5.5); every firing posts a fixed headline to the news ticker and News archive (09 renders it verbatim — 08 headlines are not templated); every duration effect appears as a Regional Events chip (canon §3.2) with remaining days; events flagged **Flashpoint** drop a Flashpoint marker per `03` §9.2.
**Interactions:** WSI chaos (SIM-T15) via `K_chaos`; Doctrines via `event.weight.mult:<tag>`; Exposure via eventGain (`03` §6.1); Windfalls via ECO-T03; Resistance via RES-T02 aftermath; elections via the `07` hooks in §1.5.

### 1.2 Selection algorithm (runs on the `events` stream, in this order)

1. If a scheduled **second beat** (§2.3) is due today, it takes the day's popup slot — no pool is built. Two beats due the same day: the later-scheduled one slips +1 day.
2. Otherwise build the pool: every catalog event whose **Eligibility** is true, whose per-ID cooldown has elapsed, whose per-run cap is unspent, and which can name at least one target region not under courtesy lockout (§1.4).
3. Weight each candidate: `w = classBase (PE-T01) × situational multipliers (per event) × Π event.weight.mult:<tag> (registry) × K_chaos if tagged crisis`.
4. Weighted draw picks the event; a second draw picks the target region — **uniform among eligible regions** unless the event states its own rule; sub-rolls (choice outcomes, hidden chances) draw in listed order.
5. Empty pool → the cadence roll is consumed and nothing fires.

> New Canon: The selection algorithm above; parameterized events target a uniform draw among eligible regions on the `events` stream unless the event overrides; `crisis`-tagged event weights multiply by `K_chaos` (this implements SIM-T15's "crisis weights"); scheduled second beats preempt the daily cadence roll and slip +1 day on collision.

### 1.3 Frequency classes

**Trigger:** every event declares one class; the class sets its base weight, cooldown, and per-run cap. **Effect:** exact values below. **UI surface:** none (internal); the News archive groups by event ID so repeats are visible. **Interactions:** selection (§1.2), difficulty (Brutal/Mythic do not change these — they act through `K_chaos` and Exposure multipliers), `16-balancing.md`.

TUNING: **PE-T01 — Frequency classes**
| Class | Base weight | Cooldown after firing (same ID) | Per-run cap |
|---|---|---|---|
| common | 100 | 90 days | 6 |
| uncommon | 45 | 150 days | 3 |
| rare | 16 | 300 days | 2 |
| unique | 5 | — | 1 |

> New Canon: PE-T01 class bases, cooldowns, and per-run caps. Second beats (§2.3) ignore cooldowns and caps — they are consequences, not draws.

### 1.4 Region courtesy lockout

**Trigger:** any popup event fires scoped to a region. **Effect:** that region cannot be the target of another popup event for **21 days** (global- and continent-scope events ignore the lockout; second beats bypass it). **UI surface:** none. **Interactions:** selection (§1.2), Flashpoints (unaffected — resistance escalation is not an event draw), news pacing (09).

> New Canon: the 21-day per-region popup lockout.

### 1.5 Election hooks this file requires from `07-politics-elections.md`

`07` must expose to 08: `nextElectionDay(region)`, `lastElectionDay(region)`, `lastMargin(region)` (percentage points), `incumbentAligned(region)` (true if the sitting bloc is one your operations backed), and a reschedule call `moveElection(region, ±days)`. Events EVT-PE-19/33/44/45/51/57 consume these. In return, 08 stocks the `topple` tag `07` §2.3 guard (a) and §7.3 consume: EVT-PE-33/44/56/57 (PE-T03).

> New Canon: the five `07` hook signatures above.

---

## 2. Event template & conventions

### 2.1 Template

Every entry is one table with these rows — **ID/Name**, **Category** (Economic or Political — family), **Tags**, **Frequency class**, **Scope** (region / continent / global), **Popup** (info / choice), **Trigger** (eligibility + situational weight multipliers + cooldown overrides), **Headline**, **Body** (≤ 3 sentences), **Choices** (choice events: 2–3 options; Option A is always the passive default), **Effects** (info events: applied automatically), **Second beat** (if any — the follow-up event defined inline, suffix `b`), **Managed** (`crisis` events only — the condition that sets `crisisManaged`, worth a 6 IP Windfall per ECO-T03, once per instance), **Interactions**.

### 2.2 Notation

- One-time delta: `Stability −6 (region)`. Applied once, hard-clamped by `03` §4.
- Modifier: `` `econ.monthly.add +2` (region, 120d) `` — registry key, scope, duration; source `event:<id>`, REFRESH.
- Exposure: `Exposure +2.0` — one-time eventGain into `03` §6.1 (phase and difficulty multipliers apply downstream). Events tagged `expose` stay inside the canon +1..+5 band at source; atlas surcharges (`press-freedom`, ARL rider) stack per the atlas.
- IP: integer credits/debits through the `04` §1.1 pipeline.
- `spawn 1 timed Windfall (region)` — a bubble at the current phase's timed base value (ECO-T03); saturation and decay apply normally.
- **Hidden:** a consequence not shown on the option card; it surfaces later as a news headline. Sub-roll chances draw on the `events` stream at resolution time.
- Incumbent adjustment: `incumbent raw −5 (region, next Count)` — a POL-T05-style raw-score line against the region's sitting family, applied once at that region's next Count and then discarded; source `event:<id>`. It lands outside SwingTotal (`07` POL-T08b), so it never routes through the player's vessel and works even with no vessel seated.
- Tag-doubling reminder: `oligarchic` and `resource-economy` regions double economy-category event swings (ATLAS-TAGS); numbers below are **pre-tag**.

> New Canon: the event-sourced incumbent adjustment above — `07` §3.2 consumes it alongside its POL-T05 rows (used by EVT-PE-19 C and EVT-PE-33 B).

### 2.3 Choice popups and second beats

**Trigger:** a choice event fires; or a resolved event scheduled a beat. **Effect:** exact rules below. **UI surface:** choice popups render option cards with visible costs and visible effects (Hidden lines never render); pending choices stack as dossier tabs at screen edge; beats arrive as ordinary popups marked with a "consequence" stamp. A pending beat whose schedule was stated by a rendered line at certainty 1 (base effects or the chosen option's visible effects — e.g. EVT-PE-35b's Severance Vote, EVT-PE-36b's Land Charter Vote including Choice C's +135d delay) is **Docketed**: a chip in each target region's Z3 modifier list ("<beat name> — in N days", `10` S-07) plus a Morning Brief attention row when due soon (`14` §7, appended as priority (f)). Beats scheduled by Hidden lines or by sub-rolls have **no surface until they fire — by design**: the schedule itself is the concealed consequence, even when a printed chance (e.g. EVT-PE-02 C's 75%) told the player a roll was taken. **Interactions:** the `03` scheduled-event queue (tick step 3b), Operatives (options that occupy one are disabled when the pool is empty), the `04` IP pipeline (unaffordable options render disabled), the `10` S-07 Z3 list and `14` Morning Brief (Docketed chips).

TUNING: **PE-T02 — Choice & beat rules**
| Rule | Value |
|---|---|
| Auto-resolve timeout | 7 game days → Option A |
| Option A cost | always 0 IP, 0 Operatives (auto-resolve can never spend) |
| Max pending choice popups | 3; a 4th arrival force-resolves the oldest to Option A |
| Sub-roll stream | `events` |
| Beat delivery | scheduled queue; preempts cadence roll; +1 day slip on collision; ignores cooldowns, caps, lockout |
| Beat cancellation | a beat whose stated condition is false on its due day silently cancels |
| Docketed beats | schedule stated by a rendered line at certainty 1 → Z3 chip "<beat name> — in N days" + Morning Brief attention row (priority (f)) when due ≤ 15 days |
| Hidden-roll beats | no UI surface until they fire (the schedule is the concealed consequence) |

> New Canon: everything in PE-T02, including the rule that Option A of every choice event is free, and the Docketed rule — visibly-scheduled beats chip each target region's Z3 modifier list and add a Morning Brief attention row (handoffs: `10` S-07 Z3, `14` §7 priority (f)); hidden-roll beats stay dark until they fire, by design.

### 2.4 Tag vocabulary

**Trigger:** tags are static per event. **Effect:** weights bind to `event.weight.mult:<tag>` (registry, `03` §3.3); `crisis` additionally multiplies weight by `K_chaos`. **UI surface:** popup header shows family stamps. **Interactions:** Doctrines (MED-A3/X1, DIP-A3, SEC-P6, RES-B3, ADM/CUL trade-offs all bind these), WSI (SIM-T15), `16-balancing.md`.

TUNING: **PE-T03 — Event tags used in this file**
| Tag | Status | Meaning / weight hook |
|---|---|---|
| `boom` | new | positive economic swings |
| `crash` | new | market/property collapses |
| `strike` | new | labor stoppages |
| `currency` | new | pegs, defaults adjacent, amnesties |
| `trade-war` | new | tariffs, embargoes, levies |
| `scandal` | new | corruption, leaks, whistleblowers |
| `summit` | new | accords, expos, compacts |
| `referendum` | new | votes on questions, incl. secession |
| `purge` | new | internal state crackdowns |
| `incident` | new | diplomatic/intelligence incidents |
| `topple` | new | government-felling scandals and vacuums; arms `07` §2.3 snap guard (a) and drives `07` §7.3 mid-cycle leader replacement |
| `crisis` | new | weight ×`K_chaos`; eligible for `crisisManaged` (ECO-T03) |
| `expose` | existing (media.md) | Exposure-generating journalism |
| `closure` | existing (diplomacy.md) | chokepoint/border closures |
| `breakthrough` | existing (research.md) | discovery/tech-boom family |

> New Canon: the twelve new tags above and their bindings. `topple` is carried by EVT-PE-33, EVT-PE-44, EVT-PE-56, and EVT-PE-57 — these are the events that arm `07` §2.3's snap guard (a) (Kestrel Isles snaps at 0.30 under that guard) and trigger `07` §7.3's mid-cycle leader replacement. Tags are static (above), so `topple` registers when the event fires, regardless of the choice taken.

---

## 3. Catalog index

| ID | Name | Cat | Class | Scope | Popup | Valence | Tags |
|---|---|---|---|---|---|---|---|
| EVT-PE-01 | The Long Summer | Econ | common | region | info | + | boom |
| EVT-PE-02 | Lagoon Unicorns | Econ | uncommon | region (Mbaza) | choice | ± | boom |
| EVT-PE-03 | The Patent Pool | Econ | uncommon | region | choice | + | breakthrough |
| EVT-PE-04 | The Mirror Field | Econ | rare | region (Sonhara) | info | + | breakthrough |
| EVT-PE-05 | The Spin-Out | Econ | uncommon | region (Okaru) | info | + | breakthrough |
| EVT-PE-06 | The Prize Race | Econ | common | global | info | + | breakthrough |
| EVT-PE-07 | The Arlenne Ledger Panic | Econ | rare | global (Arlenne) | choice | − | crash, crisis |
| EVT-PE-08 | Terrace Bust | Econ | common | region | info | − | crash |
| EVT-PE-09 | The Thin Peg | Econ | common | region | info | − | currency, crisis |
| EVT-PE-10 | The Patagora Spiral | Econ | rare | region (Patagora) | choice | − | currency, crisis |
| EVT-PE-11 | The Empty Treasury | Econ | uncommon | region | info | − | currency, crisis |
| EVT-PE-12 | Smelter Winter | Econ | uncommon | region (Ostrenia) | info | − | strike |
| EVT-PE-13 | Quay Fever | Econ | common | region | info | − | strike |
| EVT-PE-14 | Tower Hold | Econ | uncommon | region (Kestrel Isles) | info | − | strike, closure |
| EVT-PE-15 | Straits Closure | Econ | rare | region (Maylaru) | choice | − | closure, crisis |
| EVT-PE-16 | Canal Blockage | Econ | uncommon | region (Qassara) | choice | − | closure, crisis |
| EVT-PE-17 | The Tariff Ladder | Econ | rare | global (Tsingara/Arlenne) | choice | − | trade-war, crisis |
| EVT-PE-18 | Border Levies | Econ | common | region pair | info | − | trade-war, closure |
| EVT-PE-19 | The Procurement File | Econ | common | region | choice | ± | scandal |
| EVT-PE-20 | The Ghost Ledger | Econ | uncommon | region | info | − | scandal, expose |
| EVT-PE-21 | The Seam | Econ | uncommon | region (Kwahari) | choice | + | boom |
| EVT-PE-22 | The Azure Season | Econ | common | region (Solmara) | info | + | boom |
| EVT-PE-23 | The Gray Amnesty | Econ | uncommon | region | choice | ± | currency |
| EVT-PE-24 | Convoy Season | Econ | common | region (Maylaru) | info | + | boom |
| EVT-PE-25 | The Long Easing | Econ | common | global | info | + | boom |
| EVT-PE-26 | The Full Granary | Econ | common | region (Zerimba) | info | + | boom |
| EVT-PE-27 | The Lean Season | Econ | common | region | info | − | crisis |
| EVT-PE-28 | Night Market Clearing | Econ | uncommon | region (Drazna) | choice | ± | currency |
| EVT-PE-29 | The Corridor Bond | Econ | uncommon | region | choice | ± | boom |
| EVT-PE-30 | The Crude Winter | Econ | uncommon | global | info | − | crisis |
| EVT-PE-31 | The Concordat Round | Pol | uncommon | global | choice | ± | summit |
| EVT-PE-32 | The Continental Compact | Pol | common | continent | info | + | summit |
| EVT-PE-33 | The Minister's Villa | Pol | common | region | choice | ± | scandal, topple |
| EVT-PE-34 | The Listening Post Affair | Pol | uncommon | region pair | info | − | incident |
| EVT-PE-35 | The Severance Question | Pol | rare | region | choice | − | referendum, crisis |
| EVT-PE-36 | The Land Charter | Pol | uncommon | region (Zerimba) | choice | ± | referendum |
| EVT-PE-37 | Charter of the Living Sea | Pol | uncommon | region (Maruwai) | info | + | referendum |
| EVT-PE-38 | The Long Camp | Pol | uncommon | region (Awran) | choice | ± | referendum |
| EVT-PE-39 | The Night of Auditors | Pol | rare | region (Velgrad) | choice | − | purge, crisis |
| EVT-PE-40 | The Clean Sweep | Pol | uncommon | region (Tsingara) | info | − | purge |
| EVT-PE-41 | The Thaw Line | Pol | common | region pair | info | + | summit |
| EVT-PE-42 | Skyline Incursion | Pol | common | region (Ashkara) | info | − | incident |
| EVT-PE-43 | Exchange on the Stara Bridge | Pol | uncommon | region (Tirvala) | choice | ± | incident |
| EVT-PE-44 | The Contested Count | Pol | uncommon | region | choice | − | incident, topple, crisis |
| EVT-PE-45 | The Nineteen-Party Question | Pol | common | region (Chandara) | info | − | incident |
| EVT-PE-46 | The Provenance Act | Pol | uncommon | region (Norvela) | info | − | scandal |
| EVT-PE-47 | The Meknara Rescript | Pol | rare | continent (Khaldera) | choice | ± | summit |
| EVT-PE-48 | Syndicated Byline | Pol | uncommon | region pair | info | − | scandal, expose |
| EVT-PE-49 | The Registrar Defects | Pol | uncommon | global | choice | − | scandal, crisis |
| EVT-PE-50 | The Stability Dividend | Pol | common | region | info | + | summit |
| EVT-PE-51 | Reform Spring | Pol | common | region | info | ± | referendum |
| EVT-PE-52 | The Watchline Accord | Pol | rare | region pair (Ashkara/Drazna) | choice | + | summit |
| EVT-PE-53 | Expo Orbis | Pol | uncommon | region (Qassara) | info | + | summit |
| EVT-PE-54 | The March of the Young | Pol | common | region | info | − | incident |
| EVT-PE-55 | The Quiet Statute | Pol | uncommon | region | info | ± | purge |
| EVT-PE-56 | The Bench Falls | Pol | uncommon | region | info | − | incident, topple |
| EVT-PE-57 | The Empty Chair | Pol | rare | region | choice | − | incident, topple, crisis |
| EVT-PE-58 | The Quiet Census | Pol | common | global | info | + | summit |
| EVT-PE-59 | The Crossing Compact | Pol | uncommon | region (Sonhara) | choice | ± | summit |
| EVT-PE-60 | The Vantage Room | Pol | unique | global | choice | ± | summit, crisis |

---

## 4. Economic events (EVT-PE-01..30)

TUNING: **PE-EVT-01**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-01 — The Long Summer** |
| Category / Tags | Economic — boom / `boom` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any `resource-economy` region with Economy 40–75. Weight ×1.5 if WSI ≥ 60. Cooldown per PE-T01. |
| Headline | "COMMODITY INDICES POST THIRD STRAIGHT RECORD" |
| Body | Spot prices for the region's flagship exports clear every forecast. The ministries call it a supercycle; the traders call it Tuesday. |
| Effects | Economy +6 (one-time); `econ.monthly.add +2` (region, 120d); Stability +2; spawn 1 timed Windfall (region). Note: `resource-economy` doubles the swings per ATLAS-TAGS. |
| Interactions | Economy tick, Windfalls (ECO-T03), ATLAS-TAGS doubling, WSI (via Stability). |

TUNING: **PE-EVT-02**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-02 — Lagoon Unicorns** |
| Category / Tags | Economic — boom / `boom` |
| Class / Scope / Popup | uncommon / region (Mbaza) / choice |
| Trigger | Eligible: Mbaza Economy ≥ 45. Weight ×1.5 if Mbaza Development has risen this run (Leapfrog, MBA-BONUS). |
| Headline | "MBAZA STARTUP TRIO VALUED ABOVE THE NATIONAL BUDGET" |
| Body | Three platform companies out of the harbor districts close funding rounds that dwarf the treasury. Half the money is real. |
| Choice A (0 IP) | *Observe.* Mbaza Economy +4; `econ.monthly.add +1` (Mbaza, 90d); spawn 1 timed Windfall (Mbaza). |
| Choice B (20 IP) | *Seed through front funds.* Effects of A, plus Mbaza Influence +6; `windfall.ip.mult ×1.25` (Mbaza, 120d). **Hidden:** 60% — schedule EVT-PE-02b at +150d. |
| Choice C (15 IP) | *Short the froth.* Effects of A; raises EVT-PE-02b chance to 75% (scheduled at +150d); if 02b fires, +30 IP credited that day. **Hidden:** `heat.add +1` (90d). |
| Second beat | **EVT-PE-02b — The Correction** (+150d; A: 25% chance): "MBAZA VALUATIONS HALVE IN A WEEK." Mbaza Economy −8, Stability −4, Public Confidence −5. If B was chosen: Mbaza Influence −4 and Exposure +1.0 (fund registries surface). If C was chosen: +30 IP. |
| Interactions | Windfalls, MBA-BONUS (Leapfrog), Exposure, Heat (org meters). |

TUNING: **PE-EVT-03**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-03 — The Patent Pool** |
| Category / Tags | Economic — breakthrough / `breakthrough` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any region with Development ≥ 4. Weight ×1.5 with Research Doctrine tier ≥ 2 (in addition to RES-B3's `event.weight.mult:breakthrough`). |
| Headline | "MATERIALS CONSORTIUM POOLS 400 PATENTS OVERNIGHT" |
| Body | A university-industry consortium fuses a decade of composite-materials filings into one licensing bloc. Whoever holds the pool holds the next decade's supply chains. |
| Choice A (0 IP) | *Let the market race.* `econ.monthly.add +1` (region, 180d). |
| Choice B (25 IP) | *Acquire the pool through shells.* `econ.monthly.add +2` (region, 180d); `inf.growth.mult ×1.15` (region, 180d). **Hidden:** 25% — Exposure +2.0 at +90d (provenance reporting). |
| Choice C (0 IP, requires Research Doctrine tier ≥ 2) | *License it to your networks.* +15 IP at +10d; `heat.add +1` (60d). |
| Interactions | Research Doctrine (gates C, weights), Influence growth, Exposure, IP economy (04 §5.4). |

TUNING: **PE-EVT-04**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-04 — The Mirror Field** |
| Category / Tags | Economic — breakthrough / `breakthrough` |
| Class / Scope / Popup | rare / region (Sonhara) / info |
| Trigger | Eligible: Sonhara Infrastructure ≥ 35, or any Financial Injection completed in Sonhara within 180d. Weight ×2 after the Migration Wave starting event expires. |
| Headline | "SONHARA MIRROR FIELD SYNCHRONIZES WITH THREE GRIDS" |
| Body | The desert-edge solar array outputs beyond its nameplate and starts selling power across the federation line. The frontier suddenly has a balance sheet. |
| Effects | Sonhara Infrastructure +8, Economy +6; `econ.monthly.add +2` (Sonhara, 240d); WSI +1; sub-roll 25%: `dev.tier.add +1` (Sonhara, PERMANENT — the rare-roll promotion per `03` §5.5); spawn 1 timed Windfall (Sonhara). |
| Interactions | Development tier (`dev.tier.add`), SON-BONUS/Migration Wave, Windfalls, Infrastructure tick. |

TUNING: **PE-EVT-05**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-05 — The Spin-Out** |
| Category / Tags | Economic — breakthrough / `breakthrough` |
| Class / Scope / Popup | uncommon / region (Okaru) / info |
| Trigger | Eligible: Okaru Economy ≥ 75. Cooldown per PE-T01. |
| Headline | "OKARU LAB QUIETLY INCORPORATES; MARKETS NOT QUIET" |
| Body | A state metrology lab spins out its timing-chip division, and the listing oversubscribes in an hour. The professors bow; the brokers do not. |
| Effects | Okaru Economy +5; `econ.monthly.add +1` (Okaru, 180d); spawn 1 timed Windfall (Okaru); if Research Doctrine tier ≥ 3: +10 IP (licensing seat). |
| Interactions | Research Doctrine, Windfalls, Economy tick. |

TUNING: **PE-EVT-06**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-06 — The Prize Race** |
| Category / Tags | Economic — breakthrough / `breakthrough` |
| Class / Scope / Popup | common / global / info |
| Trigger | Always eligible. Weight ×1.5 with Research Doctrine tier ≥ 2. |
| Headline | "TWO CAPITALS CLAIM THE SAME BREAKTHROUGH IN ONE WEEK" |
| Body | Rival institutes announce competing results toward the Veridian Prize; both are probably right. Funding follows flags. |
| Effects | The two highest-Development regions (ties: higher Economy): Economy +3 and Public Confidence +2 each; WSI +1. |
| Interactions | Development tiers, Research Doctrine (`event.weight.mult:breakthrough`), WSI. |

TUNING: **PE-EVT-07**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-07 — The Arlenne Ledger Panic** |
| Category / Tags | Economic — crash / `crash`, `crisis` |
| Class / Scope / Popup | rare / global (origin Arlenne) / choice |
| Trigger | Eligible: Arlenne Economy ≥ 85 AND WSI ≤ 65. Weight ×2 if EVT-PE-10 or EVT-PE-11 fired within 180d. |
| Headline | "CLEARING HALTS IN ARLENNE; SCREENS GO RED WORLDWIDE" |
| Body | A mid-tier clearing house misses a margin call and the finance capital seizes. The regulators are fierce, and today that is the problem. |
| Base effects (all branches) | Arlenne Economy −12; every region with Economy ≥ 70: Economy −4; WSI −4; `econ.monthly.add −2` (Arlenne, 90d). |
| Choice A (0 IP) | *Hold positions.* Cohesion −2. |
| Choice B (30 IP) | *Short the plunge.* +45 IP at +10d. **Hidden:** 40% — schedule EVT-PE-07b at +45d. |
| Choice C (35 IP) | *Backstop the clearing banks.* Arlenne hit becomes −6 (not −12) and the wealthy-region hit −2 (not −4); Arlenne Influence +5, Public Confidence +4. |
| Second beat | **EVT-PE-07b — The Short Inquiry** (+45d, branch B roll): "WHO SOLD FIRST? REGULATORS PULL THE TAPE." Exposure +2.0; Arlenne Intelligence Activity +8; `intel.daily.add +0.10` (Arlenne, 60d). |
| Managed | Choice C → `crisisManaged` (6 IP Windfall, ECO-T03). |
| Interactions | Economy tick, WSI, Exposure, Cohesion, ARL identity (fierce regulators), IP economy. |

TUNING: **PE-EVT-08**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-08 — Terrace Bust** |
| Category / Tags | Economic — crash / `crash` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any region with Economy ≥ 70 AND Stability ≥ 50. Weight ×1.5 if EVT-PE-25 fired within 180d. |
| Headline | "TOWER CRANES STOP MID-SWING AS PROPERTY MARKET FOLDS" |
| Body | A decade of speculative terraces finds no buyers in a single quarter. The banks discover they all lent to the same address. |
| Effects | Economy −8, Stability −4, Public Confidence −5, Resistance +3 (one-time); `econ.monthly.add −1` (region, 120d). |
| Interactions | Stability, Resistance, Economy tick, EVT-PE-25 (credit-boom setup). |

TUNING: **PE-EVT-09**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-09 — The Thin Peg** |
| Category / Tags | Economic — currency crisis / `currency`, `crisis` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any region with (`low-trust` tag OR Economy ≤ 45) AND Economy ≥ 25. Weight ×1.5 if WSI ≤ 50. |
| Headline | "CENTRAL BANK DEFENDS PEG FOR SIX HOURS, THEN DOESN'T" |
| Body | The currency floor gives way before lunch. Import prices arrive by dinner. |
| Effects | Economy −6, Public Confidence −6 (one-time); `stab.daily.add −0.10` (region, 60d); each land neighbor: Economy −2. |
| Managed | A Financial Injection completes in the region within 30d of firing → `crisisManaged` and Stability +4 (one-time, on completion). |
| Interactions | Operations (Financial Injection), adjacency graph, Stability tick, WSI chaos (weight). |

TUNING: **PE-EVT-10**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-10 — The Patagora Spiral** |
| Category / Tags | Economic — sovereign default / `currency`, `crisis` |
| Class / Scope / Popup | rare / region (Patagora) / choice |
| Trigger | Eligible: Patagora Economy ≤ 50. Weight ×2 while the Currency Wobble starting event is active. |
| Headline | "PATAGORA MISSES COUPON; BONDHOLDERS BOOK FLIGHTS" |
| Body | The southern-cone republic defaults for the fourth time in living memory, and this time the creditors are not sentimental. The gauchos have seen this movie; they know who pays for the ending. |
| Base effects (all branches) | Patagora Economy −10, Public Confidence −8; WSI −2. |
| Choice A (0 IP) | *Let it burn.* Patagora Stability −8, Resistance +6; schedule EVT-PE-10b at +60d. |
| Choice B (40 IP) | *Buy the debt at distress.* Patagora Influence +12; `inf.growth.mult ×1.25` (Patagora, 240d). **Hidden:** if The Meridian Files is active when chosen: Exposure +2.0 at +30d ("who bought the bonds?"). |
| Choice C (25 IP, requires Economy Doctrine tier ≥ 2) | *Arrange a consortium restructuring.* Patagora Stability +4, Public Confidence +4; `econ.monthly.add +2` (Patagora, 180d). |
| Second beat | **EVT-PE-10b — Austerity Winter** (+60d, branch A only): "PATAGORA CUTS EVERYTHING BUT THE ANTHEM." Patagora Stability −6, Resistance +8; `res.growth.add +0.05` (Patagora, 90d); Flashpoint (Patagora). |
| Managed | Choice C → `crisisManaged`. |
| Interactions | Currency Wobble (ATLAS-START-EVENTS), Exposure/The Meridian Files, Resistance, Economy Doctrine gate. |

TUNING: **PE-EVT-11**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-11 — The Empty Treasury** |
| Category / Tags | Economic — sovereign default / `currency`, `crisis` |
| Class / Scope / Popup | uncommon / region / info |
| Trigger | Eligible: any region (except Patagora — EVT-PE-10 owns it) with Economy ≤ 35 AND Stability ≤ 45. Weight ×1.5 if WSI ≤ 50. |
| Headline | "MINISTRY CONFIRMS: THE RESERVES WERE A ROUNDING ERROR" |
| Body | The finance ministry restates the accounts and finds them ornamental. Salaries stop clearing; queues start forming. |
| Effects | Economy −8, Stability −6, Public Confidence −8, Resistance +5 (one-time); `econ.monthly.add −2` (region, 120d); each land neighbor: Economy −2; WSI −2. |
| Managed | A Financial Injection completes in the region within 45d → `crisisManaged` and Stability +5 (on completion). |
| Interactions | Operations, Resistance (organization thresholds, 06), WSI, adjacency. |

TUNING: **PE-EVT-12**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-12 — Smelter Winter** |
| Category / Tags | Economic — strike / `strike` |
| Class / Scope / Popup | uncommon / region (Ostrenia) / info |
| Trigger | Eligible: Ostrenia Economy ≤ 55 AND the Wage Strikes starting event is not active (no stacking with ATLAS-START-EVENTS). Weight ×1.5 if Ostrenia Resistance ≥ 20. |
| Headline | "OSTRENIA FOUNDRIES BANK THEIR FIRES" |
| Body | The smelter towns walk out in the same hour, without a visible signal. The oligarchs call it coordination; the unions call it weather. |
| Effects | Ostrenia Economy −5, Stability −5, Resistance +6 (one-time); `econ.monthly.add −1` (Ostrenia, 90d); Flashpoint (Ostrenia). |
| Interactions | Resistance/Flashpoints, Wage Strikes exclusion (atlas), Economy tick, "The Long Winter Strike" storyline (shares fiction, not effects). |

TUNING: **PE-EVT-13**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-13 — Quay Fever** |
| Category / Tags | Economic — strike / `strike` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any region with `maritime` or `trade-hub` tag AND Stability ≤ 65. Weight ×1.5 if the region touches a chokepoint gate (Maylaru, Qassara, Kestrel Isles). |
| Headline | "DOCKWORKERS IDLE THE CRANES; SHIPS ANCHOR AND WAIT" |
| Body | A pay dispute closes the container terminals. Nothing moves except insurance premiums. |
| Effects | Economy −4, Resistance +3 (one-time); `spread.in.mult ×0.5` and `spread.out.mult ×0.5` (region, 30d). |
| Interactions | Routes/spread (`03` §5.2), chokepoints (weight), Resistance, Economy tick. |

TUNING: **PE-EVT-14**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-14 — Tower Hold** |
| Category / Tags | Economic — strike at the Kestrel Air Hub / `strike`, `closure` |
| Class / Scope / Popup | uncommon / region (Kestrel Isles) / info |
| Trigger | Eligible: Kestrel Isles Stability ≤ 65 OR Kestrel Air Hub in state C. Cooldown per PE-T01. |
| Headline | "KESTREL CONTROLLERS WORK TO RULE; LONG-HAUL BOARDS EMPTY" |
| Body | The Hub's controllers begin a procedural slowdown that is technically legal and totally paralyzing. Old money waits in new lounges. |
| Effects | Kestrel Air Hub forced to state C (Screening, ATLAS-GATE-KESTREL) for 20d regardless of conditions (extends if already C); Kestrel Isles Economy −3, Public Confidence −3. |
| Interactions | ATLAS-GATE-KESTREL (routes A4–A9, op risk/Exposure riders), Operations in transit, Economy tick, DIP-A3 (`event.weight.mult:closure`). |

TUNING: **PE-EVT-15**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-15 — Straits Closure** |
| Category / Tags | Economic — chokepoint disruption / `closure`, `crisis` |
| Class / Scope / Popup | rare / region (Maylaru) / choice |
| Trigger | Eligible: (Maylaru Stability ≤ 45 OR Maylaru Resistance ≥ 40) AND Maylaru Straits gate not already in state D. Weight ×1.5 if WSI ≤ 55. This is the event the atlas gate table names ("forced by event", ATLAS-GATE-MAYLARU). |
| Headline | "FREIGHTER FIRE OFF THE NARROWS; INSURERS PULL COVER" |
| Body | A burning bulk carrier and an unverified mine report empty the world's busiest sea lane in a day. Every hull turns south the long way. |
| Base effects (all branches) | Maylaru Straits gate forced to state D for 15d — state D consequences apply per ATLAS-GATE-MAYLARU (Maylaru, Okaru, Australis −2 Economy/month while closed). |
| Choice A (0 IP) | *Wait for the sweep.* Closure runs 15d; WSI −2. |
| Choice B (20 IP) | *Fund the clearance flotilla.* Closure ends at +6d; Maylaru Influence +6, Public Confidence +4; schedule EVT-PE-15b at +45d. |
| Choice C (15 IP + 1 Operative, 10d) | *Prolong it quietly.* Closure runs 30d; Tsingara and Chandara Economy −3 (one-time); Qassara Economy +4 (rerouted traffic). **Hidden:** 35% — Exposure +3.0 at +20d (port logs point to a broker). |
| Second beat | **EVT-PE-15b — The Narrows Communiqué** (+45d, branch B only): "STRAITS STATES SIGN TRANSIT PROTOCOL." WSI +2; `event.weight.mult:closure ×0.75` (global, 240d). |
| Managed | Choice B → `crisisManaged`. |
| Interactions | ATLAS-GATE-MAYLARU, routes/spread, Economy tick, Exposure, Operatives, DIP-A3 stacking. |

TUNING: **PE-EVT-16**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-16 — Canal Blockage** |
| Category / Tags | Economic — chokepoint disruption / `closure`, `crisis` |
| Class / Scope / Popup | uncommon / region (Qassara) / choice |
| Trigger | Eligible: Qassara Canal gate not in state D. Weight ×1.5 if WSI ≤ 55. This is the event the atlas gate table names (ATLAS-GATE-QASSARA interactions). |
| Headline | "MEGASHIP GROUNDS IN THE QASSARA CUT" |
| Body | A hull longer than the channel is wide wedges diagonal at kilometer nine. The world learns the word "bank effect." |
| Base effects (all branches) | Qassara Canal gate forced to state D for 12d — state D consequences apply per ATLAS-GATE-QASSARA (Solmara, Mbaza, Maylaru, Chandara −2 Economy/month while closed; WSI −2 one-time). |
| Choice A (0 IP) | *Queue with everyone else.* Blockage runs 12d. |
| Choice B (15 IP) | *Bankroll the salvage consortium.* Canal reopens at +5d; Qassara Influence +5. **Hidden:** `heat.add +1` (60d) — the salvage contracts carry fingerprints. |
| Choice C (10 IP) | *Buy the queue.* Your shipping fronts clear first on reopening: +12 IP on the reopening day; Qassara Public Confidence −3 ("favoritism"). |
| Managed | Choice B → `crisisManaged`. |
| Interactions | ATLAS-GATE-QASSARA, QAS-BONUS (Sovereign Ledger suspends while closed), WSI, Heat, IP economy. |

TUNING: **PE-EVT-17**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-17 — The Tariff Ladder** |
| Category / Tags | Economic — trade war / `trade-war`, `crisis` |
| Class / Scope / Popup | rare / global (Tsingara ↔ Arlenne) / choice |
| Trigger | Eligible: Tsingara Economy ≥ 70 AND Arlenne Economy ≥ 70 AND WSI ≤ 60. Cooldown per PE-T01. |
| Headline | "TSINGARA AND ARLENNE TRADE TARIFF SCHEDULES LIKE ARTILLERY" |
| Body | The manufacturing superpower and the finance capital begin matching each other's duties within hours of publication. Everyone else's supply chain is the terrain. |
| Base effects (all branches) | War state 90d: `econ.monthly.add −2` (Tsingara AND Arlenne, 90d); every `trade-hub` region: Economy −3 (one-time); WSI −3. |
| Choice A (0 IP) | *Neutrality.* Schedule EVT-PE-17b at +90d. |
| Choice B (25 IP + 1 Operative, 15d) | *Feed both furnaces.* War modifiers REFRESH to 180d; arbitrage pays +2 IP per 15d while the war runs (max +24 IP). **Hidden:** 30% — Exposure +2.0 at +60d (customs forensics). |
| Choice C (20 IP, requires Diplomacy Doctrine tier ≥ 2) | *Broker the corridor truce.* War modifiers end at +30d; Influence +5 in Tsingara AND Arlenne; WSI +2; schedule EVT-PE-17b at +30d. |
| Second beat | **EVT-PE-17b — The Truce Round** (as scheduled): "DELEGATIONS AGREE TO DISAGREE, PROFITABLY." WSI +2. If C was chosen: `spread.in.mult ×1.15` (Tsingara AND Arlenne, 120d). If A: 50% sub-roll — war modifiers REFRESH once for 90d and the beat's WSI +2 is skipped. |
| Managed | Choice C → `crisisManaged`. |
| Interactions | Economy tick, `trade-hub` tag, WSI, Diplomacy Doctrine gate, Exposure, Operatives. |

TUNING: **PE-EVT-18**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-18 — Border Levies** |
| Category / Tags | Economic — trade war / `trade-war`, `closure` |
| Class / Scope / Popup | common / region pair / info |
| Trigger | Eligible: any land-adjacent pair, both Stability ≥ 30. Target rule: uniform draw over land edges. Weight ×1.5 if WSI ≤ 55. |
| Headline | "TWO NEIGHBORS DISCOVER PAPERWORK AS A WEAPON" |
| Body | New levies and "phytosanitary reviews" appear on both sides of the crossing overnight. The truck queue is visible from orbit. |
| Effects | Both regions: Economy −3 (one-time); `spread.in.mult ×0.7` and `spread.out.mult ×0.7` (both regions, 45d); WSI −1. |
| Interactions | Adjacency graph/routes, WSI, DIP-A3 (`event.weight.mult:closure`), Economy tick. |

TUNING: **PE-EVT-19**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-19 — The Procurement File** |
| Category / Tags | Economic — corruption scandal / `scandal` |
| Class / Scope / Popup | common / region / choice |
| Trigger | Eligible: any region with `patronage` or `oligarchic` tag AND Public Confidence ≥ 35. Weight ×1.5 if an election is due within 180d (`07` hook). |
| Headline | "MINISTRY PAID TRIPLE FOR BRIDGES THAT AREN'T THERE" |
| Body | An audit intern finds the same invoice eleven times. The minister expresses full confidence in the process he invented. |
| Base effects (all branches) | Public Confidence −6, Stability −2 (one-time). |
| Choice A (0 IP) | *Clip and file.* `pc.daily.add +0.10` (region, 60d — the story burns out); next Leverage Dossier in region: `op.success.add +10` (region, 180d — you kept the receipts). |
| Choice B (20 IP) | *Own the successor.* Influence +8 (region). **Hidden:** 25% — Exposure +1.0 at +45d. |
| Choice C (10 IP) | *Fan it.* Public Confidence −6 further, Resistance +4; `res.growth.add +0.03` (region, 60d); if an election is due within 180d: incumbent raw −5 (region, next Count — §2.2 incumbent adjustment, source `event:EVT-PE-19`). |
| Interactions | Elections (07), Operations (Leverage Dossier), Resistance, Public Confidence, ATLAS-TAGS doubling (`oligarchic`). |

TUNING: **PE-EVT-20**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-20 — The Ghost Ledger** |
| Category / Tags | Economic — corruption scandal, org-adjacent / `scandal`, `expose` |
| Class / Scope / Popup | uncommon / region / info |
| Trigger | Eligible: Cohesion ≤ 60 OR any Operation failed within 30d. Target rule: your highest-Influence region with Intelligence Activity ≥ 50. Weight ×1.5 during The Pattern Phase. |
| Headline | "LEAKED SHELL ACCOUNTS TRACE TO NO ONE, EXPENSIVELY" |
| Body | A dumped ledger shows money moving with purpose and no owner. The byline promises a part two. |
| Effects | Exposure +2.0 (within the canon exposé band; `expose` doctrine modifiers apply); Intelligence Activity +6 (region); `heat.add +1` (90d); Cohesion −3. |
| Interactions | Cohesion/leaks (`03` §6.3), Exposure phases, Media Doctrine (`event.weight.mult:expose`, `expose.exposure.add`), RES-T02 exposé aftermath in the region. |

TUNING: **PE-EVT-21**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-21 — The Seam** |
| Category / Tags | Economic — boom / `boom` |
| Class / Scope / Popup | uncommon / region (Kwahari) / choice |
| Trigger | Eligible: Kwahari Economy ≤ 70. Weight ×2 while the Concession Auction starting event is active. |
| Headline | "NEW LODE AT KWAHARI: ASSAYS 'BEYOND COMMERCIAL'" |
| Body | A survey crew clips into a seam that rewrites the concession maps. Boomtown rents double before the drill cools. |
| Base effects (all branches) | Kwahari Economy +6; spawn 1 timed Windfall (Kwahari). Note: `resource-economy` doubles the swings per ATLAS-TAGS. |
| Choice A (0 IP) | *Watch the boomtowns swell.* Stability −2; `econ.monthly.add +1` (Kwahari, 120d). |
| Choice B (20 IP) | *Take a Concession.* +1 KWA-BONUS Concession stack (atlas rules: max 5; +2 Economy, +3 Influence, +0.02/day growth; Meridian-phase Exposure drip applies). **Hidden:** 30% — Resistance +5 at +60d (claims dispute). |
| Choice C (10 IP) | *Auction it to local cooperatives.* Stability +5, Public Confidence +5. |
| Interactions | KWA-BONUS (Concession stacks), Windfalls, Resistance, Exposure drip (Meridian). |

TUNING: **PE-EVT-22**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-22 — The Azure Season** |
| Category / Tags | Economic — boom / `boom` |
| Class / Scope / Popup | common / region (Solmara) / info |
| Trigger | Eligible: Solmara Stability ≥ 50 AND current month ∈ {Junos, Serot, Helion}. Cooldown per PE-T01. |
| Headline | "SOLMARA POSTS RECORD ARRIVALS; PORTS RUN DOUBLE SHIFTS" |
| Body | The coast books out for the season and the patronage machines purr on the proceeds. Everyone's cousin has a job until Aster. |
| Effects | Solmara Economy +5, Public Confidence +3 (one-time); `econ.monthly.add +1` (Solmara, 90d); spawn 1 timed Windfall (Solmara). |
| Interactions | Calendar (canon month names), Windfalls, Economy tick, `patronage` tag drift (unchanged, noted for UI copy). |

TUNING: **PE-EVT-23**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-23 — The Gray Amnesty** |
| Category / Tags | Economic — capital amnesty / `currency` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any region with `low-trust` or `patronage` tag AND Economy ≤ 60. Cooldown per PE-T01. |
| Headline | "NO QUESTIONS ASKED: REPATRIATION WINDOW OPENS FOR 90 DAYS" |
| Body | The treasury offers absolution at a flat rate for money willing to come home. The queue forms in alphabetical order of shell company. |
| Choice A (0 IP) | *Abstain.* Region Economy +4, Public Confidence +2 (capital returns without you). |
| Choice B (15 IP) | *Wash a tranche of reserves.* Effects of A, plus +30 IP at +20d. **Hidden:** 25% — Exposure +2.0 at +40d (amnesty audit). |
| Choice C (25 IP + 1 Operative, 10d) | *Flood the window.* Effects of A, plus +45 IP at +20d; `heat.add +2` (90d). **Hidden:** 40% — Exposure +3.0 at +40d. |
| Interactions | IP economy (04 §5.4 price/payout audit, §6 of this file), Exposure, Heat, Operatives. |

TUNING: **PE-EVT-24**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-24 — Convoy Season** |
| Category / Tags | Economic — boom at the Maylaru Straits / `boom` |
| Class / Scope / Popup | common / region (Maylaru) / info |
| Trigger | Eligible: Maylaru Straits gate in state A or B for the last 60 consecutive days. Cooldown per PE-T01. |
| Headline | "STRAITS TRAFFIC SETS TONNAGE RECORD" |
| Body | Calm water, cheap fuel, and a full order book put more steel through the Narrows than any season on record. The lighthouse keepers bill overtime. |
| Effects | Maylaru, Okaru, Australis: Economy +3 (one-time); spawn 1 timed Windfall (Maylaru); if gate state B (Warden): `windfall.ip.mult ×1.2` (Suvarna continent, 30d — stacks multiplicatively with the MAY-BONUS rider). |
| Interactions | ATLAS-GATE-MAYLARU / MAY-BONUS, Windfalls, Economy tick. |

TUNING: **PE-EVT-25**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-25 — The Long Easing** |
| Category / Tags | Economic — credit boom / `boom` |
| Class / Scope / Popup | common / global / info |
| Trigger | Eligible: WSI ≥ 55 AND neither EVT-PE-07 nor EVT-PE-08 fired within 120d. Cooldown per PE-T01. |
| Headline | "RATES DRIFT DOWN EVERYWHERE AT ONCE; NOBODY OBJECTS" |
| Body | The major central banks ease in accidental unison and asset prices thank them. Risk is repriced as nostalgia. |
| Effects | Every region with Economy ≥ 60: `econ.monthly.add +2` (90d); WSI +2; spawn 1 timed Windfall (highest-Economy region). **Hidden:** 30% — schedule EVT-PE-25b at +180d. |
| Second beat | **EVT-PE-25b — The Overhang** (+180d, hidden roll): "THE BILL FOR THE QUIET YEARS ARRIVES." The two highest-Economy regions: Economy −8, Stability −3 (one-time); WSI −3. |
| Interactions | Economy tick, WSI, Windfalls, EVT-PE-08 weight (crash follows credit). |

TUNING: **PE-EVT-26**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-26 — The Full Granary** |
| Category / Tags | Economic — harvest boom / `boom` |
| Class / Scope / Popup | common / region (Zerimba) / info |
| Trigger | Eligible: current month = Aster (harvest) AND Zerimba Stability ≥ 30. Cooldown per PE-T01 (in practice: once per year). |
| Headline | "ZERIMBA HARVEST OVERFLOWS THE RIVER SILOS" |
| Body | The breadbasket delivers its best yield in a decade and the barges ride low. Land disputes pause for the weighing. |
| Effects | Zerimba Economy +5, Stability +4, Public Confidence +3 (one-time); Tembala continent: Economy +1; WSI +1. Note: `agrarian` caps Zerimba at Tier 3 — no `dev.tier` effect here by design. |
| Interactions | Calendar (Aster), continent scope, Stability, Land Dispute starting event (fiction only). |

TUNING: **PE-EVT-27**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-27 — The Lean Season** |
| Category / Tags | Economic — food price spike / `crisis` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any `agrarian` region, current month ∈ {Ombre, Novem}. Weight ×1.5 if WSI ≤ 50; ×2 if Zerimba Stability < 30. |
| Headline | "GRAIN FUTURES SPIKE AS RAINS FAIL THE BASIN" |
| Body | A failed planting season meets a thin global reserve. Bread math becomes street math. |
| Effects | Origin region: Economy −5, Stability −5 (one-time; `agrarian` halves the Stability loss per ATLAS-TAGS); every `youth-bulge` region: Stability −2, Resistance +2; WSI −2. |
| Managed | A Financial Injection completes in the origin region within 30d → `crisisManaged`. |
| Interactions | ATLAS-TAGS (`agrarian`, `youth-bulge`), Resistance, WSI, Operations. |

TUNING: **PE-EVT-28**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-28 — Night Market Clearing** |
| Category / Tags | Economic — gray economy / `currency` |
| Class / Scope / Popup | uncommon / region (Drazna) / choice |
| Trigger | Eligible: Smuggling Boom starting event has ended OR your Drazna Influence ≥ 25. Cooldown per PE-T01. |
| Headline | "DRAZNA'S PASSES MOVE MORE FREIGHT AT NIGHT THAN BY DAY" |
| Body | The clans have standardized their tariffs, which is more than the government can say. Somebody should tax that. |
| Choice A (0 IP) | *Stay out.* Drazna Economy +3, Intelligence Activity +2. |
| Choice B (15 IP) | *Tax the corridors.* +3 IP per 30d for 180d (total +18 IP); Drazna Influence +4; `heat.add +1` (180d). |
| Choice C (0 IP + 1 Operative, 12d) | *Hand the route maps to a Counter-Sweep.* Drazna Intelligence Activity −8, Stability +4, Economy −4. |
| Interactions | Smuggling Boom (ATLAS-START-EVENTS), Operations (Counter-Sweep), IP economy, Heat, `clan-networks` tag (fiction + Infiltrate synergy noted in atlas). |

TUNING: **PE-EVT-29**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-29 — The Corridor Bond** |
| Category / Tags | Economic — infrastructure boom / `boom` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any region with Infrastructure ≤ 40 AND Economy ≥ 40. Cooldown per PE-T01. |
| Headline | "RECORD BOND ISSUE TO PAVE THE INTERIOR" |
| Body | A generational infrastructure bond sells out to great applause and modest diligence. The corridor will open on schedule or on paper. |
| Choice A (0 IP) | *Applaud from a distance.* Infrastructure +4; `infra.monthly.add +1` (region, 120d). |
| Choice B (15 IP) | *Underwrite through fronts.* Effects of A, plus Influence +5; `inf.erosion.mult ×0.8` (region, 180d — you own the roads). **Hidden:** 30% — schedule EVT-PE-29b at +120d. |
| Choice C (10 IP) | *Skim the tranches.* Infrastructure +2 only; +20 IP at +30d; Public Confidence −3. **Hidden:** 25% — Exposure +1.0 at +60d. |
| Second beat | **EVT-PE-29b — The Bond Falls Due** (+120d, branch B roll): "CORRIDOR COSTS TRIPLE; UNDERWRITERS UNNAMED, BLAMED." Region Economy −5, Public Confidence −4, your Influence −4. |
| Interactions | Infrastructure tick, Influence erosion, Exposure, IP economy. |

TUNING: **PE-EVT-30**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-30 — The Crude Winter** |
| Category / Tags | Economic — energy price spike / `crisis` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: current month ∈ {Frost, Ender}. Weight ×1.5 if WSI ≤ 60. |
| Headline | "HEATING SEASON OPENS WITH A SUPPLY SCARE" |
| Body | A cold snap, two refinery fires, and a nervous futures pit triple the price of warmth. Exporters send condolences on embossed paper. |
| Effects | Every region with Development ≥ 4: Economy −4 (one-time) and `econ.monthly.add −1` (60d); Qassara and Awran (exporters): Economy +5; WSI −2. |
| Managed | — (no managed condition; the tag exists for `K_chaos` weighting only). |
| Interactions | Development tiers, calendar (Frost/Ender), Economy tick, WSI. |

---

## 5. Political events (EVT-PE-31..60)

TUNING: **PE-EVT-31**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-31 — The Concordat Round** |
| Category / Tags | Political — summit / `summit` |
| Class / Scope / Popup | uncommon / global / choice |
| Trigger | Always eligible. Weight ×1.5 if WSI ≤ 50. Host region: highest Public Confidence worldwide. |
| Headline | "TWENTY-FOUR FLAGS, ONE COMMUNIQUÉ, ZERO SURPRISES" |
| Body | The annual heads-of-government round convenes to reassure the markets and each other. The interesting meetings are not on the schedule. |
| Choice A (0 IP) | *Watch the communiqués.* WSI +2; host region Public Confidence +2. |
| Choice B (20 IP + 1 Operative, 20d) | *Seat your people in the secretariat.* Sub-roll 70%: host Influence +4; `election.swing.add +3` (host, next election); `reach.add +1` (60d). Failure 30%: Exposure +2.0. |
| Choice C (15 IP) | *Quietly scuttle it.* WSI −3; `event.weight.mult:summit ×0.5` (global, 180d). |
| Interactions | WSI, elections (07), Reach (org meters), Exposure, Operatives. |

TUNING: **PE-EVT-32**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-32 — The Continental Compact** |
| Category / Tags | Political — summit / `summit` |
| Class / Scope / Popup | common / continent / info |
| Trigger | Eligible: any continent whose average Stability ≥ 50. Target rule: uniform among eligible continents. Cooldown per PE-T01. |
| Headline | "NEIGHBORS SIGN MUTUAL-STABILITY FRAMEWORK" |
| Body | Interior ministries agree to share watchlists and warn each other before devaluations. It will hold until it is tested. |
| Effects | Continent: Stability +3 (one-time), `intel.daily.add +0.03` (continent, 90d — pooled counter-intelligence watches you too); WSI +2. |
| Interactions | Continent scope (`03` §3.1), Intelligence Activity, WSI. |

TUNING: **PE-EVT-33**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-33 — The Minister's Villa** |
| Category / Tags | Political — scandal / `scandal`, `topple` |
| Class / Scope / Popup | common / region / choice |
| Trigger | Eligible: any region with an election due within 180d (`07` hook) AND Public Confidence ≥ 30. Weight ×1.5 in `press-freedom` regions. |
| Headline | "MINISTER'S SEASIDE VILLA REGISTERED TO HIS DRIVER" |
| Body | The interior minister's declared salary and his undeclared architecture disagree. The driver is unavailable for comment, being in Solmara. |
| Base effects (all branches) | Public Confidence −5 (one-time). |
| Choice A (0 IP) | *Clip and file.* Next Leverage Dossier in region: `op.success.add +10` (region, 180d). |
| Choice B (10 IP) | *Amplify.* Public Confidence −5 further; incumbent raw −6 (region, next Count — §2.2 incumbent adjustment, source `event:EVT-PE-33`). **Hidden:** 20% — Exposure +1.0 at +30d. |
| Choice C (15 IP) | *Shield him, own him.* Public Confidence +3 (story dies); Influence +6. **Hidden:** if any exposé fires in this region within 120d: extra Exposure +1.0 (the shield becomes the story). |
| Interactions | Elections (07 — `topple` arms the §2.3 snap guard (a), 0.30 for Kestrel Isles, and the §7.3 leader replacement; B's incumbent adjustment lands at the next Count), Operations (Leverage Dossier), Exposure, Media Doctrine (`expose` weights affect the Hidden C clause). |

TUNING: **PE-EVT-34**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-34 — The Listening Post Affair** |
| Category / Tags | Political — diplomatic incident / `incident` |
| Class / Scope / Popup | uncommon / region pair / info |
| Trigger | Eligible: any `surveillance-state` region with at least one land neighbor. Target rule: uniform among its neighbors for the offended party. Cooldown per PE-T01. |
| Headline | "ANTENNA FARM ON THE BORDER WAS POINTED THE WRONG WAY" |
| Body | A defector's slides show the listening post's true azimuth: inward, at a friend. The friend recalls its ambassador and its students. |
| Effects | Spying region: Public Confidence −4; both regions: Intelligence Activity +5, `spread.in.mult ×0.8` (both, 60d); WSI −2. |
| Interactions | Intelligence Activity, routes/spread, WSI, `surveillance-state` tag. |

TUNING: **PE-EVT-35**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-35 — The Severance Question** |
| Category / Tags | Political — secession referendum / `referendum`, `crisis` |
| Class / Scope / Popup | rare / region / choice |
| Trigger | Eligible: any region with Stability ≤ 40 AND at least one of `clan-networks`, `frontier`, `civic-protest`. Weight ×1.5 if Resistance ≥ 40. |
| Headline | "PROVINCIAL ASSEMBLY VOTES TO PUT THE MAP ON THE BALLOT" |
| Body | The upland provinces schedule a severance referendum the capital insists is illegal. Both sides print flags in advance. |
| Base effects (all branches) | Stability −4 (one-time); Flashpoint (region); schedule EVT-PE-35b at +60d. |
| Choice A (0 IP) | *Neutrality.* — |
| Choice B (20 IP) | *Bankroll the unionists.* EVT-PE-35b leans stay (+25 pp); Influence +4 (the grateful center). |
| Choice C (20 IP) | *Bankroll the separatists.* EVT-PE-35b leans leave (+25 pp). |
| Second beat | **EVT-PE-35b — The Severance Vote** (+60d): base 35% leave / 65% stay, shifted by B or C. **Stay:** Stability +6, Public Confidence +4; Flashpoint clears. **Leave:** Stability −10, Public Confidence −10, Economy −6; `inf.growth.mult ×1.3` (region, 240d — broken institutions are porous); WSI −3; Flashpoint persists. |
| Managed | Stay outcome after choosing B → `crisisManaged`. |
| Interactions | Referendum machinery (07), Resistance/Flashpoints, WSI, Influence growth. |

TUNING: **PE-EVT-36**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-36 — The Land Charter** |
| Category / Tags | Political — referendum / `referendum` |
| Class / Scope / Popup | uncommon / region (Zerimba) / choice |
| Trigger | Eligible: (Land Dispute starting event active AND Zerimba Stability < 30 — this is the escalation the atlas reserves) OR (Land Dispute expired AND Zerimba Stability ≤ 45). |
| Headline | "ZERIMBA TO VOTE ON WHO OWNS THE RIVER BANKS" |
| Body | The land question goes to a national ballot after a season of fence-cutting. Every hectare has two histories. |
| Base effects (all branches) | Schedule EVT-PE-36b at +45d. |
| Choice A (0 IP) | *Let the villages decide.* — |
| Choice B (15 IP) | *Draft the fine print.* On a pass at 36b: Influence +8 additionally. **Hidden:** 25% — Resistance +4 at +30d ("foreign pens" story). |
| Choice C (10 IP) | *Stall the vote.* EVT-PE-36b delayed to +135d; Zerimba Stability −3 now. |
| Second beat | **EVT-PE-36b — The Land Charter Vote** (as scheduled): pass 60% / fail 40%. **Pass:** Zerimba Stability +8, Public Confidence +6, Economy +3 (plus the B rider). **Fail:** Stability −6, Resistance +6; Flashpoint (Zerimba). |
| Interactions | Land Dispute (ATLAS-START-EVENTS), referendum machinery (07), Resistance, Stability. |

TUNING: **PE-EVT-37**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-37 — Charter of the Living Sea** |
| Category / Tags | Political — referendum / `referendum` |
| Class / Scope / Popup | uncommon / region (Maruwai) / info |
| Trigger | Eligible: Maruwai Public Confidence ≥ 60. Cooldown per PE-T01. |
| Headline | "MARUWAI VOTERS GRANT THE OCEAN LEGAL STANDING" |
| Body | The twin islands pass the Charter with a turnout that embarrasses larger democracies. Six governments announce reviews they will not finish. |
| Effects | Maruwai Public Confidence +6, Stability +4, Economy −2 (compliance costs); WSI +2; `event.weight.mult:summit ×1.25` (global, 120d — moral momentum). |
| Interactions | WSI, event weights (summit family), Public Confidence, Maruwai identity (environmental moral leadership). |

TUNING: **PE-EVT-38**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-38 — The Long Camp** |
| Category / Tags | Political — assembly / `referendum` |
| Class / Scope / Popup | uncommon / region (Awran) / choice |
| Trigger | Eligible: Awran Stability ≤ 50. Weight ×1.5 while the Resource Rush starting event is active. |
| Headline | "NOMAD FEDERATIONS PITCH A CAPITAL OF TENTS" |
| Body | The federations convene a Long Camp to renegotiate the compact with the weak center. Attendance is the vote. |
| Base effects (all branches) | Awran Intelligence Activity +3 (everyone sends watchers). |
| Choice A (0 IP) | *Send observers only.* Awran Stability +2 (talk defuses). |
| Choice B (20 IP) | *Fund the Assembly's center.* Awran Stability +8, Public Confidence +5, Influence +4. **Hidden:** 30% — Resistance +5 at +60d (councils resent the center's new money). |
| Choice C (20 IP) | *Sponsor the councils.* `inf.growth.mult ×1.2` (Awran, 240d); Awran Stability −4. **Hidden:** 25% — schedule EVT-PE-38b at +90d. |
| Second beat | **EVT-PE-38b — The Camp Disperses** (+90d, branch C roll): "COUNCILS WALK OUT; THE COMPACT IS A RUMOR AGAIN." Awran Stability −8, Resistance +6; Flashpoint (Awran). |
| Interactions | Resource Rush (ATLAS-START-EVENTS), AWR identity (weak center), Resistance, Influence growth. |

TUNING: **PE-EVT-39**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-39 — The Night of Auditors** |
| Category / Tags | Political — purge / `purge`, `crisis` |
| Class / Scope / Popup | rare / region (Velgrad) / choice |
| Trigger | Eligible: Velgrad Stability ≤ 60 AND your Velgrad Influence ≥ 15. Weight ×1.5 if Cohesion ≤ 50 (leaks invite it). Distinct from the Succession Window ("Palace of Mirrors" storyline) — this is a ministries purge, not a succession. |
| Headline | "VELGRAD SEALS SIX MINISTRIES 'FOR ACCOUNTING REASONS'" |
| Body | The security services audit the bureaucracy the way weather audits a village. Some of the files that burn are yours. |
| Base effects (all branches) | Velgrad Public Confidence −4; Intelligence Activity +8; your Velgrad Influence −6; schedule EVT-PE-39b at +30d (unless Choice C). |
| Choice A (0 IP) | *Go to ground.* `inf.growth.mult ×0.7` (Velgrad, 90d). |
| Choice B (15 IP + 1 Operative, 15d) | *Feed the auditors rivals' names.* Sub-roll 65%: the Influence hit becomes −2 (not −6) and Intelligence Activity −5. Failure 35%: Exposure +3.0. |
| Choice C (25 IP) | *Extract the network core.* Influence −10 total (deep cuts) but Cohesion +3 (loyalty proven); EVT-PE-39b cancelled. |
| Second beat | **EVT-PE-39b — The Survivor** (+30d): sub-roll 50/50. **Hardliner consolidates:** Velgrad Stability +5; the `state-media` Media-Doctrine penalty deepens −25% → −40% (360d, mirroring the atlas pattern). **Reformer consolidates:** Velgrad Public Confidence +6; `inf.growth.mult ×1.15` (Velgrad, 180d). |
| Managed | Choice B success → `crisisManaged`. |
| Interactions | Cohesion, Intelligence Activity, Media Doctrine (`state-media`), Operatives, Exposure. |

TUNING: **PE-EVT-40**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-40 — The Clean Sweep** |
| Category / Tags | Political — purge / `purge` |
| Class / Scope / Popup | uncommon / region (Tsingara) / info |
| Trigger | Eligible: Tsingara Intelligence Activity ≥ 85 AND your Tsingara Influence ≥ 10. Cooldown per PE-T01. |
| Headline | "TSINGARA ANNOUNCES 4,000 ARRESTS, ALPHABETICALLY" |
| Body | The anti-graft campaign publishes its list with the confidence of a state that already knows the verdicts. Two names were yours. |
| Effects | Your Tsingara Influence −5; `intel.daily.add +0.08` (Tsingara, 60d); Tsingara Public Confidence +3 (the public approves); Cohesion −2 (your people are rattled). |
| Interactions | Intelligence Activity, Cohesion, `state-media`/`surveillance-state` tags, Counter-Sweep counterplay (Operations). |

TUNING: **PE-EVT-41**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-41 — The Thaw Line** |
| Category / Tags | Political — rapprochement / `summit` |
| Class / Scope / Popup | common / region pair / info |
| Trigger | Eligible: any land-adjacent pair, both Stability ≥ 50. Weight ×1.5 if EVT-PE-18, 34, or 42 fired on this pair within 180d (making up). |
| Headline | "TWO CAPITALS REOPEN THE NIGHT TRAIN" |
| Body | Foreign ministers exchange visits and the border posts exchange staff photos. The thaw is fragile, photogenic, and real. |
| Effects | Both regions: Public Confidence +4 (one-time); `spread.in.mult ×1.25` and `spread.out.mult ×1.25` (both, 90d); WSI +2. |
| Interactions | Routes/spread, WSI, prior incident events (weight coupling). |

TUNING: **PE-EVT-42**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-42 — Skyline Incursion** |
| Category / Tags | Political — diplomatic incident / `incident` |
| Class / Scope / Popup | common / region (Ashkara) / info |
| Trigger | Eligible: Border Standoff starting event active OR Ashkara Intelligence Activity ≥ 60. Cooldown per PE-T01. |
| Headline | "UNMARKED AIRCRAFT CROSSES THE ASHKARA LINE AT DAWN" |
| Body | Radar tracks an intruder for eleven minutes that both sides deny owning. The funerals, when they come, will be owned by someone. |
| Effects | Ashkara Stability −4, Intelligence Activity +5; Drazna Stability −2; WSI −1; all Operation risk in Ashkara +5 pp (60d — stacks with Border Standoff's +10 pp). |
| Interactions | Border Standoff / ASH-BONUS Border Flare cycle, Operations risk, WSI. |

TUNING: **PE-EVT-43**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-43 — Exchange on the Stara Bridge** |
| Category / Tags | Political — spy swap / `incident` |
| Class / Scope / Popup | uncommon / region (Tirvala) / choice |
| Trigger | Eligible: Tirvala Intelligence Activity ≥ 40 AND WSI ≤ 65. Cooldown per PE-T01. |
| Headline | "FOG, FLOODLIGHTS, AND FOURTEEN PARDONS AT THE STARA BRIDGE" |
| Body | The powers swap prisoners on Tirvala's old rail bridge, as tradition demands. Everyone counts heads twice. |
| Choice A (0 IP) | *Watch from the fog.* Tirvala Intelligence Activity −3 (tension vents); WSI +1. |
| Choice B (15 IP + 1 Operative, 10d) | *Slip an asset into the exchange.* Sub-roll 70%: `intel.daily.add −0.05` (Tirvala, 180d) and `op.success.add +5` (Zarova continent, 180d). Failure 30%: Exposure +2.0; Tirvala Intelligence Activity +6. |
| Choice C (5 IP) | *Tip the press.* Swap collapses: Velgrad and Arlenne Public Confidence −3 each (patrons embarrassed); Tirvala Stability −3; `event.weight.mult:incident ×1.25` (global, 90d). |
| Interactions | Intelligence Activity, Operations (continent-scoped success bonus), Exposure, event weights, Tirvala identity (squeezed between powers). |

TUNING: **PE-EVT-44**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-44 — The Contested Count** |
| Category / Tags | Political — election dispute / `incident`, `topple`, `crisis` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any region whose election resolved within the last 15d with `lastMargin` < 5 pp (`07` hooks). Weight ×1.5 in `low-trust` regions. |
| Headline | "BOTH CANDIDATES DECLARE VICTORY FROM THE SAME BALCONY" |
| Body | The count stops at 99% for reasons nobody can certify. The crowd outside the commission has stopped chanting numbers. |
| Base effects (all branches) | Stability −6, Public Confidence −6 (one-time); Flashpoint (region). |
| Choice A (0 IP) | *Let the court rule.* At +30d: Stability +4, Public Confidence +2. |
| Choice B (15 IP) | *Back the incumbent's certification.* If `incumbentAligned`: Influence +5; else no gain; Resistance +5 either way. **Hidden:** 25% — Exposure +1.0 at +30d. |
| Choice C (20 IP) | *Force a re-run.* Schedule EVT-PE-44b at +45d. |
| Second beat | **EVT-PE-44b — The Second Count** (+45d, branch C): a re-run election resolves per `07` with `election.swing.add +5` for your preferred bloc; Stability +3, Public Confidence +4 on resolution. |
| Managed | Region Stability ≥ 50 within 60d of the base event → `crisisManaged`. |
| Interactions | Elections (07 — margins, alignment, re-runs; `topple` arms the §2.3 snap guard (a) and the §7.3 leader replacement), Resistance/Flashpoints, Exposure. |

TUNING: **PE-EVT-45**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-45 — The Nineteen-Party Question** |
| Category / Tags | Political — coalition collapse / `incident` |
| Class / Scope / Popup | common / region (Chandara) / info |
| Trigger | Eligible: Chandara Public Confidence ≤ 55 AND no Chandara election within the next 60d (`07` hook — else 07 owns the story). Cooldown per PE-T01. |
| Headline | "CHANDARA COALITION LOSES ITS NINETEENTH PARTNER, AND ITS MAJORITY" |
| Body | A junior partner with four seats discovers it is load-bearing. The federation does what it always does: everything, loudly, at once. |
| Effects | Chandara Stability −5, Public Confidence −4; `moveElection(Chandara, −90d)` (07 reschedule hook); `inf.growth.mult ×1.1` (Chandara, 90d — chaos is porous). |
| Interactions | Elections (07 reschedule), Influence growth, Chandara identity (unbossable). |

TUNING: **PE-EVT-46**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-46 — The Provenance Act** |
| Category / Tags | Political — transparency law / `scandal` |
| Class / Scope / Popup | uncommon / region (Norvela) / info |
| Trigger | Eligible: Norvela Public Confidence ≥ 70. Weight ×1.5 during The Pattern Phase. |
| Headline | "NORVELA TO PUBLISH EVERY BENEFICIAL OWNER, LIVE" |
| Body | The world's most transparent society decides ownership itself should stream in real time. Four foundations dissolve within the hour, citing "philosophy." |
| Effects | Norvela Intelligence Activity +5, Public Confidence +4; `event.weight.mult:expose ×1.25` (global, 180d); `exposure.region.mult ×1.15` (Vespria continent, 180d — the wealthy-region drip sharpens). |
| Interactions | Exposure drip (`03` §6.1), Media Doctrine counterplay (MED-A3/X1), The Meridian Files (Pattern weight), Norvela identity (hardest entry). |

TUNING: **PE-EVT-47**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-47 — The Meknara Rescript** |
| Category / Tags | Political — moral pronouncement / `summit` |
| Class / Scope / Popup | rare / continent (Khaldera) / choice |
| Trigger | Eligible: Meknara Public Confidence ≥ 60. Weight ×1.5 if any `purge`-tagged event fired within 90d (a moral answer to a hard season). |
| Headline | "THE COLLEGES OF MEKNARA SPEAK, ONCE, TOGETHER" |
| Body | The scholarly capital issues a joint rescript on power and its silences — its first in forty years. Chancelleries across Khaldera read it twice. |
| Base effects (all branches) | Khaldera continent: Public Confidence +3. |
| Choice A (0 IP) | *Let the colleges speak.* Meknara Public Confidence +4; WSI +2. |
| Choice B (20 IP, requires Culture Doctrine tier ≥ 2) | *Shape the draft through patron scholars.* The rescript blesses "stewardship": `inf.growth.mult ×1.15` (Khaldera continent, 240d); Meknara Influence +5. **Hidden:** 20% — Exposure +2.0 at +60d ("the pen was bought"). |
| Interactions | Culture Doctrine (gate + `scholarly` synergy), continent scope, WSI, Exposure, Meknara identity (moral authority). |

TUNING: **PE-EVT-48**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-48 — Syndicated Byline** |
| Category / Tags | Political — investigative series / `scandal`, `expose` |
| Class / Scope / Popup | uncommon / region pair / info |
| Trigger | Eligible: two `press-freedom` regions where your Influence ≥ 25 each. Weight ×1.5 during The Pattern Phase (consortium plumbing exists). |
| Headline | "SIX PAPERS, TWO CONTINENTS, ONE OWNERSHIP DIAGRAM" |
| Body | A syndicated series maps the same shell architecture in two democracies and invites readers to extend it. Part three names a bank. |
| Effects | Exposure +3.0 (one pooled story, within the canon band; `press-freedom` surcharges apply per atlas); both regions: Resistance +4, `res.growth.add +0.04` (60d), Intelligence Activity +4. RES-T02 exposé aftermath/echo modifiers apply in both regions. |
| Interactions | Exposure/The Meridian Files, Resistance (RES-T02), Media Doctrine (`expose` bindings), `press-freedom` tag. |

TUNING: **PE-EVT-49**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-49 — The Registrar Defects** |
| Category / Tags | Political — whistleblower / `scandal`, `crisis` |
| Class / Scope / Popup | uncommon / global / choice |
| Trigger | Eligible: Cohesion ≤ 55 AND at least one region at Influence ≥ 60 (there is something to leak). Weight ×1.5 during The Pattern Phase. |
| Headline | "SENIOR REGISTRAR MISSES WORK; HER FILES MISS THE SHREDDER" |
| Body | A keeper of the organization's regional books walks into a prosecutor's office with a suitcase. The suitcase has an index. |
| Base effects (all branches) | Creates `pendingSpike {+6.0 Exposure, dueDay +25}` (`03` §7.4 burned-asset mechanism); Cohesion −2. |
| Choice A (0 IP) | *Let the lawyers talk.* The spike fires at +25d unless an Extraction resolves it (standard `03` rules). |
| Choice B (Extraction base cost per ECO-T09 + 1 Operative) | *Launch Extraction now.* Auto-queues Extraction against the spike (option disabled if no Operative free); on success: spike cancelled, Cohesion +3. |
| Choice C (20 IP) | *Discredit her first.* Sub-roll 60%: spike reduced to +2.0. Failure 40%: spike unchanged AND Public Confidence −4 in your highest-Influence region (the smear is visible). |
| Second beat | **EVT-PE-49b — The Registrar Surfaces** (+25d, only if the spike fired): "THE REGISTRAR TESTIFIES BEHIND FROSTED GLASS." `intel.daily.add +0.05` (global, 60d); if The Pattern Phase or later: extra Exposure +1.0. |
| Managed | Spike cancelled by any means → `crisisManaged`. |
| Interactions | Cohesion/leaks, Operations (Extraction), Exposure spikes (`03` §7.4), The Meridian Files. |

TUNING: **PE-EVT-50**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-50 — The Stability Dividend** |
| Category / Tags | Political — governance dividend / `summit` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any region Controlled for ≥ 180 consecutive days; each region can draw this at most once per 360d (in addition to PE-T01). |
| Headline | "THE QUIETEST CAPITAL IN ORBIS PUBLISHES ITS BUDGET EARLY" |
| Body | Investment conferences cite the region as a model of calm administration. Nobody asks whose calm. |
| Effects | Public Confidence +5, Economy +3 (one-time); `stab.daily.add +0.05` (region, 120d); WSI +1; spawn 1 timed Windfall (region). |
| Interactions | Control states (canon §3.2), Windfalls, WSI, Mandate of Silence pacing (13-meta). |

TUNING: **PE-EVT-51**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-51 — Reform Spring** |
| Category / Tags | Political — reform wave / `referendum` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any region with Public Confidence ≤ 40 AND Stability ≥ 40 (hunger for change, capacity for it). Weight ×1.5 if an election is due within 120d. |
| Headline | "A CLEAN-HANDS SLATE FILLS THE SQUARES, POLITELY" |
| Body | A reform coalition of magistrates and engineers surges without a single purchased billboard. This is what you cannot buy, which is the problem. |
| Effects | Public Confidence +8, Stability +4, Resistance −4 (one-time); `inf.growth.mult ×0.85` (region, 120d); Election Levers effect in region −25% (120d — clean hands are hard to pull). |
| Interactions | Elections (07 / Election Levers), Influence growth, Resistance, Public Confidence. |

TUNING: **PE-EVT-52**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-52 — The Watchline Accord** |
| Category / Tags | Political — peace accord / `summit` |
| Class / Scope / Popup | rare / region pair (Ashkara, Drazna) / choice |
| Trigger | Eligible: Border Standoff starting event active AND WSI ≥ 45. Weight ×2 if EVT-PE-42 fired within 90d. |
| Headline | "ASHKARA AND DRAZNA AGREE WHERE THE MOUNTAINS ARE" |
| Body | After a generation of flares, surveyors replace sentries on the watchline. The clans send observers; the observers send prices. |
| Choice A (0 IP) | *Bless it from afar.* Ashkara and Drazna Stability +5 each; WSI +2; Border Standoff suspended 180d (ASH-BONUS re-roll clock pauses). |
| Choice B (25 IP) | *Bankroll the verification posts.* Effects of A, plus Public Confidence +5 and Influence +4 in both. **Hidden:** at +30d: Drazna Economy −3 and the Smuggling Boom starting event (if active) ends — an open border is bad for night freight. |
| Interactions | Border Standoff / Smuggling Boom (ATLAS-START-EVENTS), ASH-BONUS cycle, WSI, Stability. |

TUNING: **PE-EVT-53**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-53 — Expo Orbis** |
| Category / Tags | Political — world exposition / `summit` |
| Class / Scope / Popup | uncommon / region (Qassara) / info |
| Trigger | Eligible: Qassara Stability ≥ 60 AND Qassara Canal gate not in state D. Cooldown per PE-T01. |
| Headline | "QASSARA OPENS EXPO ORBIS UNDER A ROOF OF MIRRORS" |
| Body | The city-state hosts the world's fair and air-conditions a desert to prove a point. Every pavilion is a prospectus. |
| Effects | Qassara Economy +6, Public Confidence +4; Khaldera continent: Economy +2; `spread.in.mult ×1.2` (Qassara, 90d); spawn 1 timed Windfall (Qassara); if your Qassara Influence ≥ 60: Exposure +1.0 (a spotlight finds the landlord). |
| Interactions | ATLAS-GATE-QASSARA (eligibility), Windfalls, Exposure, routes/spread. |

TUNING: **PE-EVT-54**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-54 — The March of the Young** |
| Category / Tags | Political — youth mobilization / `incident` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any `youth-bulge` region with (Public Confidence ≤ 50 OR Economy ≤ 50). Weight ×1.5 if WSI ≤ 50. |
| Headline | "A GENERATION WITH DEGREES AND NO DESKS TAKES THE AVENUE" |
| Body | The march has no leaders to arrest and no demands short enough to refuse. It will be back next week, larger. |
| Effects | Resistance +6, Stability −4, Public Confidence −2 (one-time); `res.growth.add +0.05` (region, 90d); if your Influence ≥ 40 in the region: Resistance +2 further (the chants name an occupier no one can prove). |
| Interactions | Resistance organization (06 thresholds), `youth-bulge` tag, Stability, Flashpoint escalation (via Resistance tier-ups). |

TUNING: **PE-EVT-55**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-55 — The Quiet Statute** |
| Category / Tags | Political — information law / `purge` |
| Class / Scope / Popup | uncommon / region / info |
| Trigger | Eligible: any `state-media` region with Stability ≥ 40. Cooldown per PE-T01. |
| Headline | "EMERGENCY INFORMATION ACT PASSES AT 03:40" |
| Body | The new statute defines rumor, then defines everything as rumor. The presses that remain print weather. |
| Effects | `event.weight.mult:expose ×0.6` (region, 240d); Public Confidence −5, Resistance +3 (one-time). |
| Interactions | Media Doctrine / expose weights, Resistance, `state-media` tag (stacks with its −40% exposé chance). |

TUNING: **PE-EVT-56**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-56 — The Bench Falls** |
| Category / Tags | Political — judicial capture / `incident`, `topple` |
| Class / Scope / Popup | uncommon / region / info |
| Trigger | Eligible: any `low-trust` region with Public Confidence ≤ 45. Cooldown per PE-T01. |
| Headline | "HIGH COURT EXPANDED TO FIFTEEN; NINE ARE NEPHEWS" |
| Body | The governing bloc packs the bench in one late-night sitting. The law reports will be shorter now. |
| Effects | Public Confidence −7, Stability −3 (one-time); `inf.growth.mult ×1.1` (region, 180d — pliable courts). **Hidden:** 40% — Resistance +6 at +60d (the bar associations march). |
| Interactions | Public Confidence, Resistance (delayed), Influence growth, elections (07 — `topple` arms the §2.3 snap guard (a) and the §7.3 leader replacement). |

TUNING: **PE-EVT-57**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-57 — The Empty Chair** |
| Category / Tags | Political — leadership vacuum / `incident`, `topple`, `crisis` |
| Class / Scope / Popup | rare / region / choice |
| Trigger | Eligible: any electoral region (excludes Velgrad, Qassara, Tsingara — succession dynamics are owned by `07`). Weight ×1.5 if Stability ≤ 50. |
| Headline | "HEAD OF GOVERNMENT DIES IN OFFICE; CABINET MEETS STANDING" |
| Body | The succession clause turns out to be one ambiguous sentence from 1987 O.C. Everyone is loyal to it, differently. |
| Base effects (all branches) | Stability −6, Public Confidence −4 (one-time); snap election scheduled at +45d (`moveElection` hook); Flashpoint (region). |
| Choice A (0 IP) | *Observe the mourning.* Public Confidence +2 at +14d. |
| Choice B (20 IP) | *Anoint a caretaker.* Stability +5; `election.swing.add +6` (region, snap election). **Hidden:** 25% — Exposure +1.0 at +45d ("the caretaker's patrons"). |
| Choice C (15 IP + 1 Operative, 10d) | *Delay the vote.* Snap election moves to +120d instead; Stability −3 further; Resistance +4. |
| Second beat | **EVT-PE-57b — The New Chair** (fires with the snap election's `07` resolution): winner honeymoon: Public Confidence +6; if Choice B's swing decided the outcome (`lastMargin` < 6 pp): `inf.growth.mult ×1.2` (region, 180d). |
| Managed | Region Stability ≥ 50 within 60d → `crisisManaged`. |
| Interactions | Elections (07 — snap scheduling, margins; `topple` reads through §7.3's death row — leader replaced without the PC penalty — and arms the §2.3 snap guard alongside the scheduled vote), Resistance/Flashpoints, Exposure, Operatives. |

TUNING: **PE-EVT-58**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-58 — The Quiet Census** |
| Category / Tags | Political — administrative modernization / `summit` |
| Class / Scope / Popup | common / global / info |
| Trigger | Eligible: WSI ≥ 50. Cooldown per PE-T01. |
| Headline | "ORBIS COUNTS ITSELF; MOST REGIONS COOPERATE" |
| Body | The decennial coordinated census proceeds with unusual competence. Better registries are better for everyone who reads registries. |
| Effects | The 3 lowest-Infrastructure regions: Infrastructure +3; Cohesion +2 (one-time — clean data soothes the org's analysts); `op.success.add +3` (global, 90d — better files). |
| Interactions | Operations (success math, `03` §7.3), Cohesion, Infrastructure tick. |

TUNING: **PE-EVT-59**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-59 — The Crossing Compact** |
| Category / Tags | Political — migration accord / `summit` |
| Class / Scope / Popup | uncommon / region (Sonhara) / choice |
| Trigger | Eligible: Migration Wave starting event active OR Sonhara Stability ≤ 50. Cooldown per PE-T01. |
| Headline | "SONHARA SIGNS THE CROSSING COMPACT: PAPERS AT THE OASIS" |
| Body | The desert-edge federation formalizes the migration corridors it could not stop. The queue gets a roof; the roof gets a fee. |
| Choice A (0 IP) | *Endorse quietly.* Sonhara Stability +4, Public Confidence +3, Economy +2. |
| Choice B (15 IP) | *Run the corridors.* Effects of A, plus SON-BONUS population transfer ×1.5 (180d) and Sonhara Influence +5. **Hidden:** 30% — Tembala continent Public Confidence −3 at +45d (neighbor backlash). |
| Choice C (15 IP) | *Choke the crossings.* Sonhara Resistance +5, Stability −4; the two SON-BONUS receiving regions: Public Confidence +3 each (pressure relieved). |
| Interactions | SON-BONUS / Migration Wave (ATLAS-START-EVENTS), Population, continent scope, Resistance. |

TUNING: **PE-EVT-60**
| Field | Value |
|---|---|
| ID / Name | **EVT-PE-60 — The Vantage Room** |
| Category / Tags | Political — shadow summit / `summit`, `crisis` |
| Class / Scope / Popup | unique / global / choice |
| Trigger | Eligible: Exposure ≥ 50 AND at least 8 regions Dominated or Controlled. Weight per PE-T01 (unique, 5); fires at most once per run. |
| Headline | "NINE GOVERNMENTS BOOK THE SAME EMPTY HOTEL" |
| Body | No communiqué, no flags, one agenda item: the pattern in everyone's files. The Vantage Room has no windows by design. |
| Choice A (0 IP) | *Stay away.* Exposure +1.0 (they proceed unobserved); WSI +1. |
| Choice B (30 IP + 1 Operative, 15d) | *Put someone inside.* Sub-roll 65%: `exposure.gain.mult ×0.92` (global, PERMANENT — you will always know what they suspect). Failure 35%: Exposure +5.0; 1 Operative slot disabled 45d. |
| Choice C (10 IP) | *Leak that the room exists.* WSI −3; Exposure −2.0 (the story becomes the summit, not the pattern); `event.weight.mult:summit ×0.5` (global, 240d). |
| Second beat | **EVT-PE-60b — The Vantage Ledger** (+120d): "A DELEGATE'S MEMOIR MENTIONS AN UNSEEN GUEST." If B succeeded: Exposure +2.0 unless a Disinformation Operation is active anywhere that day. If A: `intel.daily.add +0.03` (global, 90d). If C: Public Confidence −4 in the 6 highest-Development regions. |
| Managed | Choice B success → `crisisManaged`. |
| Interactions | Exposure phases (precursor fiction to Commission Aletheia, which it never replaces), Operations (Disinformation, Operative pool), WSI, event weights. |

---

## 6. Catalog audit (design QA)

### 6.1 Mix and quota compliance

| Requirement (brief) | Delivered |
|---|---|
| Exactly 60 events | EVT-PE-01..60 ✓ |
| ~30 economic / ~30 political | 30 / 30 ✓ |
| Choice events ≥ 15 | 26 (02, 03, 07, 10, 15, 16, 17, 19, 21, 23, 28, 29, 31, 33, 35, 36, 38, 39, 43, 44, 47, 49, 52, 57, 59, 60) ✓ |
| Delayed second-beat consequences ≥ 10, follow-up defined inline | 15 parents with inline beats: 02b, 07b, 10b, 15b, 17b, 25b, 29b, 35b, 36b, 38b, 39b, 44b, 49b, 57b, 60b ✓ |
| Region-specific ≥ 12 (canon identities) | 27: 02 Mbaza, 04 Sonhara, 05 Okaru, 07 Arlenne, 10 Patagora, 12 Ostrenia, 14 Kestrel Isles, 15 Maylaru, 16 Qassara, 17 Tsingara+Arlenne, 21 Kwahari, 22 Solmara, 26 Zerimba, 28 Drazna, 36 Zerimba, 37 Maruwai, 38 Awran, 39 Velgrad, 40 Tsingara, 42 Ashkara, 43 Tirvala, 45 Chandara, 46 Norvela, 47 Meknara, 52 Ashkara+Drazna, 53 Qassara, 59 Sonhara ✓ |
| Chokepoint disruptions at all three gates | 15 Maylaru Straits, 16 Qassara Canal, 14 Kestrel Air Hub (+24 positive Straits counterpart) ✓ |
| Valence ≈ 30/45/25 | Positive 17 (01, 03, 04, 05, 06, 21, 22, 24, 25, 26, 32, 37, 41, 50, 52, 53, 58) = 28%; Negative 28 (07–18, 20, 27, 30, 34, 35, 39, 40, 42, 44, 45, 46, 48, 49, 54, 56, 57) = 47%; Mixed 15 (02, 19, 23, 28, 29, 31, 33, 36, 38, 43, 47, 51, 55, 59, 60) = 25% ✓ |
| Cross-file promises | `breakthrough` ≥ 4 positive-lean (03, 04, 05, 06) per RES-B3 ✓; `closure` family (14, 15, 16, 18) per DIP-A3 ✓; `topple` events for `07` §2.3 guard (a) / §7.3 (33, 44, 56, 57) ✓; "Straits Closure" / "Canal Blockage" names match ATLAS-GATE tables ✓; `expose` events within +1..+5 band (20: +2.0; 48: +3.0) ✓ |

### 6.2 IP budget reconciliation with `04-influence-economy.md`

All option prices are ≤ 50 IP (max used: 40, EVT-PE-10 B) per `04` §5.4. Event options that **pay** IP (03 C, 05, 07 B, 16 C, 17 B, 23 B/C, 28 B, 29 C, 02 C) are gated by class cooldowns and per-run caps; expected net IP from PE event options over a median Standard run is **+35 to +60 IP** (≈ 2–4% of run income). `16-balancing.md` must count this stream when reconciling ECO-T10's source shares. No repeatable option grants a modifier cheaper than the Doctrine node granting it permanently (all event modifiers are time-limited; the one PERMANENT modifier, EVT-PE-60 B, is unique-class and risk-priced).

### 6.3 Crisis ledger

`crisis`-tagged events (weight ×`K_chaos`; `crisisManaged` per Managed row, 6 IP Windfall via ECO-T03, once per instance): 07, 09, 10, 11, 15, 16, 17, 27, 30 (no managed condition), 35, 39, 44, 49, 57, 60.

---

## 7. New Canon summary (for merge into `00-canon.md`)

> New Canon: (1) Selection algorithm §1.2, uniform-region default targeting, and `crisis` weights multiplying by `K_chaos`. (2) PE-T01 frequency classes: common/uncommon/rare/unique = base weights 100/45/16/5, cooldowns 90/150/300/— days, per-run caps 6/3/2/1. (3) The 21-day region courtesy lockout (§1.4). (4) PE-T02 choice rules: 7-day auto-resolve to Option A; Option A always free; max 3 pending choices; beats preempt the cadence roll, slip +1 day on collision, ignore cooldowns/caps/lockout, and cancel silently if their condition is false; visibly-scheduled beats render a **Docketed** chip (region Z3 list + Morning Brief attention row (f)) while hidden-roll beats stay dark until they fire. (5) The `07` hook signatures §1.5, and the event-sourced incumbent adjustment (§2.2) — a POL-T05-style raw-score line consumed at the region's next Count (EVT-PE-19 C, EVT-PE-33 B). (6) Twelve new event tags (PE-T03): `boom`, `crash`, `strike`, `currency`, `trade-war`, `scandal`, `summit`, `referendum`, `purge`, `incident`, `topple`, `crisis` — `topple` carried by EVT-PE-33/44/56/57, arming `07` §2.3 snap guard (a) and §7.3 leader replacement. (7) All 60 event names, IDs, triggers, and numbers in PE-EVT-01..60, including: the **Veridian Prize** (EVT-PE-06); the **Stara Bridge** rail crossing in Tirvala (EVT-PE-43); **Expo Orbis**, Qassara's world exposition (EVT-PE-53); **The Vantage Room**, the nine-government shadow summit (EVT-PE-60); the seasonal anchors — Solmara tourist season = Junos–Helion, Zerimba harvest month = Aster, lean months = Ombre–Novem, heating season = Frost–Ender; and the rule that "Straits Closure" (EVT-PE-15) and "Canal Blockage" (EVT-PE-16) are the events that force gate state D referenced by ATLAS-GATE-MAYLARU / ATLAS-GATE-QASSARA, while the Kestrel Air Hub is only ever forced to state C (EVT-PE-14), never closed.

