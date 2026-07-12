# VEIL — 02 World Atlas of Orbis

> **Owns (per canon §7):** 24 region full profiles, adjacency graph, routes, chokepoints, regional bonuses, per-region storyline hooks.
> **Depends on:** `00-canon.md` (all names, meters, color states, calendar). Formulas referenced here are owned by `03-simulation.md`; IP pacing by `04-influence-economy.md`; election resolution by `07-politics-elections.md`; event templates by `08-events-*.md`; consolidated numbers by `16-balancing.md`.

> New Canon: everything in this atlas that `00-canon.md` does not state is hereby New Canon — water-body names, map geometry, cultural trait tags, starting stats, governments and election calendars, all 24 Regional Bonuses, all 72 Notables, all storyline hooks, route types/multipliers, and chokepoint gating rules. Each section repeats a `> New Canon:` marker at its point of decision.

---

## 0. Conventions used in this document

- Every region profile carries two tuning tables: `TUNING: {CODE}-START` (starting stats + governance) and `TUNING: {CODE}-BONUS` (the region's unique mechanic). Region codes: ARL, NOR, SOL, KES, VEL, OST, TIR, DRA, QAS, MEK, ASH, AWR, CHA, TSI, MAY, OKA, KWA, MBA, ZER, SON, AUS, MAR, PAT, COR.
- All 24 regions start with **Influence 0** and **Resistance 0** (Untouched), per canon §3.2, except as modified by Archetype (e.g., The Dynasty starts Entrenched at home; owned by `13-meta.md`).
- "pp" = percentage points. "Modifier" = additive delta applied while a condition holds; removed when it lapses.
- Ops risk changes are expressed in pp against the Operation's base risk band (canon §3.5); durations against the 5–30 day band (canon §6).
- World population total: **8,061 million** (sum of the 24 Population rows; within the 8–9 billion target).
- Elections resolve per `07-politics-elections.md`; this atlas fixes only government type, cadence, first-election day, and succession/coup dynamics.
- Nothing in this atlas changes the **Operatives** pool (canon §3.3, §6): every Operation referenced here occupies 1 Operative for its (possibly modified) duration, including ops staged through Drazna or routed through the Kestrel Air Hub.

---

## 1. Continent overview & map geometry

> New Canon: the water bodies of Orbis are the **Boreal Reach** (polar north), the **Vespran Sea** (enclosed northwestern sea), the **Mezara Ocean** (great western ocean), the **Suvarn Gulf** (eastern basin between Khaldera and Suvarna), the **Coral Vast** (southeastern ocean), and the **Austral Ocean** (circum-southern belt). The **Qassara Canal** is the only sea passage between the Vespran Sea and the Suvarn Gulf. The **Maylaru Straits** are the only sea passage between the Suvarn Gulf and the Coral Vast. The Vespran Sea opens naturally westward into the Mezara Ocean south of Solmara.

### 1.1 Relative geography (prose, for the SVG artist)

- **Vespria** occupies the northwest. Norvela is its cold northern shore on the Boreal Reach; Arlenne is the broad center; Solmara is the sunny southern coast facing the Vespran Sea; the Kestrel Isles sit offshore to the west-northwest in open water between the Boreal Reach and the Mezara Ocean.
- **Zarova** occupies the northeast, sharing a long land frontier with Vespria (Ostrenia's plains meet Norvela and Arlenne). Velgrad sprawls east to the edge of the map; Tirvala is the small southwestern pocket wedged between Solmara, Ostrenia, and Velgrad; Drazna is the southern mountain wall dropping into Khaldera.
- **Khaldera** is the central desert belt. Ashkara holds the militarized north against Drazna; Meknara faces west onto the Vespran Sea; Qassara is a compact city-state on the narrow isthmus that ties Khaldera to Tembala — the Qassara Canal cuts this isthmus; Awran is the enormous eastern interior touching both Zarova (via Drazna) and Suvarna.
- **Suvarna** fills the east. Tsingara is the northern mass bordering Velgrad and Awran; Chandara lies south of Tsingara on the Suvarn Gulf; Maylaru hangs below as an archipelago, connected to Tsingara by one long peninsula east of Chandara; Okaru is an island chain off Suvarna's northeast coast in the Coral Vast.
- **Tembala** lies south of Khaldera across the isthmus. Sonhara is the desert-edge north (touching Qassara); Mbaza is the booming west coast on the Mezara Ocean; Zerimba is the river-basin center; Kwahari is the southeastern highlands facing the Suvarn Gulf.
- **Meridios** is the deep south, split by ocean: **Meridios West** is a mainland pair on the far side of the Mezara Ocean — tropical Corvado north, temperate Patagora south; **Meridios East** is an ocean realm in the Coral Vast/Austral Ocean — the continent-island Australis and the twin-island Maruwai to its east.

Coast facing summary: Vespria's south coast and Khaldera's west coast face each other across the Vespran Sea. Tembala's west coast and Meridios West's east coast face each other across the Mezara Ocean. Suvarna's west coast and Tembala's east coast face each other across the Suvarn Gulf. Suvarna's east coast, Australis, Maruwai, and Okaru share the Coral Vast.

### 1.2 Layout boxes (approximate, % of a 16:9 canvas, x→right, y→down)

*Layout reference only — deliberately NOT a `TUNING:` table; these numbers are art guidance, not simulation values. The artist refines silhouettes; shared box edges indicate land borders.*

| Region | x-range | y-range | Notes |
|---|---|---|---|
| Kestrel Isles | 8–14 | 12–22 | 3-island cluster, no land border |
| Norvela | 20–32 | 6–16 | fjorded north coast |
| Arlenne | 16–32 | 16–30 | broad, river-veined |
| Solmara | 18–34 | 30–38 | long south-facing coast |
| Ostrenia | 32–42 | 12–26 | flat industrial plains |
| Velgrad | 42–62 | 6–22 | widest region on the map |
| Tirvala | 34–42 | 26–32 | small, land-locked |
| Drazna | 40–48 | 30–38 | mountain chain, dark relief |
| Ashkara | 44–54 | 38–46 | fortified band |
| Meknara | 34–44 | 38–48 | west coast on Vespran Sea |
| Qassara | 32–36 | 48–54 | isthmus city-state; Canal glyph |
| Awran | 50–68 | 34–48 | vast, sparse interior |
| Tsingara | 62–80 | 14–34 | dense east block |
| Chandara | 64–78 | 36–52 | subcontinent shape |
| Maylaru | 72–84 | 50–62 | archipelago + peninsula neck at (78–80, 34–50) |
| Okaru | 84–90 | 22–34 | arc of islands |
| Sonhara | 30–42 | 54–64 | desert-edge band |
| Mbaza | 24–32 | 60–72 | megacity coast |
| Zerimba | 32–44 | 64–76 | river delta south |
| Kwahari | 44–52 | 68–80 | highland plateau |
| Corvado | 8–18 | 66–78 | tropical coast + interior |
| Patagora | 8–16 | 78–92 | tapering southern cone |
| Australis | 70–84 | 72–88 | continent-island |
| Maruwai | 88–94 | 78–86 | twin islands |

Chokepoint glyph anchors: **Qassara Canal** at (34, 51); **Maylaru Straits** at (80, 58); **Kestrel Air Hub** at (11, 17).

---

## 2. Cultural trait tag vocabulary

> New Canon: the following 20 gameplay tags and their effects. Tags are static region properties (visible from game start), rendered as hexagonal chips in the Region panel header; hovering a chip shows the effect text. Trigger for every tag: "region possesses the tag" — effects apply continuously to the systems named. Each tag names its interacting systems in its Effect column (all touch ≥2 systems: the named stat/system plus the Region panel UI and `16-balancing.md` consolidation).

TUNING: ATLAS-TAGS
| Tag | Effect (exact) | Systems touched |
|---|---|---|
| `high-trust` | Public Confidence losses from events halved; **Disinformation** effect −25% in this region | events, Operations |
| `low-trust` | **Media Blitz** effect +25%; Public Confidence gains from events halved | Operations, events |
| `clan-networks` | **Infiltrate** effect +20%; Influence growth capped at 0.25/day until any **Leverage Dossier** succeeds here (cap then removed for the run) | Operations, Influence growth |
| `press-freedom` | Exposé event chance +30% here; each exposé here adds +1 Exposure beyond base | events, Exposure |
| `state-media` | Exposé chance −40%; Media Doctrine node effects −25% in this region | events, Doctrines |
| `surveillance-state` | All op risk here +15 pp; **Counter-Sweep** effect +25% here | Operations, Resistance |
| `oligarchic` | **Financial Injection** grants +4 Influence extra here; economy-category event swings ×2 | Operations, events, Economy |
| `patronage` | **Election Levers** IP cost −25% here; Public Confidence drifts −0.5/month toward a floor of 40 | Operations, elections, Public Confidence |
| `civic-protest` | Resistance growth +20% here; Stability recovers from event losses 50% faster | Resistance, Stability |
| `security-heavy` | Resistance organization thresholds (20/40/60) each raised +5; Public Confidence capped at 70 | Resistance, Public Confidence |
| `trade-hub` | All routes touching this region carry ×1.25 spread (both Influence and Resistance); Windfall spawn chance here +15% | routes, Windfalls, Resistance |
| `resource-economy` | Economy event swings ×2; **Financial Injection** grants +2 Stability extra | events, Economy, Operations |
| `agrarian` | Stability losses from economy-category events −50%; Development tier can never rise above Tier 3 | events, Development |
| `youth-bulge` | Influence growth +15% AND Resistance growth +25% here | Influence growth, Resistance |
| `aging` | All stat drifts (monthly ticks) halved here; election swing capped at ±5% | monthly tick, elections |
| `diaspora-web` | Sea/air routes touching this region leak 10% spread even when a chokepoint gate multiplier is 0 | routes, chokepoints |
| `insular` | Incoming route spread (Influence and Resistance) −50% | routes, Resistance |
| `maritime` | Outgoing sea-route spread from this region ×1.5 | routes, Influence growth |
| `frontier` | Intelligence Activity monthly growth halved here; op durations here +20% | Intelligence Activity, Operations |
| `scholarly` | Culture and Research Doctrine node effects +25% in this region | Doctrines |

---

## 3. Starting Regional Events

> New Canon: eight regions begin Day 1 with one active Regional Event each (listed in their `{CODE}-START` tables). Definitions below. UI: each appears as an event chip on the Region panel and (where noted) a **Flashpoint** on the map at Day 1.

TUNING: ATLAS-START-EVENTS
| Event | Region | Trigger / expiry | Exact effect | UI surface | Interactions |
|---|---|---|---|---|---|
| **Wage Strikes** | Ostrenia | Active Day 1; expires when Economy ≥55 or after 120 days | Stability −0.5/week; Resistance +0.3/week | Region event chip + map Flashpoint | Stability, Resistance, Economy tick |
| **Smuggling Boom** | Drazna | Active Day 1; ends on first successful **Counter-Sweep** in Drazna | Economy +1/month; Intelligence Activity +1/month | Region event chip | Economy, Intelligence Activity, Operations |
| **Border Standoff** | Ashkara | Active Day 1; re-rolled every 180 days by the Border Flare cycle (see ASH-BONUS) | Intelligence Activity +10 (modifier); all op risk in Ashkara +10 pp | Region event chip + border glow FX | Intelligence Activity, Operations, ASH-BONUS |
| **Resource Rush** | Awran | Active Day 1; expires Day 360 | Windfall spawn chance in Awran ×2; Economy +0.5/month; Intelligence Activity +0.5/month | Region event chip + Windfall glint FX | Windfalls, Economy, Intelligence Activity |
| **Concession Auction** | Kwahari | Active Day 1; expires Day 180 or on use | First **Financial Injection** in Kwahari costs −50% IP and grants +5 Influence extra | Region event chip + ops-cost strikethrough | Operations, IP economy, KWA-BONUS |
| **Land Dispute** | Zerimba | Active Day 1; expires after Zerimba's first election resolves, or escalates to a crisis event if Stability <30 | Stability −0.4/week | Region event chip + map Flashpoint | Stability, elections, events |
| **Migration Wave** | Sonhara | Active Day 1; expires Day 240 | Doubles SON-BONUS population transfer while active; Resistance +0.2/week in Sonhara | Region event chip | Population, Resistance, SON-BONUS |
| **Currency Wobble** | Patagora | Active Day 1; expires Day 180 | Economy shifts ±3 each month (RNG, events stream); Windfall IP value in Patagora −25% | Region event chip | Economy, Windfalls, RNG streams |

---

## 4. Region profiles

Profiles are grouped by continent in canon order. Format per region: flavor line → identity → `START` table → governance note → Regional Bonus (`BONUS` table) → cultural tags → Notables → storyline hook → New Canon marker.

---

### VESPRIA

---

#### 4.1 Arlenne (ARL) — Vespria

*The money answers to regulators, and the regulators answer to no one. Both facts are for sale, at different windows.*

**Identity.** Arlenne is the financial heart of Orbis: a federal republic of proud states, glass-tower capitals, and the deepest capital markets in the world. Its politics are professionally polarized — two entrenched machines trading power while the civil service actually runs things. Enforcement is real: regulators, prosecutors, and forensic accountants here have ended careers on three continents. Public trust in institutions is mediocre even as the institutions themselves function, a paradox the talk-channels monetize nightly. Everything in Arlenne can be bought except an outcome that stays bought.

TUNING: ARL-START
| Stat | Value |
|---|---|
| Population (M) | 490 |
| Stability | 74 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 92 |
| Infrastructure | 86 |
| Public Confidence | 58 |
| Intelligence Activity | 72 |
| Development | Tier 5 |
| Regional Events (start) | — |
| Government | Federal presidential republic |
| Election cadence | 720 days |
| First election | Day 210 |

**Governance.** Two-bloc federal contests; high turnout, expensive campaigns. Election Levers here are effective but each use raises exposé chance (see `07-politics-elections.md`).

**Regional Bonus — The Clearing Rooms.**

TUNING: ARL-BONUS
| Field | Specification |
|---|---|
| Trigger | Arlenne Influence ≥40 (checked daily) |
| Effect | **Financial Injection** IP cost −30% in ALL regions while trigger holds; permanently, every exposé event originating in Arlenne adds +1 Exposure beyond its base (+1..+5) |
| UI surface | Gold ledger badge on Arlenne's Region panel header; discounted cost shown struck-through on the Operations tab |
| Interactions | Operations (global Financial Injection pricing), Exposure/events (exposé surcharge), IP economy (`04-influence-economy.md` pacing) |

**Cultural tags.** `press-freedom`, `low-trust`, `oligarchic`, `trade-hub`

**Notables.**
- Leader: **President Corin Vale** — coalition arithmetician; survives by never promising anything twice.
- Judge: **Judge Halene Moss** — chief financial-crimes jurist; subpoenas first, apologizes never.
- Wildcard: **Bram Aurick** — hedge titan; buys anything except silence.

**Storyline — "The Clearing House."**
1. *Setup:* a mid-tier bank flags your shell transfers to Judge Moss; a grand inquiry opens (+1 Exposure per 30 days while it runs).
2. *Escalation:* subpoenas cascade into two other regions where you operate; Arlenne Intelligence Activity +5.
3. *Resolution:* (A) **Leverage Dossier** on the bank's chair — inquiry dies, but failure costs +6 Exposure; (B) buy the bank via **Financial Injection** at double cost — inquiry redirected, +5 Influence; (C) let it run — on completion, +6 Exposure and Arlenne Intelligence Activity +10.

> New Canon: The Clearing Rooms bonus; Notables Corin Vale, Halene Moss, Bram Aurick; Arlenne's 720-day cycle with first election Day 210.

---

#### 4.2 Norvela (NOR) — Vespria

*Every meeting is minuted, every minute is published. The Norvelans call this comfort.*

**Identity.** Norvela is the world's most transparent society: a small, wealthy social democracy where lobbying registers, tax rolls, and ministers' calendars are public by default. Trust is the national infrastructure — institutions run on it, and citizens punish any breach with cold, procedural fury. The economy is high-end engineering, fisheries, and sovereign design consultancies. Politics is consensual to the point of tedium; scandals are rare and therefore radioactive. For the organization, Norvela is the hardest door in Orbis — and the best-oiled hinge once opened.

TUNING: NOR-START
| Stat | Value |
|---|---|
| Population (M) | 34 |
| Stability | 92 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 84 |
| Infrastructure | 90 |
| Public Confidence | 91 |
| Intelligence Activity | 66 |
| Development | Tier 5 |
| Regional Events (start) | — |
| Government | Parliamentary social democracy |
| Election cadence | 480 days |
| First election | Day 150 |

**Governance.** Proportional coalitions, small swings, ruthless post-scandal wipeouts.

**Regional Bonus — Glass Charter.** (canon's promised transparency mechanic)

TUNING: NOR-BONUS
| Field | Specification |
|---|---|
| Trigger | Always active |
| Effect | All op fail risk in Norvela +20 pp; failed ops here add +3 Exposure beyond the base +2..+8; **Administration** Doctrine node effects apply at ×1.5 in Norvela; while Norvela Influence ≥50, global **Heat** −5% |
| UI surface | Glass-pane badge on Region panel; risk delta shown in red on the ops launcher; Heat discount listed on Org sheet footer tooltip |
| Interactions | Operations (risk), Exposure (failure surcharge), Doctrines (Administration multiplier), Org meters (Heat) |

**Cultural tags.** `high-trust`, `press-freedom`, `insular`

**Notables.**
- Leader: **Premier Sigrun Aldervik** — governs by consensus and remembers every defection.
- Journalist: **Espen Vorn** — editor of the Open Ledger; believes redaction is a confession.
- Wildcard: **Dr. Mette Rane** — architect of the national transparency algorithms; the one person who knows what they miss.

**Storyline — "The Open Ledger."**
1. *Setup:* Norvela pilots publishing all lobbying contacts in real time; one of your local fronts appears in the dataset with a 60-day review timer.
2. *Escalation:* Espen Vorn begins pattern-matching the front against foreign registries; exposé pending.
3. *Resolution:* (A) **Extraction** — the asset is saved, the front burns, Norvela Influence −10; (B) **Disinformation** — the dataset is "corrupted": Norvela Public Confidence −8, +2 Exposure; (C) do nothing — exposé fires for +4 Exposure and Norvela Resistance +10.

> New Canon: Glass Charter bonus; Notables Sigrun Aldervik, Espen Vorn, Mette Rane; 480-day cycle, first election Day 150.

---

#### 4.3 Solmara (SOL) — Vespria

*Sun, ports, and favors. The favors are the load-bearing element.*

**Identity.** Solmara is Vespria's warm southern republic: cruise terminals, container ports, olive terraces, and a political class that treats patronage as constitutional custom. Governments rotate among familiar families and their client networks; ministries are dowries. The economy leans on tourism, shipping, and remittances from a large diaspora of sailors and stewards. Institutions are functional but negotiable, and everyone knows which notary to see. Solmarans forgive corruption and never forgive austerity.

TUNING: SOL-START
| Stat | Value |
|---|---|
| Population (M) | 146 |
| Stability | 68 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 70 |
| Infrastructure | 72 |
| Public Confidence | 52 |
| Intelligence Activity | 44 |
| Development | Tier 4 |
| Regional Events (start) | — |
| Government | Unitary parliamentary republic (patronage coalitions) |
| Election cadence | 540 days |
| First election | Day 320 |

**Governance.** Coalition churn; confidence votes are traded like port concessions.

**Regional Bonus — Patronage Ladder.**

TUNING: SOL-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous, evaluated daily against Solmara's Economy stat |
| Effect | Influence growth +0.02/day per full 10 points of Economy above 50 (Economy 70 → +0.04/day); **Financial Injection** here grants +4 flat Influence extra; if Economy <40, Influence decays −0.1/day instead |
| UI surface | Ladder badge on Region panel with current rungs lit; decay state shows the ladder cracked |
| Interactions | Economy stat (drives the ladder), Operations (Financial Injection rider), Influence growth (`03-simulation.md`) |

**Cultural tags.** `patronage`, `maritime`, `low-trust`, `trade-hub`

**Notables.**
- Leader: **Prime Minister Rafel Doria** — third-generation officeholder; his rolodex is the real constitution.
- Journalist: **Lucia Ferran** — muckraker who prices every handshake in the harbor.
- Wildcard: **Salvo Marchen** — port-unions boss; delivers strikes and votes with equal punctuality.

**Storyline — "Harbor Prince."**
1. *Setup:* Salvo Marchen offers the dock unions' loyalty — for a price and a seat at your table.
2. *Escalation:* a rival patron outbids; rolling strikes cost Solmara −1 Economy/month and spawn a Flashpoint at the port.
3. *Resolution:* (A) pay 30 IP — +12 Influence and strikes end; (B) **Leverage Dossier** on Marchen — unions decapitated: Stability −5, Resistance +5, threat gone; (C) refuse — strikes run 90 days and the opposition consolidates (+8 Resistance).

> New Canon: Patronage Ladder bonus; Notables Rafel Doria, Lucia Ferran, Salvo Marchen; 540-day cycle, first election Day 320.

---

#### 4.4 Kestrel Isles (KES) — Vespria

*Older money than Arlenne, older secrets than Velgrad, and a weather report that reads like a threat.*

**Identity.** The Kestrel Isles are a fog-wrapped constitutional monarchy whose real exports are insurance, arbitration, and intelligence. The Signals College — its storied cryptologic service — has read other people's mail for two centuries and regards this as a form of hospitality. Politics is decorous and vicious: parties change, the permanent establishment does not. The Isles also run the world's premier long-haul aviation interchange, the **Kestrel Air Hub** (§6.3). Nothing here is new, including the methods that will be used against you.

TUNING: KES-START
| Stat | Value |
|---|---|
| Population (M) | 77 |
| Stability | 80 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 82 |
| Infrastructure | 84 |
| Public Confidence | 63 |
| Intelligence Activity | 88 |
| Development | Tier 5 |
| Regional Events (start) | — |
| Government | Constitutional monarchy, parliamentary |
| Election cadence | 600 days |
| First election | Day 470 |

**Governance.** Snap elections possible on scandal (handled as event-driven early elections in `07-politics-elections.md`); the crown is ceremonial and untouchable.

**Regional Bonus — The Signals College.**

TUNING: KES-BONUS
| Field | Specification |
|---|---|
| Trigger | State A: your Kestrel Isles Influence <25. State B: Kestrel Isles Dominated (Influence ≥60) |
| Effect | State A: all four Vespria regions get Intelligence Activity +10 (modifier) — the College watches its neighborhood. State B: **Counter-Sweep** effect +25% in ALL regions and global **Heat** −5% |
| UI surface | Listening-mast badge on Region panel; the +10 modifier appears in each Vespria region's Intelligence Activity tooltip with a Kestrel glyph |
| Interactions | Intelligence Activity stat (continent-wide modifier), Operations (Counter-Sweep), Org meters (Heat), Kestrel Air Hub gate (§6.3 screening shares the Influence <25 threshold) |

**Cultural tags.** `insular`, `press-freedom`, `aging`, `maritime`

**Notables.**
- Leader: **Prime Minister Edwin Harrowgate** — charming in public, filed under "expendable" by his own establishment.
- Journalist: **Marged Croft** — investigative editor; her corrections column has toppled two governments.
- Wildcard: **Dame Isolde Ferrers** — head of the Signals College; collects patterns the way others collect enemies.

**Storyline — "The Pattern Room."**
1. *Setup:* Dame Ferrers's analysts flag statistical anomalies in route traffic that correlate with your operations.
2. *Escalation:* a mole hunt brushes your network — Cohesion −3, Kestrel Intelligence Activity +2/month while the hunt runs.
3. *Resolution:* (A) two successful **Counter-Sweep** ops here end the hunt; (B) feed a false defector via **Disinformation** (20 IP) — success: Kestrel Intelligence Activity −8; failure: +5 Exposure; (C) freeze all Vespria ops for 120 days — the pattern decays on its own.

> New Canon: The Signals College bonus; Notables Edwin Harrowgate, Marged Croft, Isolde Ferrers; 600-day cycle, first election Day 470.

---

### ZAROVA

---

#### 4.5 Velgrad (VEL) — Zarova

*The palace has a thousand doors and one occupant. Both numbers are negotiable.*

**Identity.** Velgrad is the old imperial core: marble ministries, parade boulevards, and a security service that files reports on the weather. Power is personal — the Premier rules through balanced rival services and a court of families who remember the empire fondly and each other suspiciously. The economy runs on extraction, armaments, and gray finance laundered through friendlier coasts. Public life is quiet because the alternative is documented. Everyone is waiting for the succession; the Premier is waiting longest of all.

TUNING: VEL-START
| Stat | Value |
|---|---|
| Population (M) | 196 |
| Stability | 62 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 58 |
| Infrastructure | 64 |
| Public Confidence | 34 |
| Intelligence Activity | 90 |
| Development | Tier 3 |
| Regional Events (start) | — |
| Government | Security-state autocracy (the Premiership) |
| Election cadence | No elections — succession/coup dynamics (see below) |
| First election | — |

**Governance (autocracy).** No ballots. A **Succession Window** (30 days) opens when either (a) the Premier-health event fires (weighted RNG, expected once per ~720 days, events stream), or (b) Stability <30 for 60 consecutive days (coup window). During a window the court factions bid for outside backing; outcomes are set by the Palace Doors bonus and `07-politics-elections.md` succession rules.

**Regional Bonus — Palace Doors.**

TUNING: VEL-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous; amplified during a Succession Window |
| Effect | **Leverage Dossier** IP cost −33% in Velgrad; a hidden **Court Ledger** meter (0–100, +5 per successful op here, −3/month decay) is revealed at Influence ≥25; during a Succession Window ALL Influence and Resistance changes in Velgrad are ×2, and if Court Ledger ≥60 you may install your candidate (one-time: Influence +20, Intelligence Activity −10) |
| UI surface | Palace-door badge; Court Ledger appears as a fourth bar on the Region panel once revealed; Succession Window announced via news ticker and a gold Flashpoint |
| Interactions | Operations (Leverage pricing, op-fed meter), events (succession triggers), Resistance (window amplification), news feed |

**Cultural tags.** `surveillance-state`, `state-media`, `security-heavy`, `low-trust`

**Notables.**
- Leader: **Premier Davor Volkun** — has outlived four designated heirs; keeps the fifth unnamed.
- Journalist: **Vesna Orlic** — exiled broadcaster; her evening bulletin is treason to watch and everyone watches.
- Wildcard: **General Piotr Kassian** — palace kingmaker; loyal to the institution of himself.

**Storyline — "Palace of Mirrors."**
1. *Setup:* Premier Volkun's health falters; Kassian and the security chief begin circling each other.
2. *Escalation:* a Succession Window opens; both factions solicit foreign backing, and Velgrad Intelligence Activity +10 as every service in Orbis leans in.
3. *Resolution:* (A) back Kassian — success: Influence +20, Intelligence Activity −10; (B) back the security chief — Stability +10 but `state-media` hardens (Media Doctrine −25% here becomes −40% for 360 days); (C) stall both — Stability −15, Resistance +10, Windfall spawn ×2 in Velgrad for 90 days.

> New Canon: Palace Doors bonus and the Court Ledger meter; Velgrad succession/coup rules; Notables Davor Volkun, Vesna Orlic, Piotr Kassian.

---

#### 4.6 Ostrenia (OST) — Zarova

*The furnaces built the empire. The empire left. The furnaces are still owed back pay.*

**Identity.** Ostrenia is the rust-belt of Zarova: smelter cities, freight plains, and a workforce that remembers being indispensable. Privatization handed the mills to a handful of oligarchs; the unions kept the streets. Politics is a shoving match between labor blocs, oligarch parties, and a thin reformist center that wins just often enough to be blamed for everything. The economy is heavy industry with deferred maintenance. Discontent here is not a mood — it is infrastructure.

TUNING: OST-START
| Stat | Value |
|---|---|
| Population (M) | 146 |
| Stability | 48 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 46 |
| Infrastructure | 58 |
| Public Confidence | 30 |
| Intelligence Activity | 52 |
| Development | Tier 3 |
| Regional Events (start) | **Wage Strikes** (§3) |
| Government | Parliamentary republic (fragmented) |
| Election cadence | 480 days |
| First election | Day 90 |

**Governance.** Fragmented parliaments; no-confidence votes common. The Day 90 election is the campaign's first electoral test.

**Regional Bonus — Rust Dividend.**

TUNING: OST-BONUS
| Field | Specification |
|---|---|
| Trigger | Ostrenia Stability band, checked daily |
| Effect | While Stability 20–49: Influence growth +0.10/day (discontent recruits) and Economy −1/month drift; while Stability <20 (Unrest): the dividend inverts — Resistance +2/month instead; while Stability ≥50: no effect |
| UI surface | Furnace badge on Region panel, lit amber in the dividend band, red when inverted |
| Interactions | Stability (band logic), Influence growth, Resistance, Economy monthly tick |

**Cultural tags.** `civic-protest`, `oligarchic`, `low-trust`

**Notables.**
- Leader: **First Minister Karol Brezan** — reformist by conviction, hostage by arithmetic.
- Journalist: **Tomasz Vilk** — strike-paper editor; typesets grievances into movements.
- Wildcard: **Matvei Oren** — smelter oligarch; owns three parties and rents a fourth.

**Storyline — "The Long Winter Strike."**
1. *Setup:* Oren cuts wages across the smelter towns; the Wage Strikes event escalates and Vilk's paper goes daily.
2. *Escalation:* strikes spread along freight lines — a Flashpoint per affected city; if The Meridian Files is active, Vilk's coverage feeds it (+1 Exposure).
3. *Resolution:* (A) **Financial Injection** to settle (−25 IP): Public Confidence +8, strikes end; (B) back Oren's crackdown: Stability +5 for 60 days, then Resistance +12; (C) covertly fund the strikers: Influence +10, Resistance −5, but +2 Exposure.

> New Canon: Rust Dividend bonus; Notables Karol Brezan, Tomasz Vilk, Matvei Oren; 480-day cycle, first election Day 90.

---

#### 4.7 Tirvala (TIR) — Zarova

*A small country with large neighbors learns to read maps the way others read wills.*

**Identity.** Tirvala is a young democracy assembled from the borderlands three decades ago and reminded of it weekly. Velgrad calls it a security concern; Vespria calls it a partner; Tirvalans call it home and keep their documents current. Institutions are new, earnest, and understaffed; every judge under forty was trained abroad. The economy is transit fees, light manufacturing, and software subcontracting. National identity is the one commodity in surplus.

TUNING: TIR-START
| Stat | Value |
|---|---|
| Population (M) | 54 |
| Stability | 54 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 44 |
| Infrastructure | 50 |
| Public Confidence | 46 |
| Intelligence Activity | 60 |
| Development | Tier 3 |
| Regional Events (start) | — |
| Government | Semi-presidential republic |
| Election cadence | 420 days |
| First election | Day 60 |

**Governance.** Frequent, volatile elections; the Day 60 vote is the game's earliest, an intended tutorial beat for **Election Levers**.

**Regional Bonus — Buffer Dynamics.**

TUNING: TIR-BONUS
| Field | Specification |
|---|---|
| Trigger | Weekly check of neighbors (Solmara, Ostrenia, Velgrad, Drazna) |
| Effect | If ≥2 land neighbors have your Influence ≥40, Tirvala gains +0.5 Influence/week gravity drift; each Tirvala election receives a ±10% swing toward the political lean of the neighbor where your Influence is highest (hostile neighbors pull the swing against you) |
| UI surface | Compass badge on Region panel showing which neighbors currently exert pull; swing preview on the election popup |
| Interactions | Adjacency/spread graph, elections (`07-politics-elections.md`), Influence growth |

**Cultural tags.** `high-trust`, `civic-protest`, `frontier`

**Notables.**
- Leader: **President Ruta Kalvane** — steers between giants with a customs officer's patience.
- Judge: **Justice Andris Vel** — constitutional court anchor; rules against whoever is strongest that week.
- Wildcard: **Dovile Kraste** — student-movement organizer; can fill the capital square in four hours.

**Storyline — "The Squeeze."**
1. *Setup:* Velgrad demands a security pact; Vespria dangles market access; the Day 60 election becomes a referendum on which map to join.
2. *Escalation:* foreign operations flood in — Intelligence Activity +10; Kraste's movement holds nightly vigils (Flashpoint).
3. *Resolution:* (A) **Election Levers** for the neutral bloc — Influence +12, both giants back off; (B) let the Velgrad-aligned bloc win — elections suspend for 720 days, `state-media` tag added; (C) let the Vespria-aligned bloc win — `press-freedom` tag added (exposé chance +30% here thereafter).

> New Canon: Buffer Dynamics bonus; Notables Ruta Kalvane, Andris Vel, Dovile Kraste; 420-day cycle, first election Day 60; storyline outcomes can add tags to Tirvala.

---

#### 4.8 Drazna (DRA) — Zarova

*The passes have three prices: the posted toll, the real toll, and what it costs to ask about the difference.*

**Identity.** Drazna is a wall of mountains between Zarova and Khaldera, governed — loosely — by an assembly the valley clans send delegates to when the weather permits. Smuggling is the true national industry: fuel north, electronics south, people both ways. Loyalty runs by kinship, then valley, then whatever was agreed at the last wedding. The state owns the flag, the clans own the passes. Cash clears faster than ideology at every altitude.

TUNING: DRA-START
| Stat | Value |
|---|---|
| Population (M) | 18 |
| Stability | 42 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 32 |
| Infrastructure | 28 |
| Public Confidence | 25 |
| Intelligence Activity | 38 |
| Development | Tier 2 |
| Regional Events (start) | **Smuggling Boom** (§3) |
| Government | Clan confederacy with elected Assembly of the Passes |
| Election cadence | 600 days |
| First election | Day 380 |

**Governance.** Assembly elections are brokered by clan heads; turnout follows the snowline. Election swings here respond more to **Leverage Dossier** than to **Media Blitz**.

**Regional Bonus — Gray Corridor.**

TUNING: DRA-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous for spread; per-op for staging |
| Effect | All land routes touching Drazna carry ×2 spread (Influence and Resistance); ops targeting a Drazna-adjacent region may be "staged" from Drazna for −10 pp risk, but each staged op adds +1 **Corridor Load** (each Load = +1 Intelligence Activity in Drazna, decaying −1/month) |
| UI surface | Mule-track badge; staging toggle in the ops launcher when a Drazna-adjacent target is selected; Corridor Load shown as a stacked counter on the Region panel |
| Interactions | Routes/spread graph, Operations (staging & risk), Intelligence Activity, Resistance (the ×2 cuts both ways) |

**Cultural tags.** `clan-networks`, `frontier`, `low-trust`

**Notables.**
- Leader: **Speaker Luan Gjerak** — chairs the Assembly by owing every clan exactly one favor.
- Journalist: **Mirela Doku** — mountain-radio host; her transmitter has been "struck by lightning" nine times.
- Wildcard: **Zef Malota** — smuggling prince; his tariff schedule is more stable than the government's.

**Storyline — "The Pass Tolls."**
1. *Setup:* Malota's clan triples tolls on the high passes; freight backs up on both sides of the mountains.
2. *Escalation:* Ashkara threatens to close the border; clan skirmishes cost Drazna Stability −8 and spawn a Flashpoint per pass.
3. *Resolution:* (A) buy Malota (20 IP) — Gray Corridor spread becomes ×3 for 180 days; (B) **Counter-Sweep** the passes — corridor suspended 90 days, Intelligence Activity −10; (C) broker a clan council through Speaker Gjerak — Influence +8, Stability +6.

> New Canon: Gray Corridor bonus and the Corridor Load counter; Notables Luan Gjerak, Mirela Doku, Zef Malota; 600-day cycle, first election Day 380.

---

### KHALDERA

---

#### 4.9 Qassara (QAS) — Khaldera

*A city that taxed a canal into a skyline, and is now trying to tax the future.*

**Identity.** Qassara is a gleaming city-state astride the canal that bears its name — the hinge between the Vespran Sea and the Suvarn Gulf. The Sovereign rules through the Council of the Ledger, a cabinet of fund managers with diplomatic passports. Oil paid for the towers; the sovereign fund is buying what comes after: chip fabs, desalination patents, orbital downlinks. The resident workforce outnumbers citizens six to one and votes never. Everything works, gleams, and is monitored.

TUNING: QAS-START
| Stat | Value |
|---|---|
| Population (M) | 17 |
| Stability | 84 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 88 |
| Infrastructure | 92 |
| Public Confidence | 60 |
| Intelligence Activity | 74 |
| Development | Tier 4 |
| Regional Events (start) | — |
| Government | Merchant-sovereign autocracy (Council of the Ledger) |
| Election cadence | No elections — succession dynamics (see below) |
| First election | — |

**Governance (autocracy).** No ballots. Succession triggers: (a) scripted Sovereign-health event window opening ~Day 900 (events stream), or (b) a successful **Leverage Dossier** against the Sovereign. The Council of the Ledger then elevates an heir; if your Qassara Influence ≥50 during succession you pick the heir (one-time Influence +15, else RNG heir with ±10 Stability swing).

**Regional Bonus — Sovereign Ledger.**

TUNING: QAS-BONUS
| Field | Specification |
|---|---|
| Trigger | Monthly tick, requires Qassara Influence ≥60 and the Qassara Canal open (§6.2) |
| Effect | Gain IP = floor(Qassara Economy ÷ 10) each month (Economy 88 → 8 IP/month); yield suspended while the Canal is closed |
| UI surface | Coin-stack badge on Region panel; monthly yield appears as a small gold pulse on the IP counter with a Qassara glyph |
| Interactions | IP economy (`04-influence-economy.md` must budget this source), Economy stat, Qassara Canal gate (§6.2), monthly tick |

**Cultural tags.** `surveillance-state`, `trade-hub`, `state-media`, `maritime`

**Notables.**
- Leader: **Sovereign Nadim Rasal** — audits his ministers personally; affection is a rounding error.
- Journalist: **Laila Menassa** — offshore-press columnist; publishes from a jurisdiction the Sovereign can't buy. Yet.
- Wildcard: **Fahd Elmiri** — sovereign-fund director; owns 2% of everything you were planning to own.

**Storyline — "The Canal Audit."**
1. *Setup:* an international consortium demands an audit of canal toll routing; some of those tolls have been routing to you.
2. *Escalation:* if Exposure ≥40, The Meridian Files attaches a reporting team — +1 Exposure per 30 days while the audit runs; Commission Aletheia cites the audit in its charter if Exposure ≥80.
3. *Resolution:* (A) **Disinformation** against the auditors — audit collapses, +2 Exposure risk on failure; (B) open the books — Public Confidence +10, Sovereign Ledger yield −25% for 360 days; (C) **Leverage Dossier** on the lead auditor — audit ends quietly; failure costs +4 Exposure.

> New Canon: Sovereign Ledger bonus; Council of the Ledger; Qassara succession rules; Notables Nadim Rasal, Laila Menassa, Fahd Elmiri.

---

#### 4.10 Meknara (MEK) — Khaldera

*Empires ask Meknara for blessings the way banks ask auditors for signatures — resentfully, and always.*

**Identity.** Meknara is the ancient scholarly capital of the desert belt: seminaries, archives, and courts of arbitration whose rulings carry moral weight far beyond its borders. It commands little hard power and enormous soft power — a communiqué from the Curatorium can shift public sentiment across Khaldera in a news cycle. The economy is modest: manuscripts, pilgrimage-adjacent tourism, arbitration fees, dates. Its politics are collegial, slow, and conducted in footnotes. Meknara cannot be bought, but it can be argued with, which is more expensive.

TUNING: MEK-START
| Stat | Value |
|---|---|
| Population (M) | 96 |
| Stability | 70 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 48 |
| Infrastructure | 52 |
| Public Confidence | 72 |
| Intelligence Activity | 56 |
| Development | Tier 3 |
| Regional Events (start) | — |
| Government | Collegial republic (the Curatorium) |
| Election cadence | 720 days (Curatorium conclave — indirect election) |
| First election | Day 560 |

**Governance.** The conclave elects the First Curator from the colleges; **Media Blitz** has half effect on conclaves, **Leverage Dossier** and Culture Doctrine synergies dominate (details in `07-politics-elections.md`).

**Regional Bonus — Voice of the Archives.**

TUNING: MEK-BONUS
| Field | Specification |
|---|---|
| Trigger | Any Public Confidence change in Meknara (event, op, or drift); Doctrine discount gated on Meknara Influence ≥40 |
| Effect | Public Confidence changes in Meknara echo to the other three Khaldera regions (Qassara, Ashkara, Awran) at 25% magnitude, same sign; while Influence ≥40 here, **Culture** Doctrine node IP costs −20% |
| UI surface | Speaking-scroll badge; echo effects render as brief teal ripples from Meknara to affected regions on the map |
| Interactions | Public Confidence stat (cross-region coupling), Doctrines (Culture pricing), events (echoed swings), The Order Archetype synergy (canon §5.2) |

**Cultural tags.** `scholarly`, `high-trust`, `aging`

**Notables.**
- Leader: **First Curator Hala Nurem** — speaks last in every debate and thereby wins it.
- Judge: **Arbiter Kasim Douri** — chief of the arbitration courts; his silences are citable precedent.
- Wildcard: **Selin Marwa** — seminar firebrand; wants the archives opened, all of them, including yours.

**Storyline — "The Locked Archive."**
1. *Setup:* archivists surface pre-imperial files naming a predecessor organization uncomfortably like yours.
2. *Escalation:* the Curatorium schedules a publication vote; Selin Marwa campaigns for full release; scholars split the colleges.
3. *Resolution:* (A) endow the archive wing (30 IP) — files sealed, Influence +10, `scholarly` Doctrine bonus rises to +40% for 360 days; (B) steal the files (Operation, High risk) — success removes the threat, failure +5 Exposure; (C) publication — +3 Exposure, but Meknara Public Confidence −10, softening later entry.

> New Canon: Voice of the Archives bonus; the Curatorium and First Curator office; Notables Hala Nurem, Kasim Douri, Selin Marwa; 720-day conclave, first Day 560.

---

#### 4.11 Ashkara (ASH) — Khaldera

*Every family owns a uniform. The question at every table is whose war it will be worn to.*

**Identity.** Ashkara is a militarized republic built along a tense mountain frontier with Drazna and a contested inland line with Awran. Conscription is universal, the officer corps is the true middle class, and defense procurement is industrial policy. Civilian politicians govern at the army's pleasure and everyone signs the fiction otherwise. The economy is arms, cement, and hard-currency remittances from veterans working security abroad. Threat is the national narrative; occasionally it is even true.

TUNING: ASH-START
| Stat | Value |
|---|---|
| Population (M) | 160 |
| Stability | 56 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 50 |
| Infrastructure | 60 |
| Public Confidence | 40 |
| Intelligence Activity | 82 |
| Development | Tier 3 |
| Regional Events (start) | **Border Standoff** (§3) |
| Government | Militarized republic (managed elections) |
| Election cadence | 540 days |
| First election | Day 500 |

**Governance.** Elections run on schedule, but if Stability <35 on election day there is a 40% chance the ballot is annulled and a junta interregnum holds power until the next cycle (region counts as autocratic for that period; coup dynamics per `07-politics-elections.md`).

**Regional Bonus — Garrison Compact.**

TUNING: ASH-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous for the Doctrine multiplier; every 180 days for the Border Flare |
| Effect | **Security** Doctrine node effects ×1.5 in Ashkara. Every 180 days a **Border Flare** choice event fires: pay 15 IP to defuse (no effect), or accept Stability −5; if your Ashkara Influence ≥60 a third option unlocks — redirect the flare, adding +10 Intelligence Activity (modifier, 180 days) to one adjacent region of your choice |
| UI surface | Crossed-rifles badge; Border Flare arrives as a choice popup plus a Flashpoint on the frontier; redirect targets picked on the map |
| Interactions | Doctrines (Security multiplier), events (flare cycle, replaces/refreshes the Border Standoff start event), Stability, Intelligence Activity (redirect), adjacency |

**Cultural tags.** `security-heavy`, `state-media`, `youth-bulge`

**Notables.**
- Leader: **Marshal Ilhan Derem** — president, field marshal, and his own defense minister; delegates only blame.
- Journalist: **Ayla Vezir** — frontline correspondent; the censors cut her copy, her photographs cut back.
- Wildcard: **Colonel Baraz Okte** — veterans' bloc chief; commands loyalty the Marshal must rent.

**Storyline — "The Border Flare."**
1. *Setup:* a patrol clash on the Drazna line kills conscripts; funerals become rallies.
2. *Escalation:* Marshal Derem mobilizes reserves; conscription riots cost Stability −10; Ayla Vezir's dispatches go global (+1 Exposure if The Meridian Files is active).
3. *Resolution:* (A) feed de-escalating intelligence to the general staff — Influence +8 with the officer corps; (B) stoke the crisis — Drazna Stability −10, Windfall spawn ×2 in Ashkara for 90 days; (C) ignore — 25% chance the next election is annulled (junta interregnum).

> New Canon: Garrison Compact bonus and the Border Flare cycle; annulment/junta rule; Notables Ilhan Derem, Ayla Vezir, Baraz Okte; 540-day cycle, first election Day 500.

---

#### 4.12 Awran (AWR) — Khaldera

*The map shows one country. The land shows forty routes, twelve councils, and a horizon that votes with its feet.*

**Identity.** Awran is the vast interior of Khaldera: steppe, salt desert, and mineral fields nobody has finished counting. The nomad federations run their own law along the herding routes; the nominal capital administers whatever stands still long enough. Surveyors, concession hunters, and three foreign intelligence services share the good hotels. Wealth is underfoot and sovereignty is seasonal. Whoever builds the roads will own what the roads reach — the councils know this, and bargain accordingly.

TUNING: AWR-START
| Stat | Value |
|---|---|
| Population (M) | 74 |
| Stability | 38 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 30 |
| Infrastructure | 20 |
| Public Confidence | 28 |
| Intelligence Activity | 30 |
| Development | Tier 1 |
| Regional Events (start) | **Resource Rush** (§3) |
| Government | Nomad federation (Grand Camp Assembly) |
| Election cadence | 540 days (Assembly convocation) |
| First election | Day 260 |

**Governance.** The Grand Camp Assembly convenes every 540 days to elect the Convener; turnout and outcome weight by council favor, not media (Media Blitz half effect; Infiltrate and Financial Injection double election weight — `07-politics-elections.md`).

**Regional Bonus — Open Range.**

TUNING: AWR-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous; cap-lift condition checked daily |
| Effect | Influence growth in Awran ignores the Infrastructure damping term entirely; Influence is hard-capped at 70 until Awran Infrastructure ≥40; when the cap lifts, Awran's Development rises permanently to Tier 2 and a Windfall spawns at 2× standard value |
| UI surface | Horizon badge; the cap renders as a hatched zone on the Region panel Influence bar with tooltip "Build the roads" |
| Interactions | Influence growth formula (`03-simulation.md` damping term), Infrastructure stat (Financial Injection and Infrastructure Doctrine raise it), Development tier, Windfalls |

**Cultural tags.** `clan-networks`, `frontier`, `resource-economy`

**Notables.**
- Leader: **Convener Altan Berkut** — elected by twelve councils, obeyed by nine, humored by three.
- Journalist: **Saran Odval** — steppe chronicler; files by satellite phone from wherever the story grazes.
- Wildcard: **Erden Tal** — concession hunter; sells the same survey to three buyers and calls it market-making.

**Storyline — "The Survey Teams."**
1. *Setup:* foreign survey teams confirm a continental-scale deposit of sable ore; Erden Tal starts an auction with no rules.
2. *Escalation:* a concession scramble begins — Intelligence Activity +10; two councils threaten to secede from the Assembly (Flashpoint).
3. *Resolution:* (A) buy the master survey (25 IP) — all future **Financial Injection** ops in Awran +50% effect; (B) back the councils' veto — Influence growth −25% here for 360 days but Stability +10; (C) feed the scramble — Economy +10, Stability −10, Windfall spawn ×2 for 360 days.

> New Canon: Open Range bonus and its Development-tier promotion; the Grand Camp Assembly and Convener office; sable ore as Orbis's strategic mineral; Notables Altan Berkut, Saran Odval, Erden Tal.

---

### SUVARNA

---

#### 4.13 Chandara (CHA) — Suvarna

*One point eight billion people, twenty-two official languages, and no lever long enough to move all of them at once.*

**Identity.** Chandara is the billion-person federal democracy of the southeast: a subcontinent of states that agree on cricket-equivalent sports, film idols, and little else. Every election is the largest logistical event in Orbis; every coalition is a weather system. The economy runs from ox-cart to orbital in a single supply chain — services, pharma, film, and a boisterous informal sector. Institutions are loud, contested, and surprisingly durable. Chandara cannot be captured; it can only be courted, endlessly, in every language at once.

TUNING: CHA-START
| Stat | Value |
|---|---|
| Population (M) | 1815 |
| Stability | 58 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 56 |
| Infrastructure | 48 |
| Public Confidence | 50 |
| Intelligence Activity | 58 |
| Development | Tier 3 |
| Regional Events (start) | — |
| Government | Federal parliamentary democracy |
| Election cadence | 600 days |
| First election | Day 130 |

**Governance.** Massive multi-bloc contests; election events here always present three outcome options, never two (see bonus).

**Regional Bonus — The Unbossable.**

TUNING: CHA-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous |
| Effect | All per-region Doctrine modifiers apply at ×0.5 in Chandara; instead, each Doctrine tree in which you own ≥1 node grants +0.02/day Influence growth here (max +0.20/day with all ten trees); Chandara election popups always offer three outcomes |
| UI surface | Mosaic badge; Region panel shows a ten-cell "Mosaic meter" lighting one cell per Doctrine tree counted |
| Interactions | Doctrines (breadth incentive across all ten trees), Influence growth, elections (three-way outcomes) |

**Cultural tags.** `press-freedom`, `low-trust`, `youth-bulge`, `civic-protest`

**Notables.**
- Leader: **Prime Minister Ishani Devar** — holds a nine-party coalition together with patronage and astrology-grade scheduling.
- Judge: **Chief Justice Prakash Menik** — hears petitions at dawn; governments set their clocks by his docket.
- Wildcard: **Rukmini Chal** — screen idol turned kingmaker; her endorsement is worth three states.

**Storyline — "A Billion Ballots."**
1. *Setup:* the general election is announced; Rukmini Chal declares she is entering politics, scrambling every bloc's arithmetic.
2. *Escalation:* a media war ignites across the states; each **Media Blitz** you run here has +25% effect but adds +10% exposé chance for 60 days.
3. *Resolution:* (A) back Chal — success: Influence +15, exposé chance +20% for 180 days; (B) back Devar's machine — Influence +8, low risk; (C) engineer a hung parliament — Stability −8, but both sides court you: all op IP costs in Chandara −20% for 360 days.

> New Canon: The Unbossable bonus and the Mosaic meter; three-outcome election rule for Chandara; Notables Ishani Devar, Prakash Menik, Rukmini Chal.

---

#### 4.14 Tsingara (TSI) — Suvarna

*The Party plans in decades, builds in months, and remembers in centuries. It is watching you watch it.*

**Identity.** Tsingara is the one-party developmental state of the north-east: a manufacturing superpower that pours cities the way other countries pour concrete foundations. The Party's legitimacy is delivery — growth, order, and national restoration — audited by a surveillance apparatus with ambitions of its own. Officials rise through provincial scorecards and fall through purges dressed as anti-corruption drives. The economy is the world's factory floor, moving up the value chain by decree. Tsingara does not fear your organization; it intends to acquire your market share.

TUNING: TSI-START
| Stat | Value |
|---|---|
| Population (M) | 1490 |
| Stability | 78 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 76 |
| Infrastructure | 82 |
| Public Confidence | 55 |
| Intelligence Activity | 92 |
| Development | Tier 4 |
| Regional Events (start) | — |
| Government | One-party developmental state |
| Election cadence | No elections — Party Congress every 720 days (first: Day 600) |
| First election | — (Congress Day 600, then every 720) |

**Governance (autocracy).** No ballots. The **Party Congress** (Day 600, then every 720 days) is a succession/purge event: factions contest the Chairmanship; your ops and Court-style favor (via Infiltrate successes here, tracked as **Standing**, +5 per success, −2/month decay, revealed at Influence ≥25) weight the outcome. A losing hard-line faction can trigger a purge event (Intelligence Activity +10 for 180 days).

**Regional Bonus — Mirror Protocol.**

TUNING: TSI-BONUS
| Field | Specification |
|---|---|
| Trigger | Monthly for the ratchet; per failed op for Mirror Trace; once on reaching Dominated |
| Effect | Intelligence Activity +1/month automatically (cap 95); every failed op in Tsingara triggers a **Mirror Trace**: +3 Exposure beyond the base failure amount; on first reaching Dominated (Influence ≥60): global **Heat** −10% and **Counter-Sweep** IP cost −25% everywhere, permanently (their net becomes yours) |
| UI surface | Two-way-mirror badge; Mirror Trace fires a distinct red stinger popup; the Dominated reward posts to the news ticker and Org sheet footer |
| Interactions | Intelligence Activity (ratchet), Exposure (trace), Operations (Counter-Sweep pricing), Org meters (Heat) |

**Cultural tags.** `surveillance-state`, `state-media`, `security-heavy`, `trade-hub`

**Notables.**
- Leader: **Chairman Ruo Ganlin** — plans in five-year increments and grudges in fifty.
- Journalist: **Tan Meixu** — exiled feed-runner; her mirror sites resurrect faster than they are erased.
- Wildcard: **Minister Qiao Renshu** — surveillance czar; the only man in Orbis whose files might rival yours.

**Storyline — "The Mirror Cracks."**
1. *Setup:* Minister Qiao's apparatus detects your infiltration — and instead of reporting it, quietly studies it.
2. *Escalation:* Qiao offers a back channel: mutual non-exposure, data for data; meanwhile the Congress approaches and he needs a win.
3. *Resolution:* (A) accept the pact — Mirror Trace suspended; if Exposure later reaches ≥80, Qiao defects to Commission Aletheia (+8 Exposure); (B) refuse and burn assets — an **Extraction** chain, Influence −15 here; (C) expose Qiao to the Chairman — success: Intelligence Activity −20; failure: +5 Exposure.

> New Canon: Mirror Protocol bonus and the Standing meter; Party Congress cadence (Day 600, then 720); Notables Ruo Ganlin, Tan Meixu, Qiao Renshu.

---

#### 4.15 Maylaru (MAY) — Suvarna

*Ten thousand islands, one rule: the straits stay open, and everyone pays the ferryman something.*

**Identity.** Maylaru is an archipelago trade federation strung across the only sea passage between the Suvarn Gulf and the Coral Vast. Its member islands share a currency, a coast guard, and a genius for arbitrage; its cities are ports first and capitals second. Culture is gloriously syncretic — every conqueror left a cuisine and none left a government that stuck. Politics is federal horse-trading between island blocs, greased by shipping money. Whoever holds the Maylaru Straits holds the throttle of two oceans.

TUNING: MAY-START
| Stat | Value |
|---|---|
| Population (M) | 720 |
| Stability | 62 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 60 |
| Infrastructure | 56 |
| Public Confidence | 48 |
| Intelligence Activity | 50 |
| Development | Tier 3 |
| Regional Events (start) | — |
| Government | Federal presidential republic |
| Election cadence | 540 days |
| First election | Day 420 |

**Governance.** Island-bloc electoral college; shipping interests are the swing vote.

**Regional Bonus — Straits Warden.**

TUNING: MAY-BONUS
| Field | Specification |
|---|---|
| Trigger | Maylaru Influence ≥60 (checked daily); governs the Maylaru Straits gate state (§6.1) |
| Effect | While trigger holds: Straits-gated routes carry ×2 spread for your Influence and ×0 for Resistance (this IS gate state B in §6.1); additionally all Windfalls spawning in Suvarna regions are worth +20% IP |
| UI surface | Lighthouse badge; the Straits chokepoint glyph turns green with a gold rim; Windfall bonus noted on bubble tooltips in Suvarna |
| Interactions | Chokepoint gate (§6.1), routes/spread, Windfalls, Resistance (blockade) |

**Cultural tags.** `maritime`, `trade-hub`, `diaspora-web`, `patronage`

**Notables.**
- Leader: **President Amina Saleko** — balances seven island blocs; keeps a different promise in each port.
- Judge: **Justice Bayu Rasmin** — federation high court; rules on maritime law like a man who owns no boat and trusts no one who does.
- Wildcard: **Dewi Naru** — shipping matriarch; her manifest is the real census of the straits.

**Storyline — "The Straits Rehearsal."**
1. *Setup:* Tsingara stages naval exercises at the mouth of the Maylaru Straits; insurance rates triple overnight.
2. *Escalation:* Straits traffic halves (gate forced to state D, §6.1, for the duration); island blocs split between defiance and accommodation; a Flashpoint per major port.
3. *Resolution:* (A) broker a de-escalation summit (requires Diplomacy Doctrine tier ≥2) — Influence +12 in both Maylaru and Tsingara; (B) let it ride — gate stays closed 90 days, all Suvarna spread frozen on sea routes; (C) stage a false-flag incident (High risk) — success: Maylaru rallies to your proxies, Influence +15; failure: +6 Exposure.

> New Canon: Straits Warden bonus; Notables Amina Saleko, Bayu Rasmin, Dewi Naru; 540-day cycle, first election Day 420.

---

#### 4.16 Okaru (OKA) — Suvarna

*Nothing here is ever refused. It is merely scheduled for consideration, indefinitely, with exquisite courtesy.*

**Identity.** Okaru is a high-tech island nation of formal politeness and deep conventions: robotics, precision optics, and a service culture engineered to the micron. Its population is the oldest in Orbis; its politics is a decades-long conversation among factions of a single broad party, punctuated by ritual resignations. Change happens slowly, completely, and without acknowledgment that anything changed. Corruption exists but is procedural, seasonal, and impeccably documented. Foreign influence is neither welcomed nor rejected — it is absorbed, formatted, and filed.

TUNING: OKA-START
| Stat | Value |
|---|---|
| Population (M) | 128 |
| Stability | 88 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 80 |
| Infrastructure | 94 |
| Public Confidence | 62 |
| Intelligence Activity | 64 |
| Development | Tier 5 |
| Regional Events (start) | — |
| Government | Parliamentary constitutional state |
| Election cadence | 480 days |
| First election | Day 450 |

**Governance.** Single-party-dominant parliament; elections shuffle factions more than policy (swing cap via `aging` tag).

**Regional Bonus — Formal Channels.**

TUNING: OKA-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous; floor activates once Influence ≥40 is first reached |
| Effect | All ops in Okaru take +50% duration but −15 pp risk (minimum 5%); once your Influence here reaches 40, it never decays below 40 for the rest of the run (conventions hold) — Resistance can still rise, but erosion and event losses cannot push Influence under the floor |
| UI surface | Seal-and-ribbon badge; the floor renders as a hatch mark at 40 on the Region panel Influence bar |
| Interactions | Operations (duration/risk trade), Influence decay/erosion (Grip interactions in `03-simulation.md`), Resistance (can still contest above the floor) |

**Cultural tags.** `high-trust`, `aging`, `insular`, `state-media`

**Notables.**
- Leader: **Prime Minister Arata Kishimo** — fourth premiership; resigns beautifully and returns inevitably.
- Journalist: **Yui Kanaza** — procedural-scandal specialist; destroys careers using only public records and patience.
- Wildcard: **Chairman Sozen Maru** — reclusive robotics patriarch; his factories vote in every ministry.

**Storyline — "The Protocol Scandal."**
1. *Setup:* a procurement scandal implicates the minister your network spent a year cultivating.
2. *Escalation:* Editor Kanaza follows the paper trail with terrifying politeness; each 30 days it runs, +1 Exposure.
3. *Resolution:* (A) ritual resignation — Influence −8, threat ends cleanly; (B) **Disinformation** on the trail — operates at −25% effect here (`high-trust`), +3 Exposure on failure; (C) **Leverage Dossier** to promote a successor from within your network — success: Influence +12.

> New Canon: Formal Channels bonus and the Influence-40 floor; Notables Arata Kishimo, Yui Kanaza, Sozen Maru; 480-day cycle, first election Day 450.

---

### TEMBALA

---

#### 4.17 Kwahari (KWA) — Tembala

*The mountains are full of the future — cobalt-bright and lawyer-dark. The permits are full of everything else.*

**Identity.** Kwahari is the mineral spine of Tembala: highland pits, company towns, and a capital that runs on concession revenue and dispute arbitration. Half the world's electric future is under its soil, and half its cabinet has a cousin in mining logistics. Boomtowns swell faster than any registry can count; safety inspectors are outnumbered and occasionally outlived. Politics is presidential, transactional, and improving — slowly — under the glare of a fierce young press. The money is real, the growth is real, and so is the hole it comes out of.

TUNING: KWA-START
| Stat | Value |
|---|---|
| Population (M) | 400 |
| Stability | 46 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 42 |
| Infrastructure | 34 |
| Public Confidence | 32 |
| Intelligence Activity | 40 |
| Development | Tier 2 |
| Regional Events (start) | **Concession Auction** (§3) |
| Government | Presidential republic |
| Election cadence | 600 days |
| First election | Day 240 |

**Governance.** Winner-take-all presidency; mining money is the campaign-finance system.

**Regional Bonus — Concession Web.**

TUNING: KWA-BONUS
| Field | Specification |
|---|---|
| Trigger | Each successful **Financial Injection** in Kwahari |
| Effect | Grants a permanent **Concession** stack (max 5): each stack = +2 Economy, +3 Influence immediately, and +0.02/day Influence growth; while The Meridian Files is active (Exposure ≥40), each stack also adds +0.1 Exposure/month; stacks can be wiped by the nationalization storyline outcome |
| UI surface | Deed-stamp badge with stack pips on the Region panel; Exposure drip itemized in the World sheet Reckoning tab |
| Interactions | Operations (Financial Injection), Exposure/The Meridian Files phase, Economy stat, events (nationalization) |

**Cultural tags.** `resource-economy`, `youth-bulge`, `low-trust`, `frontier`

**Notables.**
- Leader: **President Tendai Mokolo** — reelected on roads and power lines; audited by nobody he didn't appoint.
- Journalist: **Abeni Kasoro** — mining-ledger reporter; counts the dead the ministries round down.
- Wildcard: **Baraka Simel** — boomtown labor prophet; his rallies close pits faster than cave-ins.

**Storyline — "The Ledger of Pits."**
1. *Setup:* Abeni Kasoro publishes casualty tallies from unlicensed mines, with concession paperwork attached — some of it traceable to you.
2. *Escalation:* boomtown riots (Stability −8, Flashpoints at three pits); a nationalization bill enters parliament.
3. *Resolution:* (A) fund visible mine-safety reform (25 IP) — Public Confidence +12, Influence +8; (B) buy the ministry review — Influence +10 but +2 Exposure; (C) nationalization passes — ALL Concession stacks wiped, Resistance −10 (grievance spent).

> New Canon: Concession Web bonus; Notables Tendai Mokolo, Abeni Kasoro, Baraka Simel; 600-day cycle, first election Day 240.

---

#### 4.18 Mbaza (MBA) — Tembala

*A city that adds a Norvela of people every decade and an Arlenne of ambition every year.*

**Identity.** Mbaza is Tembala's coastal megacity state: a skyline of cranes over districts that build themselves faster than the master plan can object. Its median citizen is 19, banks by phone, and holds three jobs, two of them apps. Startups and shanties share transformers; the port cannot expand fast enough and does anyway. Politics is presidential, noisy, and refreshingly cheap to enter — this year's street organizer is next year's minister. Everything is early-stage here, including the state.

TUNING: MBA-START
| Stat | Value |
|---|---|
| Population (M) | 510 |
| Stability | 52 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 54 |
| Infrastructure | 40 |
| Public Confidence | 38 |
| Intelligence Activity | 42 |
| Development | Tier 2 |
| Regional Events (start) | — |
| Government | Presidential republic |
| Election cadence | 540 days |
| First election | Day 180 |

**Governance.** High-energy presidential contests; turnout young and volatile.

**Regional Bonus — Leapfrog.**

TUNING: MBA-BONUS
| Field | Specification |
|---|---|
| Trigger | Economy ≥65 AND Infrastructure ≥50 sustained for 90 consecutive days (tracker resets if either drops below) |
| Effect | Development rises +1 tier (repeatable, max Tier 4); each rise: spawn a Windfall at 2× standard value, Public Confidence +5, and the Influence-growth Development-match term recalculates |
| UI surface | Springboard badge with a 90-day progress ring on the Region panel; tier-up fires a news-ticker headline and map celebration FX |
| Interactions | Development tier (only region that can climb twice), Economy/Infrastructure stats (Financial Injection & Infrastructure Doctrine feed the trigger), Windfalls, Influence growth (dev-match) |

**Cultural tags.** `youth-bulge`, `trade-hub`, `civic-protest`, `low-trust`

**Notables.**
- Leader: **President Dara Okoye** — campaigns in four languages and governs in spreadsheets.
- Journalist: **Ifeko Balu** — streetwire editor; her feed reaches the districts before the police radio does.
- Wildcard: **Sefu Andaza** — super-app founder; his payments platform is the de facto second currency.

**Storyline — "The Super-App."**
1. *Setup:* Sefu Andaza's payments app crosses 60% adult adoption; the state, Tsingara, and you all want it.
2. *Escalation:* a regulatory seizure bill stalls in committee; Andaza shops the company; Intelligence Activity +8 as rival services bid covertly.
3. *Resolution:* (A) acquire it quietly (40 IP) — all Media and Technology Doctrine effects in Mbaza +30% permanently; (B) the state seizes it — Public Confidence −10, `surveillance-state` tag added to Mbaza; (C) Tsingara buys it — Mbaza Intelligence Activity +10 (modifier, permanent).

> New Canon: Leapfrog bonus (double-promotable Development); Notables Dara Okoye, Ifeko Balu, Sefu Andaza; 540-day cycle, first election Day 180; storyline can add a tag to Mbaza.

---

#### 4.19 Zerimba (ZER) — Tembala

*The river feeds four regions and forgives none of them.*

**Identity.** Zerimba is the river-basin agrarian giant of Tembala — the continent's breadbasket and its slowest-burning argument. Land tenure is a palimpsest: customary title, colonial-era grants, post-independence redistribution, and last year's agribusiness leases, all overlapping and all armed with paperwork. Harvests set the political calendar; a bad flood year has ended more governments than any opposition. The parliament is genuinely plural and genuinely deadlocked. Whoever settles the land question inherits the continent's pantry.

TUNING: ZER-START
| Stat | Value |
|---|---|
| Population (M) | 680 |
| Stability | 50 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 38 |
| Infrastructure | 30 |
| Public Confidence | 36 |
| Intelligence Activity | 32 |
| Development | Tier 2 |
| Regional Events (start) | **Land Dispute** (§3) |
| Government | Parliamentary republic |
| Election cadence | 600 days |
| First election | Day 520 |

**Governance.** Rural-urban split parliaments; land blocs decide coalitions.

**Regional Bonus — Granary Keystone.**

TUNING: ZER-BONUS
| Field | Specification |
|---|---|
| Trigger | Monthly tick (support flow); instant on Stability crossing below 20 (shock) |
| Effect | While Zerimba Stability ≥50: all land-adjacent regions (Sonhara, Mbaza, Kwahari) gain +1 Stability/month; if Zerimba Stability drops below 20: ALL four Tembala regions take −5 Stability immediately (food shock; 90-day cooldown before it can re-fire) |
| UI surface | Sheaf badge; support flow drawn as faint gold threads to neighbors on the map; food shock fires a red banner event popup |
| Interactions | Stability system (regional coupling), adjacency graph, events (shock), Resistance (shock feeds `06-resistance.md` growth triggers) |

**Cultural tags.** `agrarian`, `high-trust`, `civic-protest`

**Notables.**
- Leader: **President Lusa Ndoto** — agronomist by training; treats parliament like an irrigation problem.
- Judge: **Justice Halima Serwa** — land-tribunal chief; her docket is the national map, annotated in grievances.
- Wildcard: **Josea Tumba** — delta land tribune; marches with title deeds in one hand and a megaphone in the other.

**Storyline — "The Delta Charter."**
1. *Setup:* Josea Tumba's land march reaches the capital with a charter demanding tenure reform.
2. *Escalation:* parliament splits; planting season stalls — Economy −2/month while the standoff holds; Flashpoint at the delta.
3. *Resolution:* (A) back the charter — Stability +10, Public Confidence +10, landowner backlash Resistance +5; (B) back the landowners — Economy +5, Resistance +10; (C) engineer a compromise via **Election Levers** — Influence +12, both prior effects at half strength.

> New Canon: Granary Keystone bonus and the food-shock rule; Notables Lusa Ndoto, Halima Serwa, Josea Tumba; 600-day cycle, first election Day 520.

---

#### 4.20 Sonhara (SON) — Tembala

*Where the desert meets the road, everything is in transit: people, power, sunlight itself.*

**Identity.** Sonhara is the desert-edge federation at Tembala's northern rim — the land bridge to Khaldera and the crossroads for every migration, caravan, and transmission line between two continents. Its member provinces are held together by revenue sharing and the shared certainty that alone they are landlocked, poor, or both. The solar frontier is real: sun-farm concessions could power three regions if the financing and the politics ever align. Half the population is on the move seasonally; the census is a genre of fiction. Borders here are lines the wind redraws.

TUNING: SON-START
| Stat | Value |
|---|---|
| Population (M) | 360 |
| Stability | 44 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 34 |
| Infrastructure | 26 |
| Public Confidence | 30 |
| Intelligence Activity | 34 |
| Development | Tier 2 |
| Regional Events (start) | **Migration Wave** (§3) |
| Government | Federal council republic |
| Election cadence | 480 days |
| First election | Day 300 |

**Governance.** Rotating federal council presidency confirmed by ballot every cycle.

**Regional Bonus — Crossroads Flux.**

TUNING: SON-BONUS
| Field | Specification |
|---|---|
| Trigger | Monthly tick, branching on Sonhara's Stability |
| Effect | If Stability <40: 0.4M Population transfers out (0.2M each to Mbaza and Zerimba); each receiving region that is currently Contested gains +1 Resistance. If Stability ≥60: solar boom — Economy +1/month (cap 60) and Infrastructure +0.5/month (cap 50). The Migration Wave start event doubles the transfer while active |
| UI surface | Crossroads badge; population transfers render as brief caravan-dot animations along land routes; boom state shows a sun icon on the Region panel |
| Interactions | Population stat (only baseline mechanic that moves it), Stability, Resistance (arrival friction), Economy/Infrastructure ticks, ATLAS-START-EVENTS |

**Cultural tags.** `frontier`, `clan-networks`, `youth-bulge`, `resource-economy`

**Notables.**
- Leader: **Federation Chair Yassin Korou** — chairs by rotation, rules by fuel-subsidy arithmetic.
- Journalist: **Ayo Demsi** — caravan-radio anchor; her frequency is the federation's only universal institution.
- Wildcard: **Idriss Onar** — solar-field baron; owns the sunlight rights to an area the size of Tirvala.

**Storyline — "The Sun Road."**
1. *Setup:* a trans-desert solar corridor is proposed — power for Qassara, Mbaza, and Zerimba, transit fees for Sonhara.
2. *Escalation:* the financing gap becomes a bidding war; migration politics flare in the provinces (Flashpoint); Intelligence Activity +6.
3. *Resolution:* (A) finance it (50 IP over 180 days) — Sonhara Infrastructure +15, Economy +10, and Qassara + Mbaza each +2 Stability/month for 180 days; (B) sabotage rival financing (Medium risk) — corridor later completes under your terms at half price, +3 Exposure on failure; (C) it collapses — Migration Wave event re-fires for 240 days, Resistance +8.

> New Canon: Crossroads Flux bonus (canonical population-transfer mechanic); Notables Yassin Korou, Ayo Demsi, Idriss Onar; 480-day cycle, first election Day 300.

---

### MERIDIOS

---

#### 4.21 Australis (AUS) — Meridios

*A continent with the population of a city, the mineral wealth of a planet, and a healthy suspicion of anyone who notices.*

**Identity.** Australis is the vast remote federation of the deep south-east: iron ranges, surf towns, and five time zones of very few people. Its politics is relaxed until it isn't — scandals burn slow, then end careers in an afternoon. The economy digs, ships, and banks the difference; a single ore magnate can outspend a federal campaign. Institutions are strong, courts stubborn, and distances absurd; everything important is a four-hour flight from everything else. The world is far away, which suits the voters fine and the strategists not at all.

TUNING: AUS-START
| Stat | Value |
|---|---|
| Population (M) | 34 |
| Stability | 86 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 78 |
| Infrastructure | 66 |
| Public Confidence | 70 |
| Intelligence Activity | 62 |
| Development | Tier 5 |
| Regional Events (start) | — |
| Government | Federal parliamentary democracy |
| Election cadence | 540 days |
| First election | Day 350 |

**Governance.** Two-and-a-half-party federalism; leadership spills mid-term are common (modeled as event-driven leader swaps, no ballot).

**Regional Bonus — The Long Distances.**

TUNING: AUS-BONUS
| Field | Specification |
|---|---|
| Trigger | Continuous |
| Effect | Resistance spread INTO Australis and Resistance growth within it ×0.5; all ops targeting Australis +25% duration; Windfalls spawning in Australis persist 2× the standard despawn timer |
| UI surface | Open-road badge; extended Windfall timers show a doubled ring on the bubble |
| Interactions | Resistance (`06-resistance.md` spread), Operations (duration), Windfalls (despawn timing, `04-influence-economy.md`) |

**Cultural tags.** `high-trust`, `insular`, `resource-economy`, `press-freedom`

**Notables.**
- Leader: **Prime Minister Bronwyn Hale** — survived three party-room coups; counts votes faster than her rivals count ambitions.
- Judge: **Commissioner Roy Tanager** — anti-graft commissioner; his hearings are the national theatre season.
- Wildcard: **Dex Carmody** — ore magnate with a media arm; mines opinions on the side.

**Storyline — "The Quiet Referendum."**
1. *Setup:* a data-sovereignty referendum proposes walling Australis's networks off from foreign infrastructure — including yours.
2. *Escalation:* Carmody's outlets back the wall (he smells subsidy); Commissioner Tanager opens hearings into foreign network contracts (+1 Exposure per 60 days while they run).
3. *Resolution:* (A) fund the "open seas" campaign (20 IP) — referendum fails, status quo holds; (B) let it pass — Technology Doctrine effects −50% in Australis but Intelligence Activity −15; (C) buy Carmody first (**Leverage Dossier** or 35 IP) — his arm flips, referendum fails, Influence +10.

> New Canon: The Long Distances bonus; Notables Bronwyn Hale, Roy Tanager, Dex Carmody; 540-day cycle, first election Day 350.

---

#### 4.22 Maruwai (MAR) — Meridios

*Two green islands with the moral leverage of a continent. The world listens, mostly to avoid being lectured twice.*

**Identity.** Maruwai is the twin-island green democracy of the far Coral Vast: geothermal grids, marine sanctuaries, and a foreign policy of principled inconvenience. It is small, remote, and disproportionately loud in every forum that drafts rules for everyone else. Its press is fierce, its courts are clean, and its politics turns on stewardship — of the ocean, the islands, and the moral ledger. Money cannot buy respectability here; only conduct can, which is much harder to counterfeit. When Maruwai points a finger, editorial boards on four continents clear the front page.

TUNING: MAR-START
| Stat | Value |
|---|---|
| Population (M) | 12 |
| Stability | 90 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 66 |
| Infrastructure | 70 |
| Public Confidence | 84 |
| Intelligence Activity | 46 |
| Development | Tier 4 |
| Regional Events (start) | — |
| Government | Parliamentary democracy |
| Election cadence | 480 days |
| First election | Day 110 |

**Governance.** Proportional parliament; coalitions form around stewardship platforms.

**Regional Bonus — Green Conscience.**

TUNING: MAR-BONUS
| Field | Specification |
|---|---|
| Trigger | Per exposé event originating in Maruwai; Controlled check daily |
| Effect | Exposés originating in Maruwai add +2 Exposure beyond base (moral amplification); while Maruwai is Controlled (Influence ≥90, Resistance <10): global exposé chance −10% and global **Heat** −5% (halo effect) |
| UI surface | Fern badge; halo state adds a subtle gold rim note to the Reckoning tab summary |
| Interactions | Exposure/events (amplification and suppression), Org meters (Heat), The Meridian Files phase pacing |

**Cultural tags.** `high-trust`, `press-freedom`, `insular`, `maritime`

**Notables.**
- Leader: **Prime Minister Hana Terewa** — negotiates like the tide: patiently, and always returning.
- Journalist: **Nikau Prentice** — climate-desk editor; his leak inbox is the cleanest dead-drop in Orbis.
- Wildcard: **Tama Aroturi** — ocean-sanctuary campaigner; has sunk two treaties and one minister.

**Storyline — "The Green Tribunal."**
1. *Setup:* Maruwai proposes an international ecological tribunal with subpoena powers over infrastructure projects — several of them yours.
2. *Escalation:* if seated, the tribunal audits cross-border projects: +1 Exposure per 30 days while seated; Commission Aletheia later inherits its files if Exposure reaches 80.
3. *Resolution:* (A) capture the secretariat (Diplomacy Doctrine tier ≥2 + 25 IP) — audits steer away from you, Influence +8; (B) discredit the tribunal via **Disinformation** — Maruwai Public Confidence −10, +2 Exposure; (C) comply publicly — global Heat −5% for 360 days, but all op IP costs in Tembala +10% during it.

> New Canon: Green Conscience bonus; Notables Hana Terewa, Nikau Prentice, Tama Aroturi; 480-day cycle, first election Day 110.

---

#### 4.23 Patagora (PAT) — Meridios

*The economy is a pendulum; the pride is a constant. Budget accordingly.*

**Identity.** Patagora is the southern-cone republic of Meridios West: wind-scoured ranches, copper towns, and a capital of grand boulevards built during the last boom and repainted during each bust. Its people are proudly gauchesque — hospitable, stubborn, allergic to being managed. The currency has three exchange rates and everyone knows all of them by heart. Politics oscillates between technocrats and populists on roughly the same period as the commodity cycle, which is not a coincidence. Patagorans have survived every crash; they plan to survive yours too.

TUNING: PAT-START
| Stat | Value |
|---|---|
| Population (M) | 108 |
| Stability | 58 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 52 |
| Infrastructure | 58 |
| Public Confidence | 42 |
| Intelligence Activity | 44 |
| Development | Tier 3 |
| Regional Events (start) | **Currency Wobble** (§3) |
| Government | Presidential republic |
| Election cadence | 480 days |
| First election | Day 230 |

**Governance.** Polarized runoffs; incumbents rarely survive a bust year.

**Regional Bonus — Boom-Bust Meter.**

TUNING: PAT-BONUS
| Field | Specification |
|---|---|
| Trigger | A fixed 360-day cycle; the game starts at cycle day 200 (mid-Bust) |
| Effect | Cycle days 1–150 (**Boom**): Economy +10 modifier, Windfall IP value in Patagora +50%. Days 151–180: neutral. Days 181–330 (**Bust**): Economy −10 modifier, Resistance +1/month. Days 331–360: neutral. Cycle position is visible, enabling timed plays |
| UI surface | Pendulum badge with a cycle dial on the Region panel; phase changes post a news-ticker headline |
| Interactions | Economy stat (modifier), Windfalls (value swing), Resistance (bust pressure), elections (bust-year incumbency penalty per `07-politics-elections.md`) |

**Cultural tags.** `civic-protest`, `low-trust`, `resource-economy`, `agrarian`

**Notables.**
- Leader: **President Camila Ostrero** — technocrat riding the pendulum; her budget has three scenarios and one prayer.
- Judge: **Judge Aurelio Penza** — currency-fraud tribunal; can indict a cabinet before breakfast.
- Wildcard: **Bruno Talarico** — cattle-baron populist; promises the boom without the bust, annually.

**Storyline — "The Peso Cycle."**
1. *Setup:* the Bust bites; Judge Penza indicts half the cabinet for currency fraud; bank queues form.
2. *Escalation:* Talarico surges on discontent; Stability −6; a Flashpoint at the central bank.
3. *Resolution:* (A) stabilize — **Financial Injection** at ×2 cost: Stability +15, Influence +10; (B) back Talarico's run — Influence +15 on victory, but exposé chance −20% flips to Resistance +8 after 180 days of strongman fatigue; (C) short the crisis — Windfall spawn ×3 in Patagora for 90 days, Stability −10.

> New Canon: Boom-Bust Meter bonus (public cycle dial); Notables Camila Ostrero, Aurelio Penza, Bruno Talarico; 480-day cycle, first election Day 230.

---

#### 4.24 Corvado (COR) — Meridios

*A country that throws the world's greatest party over the world's deepest fault lines, every Serot, without fail.*

**Identity.** Corvado is the tropical federative republic of Meridios West's north: rainforest interior, beach megacities, and a genius for celebration that survives every administration. Its inequality is architectural — hillside districts overlook towers that overlook the sea, each looking away from the other. Politics is federal, operatic, and coalition-broken; governors matter as much as presidents. The economy swings between agro-export booms and urban service growth, with a music industry larger than three ministries. Carnival month is a truce, a market, an election forecast, and a religion of none — all at once.

TUNING: COR-START
| Stat | Value |
|---|---|
| Population (M) | 296 |
| Stability | 54 |
| Influence | 0 |
| Resistance | 0 |
| Economy | 58 |
| Infrastructure | 52 |
| Public Confidence | 40 |
| Intelligence Activity | 48 |
| Development | Tier 3 |
| Regional Events (start) | — |
| Government | Federal presidential republic |
| Election cadence | 720 days |
| First election | Day 640 |

**Governance.** Two-round presidential contests atop shifting governor coalitions.

**Regional Bonus — Carnival Pulse.**

TUNING: COR-BONUS
| Field | Specification |
|---|---|
| Trigger | Calendar: every Serot (days 151–180 of each game year); hangover days 181–195 |
| Effect | During Serot: Public Confidence +10 (temporary modifier), all op risk in Corvado −10 pp, **Media Blitz** effect ×2 here; during the hangover window: Stability −5 (temporary modifier) |
| UI surface | Mask badge; the Region panel shows a carnival countdown; Serot onset fires confetti FX and a ticker headline |
| Interactions | Calendar/tick system (canon months), Operations (risk window), Public Confidence, Media Doctrine (Blitz multiplier), Stability (hangover) |

**Cultural tags.** `low-trust`, `civic-protest`, `youth-bulge`, `maritime`

**Notables.**
- Leader: **President Nara Vellozo** — governs a coalition of eleven parties, nine of which are for sale and two of which are already sold.
- Journalist: **Beto Serrano** — hillside-beat anchor; broadcasts from the districts the ministries only fly over.
- Wildcard: **Zeca Morim** — carnival guild syndic; moves a million people per night, every night of Serot.

**Storyline — "Two Cities."**
1. *Setup:* a hillside landslide exposes decades of housing graft weeks before Serot; Beto Serrano airs the paper trail.
2. *Escalation:* protest parades register for carnival month; Stability −6; a Flashpoint over the capital.
3. *Resolution:* (A) fund a rebuilding spectacle (30 IP) — Public Confidence +12 and this year's Carnival Pulse effects are doubled; (B) scapegoat the housing syndic — Stability +5, Resistance +5; (C) let the parades run — Resistance +10, but the next election is "clean": no Election Levers allowed by either side, Public Confidence +8.

> New Canon: Carnival Pulse bonus anchored to Serot; Notables Nara Vellozo, Beto Serrano, Zeca Morim; 720-day cycle, first election Day 640.

---

## 5. Election stagger (reference)

First electoral events, in order (days are canonical in each region's `START` table; this list is a lookup aid, not a second source of numbers): Tirvala, Ostrenia, Maruwai, Chandara, Norvela, Mbaza, Arlenne, Patagora, Kwahari, Awran, Sonhara, Solmara, Australis, Drazna, Maylaru, Okaru, Kestrel Isles, Ashkara, Zerimba, Meknara, Tsingara (Party Congress), Corvado. Velgrad and Qassara hold no elections (succession dynamics in §4.5, §4.9).

---

## 6. Adjacency graph, routes & chokepoints

### 6.1 Land borders (symmetric; each border listed once)

> New Canon: the 27 land borders below. Kestrel Isles, Okaru, Australis, and Maruwai have no land borders.

| # | Border | # | Border | # | Border |
|---|---|---|---|---|---|
| 1 | Arlenne–Norvela | 10 | Ostrenia–Tirvala | 19 | Awran–Chandara |
| 2 | Arlenne–Solmara | 11 | Tirvala–Drazna | 20 | Awran–Tsingara |
| 3 | Arlenne–Ostrenia | 12 | Drazna–Ashkara | 21 | Chandara–Tsingara |
| 4 | Norvela–Ostrenia | 13 | Drazna–Awran | 22 | Tsingara–Maylaru |
| 5 | Solmara–Tirvala | 14 | Qassara–Meknara | 23 | Sonhara–Mbaza |
| 6 | Velgrad–Ostrenia | 15 | Qassara–Sonhara | 24 | Sonhara–Zerimba |
| 7 | Velgrad–Tirvala | 16 | Meknara–Ashkara | 25 | Mbaza–Zerimba |
| 8 | Velgrad–Drazna | 17 | Meknara–Awran | 26 | Zerimba–Kwahari |
| 9 | Velgrad–Tsingara | 18 | Ashkara–Awran | 27 | Patagora–Corvado |

Per-region neighbor lists (derived; must stay consistent with the table above):

| Region | Land neighbors |
|---|---|
| Arlenne | Norvela, Solmara, Ostrenia |
| Norvela | Arlenne, Ostrenia |
| Solmara | Arlenne, Tirvala |
| Kestrel Isles | — |
| Velgrad | Ostrenia, Tirvala, Drazna, Tsingara |
| Ostrenia | Arlenne, Norvela, Velgrad, Tirvala |
| Tirvala | Solmara, Ostrenia, Velgrad, Drazna |
| Drazna | Velgrad, Tirvala, Ashkara, Awran |
| Qassara | Meknara, Sonhara |
| Meknara | Qassara, Ashkara, Awran |
| Ashkara | Drazna, Meknara, Awran |
| Awran | Drazna, Ashkara, Meknara, Chandara, Tsingara |
| Chandara | Awran, Tsingara |
| Tsingara | Velgrad, Awran, Chandara, Maylaru |
| Maylaru | Tsingara |
| Okaru | — |
| Kwahari | Zerimba |
| Mbaza | Sonhara, Zerimba |
| Zerimba | Sonhara, Mbaza, Kwahari |
| Sonhara | Qassara, Mbaza, Zerimba |
| Australis | — |
| Maruwai | — |
| Patagora | Corvado |
| Corvado | Patagora |

### 6.2 Sea & air routes

> New Canon: route-type spread multipliers and the 27 named routes below (18 sea, 9 air). **Trigger:** routes conduct Influence and Resistance spread every daily tick (spread math in `03-simulation.md`). **Effect:** spread across a route = base neighbor-spread term × type multiplier × gate multiplier (§6.3) × tag modifiers (§2). **UI surface:** routes render as thin dashed arcs on the map, visible on hover of either endpoint; gated routes show the chokepoint glyph at midpoint. **Interactions:** spread graph, chokepoints, tags (`maritime`, `trade-hub`, `insular`, `diaspora-web`), Operations (Drazna staging; Kestrel hub op-duration rule §6.3). All active route multipliers aggregate into the **Reach** bar on the Org sheet footer (canon §3.6), alongside **Grip** (erosion resistance, e.g. Okaru's floor) and **Heat** (Exposure/day, e.g. the Norvela, Tsingara, Maruwai bonuses).

TUNING: ATLAS-ROUTES
| Route type | Spread multiplier |
|---|---|
| Land border | ×1.00 |
| Sea route | ×0.55 |
| Air route | ×0.40 |

*Multipliers reconciled to `03-simulation.md` SIM-T18 (W_land/W_sea/W_air = 1.00/0.55/0.40) per `16-balancing.md` R-01; 03's worked examples and the Infrastructure tree's route ledger are computed on these values.*

| # | Route | Type | Gate |
|---|---|---|---|
| S1 | Kestrel Isles–Arlenne | Sea | — |
| S2 | Kestrel Isles–Norvela | Sea | — |
| S3 | Kestrel Isles–Solmara | Sea | — |
| S4 | Solmara–Meknara | Sea | — |
| S5 | Solmara–Qassara | Sea | — |
| S6 | Solmara–Mbaza | Sea | — |
| S7 | Solmara–Corvado | Sea | — |
| S8 | Mbaza–Corvado | Sea | — |
| S9 | Patagora–Maruwai | Sea | — |
| S10 | Australis–Maruwai | Sea | — |
| S11 | Okaru–Tsingara | Sea | — |
| S12 | Okaru–Australis | Sea | — |
| S13 | Maylaru–Chandara | Sea | — |
| S14 | Kwahari–Chandara | Sea | — |
| S15 | Maylaru–Okaru | Sea | Maylaru Straits |
| S16 | Maylaru–Australis | Sea | Maylaru Straits |
| S17 | Qassara–Chandara | Sea | Qassara Canal |
| S18 | Qassara–Maylaru | Sea | Qassara Canal |
| A1 | Arlenne–Velgrad | Air | — |
| A2 | Mbaza–Kwahari | Air | — |
| A3 | Maruwai–Okaru | Air | — |
| A4 | Kestrel Isles–Qassara | Air | Kestrel Air Hub |
| A5 | Kestrel Isles–Okaru | Air | Kestrel Air Hub |
| A6 | Kestrel Isles–Corvado | Air | Kestrel Air Hub |
| A7 | Kestrel Isles–Australis | Air | Kestrel Air Hub |
| A8 | Arlenne–Chandara | Air | Kestrel Air Hub |
| A9 | Arlenne–Okaru | Air | Kestrel Air Hub |

Connectivity check (all 24 regions reachable): island regions connect via S1–S3 (Kestrel Isles), S11/S12/S15/A3/A5/A9 (Okaru), S10/S12/S16/A7 (Australis), S9/S10/A3 (Maruwai); Meridios West via S6–S8, S9, A6; everything else is land-linked.

### 6.3 Chokepoints (the three canon gates)

Chokepoints multiply spread on their gated routes and modify Operations that traverse them. Gate state is evaluated daily. UI (all three): a chokepoint glyph on the map (anchor for the Straits, lock-and-water for the Canal, winged tower for the Hub); tooltip shows current state; every state change posts a news-ticker headline. The `diaspora-web` tag leaks 10% spread through a ×0 gate (§2).

**Maylaru Straits** — sole sea passage Suvarn Gulf ↔ Coral Vast (gates S15, S16). Interactions: routes/spread, Resistance spread, Economy tick, MAY-BONUS (Straits Warden defines state B), events (Straits Closure).

TUNING: ATLAS-GATE-MAYLARU
| State | Condition (checked daily, top-down) | Gated-route multiplier | Extra effect |
|---|---|---|---|
| D — Closed | Maylaru Stability <20, or forced by event | ×0 (both) | "Straits Closure": Maylaru, Okaru, Australis −2 Economy/month while closed |
| B — Warden (yours) | Maylaru Influence ≥60 | ×2.0 Influence, ×0 Resistance | Straits Warden Windfall rider (MAY-BONUS) |
| C — Hostile | Maylaru Resistance ≥60 | ×0 Influence, ×1.5 Resistance | — |
| A — Default | otherwise | ×0.5 (both) | — |

**Qassara Canal** — sole sea passage Vespran Sea ↔ Suvarn Gulf (gates S17, S18). Interactions: routes/spread, Economy tick, WSI, QAS-BONUS (yield suspends when closed), events (Canal Blockage).

TUNING: ATLAS-GATE-QASSARA
| State | Condition (checked daily, top-down) | Gated-route multiplier | Extra effect |
|---|---|---|---|
| D — Closed | Qassara Stability <20 or Collapse | ×0.25 with +30-day spread lag ("the long way around") | "Canal Blockage": Solmara, Mbaza, Maylaru, Chandara −2 Economy/month while closed; WSI −2 one-time |
| B — Tolled (yours) | Qassara Influence ≥60 | ×1.5 Influence, ×0.5 Resistance | Sovereign Ledger yield active (QAS-BONUS) |
| A — Default | otherwise | ×0.5 (both) | — |

**Kestrel Air Hub** — long-haul interchange gating routes A4–A9. The Hub never closes; it changes disposition. Interactions: routes/spread, Operations (duration & risk), Exposure, KES-BONUS (shares the Influence <25 threshold).

TUNING: ATLAS-GATE-KESTREL
| State | Condition (checked daily, top-down) | Gated-route multiplier | Extra effect |
|---|---|---|---|
| B — Aligned | Kestrel Isles Influence ≥60 | ×1.25 (both) | Ops targeting regions reachable ONLY via Hub-gated routes: duration −20% |
| C — Screening | Kestrel Isles Intelligence Activity ≥80 AND your Kestrel Influence <25 | ×0.5 (both) | Ops traversing Hub routes: +10 pp fail risk; failed ops via the Hub add +1 Exposure extra |
| A — Default | otherwise | ×0.5 (both) | — |

*Note: at game start, Kestrel Intelligence Activity is 88 and your Influence is 0 — the Hub opens in state C. This is intended: the world's front door is watched.*

---

## 7. Internal plausibility cross-checks (design QA)

- Population sums to 8,061M; Chandara (1,815M) and Tsingara (1,490M) are the canon "rising giants"; Tembala carries 1,950M and is the youngest continent (`youth-bulge` on Kwahari, Mbaza, Sonhara — plus Ashkara, Chandara, Corvado elsewhere).
- Development tiers: Tier 5 = Arlenne, Norvela, Kestrel Isles, Okaru, Australis (the wealthy rim). Tier 1 = Awran only (promotable to 2 via Open Range). Tembala is Tier 2 across the board, with Mbaza uniquely double-promotable (Leapfrog).
- Economy ≥80 appears only alongside Development ≥4 (Arlenne 92, Qassara 88, Norvela 84, Kestrel Isles 82, Okaru 80).
- Intelligence Activity top three — Tsingara 92, Velgrad 90, Kestrel Isles 88 — are the canon security/intelligence powers.
- The three autocracies (Velgrad, Qassara, Tsingara) all carry `state-media` and use succession dynamics; all 21 electoral regions have cadences within 360–720 days and first elections staggered from Day 60 to Day 640.
- Every Regional Bonus, gate, tag, and starting event names its trigger, exact effect, UI surface, and ≥2 interacting systems, per canon §8.4.

*End of atlas. Numeric constants herein consolidate into `16-balancing.md` via the TUNING markers.*
