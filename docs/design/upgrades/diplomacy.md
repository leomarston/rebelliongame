# Upgrades — The DIPLOMACY Doctrine Tree

> **Owns (per canon §7):** the full node list for the **Diplomacy** Doctrine tree (canon §3.4: "treaties, summits, proxy alliances") — costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers — plus the game's **inter-region relations layer** (the Ledger of Accords), the **diplomatic action** framework (Convene Summit, Charter Corridor), and the **Continental Bloc** end-state.
> **Consumes:** modifier stack and registry (`03-simulation.md` §3 — `spread.in.mult`/`spread.out.mult` name "Diplomacy doctrine" as their typical source), spread model (`03` §5, SIM-T18), Front leak (`03` §4.2.2), election hook (`03` §8.2, SIM-T27), cost bands and tier gates (canon §6; `04-influence-economy.md` ECO-T07/T08), Windfall pipeline and milestone rules (`04` §1.1, ECO-T02/T03/T05), adjacency graph and routes (`02-world-atlas.md` §6.1/6.2), regional bonuses TIR-, ASH-, OKA-, MEK-BONUS (`02`), conditional doctrine rider rule and hidden synergy system (`upgrades/economy.md`).
> **Feeds:** `16-balancing.md` (all TUNING tables), `07-politics-elections.md` (swing stack; friendly-regime condition), `08-events-*.md` (the `closure` event tag, binding; Accord write hooks), `06-resistance.md` (Front-leak quarantine counterplay), `10-ui-screens.md` (edge pennants, Relations row, Accords list on the World tab), `13-meta.md` (Bloc achievements).
>
> Wars are lost by armies. Maps are lost at dinners, one seating chart at a time.

> New Canon: The Diplomacy tree uses a **5/4/3/2/1** tier shape (15 nodes) totaling **455 IP** — a permitted variance from ECO-T07's default 4/4/4/2/1 ladder, inside the canon per-tree envelope of 420–480 IP. Tier gates from ECO-T07 apply unchanged: T2+ requires owning ≥2 nodes of the previous tier in this tree; the T5 capstone requires **both** T4 nodes. A cross-BRANCH prereq edge (DIP-A2's OR-parent DIP-S1) is inside the tree and counts normally. At 455 this tree keeps `upgrades/technology.md`'s declared catalog total of **4,613 IP** intact.

> New Canon: This tree uses the **conditional doctrine rider** rule defined in `upgrades/economy.md` (region-state-scoped modifiers re-evaluated daily at tick step 8b, zero RNG).

> New Canon: **Doctrine-tier requirements.** An event or storyline option requiring "X Doctrine tier ≥N" (already used by `02-world-atlas.md`: Maylaru's "de-escalation summit" and Maruwai's "capture the secretariat" both require Diplomacy Doctrine tier ≥2) is satisfied when the player owns **at least one node of tier N or higher** in tree X. This rule is generic to all ten trees.

---

## 1. Tree identity

- **Strategic role:** the **relations tree**. Every other tree changes what a region *is*; Diplomacy changes what regions are *to each other*. It is the only writer to the **Ledger of Accords** (§1.3), the only tree that adds edges to the atlas graph (treaty corridors), the only tree that can fuse a continent into a **Bloc**, and — with Media and Economy — one of the three permitted writers of `election.swing.add`. Its raw keys are `spread.in.mult` / `spread.out.mult`, exactly as the `03` §3.3 registry promises.
- **What it does NOT do:** no chokepoint gate or `route.type.mult` work (every Doctrine-side chokepoint modification is Infrastructure's, per `upgrades/infrastructure.md` — corridors are *new ungated edges*, never changes to existing routes or ATLAS-GATE tables); no `operative.cap.add` (budget closed per `upgrades/intelligence.md`); no `exposure.passive.mult` (Media's exclusive); no Cohesion keys (Administration); no forecast surfaces (Research owns the future); no Public Confidence machinery (Media/Culture own K_P's inputs).
- **Built-in tension:** every door you open swings both ways. High Accords speed your spread *and* Resistance spread on the same edge; corridors are permanent and cannot be closed; wrecking a relationship to quarantine a Front costs Exposure and slows your own inflow. Diplomacy is the tree where the map's geometry becomes a decision — and geometry does not take sides.

### 1.1 Branches

| Branch | Theme | Play pattern |
|---|---|---|
| **S — Summitry** | envoys, congresses, engineered thaw and frost | Accord manipulation as a repeatable action; crisis de-escalation; quarantine |
| **P — Proxy Alliances** | consuls, client cabinets, friendly regimes | election mastery; grip and growth through aligned neighbors |
| **A — Treaty Architecture** | clauses, arbitration, corridors, blocs | standing spread structure; new routes; the continental end-game |

### 1.2 Purchase mechanics (reference)

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and the ECO-T07 tier gate. **Effect:** immediate `addModifier(...)` per `03` §8.1, `source = doctrine:diplomacy:<slug>`, `expiresOnDay = PERMANENT`; no refunds, no respec. **UI surface:** three branch columns of hexagonal chips (canon §5.7); hover cards show exact registry writes and, for conditional riders, the current qualifying regions; action-granting chips (S2, A4) carry a pennant glyph and add their action to the edge tooltip and Region panel. **Interactions:** modifier stack (`03` §3), spread model (`03` §5), elections (`03` §8.2 / `07`), Reach/Grip/Heat aggregates (`03` §6.4).

> New Canon: New registry keys used by this tree, added to the `03` §3.3 registry: **`summit.cost.add`** (IP; adds to the Convene Summit price, floor 3), **`summit.cooldown.add`** (days; adds to the shared summit cooldown, floor 20), **`accord.drift.mult`** (×; multiplies the 120-day Accord drift interval), **`corridor.cap.add`** (count; raises the 3-corridor cap), **`corridor.weight.add`** (adds to the corridor base route weight 0.40, cap 0.70), **`event.weight.mult:closure`** (× — requires the new **`closure` event tag**, binding on `08-events-*.md`: Straits Closure, Canal Blockage, and all border-closure events carry it).

### 1.3 The Ledger of Accords (inter-region relations layer)

> New Canon: **The Ledger of Accords.** Every edge of the atlas graph — the 27 land borders and 27 sea/air routes of `02-world-atlas.md` §6.1/6.2 (54 baseline edges), plus any treaty corridors opened by DIP-A4 — carries an integer **Accord** ∈ {−2, −1, 0, +1, +2}, named **Feud / Chill / Correct / Entente / Concord**, default 0. Accord multiplies spread on that edge only (table below) in the `03` §5.2 pressure sum, §5.3 Groundwork fill, and §4.2.2 Front leak, stacking multiplicatively with W_type, chokepoint gates, and K_tier. Accord is deterministic state (no RNG stream): it is written only by diplomatic actions (§1.4), by 08 events (bounded ±1 step per event, hook binding on `08-events-*.md`), and by `02` storyline resolutions. **Drift:** every edge steps 1 toward 0 once 120 days have passed since its last change (interval × `accord.drift.mult`), evaluated at the weekly gate in **tick step 9e** (new sub-step after `03`/Research's 9d; zero RNG; edges processed in atlas index order).

**Trigger:** daily reads in tick step 6 (pressure/Groundwork) and 7b (Front leak); drift weekly in step 9e. **Effect:** exact multipliers below; no effect on Operations, Economy, or events except where a node says so. **UI surface:** a small pennant glyph at edge midpoint whenever Accord ≠ 0 (teal for +, crimson for −); edge hover tooltip; a **Relations** row on the Region panel listing that region's non-zero edges; every Accord change posts a news-ticker headline. Without DIP-S1 the tooltip shows only the sign; S1 reveals exact level and drift timer. **Interactions:** spread model (`03` §5 — Influence side), Resistance spread and Front leak (`03` §4.2.2 — the quarantine play), chokepoint gates (`02` §6.3 — a gated edge multiplies gate × Accord), events (`08` closure/thaw hooks), the Bloc end-state (DIP-X1).

TUNING: **DIP-T18 — Accord levels, spread multipliers, drift, Day-1 seeds**

| Accord | Name | Influence spread on edge | Resistance spread & Front leak on edge |
|---|---|---|---|
| +2 | **Concord** | ×1.50 | ×1.20 |
| +1 | **Entente** | ×1.25 | ×1.10 |
| 0 | **Correct** | ×1.00 | ×1.00 |
| −1 | **Chill** | ×0.75 | ×0.80 |
| −2 | **Feud** | ×0.50 | ×0.50 |

| Constant | Value |
|---|---|
| Drift interval / direction | 120 days since last change / 1 step toward 0 (step 9e, weekly) |
| Event write bound | ±1 step per event instance |
| Day-1 seeds | Ashkara–Drazna −1 · Ashkara–Awran −1 · Velgrad–Tirvala −1 · Tsingara–Maylaru −1 · Okaru–Tsingara (S11) −1 · Arlenne–Norvela +1 · Australis–Maruwai (S10) +1 · Patagora–Corvado +1 |

> New Canon: All values of DIP-T18, the seed list, and tick step 9e. The asymmetry is deliberate: openness favors the party with embassies (×1.50 vs ×1.20), closure punishes both equally (×0.50 / ×0.50) — a Feud is a firebreak, not a weapon.

### 1.4 Diplomatic actions (Convene Summit, Charter Corridor)

Diplomatic actions are **not Operations**: they occupy no Operative, draw no RNG, and resolve deterministically — the precedent is the atlas's pay-IP event choices (e.g., Ashkara's 15-IP Border Flare defusal). They are rate-limited by cooldowns and hard caps, not by the ECO-T10 repeat-op surcharge. Costs debit through the normal `04` §5 sink accounting (minor-sink class).

TUNING: **DIP-T19 — Diplomatic action parameters**

| Parameter | Convene Summit (DIP-S2) | Wrecking Summit mode (DIP-S4) | Charter Corridor (DIP-A4) |
|---|---|---|---|
| IP cost | 12 (9 with S3; floor 3) | same price/pool as Summit | 20 per corridor |
| Cooldown / cap | 60 d global shared (45 with S3; floor 20) | shares the Summit cooldown | max 3 corridors per run (+`corridor.cap.add`) |
| Eligibility | any edge with ≥1 endpoint at your Influence ≥ 25 | same | anchor endpoint Influence ≥ 60; target = any region with no existing edge to the anchor; never duplicates an edge; never carries a chokepoint tag |
| Effect | +1 Accord step (cap +2), applied same day | −1 Accord step (floor −2); Exposure eventGain +0.5 (unattributed) | permanent new **air-type** edge, base weight 0.40 (+`corridor.weight.add`, cap 0.70); opens at Accord +1; irreversible |

> New Canon: Everything in DIP-T19; treaty corridors are real graph edges (they conduct pressure, Groundwork, Front leak, and Accord state, and they appear in the Region panel Relations row) but are excluded from `02` §6.3 chokepoint gating forever.

---

## 2. Roster

TUNING: **DIP-T00 — Diplomacy tree roster, costs, prereqs**

| ID | Node | Slug | Branch | Tier | Cost (IP) | Prereq (plus tier gate) | Primary registry keys / systems |
|---|---|---|---|---|---|---|---|
| DIP-S1 | Protocol Office | `protocol-office` | Summitry | T1 | 8 | — | `reach.add`; Ledger visibility |
| DIP-S2 | Back-Channel Envoys | `back-channel-envoys` | Summitry | T1 | 10 | — | unlocks **Convene Summit** |
| DIP-P1 | Cultivated Consuls | `cultivated-consuls` | Proxy Alliances | T1 | 10 | — | `inf.growth.mult` (conditional) |
| DIP-A1 | Standard Clauses | `standard-clauses` | Treaty Architecture | T1 | 12 | — | `spread.out.mult` |
| DIP-P2 | Sister-Republic Compacts | `sister-republic-compacts` | Proxy Alliances | T1 | 12 | — | `election.swing.add` (conditional) |
| DIP-S3 | The Congress Circuit | `the-congress-circuit` | Summitry | T2 | 15 | S2 | `summit.cost.add`, `summit.cooldown.add` |
| DIP-A2 | Most-Favored Partners | `most-favored-partners` | Treaty Architecture | T2 | 18 | A1 **or** S1 | `spread.in.mult` (conditional) |
| DIP-P3 | Client Cabinets | `client-cabinets` | Proxy Alliances | T2 | 18 | P1 **or** P2 | `op.success.add:Election Levers`, `op.cost.mult:Election Levers` |
| DIP-A3 | Arbitration Chambers | `arbitration-chambers` | Treaty Architecture | T2 | 21 | A1 | `accord.drift.mult`, `event.weight.mult:closure` |
| DIP-S4 | Managed Friction | `managed-friction` | Summitry | T3 | 26 | S3 | Wrecking Summit mode |
| DIP-P4 | The Crown Proxies | `the-crown-proxies` | Proxy Alliances | T3 | 30 | P3 | `grip.add`, `res.growth.mult` (friendly-regime scope) |
| DIP-A4 | Accord Corridors | `accord-corridors` | Treaty Architecture | T3 | 34 | A2 **or** A3 | **Charter Corridor**; `heat.add` |
| DIP-S5 | The Standing Conference | `the-standing-conference` | Summitry | T4 | 55 | S4 | auto-summit; `reach.add` (conditional); `ip.monthly.add` (upkeep) |
| DIP-A5 | The Peace Dividend | `the-peace-dividend` | Treaty Architecture | T4 | 60 | A4 | `stab.daily.add` (Concord scope); Concord Windfalls |
| DIP-X1 | The Concordat | `the-concordat` | capstone | T5 | 126 | S5 **and** A5 | **Continental Blocs**; `spread.in.mult` |

Tier subtotals: T1 = 52 (8+10+10+12+12) · T2 = 72 (15+18+18+21) · T3 = 90 (26+30+34) · T4 = 115 (55+60) · T5 = 126 · **Tree total = 455 IP** (canon envelope 420–480 ✓; every cost inside its canon band ✓). No Operative grants, no Cohesion keys, no chokepoint keys — see §1.

> New Canon: **Aligned region.** A region joined by an edge at Accord ≥ +1 (Entente or Concord) to a region where your Influence ≥ 25 (Entrenched+). Evaluated daily at step 8b with the other conditional riders; used by DIP-P2 and DIP-A2.

---

## 3. Prereq constellation

Tier gates (own ≥2 of previous tier; T5 needs both T4s) apply on top of the drawn edges. Edges marked **or** need only one parent.

```
T5                              +--------------------------------+
                                |  X1  THE CONCORDAT        126  |
                                +----------------+---------------+
                                requires BOTH:  S5  and  A5
                                     |                     |
T4      +------------------------+---+          +----------+------------------+
        | S5 THE STANDING        |              | A5 THE PEACE DIVIDEND    60 |
        |    CONFERENCE       55 |              +----------+------------------+
        +------------+-----------+                         |
                     |                                     |
T3      +------------+--------+  +----------------+  +-----+----------------------+
        | S4 MANAGED          |  | P4 THE CROWN   |  | A4 ACCORD CORRIDORS     34 |
        |    FRICTION      26 |  |    PROXIES  30 |  +---+------------------+-----+
        +------------+--------+  +-------+--------+ or>  /                   \ <or
                     |                   |              /                     \
T2      +------------+--------+  +-------+--------+  +-+--------------+  +-----+----------+
        | S3 THE CONGRESS     |  | P3 CLIENT      |  | A2 MOST-       |  | A3 ARBITRATION |
        |    CIRCUIT       15 |  |    CABINETS 18 |  |    FAVORED     |  |    CHAMBERS 21 |
        +------------+--------+  +--+----------+--+  |    PARTNERS 18 |  +-----+----------+
                     |          or> /           \<or +--+----------+--+        |
                     |             /             \  or> /           \ <or      |
T1      +------------+------+ +---+--------+ +----+----+---+ +-------+-----+ +-+----------+
        | S2 BACK-CHANNEL   | | P1 CULTI-  | | P2 SISTER-  | | S1 PROTOCOL | | A1 STANDARD|
        |    ENVOYS      10 | |    VATED   | |    REPUBLIC | |    OFFICE 8 | |    CLAUSES |
        +-------------------+ |    CONSULS | |    COMPACTS | +-------------+ |         12 |
                              |         10 | |          12 |                 +------------+
                              +------------+ +-------------+
```

Reading: the S-branch is a strict chain off S2 (the action lives there); P3 opens from either Proxy T1; A2 opens from Standard Clauses **or** Protocol Office (the cross-branch edge — treaty drafting begins with precedence lists); A3 requires A1; A4 from either Architecture T2; A5 requires A4. The capstone forces a Summitry + Architecture double-deep — Proxy Alliances is the tree's independent wing, done at T3.

---

## 4. Node specifications

Field template for every node: **Trigger** → **Effect** (exact registry writes) → **Trade-off** (if any) → **UI surface** → **Interactions** (≥2 systems). All effects are permanent modifiers per §1.2 unless a duration is stated.

### Branch S — Summitry

#### DIP-S1 — Protocol Office — T1 · 8 IP · prereq: none

Forty clerks who know which flag stands nearer the door in every capital of Orbis. Nations have gone to war over less; several have.

TUNING: DIP-S1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `reach.add +2` (Reach 30 → 32, K_reach ×1.067); **Ledger visibility**: edge tooltips show exact Accord level and drift countdown instead of sign-only |
| Trade-off | — |
| UI surface | Reach bar hover itemization; upgraded edge tooltips; Relations row gains drift timers |
| Interactions | Reach → spread inflow and Groundwork (`03` §4.1/§5.3, K_reach); the Ledger (§1.3 — this is the information layer Summit targeting depends on); pairs with Research's forecast suite without overlapping it (current state only, never projections) |

#### DIP-S2 — Back-Channel Envoys — T1 · 10 IP · prereq: none

Retired ministers with current passports. They carry no titles, no briefcases, and the only sentence that matters.

TUNING: DIP-S2
| Field | Value |
|---|---|
| Trigger | Unlocks the **Convene Summit** action (player-initiated, per DIP-T19) |
| Effect | Convene Summit: 12 IP, 60 d global cooldown, target any edge with ≥1 endpoint at Influence ≥ 25; +1 Accord step (cap +2), same day, deterministic; news headline |
| Trade-off | — |
| UI surface | "Convene Summit" button on edge tooltips and the Region panel Relations row; cooldown ring on the Doctrines-tab chip |
| Interactions | The Ledger (§1.3) and through it spread (`03` §5.2), Groundwork (`03` §5.3), Front leak (`03` §4.2.2); IP sinks (`04` §5.4 minor-sink class); satisfies the "Diplomacy Doctrine tier ≥2" option gates only at T2+ (this is T1 — the Maylaru/Maruwai storyline options need S3 or better, header New Canon) |

#### DIP-S3 — The Congress Circuit — T2 · 15 IP · prereq: S2

A rotating season of conferences on fisheries, standards, and rail gauges. Nothing on the agenda matters; everything in the corridors does.

TUNING: DIP-S3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Contested kicker fires per Summit; Ashkara rider continuous while owned |
| Effect | `summit.cost.add −3` (12 → 9 IP) and `summit.cooldown.add −15` (60 → 45 d); a Summit on an edge with a **Contested** endpoint (Influence ≥ 25 ∧ Resistance ≥ 25) also grants that endpoint Stability +2.000 one-time |
| Regional rider | **Ashkara**: the ASH-BONUS Border Flare defusal costs **15 → 8 IP**, and every defusal also writes +1 Accord on the Ashkara–Drazna edge |
| Trade-off | — |
| UI surface | Summit button shows the discounted cost and shorter cooldown; Ashkara's flare popup shows the reduced price and the Accord bonus line |
| Interactions | Summit economics (DIP-T19); Stability (`03` §4.3 — the kicker leans against the U_S misery driver in exactly the amber regions); ASH-BONUS flare cycle (`02`); hidden synergy **Debt for Friendship** (§6) |

#### DIP-S4 — Managed Friction — T3 · 26 IP · prereq: S3

Peace is a dial, not a state. Sometimes the professional thing is to turn it down.

TUNING: DIP-S4
| Field | Value |
|---|---|
| Trigger | Unlocks the **Wrecking Summit** mode (shares the Summit price and cooldown pool) |
| Effect | Wrecking Summit: same eligibility, −1 Accord step (floor −2). Driving an edge to Feud halves **both** Influence and Resistance spread and Front leak on it (DIP-T18) — the quarantine play against Defiant/Liberated neighbors |
| Trade-off | Each Wrecking Summit fires Exposure eventGain **+0.5** (unattributed — engineered incidents leave residue; `exposure.region.mult` cannot discount it, Pattern ×1.25 and difficulty multipliers apply) |
| UI surface | The Summit dialog gains a second, crimson-sealed mode; wrecked edges pulse their pennant once; ticker headline reads as a spontaneous diplomatic incident |
| Interactions | Front leak (`03` §4.2.2 — one Feud edge cuts a Front's 0.03 leak coefficient in half on that border; the counterplay `06-resistance.md` must document); Exposure event channel (`03` §6.1); weekly resistance spread targeting (`03` §4.2.3 — the ×0.50 does not change target *choice*, only delivered magnitude); your own inflow pays the same ×0.50 (§1.3 tension) |

#### DIP-S5 — The Standing Conference — T4 · 55 IP · prereq: S4

A permanent secretariat in a neutral spa town, chartered to discuss "matters of common concern." It has no members, only regulars.

TUNING: DIP-S5
| Field | Value |
|---|---|
| Trigger | Auto-summit every 90 days (monthly-gate aligned, step 10; first firing 90 days after purchase); conditional rider daily |
| Effect | Every 90 days, a free automatic Summit (+1 Accord) lands on the eligible edge (≥1 endpoint Influence ≥ 25) with the **lowest** Accord; ties break by lowest atlas edge index. While ≥8 edges sit at Entente+, `reach.add +6` (the organization moves inside multilateral traffic) |
| Trade-off | `ip.monthly.add −1` (secretariat dues — a standing expense through the `04` §1.1 pipeline; negative values are exempt from Economy's 9 IP/month income cap, which caps credits only) |
| UI surface | A conference-table glyph on the World tab Accords list showing the next session date and projected target; Reach bar itemizes the conditional +6; monthly −1 flyup |
| Interactions | The Ledger (§1.3 — the auto-summit is drift's antagonist: 90 d repair vs 120 d decay); Reach (`03` §6.4); IP economy (`04` §6 — ≈ −10 IP per run of upkeep, see §7 budget); hidden synergy **The Long Table** (§6) shortens the session interval to 60 d |

### Branch P — Proxy Alliances

#### DIP-P1 — Cultivated Consuls — T1 · 10 IP · prereq: none

Honorary consulates in port towns: a brass plaque, a cocktail budget, a safe. The plaque is the cheapest part.

TUNING: DIP-P1
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b) |
| Effect | `inf.growth.mult ×1.05` in every region sharing an edge (border, route, or corridor) with a region at your Influence ≥ 60 (Dominated+) |
| Trade-off | — |
| UI surface | Region panel dI/day breakdown shows the multiplier while live, with the sponsoring neighbor named |
| Interactions | Influence growth (`03` §4.1 — stacks under K_N, which already rewards strong neighbors: the two together are this tree's beachhead engine); Dominated+ map states (canon §3.2); corridors extend the qualifying set to non-adjacent pairs (DIP-A4) |

#### DIP-P2 — Sister-Republic Compacts — T1 · 12 IP · prereq: none

Twinned parliaments, exchanged choirs, a friendship bridge nobody drives across. Voters trust what their neighbors already signed.

TUNING: DIP-P2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; swing consumed at election resolution |
| Effect | `election.swing.add +2` in every **aligned region** (§2 New Canon: Entente+ edge to an Entrenched+ region) |
| Trade-off | — |
| UI surface | Election popups itemize the swing source ("sister-republic endorsement"); Relations row flags aligned status |
| Interactions | Elections (`07` — stacks with Media's +9 global and Election Levers' +12); the Ledger (§1.3 — raising Accord is now electoral work); Tirvala's Buffer Dynamics swing pull (`02` TIR-BONUS) resolves independently and can add or oppose |

#### DIP-P3 — Client Cabinets — T2 · 18 IP · prereq: P1 or P2

You do not choose their ministers. You choose the shortlist the ministers are chosen from.

TUNING: DIP-P3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Tirvala rider continuous while owned |
| Effect | `op.success.add +6` scope `opType:Election Levers` (base 65% → 71%; 87% with Media's full stack, clamp 95); `op.cost.mult ×0.85` scope `opType:Election Levers` (base 25 → 21 IP, before surcharges) |
| Regional rider | **Tirvala**: the TIR-BONUS gravity-drift threshold ("≥2 land neighbors with your Influence ≥40") drops to **≥1** while owned — one patron suffices for the buffer state |
| Trade-off | — |
| UI surface | Levers launcher shows modified P and struck-through cost; Tirvala's compass badge shows the relaxed threshold |
| Interactions | Operation success and cost (`03` §7.3 / `04` ECO-T09); elections (`07`); TIR-BONUS (`02`); the ECO-T12 Election Levers Windfall line (~4 × 6 IP) becomes cheaper to farm but stays capped once per region per cycle (`04` §8.3 #6) |

#### DIP-P4 — The Crown Proxies — T3 · 30 IP · prereq: P3

Presidents come with expiry dates; the people who draft their schedules do not. You collect the people.

TUNING: DIP-P4
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (qualifying = a **friendly election result** modifier active, `source = election:<region>:<day>` with the SIM-T27 friendly payload); Exposure clause fires on regime change |
| Effect | In every qualifying region: `grip.add +6` (scoped, erosion damping only per the `03` §8.1 scoped-aggregate precedent) and `res.growth.mult ×0.90` |
| Trade-off | When a **hostile** result replaces a friendly one in a qualifying region: Exposure eventGain **+2.0** (region-attributed — the incoming cabinet inherits the filing cabinets) |
| UI surface | Region panel modifier list ("Crown Proxies: +6 Grip, −10% Resistance growth"); the regime-fall headline names the lost files |
| Interactions | Elections (`07` / SIM-T27 — makes friendly results *assets to defend*, converting Election Levers from a growth tool to a hold tool); Influence erosion (`03` §4.1); Resistance growth (`03` §4.2); Exposure event channel (`03` §6.1 — `exposure.region.mult` discounts the trade-off) |

### Branch A — Treaty Architecture

#### DIP-A1 — Standard Clauses — T1 · 12 IP · prereq: none

Every treaty in Orbis now contains four paragraphs drafted in your back office. Nobody reads paragraph four; paragraph four reads them.

TUNING: DIP-A1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global) |
| Effect | `spread.out.mult ×1.08` (all your Entrenched+ regions project 8% more pressure, `03` §5.2) |
| Trade-off | — |
| UI surface | World sheet → Data → Spread Summary itemizes the multiplier on every listed pressure |
| Interactions | Pressure and Groundwork (`03` §5.2/§5.3 — out-multipliers apply at the sender, so they compound with per-edge Accord multipliers); Reach (`03` §6.4 — multiplies with K_reach on the receiving side); the canonical `spread.out.mult` source the `03` §3.3 registry names |

#### DIP-A2 — Most-Favored Partners — T2 · 18 IP · prereq: A1 or S1

Tariff schedules, visa lanes, landing rights: favors compound faster than interest. The favored discover the price later.

TUNING: DIP-A2
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation (step 8b) |
| Effect | `spread.in.mult ×1.15` in every **aligned region** (Entente+ edge to an Entrenched+ region) |
| Trade-off | — |
| UI surface | Region panel dI/day inflow row itemizes the multiplier; aligned pennants brighten |
| Interactions | Spread inflow (`03` §4.1 spreadIn term); the Ledger (§1.3 — this node is why Summits pay rent: Entente ×1.25 edge × ×1.15 receiver ≈ ×1.44 inflow); Groundwork is untouched (inflow only — seeding Untouched regions is pressure's job, §5.3) |

#### DIP-A3 — Arbitration Chambers — T2 · 21 IP · prereq: A1

Disputes go to a paneled room in no particular country and stay there for years. The world calls this peace, and bills by the hour.

TUNING: DIP-A3
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Okaru rider continuous while owned |
| Effect | `accord.drift.mult ×2.0` (drift interval 120 → 240 days — thaw and frost both hold); `event.weight.mult:closure ×0.75` (Straits Closure, Canal Blockage, and border-closure events 25% less likely) |
| Regional rider | **Okaru**: the OKA-BONUS Formal Channels op-duration surcharge drops from **+50% to +25%** — your filings arrive pre-formatted |
| Trade-off | — |
| UI surface | Drift timers on edge tooltips double; the chip's hover card lists suppressed event families; Okaru ops launcher shows the reduced duration line |
| Interactions | The Ledger (§1.3 — protects Summit investments and, note, also preserves hostile Accords written by events); event cadence (`03` §8.3 / `08` `closure` tag, header New Canon); chokepoint closure events gate 10 routes (`02` §6.3) so suppressing them is spread insurance; OKA-BONUS (`02`) |

#### DIP-A4 — Accord Corridors — T3 · 34 IP · prereq: A2 or A3

A signing ceremony, a ribbon, and a new line on every flight map in Orbis. Lines outlive the ministers who drew them.

TUNING: DIP-A4
| Field | Value |
|---|---|
| Trigger | Unlocks the **Charter Corridor** action (player-initiated, per DIP-T19) |
| Effect | Charter Corridor: 20 IP; anchor = any region at your Influence ≥ 60; target = any region with no existing edge to the anchor (any Influence, even Untouched — embassies precede footholds); opens a permanent air-type edge, weight 0.40, at Accord +1; max **3** per run (+`corridor.cap.add`); corridors conduct pressure, Groundwork, Front leak, and Accord like any edge, and are never chokepoint-gated |
| Trade-off | `heat.add +1` per open corridor (schedules are published; max +3, or +4 with §6) — and corridors are **irreversible**: if the target turns Defiant, the corridor carries its Resistance home at the same weight |
| UI surface | Gold dashed arc with a quill glyph at midpoint; Charter dialog validates eligibility on the map; Heat bar itemizes per-corridor entries |
| Interactions | Spread graph (`03` §5.1 — the only Doctrine that adds edges; Infrastructure's `route.type.mult:air` does NOT apply to corridors, which carry their own weight constant); Groundwork (`03` §5.3 — a corridor into an Untouched island is the non-op alternative to Infiltrate); island access (`02` §6.2 — Maruwai is otherwise reachable only via S9/S10/A3, Australis via S10/S12/S16/A7); Front leak (`03` §4.2.2 — the stated risk); Heat → Exposure (`03` §6.4) |

#### DIP-A5 — The Peace Dividend — T4 · 60 IP · prereq: A4

When two countries stop rehearsing war, the savings appear in everyone's books but yours. Yours were already balanced on it.

TUNING: DIP-A5
| Field | Value |
|---|---|
| Trigger | Conditional rider, daily re-evaluation; Windfall fires once per edge on first Concord |
| Effect | Every **Concord** (+2) edge grants both endpoints `stab.daily.add +0.03` (cap +0.06 per region from this node — two Concord edges saturate it); the **first** time any edge reaches Concord, a milestone-class Windfall (value 6, saturation-exempt per ECO-T05) spawns in the endpoint with lower Influence — once per edge ever, cap 4 per run |
| Trade-off | — (the systemic price is already in DIP-T18: Concord edges carry Resistance at ×1.20) |
| UI surface | Concord pennants gain a gold thread; Region panel Stability trend itemizes "peace dividend"; the Windfall pops with a treaty-seal glyph |
| Interactions | Stability (`03` §4.3 — leans against U_S and the World Collapse defeat, canon §5.4) and through it WSI (`03` §6.2); Windfall pipeline and anti-farm (`04` §1.1/§8.3 — 2 summits ≈ 18–24 IP per manufactured Concord vs a 6 IP bubble: negative direct EV by design, the spread is the product); Mandate of Silence support (canon §5.4) |

### Capstone

#### DIP-X1 — The Concordat — T5 · 126 IP · prereq: S5 and A5 (both T4s)

A continent that files its disputes, schedules its summits, and clears its trade through one calendar. No signature on the calendar. Yours.

TUNING: DIP-X1
| Field | Value |
|---|---|
| Trigger | Purchase (permanent, global); Bloc evaluation weekly at step 9e; Meknara rider while a Bloc holds Meknara |
| Effect | `spread.in.mult ×1.10` (global; ×1.265 in aligned regions with A2); unlocks **Continental Blocs**: a continent forms a Bloc when **every** member region is Entrenched+ (Influence ≥ 25) **and** every intra-continental edge (land, route, or corridor between members; gate state irrelevant) sits at Accord ≥ +1. While a Bloc holds: continent-scoped `inf.growth.mult ×1.10`, `res.spawn.mult ×0.85`, `exposure.region.mult ×0.90`, and intra-Bloc Accord drift is **frozen**. Formation: news event + milestone Windfall (value 8, once per continent per run) in the continent's highest-Influence region. Dissolution: any member drops below Influence 20 or any intra edge below +1 (re-forms freely; the Windfall does not repeat) |
| Regional rider | **Meknara**: while Meknara belongs to a formed Bloc, the MEK-BONUS Public Confidence echo to Khaldera rises from **25% to 35%** magnitude |
| Trade-off | — (capstone; the tree's trade-offs were paid on the way here) |
| UI surface | Gold-rimmed capstone chip; formed Blocs tint their continent's frame gold on the map and list on the World tab as "the *<Continent>* Concord" (auto-named); Bloc card shows the weakest member and coldest edge — the two dissolution risks |
| Interactions | The Ledger and step 9e (§1.3); Influence growth and Resistance spawning (`03` §4.1/SIM-T08); Exposure attribution (`03` §6.1 — applies before the Meridian ×1.25 ratchet, never touches Commission Aletheia's passive tick); Silent Hegemony endgame (canon §5.4 — a Bloc is a continent that holds itself while you work the next one); MEK-BONUS (`02`); Windfall economy (`04` — budget in §7) |

> New Canon: Continental Blocs — formation/dissolution conditions, effects, drift freeze, auto-naming ("the *<Continent>* Concord"), and the once-per-continent formation Windfall (value 8), all per DIP-X1.

---

## 5. Regional modifiers (summary)

TUNING: **DIP-T20 — Diplomacy tree regional riders**

| Region | Node | Rider (exact) |
|---|---|---|
| **Ashkara** | DIP-S3 | Border Flare defusal 15 → **8 IP**; each defusal writes +1 Accord on Ashkara–Drazna |
| **Tirvala** | DIP-P3 | TIR-BONUS gravity-drift threshold ≥2 friendly neighbors → **≥1** |
| **Okaru** | DIP-A3 | OKA-BONUS op-duration surcharge +50% → **+25%** |
| **Meknara** | DIP-X1 | MEK-BONUS echo magnitude 25% → **35%** while Meknara is in a formed Bloc |

**Trigger:** as per each node. **Effect:** exact values above. **UI surface:** rider chips on the named Region panels; each modified bonus tooltip restates the new number with the doctrine source. **Interactions:** each rider binds this tree to a `02` regional bonus (ASH-, TIR-, OKA-, MEK-BONUS) and through it to event cycles, elections, Operations, or cross-region Public Confidence — the tree's mandate is the four regions whose politics is most explicitly *about other regions*.

---

## 6. Hidden cross-tree synergies

Reveal rule per the **Hidden synergy system** (New Canon in `upgrades/economy.md` §6): invisible until active, permanent once active, `source = synergy:<name>`, ticker headline + gold link line on activation.

TUNING: **DIP-T21 — Diplomacy hidden synergies**

| Synergy | Condition (all owned) | Effect (exact) |
|---|---|---|
| **The Chartered Sky** | DIP-A4 Accord Corridors + INF-D4 Backbone Peering Pacts | `corridor.cap.add +1` (cap 3 → 4) and `corridor.weight.add +0.15` (corridor weight 0.40 → 0.55, sea-grade) — the treaty lanes get their own fiber and their own timetables |
| **Debt for Friendship** | DIP-S2 Back-Channel Envoys + ECN-C3 Restructuring Board | Summits targeting an edge where either endpoint has Economy < 50 cost an additional `summit.cost.add −3` (9 → 6 IP with S3; floor 3) — the agenda is pre-agreed at the creditor committee |
| **The Long Table** | DIP-S5 The Standing Conference + any **2** Culture Doctrine nodes | auto-summit interval 90 → **60 days** — the conference becomes a season, then a habit |

**Trigger:** final qualifying purchase. **Effect:** table above. **UI surface:** ticker headline (e.g., "Spa-town secretariat announces year-round session"), gold link line between chips, synergy chip in the Doctrines tab footer. **Interactions:** binds this tree to Infrastructure (`upgrades/infrastructure.md`), Economy (`upgrades/economy.md`), and Culture (node count only); through them to the spread graph (`03` §5), the debtor-region economy (`03` §4.6), and the Ledger's drift race (§1.3).

---

## 7. Aggregates & budget audit

TUNING: **DIP-T22 — Whole-tree aggregate deltas (all 15 nodes owned)**

| Aggregate | Value | Notes |
|---|---|---|
| `spread.out.mult` / `spread.in.mult` | ×1.08 global / ×1.10 global, ×1.265 aligned | multiply per-edge Accord (to ×1.50) and W/gates |
| `inf.growth.mult` | ×1.05 near Dominated+; ×1.155 in Bloc continents (with P1) | conditional only — no unconditional growth key |
| `reach.add` | +2 (+8 while ≥8 Entente+ edges) | K_reach 1.067 → 1.267 |
| Election kit | swing +2 aligned; Levers +6 P, ×0.85 cost | stacks with Media +9 and Levers +12 |
| `grip.add` / `res.growth.mult` | +6 / ×0.90 in friendly-regime regions | P4 conditional |
| `res.spawn.mult` / `exposure.region.mult` | ×0.85 / ×0.90 in Bloc continents | X1, continent scope |
| `stab.daily.add` | +0.03 per Concord edge endpoint, cap +0.06/region | A5 |
| Heat / standing Exposure | +1 per corridor (max 3–4); +0.5 per Wrecking Summit | the tree's whole Heat story |
| Standing income | **−1 IP/month** (S5 dues) | expense, exempt from Economy's 9/month credit cap |
| Action sinks | Summits 3–12 IP each; corridors 20 IP each | `04` §5.4 minor-sink class |
| Windfall additions | ≤ 4 × 6 (first-Concord) + ≤ 6 × 8 (Bloc formation) = **≤ 72 IP ceiling** | median ≈ +25–35; see budget note |

> New Canon: **Diplomacy Windfall budget.** This tree's added Windfalls are hard-bounded at ≤ 72 IP per run (ceiling); against S5 upkeep (≈ −10/run) and typical action spend (≈ 60–120 IP of Summits and corridors), the tree is net **negative** on the IP ledger — it buys geometry, not income. `16-balancing.md` must fold the +25–35 median into the ECO-T12 ledger: run median ≈ 1,690 → ≈ 1,720, ceiling ≤ 2,050 → ≤ 2,122, median still inside canon's 1,200–2,000 band.

**Trigger:** continuous; Windfall rows at their events. **UI surface:** Reach/Heat hover itemization; World tab Accords list totals Entente+/Concord/Feud edge counts; end-of-game report gains a "treaties signed / summits convened / blocs formed" block. **Interactions:** the whole table routes through `03` §5 and §6.4; the audit note for `16-balancing.md`: full-tree spread stacking peaks at ×1.08 (out) × ×1.50 (Concord edge) × ×1.265 (aligned in) ≈ **×2.05** on a single cultivated edge before W_type/gates — deliberately comparable to a single chokepoint gate state B, earned edge by edge instead of region by region.

---

## 8. Strategy notes

Reference income: `04` ECO-T11 medians (Day 300 ≈ 400 IP earned, Day 600 ≈ 860, Day 1000 ≈ 1,510; ~70% of spend available to Doctrines).

**Build 1 — The Cocktail Circuit (relations opening).** S1 (8) + S2 (10) → S3 (15) + P2 (12). Total **45 IP**, complete ≈ Day 220 (10 Aster 2041). Summits at 9 IP / 45 d, full Ledger visibility, swing +2 wherever you thaw an edge. The correct opening on a Zarova or Khaldera start, where four of the five Day-1 Chill/Feud seeds sit within reach and every thaw is worth ×1.25 spread both ways with your Influence leading. Weakness: nothing here defends the edges you warm — Resistance rides Entente at ×1.10.

**Build 2 — The Client List (election engine).** P1 (10) + P2 (12) → P3 (18) → P4 (30). Total **70 IP**, complete ≈ Day 350 (20 Ender 2041). Election Levers at 71% base and 21 IP, +2 swing in aligned regions, and every friendly result you buy becomes +6 Grip and −10% Resistance growth until it falls. Pair with Media's Platform Algorithms branch for the +21 swing ceiling; The Directorate archetype (stronger election ops, canon §5.2) compounds it. Budget the P4 trade-off: on Brutal, hostile leans (−8) make regime falls — and their +2.0 Exposure — a real line item.

**Build 3 — The Cartographer (architecture spine).** S1 (8) + A1 (12) → A2 (18) + A3 (21) → A4 (34). Total **93 IP**, complete ≈ Day 420 (20 Maris 2042). Out-pressure ×1.08, aligned inflow ×1.265, drift at 240 d, closure events suppressed 25%, and three corridors to draw. Spend the corridors late and deliberately: one to seed an Untouched island (Maruwai or Australis), one to shortcut a continent you are strong beside, one held in reserve for the endgame region the routes never favored. Corridors into Suvarna can bypass a hostile Maylaru Straits state entirely — Infrastructure's gate mastery and this tree's edge-drawing are complements, not substitutes.

**Capstone timing.** S5 + A5 cost 115 together and land ≈ Day 750–850 at median pace; The Concordat (126) ≈ Day 1000–1100. Sequence Blocs by edge count: Meridios (4 members, 4 intra edges, two Day-1 +1 seeds) is the natural first Concord, Vespria (5 edges, one seed) second. With S5's auto-summit, A3's frozen drift, and X1's Bloc freeze, a formed Bloc is self-maintaining: ×1.10 growth, ×0.85 spawn, ×0.90 Exposure attribution across a continent is the strongest *territorial* closer in the catalog — it converts the Silent Hegemony sprint from 24 problems into 4–6.

**Pairing note.** Diplomacy draws the roads; **Security** (`upgrades/security.md`) and Culture decide what survives on them. The intended pairing is Build 3 + Culture's prevention stack (Resistance rides your Ententes at ×1.10–1.20 — vaccinate the endpoints), or Build 1 + Intelligence's tempo core for an op-light, low-Heat run: this tree's entire standing Heat is three corridor points.

---

## 9. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| DIP-T00 | Roster, costs, prereqs |
| DIP-S1..S5, DIP-P1..P4, DIP-A1..A5, DIP-X1 | Per-node effect blocks (15) |
| DIP-T18 | The Ledger of Accords (levels, multipliers, drift, seeds) |
| DIP-T19 | Diplomatic action parameters (Summit / Wrecking / Corridor) |
| DIP-T20 | Regional riders |
| DIP-T21 | Hidden synergies |
| DIP-T22 | Whole-tree aggregates & Windfall budget |
