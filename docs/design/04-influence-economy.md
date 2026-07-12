# 04 — Influence Economy: IP Sources, Sinks, Pacing, Windfalls, Objectives

> Owns: every IP amount in the game — Windfall values, milestone awards, objective rewards, passive income, Doctrine node costs, Operation costs, difficulty IP modifiers, anti-farm rules, and the pacing curve that reconciles them to canon §6's target (a winning Standard run earns **1200–2000 IP**; the full Doctrine catalog costs **~4200–4800 IP**).
> Consumes: Windfall/Flashpoint *timing* from `03-simulation.md` §9 (SIM-T24/T25 — spawn cadence, concurrent cap, lifetime are owned there and only referenced here); Operation durations/success math from `03-simulation.md` §7 (SIM-T20/T21/T22); regional economy riders from `02-world-atlas.md` (budgeted here, defined there); event IP options from `08-events-*.md`; node lists from `upgrades/*.md`; consolidated constants land in `16-balancing.md`.
> Every IP value is a plain integer (SIM-T02). Nothing in this document draws RNG except where a `spawns`-stream draw site is explicitly declared (§9.2).

---

## 1. The IP resource

**Trigger:** every credit and debit in the game routes through one function, `creditIP(source, base)` / `debitIP(sink, amount)`.
**Effect:** IP is a single global integer, canon range 0–9999. Credits above the cap are lost. Debits below 0 are illegal — the UI disables anything unaffordable.
**UI surface:** bottom-left HUD counter (canon §5.5). Every credit fires a `+N` gold flyup from its source (bubble, region, objective chip) to the counter; every debit fires a `−N` charcoal flyup from the counter to the sink. Counter turns amber at 9,500 with tooltip "reserves near capacity."
**Interactions:** Doctrines and Operations (the two sinks, §5); Cohesion (`03` §6.3 grants +5 equilibrium while IP ≥ 100 — hoarding has a defensive use); archetypes (Syndicate `windfall.ip.mult ×1.20` per canon §5.2 and SIM-T03 registry).

### 1.1 Credit pipeline (exact order)

Every credit resolves in this order. Steps 2–3 apply only where noted.

1. **Base value** — integer from the tables in §2–§3.
2. **Regional riders** (Windfalls only) — `02-world-atlas.md` percentage modifiers for the bubble's region (e.g., Patagora Boom +50%, Suvarna Straits Warden +20%).
3. **`windfall.ip.mult`** (Windfalls only) — Syndicate archetype, Doctrine nodes.
4. **`ip.gain.mult`** — difficulty (Casual ×1.25 per SIM-T23) and archetype global IP modifiers.
5. **Round half-up, minimum 1.**
6. **Saturation tier** (timed Windfalls only, §4.4) — ×1 / ×0.5 / ×0.25, round half-up, minimum 1.
7. **Lifetime decay** (Windfalls only, §4.2) — flat subtraction, minimum 1.
8. **Clamp** to `9999 − currentIP`.

> New Canon: The credit pipeline above; round half-up with minimum credit 1 IP; overflow above 9999 is lost; HUD amber warning at 9,500. New registry key `ip.gain.mult` (×, global scope, applies to every IP credit; sources: difficulty, archetypes) is added to the SIM §3.3 registry.

TUNING: **ECO-T01 — IP resource constants**

| Constant | Value |
|---|---|
| IP range | 0–9999 (int, canon §3.1) |
| Start grant (Standard/Brutal/Mythic) | 30 IP, credited on Day 1 |
| Start grant (Casual) | 40 IP |
| Rounding | half-up after all multipliers; min credit 1 |
| Overflow | lost above 9999 |
| HUD warning threshold | 9,500 |
| Cohesion payroll bonus threshold | IP ≥ 100 → `coh.eq.add +5` (owned by 03 §6.3, listed for cross-reference) |

> New Canon: Start grant 30 IP (40 on Casual), credited on Day 1 (1 Veld 2041).

---

## 2. IP sources I — direct awards (no bubble)

Direct awards credit instantly with a flyup; no map interaction required. All "first time" flags are **permanent per region** — a region that falls back and re-promotes pays nothing twice (see §8 audit).

**Trigger:** state-transition detection during tick steps 7 (region updates), 8 (global meters), 10 (monthly gate), and election resolution (step 3c).
**Effect:** per ECO-T02.
**UI surface:** `+N` flyup from the region (or from the WSI readout on the World sheet for streaks); ticker line for Entrenched-and-above transitions; the Region panel shows a small ledger icon on states already cashed.
**Interactions:** Influence growth (`03` §4.1) drives the transition cadence; elections (`07`) drive the election award; WSI (`03` §6.2) drives the streak; the monthly gate (`03` step 10) is the clock for trickle and streaks.

TUNING: **ECO-T02 — Direct IP awards**

| Award | Amount | Trigger (exact) | Cap / flag |
|---|---|---|---|
| Foothold reached | +2 | region's Influence crosses ≥1 (incl. Groundwork seeding) | once per region, ever |
| Entrenched reached | +3 | Influence crosses ≥25 | once per region, ever |
| Organic election win | +3 | friendly outcome (07) in a region with Influence ≥25, **not** produced by a successful Election Levers op | once per region per election cycle |
| WSI streak | +5, +1 per consecutive window, cap +8 | monthly gate: WSI ≥ 65 at the gate's recompute (WSI moves only at monthly gates, SIM-T15); streak = consecutive qualifying gates | consecutive counter resets on any failing gate |
| Controlled trickle | +1 per Controlled region, cap +5/month | monthly gate: count regions in Controlled state that day | cap prevents late-run flooding |

> New Canon: All five direct awards, amounts, and caps in ECO-T02. Dominated and Controlled promotions award **Windfalls**, not direct credits (§3), matching 03 §9.1's milestone-spawn list.

Note on the Dominated/Entrenched split: the small early transitions (Foothold +2, Entrenched +3) credit directly because they happen while the player's attention is elsewhere; the big transitions (Dominated, Controlled) spawn Windfalls per `03` §9.1 so the map celebrates them — collecting the reward *is* the victory lap.

---

## 3. IP sources II — Windfall values

`03-simulation.md` §9.1 owns **when and where** Windfalls appear (timed roll: `P = 0.10 + 0.02 × Dominated+`, cap 0.40; milestone spawns immediate and RNG-free; concurrent cap 3 + `windfall.cap.add`; lifetime 20 days). This section owns **how much each bubble pays**.

**Trigger:** Windfall collected (tap, or auto-collect per §4.5).
**Effect:** IP credit per ECO-T03 through the §1.1 pipeline.
**UI surface:** gold bubble (canon §3.7); tooltip shows current value, source type, days remaining, and any riders ("Straits Warden +20%"); saturation state shows as a dimmed coin-stack icon (§4.4).
**Interactions:** spawn probability scales with Dominated+ count (`03` SIM-T24) so this table's phase taper is the counterweight (§8.1); archetypes (Syndicate ×1.20); regional riders (`02`: Patagora ±, Suvarna +20%, Awran/Mbaza 2× spawns, Australis 2× lifetime); Exposure phase (canon §3.8) sets the timed column.

The **phase** used is the Exposure phase (The Quiet Phase / The Pattern Phase / The Reckoning) **at spawn time**, frozen into the bubble — a bubble's value never changes because the meter moved after it appeared.

TUNING: **ECO-T03 — Windfall base values (IP, before pipeline multipliers)**

| Windfall trigger | Quiet | Pattern | Reckoning | Saturation applies | Cap / flag |
|---|---|---|---|---|---|
| Timed spawn (daily roll, SIM-T24) | 5 | 4 | 3 | yes | concurrent cap 3 (03) |
| First Foothold on a continent | 8 | 8 | 8 | no | 6 per run |
| Region promoted to Dominated | 5 | 5 | 5 | no | once per region, ever |
| Region promoted to Controlled | 10 | 10 | 10 | no | once per region, ever |
| Election won via Election Levers (op success AND friendly outcome) | 6 | 6 | 6 | no | once per region per election cycle |
| Flashpoint resolved before first escalation | 4 | 4 | 4 | no | 2 rewarded per region per rolling 360 days |
| Crisis event managed (08 flags `crisisManaged`) | 6 | 6 | 6 | no | once per event instance |
| Model Province (Stability ≥ 80 for 90 consecutive days while Dominated+) | 6 | 6 | 6 | no | once per region, ever |
| Windfall of Necessity (comeback, §8.2) | 2 × timed value | 2 × timed value | 2 × timed value | no | 60-day cooldown |
| Newsprint Windfall (lead-story tap, 09 NEWS-T10) | 3 | 3 | 2 | no (own ledger) | 3 per rolling 30 days; ≈ 70–110 IP/run |

> New Canon: The full Windfall value matrix ECO-T03. Timed values taper by Exposure phase (5/4/3); milestone Windfalls are phase-flat and saturation-exempt. Milestone Windfalls **ignore** the 3-slot concurrent cap — SIM-T24's cap gates only the timed roll. The Model Province streak Windfall and its 90-day condition are new.

The Newsprint Windfall row consolidates `09-news-feed.md` NEWS-T10 (its owner) per 09's handoff. It is a ticker tap, not a map bubble: the credit runs pipeline steps 3–5 and 8 only — no regional riders, no saturation tier, no lifetime decay (09 §9.2) — and it never increments the ECO-T05 saturation ledger; its own 3-per-30-days ledger is the throttle.

Atlas riders that scale rows of this table (defined in `02-world-atlas.md`, budgeted in §6.3): Patagora Boom +50% / Currency Wobble −25%; Suvarna Straits Warden +20%; Awran cap-lift and Mbaza Development-rise spawns at 2× standard value; Velgrad/Ashkara/Patagora event options that multiply spawn *chance* (03's roll) rather than value.

---

## 4. Windfall mechanics (player-facing)

### 4.1 Spawn cadence (reference — owned by 03)

Timed roll daily in tick step 11b on the `spawns` stream: `P = 0.10 + 0.02 × count(Dominated+)`, capped 0.40, rolled only while `activeWindfalls < 3 + windfall.cap.add`; placement is an Influence-weighted pick over regions with Influence ≥ 25. Milestone spawns are immediate and deterministic. Lifetime 20 days, fade pulse over the last 3. Do not restate these numbers anywhere else; SIM-T24 is the single source.

### 4.2 Lifetime value decay

**Trigger:** bubble age enters its final 5 days of lifetime (days 16–20 of a standard 20-day life; days 31–40 under Australis's doubled timer).
**Effect:** collectible value −1 IP per elapsed decay day, cumulative, floor 1. A base-5 timed bubble pays 5 through day 15, then 4/3/2/1/1.
**UI surface:** the fade pulse (03 owns the last-3-days pulse) plus a thinning gold rim; tooltip shows the decayed value, struck-through original.
**Interactions:** auto-collect Doctrines (§4.5) exist to stop decay losses; Australis's `02` rider stretches the full-value window (decay is defined on the *final 5 days*, whatever the lifetime); decay subtracts after the saturation tier per the §1.1 pipeline order (steps 6 → 7); the tooltip always shows the exact post-pipeline payout.

TUNING: **ECO-T04 — Windfall lifetime decay**

| Constant | Value |
|---|---|
| Full-value window | lifetime − 5 days (standard: days 1–15) |
| Decay | −1 IP per day in final 5 days, cumulative |
| Floor | 1 IP |

> New Canon: Windfall value decays −1 IP/day across the final 5 days of lifetime, floor 1.

### 4.3 Collect UX

**Trigger:** pointer-down (not pointer-up — snappier on mobile) inside the bubble's hit circle; or keyboard: bubbles are focusable in spawn order, Enter collects.
**Effect:** immediate credit per §1.1; bubble plays a 250 ms collapse; `+N` flyup to the IP counter; one `coin` stinger (12-audio).
**UI surface:** bubble art 36 px diameter at default zoom; hit circle 60 px diameter (≥ 44 px touch minimum with margin); bubbles scale with zoom but hit circle never drops below 44 px. No drag-sweep collection — one tap, one bubble, deliberately.
**Interactions:** Flashpoints (canon §3.7) share the map layer — Windfall and Flashpoint hit circles never overlap: placement offsets markers ≥ 48 px apart at default zoom; if a region already shows 2 bubbles, further **milestone** bubbles in that region merge into the newest one (values sum; lifetime and decay follow the newest; a merge is still one collection event). Timed bubbles never merge — the concurrent cap keeps them sparse.

> New Canon: 60 px hit circle (44 px floor), pointer-down collection, no sweep-collect, ≥ 48 px marker separation, and milestone-bubble merging (max 2 visible bubbles per region; merged bubble counts as one collection).

### 4.4 Saturation ledger (anti-spam / anti-snowball)

The timed-spawn probability rises with Dominated+ count (SIM-T24) and would otherwise let a late-game map print IP. The ledger caps the *value* side without touching 03's timing.

**Trigger:** collection of a **timed** Windfall. The game keeps a rolling count of timed collections in the trailing 30 days (milestone Windfalls are exempt and do not increment it).
**Effect:** per ECO-T05 — the Nth timed collection in the window pays a tiered fraction.
**UI surface:** a three-coin stack icon beside the IP counter: 3 lit coins = full value tier, 2 = half tier, 1 = quarter tier; tooltip "the market absorbs only so much" with the exact count and reset day. Bubble tooltips show the tier that *would* apply now.
**Interactions:** difficulty (Casual thresholds are looser, ECO-T13); auto-collect (§4.5) counts as collection and can push saturation — the tooltip warns before an auto-collect would land in the quarter tier; Underdog bonus (§8.2) raises base values but never bypasses the ledger.

TUNING: **ECO-T05 — Windfall saturation ledger (timed Windfalls only)**

| Rolling 30-day timed collections | Value multiplier |
|---|---|
| 1st–4th | ×1.00 |
| 5th–8th | ×0.50 |
| 9th and beyond | ×0.25 (min 1 IP) |

> New Canon: The saturation ledger — 4 full / 4 half / rest quarter per rolling 30 days, timed Windfalls only, milestone Windfalls exempt; Casual thresholds 6/10 (ECO-T13).

### 4.5 Auto-collect upgrades

Two Doctrine nodes (homes and costs are binding on `upgrades/*.md`) automate collection at a haircut — convenience is bought, never free, so manual play always yields more.

**Trigger:** bubble age reaches the node's threshold while the node is owned.
**Effect:** per ECO-T06; auto-collection routes through the full §1.1 pipeline (rate multiplier applies at step 3 alongside `windfall.ip.mult`) and increments the saturation ledger.
**UI surface:** auto-collected bubbles pop with a smaller flyup and a ledger-stamp icon; the Doctrines tab lists the active automation; Settings offers "pause auto-collect" (some players want manual control near saturation).
**Interactions:** saturation ledger (auto-collect can waste value if it fires in the quarter tier — the pause toggle is the counterplay); Controlled state (canon §3.2) gates the T2 node's scope; decay (§4.2) is what automation insures against.

TUNING: **ECO-T06 — Auto-collect Doctrine nodes**

| Node | Tree / tier / cost | Behavior |
|---|---|---|
| **Courier Accounts** | Administration T2, 18 IP | Windfalls in **Controlled** regions auto-collect on bubble day 4 at 90% value |
| **Standing Remittance** | Technology T4, 55 IP | All Windfalls auto-collect on bubble day 10 at 80% value; manual collection before day 10 pays full |

> New Canon: Both nodes, their trees, tiers, costs, thresholds, and rates; new registry key `windfall.autocollect` (structured payload `{day, rate, scope}`) added to the SIM §3.3 registry.

### 4.6 Anti-spam caps (summary)

- Concurrent cap 3 (+`windfall.cap.add`) — owned by 03; gates timed rolls only.
- Saturation ledger (ECO-T05) — value-side cap on timed income.
- Milestone once-per-region-ever flags (ECO-T02/T03) — no transition cycling.
- Flashpoint-save reward cap 2/region/360d; crisis reward once per event instance.
- One collection = one tap; no sweep. Collection never triggers a same-day spawn (03's roll runs once, in step 11b).
- All sources are tick-driven: nothing accrues while paused.

---

## 5. IP sinks

### 5.1 Doctrine catalog (primary sink, ~70% of lifetime spend)

Canon §6 sets tier cost bands (T1 8–14, T2 15–25, T3 26–45, T4 50–80, T5 90–150) and the catalog target (4200–4800 IP). This section fixes the default ladder every tree is built from; `upgrades/*.md` may move any node ±10% within its canon band, but each tree's total must stay in **420–480 IP**.

**Trigger:** purchase on Org sheet → Doctrines tab; requires IP ≥ cost and tier gate met.
**Effect:** debit; node's modifiers register permanently via the modifier stack (`03` §8.1). No refunds, no respec (03).
**UI surface:** Doctrines tab shows cost chips; unaffordable nodes desaturate; tier-gated nodes show a lock with "own 2 nodes of the previous tier in this tree."
**Interactions:** every purchased node acts through `03` §3.3 registry keys; Meknara's `02` rider discounts Culture nodes −20% while its trigger holds; Combine archetype discounts Technology tree (13-meta owns the rate); the pacing model (§6) assumes the player affords ~34–40 nodes per run.

TUNING: **ECO-T07 — Doctrine cost ladder (default per tree)**

| Tier | Nodes per tree | Default costs (IP) | Tier subtotal | Gate |
|---|---|---|---|---|
| T1 | 5 | 8, 10, 10, 12, 12 | 52 | none |
| T2 | 4 | 15, 18, 18, 21 | 72 | own ≥2 T1 nodes in this tree |
| T3 | 3 | 28, 30, 34 | 92 | own ≥2 T2 nodes in this tree |
| T4 | 2 | 55, 60 | 115 | own ≥2 T3 nodes in this tree |
| T5 | 1 | 124 (authored capstones range 110–130) | 124 | own both T4 nodes in this tree |
| **Tree total** | **15** | | **455** | |

Shape exception: **Infrastructure** and **Research** use a 5/4/3/2/2 shape — 16 nodes with twin T5 capstones (90 + 92), tree total 474 — declared in their own files and recorded in `16-balancing.md` R-03.

TUNING: **ECO-T08 — Catalog totals**

| Constant | Value |
|---|---|
| Trees | 10 (canon §3.4) |
| Nodes per tree | 15 (5/4/3/2/1); Infrastructure and Research 16 (5/4/3/2/2) |
| Catalog nodes | 152 |
| Authored catalog cost | 4,613 IP (INT 451 · SEC 478 · TEC 461 · INF 474 · RSC 474 · MED/CUL/ECN/DIP/ADM 455 each) |
| Allowed catalog range | 4,200–4,800 (canon §6) |
| Allowed per-tree range | 420–480 |
| Per-node latitude for `upgrades/*.md` | ±10%, within canon tier bands |
| Consolidation | `16-balancing.md` R-03 / BAL-T18a record this shape; ECO-T07's ladder remains the default pricing reference |

> New Canon: 15 nodes per tree in a 5/4/3/2/1 tier shape (Infrastructure and Research: 16 nodes, 5/4/3/2/2); the default cost ladder 8/10/10/12/12 — 15/18/18/21 — 28/30/34 — 55/60 — 124 (default tree total 455; authored catalog 152 nodes / 4,613 IP, per 16 R-03); tier gate = own ≥2 nodes of the previous tier in the same tree (T5 requires both T4s).

A winning player earns ~1,600–1,900 IP (§6) and spends ~1,100–1,300 on Doctrines — roughly **24–28% of the catalog**, i.e., two trees driven deep plus two or three dabbled. The catalog is priced to make "everything" impossible by a factor of ~2.7, per canon intent.

### 5.2 Operation costs (secondary sink, ~28% of lifetime spend)

**Trigger:** launch from Region panel or Operations tab; requires a free Operative and the cost (03 §7.2). Abort before day 1 completes refunds 50% (03).
**Effect:** debit of `max(1, round(base × Π op.cost.mult × surcharge))`.
**UI surface:** ops launcher shows base cost, active `op.cost.mult` riders itemized (e.g., "Tsingara net: −25% Counter-Sweep"), and the repeat surcharge in red if active.
**Interactions:** Operative slots (`03` §7.1) and IP are the two governors of op tempo by design; `02` riders discount specific ops in specific regions (Velgrad Dossier −33%, patronage-tag Election Levers −25%, Arlenne Financial Injection −30% global while held, Kwahari first-Injection −50%); failures feed Exposure (`03` SIM-T21).

TUNING: **ECO-T09 — Operation base IP costs**

| Operation | Base cost (IP) | Base risk (canon §3.5) | Base duration (SIM-T20) |
|---|---|---|---|
| Infiltrate | 10 | Low | 12 d |
| Media Blitz | 8 | Low | 6 d |
| Counter-Sweep | 12 | Medium | 10 d |
| Election Levers | 25 | Medium | 14 d |
| Financial Injection | 18 | Low | 8 d |
| Leverage Dossier | 35 | High | 20 d |
| Disinformation | 20 | Medium | 10 d |
| Extraction | 12 | High | 5 d |

> New Canon: The eight base Operation costs. Disinformation's 20 IP matches the amount already assumed by `02-world-atlas.md` (Kestrel Isles storyline option).

### 5.3 Repeat-op surcharge (escalating cost)

**Trigger:** launching an Operation type that has already been launched (by you) within the trailing 30 days.
**Effect:** +25% base cost per prior launch of that type in the window, additive, cap +100% (2nd launch ×1.25, 3rd ×1.50, 4th ×1.75, 5th+ ×2.00). Extraction is exempt (emergency op; §8.3 shows it cannot be farmed). Surcharge applies before `op.cost.mult` riders.
**UI surface:** launcher cost line shows "recent activity ×1.25" in red with days until the window clears.
**Interactions:** kills Media Blitz chaining (§8.3); interacts with `02` cost riders multiplicatively; on Casual the step is +20%, on Mythic +30% (ECO-T13).

TUNING: **ECO-T10 — Repeat-op surcharge**

| Constant | Casual | Standard | Brutal | Mythic |
|---|---|---|---|---|
| Surcharge per prior same-type launch in 30 d | +20% | +25% | +25% | +30% |
| Cap | +100% | +100% | +100% | +100% |
| Exempt op | Extraction | Extraction | Extraction | Extraction |

> New Canon: The repeat-op surcharge, its window, cap, difficulty steps, and the Extraction exemption.

### 5.4 Minor sinks

Event choice options priced in IP (owned by `08-events-*.md` and `02-world-atlas.md` storylines; observed range 15–50 IP) and op aborts (50% loss). Pacing model budgets ~2% of lifetime spend (~40 IP) to event options; 08 must keep single-option prices ≤ 50 IP and may not create repeatable purchasable effects cheaper than the Doctrine node that grants the same modifier permanently.

---

## 6. Pacing

### 6.1 The model

Income is **progress-coupled, not time-coupled**: across the 24 regions of Orbis, ~70% of lifetime IP is gated on map states (milestones, promotion Windfalls, objectives keyed to state, timed-spawn P scaling with Dominated+ count). A fast 900-day win and a slow 1,400-day win therefore earn within ±20% of each other — the slow run holds less territory for longer, so its spawn rate and milestone cadence lag by the same margin its calendar leads. This is the reconciliation mechanism that keeps every winning run inside canon's 1200–2000 band.

Reference run for all numbers below: Standard difficulty, Silent Hegemony victory on **Day 1100 (20 Veld 2044)**, attentive player (90% of spawned Windfalls collected, ~55% of drawn objectives completed). "Ceiling" = perfect harvest; "median" ≈ 0.87 × ceiling.

TUNING: **ECO-T11 — Pacing checkpoints (Standard)**

| Checkpoint | Calendar | Window avg IP/day earned | Cumulative (ceiling) | Cumulative (median) |
|---|---|---|---|---|
| Day 100 | 10 Avel 2041 | 1.30 (+30 start grant) | 160 | 140 |
| Day 300 | 30 Novem 2041 | 1.50 | 460 | 400 |
| Day 600 | 30 Aster 2042 | 1.77 | 990 | 860 |
| Day 1000 | 10 Novem 2043 | 1.88 | 1,740 | 1,510 |
| Day 1100 (reference win) | 20 Veld 2044 | 2.00 (endgame milestone cluster) | 1,940 | 1,690 |
| Day 1400 (slow win) | 20 Novem 2044 | 0.9–1.1 (post-milestone taper) | ≤ 2,000 | ≈ 1,800 |

Checks against canon §6: 900-day fast win ≈ 1,350 earned; 1,100-day median ≈ 1,690; 1,400-day ceiling ≤ 2,000 → all inside **1200–2000** ✓. Catalog 4,613 (ECO-T08) inside 4200–4800 ✓; earn/catalog ratio ≈ 0.37 forces build choices ✓.

### 6.2 Full-run source ledger

TUNING: **ECO-T12 — Lifetime source mix (Standard, Day-1100 reference win, ceiling)**

| Source | Volume × value | Total IP | Share |
|---|---|---|---|
| Start grant | 1 × 30 | 30 | 1.5% |
| Timed Windfalls | ~237 collected × ~3.3 avg (post phase/saturation/decay) | 780 | 40% |
| Continent-first Windfalls | 6 × 8 | 48 | 2.5% |
| Dominated Windfalls | 24 × 5 | 120 | 6% |
| Controlled Windfalls | ~12 × 10 | 120 | 6% |
| Election Levers Windfalls | ~4 × 6 | 24 | 1% |
| Flashpoint-save Windfalls | ~16 × 4 | 64 | 3% |
| Crisis-managed Windfalls | ~9 × 6 | 54 | 3% |
| Model Province Windfalls | ~6 × 6 | 36 | 2% |
| Foothold awards | 24 × 2 | 48 | 2.5% |
| Entrenched awards | 24 × 3 | 72 | 4% |
| Organic election wins | ~10 × 3 | 30 | 1.5% |
| WSI streak awards | ~10 windows | 55 | 3% |
| Controlled trickle | monthly, capped +5 | 55 | 3% |
| Objectives | ~60 × ~5.3 avg | 320 | 16.5% |
| Comeback events | 0–2 firings | ~12 median | 0.5% |
| Regional riders (02-owned; dominated by Qassara's monthly yield) | — | ~70 | 3.5% |
| **Base-ledger ceiling (04-owned sources)** | | **≈ 1,940** | 100% |
| Newsprint Windfalls (09 NEWS-T10; own 3-per-30-days ledger) | ledger-capped ≤ 9/30 d | +70–110 | — |
| PE event options, net (08-PE §6.2; class cooldowns + per-run caps) | see 08 | +35–60 | — |

Share percentages are of the base ledger. The Newsprint and PE-event streams sit on top of it, alongside the other streams authored after this table (Doctrine `ip.monthly.add` income capped 12/month, Diplomacy Windfalls ≤ 72, Patent Windfalls) — `16-balancing.md` BAL-T17 is the master all-source ledger: theoretical ceiling **≤ 2,150** (unreachable by any single build), design median **≈ 1,780**, still inside canon's 1,200–2,000 band.

> New Canon: The lifetime source mix and the base-ledger harvest ceiling ≈ 1,940 / median ≈ 1,690 on the Day-1100 reference run (all-source master ledger consolidated in 16 BAL-T17, ceiling ≤ 2,150 / median ≈ 1,780); spend split target Doctrines ~70% / Operations ~28% / event options + diplomacy ~2%.

### 6.3 Regional rider budget (reference — numbers owned by `02-world-atlas.md`)

| Rider | Economy impact (budgeted) |
|---|---|
| Qassara monthly yield `floor(Economy ÷ 10)` while held | +60 to +90 IP/run if secured mid-game; suspended on Canal closure |
| Patagora Boom/Bust ±50%/−25% Windfall value | net ≈ 0 for unplanned play; +15 for cycle-timed play |
| Suvarna Straits Warden +20% Windfall value | +10 to +20 |
| Awran / Mbaza 2×-value milestone spawns | +10 to +25 |
| Cost riders (Tsingara Counter-Sweep −25% global, Velgrad Dossier −33%, Arlenne Injection −30%, patronage Election Levers −25%, Meknara Culture nodes −20%) | −40 to −80 IP of lifetime spend |

The ledger's `~70` regional-rider line assumes roughly half these riders are activated in a typical run. `16-balancing.md` consolidates.

### 6.4 Spend pacing

**Trigger:** continuous; the model below is the target the tuning defends.
**Effect / targets:** Day 100 — ~4 T1 nodes + 3–5 cheap ops (~90 IP spent, near-zero float). Day 300 — first T3 node bought; float rarely exceeds 60. Day 600 — one tree at T4, second tree at T2–T3; ops tempo ~1.2 launches/month. Day 1000 — first T5 within reach (a 110–130 IP capstone saved across ~2 months of income); ops tempo constrained by surcharge discipline. Endgame — float intentionally rises (Cohesion's IP ≥ 100 payroll bonus makes hoarding a defensive stance during The Reckoning).
**UI surface:** Doctrines tab shows "income last 30 d" beside cost chips so players can read saving time; end-of-game report (canon §5.5) charts earned vs spent per phase.
**Interactions:** Cohesion (`03` §6.3), Doctrine gating (ECO-T07), the Reckoning's passive Exposure tick (canon §3.8) which punishes slow endgame saving.

---

## 7. Difficulty multipliers

**Trigger:** difficulty selected at Org Creation (canon §5.1); applied as `source: "difficulty"` modifiers and constants.
**Effect:** per ECO-T13. Note SIM-T23 already fixes `IP gain mult` at 1.25/1.00/1.00/1.00 — Brutal and Mythic squeeze the player through Exposure, resistance, and op success, **not** through income; this document must not double-punish.
**UI surface:** difficulty badge on the save slot and end-of-game report; Casual's expiry mercy shows a half-value flyup with a gray bubble ghost.
**Interactions:** SIM-T23 (03 owns exposure/resistance/op-success rows); canon §5.3 (Casual "+25% IP"); Mythic's "no Casual mercy timers" (canon) removes mercy and comeback rows.

TUNING: **ECO-T13 — Economy difficulty constants**

| Constant | Casual | Standard | Brutal | Mythic |
|---|---|---|---|---|
| `ip.gain.mult` (all credits) | ×1.25 | ×1.00 | ×1.00 | ×1.00 |
| Start grant | 40 | 30 | 30 | 30 |
| Saturation thresholds (full / half end) | 6 / 10 | 4 / 8 | 4 / 8 | 4 / 8 |
| Windfall expiry mercy (uncollected credits 50% on expiry) | yes | no | no | no |
| Objective deadline multiplier | ×1.5 | ×1.0 | ×1.0 | ×0.85 |
| Objective reroll cooldown | 20 d | 30 d | 30 d | 45 d |
| Comeback events (§8.2) | on | on | on | off |
| Repeat-op surcharge step | +20% | +25% | +25% | +30% |

> New Canon: Every row of ECO-T13 except `ip.gain.mult` (SIM-T23) — start grants, Casual saturation looseness, Casual expiry mercy, objective deadline/reroll scaling, Mythic comeback lockout.

---

## 8. Anti-snowball, comeback, anti-farm

### 8.1 Anti-snowball (brakes on the winner)

1. **Phase taper** (ECO-T03): timed bubbles pay 5 → 4 → 3 as Exposure phases advance; late game is structurally higher-Exposure, so the biggest maps earn the smallest bubbles.
2. **Saturation ledger** (ECO-T05): the SIM-T24 spawn ramp (P up to 0.40/day) collides with 4/4/rest tiering — timed income asymptotes near ~0.9 IP/day no matter how many regions you dominate.
3. **Milestone exhaustion**: once-per-region flags mean the 24-region board is a finite vein; by Day 1000 ~80% of milestone IP is mined out.
4. **Controlled trickle cap** (+5/month) and **WSI streak cap** (+8/window): passive income cannot compound.
5. **Repeat-op surcharge** (ECO-T10): op tempo gets costlier exactly when the player is rich enough to spam.

**Trigger/Effect/UI:** as per each cited table. **Interactions:** SIM-T24 spawn scaling, Exposure phases (canon §3.8), Doctrine T5 pricing (the 110–130 IP capstones absorb late float).

### 8.2 Comeback (springs under the loser)

TUNING: **ECO-T14 — Comeback mechanisms**

| Mechanism | Trigger (exact) | Effect | Cooldown / availability |
|---|---|---|---|
| **Sympathetic Broker** (08 event hook) | IP < 10 for 14 consecutive days AND day > 60 AND Exposure < 80 | choice popup: (A) +25 IP, +2.0 Exposure; (B) +12 IP clean | 120 d; off on Mythic |
| **Windfall of Necessity** | 0 Windfalls collected in trailing 30 d AND IP < 30 | forced timed spawn next day (bypasses P roll; placement draw still runs) at 2× timed value, saturation-exempt | 60 d; all difficulties |
| **Regroup objective** | a region enters Liberated state | next objective redraw is forced to "Regroup: re-reach Foothold in <region>", reward 12, deadline 90 d | once per region per 360 d |
| **Underdog bonus** | day ≥ 300 AND ≤ 8 regions at Entrenched+ | timed Windfall base value +2 (pre-pipeline) while condition holds | continuous; off on Mythic |

> New Canon: All four comeback mechanisms with these exact triggers, amounts, and cooldowns.

**UI surface:** Broker arrives as a standard choice popup (aged-paper, ink-stamp per canon §5.7); Necessity bubbles spawn with a brief one-time glint; Regroup chip carries a broken-chain icon echoing the Liberated map icon; Underdog is silent (no UI flag — it should feel like luck, not charity).
**Interactions:** events (`08` hosts Broker), resistance (`06` causes Liberated), objectives (§9 hosts Regroup), determinism (`03` §2.2 — Necessity's forced spawn is a deterministic guard around the placement draw, which is legal per 03's draw discipline).

### 8.3 Anti-farm audit (exploit register)

Each row is a loop someone will try. Closure is normative — implementation must include the flag or cap named.

| # | Exploit attempt | Vector | Closure |
|---|---|---|---|
| 1 | Promotion cycling: let a region erode below 60, re-promote, re-collect | Dominated/Controlled Windfalls | once-per-region-ever flags (ECO-T03) |
| 2 | Foothold cycling via Liberated regions | Foothold/Entrenched awards | same permanent flags; Regroup objective capped 1/region/360 d |
| 3 | Flashpoint ranching: deliberately trigger cells/exposés, then resolve for bubbles | Flashpoint-save Windfall | reward cap 2/region/360 d; botch-spawned Flashpoints cost +2..+8 Exposure to create — negative EV even inside the cap |
| 4 | Media Blitz chaining to hold Influence/PC for objectives | op spam | repeat-op surcharge (+25%/launch); Blitz payload decays by design (SIM-T22) |
| 5 | Extraction farming | needs a pending burned-asset spike, which only botches/events create | spikes cost more Exposure than Extraction refunds; exempting Extraction from the surcharge is safe because supply of spikes can't be farmed profitably |
| 6 | Election Levers loops | one election per region per ~720 d cycle (SIM-T27) | naturally rate-limited; Windfall capped once per region per cycle |
| 7 | Objective reroll fishing for easy templates | reroll button | 1 reroll per slot per 30 d (45 d Mythic); reroll excludes the rerolled template from the redraw |
| 8 | Delta objectives cycled (drop PC, raise it again) | "raise by +X" templates | baselines are frozen at issuance; deadlines bound the window; slot cooldown 5 d between objectives |
| 9 | Hoarding bubbles to dodge saturation | delay collections | cap 3 concurrent blocks new timed spawns while hoarding (03), and decay (ECO-T04) burns held value — self-punishing |
| 10 | Save-scumming Windfall/objective rolls | reload | seeded per-subsystem streams (03 §2.2) — a reload replays identical draws |
| 11 | Pause/AFK income | idle | every source is tick-driven; nothing accrues while paused |
| 12 | Qassara yield stacking | atlas rider | formula-capped at `floor(Economy ÷ 10)` ≤ 10/month, suspended on Canal closure (02 owns) |

**Interactions:** this register binds `06` (Flashpoint sources), `07` (election cadence), `08` (event-granted IP must respect §5.4's pricing rule), and `13-meta` (achievements must not reward loops this table closes).

---

## 9. Objectives

### 9.1 Structure

**Trigger:** the objectives system activates on Day 2 (after the tutorial's first bubble; `14-tutorial.md` may pin the first three draws for onboarding determinism).
**Effect:** exactly **3 objective slots**. Each holds one objective: requirement, deadline, reward. Completion credits the reward instantly; the slot then sits on a 5-day cooldown before redrawing. Expiry (deadline passes) forfeits the reward and triggers the same 5-day cooldown — no other penalty. One manual reroll per slot per 30 days (ECO-T13 scales the cooldowns).
**UI surface:** a collapsible three-chip tray docked above the bottom-center status bar (Main Map HUD); chips show name, one-line requirement, days left, reward. Completed chips stamp "DONE" (ink-stamp motif, canon §5.7) and fire the flyup. The Org sheet → Overview lists the full text. The manual reroll surfaces as a **REROLL** button on each chip's expanded card and on each Org sheet → Overview objective row: it shows cooldown days remaining, and while on cooldown renders its disabled-reason inline (e.g., "rerolled 12 days ago — 18 to go") per 10 §6.3's no-dead-buttons pattern; cooldowns per ECO-T15 (difficulty scaling ECO-T13); first-run reveal gated by 14 TUT-T06; layout finalized in `10-ui-screens.md`.
**Interactions:** rewards route through §1.1 (Casual ×1.25 applies); templates read region states (`03`), elections (`07`), resistance tiers (`06`), and op outcomes (`03` §7); the Regroup comeback objective (§8.2) injects here.

> New Canon: The objectives tray (3 chips above the bottom-center status bar) is added to the Main Map HUD inventory; objective maintenance (progress check, expiry, cooldowns, redraws) runs as tick step **11c**, immediately after Windfall spawns; the SIM-T03 `spawns` stream gains two declared draw sites per redraw (category pick, template pick), drawn in ascending slot order; the REROLL control (expanded chip card + Org Overview objective rows, inline cooldown and disabled-reason) is the reroll mechanic's canonical UI surface.

TUNING: **ECO-T15 — Objective system constants**

| Constant | Value |
|---|---|
| Active slots | 3 |
| Deadlines | 20–60 days (per template, ECO-T16) |
| Reward tiers | Minor 4 / Standard 6 / Major 9 / Grand 12 |
| Slot cooldown after completion or expiry | 5 days |
| Manual rerolls | 1 per slot per 30 days (Casual 20 d, Mythic 45 d) |
| Category exclusion | no two active objectives share a category |
| Expected completion rate (pacing assumption) | ~55% of draws; ~60 completions per reference run |

### 9.2 Generation rules

1. On redraw, **draw 1** (`spawns` stream): pick a category from ECO-T15b weights for the current Exposure phase, excluding categories currently active in other slots and categories with zero eligible templates.
2. **Draw 2**: uniform pick among that category's *eligible* templates (eligibility column, ECO-T16), excluding the template just completed/expired/rerolled in this slot.
3. **Parameter binding is deterministic — no further draws.** Each template names its binding rule (e.g., "highest-Influence eligible region", "soonest election"). Ties break by region index ascending.
4. If every category is ineligible (pathological), the slot waits and retries next day (no draw consumed — the guard is deterministic state, legal per 03 §2.3).

TUNING: **ECO-T15b — Category draw weights by Exposure phase**

| Category | Quiet | Pattern | Reckoning |
|---|---|---|---|
| Expansion | 30 | 20 | 10 |
| Consolidation | 20 | 20 | 25 |
| Suppression | 15 | 20 | 15 |
| Concealment | 10 | 20 | 30 |
| Statecraft | 15 | 10 | 10 |
| Operations | 10 | 10 | 10 |

> New Canon: Objective generation rules 1–4 and the phase weight table.

### 9.3 Objective catalog (30 templates)

Rewards reference ECO-T15 tiers. "Eligibility" must be true at draw time; requirements are checked daily at step 11c; baselines for delta-requirements freeze at issuance.

TUNING: **ECO-T16 — Objective templates**

| ID | Category | Name | Requirement (exact) | Deadline | Reward | Eligibility / binding |
|---|---|---|---|---|---|---|
| OBJ-01 | Expansion | First Steps | reach Foothold (Influence ≥1) in 2 regions currently Untouched | 30 d | 6 | ≥2 Untouched regions exist |
| OBJ-02 | Expansion | New Shores | reach Foothold in any region of continent `<C>` | 35 d | 6 | bind `<C>` = nearest continent with zero presence |
| OBJ-03 | Expansion | Deep Roots | bring region `<R>` from Foothold to Entrenched (≥25) | 40 d | 6 | bind `<R>` = highest-Influence Foothold region |
| OBJ-04 | Expansion | Crown Jewel | reach Dominated (≥60) in a Development Tier 4+ region | 60 d | 9 | some T4+ region at Influence ≥40 |
| OBJ-05 | Expansion | Full Spectrum | hold Influence ≥1 in 12 regions simultaneously | 45 d | 9 | current count 8–11 |
| OBJ-06 | Consolidation | Model Governance | raise Stability to ≥75 in Dominated region `<R>` | 30 d | 6 | bind `<R>` = Dominated region with Stability 55–70 |
| OBJ-07 | Consolidation | Hearts and Ledgers | Public Confidence ≥70 in an Entrenched+ region | 35 d | 6 | some Entrenched+ region at PC 55–65 |
| OBJ-08 | Consolidation | Iron Quiet | reduce Resistance to <5 in region `<R>` | 35 d | 9 | bind `<R>` = Entrenched+ region with Resistance 20–40 |
| OBJ-09 | Consolidation | Gold Rim | promote any region to Controlled (Influence ≥90, Resistance <10) | 60 d | 12 | some region at Influence ≥80 |
| OBJ-10 | Consolidation | Steady Hand | WSI ≥ 60 at the next monthly WSI recompute (SIM-T15 — WSI is a step function between gates) | 30 d | 6 | WSI currently 50–65 |
| OBJ-11 | Suppression | Nip the Bud | eliminate a Cell (tier 1) before it becomes a Movement | 25 d | 4 | a tier-1 cell exists (06) |
| OBJ-12 | Suppression | Quiet the Square | resolve 2 Flashpoints before their first escalation | 30 d | 6 | ≥1 Flashpoint active |
| OBJ-13 | Suppression | Decapitate | neutralize a hostile Notable (Leverage Dossier success) | 60 d | 9 | a hostile Notable exists (06/07) |
| OBJ-14 | Suppression | No Fronts | zero regions at Resistance ≥40 | 40 d | 9 | exactly 1–2 such regions now |
| OBJ-15 | Suppression | Counter-Current | 3 successful Counter-Sweep ops | 60 d | 6 | ≥1 region with Resistance ≥10 |
| OBJ-16 | Concealment | Cold Trail | Exposure lower at next monthly gate than at issuance | 30 d | 6 | Exposure ≥ 10 |
| OBJ-17 | Concealment | Smoke Screen | successful Disinformation op while Exposure ≥40 | 30 d | 6 | Exposure ≥ 40 |
| OBJ-18 | Concealment | Clean Cycle | 30 days with zero failed ops, ≥2 ops resolved in the window | 30 d | 6 | ≥2 Operatives unlocked |
| OBJ-19 | Concealment | Vanish | cancel a pending burned-asset spike via Extraction | 20 d | 9 | a pending spike exists |
| OBJ-20 | Concealment | Below the Fold | keep Exposure <40 on 60 consecutive days | 60 d | 9 | Exposure 25–39 (Quiet phase only) |
| OBJ-21 | Statecraft | Friendly Faces | win an election (any means) in a region with Influence ≥25 | 60 d | 6 | an election within 60 d in such a region (07) |
| OBJ-22 | Statecraft | Kingmaker | Election Levers op succeeds and the election lands friendly | 60 d | 9 | an election in the 15–45 d targeting window |
| OBJ-23 | Statecraft | Patron of Works | raise Infrastructure +5 over issuance baseline in region `<R>` | 60 d | 6 | bind `<R>` = Entrenched+ region, Infrastructure ≤ 60 |
| OBJ-24 | Statecraft | Confidence Game | raise Public Confidence +10 over baseline in one region | 35 d | 6 | some Entrenched+ region with PC ≤ 60 |
| OBJ-25 | Statecraft | Golden Chain | hold a chokepoint region (Maylaru, Qassara, or Kestrel Isles) at Entrenched+ | 60 d | 9 | one of the three at Influence 10–24 |
| OBJ-26 | Operations | Full Bench | all Operative slots simultaneously on active ops (≥3 slots) | 30 d | 4 | Operative cap ≥ 3 |
| OBJ-27 | Operations | Flawless Quarter | 4 consecutive op successes (crit counts) | 60 d | 9 | ≥3 Operatives unlocked |
| OBJ-28 | Operations | New Tradecraft | buy 2 Doctrine nodes in a tree you own none of | 40 d | 6 | ≥1 empty tree and IP ≥ 16 |
| OBJ-29 | Operations | Deep Pockets | hold an IP balance ≥120 at any moment | 60 d | 4 | current IP 40–100 |
| OBJ-30 | Operations | Long Game | complete an op of (modified) duration ≥15 days successfully | 60 d | 6 | always |

> New Canon: The 30 objective templates OBJ-01..OBJ-30 with these requirements, deadlines, rewards, and binding rules.

---

## 10. Operations economy — cost vs expected value

Reference conditions for all rows: target region Influence 40, Intelligence Activity 20, Resistance 20, no modifiers → `P` per SIM-T20's formula. Success EV uses the crit band (payloads ×1.5 on the top 15% of P), i.e., effective payload multiplier `P × 1.075`. Shadow prices used **for analysis only** (they are not mechanics): 1 Influence pt ≈ 0.8 IP; 1 Exposure pt ≈ 8 IP (derived from Disinformation's price of suppression); these let unlike payloads share one column.

TUNING: **ECO-T17 — Operation EV reference (Standard, reference conditions)**

| Op | Cost | P @ ref | Expected primary yield | Expected Exposure (failure leg) | IP-efficiency | Break-even / doctrine leverage |
|---|---|---|---|---|---|---|
| Infiltrate | 10 | 80% | +12.9 Influence pts (0.80×1.075×15 from `+0.25/day, 60d`) | +0.40 | 1.29 Inf/IP — the benchmark | positive whenever organic growth <0.25/day; strongest into Untouched (flat Influence 3 seed) |
| Media Blitz | 8 | 81% | +1.7 Influence + a +9.6/−4.8 PC arc over 20 d | +0.38 | cheap tempo; PC arc is transient by design | worth full price only within ~30 d of an election (07 reads PC) or to break a Contested blend |
| Counter-Sweep | 12 | 68% | −9.1 Resistance pts at R=30 (yield scales: −(0.25R+5)) | +1.60 | 0.76 R-pts/IP at R=30; 1.13 at R=50 | launch at R ≥ 20; below that the failure leg dominates. `op.success.add` (Intelligence tree) moves EV fastest |
| Election Levers | 25 | 66% | 0.66 × (friendly-cycle payload ≈ +20 Inf-pts-equivalent over 720 d + 6 IP Windfall + hostile payload avoided) | +1.70 | highest single-launch swing in the game | only vs elections within 12 swing pts (07 publishes margin bands); Directorate archetype and Media tree stack swing |
| Financial Injection | 18 | 82% | +9 Economy and +9 Stability over 60–90 d (0.822×1.075×(3×3 + 0.15×60)) | +0.36 | crisis brake: cancels Unrest erosion (−0.05/day) at the source | best below Stability 40; Arlenne/Kwahari riders cut its price up to half |
| Leverage Dossier | 35 | 49% | 0.49 × (Notable removed + `res.growth.mult ×0.7` 90 d) | **+4.06** (0.508×8) | worst raw EV in the book — deliberately | launch only when the Notable's ongoing cost (exposé events at +1..+5 each) exceeds ~8 Exposure-equivalent, or after stacking `op.success.add` and draining Intelligence Activity (c_A −0.15 is the biggest lever) |
| Disinformation | 20 | 66% | −2.77 Exposure direct+drip (0.71×(2.0+1.9)) vs +1.70 failure leg → net −1.07 | (netted in yield) | ~19 IP per net Exposure pt at ref; ~7 at P=80 | break-even at P ≈ 55%. The Reckoning global variant (passive tick ×0 for 10 d ≈ −3.0) roughly triples value — hold it for the endgame |
| Extraction | 12 | 49% | spike outcome 0.51×8 = 4.08 vs 6.0 unhandled → −1.92 Exposure + 0.49×3 Cohesion | (netted in yield) | 6.3 IP per Exposure pt — cheapest suppression when a spike is live | always positive-EV vs doing nothing unless P < 25%; Intelligence-tree `op.success.add opType:Extraction` makes it near-certain |

**Trigger:** the launcher recomputes this projection live (03 evaluates true P at completion — the launcher labels its number "projected").
**UI surface:** Operations tab shows projected P with the SIM-T20 breakdown and this document's cost line; the end-of-game report totals IP spent on ops vs value delivered.
**Interactions:** failure legs feed Exposure (`03` §6.1: phase and difficulty multipliers make late-game failures costlier — the same op is a worse bet during The Pattern Phase under The Meridian Files, and worse again under Commission Aletheia); Operative slots (`03` §7.1) cap parallel EV; `02` riders reprice specific rows regionally; the repeat-op surcharge (ECO-T10) degrades every row's IP-efficiency on spam.

**Ops budget check:** ~37 launches per reference run at ~13 IP effective average ≈ 480 IP (28% of spend, §6.2 ✓); ~25% aggregate failure rate ≈ 9 failures ≈ +36 raw Exposure over a run — about a third of the loss budget, and a standing pressure on the Heat bar (`03` §6.4: active ops feed Heat, while Reach and Grip set how much map that Exposure is buying). This is why the Concealment ops must stay priced within reach.

---

## 11. Tuning table index (for `16-balancing.md`)

| ID | Table |
|---|---|
| ECO-T01 | IP resource constants |
| ECO-T02 | Direct IP awards |
| ECO-T03 | Windfall base values |
| ECO-T04 | Windfall lifetime decay |
| ECO-T05 | Windfall saturation ledger |
| ECO-T06 | Auto-collect Doctrine nodes |
| ECO-T07 | Doctrine cost ladder |
| ECO-T08 | Catalog totals |
| ECO-T09 | Operation base IP costs |
| ECO-T10 | Repeat-op surcharge |
| ECO-T11 | Pacing checkpoints |
| ECO-T12 | Lifetime source mix |
| ECO-T13 | Economy difficulty constants |
| ECO-T14 | Comeback mechanisms |
| ECO-T15 / T15b | Objective system constants / phase weights |
| ECO-T16 | Objective templates |
| ECO-T17 | Operation EV reference |
