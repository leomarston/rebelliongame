# Upgrades — The INTELLIGENCE Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Intelligence** Doctrine tree (canon §3.4: "tradecraft, infiltration, counter-espionage") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the **Operative capacity budget** shared with Security and Administration, and the Doctrine-side keys for Operation crit/botch/failure math.
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), Operation resolution math (`03` §7, SIM-T20/T21/T22), Operative pool (`03` §7.1), cost bands and tier gates (canon §6; `04-influence-economy.md` ECO-T07/T08), Operation EV reference (`04` ECO-T17), regional bonuses (`02-world-atlas.md`: KES-, VEL-, TSI-, NOR-BONUS), conditional doctrine rider rule (`upgrades/economy.md`).
> **Feeds:** `16-balancing.md` (all TUNING tables), `06-resistance.md` (hidden-cell reveal hook), `10-ui-screens.md` (Doctrines tab; Reckoning-tab forecast panel), `upgrades/security.md` (one shared hidden synergy).
>
> The organization's product is certainty. It is manufactured in rooms without windows, by people without names, from other people's mistakes.

> New Canon: The Intelligence tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **451 IP** — a permitted variance from ECO-T07's default 4/4/4/2/1 ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; the T5 capstone requires **both** T4 nodes. With Economy 455, Infrastructure 474, Security 478 (`upgrades/security.md`, the paired build), Technology 461, Research 474, and the remaining four trees at the 455 default, the catalog totals **4,613 IP** (final matrix: `16-balancing.md` BAL-T18a) — inside canon's 4,200–4,800.

> New Canon: This tree uses the **conditional doctrine rider** rule defined in `upgrades/economy.md` (region-state-scoped modifiers re-evaluated daily at tick step 8b, zero RNG).

> New Canon: **Operative capacity budget.** Canon §6's "+1 per relevant Doctrine tier (max 10)" is allocated across exactly three trees: **Intelligence +3** (INT-A1 at T1, INT-B4 at T3, INT-A5 at T4), **Security +3** (SEC-F3 at T2, SEC-P5 at T3, SEC-F5 at T4 — see `upgrades/security.md`), **Administration +2** (one T2 node, one T4 node; binding on `upgrades/administration.md`). No other tree may write `operative.cap.add`. Doctrine total +8 → pool 2 + 8 = **10**, exactly the canon hard max. The Directorate archetype's +2 (canon §5.2) stacks into the same hard max — a Directorate run reaches cap 10 with only +6 from Doctrines.

---

## 1. Tree identity

- **Strategic role:** the **Operations tree**. Intelligence is the largest writer of `op.success.add` (ECO-T17 names it the fastest EV lever for Counter-Sweep and the thing that makes Extraction "near-certain"), the only tree that bends the crit and botch bands (`03` §7.3), and the tree that buys the 3rd, 4th, and 5th Operatives. Where other trees change what the world is, this one changes what the Director can get away with.
- **What it does NOT do:** no `grip.add` or erosion work (Security's mandate), no Exposure scrubbing at the source (`exposure.daily.add` is Economy's Shell branch; this tree instead makes failures cheaper and gains slower via `exposure.gain.mult`), no election swing (Media/Diplomacy), no route or gate effects (Infrastructure).
- **Built-in tension:** tempo is Heat. Every Operative this tree adds invites +2 HeatBase per active op and −0.02 Cohesion/day of overstretch (`03` §6.4/§6.3). The tree sells a bigger bench and quieter failures; it does not sell the discipline to sit still.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **A — Tradecraft** | safehouses, couriers, cutouts, stations | op tempo, failure armor, Operative capacity |
| **B — Infiltration** | sleepers, diaspora networks, deep cover | Infiltrate mastery, hard-target entry, Influence growth |
| **C — Counter-Espionage** | vetting, mole hunts, files on everyone | Counter-Sweep/Extraction/Dossier mastery, Intelligence Activity drain, leak defense |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:intelligence:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7); hover cards show exact registry writes and, for conditional riders, the current qualifying regions; Operative-granting chips carry a slot-token glyph, and purchase adds a token to the Operations tab bench with a source tooltip. **Interactions:** modifier stack (`03` §3), Operation resolution (`03` §7.3), Operative pool (`03` §7.1), Heat/Cohesion feedback (`03` §6.3/§6.4).

> New Canon: New registry keys used by this tree, added to the `03` §3.3 registry: **`op.crit.band.mult`** (×; multiplies the SIM §7.3 crit fraction — outcome is CRITICAL SUCCESS when `u < clamp(0.15 × Π, 0, 0.45) × P`), **`op.botch.band.mult`** (×; multiplies the 0.25 botch fraction of the failure range — botch when `u ≥ 100 − 0.25 × Π × (100 − P)`), **`op.fail.exposure.add`** (pts; adds to the SIM-T21 base failure Exposure amounts **before** the §6.1 phase/difficulty multipliers, floor +1.0 per failure; region surcharges such as Norvela's Glass Charter +3 apply after and are untouched). This tree also reuses **`op.payload.rider:<opType>`** (New Canon in `upgrades/economy.md`).

> New Canon: `exposure.gain.mult` placement clarified: it multiplies the §6.1 **gross** term (heatGain + dripGain + eventGain + passive), stacking multiplicatively with the Meridian ×1.25 ratchet and `K_diff.exposureGain`; it never touches reductions or the −0.5/day net-decline floor.

---

## 2. Roster

TUNING: **INT-T00 — Intelligence tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| INT-A2 | Courier Legends | `courier-legends` | Tradecraft | T1 | 8 | — | `op.duration.mult` |
| INT-A1 | Safehouse Ring | `safehouse-ring` | Tradecraft | T1 | 10 | — | `operative.cap.add` **(+1 Operative)** |
| INT-B2 | Listening Posts | `listening-posts` | Infiltration | T1 | 10 | — | `intel.daily.add` |
| INT-B1 | Sleeper Cultivation | `sleeper-cultivation` | Infiltration | T1 | 12 | — | `op.success.add:Infiltrate` |
| INT-C1 | Vetting Bureau | `vetting-bureau` | Counter-Espionage | T1 | 12 | — | `coh.eq.add` |
| INT-C2 | Mole Hunts | `mole-hunts` | Counter-Espionage | T2 | 15 | C1 **or** B2 | `op.success.add:Counter-Sweep` |
| INT-A3 | Compartmentation Doctrine | `compartmentation-doctrine` | Tradecraft | T2 | 18 | A1 **or** A2 | `op.botch.band.mult` |
| INT-B3 | Diaspora Handlers | `diaspora-handlers` | Infiltration | T2 | 18 | B1 **or** B2 | `inf.growth.mult`, `op.payload.rider:Infiltrate` |
| INT-C3 | Burn Protocols | `burn-protocols` | Counter-Espionage | T2 | 21 | C1 | `op.success.add:Extraction`, `op.cost.mult:Extraction` |
| INT-A4 | The Cutout Exchange | `the-cutout-exchange` | Tradecraft | T3 | 28 | A3 | `op.fail.exposure.add`, `op.cost.mult` |
| INT-B4 | Second Lives | `second-lives` | Infiltration | T3 | 30 | B3 | `operative.cap.add` **(+1 Operative)**, `inf.growth.mult` |
| INT-C4 | Counterintelligence Grid | `counterintelligence-grid` | Counter-Espionage | T3 | 34 | C2 **or** C3 | `intel.daily.add`, hidden-cell reveal |
| INT-A5 | Parallel Station Network | `parallel-station-network` | Tradecraft | T4 | 55 | A4 | `operative.cap.add` **(+1 Operative)**, `op.success.add`, `heat.add` |
| INT-C5 | The Whisper Index | `the-whisper-index` | Counter-Espionage | T4 | 60 | C4 | `op.success.add:Leverage Dossier`, `res.growth.mult` |
| INT-X1 | The Orrery | `the-orrery` | capstone | T5 | 120 | A5 **and** C5 | `op.crit.band.mult`, `intel.daily.add`, `exposure.gain.mult` |

Tier subtotals: T1 = 52 (8+10+10+12+12) · T2 = 72 (15+18+18+21) · T3 = 92 (28+30+34) · T4 = 115 (55+60) · T5 = 120 · **Tree total = 451 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓). Operative grants: **INT-A1 (T1), INT-B4 (T3), INT-A5 (T4)** — one per tier, per the budget above.

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent.

```
T5                              +--------------------------------+
                                |  X1  THE ORRERY           120  |
                                +----------------+---------------+
                                requires BOTH:  A5  and  C5
                                     |                     |
T4          +------------------------+------+   +----------+-----------------+
            | A5 PARALLEL STATION NETWORK 55|   |  C5 THE WHISPER INDEX   60 |
            +------------------------+------+   +----------+-----------------+
                         |                                 |
T3   +-------------------+---+  +----------------+  +------+---------------------+
     | A4 THE CUTOUT         |  | B4 SECOND      |  | C4 COUNTERINTELLIGENCE     |
     |    EXCHANGE        28 |  |    LIVES    30 |  |    GRID                 34 |
     +-------------------+---+  +-------+--------+  +---+-------------------+---+
                         |              |          or>  /                    \ <or
T2   +-------------------+---+  +-------+--------+  +--+------------+  +------+-------+
     | A3 COMPARTMENTATION    |  | B3 DIASPORA   |  | C2 MOLE       |  | C3 BURN      |
     |    DOCTRINE         18 |  |    HANDLERS 18|  |    HUNTS   15 |  |    PROTOCOLS |
     +--+----------------+----+  +--+---------+--+  +--+---------+--+  |           21 |
   or> /                  \ <or or> /          \ <or   /          \    +------+-------+
T1  +-+----------+  +------+---+ +-+---------+ +-+----+----+  +----+--------+ |
    | A1 SAFE-   |  | A2 COUR- | | B1 SLEEPER | | B2 LISTEN- |  | C1 VETTING |-+
    |    HOUSE   |  |    IER   | |    CULTIVA-| |    ING     |  |    BUREAU  |
    |    RING 10 |  |  LEGENDS | |    TION 12 | |    POSTS 10|  |         12 |
    +------------+  |        8 | +------------+ +------------+  +------------+
                    +----------+
```

Reading: A3 opens from either Tradecraft T1; B3 from either Infiltration T1; C2 opens from Vetting Bureau **or** Listening Posts (the cross-branch edge — signals feed mole hunts); C3 requires C1; C4 from either Counter-Espionage T2; C5 requires C4. The capstone forces a Tradecraft + Counter-Espionage double-deep — Infiltration is the tree's independent wing, done at T3.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated.

### Branch A — Tradecraft

#### INT-A1 — Safehouse Ring — T1 · 10 IP · prereq: none

Twelve apartments in eleven cities, each rented by a widow who does not exist. The kettle is always warm.

TUNING: INT-A1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `operative.cap.add +1` — the **3rd Operative** (pool 2 → 3, canon hard max 10) |
| Trade-off | — |
| UI surface | New slot token on Org sheet → Operations tab, tooltip "Safehouse Ring"; Doctrines tab chip carries the slot-token glyph |
| Interactions | Operative pool (`03` §7.1); op tempo vs Cohesion overstretch (−0.02/day per active op, `03` §6.3) and Heat (+2 HeatBase per active op, `03` §6.4); ops budget (`04` §5.2 — a 3rd slot roughly halves early queue time) |

#### INT-A2 — Courier Legends — T1 · 8 IP · prereq: none

The papers are real; the person carrying them is the forgery. Border stamps accumulate like alibis.

TUNING: INT-A2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.duration.mult ×0.90` (all Operations; `03` §7.2 rounds and floors at 3 d: Infiltrate 12→11, Media Blitz 6→5, Counter-Sweep 10→9, Election Levers 14→13, Financial Injection 8→7, Leverage Dossier 20→18, Disinformation 10→9, Extraction 5→5) |
| Trade-off | — |
| UI surface | Ops launcher duration line shows the modified value |
| Interactions | Success is computed at completion (`03` §7.2 New Canon) — a shorter clock is a real risk cut against drifting region stats; fewer op-days also means fewer Heat-days (`03` §6.4) and less Cohesion overstretch (`03` §6.3); stacks multiplicatively with INF-P1's Extraction ×0.80 (5 × 0.8 × 0.9 = 3.6 → 4 d) |

#### INT-A3 — Compartmentation Doctrine — T2 · 18 IP · prereq: A1 or A2

Each cell knows one name, one task, one exit. When a wall fails, it fails alone.

TUNING: INT-A3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Tsingara rider continuous while owned |
| Effect | `op.botch.band.mult ×0.5` (botch band 25% → 12.5% of the failure range, `03` §7.3 — halves the botches that spawn exposé Flashpoints; failures still pay full SIM-T21 Exposure) |
| Regional rider | **Tsingara**: the TSI-BONUS **Mirror Trace** surcharge on failed ops there drops from **+3 to +1 Exposure** — the trace ends at a cell that never heard of you |
| Trade-off | — |
| UI surface | Ops launcher outcome-band diagram shows the shrunken red botch segment; Tsingara Region panel shows a rider chip |
| Interactions | Botch → exposé Flashpoint spawning (`03` §7.3/§9.2, SIM-T25); TSI-BONUS (`02`); Exposure event channel (`03` §6.1); the anti-farm audit's Flashpoint-ranching row (`04` §8.3 #3) gets safer, not richer — reward caps unchanged |

#### INT-A4 — The Cutout Exchange — T3 · 28 IP · prereq: A3

Between you and every operation stand four intermediaries who have never met. Two of them are invoices.

TUNING: INT-A4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.fail.exposure.add −1.0` (SIM-T21 base failure Exposure +2/+5/+8 → **+1/+4/+7**, floor +1.0; applied before the §6.1 Pattern ×1.25 and difficulty multipliers; Norvela's Glass Charter +3 surcharge is separate and unaffected) |
| Trade-off | `op.cost.mult ×1.10` (all Operations — intermediaries bill) |
| UI surface | Ops launcher failure line shows the reduced Exposure figure; cost line shows the +10% itemized |
| Interactions | Failure Exposure (`03` §7.4); ops economy (`04` ECO-T17 — every failure leg improves; Leverage Dossier's expected failure cost drops ~12%); repeat-op surcharge multiplies with the ×1.10 (`04` §5.3); hidden synergy **Dead Letters** (§6) |

#### INT-A5 — Parallel Station Network — T4 · 55 IP · prereq: A4

A second organization exists inside the first, staffed by people the first has never hired. It handles everything difficult.

TUNING: INT-A5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `operative.cap.add +1` — the tree's **T4 Operative**; `op.success.add +3` (global, all 8 Operation types); `heat.add −2` (stations absorb signatures) |
| Trade-off | — |
| UI surface | New slot token ("Parallel Station"); ops launcher P breakdown itemizes the +3; Heat bar hover |
| Interactions | Operative pool (`03` §7.1 — with INT-A1/B4 and Security's three grants the doctrine budget completes at 10); success math (`03` §7.3 — the +3 stacks under every scoped add in this tree); Heat → Exposure (`03` §6.4); Cohesion overstretch is the tax on actually using the bench (`03` §6.3) |

### Branch B — Infiltration

#### INT-B1 — Sleeper Cultivation — T1 · 12 IP · prereq: none

Recruit them at twenty, promote them for thirty years, ask the favor at fifty. Patience is a weapon with no counter.

TUNING: INT-B1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.success.add +10` scope `opType:Infiltrate` (base 80% → 90%) |
| Trade-off | — |
| UI surface | Infiltrate launcher shows modified P with source line |
| Interactions | Operation success (`03` §7.3); Untouched seeding (`03` SIM-T06 — a surer Infiltrate is the fastest road to Influence 3.000 footholds, continent-first Windfalls, and Foothold awards, `04` ECO-T02/T03); ECO-T17 names Infiltrate the EV benchmark — this node raises it ~12% |

#### INT-B2 — Listening Posts — T1 · 10 IP · prereq: none

Fishing trawlers, weather stations, a chain of very quiet embassies of no one. Everything said near a coast is eventually said to you.

TUNING: INT-B2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b) |
| Effect | `intel.daily.add −0.015` in every region with Influence ≥ 25 (Entrenched+) |
| Trade-off | — |
| UI surface | Region panel Intelligence Activity trend itemizes the drain |
| Interactions | Intelligence Activity (`03` §4.5 — against convergence 0.04/day this shifts equilibrium ≈ −0.4 A); K_A on growth, inflow, and Groundwork (`03` §4.1/§5.3); op success c_A terms (`03` §7.3); hidden synergy **The Long Ear** (§6); stacks additively with INF-D5's −0.03 |

#### INT-B3 — Diaspora Handlers — T2 · 18 IP · prereq: B1 or B2

Every expatriate community keeps a ledger of favors owed back home. You are now its accountant.

TUNING: INT-B3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); rider fires per successful Infiltrate |
| Effect | `inf.growth.mult ×1.05` (global); `op.payload.rider:Infiltrate` = `{intel.daily.add, ADD, −0.05, region, 60d}` — every successful Infiltrate also numbs the target's counter-intelligence for two months |
| Trade-off | — |
| UI surface | Region panel dI/day breakdown; Infiltrate resolution popup lists the rider as a timed modifier |
| Interactions | Influence growth (`03` §4.1); Operation payloads (`03` SIM-T22 — crit ×1.5 deepens the rider to −0.075); Intelligence Activity (`03` §4.5); pairs with the `diaspora-web` and `clan-networks` tag regions where Infiltrate is already privileged (`02` §2) |

#### INT-B4 — Second Lives — T3 · 30 IP · prereq: B3

The surgeon in Tsingara, the archivist in Velgrad, the auditor in Norvela: all decorated, all beloved, all yours since university.

TUNING: INT-B4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); conditional rider re-evaluated daily |
| Effect | `operative.cap.add +1` — the tree's **T3 Operative**; `inf.growth.mult ×1.10` in every region with Intelligence Activity ≥ 80 (Day 1: Tsingara 92, Velgrad 90, Kestrel Isles 88, Ashkara 82; the Pattern/Reckoning phase bumps push more regions over the line — hard targets get softer exactly when the world hardens) |
| Regional rider | **Norvela**: the NOR-BONUS Glass Charter op fail-risk surcharge drops from **+20 pp to +10 pp** — the auditor pre-clears your paperwork |
| Trade-off | `heat.add +2` — deep cover is expensive to service, and money moves |
| UI surface | New slot token ("Second Life"); Region panel shows the conditional multiplier where live; Norvela rider chip |
| Interactions | Operative pool (`03` §7.1); Influence growth vs K_A (`03` §4.1 — the multiplier partially cancels what high A takes away); phase machinery (`03` §6.1 — phaseIndex feeds A_target, enlarging this node's qualifying set); NOR-BONUS (`02`); Heat (`03` §6.4) |

### Branch C — Counter-Espionage

#### INT-C1 — Vetting Bureau — T1 · 12 IP · prereq: none

Everyone is re-interviewed annually by someone who already knows the answers. Retirement parties are held for the ones who lie well.

TUNING: INT-C1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `coh.eq.add +3` (untended Cohesion equilibrium 55 → 58) |
| Trade-off | — |
| UI surface | Org sheet Cohesion meter hover itemizes the source |
| Interactions | Cohesion (`03` §6.3 — pushes the leak threshold (<40) further away; exactly cancels ECN-A4 Mirror Banks' −3); defections (`03` §6.3) feed Exposure and the Operative pool, so this is bench insurance too; Administration owns the deep Cohesion play — this is the tradecraft floor |

#### INT-C2 — Mole Hunts — T2 · 15 IP · prereq: C1 or B2

Their service has a mole. It is not always yours, but it is always useful that they wonder.

TUNING: INT-C2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.success.add +8` scope `opType:Counter-Sweep` (base 65% → 73%) |
| Trade-off | — |
| UI surface | Counter-Sweep launcher shows modified P |
| Interactions | Operation success (`03` §7.3); Resistance (`03` §4.2 — ECO-T17: "op.success.add (Intelligence tree) moves EV fastest" for Counter-Sweep); stacks with SEC-F3's +5 and INT-A5's +3 to 81 base; the payload side (+25% effect) belongs to KES-BONUS state B and the `surveillance-state` tag (`02`) — P-side and payload-side multiply |

#### INT-C3 — Burn Protocols — T2 · 21 IP · prereq: C1

The moment an asset smokes, three cars, two passports, and one funeral notice are already moving. Grief is pre-drafted.

TUNING: INT-C3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.success.add +15` scope `opType:Extraction` (base 50% → 65%); `op.cost.mult ×0.75` scope `opType:Extraction` (base 12 → 9 IP) |
| Trade-off | — |
| UI surface | Extraction launcher shows modified P and struck-through cost |
| Interactions | Pending burned-asset spikes (`03` §7.4 — spike dueDay = day + 5; with INT-A2 the 5-day base clock gives a full day of slack); Cohesion +3 on success (SIM-T22); ops economy (`04` ECO-T17: Extraction is already the cheapest suppression at 6.3 IP/Exposure-pt — this node roughly doubles its margin); Extraction is surcharge-exempt (`04` ECO-T10), so the discount is never eroded |

#### INT-C4 — Counterintelligence Grid — T3 · 34 IP · prereq: C2 or C3

A map of every watcher in Orbis, updated nightly. The watchers file their own positions; they just don't know to whom.

TUNING: INT-C4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; reveal continuous; Kestrel Isles rider continuous while owned |
| Effect | `intel.daily.add −0.05` in every region with Influence ≥ 40; **hidden-cell reveal**: hidden Resistance cells (`06-resistance.md`) are permanently visible in regions with Influence ≥ 60 — no Counter-Sweep needed to find them |
| Regional rider | **Kestrel Isles**: the KES-BONUS state-A "College watches its neighborhood" modifier (Intelligence Activity +10 across all four Vespria regions while your Kestrel Influence <25) is halved to **+5** — the College's collectors are partly your collectors |
| Trade-off | — |
| UI surface | Region panel A-trend itemizes the drain; hidden cells render at full opacity with a "known" pin in qualifying regions; Vespria A-tooltips show the halved Kestrel line |
| Interactions | Intelligence Activity (`03` §4.5 — with INT-B2 and INT-X1, deep holdings run −0.095/day ≈ −2.4 A at equilibrium); `06` cell targeting (Counter-Sweep target validity needs Resistance ≥ 10 — the reveal shows where before the map turns amber); KES-BONUS (`02`); hidden synergy **The Informant State** (§6) extends the reveal to Influence ≥ 40 |

> New Canon: **Hidden-cell reveal hook.** `06-resistance.md` must support a doctrine-driven passive reveal flag per region (no RNG, evaluated daily with the conditional riders); INT-C4 sets it at Influence ≥ 60, The Informant State synergy at ≥ 40.

#### INT-C5 — The Whisper Index — T4 · 60 IP · prereq: C4

A card for every minister, colonel, editor, and heir in Orbis: what they did, who watched, what it costs. The index is never read aloud.

TUNING: INT-C5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Velgrad rider fires per successful op there; trade-off fires per defection event |
| Effect | `op.success.add +12` scope `opType:Leverage Dossier` (base 50% → 62%; 65% with INT-A5); `res.growth.mult ×0.95` (global — organizers hesitate when the organizer before them vanished politely) |
| Regional rider | **Velgrad**: each successful Operation in Velgrad adds **+7 Court Ledger** instead of VEL-BONUS's +5 — the palace files were half-written already |
| Trade-off | Each defection (Cohesion < 25 weekly roll, `03` §6.3) additionally fires Exposure eventGain **+3.0** — the defector leaves with extracts of the Index |
| UI surface | Dossier launcher shows modified P; Velgrad Court Ledger bar itemizes the rider; the defection headline names the stolen extracts |
| Interactions | Leverage Dossier (`03` SIM-T20/T22 — c_A −0.15 makes this node's +12 worth most after C4's A-drain); Resistance growth (`03` §4.2); VEL-BONUS Court Ledger and Succession Windows (`02`); Cohesion (`03` §6.3 — this node makes Administration/Vetting investment load-bearing); hidden synergy **The Informant State** (§6) |

### Capstone

#### INT-X1 — The Orrery — T5 · 120 IP · prereq: A5 and C5 (both T4s)

A room where Orbis turns in brass and lamplight: every service, every investigation, every rumor, geared and meshing. You do not predict the world; you read tomorrow's minutes today.

TUNING: INT-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.crit.band.mult ×2.0` (crit at `u < 0.30 × P`, clamp 0.45 — all Operation payloads land ×1.5 twice as often); `intel.daily.add −0.03` (global, all 24 regions); `exposure.gain.mult ×0.92` (multiplies §6.1 gross gains; stacks with difficulty and the Meridian ×1.25 ratchet; does not touch reductions) |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here) |
| UI surface | Gold-rimmed capstone chip; the World sheet → Reckoning tab gains a **30-day source forecast** panel (projected Exposure by source line, computed from current modifiers — display only, no sim effect); crit resolutions stamp a double seal |
| Interactions | Operation resolution (`03` §7.3 — at P 80 the crit band moves 12% → 24% of draws); Exposure (`03` §6.1 — during The Reckoning the ×0.92 discounts Commission Aletheia's passive tick and all event gains alike, worth ≈ −0.02..−0.04/day against a late-game profile); Intelligence Activity (`03` §4.5 — leans against both phase bumps); The Meridian Files ratchet stays untouched — the Orrery reads the consortium, it does not dissolve it |

> New Canon: The Reckoning tab's 30-day source forecast panel (Orrery-gated, display-only) is added to the `10-ui-screens.md` inventory.

---

## 5. Regional modifiers (summary)

TUNING: **INT-T20 — Intelligence tree regional riders**

| Region | Node | Rider (exact) |
|---|---|---|
| **Tsingara** | INT-A3 | Mirror Trace surcharge on failed ops in Tsingara +3 → **+1 Exposure** |
| **Norvela** | INT-B4 | Glass Charter op fail-risk surcharge +20 → **+10 pp** in Norvela |
| **Kestrel Isles** | INT-C4 | KES-BONUS state-A Vespria-wide Intelligence Activity modifier +10 → **+5** |
| **Velgrad** | INT-C5 | Court Ledger gain per successful op in Velgrad +5 → **+7** |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; each modified bonus tooltip restates the new number with the doctrine source. **Interactions:** each rider binds this tree to a `02` regional bonus (TSI-, NOR-, KES-, VEL-BONUS) and through it to Exposure, Operations, Intelligence Activity, or succession politics — the tree's mandate is precisely the four hardest counter-intelligence targets in Orbis.

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation.

TUNING: **INT-T21 — Intelligence hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **The Long Ear** | INT-B2 Listening Posts + any **2** Technology Doctrine nodes | additional `intel.daily.add −0.015` in Entrenched+ regions (Listening Posts total −0.03) — the trawlers grew antennas |
| **Dead Letters** | INT-A4 The Cutout Exchange + ECN-A2 Layered Custody | additional `op.fail.exposure.add −0.5` (tree total −1.5; the +1.0 per-failure floor still binds) — the intermediaries' paper dies in the custody chain |
| **The Informant State** | INT-C5 The Whisper Index + SEC-P6 Bureau of Public Calm | additional `res.spawn.mult ×0.85` (global; product with SEC-P5 = ×0.7225) and the INT-C4 hidden-cell reveal threshold drops from Influence ≥ 60 to **≥ 40** — the precincts file to the Index now |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Ministry clerks report record year for anonymous tips"), gold link line between chips, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Technology (node count only), Economy (`upgrades/economy.md`), and Security (`upgrades/security.md`, where The Informant State is cross-listed); through them to Intelligence Activity (`03` §4.5), failure Exposure (`03` §7.4), and weekly resistance planning (`03` §4.2.3).

---

## 7. Aggregates & audit

TUNING: **INT-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `operative.cap.add` | **+3** (A1, B4, A5) | pool 5 alone; 8 with Security; 10 with Administration (canon max) |
| `op.success.add` | +3 global; Infiltrate +13, Counter-Sweep +11, Extraction +18, Leverage Dossier +15 (incl. global) | bases → 93/76/68/65 before region terms, clamp 95 |
| Crit / botch bands | 0.30 × P / 12.5% of failure range | SIM §7.3 as modified by X1/A3 |
| `op.fail.exposure.add` | −1.0 (−1.5 with Dead Letters) | ~9 failures per reference run → ≈ −9 raw Exposure |
| `op.duration.mult` / `op.cost.mult` | ×0.90 global / ×1.10 global, Extraction ×0.75 | net Extraction cost 10 IP (12 × 1.10 × 0.75) |
| `intel.daily.add` | −0.015 (I≥25) −0.05 (I≥40) −0.03 (global) → −0.095 stacked | equilibrium ≈ −2.4 A in deep holdings (convergence 0.04) |
| `inf.growth.mult` | ×1.05 global; ×1.155 where A ≥ 80 | the hard-target statement |
| `res.growth.mult` | ×0.95 global | multiplies with Security's suppression stack |
| Heat net | **0** (+2 B4, −2 A5) | the quiet tree; Heat comes from *using* the bench (+2/op) |
| `coh.eq.add` | +3 | offsets one Mirror Banks; Administration is the deep fix |
| `exposure.gain.mult` | ×0.92 | gross-side; stacks under difficulty and the Meridian ratchet |

**Trigger:** continuous. **UI surface:** Operations tab bench (5 tokens from this tree's grants), Reach/Grip/Heat hover itemization, Reckoning tab forecast (X1). **Interactions:** the whole table routes through `03` §7 and §6; the audit note for `16-balancing.md`: a full-tree, full-bench player runs ~5 concurrent ops → +10 HeatBase and −0.10 Cohesion/day of overstretch — this tree deliberately does not pay those bills (Economy's Shell branch and Administration do).

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — The Third Chair (tempo opening).** A1 (10) + B1 (12) → C2 (15) + C3 (21). Total **58 IP**, complete ≈ Day 250 (10 Ombre 2041). Three Operatives, Infiltrate at 90 base, Counter-Sweep at 73, Extraction at 65 for 9 IP. This is the generalist opening for any archetype that intends to *do things*; it front-loads the ECO-T02/T03 milestone economy by seeding continents faster. Weakness: nothing here defends failure — a Brutal botch streak still bites.

**Build 2 — Faces in the Crowd (hard-target entry).** B1 (12) + B2 (10) → B3 (18) + A3 (18) → B4 (30). Total **88 IP**, complete ≈ Day 400 (10 Corun 2042). Deep cover multiplies growth ×1.155 in the three intelligence powers (Tsingara, Velgrad, Kestrel Isles) plus Ashkara, the Mirror Trace is defanged, Norvela drops to +10 pp, and every Infiltrate numbs its target's counter-intelligence for 60 days. The correct spine for a Vespria/Zarova-first map and for The Directorate archetype.

**Build 3 — Nothing Sticks (Brutal/Mythic failure armor).** A2 (8) + C1 (12) → A3 (18) + C2 (15) → A4 (28) → C4 (34). Total **115 IP**, complete ≈ Day 500 (20 Junos 2042). Failure Exposure −1 across the board, botch band halved, Cohesion equilibrium +3, and a permanent A-drain with free cell reveal in Dominated regions. On Mythic — where The Meridian Files forms at Exposure 25 and every failure is ×1.25 ×1.25 — this build is worth more than any growth node in the catalog. Pair with Economy's Shell branch for the full stall.

**Capstone timing.** A5 + C5 cost 115 together and complete the doctrine Operative budget's Intelligence share (5 bench slots from this tree by ≈ Day 800, 20 Maris 2043 at median pace). The Orrery (120) lands ≈ Day 950–1050: the doubled crit band converts an endgame op tempo of ~1.5 launches/month into roughly one ×1.5 payload every other month, and the ×0.92 gross discount plus −9 failure Exposure per run buys ≈ 25–40 days of Reckoning clock — bought once, it is the difference between racing Commission Aletheia and pacing it.

**Pairing note.** Intelligence sharpens the tools; **Security** (`upgrades/security.md`) holds what the tools take. The intended tradecraft core is one branch deep in each by Day 500 — e.g., The Third Chair + Standing Watch ≈ 110 IP — with The Informant State synergy as the hidden payoff for going deep in both.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| INT-T00 | Roster, costs, prereqs |
| INT-A1..A5, INT-B1..B4, INT-C1..C5, INT-X1 | Per-node effect blocks (15) |
| INT-T20 | Regional riders |
| INT-T21 | Hidden synergies |
| INT-T22 | Whole-tree aggregates |
