# Upgrades — The TECHNOLOGY Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Technology** Doctrine tree (canon §3.4: "surveillance stacks, data brokers, automation") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the tree-side specification of the **Standing Remittance** auto-collect node that `04-influence-economy.md` ECO-T06 homes here (Technology T4, 55 IP, binding).
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), conditional doctrine rider rule (`upgrades/economy.md`), cost bands and tier gates (canon §6; `04` ECO-T07/T08), Windfall credit pipeline (`04` §1.1) and `windfall.autocollect` key (`04` ECO-T06), Development tiers (`02-world-atlas.md`: Tier 5 = Arlenne, Norvela, Kestrel Isles, Okaru, Australis; Tier 1 = Awran), regional bonuses (OKA-, TSI-, ARL-, MBA-BONUS), Flashpoint escalation (`03` SIM-T25), hidden-cell reveal hook (New Canon in `upgrades/intelligence.md`).
> **Feeds:** `16-balancing.md` (all TUNING tables), `06-resistance.md` (reveal-flag extension), `10-ui-screens.md` (Doctrines tab; map watch-pin layer shared with Research), `13-meta.md` (The Combine archetype discounts this tree), `upgrades/intelligence.md` and `upgrades/infrastructure.md` (their count-based synergies fire off this tree's nodes).
>
> The organization does not need to torture anyone. Everyone already confessed, continuously, to their own devices.

> New Canon: The Technology tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **461 IP** — a permitted variance from ECO-T07's default ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; the T5 capstone requires **both** T4 nodes. Catalog arithmetic update: with Economy 455, Infrastructure 474, Intelligence 451, Security 478, **Technology 461**, **Research 474** (`upgrades/research.md`), and the remaining four trees (Media, Diplomacy, Administration, Culture) at the 455 default, the catalog totals **4,613 IP** — inside canon's 4,200–4,800. This supersedes the 4,588 projection in `upgrades/intelligence.md` for these two trees.

> New Canon: This tree uses the **conditional doctrine rider** rule defined in `upgrades/economy.md` (region-state-scoped modifiers re-evaluated daily at tick step 8b, zero RNG). Development tier is a legal rider condition (tiers are quasi-static per `03` §4.7; `dev.tier.add` events and MBA-BONUS Leapfrog promotions re-qualify regions on the same daily pass).

> New Canon: Per the Operative capacity budget (`upgrades/intelligence.md`), this tree writes **no** `operative.cap.add`.

---

## 1. Tree identity

- **Strategic role:** the **sensor grid and the machine floor**. Technology is the tree that makes the wealthy rim (Development Tier 4–5) legible and the poor frontier (Tier ≤2) governable by machine: Intelligence Activity drains scoped by Development tier, Resistance decay under cameras, cheaper/faster Operations, and the only Doctrine-side extension of Flashpoint clocks. It is the natural second tree for The Combine archetype (canon §5.2: Technology tree discount; rate owned by `13-meta.md`).
- **What it does NOT do:** no Operative capacity (Intelligence/Security/Administration budget), no election swing (`election.swing.add` stays with Media/Diplomacy/Economy), no route or chokepoint effects (Infrastructure), no forecasting of *future* state — Technology watches the present; **Research** (`upgrades/research.md`) predicts. No `ip.monthly.add`: this tree's only income play is convenience (Standing Remittance) and Windfall value (`windfall.ip.mult`).
- **Built-in tension:** sensors are evidence. The Data Brokerage and Surveillance branches run Heat-positive (+5 across D5/S5 before A3's −2), and The Combine — the archetype this tree is priced for — already pays +15% Exposure from ops. The tree sees everything and is itself increasingly visible.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **S — Surveillance Stack** | cameras, intercepts, fused feeds | Resistance decay, Intelligence Activity drain in developed regions, Counter-Sweep mastery |
| **D — Data Brokerage** | consent farms, ad exchanges, data markets | Reach, Media Blitz/Leverage Dossier mastery, wealthy-press Exposure discount, Windfall value |
| **A — Automation** | robotics, autonomous logistics, lights-out plants | op tempo, low-Development growth, Cohesion, auto-collect |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate; The Combine's discount applies at purchase (`13-meta.md` owns the rate). **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:technology:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7); hover cards show exact registry writes and, for conditional riders, the current qualifying regions (Development-tier scopes list the tier roster); Chandara's Region panel Mosaic meter lights its Technology cell on first purchase (CHA-BONUS). **Interactions:** modifier stack (`03` §3), Reach/Grip/Heat aggregation (`03` §6.4), Windfall pipeline (`04` §1.1), CHA-BONUS breadth counter (`02`).

> New Canon: New registry keys used by this tree, added to the `03` §3.3 registry: **`flashpoint.clock.add`** (days; adds to the SIM-T25b escalation clock at Flashpoint spawn and each re-arm — Standard 10 → 13 d with +3; applies to all four Flashpoint sources; never below 3 d), **`groundwork.fill.mult`** (×; multiplies the SIM-T06 Groundwork fill coefficient 3.0 — introduced by the Cold Start synergy, §6). This tree also reuses `op.payload.rider:<opType>` (`upgrades/economy.md`) and `windfall.autocollect` (`04` ECO-T06).

> New Canon: **Counter-Sweep effect composition.** All "Counter-Sweep effect +x%" bonuses (the `surveillance-state` tag +25%, KES-BONUS state B +25%, the Pattern of Life synergy +15%, and any future source) sum into one factor: removal = `(0.25 × R + 5) × (1 + Σx)`, i.e., SIM-T22's `R' = max(0, 0.75R − 5)` generalizes to `R' = max(0, R − (0.25R + 5) × (1 + Σx))`. Crit ×1.5 multiplies after composition.

---

## 2. Roster

TUNING: **TEC-T00 — Technology tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| TEC-D1 | Consent Farms | `consent-farms` | Data Brokerage | T1 | 8 | — | `reach.add` |
| TEC-S1 | Streetlamp Arrays | `streetlamp-arrays` | Surveillance Stack | T1 | 10 | — | `res.decay.add` |
| TEC-A1 | Process Robotics | `process-robotics` | Automation | T1 | 10 | — | `op.duration.mult` |
| TEC-S2 | Handset Intercept Kits | `handset-intercept-kits` | Surveillance Stack | T1 | 12 | — | `op.success.add:Counter-Sweep` |
| TEC-D2 | Ad Exchange Seats | `ad-exchange-seats` | Data Brokerage | T1 | 12 | — | `op.success.add:Media Blitz`, `op.cost.mult:Media Blitz` |
| TEC-A2 | Logistics Autonomy | `logistics-autonomy` | Automation | T2 | 15 | A1 **or** D1 | `inf.growth.mult` (DevTier ≤ 2) |
| TEC-S3 | Traffic Analysis Bureau | `traffic-analysis-bureau` | Surveillance Stack | T2 | 18 | S1 **or** S2 | `intel.daily.add` (DevTier ≥ 3) |
| TEC-D3 | The Broker Desks | `the-broker-desks` | Data Brokerage | T2 | 18 | D1 **or** D2 | `windfall.ip.mult` |
| TEC-D4 | The Redaction Market | `the-redaction-market` | Data Brokerage | T2 | 21 | D1 **or** D2 | `exposure.region.mult` (DevTier ≥ 4) |
| TEC-A3 | Lights-Out Facilities | `lights-out-facilities` | Automation | T3 | 28 | A2 | `coh.eq.add`, `heat.add` |
| TEC-S4 | The Glass District | `the-glass-district` | Surveillance Stack | T3 | 30 | S3 | `res.growth.mult`, `res.decay.add`, `pc.daily.add` |
| TEC-D5 | The Correlation Engine | `the-correlation-engine` | Data Brokerage | T3 | 34 | D3 **or** D4 | `op.success.add:Leverage Dossier`, `op.payload.rider:Leverage Dossier` |
| TEC-A4 | Standing Remittance | `standing-remittance` | Automation | T4 | 55 | A3 | `windfall.autocollect` |
| TEC-S5 | The Living Map | `the-living-map` | Surveillance Stack | T4 | 60 | S4 | `intel.daily.add` (DevTier ≥ 4), hidden-cell reveal |
| TEC-X1 | The Lattice | `the-lattice` | capstone | T5 | 130 | A4 **and** S5 | `op.duration.mult`, `intel.daily.add`, `flashpoint.clock.add`, `windfall.cap.add` |

Tier subtotals: T1 = 52 (8+10+10+12+12) · T2 = 72 (15+18+18+21) · T3 = 92 (28+30+34) · T4 = 115 (55+60) · T5 = 130 · **Tree total = 461 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓; Standing Remittance at T4 · 55 exactly as ECO-T06 binds ✓).

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent.

```
T5                            +----------------------------------+
                              |  X1  THE LATTICE            130  |
                              +----------------+-----------------+
                              requires BOTH:  A4  and  S5
                                   |                      |
T4     +---------------------------+-----+   +------------+---------------+
       | A4 STANDING REMITTANCE       55 |   |  S5 THE LIVING MAP      60 |
       +---------------------------+-----+   +------------+---------------+
                                   |                      |
T3   +--------------------+  +-----+--------------+  +----+-----------------+
     | D5 THE CORRELATION |  | A3 LIGHTS-OUT      |  | S4 THE GLASS         |
     |    ENGINE       34 |  |    FACILITIES   28 |  |    DISTRICT       30 |
     +---+------------+---+  +--------+-----------+  +----------+-----------+
   or>  /              \ <or          |                         |
T2   +-+------------+  ++----------+  ++---------------+  +-----+-----------+
     | D3 THE       |  | D4 THE    |  | A2 LOGISTICS   |  | S3 TRAFFIC      |
     |    BROKER    |  | REDACTION |  |    AUTONOMY 15 |  |    ANALYSIS     |
     |    DESKS  18 |  | MARKET 21 |  +--+----------+--+  |    BUREAU    18 |
     +--+--------+--+  +-+------+--+ or> /          \ <or +--+---------+----+
   or> /          \ <or  \      / <or   /            \  or> /           \ <or
T1  +-+--------+  +-------+-+  +-------+---+  +-------+--+ +------------+ |
    | D1 CON-  |  | D2 AD    |  | A1 PRO-   |  | (D1 CON- | | S1 STREET- |-+
    |    SENT  |  | EXCHANGE |  |    CESS   |  |  SENT    | |    LAMP    |
    |    FARMS |  | SEATS 12 |  |    ROBOT- |  |  FARMS)  | |    ARRAYS  |
    |        8 |  +----------+  |    ICS 10 |  +----------+ |         10 |
    +----------+                +-----------+               +------------+
                                              +--------------------------+
                                              | S2 HANDSET INTERCEPT     |
                                              |    KITS               12 |
                                              +--------------------------+
```

Reading: S3 opens from either Surveillance T1; D3 and D4 each open from either Data T1; A2 opens from Process Robotics **or** Consent Farms (the cross-branch edge — the data exhaust routes the trucks); D5 from either Data T2. The capstone forces an Automation + Surveillance double-deep — Data Brokerage is the tree's independent wing, done at T3.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated.

### Branch S — Surveillance Stack

#### TEC-S1 — Streetlamp Arrays — T1 · 10 IP · prereq: none

Every third lamppost in your cities carries a second bulb that never lights. Municipal procurement never reads the parts list.

TUNING: TEC-S1
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b) |
| Effect | `res.decay.add +0.02` in every region with Influence ≥ 25 (Entrenched+) — SIM-T07 base decay 0.05 → 0.07 in held regions (+40%) |
| Trade-off | — |
| UI surface | Region panel dR/day breakdown itemizes the source; Doctrines tab chip |
| Interactions | Resistance decay (`03` §4.2.1 — with the contentment bonus a calm held region runs 0.15/day decay); stacks additively with Security's `res.decay.add` writers and TEC-S4; Counter-Sweep target validity (Resistance ≥ 10, SIM-T20) — faster decay retires targets before they cost an Operative |

#### TEC-S2 — Handset Intercept Kits — T1 · 12 IP · prereq: none

The phone's second operating system is loyal to you. Warranty repairs are performed with unusual diligence.

TUNING: TEC-S2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.success.add +6` scope `opType:Counter-Sweep` (base 65% → 71%) |
| Trade-off | — |
| UI surface | Counter-Sweep launcher shows modified P with source line |
| Interactions | Operation success (`03` §7.3); stacks additively with INT-C2's +8 and INT-A5's +3 (base 82 combined); the payload side belongs to the composition rule (§1.2) — this node is P-side only; ops economy (`04` ECO-T17: Counter-Sweep EV moves fastest through success adds) |

#### TEC-S3 — Traffic Analysis Bureau — T2 · 18 IP · prereq: S1 or S2

Who calls whom, when, from where — the content is a courtesy you no longer require. Metadata never invokes its right to silence.

TUNING: TEC-S3
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Tsingara rider continuous while owned |
| Effect | `intel.daily.add −0.02` in every region with Development Tier ≥ 3 (Day 1: 18 regions — all except Awran, Drazna, Kwahari, Mbaza, Zerimba, Sonhara; equilibrium ≈ −0.5 A against convergence 0.04) |
| Regional rider | **Tsingara**: the TSI-BONUS Mirror Protocol Intelligence Activity monthly ratchet caps at **88 instead of 95** — a tenth of the mirrors report to you first |
| Trade-off | — |
| UI surface | Region panel Intelligence Activity trend itemizes the drain; Tsingara Region panel shows a rider chip on the two-way-mirror badge |
| Interactions | Intelligence Activity (`03` §4.5 — K_A on growth, inflow, and op success); TSI-BONUS (`02` — the lowered cap keeps late-game Tsingara ops ~3 pp safer); stacks additively with INT-B2/C4/X1 and TEC-S5/X1; feeds the Load-Balanced Watchers synergy count (`upgrades/infrastructure.md` §6) |

#### TEC-S4 — The Glass District — T3 · 30 IP · prereq: S3

One pilot city per held region where nothing is unrecorded and everything is on time. Tourists call it the future; residents call it Tuesday.

TUNING: TEC-S4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | In every region with Influence ≥ 60 (Dominated+): `res.growth.mult ×0.90` and `res.decay.add +0.02` (with S1: +0.04 total in Dominated+ regions) |
| Trade-off | The same regions receive `pc.daily.add −0.03` — being watched is not the same as being served. Double-edged by design: lower Public Confidence raises K_P growth (`03` §4.1) but feeds the U_occ resistance driver (`03` §4.2.1) |
| UI surface | Region panel modifier list ("Glass District: −10% R growth, +0.02 R decay, −0.03 PC/day"); a glass-tower glyph on qualifying regions' map tooltips |
| Interactions | Resistance growth and decay (`03` §4.2.1 — the ×0.90 multiplies under tier multipliers and difficulty); Public Confidence (`03` §4.4 — P_eq still pulls upward; net PC drift ≈ −0.03 against convergence); U_occ (`03` SIM-T07 — pairs badly with high Influence + low PC unless Research's The Grievance Index is owned, `upgrades/research.md` RES-H4); Mandate of Silence pop-share victory (canon §5.4) wants Controlled regions — this node polices them cheaply |

#### TEC-S5 — The Living Map — T4 · 60 IP · prereq: S4

Every camera, meter, turnstile, and doorbell in the wealthy world, fused into one pane. Somewhere on it, a barista is late; so is a revolution.

TUNING: TEC-S5
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; reveal continuous while owned |
| Effect | In every region with Development Tier ≥ 4 (Day 1: Arlenne, Norvela, Solmara, Kestrel Isles, Qassara, Tsingara, Okaru, Maruwai, Australis): `intel.daily.add −0.03`; **hidden-cell reveal**: hidden Resistance cells (`06-resistance.md`) are permanently visible in regions with Development Tier ≥ 4 **and** Influence ≥ 25 |
| Trade-off | `heat.add +3` — a fusion center this size buys servers, and servers have landlords |
| UI surface | Region panel A-trend itemizes the drain; revealed cells render at full opacity with a "known" pin (same pin asset as INT-C4's reveal); Heat bar hover shows the +3 |
| Interactions | Intelligence Activity (`03` §4.5 — with S3 and X1, Tier-5 holdings run −0.07/day ≈ −1.75 A at equilibrium; stacked with the Intelligence tree's −0.095, ≈ −4.1 A); hidden-cell reveal hook (`upgrades/intelligence.md` New Canon — this node adds a **Development-axis** condition alongside INT-C4's Influence-axis; flags OR together); Counter-Sweep targeting (`06` — see where before the map turns amber); Heat → Exposure (`03` §6.4) |

> New Canon: The `06-resistance.md` doctrine-driven passive reveal flag gains a second qualifying condition set by TEC-S5: Development Tier ≥ 4 ∧ Influence ≥ 25. All reveal sources (INT-C4, The Informant State, TEC-S5, RES-F3/RES-X1 in `upgrades/research.md`) are OR'd per region.

### Branch D — Data Brokerage

#### TEC-D1 — Consent Farms — T1 · 8 IP · prereq: none

Forty screens of terms, one button of agreement. Orbis signed; Orbis did not read.

TUNING: TEC-D1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `reach.add +4` (Reach 30 → 34; K_reach ×1.133 on spread inflow and Groundwork) |
| Trade-off | — |
| UI surface | Reach bar hover itemizes the source |
| Interactions | Spread inflow (`03` §4.1 spreadIn × K_reach) and Groundwork fill (`03` §5.3); stacks additively with Infrastructure's `reach.add` writers (INF-D2 et al.); The Collective archetype (canon §5.2) spreads by Development tier — Reach still multiplies its inflow (`03` SIM-T19) |

#### TEC-D2 — Ad Exchange Seats — T1 · 12 IP · prereq: none

You do not buy the audience; you buy the auction the audience is sold at. Eleven milliseconds is plenty of time to decide what a city believes.

TUNING: TEC-D2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.success.add +6` scope `opType:Media Blitz` (base 80% → 86%); `op.cost.mult ×0.90` scope `opType:Media Blitz` (base 8 → 7 IP, before ECO-T10 surcharges) |
| Trade-off | — |
| UI surface | Media Blitz launcher shows modified P and struck-through cost |
| Interactions | Operation success and cost (`03` §7.3; `04` ECO-T09/T10 — the repeat-op surcharge multiplies after the ×0.90); Media Blitz payload (`03` SIM-T22) feeds Public Confidence, which S4 spends — the tree buys the antidote to its own trade-off; `low-trust` tag regions (+25% Blitz effect, `02`) are the premium inventory |

#### TEC-D3 — The Broker Desks — T2 · 18 IP · prereq: D1 or D2

Every marketer, insurer, and newsroom in Orbis is a client of a client. The invoices are the only honest journalism left.

TUNING: TEC-D3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Arlenne rider continuous while owned |
| Effect | `windfall.ip.mult ×1.10` (global — data is the product; Windfalls are the receipts) |
| Regional rider | **Arlenne**: the `press-freedom` tag's exposé-chance bonus in Arlenne drops from **+30% to +15%** — the investigative desks buy their datasets from you, and your name is not in them |
| Trade-off | — |
| UI surface | Windfall bubble tooltips show the adjusted payout; Arlenne Region panel shows a rider chip on the tag hex |
| Interactions | Windfall pipeline (`04` §1.1 step 3 — multiplies with ECN-A3/X1 ×1.38 and the Syndicate's ×1.20); exposé generation (`08` via the tag weight; ARL-BONUS's +1 exposé surcharge is untouched — fewer exposés, same sting); feeds the Everyone's Broker synergy (§6) |

> New Canon: Doctrine riders may modify a cultural tag's numeric effect in a single named region (precedent: INT-C4 halving a KES-BONUS term). TEC-D3 sets Arlenne's `press-freedom` exposé-chance bonus to +15% while owned.

#### TEC-D4 — The Redaction Market — T2 · 21 IP · prereq: D1 or D2

Deletion-as-a-service, sold to the powerful of the wealthy rim. What you scrub for ministers, you pre-scrub for yourself.

TUNING: TEC-D4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `exposure.region.mult ×0.92` in every region with Development Tier ≥ 4 — discounts the wealthy-press drip (which only Economy ≥ 60 ∧ DevTier ≥ 4 regions produce, `03` §6.1) and all region-attributed Exposure events there, including failed ops and exposés |
| Trade-off | — |
| UI surface | World sheet → Reckoning tab source breakdown shows the discount per qualifying line |
| Interactions | Exposure drip and exposé math (`03` §6.1 — multiplies with ECN-A2 ×0.85 and ECN-X1 ×0.7: product ×0.547 in the wealthy rim); Disinformation's regional ×0.3 stacks under it; The Meridian Files ratchet (×1.25) and Commission Aletheia's passive tick are gross-side and untouched |

#### TEC-D5 — The Correlation Engine — T3 · 34 IP · prereq: D3 or D4

Four databases that were never supposed to meet, met. It knows the minister's mistress's florist's landlord, and it never sleeps.

TUNING: TEC-D5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); rider fires per successful Leverage Dossier |
| Effect | `op.success.add +8` scope `opType:Leverage Dossier` (base 50% → 58%); `op.payload.rider:Leverage Dossier` = `{intel.daily.add, ADD, −0.10, region, 60d}` — the fall of a Notable disorganizes the services that relied on them |
| Trade-off | `heat.add +2` — queries of this shape are themselves a signature |
| UI surface | Dossier launcher shows modified P; resolution popup lists the rider as a timed modifier; Heat bar hover |
| Interactions | Leverage Dossier (`03` SIM-T20/T22 — c_A −0.15 makes the +8 and INT-C5's +12 compound with every A-drain in this tree); Operation payloads (`03` SIM-T22 — crit ×1.5 deepens the rider to −0.15); Notables and storyline resolutions (`02` — half the atlas storylines resolve through Dossiers; this node reprices them all); Heat (`03` §6.4) |

### Branch A — Automation

#### TEC-A1 — Process Robotics — T1 · 10 IP · prereq: none

The forger's hand shakes after hour six; the gantry arm does not. Quality control is a solved problem when nothing on the line has a conscience.

TUNING: TEC-A1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Okaru rider continuous while owned |
| Effect | `op.duration.mult ×0.95` (all Operations; `03` §7.2 rounds, floor 3 d: Infiltrate 12→11, Leverage Dossier 20→19, Election Levers 14→13) |
| Regional rider | **Okaru**: the OKA-BONUS Formal Channels duration penalty on ops in Okaru drops from **+50% to +25%** — Chairman-grade robotics partners expedite what courtesy delays |
| Trade-off | — |
| UI surface | Ops launcher duration line shows the modified value; Okaru Region panel rider chip on the seal-and-ribbon badge |
| Interactions | Op duration (`03` §7.2 — success computes at completion, so shorter clocks are risk cuts); stacks multiplicatively with INT-A2 ×0.90 (product ×0.855) and TEC-X1 ×0.90; OKA-BONUS (`02` — the −15 pp risk half of Formal Channels is untouched, making Okaru the safest op theater in Orbis for this build); fewer op-days = fewer Heat-days (`03` §6.4) |

#### TEC-A2 — Logistics Autonomy — T2 · 15 IP · prereq: A1 or D1

Where the roads end, the rotors begin. The frontier's first reliable institution is your delivery window.

TUNING: TEC-A2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Mbaza rider continuous while owned |
| Effect | `inf.growth.mult ×1.08` in every region with Development Tier ≤ 2 (Day 1: Awran, Drazna, Kwahari, Mbaza, Zerimba, Sonhara — the mirror image of RES-B1's wealthy-rim play) |
| Regional rider | **Mbaza**: the MBA-BONUS Leapfrog sustain window drops from **90 to 70 consecutive days** — your dispatch data proves the corridor works before the ministry believes it |
| Trade-off | — (self-limiting: MBA-BONUS promotions and `dev.tier.add` events that lift a region past Tier 2 switch its rider off — the tree's own success retires the bonus) |
| UI surface | Region panel dI/day breakdown shows the multiplier while active; Mbaza's springboard badge shows the shortened ring |
| Interactions | Influence growth (`03` §4.1); Development tier as rider condition (§1.2 — Leapfrog re-qualifies Mbaza on promotion day); AWR-BONUS Open Range (`02` — Awran's Infrastructure-damping immunity plus this ×1.08 makes the interior the cheapest map corner to swallow); feeds the Cold Start synergy (§6) |

#### TEC-A3 — Lights-Out Facilities — T3 · 28 IP · prereq: A2

Factories with no shift workers, no canteen, no one to subpoena. The night watchman watches a screen that watches him back.

TUNING: TEC-A3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); trade-off is a conditional rider, daily re-evaluation |
| Effect | `coh.eq.add +2` (machines neither gossip nor defect; untended Cohesion equilibrium 55 → 57); `heat.add −2` (no payroll, no leaks) |
| Trade-off | `res.growth.add +0.02` in every region with Development Tier ≤ 2 **and** Influence ≥ 25 — automation eats the very jobs your arrival promised |
| UI surface | Org sheet Cohesion meter hover itemizes the source; qualifying regions' dR/day breakdown shows the penalty row |
| Interactions | Cohesion (`03` §6.3 — offsets Mythic's −0.10/day drift by a third of the equilibrium loss; cancels most of ECN-A4's −3); Heat (`03` §6.4); Resistance growth (`03` §4.2.1 — the +0.02 lands exactly where TEC-A2 is growing you: govern Stability there or pay in amber); Security's suppression stack is the standing counterweight |

#### TEC-A4 — Standing Remittance — T4 · 55 IP · prereq: A3

The gold arrives whether or not anyone is at the desk to want it. Ambition, automated, is indistinguishable from patience.

TUNING: TEC-A4
| Field | Value |
|---|---|
| Trigger | Bubble age reaches day 10 while owned (per `04` ECO-T06, binding) |
| Effect | `windfall.autocollect {day: 10, rate: 0.80, scope: global}` — all Windfalls auto-collect on bubble day 10 at 80% value; manual collection before day 10 pays full value |
| Trade-off | Built-in: the 20% haircut on anything you let the machine take; auto-collection increments the ECO-T05 saturation ledger and can land in the half/quarter tier |
| UI surface | Auto-collected bubbles pop with a smaller flyup and a ledger-stamp icon (`04` §4.5); Settings offers "pause auto-collect"; Doctrines tab lists the automation |
| Interactions | Windfall pipeline and decay (`04` §1.1/§4.2 — day 10 beats the day-16 decay window on standard 20-day bubbles, so unattended value is insured at 80%); saturation ledger (`04` ECO-T05 — the pause toggle is the counterplay); AUS-BONUS doubled Windfall timers (`02`) make Australis the one region where waiting past day 10 is usually wrong anyway; The Syndicate's ×1.20 applies to the 80% (pipeline step 3) |

### Capstone

#### TEC-X1 — The Lattice — T5 · 130 IP · prereq: A4 and S5 (both T4s)

Somewhere beneath four jurisdictions, a machine holds Orbis in working memory and notices everything one day early. It has no opinion; you are its opinion.

TUNING: TEC-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.duration.mult ×0.90` (product with A1 = ×0.855; with INT-A2 = ×0.770 — Leverage Dossier 20 → 15 d); `intel.daily.add −0.02` (global, all 24 regions); `flashpoint.clock.add +3` (escalation clocks: Casual 15→18, Standard 10→13, Brutal 8→11, Mythic 7→10 — applied at spawn and each re-arm); `windfall.cap.add +1` (timed concurrent cap 3 → 4) |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here) |
| UI surface | Gold-rimmed capstone chip; Flashpoint hover clocks show the extended figure with a lattice glyph; ops launcher duration lines update; Windfall cap change reflected in `03` step 11b tooltips |
| Interactions | Flashpoint escalation (`03` SIM-T25 — three extra days per cycle is 9 extra days across 3 re-arms: enough to finish a 10-day Counter-Sweep you launched late); op tempo (`03` §7.2) versus Heat/Cohesion per-op costs (`03` §6.3/§6.4 — shorter ops partially refund the tempo tax); Windfall timing (`03` §9.1, `04` §4 — the 4th slot raises timed income into the saturation ledger, which still binds); Intelligence Activity (`03` §4.5) |

---

## 5. Regional modifiers (summary)

TUNING: **TEC-T20 — Technology tree regional riders**

| Region | Node | Rider (exact) |
|---|---|---|
| **Tsingara** | TEC-S3 | TSI-BONUS Mirror Protocol Intelligence Activity ratchet cap 95 → **88** |
| **Okaru** | TEC-A1 | OKA-BONUS Formal Channels op duration penalty +50% → **+25%** |
| **Arlenne** | TEC-D3 | `press-freedom` exposé-chance bonus in Arlenne +30% → **+15%** |
| **Mbaza** | TEC-A2 | MBA-BONUS Leapfrog sustain window 90 → **70 consecutive days** |

**Trigger:** continuous while the named node is owned. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; each modified bonus/tag tooltip restates the new number with the doctrine source. **Interactions:** each rider binds this tree to a `02` regional mechanic (TSI-, OKA-, ARL-, MBA-BONUS / ATLAS-TAGS) and through it to Intelligence Activity, Operations, Exposure/events, or Development promotion — the tree's mandate is the two Tier-5 tech powers, the finance capital, and the one region climbing the tiers.

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation.

TUNING: **TEC-T21 — Technology hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **Pattern of Life** | TEC-S3 Traffic Analysis Bureau + INT-C2 Mole Hunts | Counter-Sweep effect **+15%** (composition rule §1.2: removal = `(0.25R + 5) × (1 + Σx)`; sums with `surveillance-state` +25% and KES-BONUS +25%) — the mole hunts inherit the metadata |
| **Cold Start** | TEC-A2 Logistics Autonomy + INF-D1 Last-Mile Franchises | `groundwork.fill.mult ×1.30` in regions with Development Tier ≤ 2 — the franchises carry your seeds where no route officially runs |
| **Everyone's Broker** | TEC-D3 The Broker Desks + any **2** Media Doctrine nodes | additional `exposure.region.mult ×0.95` in Development Tier ≥ 4 regions (product with TEC-D4 = ×0.874) — the newsroom pipelines are yours end to end |

Cross-listed for discoverability (defined elsewhere, fire off this tree's node count): **The Long Ear** (`upgrades/intelligence.md` INT-T21: INT-B2 + any 2 Technology nodes) and **Load-Balanced Watchers** (`upgrades/infrastructure.md` INF-T20: INF-E4 + any 2 Technology nodes). Any two purchases in this tree arm both.

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Telecom holding quietly renews a very large mapping contract"), gold link line between chips, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Intelligence (`upgrades/intelligence.md`), Infrastructure (`upgrades/infrastructure.md`), and Media (node count only); through them to Counter-Sweep resolution (`03` §7.3/SIM-T22), Groundwork seeding (`03` §5.3), and the Exposure drip (`03` §6.1).

---

## 7. Aggregates & audit

TUNING: **TEC-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `intel.daily.add` | −0.02 (DevTier ≥ 3) −0.03 (DevTier ≥ 4) −0.02 (global) → −0.07 stacked in the wealthy rim | equilibrium ≈ −1.75 A there (convergence 0.04); ≈ −4.1 A with the full Intelligence stack |
| `res.decay.add` / `res.growth.mult` | +0.02 (I ≥ 25), +0.02 more (I ≥ 60) / ×0.90 (I ≥ 60) | held-region policing; multiplies with Security and RES-H3 |
| `res.growth.add` | +0.02 in DevTier ≤ 2 ∧ I ≥ 25 (A3 trade-off) | the automation grievance |
| `pc.daily.add` | −0.03 in Dominated+ (S4 trade-off) | K_P gain vs U_occ risk |
| `inf.growth.mult` | ×1.08 in DevTier ≤ 2 | frontier statement; pairs with ECN-C2's Economy < 50 ×1.06 |
| `reach.add` | +4 | K_reach ×1.133 |
| `op.duration.mult` | ×0.855 (A1 × X1) | ×0.770 with INT-A2 |
| `op.success.add` | Counter-Sweep +6, Media Blitz +6, Leverage Dossier +8 | all opType-scoped |
| `exposure.region.mult` | ×0.92 in DevTier ≥ 4 (×0.874 with Everyone's Broker) | multiplies with Economy's ×0.595 → ×0.52–0.55 wealthy-rim attribution |
| `windfall.ip.mult` / `windfall.cap.add` / autocollect | ×1.10 / +1 / day 10 @ 80% | saturation ledger (ECO-T05) unchanged and still binds |
| Heat net | **+3** (+2 D5, −2 A3, +3 S5) | the loud tree; Economy's Shell branch is the muffler |
| `coh.eq.add` | +2 | |
| `flashpoint.clock.add` | +3 | 15/10/8/7 → 18/13/11/10 |
| Income impact | none beyond Windfall value/convenience — **no `ip.monthly.add` in this tree** | ECO-T12 ledger untouched except `windfall.ip.mult` stacking already budgeted by `04` §8.1 |

**Trigger:** continuous. **UI surface:** Reach/Grip/Heat hover itemization; Reckoning tab attribution lines; Flashpoint hover clocks. **Interactions:** the whole table routes through `03` §4–§6 and the Windfall economy (`04`); audit note for `16-balancing.md`: The Combine archetype (canon §5.2) buys this tree at a discount but pays +15% Exposure from ops — TEC-D4 and the ×0.874 synergy product are priced to roughly neutralize that surcharge in the wealthy rim, not globally.

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — Camera Economy (held-region policing).** S1 (10) + S2 (12) → S3 (18) → S4 (30). Total **70 IP**, complete ≈ Day 300 (30 Novem 2041). Every Entrenched+ region decays Resistance 40% faster, Dominated+ regions grow it 10% slower on top, Counter-Sweep runs at 71+, and the whole DevTier ≥ 3 world sheds Intelligence Activity. The correct opening when your first continent is Vespria or Suvarna and the plan is to hold, not sprint. Weakness: the S4 PC bleed in Dominated regions — schedule Media Blitz (cheap at 7 IP with D2) or accept the U_occ tax.

**Build 2 — Frontier Machines (low-tier land grab).** D1 (8) + A1 (10) → A2 (15) → A3 (28). Total **61 IP**, complete ≈ Day 280 (10 Novem 2041). Tembala, Drazna, and Awran grow 8% faster under +4 Reach, Mbaza's Leapfrog runs on a 70-day ring, and Cohesion sits at 57 with Heat −2 — the quietest 61 IP in the catalog. With INF-D1 owned, the Cold Start synergy fills Groundwork 30% faster across the same regions: Untouched Tembala seeds itself while you work elsewhere. Watch the A3 grievance row once those regions pass Influence 25.

**Build 3 — The Broker Standard (Exposure control for The Combine).** D1 (8) + D2 (12) → D3 (18) + D4 (21) → D5 (34). Total **93 IP**, complete ≈ Day 400 (10 Corun 2042). Wealthy-rim attribution ×0.92 (×0.874 with two Media nodes), Arlenne's exposé engine defanged, Windfalls +10%, and Dossiers at 58 base that blind the target's services for 60 days. This is The Combine's mandatory spine: it refunds the archetype's +15% op-Exposure surcharge where it hurts (the drip qualifies only in DevTier ≥ 4 regions) and its discount makes the whole line ~15–20 IP cheaper.

**Capstone timing.** A4 + S5 cost 115 together and land ≈ Day 700–800 (10 Ender 2042 – 20 Maris 2043 at median pace); Standing Remittance immediately insures the late-game bubble field at 80%. The Lattice (130) lands ≈ Day 950–1050: +3 days on every Flashpoint clock converts Brutal's 8-day fuses back into Standard's 11, the ×0.855–0.770 duration stack adds roughly one extra op cycle per month per Operative, and the 4th Windfall slot is worth ~25–35 IP over a Reckoning-era endgame. Buy it before Commission Aletheia convenes, not after — its value is time, and time is what The Reckoning stops selling.

**Pairing note.** Technology sees; **Intelligence** (`upgrades/intelligence.md`) acts on what is seen — two Technology nodes arm The Long Ear, and S3 + INT-C2 arm Pattern of Life. For the prediction layer above both, see **Research** (`upgrades/research.md`): Technology's Living Map shows the cells that exist; Research's Cell Weather warns where next week's will form.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| TEC-T00 | Roster, costs, prereqs |
| TEC-S1..S5, TEC-D1..D5, TEC-A1..A4, TEC-X1 | Per-node effect blocks (15) |
| TEC-T20 | Regional riders |
| TEC-T21 | Hidden synergies |
| TEC-T22 | Whole-tree aggregates |
