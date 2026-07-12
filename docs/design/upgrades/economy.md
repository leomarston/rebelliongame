# Upgrades — The ECONOMY Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Economy** Doctrine tree (canon §3.4: "market leverage, shell companies, debt diplomacy") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers.
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), Doctrine purchase API (`03` §8.1), cost bands and per-tree envelope (canon §6; `04-influence-economy.md` ECO-T07/T08), Windfall pipeline (`04` §1.1), regional bonuses (`02-world-atlas.md`), chokepoint gates (`02` §6.3).
> **Feeds:** `16-balancing.md` (all TUNING tables), `10-ui-screens.md` (Doctrines tab layout), `08-events-*.md` (no new tags from this tree).
>
> The organization does not print money. It owns the rooms where money is printed, the wires it moves on, and the ledgers where it is denied.

> New Canon: The Economy tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **455 IP** — a permitted variance from ECO-T07's default 4/4/4/2/1 ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; the T5 capstone requires **both** T4 nodes.

> New Canon: **Conditional doctrine riders.** A Doctrine node may scope a modifier on a region-state condition (e.g., "regions with Economy < 50"). The engine re-evaluates all conditions once per day in tick step 8b and adds/removes the node's region-scoped modifiers accordingly (same `source`, REFRESH stacking, zero RNG). This generalizes the daily-checked triggers already used by `02-world-atlas.md` regional bonuses to Doctrine nodes.

---

## 1. Tree identity

- **Strategic role:** the **Stability engine** and the treasury. Economy is the largest input to Stability (`03` SIM-T09: S_eq weight 0.35) and the only tree that credits IP directly. It buys quiet — and quiet is what Influence grows in.
- **What it does NOT do:** no `operative.cap.add` (Operative capacity lives in the tradecraft trees: Intelligence, Security, Administration), no `election` machinery beyond debt-conditioned swing, no route or chokepoint effects (that is Infrastructure's mandate; see `upgrades/infrastructure.md` for the paired build).
- **Built-in tension:** raising Economy in regions you do not yet control feeds the wealthy-press Exposure drip (`03` §6.1: Economy ≥ 60 ∧ DevTier ≥ 4 ∧ not Controlled). The Market Leverage branch makes the world richer and louder; the Shell Networks branch exists to muffle it.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **A — Shell Networks** | cutouts, laundering, mirror accounting | Heat and Exposure suppression; Windfall value |
| **B — Market Leverage** | commodity power, procurement, sovereign portfolios | Economy/Stability engine; IP income; Financial Injection mastery |
| **C — Debt Diplomacy** | concessional loans, restructuring, odious paper | Influence and elections in poor regions; Grip through dependency |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:economy:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7 iconography); unaffordable chips desaturate; gated chips show a lock with the gate text; each chip's hover card shows the exact registry writes and, for conditional riders, the current set of qualifying regions. **Interactions:** modifier stack (`03` §3), Reach/Grip/Heat aggregation (`03` §6.4), IP sink accounting (`04` §5.1).

---

## 2. Roster

TUNING: **ECN-T00 — Economy tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| ECN-A1 | Brass-Plate Registries | `brass-plate-registries` | Shell Networks | T1 | 8 | — | `heat.add` |
| ECN-B1 | Commodity Desks | `commodity-desks` | Market Leverage | T1 | 10 | — | `econ.monthly.add` |
| ECN-C1 | Concessional Terms | `concessional-terms` | Debt Diplomacy | T1 | 10 | — | `op.payload.rider:FinancialInjection` |
| ECN-B2 | Procurement Capture | `procurement-capture` | Market Leverage | T1 | 12 | — | `grip.add` |
| ECN-C2 | Denominated Debts | `denominated-debts` | Debt Diplomacy | T1 | 12 | — | `inf.growth.mult` |
| ECN-C4 | Callable Loans | `callable-loans` | Debt Diplomacy | T2 | 15 | C1 **or** C2 | `grip.add` |
| ECN-A2 | Layered Custody | `layered-custody` | Shell Networks | T2 | 18 | A1 | `exposure.region.mult`, `heat.add` |
| ECN-B3 | Price Signal Desk | `price-signal-desk` | Market Leverage | T2 | 18 | B1 **or** B2 | `op.success.add`, `op.cost.mult` |
| ECN-C3 | Restructuring Board | `restructuring-board` | Debt Diplomacy | T2 | 21 | C1 **or** C2 | `election.swing.add`, `res.growth.mult` |
| ECN-C5 | The Canal Notes | `the-canal-notes` | Debt Diplomacy | T3 | 26 | C3 **or** C4 | `econ.monthly.add`, `ip.monthly.add`, `res.growth.mult` |
| ECN-A3 | The Laundry Circuit | `the-laundry-circuit` | Shell Networks | T3 | 30 | A2 | `windfall.ip.mult`, `windfall.saturation.add`, `heat.add` |
| ECN-B4 | Cartel Clearinghouse | `cartel-clearinghouse` | Market Leverage | T3 | 34 | B3 | `ip.monthly.add`, `heat.add` |
| ECN-A4 | Mirror Banks | `mirror-banks` | Shell Networks | T4 | 55 | A3 | `exposure.daily.add`, `op.cost.mult`, `coh.eq.add` |
| ECN-B5 | Sovereign Positions | `sovereign-positions` | Market Leverage | T4 | 60 | B4 | `econ.monthly.add`, `stab.daily.add`, `intel.daily.add` |
| ECN-X1 | The Silent Exchequer | `the-silent-exchequer` | capstone | T5 | 126 | A4 **and** B5 | `windfall.ip.mult`, `econ.monthly.add`, `exposure.region.mult`, `heat.add` |

Tier subtotals: T1 = 52 (8+10+10+12+12) · T2 = 72 (15+18+18+21) · T3 = 90 (26+30+34) · T4 = 115 (55+60) · T5 = 126 · **Tree total = 455 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓).

> New Canon: New registry keys used by this tree, added to the `03` §3.3 registry: **`ip.monthly.add`** (IP/month; credited at the monthly gate, tick step 10, through the full `04` §1.1 credit pipeline — `ip.gain.mult` applies, Windfall-only steps skipped; the value may be a formula over live state), **`windfall.saturation.add`** (count; raises both ECO-T05 saturation thresholds by its value), **`op.payload.rider:<opType>`** (structured payload `{key, op, value, scope, duration}` — appended to that Operation's SIM-T22 success payload; crit ×1.5 applies to the rider's value).

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. `\ /` edges marked **or** need only one parent.

```
T5                              +---------------------------------+
                                |  X1  THE SILENT EXCHEQUER  126  |
                                +----------------+----------------+
                                requires BOTH:  A4  and  B5
                                     |                     |
T4              +------------------------+      +---------------------------+
                |  A4  MIRROR BANKS  55  |      |  B5 SOVEREIGN POSITIONS 60|
                +-----------+------------+      +-------------+-------------+
                            |                                 |
T3        +-----------------+------+      +------------------ +-----+     +----------------------+
          | A3 THE LAUNDRY CIRCUIT 30|    | B4 CARTEL CLEARINGHOUSE 34|   | C5 THE CANAL NOTES 26|
          +-----------------+------+      +---------+---------------+     +-----+----------+-----+
                            |                       |                or>  /                 \  <or
T2        +-----------------+-----+      +----------+-----------+   +---+--------------+  +--+----------------+
          |  A2 LAYERED CUSTODY 18 |     | B3 PRICE SIGNAL DESK 18|  | C3 RESTRUCTURING |  | C4 CALLABLE       |
          +-----------------+-----+      +----+--------------+--+   |    BOARD      21 |  |    LOANS       15 |
                            |          or>   /                \ <or +--+------------+--+  +--+-------------+--+
                            |               /                  \  or>  /             \ or>  /               \
T1        +-----------------+----+  +------+---------+  +-------+--+ +-+------------+ +-----+-------------+  |
          | A1 BRASS-PLATE       |  | B1 COMMODITY   |  | B2 PROCURE-| | C1 CONCESS- | | C2 DENOMINATED   |--+
          |    REGISTRIES      8 |  |    DESKS    10 |  | MENT       | |    IONAL    | |    DEBTS      12 |
          +----------------------+  +----------------+  | CAPTURE 12 | |    TERMS 10 | +------------------+
                                                        +------------+ +-------------+
```

Reading: A-branch is a strict chain; B3 opens from either B1 or B2; C3 and C4 each open from either C1 or C2; C5 opens from either C3 or C4. The capstone forces a Shell + Market double-deep — Debt Diplomacy is the tree's independent side wing.

---

## 4. Node specifications

Field template for every node: **Trigger** (when its modifiers apply) → **Effect** (exact registry writes) → **Trade-off** (if any) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated.

### Branch A — Shell Networks

#### ECN-A1 — Brass-Plate Registries — T1 · 8 IP · prereq: none

A thousand companies that exist only as filing-cabinet headstones in sleepy jurisdictions. Someone must own everything; better that it be no one.

TUNING: ECN-A1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `heat.add −2` (global) |
| Trade-off | — |
| UI surface | Heat bar hover itemizes `doctrine:economy:brass-plate-registries −2`; Doctrines tab chip |
| Interactions | Heat → Exposure conversion (`03` §6.4/§6.1, 0.004%/day/pt); offsets HeatBase growth from Entrenched+ region count (+0.15 each) — buys roughly 13 Entrenched regions of silence |

#### ECN-A2 — Layered Custody — T2 · 18 IP · prereq: A1

The money crosses four names and two oceans before breakfast. By lunch it has never existed.

TUNING: ECN-A2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); Arlenne rider is continuous while owned |
| Effect | `exposure.region.mult ×0.85` (global — discounts the wealthy-press drip and all region-attributed Exposure events, incl. failed ops and exposés); `heat.add −1` |
| Regional rider | **Arlenne**: the ARL-BONUS surcharge ("+1 Exposure on exposés originating in Arlenne") is cancelled while this node is owned — the regulators' paper trail dead-ends in your custody chain |
| Trade-off | — |
| UI surface | World sheet → Reckoning tab source breakdown shows the custody discount per line; Arlenne Region panel shows a rider chip |
| Interactions | Exposure drip and exposé math (`03` §6.1); ARL-BONUS (`02`); multiplies with Disinformation's regional ×0.3 and with ECN-X1 |

#### ECN-A3 — The Laundry Circuit — T3 · 30 IP · prereq: A2

Casinos, art houses, freight insurers: the rinse cycle never stops. The soap is other people's optimism.

TUNING: ECN-A3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `windfall.ip.mult ×1.15` (global); `windfall.saturation.add +1` (ECO-T05 thresholds shift: Standard/Brutal/Mythic 4/8 → 5/9; Casual 6/10 → 7/11) |
| Trade-off | `heat.add +2` — volume attracts auditors |
| UI surface | Windfall bubble tooltips show the adjusted payout; the three-coin saturation icon re-thresholds; Heat bar hover shows the +2 |
| Interactions | Windfall credit pipeline (`04` §1.1 step 3, stacks with the Syndicate's ×1.20); saturation ledger (ECO-T05); Heat (`03` §6.4) |

#### ECN-A4 — Mirror Banks — T4 · 55 IP · prereq: A3

For every account the investigators find, a twin has bled it dry a day earlier. The auditors audit an echo.

TUNING: ECN-A4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `exposure.daily.add −0.05` (global standing scrub); `op.cost.mult ×0.75` scope `opType:Disinformation` (base 20 → 15 IP) |
| Trade-off | `coh.eq.add −3` — nobody inside the organization trusts books this clean (untended Cohesion equilibrium 55 → 52) |
| UI surface | Exposure meter hover itemizes the scrub; Disinformation launcher shows the struck-through cost |
| Interactions | Exposure (`03` §6.1 — the scrub counts toward the canon −0.5/day net-decline cap); Cohesion (`03` §6.3 — leak threshold < 40 gets closer); Operations economy (`04` ECO-T17: Disinformation's IP-per-Exposure-point improves ~25%) |

### Branch B — Market Leverage

#### ECN-B1 — Commodity Desks — T1 · 10 IP · prereq: none

Grain, sable ore, ship berths: hold the price and you hold the room. The room never learns your name.

TUNING: ECN-B1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global — all 24 regions) |
| Effect | `econ.monthly.add +1` (global; via `03` SIM-T10's anchor pull this settles world Economy ≈ +5 above anchor at equilibrium) |
| Trade-off | — (but note the emergent one: richer uncontrolled Tier-4+ regions can newly qualify for the wealthy-press drip, `03` §6.1 — Shell branch is the counterweight) |
| UI surface | Region panel monthly delta rows itemize the source; World sheet → Data graphs move |
| Interactions | Economy tick (`03` §4.6); Stability (S_eq weight 0.35, `03` §4.3); Exposure drip qualification (`03` §6.1); Qassara Sovereign Ledger yield = floor(Economy ÷ 10) rises with it (QAS-BONUS, `02`) |

#### ECN-B2 — Procurement Capture — T1 · 12 IP · prereq: none

The ministry buys the bridges; you sell the concrete, the inspections, and the ribbon.

TUNING: ECN-B2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `grip.add +3` (global; K_grip erosion damping per `03` §6.4 — Grip 33 → erosion ×0.976) |
| Trade-off | — |
| UI surface | Grip bar hover itemization |
| Interactions | Influence erosion (`03` §4.1); stacks additively with Infrastructure's Grip nodes and Security-tree `inf.erosion.mult`; softens Unrest-era losses (Stability < 20 surcharge still applies) |

#### ECN-B3 — Price Signal Desk — T2 · 18 IP · prereq: B1 or B2

A well-timed shortage is indistinguishable from a well-timed rescue. You schedule both.

TUNING: ECN-B3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); Mbaza rider fires per successful Financial Injection there |
| Effect | `op.success.add +8` scope `opType:FinancialInjection` (base 80% → 88%); `op.cost.mult ×0.85` scope `opType:FinancialInjection` (base 18 → 15 IP, before surcharges/riders) |
| Regional rider | **Mbaza**: each successful Financial Injection in Mbaza additionally writes `infra.monthly.add +1` (region: Mbaza, 90 days) — startup corridors pour concrete, feeding the MBA-BONUS Leapfrog tracker (Infrastructure ≥ 50 leg) |
| Trade-off | — |
| UI surface | Ops launcher shows modified P and cost; Injection resolution popup lists the Mbaza rider |
| Interactions | Operation success math (`03` §7.3) and EV (`04` ECO-T17); MBA-BONUS Leapfrog (`02`); multiplies with the ARL-BONUS global −30% Injection discount and KWA-BONUS Concessions |

#### ECN-B4 — Cartel Clearinghouse — T3 · 34 IP · prereq: B3

Every cartel needs a clearing bank that never testifies. Yours clears in both directions.

TUNING: ECN-B4
| Field | Value |
|---|---|
| Trigger | Monthly gate (tick step 10), while owned |
| Effect | `ip.monthly.add + floor(count(Dominated+ regions) ÷ 4)`, cap +4/month (credited via `04` §1.1 pipeline; e.g., 8 Dominated+ regions → +2 IP/month) |
| Regional rider | **Patagora**: during PAT-BONUS Boom windows (cycle days 1–150), the Patagora Windfall value bonus rises from +50% to **+75%** — the clearinghouse front-runs the boom |
| Trade-off | `heat.add +3` — cartels leave paper |
| UI surface | Monthly `+N` flyup from the Org sheet; Doctrines tab shows "cartel clearing +N/month"; Patagora bubble tooltips show the raised rider |
| Interactions | IP economy (`04` — budget audit §7 below); Dominated+ map states (canon §3.2); PAT-BONUS cycle (`02`); Heat (`03` §6.4); hidden synergy **Vertical Trust** (§6) |

#### ECN-B5 — Sovereign Positions — T4 · 60 IP · prereq: B4

Pension funds, port bonds, national champions: you are the quiet line in every prospectus. Divestment is not offered.

TUNING: ECN-B5
| Field | Value |
|---|---|
| Trigger | Conditional rider, re-evaluated daily (step 8b) |
| Effect | In every region with Influence ≥ 60: `econ.monthly.add +2` (region) and `stab.daily.add +0.05` (region) |
| Trade-off | The same regions receive `intel.daily.add +0.02` — regulators map the holdings (raises the K_A drag on growth and op success, `03` §4.1/§7.3) |
| UI surface | Region panel modifier list ("Sovereign Positions: +2 Econ/mo, +0.05 Stab/day, +0.02 Intel/day"); monthly delta toasts |
| Interactions | Economy and Stability ticks (`03` §4.6/§4.3); Intelligence Activity (`03` §4.5); wealthy-press drip if the region is Dominated-but-not-Controlled (`03` §6.1); supports the Mandate of Silence victory (canon §5.4) via Stability |

### Branch C — Debt Diplomacy

#### ECN-C1 — Concessional Terms — T1 · 10 IP · prereq: none

Two points under market, no questions at signing. The questions come later, and you will be asking them.

TUNING: ECN-C1
| Field | Value |
|---|---|
| Trigger | Per successful Financial Injection (payload rider) |
| Effect | `op.payload.rider:FinancialInjection` = `{inf.growth.add, ADD, +0.05, region, 60d}` — every successful Injection also accelerates Influence growth in its target |
| Trade-off | — |
| UI surface | Injection resolution popup lists the rider; Region panel shows the timed modifier |
| Interactions | Operation payloads (`03` SIM-T22; crit ×1.5 → +0.075); Influence growth (`03` §4.1); turns the Injection from a stability tool into a spread tool — pairs with SOL-BONUS and KWA-BONUS Injection riders (`02`) |

#### ECN-C2 — Denominated Debts — T1 · 12 IP · prereq: none

Their budget balances only in your currency. Devaluation is a service you provide.

TUNING: ECN-C2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `inf.growth.mult ×1.06` in every region with Economy < 50 |
| Trade-off | — (self-limiting: raising a debtor's Economy above 50 — e.g., via B1 or Injections — switches its rider off; Debt and Market pull opposite directions by design) |
| UI surface | Region panel dI/day breakdown shows the multiplier while active |
| Interactions | Influence growth (`03` §4.1); Economy tick (`03` §4.6); at Day 1 this covers most of Tembala and parts of Zarova/Khaldera — the tree's poor-region targeting statement |

#### ECN-C3 — Restructuring Board — T2 · 21 IP · prereq: C1 or C2

The creditor committee meets in your conference room, under your chandelier. Agenda item one is always gratitude.

TUNING: ECN-C3
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; swing consumed at election resolution |
| Effect | In every region with Economy < 50: `election.swing.add +3` (07 consumes) and `res.growth.mult ×0.95` |
| Trade-off | — |
| UI surface | Election popups itemize swing sources; Region panel modifier list |
| Interactions | Elections (`07` — stacks with Election Levers' +12); Resistance growth (`03` §4.2); hidden synergy **Soft Collateral** (§6) |

#### ECN-C4 — Callable Loans — T2 · 15 IP · prereq: C1 or C2

Page forty, clause nine: everything is due whenever you say it is. Nobody reads page forty.

TUNING: ECN-C4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `grip.add +4` scoped to regions with Economy < 50 (applies to those regions' erosion damping only, per the scoped-aggregate precedent of `03` §8.1) |
| Trade-off | — |
| UI surface | Grip bar hover shows the conditional entry with its current region count; Region panel |
| Interactions | Influence erosion (`03` §4.1); Economy tick (moving a region past 50 releases the clause); defends debtor holdings against Liberated flips (`06`) |

#### ECN-C5 — The Canal Notes — T3 · 26 IP · prereq: C3 or C4

The Qassara Canal was dug with borrowed money three regimes ago. The paper still exists, and paper can be bought.

TUNING: ECN-C5
| Field | Value |
|---|---|
| Trigger | Purchase (Qassara riders permanent); yield rider active only while QAS-BONUS Sovereign Ledger is active (Qassara Influence ≥ 60 AND Qassara Canal open) |
| Effect | `econ.monthly.add +2` (region: Qassara — equilibrium Economy ≈ 98 vs anchor 88, so the Ledger's floor(Economy ÷ 10) climbs 8 → 9); while the Sovereign Ledger is active: `ip.monthly.add +2` (toll debenture coupon) |
| Trade-off | `res.growth.mult ×1.10` (region: Qassara) — toll austerity bites the isthmus |
| UI surface | Qassara Region panel; Sovereign Ledger tooltip itemizes "+2 Canal Notes"; Canal closure grays the coupon line |
| Interactions | QAS-BONUS (`02` — closure suspends both the yield and this coupon); Qassara Canal gate states (ATLAS-GATE-QASSARA); Economy tick (`03` §4.6); Resistance (`03` §4.2); hidden synergy **Toll and Tribute** (see `upgrades/infrastructure.md` §6) |

### Capstone

#### ECN-X1 — The Silent Exchequer — T5 · 126 IP · prereq: A4 and B5 (both T4s)

There is a treasury above the treasuries. It publishes nothing, audits everyone, and closes its books at midnight in no particular jurisdiction.

TUNING: ECN-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `windfall.ip.mult ×1.20` (global); `econ.monthly.add +1` (global, stacks with B1 to +2); `exposure.region.mult ×0.7` (global — with A2 the product is ×0.595 on every region-attributed Exposure source, including failed ops); `heat.add −3` |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here) |
| UI surface | Gold-rimmed capstone chip; Reckoning tab shows the attribution discount on every line; end-of-game report notes the Exchequer in the legacy summary |
| Interactions | Windfall pipeline (`04` §1.1); Exposure (`03` §6.1 — the region multiplier applies before the ×1.25 The Meridian Files ratchet and before Commission Aletheia's passive tick, which it does NOT touch); Economy tick; Heat (`03` §6.4) |

---

## 5. Regional modifiers (summary)

TUNING: **ECN-T20 — Economy tree regional riders**

| Region | Node | Rider (exact) |
|---|---|---|
| **Arlenne** | ECN-A2 | ARL-BONUS exposé surcharge (+1 Exposure) cancelled while owned |
| **Mbaza** | ECN-B3 | successful Financial Injection in Mbaza adds `infra.monthly.add +1` (region, 90d) |
| **Patagora** | ECN-B4 | PAT-BONUS Boom Windfall bonus +50% → +75% |
| **Qassara** | ECN-C5 | `econ.monthly.add +2` region; `ip.monthly.add +2` while Sovereign Ledger active; `res.growth.mult ×1.10` region |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; bonus tooltips restate the modified numbers. **Interactions:** each rider binds this tree to a `02` regional bonus (ARL-BONUS, MBA-BONUS, PAT-BONUS, QAS-BONUS) and through it to at least one global meter.

---

## 6. Hidden cross-tree synergies

> New Canon: **Hidden synergy system.** Hidden synergies are never shown in the Doctrines tab before activation. When the condition set is first met, the synergy activates permanently: a news-ticker headline fires, a gold link line is drawn between the participating chips, and the effect registers as a permanent modifier with `source = synergy:<name>`. Conditions are checked at purchase time only (node ownership is permanent, so synergies never deactivate). Achievements (`13-meta.md`) may reference synergy names.

TUNING: **ECN-T21 — Economy hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **Ghost Ledger** | ECN-A2 Layered Custody + INF-D3 Dark Fiber Consortium | additional `exposure.region.mult ×0.90` (global) — the laundering runs on cables no subpoena can find |
| **Vertical Trust** | ECN-B4 Cartel Clearinghouse + INF-P4 Bonded Freeports | B4's monthly cap rises +4 → **+6** IP/month; additional `windfall.ip.mult ×1.05` (global) |
| **Soft Collateral** | ECN-C3 Restructuring Board + any **3** Media Doctrine nodes | additional `election.swing.add +2` in regions with Economy < 50 — the debtor's press repeats the creditor's arithmetic |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Freight consortium quietly absorbs regional clearing bank"), gold link line, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Infrastructure (`upgrades/infrastructure.md`), Media (`upgrades/media.md`, node count only — no specific node named), the Exposure model (`03` §6.1), elections (`07`), and the Windfall economy (`04`).

---

## 7. Aggregates & budget audit

TUNING: **ECN-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| Heat net | **−1** (−2 −1 +2 +3 −3) | laundering pays for the cartel's noise |
| `exposure.region.mult` product | ×0.595 (×0.536 with Ghost Ledger) | drip + exposés + failed-op attribution |
| `exposure.daily.add` | −0.05/day standing | inside the canon −0.5/day net-decline cap |
| `econ.monthly.add` global | +2/month (world equilibrium ≈ anchor +10) | S_eq contribution ≈ +3.5 Stability world-wide |
| `grip.add` | +3 global, +4 in Economy<50 regions | K_grip 0.976 / 0.944 |
| `windfall.ip.mult` product | ×1.38 (×1.449 with Vertical Trust) | ×1.656 for the Syndicate archetype |
| Doctrine IP income cap | **9 IP/month hard cap** (B4 ≤4, C5 +2, Vertical Trust +2, Toll and Tribute +1) | see budget note |
| Cohesion equilibrium | −3 (A4) | Administration tree is the antidote |

> New Canon: **Doctrine income budget.** All `ip.monthly.add` credits from this tree combined are hard-capped at 9 IP/month and are expected to deliver **~60–110 IP per reference run** (acquired mid-game, ~20 held months). `16-balancing.md` must fold this into the ECO-T12 lifetime ledger alongside the regional-rider line; the harvest ceiling moves from ≈1,940 to **≤2,050**, still inside canon's 1,200–2,000 band for the median player (median ≈ 1,780).

**Trigger:** monthly gate for income rows; continuous otherwise. **UI surface:** Doctrines tab "income last 30 d" line (`04` §6.4) includes doctrine income; end-of-game report itemizes it. **Interactions:** IP pacing (`04` §6), Cohesion's IP ≥ 100 payroll bonus (`03` §6.3 — this tree makes the defensive hoard easier to hold), anti-snowball rules (`04` §8.1 — the 9/month cap is this tree's brake).

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — The Quiet Ledger (Shell-first, Exposure control).** A1 (8) + C1 (10) → A2 (18) + C4 (15) → A3 (30) → A4 (55). Total **136 IP**, complete ≈ Day 500–600 (30 Aster 2042 at median pace). Net Heat −1 before trade-offs elsewhere, region-attributed Exposure ×0.85, a −0.05/day scrub, and cheap Disinformation. The build for Brutal/Mythic, where The Meridian Files forms early; it converts the Reckoning from a countdown into a stalemate. Weakness: zero growth acceleration — pair with Infiltrate tempo or Infrastructure's Digital Backbone.

**Build 2 — Creditor of Last Resort (Debt rush).** C1 (10) + C2 (12) → C3 (21) + C4 (15) → C5 (26). Total **84 IP**, complete ≈ Day 350 (20 Ender 2041). Poor regions (Economy < 50: most of Tembala, Drazna, Awran, Tirvala) grow 6% faster, swing +3 at the polls, erode slower under +4 Grip; Qassara becomes a treasury piece. Anti-synergy warning: do not buy B1 first — raising debtor Economies above 50 switches C2/C3/C4 off region by region.

**Build 3 — Open Market Operations (Market engine).** B1 (10) + B2 (12) → B3 (18) + C4 (15) → B4 (34) → B5 (60). Total **149 IP**, complete ≈ Day 650. World Economy up, Stability up (S_eq weight 0.35 — this is the tree's claim to being the backbone of Stability play), Financial Injection at 88% success and 15 IP, and up to +4 IP/month printing. Loud: +3 Heat and a fatter wealthy-press drip — schedule the Shell branch or Infrastructure's Sovereign Cloud Escrow behind it, or accept an earlier Pattern Phase.

**Capstone timing.** The Silent Exchequer (126) is affordable ≈ Day 950–1050 at median pace if either Build 1 or 3 was completed by Day 700. During The Reckoning, its ×0.7 attribution discount plus Mirror Banks' scrub is worth ≈ −0.15 to −0.25 Exposure/day against a Commission Aletheia-era gain profile — roughly the value of a permanent free Disinformation Operative.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| ECN-T00 | Roster, costs, prereqs |
| ECN-A1..A4, ECN-B1..B5, ECN-C1..C5, ECN-X1 | Per-node effect blocks (15) |
| ECN-T20 | Regional riders |
| ECN-T21 | Hidden synergies |
| ECN-T22 | Whole-tree aggregates & income budget |
