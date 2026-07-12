# VEIL — 03 Simulation Model

> Owns: the daily tick pipeline, every stat update formula and clamp, the spread graph math, the unified modifier stack, Reach/Grip/Heat aggregation, Operation resolution math, Windfall/Flashpoint timing, and determinism rules.
> Consumes: region baselines/adjacency from `02-world-atlas.md`; IP amounts and costs from `04-influence-economy.md`; resistance AI actions from `06-resistance.md`; election cycles/outcomes from `07-politics-elections.md`; event catalog from `08-events-*.md`; headline templates from `09-news-feed.md`.
> Every constant in this document lives in a `TUNING:` table (`SIM-T01` … `SIM-T27`) and is consolidated by `16-balancing.md`.

The organization does not conquer Orbis. It updates twenty-four rows of numbers until Orbis conquers itself.

---

## 0. Conventions used in this document

- All 0–100 stats are written in **points** (e.g., Influence 76.323) and stored in **milli-points** (see §2.1).
- `clamp(x, a, b)` = `min(b, max(a, x))`.
- `q(x)` = quantize to milli-points: `round(x × 1000) / 1000`, round-half-up (JavaScript `Math.round` on the milli value).
- "Day" = one simulation tick (canon §6). "Dawn state" = the state after the previous day's tick completed.
- Region iteration always uses the **canonical region index 1–24**, the exact order regions are listed in canon §4 (Arlenne = 1 … Corvado = 24).
- Difficulty constants referenced as `K_diff.*` are defined once in SIM-T23 and never inlined elsewhere.

> New Canon: The canonical region index for all deterministic iteration is the canon §4 listing order: 1 Arlenne, 2 Norvela, 3 Solmara, 4 Kestrel Isles, 5 Velgrad, 6 Ostrenia, 7 Tirvala, 8 Drazna, 9 Qassara, 10 Meknara, 11 Ashkara, 12 Awran, 13 Chandara, 14 Tsingara, 15 Maylaru, 16 Okaru, 17 Kwahari, 18 Mbaza, 19 Zerimba, 20 Sonhara, 21 Australis, 22 Maruwai, 23 Patagora, 24 Corvado.

---

## 1. Time and the tick pipeline

### 1.1 Clock

- 1 tick = 1 game day. Real-time pacing: 1× = 1000 ms/tick, 2× = 500 ms, 4× = 250 ms, pause = no ticks. Speed **never** changes tick math; a run at 4× is bit-identical to the same run at 1×.
- Calendar: 12 × 30-day months — Veld, Corun, Maris, Avel, Junos, Serot, Helion, Aster, Ombre, Novem, Frost, Ender. Day 1 = **1 Veld 2041**. `month = ((day−1) ÷ 30) mod 12`, `dayOfMonth = ((day−1) mod 30) + 1`, `year = 2041 + (day−1) ÷ 360`.
- Weekly gate fires when `day mod 7 == 0` (Days 7, 14, 21 …). Monthly gate fires when `day mod 30 == 0` (Days 30, 60 … — always the 30th of a month).

> New Canon: Weekly subsystems run on `day mod 7 == 0`; monthly subsystems on `day mod 30 == 0`. Day 1 runs no weekly/monthly gates.

TUNING: **SIM-T01 — Clock & scheduler**

| Constant | Value |
|---|---|
| Tick duration at 1× / 2× / 4× | 1000 / 500 / 250 ms |
| Days per month / months per year | 30 / 12 |
| Weekly gate | `day mod 7 == 0` |
| Monthly gate | `day mod 30 == 0` |
| Autosave cadence | every 30 days + on pause + on sheet close |

### 1.2 Daily tick pipeline (ordered pseudocode)

Order is normative. Any system not listed here does not run in the simulation.

```
function dailyTick(w):                                # w = world state
  1  w.day += 1; updateCalendar(w)

  2  MODIFIER EXPIRY
     remove all modifiers with expiresOnDay <= w.day (stable order: by modifier id)
     invalidate modifier caches (per key × scope sums/products)

  3  SCHEDULED RESOLUTIONS (due today, in schedule-id order)
     a. pending Exposure spikes (e.g., burned-asset spike; §7.4 — a spike targeted by an in-flight Extraction is suspended and resolves with that op in step 4)
     b. scheduled events firing today (delivered by 08 catalog; choices pause at 1×? no — popup queues, sim continues)
     c. election-day resolutions (07 computes result; result writes modifiers via §8 API, `elections` stream)

  4  OPERATIONS (§7)
     for each active op in launch order: progress += 1
     for each op with progress == duration: resolve (single draw, `operations` stream),
        apply payload (one-time deltas in place; timed effects via modifier stack), release Operative

  5  SNAPSHOT
     snap = frozen copy of all 24 regions' stats (post-op-resolution values)
     ALL cross-region reads below use snap; per-region self-updates read snap, write live

  6  SPREAD (§5)
     for t in 1..24: pressure[t] = Σ over in-edges from snap
     for t with Influence == 0: Groundwork update; if Groundwork >= 100: Influence = 1, Groundwork = 0, news
     (no RNG in this step)

  7  REGION UPDATES (for r in 1..24, all inputs from snap, writes quantized)
     a. Influence   (§4.1: growth + spreadIn − erosion)
     b. Resistance  (§4.2: growth − decay; tier transition check w/ hysteresis)
     c. Stability   (§4.3)
     d. Public Confidence (§4.4)
     e. Intelligence Activity (§4.5)

  8  GLOBAL METERS
     a. Cohesion (§6.3); leak roll if Cohesion < 40 (`events` stream, 1 draw max)
     b. recompute Reach / Grip / Heat aggregates (§6.4)
     c. Exposure (§6.1): gains × phase × difficulty − reductions; floor net at −0.5/day
     d. phase threshold checks: Meridian Files ratchet (40; 25 on Mythic), Commission Aletheia ratchet (80)

  9  WEEKLY GATE (day mod 7 == 0)
     a. resistance planning (§4.2.3: spawn rolls, spread rolls — `resistance` stream, fixed draw order)
     b. resistance actions budget handed to 06 (protest/exposé/reclaim; same stream, after spread)
     c. defection roll if Cohesion < 25 (§6.3)
     d. election window check (07: surface elections <= 30 days out; enable Election Levers targeting)

  10 MONTHLY GATE (day mod 30 == 0)
     a. Economy per region (§4.6)   b. Infrastructure per region (§4.7)
     c. WSI recompute (§6.2)        d. Org Operating Tier recompute (§5.5)

  11 SPAWNS (§9)
     a. Flashpoint escalation clocks −1; escalate expired clocks (no RNG)
     b. Windfall expiry (lifetime 20d); daily Windfall roll (`spawns` stream, 1–2 draws)

  12 VICTORY / DEFEAT CHECKS (§10 of canon 5.4; evaluated in this order)
     a. Exposure >= 100 → defeat (The Reckoning Completes)
     b. 12+ regions Stability < 10 → defeat (World Collapse)
     c. day > 30 AND max(Influence) < 5 → defeat (Eradication)
     d. all 24 regions Influence >= 60 → victory (Silent Hegemony)
     e. Mandate streak: if controlledPopShare >= 0.80 AND Exposure < 50 → streak += 1 else streak = 0;
        streak >= 365 → victory (Mandate of Silence)

  13 EMIT
     flush queued news items (template picks on `news` stream), UI diff events, graph samples, autosave check
```

- **UI surface:** date + speed controls (top-right HUD); every step emits diff events consumed by the map, ticker, and sheets — the sim never touches the DOM.
- **Interactions:** ordering *is* the interaction contract — e.g., a Counter-Sweep resolving in step 4 lowers Resistance before step 9's resistance planning; a modifier expiring in step 2 stops affecting Influence the same day.

---

## 2. Numeric representation and determinism

### 2.1 Fixed-point discipline

- Every continuous stat (region stats, Exposure, Cohesion, WSI, Groundwork, Heat/Reach/Grip, escalation clocks) is **stored as int32 milli-points** (Influence 76.323 → `76323`). IP is a plain integer (canon 0–9999).
- Formulas compute in float64, then the **written value** is quantized: `store = Math.round(x_points × 1000)`. Intermediates are never quantized; only persisted state is.
- Rationale: identical saves produce identical bytes; float drift cannot accumulate because state re-enters each formula already quantized.

> New Canon: All continuous stats persist as int32 milli-points; writes quantize with round-half-up; intermediates stay float64.

TUNING: **SIM-T02 — Numeric representation**

| Constant | Value |
|---|---|
| Stat storage unit | 1/1000 point (int32) |
| Quantization | round-half-up on write |
| IP storage | int (0–9999) |
| Population storage | int, 1/10 million units |
| Probability comparisons | `u < P` with u ∈ [0,1) from stream, P in float64 |

### 2.2 Seeded RNG: mulberry32 streams

Canon §6 mandates `mulberry32` with one stream per subsystem. Reference implementation (public-domain algorithm):

```js
function mulberry32(seed) {                 // seed: uint32
  let s = seed >>> 0;
  return function next() {                  // returns float64 in [0, 1)
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function fnv1a32(str) {                     // stream-name hash
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}
// streamSeed = (fnv1a32(streamName) ^ runSeed) >>> 0
```

TUNING: **SIM-T03 — RNG streams**

| Stream name | Consumed by | Draw sites (exhaustive) |
|---|---|---|
| `events` | 08 events + Cohesion leak | daily event cadence roll (§8.3), event pick, choice sub-rolls, leak roll (§6.3) |
| `elections` | 07 politics | election-day resolution draws in POL-T11 order (annulment, shock, detection, policy, leader, succession) + weekly snap-election checks/date jitter — no init-time date draw; election dates are deterministic from the atlas calendar (07 §0; 16 R-06) |
| `resistance` | §4.2.3 + 06 | weekly spawn rolls (24, fixed order), spread rolls, action rolls |
| `news` | 09 feed | headline template/variant picks only (never affects state) |
| `operations` | §7 | one draw per op resolution, in launch order |
| `spawns` | §9 | daily Windfall roll (+1 placement draw on success) |
| `worldgen` | init only | start-state jitter, emblem defaults |

> New Canon: Three streams beyond canon's four: `operations`, `spawns`, `worldgen`. Stream seeds derive as `(fnv1a32(name) XOR runSeed) >>> 0`.

Draw discipline (normative):

1. RNG is consumed **only** at the draw sites in SIM-T03, in the fixed orders given in §1.2. Continuous daily updates (§4–§6) use **zero** RNG.
2. One decision = one draw. Weighted picks use one draw against cumulative weights in canonical order.
3. UI, rendering, audio, and `09-news-feed` cosmetic picks may never touch the six simulation streams (`news` is reserved for the feed and never feeds back into state).
4. `Math.random` and wall-clock time are banned from the simulation module.

### 2.3 Save/resume invariance

A save is the complete simulation state; **no replay/resimulation is ever needed**. Sim-critical fields (full schema in `15-architecture.md`):

- `day`, all region stat ints, Groundwork ints, global meter ints, `orgTier`, `WSI`
- the 7 RNG stream states (one uint32 each — mulberry32's whole state)
- modifier list (§3), active op list (with `launchDay`, `duration`, `progress`), Windfall/Flashpoint lists with clocks
- ratchet flags `meridianFormed`, `aletheiaFormed`; `mandateStreak`; pending Exposure spikes; scheduled event/election queue

Invariance tests (required by `15-architecture.md` CI): (a) run 400 scripted days continuously vs. save/load every 13 days — final state hashes (FNV-1a over all int fields) must match; (b) same run at 1× and 4× must match; (c) golden hash per release for a fixed seed.

- **UI surface:** none (Settings shows the run seed as a shareable "Cipher" string).
- **Interactions:** determinism constrains every system — 08 events and 07 elections must schedule through the queues above; conditional draws (e.g., §9's Windfall roll behind its cap check, §6.3's leak roll behind its threshold) are legal because the guard conditions are themselves deterministic state — what is banned is guarding a draw on anything outside simulation state.

---

## 3. The unified modifier stack

Everything that bends a number — Doctrines, Operations, events, elections, archetypes, difficulty — goes through one system. No system writes ad-hoc multipliers into formulas.

### 3.1 Modifier record

```
Modifier {
  id:        uint (monotonic, assigned at creation — defines stable ordering)
  key:       string            # from the registry below, e.g. "inf.growth.mult"
  op:        ADD | MULT | CLAMP_MIN | CLAMP_MAX
  value:     number            # ADD in stat units; MULT as multiplier (1.15 = +15%)
  scope:     global | region:<index> | continent:<name> | opType:<name>
  expiresOnDay: int | PERMANENT   # removed in tick step 2 when day >= expiresOnDay
  source:    "doctrine:<tree>:<node>" | "op:<type>:<uid>" | "event:<id>"
           | "election:<region>:<day>" | "archetype:<name>" | "difficulty" | "resistance:<region>"
  stackRule: REFRESH | STACK    # same source+key: REFRESH resets duration; STACK adds a second instance
}
```

### 3.2 Resolution order

For a stat with base value `B` and applicable modifiers (scope matches, key matches):

```
resolved = clamp_by_CLAMPs( (B + Σ ADD values) × Π MULT values )
```

1. Sum all ADD. 2. Multiply all MULT (order-independent). 3. Apply CLAMP_MIN (largest wins) then CLAMP_MAX (smallest wins). 4. The formula's own hard clamp (e.g., stat ∈ [0,100]) always applies last.

Region scope inherits continent and global scope (all three pools merge before resolution). Same-source-same-key defaults to REFRESH.

> New Canon: Modifier resolution is ADD-sum → MULT-product → CLAMP, with region ⊂ continent ⊂ global scope inheritance and REFRESH default stacking.

### 3.3 Canonical modifier key registry

| Key | Unit | Consumed in | Typical sources |
|---|---|---|---|
| `inf.growth.add` | pts/day | §4.1 (summed after the MULT stage — exempt from `inf.growth.mult`, see §4.1) | Infiltrate op, Media doctrine |
| `inf.growth.mult` | × | §4.1 | Doctrines, elections, events |
| `inf.erosion.mult` | × | §4.1 | Security doctrine, events |
| `spread.in.mult` / `spread.out.mult` | × | §5.2 | events (border closures), Diplomacy doctrine |
| `reach.add` / `grip.add` / `heat.add` | pts | §6.4 | Doctrines, archetypes, active exposés |
| `res.growth.add` | pts/day | §4.2 | exposé events, Flashpoint escalation |
| `res.growth.mult` | × | §4.2 | Leverage Dossier, Culture doctrine, difficulty |
| `res.decay.add` | pts/day | §4.2 | Security doctrine, Counter-Sweep aura |
| `stab.daily.add` | pts/day | §4.3 | Financial Injection, events |
| `pc.daily.add` | pts/day | §4.4 | Media Blitz, events |
| `intel.daily.add` | pts/day | §4.5 | Intelligence doctrine, failed ops |
| `coh.daily.add` / `coh.eq.add` | pts/day, pts | §6.3 | Administration doctrine, Mythic |
| `econ.monthly.add` / `infra.monthly.add` | pts/month | §4.6, §4.7 | Financial Injection, Infrastructure doctrine |
| `exposure.daily.add` | %/day (±) | §6.1 | Doctrines (−), leaks (+) |
| `exposure.gain.mult` | × | §6.1 | difficulty, Combine archetype (+15% on ops) |
| `exposure.region.mult` | × | §6.1 drip/exposé | Disinformation op |
| `exposure.passive.mult` | × | §6.1 Reckoning tick | Disinformation (Reckoning), Media doctrine capstone |
| `op.success.add` | % pts | §7.3 | Doctrines (scope `opType:` for one type) |
| `op.duration.mult` / `op.cost.mult` | × | §7.2 / 04 | Doctrines |
| `operative.cap.add` | count | §7.1 | Doctrines, Directorate archetype (+2) |
| `windfall.cap.add` / `windfall.ip.mult` | count / × | §9.1 / 04 | Doctrines, Syndicate archetype (×1.20) |
| `election.swing.add` | % pts | 07 | Election Levers, Media doctrine |
| `event.weight.mult:<tag>` | × | 08 | Doctrines, WSI chaos (§6.2) |
| `dev.tier.add` | tier (±1) | §5.5 input | rare 08 events only |

- **Trigger:** modifier creation (any system) / expiry (tick step 2). **Effect:** exactly as resolved above. **UI surface:** Region panel lists active region-scoped modifiers with remaining days; Org sheet → Overview lists global ones; hovering Reach/Grip/Heat bars itemizes contributions.
- **Interactions:** every system in this document; e.g., an election result (`07`) writing `inf.growth.mult ×1.15 (region, 180d)` compounds with a Doctrine's global `×1.25`, and both are visible to §6.4's aggregates.

---

## 4. Region stat updates

All daily deltas read the step-5 snapshot and write quantized values. All stats hard-clamp to [0,100] after their formula.

### 4.1 Influence

**Trigger:** daily, step 7a, for every region with Influence > 0 (seeding of 0-regions is §5.3's job).

```
b(I)   = per-state base rate (table)                     # canon: 0.15 at Foothold
K_F    = 0.6 + 0.008 × Infrastructure                    # 0.60–1.40
K_D    = max(0.7, 1 − 0.06 × |DevTier − OrgTier|)        # tier fit, §5.5
K_N    = 1 + 0.003 × mean(Influence of adjacent regions) # 1.00–1.30
K_A    = 1 / (1 + 0.012 × IntelligenceActivity)          # 1.00 → 0.4545 at A=100
K_P    = clamp(1.2 − 0.006 × PublicConfidence, 0.6, 1.2)
K_R    = clamp(1 − 0.006 × Resistance, 0.4, 1.0)

growth   = b(I) × K_F × K_D × K_N × K_A × K_P × K_R × Π(inf.growth.mult) + Σ(inf.growth.add)
spreadIn = 0.10 × pressure(r) × K_reach × K_A × K_P × Π(spread.in.mult)      # pressure: §5.2
erosion  = [0.004 × Resistance + 0.05·(Stability<20) + 0.10·(Stability<10)]
           × K_grip × Π(inf.erosion.mult) × (2 if Resistance ≥ 60 else 1)

Influence' = q(clamp(Influence + growth + spreadIn − erosion, 0, 100))
```

> New Canon: In the growth formula, `inf.growth.add` is **exempt** from `inf.growth.mult` — the additive term is summed after the multiplicative stage, exactly as written, overriding §3.2's default ADD-before-MULT order for this formula only. An Infiltrate's +0.25/day is +0.25/day under any mult stack (`04` ECO-T17 prices operations on this basis).

TUNING: **SIM-T04 — Influence growth**

| Constant | Value |
|---|---|
| b(I): Foothold 1–24.999 | 0.150 pts/day |
| b(I): Entrenched 25–59.999 | 0.250 |
| b(I): Dominated 60–89.999 | 0.180 |
| b(I): 90–100 | 0.080 |
| K_F slope / floor | 0.008 / 0.60 |
| K_D penalty per tier gap / floor | 0.06 / 0.70 |
| K_N slope / cap | 0.003 / 1.30 |
| K_A coefficient | 0.012 |
| K_P formula / clamp | 1.2 − 0.006·PC / [0.6, 1.2] |
| K_R slope / floor | 0.006 / 0.40 |

TUNING: **SIM-T05 — Influence erosion & spread-in**

| Constant | Value |
|---|---|
| Erosion per Resistance point | 0.004 pts/day |
| Unrest erosion (Stability < 20) | +0.050 pts/day |
| Collapse erosion (Stability < 10) | +0.100 pts/day (stacks with Unrest) |
| Front doubling (Resistance ≥ 60) | erosion × 2 |
| spreadIn coefficient | 0.10 per unit of pressure |

- **UI surface:** map color per canon §3.2/§5.6 (state transitions animate 800 ms); Region panel shows dI/day breakdown (growth / inflow / erosion rows); World sheet → Data → Influence Graph plots ΣInfluence.
- **Interactions:** Intelligence Activity (K_A) and Public Confidence (K_P) throttle it; Resistance both contests (K_R) and erodes it; Reach/Grip aggregates (§6.4) scale inflow and erosion; Doctrines and elections inject `inf.growth.*`.

### 4.2 Resistance

#### 4.2.1 Daily growth/decay

**Trigger:** daily, step 7b, for every region with Resistance > 0.

```
U_S   = max(0, 35 − Stability) / 35                      # misery driver, 0–1
U_occ = max(0, Influence − 50)/50 × max(0, 50 − PublicConfidence)/50   # "occupied feeling", 0–1
tier  = 1.0 (Cell-, R<20) | 1.15 (Cell 20+) | 1.30 (Movement 40+) | 1.50 (Front 60+)

growth = (0.10 × U_S + 0.14 × U_occ + Σ res.growth.add) × tier × Π(res.growth.mult) × K_diff.resGrowth
decay  = 0.05 + 0.08·(Stability ≥ 70 AND PublicConfidence ≥ 60) + Σ res.decay.add

Resistance' = q(clamp(Resistance + growth − decay, 0, 100))
```

Tier transitions use hysteresis: a tier is **gained** at 20/40/60 and **lost** below 15/35/55. Gaining a tier spawns a Flashpoint (§9.2) and a news item; the tier names are canon: **Cell → Movement → Front**.

> New Canon: Resistance tier hysteresis — form at 20/40/60, dissolve below 15/35/55.

TUNING: **SIM-T07 — Resistance daily rates**

| Constant | Value |
|---|---|
| U_S weight / pivot | 0.10 pts/day / Stability 35 |
| U_occ weight / pivots | 0.14 pts/day / Influence 50, PC 50 |
| Tier multipliers (R<20 / 20+ / 40+ / 60+) | 1.00 / 1.15 / 1.30 / 1.50 |
| Base decay | 0.050 pts/day |
| Contentment decay bonus (S≥70 ∧ PC≥60) | +0.080 pts/day |
| Hysteresis (gain / lose) | 20/40/60 / 15/35/55 |

#### 4.2.2 Daily Front leak (passive spread)

Each region with Resistance ≥ 60 leaks along its edges into regions that already have Resistance ≥ 1:
`R_t += q(0.03 × (R_s/100) × W_edge × gate_res)` (W and gates: §5). No RNG.

#### 4.2.3 Weekly resistance planning (step 9a, `resistance` stream)

Runs every 7th day. Draw order is fixed: pass 1 spawn (regions 1–24), pass 2 spread (regions 1–24), then 06's action pass.

1. **Spawn** — for each region with Resistance == 0, one draw:
   `P = 0.02 + 0.06·(Stability < 40) + 0.06·(Influence ≥ 40 ∧ PC < 50) + 0.03 × min(2, #neighbors with R ≥ 40)`, then `× K_diff.resSpawn`. On Brutal/Mythic, the single eligible region with the lowest Stability gets +0.04 (canon: smarter resistance targets weakest regions). Success: Resistance = 5.000, Flashpoint spawns.
2. **Spread** — for each region with Resistance ≥ 40, one draw: `P = 0.35` (Movement) or `0.55` (Front). On success, target = the adjacent region with the highest score `(100 − Stability_t) + 20·(Influence_t ≥ 60) − Resistance_t` (ties → lowest region index). Effect: `R_t = max(R_t, 5.000)` if new, else `R_t += 3.000`.
3. **Actions** — 06 owns protest/exposé/reclaim behavior; budget = 1 action per Movement+, drawn on the same stream after pass 2. Exposés add Exposure +1..+5 via §6.1's event channel.

TUNING: **SIM-T08 — Weekly resistance planning**

| Constant | Value |
|---|---|
| Spawn base P | 0.02 |
| + low Stability (<40) | +0.06 |
| + occupied (I≥40 ∧ PC<50) | +0.06 |
| + per neighbor R≥40 (cap 2) | +0.03 each |
| Brutal weakest-region bonus | +0.04 (one region) |
| Spawn value | R = 5.000 |
| Spread P (Movement / Front) | 0.35 / 0.55 |
| Spread effect (new / existing) | R=5.000 / +3.000 |
| Front daily leak coefficient | 0.03 |

- **UI surface:** red map blend per canon; Flashpoint pulse on tier-up; Region panel shows tier badge (Cell/Movement/Front) and dR/day; ticker headlines on spawn/tier-up.
- **Interactions:** Stability and Public Confidence gate growth and decay; Influence creates U_occ; Counter-Sweep and Leverage Dossier (§7) cut it; erosion feeds back into Influence (§4.1); exposé actions feed Exposure (§6.1).

### 4.3 Stability

**Trigger:** daily, step 7c, all regions.

```
S_eq = clamp(0.35×Economy + 0.20×Infrastructure + 0.25×PublicConfidence + 20 − 0.30×Resistance, 0, 100)
dS   = clamp(0.05 × (S_eq − Stability), −0.5, +0.4) + Σ stab.daily.add
Stability' = q(clamp(Stability + dS, 0, 100))
```

Unrest (<20) and Collapse (<10) do not modify Stability itself; they emit penalties into §4.1 (erosion), §4.4 (PC), and §4.6 (Economy). Collapse map state per canon §3.2.

TUNING: **SIM-T09 — Stability**

| Constant | Value |
|---|---|
| S_eq weights (Econ/Infra/PC/const/Resist) | 0.35 / 0.20 / 0.25 / +20 / −0.30 |
| Convergence rate / clamp | 0.05 per day / [−0.5, +0.4] |
| Unrest threshold / Collapse threshold | 20 / 10 (canon) |

- **UI surface:** Region panel trend arrow; cracked overlay at Collapse; World sheet → Data → World Graph plots WSI (derived from Stability).
- **Interactions:** pulled by Economy/Infrastructure/PC, pushed down by Resistance; drives resistance spawn (§4.2.3), Influence erosion (§4.1), WSI (§6.2), and the World Collapse defeat.

### 4.4 Public Confidence

**Trigger:** daily, step 7d, all regions.

```
P_eq = clamp(0.45×Stability + 0.25×Economy + 0.10×Infrastructure + 10, 0, 100)
dP   = clamp(0.05 × (P_eq − PC), −0.5, +0.5) + Σ pc.daily.add − 0.15·(Resistance ≥ 60) − 0.20·(Stability < 10)
PublicConfidence' = q(clamp(PC + dP, 0, 100))
```

TUNING: **SIM-T12 — Public Confidence**

| Constant | Value |
|---|---|
| P_eq weights (Stab/Econ/Infra/const) | 0.45 / 0.25 / 0.10 / +10 |
| Convergence rate / clamp | 0.05 per day / [−0.5, +0.5] |
| Front penalty (R ≥ 60) | −0.150 pts/day |
| Collapse penalty (S < 10) | −0.200 pts/day |

- **UI surface:** Region panel stat row + trend; Media Blitz effect shows as a labeled temporary modifier chip.
- **Interactions:** damps Influence growth (K_P, §4.1) — high-trust societies are hard targets (canon: Norvela); low PC with high Influence feeds U_occ (§4.2); PC feeds S_eq (§4.3) and election moods (07).

### 4.5 Intelligence Activity

**Trigger:** daily, step 7e, all regions.

```
A_base   = atlas value; default if atlas silent: 8 + 6 × DevTier
A_target = clamp(A_base + 0.25×Influence + 10×phaseIndex + 15·(exposé in region ≤ 60 days ago)
                 − 30·(Influence ≥ 90), 0, 100)          # phaseIndex: Quiet 0, Pattern 1, Reckoning 2
dA = clamp(0.04 × (A_target − A), −0.5, +0.5) + Σ intel.daily.add
IntelligenceActivity' = q(clamp(A + dA, 0, 100))
```

The −30 capture relief models owned services: at Influence ≥ 90 the counter-spies work for you.

> New Canon: Default `A_base = 8 + 6 × DevTier` where the atlas does not override.

TUNING: **SIM-T13 — Intelligence Activity**

| Constant | Value |
|---|---|
| Default A_base | 8 + 6 × DevTier |
| Influence pull | +0.25 × Influence |
| Phase bump (Quiet/Pattern/Reckoning) | +0 / +10 / +20 |
| Recent-exposé bump (≤60 days) | +15 |
| Capture relief (Influence ≥ 90) | −30 |
| Convergence rate / clamp | 0.04 per day / [−0.5, +0.5] |

- **UI surface:** Region panel stat + a teal "counter-intel" icon when A ≥ 60; ops launcher shows A's success penalty inline.
- **Interactions:** throttles Influence growth and inflow (K_A); the largest negative term in op success (§7.3); rises with global Exposure phase — the Reckoning hardens every region at once.

### 4.6 Economy (monthly)

**Trigger:** monthly gate, step 10a, all regions.

```
E_anchor = atlas anchor; default = region's Day-1 Economy
dE = clamp(0.20 × (E_anchor − Economy), −2, +2)
     + 1.5 × (Stability − 50)/50
     − 2.5 × (Resistance/100)
     − 3.0·(Stability < 10)
     + Σ econ.monthly.add
dE = clamp(dE, −6, +6);  Economy' = q(clamp(Economy + dE, 0, 100))
```

> New Canon: Default Economy anchor is the region's Day-1 Economy value; the atlas may override per region.

TUNING: **SIM-T10 — Economy (monthly)**

| Constant | Value |
|---|---|
| Anchor pull / clamp | 0.20 × gap / [−2, +2] |
| Stability term | 1.5 × (S−50)/50 |
| Resistance drag | −2.5 × R/100 |
| Collapse penalty | −3.0 |
| Total monthly clamp | [−6, +6] |

- **UI surface:** Region panel stat + monthly delta toast in the news ticker for swings ≥ 3; Windfall placement weighting ignores Economy (see §9.1).
- **Interactions:** feeds S_eq (§4.3) and P_eq (§4.4); gates the wealthy-press Exposure drip (§6.1); Financial Injection (§7) and Economy doctrine write `econ.monthly.add`.

### 4.7 Infrastructure (monthly)

**Trigger:** monthly gate, step 10b, all regions.

```
dF = 0.5·(Economy ≥ 60) + 0.2·(40 ≤ Economy < 60) − 0.5·(Stability < 20) − 1.0·(Stability < 10)
     + Σ infra.monthly.add
dF = clamp(dF, −3, +3);  Infrastructure' = q(clamp(Infrastructure + dF, 0, 100))
```

TUNING: **SIM-T11 — Infrastructure (monthly)**

| Constant | Value |
|---|---|
| Build rate (E ≥ 60 / 40–59) | +0.5 / +0.2 |
| Unrest decay / Collapse decay | −0.5 / −1.0 (stack) |
| Total monthly clamp | [−3, +3] |

- **UI surface:** Region panel stat; Infrastructure doctrine nodes show projected +/month before purchase.
- **Interactions:** scales Influence growth (K_F, §4.1); feeds S_eq and P_eq; Infrastructure doctrine's dependency plays write `infra.monthly.add` and `grip.add`.

Development tier is a quasi-static input: only `dev.tier.add` modifiers from rare 08 events move it (±1, clamped 1–5). The simulation never drifts it.

---

## 5. The spread model

### 5.1 Graph

`02-world-atlas.md` owns the edge list. Each edge declares: endpoints, type ∈ {land, sea, air}, optional chokepoint tag ∈ {Maylaru Straits, Qassara Canal, Kestrel Air Hub}. Edges are undirected; pressure is computed per direction.

TUNING: **SIM-T18 — Route weights, tier matching, chokepoint gates**

| Constant | Value |
|---|---|
| W_land / W_sea / W_air | 1.00 / 0.55 / 0.40 |
| Tier match K_tier | max(0.4, 1 − 0.15 × |DevTier_s − DevTier_t|) |
| Sender threshold | edge contributes only if Influence_s ≥ 25 (Entrenched) |
| Chokepoint gate — host Dominated+ (I≥60) | Influence ×1.25, Resistance ×0.75 |
| Chokepoint gate — host Defiant/Liberated | Influence ×0.50, Resistance ×1.25 |
| Chokepoint gate — host in Collapse (S<10) | both ×0.25 |
| Chokepoint gate — otherwise | ×1.00 |

Chokepoint hosts are the regions named in the tag: Maylaru (Maylaru Straits), Qassara (Qassara Canal), Kestrel Isles (Kestrel Air Hub). The gate applies only to edges the atlas tags with that chokepoint.

Per 16 R-02, the four host-state rows above are a **fallback for untagged future chokepoints only**: the three named gates are governed by the atlas's per-gate state tables (ATLAS-GATE-MAYLARU / -QASSARA / -KESTREL, `02` §6.3), which every event (Straits Closure, Canal Blockage, Tower Hold) and regional bonus references.

> New Canon: Route weights land 1.00 / sea 0.55 / air 0.40; Development-tier matching factor `max(0.4, 1 − 0.15×|ΔD|)`; chokepoint gate table above (fallback for untagged future chokepoints — the three named gates use the ATLAS-GATE tables, 16 R-02); only Entrenched+ (Influence ≥ 25) regions exert spread pressure.

### 5.2 Influence pressure

Computed daily in step 6, from the snapshot, for every region t:

```
pressure(t) = Σ over edges (s,t) with Influence_s ≥ 25:
              (Influence_s / 100) × W_type × gate(edge) × K_tier(s,t) × Π(spread.out.mult on s)
```

Regions with Influence > 0 convert pressure into `spreadIn` (§4.1). Regions at Influence 0 convert it into Groundwork (§5.3).

### 5.3 Groundwork (seeding Untouched regions)

**Trigger:** daily, step 6, regions with Influence == 0.

```
if pressure(t) > 0:
    Groundwork += q(3.0 × pressure(t) × K_reach × K_A(t) × K_P(t))
else:
    Groundwork −= 1.0  (floor 0)
if Groundwork ≥ 100:  Influence = 1.000; Groundwork = 0; news item ("quiet foothold")
```

A successful Infiltrate op against an Untouched region bypasses Groundwork entirely (sets Influence = 3.000, §7.3). At game start the chosen start region initializes at Influence 10.000 (Foothold); all other regions at 0 (The Dynasty's Entrenched start is an archetype override owned by `13-meta.md`).

> New Canon: Groundwork — a hidden 0–100 per-region seeding meter for Untouched regions; fills at 3.0 × pressure × K_reach × K_A × K_P per day, decays 1/day without pressure, converts to Influence 1 at 100. The start region initializes at Influence 10.000.

TUNING: **SIM-T06 — Groundwork & seeding**

| Constant | Value |
|---|---|
| Fill coefficient | 3.0 per pressure unit |
| Decay (no pressure) | −1.0 /day |
| Conversion threshold → Influence | 100 → I = 1.000 |
| Infiltrate bypass value | I = 3.000 |
| Start region Day-1 Influence | 10.000 |

- **UI surface:** dashed pale-green ring segment on the map when Groundwork ≥ 50; Region panel shows "Groundwork n%" for Untouched regions adjacent to your network; World sheet → Data → Spread Summary lists top pressures.
- **Interactions:** driven by neighbors' Influence and Reach (§6.4); damped by the target's Intelligence Activity and Public Confidence; chokepoint states (§5.1) reroute it; the Collective/Chorus archetypes replace it (§5.4).

### 5.4 Archetype spread overrides

Simulation hooks only; archetype definitions live in `13-meta.md`.

TUNING: **SIM-T19 — Archetype spread overrides**

| Archetype | Override |
|---|---|
| The Collective | pressure(t) = Σ over ALL regions s (I_s ≥ 25, s ≠ t) with \|ΔD\| ≤ 1: (I_s/100) × 0.45. Routes, W, and chokepoint gates ignored (canon: spreads via Development tier, not routes). |
| The Chorus | standard graph but W_land = W_sea = W_air = 0.80; receiver factor K_pop = clamp(Population_t / 120, 0.3, 1.6) multiplies pressure (canon: person-to-person, Population-scaled). |
| All others | standard model §5.1–5.3 |

### 5.5 Org Operating Tier

`OrgTier = round( Σ_{r: I_r ≥ 25} DevTier_r × I_r / Σ_{r: I_r ≥ 25} I_r )`, recomputed at the monthly gate (step 10d); initialized to the start region's tier. **Guard:** if no region has Influence ≥ 25 at the gate (the normal case until roughly Day 100–130), OrgTier retains its previous value — the ratio is never evaluated over an empty set. Feeds K_D in §4.1.

> New Canon: Org Operating Tier — Influence-weighted mean Development tier over Entrenched+ regions, monthly, initial value = start region's tier; retains its previous value at any monthly gate where no region is Entrenched+.

- **UI surface:** Org sheet → Overview ("Operating Tier: 3 — your tradecraft is tuned to industrial societies").
- **Interactions:** creates a soft specialization: a Tier-3 network grows slower in Norvela (T5) and Awran (T1); Research doctrine nodes widen K_D's floor; events shifting `dev.tier.add` can un-tune a region.

---

## 6. Global meters

### 6.1 Exposure

**Trigger:** daily, step 8c. The single loss meter; canon §3.8 phases.

```
heatGain   = Heat × 0.004                                # §6.4; %/day
dripGain   = Σ over qualifying regions: 0.006 × w_r × Π(exposure.region.mult on r)
             qualifying: Economy ≥ 60 AND DevTier ≥ 4 AND state ≠ Controlled
             w_r = 0.5 (I = 0) | 1.0 (0 < I < 25) | 1.5 (I ≥ 25)
             dripGain capped at 0.15
eventGain  = Σ one-time adds landing today (exposés +1..+5, op failures §7.4, leaks §6.3, spikes)
             each × Π(exposure.region.mult) if region-attributed
passive    = 0.20 × Π(exposure.passive.mult)   if aletheiaFormed AND Exposure ≥ 78, else 0

gross      = (heatGain + dripGain + eventGain + passive)
             × (1.25 if meridianFormed else 1.0)         # Pattern acceleration, canon §3.8
             × K_diff.exposureGain
reductions = Σ |negative exposure.daily.add| + one-time op reductions landing today

dExp = gross − reductions
if dExp < −0.5: dExp = −0.5                              # canon: net decline cap
Exposure' = q(clamp(Exposure + dExp, 0, 100))
```

One-time reductions vs. the floor: a lump Exposure cut larger than 0.5 cannot clear the −0.5/day net-decline floor in one day — the excess evaporates. Payloads that intend to deliver full value therefore **smear** the cut as `exposure.daily.add` over several days: Disinformation's −2.0 lands as `exposure.daily.add −0.5`, global, 4 days (SIM-T22); 08's EVT-RS-23 relief uses the same form.

Phase machinery (all in step 8d):

- **The Quiet Phase** (0–39.999): no consortium, no passive tick. Investigations are local; drip and Heat are the only ambient gains.
- **The Pattern Phase**: when Exposure first reaches **40** (**25 on Mythic**, canon §5.3), `meridianFormed = true` — **The Meridian Files** consortium forms (event popup + news). The ×1.25 gain multiplier applies from that day onward and **never turns off** (ratchet), even if Exposure later falls below 40.
- **The Reckoning**: when Exposure first reaches **80**, `aletheiaFormed = true` — **Commission Aletheia** convenes (event popup). The +0.20/day passive tick runs while Exposure ≥ 78 (2-point hysteresis) and is suppressible only via `exposure.passive.mult` (Disinformation during the Reckoning sets it ×0 for 10 days; one Media doctrine capstone sets ×0.5 permanently).
- Exposure 100 → defeat, checked in step 12a.

> New Canon: Phase formations are one-way ratchets (The Meridian Files and Commission Aletheia never disband); the Reckoning passive tick pauses below Exposure 78; wealthy-press drip qualification is Economy ≥ 60 ∧ DevTier ≥ 4 ∧ not Controlled, with Influence-band weights 0.5/1.0/1.5 and a global cap of 0.15/day.

TUNING: **SIM-T16 — Exposure**

| Constant | Value |
|---|---|
| Heat → Exposure | 0.004 %/day per Heat point |
| Drip per qualifying region | 0.006 × w (w = 0.5 / 1.0 / 1.5 by Influence band) |
| Drip global cap | 0.15 %/day |
| Exposé event range | +1.0 .. +5.0 (canon) |
| Pattern threshold / Mythic | 40 / 25 (canon) |
| Pattern gain multiplier | ×1.25 (permanent once formed) |
| Reckoning threshold / passive tick / hysteresis | 80 / +0.20 %/day / active ≥ 78 |
| Net decline floor | −0.5 %/day (canon) |
| Difficulty gain mult (Casual/Std/Brutal/Mythic) | 0.75 / 1.00 / 1.25 / 1.25 (canon §5.3) |

- **UI surface:** bottom-right HUD meter; World sheet → Reckoning tab (phase card, source breakdown, consortium dossier); Data → Exposure Graph; threshold crossings fire full-screen event popups and a music-state change (12-audio).
- **Interactions:** Heat (§6.4) is the largest controllable source; op failures (§7.4) and resistance exposés (§4.2.3) spike it; Disinformation and Extraction ops defend it; phaseIndex feeds Intelligence Activity (§4.5) — Exposure hardens the whole map.

### 6.2 World Stability Index (WSI)

**Trigger:** monthly gate, step 10c (canon §6: WSI is monthly).

```
WSI = q( Σ Stability_r × Population_r / Σ Population_r )
K_chaos = clamp(1 + (60 − WSI) × 0.01, 1.0, 1.6)      # multiplies 08 event cadence & crisis weights
```

The World Collapse defeat check (12+ regions Stability < 10) is **daily** (step 12b) and reads live Stability, not WSI.

TUNING: **SIM-T15 — WSI & event chaos**

| Constant | Value |
|---|---|
| WSI formula | population-weighted mean Stability, monthly |
| K_chaos pivot / slope / clamp | WSI 60 / 0.01 per point below / [1.0, 1.6] |

- **UI surface:** World sheet header dial + Data → World Graph line.
- **Interactions:** low WSI raises event cadence (§8.3) and crisis event weights (08); a wrecked world also erodes Influence via Stability terms — the Director needs a functioning Orbis to rule.

### 6.3 Cohesion

**Trigger:** daily, step 8a. Global 0–100; canon: low Cohesion causes leaks and defections. Day-1 value **70**.

```
C_eq = clamp(55 + Σ coh.eq.add − 10·(Exposure ≥ 80) + 5·(IP ≥ 100), 0, 100)
dC   = clamp(0.04 × (C_eq − Cohesion), −0.4, +0.4) + Σ coh.daily.add − 0.02 × activeOps
Cohesion' = q(clamp(Cohesion + dC, 0, 100))

LEAK (daily, if Cohesion < 40; 1 draw, `events` stream):
  P_leak = (40 − Cohesion) × 0.004        # 6% /day at C=25
  on hit: Exposure eventGain +1.0 (unattributed), news headline
DEFECTION (weekly gate, if Cohesion < 25; 1 draw, `resistance` stream after planning):
  P_def = (25 − Cohesion) × 0.015
  on hit: 1 Operative slot disabled 30 days, Exposure eventGain +2.0, news headline
```

Mythic difficulty writes a permanent `coh.daily.add −0.10` (canon: Cohesion decays over time).

> New Canon: Day-1 Cohesion = 70; untended equilibrium 55; leak threshold < 40 at (40−C)×0.4%/day for +1.0 Exposure; defection threshold < 25 at (25−C)×1.5%/week costing one Operative slot for 30 days and +2.0 Exposure.

TUNING: **SIM-T14 — Cohesion**

| Constant | Value |
|---|---|
| Day-1 value / base equilibrium | 70 / 55 |
| Reckoning-fear penalty (Exposure ≥ 80) | −10 to C_eq |
| Funded-payroll bonus (IP ≥ 100) | +5 to C_eq |
| Convergence rate / clamp | 0.04 /day / [−0.4, +0.4] |
| Overstretch per active op | −0.02 /day |
| Leak: threshold / P / effect | <40 / (40−C)×0.004 daily / +1.0 Exposure |
| Defection: threshold / P / effect | <25 / (25−C)×0.015 weekly / −1 Operative 30d, +2.0 Exposure |
| Mythic decay | coh.daily.add −0.10 (permanent) |

- **UI surface:** Org sheet meter (canon §3.1); leak/defection produce ticker headlines and a red flash on the Org button.
- **Interactions:** Administration doctrine writes `coh.eq.add`; running many Operations drains it; low Cohesion feeds Exposure (leaks) and the Operative pool (defections); The Dynasty archetype ties Cohesion to network size, The Collective marks it fragile (13-meta injects `coh.eq.add`/`coh.daily.add`).

### 6.4 Reach / Grip / Heat (aggregates)

**Trigger:** recomputed daily in step 8b from the modifier stack + live counts; these are the three Org sheet footer bars (canon §3.6).

```
Reach = clamp(30 + Σ reach.add, 0, 100)          K_reach = clamp(Reach / 30, 0.5, 3.0)
Grip  = clamp(30 + Σ grip.add, 0, 100)           K_grip  = clamp(1 − (Grip − 30) × 0.008, 0.4, 1.25)
HeatBase = 10 + 2 × activeOps + 0.15 × count(regions with Influence ≥ 25)
           + 5·(meridianFormed) 
Heat  = clamp(HeatBase + Σ heat.add, 0, 100)     # heat.add is usually negative (doctrines)
```

`K_reach` multiplies spread inflow (§4.1) and Groundwork (§5.3). `K_grip` multiplies erosion (§4.1) — Grip 30 is neutral, Grip 100 cuts erosion to 44%. Heat converts to Exposure at 0.004 %/day per point (§6.1).

> New Canon: Reach/Grip base 30 with K_reach = Reach/30 (clamp 0.5–3.0) and K_grip = 1 − (Grip−30)×0.008 (clamp 0.4–1.25); HeatBase = 10 + 2/op + 0.15/Entrenched-region + 5 once The Meridian Files exists; Heat→Exposure at 0.004 %/day/pt.

TUNING: **SIM-T17 — Reach / Grip / Heat**

| Constant | Value |
|---|---|
| Reach/Grip base | 30 |
| K_reach | Reach/30, clamp [0.5, 3.0] |
| K_grip | 1 − (Grip−30)×0.008, clamp [0.4, 1.25] |
| HeatBase constant / per op / per Entrenched+ region / Pattern | 10 / +2 / +0.15 / +5 |
| Heat → Exposure | 0.004 %/day per point |

- **UI surface:** three bars on the Org sheet footer; hover itemizes every contributing modifier by source (§3.3).
- **Interactions:** Doctrines are the main writers; op count feeds Heat (running six ops is loud); Heat closes the loop into Exposure; Reach/Grip translate doctrine purchases into map-visible spread and durability.

---

## 7. Operatives and Operations

### 7.1 The Operative pool

- Start **2**, cap = `2 + Σ operative.cap.add`, hard max **10** (canon §3.3/§6). Each active op occupies exactly 1 Operative for its whole duration. Defections (§6.3) disable a slot for 30 days.
- **Disable conflict rule:** defections and event-driven Operative disables **never interrupt an in-flight Operation**. A disable claims the lowest-index free slot; if none is free, it queues (FIFO — a second disable queues behind the first) and claims the next Operative released, its disable clock (30 days for a defection; the event's stated duration otherwise) starting **at claim**. A queued disable outranks any new launch for the next freed slot, so effective capacity for new launches drops immediately.
- **UI surface:** Org sheet → Operations tab: slot tokens (occupied/free/disabled), per-op progress rings; a queued disable renders as a hatched "pending" token on the slot row, source and clock in its tooltip.
- **Interactions:** Doctrines (+1 per relevant tier), Directorate archetype (+2), Cohesion defections (−1 temp); slot scarcity is the op-economy governor alongside IP costs (04).

> New Canon: Operative disables never interrupt in-flight Operations — lowest-index free slot, else a FIFO queue claiming the next released Operative, the disable clock starting at claim.

### 7.2 Lifecycle

1. **Launch** (player, from Region panel or Operations tab): requires a free Operative, target validity (SIM-T20), and the IP cost (amount owned by 04, scaled by `op.cost.mult`). Duration = `round(baseDuration × Π op.duration.mult)`, min 3 days.
2. **Progress**: +1/day in step 4. Ops are not cancellable after day 1 (aborting before then refunds 50% IP, releases the Operative).
3. **Resolution** on completion day: success chance **computed at completion** from live region stats (the world moved while you worked), one draw `u` on `operations` stream.
4. **Target invalidation at resolution:** validity (SIM-T20) is fixed at launch, but the world can delete a target mid-flight. If an op's specific target ceases to exist before completion — its election is suspended, cancelled, or flagged Levers-proof (07); its Notable is removed by topple, turnover, or succession (06/07); its resistance network dissolves to R = 0; its pending spike is cleared by another source — the op **auto-aborts on the day of invalidation**: 50% IP refund, Operative released, no Exposure, one news line. Payloads of an op that already resolved are never clawed back, with one exception: an unconsumed `election.swing.add` expires the day its election is suspended (news line, no refund — the lever was pulled, the door moved). SIM-T20's target-validity column defines each op's "specific target"; 07 §2.3 owns the election-side triggers.

> New Canon: Success chance is evaluated at completion day, not at launch. In-flight ops auto-abort with a 50% IP refund when their specific target ceases to exist before completion; a resolved Election Levers' unconsumed swing expires at the suspension announcement.

### 7.3 Success math

```
P = clamp( Base_risk + c_I × Influence_t + c_A × IntelligenceActivity_t + c_R × Resistance_t
           + Σ op.success.add (global + opType scope) + K_diff.opSuccessAdd, 5, 95 )   # percent
u = operations.next() × 100
outcome: u < 0.15 × P            → CRITICAL SUCCESS (numeric payload effects × 1.5)
         u < P                   → SUCCESS
         u ≥ 100 − 0.25×(100−P)  → BOTCH (failure Exposure per SIM-T21 + exposé Flashpoint spawns, §9.2)
         otherwise               → FAILURE
```

TUNING: **SIM-T20 — Operation parameters**

| Operation | Risk | Base % | Duration (days) | Target validity | c_I | c_A | c_R |
|---|---|---|---|---|---|---|---|
| Infiltrate | Low | 80 | 12 | any region, Influence < 60 | +0.10 | −0.12 | −0.08 |
| Media Blitz | Low | 80 | 6 | Influence ≥ 1 | +0.08 | −0.06 | −0.06 |
| Counter-Sweep | Medium | 65 | 10 | Resistance ≥ 10 | +0.10 | −0.10 | +0.05 |
| Election Levers | Medium | 65 | 14 | election in 15–45 days (07) | +0.12 | −0.12 | −0.08 |
| Financial Injection | Low | 80 | 8 | any region | +0.10 | −0.05 | −0.04 |
| Leverage Dossier | High | 50 | 20 | hostile Notable present (06/07) | +0.08 | −0.15 | −0.05 |
| Disinformation | Medium | 65 | 10 | any region OR global (Reckoning) | +0.10 | −0.10 | −0.05 |
| Extraction | High | 50 | 5 | pending burned-asset spike | +0.05 | −0.15 | 0 |

> New Canon: Base success 80/65/50 by risk band; base durations per table (all within canon's 5–30); crit band 15% of P (effects ×1.5); botch band 25% of the failure range (adds an exposé Flashpoint, Exposure stays at the canon +2/+5/+8).

### 7.4 Failure and payloads

TUNING: **SIM-T21 — Outcomes & failure Exposure**

| Risk | Failure Exposure (canon +2..+8) | Botch |
|---|---|---|
| Low | +2.0 | +2.0, and an exposé Flashpoint spawns in the target region |
| Medium | +5.0 | +5.0, ditto |
| High | +8.0 | +8.0, ditto |

Failure Exposure enters §6.1 as `eventGain` (so Pattern ×1.25 and difficulty multipliers apply — a botched High op during the Reckoning on Brutal is a catastrophe by design).

TUNING: **SIM-T22 — Operation effect payloads**

| Operation | Success payload | Failure payload (besides Exposure) |
|---|---|---|
| Infiltrate | Untouched target: Influence = 3.000. Else: `inf.growth.add +0.25` region, 60d | `intel.daily.add +0.10` region, 30d |
| Media Blitz | `pc.daily.add +1.2` region 8d, then a scheduled `pc.daily.add −0.4` region 12d (starts day 9 — the bump decays, canon); `inf.growth.add +0.10` region 20d | PC −2.000 one-time |
| Counter-Sweep | one-time `R' = max(0, 0.75 × R − 5)`; reveals hidden cells to 06 | R +3.000 one-time |
| Election Levers | `election.swing.add +12` for that election (07 consumes) | hostile swing −6; PC −3.000 |
| Financial Injection | `econ.monthly.add +3` region, 90d (3 monthly ticks); `stab.daily.add +0.15` region, 60d | IP spent, no effect |
| Leverage Dossier | target Notable neutralized (06/07 removes their modifier); `res.growth.mult ×0.7` region 90d (leader) OR `intel.daily.add −0.30` region 90d (spymaster/journalist) | `res.growth.add +0.05` region 30d; news |
| Disinformation | Exposure −2.0 delivered as `exposure.daily.add −0.5`, global, 4d (smeared so the −0.5/day floor cannot clip it, §6.1); `exposure.region.mult ×0.3` region, 45d; if global target during Reckoning: `exposure.passive.mult ×0` 10d instead of region effect | none extra (the +5 is the story) |
| Extraction | pending spike cancelled; Cohesion +3.000 | the pending spike (+6.0) fires today; the +8 failure total is `spike 6 + evidence 2` |

Burned-asset spikes: certain 08 events and botches create `pendingSpike {amount: +6.0, dueDay: day + 5}`; Extraction targets it; unhandled spikes fire in step 3a. A pending spike targeted by an in-flight Extraction is **suspended**: it does not fire in step 3a on its dueDay; when the Extraction resolves in step 4 it is cancelled (success) or fires that same tick (failure — the "+8 = spike 6 + evidence 2" arithmetic above). A base-duration (5-day) Extraction launched the day its spike is created therefore still wins the race.

> New Canon: A pending spike targeted by an in-flight Extraction is suspended past its dueDay and resolves with that op — cancelled on success, fired on failure. One-time Exposure reductions are always delivered in smear form (`exposure.daily.add −0.5 × N days`; Disinformation's −2.0 = 4 days).

- **UI surface:** Operations tab (launch, slots, progress rings, projected P with breakdown); resolution popup (stamped OUTCOME seal); failures push a ticker headline; a pending burned-asset spike surfaces as a crimson chip on the World sheet → Reckoning tab source area ("Burned asset — +6.0 Exposure in N days", deep-linking to the region's Extraction launcher) and as a countdown line on the Extraction row of the ops launcher (component recipes: 10/11).
- **Interactions:** success math reads three region stats; payloads write through the modifier stack (§3); failures feed Exposure (§6.1) and Flashpoints (§9.2); active op count feeds Heat (§6.4) and Cohesion (§6.3); Doctrines modify every column via `op.*` keys.

---

## 8. Injection APIs: Doctrines, events, elections

### 8.1 Doctrines

Purchasing a Doctrine node (Doctrines tab; costs per canon §6 tiers, node lists in `upgrades/*.md`) immediately calls `addModifier(...)` with `source = doctrine:<tree>:<node>`, `expiresOnDay = PERMANENT`. Doctrines only ever act through registry keys (§3.3) — a doctrine that "speeds spread in Khaldera" is exactly `reach.add +6, scope continent:Khaldera`. Refunds do not exist; respec is out of scope.

### 8.2 Elections (hook; 07 owns cycles and factions)

- Election dates are **deterministic** — there is no init-time date draw (16 R-06): each region's first election day and cadence come from the atlas calendar (`02` §5; Tirvala Day 60 … Corvado Day 640). The `elections` stream is reserved for the POL-T11 draw sites: annulment, shock, detection, policy, leader, succession, and the weekly snap-election checks/date jitter.
- Election-day resolution (step 3c) computes outcome (07 math) reading `election.swing.add` and writes result modifiers with `source = election:<region>:<day>`, duration = one cycle (the region's atlas cadence).

TUNING: **SIM-T27 — Election hook fallbacks (live values come from the atlas calendar and 07; see 16 R-06/R-07)**

| Constant | Value |
|---|---|
| Default cycle | 720 days — fallback for hypothetical content only; per-region atlas cadences govern (16 R-07) |
| First election day | deterministic per-region atlas calendar — no init draw (16 R-06) |
| Friendly result payload | `inf.growth.mult ×1.15` + `intel.daily.add −0.10`, region, 720d |
| Hostile result payload | `intel.daily.add +0.20` + `res.decay.add −0.02`, region, 720d |
| Election Levers swing | +12 pts (SIM-T22) |
| Difficulty lean (Casual/Std/Brutal/Mythic) | +8 / 0 / −8 / −8 swing pts (canon §5.3 "forgiving/hostile") |

### 8.3 Events (hook; 08 owns the catalog)

Daily cadence roll (step 3b scheduling, `events` stream): `P_event = (0.06 + 0.02 × phaseIndex) × K_chaos`, max one popup event queued per day (info-only news items are uncapped). Event effects are one-time deltas plus modifiers with `source = event:<id>`.

TUNING: **SIM-T26 — Event cadence**

| Constant | Value |
|---|---|
| Daily popup-event P | (0.06 + 0.02 × phaseIndex) × K_chaos |
| Popup cap | 1/day (queue overflow carries to next day) |
| Exposé event Exposure | +1.0 .. +5.0 (canon; 08 assigns per event) |

- **UI surface:** event popups (info/choice), ticker; election reports per canon §5.5.
- **Interactions:** K_chaos ties events to WSI (§6.2); exposé events feed Exposure and Resistance; election results bend Influence growth and Intelligence Activity for years.

---

## 9. Windfall and Flashpoint timing

IP amounts per Windfall are owned by `04-influence-economy.md`; this section owns **when and where** things appear.

### 9.1 Windfall timing

- **Milestone spawns** (immediate, event-driven, no RNG): first Foothold on each continent; each region promotion to Dominated or to Controlled; election won via Election Levers; Flashpoint resolved before escalation; crisis event managed (08 flags which).
- **Timed spawns** (step 11b, `spawns` stream): if `activeWindfalls < cap`: one draw, `P = 0.10 + 0.02 × count(Dominated+ regions)`, capped 0.40. On success, one placement draw: weighted pick over regions with Influence ≥ 25, weight = Influence. If no region is Entrenched+ (the normal case before ~Day 110), placement falls back to an Influence-weighted pick over all regions with Influence ≥ 1 — the start region seeds at 10.000, so the candidate set is effectively never empty (if it somehow is, the success is discarded). The placement draw is consumed either way.
- Lifetime 20 days, with two distinct end-of-life signals: value decays over the final 5 days (04 ECO-T04), rendered as the depleting decay arc (11 FX-T05); the expiry fade pulse runs over the last 3 days only. Cap: 3 concurrent, + `windfall.cap.add`.

TUNING: **SIM-T24 — Windfall timing**

| Constant | Value |
|---|---|
| Timed spawn P | 0.10 + 0.02 × Dominated+ count, cap 0.40 |
| Concurrent cap | 3 (+`windfall.cap.add`) |
| Lifetime | 20 days (value decay over the final 5 per ECO-T04/FX-T05; expiry fade pulse over the last 3) |
| Placement | Influence-weighted pick over I ≥ 25 regions, 1 draw; fallback when none is Entrenched+: all I ≥ 1 regions (discard on empty set) |

### 9.2 Flashpoint timing

Spawn triggers (no RNG — all deterministic consequences): resistance tier-up (§4.2.1), exposé published (06/08), crisis event flagged by 08, op botch (§7.3). One Flashpoint marker per region; extra triggers stack a count badge and reset the clock.

Escalation: each Flashpoint carries a clock (days, by difficulty). At zero, it escalates by source type, re-arms, and can escalate **3 times total** before going dormant (it remains tappable):

TUNING: **SIM-T25 — Flashpoint escalation (a: per-source effects)**

| Source | Escalation effect (each) |
|---|---|
| tier-up | Resistance +5.000 in region |
| exposé | Exposure eventGain +1.0 |
| crisis | Stability −5.000 in region |
| botch | Intelligence Activity +10.000 in region |

TUNING: **SIM-T25 — Flashpoint escalation (b: clocks by difficulty)**

| Constant | Casual | Standard | Brutal | Mythic |
|---|---|---|---|---|
| Escalation clock | 15 d | 10 d | 8 d | 7 d |
| Max escalations | 3 | 3 | 3 | 3 |

> New Canon: Windfall timed-spawn math, 3-slot base cap, 20-day lifetime (value decay over the final 5 days per ECO-T04, expiry fade pulse over the last 3), placement fallback to Influence ≥ 1 regions when no region is Entrenched+; Flashpoint escalation clocks 15/10/8/7 by difficulty with 3 re-arms and the per-source escalation table.

- **UI surface:** canon §3.7 — gold bubbles / red pulses on the map, pulsing (the only pulsing elements per canon §5.6); tapping a Flashpoint opens the event or Region panel; the escalation clock shows on hover.
- **Interactions:** Windfalls close the IP loop with Doctrines (04); Flashpoints bind Resistance, events, Exposure, and Stability into one attention economy — ignoring the map costs you in four systems at once.

---

## 10. Difficulty constants

TUNING: **SIM-T23 — Difficulty multipliers (canon §5.3 made exact)**

| Constant | Casual | Standard | Brutal | Mythic |
|---|---|---|---|---|
| K_diff.exposureGain | 0.75 | 1.00 | 1.25 | 1.25 |
| IP gain mult (04 applies) | 1.25 | 1.00 | 1.00 | 1.00 |
| K_diff.resGrowth | 0.70 | 1.00 | 1.00 | 1.00 |
| K_diff.resSpawn | 0.50 | 1.00 | 1.00 (+weakest-region +0.04) | 1.00 (ditto) |
| K_diff.opSuccessAdd | +3 | 0 | −5 | −5 |
| Election lean (swing pts) | +8 | 0 | −8 | −8 |
| Flashpoint clock | 15 d | 10 d | 8 d | 7 d |
| Meridian Files threshold | 40 | 40 | 40 | 25 |
| Cohesion decay | — | — | — | coh.daily.add −0.10 |

---

## 11. Worked examples

Both traces use the formulas above verbatim; every written value is quantized per §2.1. Region baselines and edges marked *(illustrative)* are placeholders until `02-world-atlas.md` lands; the arithmetic is exact regardless.

### 11.1 Early game — Day 14 (14 Veld 2041), weekly gate day

Dawn state *(assumed)*: start region **Solmara** (index 3): Influence 11.500, Resistance 0, Stability 62.000, PublicConfidence 52.000, IntelligenceActivity 18.500, Economy 58, Infrastructure 55, DevTier 3, OrgTier 3. One doctrine owned: Media T1 (illustrative node) = `inf.growth.mult ×1.10` global + `heat.add +1`. One active op: Infiltrate → Arlenne, launched Day 6 (duration 12 → resolves Day 18). Exposure 0.560, Cohesion 69.100, IP 46, 1 Windfall on map. No other region has Influence or Resistance.

| Step | Computation | Result |
|---|---|---|
| 2 Expiry | no modifiers due | — |
| 3 Scheduled | nothing due; event cadence roll: P = 0.06 × K_chaos 1.0 = 0.06, u = 0.7134 | no event |
| 4 Ops | Infiltrate progress 8/12 | continues |
| 6 Spread | Solmara I = 11.5 < 25 → exerts no pressure; all pressures 0; no Groundwork anywhere | — |
| 7a Influence (Solmara) | b 0.150 (Foothold); K_F = 0.6+0.008×55 = 1.040; K_D 1.0; K_N 1.0 (neighbors at 0); K_A = 1/(1+0.012×18.5) = 0.81833; K_P = 1.2−0.006×52 = 0.888; K_R 1.0; growth = 0.150×1.040×0.81833×0.888×**1.10** = 0.12470; spreadIn 0; erosion 0 | I' = q(11.62470) = **11.625** |
| 7b Resistance | R = 0 everywhere → skip | — |
| 7c Stability | S_eq = 0.35×58 + 0.20×55 + 0.25×52 + 20 = 64.300; dS = 0.05×2.300 = 0.115 | S' = **62.115** |
| 7d PC | P_eq = 0.45×62 + 0.25×58 + 0.10×55 + 10 = 57.900; dP = 0.05×5.900 = 0.295 | PC' = **52.295** |
| 7e Intel | A_base = 8+6×3 = 26; A_target = 26 + 0.25×11.5 = 28.875; dA = 0.04×10.375 = 0.415 | A' = **18.915** |
| 8a Cohesion | C_eq = 55 (IP 46 < 100, Exposure < 80); dC = clamp(0.04×(55−69.1), −0.4, 0.4) = **−0.400** (clamp fires) − 0.02×1 op = −0.420; C ≥ 40 → no leak roll | C' = **68.680** |
| 8b Aggregates | Reach 30 (K_reach 1.0); Grip 30 (K_grip 1.0); Heat = 10 + 2×1 + 0.15×0 + 0 + 1 = **13** | heatGain 0.052 |
| 8c Exposure | drip: 6 qualifying wealthy regions *(illustrative: Arlenne, Norvela, Kestrel Isles, Qassara, Okaru, Australis)*, all I = 0 → 6 × 0.006 × 0.5 = 0.018; gross = (0.052+0.018) × 1.0 × 1.0 = 0.070; reductions 0 | Exposure' = **0.630** |
| 8d Phases | 0.630 < 40 → Quiet Phase | — |
| 9 Weekly | resistance spawn pass: 24 draws in index order; e.g., Ostrenia (S 38 *(illustrative)*): P = 0.02+0.06 = 0.08, u = 0.6641 → miss; all 24 miss. Spread pass: no region R ≥ 40 → 0 draws. Elections: earliest is Tirvala Day 60 (atlas calendar; 46 days out > 30) → not surfaced | — |
| 11 Spawns | no Flashpoints; Windfall roll: active 1 < 3, P = 0.10 + 0.02×0 = 0.10, u = 0.4310 | no spawn |
| 12 Checks | Exposure 0.63; collapse count 0; day ≤ 30 skips Eradication; 1/24 regions ≥ 60? no; mandate share 0% → streak 0 | — |
| 13 Emit | 0 headlines queued; graph samples appended | — |

Net read: fourteen days in, the organization is one quiet province and a promise. The world has not noticed, which is the point.

### 11.2 Late game — Day 812 (2 Avel 2043), Reckoning, weekly gate day

Dawn state *(assumed)*: Exposure 84.200 (`meridianFormed`, `aletheiaFormed` both true), Cohesion 61.000, IP 214, 5 active ops (one resolves today), 17 regions Entrenched+ (I ≥ 25), 9 Dominated+. Doctrines aggregate to: `inf.growth.mult ×1.45` (global product), `reach.add +32` (Reach 62), `grip.add +28` (Grip 58), `heat.add −8`, `res.decay.add +0.05` (global), `exposure.daily.add −0.05` (ECN-A4 Mirror Banks — the catalog's sole writer of this key), `exposure.passive.mult ×0.5`, `coh.eq.add +12`, `windfall.cap.add +1`, `op.success.add +6` scope `opType:Counter-Sweep`. Focus region **Chandara** (13): I 76.000, R 28.000 (Contested; Cell tier), S 51.000, PC 44.000, A 55.000, E 62, F 58, DevTier 3, OrgTier 3, neighbor mean Influence 64. Edges *(illustrative)*: land from I = 68 (ΔD 0), land from I = 71 (ΔD 1), sea from Maylaru I = 82 via **Maylaru Straits**, gate in state B — Warden (ATLAS-GATE-MAYLARU, per 16 R-02: Influence ×2.0). Velgrad: Counter-Sweep resolving today; Velgrad I 41.000, A 72.000, R 63.000 (Front).

| Step | Computation | Result |
|---|---|---|
| 2 Expiry | a spent Media Blitz decay modifier expires | removed |
| 3 Scheduled | no spikes; event roll: P = (0.06+0.02×2) × K_chaos 1.08 = 0.108, u = 0.5522 | no event |
| 4 Ops | **Counter-Sweep (Velgrad)** completes: P = 65 + 0.10×41 − 0.10×72 + 0.05×63 + 6 = **71.05**; u = 0.2211 → 22.11: ≥ 10.66 (no crit), < 71.05 → **SUCCESS**. R_Velgrad = max(0, 0.75×63 − 5) = **42.250** → drops below 55 → Front dissolves to **Movement** (hysteresis); hidden cells revealed to 06; Operative released (4 ops remain active) | Velgrad R 42.250 |
| 5 Snapshot | includes Velgrad's new 42.250 | — |
| 6 Spread | Chandara pressure = 0.68×1.00×1.00 + 0.71×1.00×0.85 + 0.82×0.55×2.0×1.00 = 0.680+0.6035+0.902 = **2.18550** | — |
| 7a Influence (Chandara) | b 0.180 (Dominated); K_F = 1.064; K_D 1.0; K_N = 1+0.003×64 = 1.192; K_A = 1/(1.66) = 0.60241; K_P = 1.2−0.264 = 0.936; K_R = 1−0.168 = 0.832; growth = 0.180×1.064×1.192×0.60241×0.936×0.832×**1.45** = 0.15529; K_reach = 62/30 = 2.06667; spreadIn = 0.10×2.18550×2.06667×0.60241×0.936 = 0.25468; K_grip = 1−28×0.008 = 0.776; erosion = 0.004×28×0.776 = 0.08691; dI = 0.15529+0.25468−0.08691 = 0.32306 | I' = q(76.32306) = **76.323** |
| 7b Resistance (Chandara) | U_S = 0 (S 51 ≥ 35); U_occ = (26/50)×(6/50) = 0.0624; growth = 0.14×0.0624×1.15 = 0.01005; decay = 0.05 + 0.05 (doctrine) = 0.100; dR = −0.08995 | R' = **27.910** (stays Cell; 27.9 ≥ 15) |
| 7c Stability | S_eq = 0.35×62+0.20×58+0.25×44+20−0.30×28 = 55.900; dS = 0.05×4.900 = 0.245 | S' = **51.245** |
| 7d PC | P_eq = 0.45×51+0.25×62+0.10×58+10 = 54.250; raw dP = 0.05×10.250 = 0.5125 → **clamp +0.500 fires** | PC' = **44.500** |
| 7e Intel | A_target = 26 + 0.25×76 + 10×2 = 65.000; dA = 0.04×10.000 = 0.400 | A' = **55.400** |
| 8a Cohesion | C_eq = 55+12−10+5 = 62; dC = 0.04×1.000 − 0.02×**4** ops (live count after step 4's release) = 0.040−0.080 = −0.040; C ≥ 40 → no leak roll | C' = **60.960** |
| 8b Aggregates | HeatBase = 10 + 2×4 + 0.15×17 + 5 = 25.550; Heat = 25.550 − 8 = **17.550**; heatGain = 0.0702 | — |
| 8c Exposure | drip: 3 wealthy regions still un-Controlled, all I ≥ 25 → 3×0.006×1.5 = 0.027 (< cap 0.15); passive = 0.20×0.5 = 0.100 (84.2 ≥ 78); gross = (0.0702+0.027+0.100) × **1.25** × 1.0 = 0.24650; reductions = 0.050; dExp = 0.19650 (> −0.5 floor) | Exposure' = q(84.39650) = **84.397** |
| 8d Phases | ratchets already set; passive stays armed (≥ 78) | — |
| 9 Weekly | spawn pass: draws for the 14 R = 0 regions → all miss this week; spread pass: Velgrad now Movement → P 0.35, u = 0.8102 → miss (2 other Movements also miss); 06 actions: 1 protest executed (owned by 06); defection: Cohesion 60.96 ≥ 25 → no roll | — |
| 11 Spawns | Flashpoint in Velgrad (exposé, clock 4d) ticks to 3d; Windfall roll: active 2 < 4 (cap 3 + `windfall.cap.add +1`), P = 0.10+0.02×9 = **0.28**, u = 0.2640 → **spawn**; placement draw over 17 I≥25 regions lands on Tsingara | Windfall on Tsingara |
| 12 Checks | Exposure 84.397 < 100; collapse count 2 < 12; 9 regions ≥ 60 (Silent Hegemony needs 24); controlled pop share 41% < 80% → mandate streak stays 0 | game continues |
| 13 Emit | headlines: Counter-Sweep success (Velgrad), Windfall sighting; Exposure meter blinks amber | — |

Monthly sidebar (Day 810, two days earlier, for the gate not shown above) — Ostrenia, E 44.000, anchor 52, S 41.000, R 33.000: `dE = clamp(0.20×8, −2, 2) = +1.600 + 1.5×(−9/50) = −0.270 − 2.5×0.330 = −0.825 → +0.505` → E' = 44.505. Infrastructure: E in [40,60) → +0.2 → F' += 0.200. WSI recomputed to 55.1 → K_chaos = 1.049 → shown above rounded into the 1.08 event roll after two crisis-weight modifiers (08).

Net read: at Exposure 84 the daily budget is arithmetic — 0.246 gross against 0.050 of standing suppression buys the Director roughly 80 more days unless a Disinformation rotation (SIM-T22's smeared −0.5 × 4 d) claws some back. Commission Aletheia does not hurry; it compounds.

---

## 12. Performance notes

- **Scale is small; keep it boring.** 24 regions × 10 stats, ~60–70 edges, ≤ 200 live modifiers, ≤ 10 ops. A full tick is O(regions + edges + modifiers) ≈ a few thousand float ops — well under 0.1 ms on a 2015 laptop. Do not build ECS machinery for this.
- **Modifier caches:** maintain per-(key, scope) running ADD-sums and MULT-products, invalidated only on add/expire (tick step 2 and payload writes). Resolution then costs O(1) per lookup instead of O(modifiers).
- **Snapshot cheaply:** the step-5 snapshot is a copy of 24 × ~12 int32s (structured clone of a flat Int32Array, ~1.2 KB). Double-buffer two arrays and swap.
- **Sim/render decoupling:** the tick scheduler (setInterval-equivalent driven by rAF accumulator, 1000/500/250 ms) runs the sim; rendering reads a diff-event queue. At 4×, batch UI notifications per tick, coalesce map recolors, and let the 800 ms state-transition animation (canon §5.6) interpolate across ticks.
- **Graphs:** per-day samples into fixed ring buffers (1,600 entries ≈ 4.4 game years) of int32 milli-points; Data-tab charts decimate to canvas width on draw, never per tick.
- **Saves:** full state ≈ 15–25 KB JSON (fits localStorage easily); serialize Int32Arrays as base64. Autosave off the tick thread is unnecessary at this size — do it synchronously at the SIM-T01 cadence.
- **Determinism guard in CI:** the §2.3 hash tests run headless in Node; any PR that changes a TUNING value must update the golden hash alongside `16-balancing.md`.
- **Background tabs:** clamp the rAF accumulator to ≤ 8 pending ticks; simulate them in a burst on focus (identical math), never extrapolate.

---

## Appendix A — TUNING table index

SIM-T01 Clock & scheduler · SIM-T02 Numeric representation · SIM-T03 RNG streams · SIM-T04 Influence growth · SIM-T05 Influence erosion & spread-in · SIM-T06 Groundwork · SIM-T07 Resistance daily rates · SIM-T08 Weekly resistance planning · SIM-T09 Stability · SIM-T10 Economy (monthly) · SIM-T11 Infrastructure (monthly) · SIM-T12 Public Confidence · SIM-T13 Intelligence Activity · SIM-T14 Cohesion · SIM-T15 WSI & event chaos · SIM-T16 Exposure · SIM-T17 Reach/Grip/Heat · SIM-T18 Routes, tiers, chokepoints · SIM-T19 Archetype spread overrides · SIM-T20 Operation parameters · SIM-T21 Outcomes & failure Exposure · SIM-T22 Operation effect payloads · SIM-T23 Difficulty multipliers · SIM-T24 Windfall timing · SIM-T25 Flashpoint escalation · SIM-T26 Event cadence · SIM-T27 Election hook defaults

## Appendix B — New Canon declared by this document

1. Canonical region iteration index 1–24 = canon §4 listing order.
2. Weekly gate `day mod 7 == 0`; monthly gate `day mod 30 == 0`.
3. Int32 milli-point storage; round-half-up quantization on write; float64 intermediates.
4. RNG streams `operations`, `spawns`, `worldgen` added to canon's four; stream seed = `fnv1a32(name) XOR runSeed`.
5. Modifier stack: ADD → MULT → CLAMP; scope inheritance region ⊂ continent ⊂ global; REFRESH default stacking; the §3.3 key registry; `inf.growth.add` is exempt from `inf.growth.mult` (§4.1's written order is normative there).
6. Resistance tier hysteresis: gain 20/40/60, lose 15/35/55.
7. Groundwork hidden seeding meter (0–100) for Untouched regions; start region initializes at Influence 10.000.
8. Route weights land 1.00 / sea 0.55 / air 0.40; tier-match factor `max(0.4, 1 − 0.15×|ΔD|)`; chokepoint gate table (SIM-T18 — fallback for untagged future chokepoints; the three named gates use the ATLAS-GATE tables, 16 R-02); only Influence ≥ 25 regions exert pressure.
9. Org Operating Tier (Influence-weighted mean Development tier over Entrenched+ regions, monthly; init = start region tier; holds its previous value at gates where no region is Entrenched+).
10. Default `A_base = 8 + 6 × DevTier`; default Economy anchor = Day-1 Economy.
11. Exposure: phase ratchets never disband; Reckoning passive hysteresis at 78; wealthy-press drip = Economy ≥ 60 ∧ DevTier ≥ 4 ∧ not Controlled, weights 0.5/1.0/1.5, cap 0.15/day.
12. Reach/Grip/Heat numeric definitions (SIM-T17); Heat→Exposure 0.004 %/day/pt.
13. Cohesion: Day-1 = 70, equilibrium 55, leak (<40) and defection (<25) mechanics.
14. Operations: base success 80/65/50; durations SIM-T20; crit band 15% of P (×1.5 effects); botch band 25% of failure range (spawns exposé Flashpoint); failure Exposure exactly +2/+5/+8; success computed at completion day; Infiltrate seeds Influence 3.000 on Untouched targets. A targeted pending spike is suspended until its Extraction resolves (§7.4); Operative disables never interrupt in-flight ops (FIFO queue, clock at claim, §7.1); in-flight ops auto-abort with a 50% refund on target invalidation (§7.2); Disinformation's −2.0 lands as `exposure.daily.add −0.5` × 4 d.
15. Windfall timed spawns (P = 0.10 + 0.02×Dominated+, cap 0.40; 3 slots base; 20-day lifetime — value decay final 5 d per ECO-T04, expiry pulse last 3; placement falls back to Influence ≥ 1 regions when none is Entrenched+); Flashpoint escalation clocks 15/10/8/7 with 3 re-arms and per-source effects (SIM-T25/§9.2).
16. Event cadence `(0.06 + 0.02×phaseIndex) × K_chaos`; `K_chaos = clamp(1 + (60−WSI)×0.01, 1.0, 1.6)`.
17. Election hook fallbacks (SIM-T27): payload/lean table; live dates and cadences are deterministic from the atlas calendar — no init draw (16 R-06/R-07).
18. Difficulty constants made exact in SIM-T23.
