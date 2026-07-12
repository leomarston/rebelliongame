# 08 — Events III: Technology, Media, Culture & Science Catalog (EVT-TM-01..52)

> **Owns (per canon §7):** 52 of the ≈220 random events — the technology, media, culture and science families: technological breakthroughs and Development shifts, surveillance-tech windows, the encryption arms race, platform scandals, viral movements, deepfake crises, art movements, sports (the Continental Games), festivals, university unrest, scientific discoveries, misinformation storms, cultural renaissances, generational shifts, and celebrity Notables entangled with the organization.
> **Consumes:** cadence roll and injection API from `03-simulation.md` §8.3 (SIM-T26), the modifier registry (`03` §3.3), and the scheduled-event queue (step 3b); the shared eleven-field 08 template, PE-T01 frequency classes, PE-T02 choice/beat rules, and the 21-day courtesy lockout from `08-events-political-economic.md` §1–2; RSEV-T03 timeout/greying rules from `08-events-resistance-security.md` §1.4; ATLAS-TAGS, Regional Bonuses (TSI-, OKA-, ARL-, MEK-, COR-, MAY-, KES-, NOR-BONUS) and Notables from `02-world-atlas.md`; option-price rules from `04-influence-economy.md` §5.4 (single option ≤ 50 IP); Doctrine rosters from `upgrades/media.md`, `upgrades/technology.md`, `upgrades/culture.md`, `upgrades/research.md`; headline delivery from `09-news-feed.md`.
> **Sibling handoff:** the `breakthrough` quota (RES-B3, ≥4 positive-lean) is already met in `08-events-political-economic.md` (EVT-PE-03/04/05/06); this file adds five more members of that family (EVT-TM-01/02/05/12/43). The `expose` tag binds per `upgrades/media.md` (MED-A3/X1); `press-freedom` +30% / `state-media` −40% exposé-chance tag effects compose multiplicatively into the weights of every `expose`-tagged event below. Disaster/grid events remain with the disaster sibling.

The other catalogs are about power and fear. This one is about attention — who invents, who broadcasts, who sings, and what it costs the organization when a stadium, a laboratory, or a feed decides to look up at the wrong moment.

---

## 1. Contract with the simulation

### 1.1 Adopted conventions (binding)

**Trigger:** `03` §8.3 rolls the daily cadence; on a hit, this catalog's eligible events enter the same pooled weighted draw as its three siblings. **Effect:** this file adopts, unchanged: the selection algorithm (`08-events-political-economic.md` §1.2), PE-T01 frequency classes (common 100 / uncommon 45 / rare 16 / unique 5; cooldowns 90/150/300/— days; per-run caps 6/3/2/1), PE-T02 choice-and-beat rules (Option A always free and the auto-resolve default; max 3 pending choices; beats preempt the cadence roll, slip +1 day on collision, ignore cooldowns/caps/lockout, cancel silently if their condition is false), the 21-day per-region courtesy lockout, and the Info/Choice/Arc popup vocabulary (`08-events-resistance-security.md` §1.2 — this catalog uses Info and Choice only). **UI surface:** event popups per canon §5.5; every firing posts its fixed headline to the news ticker and News archive; every duration effect renders as a Regional Events chip with remaining days. **Interactions:** WSI chaos via `K_chaos` on `crisis`-tagged weights (SIM-T15), Doctrines via `event.weight.mult:<tag>`, Research's Signals queue (`upgrades/research.md` — with `event.lead.add` > 0, these popups deliver late and sit in the Signals drawer), Exposure eventGain (`03` §6.1).

Notation follows `08-events-political-economic.md` §2.2 exactly: one-time deltas, registry modifiers with `source = event:EVT-TM-<nn>` (REFRESH), Exposure as eventGain, IP through the `04` §1.1 pipeline, `spawn 1 timed Windfall (region)` at phase base value, and **Hidden** lines that never render on option cards. Exposé-typed events (marked *counts as exposé*) trigger the full RES-T02 aftermath and stay inside the canon +1..+5 band at source; ARL-BONUS (+1, Arlenne-origin) and `press-freedom` (+1) surcharges stack per the atlas.

### 1.2 Doctrine windows (new mechanic)

**Trigger:** an event below writes the new registry key `doctrine.cost.mult:<tree>`. **Effect:** exact rules in TM-T01 — a temporary multiplier on Doctrine node IP prices for one named tree, applied at debit time by the `04` purchase pipeline. **UI surface:** on the Org sheet → Doctrines tab, every affected node shows its nominal price struck through, the discounted price in gold, and a countdown chip with days remaining; window open/close each post a ticker line. **Interactions:** IP economy (`04` ECO-T07 tier gates unchanged — windows change price, never eligibility), MEK-BONUS (Culture −20% composes multiplicatively), archetype discounts (The Combine's Technology discount, `13-meta.md`, composes multiplicatively), the modifier stack (`03` §3 — REFRESH stacking means same-tree windows never stack, the newest refreshes).

> New Canon: New registry key **`doctrine.cost.mult:<tree>`** (×; `<tree>` is one of the ten canon Doctrine tree names). Consumed by the `04-influence-economy.md` purchase pipeline at debit time; composes multiplicatively with MEK-BONUS and archetype discounts; the final debited price is clamped to ≥50% of nominal, rounded up; stackRule REFRESH per source key, so two windows on the same tree never compound. Doctrine windows are this catalog's signature reward: events may open discount windows (×<1) or compliance surcharges (×>1).

TUNING: **TM-T01 — Doctrine window rules**
| Rule | Value |
|---|---|
| Key | `doctrine.cost.mult:<tree>` (×) |
| Applied | at purchase debit, after ECO tier pricing, multiplicative with MEK-BONUS / archetype discounts |
| Final-price clamp | ≥ 50% of nominal cost, rounded up |
| Stacking | REFRESH (same tree: newest window replaces; different trees: independent) |
| Standard discount window | ×0.75–0.90, 60–120 d |
| Standard surcharge window | ×1.10–1.15, 90 d |
| UI | Doctrines tab strikethrough + gold price + countdown chip; ticker line on open and close |

### 1.3 Tag vocabulary added by this catalog

**Trigger:** tags are static per event. **Effect:** weights bind to `event.weight.mult:<tag>` (registry, `03` §3.3); `crisis` additionally multiplies weight by `K_chaos` and is eligible for `crisisManaged` (6 IP Windfall per ECO-T03, once per instance, per its Managed row). **UI surface:** popup header family stamps. **Interactions:** Doctrines (MED-A3/X1 bind `expose`; RES-B3 binds `breakthrough`), WSI (SIM-T15), `16-balancing.md`.

TUNING: **TM-T02 — Event tags used in this file**
| Tag | Status | Meaning / weight hook |
|---|---|---|
| `platform` | new | feed platforms, moderation, data regimes |
| `cipher` | new | the encryption arms race, key escrow, exploit markets |
| `surveillance` | new | sensor exports, intercept mandates, watchers |
| `deepfake` | new | synthetic-media incidents |
| `misinfo` | new | misinformation storms, verification fights |
| `viral` | new | organic viral movements, memes, chants |
| `arts` | new | art movements, auctions, laureates |
| `festival` | new | calendar festivals and their cover |
| `games` | new | organized sport, the Continental Games |
| `campus` | new | universities, colloquia, student movements |
| `science` | new | discoveries, trials, retractions, anomalies |
| `generation` | new | demographic and generational shifts |
| `celebrity` | new | Notables with audiences |
| `breakthrough` | existing (research.md) | discovery/tech-boom family |
| `expose` | existing (media.md) | Exposure-generating journalism |
| `crisis` | existing (PE-T03) | weight ×`K_chaos`; `crisisManaged` eligible |
| `scandal` / `referendum` | existing (PE-T03) | as defined there |

> New Canon: the thirteen new tags above and their bindings.

### 1.4 The Continental Games (recurring institution)

**Trigger:** EVT-TM-28's eligibility window (below). **Effect:** exact rules in TM-T03; the Games are Orbis's flagship sporting institution and this catalog's soft-power arena. **UI surface:** a laurel glyph on the host region for the 30-day Games window; ticker coverage on open/close. **Interactions:** Public Confidence (`03` §4.4), Influence growth, Windfalls (ECO-T03), Doctrines (Culture/Media weight hooks), EVT-TM-52 (the star it creates).

TUNING: **TM-T03 — Continental Games scheduling**
| Rule | Value |
|---|---|
| Eligibility window | any **Helion** (days 181–210 of each game year) |
| Cadence | rare class + 600 d cooldown → effectively biennial |
| Host selection | uniform draw among regions with Infrastructure ≥ 60 on a continent that has not hosted this run |
| Games window | 30 days from fire |

> New Canon: **The Continental Games** — Orbis's biennial multi-sport games, held in Helion, host rule per TM-T03.

---

## 2. Catalog index

| ID | Name | Cat | Class | Scope | Popup | Valence | Tags |
|---|---|---|---|---|---|---|---|
| EVT-TM-01 | The Foundry Cascade | Tech | uncommon | region (Tsingara) | info | + | breakthrough, platform |
| EVT-TM-02 | The Attendant Machines | Tech | uncommon | region (Okaru) | choice | ± | breakthrough |
| EVT-TM-03 | The Cipher Spring | Tech | uncommon | global | info | ± | cipher |
| EVT-TM-04 | The Key Escrow Act | Tech | uncommon | region | choice | ± | cipher, surveillance |
| EVT-TM-05 | The Quantile Engine | Tech | rare | global | info | + | breakthrough, science |
| EVT-TM-06 | The Confession That Wasn't | Tech | uncommon | global | choice | − | deepfake, misinfo, crisis |
| EVT-TM-07 | The Provenance Standard | Tech | uncommon | global | info | ± | platform, science |
| EVT-TM-08 | The Mirror Kit Export | Tech | uncommon | region pair (Tsingara+) | choice | ± | surveillance |
| EVT-TM-09 | The Handset Decree | Tech | common | region | info | − | platform, surveillance |
| EVT-TM-10 | The Zero-Day Bazaar | Tech | rare | global | choice | ± | cipher, scandal |
| EVT-TM-11 | The Blackout Patch | Tech | common | region | info | − | platform, crisis |
| EVT-TM-12 | The Satellite Lace | Tech | rare | global | info | + | breakthrough |
| EVT-TM-13 | The Localization Wave | Tech | uncommon | global | info | − | platform |
| EVT-TM-14 | The Idle Line | Tech | common | region | info | − | generation |
| EVT-TM-15 | The Feed Trials | Media | rare | region (Arlenne) | choice | ± | platform, scandal |
| EVT-TM-16 | The Last Masthead | Media | uncommon | region | choice | ± | platform, scandal |
| EVT-TM-17 | The Moderation Logs | Media | uncommon | global | info | − | platform, expose, scandal |
| EVT-TM-18 | The Glass Feed Referendum | Media | rare | region (Norvela) | choice | ± | platform, referendum |
| EVT-TM-19 | The Litany | Media | uncommon | global | info | − | viral |
| EVT-TM-20 | The Laugh Track | Media | uncommon | global | choice | ± | viral, expose |
| EVT-TM-21 | The Open Letter | Media | uncommon | global | info | − | expose |
| EVT-TM-22 | The Masked Defector | Media | rare | region (Tsingara) | choice | − | expose, celebrity |
| EVT-TM-23 | The Stringer Economy | Media | common | global | info | ± | platform |
| EVT-TM-24 | The Levee Breaks | Media | uncommon | region | choice | − | deepfake, misinfo, crisis |
| EVT-TM-25 | The Serial | Media | uncommon | global | info | − | viral, expose |
| EVT-TM-26 | The Hillside Signal | Media | uncommon | region (Corvado) | info | ± | platform, celebrity |
| EVT-TM-27 | The Translation Layer | Media | rare | global | info | ± | platform, science |
| EVT-TM-28 | The Continental Games | Culture | rare | continent | choice | + | games |
| EVT-TM-29 | The Guild of a Million | Culture | uncommon | region (Corvado) | choice | + | festival, celebrity |
| EVT-TM-30 | The Meknara Colloquium | Culture | rare | region (Meknara) | choice | ± | campus, science |
| EVT-TM-31 | The Gray Canvas | Culture | uncommon | continent (Zarova) | info | ± | arts |
| EVT-TM-32 | The Attributed Hand | Culture | uncommon | region (Kestrel Isles) | choice | ± | arts, scandal |
| EVT-TM-33 | The Revival Circuit | Culture | common | region | info | + | arts |
| EVT-TM-34 | The Second Flowering | Culture | rare | region | info | ± | arts |
| EVT-TM-35 | The Occupied Quad | Culture | common | region | choice | ± | campus |
| EVT-TM-36 | The Silver Majority | Culture | uncommon | region (Okaru) | info | ± | generation |
| EVT-TM-37 | The Departure Lounge | Culture | common | region pair | info | ± | generation |
| EVT-TM-38 | The Threshold Festival | Culture | common | region (Maylaru) | info | + | festival |
| EVT-TM-39 | The Costume War | Culture | uncommon | region pair | info | − | arts, generation |
| EVT-TM-40 | The Refused Laurel | Culture | rare | global | info | − | arts, celebrity |
| EVT-TM-41 | The New Script | Culture | uncommon | region | choice | ± | generation, campus |
| EVT-TM-42 | The Long Cohort | Science | rare | region (Okaru) | info | + | science, breakthrough |
| EVT-TM-43 | The Deep Bore | Science | rare | region | info | + | breakthrough, science |
| EVT-TM-44 | The Ember Comet | Science | rare | global | info | + | science, viral |
| EVT-TM-45 | The Replication Winter | Science | uncommon | global | info | − | science, misinfo |
| EVT-TM-46 | The Field Notes | Science | uncommon | global | choice | − | science, expose |
| EVT-TM-47 | The Cold Spring | Science | uncommon | global | info | − | science, crisis |
| EVT-TM-48 | The Open Stacks | Science | uncommon | region (Meknara) | choice | ± | science, campus |
| EVT-TM-49 | The Prize Duel | Science | uncommon | global | choice | ± | science, celebrity |
| EVT-TM-50 | The Sleepless Study | Science | uncommon | global | info | ± | platform, science |
| EVT-TM-51 | The Vintage Signal | Science | uncommon | global | info | + | science, viral |
| EVT-TM-52 | The Star Forward | Science | rare | region (Corvado) | choice | ± | celebrity, viral, games |

---

## 3. Technology events (EVT-TM-01..14)

TUNING: **TM-EVT-01**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-01 — The Foundry Cascade** |
| Category / Tags | Technology — fabrication breakthrough / `breakthrough`, `platform` |
| Class / Scope / Popup | uncommon / region (Tsingara) / info |
| Trigger | Eligible: Tsingara Economy ≥ 70. Weight ×1.5 if any Technology Doctrine node owned; ×1.3 during The Quiet Phase. Cooldown per PE-T01. |
| Headline | "TSINGARA FABS SHIP A GENERATION EARLY; COMPONENT PRICES HALVE" |
| Body | The Party's five-year plan finishes in three. Every sensor, drone, and desk in Orbis just got cheaper — including yours. |
| Effects | Tsingara Economy +6 (one-time); `econ.monthly.add +2` (Tsingara, 180d); Tsingara Intelligence Activity +3 (one-time — the surplus feeds Minister Qiao's apparatus); **`doctrine.cost.mult:Technology ×0.85` (global, 90d)** — a Technology window per TM-T01; spawn 1 timed Windfall (Tsingara). |
| Interactions | Doctrine windows (TM-T01, Technology tree by name), TSI-BONUS Mirror Protocol (the Intelligence Activity ratchet compounds), Economy tick, Windfalls. |

TUNING: **TM-EVT-02**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-02 — The Attendant Machines** |
| Category / Tags | Technology — care robotics / `breakthrough` |
| Class / Scope / Popup | uncommon / region (Okaru) / choice |
| Trigger | Eligible: Okaru Economy ≥ 70. Weight ×1.5 with Research Doctrine tier ≥ 2. Cooldown per PE-T01. |
| Headline | "OKARU CERTIFIES CARE AUTOMATA FOR EVERY WARD IN THE PREFECTURES" |
| Body | Chairman Sozen Maru's factories deliver a machine polite enough to nurse the oldest population in Orbis. The ministries applaud; the procedure manuals swell by a volume. |
| Choice A (0 IP) | *Observe.* Okaru Economy +4; `econ.monthly.add +1` (Okaru, 120d). |
| Choice B (20 IP) | *Seed the rollout through Maru's suppliers.* Effects of A, plus Okaru Influence +5; `op.duration.mult ×0.85` (Okaru, 180d — your people ride the maintenance rounds, softening Formal Channels' +50% duration). **Hidden:** 30% — schedule EVT-TM-02b at +90d. |
| Choice C (15 IP) | *License the actuator patents.* Effects of A, plus `windfall.ip.mult ×1.2` (Okaru, 120d); if Research Doctrine RES-B3 (Skunkworks Acquisitions) is owned: additionally `econ.monthly.add +1` (Okaru, 120d). |
| Second beat | **EVT-TM-02b — The Procurement Minute** (+90d; only if B's hidden roll hit): "KANAZA: WHO REALLY WON THE WARD CONTRACTS?" Yui Kanaza's records request lands. *Counts as exposé:* Exposure +2.0 (state-media weighting already applied at draw); Okaru Public Confidence −3. |
| Interactions | OKA-BONUS Formal Channels (duration trade), Research Doctrine (RES-B3 rider), Notables (Sozen Maru, Yui Kanaza), Exposure/RES-T02 aftermath. |

TUNING: **TM-EVT-03**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-03 — The Cipher Spring** |
| Category / Tags | Technology — encryption arms race, opening move / `cipher` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: ≥6 regions at Development Tier ≥ 3. Weight ×1.4 if Exposure ≥ 40 (everyone wants a lock). Cooldown per PE-T01. |
| Headline | "FREE END-TO-END CIPHER SUITE PASSES A BILLION INSTALLS" |
| Body | An anonymous collective ships unbreakable mail to everyone with a handset. Your couriers celebrate; so do everyone else's. |
| Effects | `op.success.add +4` (global, 120d — your traffic goes dark); `op.success.add −8` scope `opType:Counter-Sweep` (global, 120d — so does theirs); if Technology Doctrine TEC-S2 (Handset Intercept Kits) is owned, the Counter-Sweep penalty is halved to −4. Global Intelligence Activity note: `intel.daily.add −0.02` (global, 120d). |
| Interactions | Operations (`03` §7.3 success math, both directions), Technology Doctrine (TEC-S2 mitigation by name), Resistance detection (RES-T07 — sweeps find less), Exposure (fewer failed ops, less eventGain). |

TUNING: **TM-EVT-04**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-04 — The Key Escrow Act** |
| Category / Tags | Technology — encryption arms race, state counter / `cipher`, `surveillance` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any `surveillance-state` or `security-heavy` region with Development ≥ 3; weight ×2 if EVT-TM-03 fired earlier this run. Cooldown per PE-T01. |
| Headline | "{REGION} ORDERS EVERY CIPHER TO CARRY A GOVERNMENT KEY" |
| Body | The legislature votes to keep a copy of every lock. The debate takes one afternoon; the exemptions annex takes four hundred pages. |
| Choice A (0 IP) | *Comply like everyone.* Region Intelligence Activity +6 (one-time); `op.success.add −5` (region, 180d — your traffic is theirs now). |
| Choice B (20 IP + 1 Operative, 12d) | *Steal the escrow master keys.* Sub-roll 65%: `intel.daily.add −0.08` (region, 180d) and `op.success.add +10` scope `opType:Counter-Sweep` (region, 180d) — the surveillance window points your way. Failure 35%: Exposure +3.0; Operative returns. |
| Choice C (15 IP) | *Bankroll the exemptions lobby.* Region Economy +2; the Act passes toothless — no effects from A; Public Confidence −3 (the papers notice the annex). **Hidden:** 25% — Exposure +1.5 at +60d (lobby registry leak). |
| Interactions | Intelligence Activity (`03` §4.5), Operations (Counter-Sweep scope), the `cipher` arc (EVT-TM-03/10 weight coupling), Exposure. |

TUNING: **TM-EVT-05**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-05 — The Quantile Engine** |
| Category / Tags | Technology — forecasting breakthrough / `breakthrough`, `science` |
| Class / Scope / Popup | rare / global / info |
| Trigger | Eligible: any region at Development Tier 5 exists (always true; formal gate). Weight ×1.5 with Research Doctrine tier ≥ 2 (stacks with RES-B3's `event.weight.mult:breakthrough`). Cooldown per PE-T01. |
| Headline | "UNIVERSITY CONSORTIUM MODELS A WHOLE ECONOMY A WEEK AHEAD" |
| Body | A public forecasting engine outperforms every ministry's planners. Suddenly everyone wants to hire the people you already employ. |
| Effects | WSI +2; `econ.monthly.add +1` (the 3 highest-Development regions, 120d); **`doctrine.cost.mult:Research ×0.8` (global, 90d)** — a Research window per TM-T01; spawn 1 timed Windfall (highest-Development region, tie → lowest canonical index). |
| Interactions | Doctrine windows (Research tree by name), Research Doctrine forecast suite (`upgrades/research.md` — flavor-aligned; no forecast rules change), WSI, Windfalls. |

TUNING: **TM-EVT-06**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-06 — The Confession That Wasn't** |
| Category / Tags | Technology — deepfake crisis / `deepfake`, `misinfo`, `crisis` |
| Class / Scope / Popup | uncommon / global / choice |
| Trigger | Eligible: WSI ≤ 70. Weight ×`K_chaos` (crisis); ×1.4 during The Pattern Phase. Cooldown per PE-T01. |
| Headline | "LEADER'S 'CONFESSION' RACKS UP A BILLION VIEWS BEFORE BREAKFAST" |
| Body | A fabricated video shows a sitting head of government confessing to treason, in flawless light, in her own voice. By the time the forensics land, three currencies have moved. |
| Choice A (0 IP) | *Stand clear.* WSI −3; Public Confidence −4 in the 3 highest-Development regions (one-time). |
| Choice B (15 IP) | *Quietly fund the debunkers.* WSI −1 only; Public Confidence −2 in those regions; `event.weight.mult:deepfake ×0.8` (global, 120d). |
| Choice C (10 IP) | *Study the toolchain.* Effects of A, plus `op.success.add +8` scope `opType:Disinformation` (global, 120d). **Hidden:** 25% — schedule EVT-TM-06b at +75d. |
| Second beat | **EVT-TM-06b — The Attribution Report** (+75d; only if C's hidden roll hit): "FORENSIC LAB TRACES CONFESSION TOOLCHAIN TO A PRIVATE BUYER." Exposure +2.5; `event.weight.mult:expose ×1.2` (global, 60d). |
| Managed | WSI back to its pre-event value within 45d → `crisisManaged`. |
| Interactions | WSI (SIM-T15 chaos loop), Disinformation op economics (`04` ECO-T17), Exposure, event weights (deepfake family self-damping). |

TUNING: **TM-EVT-07**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-07 — The Provenance Standard** |
| Category / Tags | Technology — content authentication / `platform`, `science` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: any `deepfake` or `misinfo` event fired within the last 240d. Weight ×1.5 if two or more did. Cooldown per PE-T01. |
| Headline | "PLATFORMS ADOPT ONE SEAL FOR REAL FOOTAGE; FORGERS TAKE THE WEEK OFF" |
| Body | Twelve platforms sign a cryptographic provenance standard for images and video. It works, mostly, which is the most anyone has said about anything this year. |
| Effects | `event.weight.mult:deepfake ×0.7` and `event.weight.mult:misinfo ×0.7` (global, 180d); `op.success.add −6` scope `opType:Disinformation` (global, 180d — your forgeries face the seal too); WSI +1. |
| Interactions | Event weights (damps two families this catalog spawns), Disinformation op (`03` §7.3), WSI; the trade-off is the point — cleaner air, duller knives. |

TUNING: **TM-EVT-08**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-08 — The Mirror Kit Export** |
| Category / Tags | Technology — surveillance export / `surveillance` |
| Class / Scope / Popup | uncommon / region pair (Tsingara + client) / choice |
| Trigger | Eligible: Tsingara Economy ≥ 60 AND at least one region with Stability ≤ 45 and Development ≤ 3 (the client; lowest-Stability qualifier, tie → lowest canonical index). Cooldown per PE-T01. |
| Headline | "TSINGARA SELLS A TURNKEY WATCHTOWER; {CLIENT} SIGNS AT DAWN" |
| Body | Cameras, gait models, and a training week in Tsingara's provinces — sovereignty sold as a service. The invoice is modest; the maintenance contract is forever. |
| Choice A (0 IP) | *Observe the install.* Client Intelligence Activity +8 (modifier, 240d); client Stability +2. |
| Choice B (20 IP + 1 Operative, 15d) | *Ride the install crew.* Effects of A, plus client Influence +4; `op.cost.mult ×0.75` scope `opType:Counter-Sweep` (client, 180d — their sensors, your queries). **Hidden:** 20% — Mirror Trace analog: Exposure +2.0 (Tsingara's auditors find the extra login). |
| Choice C (15 IP) | *Sabotage the shipment.* Client gets no effects; Tsingara Economy −2. **Hidden:** 35% — Exposure +2.0 at +30d (dock manifest discrepancy traced). |
| Interactions | TSI-BONUS Mirror Protocol (flavor-consistent failure surcharge on B's hidden line), Intelligence Activity, Counter-Sweep pricing (`04`), Exposure. |

TUNING: **TM-EVT-09**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-09 — The Handset Decree** |
| Category / Tags | Technology — platform ban / `platform`, `surveillance` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any `state-media` or `surveillance-state` region. Weight ×1.5 if region Public Confidence ≤ 50. Cooldown per PE-T01. |
| Headline | "{REGION} BANS FOREIGN HANDSETS 'FOR NETWORK HYGIENE'" |
| Body | The approved domestic model ships with three preinstalled ministries. Resale prices on the old phones triple by nightfall. |
| Effects | Region Intelligence Activity +5 (one-time); `spread.in.mult ×0.8` (region, 120d); Economy −3 (one-time); Public Confidence −2. |
| Interactions | Spread graph (`03` §5.2 — inbound Influence throttled), Intelligence Activity (K_A damping), ATLAS-TAGS (`state-media` regions are where this fires), Media Doctrine Underground Press (clandestine nodes unaffected per `upgrades/media.md`). |

TUNING: **TM-EVT-10**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-10 — The Zero-Day Bazaar** |
| Category / Tags | Technology — exploit market / `cipher`, `scandal` |
| Class / Scope / Popup | rare / global / choice |
| Trigger | Eligible: Exposure ≥ 25. Weight ×1.5 if EVT-TM-04 fired this run (escrow keys are on the menu). Cooldown per PE-T01. |
| Headline | "BROKERAGE LISTS FORTY UNPATCHED DOORS INTO EVERYTHING" |
| Body | An anonymous exchange opens for software vulnerabilities, cash on delivery. The buyers' lounge is very quiet and very full. |
| Choice A (0 IP) | *Stay out.* `intel.daily.add +0.03` (global, 90d — everyone else shops). |
| Choice B (25 IP) | *Corner the stock.* `op.success.add +8` scope `opType:Counter-Sweep` (global, 120d); `op.success.add +5` scope `opType:Infiltrate` (global, 120d); `heat.add +1` (90d). If Technology Doctrine TEC-S2 (Handset Intercept Kits) is owned, the Counter-Sweep boost rises to +12 — a boosted-effects window per the task of this catalog. |
| Choice C (10 IP) | *Leak the catalog to the vendors.* Intelligence Activity −5 (one-time) in the 3 highest-Intelligence-Activity regions; Exposure +1.5 (the leak is traced one hop). |
| Interactions | Technology Doctrine (TEC-S2 boosted effect by name), Operations success math, Intelligence Activity, Heat (`03` §6.4). |

TUNING: **TM-EVT-11**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-11 — The Blackout Patch** |
| Category / Tags | Technology — software failure / `platform`, `crisis` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any region with Development ≥ 4. Weight ×`K_chaos` (crisis). Cooldown per PE-T01. |
| Headline | "ROUTINE UPDATE BRICKS {REGION}'S TICKETING, TILLS AND TURNSTILES" |
| Body | Version 41.2 was tested on everything except the country. Three days of cash, chalkboards, and civic improvisation follow. |
| Effects | Region Stability −4, Infrastructure −3, Public Confidence −3 (one-time); Economy −2; WSI −1. |
| Managed | Region Stability back to pre-event value within 30d → `crisisManaged`. |
| Interactions | Infrastructure tick (`03` §4.7 — K_F drag on growth), WSI, Stability; Financial Injection is the natural counterplay (`03` SIM-T20). |

TUNING: **TM-EVT-12**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-12 — The Satellite Lace** |
| Category / Tags | Technology — orbital broadband / `breakthrough` |
| Class / Scope / Popup | rare / global / info |
| Trigger | Eligible: Day ≥ 180. Weight ×1.5 with Research Doctrine tier ≥ 2. Cooldown per PE-T01. |
| Headline | "LOW-ORBIT LACE LIGHTS UP THE LAST DARK VALLEYS OF ORBIS" |
| Body | A private constellation sells connectivity by the day, no ministry required. The dark parts of the map begin to talk back. |
| Effects | `reach.add +3` (global, 180d); the `insular` tag's incoming-route penalty operates at half effect (−25% instead of −50%) for 180d; sub-roll 25%: `dev.tier.add +1` (lowest-Development region, PERMANENT — blocked if the region carries `agrarian` at Tier 3, per ATLAS-TAGS); spawn 1 timed Windfall (lowest-Development region). |
| Interactions | Reach (`03` §6.4), routes/ATLAS-TAGS (`insular` rider), Development tier (`dev.tier.add`, rare-class rule `03` §5.5), The Collective archetype (canon §5.2 — tier-based spread widens). |

TUNING: **TM-EVT-13**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-13 — The Localization Wave** |
| Category / Tags | Technology — data sovereignty / `platform` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: any `platform`-tagged event fired within the last 180d. Cooldown per PE-T01. |
| Headline | "NINE GOVERNMENTS ORDER THE CLOUD TO LAND ON THEIR OWN SOIL" |
| Body | Data must now sleep where it was born. Compliance officers become the fastest-growing profession in Orbis. |
| Effects | **`doctrine.cost.mult:Technology ×1.15` (global, 90d)** — a compliance surcharge per TM-T01; `op.duration.mult ×1.1` scope `opType:Infiltrate` (global, 90d); Economy +1 in the 3 highest-Infrastructure regions (data-center boom). |
| Interactions | Doctrine windows (Technology surcharge by name — the negative mirror of EVT-TM-01), Operations duration (`03` §7.2), Economy tick. |

TUNING: **TM-EVT-14**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-14 — The Idle Line** |
| Category / Tags | Technology — automation displacement / `generation` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any region with Economy ≥ 50 AND Development ≥ 3. Weight ×1.5 if region carries `youth-bulge`. Cooldown per PE-T01. |
| Headline | "ONE SHIFT, NO WORKERS: {REGION}'S FLAGSHIP PLANT GOES LIGHTS-OUT" |
| Body | The plant's output rises and its parking lot empties. The town square does the opposite. |
| Effects | Region Economy +2, Stability −3, Public Confidence −3 (one-time); `res.growth.add +0.02` (region, 90d). If Culture Doctrine CUL-A2 (Festival Charters) is owned: the `res.growth.add` term is halved to +0.01 (bread, circuses, severance). |
| Interactions | Resistance growth (`03` §4.2 — the "occupied feeling" fuel), Culture Doctrine (CUL-A2 mitigation by name), Economy tick, Technology Doctrine flavor (TEC-A3 Lights-Out Facilities — no rules coupling, same world). |

---

## 4. Media events (EVT-TM-15..27)

TUNING: **TM-EVT-15**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-15 — The Feed Trials** |
| Category / Tags | Media — platform scandal / `platform`, `scandal` |
| Class / Scope / Popup | rare / region (Arlenne) / choice |
| Trigger | Eligible: Day ≥ 120. Weight ×1.5 if any `platform` event fired within 180d. Cooldown per PE-T01. |
| Headline | "ARLENNE SUBPOENAS THE RANKING FUNCTIONS THEMSELVES" |
| Body | Judge Halene Moss orders three platforms to produce their algorithms in open court. Their valuations produce themselves out a window. |
| Choice A (0 IP) | *Watch the spectacle.* Arlenne Public Confidence −3; Arlenne Economy −2 (one-time). |
| Choice B (15 IP) | *Feed the prosecutors a rival's files.* Effects of A, plus **`doctrine.cost.mult:Media ×0.75` (global, 60d)** — a Media window per TM-T01 (distressed press and platform assets go on sale). **Hidden:** 25% — Exposure +2.0 at +45d (your courier's badge photo; ARL-BONUS surcharge applies if it matures into an exposé — it does not; this is plain eventGain). |
| Choice C (25 IP) | *Quietly backstop the defendants.* Arlenne Influence +5; `heat.add +1` (120d); no Economy loss. |
| Second beat | **EVT-TM-15b — The Verdict** (+120d, always): "MOSS RULES: THE FEED IS AN EDITOR AND OWNS ITS FRONT PAGE." Global: `event.weight.mult:platform ×0.8` (240d); Arlenne Public Confidence +4. If C was chosen: Arlenne Influence +3 further (grateful defendants). |
| Interactions | Doctrine windows (Media tree by name), Notables (Judge Halene Moss), ARL-BONUS (exposé surcharge noted), event weights (platform family self-damping). |

TUNING: **TM-EVT-16**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-16 — The Last Masthead** |
| Category / Tags | Media — legacy press sale / `platform`, `scandal` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any `press-freedom` region with Economy ≤ 70. Cooldown per PE-T01. |
| Headline | "THE {REGION} HERALD, 130, SEEKS A BUYER OR A GRAVE" |
| Body | The paper that broke three governments cannot make payroll. Its archive alone is worth the asking price; its byline is worth more. |
| Choice A (0 IP) | *Let it fold.* Region Public Confidence −4; `event.weight.mult:expose ×0.9` (region, 240d — one fewer newsroom). |
| Choice B (25 IP) | *Buy it through a foundation.* `pc.daily.add +0.04` (region, 240d); region Influence +3. If Media Doctrine tier ≥ 2: price paid is 15 IP instead (your people already sit on the board — a boosted-effects window, Media by name). **Hidden:** 20% — staff revolt exposé at +60d: *counts as exposé*, Exposure +2.0 (+1 `press-freedom` surcharge). |
| Choice C (10 IP) | *Fund a rescue subscription drive, publicly.* Region Public Confidence +4; `event.weight.mult:expose ×1.1` (region, 240d — the newsroom lives, and digs). |
| Interactions | Media Doctrine (tier-priced option by name), exposé machinery (RES-T02, `press-freedom` surcharge), Public Confidence tick, event weights. |

TUNING: **TM-EVT-17**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-17 — The Moderation Logs** |
| Category / Tags | Media — platform leak / `platform`, `expose`, `scandal` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: Exposure ≥ 20. Weight per `expose` bindings (MED-A3/X1, `press-freedom`/`state-media` tag composition). Cooldown per PE-T01. |
| Headline | "LEAKED LOGS: SOMEONE PAID TO MAKE NINE STORIES DISAPPEAR" |
| Body | A moderation contractor walks out with the suppression queue. Nobody can prove who ordered the erasures, which is itself the story. |
| Effects | *Counts as exposé* (global attribution — no regional surcharges): Exposure +3.0; Public Confidence −3 in the 3 highest-Development regions; `event.weight.mult:platform ×1.2` (global, 120d). |
| Interactions | Exposure (`03` §6.1 — The Meridian Files ×1.25 applies in Pattern Phase), RES-T02 exposé aftermath, Media Doctrine (`expose.exposure.add` writers sharpen this), event weights. |

TUNING: **TM-EVT-18**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-18 — The Glass Feed Referendum** |
| Category / Tags | Media — algorithm transparency vote / `platform`, `referendum` |
| Class / Scope / Popup | rare / region (Norvela) / choice |
| Trigger | Eligible: Norvela Public Confidence ≥ 80. Cooldown per PE-T01. |
| Headline | "NORVELA TO VOTE: EVERY FEED MUST SHOW ITS WORKING" |
| Body | The most transparent society in Orbis proposes to publish every ranking function operating on its citizens. Polling suggests it will pass with the enthusiasm of a hygiene regulation. |
| Choice A (0 IP) | *Let it pass.* `inf.growth.mult ×0.9` (Norvela, 240d — glass feeds resist quiet hands); Norvela Public Confidence +3. |
| Choice B (20 IP) | *Dilute it in committee.* Sub-roll 55%: the law passes hollow — no growth penalty. Failure 45%: penalty from A applies anyway AND Exposure +2.0 (Norvela's lobbying register is public; the atlas warned you). |
| Choice C (10 IP) | *Comply loudly, first.* Effects of A, plus `op.success.add +6` scope `opType:Media Blitz` (Norvela, 240d — the compliant broadcaster is the trusted one). |
| Interactions | NOR profile (transparency identity, public registers), Influence growth (`03` §4.1), Media Blitz economics, referendum family (PE-T03 tag). |

TUNING: **TM-EVT-19**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-19 — The Litany** |
| Category / Tags | Media — viral movement / `viral` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: ≥3 regions with Public Confidence ≤ 45. Weight ×1.3 during The Pattern Phase. Cooldown per PE-T01. |
| Headline | "SIX WORDS, NO AUTHOR: 'WHO SIGNS THE UNSIGNED DECISIONS?'" |
| Body | A call-and-response chant crosses eleven languages in nine days. Nobody organized it, which is what frightens the people whose job is organizing things. |
| Effects | The 3 lowest-Public-Confidence regions: Resistance +2 (one-time) and `res.growth.add +0.02` (60d) each; WSI −1. If Culture Doctrine CUL-C3 (The Common Story) is owned: the `res.growth.add` term is +0.01 instead. |
| Interactions | Resistance growth (`03` §4.2 occupied-feeling channel), Culture Doctrine (CUL-C3 mitigation by name), The Chorus archetype (canon §5.2 — flavor kin, no rules coupling), WSI. |

> New Canon: **The Litany** — the anonymous six-word chant ("Who signs the unsigned decisions?") as a recurring viral artifact of Orbis.

TUNING: **TM-EVT-20**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-20 — The Laugh Track** |
| Category / Tags | Media — satire show / `viral`, `expose` |
| Class / Scope / Popup | uncommon / global / choice |
| Trigger | Eligible: Exposure ≥ 30. Weight per `expose` bindings. Cooldown per PE-T01. |
| Headline | "COMEDY HOUR'S 'COINCIDENCE CORNER' BECOMES ORBIS'S MOST-WATCHED SEGMENT" |
| Body | A satirist reads out improbable coincidences in world affairs — and the audience has started bringing their own. It is not journalism, technically. |
| Choice A (0 IP) | *Ignore the clowns.* Exposure +1.0. |
| Choice B (20 IP) | *Buy the production company.* Exposure −1.0. **Hidden:** 30% — the cast quits on air at +30d: Exposure +1.5 and Public Confidence −3 in the show's origin region (highest-Development `press-freedom` region, tie → lowest canonical index). |
| Choice C (10 IP) | *Flood the corner with absurd fakes.* Exposure −0.5; `event.weight.mult:expose ×0.85` (global, 90d); `heat.add +1` (60d). |
| Interactions | Exposure model (comedy as drip damping), event weights (`expose`), Heat, Media Doctrine (MED-A3 The Standards Desk stacks its ×0.85 with C's). |

TUNING: **TM-EVT-21**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-21 — The Open Letter** |
| Category / Tags | Media — journalist consortium precursor / `expose` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: Exposure 30–79. Weight ×1.5 if ≥2 exposé events fired within 120d. Cooldown per PE-T01. |
| Headline | "TWO HUNDRED BYLINES, ONE SENTENCE: 'WE ARE COMPARING NOTES'" |
| Body | The letter names no one. It does not have to. |
| Effects | If The Meridian Files has not formed: Exposure +1.5. If it has: `exposure.daily.add +0.02` (global, 60d — the consortium's inbox fills). Public Confidence +2 in all `press-freedom` regions. |
| Interactions | The Meridian Files arc (`03` §6.1 phase machinery — this event never creates the consortium, it feeds it), Exposure, ATLAS-TAGS (`press-freedom`), Disinformation op (the counterplay). |

TUNING: **TM-EVT-22**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-22 — The Masked Defector** |
| Category / Tags | Media — celebrity exposé / `expose`, `celebrity` |
| Class / Scope / Popup | rare / region (Tsingara) / choice |
| Trigger | Eligible: Tsingara Influence ≥ 25 AND Exposure ≥ 40. Weight per `expose` bindings (`state-media` −40% composes). Cooldown per PE-T01. |
| Headline | "TAN MEIXU AIRS A MASKED GUEST: 'I CARRIED THEIR MONEY'" |
| Body | The exiled feed-runner interviews a silhouette who describes courier routes with uncomfortable accuracy. Her mirror sites triple their traffic by midnight. |
| Choice A (0 IP) | *Dismiss it as theater.* *Counts as exposé:* Exposure +2.5. |
| Choice B (15 IP + 1 Operative, 10d) | *Unmask him as a fraud.* Sub-roll 70%: Exposure +0.5 only; `expose.exposure.add −1` (Tsingara, 180d — Tan Meixu's sourcing is now suspect). Failure 30%: Exposure +4.0 (the "fraud" produces receipts). |
| Choice C (20 IP) | *Make him a fraud retroactively.* Plant a fabricated biography: Exposure −1.0 now. **Hidden:** 25% — schedule EVT-TM-22b at +60d. |
| Second beat | **EVT-TM-22b — The Counter-Verification** (+60d; only if C's hidden roll hit): "MERIDIAN CONSORTIUM AUTHENTICATES THE MASKED COURIER." *Counts as exposé:* Exposure +4.0; Tsingara Resistance +4. Beat cancels if The Meridian Files has not formed by the due day (PE-T02 cancellation rule). |
| Interactions | Notables (Tan Meixu), The Meridian Files (beat condition), Media Doctrine (`expose.exposure.add` key reuse), Exposure/RES-T02. |

TUNING: **TM-EVT-23**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-23 — The Stringer Economy** |
| Category / Tags | Media — freelance press wave / `platform` |
| Class / Scope / Popup | common / global / info |
| Trigger | Eligible: any `platform` or `scandal` event fired within 180d. Cooldown per PE-T01. |
| Headline | "NEWSROOM LAYOFFS PUT A THOUSAND STRINGERS ON THE OPEN MARKET" |
| Body | Everyone with a press card and a rent bill is now a contractor. Rates are negotiable; loyalties, more so. |
| Effects | `op.cost.mult ×0.8` scope `opType:Media Blitz` (global, 120d); `event.weight.mult:expose ×1.1` (global, 120d — hungry stringers dig too). |
| Interactions | Media Blitz pricing (`04` ECO-T10 surcharges apply after), event weights (`expose` — the same market cuts both ways), Media Doctrine (MED-A1 discount compounds multiplicatively). |

TUNING: **TM-EVT-24**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-24 — The Levee Breaks** |
| Category / Tags | Media — election misinformation storm / `deepfake`, `misinfo`, `crisis` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any electoral region with `nextElectionDay(region)` ≤ 45d (07 hook; excludes Velgrad, Qassara, Tsingara). Weight ×`K_chaos` (crisis). Cooldown per PE-T01. |
| Headline | "FORTY-EIGHT HOURS TO THE VOTE, {REGION}'S FEEDS TURN TO SLURRY" |
| Body | Synthetic candidates concede races that have not happened; real ones deny statements they did make. The electoral commission's phone number is, itself, disputed. |
| Base effects (all branches) | Drops a Flashpoint on the region (opens this event; escalation clock per SIM-T25 if ignored). |
| Choice A (0 IP) | *Stand clear.* Region Public Confidence −5; `election.swing.add −4` (region, this election — chaos leans hostile). |
| Choice B (15 IP) | *Ride the slurry.* `election.swing.add +5` (region, this election). **Hidden:** 30% — Exposure +2.0 at +30d (a fact-check unit clocks the boost pattern). |
| Choice C (10 IP) | *Fund the verification desk.* Region Public Confidence +4; `election.swing.add +2` (region, this election); `event.weight.mult:misinfo ×0.8` (region, 120d). |
| Managed | Region Public Confidence back to pre-event value within 30d → `crisisManaged`. |
| Interactions | Elections (`07` hooks and swing stack), Public Confidence, Exposure, event weights; Media Doctrine MED-B4/B5 swing writers stack with B and C. |

TUNING: **TM-EVT-25**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-25 — The Serial** |
| Category / Tags | Media — investigative audio series / `viral`, `expose` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: any failed Operation ≥180d ago this run. Weight per `expose` bindings. Cooldown per PE-T01. |
| Headline | "EPISODE ONE ASKS: WHO ELSE WAS IN THE HARBOR THAT NIGHT?" |
| Body | An audio documentary re-opens one of your cold failures, week by week, with ad breaks. The listeners do half the archival work for free. |
| Effects | *Counts as exposé:* Exposure +2.0 — halved to +1.0 if a Disinformation Operation is active anywhere on fire day; `event.weight.mult:expose ×1.15` (global, 90d). |
| Interactions | Operations history (`03` §7.4 failure records — the trigger), Disinformation (the standing counterplay), Exposure/RES-T02, event weights. |

TUNING: **TM-EVT-26**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-26 — The Hillside Signal** |
| Category / Tags | Media — insurgent broadcasting / `platform`, `celebrity` |
| Class / Scope / Popup | uncommon / region (Corvado) / info |
| Trigger | Eligible: Corvado Public Confidence ≤ 50. Cooldown per PE-T01. |
| Headline | "SERRANO'S HILLSIDE FEED PICKED UP BY EVERY MERIDIOS AFFILIATE" |
| Body | Beto Serrano's district broadcasts go continental. The ministries discover the districts have been watching them back for years. |
| Effects | Corvado Public Confidence +4, Resistance +3 (one-time — `civic-protest` energizes); `expose.exposure.add +1` (Corvado, 180d — exposés from Corvado now sting harder). |
| Interactions | Notables (Beto Serrano), ATLAS-TAGS (`civic-protest`), Media Doctrine key reuse (`expose.exposure.add`), Resistance growth. |

TUNING: **TM-EVT-27**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-27 — The Translation Layer** |
| Category / Tags | Media — language technology / `platform`, `science` |
| Class / Scope / Popup | rare / global / info |
| Trigger | Eligible: Day ≥ 240. Weight ×1.3 with any Technology Doctrine node owned. Cooldown per PE-T01. |
| Headline | "LIVE TRANSLATION GOES FREE; ORBIS LOSES ITS LAST EXCUSE" |
| Body | Every feed, broadcast, and pamphlet now reads natively everywhere. The language moats drain overnight, in all directions. |
| Effects | `reach.add +3` (global, 180d); `res.growth.mult ×1.05` (global, 180d — organizers coordinate across borders too); `op.success.add +4` scope `opType:Media Blitz` (global, 180d). |
| Interactions | Reach (`03` §6.4 spread aggregate), Resistance growth (the symmetric cost), Media Blitz success, Media Doctrine MED-B1 Feed Placement (stacks — the layer carries your placements further). |

---

## 5. Culture events (EVT-TM-28..41)

TUNING: **TM-EVT-28**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-28 — The Continental Games** |
| Category / Tags | Culture — flagship sport / `games` |
| Class / Scope / Popup | rare / continent (host per TM-T03) / choice |
| Trigger | Eligible only during Helion (days 181–210); weight ×4 while eligible (the short window needs the boost to land ~biennially); host selection and 600d cooldown per TM-T03. |
| Headline | "THE CONTINENTAL GAMES OPEN IN {HOST}; SIX FLAGS, ONE FLAME" |
| Body | Thirty days of records, anthems, and diplomatically seated dignitaries. Half of Orbis watches; the other half watches the ratings. |
| Base effects (all branches) | Host region: Stability +4, Public Confidence +5, Economy +3 (one-time); spawn 2 timed Windfalls (host); laurel glyph on host for 30d. |
| Choice A (0 IP) | *Enjoy the spectacle.* Base effects only. |
| Choice B (25 IP) | *Sponsor through fronts.* Host Influence +4; `pc.daily.add +0.05` (host continent, 60d — the glow travels). **Hidden:** 20% — schedule EVT-TM-28b at +45d. |
| Choice C (20 IP + 1 Operative, 15d) | *Rig the medal table for a client.* Choose effect target: the continent's 2nd-highest-Influence region — Public Confidence +6 and Influence +3 there (national pride, your brand of it). **Hidden:** 35% — schedule EVT-TM-28b at +45d. |
| Second beat | **EVT-TM-28b — The Asterisk** (+45d; only if a hidden roll hit): "GAMES LABORATORY FLAGS 'INSTITUTIONAL' DOPING PATTERN." Host Public Confidence −6; Exposure +1.5; `event.weight.mult:games ×0.7` (global, 300d). |
| Interactions | TM-T03 scheduling, Windfalls (ECO-T03), Public Confidence tick, Culture Doctrine (CUL-A2 Festival Charters stacks its `pc.daily.add` during the window), EVT-TM-52 (eligibility feeder). |

TUNING: **TM-EVT-29**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-29 — The Guild of a Million** |
| Category / Tags | Culture — carnival patronage / `festival`, `celebrity` |
| Class / Scope / Popup | uncommon / region (Corvado) / choice |
| Trigger | Eligible only during Serot (days 151–180 — the COR-BONUS Carnival Pulse window). Cooldown per PE-T01 (once per carnival at most). |
| Headline | "MORIM'S GUILDS PROMISE THE LARGEST PARADE EVER ASSEMBLED" |
| Body | Zeca Morim controls a million marchers a night and knows it. This year the guilds are auctioning the theme. |
| Choice A (0 IP) | *Watch the parade.* Corvado Public Confidence +3 (on top of Carnival Pulse). |
| Choice B (15 IP) | *Buy the theme through the guild fund.* Corvado Public Confidence +6, Influence +4. **Hidden:** 25% — Exposure +1.5 at +40d (the guild ledger lists a donor nobody can find). |
| Choice C (10 IP) | *Seed counter-nostalgia floats.* Requires any Culture Doctrine node owned: `res.growth.mult ×0.85` (Corvado, 120d — the year's protest energy dances instead). |
| Interactions | COR-BONUS Carnival Pulse (stacks; this event only exists inside its window), Notables (Zeca Morim), Culture Doctrine (gating C by name), Resistance growth. |

TUNING: **TM-EVT-30**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-30 — The Meknara Colloquium** |
| Category / Tags | Culture — scholarly scrutiny / `campus`, `science` |
| Class / Scope / Popup | rare / region (Meknara) / choice |
| Trigger | Eligible: Exposure ≥ 30 OR any exposé event within 120d. Cooldown per PE-T01. |
| Headline | "CURATORIUM CONVENES: 'ON COORDINATED INFLUENCE IN PUBLIC LIFE'" |
| Body | The seminars have noticed the pattern the prosecutors keep missing, because the seminars read footnotes. First Curator Hala Nurem will speak last, as always. |
| Choice A (0 IP) | *Stay absent.* Exposure +1.0; Meknara Public Confidence +3 (echoes to Khaldera at 25% per MEK-BONUS). |
| Choice B (20 IP) | *Endow the colloquium.* Exposure −0.5; **`doctrine.cost.mult:Culture ×0.8` (global, 90d)** — a Culture window per TM-T01 (their framework becomes your syllabus). **Hidden:** 25% — schedule EVT-TM-30b at +50d. |
| Choice C (15 IP + 1 Operative, 12d) | *Discredit the convening scholar.* Sub-roll 65%: the colloquium dissolves — no effects. Failure 35%: Exposure +2.5; Meknara Resistance +3. |
| Second beat | **EVT-TM-30b — The Marwa Address** (+50d; only if B's hidden roll hit): "SELIN MARWA NAMES THE ENDOWMENT'S SHELL, FROM THE PODIUM." Exposure +2.0; Meknara Resistance +4; the TM-T01 Culture window ends immediately. |
| Interactions | MEK-BONUS Voice of the Archives (PC echo; the Culture discount composes per TM-T01), Notables (Hala Nurem, Selin Marwa), Doctrine windows (Culture by name), Exposure. |

TUNING: **TM-EVT-31**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-31 — The Gray Canvas** |
| Category / Tags | Culture — dissident art movement / `arts` |
| Class / Scope / Popup | uncommon / continent (Zarova) / info |
| Trigger | Eligible: ≥2 Zarova regions with Public Confidence ≤ 50. Cooldown per PE-T01. |
| Headline | "ZAROVA'S PAINTERS EXHIBIT EMPTY FRAMES; CROWDS SUPPLY THE PICTURES" |
| Body | The movement's manifesto is one line: paint what the censor already took. Attendance is a confession nobody can prosecute. |
| Effects | The 2 lowest-Public-Confidence Zarova regions: Public Confidence +2 AND `res.growth.add +0.02` (90d) each — pride and grievance travel together; `event.weight.mult:arts ×1.3` (global, 120d). |
| Interactions | Resistance growth, Public Confidence, event weights (`arts` family self-priming), Culture Doctrine (CUL-C1 Folk Revival Fronts damps the `res.growth` side per its node effect). |

TUNING: **TM-EVT-32**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-32 — The Attributed Hand** |
| Category / Tags | Culture — art market scandal / `arts`, `scandal` |
| Class / Scope / Popup | uncommon / region (Kestrel Isles) / choice |
| Trigger | Eligible: Kestrel Isles Economy ≥ 60. Cooldown per PE-T01. |
| Headline | "LOST MASTERWORK SURFACES AT AUCTION; PROVENANCE HAS A WAR-SHAPED HOLE" |
| Body | The catalog says 'private collection, three generations.' The paper trail says three governments, none of them still existing. |
| Choice A (0 IP) | *Pass.* Kestrel Isles Public Confidence −2 (the trade's smell lingers). |
| Choice B (20 IP) | *Buy it anonymously.* Cohesion +3 (the organization likes trophies); `heat.add +1` (90d). **Hidden:** 20% — Exposure +1.5 at +60d (a provenance scholar matches the bidding pattern to older purchases). |
| Choice C (10 IP) | *Tip the restitution registry.* Kestrel Isles Public Confidence +3; Exposure −0.5 (the organization launders a little reputation through virtue). |
| Interactions | Cohesion (`03` §6.3), Heat, Exposure, KES identity (old intelligence power, older money — `02`). |

TUNING: **TM-EVT-33**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-33 — The Revival Circuit** |
| Category / Tags | Culture — heritage movement / `arts` |
| Class / Scope / Popup | common / region / info |
| Trigger | Eligible: any `agrarian` or `clan-networks` region. Cooldown per PE-T01. |
| Headline | "{REGION}'S VILLAGES RELEARN THE OLD SONGS, VERSE BY VERSE" |
| Body | Folk ensembles tour the provinces to full squares. The anthems are older than every current border, a fact several ministries file under 'concerning.' |
| Effects | Region Public Confidence +4, Stability +2 (one-time). If Culture Doctrine CUL-C1 (Folk Revival Fronts) is owned: additionally region Influence +3 and `res.growth.mult ×0.9` (region, 180d) — your circuit absorbs the revival (a boosted-effects window, Culture by name). |
| Interactions | Culture Doctrine (CUL-C1 boosted effect), Stability tick, Resistance growth, ATLAS-TAGS eligibility. |

TUNING: **TM-EVT-34**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-34 — The Second Flowering** |
| Category / Tags | Culture — cultural renaissance / `arts` |
| Class / Scope / Popup | rare / region / info |
| Trigger | Eligible: any region with Public Confidence ≥ 65 AND Economy ≥ 55. Weight ×1.5 if region carries `scholarly`. Cooldown per PE-T01. |
| Headline | "CRITICS DECLARE {REGION}'S SECOND FLOWERING; RENTS IN THE OLD QUARTER AGREE" |
| Body | New presses, new stages, new schools of everything. The region starts explaining itself to the world again, in its own voice. |
| Effects | Region Public Confidence +6 (one-time); `pc.daily.add +0.03` (region, 240d); Economy +2; spawn 2 timed Windfalls (region); `inf.growth.mult ×0.9` (region, 180d — confident publics are poor listeners). |
| Interactions | Public Confidence tick (K_P — the renaissance taxes your growth while feeding Stability), Windfalls, Influence growth, Culture Doctrine (CUL-A3 Prestige Commissions stacks its `pc.daily.add`). |

TUNING: **TM-EVT-35**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-35 — The Occupied Quad** |
| Category / Tags | Culture — university unrest / `campus` |
| Class / Scope / Popup | common / region / choice |
| Trigger | Eligible: any region with Development ≥ 3 AND (Public Confidence ≤ 55 OR `youth-bulge`). Weight ×1.3 during The Pattern Phase. Cooldown per PE-T01. |
| Headline | "STUDENTS SEAL THE FACULTY OF LAWS; DEMANDS RUN TO NINE PAGES" |
| Body | Page one is tuition. Page nine asks who funds the endowed chairs, by name. |
| Choice A (0 IP) | *Let it burn out.* Region Resistance +4, Public Confidence −2 (one-time). |
| Choice B (15 IP) | *Fund the reform demands.* Region Stability +3, Public Confidence +3, Resistance −2. **Hidden:** 20% — Exposure +1.0 at +45d (the donor list's ninth name is a shell you forgot to close). |
| Choice C (10 IP + 1 Operative, 10d) | *Infiltrate the strike committees.* Region Influence +3; `res.growth.mult ×0.9` (region, 120d). **Hidden:** 25% — Exposure +1.5 at +30d (a committee member photographs the new treasurer). |
| Interactions | Resistance lifecycle (`06` — quads feed Cells), Research Doctrine flavor (RES-B1 Endowed Chairs is page nine's target; no rules coupling), Exposure, Stability. |

TUNING: **TM-EVT-36**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-36 — The Silver Majority** |
| Category / Tags | Culture — generational shift / `generation` |
| Class / Scope / Popup | uncommon / region (Okaru) / info |
| Trigger | Eligible: Day ≥ 300. Cooldown per PE-T01. |
| Headline | "OKARU CENSUS: HALF THE ELECTORATE NOW REMEMBERS THE OLD CALENDAR" |
| Body | The pensioner federations consolidate into one polite, immovable bloc. Nothing will change now, including anything you already arranged. |
| Effects | Okaru Public Confidence +3, Stability +2 (one-time); `res.growth.mult ×0.9` (Okaru, 240d); Economy −2 (one-time — the young book one-way ferries). |
| Interactions | ATLAS-TAGS (`aging` — swing cap and halved drifts frame this), OKA-BONUS Formal Channels (what you hold stays held), Resistance growth, Economy tick. |

TUNING: **TM-EVT-37**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-37 — The Departure Lounge** |
| Category / Tags | Culture — youth emigration / `generation` |
| Class / Scope / Popup | common / region pair / info |
| Trigger | Eligible: source = any `youth-bulge` region with Economy ≤ 45; destination = the highest-Economy region sharing a route with it. Cooldown per PE-T01. |
| Headline | "{SOURCE}'S GRADUATES QUEUE AT THE VISA WINDOW BEFORE THE INK DRIES" |
| Body | The scholarship class leaves as one cohort. The ones who would have marched are boarding instead. |
| Effects | Source: Resistance −3, Economy −2 (one-time — the restless depart, the remittances lag). Destination: Economy +1, Resistance +1 (one-time — grievance emigrates too). |
| Interactions | Routes (`02` §6 — the pair is route-defined), Resistance (exported), Economy tick, SON-BONUS kinship (no coupling; the atlas owns structured transfers). |

TUNING: **TM-EVT-38**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-38 — The Threshold Festival** |
| Category / Tags | Culture — syncretic festival / `festival` |
| Class / Scope / Popup | common / region (Maylaru) / info |
| Trigger | Eligible only during Avel (days 91–120). Cooldown per PE-T01. |
| Headline | "MAYLARU'S PORTS HANG TEN THOUSAND DOOR-LAMPS FOR THE THRESHOLD" |
| Body | Every culture that ever passed the straits left a holiday; the federation celebrates them all at once. Customs inspections relax into rumor. |
| Effects | Maylaru Public Confidence +4, Stability +2 (one-time); spawn 1 timed Windfall (Maylaru); `op.success.add +5` (Maylaru, 30d — crowds are cover); `spread.in.mult ×1.15` (Maylaru, 30d). |
| Interactions | Calendar (canon months), MAY-BONUS/chokepoint (`trade-hub` Windfall chance stacks), Operations (the risk window), spread graph. |

> New Canon: **The Threshold Festival** — Maylaru's syncretic door-lamp festival, held every Avel (days 91–120).

TUNING: **TM-EVT-39**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-39 — The Costume War** |
| Category / Tags | Culture — memory politics / `arts`, `generation` |
| Class / Scope / Popup | uncommon / region pair (land border) / info |
| Trigger | Eligible: any land-border pair (`02` §6.1) where both regions have Public Confidence ≤ 60. Cooldown per PE-T01. |
| Headline | "RIVAL REENACTMENTS STAGE THE SAME BATTLE, TWO WINNERS, ONE BORDER" |
| Body | Both anniversaries claim the same ridge and the same dead. The costumes are historical; the fistfight is contemporary. |
| Effects | Both regions: Stability −2, Public Confidence −1 (one-time); `res.growth.add +0.01` (both, 60d); `spread.in.mult ×0.9` on the shared border's routes (60d, both directions). |
| Interactions | Adjacency graph (`02` §6.1 pair selection), Stability, Resistance growth, Diplomacy Doctrine (its `spread` writers are the counter-lever). |

TUNING: **TM-EVT-40**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-40 — The Refused Laurel** |
| Category / Tags | Culture — laureate revolt / `arts`, `celebrity` |
| Class / Scope / Popup | rare / global / info |
| Trigger | Eligible: Exposure ≥ 40. Cooldown per PE-T01. |
| Headline | "LAUREATE DECLINES THE PRIZE OF LETTERS: 'ASK WHO ENDOWED IT'" |
| Body | The most translated novelist in Orbis refuses the medal on live broadcast, citing 'the invisible hand in public life.' The acceptance speech she does not give runs on every front page anyway. |
| Effects | Exposure +1.0; Public Confidence −2 in the 3 highest-Public-Confidence regions (one-time — doubt where trust was thickest). If Culture Doctrine CUL-A4 (The Laureate System) is owned: Exposure +2.0 instead and `heat.add +1` (90d) — the refusal is of *your* system. |
| Interactions | Culture Doctrine (CUL-A4 backfire by name — patronage has a face to slap), Exposure, Public Confidence, news feed (09 — the non-speech is a headline generator). |

TUNING: **TM-EVT-41**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-41 — The New Script** |
| Category / Tags | Culture — orthography reform / `generation`, `campus` |
| Class / Scope / Popup | uncommon / region / choice |
| Trigger | Eligible: any `state-media` region OR any region with Public Confidence ≤ 45. Cooldown per PE-T01. |
| Headline | "{REGION} ADOPTS THE REFORMED SCRIPT; THE OLD BOOKS BECOME OPTIONAL" |
| Body | Every textbook, form, and street sign will be rewritten inside a decade. Whoever writes the new glossary writes a little of everything after it. |
| Choice A (0 IP) | *Observe.* Region Public Confidence −3 (one-time); Resistance +2 (the grandparents object). |
| Choice B (15 IP) | *Write the glossary.* Requires any Culture Doctrine node owned. Effects of A, plus `inf.growth.mult ×1.15` (region, 240d — new words, your definitions). **Hidden:** 20% — Resistance +4 at +60d (the philology faculties strike). |
| Choice C (10 IP) | *Fund the traditionalists.* Region Public Confidence +4, Stability +2; no growth boost. |
| Interactions | Culture Doctrine (gating B by name; CUL-B4 Ministry Curricula stacks), Influence growth, Resistance, campus family (EVT-TM-35 weight kinship via tags). |

---

## 6. Science events (EVT-TM-42..52)

TUNING: **TM-EVT-42**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-42 — The Long Cohort** |
| Category / Tags | Science — longevity research / `science`, `breakthrough` |
| Class / Scope / Popup | rare / region (Okaru) / info |
| Trigger | Eligible: Okaru Economy ≥ 70. Weight ×1.5 with Research Doctrine tier ≥ 2. Cooldown per PE-T01. |
| Headline | "OKARU COHORT STUDY: THE AGING CURVE BENDS, MEASURABLY" |
| Body | Forty years of prefecture health records yield a marker that predicts — and modestly delays — decline. The oldest nation in Orbis has just bought itself an argument for more time. |
| Effects | Okaru Economy +4 (one-time); `econ.monthly.add +2` (Okaru, 180d); WSI +1; spawn 1 timed Windfall (Okaru). Sub-roll 20%: schedule EVT-TM-42b at +90d. |
| Second beat | **EVT-TM-42b — The Retraction** (+90d; only if the sub-roll hit): "COHORT MARKER FAILS REPLICATION; JOURNAL WITHDRAWS THE PAPER." Okaru Public Confidence −4, Economy −3 (one-time); `event.weight.mult:science ×0.85` (global, 120d). |
| Interactions | ATLAS-TAGS (`aging` — the stakes), Research Doctrine (weight by name), Windfalls, event weights (retraction damps the family). |

TUNING: **TM-EVT-43**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-43 — The Deep Bore** |
| Category / Tags | Science — geothermal breakthrough / `breakthrough`, `science` |
| Class / Scope / Popup | rare / region / info |
| Trigger | Eligible: any region with Infrastructure ≥ 50 and Development ≤ 4. Weight ×1.5 with Research Doctrine tier ≥ 2 (stacks with RES-B3's binding). Cooldown per PE-T01. |
| Headline | "{REGION} TAPS TWELVE KILOMETERS DOWN; THE GRID RUNS ON BEDROCK" |
| Body | The drill consortium hits stable heat and the region's energy import bill evaporates. The neighbors send delegations and drilling engineers send invoices. |
| Effects | Region Economy +5, Infrastructure +4 (one-time); `econ.monthly.add +2` (region, 240d); spawn 1 timed Windfall (region); sub-roll 25%: `dev.tier.add +1` (region, PERMANENT — blocked at Tier 3 for `agrarian` regions per ATLAS-TAGS). |
| Interactions | Development tier (`dev.tier.add`, rare-class rule `03` §5.5), Infrastructure tick (K_F), Research Doctrine (weight by name), Windfalls. |

TUNING: **TM-EVT-44**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-44 — The Ember Comet** |
| Category / Tags | Science — celestial spectacle / `science`, `viral` |
| Class / Scope / Popup | rare / global / info |
| Trigger | Eligible: Day ≥ 90. Cooldown per PE-T01 (rare; in practice once or twice a run). |
| Headline | "THE EMBER COMET CROSSES THE SOUTHERN SKY; ORBIS LOOKS UP TOGETHER" |
| Body | For nine nights the only story is overhead. Even the ticker slows down. |
| Effects | WSI +2; `event.weight.mult:viral ×1.2` (global, 60d — everyone is posting); `event.weight.mult:expose ×0.9` (global, 30d — nobody reads investigations during a comet). |
| Interactions | WSI (SIM-T15 — calm lowers chaos), event weights (both directions), news feed (09 tone hooks). |

> New Canon: **The Ember Comet** — a recurring long-period comet visible across the southern hemisphere of Orbis.

TUNING: **TM-EVT-45**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-45 — The Replication Winter** |
| Category / Tags | Science — credibility collapse / `science`, `misinfo` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: any `science` or `breakthrough` event fired within 240d. Cooldown per PE-T01. |
| Headline | "META-STUDY: A THIRD OF THE DECADE'S LANDMARK RESULTS DON'T HOLD" |
| Body | The correction is honest, public, and catastrophic for the word 'expert.' Every crank in Orbis updates their pamphlet the same afternoon. |
| Effects | Public Confidence −3 in all Development Tier 4–5 regions (one-time); `event.weight.mult:misinfo ×1.3` (global, 120d); **`doctrine.cost.mult:Research ×1.1` (global, 90d)** — a funding-freeze surcharge per TM-T01. If Research Doctrine RES-H1 (Attitude Panels) is owned: the Public Confidence loss is halved (your panels saw the collapse coming and pre-briefed friendly desks). |
| Interactions | Doctrine windows (Research surcharge by name — the negative mirror of EVT-TM-05), Research Doctrine (RES-H1 mitigation), event weights (`misinfo` priming), Public Confidence. |

TUNING: **TM-EVT-46**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-46 — The Field Notes** |
| Category / Tags | Science — accidental discovery / `science`, `expose` |
| Class / Scope / Popup | uncommon / global / choice |
| Trigger | Eligible: Exposure ≥ 40 (The Meridian Files is comparing notes with academia). Weight per `expose` bindings. Cooldown per PE-T01. |
| Headline | "MIGRATION ECOLOGISTS PUBLISH FLIGHT DATA; IT MAPS SOMETHING ELSE" |
| Body | A wildlife telemetry paper incidentally charts night flights that match no airline and one pattern: yours. The authors think they found smugglers. |
| Choice A (0 IP) | *Let it publish.* *Counts as exposé:* Exposure +2.0. |
| Choice B (20 IP) | *Buy the dataset 'for conservation.'* Exposure +0.5 only. **Hidden:** 25% — schedule EVT-TM-46b at +90d. |
| Choice C (15 IP) | *Fund a rival study.* Requires Research Doctrine tier ≥ 1. Exposure +1.0; `expose.exposure.add −1` (global, 120d — methodological fog settles over everything). |
| Second beat | **EVT-TM-46b — The Acquisition Trail** (+90d; only if B's hidden roll hit): "WHO PAID SIX FIGURES FOR GOOSE TELEMETRY?" The Meridian Files flags the purchase: Exposure +2.5 — +3.5 instead if The Reckoning has begun (Commission Aletheia subpoenas the university's donor office). Beat cancels if Exposure < 40 on the due day. |
| Interactions | The Meridian Files / Commission Aletheia (trigger context, beat scaling by phase), Research Doctrine (gating C by name), Media Doctrine key reuse (`expose.exposure.add`), Exposure/RES-T02. |

TUNING: **TM-EVT-47**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-47 — The Cold Spring** |
| Category / Tags | Science — climate anomaly / `science`, `crisis` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: fires only during Veld–Maris (days 1–90 of a game year). Weight ×`K_chaos` (crisis). Cooldown per PE-T01. |
| Headline | "PLANTING FROSTS REACH THE EQUATORIAL BELT; AGRONOMISTS RE-DRAW THE MAPS" |
| Body | The season arrives six weeks wrong on three continents. The models agree it is temporary; the futures markets decline to. |
| Effects | All `agrarian` regions: Economy −4, Stability −3 (one-time; the tag's −50% Stability shield does NOT apply — this is not an economy-category event); WSI −2; `econ.monthly.add +1` (all `resource-economy` regions, 90d — heating demand). |
| Managed | No managed condition (like EVT-PE-30 — weather cannot be managed, only survived). |
| Interactions | ATLAS-TAGS (`agrarian`, `resource-economy`), WSI, Economy tick, Zerimba/Sonhara identities (`02` — breadbasket and solar frontier absorb the swing). |

TUNING: **TM-EVT-48**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-48 — The Open Stacks** |
| Category / Tags | Science — archive digitization / `science`, `campus` |
| Class / Scope / Popup | uncommon / region (Meknara) / choice |
| Trigger | Eligible: Meknara Influence ≥ 10. Cooldown per PE-T01. |
| Headline | "MEKNARA TO SCAN A MILLION MANUSCRIPTS; THE STACKS GO PUBLIC" |
| Body | The Curatorium votes to digitize the deep archives, pre-imperial files included. Arbiter Kasim Douri notes, in a citable silence, that indexes are choices. |
| Choice A (0 IP) | *Let the scholars run it.* Meknara Public Confidence +4. **Hidden:** 20% — Exposure +1.5 at +120d (a scanned ledger names a predecessor organization; the seminars connect it forward). |
| Choice B (20 IP) | *Fund and co-curate.* Meknara Influence +5, Public Confidence +2; `groundwork.fill.mult ×1.2` (Khaldera continent, 120d — your researchers arrive with the scanners); removes A's hidden risk. |
| Choice C (10 IP + 1 Operative, 10d) | *Corrupt the index quietly.* Removes A's hidden risk. **Hidden:** 25% — Exposure +2.5 and Meknara Public Confidence −5 at +45d (a checksum audit finds the edited folios). |
| Interactions | MEK-BONUS Voice of the Archives (PC echo on every branch), Culture/Research Doctrine (`scholarly` +25% node effects frame the theater), Groundwork (`03` §5.3 via `groundwork.fill.mult`), Exposure. |

TUNING: **TM-EVT-49**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-49 — The Prize Duel** |
| Category / Tags | Science — laureate feud / `science`, `celebrity` |
| Class / Scope / Popup | uncommon / global / choice |
| Trigger | Eligible: Day ≥ 200. Weight ×1.3 with any Research Doctrine node owned. Cooldown per PE-T01. |
| Headline | "VOSS AND REHL SPLIT PHYSICS DOWN THE MIDDLE, ON STAGE, TWICE" |
| Body | Dr. Imre Voss — whose institute chair your foundations quietly endowed — accuses Dr. Anaya Rehl of data theft; she answers with his funding sources, almost all of them. The conference sells out. |
| Choice A (0 IP) | *Let it play.* Cohesion −2 (your scientist is losing in public); `event.weight.mult:science ×1.2` (global, 90d). |
| Choice B (15 IP) | *Tip the medal committee toward Voss.* Cohesion +2; Voss's rehabilitation buries the funding question. **Hidden:** 25% — Exposure +2.0 at +60d (a committee member keeps minutes). |
| Choice C (0 IP) | *Cut Voss loose.* Cohesion −4 (the payroll notices how loyalty is repaid); Exposure −0.5; Voss's storyline flag `vossBurned` set (news feed color, 09). |
| Interactions | Cohesion (`03` §6.3 — payroll morale), Exposure, Research Doctrine (weight by name), news feed (09 — the feud is a running headline family). |

> New Canon: Notables **Dr. Imre Voss** (celebrated physicist, organization-endowed chair) and **Dr. Anaya Rehl** (his rival, forensic about funding), global celebrity Notables not attached to a region roster.

TUNING: **TM-EVT-50**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-50 — The Sleepless Study** |
| Category / Tags | Science — attention research / `platform`, `science` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: any `platform` event fired within 240d. Cooldown per PE-T01. |
| Headline | "TWELVE-REGION STUDY LINKS FEED DESIGN TO THE SLEEP OF NATIONS" |
| Body | The paper is dry, replicated, and devastating: the feeds are engineered against rest. Platforms announce 'wellbeing modes' with the enthusiasm of a tax audit. |
| Effects | Public Confidence +2 in all Development Tier 4–5 regions (one-time); `inf.growth.mult ×0.95` (Tier 4–5 regions, 120d — throttled feeds carry less of everything); `event.weight.mult:misinfo ×0.85` (global, 120d). If Media Doctrine MED-B1 (Feed Placement) is owned: the growth penalty does not apply to you (your placements ride the wellbeing whitelist). |
| Interactions | Media Doctrine (MED-B1 exemption by name — a boosted-effects window), Influence growth, event weights, Public Confidence. |

TUNING: **TM-EVT-51**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-51 — The Vintage Signal** |
| Category / Tags | Science — anomalous detection / `science`, `viral` |
| Class / Scope / Popup | uncommon / global / info |
| Trigger | Eligible: Day ≥ 60. Cooldown per PE-T01. |
| Headline | "DEEP-SKY ARRAY LOGS A REPEATING SIGNAL; ORBIS HOLDS ITS BREATH" |
| Body | A narrowband pulse repeats every eleven hours from nowhere in particular. The observatories say 'candidate'; the feeds say everything else. |
| Effects | WSI +1; `event.weight.mult:viral ×1.3` (global, 30d); schedule EVT-TM-51b at +30d (always). |
| Second beat | **EVT-TM-51b — The Compressor** (+30d, always): "SIGNAL TRACED TO A REFRIGERATION UNIT IN THE ARRAY'S OWN BASEMENT." WSI −1; Public Confidence −2 in the 3 highest-Development regions (one-time — a small, general embarrassment); `event.weight.mult:science ×0.9` (global, 90d). |
| Interactions | WSI (up then down — a designed sawtooth), event weights, news feed (09 — the two headlines are a set piece). |

TUNING: **TM-EVT-52**
| Field | Value |
|---|---|
| ID / Name | **EVT-TM-52 — The Star Forward** |
| Category / Tags | Science/sport crossover — athlete activism / `celebrity`, `viral`, `games` |
| Class / Scope / Popup | rare / region (Corvado) / choice |
| Trigger | Eligible: EVT-TM-28 (The Continental Games) has fired this run. Weight ×1.5 if Corvado Resistance ≥ 20. Cooldown per PE-T01. |
| Headline | "ISA REMEDO, TWICE GOLDEN, DEDICATES HER MEDALS 'TO THE UNSIGNED'" |
| Body | The Games' brightest star quotes the Litany at her homecoming parade in Corvado. A hundred million replays later, it is no longer a sports story. |
| Choice A (0 IP) | *Let her speak.* Corvado Resistance +4 (one-time); Resistance +2 in Patagora (land neighbor — the replays travel the border). |
| Choice B (20 IP) | *The golden cage.* Sponsorships, foundations, a global ambassadorship: no Resistance effects; Cohesion +1. **Hidden:** 20% — Exposure +1.5 AND Corvado Resistance +6 at +60d (the contract's exclusivity clauses leak; the cage is visible). |
| Choice C (15 IP + 1 Operative, 12d) | *Tarnish the gold.* Sub-roll 60%: a doping insinuation sticks — Corvado Resistance −3; Public Confidence −2. Failure 40%: martyr-shaped backlash — Corvado Resistance +6, Public Confidence −3, Exposure +1.0. |
| Interactions | EVT-TM-28 (trigger dependency), The Litany (EVT-TM-19 — shared artifact), Resistance lifecycle (`06` — a Front's face), COR identity and adjacency (`02` — Patagora spillover). |

> New Canon: Notable **Isa Remedo** — Corvado middle-distance star of the Continental Games, twice gold, movement figurehead.

---

## 7. Catalog audit (design QA)

### 7.1 Mix and quota compliance

| Requirement (brief) | Delivered |
|---|---|
| Exactly 52 events, IDs EVT-TM-01..52 | ✓ (Technology 01–14, Media 15–27, Culture 28–41, Science 42–52) |
| Choice events ≥ 12 | 21: 02, 04, 06, 08, 10, 15, 16, 18, 20, 22, 24, 28, 29, 30, 32, 35, 41, 46, 48, 49, 52 ✓ |
| Delayed second-beat consequences ≥ 8, defined inline | 9 parents with inline beats: 02b, 06b, 15b, 22b, 28b, 30b, 42b, 46b, 51b ✓ |
| Region-specific ≥ 10, leaning on Okaru/Tsingara/Arlenne/Meknara/Corvado | 15: Tsingara 01/08/22, Okaru 02/36/42, Arlenne 15, Meknara 30/48, Corvado 26/29/52, Norvela 18, Kestrel Isles 32, Maylaru 38 ✓ |
| Doctrine-tree windows ≥ 6 (Media/Technology/Culture/Research by name) | 8 opportunity windows: 01 (Technology discount ×0.85), 05 (Research discount ×0.8), 10 (Technology TEC-S2 boosted effect), 15 (Media discount ×0.75), 16 (Media tier price break), 30 (Culture discount ×0.8), 33 (Culture CUL-C1 boosted effect), 50 (Media MED-B1 exemption); plus 2 surcharge windows (13 Technology ×1.15, 45 Research ×1.1) and 5 named mitigations/backfires (03 TEC-S2, 14 CUL-A2, 19 CUL-C3, 40 CUL-A4, 45 RES-H1) ✓ |
| Content coverage | breakthroughs & Development shifts (01, 02, 05, 12, 43 — `dev.tier.add` in rare 12/43 only, per `03` §5.5); surveillance-tech windows (04, 08, 09, 10); encryption arms race (03→04→10 arc); platform scandals (15, 16, 17); viral movements (19, 20, 25); deepfake crises (06, 24); art movements (31, 32, 33, 34); sports incl. continental Games with soft-power plays (28, 52); festivals (29, 38); university unrest (30, 35, 41, 48); scientific discoveries (42, 43, 44, 51); misinformation storms (06, 24, 45); cultural renaissances (33, 34); generational shifts (14, 36, 37, 41); celebrity Notables entangled with the organization (02 Sozen Maru/Yui Kanaza, 22 Tan Meixu, 26 Beto Serrano, 29 Zeca Morim, 49 Voss/Rehl, 52 Isa Remedo) ✓ |
| Valence | Positive 13 (01, 05, 12, 28, 29, 33, 38, 42, 43, 44, 51 + windows in 15/30 branches) ≈ 25%; Negative 20; Mixed 19 — inside the PE 30/45/25 tolerance ✓ |
| `expose` band compliance | all exposé-typed deltas at source within +1..+5: 17 (+3.0), 22 (+2.5/+4.0 beat), 25 (+2.0), 46 (+2.0/+2.5 beat), 02b (+2.0), 16 hidden (+2.0) ✓ |
| Option price cap | max single option 25 IP (≤ 50 per `04` §5.4); every purchasable modifier duration-limited, cooldown-gated, or once-per-run ✓ |

### 7.2 Crisis ledger

`crisis`-tagged (weight ×`K_chaos`; `crisisManaged` = 6 IP Windfall per ECO-T03, once per instance): 06 (Managed: WSI recovery ≤45d), 11 (Managed: Stability recovery ≤30d), 24 (Managed: PC recovery ≤30d), 47 (no managed condition — weather is survived, not managed).

### 7.3 Doctrine-window budget note for `16-balancing.md`

Expected uptime of TM-T01 discount windows on a median Standard run: Technology ≈ 90d (EVT-TM-01, uncommon), Research ≈ 90d (EVT-TM-05, rare), Media ≈ 60d (EVT-TM-15, rare), Culture ≈ 90d (EVT-TM-30 B, rare + choice-gated). Worst-case stacked saving if a player banks purchases for windows: ~8–12% of one tree's total (34–55 IP) — inside the IP pacing envelope (`04` §3) because windows are cooldown-gated and REFRESH-stacked. The two surcharge events (13, 45) claw back an expected 10–20 IP across a run. `16-balancing.md` must count both streams.

---

## 8. New Canon summary (for merge into `00-canon.md`)

> New Canon: (1) Registry key **`doctrine.cost.mult:<tree>`** and the TM-T01 Doctrine-window rules (debit-time application, multiplicative composition with MEK-BONUS and archetype discounts, ≥50%-of-nominal clamp, REFRESH per tree, Doctrines-tab strikethrough UI). (2) Thirteen new event tags (TM-T02): `platform`, `cipher`, `surveillance`, `deepfake`, `misinfo`, `viral`, `arts`, `festival`, `games`, `campus`, `science`, `generation`, `celebrity`. (3) **The Continental Games** — biennial Helion games, host rule per TM-T03. (4) **The Threshold Festival** — Maylaru's door-lamp festival, every Avel (days 91–120). (5) **The Litany** — the anonymous viral chant "Who signs the unsigned decisions?". (6) **The Ember Comet** — recurring southern-sky comet. (7) Notables **Dr. Imre Voss**, **Dr. Anaya Rehl** (global celebrity scientists), and **Isa Remedo** (Corvado, Continental Games champion). (8) All 52 event names, IDs, triggers, and numbers in TM-EVT-01..52, including the encryption arms-race arc (The Cipher Spring → The Key Escrow Act → The Zero-Day Bazaar) and the Provenance Standard as Orbis's content-authentication regime.

