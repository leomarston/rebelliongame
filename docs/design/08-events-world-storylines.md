# VEIL — 08 Events: Disasters, World & Regional Storylines (EVT-WS-01…EVT-WS-55)

> **Owns (per canon §7):** the disaster / world-crisis / storyline slice of the ≈220-event random catalog — 55 events, IDs `EVT-WS-01`…`EVT-WS-55`. Part A (01–24): natural disasters, a contained outbreak, famines, refugee movements, infrastructure catastrophes (including the `grid-failure` family promised by `upgrades/infrastructure.md` INF-E4), and multi-region crisis chains. Part B (25–48): one signature three-beat storyline chain per canon region, implementing the 24 storyline hooks of `02-world-atlas.md` as formal events. Part C (49–55): WSI-driven world-order events.
> **Depends on:** `00-canon.md` (names, meters, calendar, phases); `03-simulation.md` (cadence SIM-T26, scheduled queue step 3b, modifier registry §3.3, WSI/K_chaos SIM-T15, Exposure §6.1, ops §7, Flashpoints §9.2); `02-world-atlas.md` (adjacency §6.1, routes §6.2, chokepoint gates §6.3, tags, Regional Bonuses, Notables, storyline hooks §4); `04-influence-economy.md` (IP pipeline §1.1, ECO-T03 Windfall values incl. `crisisManaged` 6 IP, option-price rule §5.4); `06-resistance.md` (growth triggers, exposé aftermath RES-T02); `07-politics-elections.md` (hooks `nextElectionDay` et al., election reports).
> **Feeds:** `09-news-feed.md` (every firing posts its fixed headline), `10/11` UI docs (popup specs), `16-balancing.md` (every `TUNING:` table herein).
> **Sibling reconciliation:** this file is the third of the four `08-events-*.md` catalogs. It shares the eleven-field template and popup vocabulary (Info / Choice / Arc) of `08-events-resistance-security.md` §0–1 and the selection algorithm, courtesy lockout, and beat rules of `08-events-political-economic.md` §1–2. The `grid-failure` family (INF-E4, ≥4 events required) is stocked here: EVT-WS-16/17/18/19. The fourth sibling, `08-events-tech-media-culture.md` (EVT-TM-01..52), owns the technology/media/culture/science families and leaves all disaster and grid events to this file.

The map breaks before it bends. Every collapsed dam, drowned harvest, and dark grid in this file is a door: the world calls it relief, and the ledger calls it entry.

---

## 1. Contract with the simulation

### 1.1 Entry paths

**Trigger:** (a) the daily cadence roll (SIM-T26: `P_event = (0.06 + 0.02 × phaseIndex) × K_chaos`, max 1 weighted popup/day, `events` stream) selecting a WS event from the cross-catalog pool; (b) a scheduled chain beat (03 step 3b) coming due; (c) an Arc condition flipping true (EVT-WS-55 only).
**Effect:** weighted picks use `w = classBase (WS-T01) × situational multipliers (per event) × Π event.weight.mult:<tag> × seasonality (WS-T07) × K_chaos if tagged crisis`. Beats and Arcs are draw-free, cap-exempt, and lockout-exempt (identical exemption to the PE/RS catalogs). The 21-day per-region courtesy lockout of `08-events-political-economic.md` §1.4 binds all weighted WS picks; continent- and global-scope events ignore it.
**UI surface:** Info/Choice popups per canon §5.5; chain beat 3 and EVT-WS-55 render as Arc popups (full-screen, paper-grain, consequence stamp); every firing posts its fixed headline to the ticker and News archive; duration effects appear as Regional Events chips; events flagged **Flashpoint** drop a Flashpoint marker per 03 §9.2.
**Interactions:** WSI via K_chaos (SIM-T15); Doctrines via `event.weight.mult:<tag>`; Exposure via eventGain (03 §6.1); Windfalls via ECO-T03 (`crisisManaged` = 6 IP once per instance); Resistance via RES-T02 and the misery/occupation drivers; elections via the 07 hooks; chokepoints via ATLAS-GATE tables. Choice timeouts/defaults follow RSEV-T03 (Option A ◄ is always passive and free per PE-T02).

TUNING: **WS-T01 — Frequency classes**
| Class | Base weight | Cooldown after firing (same ID) | Per-run cap |
|---|---|---|---|
| common | 90 | 120 days | 4 |
| uncommon | 40 | 200 days | 2 |
| rare | 14 | 360 days | 1 |
| unique | 5 | — | 1 |
| storyline | 20 | — | 1 (the whole chain fires once per run) |
| beat | — (scheduled) | — | bound to parent |

**Disaster damper.** After any weighted event tagged `disaster`, `outbreak`, or `famine` fires, all weighted events carrying those three tags are removed from the pool for **30 days** (global). Chain beats are exempt. This caps catastrophe pacing regardless of K_chaos.

> New Canon: WS-T01 classes (including the `storyline` class: weight 20, no cooldown, once per run) and the 30-day global disaster damper above.

### 1.2 Tag vocabulary

**Trigger:** static per event. **Effect:** weights bind to `event.weight.mult:<tag>`; `crisis` additionally multiplies weight by K_chaos and is `crisisManaged`-eligible (ECO-T03). **UI surface:** popup header family stamps. **Interactions:** Doctrines (INF-E4 writes `event.weight.mult:grid-failure ×1.30`), WSI (SIM-T15), `16-balancing.md`.

TUNING: **WS-T02 — Event tags used in this file**
| Tag | Status | Meaning / weight hook |
|---|---|---|
| `disaster` | new | natural & infrastructure catastrophes; damper rule §1.1 |
| `outbreak` | new | epidemic family (one contained chain) |
| `famine` | new | food-security collapses |
| `refugee` | new | displacement along atlas adjacency/routes |
| `relief` | new | recovery / reconstruction, positive-lean |
| `storyline` | new | Part B regional chains |
| `world-order` | new | Part C WSI-driven global events |
| `grid-failure` | existing (`upgrades/infrastructure.md` INF-E4) | blackout/sabotage family; ≥4 stocked here (16–19) |
| `crisis` | existing (PE) | weight ×K_chaos; `crisisManaged` eligible |
| `expose` | existing (media.md) | Exposure-generating journalism |
| `summit` | existing (PE) | accords, conferences |

> New Canon: the seven new tags above and their bindings.

### 1.3 Severity ladder (disasters)

**Trigger:** a `disaster`-tagged event fires and rolls (or fixes) a severity tier on the `events` stream. **Effect:** the tier sets the damage band, Relief Window, and Managed condition below; per-event tables state overrides only. **UI surface:** the popup stamp shows the tier (one/two/three cracked-seal glyphs); the Region panel chip lists remaining Relief Window days. **Interactions:** Stability→WSI (SIM-T15), Resistance misery driver (06), Operations (window discounts), Windfalls (Managed), refugee feeders (§1.5).

TUNING: **WS-T03 — Disaster severity ladder**
| Field | S1 Minor | S2 Major | S3 Catastrophic |
|---|---|---|---|
| Default severity roll | 60% | 30% | 10% |
| Stability (one-time) | −6 | −12 | −20 |
| Infrastructure (one-time) | −4 | −9 | −15 |
| Economy (one-time) | −3 | −6 | −10 |
| Public Confidence (one-time) | −2 | −4 | −7 |
| Resistance pressure | — | `res.growth.add +0.04` (region, 90d) | `res.growth.add +0.08` (region, 120d) |
| Relief Window duration | 45 d | 60 d | 90 d |
| WSI (one-time) | — | — | −1 |
| displacedFlag (120 d) | no | only if post-hit Stability <30 | yes |
| Managed condition (crisis-tagged only) | — | Stability ≥ (pre-event −4) within 90 d | Stability ≥ (pre-event −4) within 120 d |

**Relief Window** (every disaster opens one, regardless of choices): while active, `op.cost.mult ×0.75` (region; opTypes **Financial Injection**, **Infiltrate**) and each completed **Financial Injection** here grants +3 Influence extra. Completing one sets the region's **reliefCredit** flag (also set by relief options B/C below; expires 30 days after the window closes).

TUNING: **WS-T04 — Standard relief options (appended to every disaster Choice popup)**
| Option | IP cost (S1/S2/S3) | Effects (S1 / S2 / S3) |
|---|---|---|
| A ◄ Stand apart | 0 | no rider; damage band stands |
| B Open-hand relief | 10 / 20 / 35 | Influence +4/+7/+11; Public Confidence +3/+5/+8; Stability +2/+4/+6; sets reliefCredit |
| C Relief through fronts | 8 / 15 / 25 | Influence +6/+10/+15; Stability +2/+3/+4; sets reliefCredit. **Hidden:** 20/25/30% → Exposure +1.0/+1.5/+2.0 |

> New Canon: the severity ladder, Relief Window mechanic, reliefCredit flag, and the standard relief option block (aid = influence, openly or through fronts). Individual events may add one bespoke option D.

### 1.4 Seasonality

**Trigger:** weight computation checks the calendar month (canon §6: Veld…Ender). **Effect:** multipliers below. **UI surface:** none (internal). **Interactions:** selection §1.1, news flavor (09), `16-balancing.md`.

TUNING: **WS-T05 — Disaster seasonality**
| Family | In-season months | In-season weight | Out-of-season weight |
|---|---|---|---|
| Flood (EVT-WS-02, 13) | Maris–Avel | ×1.5 | ×0.7 |
| Storm (EVT-WS-03) | Aster–Ombre | ×1.6 | ×0.6 |
| Wildfire (EVT-WS-05) | Helion–Aster | ×1.5 | ×0.7 |
| Locusts (EVT-WS-06) | Serot–Helion | eligible only in-season | ×0 |
| Frost (EVT-WS-22) | Frost–Ender | eligible only in-season | ×0 |

> New Canon: WS-T05 seasonality; also the **Cinder Arc** — the seismically active belt of Orbis: **Drazna, Ashkara, Okaru, Maylaru, Maruwai, Patagora** (quake eligibility, EVT-WS-01); the flood-basin set **Arlenne, Ostrenia, Tsingara, Chandara, Zerimba, Corvado**; the storm-coast set **Solmara, Kestrel Isles, Maylaru, Okaru, Mbaza, Corvado, Maruwai, Australis, Chandara**; the drought-belt set **Awran, Sonhara, Ashkara, Meknara, Zerimba, Kwahari, Patagora, Australis, Chandara**; the fire-prone set **Australis, Patagora, Solmara, Norvela, Kwahari**.

### 1.5 Refugee transfers

**Trigger:** a `refugee`-tagged event resolves a movement. **Effect:** exact rules below; this extends the SON-BONUS (Crossroads Flux) precedent — events in this catalog are the only other mechanic permitted to move the Population stat, always one-time and always along an atlas §6.1 land border or §6.2 sea route. **UI surface:** caravan-dot animation along the route (the SON-BONUS animation, reused); both Region panels log the transfer as a Regional Events chip (90 d). **Interactions:** Population stat, adjacency/routes, chokepoint gates, Resistance (arrival friction), Stability, SON-BONUS.

TUNING: **WS-T06 — Refugee transfer rules**
| Rule | Value |
|---|---|
| Transfer size | 0.5% of source Population; min 0.2M; max 2.0M |
| Destination (land, EVT-WS-10) | land neighbor with highest Stability (tie: lowest canonical region index) |
| Destination (sea, EVT-WS-11) | sea-route partner with highest Stability; if every candidate route's gate multiplier is ×0 → **tragedy variant**: no transfer; source Public Confidence −5; WSI −1 |
| Source relief valve | Stability +2 one-time |
| Arrival friction | destination Stability −4 one-time; if destination is Contested: Resistance +2 one-time |
| Arrival modifier | `res.growth.add +0.03` (destination, 90d) |
| Camp flag | destination gains campFlag (120 d) → EVT-WS-12 becomes eligible there |

> New Canon: everything in WS-T06, including the tragedy variant at closed chokepoints and the campFlag.

### 1.6 Storyline chain rules (Part B)

**Trigger:** a storyline's beat-1 eligibility goes true and the weighted draw picks it (class `storyline`), or the stated Arc condition fires it. **Effect:** rules below. **UI surface:** beat 1 = Info popup; beat 2 = Choice popup (dossier tab while pending); beat 3 = Arc popup with consequence stamp; every beat posts its headline; each chain shows as a bookmark ribbon on its region's panel while in flight. **Interactions:** 03 scheduled queue (step 3b), Operatives (options that launch ops occupy 1 Operative at the op's base risk unless stated), atlas Regional Bonuses and Notables (each chain names its cast), elections (07) where stated.

TUNING: **WS-T07 — Storyline chain rules**
| Rule | Value |
|---|---|
| Class | storyline (WS-T01) unless the entry states Arc |
| Beat 2 due | beat 1 day + offset stated per entry (14–40 d); cap-, cooldown-, and lockout-exempt |
| Beat 3 due | per entry: fixed offset, or the day a launched Operation resolves, whichever comes first |
| Options per beat-2 popup | up to 4 (A ◄ always passive, 0 IP, 0 Operatives) |
| Lasting modifier | every beat-3 variant writes ≥1 named modifier, `source = event:EVT-WS-<nn>c` |
| Cancellation | the chain silently cancels (pending beats drop) if the anchor region enters Collapse or Liberated before a beat fires |
| Concurrency | max 2 storyline chains in flight; further eligible chains wait in a FIFO |
| Atlas fidelity | where `02-world-atlas.md` §4 states an effect number for a storyline outcome, this file repeats it verbatim; riders beyond the atlas are New Canon |

> New Canon: WS-T07, including the 4-option allowance for storyline beat-2 popups (extends PE-T02's 2–3) and the 2-chain concurrency cap. The 24 atlas storyline hooks are hereby stocked as EVT-WS-25…48 with the triggers, beat schedules, and lasting modifiers defined in §5.

### 1.7 Notation

Identical to `08-events-political-economic.md` §2.2: one-time deltas (`Stability −6 (region)`), registry modifiers (`` `econ.monthly.add +2` (region, 120d) ``, source `event:<id>`, REFRESH), Exposure as eventGain, IP through the 04 §1.1 pipeline, `spawn 1 timed Windfall`, **Hidden** sub-rolls on the `events` stream at resolution. All single options cost ≤ 50 IP (04 §5.4). Events marked *counts as exposé* trigger RES-T02 aftermath and stay in the canon +1..+5 band.

> New Canon: new registry key **`heat.mult`** (×, global scope, consumed in 03 §6.4's Heat aggregate; sources: EVT-WS-46/54 compliance outcomes). This formalizes the atlas's "global Heat −5%" phrasing as `heat.mult ×0.95`.

---

## 2. Catalog index

| ID | Name | Category | Class | Scope | Popup | Beats | Tags |
|---|---|---|---|---|---|---|---|
| EVT-WS-01 | The Morning Fault | Disaster | uncommon | region (Cinder Arc) | Choice | 1 | disaster, crisis |
| EVT-WS-02 | The Hundred-Year Rise | Disaster | common | region (flood basins) | Choice | 1 | disaster, crisis |
| EVT-WS-03 | Sea-Wall Season | Disaster | common | region (storm coasts) | Choice | 1 | disaster |
| EVT-WS-04 | The White-Sky Year | Disaster | common | region (drought belt) | Info | 1 | disaster |
| EVT-WS-05 | The Ember Line | Disaster | uncommon | region (fire-prone) | Choice | 1 | disaster |
| EVT-WS-06 | The Locust Year | Disaster | rare | region (Awran) +2 | Choice | 2 | disaster, crisis |
| EVT-WS-07 | The Breathing Mountain | Disaster | unique | region (Maruwai) | Choice | 3 | disaster, crisis |
| EVT-WS-08 | The Kettle Fever | Outbreak | unique | region → ≤3 regions | Choice | 3 | outbreak, crisis |
| EVT-WS-09 | The Empty Bowl | Famine | uncommon | region | Choice | 1 | famine, crisis |
| EVT-WS-10 | The Long Column | Refugee | common | region pair (land) | Choice | 1 | refugee |
| EVT-WS-11 | The Open Boats | Refugee | uncommon | region pair (sea) | Choice | 1 | refugee, crisis |
| EVT-WS-12 | The Gate Camp | Refugee | uncommon | region | Choice | 1 | refugee |
| EVT-WS-13 | The Silt Dam | Disaster | rare | region + neighbor | Choice | 1 | disaster, crisis |
| EVT-WS-14 | The Night Express | Disaster | common | region | Choice | 1 | disaster |
| EVT-WS-15 | The Anchorage Fire | Disaster | uncommon | region (maritime) | Choice | 1 | disaster |
| EVT-WS-16 | Rolling Dark | Infrastructure | common | region | Choice | 1 | grid-failure |
| EVT-WS-17 | The Substation Fires | Infrastructure | uncommon | region | Choice | 1 | grid-failure |
| EVT-WS-18 | The Dispatch Floor | Infrastructure | uncommon | region | Choice | 1 | grid-failure |
| EVT-WS-19 | The Continental Trip | Infrastructure | rare | continent | Choice | 1 | grid-failure, crisis |
| EVT-WS-20 | The Gray River | Crisis chain | rare | Kwahari→Zerimba→Mbaza | Choice | 3 | disaster, crisis |
| EVT-WS-21 | The Hunger Corridor | Crisis chain | rare | continent (Khaldera) | Choice | 3 | famine, crisis |
| EVT-WS-22 | The Frost Divide | Disaster | uncommon | Norvela+Ostrenia+Velgrad | Choice | 1 | disaster |
| EVT-WS-23 | The Pancake Block | Disaster | common | region | Choice | 1 | disaster |
| EVT-WS-24 | The Reconstruction Boom | Recovery | common | region | Info | 1 | relief |
| EVT-WS-25 | The Clearing House | Storyline | storyline | Arlenne | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-26 | The Open Ledger | Storyline | storyline | Norvela | Info/Choice/Arc | 3 | storyline, expose |
| EVT-WS-27 | Harbor Prince | Storyline | storyline | Solmara | Info/Choice/Arc | 3 | storyline |
| EVT-WS-28 | The Pattern Room | Storyline | storyline | Kestrel Isles | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-29 | Palace of Mirrors | Storyline | storyline | Velgrad | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-30 | The Long Winter Strike | Storyline | storyline | Ostrenia | Info/Choice/Arc | 3 | storyline |
| EVT-WS-31 | The Squeeze | Storyline | Arc (Day 30) | Tirvala | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-32 | The Pass Tolls | Storyline | storyline | Drazna | Info/Choice/Arc | 3 | storyline |
| EVT-WS-33 | The Canal Audit | Storyline | storyline | Qassara | Info/Choice/Arc | 3 | storyline, expose |
| EVT-WS-34 | The Locked Archive | Storyline | storyline | Meknara | Info/Choice/Arc | 3 | storyline |
| EVT-WS-35 | The Border Flare | Storyline | storyline | Ashkara | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-36 | The Survey Teams | Storyline | storyline | Awran | Info/Choice/Arc | 3 | storyline |
| EVT-WS-37 | A Billion Ballots | Storyline | storyline | Chandara | Info/Choice/Arc | 3 | storyline |
| EVT-WS-38 | The Mirror Cracks | Storyline | storyline | Tsingara | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-39 | The Straits Rehearsal | Storyline | storyline | Maylaru | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-40 | The Protocol Scandal | Storyline | storyline | Okaru | Info/Choice/Arc | 3 | storyline, expose |
| EVT-WS-41 | The Ledger of Pits | Storyline | storyline | Kwahari | Info/Choice/Arc | 3 | storyline, expose |
| EVT-WS-42 | The Super-App | Storyline | storyline | Mbaza | Info/Choice/Arc | 3 | storyline |
| EVT-WS-43 | The Delta Charter | Storyline | storyline | Zerimba | Info/Choice/Arc | 3 | storyline |
| EVT-WS-44 | The Sun Road | Storyline | storyline | Sonhara | Info/Choice/Arc | 3 | storyline |
| EVT-WS-45 | The Quiet Referendum | Storyline | storyline | Australis | Info/Choice/Arc | 3 | storyline |
| EVT-WS-46 | The Green Tribunal | Storyline | storyline | Maruwai | Info/Choice/Arc | 3 | storyline, expose |
| EVT-WS-47 | The Peso Cycle | Storyline | storyline | Patagora | Info/Choice/Arc | 3 | storyline, crisis |
| EVT-WS-48 | Two Cities | Storyline | storyline | Corvado | Info/Choice/Arc | 3 | storyline, expose |
| EVT-WS-49 | The White Table | World-order | rare | global | Choice | 1 | world-order, summit, crisis |
| EVT-WS-50 | The Caliber Accords | World-order | rare | global | Choice | 1 | world-order, summit |
| EVT-WS-51 | The Gray Contraction | World-order | rare | global | Choice | 1 | world-order, crisis |
| EVT-WS-52 | The Feed Age | World-order | unique | global | Choice | 1 | world-order |
| EVT-WS-53 | The Charter Review | World-order | rare | global | Choice | 1 | world-order, summit |
| EVT-WS-54 | The Green Ledger Accord | World-order | rare | global | Choice | 1 | world-order, summit |
| EVT-WS-55 | The Orbis Compact | World-order | unique (Arc) | global | Choice | 1 | world-order, crisis |

> New Canon: **the Assembly of Orbis** — the standing conference of Orbis governments (rotating seat; no standing army, considerable standing grudges). It convenes EVT-WS-49/53/55 and receives The Meridian Files' observer petition in EVT-WS-53.

---

## 3. Part A — Disasters, outbreak, famine, refugees, infrastructure (EVT-WS-01…24)

TUNING: **WS-EVT-01**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-01 — The Morning Fault** |
| Category / Tags | Disaster — earthquake / `disaster`, `crisis` |
| Class / Scope / Popup | uncommon / region (Cinder Arc: Drazna, Ashkara, Okaru, Maylaru, Maruwai, Patagora) / Choice |
| Trigger | Eligible: any Cinder Arc region. Weight ×1.5 if Infrastructure <45. Severity: default roll (WS-T03). |
| Headline | "SHALLOW QUAKE FLATTENS DISTRICTS AT FIRST LIGHT" |
| Body | The fault gave way under the oldest housing stock, as faults do. Every relief agency in Orbis is booking flights; so are you. |
| Choices | WS-T04 standard A/B/C, plus **D — Rebuild to your blueprint** (requires any Infrastructure Doctrine node; 15 IP): Infrastructure +6 at +60d; Influence +4; `heat.add +1` (global, 60d). |
| Effects | WS-T03 band by rolled tier; Relief Window opens; Flashpoint if S2+. |
| Managed | Per WS-T03 row → 6 IP Windfall (ECO-T03). |
| Interactions | Stability→WSI (SIM-T15); Operations (Relief Window); Windfalls; refugee feeder (displacedFlag → EVT-WS-10/11); Infrastructure Doctrine (option D). |

TUNING: **WS-EVT-02**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-02 — The Hundred-Year Rise** |
| Category / Tags | Disaster — flood / `disaster`, `crisis` |
| Class / Scope / Popup | common / region (flood basins: Arlenne, Ostrenia, Tsingara, Chandara, Zerimba, Corvado) / Choice |
| Trigger | Eligible: any flood-basin region. Seasonality: flood row (WS-T05). Weight ×1.3 if Infrastructure <50. Severity: default roll. |
| Headline | "RIVER CRESTS FOUR METERS OVER THE HUNDRED-YEAR LINE" |
| Body | The levees were budgeted three governments ago. The water audits them tonight. |
| Choices | WS-T04 standard A/B/C. |
| Effects | WS-T03 band. If severity ≥S2 and the region carries `agrarian`: famineFlag (region, 120d — EVT-WS-09 weight ×2 there). If the region is Zerimba and post-hit Stability <20, the ZER-BONUS food shock fires per the atlas (no duplication here). Relief Window opens. |
| Managed | Per WS-T03 → 6 IP. |
| Interactions | ZER-BONUS (Granary Keystone); famine chain (EVT-WS-09); Economy tick; WSI; Resistance misery driver (06). |

TUNING: **WS-EVT-03**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-03 — Sea-Wall Season** |
| Category / Tags | Disaster — storm / `disaster` |
| Class / Scope / Popup | common / region (storm coasts: Solmara, Kestrel Isles, Maylaru, Okaru, Mbaza, Corvado, Maruwai, Australis, Chandara) / Choice |
| Trigger | Eligible: any storm-coast region. Seasonality: storm row. Severity roll override: 70/25/5. |
| Headline | "CYCLONE MAKES LANDFALL; HARBORS GO DARK" |
| Body | The storm was named on Monday and unignorable by Thursday. Ports close politely, then not at all. |
| Choices | WS-T04 standard A/B/C. |
| Effects | WS-T03 band; additionally `spread.in.mult ×0.7` and `spread.out.mult ×0.7` (region, sea routes only, 30d); if region carries `maritime` or `trade-hub`: Economy −2 extra. Relief Window opens. |
| Managed | — (not crisis-tagged). |
| Interactions | Routes/spread (ATLAS-ROUTES); Economy tick; Windfalls (Relief Window); chokepoints unaffected (gates are §6.3's job). |

TUNING: **WS-EVT-04**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-04 — The White-Sky Year** |
| Category / Tags | Disaster — drought / `disaster` |
| Class / Scope / Popup | common / region (drought belt: Awran, Sonhara, Ashkara, Meknara, Zerimba, Kwahari, Patagora, Australis, Chandara) / Info |
| Trigger | Eligible: any drought-belt region. Weight ×1.4 if WSI <50. No severity roll (slow onset). |
| Headline | "THIRD FAILED RAINY SEASON DECLARED IN {REGION}" |
| Body | The reservoirs publish their own bad news in meters. Nobody riots over a dry sky — yet. |
| Effects | `econ.monthly.add −3` (region, 120d); `stab.daily.add −0.05` (region, 120d); Public Confidence −3; famineFlag (region, 180d). If the region is in Khaldera: khalderaDroughtFlag (global, 180d — enables EVT-WS-21; EVT-WS-06 weight ×2). |
| Managed | — |
| Interactions | Famine (EVT-WS-09) and the Hunger Corridor (EVT-WS-21); Economy/Stability ticks; locusts (EVT-WS-06); WSI. |

TUNING: **WS-EVT-05**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-05 — The Ember Line** |
| Category / Tags | Disaster — wildfire / `disaster` |
| Class / Scope / Popup | uncommon / region (fire-prone: Australis, Patagora, Solmara, Norvela, Kwahari) / Choice |
| Trigger | Eligible: any fire-prone region. Seasonality: wildfire row. Severity: default roll. |
| Headline | "FIRE FRONT RUNS SIXTY KILOMETERS IN A NIGHT" |
| Body | Smoke closes the coast road and opens the donations column. Winds are forecast to argue. |
| Choices | WS-T04 standard A/B/C, plus **D — Let it burn toward the disputed districts** (0 IP; requires region Resistance ≥20): Resistance −6; Public Confidence −6. **Hidden:** 25% → Exposure +1.5 (arson whispers). |
| Effects | WS-T03 band; Relief Window opens; if the region is Maruwai or Australis: EVT-WS-54 weight ×1.25 (global, 180d — green salience). |
| Managed | — |
| Interactions | Resistance (option D, misery driver); WSI; Green Ledger Accord (EVT-WS-54); Windfalls. |

TUNING: **WS-EVT-06**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-06 — The Locust Year** |
| Category / Tags | Disaster — the Awran locust year / `disaster`, `crisis` |
| Class / Scope / Popup | rare / region (Awran; spillover Meknara + Chandara) / Choice |
| Trigger | Eligible: months Serot–Helion only. Weight ×2 if khalderaDroughtFlag active. |
| Headline | "GLASSWING SWARMS DARKEN THE OPEN RANGE" |
| Body | The glasswing locust breeds on the drought margin and votes with its appetite. The Grand Camp Assembly requests aircraft; everyone else requests prices. |
| Choices | A ◄ *Stand apart.* Band stands; second beat at full strength. B — *Aerial suppression* (18 IP): Awran Stability +3; Awran Influence +5; second-beat spillover effects ×0.5; sets reliefCredit (Awran). C — *Corner the grain contracts* (12 IP): +20 IP at +30d; Awran Resistance +4. **Hidden:** 25% → Exposure +1.5. |
| Effects | Awran: Economy −8, Stability −6, Public Confidence −4; Windfall spawn chance ×0.5 (Awran, 90d); famineFlag (Awran, 180d). |
| Second beat | **EVT-WS-06b — The Swarm Crosses** (+20d): "SWARMS CROSS INTO MEKNARA AND CHANDARA." Meknara and Chandara (Awran's land neighbors, atlas §6.1) each: Economy −4, Stability −3 (×0.5 if B). |
| Managed | Awran Stability ≥ (pre-event −4) within 90d → 6 IP. |
| Interactions | Adjacency graph; famine (EVT-WS-09); drought flags (EVT-WS-04/21); Windfalls; AWR-BONUS economy. |

> New Canon: the **glasswing locust**, the drought-following swarm species of the Awran interior.

TUNING: **WS-EVT-07**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-07 — The Breathing Mountain** |
| Category / Tags | Disaster — the Maruwai volcanic episode / `disaster`, `crisis` |
| Class / Scope / Popup | unique / region (Maruwai) / Choice |
| Trigger | Eligible: day ≥120. Weight ×1.5 if WSI <55 (a distracted world). |
| Headline | "MOUNT SERAWAI VENTS; TWIN ISLANDS ON WATCH" |
| Body | The mountain has cleared its throat twice in recorded history. Volcanologists give it one season to decide. |
| Choices | A ◄ *Monitor.* B — *Fund the evacuation openly* (15 IP): Maruwai Public Confidence +6, Stability +3; sets reliefCredit. C — *Position relief fleets through fronts* (12 IP): if eruption at beat b: Maruwai Influence +8. **Hidden:** 20% → Exposure +1.0. D — *Lease your logistics to the insurers* (10 IP): +15 IP at +30d; if eruption: Maruwai Public Confidence −3. |
| Effects | Beat 1: Maruwai Stability −2 (watch anxiety). |
| Second beat | **EVT-WS-07b — The Mountain Decides** (+15d; sub-roll 65% erupts / 35% subsides). *Erupts:* "SERAWAI ERUPTS; ASH CLOSES THE CORAL VAST LANES." Maruwai takes the S2 band (WS-T03); route A3 (Maruwai–Okaru, air) ×0 for 45d; routes S9/S10 ×0.5 for 45d; WSI −1; EVT-WS-54 weight ×1.5 (global, 360d). *Subsides:* "SERAWAI GOES BACK TO SLEEP." If B was chosen: Maruwai Public Confidence −4 (evacuation fatigue); otherwise no effect, chain ends. |
| Third beat | **EVT-WS-07c — The Green Reconstruction** (+60d; only if erupted): Maruwai Infrastructure +6. If reliefCredit: Maruwai Influence +6 and `event.weight.mult:expose ×0.9` (Maruwai, 240d). Else: exposés originating in Maruwai add +1 Exposure additional (rider on MAR-BONUS, 240d). |
| Managed | Maruwai Stability ≥ (pre-eruption −4) within 120d → 6 IP. |
| Interactions | Routes/chokepoints (A3/S9/S10); MAR-BONUS (Green Conscience amplification); EVT-WS-54; WSI; Windfalls. |

> New Canon: **Mount Serawai**, the stratovolcano of Maruwai's northern island.

TUNING: **WS-EVT-08**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-08 — The Kettle Fever** |
| Category / Tags | Outbreak — contained epidemic chain / `outbreak`, `crisis` |
| Class / Scope / Popup | unique / region (any `trade-hub`-tagged region) → max 3 regions / Choice |
| Trigger | Eligible: day ≥90. Weight ×1.3 if source-region Population ≥500M. Hard caps: fires once per run; never affects more than 3 regions total. |
| Headline | "CLUSTER OF 'KETTLE FEVER' CASES SHUTS MARKET ROWS" |
| Body | It started in the kettle markets and it is three days ahead of the ministry. The case curve is short, steep, and negotiable. |
| Choices | A ◄ *Monitor.* B — *Fund containment quietly* (12 IP): beat-b containment roll +25 pp; sets reliefCredit. C — *Sell protective stock through fronts* (10 IP): +12 IP. **Hidden:** 25% → Exposure +1.0. |
| Effects | Beat 1: source region Public Confidence −3, Stability −2. |
| Second beat | **EVT-WS-08b — The Cordon Holds, Or Not** (+14d): containment roll P = 55% (+25 if B; +10 if source Development ≥ Tier 4; −10 if source Infrastructure <50). *Contained:* proceed to c (clean variant). *Spreads:* the 2 highest-Population route partners (atlas §6.1–6.2) each take Public Confidence −3, Stability −4, Economy −4; source additionally Economy −6, Stability −6; all routes touching affected regions ×0.7 spread (both, 45d); WSI −1. |
| Third beat | **EVT-WS-08c — The Fever Breaks** (+45d after b). *Clean variant:* "SANITARY BOARD DECLARES ALL CLEAR." Source: Public Confidence +4, Stability +3; WSI +1; if B: source Influence +6. *Spread variant:* "THE FEVER BURNS OUT IN ITS THIRD CITY." All affected: Stability +3 (recovery); each affected region `pc.daily.add −0.03` (120d, institutional distrust) — except the source if B was chosen (Public Confidence +5 instead). |
| Managed | Contained at beat b → 6 IP. |
| Interactions | Routes/adjacency (spread targeting); trade-hub tag; WSI; Public Confidence tick; Windfalls (Managed). |

> New Canon: **Kettle Fever**, named for the kettle markets where it surfaced; a one-chain contained outbreak — the epidemic system of VEIL begins and ends with this event. Sequels are out of scope by design.

TUNING: **WS-EVT-09**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-09 — The Empty Bowl** |
| Category / Tags | Famine / `famine`, `crisis` |
| Class / Scope / Popup | uncommon / region / Choice |
| Trigger | Eligible: any region with (`agrarian` tag AND Economy <35) OR an active famineFlag. Weight ×2 if flagged; ×3 for Awran while EVT-WS-21's variant applies. |
| Headline | "RATION BOOKS RETURN TO {REGION}" |
| Body | The harvest arithmetic stopped working in Corun and nobody said so until now. Queues are the new public square. |
| Choices | A ◄ *Stand apart.* Stability −10, Public Confidence −8; `res.growth.add +0.08` (region, 120d); displacedFlag (120d). B — *Open a grain corridor* (20 IP): damage halved (Stability −5, Public Confidence −4, no res modifier); Influence +6; sets reliefCredit. C — *Hoard and broker* (10 IP): +18 IP at +20d; Resistance +6. **Hidden:** 30% → Exposure +2.0. |
| Effects | All variants: Economy −4. |
| Managed | Stability ≥ (pre-event −4) within 90d → 6 IP. |
| Interactions | Drought/flood/locust flags (02/04/06/21); refugees (displacedFlag → EVT-WS-10/11); Resistance growth (06); ZER-BONUS food shock (mutual exclusivity: this event will not target Zerimba within 90d of a food shock). |

TUNING: **WS-EVT-10**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-10 — The Long Column** |
| Category / Tags | Refugee — land movement / `refugee` |
| Class / Scope / Popup | common (cooldown override: 60d) / region pair (source + land neighbor per WS-T06) / Choice |
| Trigger | Eligible: any region with Stability <25 OR an active displacedFlag, that has ≥1 land neighbor (atlas §6.1). Weight ×3 if displacedFlag. |
| Headline | "COLUMNS ON THE {SOURCE}–{DESTINATION} ROAD" |
| Body | They carry documents for a country that has stopped answering. The border post has one stamp and no plan. |
| Choices | A ◄ *Stand apart.* WS-T06 baseline applies. B — *Fund reception* (12 IP): destination Stability −1 instead of −4; Influence +5 (destination) and +3 (source); sets reliefCredit (destination). C — *Harden the border* (8 IP): transfer halved; destination Stability −2 instead of −4, Public Confidence −3; source Stability −4 (pressure backs up, replaces the +2 valve); that border's route spread ×0.7 (both directions, 90d). |
| Effects | Population transfer per WS-T06 (size, friction, campFlag). |
| Managed | — |
| Interactions | Adjacency graph; Population stat (SON-BONUS precedent); Resistance (arrival friction); spread graph (option C); EVT-WS-12. |

TUNING: **WS-EVT-11**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-11 — The Open Boats** |
| Category / Tags | Refugee — sea movement / `refugee`, `crisis` |
| Class / Scope / Popup | uncommon / region pair (source + sea-route partner per WS-T06) / Choice |
| Trigger | Eligible: any region with Stability <25 OR displacedFlag, that touches ≥1 sea route (atlas §6.2). |
| Headline | "BOATS OUT OF {SOURCE} MAKE FOR {DESTINATION}" |
| Body | The manifests say fishing. The horizon says otherwise. |
| Choices | A ◄ *Stand apart.* WS-T06 baseline. B — *Fund reception* (12 IP): as EVT-WS-10 B. C — *Harden the ports* (8 IP): as EVT-WS-10 C but the route affected is the sea route used. D — *Charter the boats yourself* (10 IP): transfer doubled (cap 2.0M stands); Influence +6 (destination); sets reliefCredit (destination). **Hidden:** 20% → Exposure +1.0 (trafficking optics). |
| Effects | Population transfer per WS-T06. **Tragedy variant** (WS-T06): if every candidate route is gated at ×0 (Maylaru Straits state D, Qassara Canal state D): no transfer; source Public Confidence −5; WSI −1; headline swaps to "BOATS OUT OF {SOURCE} DO NOT ARRIVE". |
| Managed | Transfer completed without the tragedy variant AND destination Stability ≥40 at +60d → 6 IP. |
| Interactions | Chokepoint gates (ATLAS-GATE tables); routes; Population; WSI; `diaspora-web` tag (its 10% leak does NOT permit a gated transfer — people are not spread pressure). |

TUNING: **WS-EVT-12**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-12 — The Gate Camp** |
| Category / Tags | Refugee — protracted camp / `refugee` |
| Class / Scope / Popup | uncommon / region (any with active campFlag) / Choice |
| Trigger | Eligible: campFlag regions only. Weight ×1.5 if region Public Confidence <50. |
| Headline | "THE CAMP AT THE GATES GETS A SECOND WINTER" |
| Body | Temporary is a word for budgets, not for tents. The municipality has stopped publishing counts. |
| Choices | A ◄ *Stand apart.* Stability −3; `res.growth.add +0.03` (region, 120d); campFlag persists. B — *Integration compact* (15 IP): Public Confidence +5; Economy +3; Influence +5; clears campFlag. C — *Recruit among the displaced* (8 IP): `op.success.add +5` (region, 180d); clears campFlag. **Hidden:** 25% → Exposure +1.5. |
| Effects | — (all payloads in choices). |
| Managed | — |
| Interactions | EVT-WS-10/11 (flag source); Resistance growth; Operations (option C); Public Confidence tick. |

TUNING: **WS-EVT-13**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-13 — The Silt Dam** |
| Category / Tags | Disaster — dam breach / `disaster`, `crisis` |
| Class / Scope / Popup | rare / region + downstream land neighbor / Choice |
| Trigger | Eligible: flood-basin regions (WS-T05 note) with Infrastructure 30–70. Weight ×1.4 if any `disaster` event hit the region within 120d. Seasonality: flood row. Severity fixed S2. |
| Headline | "SILT DAM FAILS; VALLEY TOWNS UNDER TWO METERS" |
| Body | The inspection report exists, in triplicate, unread. Downstream, the sirens are honest for once. |
| Choices | WS-T04 standard A/B/C (anchor region), plus **D — Your engineers, your terms** (requires Infrastructure Doctrine tier ≥2; 20 IP): both affected regions Infrastructure +5 at +45d and Influence +5; `heat.add +1` (global, 60d). |
| Effects | Anchor region: S2 band. Downstream (lowest-Infrastructure land neighbor, atlas §6.1): Stability −6, Infrastructure −5, Economy −3. Relief Window opens in both. |
| Managed | Per WS-T03 S2 row (anchor region) → 6 IP. |
| Interactions | Adjacency; Infrastructure Doctrine (option D); WSI; Resistance misery driver; Windfalls. |

TUNING: **WS-EVT-14**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-14 — The Night Express** |
| Category / Tags | Disaster — rail catastrophe / `disaster` |
| Class / Scope / Popup | common / region (Infrastructure <65) / Choice |
| Trigger | Eligible: any region with Infrastructure <65. Weight ×1.3 if `econ.monthly.add` from any source is negative in the region (deferred maintenance). |
| Headline | "NIGHT EXPRESS DERAILS ON THE VIADUCT" |
| Body | Two carriages made the river. The signal box logs stop three minutes before the timestamp everyone needs. |
| Choices | A ◄ *Stand apart.* Public Confidence −4 extra (inquest anger). B — *State funeral and open inquiry* (8 IP): Public Confidence +4; Influence +3. C — *Capture the procurement inquiry* (10 IP): Influence +5; Economy +2. **Hidden:** 20% → Exposure +1.0. |
| Effects | S1 band fixed (WS-T03); Relief Window opens. |
| Managed | — |
| Interactions | Infrastructure tick; Public Confidence; Operations (window); news feed (09 inquest follow-ups). |

TUNING: **WS-EVT-15**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-15 — The Anchorage Fire** |
| Category / Tags | Disaster — port complex fire / `disaster` |
| Class / Scope / Popup | uncommon / region (`maritime` or `trade-hub`) / Choice |
| Trigger | Eligible: any region carrying `maritime` or `trade-hub`. Weight ×1.3 if Economy ≥60 (busier quays burn brighter). |
| Headline | "CONTAINER ROWS BURN AT THE ANCHORAGE" |
| Body | Insurance will argue origin for a decade. The berths will not wait that long. |
| Choices | WS-T04 standard A/B/C, plus **D — The rebuild concession** (18 IP): at +60d Infrastructure +6, `spread.out.mult ×1.2` (region, sea routes, 180d), Influence +5. |
| Effects | S1 band fixed; additionally Economy −2 extra and `spread.out.mult ×0.7` (region, sea routes, 60d). Relief Window opens. |
| Managed | — |
| Interactions | Routes (ATLAS-ROUTES sea ×0.7 base); Economy tick; `maritime` tag (its ×1.5 outgoing multiplies with these); Windfalls. |

TUNING: **WS-EVT-16**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-16 — Rolling Dark** |
| Category / Tags | Infrastructure — rolling outages / `grid-failure` |
| Class / Scope / Popup | common / region (Infrastructure ≤60) / Choice |
| Trigger | Eligible: Infrastructure ≤60. Weight × `event.weight.mult:grid-failure` (INF-E4 writes ×1.30 global). Weight ×1.5 while EVT-WS-22's rider is active in the region. |
| Headline | "FOUR-HOUR BLOCKS: THE ROLLING DARK REACHES THE CAPITAL" |
| Body | The dispatch floor calls it load management. The city calls it Tuesday, Thursday, and half of Serot. |
| Choices | A ◄ *Stand apart.* B — *Emergency turbines* (12 IP): Stability +4; Public Confidence +4; Influence +4; sets reliefCredit. C — *Buy the utility's debt* (15 IP): Influence +7; `econ.monthly.add +1` (region, 180d). **Hidden:** 20% → Exposure +1.0. |
| Effects | Economy −4; Stability −4; Public Confidence −5; `infra.monthly.add −2` (region, 60d). |
| Managed | — |
| Interactions | INF-E4 (weight); Infrastructure/Economy ticks; K_F influence-growth throttle (03 §4.1 — dark regions spread slower); EVT-WS-22. |

TUNING: **WS-EVT-17**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-17 — The Substation Fires** |
| Category / Tags | Infrastructure — sabotage arson / `grid-failure` |
| Class / Scope / Popup | uncommon / region (Resistance ≥20) / Choice |
| Trigger | Eligible: any region with Resistance ≥20. Weight × `event.weight.mult:grid-failure`; ×1.3 if a Front (Resistance ≥60) exists in the region. |
| Headline | "THREE SUBSTATIONS BURN IN ONE NIGHT" |
| Body | The accelerant was agricultural; the target list was not. Someone has a map of your quiet arrangements. |
| Choices | A ◄ *Stand apart.* B — *Harden the grid* (12 IP): Infrastructure +4; `inf.erosion.mult ×0.9` (region, 120d). C — *Attribute it to a rival cell* (10 IP): Resistance −5; Public Confidence −3. **Hidden:** 25% → Exposure +1.5. |
| Effects | Infrastructure −6; Stability −3; Intelligence Activity +5 (one-time); Flashpoint; next **Counter-Sweep** in the region within 60d gets +15% effect. |
| Managed | — |
| Interactions | Resistance networks (06); Operations (Counter-Sweep rider); INF-E4 (weight); Influence erosion (option B). |

TUNING: **WS-EVT-18**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-18 — The Dispatch Floor** |
| Category / Tags | Infrastructure — control-room strike / `grid-failure` |
| Class / Scope / Popup | uncommon / region / Choice |
| Trigger | Eligible: any region with Economy <55. Weight × `event.weight.mult:grid-failure`; ×1.5 if the region carries `civic-protest`. |
| Headline | "GRID OPERATORS WALK OFF THE DISPATCH FLOOR" |
| Body | Forty people run the switchboard of a nation, and they have done the arithmetic on that. Load shedding begins at dusk. |
| Choices | A ◄ *Stand apart.* Strike runs 45d, then Stability −4. B — *Settle* (10 IP): strike ends now; Public Confidence +4; Stability +2. C — *Seed your people into the control rooms* (12 IP): strike ends at +10d; Influence +6; `intel.daily.add −0.02` (region, 180d — you read the load data). **Hidden:** 20% → Exposure +1.0. |
| Effects | `econ.monthly.add −3` (region, while strike runs, max 45d); Public Confidence −3. |
| Managed | — |
| Interactions | Economy tick; Intelligence Activity (option C); `civic-protest` tag; INF-E4 (weight). |

TUNING: **WS-EVT-19**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-19 — The Continental Trip** |
| Category / Tags | Infrastructure — cascade blackout / `grid-failure`, `crisis` |
| Class / Scope / Popup | rare / continent / Choice |
| Trigger | Eligible: draw a region with Infrastructure ≥60; the event scopes to its whole continent. Weight × `event.weight.mult:grid-failure` (so INF-E4 makes your own interconnect the likelier culprit). |
| Headline | "ONE RELAY, ONE CONTINENT: THE LIGHTS GO OUT TOGETHER" |
| Body | A single frequency excursion walked across twelve borders in ninety seconds. Restoring it will be slower and more political. |
| Choices | A ◄ *Stand apart.* B — *Relight the grid* (30 IP): Influence +5 in every region on the continent; sets reliefCredit (all of them); WSI +1. C — *Keep a corridor dark* (requires Intelligence Doctrine tier ≥2; 15 IP): `intel.daily.add −0.05` (continent, 60d). **Hidden:** 30% → Exposure +2.0. |
| Effects | Every region on the continent: Stability −5, Economy −4, Public Confidence −3; `op.success.add +5` (continent, 14d — counter-intelligence is blind); Windfall spawn chance ×0 (continent, 14d). If INF-E4 is owned: **Hidden** 20% → Exposure +1.0 ("whose interconnect was it?"). |
| Managed | ≥ half the continent's regions back to Stability ≥ (pre-event −2) within 60d → 6 IP. |
| Interactions | INF-E4 (weight and suspicion); Operations (blind window); Windfalls; WSI; Intelligence Activity. |

TUNING: **WS-EVT-20**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-20 — The Gray River** |
| Category / Tags | Crisis chain — mine tailings / `disaster`, `crisis` |
| Class / Scope / Popup | rare / Kwahari → Zerimba → Mbaza (atlas borders 26, 25) / Choice |
| Trigger | Eligible: Kwahari Economy ≥45 OR Concession stacks ≥2 (KWA-BONUS). Weight ×1.3 if stacks ≥3. |
| Headline | "TAILINGS DAM FAILS ABOVE THE ZERIM HEADWATERS" |
| Body | The slurry pond was licensed for half its contents. The river now holds the other half. |
| Choices | A ◄ *Stand apart.* B — *Booms and payouts* (15 IP): beat-b plume effects ×0.5; Kwahari Public Confidence +5; sets reliefCredit (Kwahari, Zerimba). C — *Seal the assay reports* (10 IP): **Hidden:** 30% → Exposure +2.0; if the roll misses, beat-c grievance lands on the state instead: Zerimba Resistance −3. |
| Effects | Beat 1 — Kwahari: Stability −8, Infrastructure −6, Public Confidence −5; Flashpoint. |
| Second beat | **EVT-WS-20b — The Plume** (+10d): "GRAY WATER CROSSES THE ZERIMBA LINE." Zerimba: Economy −5, Stability −4, Public Confidence −3 (all ×0.5 if B). |
| Third beat | **EVT-WS-20c — The Delta Bill** (+40d): if B: "BASIN COMPACT SIGNED AT THE PITHEADS" — Influence +5 in Kwahari and Zerimba; `inf.growth.mult ×1.10` (both, 180d). If A: Mbaza Economy −3 (fisheries); `res.growth.add +0.05` (Zerimba, 180d); EVT-WS-41 weight ×1.5 if not yet fired. If C and exposed: Exposure already applied; Kwahari Public Confidence −6 additional. |
| Managed | B chosen AND Zerimba Stability ≥ (pre-plume −4) at +60d → 6 IP. |
| Interactions | KWA-BONUS Concession stacks; adjacency (Kwahari–Zerimba, Zerimba–Mbaza); EVT-WS-41 (The Ledger of Pits); Resistance growth; Windfalls. |

> New Canon: the **Zerim River**, the trunk river of the Zerimba basin, rising in the Kwahari highlands and reaching the sea on the Mbaza coast.

TUNING: **WS-EVT-21**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-21 — The Hunger Corridor** |
| Category / Tags | Crisis chain — continental drought arc / `famine`, `crisis` |
| Class / Scope / Popup | rare / continent (Khaldera; Qassara imports and is exempt from the band) / Choice at beat b |
| Trigger | Eligible: khalderaDroughtFlag active (set by EVT-WS-04 in a Khaldera region). |
| Headline | "RAINS FAIL ACROSS THE DESERT BELT" |
| Body | Awran, Ashkara, and Meknara share one sky and it has stopped delivering. Qassara, as usual, has a contract for that. |
| Effects | Beat 1 (Info) — Awran, Ashkara, Meknara each: Economy −3; Awran additionally `econ.monthly.add −2` (90d). |
| Second beat | **EVT-WS-21b — The Price Spiral** (+30d, Choice): "GRAIN FORWARDS TRIPLE ON THE QASSARA EXCHANGE." Awran, Ashkara, Meknara each: Stability −3. A ◄ *Stand apart.* B — *The grain lift* (30 IP): Influence +4 in Qassara, Meknara, Ashkara, Awran; WSI +1; sets reliefCredit (Awran). C — *Corner the forward contracts* (15 IP): +25 IP at +30d; Resistance +4 in Awran and Ashkara. **Hidden:** 30% → Exposure +1.5. |
| Third beat | **EVT-WS-21c — The Corridor Settles** (+60d after b): if B: "THE LIFT HOLDS; NOBODY STARVES ON CAMERA" — `inf.growth.mult ×1.15` (all four Khaldera regions, 240d). If A or C: famine bites — famineFlag (Awran; EVT-WS-09 weight ×3 there, 120d); refugee column Awran→Meknara: 0.4M Population transfer with WS-T06 friction; WSI −2. |
| Managed | B chosen AND WSI not lower at +60d than at beat b → 6 IP. |
| Interactions | EVT-WS-04 (flag), EVT-WS-09 (famine), WS-T06 transfers, WSI/K_chaos, MEK/ASH/AWR regional systems. |

TUNING: **WS-EVT-22**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-22 — The Frost Divide** |
| Category / Tags | Disaster — polar cold snap / `disaster` |
| Class / Scope / Popup | uncommon / multi-region (Norvela, Ostrenia, Velgrad) / Choice |
| Trigger | Eligible: months Frost–Ender only (WS-T05). Weight ×1.4 if any of the three has Economy <50. |
| Headline | "BOREAL REACH AIRMASS SETTLES OVER THREE CAPITALS" |
| Body | Heating demand has opinions about foreign policy. Velgrad's pipeline valves are suddenly the warmest rooms in Zarova. |
| Choices | A ◄ *Stand apart.* B — *Broker winter fuel through your shells* (15 IP): Influence +4 in Ostrenia and Tirvala; `heat.add +1` (global, 60d). C — *Squeeze the valves* (requires Velgrad Influence ≥40; 0 IP): Ostrenia and Tirvala Stability −4; Velgrad Influence +5. **Hidden:** 25% → Exposure +1.5. |
| Effects | Norvela, Ostrenia, Velgrad each: Economy −2; `event.weight.mult:grid-failure ×1.5` (each, 60d); Ostrenia and Tirvala: Public Confidence −2 (price fear along the Velgrad supply lines — borders 6 and 7). |
| Managed | — |
| Interactions | Grid family (16–18 weights); adjacency (Velgrad–Ostrenia, Velgrad–Tirvala); Economy tick; Exposure. |

TUNING: **WS-EVT-23**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-23 — The Pancake Block** |
| Category / Tags | Disaster — structural collapse / `disaster` |
| Class / Scope / Popup | common / region (Population ≥300M or `youth-bulge`) / Choice |
| Trigger | Eligible: Population ≥300M OR `youth-bulge` tag. Weight ×1.2 if Infrastructure <50. |
| Headline | "TOWER BLOCK PANCAKES IN THE MORNING RUSH" |
| Body | The permits were signed by a man whose stamp outlived his conscience. The neighborhood is digging with its hands. |
| Choices | A ◄ *Stand apart.* Resistance +3. B — *Prosecute the builders* (8 IP): Public Confidence +6; Economy −2; Influence +3. C — *Quiet settlement with the syndics* (10 IP): Influence +5. **Hidden:** 25% → Exposure +1.0. |
| Effects | S1 band fixed, with Public Confidence override −6 (graft exposed); Relief Window opens. |
| Managed | — |
| Interactions | Public Confidence tick; Resistance (option A); `youth-bulge` tag (its Resistance growth +25% compounds); news feed (09). |

TUNING: **WS-EVT-24**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-24 — The Reconstruction Boom** |
| Category / Tags | Recovery / `relief` |
| Class / Scope / Popup | common / region / Info |
| Trigger | Eligible: any region whose Relief Window expired within the trailing 30d AND whose Stability ≥ (pre-disaster value −2). Weight ×1.5 if reliefCredit was set there. |
| Headline | "CRANES OUTNUMBER FLAGS IN {REGION}" |
| Body | Catastrophe is the only client that never haggles. The rebuild contracts read like a census of friendships. |
| Effects | Economy +6; Infrastructure +4; Public Confidence +4; `econ.monthly.add +2` (region, 120d); spawn 1 timed Windfall (region). If reliefCredit: Influence +4 and +6 IP (the Samarin Fund seats your front on its board). |
| Managed | — |
| Interactions | Disasters (window/credit plumbing); Windfalls (ECO-T03); IP economy (04); Economy/Infrastructure ticks. |

> New Canon: **the Samarin Fund** — Orbis's largest private relief consortium; it remembers who showed up early, which is the entire point of showing up early.

---

## 4. Part B — Regional storyline chains (EVT-WS-25…48)

Each entry stocks the same-named storyline hook from `02-world-atlas.md` §4. Atlas effect numbers are repeated verbatim; triggers, beat offsets, headlines, and **Lasting** riders are decided here (New Canon, per WS-T07). Beat 1 = Info (setup), beat 2 = Choice (escalation), beat 3 = Arc (resolution + lasting regional modifier). Options that launch Operations are free launches: they occupy 1 Operative at the op's base risk and duration; their failures add Exposure per canon §3.5 unless a different figure is stated.

### Vespria

TUNING: **WS-EVT-25**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-25 — The Clearing House** (Arlenne) |
| Category / Tags | Storyline / `storyline`, `crisis` |
| Trigger | Eligible: Arlenne Influence ≥40 AND ≥1 Operation completed in Arlenne this run. |
| Beat 1 | "GRAND INQUIRY EMPANELED OVER CLEARING ANOMALIES" — a mid-tier bank flags your shell transfers to Judge Moss. Effects: **Grand Inquiry** modifier — Exposure +1.0 per 30d while it runs (max 240d). |
| Beat 2 (+21d) | "SUBPOENAS CROSS TWO BORDERS" — subpoenas cascade into your two highest-Influence regions outside Arlenne (each: Intelligence Activity +3, modifier 60d); Arlenne Intelligence Activity +5. Choices: A ◄ *Let it run.* B — *Leverage Dossier on the bank's chair* (free launch, High risk; failure costs +6 Exposure per the atlas). C — *Buy the bank* (**Financial Injection** at ×2 current IP cost). |
| Beat 3 (on op resolution, else +90d) | "THE INQUIRY RULES." Variants — A (ran to completion): +6 Exposure; Arlenne Intelligence Activity +10. **Lasting:** *Precedent Set* — `inf.growth.mult ×0.90` (Arlenne, 360d). B success: inquiry dies. **Lasting:** *A Friend at the Window* — `exposure.region.mult ×0.85` (Arlenne, PERMANENT). B failure: +6 Exposure; A's completion effects apply at +60d. **Lasting:** *Marked Ledgers* — `heat.add +1` (global, 180d). C: inquiry redirected; Arlenne Influence +5. **Lasting:** *House Bank* — `windfall.ip.mult ×1.15` (Arlenne, PERMANENT). |
| Interactions | Exposure pipeline (03 §6.1); Operations (B/C launches); ARL-BONUS (Clearing Rooms threshold shares the Influence-40 gate); Intelligence Activity; Windfalls (C rider). |

TUNING: **WS-EVT-26**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-26 — The Open Ledger** (Norvela) |
| Category / Tags | Storyline / `storyline`, `expose` |
| Trigger | Eligible: Norvela Influence ≥15. |
| Beat 1 | "REALTIME LOBBY REGISTER FLAGS UNKNOWN SPONSOR" — one of your fronts appears in the live lobbying dataset with a 60-day review timer. Effects: none yet (the timer is the threat). |
| Beat 2 (+20d) | "VORN MATCHES THE PATTERN" — Espen Vorn pattern-matches the front against foreign registries; Norvela Intelligence Activity +5 (modifier, 60d). Choices: A ◄ *Do nothing.* B — **Extraction** (free launch, High risk). C — **Disinformation** (free launch, Medium risk). |
| Beat 3 (on op resolution, else +40d) | "THE REGISTER CLOSES ITS CASE." Variants — A: exposé fires (*counts as exposé*): +4 Exposure; Norvela Resistance +10. **Lasting:** *Glass Verdict* — `event.weight.mult:expose ×1.25` (Norvela, 360d). B success: asset saved, front burns; Norvela Influence −10. **Lasting:** *Cold Files* — `intel.daily.add −0.03` (Norvela, 180d). B failure: Exposure +3.0; Norvela Influence −10; Cohesion −3. C success: dataset "corrupted"; Norvela Public Confidence −8; +2 Exposure. **Lasting:** *Doubt in the Registry* — `pc.daily.add −0.05` (Norvela, 180d). C failure: +2 Exposure, then A's exposé at +10d. |
| Interactions | Exposure/exposé aftermath (RES-T02); Operations; NOR-BONUS (Glass Charter transparency); Cohesion; `press-freedom`-style dynamics via the Glass Verdict rider. |

TUNING: **WS-EVT-27**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-27 — Harbor Prince** (Solmara) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: Solmara Influence ≥25. |
| Beat 1 | "DOCK UNIONS' PRINCE NAMES HIS PRICE" — Salvo Marchen offers the dock unions' loyalty for a price and a seat. Effects: none yet. |
| Beat 2 (+15d) | "ROLLING STRIKES SHUT THE SOUTH QUAYS" — a rival patron outbids; rolling strikes cost Solmara −1 Economy/month (modifier while unresolved, max 90d) and spawn a Flashpoint at the port. Choices: A ◄ *Refuse.* B — *Pay* (30 IP). C — *Leverage Dossier on Marchen* (free launch, High risk). |
| Beat 3 (on op resolution, else +90d) | "THE HARBOR CHOOSES A PATRON." Variants — A: strikes run 90 days; opposition consolidates: Resistance +8. **Lasting:** *The Prince's Grudge* — `inf.growth.mult ×0.90` (Solmara, 180d). B: Influence +12; strikes end. **Lasting:** *Dock Loyalties* — `inf.growth.add +0.02` (Solmara, PERMANENT). C success: unions decapitated — Stability −5, Resistance +5, threat gone. **Lasting:** *Quiet Piers* — `intel.daily.add −0.02` (Solmara, 180d). C failure: op Exposure per canon; A's variant applies. |
| Interactions | SOL-BONUS (Patronage Ladder); Economy tick; Resistance; Operations; Flashpoints. |

TUNING: **WS-EVT-28**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-28 — The Pattern Room** (Kestrel Isles) |
| Category / Tags | Storyline / `storyline`, `crisis` |
| Trigger | Eligible: ≥5 Operations resolved this run AND Kestrel Isles Intelligence Activity ≥80. |
| Beat 1 | "SIGNALS COLLEGE FLAGS ROUTE ANOMALIES" — Dame Ferrers's analysts correlate route traffic with your operations. Effects: mole hunt opens — Cohesion −3; `intel.daily.add +0.067` (Kestrel Isles, while the hunt runs; ≈ +2/month per the atlas). |
| Beat 2 (+20d) | "A MOLE HUNT BEGINS ON THE ISLES" — the hunt brushes your network. Choices: A ◄ *Freeze all Vespria ops for 120d* (ops targeting Vespria disabled; the pattern decays on its own). B — *Sweep them first* (marker: two successful **Counter-Sweep** ops in Kestrel Isles before +90d end the hunt; launches are paid normally). C — *Feed a false defector* (**Disinformation**, 20 IP + free launch, Medium risk). |
| Beat 3 (on condition, else +120d) | "THE PATTERN ROOM FILES ITS FINDING." Variants — A (decay): hunt ends at +120d; Kestrel Isles Intelligence Activity −4. **Lasting:** none beyond the freeze already paid. B (two sweeps landed): hunt ends. **Lasting:** *Swept Halls* — `op.success.add +5` (Kestrel Isles, PERMANENT). C success: Kestrel Isles Intelligence Activity −8. **Lasting:** *The Fed Defector* — `exposure.region.mult ×0.85` (Kestrel Isles, 360d). C failure: +5 Exposure; hunt continues to +120d as A. |
| Interactions | KES-BONUS (Signals College); Kestrel Air Hub screening state (ATLAS-GATE-KESTREL — ending the hunt helps exit state C); Cohesion; Operations; Exposure. |

### Zarova

TUNING: **WS-EVT-29**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-29 — Palace of Mirrors** (Velgrad) |
| Category / Tags | Storyline / `storyline`, `crisis` |
| Trigger | Eligible: day ≥360; fires immediately (Arc-style, replacing the weighted draw) if 07's Velgrad Succession Window opens first. |
| Beat 1 | "PREMIER VOLKUN MISSES THE PARADE" — Volkun's health falters; Kassian and the security chief circle. Effects: Velgrad Intelligence Activity +10 (modifier, 120d — every service in Orbis leans in). |
| Beat 2 (+15d) | "TWO COURTS FORM IN VELGRAD" — a Succession Window opens (07); both factions solicit foreign backing. Choices: A ◄ *Stall both* — Stability −15; Resistance +10; Windfall spawn ×2 in Velgrad (90d). B — *Back Kassian* (20 IP + free Medium-risk launch). C — *Back the security chief* (20 IP). |
| Beat 3 (+30d) | "THE PALACE DOORS OPEN." Variants — B success: Influence +20; Intelligence Activity −10. **Lasting:** *Court Access* — `inf.growth.mult ×1.15` (Velgrad, PERMANENT). B failure: your clients purged — Influence −8; Exposure +2.0. **Lasting:** *Mirrored Halls* — `intel.daily.add +0.05` (Velgrad, 180d). C: Stability +10; `state-media` hardens (Media Doctrine −25% here becomes −40% for 360d). **Lasting:** the hardening itself, plus *Securocrat Debt* — `op.success.add +5` (Velgrad, 360d). A: effects above stand. **Lasting:** *Interregnum* — Court Ledger resets (VEL-BONUS) and `res.growth.mult ×1.15` (Velgrad, 180d). |
| Interactions | 07 succession rules; VEL-BONUS (Palace Doors / Court Ledger); Windfalls; `state-media` tag; Media Doctrine. |

TUNING: **WS-EVT-30**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-30 — The Long Winter Strike** (Ostrenia) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: month Frost or Ender AND (Wage Strikes start event active OR Ostrenia Economy <45). |
| Beat 1 | "OREN CUTS WAGES ACROSS THE SMELTER TOWNS" — Vilk's paper goes daily. Effects: Ostrenia Stability −3; strike modifier `econ.monthly.add −2` (Ostrenia, while unresolved, max 90d). |
| Beat 2 (+14d) | "STRIKES SPREAD ALONG THE FREIGHT LINES" — 2 Flashpoints (Ostrenia); if The Meridian Files is active: +1 Exposure (Vilk's coverage feeds it). Choices: A ◄ *Let Oren's crackdown proceed* (0 IP): Stability +5 for 60d, then Resistance +12 at +60d. B — *Settle it* (**Financial Injection** framing, 25 IP): Public Confidence +8; strikes end. C — *Covertly fund the strikers* (10 IP): Influence +10; Resistance −5; +2 Exposure. |
| Beat 3 (+30d) | "THE LONG WINTER ENDS." Variants — A: crackdown aftermath as scheduled. **Lasting:** *Brine in the Wound* — `res.growth.mult ×1.15` (Ostrenia, 240d). B: **Lasting:** *The Settlement Board* — `stab.daily.add +0.03` (Ostrenia, 240d). C: **Lasting:** *Union Debt* — `inf.growth.add +0.03` (Ostrenia, 240d) and `event.weight.mult:expose ×1.2` (Ostrenia, 240d — Vilk's paper grew). |
| Interactions | ATLAS-START-EVENTS (Wage Strikes); The Meridian Files; OST-BONUS (Rust Dividend); Resistance; Exposure. |

TUNING: **WS-EVT-31**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-31 — The Squeeze** (Tirvala) |
| Category / Tags | Storyline — Arc / `storyline`, `crisis` |
| Trigger | Arc: fires Day 30, once (ahead of Tirvala's Day 60 first election). |
| Beat 1 | "TIRVALA ASKED TO CHOOSE ITS MAP" — Velgrad demands a security pact; Vespria dangles market access; the Day 60 election becomes a referendum on which map to join. Effects: Tirvala Intelligence Activity +10 (modifier, 120d); Kraste's vigils drop a Flashpoint. |
| Beat 2 (Day 40) | "VIGILS AND VISITORS IN THE CAPITAL." Choices: A ◄ *Stand back* — the election resolves per 07; atlas outcome applies by winner. B — *Election Levers for the neutral bloc* (free launch, Medium risk). C — *Hold markers on both giants' blocs* (15 IP): whichever bloc wins, you are owed. |
| Beat 3 (Day 60, rides the election report) | "THE BUFFER PICKS A SIDE." Variants — B success: Influence +12; both giants back off: Intelligence Activity −10. **Lasting:** *Neutral Ground* — `inf.growth.mult ×1.10` (Tirvala, 360d). Velgrad-aligned bloc wins (via 07, or B failure): elections suspend for 720 days; `state-media` tag added. **Lasting:** the tag, plus Intelligence Activity +5. Vespria-aligned bloc wins: `press-freedom` tag added (exposé chance +30% here thereafter). **Lasting:** the tag, plus Public Confidence +5. C (any winner): Influence +6; `op.cost.mult ×0.85` (Tirvala, 360d). **Hidden:** 25% → Exposure +1.5 (both ledgers surface). |
| Interactions | 07 election pipeline (report rider); TIR-BONUS (Buffer Dynamics gravity); ATLAS-TAGS (adds `state-media` or `press-freedom` per the atlas rule); Operations. |

TUNING: **WS-EVT-32**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-32 — The Pass Tolls** (Drazna) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: Corridor Load ≥2 (DRA-BONUS) OR Drazna Influence ≥10. |
| Beat 1 | "HIGH PASS TOLLS TRIPLE OVERNIGHT" — Malota's clan triples tolls; freight backs up on both sides of the mountains. Effects: all land routes touching Drazna ×0.7 spread (both, 60d); Velgrad, Tirvala, Ashkara, Awran each `econ.monthly.add −1` (60d). |
| Beat 2 (+15d) | "SKIRMISH ON THE ASHKARA LINE" — Ashkara threatens to close the border; clan skirmishes: Drazna Stability −8; 2 Flashpoints at the passes. Choices: A ◄ *Let the passes burn* — toll effects run their full 60d. B — *Buy Malota* (20 IP): Gray Corridor spread becomes ×3 for 180 days; toll effects end. C — *Counter-Sweep the passes* (free launch, Medium risk): success — corridor suspended 90 days, Intelligence Activity −10, toll effects end. D — *Broker a clan council through Speaker Gjerak* (10 IP): Influence +8; Stability +6; toll effects end. |
| Beat 3 (on op resolution, else +45d) | "THE PASSES SETTLE." Lasting per variant — A: *Feud Lines* — `res.growth.add +0.03` (Drazna, 180d). B: *Malota's Markers* — `heat.add +1` (global, 90d). C success: *Swept Passes* — ops staged from Drazna get −5 pp additional risk (180d; stacks with DRA-BONUS staging). C failure: op Exposure per canon; A's lasting applies. D: *Council of Passes* — `stab.daily.add +0.02` (Drazna, PERMANENT). |
| Interactions | DRA-BONUS (Gray Corridor, Corridor Load, staging); adjacency spread; ASH border systems; Operations. |

### Khaldera

TUNING: **WS-EVT-33**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-33 — The Canal Audit** (Qassara) |
| Category / Tags | Storyline / `storyline`, `expose` |
| Trigger | Eligible: Qassara Influence ≥60 held for 60 consecutive days (Sovereign Ledger active, canal state B). |
| Beat 1 | "CONSORTIUM DEMANDS CANAL TOLL AUDIT" — some of those tolls have been routing to you. Effects: audit opens; if Exposure ≥40, The Meridian Files attaches a reporting team — +1 Exposure per 30d while the audit runs (max 180d); if Exposure ≥80, Commission Aletheia cites the audit in its charter (flag for the 06/RS reckoning arc). |
| Beat 2 (+20d) | "AUDITORS ARRIVE WITH A PRESS POOL." Choices: A ◄ *Open the books* — Public Confidence +10; Sovereign Ledger yield −25% for 360d. B — **Disinformation** against the auditors (free launch, Medium risk; failure +2 Exposure). C — **Leverage Dossier** on the lead auditor (free launch, High risk; failure +4 Exposure). |
| Beat 3 (on op resolution, else +40d) | "THE AUDIT CONCLUDES." Variants — A: **Lasting:** *Clean Ledger* — `exposure.region.mult ×0.80` (Qassara, 360d). B success: audit collapses. **Lasting:** *Muddied Water* — `event.weight.mult:expose ×0.8` (Qassara, 240d). B failure: +2 Exposure; audit completes: Sovereign Ledger suspended 180d. C success: audit ends quietly. **Lasting:** *The Auditor's Shadow* — `intel.daily.add −0.03` (Qassara, 240d). C failure: +4 Exposure; Sovereign Ledger suspended 180d. |
| Interactions | QAS-BONUS (Sovereign Ledger); ATLAS-GATE-QASSARA state B; The Meridian Files / Commission Aletheia; Exposure; Operations. |

TUNING: **WS-EVT-34**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-34 — The Locked Archive** (Meknara) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: Meknara Influence ≥20 OR any Culture Doctrine node owned. |
| Beat 1 | "PRE-IMPERIAL FILES SURFACE IN MEKNARA" — archivists find records naming a predecessor organization uncomfortably like yours. Effects: Meknara Intelligence Activity +3. |
| Beat 2 (+20d) | "CURATORIUM SCHEDULES A PUBLICATION VOTE" — Selin Marwa campaigns for full release; the colleges split. Choices: A ◄ *Let the vote run* — sub-roll at beat 3: 60% publish / 40% seal. B — *Endow the archive wing* (30 IP): files sealed; Influence +10; `scholarly` Doctrine bonus rises to +40% for 360d. C — *Steal the files* (free launch, High risk; failure +5 Exposure). |
| Beat 3 (+30d) | "THE ARCHIVE SPEAKS OR SLEEPS." Variants — A-publish: +3 Exposure; Meknara Public Confidence −10. **Lasting:** *Softened Ground* — `inf.growth.mult ×1.10` (Meknara, 240d — the atlas's "softening later entry"). A-seal: no effect; chain ends. B: **Lasting:** the +40% `scholarly` rider (360d) plus *Patron of the Stacks* — `pc.daily.add +0.02` (Meknara, 180d). C success: threat removed. **Lasting:** *Gap in the Catalog* — `event.weight.mult:expose ×0.9` (Meknara, 360d). C failure: +5 Exposure; A's sub-roll runs anyway. |
| Interactions | MEK-BONUS (Voice of the Archives / Curatorium); Culture & Research Doctrines (`scholarly`); Exposure; Public Confidence. |

TUNING: **WS-EVT-35**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-35 — The Border Flare** (Ashkara) |
| Category / Tags | Storyline / `storyline`, `crisis` |
| Trigger | Eligible: Border Standoff active AND (Ashkara Stability <50 OR ≥1 ASH-BONUS Border Flare was accepted at Stability −5). |
| Beat 1 | "CONSCRIPT FUNERALS BECOME RALLIES" — a patrol clash on the Drazna line kills conscripts. Effects: Ashkara Stability −4; Public Confidence −3. |
| Beat 2 (+10d) | "MARSHAL DEREM MOBILIZES THE RESERVES" — conscription riots: Stability −10; Ayla Vezir's dispatches go global: +1 Exposure if The Meridian Files is active. Choices: A ◄ *Ignore it* — 25% chance the next Ashkara election is annulled (junta interregnum, per the atlas rule). B — *Feed de-escalating intelligence to the general staff* (10 IP): Influence +8 (the officer corps). C — *Stoke the crisis* (10 IP): Drazna Stability −10; Windfall spawn ×2 in Ashkara (90d). **Hidden:** 25% → Exposure +1.5. |
| Beat 3 (+30d) | "THE FLARE BURNS OUT." Variants — B: **Lasting:** *The Staff Channel* — `op.success.add +5` (Ashkara, PERMANENT); ASH-BONUS flare defusal cost drops 15 → 10 IP (PERMANENT). C: **Lasting:** *Ash on the Wind* — `res.growth.add +0.04` (Drazna, 180d); WSI −1. A with annulment: junta interregnum — elections suspended 540d; Stability +5 now; Public Confidence −10. **Lasting:** `res.growth.mult ×1.2` (Ashkara, 360d). A without annulment: Public Confidence −3; no lasting modifier. |
| Interactions | ASH-BONUS (Garrison Compact, flare cycle, annulment rule); adjacency (Drazna); The Meridian Files; Windfalls; elections (07). |

TUNING: **WS-EVT-36**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-36 — The Survey Teams** (Awran) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: day ≥360 (Resource Rush expired) OR Awran Economy ≥40. |
| Beat 1 | "SABLE ORE CONFIRMED AT CONTINENTAL SCALE" — Erden Tal starts an auction with no rules. Effects: Windfall spawn ×1.5 (Awran, 60d). |
| Beat 2 (+15d) | "THE SCRAMBLE FOR THE OPEN RANGE" — concession scramble: Intelligence Activity +10 (modifier, 120d); two councils threaten to secede from the Assembly (Flashpoint). Choices: A ◄ *Feed the scramble* — Economy +10; Stability −10; Windfall spawn ×2 (Awran, 360d). B — *Buy the master survey* (25 IP): all future **Financial Injection** ops in Awran +50% effect (PERMANENT). C — *Back the councils' veto* — Influence growth −25% here for 360d; Stability +10. |
| Beat 3 (+30d) | "THE RANGE IS SPOKEN FOR." Lasting per variant — A: *Claim-Stake Anarchy* — `res.growth.add +0.05` (Awran, 240d). B: the FI rider (atlas, PERMANENT) plus *Mapmaker's Advantage* — `inf.growth.add +0.02` (Awran, PERMANENT). C: *The Assembly's Gratitude* — Public Confidence +8; `stab.daily.add +0.02` (Awran, 360d). |
| Interactions | AWR-BONUS (Open Range promotion); Windfalls; Operations (Financial Injection); Grand Camp Assembly politics (07); sable ore canon (atlas). |

### Suvarna

TUNING: **WS-EVT-37**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-37 — A Billion Ballots** (Chandara) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: `nextElectionDay(Chandara)` within 90d (07 hook). |
| Beat 1 | "CHAL ENTERS POLITICS; EVERY BLOC RECOUNTS" — Rukmini Chal declares, scrambling every bloc's arithmetic. Effects: each **Media Blitz** you run in Chandara has +25% effect but adds +10% exposé chance (60d, per the atlas). |
| Beat 2 (+30d) | "A MEDIA WAR ACROSS THE STATES." Choices: A ◄ *Watch the arithmetic* — election resolves per 07. B — *Back Chal* (20 IP + free **Election Levers** launch): success — Influence +15; exposé chance +20% for 180d. C — *Back Devar's machine* (15 IP): Influence +8, low risk. D — *Engineer a hung parliament* (25 IP): Stability −8; all op IP costs in Chandara −20% for 360d (both sides court you). |
| Beat 3 (election day; rides the report) | "A BILLION BALLOTS COUNTED." Lasting per variant — B success: *The Outsider's Court* — `election.swing.add +5` (Chandara, next cycle) plus the exposé rider. B failure: op Exposure per canon; Influence −4. C: *Machine Dues* — `inf.growth.mult ×1.10` (Chandara, 360d). D: *Hung House* — the op-cost rider (atlas) plus `stab.daily.add −0.02` (Chandara, 360d). A: no lasting modifier beyond the 07 outcome. |
| Interactions | 07 (three-outcome Chandara rule, hooks); CHA-BONUS (The Unbossable / Mosaic); Media Doctrine and exposé chances; Operations. |

TUNING: **WS-EVT-38**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-38 — The Mirror Cracks** (Tsingara) |
| Category / Tags | Storyline / `storyline`, `crisis` |
| Trigger | Eligible: Tsingara Influence ≥30 (the Mirror Trace has something to study). |
| Beat 1 | "A WATCHER WATCHES BACK" — Minister Qiao's apparatus detects your infiltration and, instead of reporting it, studies it. Effects: Tsingara Intelligence Activity +5. |
| Beat 2 (+20d) | "AN OFFER ARRIVES BY DEAD DROP" — mutual non-exposure, data for data; the Party Congress approaches and Qiao needs a win. Choices: A ◄ *Ignore him* — Qiao must report something: Tsingara Influence −5; Intelligence Activity +8 (modifier, 120d). B — *Accept the pact* — Mirror Trace suspended while the pact holds; **tripwire:** if Exposure later reaches ≥80, Qiao defects to Commission Aletheia (+8 Exposure, once). C — *Refuse and burn assets* — **Extraction** chain (free launch, High risk); Tsingara Influence −15. D — *Expose Qiao to the Chairman* (15 IP): sub-roll 60% success. |
| Beat 3 (+30d) | "THE MIRROR SETTLES." Lasting per variant — B: *The Standing Pact* — `intel.daily.add −0.05` (Tsingara, while pact holds) plus the Exposure-80 tripwire (PERMANENT flag). C: *Clean Slate* — `heat.add −1` (global, 180d). D success: Intelligence Activity −20. **Lasting:** *A Vacancy in the Ministry* — `op.success.add +5` (Tsingara, 360d). D failure: +5 Exposure. A: *Filed Under Watch* — `intel.daily.add +0.03` (Tsingara, 240d). |
| Interactions | TSI-BONUS (Mirror Protocol / Standing); Commission Aletheia (tripwire); Party Congress cadence (07); Operations (Extraction); Exposure. |

TUNING: **WS-EVT-39**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-39 — The Straits Rehearsal** (Maylaru) |
| Category / Tags | Storyline / `storyline`, `crisis` |
| Trigger | Eligible: WSI <55 AND day ≥300. |
| Beat 1 | "EXERCISES ANNOUNCED AT THE STRAITS MOUTH" — Tsingara stages naval exercises; insurance rates triple overnight. Effects: Maylaru Economy −3; WSI −1. |
| Beat 2 (+10d) | "THE STRAITS CLOSE FOR MANEUVERS" — Maylaru Straits gate forced to state D (ATLAS-GATE-MAYLARU) for the duration; island blocs split; 2 Flashpoints at the major ports. Choices: A ◄ *Let it ride* — gate stays closed 90 days; all Suvarna sea-route spread frozen. B — *Broker a de-escalation summit* (requires Diplomacy Doctrine tier ≥2; 15 IP): Influence +12 in both Maylaru and Tsingara; gate reopens at beat 3. C — *Stage a false-flag incident* (free launch, High risk): success — Maylaru rallies to your proxies: Influence +15; failure — +6 Exposure. |
| Beat 3 (+20d, or on op resolution) | "THE FLEETS STAND DOWN." Lasting per variant — A: *Rehearsed Blockade* — `res.growth.add +0.03` (Maylaru, 180d); the gate-D economy drain (Maylaru, Okaru, Australis −2 Economy/month) runs per the gate table while closed. B: *The Narrow Peace* — WSI +2; `inf.growth.mult ×1.10` (Maylaru, 360d). C success: *Rallied Islands* — `res.decay.add +0.03` (Maylaru, 240d). C failure: gate stays D for the full 90 days; A's lasting applies. |
| Interactions | ATLAS-GATE-MAYLARU (state D forcing); MAY-BONUS (Straits Warden); Diplomacy Doctrine (gate on B); WSI; routes/spread. |

TUNING: **WS-EVT-40**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-40 — The Protocol Scandal** (Okaru) |
| Category / Tags | Storyline / `storyline`, `expose` |
| Trigger | Eligible: Okaru Influence ≥35 (a cultivated minister exists). |
| Beat 1 | "PROCUREMENT FILE NAMES THE MINISTER" — the minister your network spent a year cultivating is implicated. Effects: Editor Kanaza's investigation opens — +1 Exposure per 30d while it runs (max 120d). |
| Beat 2 (+15d) | "KANAZA REQUESTS AN INTERVIEW." Choices: A ◄ *Ritual resignation* — Influence −8; the threat ends cleanly. B — **Disinformation** on the paper trail (free launch, Medium risk; operates at −25% effect here per `high-trust`; failure +3 Exposure). C — **Leverage Dossier** to promote a successor from within your network (free launch, High risk): success — Influence +12. |
| Beat 3 (on op resolution, else +45d) | "THE MINISTRY ANSWERS." Lasting per variant — A: *Formal Apology Accepted* — Public Confidence +4; `inf.growth.mult ×0.95` (Okaru, 180d). B success: investigation ends. **Lasting:** *A Quieter Page* — `event.weight.mult:expose ×0.85` (Okaru, 240d). C success: **Lasting:** *Our Man in the Ministry* — `op.cost.mult ×0.85` (Okaru, PERMANENT). B/C failure: stated op Exposure; the investigation completes — Influence −8. |
| Interactions | OKA-BONUS (Formal Channels floor); `high-trust` tag; Exposure pipeline; Operations. |

### Tembala

TUNING: **WS-EVT-41**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-41 — The Ledger of Pits** (Kwahari) |
| Category / Tags | Storyline / `storyline`, `expose` |
| Trigger | Eligible: Concession stacks ≥2 (KWA-BONUS) OR Kwahari Influence ≥30. Weight ×1.5 if EVT-WS-20 resolved on its A path. |
| Beat 1 | "THE LEDGER OF PITS PUBLISHES" — Abeni Kasoro publishes casualty tallies with concession paperwork attached, some traceable to you. Effects: *counts as exposé* — +2 Exposure; Kwahari Public Confidence −5. |
| Beat 2 (+10d) | "BOOMTOWNS RIOT; A BILL IS TABLED" — Stability −8; 3 Flashpoints at the pits; a nationalization bill enters parliament (vote at +40d). Choices: A ◄ *Let the bill run* — sub-roll at beat 3: 55% passes / 45% fails. B — *Fund visible mine-safety reform* (25 IP): Public Confidence +12; Influence +8; bill shelved. C — *Buy the ministry review* (20 IP): Influence +10; +2 Exposure; bill dies. |
| Beat 3 (+40d) | "PARLIAMENT RULES ON THE PITS." Variants — A-pass: nationalization — ALL Concession stacks wiped; Resistance −10 (grievance spent). **Lasting:** *Nationalized Pits* — `econ.monthly.add −2` (Kwahari, 180d); Concession stack acquisition disabled 360d. A-fail: **Lasting:** *Simmering Pits* — `res.growth.add +0.05` (Kwahari, 240d). B: **Lasting:** *The Safety Compact* — `pc.daily.add +0.03` (Kwahari, 240d); stacks keep working. C: **Lasting:** *Bought Review* — `heat.add +1` (global, 120d); stacks keep working. |
| Interactions | KWA-BONUS (Concession Web; the wipe rule is the atlas's); EVT-WS-20; exposé aftermath (RES-T02); Resistance; Exposure. |

TUNING: **WS-EVT-42**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-42 — The Super-App** (Mbaza) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: Mbaza Development tier has risen this run (Leapfrog, MBA-BONUS) OR day ≥300. |
| Beat 1 | "SIX IN TEN ADULTS, ONE APP" — Sefu Andaza's payments app crosses 60% adoption; the state, Tsingara, and you all want it. Effects: Mbaza Economy +3. |
| Beat 2 (+15d) | "ANDAZA SHOPS THE COMPANY" — a regulatory seizure bill stalls in committee; rival services bid covertly: Intelligence Activity +8 (modifier, 120d). Choices: A ◄ *Stand aside* — sub-roll at beat 3: 50% the state seizes it / 50% Tsingara buys it. B — *Acquire it quietly* (40 IP): all Media and Technology Doctrine effects in Mbaza +30% (PERMANENT). **Hidden:** 25% → Exposure +1.5 (the acquisition traced). C — *Broker a public trust* (15 IP): Public Confidence +8; the app is neutralized (no tag, no rival). |
| Beat 3 (+20d) | "THE SUPER-APP CHANGES HANDS." Lasting per variant — A-state: Public Confidence −10; `surveillance-state` tag added to Mbaza (PERMANENT, per the atlas). A-Tsingara: Mbaza Intelligence Activity +10 (modifier, PERMANENT). B: the +30% Doctrine rider (PERMANENT). C: *Civic Rails* — `pc.daily.add +0.02` (Mbaza, 360d). |
| Interactions | MBA-BONUS (Leapfrog); ATLAS-TAGS (tag addition rule); Media/Technology Doctrines; Intelligence Activity; Exposure. |

TUNING: **WS-EVT-43**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-43 — The Delta Charter** (Zerimba) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: the Land Dispute start event has resolved OR Zerimba Stability <50. |
| Beat 1 | "THE LAND MARCH REACHES THE CAPITAL" — Josea Tumba's march arrives with a charter demanding tenure reform. Effects: Flashpoint at the delta. |
| Beat 2 (+10d) | "PLANTING SEASON STALLS" — parliament splits; Economy −2/month while the standoff holds (max 60d). Choices: A ◄ *Let the standoff run* — 60d of the drain, Stability −6, then sub-roll: 50% charter passes / 50% fails. B — *Back the charter* (10 IP): Stability +10; Public Confidence +10; landowner backlash Resistance +5. C — *Back the landowners* (10 IP): Economy +5; Resistance +10. D — *Engineer a compromise via* **Election Levers** (free launch, Medium risk): success — Influence +12; both prior effects at half strength. |
| Beat 3 (+30d, or on op resolution) | "THE DELTA CHARTER DECIDED." Lasting per variant — charter passed (A-pass or B): *Tenure Rolls* — `stab.daily.add +0.03` (Zerimba, 360d). A-fail or C: *Fenced Delta* — `econ.monthly.add +2` (Zerimba, 240d) and `res.growth.add +0.04` (Zerimba, 240d). D success: *The Brokered Middle* — `inf.growth.mult ×1.15` (Zerimba, 360d). D failure: op Exposure per canon; A's sub-roll runs. |
| Interactions | ATLAS-START-EVENTS (Land Dispute); ZER-BONUS (Granary Keystone — Stability outcomes swing the whole Tembala coupling); elections (07); Resistance. |

TUNING: **WS-EVT-44**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-44 — The Sun Road** (Sonhara) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: Sonhara Stability ≥60 (boom branch of SON-BONUS) OR Qassara Influence ≥40. |
| Beat 1 | "A SUN ROAD PROPOSED ACROSS THE DESERT" — power for Qassara, Mbaza, and Zerimba; transit fees for Sonhara. Effects: none yet. |
| Beat 2 (+20d) | "THE FINANCING GAP BECOMES A WAR" — bidding war; migration politics flare (Flashpoint); Intelligence Activity +6 (modifier, 120d). Choices: A ◄ *Let the financing fail* — collapse at beat 3. B — *Finance it* (50 IP staged: 25 now, 25 at +90d): Sonhara Infrastructure +15, Economy +10; Qassara and Mbaza each +2 Stability/month for 180d. C — *Sabotage rival financing* (free launch, Medium risk): success — the corridor later completes under your terms at half price (25 IP total, B's payoffs); failure — +3 Exposure. |
| Beat 3 (+90d) | "THE CORRIDOR'S FATE." Lasting per variant — B: *Toll Rights* — `econ.monthly.add +2` (Sonhara, PERMANENT); Sonhara Influence +8. C success: B's lasting plus `heat.add +1` (global, 120d). A or C failure: collapse — the Migration Wave event re-fires for 240d; Resistance +8. **Lasting:** *The Broken Road* — `res.growth.add +0.04` (Sonhara, 240d). |
| Interactions | SON-BONUS (Crossroads Flux; Migration Wave re-fire is the atlas's); adjacency (Qassara–Sonhara, Sonhara–Mbaza/Zerimba); Infrastructure tick; Operations. |

### Meridios

TUNING: **WS-EVT-45**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-45 — The Quiet Referendum** (Australis) |
| Category / Tags | Storyline / `storyline` |
| Trigger | Eligible: Australis Influence ≥25 OR any Technology Doctrine tier ≥3 node owned. |
| Beat 1 | "A QUIET QUESTION ON THE BALLOT" — a data-sovereignty referendum proposes walling Australis's networks off from foreign infrastructure, including yours. Effects: none yet. |
| Beat 2 (+20d) | "HEARINGS INTO FOREIGN NETWORKS OPEN" — Carmody's outlets back the wall; Commissioner Tanager's hearings run: +1 Exposure per 60d while they run (max 180d). Choices: A ◄ *Let it pass.* B — *Fund the "open seas" campaign* (20 IP): referendum fails; status quo holds. C — *Buy Carmody first* (**Leverage Dossier** free launch OR 35 IP flat): his arm flips; referendum fails; Influence +10. |
| Beat 3 (+30d, the vote) | "AUSTRALIS VOTES ON THE WALL." Lasting per variant — A: *The Walled Garden* — Technology Doctrine effects −50% in Australis (PERMANENT) but Intelligence Activity −15; plus `spread.in.mult ×0.75` (Australis, 240d). B: *Open Seas* — hearings end; Windfall spawn chance +15% (Australis, 240d). C: *The Carmody Arm* — **Media Blitz** effect +25% (Australis, PERMANENT). Leverage failure: op Exposure per canon; the vote runs A's variant. |
| Interactions | AUS-BONUS (The Long Distances); Technology Doctrine; routes/spread; Exposure (hearings); Operations. |

TUNING: **WS-EVT-46**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-46 — The Green Tribunal** (Maruwai) |
| Category / Tags | Storyline / `storyline`, `expose` |
| Trigger | Eligible: ≥8 regions at Entrenched+ (your footprint is auditable) AND Maruwai Public Confidence ≥65. Weight ×1.5 while EVT-WS-54's accord lives. |
| Beat 1 | "MARUWAI PROPOSES A GREEN TRIBUNAL" — an international ecological tribunal with subpoena powers over infrastructure projects, several of them yours. Effects: WSI +1. |
| Beat 2 (+20d) | "THE SEATING VOTE NEARS" — if seated, the tribunal audits cross-border projects: +1 Exposure per 30d while seated (max 360d); Commission Aletheia inherits its files if Exposure reaches 80 (flag). Choices: A ◄ *Comply publicly* — global Heat −5% (`heat.mult ×0.95`, global, 360d) but all op IP costs in Tembala +10% during it (`op.cost.mult ×1.10`, continent, 360d). B — *Capture the secretariat* (requires Diplomacy Doctrine tier ≥2; 25 IP): audits steer away from you; Influence +8 (Maruwai). C — *Discredit the tribunal via* **Disinformation** (free launch, Medium risk): Maruwai Public Confidence −10; +2 Exposure. |
| Beat 3 (+30d) | "THE TRIBUNAL'S FIRST DOCKET." Lasting per variant — A: the two atlas riders above (360d). B: tribunal seated but blind — its Exposure tick is suppressed. **Lasting:** *Captured Secretariat* — `inf.growth.mult ×1.10` (Maruwai, 360d). C success: tribunal never seats. **Lasting:** *Tribunal Stillborn* — `res.growth.add +0.03` (Maruwai, 180d — the green movement radicalizes). C failure: +2 Exposure stands and the tribunal seats with its tick active. |
| Interactions | MAR-BONUS (Green Conscience halo); Commission Aletheia; EVT-WS-54; Diplomacy Doctrine; Heat aggregate (new `heat.mult` key). |

TUNING: **WS-EVT-47**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-47 — The Peso Cycle** (Patagora) |
| Category / Tags | Storyline / `storyline`, `crisis` |
| Trigger | Eligible: Boom-Bust Meter in Bust (PAT-BONUS) AND Patagora Influence ≥10. |
| Beat 1 | "JUDGE PENZA INDICTS HALF THE CABINET" — currency-fraud indictments as the Bust bites. Effects: Public Confidence −5. |
| Beat 2 (+10d) | "QUEUES AT THE CENTRAL BANK" — Talarico surges on discontent: Stability −6; Flashpoint at the central bank. Choices: A ◄ *Let the cycle turn* — sub-roll at beat 3: 50% Talarico wins without you / 50% the technocrats hold. B — *Stabilize* (**Financial Injection** at ×2 IP cost, free launch): Stability +15; Influence +10. C — *Back Talarico's run* (15 IP): on his victory — Influence +15; exposé chance −20%; after 180d, strongman fatigue: Resistance +8. D — *Short the crisis* (10 IP): Windfall spawn ×3 in Patagora (90d); Stability −10. |
| Beat 3 (+30d) | "THE PESO FINDS A FLOOR." Lasting per variant — B: *The Stabilizer's Name* — `pc.daily.add +0.03` (Patagora, 240d). C: the atlas fatigue rider plus *Strongman's Ledger* — `election.swing.add +5` (Patagora, next cycle). D: *Harvest of Ruin* — `heat.add +1` (global, 120d). A-Talarico: Resistance +5. A-technocrats: Stability +5. Neither A branch writes a lasting modifier. |
| Interactions | PAT-BONUS (Boom-Bust Meter, Windfall riders); elections (07); Windfalls; Operations; Resistance. |

TUNING: **WS-EVT-48**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-48 — Two Cities** (Corvado) |
| Category / Tags | Storyline / `storyline`, `expose` |
| Trigger | Eligible: month = Junos AND Corvado Influence ≥15 (fires ahead of Serot, the Carnival Pulse anchor); otherwise waits for next Junos. |
| Beat 1 | "LANDSLIDE BARES THE HOUSING LEDGERS" — a hillside landslide exposes decades of housing graft weeks before Serot; Beto Serrano airs the paper trail. Effects: *counts as exposé* — +1 Exposure; Public Confidence −6. |
| Beat 2 (+10d) | "PARADES REGISTER FOR CARNIVAL MONTH" — protest parades file for carnival: Stability −6; Flashpoint over the capital. Choices: A ◄ *Let the parades run* — Resistance +10; the next election is "clean": no **Election Levers** allowed by either side; Public Confidence +8. B — *Fund a rebuilding spectacle* (30 IP): Public Confidence +12; this year's Carnival Pulse effects are doubled. C — *Scapegoat the housing syndic* (10 IP): Stability +5; Resistance +5. |
| Beat 3 (1 Serot) | "SEROT ARRIVES." Lasting per variant — A: *The Clean Ballot* — the Levers ban (next Corvado election) plus the +8 Public Confidence (atlas). B: *The Rebuilt Hill* — the doubled Carnival Pulse (this Serot) plus `pc.daily.add +0.03` (Corvado, 240d). C: *A Name Was Given* — `res.growth.add +0.03` (Corvado, 180d). |
| Interactions | COR-BONUS (Carnival Pulse, Serot anchor); elections (07 — the Levers ban); exposé aftermath (RES-T02); Public Confidence. |

---

## 5. Part C — World-order events (EVT-WS-49…55)

All seven are WSI-driven (SIM-T15). WSI checks read the monthly recompute except where marked daily. Global-scope: no courtesy lockout; Exposure deltas here are global (no `exposure.region.mult`).

TUNING: **WS-EVT-49**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-49 — The White Table** |
| Category / Tags | World-order — emergency summit / `world-order`, `summit`, `crisis` |
| Class / Scope / Popup | rare / global / Choice |
| Trigger | Eligible: WSI <40. Weight ×1.5 if ≥2 regions in Collapse. |
| Headline | "ASSEMBLY OF ORBIS CONVENES EMERGENCY SESSION IN NORVELA" |
| Body | Twenty-four delegations, one long white table, and a communiqué nobody has written yet. The seating chart alone took nine days. |
| Choices | A ◄ *Observe* — sub-roll 50%: WSI +2 (communiqué holds) / 50%: WSI −2 and `event.weight.mult:crisis ×1.2` (global, 60d). B — *Bankroll consensus through fronts* (25 IP): WSI +4; Influence +2 in the 3 highest-Population regions; `heat.add +1` (global, 90d). C — *Wedge the agenda* (10 IP): WSI −3; Windfall spawn ×1.5 (global, 60d); `event.weight.mult:crisis ×1.2` (global, 90d). **Hidden:** 20% → Exposure +1.5. |
| Effects | — (all payloads in choices). |
| Managed | WSI ≥45 within 90d → 6 IP. |
| Interactions | WSI/K_chaos (SIM-T15); Windfalls; Exposure; Diplomacy Doctrine (`event.weight.mult:summit` writers apply). |

TUNING: **WS-EVT-50**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-50 — The Caliber Accords** |
| Category / Tags | World-order — arms-limitation treaty / `world-order`, `summit` |
| Class / Scope / Popup | rare / global / Choice |
| Trigger | Eligible: WSI 40–70 AND ≥2 of {Velgrad, Ashkara, Tsingara} at Stability ≥50. |
| Headline | "THREE ARSENALS AGREE TO COUNT EACH OTHER" |
| Body | The accords cap calibers, inspectors, and adjectives. Everyone signs; everyone keeps a drawer the inspectors never see. |
| Choices | A ◄ *Let it sign* — signing effects below. B — *Seat proxies in the verification directorate* (20 IP): signing effects plus `intel.daily.add −0.05` (Velgrad, Ashkara, Tsingara, 240d). **Hidden:** 25% → Exposure +1.5 (credentials probed). C — *Scuttle it quietly* (12 IP): no signing effects; WSI −2; Ashkara `event.weight.mult:incident ×1.5` (240d); Windfall spawn ×1.5 (Ashkara, 90d). |
| Effects | Signing (A or B): WSI +3; Velgrad, Ashkara, Tsingara each Intelligence Activity −5 (one-time) and `op.success.add +3` (each, 240d — the inspectors distract counter-intelligence). |
| Managed | — |
| Interactions | WSI; Intelligence Activity; ASH-BONUS flare cycle (a signed accord does not stop it — deliberate tension); PE `incident` family (option C weight hook); Windfalls. |

TUNING: **WS-EVT-51**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-51 — The Gray Contraction** |
| Category / Tags | World-order — world recession / `world-order`, `crisis` |
| Class / Scope / Popup | rare / global / Choice |
| Trigger | Eligible: WSI <50 AND ≥8 regions with Economy <50 (monthly check). |
| Headline | "SYNCHRONIZED CONTRACTION DECLARED ON THREE CONTINENTS" |
| Body | The indices agreed on a direction for once. Ministries call it a correction; the queues outside them do not. |
| Choices | A ◄ *Ride it out.* B — *Distressed-asset sweep* (40 IP): Influence +4 in every region with Economy <45 (max 6 regions, highest Population first). C — *Short the world* (15 IP): +45 IP at +15d; Exposure +2.0; WSI −1. |
| Effects | `econ.monthly.add −3` (global, 120d); every region with Economy ≥70: Economy −5 one-time; WSI −2; `windfall.ip.mult ×0.8` (global, 120d). Note: `oligarchic`/`resource-economy` doubling (ATLAS-TAGS) applies to the one-time swing; listed value is pre-tag. |
| Managed | WSI ≥50 within 120d → 6 IP. |
| Interactions | Economy tick; Windfalls (ECO-T03 through the ×0.8); ATLAS-TAGS doubling; IP economy (04 anti-snowball — the sweep is a sink); WSI/K_chaos. |

TUNING: **WS-EVT-52**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-52 — The Feed Age** |
| Category / Tags | World-order — new-media age / `world-order` |
| Class / Scope / Popup | unique / global / Choice |
| Trigger | Eligible: day ≥400. Weight ×1.5 if any Technology Doctrine tier ≥3 node owned. |
| Headline | "THE FEED REPLACES THE FRONT PAGE" |
| Body | Every region now reads a stream assembled by machines that answer to nobody in particular. The editors held a wake; the wake was streamed. |
| Choices | A ◄ *Stay analog* — the shift effects stand unmodified. B — *Own the recommendation layer* (30 IP): `pc.daily.add +0.02` in every region where your Influence ≥40 (PERMANENT); `heat.add +2` (global, PERMANENT). C — *Flood the channel* (20 IP): the exposé shift is jammed — `event.weight.mult:expose ×1.0` overrides the shift for 240d; global Public Confidence −3 one-time (all regions). **Hidden:** 25% → Exposure +1.5. |
| Effects | Permanent world shift: `event.weight.mult:expose ×1.25` (global, PERMANENT); **Media Blitz** effect +20% (global, PERMANENT); news ticker volume +25% (09 hook). |
| Managed | — |
| Interactions | Media Doctrine and exposé pipeline; Operations (Media Blitz); 09-news-feed; Heat/Reach aggregates (03 §6.4); Chorus archetype note (its Media-backlash immunity is unaffected — this shifts weights, not backlash). |

TUNING: **WS-EVT-53**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-53 — The Charter Review** |
| Category / Tags | World-order — institutions / `world-order`, `summit` |
| Class / Scope / Popup | rare / global / Choice |
| Trigger | Eligible: WSI ≥65 (monthly). |
| Headline | "ASSEMBLY OF ORBIS OPENS ITS CHARTER FOR REVIEW" |
| Body | A strong year makes governments generous with rules. The redraft adds teeth; the question is whose hand is on the jaw. |
| Choices | A ◄ *Let the charter pass* — effects below in full. B — *Capture the rapporteurships* (25 IP): the Meridian standing grant is negated (no +2.0); `exposure.daily.add −0.03` (global, 90d). **Hidden:** 20% → Exposure +1.5. C — *Block the review* (10 IP): WSI +0 instead of +2; `event.weight.mult:summit ×0.8` (global, 240d); Public Confidence −2 in the 5 highest-Development regions. |
| Effects | WSI +2 (unless C). If Exposure ≥40 (The Pattern Phase): The Meridian Files gains observer standing at the Assembly of Orbis — Exposure +2.0 one-time (unless B). |
| Managed | — |
| Interactions | The Meridian Files (phase-gated standing); Exposure pipeline (net-decline cap −0.5/day respected); WSI; PE `summit` family weights. |

TUNING: **WS-EVT-54**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-54 — The Green Ledger Accord** |
| Category / Tags | World-order — environmental accord / `world-order`, `summit` |
| Class / Scope / Popup | rare / global / Choice |
| Trigger | Eligible: WSI ≥55 AND Maruwai Public Confidence ≥65. Weight ×1.5 if Mount Serawai erupted (EVT-WS-07b) or ≥2 S3 disasters occurred this run. |
| Headline | "TWENTY-ONE SIGNATURES ON THE GREEN LEDGER" |
| Body | Maruwai drafted it, the disasters lobbied for it, and the holdouts signed under their breath. Every big project now files an ecological ledger. |
| Choices | A ◄ *Sign nothing* — the world signs anyway; effects stand. B — *Endow the adaptation fund* (20 IP): Influence +3 in Maruwai, Zerimba, Sonhara, Kwahari; `heat.mult ×0.95` (global, 180d). C — *Lobby the drafting committee* (15 IP): the Infrastructure Doctrine penalty is struck; Maruwai Public Confidence −5; WSI +1 instead of +2. **Hidden:** 20% → Exposure +1.0. |
| Effects | WSI +2; every `agrarian` region Stability +2; Infrastructure Doctrine node effects −10% (global, 240d); EVT-WS-46 weight ×1.5 while the accord lives (240d). |
| Managed | — |
| Interactions | MAR-BONUS halo; EVT-WS-46 (The Green Tribunal); Infrastructure Doctrine; disasters (weight feeder); Heat aggregate (`heat.mult`). |

TUNING: **WS-EVT-55**
| Field | Value |
|---|---|
| ID / Name | **EVT-WS-55 — The Orbis Compact** |
| Category / Tags | World-order — capstone / `world-order`, `crisis` |
| Class / Scope / Popup | unique — **Arc** (deterministic, draw-free, cap-exempt, full-screen) / global / Choice |
| Trigger | Arc: fires the day after WSI <30 (monthly recompute) OR ≥8 regions at Stability <25 (daily check). Once per run. |
| Headline | "THE ASSEMBLY OF ORBIS MOVES TO REDRAW THE SETTLEMENT" |
| Body | The old order has stopped pretending. Every government that still functions sends someone; several that do not send someone anyway. |
| Choices | A ◄ *Let it fail* — WSI −5; `event.weight.mult:crisis ×1.3` (global, 180d); Windfall spawn ×1.5 (global, 180d). B — *Underwrite the Compact* (50 IP): WSI +8; all regions Stability +4; if Exposure ≥60: Commission Aletheia is written into the Compact machinery — Exposure +3.0 one-time. C — *The quiet secretariat* (requires Diplomacy Doctrine tier ≥3; 40 IP): WSI +5; all regions Stability +2; `inf.growth.mult ×1.10` (global, 240d); `heat.add +2` (global, PERMANENT). |
| Effects | — (all payloads in choices). |
| Managed | WSI ≥40 within 120d → 6 IP. |
| Interactions | WSI/K_chaos; World Collapse defeat check (canon §5.4 — this event is the last exit before it); Commission Aletheia; Diplomacy Doctrine; Windfalls. |

---

## 6. Chain scheduling registry

**Trigger:** any beat listed below is pushed to 03's step-3b queue by its parent. **Effect:** fires on due day; cap-, cooldown-, and lockout-exempt; cancels per WS-T07/PE-T02 (condition false on due day → silent cancel). **UI surface:** consequence stamp on arrival. **Interactions:** 03 scheduled queue; PE-T02 collision rule (+1 day slip).

TUNING: **WS-T08 — Scheduled beats**
| Parent | Beat | Due | Condition |
|---|---|---|---|
| EVT-WS-06 | 06b The Swarm Crosses | +20d | always |
| EVT-WS-07 | 07b The Mountain Decides | +15d | always (sub-roll 65/35) |
| EVT-WS-07 | 07c The Green Reconstruction | +60d after b | b erupted |
| EVT-WS-08 | 08b The Cordon Holds, Or Not | +14d | always |
| EVT-WS-08 | 08c The Fever Breaks | +45d after b | always |
| EVT-WS-20 | 20b The Plume | +10d | always |
| EVT-WS-20 | 20c The Delta Bill | +40d | always |
| EVT-WS-21 | 21b The Price Spiral | +30d | always |
| EVT-WS-21 | 21c The Corridor Settles | +60d after b | always |
| EVT-WS-25…48 | beat 2 | per entry (+10…+40d) | anchor region not Collapse/Liberated |
| EVT-WS-25…48 | beat 3 | per entry (fixed offset or op resolution, whichever first) | as beat 2 |

---

## 7. Design QA cross-checks

- **Count:** 24 (Part A: 01–24) + 24 (Part B: 25–48, one per canon region in canon order) + 7 (Part C: 49–55) = **55 events**.
- **Canon-mandated content present:** quakes (01), floods (02), droughts (04), storms (03), wildfires (05), the Awran locust year (06), the Maruwai volcanic episode (07), pandemic-lite as one contained chain (08 — hard-capped: once per run, ≤3 regions), famines (09, 21), refugee movements along atlas adjacency and routes (10, 11, 12, plus 21c's Awran→Meknara column), infrastructure catastrophes (13–19), multi-region crisis chains of 2–3 beats (06, 20, 21; also 07, 08).
- **`grid-failure` obligation (INF-E4, ≥4 events):** EVT-WS-16, 17, 18, 19 — satisfied; all bind `event.weight.mult:grid-failure`.
- **Threat AND opportunity:** every disaster opens a Relief Window and carries relief options B/C (aid = Influence, openly or through fronts, with Exposure risk on the gray path); EVT-WS-24 closes the loop with the reconstruction payoff; world-order events pair every order-restoring option with an order-profiting one.
- **Aid pricing:** all single options ≤ 50 IP (04 §5.4); the two 50 IP figures (44-B, 55-B) are at the cap and once-per-run.
- **Atlas fidelity:** every Part B number that exists in `02-world-atlas.md` §4 is repeated verbatim (Influence +20 Kassian, stack wipe, tag additions, gate-D forcing, Heat −5%, etc.); everything added beyond the atlas is a trigger, schedule, headline, or **Lasting** rider and is flagged New Canon via WS-T07.
- **Exposure discipline:** exposé-typed events stay in the canon +1..+5 band; the two +6 figures (25 beat 3, 39-C failure) are atlas-stated non-exposé penalties, repeated verbatim.
- **WSI touchpoints:** Part C triggers span WSI <30 (55), <40 (49), <50 (51), 40–70 (50), ≥55 (54), ≥65 (53), plus the day-gated 52 — the world-order family covers the whole dial.
- **Every mechanic** in this file names trigger, exact effect, UI surface, and ≥2 interacting systems (per canon §8.4); every numeric table carries the `TUNING:` marker for `16-balancing.md`.

*End of catalog. Family totals across the four `08-events-*.md` siblings: 60 (PE) + 60 (RS) + 55 (WS) + 52 (TM) = 227 ≈ the canon §7 target of ≈220.*
