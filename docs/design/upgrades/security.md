# Upgrades — The SECURITY Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Security** Doctrine tree (canon §3.4: "private forces, policing capture, protection rackets") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the Doctrine-side keys for **holding ground**: `grip.add` at scale, `inf.erosion.mult`, `res.decay.add`, and the dispersal half of the Resistance model (Culture owns prevention; this tree owns what happens after a cell already exists).
> **Consumes:** modifier stack and registry (`03-simulation.md` §3), Resistance model (`03` §4.2, SIM-T05/T07/T08), Flashpoint machinery (`03` §9.2, SIM-T25), Operation resolution (`03` §7, SIM-T20/T21/T22), Operative pool (`03` §7.1) and the **Operative capacity budget** (`upgrades/intelligence.md`: Intelligence +3 / **Security +3** / Administration +2), cost bands and tier gates (canon §6; `04-influence-economy.md` ECO-T07/T08/T09/T10), Operation EV reference (`04` ECO-T17), regional bonuses ASH-, KWA-, DRA-, PAT-, VEL-, TSI-BONUS and ATLAS-TAGS (`02-world-atlas.md`), conditional doctrine rider rule and hidden synergy system (`upgrades/economy.md`), prevention keys `res.spawn.mult` / `res.tier.threshold.add` (`upgrades/culture.md`), cross-tree-edge rule (`upgrades/media.md`).
> **Feeds:** `16-balancing.md` (all TUNING tables and the income-ledger extension), `06-resistance.md` (dispersal, threshold, and Cordon hooks; the `crackdown` node-tag membership for RES-T02), `10-ui-screens.md` (Doctrines tab; slot tokens; Cordon badge), `13-meta.md` (achievement hooks on synergy names), `upgrades/intelligence.md` (The Informant State, cross-listed), `upgrades/administration.md` (Operative budget completion, binding).
>
> The organization does not argue with a crowd. It owns the square, the permit office, the vans, and the insurance policy on the shop windows.

> New Canon: The Security tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **478 IP** — the figure carried in `upgrades/intelligence.md`'s catalog audit (4,613 IP total; final matrix `16-balancing.md` BAL-T18a), a permitted variance from ECO-T07's default ladder inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier **in this tree**; the T5 capstone requires **both** T4 nodes. Per `upgrades/media.md`, a cross-TREE prereq edge (SEC-R2's OR-parent in Economy) satisfies a drawn edge, never a tier gate.

> New Canon: **The hydra principle (design rule, binding on this tree and on `16-balancing.md`).** Every Security effect that suppresses Resistance in T3+ nodes must carry a priced cost in **Public Confidence** and/or **Exposure risk**. The math already closes the loop: `pc.daily.add` penalties lower PC, low PC feeds U_occ (`03` §4.2.1) and the SIM-T08 occupied spawn term (I ≥ 40 ∧ PC < 50, +0.06) — cut one head and, unless Media or Culture repairs the trust, two grow back. This tree sells the sword, not the absolution.

> New Canon: **Operative capacity (restated from `upgrades/intelligence.md`, which owns the budget).** Security writes `operative.cap.add` exactly three times: **SEC-F3 (T2), SEC-P5 (T3), SEC-F5 (T4)** — +3 total. With Intelligence's +3 and Administration's +2 the doctrine budget reaches the canon hard max of 10.

> New Canon: New registry keys added to the `03` §3.3 registry: **`op.payload.mult:<opType>`** (×; scales the numeric magnitudes of that Operation's SIM-T22 **success** payload — one-time deltas and rider values — before the crit ×1.5; for Counter-Sweep it scales the reduction term, i.e. `R' = max(0, R − m × (0.25 × R + 5))`; it composes multiplicatively with the payload-side bonuses of ATLAS-TAGS `surveillance-state` (+25%) and KES-BONUS state B) and **`flashpoint.max.escalations.add`** (count; adds to SIM-T25's max-escalations 3 for scoped Flashpoints, evaluated at spawn, result clamped to ≥ 1).

> New Canon: **The `crackdown` node tag (membership owned here; consumed by `06-resistance.md` RES-T02; binding on `16-balancing.md` §13 catalog rules).** Exactly four Security nodes carry the tag — the ones whose machinery a crowd can see: **SEC-P3 Files on Organizers, SEC-P4 Assembly Permits, SEC-P6 Bureau of Public Calm, SEC-F5 The Quiet Legion** (membership table SEC-T23, §2.1). A tagged node is *active* once purchased (§1.2 — permanent, no respec). While ≥ 1 tagged node is active, every region with Public Confidence < 40 takes RES-T02's `res.spawn.add +0.02` (06 owns the row and the key; the surcharge is boolean — owning more tagged nodes does not stack it). `16-balancing.md` must record this node tag in §13's catalog rules beside the Backlash-tags row. This is the hydra principle reaching the spawn roll: the tree's own PC taxes are what push regions under 40.

> New Canon: **Security doctrine income.** SEC-R2's `ip.monthly.add` is hard-capped at **+3 IP/month**. The catalog-wide doctrine income ceiling rises from Economy's 9 (ECN-T22) to **12 IP/month**; expected Security contribution ~30–55 IP per reference run. `16-balancing.md` must fold this into the ECO-T12 lifetime ledger: harvest ceiling moves ≤ 2,090, median ≈ 1,810 — inside canon's 1,200–2,000 band.

> New Canon: **Garrison Compact composition rule (binding on `02-world-atlas.md` implementation).** ASH-BONUS's "Security Doctrine node effects ×1.5 in Ashkara" applies to this tree's modifiers as they resolve **in Ashkara**: ADD values ×1.5 (`res.decay.add +0.02` → +0.03); MULT values move 1.5× their distance from ×1.00 (`inf.erosion.mult ×0.80` → ×0.70; `res.growth.mult ×1.08` → ×1.12). Org-scalar keys (`operative.cap.add`, `heat.add`, global `grip.add`, `ip.monthly.add`, `windfall.ip.mult`) are exempt. The rule is not curated: **hydra trade-offs amplify too** (SEC-P6's −0.04 PC runs −0.06 in Ashkara).

> New Canon: This tree uses the **conditional doctrine rider** rule defined in `upgrades/economy.md` (region-state-scoped modifiers re-evaluated daily at tick step 8b, zero RNG).

---

## 1. Tree identity

- **Strategic role:** the **Grip tree**. Intelligence sharpens the tools; Security holds what the tools take (`upgrades/intelligence.md` §8). It is the catalog's largest writer of `grip.add` and `inf.erosion.mult`, the only tree that disperses *formed* Resistance at scale (`res.decay.add` in four bands — Culture explicitly leaves formed Fronts to this tree), the owner of Counter-Sweep's cost/duration/payload columns (Intelligence owns most of the P side), and the second of three trees that buy Operatives. Where Culture prevents the crowd, Security removes it.
- **What it does NOT do:** no `inf.growth.*` keys of any kind — Security holds ground, it never takes it; no Exposure scrubbing (`exposure.daily.add` is Economy's Shell branch, `exposure.gain.mult` is Intelligence's); no `intel.daily.add` drains (Intelligence/Technology/Infrastructure); no election machinery (Media/Diplomacy); no route or chokepoint keys (Infrastructure); no positive `pc.daily.add` anywhere — this tree only ever *subtracts* Public Confidence, by design (the hydra principle).
- **Counters (what beats this tree):** `civic-protest` regions (+20% Resistance growth) multiply against the R3 hydra surcharge; `press-freedom` regions turn P6's crackdown coverage (`event.weight.mult:expose ×1.15`) into real Exposure; the PC taxes feed U_occ exactly where Influence is highest; the four `crackdown`-tagged nodes (§2.1) hand RES-T02 a +0.02 spawn surcharge in any region those taxes drive below PC 40; and nothing here touches The Meridian Files ratchet or Commission Aletheia's tick — Security wins the street and loses the newspaper unless Media/Economy pay the press bill.
- **Built-in tension:** order is rented from the people it is imposed on. The full-tree Dominated-region profile runs Resistance decay +0.12/day against a standing −0.09/day Public Confidence tax — arithmetic that only stays solvent while something else (Media's `pc.daily.add`, Culture's Anthem, plain Stability) refills the trust this tree spends.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **F — Private Forces** | contractors, garrisons, deniable muscle | erosion armor, Counter-Sweep mastery, Operative capacity |
| **P — Police Capture** | precincts, permits, interior ministries | Resistance decay/spawn/threshold suppression, Flashpoint control |
| **R — Protection Economy** | rackets, tribute, insurance-shaped taxation | held-territory income, Stability, the loudest hydra costs |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:security:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7); hover cards show exact registry writes and, for conditional riders, the current qualifying regions; Operative-granting chips carry the slot-token glyph (precedent: `upgrades/intelligence.md` §1.2); hydra trade-offs render in crimson; Ashkara's ×1.5 amplification shows as a crossed-rifles suffix on every affected line. **Interactions:** modifier stack (`03` §3), Resistance ticks (`03` §4.2), erosion/K_grip (`03` §4.1/§6.4), Operative pool (`03` §7.1), Flashpoints (`03` §9.2).

---

## 2. Roster

TUNING: **SEC-T00 — Security tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys |
|---|---|---|---|---|---|---|---|
| SEC-F2 | Deniable Rosters | `deniable-rosters` | Private Forces | T1 | 10 | — | `op.cost.mult:Counter-Sweep`, `op.duration.mult:Counter-Sweep` |
| SEC-P2 | Liaison Desks | `liaison-desks` | Police Capture | T1 | 10 | — | `res.growth.mult`, `op.cost.mult` (security-heavy scope) |
| SEC-R1 | Protection Rounds | `protection-rounds` | Protection Economy | T1 | 10 | — | `windfall.ip.mult`, `stab.daily.add` |
| SEC-F1 | Retainer Garrisons | `retainer-garrisons` | Private Forces | T1 | 12 | — | `grip.add` |
| SEC-P1 | Precinct Ledgers | `precinct-ledgers` | Police Capture | T1 | 12 | — | `res.decay.add` |
| SEC-P3 | Files on Organizers | `files-on-organizers` | Police Capture | T2 | 15 | P1 **or** P2 | `op.payload.mult:Counter-Sweep` |
| SEC-F3 | Contract Cadres | `contract-cadres` | Private Forces | T2 | 18 | F1 **or** F2 | `operative.cap.add` **(+1 Operative)**, `op.success.add:Counter-Sweep` |
| SEC-P4 | Assembly Permits | `assembly-permits` | Police Capture | T2 | 21 | P1 **or** R1 | `res.tier.threshold.add`, `flashpoint.clock.add` |
| SEC-R2 | The Tribute Network | `the-tribute-network` | Protection Economy | T2 | 24 | R1 **or** ECN-A1 (cross-tree) | `ip.monthly.add`, `heat.add` |
| SEC-P5 | The Informant Rolls | `the-informant-rolls` | Police Capture | T3 | 30 | P3 **or** P4 | `operative.cap.add` **(+1 Operative)**, `res.spawn.mult` |
| SEC-F4 | Praetorian Terms | `praetorian-terms` | Private Forces | T3 | 34 | F3 | `inf.erosion.mult`, `res.decay.add`, `pc.daily.add` |
| SEC-R3 | Insurance Against Everything | `insurance-against-everything` | Protection Economy | T3 | 36 | R2 | `econ.monthly.add`, `inf.erosion.mult`, `res.growth.mult` |
| SEC-F5 | The Quiet Legion | `the-quiet-legion` | Private Forces | T4 | 55 | F4 | `operative.cap.add` **(+1 Operative)**, `inf.erosion.mult`, `res.decay.add`, `heat.add` |
| SEC-P6 | Bureau of Public Calm | `bureau-of-public-calm` | Police Capture | T4 | 66 | P5 | `stab.daily.add`, `res.decay.add`, `res.growth.mult`, `pc.daily.add`, `event.weight.mult:expose` |
| SEC-X1 | The Velvet Cordon | `the-velvet-cordon` | capstone | T5 | 125 | F5 **and** P6 | `grip.add`, `res.decay.add`, `flashpoint.max.escalations.add`, `heat.add` |

Tier subtotals: T1 = 54 (10+10+10+12+12) · T2 = 78 (15+18+21+24) · T3 = 100 (30+34+36) · T4 = 121 (55+66) · T5 = 125 · **Tree total = 478 IP** (canon envelope 420–480 ✓; matches the catalog figure declared in `upgrades/intelligence.md` ✓; every cost inside its canon band ✓). Operative grants: **SEC-F3 (T2), SEC-P5 (T3), SEC-F5 (T4)** — one per tier, exactly as the shared budget requires.

### 2.1 Node tags

TUNING: **SEC-T23 — `crackdown` node-tag membership (header New Canon; consumed by `06-resistance.md` RES-T02)**

| ID | Node | Tier | Why it reads as a crackdown |
|---|---|---|---|
| SEC-P3 | Files on Organizers | T2 | the card index becomes visible the day it is used |
| SEC-P4 | Assembly Permits | T2 | denied marches — the permit office is the crowd's first locked door |
| SEC-P6 | Bureau of Public Calm | T4 | enforced calm; the charter says festivals, the streets say otherwise |
| SEC-F5 | The Quiet Legion | T4 | standing muscle with no anthem — payday is visible from the sidewalk |

**Trigger:** ≥ 1 tagged node owned (active = owned; purchases permanent per §1.2), evaluated per region against Public Confidence < 40. **Effect:** none written by this tree — `06-resistance.md` RES-T02 writes `res.spawn.add +0.02` (region scope, "while condition holds"); boolean, not per-node; the surcharge is 06's write, not a Security node effect, so the Garrison Compact does **not** amplify it in Ashkara. **UI surface:** tagged chips carry a small baton glyph; hover cards read "counts as crackdown (RES-T02)"; the Region panel "unrest drivers" list (06 §2.2) itemizes the source where it applies. **Interactions:** SIM-T08 weekly spawn roll via 06's `res.spawn.add` (pre-difficulty P clamp 0.30); the hydra tax (§7 — F4+R3+P6's −0.09 PC/day in Dominated+ is the engine most likely to push PC under 40); Media/Culture PC repair as counterplay (§8); `16-balancing.md` §13 catalog rules (recorded beside the Backlash-tags row).

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent. `ECN-A1` is a cross-TREE parent (Economy: Brass-Plate Registries) — it satisfies the edge, never the gate.

```
T5                            +----------------------------------------+
                              |  X1  THE VELVET CORDON            125  |
                              +-------------------+--------------------+
                              requires BOTH:     F5  and  P6
                                   |                          |
T4      +--------------------------+----+   +-----------------+-------------+
        | F5 THE QUIET LEGION       55  |   | P6 BUREAU OF PUBLIC CALM  66  |
        +--------------------------+----+   +-----------------+-------------+
                      |                                       |
T3  +-----------------+------+  +--------------------+  +-----+----------------+
    | F4 PRAETORIAN         |  | R3 INSURANCE       |  | P5 THE INFORMANT     |
    |    TERMS           34 |  |    AGAINST         |  |    ROLLS          30 |
    +-----------------+------+  |    EVERYTHING   36 |  +--+---------------+--+
                      |         +---------+----------+ or> /               \ <or
T2  +-----------------+------+  +---------+----------+  +-+------------+  +-+--------------+
    | F3 CONTRACT CADRES  18 |  | R2 THE TRIBUTE     |  | P3 FILES ON  |  | P4 ASSEMBLY    |
    +--+---------------+-----+  |    NETWORK      24 |  |    ORGANIZERS|  |    PERMITS  21 |
  or> /                 \ <or   +--+--------------+--+  |           15 |  +--+----------+--+
     /                   \    or> /                \    +-+----------+-+ or> /           \ <or
T1 +-+-----------+  +-----+----+ +-+------------+  [ECN-A1  /          \    /             \
   | F1 RETAINER |  | F2 DENI- | | R1 PROTECTION|   BRASS- +-+--------+-+  +--+---------+  |
   |    GARRISONS|  |    ABLE  | |    ROUNDS  10|   PLATE  | P1 PRE-    |  | P2 LIAISON |  |
   |          12 |  |  ROSTERS | +------+-------+   REGIS- |    CINCT   |  |    DESKS   |  |
   +-------------+  |       10 |        |           TRIES, |    LEDGERS |  |         10 |  |
                    +----------+        |           cross- |         12 |  +------------+  |
                                        |           tree]  +------------+                  |
                                        +--------------------------------------------------+
                                        (R1 is also an or-parent of P4: permits are fees first)
```

Reading: F-branch is a chain above T1 (F3 from either Private Forces T1); P3 opens from either Police T1; **P4 opens from Precinct Ledgers or Protection Rounds** (the cross-branch edge — the permit office began as a fee window); P5 from either Police T2; R2 opens from Protection Rounds **or** Economy's Brass-Plate Registries (tribute launders through brass plates); R3 requires R2. The capstone forces a Private Forces + Police Capture double-deep — the Protection Economy is the tree's independent wing, done at T3.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any; hydra trade-offs are marked) → **Regional rider** (where applicable) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated. Every value below is the pre-Ashkara figure; the Garrison Compact composition rule (header) amplifies the marked keys ×1.5 there.

### Branch F — Private Forces

#### SEC-F1 — Retainer Garrisons — T1 · 12 IP · prereq: none

Forty facility-security firms with interchangeable staff and one font on every invoice. What the buildings contain matters less than who stands in the doorway.

TUNING: SEC-F1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `grip.add +4` (global; Grip 30 → 34, K_grip = 1 − 4×0.008 = **0.968** — erosion everywhere ×0.968) |
| Trade-off | — |
| UI surface | Grip bar hover itemizes `doctrine:security:retainer-garrisons +4` |
| Interactions | Influence erosion (`03` §4.1/§6.4); stacks additively with ECN-B2 (+3), ECN-C4 (+4 in Economy < 50 regions), and Infrastructure's +11 (`upgrades/infrastructure.md` INF-T22); softens Unrest-era losses, though the Stability < 20 surcharge itself is untouched (SIM-T05) |

#### SEC-F2 — Deniable Rosters — T1 · 10 IP · prereq: none

Every man on the payroll resigned yesterday from a company that dissolves tomorrow. The severance is generous and continuous.

TUNING: SEC-F2
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `op.cost.mult ×0.75` scope `opType:Counter-Sweep` (base 12 → **9 IP**); `op.duration.mult ×0.90` scope `opType:Counter-Sweep` (base 10 → **9 d**) |
| Trade-off | — |
| UI surface | Counter-Sweep launcher shows struck-through cost and duration |
| Interactions | Ops economy (`04` ECO-T17 — Counter-Sweep's 0.76 R-pts/IP at R=30 improves ~33% on the cost leg); TSI-BONUS Dominated reward (Counter-Sweep −25% everywhere) multiplies: 12 × 0.75 × 0.75 = 6.75 → **7 IP**; the ECO-T10 repeat surcharge applies before mults; success computed at completion (`03` §7.2) — a 9-day clock is a real risk cut; stacks with INT-A2's global ×0.90 (10 × 0.81 = 8.1 → **8 d**) |

#### SEC-F3 — Contract Cadres — T2 · 18 IP · prereq: F1 or F2

Twelve reliable crews, invoiced as landscaping. They plant nothing.

TUNING: SEC-F3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Drazna rider per staged op |
| Effect | `operative.cap.add +1` — the tree's **T2 Operative** (Security's first of three; with Intelligence's INT-A1 owned this is the 4th slot); `op.success.add +5` scope `opType:Counter-Sweep` (base 65% → 70%; 78 with INT-C2; **81** adding INT-A5, per `upgrades/intelligence.md` INT-C2) |
| Regional rider | **Drazna**: ops staged from Drazna (DRA-BONUS Gray Corridor, −10 pp risk) normally add +1 Corridor Load each; while this node is owned, staged **Counter-Sweeps** add **0 Corridor Load** — the cadres carry their own cover |
| Trade-off | — |
| UI surface | New slot token on Org sheet → Operations tab, tooltip "Contract Cadre"; Counter-Sweep launcher shows modified P; Drazna staging toggle shows "Load: 0" for Counter-Sweeps |
| Interactions | Operative pool (`03` §7.1); op tempo vs Cohesion overstretch (−0.02/day per active op, `03` §6.3) and Heat (+2 HeatBase per active op, `03` §6.4); DRA-BONUS Corridor Load and Intelligence Activity (`02`); Counter-Sweep target validity (Resistance ≥ 10, SIM-T20) |

> New Canon: The Drazna staging exemption above (doctrine-conditioned Corridor Load waiver, Counter-Sweep only) is binding on `02-world-atlas.md`'s DRA-BONUS implementation.

#### SEC-F4 — Praetorian Terms — T3 · 34 IP · prereq: F3

The garrison contract renews automatically unless both parties object in writing. One party is you; the other signs what its security advisor drafts.

TUNING: SEC-F4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b); Kwahari rider continuous while owned |
| Effect | In every region with Influence ≥ 60 (Dominated+): `inf.erosion.mult ×0.80` and `res.decay.add +0.03` |
| Regional rider | **Kwahari**: each KWA-BONUS Concession stack additionally grants `grip.add +1` scope region:Kwahari (max +5 at 5 stacks) — the concessions hire their own garrisons |
| Trade-off | **Hydra**: the same Dominated+ regions take `pc.daily.add −0.03` (PC equilibrium −0.6, SIM-T12 convergence 0.05) — checkpoints teach citizens exactly what the *official* institutions cannot do |
| UI surface | Region panel modifier list in qualifying regions; Kwahari Concession pips show a small shield suffix; the PC penalty renders crimson |
| Interactions | Influence erosion (`03` §4.1 — the Front ×2 doubling at R ≥ 60 multiplies after this, SIM-T05); U_occ (`03` §4.2.1 — the PC tax feeds the occupied term where Influence is already ≥ 60: the hydra principle in one row); KWA-BONUS (`02`); in Ashkara the Garrison Compact turns this into ×0.70 erosion / +0.045 decay / **−0.045 PC** |

#### SEC-F5 — The Quiet Legion — T4 · 55 IP · prereq: F4

No barracks, no parade, no anthem. Payday is the only muster, and it has never once been missed.

TUNING: SEC-F5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `operative.cap.add +1` — the tree's **T4 Operative** (with Intelligence's three grants and Administration's two, the doctrine budget completes at the canon hard max of 10); `inf.erosion.mult ×0.90` (global — with F4, Dominated+ regions run ×0.72); `res.decay.add +0.02` (global, all 24 regions) |
| Trade-off | `heat.add +3` — armies do not exist on paper without a great deal of paper |
| Tag | `crackdown` (SEC-T23, §2.1) — while owned, regions with PC < 40 take RES-T02's `res.spawn.add +0.02` (`06-resistance.md`) |
| UI surface | New slot token ("Legion Adjutant"); Grip/Heat bar hovers itemize; Region panel dR/day breakdown gains a global decay line |
| Interactions | Operative pool (`03` §7.1); erosion stack (`03` §4.1 — full-tree Dominated+ product ×0.648 before K_grip); Heat → Exposure (`03` §6.4, +3 Heat = +0.012%/day); Cohesion overstretch is the tax on actually using the bench (`03` §6.3) |

### Branch P — Police Capture

#### SEC-P1 — Precinct Ledgers — T1 · 12 IP · prereq: none

Every station house keeps two sets of books. You are the audience for the honest set.

TUNING: SEC-P1
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `res.decay.add +0.02` in every region with Influence ≥ 25 (Entrenched+) — SIM-T07 base decay 0.05 → 0.07 there (+40%) |
| Trade-off | — |
| Hidden | HIDDEN: participates in **Dogs That Do Not Bark** (§6) with any 2 Technology nodes |
| UI surface | Region panel dR/day breakdown itemizes the source in qualifying regions |
| Interactions | Resistance decay (`03` §4.2.1 — stacks additively with TEC-S1's +0.02 in the same band, `upgrades/technology.md`); Counter-Sweep target validity (Resistance ≥ 10, SIM-T20 — faster decay retires targets before they cost an Operative); Ashkara runs +0.03 (Garrison Compact) |

#### SEC-P2 — Liaison Desks — T1 · 10 IP · prereq: none

The interior ministries of three security states accept your liaison officers as colleagues. Professional courtesy is the cheapest cover ever printed.

TUNING: SEC-P2
| Field | Value |
|---|---|
| Trigger | Purchase; region-scoped riders to the three `security-heavy` regions (Velgrad, Ashkara, Tsingara) |
| Effect | In `security-heavy` regions: `res.growth.mult ×0.90` and `op.cost.mult ×0.85` (all 8 Operation types launched there) |
| Trade-off | — |
| UI surface | Rider chips on the three Region panels; ops launcher itemizes the −15% when targeting them |
| Interactions | ATLAS-TAGS `security-heavy` (`02` — the tag's +5 organization thresholds make these the tree's home turf); Resistance growth (`03` §4.2); op costs (`04` §5.2 — Velgrad Leverage Dossier: 35 × 0.67 (VEL-BONUS) × 0.85 = 19.9 → **20 IP**); in Ashkara the Garrison Compact deepens the growth rider to ×0.85 |

#### SEC-P3 — Files on Organizers — T2 · 15 IP · prereq: P1 or P2

The card index lists everyone who has ever held the megaphone. Megaphones are easier to trace than convictions.

TUNING: SEC-P3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); applies at each Counter-Sweep resolution |
| Effect | `op.payload.mult:Counter-Sweep ×1.20` (new key, header New Canon) — the SIM-T22 reduction `min(R, 0.25×R+5)` scales ×1.20: `R' = max(0, R − 1.20 × (0.25×R + 5))`; at R 40 the cut deepens 15 → **18**; at R 63 (a Front), 20.75 → **24.9**, landing 38.1 — below the 55 dissolve line and one sweep from Cell |
| Trade-off | — |
| Tag | `crackdown` (SEC-T23, §2.1) — while owned, regions with PC < 40 take RES-T02's `res.spawn.add +0.02` (`06-resistance.md`) |
| UI surface | Counter-Sweep launcher shows the projected post-op R with the multiplier itemized |
| Interactions | Operation payloads (`03` SIM-T22 — the crit ×1.5 applies after: a crit sweep at R 40 removes 27); composes multiplicatively with `surveillance-state` +25% and KES-BONUS state B (`02`) on the payload side while F3/INT-C2 work the P side — the two sides multiply (`upgrades/intelligence.md` INT-C2); tier hysteresis (`03` §4.2.1) |

#### SEC-P4 — Assembly Permits — T2 · 21 IP · prereq: P1 or R1

Marches are legal, licensed, and routed past nothing important. The form takes ninety days to process and one telephone call to lose.

TUNING: SEC-P4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation |
| Effect | `res.tier.threshold.add +4` in every region with Influence ≥ 40 (key and both-directions rule per `upgrades/culture.md` CUL-C5: organization at 24/44/64, dissolution below 19/39/59); `flashpoint.clock.add +3` scope tier-up-source Flashpoints (Standard escalation clock 10 → **13 d**) |
| Trade-off | — |
| Tag | `crackdown` (SEC-T23, §2.1) — while owned, regions with PC < 40 take RES-T02's `res.spawn.add +0.02` (`06-resistance.md`) |
| UI surface | Region panel tier badge shows shifted thresholds; tier-up Flashpoint hover shows the stretched clock with the doctrine source |
| Interactions | SIM-T07 hysteresis (`03` §4.2.1 — stacks additively with CUL-C5's +3 and `security-heavy`'s +5: a held Velgrad organizes at 32/52/72); Flashpoint escalation (`03` §9.2, SIM-T25 — complementary scope to MED-C4's exposé +3 and TEC-X1's all-source +3); ECO-T03 "resolved before escalation" Windfalls get 3 extra days of window |

#### SEC-P5 — The Informant Rolls — T3 · 30 IP · prereq: P3 or P4

One citizen in two hundred files a small report each month, paid in parking absolutions. None of them has ever met another.

TUNING: SEC-P5
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); spawn multiplier consumed at each weekly planning pass |
| Effect | `operative.cap.add +1` — the tree's **T3 Operative**; `res.spawn.mult ×0.85` (global — multiplies every SIM-T08 weekly spawn probability after `K_diff.resSpawn`; key per `upgrades/culture.md`) |
| Trade-off | — |
| Hidden | HIDDEN: the pair completing at SEC-P6 arms **The Informant State** (§6, cross-listed from `upgrades/intelligence.md`) |
| UI surface | New slot token ("Informant Handler"); the CUL-C4 murmur chip (if owned) itemizes the ×0.85 |
| Interactions | Weekly resistance planning (`03` §4.2.3 — a 0.08 spawn roll becomes 0.068); Brutal/Mythic's weakest-region +0.04 is added before this multiplier (SIM-T08 precedent per `upgrades/culture.md`); multiplies with CUL-C4 ×0.90 and CUL-X1 ×0.80 to ×0.612, and with The Informant State to **×0.52**; Operative pool (`03` §7.1) |

#### SEC-P6 — Bureau of Public Calm — T4 · 66 IP · prereq: P5

Its published charter mentions traffic, festivals, and weather. Its budget mentions nothing at all.

TUNING: SEC-P6
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; expose-weight and growth multipliers global, continuous |
| Effect | In every region with Influence ≥ 40: `stab.daily.add +0.05` (equilibrium Stability ≈ +1.0) and `res.decay.add +0.03`; global: `res.growth.mult ×0.92` |
| Trade-off | **Hydra**: `pc.daily.add −0.04` in the same Influence ≥ 40 regions (the calm is enforced, and citizens can tell) and `event.weight.mult:expose ×1.15` (global — crackdown stories write themselves) |
| Tag | `crackdown` (SEC-T23, §2.1) — while owned, regions with PC < 40 take RES-T02's `res.spawn.add +0.02` (`06-resistance.md`); note the node's own PC tax digs toward that line |
| Hidden | HIDDEN: with INT-C5 arms **The Informant State** (§6) |
| UI surface | Region panel modifier list ("Bureau of Public Calm: +0.05 Stab, +0.03 R-decay, −0.04 PC"); Reckoning tab expose-weight line shows the ×1.15 in crimson |
| Interactions | Stability (`03` §4.3) and the Mandate of Silence clock (canon §5.4); U_occ and the SIM-T08 occupied spawn term (`03` §4.2 — the PC tax arms both unless repaired: the tree's signature bill); 08 event weighting (composes multiplicatively with MED-A3 ×0.70 and MED-X1 ×0.85 → net 0.684 where all owned); `security-heavy` PC cap 70 makes the tax cheaper there (`02` ATLAS-TAGS); The Informant State (`upgrades/intelligence.md` INT-T21) |

### Branch R — Protection Economy

#### SEC-R1 — Protection Rounds — T1 · 10 IP · prereq: none

Nothing has ever happened to a shop that pays on the first of the month. The receipts say "consulting."

TUNING: SEC-R1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); Stability rider conditional, daily re-evaluation |
| Effect | `windfall.ip.mult ×1.05` (global); `stab.daily.add +0.02` in every region with Influence ≥ 25 — the racket polices its own streets |
| Trade-off | — |
| UI surface | Windfall bubble tooltips show the adjusted payout; Region panel Stability trend itemizes the source |
| Interactions | Windfall credit pipeline (`04` §1.1 — multiplies with ECN-A3 ×1.15, ECN-X1 ×1.20, and the Syndicate's ×1.20); Stability (`03` §4.3 — stacks additively with INF-E2's +0.02 in the same band); S_eq feeds P_eq (`03` §4.4), quietly refunding a sliver of the tree's own hydra tax |

#### SEC-R2 — The Tribute Network — T2 · 24 IP · prereq: R1 or ECN-A1 (cross-tree)

The monthly envelope arrives by seven routes, none of which exist. Nobody has ever been late twice.

TUNING: SEC-R2
| Field | Value |
|---|---|
| Trigger | Monthly gate (tick step 10), while owned |
| Effect | `ip.monthly.add + floor(count(regions with Influence ≥ 60) ÷ 3)`, hard cap **+3/month** (credited via the `04` §1.1 pipeline; 9 Dominated+ regions → +3; income-budget New Canon in header) |
| Trade-off | `heat.add +2` — tribute keeps a rhythm, and auditors can dance |
| UI surface | Monthly `+N` flyup from the Org sheet; Doctrines tab shows "tribute +N/month"; Heat bar hover |
| Interactions | IP economy (`04` §6 — the Cohesion IP ≥ 100 payroll bonus, `03` §6.3, gets easier to hold); anti-snowball posture (`04` §8.1 — the +3 cap is this tree's brake, mirroring ECN-B4's +4); Heat → Exposure (`03` §6.4); the cross-tree edge (ECN-A1 Brass-Plate Registries) exists because tribute launders through brass plates — it satisfies the drawn edge, not the tier gate |

#### SEC-R3 — Insurance Against Everything — T3 · 36 IP · prereq: R2

The premium covers fire, theft, and enthusiasm. Claims are settled shortly before the incident.

TUNING: SEC-R3
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Patagora rider follows the PAT-BONUS cycle |
| Effect | In every region with Influence ≥ 60 (Dominated+): `econ.monthly.add +1` and `inf.erosion.mult ×0.90` (full F-stack product ×0.648 there) |
| Regional rider | **Patagora**: during PAT-BONUS **Bust** windows (cycle days 181–330), the Patagora premium doubles — `econ.monthly.add +2` there instead of +1, but the hydra surcharge below runs ×1.12 instead of ×1.08 (insurance sells best, and stings worst, in a bust) |
| Trade-off | **Hydra**: the same Dominated+ regions take `pc.daily.add −0.02`; and in `civic-protest` regions among them, `res.growth.mult ×1.08` — shopkeepers radicalize when the premium rises |
| Hidden | HIDDEN: participates in **The Company Store** (§6) with ECN-B2 |
| UI surface | Region panel monthly delta rows; Patagora's cycle dial shows the doubled-premium chip in Bust; hydra lines render crimson |
| Interactions | Economy tick (`03` §4.6 — warning: pushing a Dominated Tier-4+ region past Economy 60 without reaching Controlled qualifies it for the wealthy-press drip, `03` §6.1); Influence erosion (`03` §4.1); `civic-protest` tag's +20% growth multiplies with the ×1.08 (net ×1.296 against you — do not buy this for Chandara holdings without Culture cover); PAT-BONUS (`02`) |

### Capstone

#### SEC-X1 — The Velvet Cordon — T5 · 125 IP · prereq: F5 and P6 (both T4s)

No wall, no watchtower, no decree; only the gentle fact that nothing disorderly finds room to stand. Visitors call it peace, and are not corrected.

TUNING: SEC-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent); Cordon rider conditional, daily re-evaluation; escalation cap applied at Flashpoint spawn |
| Effect | `grip.add +10` (global; tree Grip 30+14 = 44 → K_grip **0.888**); `res.decay.add +0.02` (global; tree global total +0.04); **the Cordon**: `flashpoint.max.escalations.add −2` in every region with Influence ≥ 60 (SIM-T25 max escalations 3 → **1** there, clamp ≥ 1, evaluated at spawn); `heat.add −3` (the cordon files no reports) |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here, and continue to accrue daily) |
| UI surface | Gold-rimmed capstone chip; Dominated+ regions gain a thin **Cordon badge** ring on the Region panel header; Flashpoint hovers there read "escalations: max 1 (Velvet Cordon)" |
| Interactions | Flashpoint machinery (`03` §9.2 — a tier-up Flashpoint inside the Cordon costs at most one +5 Resistance escalation instead of three; with SEC-P4 its single clock runs 13 d); Influence erosion (`03` §4.1 — combined full-tree Dominated+ erosion ≈ ×0.575 incl. K_grip, before the Front ×2); Heat (`03` §6.4 — pays down F5+R2's noise to a tree net of +2); Mandate of Silence (canon §5.4 — the Cordon is what "holding 80% of world population for 365 days" is made of) |

---

## 5. Regional modifiers (summary)

TUNING: **SEC-T20 — Security tree regional riders**

| Region / tag set | Node | Rider (exact) |
|---|---|---|
| **Drazna** | SEC-F3 | staged Counter-Sweeps from Drazna add **0 Corridor Load** (normally +1, DRA-BONUS) |
| **Kwahari** | SEC-F4 | each KWA-BONUS Concession stack grants `grip.add +1` region:Kwahari (max +5) |
| **Patagora** | SEC-R3 | Bust windows: `econ.monthly.add +2` (not +1); hydra growth surcharge ×1.12 (not ×1.08) |
| `security-heavy` set (Velgrad, Ashkara, Tsingara) | SEC-P2 | `res.growth.mult ×0.90` and `op.cost.mult ×0.85` in those regions |
| **Ashkara** (tree-wide) | all nodes | ASH-BONUS Garrison Compact ×1.5 per the composition rule (header New Canon) — bonuses **and** hydra costs amplify |

**Trigger:** as per each node; the Ashkara row is continuous while any Security node is owned. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; Ashkara lines carry the crossed-rifles suffix. **Interactions:** each rider binds this tree to a `02` regional bonus or tag (DRA-, KWA-, PAT-, ASH-BONUS; `security-heavy`) and through it to Operations staging, Grip, Economy cycles, or Resistance growth — the tree's mandate runs exactly through the world's garrison states and frontier economies.

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation. **The Informant State** is defined in `upgrades/intelligence.md` INT-T21 and cross-listed here — its Security half is SEC-P6.

TUNING: **SEC-T21 — Security hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **Dogs That Do Not Bark** | SEC-P1 Precinct Ledgers + any **2** Technology Doctrine nodes | additional `res.decay.add +0.01` in Influence ≥ 25 regions (P1 total +0.03) — the ledgers cross-reference the cameras |
| **The Company Store** | SEC-R3 Insurance Against Everything + ECN-B2 Procurement Capture | additional `stab.daily.add +0.03` in Influence ≥ 60 regions and `grip.add +2` (global) — the insurer and the procurer settle at the same counter |
| **The Informant State** (cross-listed) | INT-C5 The Whisper Index + SEC-P6 Bureau of Public Calm | additional `res.spawn.mult ×0.85` (global; product with SEC-P5 = ×0.7225) and the INT-C4 hidden-cell reveal threshold drops from Influence ≥ 60 to **≥ 40** — the precincts file to the Index now |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Interior ministry credits 'quiet year' to modernized records"), gold link line between chips, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Technology (node count only), Economy (`upgrades/economy.md`), and Intelligence (`upgrades/intelligence.md`); through them to Resistance decay (`03` §4.2.1), Stability (`03` §4.3), Grip (`03` §6.4), weekly spawn planning (`03` §4.2.3), and `06-resistance.md`'s reveal flag.

---

## 7. Aggregates & audit

TUNING: **SEC-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `operative.cap.add` | **+3** (F3, P5, F5) | pool 5 alone; 8 with Intelligence; 10 with Administration (canon max) |
| `grip.add` | +14 global (F1+X1); +16 w/ Company Store; up to +21 in Kwahari | K_grip 0.888 / 0.872 / 0.832 |
| `inf.erosion.mult` | ×0.90 global; **×0.648** in I ≥ 60 (F4×F5×R3) | with K_grip 0.888: effective ≈ ×0.575 Dominated+, before the Front ×2 (SIM-T05) |
| `res.decay.add` ladder | +0.04 global / +0.06 I≥25 / +0.09 I≥40 / **+0.12** I≥60 (+0.01 Dogs) | base 0.05 → 0.17/day in Dominated+; 0.25 with the contentment bonus |
| `res.growth.mult` | ×0.92 global; ×0.828 `security-heavy`; hydra ×1.08 in `civic-protest` I≥60 | net ×0.9936 there before the tag's own +20% |
| `res.spawn.mult` | ×0.85 (P5); ×0.7225 w/ The Informant State | multiplies with Culture's ×0.72 to ×0.52 deep |
| `res.tier.threshold.add` | +4 at I≥40 | +7 with CUL-C5; +12 with `security-heavy` |
| Counter-Sweep kit | cost 9 IP (7 w/ TSI reward), 9 d, success +5, payload ×1.20 | P-side and payload-side multiply; Intelligence owns the deep P stack |
| Flashpoints | clock +3 d (tier-up source); max escalations **1** in I≥60 | stacks with MED-C4 (exposé) and TEC-X1 (all-source) |
| Hydra tax (`pc.daily.add`) | −0.04 (I≥40) → **−0.09** (I≥60: +F4 −0.03, +R3 −0.02) | PC equilibrium −0.8 / −1.8; feeds U_occ and SIM-T08 |
| `crackdown` tag (SEC-T23) | 4 nodes tagged: P3, P4, P6, F5 | while any owned: RES-T02 `res.spawn.add +0.02` in PC < 40 regions (06 owns the row; boolean, no stacking) |
| `event.weight.mult:expose` | ×1.15 global | ×0.684 net with MED-A3+X1 where they overlap |
| `stab.daily.add` | +0.02 (I≥25) +0.05 (I≥40) → +0.07 stacked (+0.03 Company Store at I≥60) | equilibrium Stability ≈ +1.4 / +2.0 |
| Income | `ip.monthly.add` ≤ +3; `windfall.ip.mult ×1.05`; `econ.monthly.add +1..+2` I≥60 | ~30–55 IP/run; header income budget binds |
| Heat net | **+2** (+3 F5, +2 R2, −3 X1) | the loud tree; Economy's Shell branch is the intended offset |

**Trigger:** continuous. **UI surface:** Operations tab bench (3 tokens from this tree's grants), Reach/Grip/Heat hover itemization, Cordon badges, crimson hydra lines on every qualifying Region panel. **Interactions:** the whole table routes through `03` §4.1–4.3, §6.4, and §9.2; audit note for `16-balancing.md`: the full-tree Dominated-region profile (decay +0.12, erosion ×0.575, thresholds +4, spawn ×0.85) versus its own hydra bill (PC −1.8 equilibrium, expose weight ×1.15, Heat +2) is designed to be *insolvent alone* — without ~+0.09/day of external `pc.daily.add` (Media A2+A4 supply +0.25) a Dominated `civic-protest` region trends toward the exact U_occ regime this tree suppresses. That is the hydra principle as arithmetic, and it must survive tuning.

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — Standing Watch (the holding opening).** F1 (12) + P1 (12) + F2 (10) → F3 (18). Total **52 IP**, complete ≈ Day 230 (20 Aster 2041). Grip +4, decay +0.02 across everything Entrenched, Counter-Sweep at 70% for 9 IP in 9 days, and an extra Operative to run it with. This is the intended partner of Intelligence's The Third Chair (58 IP) — the two together are the ~110 IP tradecraft core named in `upgrades/intelligence.md` §8, and Day-500-complete for any archetype. Weakness: nothing here prevents spawns; it only cleans up.

**Build 2 — The Permit Office (police capture).** P1 (12) + P2 (10) → P3 (15) + P4 (21) → P5 (30). Total **88 IP**, complete ≈ Day 400 (10 Corun 2042). Thresholds +4 in held regions, tier-up clocks at 13 days, spawn rolls ×0.85, Counter-Sweeps that cut 20% deeper, a third Operative, and native pricing in Velgrad, Ashkara, and Tsingara. The correct spine for a Zarova/Khaldera map — and in Ashkara the Garrison Compact runs the whole branch at ×1.5. Pairs with Media's Samizdat First (the same autocracies, opposite instrument).

**Build 3 — The Premium (protection economy).** R1 (10) + F1 (12) → R2 (24) + F3 (18) → R3 (36). Total **100 IP**, complete ≈ Day 450 (30 Maris 2042). Windfalls +5%, up to +3 IP/month tribute, +1–2 Economy/month and erosion ×0.90 in everything Dominated — a self-financing garrison. Read the fine print: −0.02 PC/day and the `civic-protest` surcharge mean this build is for Khaldera/Zarova holdings, not for Chandara or Patagora outside Boom windows, unless Culture's Anthem is paying the trust bill.

**The hydra bill (Brutal/Mythic warning).** On Brutal the resistance AI targets your weakest region and the spawn bonus lands before P5's multiplier; every PC point this tree spends is a bigger fraction of a smaller cushion. Budget the counterweight explicitly: MED-A2 (+0.10 PC in Entrenched+) roughly cancels P6's tax alone; Culture's C3 mutes the U_occ term the tax feeds. A Security stack with no PC repair reliably manufactures the Movements it then pays 9 IP each to sweep — the tree functions, the run bleeds. And once any region slips under PC 40, the `crackdown` tag (§2.1) adds RES-T02's +0.02 to its every weekly spawn roll for as long as the condition holds.

**Capstone timing.** F5 + P6 cost 121 together and complete Security's share of the Operative budget (bench 8 with Intelligence by ≈ Day 800). The Velvet Cordon (125) lands ≈ Day 950–1050: max-1 escalations inside Dominated regions converts the endgame Flashpoint economy from triage into bookkeeping, and K_grip 0.888 plus erosion ×0.575 makes Liberated flips (`06`) arithmetically remote — during The Reckoning, when Intelligence Activity spikes harden every op, holding without acting is the cheapest Exposure policy there is.

**Archetype notes.** The Syndicate stacks R1's Windfall multiplier into its ×1.20; The Combine's +15% op Exposure makes the Counter-Sweep tempo pricier (buy F2 first); The Directorate's +2 Operatives reach cap 10 with only two of this tree's three grants — skip F5's slot value, not F5. No Security node carries a `BACKLASH:` tag — The Chorus gets no discount here; hydra costs are universal.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| SEC-T00 | Roster, costs, prereqs |
| SEC-F1..F5, SEC-P1..P6, SEC-R1..R3, SEC-X1 | Per-node effect blocks (15) |
| SEC-T20 | Regional riders |
| SEC-T21 | Hidden synergies |
| SEC-T22 | Whole-tree aggregates & hydra audit |
| SEC-T23 | `crackdown` node-tag membership (RES-T02 consumer) |
