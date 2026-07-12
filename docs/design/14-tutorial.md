# VEIL — 14 Tutorial & Onboarding

> **Owns (per canon §7):** onboarding, contextual tips, the advisor voice ("**The Secretary**"). Concretely: the Secretary persona and every line she speaks; the first-run guided flow (TUT-01…TUT-14); the contextual tip catalog (TIP-01…TIP-30); the progressive-disclosure (FTUE) gating plan; the Lexicon (glossary popover) system; difficulty-linked hint behavior; and the resume recap popup ("The Morning Brief").
> **Consumes:** canon §5.1–5.4, §6, §8; `03-simulation.md` (tick pipeline, SIM-T01 autosave, SIM-T14 Cohesion, SIM-T16 Exposure, SIM-T20–T22 Operations, SIM-T23 difficulty, SIM-T24/T25 Windfall & Flashpoint timing); `04-influence-economy.md` (start grant, ECO-T02/T03 awards, ECO-T05 saturation, ECO-T09 op costs, §9 objectives — including its Day-2 activation and pin permission); `06-resistance.md` (RES-T01 ladder, RES-T02 spawn sources, RES-T07 detection, §3.1 telegraphs, §8 Concord); `07-politics-elections.md` (POL-T07 state machine, §6 report popup, Tirvala Day 60); `02-world-atlas.md` (UI-T05 start advisory inputs, §6.3 chokepoint gates); `08-events-resistance-security.md` (EVT-RS-01 tutorialization hook); `10-ui-screens.md` (element names, S-03 Secretary bubble, popup queue UI-T02, Settings S-12); `11-ui-components-animation.md` (CMP-T06 toasts, CMP-T07 tooltip/hover-card timing).
> **Feeds:** `10-ui-screens.md` (S-12 Guidance row, S-12 Lexicon row, S-14 Lexicon sheet registration, the §1.4 and UI-T02 Morning Brief exception rows per §7, the §1.5 gated-route context per §4), `11-ui-components-animation.md` (Secretary bubble + Lantern highlight timings), `12-audio.md` (the `secretary-note` cue), `13-meta.md` (FTUE flag persistence — the meta store owns `ftueComplete` and the tip ledger; this document owns *what* gates and *when*, and 13 consumes the plan unchanged), `15-architecture.md` (tutorial state block in the save schema), `16-balancing.md` (all `TUNING:` tables here).

> New Canon: everything in this document that prior canon does not state is hereby New Canon — the Secretary's identity and voice rules, the two-layer bubble, the Lantern highlight, Guidance modes (Attentive / Measured / Silent), the TUT-01…TUT-14 guided flow with its seeds and pins, the TIP-01…TIP-30 catalog, the FTUE disclosure gates, the Lexicon system and S-14, and The Morning Brief. Each section repeats a `> New Canon:` marker at its point of decision.

---

## 0. Conventions and contracts

- **UI element names** are cited exactly from `10-ui-screens.md` (ORG button, WORLD button, IP chip, Exposure chip, center pill, objectives tray, speed control, news ticker, gear, Region panel zones Z0–Z6, Doctrines tab tree rail, ACQUIRE, LAUNCH, ballot-box pin, chokepoint chip, dossier tab, OUTCOME seal). A tutorial anchor that names a `10` element binds to that element's live geometry.
- **Timings and curves** for every animation named here are owned by `11-ui-components-animation.md`. This document names behaviors and geometry only.
- **Persistence split:** per-run tutorial state (current step, sentinel arms) lives in the save (`15` schema); per-profile state (`ftueComplete`, the tip ledger, Guidance preference) lives in the `13-meta.md` meta store. 13 consumes the flag list in this document unchanged.
- **Determinism:** nothing in this document consumes a simulation RNG stream. Seeds and pins use deterministic guards (legal per `03` §2.2/§2.3 zero-draw discipline). The Secretary never changes a simulation value; guidance observes, it does not play.
- **Canon pulse rule honored:** pulsing is reserved for Flashpoints and Windfalls (canon §5.6). No tutorial element pulses, ever.

---

## 1. The Secretary

### 1.1 Identity

The Secretary is the organization's unnamed chief of staff: the person who reads everything, signs nothing, and has outlasted three predecessors nobody discusses. She exists as text only — no portrait, no name, no voice acting. Her surfaces carry a small **Quill** seal glyph (the emblem-matrix Quill, UI-T04) and, where a signature is customary, the initial "— S."

> New Canon: The Secretary — the organization's unnamed chief of staff; text-only presence; Quill seal glyph; signature "— S."; she is the *only* speaking advisor in VEIL.

### 1.2 Voice rules (binding on every doc that writes Secretary lines)

1. **Maximum 2 sentences** per line, no exceptions (canon §8.6).
2. **Never breaks the fourth wall.** Forbidden vocabulary in her voice: *game, player, click, tap, button, screen, menu, tutorial, UI, popup, save, difficulty.* She speaks about Orbis, the desk, the ledger, the map, the press, the organization.
3. Addresses the player as **"Director"** — at most once per line, never in consecutive lines.
4. **Dry, precise, cold.** Understatement is her only register of emotion. No exclamation marks. No rhetorical questions except in warnings, at most one per line.
5. **Numbers spoken exactly** when she cites them ("one point a day", "×1.25 — permanently"). She never rounds for comfort.
6. Never apologizes, never flatters, never moralizes beyond a single clause of irony ("stability has a price" register, canon §1).
7. Refers to opponents with professional respect and zero warmth. The resistance is "they/them"; journalists are "the press"; investigators are named institutions (The Meridian Files, Commission Aletheia).
8. Uses the organization's player-chosen name **only** when quoting outsiders — the name is what leaks (10 §3).
9. Present tense, active voice, em-dash asides permitted, metaphors ≤4 words and drawn from paperwork, weather, or accounting.
10. **The directive caption is not her voice.** Literal instructions ("TAP THE GOLD BUBBLE") render as small-caps UI text below her line, unattributed. She never gives interface instructions; the desk does.

> New Canon: the ten voice rules, including the two-layer split — Secretary voice line (diegetic) + directive caption (UI text, small caps, unattributed).

### 1.3 The Secretary bubble (component)

**Trigger:** a guided-flow step activates (§2) or a contextual tip fires (§3). **Effect:** one bubble renders at L4 (it shares the layer with toasts and yields vertical space to them when both are present); it contains the Quill glyph, the voice line, and (steps only, plus tips that carry one) the directive caption; at most one bubble is visible; tips queue behind steps per TUT-T04. **UI surface:** anchored card, paper surface with grain, gold left rule; anchored to the step/tip's named element with flip-to-fit placement mirroring CMP-T07; for map-canvas anchors (regions, bubbles, pulses) it docks top-left under the news ticker (matching 10's S-03 mobile rule). **Interactions:** popup queue (`10` UI-T02 — bubbles are *not* L3 popups and never block one; a presenting L3 popup hides the bubble until dismissal), tooltip system (`11` CMP-T07 — placement rules shared), audio (`12` — one `secretary-note` cue per bubble presentation, never per queue entry; cue owned by 12), accessibility (bubble text mirrors to a polite screen-reader live region, `11` §6.4).

TUNING: **TUT-T01 — Secretary bubble geometry & behavior**

| Constant | Desktop | Mobile-landscape |
|---|---|---|
| Max width | 360 px | 300 px |
| Anchor offset / placement | 12 px, flip-to-fit, never covers anchor (per CMP-T07) | same |
| Map-canvas anchor fallback | dock top-left under ticker | same |
| Step bubble lifetime | until step completion | same |
| Tip bubble lifetime | 12 s wall-clock, or tap-to-dismiss | same |
| Tip queue depth | 4 (overflow drops oldest tip, never a step) | 4 |
| Tip rate cap | 2 per game day (steps exempt) | 2 |
| Enter/exit | fade + 8 px rise; timing owned by `11` | same |
| Concurrent bubbles | 1 | 1 |

> New Canon: TUT-T01 and the bubble's L4 placement, one-visible rule, and yield-to-L3 rule.

**The Lantern highlight.** **Trigger:** a guided-flow step names a highlight anchor. **Effect:** a 2 px gold `#c9a227` ring around the anchor plus a 40%-opacity scrim over everything else on L1–L2 (the map dims but keeps rendering); the anchor stays fully interactive; **all other input remains live** — guidance never gates play; a step may chain up to 3 anchors, advancing the ring on each sub-completion. The ring fades in over the standard map-transition feel (800 ms class; `11` owns the exact curve) and does not pulse (canon §5.6). **UI surface:** L4 overlay. **Interactions:** guided flow (§2 — the only writer), reduced motion (`11` §5.5 — ring appears without fade), colorblind assist (`11` §6.2 — ring gains a dotted texture under Reinked palette), keyboard (the anchor receives focus so Tab/Enter can complete every step).

> New Canon: the Lantern highlight — non-blocking, non-pulsing, max 3 chained anchors per step.

### 1.4 Sample lines — 20 situations (voice reference)

These lines are canonical voice calibration; steps (§2) and tips (§3) reuse some verbatim. Writers of `08`/`09` Secretary-adjacent text must match this register.

| # | Situation | Line |
|---|---|---|
| 1 | New run begins (Day 1, 1 Veld 2041) | "The office is yours, Director. Orbis is large, patient, and looking the other way — I suggest we keep it that way." |
| 2 | Start region confirmed | "Filed. As of this morning the region has a new tenant it has never heard of." |
| 3 | First Windfall collected | "Proceeds banked, with no signature anywhere in the chain. The best money keeps no memoirs." |
| 4 | First Doctrine acquired | "A conviction, purchased and installed. It will outlive everyone who argued against it." |
| 5 | Operation success | "Done, and done quietly. The report reads better than the night did." |
| 6 | Operation critical success | "Our people exceeded the brief. I have recommended against telling them by how much." |
| 7 | Operation failure | "It failed, Director. The money is spent and the room is warmer than it was." |
| 8 | Operation botch | "It failed loudly. Someone kept a receipt, and the press now owns it." |
| 9 | Election won (FRIENDLY outcome) | "The count went our way — which is to say, the way we arranged. Governments are cheapest before they form." |
| 10 | Election lost (vessel defeated) | "Our bloc lost honestly, which was not the plan. We will work with the winner; everyone works with someone." |
| 11 | First Cell organizes | "Twenty people now know one another's names. That is all an opposition has ever required." |
| 12 | Exposé lands | "The press has assembled three of our facts into one of their paragraphs. The arithmetic is unflattering." |
| 13 | The Meridian Files forms (Exposure 40; 25 Mythic) | "The scattered readers have become one desk with a filing system. From today, every mistake compounds at interest." |
| 14 | Commission Aletheia convenes (Exposure 80) | "They have a mandate, a budget, and our silhouette. The clock now runs whether or not we move." |
| 15 | Cohesion leak (Cohesion < 40 leak fires) | "One of ours talked — to feel important, I suspect. The name in the paper is ours." |
| 16 | Operative defection (Cohesion < 25) | "A desk stands empty this morning, and its drawer was not. Thirty days to repair what walked out." |
| 17 | First region Controlled | "The region now runs on schedule, and the schedule is ours. Note how little applause attends total success." |
| 18 | Region Liberated | "They took it back, and they are proud of it in print. Pride travels faster than fear." |
| 19 | 20 of 24 regions Dominated+ | "Four regions stand between us and a very quiet world. This is where careful people are ruined by momentum." |
| 20 | Exposure ≥ 90 | "Ten points of daylight remain, Director. Whatever is worth doing is worth doing before they finish the sentence." |

> New Canon: the 20 sample lines above.

---

## 2. First-run guided flow (TUT-01 … TUT-14)

### 2.1 Flow control: arming, skipping, resuming, completing

**Trigger:** S-02 Org Creation opens while meta-store `ftueComplete = false` and the effective Guidance mode (§6) is not Silent. **Effect:** the flow arms at TUT-01 and advances strictly in order through TUT-10; TUT-11/12/13 are **sentinel steps** that arm together after TUT-10 and complete in whatever order the world produces their triggers; TUT-14 presents after all sentinels resolve. **UI surface:** Secretary bubbles + Lantern highlights (§1.3); every step bubble carries a small-caps footer link "DISMISS THE SECRETARY" (skip-whole affordance). **Interactions:** save system (`10` UI-T11 / `15` — flow state serializes; loading a mid-flow save resumes at the stored step), meta store (`13` — completion writes `ftueComplete = true`, permanent for the profile), difficulty (`§6` — Brutal/Mythic first runs never arm the flow and write `ftueComplete = true` at Day 1), objectives (`04` §9 pins, §2.2), Windfall timing (`03` SIM-T24 — the seed is additional to, not instead of, the timed roll).

Rules (task-level contract, normative):

1. **Skippable as a whole, only as a whole.** "DISMISS THE SECRETARY" (any step) opens a one-line confirm ("End guidance for good? The Secretary does not repeat herself."); confirming marks every remaining step complete, lifts all disclosure gates (§4), and writes `ftueComplete = true`. There is no per-step skip.
2. **Resumable.** Quitting mid-flow stores the current step and sentinel arms in the save; CONTINUE re-presents the active step's bubble after hydration (and after The Morning Brief, if one fires).
3. **Never re-shown after completion.** A completed or skipped flow never re-arms for the profile — not on new runs, not on imported saves from the same profile. A fresh browser profile (empty meta store) is a fresh first run by definition.
4. **Sentinel expiry.** Any sentinel that has not fired by Day 150 auto-completes silently; its Secretary line converts into a once-only contextual tip with the identical trigger (so the beat still gets one telling if it ever occurs). The whole flow hard-stops (auto-completes) at Day 180.
5. **Start speed.** Runs start at speed 1× (New Canon — no prior doc fixed this). A guided first run instead starts at speed 0 and holds until TUT-03 completes.
6. **Steps never gate the simulation or input** (Lantern rule, §1.3). A player who runs ahead of the script completes steps implicitly — every completion condition is a world/UI state, not a scripted touch.

TUNING: **TUT-T02 — Flow control constants**

| Constant | Value |
|---|---|
| Arms when | `ftueComplete = false` AND Guidance ≠ Silent |
| Ordered steps / sentinel steps | TUT-01…TUT-10 / TUT-11, TUT-12, TUT-13 |
| Sentinel auto-expiry | Day 150 (30 Junos 2041) |
| Flow hard-stop | Day 180 |
| Skip granularity | whole flow only |
| Start speed: normal / guided first run | 1× / 0 until TUT-03 |
| Max chained anchors per step | 3 |
| Brutal/Mythic first run | flow never arms; `ftueComplete = true` written Day 1 |

> New Canon: rules 1–6 and TUT-T02, including the global default start speed of 1×.

### 2.2 Seeds and pins (onboarding determinism)

**Trigger:** guided flow active (deterministic guard; no RNG stream draws consumed — legal per `03` §2.3). **Effect:** exactly two interventions, both first-run-only:

1. **The seeded Windfall.** Day 2 tick, step 11b window: one milestone-class Windfall spawns in the start region — base value 6 IP, saturation-exempt, ignores the 3-slot concurrent cap (milestone rules, ECO-T03), standard 20-day lifetime and decay. This satisfies `10` §5's Day-1 empty-state note ("the tutorial seeds the first Windfall").
2. **Pinned objective draws.** The objectives system activates Day 2 (`04` §9.1); the first three slot fills bypass both draws and pin, in slot order: **OBJ-01 First Steps**, **OBJ-30 Long Game**, **OBJ-18 Clean Cycle** (categories Expansion / Operations / Concealment — distinct per ECO-T15's exclusion rule; all three are Day-2 eligible by construction). Redraws after these behave normally.

**UI surface:** the bubble and tray render exactly as their owning systems specify; nothing is visually marked "tutorial." **Interactions:** IP economy (`04` §1.1 pipeline applies to the seed — Casual ×1.25 included), objectives (`04` ECO-T16 templates unmodified), determinism (`03` — zero draws consumed; a Cipher replay of a first run and a veteran run differ only by these guards).

TUNING: **TUT-T03 — Seeds and pins**

| Intervention | Value |
|---|---|
| Seeded Windfall day / region / base IP | Day 2 / start region / 6 |
| Seed class | milestone (saturation-exempt, cap-exempt, once per profile) |
| Pinned draws (slots 1–3) | OBJ-01, OBJ-30, OBJ-18 |
| Pins consume RNG draws | no (deterministic guard) |
| Applies when | guided flow active only |

> New Canon: TUT-T03; the ADVISED badge set on guided first runs is the natural UI-T05 startScore trio — the override hook `10` §4 reserves for this document is **not used at release**.

### 2.3 The fourteen steps

Format per step: **Trigger** (exact) · **Highlight** (Lantern anchor, `10` names) · **Secretary** (voice line) · **Directive** (small-caps caption) · **Complete** (exact condition). Skip/resume behavior is global (§2.1) and not restated.

**TUT-01 — The Filing.** *Trigger:* S-02 opens, flow arming conditions met. *Highlight:* Z1 NAME field. *Secretary:* "Every institution begins as a signature, Director. Choose one worth denying under oath." *Directive:* NAME THE ORGANIZATION, THEN CONTINUE. *Complete:* the Registrar accepts the name and CONTINUE fires (→ S-03).

**TUT-02 — The First Foothold.** *Trigger:* S-03 opens. *Highlight:* the three ADVISED corner badges (chain: badge set → CONFIRM FOOTHOLD). *Secretary:* "Somewhere quiet, with good sightlines. Your first foothold, Director." (verbatim from `10` §4 — that script is hereby ratified). *Directive:* TAP A REGION, THEN CONFIRM FOOTHOLD. *Complete:* CONFIRM FOOTHOLD fires; sim starts Day 1, 1 Veld 2041, speed 0 (TUT-T02).

**TUT-03 — The Clock.** *Trigger:* S-04 first render. *Highlight:* speed control (top-right). *Secretary:* "Orbis keeps its own hours; we merely choose how closely to watch. Time is the one asset nobody launders." *Directive:* PRESS 1× TO START THE CLOCK. *Complete:* speed set ≥ 1×.

**TUT-04 — The First Windfall.** *Trigger:* Day 2 tick — the seeded Windfall (TUT-T03) spawns. *Highlight:* the Windfall bubble's 60 px hit circle (04 §4.3). *Secretary:* "Opportunity condenses where we apply pressure — gold, briefly, and then gone. Collect it before the market remembers itself." *Directive:* TAP THE GOLD BUBBLE. *Complete:* the seed is collected (pointer-down or focused Enter, per 04 §4.3).

**TUT-05 — The Ledger of One Region.** *Trigger:* TUT-04 complete. *Highlight:* the start region polygon. *Secretary:* "One region, ten numbers, and no secrets from us. Everything Orbis does begins as a line in somebody's ledger." *Directive:* TAP YOUR REGION. *Complete:* S-07 Region panel opens on any region.

**TUT-06 — The Doctrine.** *Trigger:* TUT-05 complete AND IP ≥ 8 (guaranteed: 30 start grant + 6 seed, pre-multipliers). *Highlight chain:* ORG button → DOCTRINES tab → ACQUIRE (on the selected node's info panel). *Secretary:* "Doctrine is how a decision becomes a habit, and a habit becomes an institution. Buy carefully — we cannot afford every conviction." *Directive:* OPEN ORG → DOCTRINES AND ACQUIRE ANY TIER-1 NODE. *Complete:* any Doctrine node purchased.

**TUT-07 — The First Operation.** *Trigger:* TUT-06 complete. *Highlight chain:* start region polygon → Z6 ops launcher, Infiltrate row → LAUNCH (two-tap arm-then-fire, 10 §8). *Secretary:* "Influence seeps; Operations dig. Send someone capable and count the days." *Directive:* LAUNCH AN OPERATION — INFILTRATE ON A NEIGHBOR IS SOUND. *Complete:* any Operation launched (IP debited, Operative occupied).

**TUT-08 — The Waiting Game.** *Trigger:* TUT-07 complete. *Highlight:* speed control 2× / 4×. *Secretary:* "Patience is a tool with two extra speeds. Nothing on this desk obliges us to suffer in real time." *Directive:* RUN AT 2× OR 4×. *Complete:* speed ≥ 2× held for 3 consecutive game days, OR the first Operation resolves (whichever first).

**TUT-09 — The Outcome Seal.** *Trigger:* the first Operation resolution popup presents (P2 class, 10 UI-T02). *Highlight:* the popup's stamped OUTCOME seal. *Secretary:* the outcome-matched line — §1.4 rows 5–8 verbatim. *Directive:* NOTE THE SEAL — FAILURES FEED EXPOSURE (+2 TO +8). *Complete:* popup dismissed.

**TUT-10 — Standing Orders.** *Trigger:* TUT-09 complete (tray already active since Day 2). *Highlight:* objectives tray chips. *Secretary:* "Standing orders, Director — three at a time, each with a deadline and a price for wishful thinking. The board pays for finished work only." *Directive:* TAP A CHIP TO READ ITS TERMS. *Complete:* any tray chip expanded to its full text card. *On completion, sentinels TUT-11/12/13 arm.*

**TUT-11 — The First Ballot** *(sentinel)*. *Trigger:* the first election report popup presents (typically Tirvala, Day 60 — the atlas's intended tutorial beat). *Highlight:* the report's effects block (the +/− lines, 07 §6). *Secretary:* "Elections are weather: you do not command them, you dress for them. Note what the new government costs us, line by line." *Directive:* READ THE EFFECTS, THEN ACKNOWLEDGE. *Complete:* [ACKNOWLEDGE] or [OPEN REGION] fires.

**TUT-12 — The First Cell** *(sentinel)*. *Trigger:* any network first organizes to Cell (Resistance crosses 20; tier-up Flashpoint spawns, 03 §9.2). *Highlight:* that Flashpoint pulse. *Secretary:* §1.4 row 11 verbatim, plus nothing — one line suffices. *Directive:* TAP THE RED PULSE. *Complete:* the Flashpoint is tapped (its event or Region panel opens).

**TUT-13 — The First Exposé** *(sentinel)*. *Trigger:* the first exposé lands (any `eventGain` with exposé source — resistance Exposé action, exposé event, or op botch's exposé Flashpoint counts on its Exposure day). *Highlight:* Exposure chip (this reveals it if still gated, §4). *Secretary:* §1.4 row 12 verbatim. *Directive:* OPEN WORLD → RECKONING. *Complete:* S-06 Reckoning tab opened.

**TUT-14 — The Handover.** *Trigger:* TUT-11/12/13 all complete or auto-expired; presents at the next daily tick's UI flush. *Highlight:* none. *Secretary:* "You have the desk, the map, and the hours, Director. From here I will speak only when something is worth a sentence." *Directive:* none. *Complete:* bubble dismissed → `ftueComplete = true` written to the meta store; remaining disclosure gates (§4) lift.

**Interactions (flow as a whole):** IP economy (`04` — grant + seed guarantee TUT-06/07 affordability: cheapest T1 node 8 IP, Infiltrate 10 IP against ≥ 36 IP available), Operations (`03` §7 — TUT-07/08/09 walk launch → progress → resolution), elections (`07` — TUT-11 rides the Day-60 Tirvala beat), resistance (`06` — TUT-12 rides the Day 40–120 first-Embers design window, §2.3), Exposure (`03` §6.1 — TUT-13 introduces the loss meter at first real signal), popup queue (`10` UI-T02 — TUT-09/11 anchor into presenting P2 popups without altering queue order).

---

## 3. Contextual tips (TIP-01 … TIP-30)

### 3.1 The tip engine

**Trigger:** a catalog row's condition becomes true while the effective Guidance mode admits tips (§6) and the row's profile flag is unconsumed. **Effect:** a Secretary tip bubble (TUT-T01 lifetime 12 s) anchored to the row's element; the row's flag consumes (once-rows) or its cooldown starts (cooldown rows); suppressed tips (Silent mode, rate cap, queue overflow) do **not** consume flags — a player who never saw a tip can still receive it later. **UI surface:** §1.3 bubble; no tip ever uses a modal. **Interactions:** meta store (`13` — the tip ledger is per-profile, so veterans are not re-taught across runs), The Morning Brief (§7 — its re-arm checkbox resets consumed once-flags for the current run), difficulty (§6 — Attentive adds pre-triggers, Silent suppresses), guided flow (§2 — tips queue behind steps; a tip whose anchor is currently Lantern-highlighted defers 1 game day).

TUNING: **TUT-T04 — Tip engine constants**

| Constant | Value |
|---|---|
| Flag scope | per profile (meta store) |
| Rate cap / queue depth | 2 per game day / 4 (TUT-T01) |
| Suppressed tips consume flags | no |
| Defer while anchor highlighted | 1 game day |
| Re-arm surfaces | Morning Brief checkbox (§7); S-12 RE-ARM TIPS (§6) |

### 3.2 The catalog

Trigger column is exact and machine-checkable; "first" means first occurrence on the profile. Anchor names are `10` elements. Flag: `once` or `cd Nd` (run-scoped cooldown, re-fires after N game days).

TUNING: **TUT-T05 — Contextual tip catalog**

| ID | Trigger (exact) | Anchor | Flag | Secretary line |
|---|---|---|---|---|
| TIP-01 | first Windfall reaches age = lifetime − 5 uncollected (decay begins, ECO-T04) | that Windfall bubble | once | "Gold left on the table now loses one point a day. The market forgets us at a fixed rate." |
| TIP-02 | first Flashpoint spawns | that Flashpoint pulse | once | "A red pulse is Orbis raising its hand. Answer it, or it answers itself — in escalating drafts." |
| TIP-03 | a Flashpoint has been present 7 consecutive days, never tapped, bound event unresolved | that Flashpoint pulse | cd 120d | "That pulse has waited seven days; its clock has not. Unanswered, it escalates up to three times." |
| TIP-04 | first region enters Contested (Influence ≥25 AND Resistance ≥25) | that region polygon | once | "Amber means two administrations and one tax base. Expect erosion until one of them is dismantled." |
| TIP-05 | first network organizes to Front (Resistance crosses 60; region Defiant) | that region polygon | once | "Past sixty they hold marches and, shortly, ground. A Front doubles our erosion and leaks into every neighbor daily." |
| TIP-06 | Cohesion first < 50 | Org sheet Overview Cohesion meter (bubble docks; ORG button if sheet closed) | once | "Below forty, people talk; below twenty-five, they leave with the files. Fifty is where the slide acquires a slope." |
| TIP-07 | Exposure first ≥ 40 (The Meridian Files forms; 25 on Mythic), after the P2 phase popup dismisses | Exposure chip | once | "The Meridian Files does not disband, and every gain now compounds at ×1.25 — permanently. From here, Disinformation is maintenance, not medicine." |
| TIP-08 | Exposure first ≥ 80 (Commission Aletheia convenes), after the P2 phase popup dismisses | Exposure chip | once | "Commission Aletheia adds a fifth of a point every day it holds seventy-eight or better. Suppress the tick, or finish the map." |
| TIP-09 | any chokepoint first enters a Closed state (Maylaru Straits D, Qassara Canal D) | that chokepoint glyph | once | "The gate is shut; spread and trade queue behind it. Economies along the lane pay two points a month until it reopens." |
| TIP-10 | "unattributed friction" row first renders in a dI/day expander (hidden R ≥ 8, 06 §10) | that expander row | once | "Erosion with no author on file. Where the arithmetic drags before the dossier exists, assume the dossier is overdue." |
| TIP-11 | first Suspected band renders ("est. N–M" on a Resistance row) | Region panel Resistance row | once | "An estimate means our informants are guessing between disasters. A successful Counter-Sweep converts guesses to names." |
| TIP-12 | first "activity spike" telegraph renders (Suspected network, 06 §3.1) | Region panel Resistance card | once | "Something is scheduled to which we were not invited. Break the network below its tier this week and the appointment cancels itself." |
| TIP-13 | Coordinated networks count first ≥ 1 (a Concord forms, 06 §8) | World tab Coordinated networks row (WORLD button if sheet closed) | once | "The cells are writing to one another now — synchronized weeks, pooled headlines. Do not triage coordinated networks separately." |
| TIP-14 | first region enters Liberated | that region polygon | once | "They will print books about this week. Liberated ground recruits for every neighbor until it is retaken." |
| TIP-15 | any region's Stability first < 20 (Unrest) | Region panel Stability row | once | "Below twenty the region stops policing itself; below ten it stops being a region. Financial Injection buys stability at +0.15 a day for sixty days." |
| TIP-16 | first region enters Collapse (Stability < 10) | that region polygon | once | "Nothing to influence here but rubble and salvage rights. Twelve of these at once, and there is no world left worth the paperwork." |
| TIP-17 | WSI first < 50 | center pill (world mode) | once | "A disorderly world breeds incidents — the chaos multiplier runs to ×1.6. We manage Orbis best when Orbis is manageable." |
| TIP-18 | first ballot-box pin appears (election surfaces ≤ 30 days out) | that ballot-box pin | once | "A vote surfaces within thirty days, and polls will publish weekly. Our options narrow as the date approaches." |
| TIP-19 | Election Levers first shows a valid target (election 15–45 days out, region Influence ≥ 10) | Election Levers launcher row | once | "Levers fit ballots fifteen to forty-five days out; after that, they harden. Twelve points of swing, if the operation holds." |
| TIP-20 | BACK A BLOC first enabled on an election card | BACK A BLOC dropdown | once | "We may quietly fund one bloc per election. Money is speech, and this speech is deniable." |
| TIP-21 | first SNAP election called | election card SNAP stamp | once | "They moved the date: forty-five days of campaign and sagging turnout. Improvised votes reward whoever was already prepared." |
| TIP-22 | repeat-op surcharge first renders on a launcher cost line (ECO-T10) | that cost line | once | "The same trick twice in thirty days costs a quarter more per repetition, up to double. Orbis notices patterns; vary the repertoire." |
| TIP-23 | saturation ledger first leaves the full-value tier (5th timed collection in 30 days) | coin-stack icon beside IP chip | once | "The fifth windfall this month pays half; the ninth, a quarter. The market absorbs only so much of us." |
| TIP-24 | first pending burned-asset spike created (`pendingSpike`, 03 §7.4) | Extraction launcher row | once | "An asset is burned; the evidence lands in five days at plus six. Extraction is high-risk — the alternative is certain." |
| TIP-25 | first Hostile Notable renders in Z5 | that Notable card | once | "A named enemy with a following and a filing cabinet. Leverage Dossier removes the person; it does not remove the grievance." |
| TIP-26 | first choice popup minimized (DossierTuck) | the dossier edge tab | once | "Filed is not resolved: the matter waits at the edge of the desk and decides itself in seven days. Unmade decisions default to their first option." |
| TIP-27 | ORG badge first reads 0 free Operatives (crimson) | ORG button badge | once | "Everyone is in the field; nothing new launches until someone comes home. Capacity is bought in the Doctrine trees." |
| TIP-28 | first region promoted to Dominated | the milestone Windfall it spawns | once | "Sixty points — the region answers to us more than to itself now. Dominated regions count toward the only tally that ends this." |
| TIP-29 | first region promoted to Controlled | that region polygon (gold rim) | once | "Ninety points of Influence, Resistance under ten, and a gold rim nobody will photograph. Controlled ground pays a quiet monthly stipend." |
| TIP-30 | Mandate of Silence streak first begins (≥ 80% population in Controlled regions) | Org sheet Overview victory tracker row | once | "Four fifths of Orbis now lives under our administration without knowing the landlord. Hold this for 365 days under fifty Exposure, and the world simply never finds out." |

> New Canon: TIP-01…TIP-30 exactly as tabled — triggers, anchors, flags, and lines.

---

## 4. Progressive disclosure (FTUE gating)

**Trigger:** run start with `ftueComplete = false` (per the FTUE gating contract with `13-meta.md`: the meta store persists the flag; **this table is the single source for what gates and when**, and 13 consumes it unchanged). **Effect:** the listed elements render hidden (not locked-embossed — absent) until their reveal trigger; each reveal is a fade-in (`11` owns timing) with no sound and no bubble of its own — the tips catalog (§3) carries any words. A gate disarms its alternate routes: while the WORLD button is hidden, keys `W`/`G` and the center pill's world-mode tap are inert (the pill still renders and updates; nothing opens) — `10` §1.5's context column consumes this exception. Child gates wait for their parents: the Data tab's Day-7 trigger is evaluated only once the WORLD button has revealed. All gates lift immediately on flow skip, on TUT-14, or at arming time on runs where `ftueComplete = true` (i.e., every run after the first shows everything from Day 1). **UI surface:** S-04 HUD and sheet tab bars per `10`. **Interactions:** simulation EMIT diffs (`03` step 13 — every reveal trigger is a diff-readable state), guided flow (§2 — TUT-06/07/13 depend on the gates' reveal ordering and are consistent with it), objectives (`04` §9 — tray activation is 04's Day-2 rule, restated here for the consolidated picture), keyboard map and HUD (`10` §1.5, S-04 center pill — the gated-route inertness declared above; handoff), 13-meta (flag persistence).

TUNING: **TUT-T06 — First-run disclosure gates**

| Element (`10` name) | Hidden at Day 1 | Reveal trigger (whichever first) | Note |
|---|---|---|---|
| Exposure chip | yes | cumulative Exposure ≥ 0.1 · first exposé · Day 20 | TUT-13 anchors here |
| WORLD button | yes | same trigger as Exposure chip | the world looks back as a package; while gated, keys `W`/`G` and the center pill's world-mode tap are inert (`10` §1.5 handoff) |
| World sheet Data tab | yes | Day 7, evaluated only after the WORLD button reveals | graphs need ≥ 7 samples (10 §7.3); a child gate never unlocks before its parent |
| Org sheet Network tab | yes | Influence ≥ 1 in 2+ regions | one region needs no ledger |
| Org sheet Operations tab | yes | first Operation launched | TUT-07 teaches via Region panel Z6 |
| Reach / Grip / Heat footer bars | yes | first Doctrine acquired | flat bars teach nothing |
| Objectives tray | yes | Day 2 (04 §9.1 activation) | restated, owned by 04 |
| Saturation coin-stack icon | yes | first **timed** Windfall collected | seed is milestone-class, does not reveal it |
| Objective reroll affordance | yes | first objective completes or expires | earn the lever before the shortcut |
| Everything else (map, ticker, gear, date + speed, IP chip, ORG button, center pill, Region panel, Doctrines tab, News archive, Settings, chokepoint glyphs) | no | — | always visible (the center pill's world-mode tap is inert while the WORLD button is gated, per above) |

> New Canon: TUT-T06 — the nine gated elements, their reveal triggers, first-run-only scope, instant lift on skip/completion, the gated-route inertness rule (keys `W`/`G`, center pill world-mode tap), and the parent-before-child ordering of the Data-tab gate.

---

## 5. The Lexicon (glossary popovers)

### 5.1 Mechanism

**Trigger:** hover (400 ms delay) or long-press (350 ms threshold) on any UI text token registered as a Lexicon term — thresholds are CMP-T07's, shared, not redefined. **Effect:** a Lexicon card opens in the CMP-T07 hover-card frame: term in small caps, definition (≤ 2 sentences, table below), up to 3 "see also" chips (tapping a chip swaps the card content in place); one card at a time; dismiss per CMP-T07. Registered terms render with a 1 px dotted underline at 40% alpha (`text-low`) so they are discoverable; the underline is a Settings toggle, default ON while `ftueComplete = false`, default OFF after. **UI surface:** every DOM surface (sheets, panels, popups, hover cards, News archive bodies) — the moving ticker crawl and canvas-rendered map labels are excluded (unhittable/illegible targets); region hover cards and the Region panel carry the state-term underlines instead. Browsable index: **S-14 Lexicon**, an L2 overlay sheet reusing News-archive geometry (CMP-T08 rows, alphabetical, tap row → card), reached via S-12 META row "Lexicon ›" or key `L` — 2-tap rule preserved. **Interactions:** tooltip system (`11` CMP-T07 — same frame, timings, placement), Settings (`10` S-12 — gains the "Lexicon ›" META row and the "Lexicon underlines" toggle; handoff), screen registry (`10`/`15` — must register S-14 and key `L`; handoff), difficulty (§6 — the Lexicon is available in every mode including Silent; definitions are reference, not hints).

TUNING: **TUT-T07 — Lexicon behavior constants**

| Constant | Value |
|---|---|
| Open thresholds | CMP-T07's (400 ms hover / 350 ms long-press) — shared, not redefined |
| Underline | 1 px dotted, 40% alpha; toggle default ON pre-`ftueComplete`, OFF after |
| See-also chips per card | ≤ 3 |
| Cards visible | 1 |
| Index surface / shortcut | S-14 Lexicon (L2 sheet) / key `L` |
| Launch term count | 40 |

> New Canon: the Lexicon system, S-14, key `L`, the underline rule, and the S-12 rows — `10` and `15` consume these registrations.

### 5.2 The 40-term glossary text

Definitions are player-facing, ≤ 2 sentences, numbers exact.

| # | Term | Definition |
|---|---|---|
| 1 | **Orbis** | The world: six continents, 24 regions, year 2041 by its own calendar. It does not know you exist, which is the objective. |
| 2 | **the Director** | You — head of the organization. Referenced in documents; never photographed. |
| 3 | **Influence Points (IP)** | The organization's spendable currency, 0–9999. Earned from Windfalls, milestones, and objectives; spent on Doctrines and Operations. |
| 4 | **Exposure** | Global investigation progress, 0–100%. At 100 the world moves against you and the run is lost. |
| 5 | **World Stability Index (WSI)** | Population-weighted average Stability of Orbis, 0–100, recomputed monthly. Low WSI multiplies event chaos up to ×1.6. |
| 6 | **Cohesion** | Internal loyalty of the organization, 0–100. Below 40 expect leaks; below 25 expect defections. |
| 7 | **Influence** | The organization's grip on a region, 0–100. It grows quietly along routes and Operations, and erodes under Resistance. |
| 8 | **Resistance** | Strength of a region's anti-organization movements, 0–100. It organizes at 20, 40, and 60. |
| 9 | **Stability** | Public order in a region, 0–100. Below 20 is Unrest; below 10 is Collapse. |
| 10 | **Public Confidence** | Trust in the region's official institutions, 0–100. High Influence over low confidence produces the occupied feeling that breeds Resistance. |
| 11 | **Intelligence Activity** | Hostile counter-intelligence pressure in a region, 0–100. It dampens Influence growth and raises Operation risk. |
| 12 | **Economy** | A region's economic output index, 0–100. Wealthy uncontrolled regions fund journalism that drips Exposure. |
| 13 | **Infrastructure** | Transport, energy, and connectivity quality, 0–100. Poor Infrastructure slows everything, including you. |
| 14 | **Development** | A region's composite tech and education tier, 1–5. Your tradecraft fits some tiers better than others. |
| 15 | **Doctrine** | A permanent purchased upgrade in one of ten trees. Costs 8–150 IP by tier; the full catalog costs more than any run earns. |
| 16 | **Operative** | Field capacity: you start with 2 and can reach 10. Each active Operation occupies one for its whole duration. |
| 17 | **Operation** | An active mission with a cost, a duration, and a risk band. Failures add +2 to +8 Exposure. |
| 18 | **Windfall** | A gold bubble on the map worth IP. It fades from day 16 of 20 — one point per day, floor 1. |
| 19 | **Flashpoint** | A red pulse marking a crisis or resistance flare. Ignored, it escalates up to three times on a fixed clock. |
| 20 | **Reach** | Org bar: how fast Influence spreads, aggregated from every active spread modifier. |
| 21 | **Grip** | Org bar: how strongly held regions resist erosion, aggregated from control modifiers. |
| 22 | **Heat** | Org bar: Exposure generated per day — every point adds 0.004% daily. Heat is the largest controllable Exposure source. |
| 23 | **The Quiet Phase** | Exposure 0–39: investigations are local and containable. Enjoy it; it is the only phase that forgives. |
| 24 | **The Pattern Phase** | Exposure 40–79: The Meridian Files operates and all Exposure gains run at ×1.25. The multiplier never turns off. |
| 25 | **The Reckoning** | Exposure 80–100: Commission Aletheia works actively, adding +0.20 per day while Exposure holds ≥ 78. The endgame sprint. |
| 26 | **The Meridian Files** | A cross-border journalist consortium that forms when Exposure first reaches 40 (25 on Mythic). It does not disband. |
| 27 | **Commission Aletheia** | The global task force convened at Exposure 80. It has a mandate, a budget, and your silhouette. |
| 28 | **Untouched** | Region state: Influence 0, Resistance 0. Neutral gray-blue; Infiltrate is the door in. |
| 29 | **Foothold** | Region state: Influence 1–24. A pale green edge and a start. |
| 30 | **Entrenched** | Region state: Influence 25–59. Green; the region has begun to depend on you. |
| 31 | **Dominated** | Region state: Influence 60–89. Deep green; counts toward Silent Hegemony. |
| 32 | **Controlled** | Region state: Influence ≥ 90 with Resistance < 10. Deep green with a gold rim; pays a monthly trickle and counts toward the Mandate. |
| 33 | **Contested** | Region state: Influence ≥ 25 and Resistance ≥ 25 at once. Amber; two claims, one tax base. |
| 34 | **Defiant** | Region state: Resistance ≥ 60. Red; a Front is operating openly. |
| 35 | **Liberated** | A region you once Dominated where Resistance forced Influence below 10. Bright red, broken chain, and neighbors take notes. |
| 36 | **Collapse** | Region state: Stability < 10. Desaturated and cracked; twelve at once ends the world and the run. |
| 37 | **Cell** | A resistance network organized past Resistance 20. Small, careful, and already choosing postures. |
| 38 | **Movement** | A network past Resistance 40. It acts weekly: protests, recruitment, sabotage, worse. |
| 39 | **Front** | A network past Resistance 60. It doubles your erosion, drains Public Confidence daily, and can attempt an Uprising. |
| 40 | **Chokepoint** | One of three global gates — Maylaru Straits, Qassara Canal, Kestrel Air Hub — that multiply or block long-distance spread. Whoever holds a gate holds the queue behind it. |

> New Canon: the 40 launch terms and their definition texts. Terms owned by other documents (Notable, Vessel, Concord, Telegraph, Embers, Operating Tier, Cipher, Legacy Marks) may register additional Lexicon entries through the same API in a post-launch pass; their definition text is owned by their home documents.

---

## 6. Difficulty-linked hint behavior

**Trigger:** difficulty selection at S-02 sets the default **Guidance mode**; the player may override it any time in Settings. **Effect:** per the matrix; Guidance governs the guided flow's arming (first run only), the tip engine, and The Morning Brief's advisory line. It never touches the simulation — a hint changes nothing but the player. **UI surface:** S-12 GAMEPLAY gains the row `Guidance [Attentive | Measured | Silent]` plus the action `[RE-ARM TIPS]` (resets all consumed once-flags for the current run; handoff to `10`). **Interactions:** difficulty (`03` SIM-T23 / canon §5.3 — mode defaults track it), tips (§3 — mode is the admission gate), guided flow (§2 — Silent never arms it), Morning Brief (§7 — advisory line omitted in Silent), meta store (`13` — the override persists per profile).

Mode semantics:

- **Attentive** (proactive): the full tip catalog fires, *plus* the eight pre-triggers below — early-warning variants that fire before the taught event, re-firing per their own cooldowns.
- **Measured** (reactive): the tip catalog fires exactly as written in TUT-T05 — first occurrence, after the fact.
- **Silent:** no tips, no pre-triggers, no guided flow, no advisory line. The Lexicon, phase popups (owned by `03`/`08`), and The Morning Brief's factual rows remain — reference is not a hint.

TUNING: **TUT-T08 — Guidance matrix**

| Behavior | Casual | Standard | Brutal | Mythic |
|---|---|---|---|---|
| Default Guidance mode | Attentive | Measured | Silent | Silent |
| Guided flow arms on first run | yes | yes | no | no |
| Tip catalog (TUT-T05) | fires | fires | off | off |
| Pre-triggers (TUT-T08b) | fires | off | off | off |
| Morning Brief advisory line | shown | shown | omitted | omitted |
| Lexicon | on | on | on | on |

TUNING: **TUT-T08b — Attentive pre-triggers**

| ID | Fires when (exact) | Anchor | Flag | Line |
|---|---|---|---|---|
| PRE-01 | Exposure first ≥ 35 (≥ 20 on Mythic — moot, Silent) | Exposure chip | once | "Five points from a name, Director. The consortium forms at forty and never unforms." |
| PRE-02 | Cohesion first ≤ 55 | Org sheet Cohesion meter | cd 180d | "Loyalty is drifting toward its resting state, and its resting state is lower than you think." |
| PRE-03 | a Flashpoint's remaining clock ≤ ceil(clock/2), untapped | that Flashpoint pulse | cd 60d | "Half the fuse remains on that pulse. It does not require a decision; it requires an acknowledgment." |
| PRE-04 | a Windfall reaches age = lifetime − 8 uncollected | that Windfall bubble | cd 60d | "Three days until that gold begins to evaporate. Collections make poor emergencies." |
| PRE-05 | an Operation is staged with projected P < 50 and CONFIRM not yet fired | CONFIRM (target-pick) or LAUNCH (Z6) | cd 30d | "The odds oppose this one, Director. Failure is priced in Exposure, not in money." |
| PRE-06 | Stability first < 30 in an Entrenched+ region | Region panel Stability row | cd 90d | "Our asset is developing a public-order problem. Injection is cheaper than an obituary." |
| PRE-07 | an election in a region with Influence ≥ 25 is 45 days out | Region panel election card | cd 90d | "A ballot approaches in ground we care about. Levers fit between forty-five and fifteen days out; after that, we watch." |
| PRE-08 | an objective has ≤ 5 days left and < 50% progress | its objectives tray chip | cd 30d | "A standing order is about to lapse unfulfilled. Lapses cost only the reward — and the habit." |

> New Canon: Guidance modes Attentive / Measured / Silent, their defaults, the S-12 Guidance row + RE-ARM TIPS action, and pre-triggers PRE-01…PRE-08.

---

## 7. The Morning Brief (resume-after-absence recap)

**Trigger:** CONTINUE hydration completes and `now − save.lastPlayedWallClock ≥ 168 hours` (7 real days; wall-clock timestamp written at every save per `10` UI-T11 / `03` SIM-T01). **Effect:** one L3 popup of class P2 presents before any queued popup and before speed restores; the sim holds at speed 0 until it is dismissed (hard pause); dismissal restores speed 0 — the player chooses when the clock starts. Both behaviors are deliberate exceptions to `10`'s normative tables — §1.4 classes P2 reports as *runs*, and UI-T02 drains FIFO within class — and `10` consumes them as explicit Morning Brief rows (§1.4: hard pause, dismiss to speed 0; UI-T02: P2, presents before queued popups on hydration), each marked as consuming this section. Content rows below; **delta values** compare against a compact snapshot (Exposure, Cohesion, WSI, IP, region-state counts) written into the save at each save event. **UI surface:** 640 px popup (election-report width, UI-T01), stamp row "▣ THE MORNING BRIEF — <date>", StampLand entrance. **Interactions:** popup queue (`10` UI-T02 — P2, presents before queued popups on hydration; exception row, handoff), save system (`10` UI-T11 — snapshot fields extend the save schema; `15` handoff), tip engine (§3 — the re-arm checkbox), news feed (`09` — last-3 headlines re-printed verbatim from the archive), pause semantics (`10` §1.4 — hard-pause exception row, handoff), Guidance (§6 — advisory line omitted in Silent).

**Layout, top to bottom:**

1. Stamp row: seal glyph + "THE MORNING BRIEF" (serif small caps) + in-game date + "Day N".
2. Absence line: "You have been away <N> days. The desk kept notes." (real days, integer).
3. Org line: emblem sigil, organization name, archetype, difficulty badge.
4. Meters row (four chips, each with delta vs snapshot): IP · Exposure % (+ phase name) · Cohesion · WSI.
5. Holdings line: "<X>/24 Dominated+ · <Y> Controlled · <Z> Contested/Defiant" with deltas.
6. **Attention list** — max 5 bullets, strict priority order, each with an inline chevron that closes the Brief and deep-links (MapFocus / PanelDock / sheet): (a) pending choice popups minimized (with auto-resolve countdown), (b) active Flashpoints with remaining clocks, (c) elections ≤ 30 days out, (d) Operations resolving ≤ 5 days, (e) objectives expiring ≤ 10 days.
7. Press row: the last 3 ticker headlines, verbatim.
8. Advisory line (one Secretary sentence, mode-gated): "Nothing on this list improves with age, Director."
9. Checkbox: `[ ] Re-arm first-occurrence guidance` (default off; resets consumed once-tips for this run, §3.1).
10. Footer buttons: `[TO THE MAP]` (dismiss) · `[OPEN THE LEDGER]` (dismiss → S-05 Overview).

TUNING: **TUT-T09 — Morning Brief constants**

| Constant | Value |
|---|---|
| Absence threshold | ≥ 168 h wall-clock |
| Popup class / width | P2 / 640 px (mobile: min(84% viewport, 560 px)) |
| Pause / queue exception | hard pause; presents before queued popups — explicit rows in `10` §1.4 + UI-T02 (handoff) |
| Attention bullets / headlines | ≤ 5 / 3 |
| Snapshot fields (written at every save) | Exposure, Cohesion, WSI, IP, region-state counts (9) |
| Speed on dismiss | 0 (player restarts the clock) |
| Re-arm checkbox default | off |
| Shows in Silent mode | yes, minus row 8 |

> New Canon: The Morning Brief — trigger, P2 classing, snapshot-delta rows, attention-list priority (a)–(e), the re-arm checkbox, the dismiss-to-paused rule, and its explicit exception rows in `10` §1.4 and UI-T02 (hard pause; presents before the queue).

---

## Appendix A — TUNING table index

TUT-T01 Secretary bubble geometry & behavior · TUT-T02 Flow control constants · TUT-T03 Seeds and pins · TUT-T04 Tip engine constants · TUT-T05 Contextual tip catalog · TUT-T06 First-run disclosure gates · TUT-T07 Lexicon behavior constants · TUT-T08 Guidance matrix · TUT-T08b Attentive pre-triggers · TUT-T09 Morning Brief constants — all consolidate into `16-balancing.md`.

## Appendix B — New Canon declared by this document

1. **The Secretary**: unnamed chief of staff, text-only, Quill seal glyph, signature "— S."; the ten voice rules; the two-layer bubble (voice line + unattributed small-caps directive caption); the 20 sample lines.
2. **The Lantern highlight**: non-blocking, non-pulsing gold ring + 40% scrim, ≤ 3 chained anchors per step.
3. **Guided flow TUT-01…TUT-14** with names as given; whole-flow-only skip via "DISMISS THE SECRETARY"; sentinel auto-expiry Day 150 with line-to-tip conversion; hard-stop Day 180; runs start at speed 1× globally, 0 on guided first runs; Brutal/Mythic first runs never arm the flow.
4. **Seeds and pins**: Day-2 seeded milestone Windfall (start region, 6 IP base); pinned first objective draws OBJ-01 / OBJ-30 / OBJ-18; no RNG draws consumed; the `10` UI-T05 ADVISED-override hook is unused at release.
5. **Tip system**: TIP-01…TIP-30 (triggers, anchors, once/cooldown flags, lines); per-profile tip ledger in the `13` meta store; suppressed tips never consume flags; 2-per-game-day rate cap.
6. **FTUE disclosure gates** (TUT-T06): Exposure chip, WORLD button, Data tab, Network tab, Operations tab, Reach/Grip/Heat bars, saturation coin-stack, objective reroll — first-run-only, instant lift on skip/completion; while the WORLD button is gated, keys `W`/`G` and the center pill's world-mode tap are inert (`10` §1.5 handoff), and the Data-tab gate evaluates only after the WORLD reveal; `13-meta.md` persists `ftueComplete` and consumes this plan unchanged.
7. **The Lexicon**: 40 launch terms with definition text; dotted-underline discoverability rule; S-14 Lexicon sheet; key `L`; S-12 rows "Lexicon ›" and "Lexicon underlines" (handoffs to `10`/`15`).
8. **Guidance modes** Attentive / Measured / Silent; difficulty defaults Casual→Attentive, Standard→Measured, Brutal/Mythic→Silent; S-12 `Guidance` row + `[RE-ARM TIPS]`; pre-triggers PRE-01…PRE-08.
9. **The Morning Brief**: ≥ 168 h absence recap, P2 popup, save-snapshot deltas, five-bullet attention list, re-arm checkbox, dismisses to paused; hard-pauses and presents before the queue as explicit exception rows handed to `10` §1.4 and UI-T02.
10. **Audio handoff**: the `secretary-note` cue (one per bubble presentation) — `12-audio.md` owns its sound.

*End of tutorial & onboarding. Numeric constants herein consolidate into `16-balancing.md` via the TUNING markers.*
