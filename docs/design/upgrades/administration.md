# Upgrades — The ADMINISTRATION Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Administration** Doctrine tree (canon §3.4: "bureaucratic capture, legal shields, cohesion") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the **deep Cohesion play** the `03-simulation.md` §6.3 registry assigns to this tree, the **legal docket** (exposé delay-and-blunt machinery), the org's **save-the-org defenses for The Reckoning**, and the final **+2 Operatives** of the capacity budget.
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), Cohesion model (`03` §6.3, SIM-T14), Exposure model (`03` §6.1, SIM-T16), Operative pool (`03` §7.1), cost bands and tier gates (canon §6; `04-influence-economy.md` ECO-T07/T08), the **Courier Accounts** binding (`04` ECO-T06: Administration T2, 18 IP) and `windfall.autocollect` key, the **Operative capacity budget** binding (`upgrades/intelligence.md`: Administration +2 — one T2 node, one T4 node), NOR-BONUS's Administration ×1.5 amplifier (`02-world-atlas.md`), regional bonuses TSI-, VEL-, NOR-BONUS (`02`), conditional doctrine rider rule and hidden synergy system (`upgrades/economy.md`), the `expose` event tag (`upgrades/media.md`, binding).
> **Feeds:** `16-balancing.md` (all TUNING tables), `06-resistance.md` (docketed-exposé hook), `10-ui-screens.md` (the Docket panel on the Reckoning tab), `13-meta.md` (The Dynasty/The Collective Cohesion hooks), `upgrades/culture.md` (**The Quiet Curriculum** — any 2 nodes on this page arm it).
>
> Revolutions are stopped by police. Investigations are stopped by a man with a rubber stamp who is very sorry, but the form is incomplete.

> New Canon: The Administration tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **455 IP** — a permitted variance from ECO-T07's default 4/4/4/2/1 ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; the T5 capstone requires **both** T4 nodes. At 455 this tree keeps `upgrades/technology.md`'s declared catalog total of **4,613 IP** intact.

> New Canon: This tree uses the **conditional doctrine rider** rule defined in `upgrades/economy.md` (region-state-scoped modifiers re-evaluated daily at tick step 8b, zero RNG).

> New Canon: **Operative budget fulfilled.** Per the binding in `upgrades/intelligence.md`, this tree writes `operative.cap.add +1` on exactly two nodes: **ADM-O3 (T2)** and **ADM-B5 (T4)**. With Intelligence +3 and Security +3, the Doctrine total is +8 → pool 2 + 8 = **10**, the canon hard max. No other Administration node may write the key.

> New Canon: **Norvela amplification resolution.** NOR-BONUS's "Administration Doctrine node effects apply at ×1.5 in Norvela" (`02`) resolves as follows: for Administration-node modifiers **evaluated against Norvela** (region-scoped writes, or conditional riders qualifying Norvela), ADD values scale ×1.5; MULT values m become 1 + 1.5 × (m − 1); day-valued keys scale ×1.5 rounding up. Org-global scalar effects (all `coh.*` keys, `operative.cap.add`, `windfall.autocollect`, `heat.add`, `op.fail.exposure.add`, the Aletheia firewall) are **not** amplified — they happen nowhere, so they happen ×1.0. Worked examples in ADM-T18.

---

## 1. Tree identity

- **Strategic role:** the **survival tree**. Administration is the largest writer of `coh.eq.add`/`coh.daily.add` (the `03` §3.3 registry names it their typical source), the sole owner of the leak/defection defense keys, the tree that blunts and delays exposés at law, and the tree holding the one scripted counterstroke to Commission Aletheia's formation. Every other tree makes the run winnable; this one makes the late run survivable. It also closes the Operative bench (slots 9 and 10) and homes the Courier Accounts automation that `04` ECO-T06 binds here.
- **What it does NOT do:** no crit/botch or failure-armor beyond one `op.fail.exposure.add` write (Intelligence's lane); no standing `exposure.daily.add` scrub (Economy's Shell branch); no `exposure.passive.mult` (Media's exclusive — this tree fights The Reckoning through Cohesion, dockets, and the firewall, never the passive tick); no election machinery; no route, gate, or Accord work (Infrastructure/Diplomacy); no `res.decay.add` (Security disperses cells; Administration merely buries their permits).
- **Built-in tension:** paperwork is a witness. The capture branch's own records are discoverable — two of its nodes raise Heat or exposé weight in the regions they govern. The tree defends the organization from the world by producing the one thing the world's investigators love most: files.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **B — Bureaucratic Capture** | registries, permits, a shadow civil service | Grip, held-region upkeep, Windfall automation, the T4 Operative |
| **L — Legal Shields** | retained counsel, injunctions, the courtroom counter-offensive | exposé blunting and delay, Dossier lawfare, the Aletheia firewall |
| **O — Internal Order** | personnel files, payroll discipline, continuity planning | Cohesion equilibrium, leak/defection defense, the T2 Operative |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:administration:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7); hover cards show exact registry writes and, for conditional riders, current qualifying regions; Operative-granting chips carry the slot-token glyph (per `upgrades/intelligence.md` convention); the Norvela amplifier renders as a ×1.5 stamp on every chip's hover card while Norvela qualifies. **Interactions:** modifier stack (`03` §3), Cohesion (`03` §6.3), Exposure event channel (`03` §6.1), Operative pool (`03` §7.1).

> New Canon: New registry keys used by this tree, added to the `03` §3.3 registry: **`expose.exposure.mult`** (×; multiplies exposé-tagged eventGain amounts — resolves per `03` §3.2 *after* flat adds such as Media's `expose.exposure.add` and *before* `exposure.region.mult`), **`expose.delay.add`** (days; exposé eventGain entries attributed to a qualifying region are docketed to land that many days later — see §1.3), **`coh.leak.mult`** (×; multiplies SIM-T14's daily P_leak), **`coh.defect.mult`** (×; multiplies SIM-T14's weekly P_def), **`coh.reckoning.add`** (pts; offsets the −10 Reckoning-fear C_eq penalty, total offset capped at +10 — fear can be managed, not converted), **`coh.overstretch.mult`** (×; multiplies the −0.02/day-per-active-op overstretch term), **`defect.duration.add`** (days; adds to the 30-day defection slot-disable, floor 10), **`defect.exposure.add`** (pts; adds to the defection base +2.0 Exposure, floor +1.0 — node-sourced riders such as INT-C5's +3.0 are separate and untouched).

### 1.3 The legal docket (exposé delay machinery)

> New Canon: **The Docket.** When an exposé-tagged Exposure event (resistance exposé per `03` §4.2.3, `08` `expose`-tagged events, storyline exposés) is attributed to a region qualifying under an owned `expose.delay.add` source, its eventGain entry does not land that day: it is **docketed** with `dueDay = day + delay` and a value snapshot. On dueDay it enters `03` §6.1 as ordinary eventGain — multiplied by whatever `expose.exposure.mult`, `exposure.region.mult`, phase ratchet, and difficulty terms are live **on that day**, not on filing day. Docketed items are visible and interceptable (a Disinformation resolved before dueDay applies its regional ×0.3). Delay can backfire: an entry docketed in The Quiet Phase can land after The Meridian Files forms, eating the ×1.25 ratchet. Zero RNG; dockets process in step 3a with the pending spikes.

**Trigger:** exposé attribution in a qualifying region (Influence threshold per node). **Effect:** exact delays/multipliers per node tables. **UI surface:** a **Docket panel** on the World sheet → Reckoning tab: gavel icon, one row per pending entry (source region, value, dueDay); the Region panel shows a small gavel chip while a docket is pending there. **Interactions:** Exposure event channel (`03` §6.1); Disinformation (`03` SIM-T22 — the intended counter-play window); phase machinery (`03` §6.1 — the ratchet risk above); `06-resistance.md` exposé actions (binding: exposés must carry region attribution for the docket to key on).

---

## 2. Roster

TUNING: **ADM-T00 — Administration tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| ADM-B1 | The Stamp Bureaus | `the-stamp-bureaus` | Bureaucratic Capture | T1 | 8 | — | `grip.add` |
| ADM-L1 | Retained Counsel | `retained-counsel` | Legal Shields | T1 | 10 | — | `expose.exposure.mult`, `heat.add` |
| ADM-O1 | The Personnel Files | `the-personnel-files` | Internal Order | T1 | 10 | — | `coh.eq.add` |
| ADM-B2 | Permit Labyrinths | `permit-labyrinths` | Bureaucratic Capture | T1 | 12 | — | `res.growth.mult` (conditional) |
| ADM-O2 | Dead-Drop Payroll | `dead-drop-payroll` | Internal Order | T1 | 12 | — | `coh.leak.mult` |
| ADM-O3 | Cadre Directorate | `cadre-directorate` | Internal Order | T2 | 15 | O1 **or** O2 | `operative.cap.add` **(+1 Operative)** |
| ADM-B3 | Courier Accounts | `courier-accounts` | Bureaucratic Capture | T2 | 18 | B1 **or** B2 | `windfall.autocollect` |
| ADM-L2 | Blanket Injunctions | `blanket-injunctions` | Legal Shields | T2 | 18 | L1 | `expose.delay.add`, `expose.exposure.mult` (conditional) |
| ADM-O4 | Loyalty Rents | `loyalty-rents` | Internal Order | T2 | 21 | O1 **or** O2 | `coh.daily.add` |
| ADM-B4 | The Shadow Secretariat | `the-shadow-secretariat` | Bureaucratic Capture | T3 | 28 | B3 | `stab.daily.add`, `intel.daily.add` (conditional) |
| ADM-L3 | The Libel Bar | `the-libel-bar` | Legal Shields | T3 | 30 | L2 | `op.success.add:Leverage Dossier`, `expose.exposure.mult` |
| ADM-O5 | Continuity Protocols | `continuity-protocols` | Internal Order | T3 | 34 | O3 **or** O4 | `coh.reckoning.add`, `defect.duration.add`, `defect.exposure.add` |
| ADM-B5 | The Understate | `the-understate` | Bureaucratic Capture | T4 | 55 | B4 | `operative.cap.add` **(+1 Operative)**, `grip.add` (conditional), `heat.add` |
| ADM-L4 | The Court of Records | `the-court-of-records` | Legal Shields | T4 | 60 | L3 | Aletheia firewall, `op.fail.exposure.add` |
| ADM-X1 | The Instrument of Silence | `the-instrument-of-silence` | capstone | T5 | 124 | B5 **and** L4 | `coh.eq.add`, `coh.overstretch.mult`, `coh.defect.mult`, `expose.exposure.mult` |

Tier subtotals: T1 = 52 (8+10+10+12+12) · T2 = 72 (15+18+18+21) · T3 = 92 (28+30+34) · T4 = 115 (55+60) · T5 = 124 · **Tree total = 455 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓). Operative grants: **ADM-O3 (T2), ADM-B5 (T4)** — exactly as `upgrades/intelligence.md` binds. Courier Accounts at T2 · 18 IP — exactly as `04` ECO-T06 binds.

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent.

```
T5                              +----------------------------------------+
                                |  X1  THE INSTRUMENT OF SILENCE    124  |
                                +-------------------+--------------------+
                                requires BOTH:  B5  and  L4
                                     |                        |
T4      +------------------------+---+        +---------------+-------------+
        | B5 THE UNDERSTATE   55 |            | L4 THE COURT OF RECORDS  60 |
        +------------+-----------+            +---------------+-------------+
                     |                                        |
T3      +------------+----------+  +------------------+  +----+-------------------+
        | B4 THE SHADOW         |  | O5 CONTINUITY    |  | L3 THE LIBEL BAR    30 |
        |    SECRETARIAT     28 |  |    PROTOCOLS  34 |  +----+-------------------+
        +------------+----------+  +---+----------+---+       |
                     |            or>  /           \ <or      |
T2      +------------+----------+  +--+---------+  +-+------------+  +--------------+
        | B3 COURIER            |  | O3 CADRE   |  | O4 LOYALTY   |  | L2 BLANKET   |
        |    ACCOUNTS        18 |  |    DIRECT- |  |    RENTS  21 |  |    INJUNC-   |
        +---+---------------+---+  |    ORATE 15|  +--+--------+--+  |    TIONS  18 |
       or> /                 \ <or +--+------+--+ or> /         \<or +------+-------+
T1     +--+---------+  +------+---+   |      |      /            \         |
       | B1 THE     |  | B2 PERMIT|  +-+------+-+  +-+----------+ |  +-----+------+
       |    STAMP   |  |    LABY- |  | O1 THE    |  | O2 DEAD-  |-+  | L1 RETAINED|
       |    BUREAUS |  |    RINTHS|  |    PERSON-|  |    DROP   |    |    COUNSEL |
       |          8 |  |       12 |  |    NEL    |  |    PAYROLL|    |         10 |
       +------------+  +----------+  |    FILES  |  |        12 |    +------------+
                                     |         10|  +-----------+
                                     +-----------+
```

Reading: B3 opens from either Capture T1; B4 and B5 chain off it. The L-branch is a strict chain — the law compounds. O3 and O4 each open from either Internal Order T1; O5 from either T2. The capstone forces a Capture + Legal double-deep — Internal Order is the tree's independent wing, done at T3.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated. Norvela amplification (header New Canon) applies to every region-evaluated line below; ADM-T18 shows the arithmetic.

### Branch B — Bureaucratic Capture

#### ADM-B1 — The Stamp Bureaus — T1 · 8 IP · prereq: none

Every ministry needs someone to keep the seals. Sealkeepers are never elected and never leave.

TUNING: ADM-B1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `grip.add +2` (global; Grip 30 → 32, K_grip erosion ×0.984) |
| Trade-off | — |
| UI surface | Grip bar hover itemization |
| Interactions | Influence erosion (`03` §4.1); stacks additively with Economy's Procurement Capture +3 and Infrastructure's Grid nodes; arms **The Quiet Curriculum** (§6) as one of the "any 2 Administration nodes" |

#### ADM-B2 — Permit Labyrinths — T1 · 12 IP · prereq: none

A movement needs a hall, a march route, a bank account, a printing license. Each form references two others; one is always out of stock.

TUNING: ADM-B2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b); Tsingara rider continuous while owned |
| Effect | `res.growth.mult ×0.92` in every region with Influence ≥ 40 (Norvela: ×0.88 by amplification) |
| Regional rider | **Tsingara**: the TSI-BONUS Mirror Protocol ratchet slows from Intelligence Activity +1/month to **+1 per 60 days** while your Tsingara Influence ≥ 25 — the surveillance state's clerks now clear their expansions through yours |
| Trade-off | — |
| UI surface | Region panel Resistance trend itemizes the multiplier; Tsingara's two-way-mirror badge shows the slowed ratchet |
| Interactions | Resistance growth (`03` §4.2.1 — multiplies with Culture's `res.growth.mult` stack and Leverage Dossier's ×0.7); TSI-BONUS (`02`); Intelligence Activity (`03` §4.5 — the rider is worth ≈ −6 A per game year in Tsingara) |

#### ADM-B3 — Courier Accounts — T2 · 18 IP · prereq: B1 or B2

Numbered accounts, standing orders, and a courier who has never once been late. The money files itself.

TUNING: ADM-B3
| Field | Value |
|---|---|
| Trigger | Bubble age reaches day 4 in a **Controlled** region while owned (per `04` ECO-T06, binding) |
| Effect | `windfall.autocollect {day: 4, rate: 0.90, scope: Controlled}` — Windfalls in Controlled regions auto-collect on bubble day 4 at 90% value, through the full `04` §1.1 pipeline (increments the saturation ledger) |
| Trade-off | — (the 10% haircut is the price of convenience; manual collection before day 4 pays full, per ECO-T06's rule that manual play always yields more) |
| UI surface | Auto-collected bubbles pop with the ledger-stamp icon and smaller flyup (`04` §4.5); Doctrines tab lists the automation; Settings "pause auto-collect" toggle applies |
| Interactions | Windfall pipeline, decay, and saturation (`04` §4.2/§4.4 — automation can land in the half/quarter tier; the pause toggle is the counterplay); Controlled state (canon §3.2 — another reason to push Influence ≥ 90/Resistance < 10); hidden synergy **Twin Ledgers** (§6) |

#### ADM-B4 — The Shadow Secretariat — T3 · 28 IP · prereq: B3

In every captured ministry there is a second in-tray. It empties first.

TUNING: ADM-B4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Velgrad rider continuous while owned |
| Effect | In every region with Influence ≥ 60 (Dominated+): `stab.daily.add +0.04` (the trains run) and `intel.daily.add −0.02` (the watchers' paperwork routes through your clerks). Norvela amplification: +0.06 / −0.03 there |
| Regional rider | **Velgrad**: the qualifying threshold drops to Influence ≥ **40** in Velgrad — palace politics runs on clerks, and the palace hires yours early |
| Trade-off | `event.weight.mult:expose ×1.08` in qualifying regions — captured bureaucracies generate paper trails (`08` `expose` tag, `upgrades/media.md` binding) |
| UI surface | Region panel modifier list ("Shadow Secretariat: +0.04 Stab/day, −0.02 Intel/day"); Velgrad rider chip; the trade-off appears in the chip hover card in red |
| Interactions | Stability (`03` §4.3) and the Mandate of Silence victory (canon §5.4); Intelligence Activity (`03` §4.5 — stacks with INT-B2/C4 drains); exposé event weighting (`03` §8.3 / `08`); VEL-BONUS court machinery (`02` — earlier qualification means earlier Court Ledger farming with INT-C5) |

#### ADM-B5 — The Understate — T4 · 55 IP · prereq: B4

Beneath the state the voters see, a second state that files, audits, and pays pensions. It has no flag and needs none.

TUNING: ADM-B5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); conditional rider daily |
| Effect | `operative.cap.add +1` — the tree's **T4 Operative** (with O3 and the Intelligence/Security grants the pool closes at the canon hard max 10); `grip.add +6` scoped to **Controlled** regions (erosion damping only, per the `03` §8.1 scoped-aggregate precedent) |
| Trade-off | `heat.add +2` — a second government leaves minutes |
| UI surface | New slot token on the Operations tab ("Understate desk officer"); Grip bar hover shows the conditional entry with current region count; Heat bar +2 |
| Interactions | Operative pool (`03` §7.1 — slot 10; for The Directorate archetype, whose +2 rides the same hard max, this grant is surplus once the tradecraft trees are deep — see §8); Influence erosion (`03` §4.1 — Controlled regions become nearly erosion-proof: K_grip stacking toward the 0.4 clamp); Heat → Exposure (`03` §6.4); Controlled Windfall trickle (`04` ECO-T12 — this node defends the states that pay it) |

### Branch L — Legal Shields

#### ADM-L1 — Retained Counsel — T1 · 10 IP · prereq: none

Forty-one law firms hold your retainer under forty-one other names. None has ever met the client; all would die for the fee.

TUNING: ADM-L1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `expose.exposure.mult ×0.85` (global — every exposé's Exposure lands at 85%, after Media's flat `expose.exposure.add`, before `exposure.region.mult`); `heat.add −1` (lawyers keep names out of print) |
| Trade-off | — |
| UI surface | Reckoning tab source breakdown shows the counsel discount per exposé line; Heat bar hover |
| Interactions | Exposure event channel (`03` §6.1 — canon exposé range +1..+5 becomes +0.85..+4.25); resistance exposé actions (`03` §4.2.3 / `06`); multiplies with Economy's `exposure.region.mult ×0.85` and Media's flat −1.0; `press-freedom` tag regions (`02`) are where the multiplier earns its keep |

#### ADM-L2 — Blanket Injunctions — T2 · 18 IP · prereq: L1

The story is true, which is irrelevant. Publication is enjoined pending review, and review is pending funding, and funding is pending you.

TUNING: ADM-L2
| Field | Value |
|---|---|
| Trigger | Exposé attributed to a region with your Influence ≥ 50 (the courts must already be half yours); Norvela rider continuous while owned |
| Effect | `expose.delay.add +10` and `expose.exposure.mult ×0.75`, both scoped to regions with Influence ≥ 50 — qualifying exposés are **docketed** (§1.3): they land 10 days late at 75% value (Norvela amplification: 15 days, ×0.625). Stacks with L1 (×0.6375 in qualifying regions) |
| Regional rider | **Norvela**: the NOR-BONUS Glass Charter failed-op Exposure surcharge drops from **+3 to +2** — even the transparency state honors an interim order |
| Trade-off | — (the systemic risk is stated in §1.3: a docketed entry can land after The Meridian Files forms and eat the ×1.25 ratchet) |
| UI surface | The Docket panel (Reckoning tab) lists pending entries with dueDay; gavel chip on the Region panel; Norvela rider chip |
| Interactions | The Docket (§1.3); Disinformation (`03` SIM-T22 — a 10-day window to fire the regional ×0.3 before landing); phase machinery (`03` §6.1); NOR-BONUS (`02`) |

#### ADM-L3 — The Libel Bar — T3 · 30 IP · prereq: L2

A stable of silks who sue reporters for sport and settle for archives. Discovery, it turns out, cuts both ways.

TUNING: ADM-L3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); trade-off fires per successful Leverage Dossier |
| Effect | `op.success.add +8` scope `opType:Leverage Dossier` (base 50% → 58%; 73% with the full Intelligence stack, before region terms); `expose.exposure.mult ×0.85` (global; with L1: ×0.7225) |
| Trade-off | `op.payload.rider:Leverage Dossier` = `{exposure.event, ADD, +0.5, one-time}` — every successful Dossier's court record adds +0.5 Exposure eventGain (region-attributed; crit ×1.5 → +0.75). Lawfare wins in public |
| UI surface | Dossier launcher shows modified P and the +0.5 rider in red; Reckoning tab itemizes counsel discounts |
| Interactions | Leverage Dossier (`03` SIM-T20/T22 — neutralizing journalists is this tree's kinetic option against exposé sources in `06`); Operation payload riders (`upgrades/economy.md` New Canon — a negative-value rider is legal and deliberate here); Exposure (`03` §6.1 — `exposure.region.mult` discounts the trade-off); stacks under INT-C5's +12 for a 70+ base |

#### ADM-L4 — The Court of Records — T4 · 60 IP · prereq: L3

Somewhere there is a courtroom that has never acquitted anyone, because it has never been asked to. It exists to schedule.

TUNING: ADM-L4
| Field | Value |
|---|---|
| Trigger | Standing effect at purchase; the firewall fires **once per run**, on the day `aletheiaFormed` becomes true (Exposure first reaches 80, `03` §6.1) |
| Effect | **The Aletheia firewall**: the day Commission Aletheia convenes, one-time Exposure **−12.000** (applied after formation in step 8d — the ratchet stands, the Commission is never disbanded, but Exposure typically drops below the 78 hysteresis line and pauses the passive tick until it climbs back). Standing: `op.fail.exposure.add −0.5` (SIM-T21 bases +2/+5/+8 → +1.5/+4.5/+7.5 from this node; the +1.0 per-failure floor binds after all sources) |
| Trade-off | When the firewall fires: `intel.daily.add +0.05` (global, 90 days) — every service in Orbis watches the courtroom |
| UI surface | A sealed-writ glyph on the Reckoning tab, marked READY/SPENT; firing produces a full-screen event popup ("the Commission's founding mandate is litigated for a season") and a ticker headline; the 90-day watch renders on every Region panel A-trend |
| Interactions | Phase machinery (`03` §6.1 — respects both one-way ratchets and the 78-point hysteresis; this is the tree's save-the-org centerpiece); failure Exposure (`03` §7.4 — stacks with INT-A4's −1.0 toward the floor); Intelligence Activity (`03` §4.5 — the trade-off briefly hardens the whole map, K_A on growth and op success); hidden synergy **The Paper Fortress** (§6) deepens the firewall to −16 |

> New Canon: The Aletheia firewall — a once-per-run scripted −12.000 Exposure counterstroke keyed to `aletheiaFormed`, with the 90-day global `intel.daily.add +0.05` echo. It never prevents or reverses the Commission's formation.

### Branch O — Internal Order

#### ADM-O1 — The Personnel Files — T1 · 10 IP · prereq: none

Every employee's file contains their salary, their debts, and the name they think nobody knows. Loyalty is mostly arithmetic.

TUNING: ADM-O1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `coh.eq.add +4` (untended Cohesion equilibrium 55 → 59) |
| Trade-off | — |
| UI surface | Org sheet Cohesion meter hover itemizes the source |
| Interactions | Cohesion (`03` §6.3 — pushes the <40 leak threshold further off; more than cancels ECN-A4 Mirror Banks' −3); The Dynasty archetype (canon §5.2 — size-driven decay makes this the archetype's first purchase); stacks with INT-C1's +3 (the "tradecraft floor" `upgrades/intelligence.md` defers to this tree) |

#### ADM-O2 — Dead-Drop Payroll — T1 · 12 IP · prereq: none

Nobody leaks what they cannot photograph. Payday is a park bench, a crossword, and a number that was never written down.

TUNING: ADM-O2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `coh.leak.mult ×0.6` (SIM-T14 daily leak chance (40 − C) × 0.004 → × 0.0024; at Cohesion 25: 6%/day → 3.6%/day) |
| Trade-off | — |
| UI surface | Org sheet Cohesion hover notes "leak discipline: −40%"; leak headlines become rarer, not smaller |
| Interactions | Cohesion leak channel (`03` §6.3 — each prevented leak is +1.0 Exposure that never happens, un-discountable by any other tree since leaks are unattributed); Exposure (`03` §6.1); The Collective archetype (canon §5.2 — fragile Cohesion makes this its cheapest insurance) |

#### ADM-O3 — Cadre Directorate — T2 · 15 IP · prereq: O1 or O2

A school with no diploma, no reunion, and one alumni benefit: work, forever.

TUNING: ADM-O3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `operative.cap.add +1` — the tree's **T2 Operative** (the 9th doctrine-budget slot per `upgrades/intelligence.md`) |
| Trade-off | — |
| UI surface | New slot token on Org sheet → Operations tab, tooltip "Cadre Directorate"; slot-token glyph on the chip |
| Interactions | Operative pool (`03` §7.1); op tempo feedback (`03` §6.3/§6.4 — every extra active op is −0.02 Cohesion/day and +2 HeatBase, which this branch, unlike Intelligence's, actually pays for via O4/X1); ops budget (`04` §5.2) |

#### ADM-O4 — Loyalty Rents — T2 · 21 IP · prereq: O1 or O2

Above-market salaries, below-market apartments, tuition for the children. Nobody defects from a mortgage this comfortable.

TUNING: ADM-O4
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `coh.daily.add +0.05` (a standing upward push; on Mythic, cancels half of the permanent −0.10 decay and shifts equilibrium back by ≈ +1.25 pts of the −2.5 Mythic deficit) |
| Trade-off | — |
| UI surface | Cohesion meter trend arrow itemizes the source |
| Interactions | Cohesion convergence (`03` §6.3 — +0.05 against the 0.04/day pull is worth +1.25 equilibrium points); Mythic difficulty (canon §5.3); overstretch (−0.02/op) — this node funds a ~2.5-op standing tempo at neutral Cohesion drift |

#### ADM-O5 — Continuity Protocols — T3 · 34 IP · prereq: O3 or O4

There is a binder for the day everything fails. It is short, current, and bolted to a desk in a building that does not exist.

TUNING: ADM-O5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); defection clauses fire per defection event |
| Effect | `coh.reckoning.add +5` (the Exposure ≥ 80 Reckoning-fear C_eq penalty −10 → −5); `defect.duration.add −10` (defection slot-disable 30 → 20 days); `defect.exposure.add −1.0` (defection base Exposure +2.0 → +1.0; INT-C5's Whisper Index rider +3.0 is separate and untouched) |
| Trade-off | — |
| UI surface | Cohesion hover shows the halved Reckoning penalty; defection headlines note the truncated damage ("the archive was already empty") |
| Interactions | Cohesion (`03` §6.3, all three clauses); The Reckoning (`03` §6.1 — with O1 the late-run equilibrium is 59 − 5 = 54, safely above the leak line even before the IP ≥ 100 payroll bonus); Operative pool (`03` §7.1 — 10 fewer disabled days per defection); Exposure event channel (`03` §6.1) |

### Capstone

#### ADM-X1 — The Instrument of Silence — T5 · 124 IP · prereq: B5 and L4 (both T4s)

One document, never printed, that every clerk, counsel, and cadre obeys without having read. The organization no longer needs to be trusted; it only needs to be staffed.

TUNING: ADM-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `coh.eq.add +6` (with O1: untended equilibrium 65; 70 funded); `coh.overstretch.mult ×0.5` (−0.02 → −0.01 per active op — the full 10-slot bench costs −0.10/day instead of −0.20); `coh.defect.mult ×0.5` (weekly defection chance halved); `expose.exposure.mult ×0.8` (global; full Legal stack L1 × L3 × X1 = **×0.578**, ×0.434 in docket regions with L2) |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here) |
| UI surface | Gold-rimmed capstone chip; the Org sheet Overview gains a **Continuity seal** stamp when Cohesion ≥ 60 during The Reckoning; Reckoning tab exposé lines show the stacked counsel discount |
| Interactions | Cohesion (`03` §6.3 — answers `upgrades/intelligence.md`'s audit note directly: the bill for a full bench is paid here); Exposure exposé channel (`03` §6.1 — a +5 exposé lands at +2.89 before region/phase terms); defections (`03` §6.3 — with O5, a Reckoning-era defection cascade becomes statistically negligible); The Dynasty and The Collective archetypes (`13-meta.md` — both buy this tree to exist) |

---

## 5. Regional modifiers (summary)

TUNING: **ADM-T18 — Norvela amplification worked examples (NOR-BONUS ×1.5, resolution per header New Canon)**

| Node line | Base | In Norvela |
|---|---|---|
| ADM-B2 `res.growth.mult` | ×0.92 | ×0.88 |
| ADM-B4 `stab.daily.add` / `intel.daily.add` | +0.04 / −0.02 | +0.06 / −0.03 |
| ADM-L2 delay / `expose.exposure.mult` | 10 d / ×0.75 | 15 d / ×0.625 |
| ADM-B5 scoped `grip.add` (if Norvela Controlled) | +6 | +9 |
| All `coh.*`, Operative grants, autocollect, firewall | unamplified | unamplified |

TUNING: **ADM-T20 — Administration tree regional riders**

| Region | Node | Rider (exact) |
|---|---|---|
| **Norvela** | ADM-L2 | Glass Charter failed-op Exposure surcharge +3 → **+2**; plus the blanket ×1.5 amplification above (atlas-owned, restated here) |
| **Tsingara** | ADM-B2 | Mirror Protocol Intelligence Activity ratchet +1/month → **+1 per 60 days** while Tsingara Influence ≥ 25 |
| **Velgrad** | ADM-B4 | Shadow Secretariat qualifying threshold Influence ≥ 60 → **≥ 40** in Velgrad |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; modified bonus tooltips restate the new numbers with the doctrine source. **Interactions:** each rider binds this tree to a `02` regional bonus (NOR-, TSI-, VEL-BONUS) and through it to Operations risk, Intelligence Activity, or succession politics — the tree's mandate is the three most bureaucratized states in Orbis, hostile (Norvela, Tsingara) and purchasable (Velgrad) alike.

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation. **The Quiet Curriculum** (CUL-C3 The Common Story + any **2** Administration nodes → additional `res.occupied.mult ×0.85`) is defined in `upgrades/culture.md` and cross-listed here — any two chips on this page arm it.

TUNING: **ADM-T21 — Administration hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **Twin Ledgers** | ADM-B3 Courier Accounts + ECN-A3 The Laundry Circuit | Courier Accounts improves to `{day: 3, rate: 0.95, scope: Controlled}` — the couriers launder as they carry (still a haircut; ECO-T06's manual-play rule holds) |
| **The Paper Fortress** | ADM-L4 The Court of Records + INT-A4 The Cutout Exchange | the Aletheia firewall deepens −12 → **−16**, and additional `op.fail.exposure.add −0.5` (the +1.0 per-failure floor still binds) — the intermediaries' invoices are inadmissible |
| **The Quiet Curriculum** *(cross-listed from `upgrades/culture.md`)* | CUL-C3 The Common Story + any **2** Administration nodes | additional `res.occupied.mult ×0.85` — the paperwork and the parable agree |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Appeals court accepts filing of unprecedented length"), gold link line, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Economy (`upgrades/economy.md`), Intelligence (`upgrades/intelligence.md`), and Culture (`upgrades/culture.md`); through them to the Windfall pipeline (`04` §1.1), failure Exposure (`03` §7.4), and the U_occ term (`03` §4.2.1).

---

## 7. Aggregates & audit

TUNING: **ADM-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `operative.cap.add` | **+2** (O3, B5) | closes the doctrine budget: pool 2 + 8 = 10 (canon max) |
| `coh.eq.add` / `coh.daily.add` | +10 / +0.05 | untended equilibrium 65; 70 funded (IP ≥ 100) |
| `coh.leak.mult` / `coh.defect.mult` | ×0.6 / ×0.5 | leak and defection channels both halved-ish |
| `coh.reckoning.add` / `coh.overstretch.mult` | +5 / ×0.5 | Reckoning C_eq 60+ ; full bench −0.10/day |
| `defect.duration.add` / `defect.exposure.add` | −10 d / −1.0 | defections: 20 d, +1.0 Exposure base |
| `expose.exposure.mult` product | **×0.578** global; ×0.434 in docket regions | a canon +5 exposé → +2.89 / +2.17 pre-region/phase |
| `expose.delay.add` | +10 d (Influence ≥ 50) | the Docket; 15 d in Norvela |
| Aletheia firewall | −12 once (−16 with The Paper Fortress) | ≈ 60–80 days of Reckoning-era passive tick |
| `op.fail.exposure.add` | −0.5 (−1.0 with synergy) | stacks with INT-A4 toward the +1.0 floor |
| `op.success.add` | Leverage Dossier +8 | the tree's only op key |
| `grip.add` | +2 global; +8 total in Controlled regions | with Economy/Infrastructure stacks toward K_grip clamp 0.4 |
| `res.growth.mult` | ×0.92 (Influence ≥ 40) | ×0.88 Norvela |
| `stab.daily.add` / `intel.daily.add` | +0.04 / −0.02 in Dominated+ | Velgrad from Influence ≥ 40 |
| `windfall.autocollect` | {4 d, 90%, Controlled} ({3 d, 95%} with Twin Ledgers) | ECO-T06 binding fulfilled |
| Heat net | **+1** (−1 L1, +2 B5) | near-quiet; the files are the risk, not the wattage |
| `event.weight.mult:expose` | ×1.08 in Dominated+ regions | B4's trade-off — Media/L-branch are the counterweights |

**Trigger:** continuous; firewall and defection clauses at their events. **UI surface:** Cohesion meter itemization; Docket panel; Operations tab bench (2 tokens from this tree). **Interactions:** the whole table routes through `03` §6.3 and §6.1; the audit note for `16-balancing.md`: this tree adds **zero** IP income and **zero** growth keys — its value is denominated entirely in prevented losses (leaks, defections, exposés, the firewall), which the ECO-T12 ledger never sees. Price that against Exposure-days, not IP.

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — The Quiet Payroll (Cohesion floor).** O1 (10) + O2 (12) → O4 (21). Total **43 IP**, complete ≈ Day 220 (10 Aster 2041). Equilibrium 59 with a +0.05/day push and leaks at ×0.6 — enough to run four concurrent ops indefinitely without ever seeing the <40 leak line. Mandatory core for The Dynasty (size-decay) and The Collective (fragile Cohesion); on Mythic, buy O4 before any T3 anywhere — the permanent −0.10 decay is the difficulty's quietest killer.

**Build 2 — The Injunction Mill (Exposure lawfare).** L1 (10) + O1 (10) → L2 (18) → L3 (30). Total **68 IP**, complete ≈ Day 350 (20 Ender 2041). Exposés at ×0.7225 globally, docketed 10 days and ×0.6375 total in your Influence ≥ 50 holdings, with a 58-base Dossier to remove the journalists who file them. This is the anti-`press-freedom` kit: Arlenne, Norvela, Kestrel Isles, and Maruwai all print less than they discover. Discipline required: during the late Quiet Phase, consider letting small exposés land undocketed rather than delaying them into the Meridian ×1.25 window.

**Build 3 — The Deep Ministry (hold-the-map engine).** B1 (8) + B2 (12) → B3 (18) → B4 (28) → B5 (55). Total **121 IP**, complete ≈ Day 550 (10 Helion 2042). Grip +2 global and +6 in Controlled regions, +0.04 Stability/day across the Dominated+ map, Resistance organizing at ×0.92 behind your lines, Windfalls self-collecting, and the 10th Operative. The Mandate of Silence build (canon §5.4): it exists to make 365 consecutive Controlled days boring. Watch the B4 trade-off — ×1.08 exposé weight across your empire wants L1 already owned.

**Capstone timing.** L4 (60) is the single most important pre-Reckoning purchase in the catalog for a run that expects to touch Exposure 80: bought before the threshold, the firewall converts the Commission's arrival from a death spiral into a −12 (or −16) reset that also silences the passive tick until 78 is re-crossed — worth ≈ 60–80 days of endgame clock. X1 (124) lands ≈ Day 950–1100 and retires the two structural risks no other tree touches: overstretch (halved) and defection math (halved again, on top of O5). A full-catalog audit for `16-balancing.md`: Intelligence's five-slot bench at ~5 concurrent ops costs −0.10 Cohesion/day and +10 HeatBase; with X1 that Cohesion bill is −0.05 against a +0.05 Loyalty Rents credit — **net zero**. The tree keeps its trees' promises.

**Pairing note.** Administration is the designated payer of other trees' bills: Intelligence's tempo (`upgrades/intelligence.md` §7 names this tree), Economy's Mirror Banks −3 equilibrium, Media's late-game exposé traffic. The intended survival core for Brutal/Mythic is Build 1 + Economy's Shell branch by Day 500, with L4 banked before Exposure 75. Norvela deserves a line of its own: under NOR-BONUS every region-evaluated number on this page runs ×1.5 there — a Dominated Norvela with B2/B4/L2 is the best-administered region in Orbis, and its Glass Charter Heat −5% besides.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| ADM-T00 | Roster, costs, prereqs |
| ADM-B1..B5, ADM-L1..L4, ADM-O1..O5, ADM-X1 | Per-node effect blocks (15) |
| ADM-T18 | Norvela amplification worked examples |
| ADM-T20 | Regional riders |
| ADM-T21 | Hidden synergies |
| ADM-T22 | Whole-tree aggregates & audit |
