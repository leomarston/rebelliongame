# VEIL — 06 Resistance

> **Owns (per canon §7):** cell lifecycle, AI behavior, protest/exposé/reclaim actions, counterplay, leaders.
> **Depends on:** `00-canon.md` (names, meters, states); `03-simulation.md` (daily Resistance math §4.2, weekly planning pass SIM-T08, modifier stack, RNG discipline); `02-world-atlas.md` (tags, Notables, adjacency); `04-influence-economy.md` (op costs ECO-T09, comeback hooks ECO-T14); `07-politics-elections.md` (election resolution); `08-events-*.md` (event hosting); `09-news-feed.md` (headline templates).
> All numeric constants live in `TUNING:` tables `RES-T01` … `RES-T14`, consolidated by `16-balancing.md`.

The organization's true opponent is not Commission Aletheia. It is a nineteen-year-old with a mimeograph and a grievance you priced at zero.

---

## 0. Scope, ownership, and the division of labor with 03

`03-simulation.md` owns the *arithmetic* of Resistance: the daily growth/decay formula (03 §4.2.1), the daily Front leak (03 §4.2.2), and passes 1–2 of the weekly planning gate — spawn rolls and organic spread rolls (03 §4.2.3, SIM-T08). This document owns the *organism*: what a resistance network is, what it does with the weekly action budget 03 hands over ("1 action per Movement+"), who leads it, how it hides, how it coordinates, how it dies badly, and how the player fights it. Every RNG draw defined here occurs inside 06's action pass on the `resistance` stream, after 03's spawn and spread passes, in canonical region index order — this keeps SIM-T03's draw-site registry intact.

**One network per region.** A region's Resistance stat (canon §3.2, 0–100) *is* its network's strength. There is never more than one network object per region; "crushing a cell" means driving that number down, not deleting an entity from a list. All state defined in this document (leader, detection, posture, telegraph, Martyrdom) hangs off the region record and saves with it (schema hooks in `15-architecture.md`).

> New Canon: Exactly one resistance network object exists per region; its Strength is the region's Resistance stat, with no second bookkeeping scale.

---

## 1. Lifecycle: the organization ladder

### 1.1 Reconciling the two scales

Early pitch material described the ladder as "Cell (str 1–20) → Movement (20–60) → Front (60–100)." Canon §6 states resistance "organizes at thresholds 20/40/60 into **Cell → Movement → Front**," and 03 fixed hysteresis (gain 20/40/60, lose below 15/35/55, SIM-T07). These are reconciled as follows, and the canon thresholds are authoritative:

- The pitch's "Cell str 1–20" is the **forming band**: Resistance 0.001–19.999, where a network exists but has not yet *organized*. This document names that stage **Embers**.
- The pitch's "Movement 20–60" conflated two canon bands. Per canon, the network **organizes into a Cell at 20** and **into a Movement at 40**. The organized Cell band is 20–39.999; the Movement band is 40–59.999.
- "Front 60–100" matches canon exactly (organizes at 60; the region shows **Defiant** at Resistance ≥60 per canon §3.2).

> New Canon: The pre-organization stage (Resistance 0.001–19.999) is named **Embers**. The full ladder is Embers → Cell (20) → Movement (40) → Front (60), with 03's hysteresis (lose below 15/35/55). The pitch-era "1–20 / 20–60 / 60–100" banding is retired in favor of this mapping.

### 1.2 Stages and capabilities

**Trigger:** stage is re-derived daily in 03 tick step 7b from the Resistance stat with hysteresis; tier-up spawns a Flashpoint and a news item (03 §4.2.1). **Effect:** capabilities per RES-T01. **UI surface:** tier badge (none/Cell/Movement/Front) on the Region panel Resistance card; map color per canon §5.6; Flashpoint pulse on tier-up. **Interactions:** tier multiplies daily growth (SIM-T07 1.00/1.15/1.30/1.50); Front doubles Influence erosion (SIM-T05) and drains Public Confidence −0.15/day (SIM-T12); Movement+ receives the weekly action budget (03 §4.2.3); Front leaks daily along edges (03 §4.2.2).

TUNING: **RES-T01 — Lifecycle stages, thresholds, capabilities**

| Stage | Resistance band (gain / lose) | Weekly behavior | Capabilities unlocked | Detection default | Map/UI |
|---|---|---|---|---|---|
| **Embers** | 0.001–19.999 / dissolves at 0 | none (03 daily growth only) | grows; accrues no telegraphs; cannot act | Hidden | no map change; Region panel shows "no confirmed network" |
| **Cell** | ≥20 / <15 | 1 posture (deterministic, no draw): **Agitate** or **Lie Low** | postures; leader assigned (§7); counts toward spawn-pressure on neighbors (SIM-T08 +0.03 term at R≥40 only — Cells do not) | Suspected (tier-up Flashpoint is public) | tier badge; Flashpoint on formation |
| **Movement** | ≥40 / <35 | 1 catalog action (1 draw) | actions: Protest, Recruit Drive, Exposé*, Sabotage, Proliferate, Consolidate, Campaign*; organic spread P=0.35 (SIM-T08); Concord membership (§8) | Suspected | badge; red blend deepens (Contested rules per canon §3.2) |
| **Front** | ≥60 / <55 | 1 catalog action (1 draw) | all Movement actions + General Strike, Uprising; organic spread P=0.55; daily edge leak (03 §4.2.2); erosion ×2 (SIM-T05) | Suspected | **Defiant** red; badge; PC drain active |

\* Exposé and Campaign have extra eligibility gates (§4).

Posture effects (Cells only; chosen deterministically: **Lie Low** if a Counter-Sweep resolved in-region within 14 days or the network's Concord issued a warning (§8), else **Agitate**):

TUNING: **RES-T01b — Cell postures**

| Posture | Effect (7 days, region scope, source `resistance:<region>`) |
|---|---|
| Agitate | `res.growth.add +0.02` |
| Lie Low | Detection Score accrual ×0.5 (§10); `res.growth.mult ×0.9` |

> New Canon: Cell postures Agitate / Lie Low with the deterministic selection rule above.

---

## 2. Spawn model

### 2.1 Base weekly spawn (owned by 03, cited for completeness)

Pass 1 of the weekly planning gate rolls once per Resistance-0 region (SIM-T08): `P = 0.02 + 0.06·(Stability < 40) + 0.06·(Influence ≥ 40 ∧ PublicConfidence < 50) + 0.03 × min(2, #neighbors R ≥ 40)`, × `K_diff.resSpawn`; Brutal/Mythic add +0.04 to the single eligible region with the lowest Stability (canon §5.3: smarter resistance targets your weakest regions). Success sets Resistance = 5.000 and spawns a Flashpoint. The two canon emergence drivers are already inside this formula: **low Stability** (+0.06) and the **occupied feeling** — high Influence with low Public Confidence (+0.06).

### 2.2 Situational spawn modifiers (owned by 06)

**Trigger:** the world events below. **Effect:** each writes a `res.spawn.add` modifier (new key, below); pass 1's P gains `+ Σ res.spawn.add (region scope)` immediately before the `K_diff.resSpawn` multiplier, and the pre-difficulty total is clamped to **0.30**. Forced spawns bypass the roll entirely (deterministic guard around zero draws — legal per 03 §2.2's draw discipline, same pattern as ECO-T14's Windfall of Necessity). **UI surface:** none directly (the causes each have their own UI); with any Intelligence-tree detection node owned, the Region panel Resistance card lists active `res.spawn.add` sources as "unrest drivers." **Interactions:** Exposure/events (exposé aftermath), elections/07 (Stolen Ballot), Operations (Iron Response counts Counter-Sweeps), Security Doctrine (crackdown nodes), the Liberated state (§5), the hydra mechanic (§6).

> New Canon: Modifier key `res.spawn.add` (unit: probability added to the SIM-T08 weekly spawn roll, region scope; applied before `K_diff.resSpawn`; total P pre-difficulty clamped at 0.30). This row must merge into 03 §3.3's registry and SIM-T08 via `16-balancing.md`.

TUNING: **RES-T02 — Situational spawn modifiers and forced spawns**

| Source | Trigger (exact) | `res.spawn.add` | Duration / stacking |
|---|---|---|---|
| Exposé aftermath | any exposé event or Exposé action resolves in region | +0.06 | 60 d, REFRESH |
| Exposé echo | region adjacent (any edge) to the exposé's region | +0.03 | 30 d, REFRESH |
| Stolen Ballot discovered | The Stolen Ballot scandal fires (07 POL-T13 detection; see §12.2) | **forced spawn R = 8.000** (skip roll) if R = 0, plus +0.10 | 90 d, REFRESH |
| Iron Response | ≥2 Counter-Sweep resolutions (any outcome) in the same region within trailing 60 d | +0.04 | 90 d, REFRESH |
| Crackdown doctrine | any Security-tree node tagged `crackdown` active while region PC < 40 (node lists in `upgrades/security.md`) | +0.02 | while condition holds |
| Liberated neighbor | region adjacent to a Liberated region | +0.05 | while neighbor Liberated |
| Martyrdom | region Martyrdom stacks > 0 (§6) | +0.03 × stacks | while stacks held |

> New Canon: The seven situational spawn sources above, including the names **Iron Response** and **Stolen Ballot**, and the forced-spawn seed R = 8.000.

### 2.3 Where the first cells appear (design intent, not mechanics)

With Day-1 stats from the atlas, the highest organic spawn pressure sits in Ostrenia (Stability 48 falling under Wage Strikes), Awran (38), Drazna (42) — before the player touches anything. The player's own expansion then manufactures the occupied-feeling term wherever Influence outruns Public Confidence. The design goal: the first Embers appear between Day 40 and Day 120 on Standard whether or not the player misplays; *which* region is the player's fault.

---

## 3. The weekly resistance planning tick

**Trigger:** weekly gate (`day mod 7 == 0`), 03 tick steps 9a–9b. **Effect:** the ordered passes below. **UI surface:** consequences surface as Flashpoints, ticker headlines, and Region panel changes; the pass itself is invisible. **Interactions:** consumes 03's spawn/spread output; feeds Exposure (exposés), Stability/Economy (actions), elections (Campaign), news feed (every public act).

Order is normative (all on the `resistance` stream; region index order within each pass; zero draws outside the sites named):

```
PASS 1  SPAWN            (03 owns; SIM-T08 + Σ res.spawn.add; 24 draws)
PASS 2  ORGANIC SPREAD   (03 owns; P=0.35/0.55 for R≥40; target by 03's score formula)
PASS 3  NETWORK UPKEEP   (06; deterministic, no draws)
        a. recompute Concords (§8) and issue Lie-Low warnings
        b. assign Cell postures (RES-T01b rule)
        c. execute telegraphed actions due today (§3.1)
PASS 4  LEADER ASSIGNMENT (06; 1 draw per network that organized to Cell since the
        previous gate and has no leader: Notable-alignment roll, §7.2)
PASS 5  ACTIONS          (06; per Movement/Front without a pending telegraph,
        in region index order: score the catalog (RES-T04, deterministic),
        1 draw → weighted pick, then execute now or telegraph per RES-T03)
```

### 3.1 Telegraphs (the counter-window)

Small actions execute at the gate that picks them. Heavy actions — **General Strike**, **Uprising**, and every action in a Concord synchronized week (§8) — are *telegraphed*: chosen at gate G, executed at gate G+7. During the window the player can break them (drop the network below its tier floor and the telegraph cancels; specific counters in §11). Telegraph visibility depends on detection state (§10): Revealed shows the action type and due date on the Region panel and as an amber ring on the Flashpoint; Suspected shows only "activity spike"; Hidden shows nothing. The Research Doctrine node **Cell Weather** (RES-F3) upgrades Suspected to full telegraph text in its watch-pinned regions (node card owned by `upgrades/research.md`; this hook is part of that node's contract).

> New Canon: The telegraph system — heavy actions resolve one weekly gate after selection; cancellation condition = network falls below its current tier's hysteresis floor before the due gate.

---

## 4. Action catalog

**Trigger:** Pass 5 selection (or a due telegraph in Pass 3c). **Effect:** per RES-T03; magnitudes marked ×F apply ×1.5 when the actor is a Front. All timed effects write modifiers with `source: "resistance:<region>"`. **UI surface:** every executed action posts a ticker headline (09 template family per §12.3), most spawn or feed a Flashpoint, and the Region panel Resistance card logs the last three actions. **Interactions:** listed per row; Exposure interplay per canon §3.8; Flashpoint escalation per SIM-T25 (source types reused: exposé actions use source `exposé`, all others `crisis`).

TUNING: **RES-T03 — Resistance action catalog**

| Action | Eligibility | Timing | Exact effect | Flashpoint | Interacts with |
|---|---|---|---|---|---|
| **Protest** | Movement+ | immediate | Stability −2.000 ×F; PublicConfidence −1.000 ×F; `res.growth.add +0.03` self 14 d | crisis | Stability→WSI; `civic-protest` tag (+20% growth); Flashpoints |
| **Recruit Drive** | Movement+ | immediate | `res.growth.add +0.08` self 21 d; Detection Score accrual +2.0/day for 21 d (§10) | — | detection; hydra respawn growth (§6) |
| **Exposé** | Front; or Movement with Archivist leader, aligned Journalist, or `press-freedom` tag | immediate | Exposure +N, N = clamp(1 + floor(R/25), 1, 5) (+1 more from `press-freedom` / Arlenne rider, per atlas — still capped 5 at source, atlas riders add beyond base); RES-T02 aftermath + echo modifiers apply | exposé | Exposure & phases; Intelligence Activity (+15 recent-exposé, SIM-T13); The Meridian Files |
| **Sabotage** | Movement+ | immediate | Infrastructure −3.000 ×F one-time; `econ.monthly.add −1` region 60 d; Stability −1.000 | crisis | Infrastructure→K_F influence damping (SIM-T04); Economy→WSI |
| **General Strike** | Front | telegraphed | Stability −3.000; `econ.monthly.add −3` region 60 d; region excluded from Windfall placement draws 30 d | crisis | Economy; Windfall economy (04); Solmara/Ostrenia strike storylines (02) |
| **Proliferate** | Movement+ | immediate | target = adjacent region with highest 03 spread score (+Brutal bias, §9); target R +2.000 (seed to 5.000 if R=0); `res.growth.add +0.04` target 30 d; Weaver leader: +3.000 / +0.06 | — on target if seeded | adjacency/routes (Gray Corridor ×2 cuts both ways); spawn model |
| **Consolidate** | Movement+ | immediate | `res.growth.add +0.02` self 7 d; Detection Score accrual ×0.5 for 7 d | — | detection; the safe default when every other utility is low |
| **Campaign** | Movement+ with Tribune leader; election in region ≤120 d | immediate | Ember slate vote share +2 pp (stacking; §12.2) | — | elections (07); news feed |
| **Uprising** | Front; R ≥70; region Stability <50 OR Martyrdom ≥2; ≥ unlock day (RES-T13); 1 per region per cooldown | telegraphed | see §5.1 | crisis | Influence erosion; Liberated state; Exposure |

Notes:
- Exposé magnitude examples: R 45 → +2; R 78 → +4; R 100 → +5. The canon +1..+5 band (canon §6, SIM-T16) is never exceeded at source; atlas surcharges (`press-freedom`, ARL-BONUS) apply per the atlas's own text.
- Actions are deterministic in effect once selected — the only RNG is the selection draw. This keeps replays stable and makes counterplay legible.

> New Canon: The nine action names above (Protest, Recruit Drive, Exposé, Sabotage, General Strike, Proliferate, Consolidate, Campaign, Uprising) and their RES-T03 numbers; exposé magnitude formula `clamp(1 + floor(R/25), 1, 5)`.

---

## 5. Uprising, reclaim, and the Liberated state

### 5.1 Uprising

**Trigger:** RES-T03 eligibility; telegraphed 7 days. **Effect on execution:** one-time Influence −6.000, Stability −8.000, PublicConfidence −4.000 in the region; a 21-day **Uprising** regional event begins: `inf.erosion.mult ×1.5` (region) + `res.growth.add +0.10` (region); a crisis Flashpoint spawns with a fresh clock. **UI surface:** telegraph ring (if visible per §10), full-width ticker headline, Region panel event chip "UPRISING", map region flickers between Defiant red and Contested amber. **Interactions:** Influence erosion (SIM-T05 terms stack with the ×1.5 — a Front's ×2 doubling applies too); Stability→WSI; the Liberated check below; Velgrad/Ashkara governance (an Uprising can push Stability under the coup/annulment thresholds in 02 §4.5/§4.11).

Counter-window: if the network drops below 55 (Front dissolves) before the due gate, the telegraph cancels (§3.1). During the 21-day event, a successful Counter-Sweep ends the event early in addition to its normal payload.

TUNING: **RES-T10 — Uprising & Liberated state machine**

| Constant | Value |
|---|---|
| Uprising execution deltas (Influence / Stability / PC) | −6.000 / −8.000 / −4.000 |
| Uprising event duration / effects | 21 d / `inf.erosion.mult ×1.5` + `res.growth.add +0.10` (region) |
| Uprising cooldown per region | per RES-T13 (90 d Standard) |
| `everDominated` flag | set permanently the first day region Influence ≥ 60 |
| Liberated entry condition (daily check, tick step 7b) | `everDominated` AND Influence < 10 AND Resistance ≥ 40 |
| Liberated entry one-time | Exposure +2.0 (region-attributed; fires max 2× per region per run); PC +8.000; news |
| Liberated ongoing | if R > 50: R −0.10/day (drifts toward 50; 03 growth formula suspended); `stab.daily.add +0.15` region 90 d; `intel.daily.add +0.15` while Liberated; `spread.in.mult ×0.5` while Liberated |
| Liberated exit | Influence ≥ 25 OR Resistance < 20 → normal state ladder resumes |

### 5.2 How reclaim actually happens (canon §3.2 made exact)

Canon defines **Liberated** as "region was Dominated+, then Resistance forced Influence <10." Exactly: the day a region's Influence first reaches 60, the permanent flag `everDominated` is set. Thereafter, on any day where Influence < 10 **while Resistance ≥ 40** (a Movement or Front exists to do the forcing), the region enters **Liberated** — bright red, broken-chain icon, canon color `#d64541`. If Influence merely decays below 10 with Resistance < 40, that is neglect, not liberation: the region shows the ordinary Foothold/Untouched ladder.

There is no "reclaim" dice roll. Reclaim is the composite the whole system builds toward: Front erosion (0.004×R ×2, SIM-T05) + Uprising spikes (−6.000 each) + Stability collapse erosion grind Influence down until the threshold check trips. The movement then *governs*: Resistance sags toward 50 (street energy becomes ministries), Stability recovers, and the region becomes the hardest re-entry on the map (`intel.daily.add +0.15`, halved spread-in) — plus it hands the player 04's Regroup comeback objective (ECO-T14).

> New Canon: The `everDominated` flag and the exact Liberated entry/exit/ongoing rules in RES-T10, including the Resistance ≥ 40 "forcing" requirement and the +2.0 Exposure entry spike (max twice per region per run).

- **UI surface:** broken-chain icon per canon; Region panel banner "LIBERATED — the organization's era here is a museum exhibit"; end-of-game report counts liberations.
- **Interactions:** comeback economy (04 Regroup objective), spawn model (Liberated-neighbor +0.05, RES-T02), Exposure, map states, Eradication defeat check (a run of liberations is how the resistance wins the game for the world).

---

## 6. The hydra principle: Martyrdom

Crushing a network without healing the grievances that built it makes the next one stronger. This is a per-region counter, not a metaphor.

**Trigger (gain +1 stack, cap 5):**
1. A network loses a tier (crosses a hysteresis floor) or dissolves to R = 0 within 30 days after a successful Counter-Sweep or Leverage Dossier in that region, **while grievances are unhealed** — unhealed = Stability < 55 OR (Influence ≥ 40 AND PublicConfidence < 50) on the day of the tier loss.
2. A resistance leader is neutralized by Leverage Dossier while grievances are unhealed (also flags the successor **Martyr's Name**, §7.3).
3. An Uprising is broken by ops (network forced below 55 during the telegraph or the 21-day event) — this one stacks regardless of grievance state.

**Effect (per stack, while held):** `res.spawn.add +0.03` (RES-T02 row); respawn seed rises — a spawn or forced spawn in the region sets R = 5.000 + 3.000 × stacks (at 5 stacks the network is born at 20.000: it organizes as a Cell the day it appears); for 60 days after any respawn, `res.growth.mult ×(1 + 0.10 × stacks)`; at stacks ≥ 3 the next assigned leader gets trait potency 2 (§7.3).

**Decay (−1 stack):** 90 consecutive days (Standard; RES-T13 varies) with Stability ≥ 55 AND PublicConfidence ≥ 50 AND no Counter-Sweep resolution in the region during the window. A successful Financial Injection in the region credits 30 days toward the current window (fix the sewers, shorten the memory). Stacks never decay while the region is Liberated.

TUNING: **RES-T08 — Martyrdom (hydra) constants**

| Constant | Value |
|---|---|
| Stack cap | 5 |
| Grievance test (unhealed) | Stability < 55 OR (Influence ≥ 40 ∧ PC < 50) |
| Suppression association window | 30 d after Counter-Sweep / Leverage Dossier success |
| Spawn bonus per stack | `res.spawn.add +0.03` |
| Respawn seed | R = 5.000 + 3.000 × stacks |
| Respawn growth bonus | `res.growth.mult ×(1 + 0.10 × stacks)`, 60 d |
| Leader potency 2 threshold | stacks ≥ 3 |
| Decay window (Standard) | 90 d at Stability ≥ 55 ∧ PC ≥ 50 ∧ no Counter-Sweep |
| Financial Injection credit | +30 d toward current decay window |

- **UI surface:** hidden by default; once the player owns any Intelligence-tree detection node, or after the region's first hydra respawn, ember-pip icons (1–5) appear under the Region panel Resistance row. Tooltip: "The graves recruit."
- **Interactions:** Operations (Counter-Sweep/Dossier are the triggers — the tools of suppression are the fuel), spawn model (RES-T02), leaders (potency, Martyr's Name), Stability/PC (the only exits), Financial Injection (the redemption arc priced at 18 IP).

> New Canon: The Martyrdom mechanic exactly as specified in RES-T08, including the name.

---

## 7. Leaders

Every organized network (Cell+) has exactly one named leader. Leaders do not add new dice; they bend the network's action weights and effect magnitudes, and they give Leverage Dossier something to aim at.

### 7.1 Assignment

**Trigger:** Pass 4, the first weekly gate after a network organizes at 20 (or after a 30-day vacancy following neutralization). One draw: if the region's **alignable Notable** (RES-T06) is alive/un-neutralized, P = 0.40 that they take the helm; otherwise (or on a miss) a procedural leader is generated from the continent name pools (RES-T06b; given-name and surname picked by two index reads off the same draw — one decision, one draw, per 03 §2.2). **Effect:** leader record `{name, trait, potency}` attached to the network; an aligned Notable becomes a *hostile Notable* — a valid Leverage Dossier target (SIM-T20 target validity). **UI surface:** leader dossier card (name, trait, tenure) on the Region panel Resistance card — visible only at Revealed (§10); ticker headline on assignment ("a name starts appearing on walls") only if Suspected+. **Interactions:** Operations (Dossier targeting), hydra (§6 succession), atlas Notables (02), AI weights (§9).

### 7.2 Alignable Notables (from the atlas)

TUNING: **RES-T06 — Notable alignment (P = 0.40 on assignment; trait fixed as listed)**

| Region | Alignable Notable | Trait | Region | Alignable Notable | Trait |
|---|---|---|---|---|---|
| Arlenne | — (procedural only) | — | Chandara | Rukmini Chal | Tribune |
| Norvela | Espen Vorn | Archivist | Tsingara | Tan Meixu | Ghost |
| Solmara | Salvo Marchen | Quartermaster | Maylaru | Dewi Naru | Quartermaster |
| Kestrel Isles | Marged Croft | Archivist | Okaru | Yui Kanaza | Archivist |
| Velgrad | Vesna Orlic | Archivist | Kwahari | Baraka Simel | Firebrand |
| Ostrenia | Tomasz Vilk | Firebrand | Mbaza | Ifeko Balu | Archivist |
| Tirvala | Dovile Kraste | Firebrand | Zerimba | Josea Tumba | Tribune |
| Drazna | Mirela Doku | Ghost | Sonhara | Ayo Demsi | Weaver |
| Awran | Saran Odval | Weaver | Australis | Commissioner Roy Tanager | Tribune |
| Qassara | Laila Menassa | Archivist | Maruwai | Tama Aroturi | Firebrand |
| Meknara | Selin Marwa | Firebrand | Patagora | Bruno Talarico | Tribune |
| Ashkara | Ayla Vezir | Archivist | Corvado | Zeca Morim | Firebrand |

Arlenne's Notables are all establishment figures (a judge, a president, a hedge titan); its networks are always procedurally led — the money capital's dissent is anonymous by profession.

### 7.3 Traits

Procedural leaders draw their trait uniformly from the first six rows (same single Pass-4 draw, third index read). **Potency 1** is the listed effect; **potency 2** (granted at Martyrdom ≥ 3, or when the network first reaches Front) doubles every numeric component of the trait.

TUNING: **RES-T05 — Leader traits (potency 1 values)**

| Trait | Action-weight changes (×, applied in RES-T04) | Effect changes | Detection interaction (§10) |
|---|---|---|---|
| **Firebrand** | Protest ×2, Uprising ×2 | Protest deltas ×1.25 | accrual +0.3/day (loud) |
| **Archivist** | Exposé ×2 | Exposé eligible at Movement regardless of tag; magnitude +1 (still capped 5) | — |
| **Quartermaster** | Sabotage ×2, General Strike ×2 | Sabotage deltas ×1.5; `res.decay.add −0.02` region while leading | — |
| **Ghost** | Protest ×0.5 | `op.success.add −10, scope opType:Counter-Sweep`, region, while leading | accrual −1.0/day (floor 0.1/day) |
| **Weaver** | Proliferate ×2 | Proliferate riders per RES-T03; Concord minimum size −1 (§8) | — |
| **Tribune** | Campaign ×2, Protest ×0.5 | Campaign +2 pp becomes +3 pp | — |
| **Martyr's Name** (succession only, §6) | all weights ×1.15 | all action deltas ×1.15; `res.growth.add +0.02` while leading; on this network's dissolution: Martyrdom +1 extra | — |

**Neutralization:** a successful Leverage Dossier removes the leader and applies SIM-T22's leader payload (`res.growth.mult ×0.7`, region, 90 d). The seat stays vacant 30 days (network acts with no trait modifiers), then Pass 4 refills it — through the hydra rules if grievances were unhealed. Aligned Notables, once neutralized, never return (canon: Leverage Dossier "neutralizes"); the region falls back to procedural leaders for the rest of the run.

> New Canon: The seven leader traits and names, the potency system, the 0.40 alignment probability, the RES-T06 alignment table, and the 30-day vacancy rule.

### 7.4 Procedural name pools

TUNING is not marked here — names are content, not tuning. One given name + one surname from the network's continent row (64 combinations per continent; collision with a living leader re-indexes forward, deterministic).

**RES-T06b — Name pools (original; no real-world persons)**

| Continent | Given names | Surnames |
|---|---|---|
| Vespria | Maren, Colwyn, Sabine, Torvald, Elin, Aldric, Petra, Joris | Vessler, Cormane, Aldenau, Fenwyck, Brandt, Solvei, Marchetti, Duvane |
| Zarova | Mirek, Zorana, Pavle, Ilinka, Stanko, Vera, Bogdan, Lidia | Drazek, Volanov, Kresmir, Ostrova, Tarnov, Belic, Zoric, Havlen |
| Khaldera | Nazem, Samra, Kadir, Yalda, Rihan, Noor, Basir, Amal | Sarwan, Qadira, Melouk, Hazrat, Douani, Rasheq, Tamrun, Ashwari |
| Suvarna | Arun, Meiling, Kavya, Haruto, Nirmal, Xiulan, Priya, Kenji | Devala, Shenrao, Watanari, Chindra, Liqun, Marasan, Okabe, Tanveri |
| Tembala | Tendé, Amara, Kofi, Zanele, Idriss, Femi, Nia, Sekou | Mokande, Balewa, Serwane, Onyeka, Tumbari, Kasembe, Adjovi, Ndalo |
| Meridios | Bronte, Camilo, Hana, Rangi, Luz, Wiremu, Thiago, Elena | Terewa, Ostrello, Carvalho, Prentiss, Aroha, Vellano, Talbot, Marisco |

---

## 8. Coordination: the Concord

Cells whisper across borders. Enough of them whispering in step becomes a strategy.

**Trigger:** Pass 3a, weekly. A **Concord** is any graph-connected component (land borders + sea/air routes, gate state ignored — couriers, not containers) of networks at Movement+ whose size ≥ the difficulty minimum (RES-T13; base 3, −1 if any member has a Weaver leader). Membership recomputed every gate; a component splitting dissolves its Concord silently. **Effect:**

1. **Synchronized weeks.** Every N days (RES-T13 cadence; Standard 28, i.e., every 4th gate) all members skip individual selection: the action type with the highest *summed* utility across members is chosen (deterministic, zero draws), each member executes it against its own region, effects ×1.25, and all executions are telegraphed to the next gate (§3.1) — the ominous quiet week before a coordinated blow.
2. **Pooled exposé.** If the synchronized action is Exposé, members publish one combined story: a single Exposure event of `min(5, Σ individual magnitudes)` (canon's +1..+5 band respected) attributed to the highest-R member's region; every member region still receives RES-T02 aftermath modifiers.
3. **Warning net.** A Counter-Sweep success against any member puts every other member into Lie Low posture (Cells) and Detection Score accrual ×0.5 (all members) for 14 days.

TUNING: **RES-T09 — Concord constants**

| Constant | Value |
|---|---|
| Minimum size (Standard) | 3 Movement+ networks (connected); −1 with any Weaver |
| Synchronization cadence (Standard) | every 28 days (gates where `day mod 28 == 0`) |
| Synchronized effect multiplier | ×1.25 per member |
| Pooled exposé | one event, `min(5, Σ magnitudes)` |
| Warning-net effect / duration | detection accrual ×0.5 + Cell Lie Low / 14 d |

- **UI surface:** thin red filaments arc between member regions on map hover of any member; World sheet → World tab shows "Coordinated networks: n"; synchronized telegraph weeks tint all member Flashpoints amber.
- **Interactions:** adjacency graph and routes (02 — the Gray Corridor and `trade-hub` regions make superb Concord spines), detection (§10), Operations (breaking one member below Movement can drop the component under minimum size and dissolve the whole Concord — the surgical counter), leader traits (Weaver).

> New Canon: The Concord coordination mechanic and all RES-T09 values.

---

## 9. Resistance AI: target and action selection

The AI is a utility table, not a plan. It reads the world each gate and does the most painful legal thing — sharper knives on higher difficulties.

**Trigger:** Pass 5 per acting network. **Effect:** compute U per eligible action (below), clip at min 1, raise to the difficulty exponent γ (RES-T13), one draw → weighted pick. **UI surface:** none directly (the pick surfaces as telegraph/action); with Cell Weather (RES-F3) owned, the Region panel shows the top-2 utilities as "assessed intent" in watch-pinned regions. **Interactions:** every stat it reads; difficulty (γ and bias terms); leaders (weight multipliers from RES-T05); Concord (overrides selection on synchronized weeks).

TUNING: **RES-T04 — Action utility formulas**

| Action | Utility U (before leader ×, before γ) |
|---|---|
| Protest | 20 + 0.4 × (50 − Stability) + 10·(`civic-protest` tag) |
| Recruit Drive | 25 + 0.6 × max(0, 55 − R) |
| Exposé | 15 + 0.2 × Exposure + 15·(`press-freedom`) + 10·(meridianFormed) |
| Sabotage | 10 + 0.2 × Infrastructure + 15·(Influence ≥ 60) |
| General Strike | 15 + 0.15 × Economy + 10·(Influence ≥ 60) |
| Proliferate | 10 + 0.3 × (best neighbor spread score, 03 formula) |
| Consolidate | 18 − 0.1 × R (floor 1) |
| Campaign | 30 + 0.2 × R (Tribune + election ≤ 120 d only) |
| Uprising | −20 + 0.5 × R + 8 × Martyrdom + 20·(everDominated) + 0.3 × (70 − Stability) |

**Brutal/Mythic biases** (canon §5.3 "smarter resistance," extending 03's weakest-Stability spawn bonus): (a) *weakest link* — define the player's weakest region as the Entrenched+ region with the lowest margin `Influence − Resistance`; any action or Proliferate target that hits it gets +15 utility (Proliferate adds the bias into the 03 target score comparison as a tie-breaking overlay without altering 03's formula for other difficulties); (b) *blood in the water* — Exposé +10 utility while Exposure ≥ 60; (c) *chokepoint sense* — Proliferate +8 utility when the best target hosts a chokepoint (Maylaru, Qassara, Kestrel Isles): a Defiant host flips the gate against you (SIM-T18).

- Sanity rails (all difficulties): a network never picks Uprising while its own telegraph would be cancellable by an already-resolving Counter-Sweep in-region (it can read the Operations that are public knowledge — ops in their final 3 days with the region targeted); Consolidate is the guaranteed fallback when nothing else is eligible.

> New Canon: The RES-T04 utility table, the difficulty exponent selection scheme, and the three Brutal/Mythic bias terms.

---

## 10. Hidden vs. revealed: the detection game

A network has one of three detection states. **Hidden** — you don't know it exists. **Suspected** — you know *something* is there (tier-up Flashpoints are public knowledge; canon §3.7). **Revealed** — you hold the dossier: exact strength, leader, intent.

**Trigger:** Detection Score (0–100, per network, deterministic — zero RNG) accrues daily in tick step 7b alongside the Resistance update. **Effect:**

```
accrual/day = (0.6 + 0.02 × Influence_region + Σ res.detect.add) × posture/leader/action multipliers
Score ≥ 50  → Suspected      Score ≥ 100 → Revealed (latches; never regresses)
Organizing at 20 (public Flashpoint) → at least Suspected immediately
Counter-Sweep success in region      → Revealed immediately (SIM-T22 "reveals hidden cells")
```

> New Canon: Modifier key `res.detect.add` (pts/day of Detection Score, global or region scope; written by Intelligence-tree and Research-tree Doctrine nodes — node lists owned by `upgrades/intelligence.md` / `upgrades/research.md`). Detection Score and the Hidden/Suspected/Revealed ladder as specified here; Revealed is permanent per network (a dissolved network's successor starts fresh at Hidden).

TUNING: **RES-T07 — Detection constants**

| Constant | Value |
|---|---|
| Base accrual | 0.6/day |
| Influence term | +0.02 × region Influence /day |
| Suspected / Revealed thresholds | 50 / 100 |
| Recruit Drive rider | +2.0/day, 21 d |
| Lie Low / Consolidate / Concord warning | accrual ×0.5 for the stated durations |
| Ghost leader | −1.0/day (floor 0.1/day) |
| Firebrand leader | +0.3/day |
| Reveal on Counter-Sweep success | immediate (03 SIM-T22) |
| What Revealed unlocks | exact R + trend on Region panel; leader dossier; telegraph text (§3.1); leader = valid Leverage Dossier target; `op.success.add +5, scope opType:Counter-Sweep`, region, while Revealed |

**UI states (both worlds):**

- *Hidden:* map unchanged; Region panel Resistance row reads "no confirmed network" — but the dI/day breakdown's erosion row shows **"unattributed friction"** in italic red once hidden R ≥ 8 (erosion math doesn't lie; a sharp player reads the drag before the dossier exists).
- *Suspected:* Resistance row shows a band ("est. 20–40") not a number; tier badge with a "?"; Flashpoint present; telegraphs show as "activity spike."
- *Revealed:* full number + trend arrow, leader card, telegraph text, ember pips (Martyrdom) if any Intelligence detection node owned; Counter-Sweep launcher shows its +5 in green.

- **Interactions:** Operations (Counter-Sweep both consumes and produces detection; Leverage Dossier requires Revealed), Doctrines (Intelligence tree = accrual, Research tree = interpretation via Cell Weather RES-F3), postures and traits (§1.2, §7.3), Concord warning net (§8), news feed (Hidden networks generate no headlines — silence is information).

---

## 11. Player counterplay matrix

Every resistance action against every counter-tool. Op costs are ECO-T09 base IP (repeat-op surcharge ECO-T10 applies); op payloads are SIM-T22; Doctrine node specifics live in `upgrades/*.md` — the keys named here are the contract those docs must fulfill. **Second-order consequences are the point of this table:** almost every counter feeds Martyrdom, Heat, or Exposure. Suppression is a loan.

**Trigger:** player choice, any time. **Effect:** per cell below. **UI surface:** ops launcher (Region panel / Operations tab); Doctrines tab. **Interactions:** Operations, Doctrines, hydra (§6), Exposure, Cohesion (each active op −0.02/day, SIM-T14).

TUNING: **RES-T11 — Counterplay matrix (costs, effects, second-order consequences)**

| Resistance action | Counter-Sweep (12 IP, 10 d) | Leverage Dossier (35 IP, 20 d) | Disinformation (20 IP, 10 d) | Media Blitz (8 IP, 6 d) | Financial Injection (18 IP, 8 d) | Doctrine / policy lever |
|---|---|---|---|---|---|---|
| **Protest** | R′ = max(0, 0.75R − 5) removes the muscle. 2nd-order: Iron Response (+0.04 spawn) if repeated; Martyrdom risk if grievances unhealed | decapitate a Firebrand: Protest weight ×2 gone, `res.growth.mult ×0.7` 90 d. 2nd-order: Martyrdom +1 if unhealed; failure `res.growth.add +0.05` 30 d | weak (streets are visible) | PC +1.2/day 8 d blunts the −1.0 PC hit and shrinks U_occ. 2nd-order: decay tail −0.4/day 12 d | Stability +0.15/day 60 d attacks the (50−S) utility term | Security `res.decay.add`; **crackdown nodes trade decay now for `res.spawn.add +0.02` later (RES-T02)** |
| **Recruit Drive** | strong — the +2/day detection rider means you likely see it; sweep before the 21 d of +0.08 growth compounds | Ghost/Weaver removal slows the whole engine | no | no | indirect (S/PC starve U_S, U_occ) | Intelligence `res.detect.add` catches Drives early; Culture nodes `res.growth.mult ×0.9` |
| **Exposé** | pre-empt: sweeping an Archivist Movement below 35 kills eligibility | neutralize aligned Journalist (Archivist): magnitude −1 and weight ×2 gone. 2nd-order: **a neutralized journalist is exactly what The Meridian Files eats** — 08 hosts a follow-up event risk | after the fact: `exposure.region.mult ×0.3` 45 d mutes drip + next exposé from that region; −2.0 Exposure. 2nd-order: failure +5 Exposure | no | no | Media tree exposé-chance nodes; avoid holding `press-freedom` regions at PC < 50 (policy: don't create the story) |
| **Sabotage** | works (R payload) | Quartermaster removal halves magnitude | no | no | rebuild: `econ.monthly.add +3` 90 d outpaces −1; Infrastructure doctrine repairs K_F | Infrastructure tree `infra.monthly.add`; `frontier` regions suffer worst (low base Infrastructure) |
| **General Strike** | break the telegraph: success during the 7-day window can drop Front <55 → cancel | remove Quartermaster before selection week | no | PC bump softens the Stability hit | settle it: +Economy directly counters the −3/month; the Ostrenia storyline (02) prices the precedent at 25 IP | Economy tree; Administration nodes for Stability floor |
| **Proliferate** | sweep the *source* (target seed scales with source's continued existence) | leader removal cuts Weaver riders | no | no | harden the *target*: Stability ≥ 40 removes the biggest term in 03's target score | Diplomacy `spread.in.mult ×0.9` nodes; watch Drazna (Gray Corridor ×2) and `trade-hub` spines |
| **Campaign** | reduce R below 40 → slate seed shrinks (§12.2 reads R at announcement) | neutralize Tribune: Campaign gone. 2nd-order: martyr a politician and the slate gains +8 pp sympathy (RES-T12) | muddy: −4 pp slate share (one use per election, §12.2) | +25% effect in `low-trust` regions (atlas); −4 pp slate | no | Election Levers op (25 IP): swing +12. 2nd-order: **Stolen Ballot discovery risk (07 POL-T13)** |
| **Uprising** | the canonical break: during telegraph or event, success → Front dissolves, event ends. 2nd-order: **Martyrdom +1 always** (RES-T08 trigger 3) | too slow (20 d) unless launched pre-telegraph on the Firebrand | no | PC +8 d cushions the −4.000 PC hit | Stability is both the gate (S < 50) and the cure; Injection before R hits 70 prevents eligibility | Security capstones raise decay; **or concede the region** — everDominated regions you can't hold are Exposure bombs (Liberated +2.0) |

Reading the matrix: Counter-Sweep is cheap tempo with a hydra tax; Leverage Dossier is expensive surgery with a martyr tax; Disinformation only touches the information war; Media Blitz and Financial Injection are the *actual* fixes because they heal the RES-T08 grievance test (S ≥ 55, PC ≥ 50) — they are how you stop paying interest.

---

## 12. System interactions

### 12.1 Exposure and the Reckoning

Resistance is the largest player-independent Exposure source: exposé actions (+1..+5), pooled Concord exposés, Liberated entries (+2.0), Stolen Ballots (+4.0, per 07 POL-T13) all enter 03 §6.1's `eventGain` — so The Meridian Files' permanent ×1.25 and difficulty multipliers apply. Reverse coupling: `phaseIndex` raises every region's Intelligence Activity (SIM-T13), and RES-T04 gives Exposé +10 utility on Brutal+ when Exposure ≥ 60 — the endgame resistance deliberately feeds Commission Aletheia. Fighting the Reckoning *is* fighting the resistance's press arm.

### 12.2 Elections: the Ember slate

**Trigger:** at election announcement (30 days out, 03 step 9d), any electoral region with Resistance ≥ 40 registers a resistance-aligned faction — the **Ember slate**. **Effect:** 07 resolves the election; 06 supplies the inputs below. A slate *win* converts street power to state power; a *loss engineered under your thumb* risks the Stolen Ballot scandal (detection owned by 07 POL-T13). **UI surface:** election popup lists the slate with an ember glyph; vote-share preview updates with Campaign actions. **Interactions:** elections (07), Election Levers op, Exposure, spawn model (RES-T02), autocracies — Velgrad/Qassara/Tsingara have no ballots, so there Resistance ≥ 60 instead pressures succession math: it drives the Stability < 30 coup window (VEL, 02 §4.5) and the annulment check (ASH, 02 §4.11).

TUNING: **RES-T12 — Ember slate constants (interface consumed by 07)**

| Constant | Value |
|---|---|
| Registration condition | Resistance ≥ 40 at announcement day |
| Base vote share | clamp(0.45 × R, 5, 45) pp |
| Campaign action | +2 pp each (+3 pp Tribune) |
| Meridian sympathy | +5 pp if meridianFormed |
| Martyr sympathy | +8 pp if Martyrdom ≥ 2 or a leader was neutralized ≤ 180 d ago |
| Player counters | Election Levers success −12 pp (SIM-T22); Media Blitz success ≤ 30 d before vote −4 pp; Disinformation success ≤ 30 d before vote −4 pp (once per election) |
| Slate WINS | SIM-T27 hostile payload, plus one-time R −20.000 ("into the ministries"), `inf.growth.mult ×0.75` + `res.decay.add −0.03` region for the cycle |
| Stolen Ballot | detection and payload per 07 POL-T13 (stolen-flag counterfactual; detection draw clamped 5–90%; scandal fires vote day +5) — no separate 06 rule; on detection, RES-T02's forced-spawn row additionally fires |

> New Canon: The Ember slate and every RES-T12 value. Stolen Ballot detection and its scandal payload are owned by 07 (POL-T13); 06 adds only the RES-T02 forced-spawn coupling on detection.

### 12.3 News feed

Every public resistance beat emits a headline event for 09's generator (template families listed; 09 owns wording): `res.spawn.suspected`, `res.tierup`, each action type, `res.leader.named`, `res.leader.neutralized`, `res.concord.formed`, `res.uprising`, `res.liberated`, `res.hydra.respawn` (the wire notices the same district burning twice), `res.slate.registered`, `res.slate.result`. Hidden networks emit nothing — the ticker's silence over a region with "unattributed friction" is itself a designed tell. **Interactions:** news archive, Flashpoints (headlines deep-link to the region), 09 tone rules.

### 12.4 WSI

Resistance drags WSI through Stability: S_eq loses 0.30 per Resistance point (SIM-T09), and WSI is population-weighted (SIM-T15). Worked number: a Front at R = 70 in Chandara (1,815M of 8,061M) depresses Chandara's S_eq by 21 → at equilibrium WSI falls ≈ 4.7 points → K_chaos +0.047 → more crisis events everywhere. Big-population Fronts are world problems, not regional ones; conversely the World Collapse defeat (12+ regions at Stability < 10) means *out-cracking-down* the resistance can lose you the game without Exposure ever reaching 100.

---

## 13. Difficulty scaling

**Trigger:** difficulty at Org Creation; constants below join SIM-T23/ECO-T13 in `16-balancing.md`. **Effect/Interactions:** rows cite their consuming section. **UI surface:** difficulty badge; no in-run switching.

TUNING: **RES-T13 — Resistance difficulty constants**

| Constant | Casual | Standard | Brutal | Mythic | Consumed in |
|---|---|---|---|---|---|
| K_diff.resGrowth (03) | 0.70 | 1.00 | 1.00 | 1.00 | SIM-T07 |
| K_diff.resSpawn (03) | 0.50 | 1.00 | 1.00 +weakest +0.04 | 1.00 +weakest +0.04 | SIM-T08 |
| Utility exponent γ | 1 | 2 | 4 | 4 | §9 |
| Weakest-link / blood / chokepoint biases | off | off | on | on | §9 |
| Uprising unlock day | 400 | 250 | 150 | 100 | RES-T03 |
| Uprising cooldown per region | 120 d | 90 d | 90 d | 60 d | §5.1 |
| Concord minimum size | 4 | 3 | 2 | 2 | §8 |
| Concord sync cadence | 35 d | 28 d | 28 d | 21 d | §8 |
| Detection accrual multiplier | ×1.25 | ×1.00 | ×0.85 | ×0.70 | §10 |
| Telegraph visibility floor | Suspected | Revealed | Revealed | Revealed | §3.1 |
| Exposé magnitude cap before Day 300 | 3 | 5 | 5 | 5 | RES-T03 |
| Martyrdom decay window | 60 d | 90 d | 120 d | 150 d | RES-T08 |

> New Canon: All RES-T13 rows not already fixed by SIM-T23.

---

## 14. Escalation pacing

Targets, not scripts: the tuning in this document must produce the following arc on a Standard run inside canon's 900–1,400-day envelope. `16-balancing.md` verifies against simulation batches; deviation beyond the bands is a tuning bug.

TUNING: **RES-T14 — Escalation pacing targets (Standard, median attentive player)**

| Window | Concurrent networks (any) | Movements+ | Fronts | Resistance actions/week | Design beat |
|---|---|---|---|---|---|
| Day 1–150 | 0–2 | 0 | 0 | 0 | Embers only; the player learns "unattributed friction" |
| Day 150–400 | 2–5 | 0–2 | 0 | 0–2 | first Cells organize; first leader headlines; first Counter-Sweep decisions and first hydra mistakes |
| Day 400–700 | 4–8 | 2–4 | 0–2 | 2–4 | first Concord; first Ember slates; Pattern Phase press synergy begins |
| Day 700–1,000 | 5–9 | 3–5 | 1–3 | 3–5 | Uprisings; first Liberated scare; resistance and Reckoning converge |
| Day 1,000–1,400 | 4–8 | 2–4 | 1–2 | 2–4 | either the player's Grip/Doctrine engine caps the curve, or liberations cascade toward Eradication/World Collapse |

Companion expectations (same run): first spawn Day 40–120; first Cell (R 20) Day 120–250; first Front Day 450–750; 0–2 Liberated entries; 15–30 Counter-Sweeps launched (~180–360 IP, consistent with 04's ~28% ops spend). Casual shifts every band ~30% later and halves peaks; Brutal/Mythic shift ~25% earlier and add one Front to the late bands.

> New Canon: The RES-T14 pacing bands as the normative Standard resistance arc.

---

## Appendix A — TUNING table index

RES-T01 Lifecycle stages · RES-T01b Cell postures · RES-T02 Situational spawn modifiers · RES-T03 Action catalog · RES-T04 Action utilities · RES-T05 Leader traits · RES-T06 Notable alignment · RES-T07 Detection · RES-T08 Martyrdom (hydra) · RES-T09 Concord · RES-T10 Uprising & Liberated · RES-T11 Counterplay matrix · RES-T12 Ember slate · RES-T13 Difficulty · RES-T14 Pacing targets

## Appendix B — New Canon declared by this document

1. One network per region; Strength = the region Resistance stat.
2. **Embers** stage name; ladder Embers → Cell (20) → Movement (40) → Front (60) with 03's hysteresis; retirement of the pitch-era 1–20/20–60/60–100 banding.
3. Cell postures **Agitate** / **Lie Low** and their selection rule.
4. Modifier keys `res.spawn.add` (with the 0.30 pre-difficulty spawn cap) and `res.detect.add` (to merge into 03 §3.3 / SIM-T08).
5. The seven situational spawn sources (RES-T02), including **Iron Response** and **Stolen Ballot**, and forced-spawn seed R = 8.000.
6. The telegraph system (heavy actions resolve one gate late; cancellation on tier-floor break).
7. The nine action names and RES-T03 numbers; exposé magnitude `clamp(1 + floor(R/25), 1, 5)`.
8. The `everDominated` flag; exact Liberated entry (`everDominated` ∧ Influence < 10 ∧ Resistance ≥ 40), ongoing effects, exit, and the +2.0 Exposure entry spike (max 2×/region/run).
9. **Martyrdom** — the hydra mechanic and all RES-T08 constants.
10. Leader system: traits Firebrand / Archivist / Quartermaster / Ghost / Weaver / Tribune / Martyr's Name; potency; 0.40 Notable alignment; RES-T06 alignment table; 30-day vacancy; RES-T06b name pools.
11. **The Concord** coordination mechanic (RES-T09).
12. RES-T04 utility AI, γ-exponent selection, and the Brutal/Mythic bias terms.
13. Detection Score with Hidden / Suspected / Revealed states (RES-T07) and the "unattributed friction" UI tell.
14. The **Ember slate** election faction (RES-T12); Stolen Ballot detection and scandal payload defer to 07 POL-T13, with 06 owning only the RES-T02 forced-spawn coupling.
15. Resistance difficulty rows (RES-T13) and the pacing bands (RES-T14).

*End of 06-resistance. Numeric constants herein consolidate into `16-balancing.md` via the TUNING markers.*



