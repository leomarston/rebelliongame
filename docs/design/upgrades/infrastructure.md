# Upgrades — The INFRASTRUCTURE Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Infrastructure** Doctrine tree (canon §3.4: "ports, grids, logistics dependency") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers, and every Doctrine-side modification to the three chokepoints (**Maylaru Straits**, **Qassara Canal**, **Kestrel Air Hub**).
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), spread model and route weights (`03` §5, SIM-T18), chokepoint gate tables (`02-world-atlas.md` §6.3: ATLAS-GATE-MAYLARU / QASSARA / KESTREL), Infrastructure tick (`03` §4.7), cost bands (canon §6; `04-influence-economy.md` ECO-T07/T08), regional bonuses (`02`).
> **Feeds:** `16-balancing.md` (all TUNING tables), `08-events-*.md` (one new event tag, §4), `10-ui-screens.md` (Doctrines tab, chokepoint glyph tooltips).
>
> Roads, wires, and cables do not vote, protest, or testify. They only decide what is possible.

> New Canon: The Infrastructure tree uses a **5/4/3/2/2** tier shape (16 nodes) totaling **474 IP** — a permitted variance from ECO-T07's default 4/4/4/2/1 ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; **each** T5 capstone requires **both** T4 nodes (the two capstones are independent purchases). With Economy at 455 and the other eight trees at the 455 default, the catalog totals 4,569 IP — inside canon's 4,200–4,800.

> New Canon: This tree uses the **conditional doctrine rider** rule defined in `upgrades/economy.md` (region-state-scoped modifiers re-evaluated daily at tick step 8b, zero RNG).

---

## 1. Tree identity

- **Strategic role:** the **spread-rate tree** and the Stability floor. Infrastructure drives the K_F growth factor (`03` §4.1: 0.6 + 0.008 × Infrastructure — every +10 Infrastructure is +8% Influence growth), feeds S_eq at weight 0.20 (`03` §4.3), and is the only tree that touches route weights and chokepoint gates. If Economy buys quiet, Infrastructure buys distance.
- **Chokepoint mandate:** the three canon gates (Maylaru Straits, Qassara Canal, Kestrel Air Hub) gate 10 of the world's 27 sea/air routes (S15–S18, A4–A9) and every practical path to Okaru, Australis, and the Meridios/Suvarna crossings. Four nodes and one capstone in this tree modify them; §5 consolidates the full before/after matrix.
- **What it does NOT do:** no IP income, no Exposure scrubbing (Economy's Shell branch), no `operative.cap.add`, no election machinery.
- **Built-in tension:** megaprojects are visible. Half the T3+ nodes pay in Heat or attribution; the tree grows the map faster than it can hide it.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **P — Ports & Logistics** | wharves, freeports, air slots, chokepoint concessions | route and gate mastery; Windfall logistics |
| **E — Energy Grids** | electrification, interconnects, dependency by breaker switch | Stability, Grip, erosion defense |
| **D — Digital Backbone** | last-mile franchises, dark fiber, sovereign data escrow | Reach, Intelligence suppression, air routes |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:infrastructure:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips; hover cards show exact registry writes, current qualifying regions for conditional riders, and — unique to this tree — a miniature gate diagram on chokepoint-touching nodes. **Interactions:** modifier stack (`03` §3), spread model (`03` §5), Reach/Grip/Heat aggregates (`03` §6.4), chokepoint gates (`02` §6.3).

> New Canon: New registry keys used by this tree, added to the `03` §3.3 registry: **`route.type.mult:<land|sea|air>`** (×; multiplies W_type in the `03` §5.2 pressure formula and §5.3 Groundwork, **Influence side only** — never Resistance spread), **`gate.threshold.add:<chokepoint>`** (pts; shifts the host-Influence condition of that gate's friendly state in the ATLAS-GATE tables), **`gate.mult.add:<chokepoint>`** (adds to the Influence-side gated-route multiplier in the states named by the source node), **`gate.op.relief:<chokepoint>`** (structured `{failRiskDelta, extraExposureRemoved}`; modifies that gate's Operation riders).

---

## 2. Roster

TUNING: **INF-T00 — Infrastructure tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| INF-P1 | Stevedore Unions | `stevedore-unions` | Ports & Logistics | T1 | 8 | — | `route.type.mult:sea`, `op.duration.mult` |
| INF-D1 | Last-Mile Franchises | `last-mile-franchises` | Digital Backbone | T1 | 8 | — | `infra.monthly.add` |
| INF-E1 | Rural Electrification Compacts | `rural-electrification-compacts` | Energy Grids | T1 | 9 | — | `infra.monthly.add` |
| INF-E2 | Metering Concessions | `metering-concessions` | Energy Grids | T1 | 10 | — | `stab.daily.add`, `grip.add` |
| INF-D2 | Registry of Registries | `registry-of-registries` | Digital Backbone | T1 | 10 | — | `reach.add` |
| INF-E3 | Peak-Load Politics | `peak-load-politics` | Energy Grids | T2 | 15 | E1 **or** E2 | `pc.daily.add` |
| INF-D3 | Dark Fiber Consortium | `dark-fiber-consortium` | Digital Backbone | T2 | 15 | D1 **or** D2 | `reach.add`, `exposure.region.mult` |
| INF-P2 | Slot Agreements | `slot-agreements` | Ports & Logistics | T2 | 16 | P1 | `gate.mult.add:Kestrel Air Hub`, `op.duration.mult` |
| INF-D4 | Backbone Peering Pacts | `backbone-peering-pacts` | Digital Backbone | T2 | 17 | D1 **or** D2 | `route.type.mult:air`, `gate.op.relief:Kestrel Air Hub` |
| INF-D5 | Sovereign Cloud Escrow | `sovereign-cloud-escrow` | Digital Backbone | T3 | 26 | D3 **or** D4 | `intel.daily.add`, `grip.add` |
| INF-P3 | Harbor Concessions | `harbor-concessions` | Ports & Logistics | T3 | 27 | P2 | `gate.threshold.add:Maylaru Straits`, `gate.threshold.add:Qassara Canal`, `heat.add` |
| INF-E4 | Grid Interconnect | `grid-interconnect` | Energy Grids | T3 | 29 | E3 | `grip.add`, `route.type.mult:land`, `event.weight.mult:grid-failure` |
| INF-E5 | The Switching House | `the-switching-house` | Energy Grids | T4 | 50 | E4 | `inf.erosion.mult`, `res.growth.mult`, `exposure.region.mult` |
| INF-P4 | Bonded Freeports | `bonded-freeports` | Ports & Logistics | T4 | 52 | P3 | `windfall.cap.add`, `route.type.mult:sea`, `windfall.ip.mult`, `heat.add` |
| INF-Z1 | The Deep Utility | `the-deep-utility` | capstone | T5 | 90 | P4 **and** E5 | `infra.monthly.add`, `erosion.unrest.mult`, `stab.daily.add` |
| INF-Z2 | The World Spine | `the-world-spine` | capstone | T5 | 92 | P4 **and** E5 | `gate.mult.add` (all three), `reach.add` |

Tier subtotals: T1 = 45 (8+8+9+10+10) · T2 = 63 (15+15+16+17) · T3 = 82 (26+27+29) · T4 = 102 (50+52) · T5 = 182 (90+92) · **Tree total = 474 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓).

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; each T5 needs both T4s) apply on top of the drawn edges. `\ /` edges marked **or** need only one parent.

```
T5     +------------------------------+          +------------------------------+
       |  Z1  THE DEEP UTILITY   90   |          |  Z2  THE WORLD SPINE    92   |
       +---------------+--------------+          +---------------+--------------+
         each requires BOTH:  P4  and  E5  (independent purchases)
                  |                                       |
T4     +----------+-----------+            +--------------+-----------+
       | P4 BONDED FREEPORTS 52|           |  E5 THE SWITCHING HOUSE 50|
       +----------+-----------+            +--------------+-----------+
                  |                                       |
T3     +----------+-----------+   +--------------+ +------+---------------------+
       | P3 HARBOR             |  | E4 GRID      | | D5 SOVEREIGN CLOUD         |
       |    CONCESSIONS     27 |  | INTERCONNECT | |    ESCROW               26 |
       +----------+-----------+  |           29 | +---+--------------------+---+
                  |              +------+-------+     |                    |
                  |                     |        or>  /                     \ <or
T2     +----------+-----------+  +------+-------+ +--+------------+  +------+----------+
       | P2 SLOT AGREEMENTS 16 |  | E3 PEAK-LOAD | | D3 DARK FIBER |  | D4 BACKBONE     |
       +----------+-----------+  |  POLITICS 15 | | CONSORTIUM 15 |  | PEERING PACTS 17|
                  |              +--+--------+--+ +--+---------+--+  +--+-----------+--+
                  |            or>  /         \ or> /           \  or> /             \
T1     +----------+--------+  +---+--------+ +-+---+--------+ +-+----+---------+ +---+-------------+
       | P1 STEVEDORE       |  | E1 RURAL   | | E2 METERING  | | D1 LAST-MILE   | | D2 REGISTRY OF  |
       |    UNIONS        8 |  | ELECTRIF.  | | CONCESSIONS  | | FRANCHISES   8 | | REGISTRIES   10 |
       +--------------------+  | COMPACTS 9 | |           10 | +----------------+ +-----------------+
                               +------------+ +--------------+
```

Reading: the Ports branch is a strict chain (wharf → slots → concessions → freeports); E3 opens from either Energy T1; D3/D4 open from either Digital T1; D5 opens from either Digital T2. Both capstones sit on the same T4 pair but answer different questions — Z1 is "hold everything," Z2 is "reach everything."

---

## 4. Node specifications

Field template: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any) → **UI surface** → **Interactions** (≥2 systems). All effects permanent per §1.2 unless a duration is stated.

### Branch P — Ports & Logistics

#### INF-P1 — Stevedore Unions — T1 · 8 IP · prereq: none

Nothing moves off a wharf in six ports without a nod from a man who owes you. The nod is prompt.

TUNING: INF-P1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `route.type.mult:sea ×1.10` (Influence-side W_sea 0.55 → 0.605 on all 18 sea routes); `op.duration.mult ×0.80` scope `opType:Extraction` (base 5 d → 4 d — the harbor exit is pre-cleared) |
| Trade-off | — |
| UI surface | Route arcs tooltip shows the modified weight; Extraction launcher duration line |
| Interactions | Spread pressure (`03` §5.2) and Groundwork (`03` §5.3); Extraction resolution (`03` §7.2 — success is computed at completion, so a shorter clock is a real risk cut); pending-spike deadlines (`03` §7.4: spikes fire at dueDay = day + 5, so a 4-day Extraction can be launched a day later) |

#### INF-P2 — Slot Agreements — T2 · 16 IP · prereq: P1

Four minutes of runway at the Kestrel Air Hub is worth more than an embassy. You hold forty.

TUNING: INF-P2
| Field | Value |
|---|---|
| Trigger | Purchase; applies while the Kestrel Air Hub is in state A (Default) or B (Aligned) — never in state C (Screening) |
| Effect | `gate.mult.add:Kestrel Air Hub +0.15` (Influence side, states A/B: A 0.50 → 0.65, B 1.25 → 1.40 on routes A4–A9); ops traversing Hub-gated routes (per ATLAS-GATE-KESTREL's definition): `op.duration.mult ×0.90` |
| Trade-off | — |
| UI surface | Hub glyph tooltip itemizes the doctrine rider under the current state; ops launcher duration line flags "via Kestrel Air Hub" |
| Interactions | ATLAS-GATE-KESTREL (`02` §6.3 — stacks with state B's own duration −20% multiplicatively); spread on A4–A9 (`03` §5.2); KES-BONUS is untouched (its Influence <25 / ≥60 thresholds are its own) |

#### INF-P3 — Harbor Concessions — T3 · 27 IP · prereq: P2

Ninety-nine-year leases, renewable at your discretion. The harbormaster's discretion is also yours.

TUNING: INF-P3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); gate re-evaluation is daily as always (`02` §6.3) |
| Effect | `gate.threshold.add:Maylaru Straits −10` and `gate.threshold.add:Qassara Canal −10` — the friendly states (Straits state B "Warden", Canal state B "Tolled") now trigger at host Influence **≥50** instead of ≥60. The regional bonuses keep their own canon triggers: MAY-BONUS's +20% Suvarna Windfall rider and QAS-BONUS's Sovereign Ledger still require Influence ≥60 |
| Trade-off | `heat.add +2` — unregistered port authorities draw attention |
| UI surface | Straits and Canal glyph tooltips show "concession: friendly at 50"; state changes still post ticker headlines |
| Interactions | ATLAS-GATE-MAYLARU / ATLAS-GATE-QASSARA (`02`); spread on S15–S18 (`03` §5.2 — state B zeroes or halves Resistance spread through the gates, so this is also resistance containment, `03` §4.2.2); Heat (`03` §6.4); hidden synergy **Toll and Tribute** (§6) |

#### INF-P4 — Bonded Freeports — T4 · 52 IP · prereq: P3

Inside the fence, cargo has no origin and no destination — only a custodian. The custodian is discreet.

TUNING: INF-P4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global; regional Windfall rider scoped to the three chokepoint hosts) |
| Effect | `windfall.cap.add +1` (timed-Windfall concurrent cap 3 → 4, `03` SIM-T24); `route.type.mult:sea ×1.15` (stacks with P1: W_sea 0.55 → 0.696); `windfall.ip.mult ×1.25` scoped to **Maylaru, Qassara, Kestrel Isles** |
| Trade-off | `heat.add +3` — freeports are headline bait |
| UI surface | Bubble tooltips in the three host regions show the rider; the fourth bubble slot renders normally |
| Interactions | Windfall economy (`04` §3–4 — the extra slot raises timed income before the ECO-T05 saturation ledger, which is unchanged and still binds); spread (`03` §5.2); chokepoint host regions (`02`); Heat (`03` §6.4); hidden synergy **Vertical Trust** (see `upgrades/economy.md` §6) |

### Branch E — Energy Grids

#### INF-E1 — Rural Electrification Compacts — T1 · 9 IP · prereq: none

The village remembers who strung the wire. So do its grandchildren, at the polls.

TUNING: INF-E1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global; Awran rider permanent, region-scoped) |
| Effect | `infra.monthly.add +0.3` (global) |
| Regional rider | **Awran**: additional `infra.monthly.add +0.5` (region: Awran) — the Grand Camp Assembly signs anything that hums |
| Trade-off | — |
| UI surface | Region panel shows projected +/month before purchase (`03` §4.7 UI rule); Awran rider chip |
| Interactions | Infrastructure tick (`03` §4.7, clamp ±3/month); K_F growth factor (`03` §4.1); AWR-BONUS Open Range (`02` — Awran's Influence cap lifts at Infrastructure ≥40, promoting it to Development Tier 2 and spawning a 2× Windfall; this rider cuts the wait roughly in half); S_eq (`03` §4.3, weight 0.20) |

#### INF-E2 — Metering Concessions — T1 · 10 IP · prereq: none

Whoever reads the meters knows the region better than its census bureau. Whoever bills it, better than its cabinet.

TUNING: INF-E2
| Field | Value |
|---|---|
| Trigger | Purchase; conditional rider re-evaluated daily (step 8b) |
| Effect | `stab.daily.add +0.02` in every region with Influence ≥ 25 (Entrenched+); `grip.add +2` (global) |
| Trade-off | — |
| UI surface | Region panel Stability trend itemizes the source; Grip bar hover |
| Interactions | Stability (`03` §4.3); Influence erosion via K_grip (`03` §4.1/§6.4); resistance spawn odds (`03` §4.2.3 — the +0.06 low-Stability spawn term switches off at Stability ≥40, which this drifts regions toward) |

#### INF-E3 — Peak-Load Politics — T2 · 15 IP · prereq: E1 or E2

Brownouts are scheduled by someone. Gratitude for their absence is collected by someone else.

TUNING: INF-E3
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Sonhara rider permanent |
| Effect | `pc.daily.add +0.02` in every region with Infrastructure ≥ 60 |
| Regional rider | **Sonhara**: the SON-BONUS solar-boom caps rise from Economy 60 / Infrastructure 50 to **Economy 70 / Infrastructure 60** — the desert-edge federation gets a second decade of sun |
| Trade-off | — (but note the deliberate tension: Public Confidence feeds Stability and elections yet **damps your own growth** via K_P, `03` §4.1 — this node trades spread speed for order) |
| UI surface | Region panel PC trend; Sonhara bonus tooltip restates the raised caps |
| Interactions | Public Confidence (`03` §4.4) and K_P (`03` §4.1); SON-BONUS (`02` — also reduces its Stability<40 migration branch by pushing S_eq up); elections (`07` reads PC) |

#### INF-E4 — Grid Interconnect — T3 · 29 IP · prereq: E3

Twelve national grids, one dispatch floor. The switch is in a building with no sign.

TUNING: INF-E4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `grip.add +6` (global); `route.type.mult:land ×1.10` (Influence-side W_land 1.00 → 1.10 on all 27 land borders) |
| Trade-off | `event.weight.mult:grid-failure ×1.30` (global) — a continental grid is a continental target |
| UI surface | Grip bar hover; land route tooltips; grid-failure events arrive as standard `08` popups |
| Interactions | Influence erosion (`03` §4.1 via K_grip); land spread (`03` §5.2 — stacks multiplicatively with DRA-BONUS's ×2 on Drazna's land routes); events (`08`) and WSI chaos scaling (`03` §6.2 K_chaos); hidden synergy **Load-Balanced Watchers** (§6) |

> New Canon: New `08-events-*.md` tag **`grid-failure`** — a blackout/sabotage crisis family (rolling outages, substation arson, dispatch-floor strikes). `08` must stock ≥4 events with this tag; their weights are modifiable via the existing `event.weight.mult:<tag>` key.

#### INF-E5 — The Switching House — T4 · 50 IP · prereq: E4

A region that cannot keep its own lights on does not argue with the hand on the breaker.

TUNING: INF-E5
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | In every region with Infrastructure ≥ 60 AND Influence ≥ 40: `inf.erosion.mult ×0.80` and `res.growth.mult ×0.90` |
| Trade-off | `exposure.region.mult ×1.10` in the same regions — utility contracts are public records, and journalists read them |
| UI surface | Region panel modifier list ("Switching House: erosion ×0.8, resistance ×0.9, attribution ×1.1"); Reckoning tab attribution lines |
| Interactions | Influence erosion and Resistance growth (`03` §4.1/§4.2); Exposure attribution (`03` §6.1 — partially offsets Economy's Shell discounts in these regions); creates the tree's core loop: E1/E3 raise Infrastructure, which enlarges this node's qualifying set; Liberated-flip prevention (`06`) |

### Branch D — Digital Backbone

#### INF-D1 — Last-Mile Franchises — T1 · 8 IP · prereq: none

Cheap handsets, cheaper credit, one terms-of-service nobody reads. Clause twelve is load-bearing.

TUNING: INF-D1
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Mbaza rider permanent |
| Effect | `infra.monthly.add +0.3` in every region with Development Tier ≤ 2 (at Day 1: Awran plus all four Tembala regions and Drazna-band economies per the atlas) |
| Regional rider | **Mbaza**: additional `infra.monthly.add +0.2` (region: Mbaza) — the megacity skips the copper age |
| Trade-off | — |
| UI surface | Region panel projected +/month; Mbaza rider chip |
| Interactions | Infrastructure tick (`03` §4.7); MBA-BONUS Leapfrog (`02` — Infrastructure ≥50 is one of its two legs; each Leapfrog rise spawns a 2×-value Windfall and re-tunes the K_D match, `03` §5.5); K_F (`03` §4.1) |

#### INF-D2 — Registry of Registries — T1 · 10 IP · prereq: none

Domains, deeds, shipping manifests: the index of everything, mirrored nightly to a basement with no address.

TUNING: INF-D2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `reach.add +3` (global; K_reach 30 → 33/30 = ×1.10 on spread inflow and Groundwork) |
| Trade-off | — |
| UI surface | Reach bar hover itemization |
| Interactions | Spread inflow (`03` §4.1) and Groundwork seeding (`03` §5.3); multiplies with this tree's route multipliers (separate factors in the pressure formula, `03` §5.2) |

#### INF-D3 — Dark Fiber Consortium — T2 · 15 IP · prereq: D1 or D2

You lease the cables nobody lit. Your traffic crosses no one's switches but your own.

TUNING: INF-D3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `reach.add +4` (global; with D2: K_reach = 37/30 ≈ ×1.23); `exposure.region.mult ×0.90` (global) |
| Trade-off | — |
| UI surface | Reach bar; Reckoning tab attribution lines |
| Interactions | Spread (`03` §5.2/§5.3); Exposure attribution (`03` §6.1); hidden synergy **Ghost Ledger** (with Economy's Layered Custody — see `upgrades/economy.md` §6) |

#### INF-D4 — Backbone Peering Pacts — T2 · 17 IP · prereq: D1 or D2

Every long-haul packet in Orbis pays a toll it cannot see. So does every long-haul investigator.

TUNING: INF-D4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); the Hub relief applies whenever ATLAS-GATE-KESTREL is in state C (Screening) |
| Effect | `route.type.mult:air ×1.15` (Influence-side W_air 0.40 → 0.46 on all 9 air routes); `gate.op.relief:Kestrel Air Hub` = `{failRiskDelta: −5 pp, extraExposureRemoved: true}` — state C's op penalty drops from +10 pp fail risk to **+5 pp**, and the extra +1 Exposure on failed Hub-route ops is removed |
| Trade-off | — |
| UI surface | Hub glyph tooltip shows the softened Screening line; ops launcher risk breakdown |
| Interactions | ATLAS-GATE-KESTREL (`02` — the Hub opens the game in state C: Kestrel Intelligence Activity 88, your Influence 0; this node is the early-game answer); air spread incl. ungated A1–A3 (`03` §5.2); Operation success and failure Exposure (`03` §7.3–7.4) |

#### INF-D5 — Sovereign Cloud Escrow — T3 · 26 IP · prereq: D3 or D4

Their tax rolls, court archives, and pension ledgers — hosted abroad, guaranteed neutral, read nightly.

TUNING: INF-D5
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `intel.daily.add −0.03` in every region with Influence ≥ 40; `grip.add +3` (global) |
| Trade-off | — |
| UI surface | Region panel Intelligence Activity trend shows the drain; Grip bar hover |
| Interactions | Intelligence Activity (`03` §4.5 — pushes against the phase bump as Exposure ratchets: The Meridian Files' +10 and Commission Aletheia's +20 A_target terms); K_A on growth and inflow (`03` §4.1); op success (`03` §7.3 — c_A is the biggest negative coefficient on Leverage Dossier and Extraction) |

### Capstones (each requires both T4 nodes: P4 and E5)

#### INF-Z1 — The Deep Utility — T5 · 90 IP

Water, power, rail, cable: the four systems no government dares interrupt. You are all four.

TUNING: INF-Z1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); conditional riders re-evaluated daily |
| Effect | `infra.monthly.add +1` (global — a pure ramp, `03` §4.7 has no anchor pull; +12 Infrastructure/year world-wide, ≈ +9.6%/year on K_F growth); `erosion.unrest.mult ×0` in regions with Infrastructure ≥ 70 — the Unrest (+0.05) and Collapse (+0.10) erosion surcharges of SIM-T05 are waived there (the 0.004 × Resistance erosion term and the Front ×2 doubling still apply); `stab.daily.add +0.05` in regions with Influence ≥ 60 |
| Trade-off | — (capstone) |
| UI surface | Gold-rimmed capstone chip; Region panel erosion breakdown shows the waived surcharge rows struck through |
| Interactions | Influence erosion (`03` §4.1, SIM-T05); Stability (`03` §4.3) and the World Collapse defeat (canon §5.4 — 12+ regions below Stability 10 becomes nearly unreachable on a wired planet); Infrastructure tick (`03` §4.7); Mandate of Silence victory (canon §5.4) |

> New Canon: New registry key **`erosion.unrest.mult`** (×; multiplies SIM-T05's low-Stability erosion surcharges — the +0.05 Unrest and +0.10 Collapse terms — before K_grip; added to the `03` §3.3 registry).

#### INF-Z2 — The World Spine — T5 · 92 IP

Straits, Canal, Hub: three doors to the world. You do not guard them; you are the doors.

TUNING: INF-Z2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); the Reach rider is conditional, re-evaluated daily |
| Effect | `gate.mult.add +0.25` (Influence side) to the **friendly state** of all three chokepoints: Maylaru Straits state B ×2.0 → **×2.25**; Qassara Canal state B ×1.5 → **×1.75**; Kestrel Air Hub state B ×1.25 → **×1.50**; while ≥2 of the three chokepoint hosts (Maylaru, Qassara, Kestrel Isles) are Dominated+ (Influence ≥ 60): `reach.add +8` (global) |
| Trade-off | — (capstone) |
| UI surface | The three chokepoint glyphs gain a gold linking arc when the Reach rider is live; Reach bar shows the conditional entry |
| Interactions | ATLAS-GATE tables (`02` §6.3); spread and Groundwork (`03` §5.2/§5.3 — Okaru, Australis, and Maruwai are reachable chiefly through gated or long sea routes, so this is the island-endgame node); MAY-/QAS-/KES-BONUS (their own triggers unchanged); Reach aggregation (`03` §6.4) |

---

## 5. Chokepoint doctrine matrix

Consolidated before/after view of every gate this tree can touch. `gate.mult.add` values sum additively onto the ATLAS-GATE state multiplier (Influence side only); thresholds shift per `gate.threshold.add`. Resistance-side multipliers are **never** modified by Doctrines.

TUNING: **INF-T21 — Chokepoint gate deltas (Influence side)**

| Gate / state | Atlas base | +P2 | +P3 | +Z2 | +Toll and Tribute | Max stack |
|---|---|---|---|---|---|---|
| Maylaru Straits — B Warden threshold | Influence ≥60 | — | **≥50** | — | — | ≥50 |
| Maylaru Straits — B Warden multiplier | ×2.0 | — | — | +0.25 | — | ×2.25 |
| Qassara Canal — B Tolled threshold | Influence ≥60 | — | **≥50** | — | — | ≥50 |
| Qassara Canal — B Tolled multiplier | ×1.5 | — | — | +0.25 | +0.25 | ×2.0 |
| Kestrel Air Hub — A Default multiplier | ×0.5 | +0.15 | — | — | — | ×0.65 |
| Kestrel Air Hub — B Aligned multiplier | ×1.25 | +0.15 | — | +0.25 | — | ×1.65 |
| Kestrel Air Hub — C Screening op penalty | +10 pp fail, +1 Exposure on fails | — | — | — | — | +5 pp, no extra Exposure (via D4) |
| Hub-route op duration | state B: −20% | ×0.90 (states A/B) | — | — | — | ×0.72 of base in state B |

Unmodified by design: state C/D spread multipliers (Hostile straits, Closed canal — Doctrines do not argue with a blockade), the Canal's closed-state +30-day lag, the `diaspora-web` 10% leak (`02` §2), and all Resistance-side values.

**Trigger:** gate state evaluation, daily (`02` §6.3). **Effect:** table above. **UI surface:** each glyph tooltip itemizes atlas base + doctrine riders + synergy riders as separate lines; every state change still posts a ticker headline. **Interactions:** spread (`03` §5.2), Resistance spread (`03` §4.2.2), Operations via the Hub (`03` §7), MAY-/QAS-/KES-BONUS (`02`), Windfall riders (`04`).

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation.

TUNING: **INF-T20 — Infrastructure hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **Toll and Tribute** | INF-P3 Harbor Concessions + ECN-C5 The Canal Notes | Qassara Canal state B Influence multiplier +0.25 additional (see INF-T21); Sovereign Ledger pays `ip.monthly.add +1` additional while active — you hold the lease *and* the lien |
| **Load-Balanced Watchers** | INF-E4 Grid Interconnect + any **2** Technology Doctrine nodes | `intel.daily.add −0.02` in every region with Infrastructure ≥ 60 — the surveillance stack rides your dispatch network, not theirs |
| **Ghost Ledger** | INF-D3 Dark Fiber Consortium + ECN-A2 Layered Custody | additional `exposure.region.mult ×0.90` (global) — defined once in `upgrades/economy.md` ECN-T21; listed here for discoverability |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Canal authority refinances century-old debt with anonymous consortium"), gold link line between chips. **Interactions:** Economy tree (`upgrades/economy.md`), Technology tree (node count only — no specific node named), Qassara Canal gate (`02` §6.3), Intelligence Activity (`03` §4.5), Exposure (`03` §6.1), IP economy (`04` — the +1/month is inside Economy's 9 IP/month doctrine-income hard cap).

---

## 7. Regional modifiers (summary)

TUNING: **INF-T22 — Infrastructure tree regional riders**

| Region | Node | Rider (exact) |
|---|---|---|
| **Awran** | INF-E1 | additional `infra.monthly.add +0.5` (region) — accelerates the AWR-BONUS Open Range cap-lift at Infrastructure ≥40 |
| **Mbaza** | INF-D1 | additional `infra.monthly.add +0.2` (region) — feeds the MBA-BONUS Leapfrog tracker |
| **Sonhara** | INF-E3 | SON-BONUS solar-boom caps raised: Economy 60→70, Infrastructure 50→60 |
| **Kestrel Isles** | INF-P2 / INF-D4 | Hub gate +0.15 Influence multiplier (states A/B); Screening penalty +10→+5 pp and no extra Exposure |
| **Maylaru / Qassara** | INF-P3 / INF-P4 / INF-Z2 | friendly-gate thresholds 60→50; host-region Windfalls ×1.25; friendly-state multipliers +0.25 |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; gate glyph tooltips. **Interactions:** each rider binds this tree to a `02` regional bonus or gate (AWR-, MBA-, SON-, KES-, MAY-, QAS-BONUS / ATLAS-GATE tables) and through it to spread, Stability, or the Windfall economy.

---

## 8. Aggregates & audit

TUNING: **INF-T23 — Whole-tree aggregate deltas (all 16 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `reach.add` | +7 base; +15 with the Z2 rider live | K_reach ×1.23 / ×1.50 |
| `grip.add` | +11 (2+6+3) | K_grip = 1 − 11×0.008 = 0.912 |
| Heat net | **+5** (+2 +3) | this tree is loud; Economy's Shell branch or Media buys the silence |
| `infra.monthly.add` | +1.3 global; +1.6 in DevTier ≤2 regions; +2.1 Awran; +1.8 Mbaza | vs `03` §4.7 clamp ±3/month — riders never saturate the clamp alone |
| Route weights (Influence side) | land ×1.10 → 1.10; sea ×1.265 → 0.696; air ×1.15 → 0.46 | closes most of the sea/air penalty vs land |
| `exposure.region.mult` | ×0.90 global (D3); ×1.10 in Switching House regions | net ×0.99 where both apply |
| Erosion profile | ×0.80 in Switching House regions; Unrest/Collapse surcharges ×0 at Infrastructure ≥70 (Z1) | plus K_grip 0.912 globally |
| Stability drift | +0.02/day Entrenched+, +0.05/day Influence ≥60 regions, S_eq +0.20 per Infrastructure point | the "Stability floor" claim, quantified |

**Trigger:** continuous. **UI surface:** Org sheet footer bars (Reach/Grip/Heat) itemize every line; end-of-game report charts Infrastructure levels vs Influence growth. **Interactions:** every entry routes through `03` formulas cited in §4; the Heat surplus feeds Exposure at 0.004%/day/pt (`03` §6.4) — budget ≈ +0.02%/day, about one exposé every 5 months if unmitigated.

---

## 9. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — Straits Runner (gate rush).** P1 (8) + E1 (9) → P2 (16) + D4 (17) → P3 (27). Total **77 IP**, complete ≈ Day 300 (30 Novem 2041). Sea spread ×1.10, the Kestrel Air Hub defanged (Screening at +5 pp, no bonus Exposure) and paying +0.15 while Default, and both sea gates flipping friendly at host Influence 50 — reachable in Maylaru or Qassara by ≈ Day 400 with one Infiltrate and route pressure. The fastest path to a two-continent game. Weakness: nothing here holds territory — pair with E2 or Economy's Callable Loans.

**Build 2 — The Utility State (Stability fortress).** E1 (9) + E2 (10) → E3 (15) + D3 (15) → E4 (29) → E5 (50), then Z1 (90) behind P3/P4. Energy line alone: **128 IP** ≈ Day 550; with P4 (52) and Z1: **297 IP** ≈ Day 950 (20 Aster 2043). Grip +11, erosion ×0.8 in wired holdings, Unrest surcharges waived at Infrastructure ≥70, +1.3 Infrastructure/month compounding into K_F. This is the backbone of a Mandate of Silence run (canon §5.4: 365 consecutive days of Controlled population) — Controlled regions cannot rot while the lights stay on. Weakness: +5 Heat and the grid-failure event weight; keep a Counter-Sweep Operative free.

**Build 3 — The Long Haul (Digital reach).** D1 (8) + D2 (10) → D3 (15) + D4 (17) → D5 (26). Total **76 IP**, complete ≈ Day 300. Reach +7 (K_reach ×1.23), air routes ×1.15, Intelligence Activity draining in every Influence ≥40 region — the counter to the phase-bump hardening that The Meridian Files (+10 A_target) and Commission Aletheia (+20) inflict. The correct opening for island-heavy ambitions (Okaru, Australis, Maruwai) and for The Collective archetype, whose tier-based spread ignores routes but still loves Reach.

**Capstone choice.** Z1 and Z2 both sit behind P4 + E5 (**102 IP** of T4). Z1 (90) wins long defensive endgames; Z2 (92) wins fast Silent Hegemony sprints — with both sea gates friendly at threshold 50 and the Hub Aligned, gated-route pressure runs ×2.25 / ×2.0 / ×1.65, and the +8 Reach rider takes total spread inflow past double baseline. Buying both costs 182 IP and is a whole-run commitment (~11% of a median run's income); the Doctrines tab shows the fork explicitly.

**The backbone pairing.** Infrastructure sets the spread rate; Economy sets the Stability level and pays the bills (S_eq weights: Economy 0.35, Infrastructure 0.20, PC 0.25 — and Infrastructure feeds PC's P_eq at 0.10). The intended two-tree core game is one branch deep in each by Day 400: Straits Runner + Creditor of Last Resort ≈ 161 IP, or Utility State + Open Market Operations ≈ 277 IP by Day 650. Both stay inside the `04` §6.4 spend pacing targets.

---

## 10. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| INF-T00 | Roster, costs, prereqs |
| INF-P1..P4, INF-E1..E5, INF-D1..D5, INF-Z1, INF-Z2 | Per-node effect blocks (16) |
| INF-T21 | Chokepoint gate deltas |
| INF-T20 | Hidden synergies |
| INF-T22 | Regional riders |
| INF-T23 | Whole-tree aggregates |
