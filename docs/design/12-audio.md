# VEIL — 12 Audio: Music States, Stingers, SFX Inventory, Mixing

> **Owns (per canon §7):** music states, stingers, SFX inventory, mixing rules. Also: the cue naming convention, the audio bus graph, ducking, loudness and voice budgets, the audio asset production list, and the Howler.js integration contract.
> **Consumes:** canon §3.8 phases (The Quiet Phase / The Pattern Phase / The Reckoning), §3.2 region states, §5.4 victory & defeat, §5.6 map color language, §5.7 Dossier noir art direction, §6 tick/calendar; `03-simulation.md` (EMIT diffs step 13, phase ratchets §6.1, WSI, Reach/Grip/Heat §6.4); `04-influence-economy.md` §4.3 (Windfall "coin" stinger handoff); `06-resistance.md` (Embers → Cell → Movement → Front ladder, Exposé action); `07-politics-elections.md` §6 (election report popup); `09-news-feed.md` (teletype stinger handoff, max 3/game-day); `10-ui-screens.md` §0.4 Transition Name Registry, §0.6 states, §5 UI-T07 map interaction, S-12 Settings sliders; `11-ui-components-animation.md` §7 SND-T01 (the binding contract — every name there resolves to a cue here, §9.1); `14-tutorial.md` (`secretary-note` handoff, one per Secretary bubble); `02-world-atlas.md` (Mirror Trace stinger handoff).
> **Feeds:** `11-ui-components-animation.md` (every transition that carries a cue must fire it at the timing named here), `15-architecture.md` (AudioDirector module contract), `16-balancing.md` (all `TUNING:` tables below).

> New Canon: everything in this document that prior canon does not state is New Canon — the cue ID grammar, the score title and theme names, the motif registry, the Conductor bar clock (80 BPM / 4/4 / key center D), the layer activation matrix, the Verge rule, the settings-slider bus routing, the silence-on-hover rule, the Windfall pitch-stack, the 1 Veld page-turn, and the no-sim-RNG rule for audio. Each section repeats a `> New Canon:` marker at its point of decision.

---

## 0. Conventions

### 0.1 Cue ID grammar

Every playable sound has exactly one **cue ID**: `<class>.<domain>.<name>`, lowercase, dot-separated, snake_case names. Code, `11-ui-components-animation.md`, and this document must use identical IDs; a cue referenced anywhere but not defined in AUD-T08/AUD-T09/AUD-T06/AUD-T07/AUD-T13 is a build defect.

| Class | Meaning | Bus (default) |
|---|---|---|
| `mus` | looping music stems and one-shot themes | music |
| `amb` | looping atmosphere beds | ambient |
| `stg` | one-shot musical stingers (pitched, in-key) | alerts |
| `sfx` | one-shot interface/foley sounds (unpitched or noise-based) | ui |

Domains in use: `ui`, `hud`, `map`, `org`, `news`, `region`, `res`, `op`, `election`, `phase`, `meta`, `theme`, `bed`, `layer`, `world`, `khaldera`, `coast`, `megacity`. Variants of one cue are suffixed `_a/_b/_c` and rotate round-robin (see §0.3). File names (not cue IDs) are `veil_<class>_<group>.<ext>` (§7.2).

> New Canon: the cue ID grammar `class.domain.name` with classes `mus` / `amb` / `stg` / `sfx`, and the `veil_<class>_<group>` file naming scheme.

### 0.2 Priority classes

Priority resolves voice stealing (§5.4) and queue conflicts (§3.2). Lower number = more important.

TUNING: **AUD-T01 — Priority classes**
| Priority | Name | Members | Steal rule | May be dropped? |
|---|---|---|---|---|
| 0 | Critical | phase stingers, victory/defeat themes, `stg.meta.report` | steals any voice | never |
| 1 | Alert | region-state stingers, `stg.res.*`, `stg.op.*`, `stg.election.*`, `stg.org.doctrine_major`, `stg.meta.achievement` | steals priority 2–3 | queued, not dropped |
| 2 | Feedback | all `sfx.*` tied to a player input; `stg.map.windfall`; `stg.meta.objective` | steals priority 3 | dropped if no voice free |
| 3 | Cosmetic | `stg.news.teletype`, `sfx.hud.exposure_click`, `sfx.hud.year_turn`, ambient one-shots | never steals | dropped silently |

### 0.3 Variant selection and determinism

Cues with `_a/_b/_c` variants rotate via a UI-local counter (per cue, wraps). Audio **never** draws from the six seeded simulation RNG streams (03 §1.2 firewall); it reads EMIT diffs (03 step 13) and player input only, and never mutates game state.

> New Canon: audio consumes EMIT diffs only, uses no seeded RNG stream, and variant rotation is a UI-local counter — replays of the same seed may sound micro-different and that is acceptable.

### 0.4 Ducking classes

Every cue carries a ducking class. Attack/release are linear gain ramps applied to the *target bus*, held while any cue of that class is audible.

TUNING: **AUD-T02 — Ducking classes**
| Class | Ducks | Amount | Attack | Release | Notes |
|---|---|---|---|---|---|
| DUCK-A | music −6 dB; ambient −9 dB | as listed | 300 ms | 700 ms | phase stingers, defeat/victory lead-ins, `stg.res.front`, `stg.region.liberated`, `stg.region.collapse` |
| DUCK-S | music −4 dB; ambient −6 dB | as listed | 200 ms | 500 ms | all other stingers (`stg.*`) unless marked DUCK-N |
| DUCK-N | nothing | 0 dB | — | — | all `sfx.*`, `stg.map.windfall`, `stg.news.teletype` |

Ducking is per-class, not additive: overlapping duckers take the max reduction, not the sum. UI never ducks anything — the interface must feel weightless.

---

## 1. Sound Direction — "Dossier noir" for the ears

The score sounds like a records office at midnight: cold electronics (analog-modeled pulses, granular textures), low strings (cellos/basses, con sordino), muted brass (harmon-mute trumpet, stopped horn), and a percussion section built from **paper** — typewriter strikes, stamp thuds, page turns, file-drawer rolls. No epic percussion, no choirs, no heroics. Tension is added by subtraction of comfort, not addition of volume.

### 1.1 Motif registry

Four named motifs recur across music, stingers, and themes so the whole score reads as one document.

| Motif | Content | Appears in |
|---|---|---|
| **the Ledger motif** | four descending notes D–C–B♭–A, low strings, even quarters | bed accents, `stg.org.doctrine_major`, both victory themes |
| **the Typist** | typewriter-strike ostinato, 16th-note grid with deliberate gaps | `mus.layer.typist`, `stg.news.teletype`, menu theme outro |
| **the Meridian figure** | interlocking pizzicato canon, two voices a bar apart — journalists cross-referencing | `mus.layer.meridian`, `stg.phase.pattern`, `stg.res.expose` |
| **the Aletheia figure** | three rising tones D–E♭–A, harmon-mute trumpet over a gavel-like thud | `mus.layer.aletheia`, `stg.phase.reckoning`, "Names Read Aloud" |

> New Canon: the four motif names and note contents above; the score's instrumental palette (cold electronics, con-sordino low strings, muted brass, paper percussion).

### 1.2 Silence rules

- Hover and keyboard-focus are **silent everywhere**. Sound marks commitment, not attention.
- The Title screen is silent until the first pointer/key event (also the Web Audio unlock, §7.5); the menu theme enters on that first gesture.
- The quietest bar in the score is the winning one: see the Verge rule, §2.4.

> New Canon: no hover or focus audio anywhere in VEIL.

---

## 2. Adaptive Music — "The Quiet Work"

The in-run score is a single adaptive suite titled **"The Quiet Work"**: one always-running base bed plus eight tension layers, mixed vertically by game state. There is no horizontal re-sequencing; everything is bar-locked volume automation.

### 2.1 The Conductor and the bar clock

**Trigger:** run start (Day 1, 1 Veld 2041) starts all stems simultaneously at volume −∞ except the bed; the **Conductor** (audio scheduler in the AudioDirector module, 15) keeps a bar clock from `AudioContext.currentTime`.
**Effect:** all layer gain changes and musical transitions quantize to the next bar boundary; stingers fire immediately in real time (unquantized) and are mastered to sit over any bar position in D.
**UI surface:** none directly; the music bus meter is visible only in debug builds.
**Interactions:** speed controls (canon §5.5 — music tempo never changes with game speed; 1×/2×/4× alter event density, and cooldowns in §5.5 absorb that); simulation (03 step 13 EMIT diffs are the only inputs); UI sheets (§5.2 focus dim).

All in-run music: **80 BPM, 4/4, key center D**. One bar = exactly 3.000 s = 144,000 samples at 48 kHz — integer-sample loops, so stems stay sample-locked forever (§7.4). The bed is an open fifth (D–A, no third); each phase's exclusive layers supply the mode color, so any layer combination is consonant:

- The Quiet Phase → D Dorian color (B♮ in the circuit and strings layers)
- The Pattern Phase → D natural minor color (B♭ in the meridian layer)
- The Reckoning → D Phrygian color (E♭ in the aletheia and brass layers)

> New Canon: the in-run suite is titled "The Quiet Work"; the Conductor bar clock; 80 BPM / 4/4 / key center D; open-fifth bed with phase-supplied mode color (Dorian → natural minor → Phrygian).

TUNING: **AUD-T03 — Music clock & transition timing**
| Parameter | Value |
|---|---|
| Tempo / meter | 80 BPM / 4/4 |
| Bar length | 3.000 s (144,000 samples @ 48 kHz) |
| Layer add crossfade | 2 bars (6.0 s), quantized to next bar |
| Layer remove crossfade | 1 bar (3.0 s), quantized to next bar |
| Phase escalation | stinger immediate; layer set retargets at next bar |
| Verge strip-down (§2.4) | 4 bars (12.0 s) |
| End-theme handover | in-run stems fade 2 bars while `stg.meta.report` plays; theme starts on its own downbeat |
| Pause dim | music bus −3 dB, `typist`+`circuit` layers −6 dB extra, 500 ms ramp |
| Resync check interval / tolerance | 30 s / 25 ms (§7.4) |

### 2.2 Music state machine

**Trigger:** screen/system transitions listed below.
**Effect:** exactly one music state active at all times; entering a state applies its stem set and transition rule.
**UI surface:** none (music is ambient truth); Settings Music slider scales the whole bus.
**Interactions:** end-of-game report S-13 (10 — ReportIris triggers the handover); Exposure phase machinery (03 §6.1); victory/defeat conditions (canon §5.4).

TUNING: **AUD-T04 — Music state machine**
| State | Content | Enter when | Exit transition |
|---|---|---|---|
| MS-SILENT | nothing | app boot, before Web Audio unlock | first gesture → MS-TITLE (immediate) |
| MS-TITLE | `mus.theme.menu` loop | Title / Org Creation / Region Select screens | TitleDissolve into game → 2-bar fade to MS-RUN |
| MS-RUN | "The Quiet Work" adaptive stack (AUD-T05) | Day 1 onward, any Exposure | to MS-VERGE, MS-VICTORY-*, MS-DEFEAT-* |
| MS-VERGE | bed + `ascend` only (§2.4) | ≥23 regions Dominated or Controlled | back to MS-RUN if count <22; else to victory |
| MS-VICTORY-SH | `mus.theme.victory_sh` ("No Author Named") | Silent Hegemony achieved | one-shot → loops last 8 bars under S-13 |
| MS-VICTORY-MS | `mus.theme.victory_ms` ("A Year of Order") | Mandate of Silence achieved | one-shot → loops last 8 bars under S-13 |
| MS-DEFEAT-RC | `mus.theme.defeat_rc` ("Names Read Aloud") | Exposure reaches 100 (The Reckoning Completes) | one-shot → room tone under S-13 |
| MS-DEFEAT-WC | `mus.theme.defeat_wc` ("Nothing Left Worth Ruling") | 12+ regions in Collapse (World Collapse) | one-shot → room tone under S-13 |
| MS-DEFEAT-ER | `mus.theme.defeat_er` ("An Empty Chair") | Eradication (canon §5.4) | one-shot → room tone under S-13 |

Hysteresis: MS-VERGE enters at 23 Dominated+ regions and exits below 22, so a single flickering region cannot pump the strip-down.

### 2.3 Layer activation matrix

**Trigger:** evaluated once per game day on the EMIT diff, plus immediately on phase formation events.
**Effect:** per-layer gain targets below; the Conductor ramps at AUD-T03 speeds.
**UI surface:** none.
**Interactions:** Exposure and its phase ratchets (03 §6.1 — `meridian`/`aletheia` mirror the one-way ratchets); WSI (03 — `disorder`); Heat (canon §3.6 — `circuit` gain term); Operations (03 §7 — `circuit` op-count term); Resistance (06 — Defiant count arms `brass`); region control share (canon §3.2 — `ascend`, the audible correlate of Grip).

TUNING: **AUD-T05 — Layer activation matrix**
| Layer | Instrumentation | On condition | Off condition (hysteresis) | Gain law (dB) |
|---|---|---|---|---|
| `mus.bed.pulse` | open-fifth drone D–A, sub pulse, room tone | always in MS-RUN | never | 0; −3 in MS-VERGE |
| `mus.layer.strings` | con-sordino cellos/basses, Ledger motif fragments | Exposure ≥8 OR any region ≥ Entrenched | Exposure <5 AND no region ≥ Entrenched | linear −12→0 over Exposure 8→60 |
| `mus.layer.circuit` | cold analog arps, 8th-note grid, B♮ color | any Operation active OR Exposure ≥15 | no active Operation for 30 game-days AND Exposure <10 | −9 + 2×min(active Ops,3) + (Heat ≥60 ? +2 : 0), cap −1 |
| `mus.layer.typist` | the Typist (typewriter/paper foley percussion) | Exposure ≥20 | Exposure <16 | −6; +3 once The Pattern Phase has formed |
| `mus.layer.meridian` | the Meridian figure, pizzicato canon, B♭ color | The Meridian Files forms (Exposure 40; 25 on Mythic) — **ratchet, never off** | never (floor below) | max(−9, linear −9→0 over Exposure 40→79) |
| `mus.layer.brass` | stopped horns, cluster swells, E♭ color | Exposure ≥70 OR Defiant regions ≥4 | Exposure <64 AND Defiant regions <3 | linear −6→0 over Exposure 70→90 |
| `mus.layer.aletheia` | the Aletheia figure, harmon-mute trumpet + gavel thud | Commission Aletheia convenes (Exposure 80) — **ratchet, never off** | never (floor below) | 0 while Exposure ≥78 (passive tick armed); else −6 |
| `mus.layer.disorder` | detuned tape wow, irregular sub hits | WSI <45 | WSI ≥50 | linear −9→0 over WSI 45→20 |
| `mus.layer.ascend` | high glass harmonics, slow Ledger inversion | Dominated+Controlled count ≥12 | count <11 | linear −9→0 over count 12→20 |

> New Canon: `mus.layer.meridian` and `mus.layer.aletheia` are one-way musical ratchets mirroring 03 §6.1 — once The Meridian Files or Commission Aletheia exists, its layer never fully leaves the mix.

### 2.4 The Verge rule

**Trigger:** Dominated+Controlled region count reaches 23 (of 24).
**Effect:** over 4 bars, every layer except `mus.bed.pulse` and `mus.layer.ascend` ramps to −∞; bed drops −3 dB. The world holds its breath for the last region. Reverts (2-bar re-add) if the count falls below 22.
**UI surface:** none; pairs with the map's near-complete green field (canon §5.6).
**Interactions:** victory check (canon §5.4 — Silent Hegemony lands out of near-silence into "No Author Named"); resistance (06 — a Liberated flip during the Verge slams the full stack back with `stg.region.liberated` on top, the loudest moment in the score).

> New Canon: the Verge rule as specified.

### 2.5 Stem inventory

TUNING: **AUD-T06 — Stem inventory (all 48 kHz; sizes at Opus 64 kbps stereo)**
| Cue ID | Loop | Duration | Channels | Est. size |
|---|---|---|---|---|
| `mus.bed.pulse` | 16 bars | 48.0 s | stereo | 384 KB |
| `mus.layer.strings` | 16 bars | 48.0 s | stereo | 384 KB |
| `mus.layer.circuit` | 8 bars | 24.0 s | stereo | 192 KB |
| `mus.layer.typist` | 8 bars | 24.0 s | stereo | 192 KB |
| `mus.layer.meridian` | 16 bars | 48.0 s | stereo | 384 KB |
| `mus.layer.brass` | 16 bars | 48.0 s | stereo | 384 KB |
| `mus.layer.aletheia` | 16 bars | 48.0 s | stereo | 384 KB |
| `mus.layer.disorder` | 8 bars | 24.0 s | stereo | 192 KB |
| `mus.layer.ascend` | 16 bars | 48.0 s | stereo | 384 KB |
| **Subtotal** | | | | **2,880 KB** |

### 2.6 Menu, victory, and defeat themes

All themes share the D center and quote the motif registry; they are one-shots except the menu loop.

- **"The Long Table"** (menu) — bed pulse, distant Typist, Ledger motif at half speed. An office before anyone admits to working there.
- **"No Author Named"** (Silent Hegemony) — the Ledger motif resolved to D major over the open fifth, glass harmonics from `ascend`. Nothing announces the win; that is the point.
- **"A Year of Order"** (Mandate of Silence) — a 365-beat metric conceit: a soft clave counts through the theme once, then stops. Order, audited.
- **"Names Read Aloud"** (The Reckoning Completes) — the Aletheia figure repeated by adding instruments one at a time, like a roll call. Ends on the gavel thud, dry.
- **"Nothing Left Worth Ruling"** (World Collapse) — the bed detuned by `disorder` until the fifth collapses to a unison; paper foley scatters. Titled from canon §5.4's own verdict.
- **"An Empty Chair"** (Eradication) — the Typist alone, slowing, unanswered.

TUNING: **AUD-T07 — Menu & end themes (Opus 64 kbps stereo)**
| Cue ID | Title | Form | Duration | Est. size |
|---|---|---|---|---|
| `mus.theme.menu` | The Long Table | 20-bar loop | 60.0 s | 480 KB |
| `mus.theme.victory_sh` | No Author Named | one-shot, last 8 bars loop | 48.0 s | 384 KB |
| `mus.theme.victory_ms` | A Year of Order | one-shot, last 8 bars loop | 48.0 s | 384 KB |
| `mus.theme.defeat_rc` | Names Read Aloud | one-shot | 36.0 s | 288 KB |
| `mus.theme.defeat_wc` | Nothing Left Worth Ruling | one-shot | 36.0 s | 288 KB |
| `mus.theme.defeat_er` | An Empty Chair | one-shot | 36.0 s | 288 KB |
| **Subtotal** | | | | **2,112 KB** |

> New Canon: the six theme titles above.

---

## 3. Stingers

### 3.1 Rules

**Trigger:** the game events in AUD-T08, delivered via EMIT diffs or popup arrivals.
**Effect:** one-shot musical cue on the alerts bus; fires in real time (not bar-quantized); applies its ducking class (AUD-T02); respects cooldown and coalescing (§3.2).
**UI surface:** stingers accompany a visible surface in every case — a popup (StampLand), a map state change (800 ms region recolor, canon §5.6), a toast (SealPress), or the ticker.
**Interactions:** popup queue policy (10 §1.6 — the stinger belongs to the popup, so a queued popup's stinger waits with it); news feed (09 — teletype cap); map FX (11 — region stingers must land within ±100 ms of the recolor start).

Popup-class override: when an L3 popup lands, its arrival plays the popup's own stinger if AUD-T08 defines one (election report, phase formations, Mirror Trace); otherwise the generic `sfx.ui.popup_stamp` plays. Never both.

### 3.2 Coalescing and caps

- **Region-state ascent cues** (`stg.region.foothold/entrenched/dominated/controlled`) fire only on a region's *first* attainment of that state in the run. Re-attainments after erosion are not stinger-worthy but are not silent: every Controlled entry (including re-entry) plays `sfx.map.rim_shine` alongside the RimShine FX (11's `rim-shine`, "per promotion"), and every other repeat promotion/demotion plays `sfx.map.state_shift` (11's `state-shift`). Division of labor: the stinger is the *event* (once per run per state); the `sfx.map.*` cue is the *recolor's* sound (every time).
- **Adverse region cues** (`contested`, `defiant`) fire on each entry with a 30 s per-region cooldown; `liberated` and `collapse` always fire.
- Global coalesce: at most one `stg.region.*` per 4.0 s; when multiple regions transition in one tick, play the highest-severity one (order: collapse > liberated > controlled > defiant > dominated > contested > entrenched > foothold) and suppress the rest. The 4.0 s rate governs the musical `stg.region.*` layer only; 11 SND-T01's "1 per 500 ms" limit is `sfx.map.state_shift`'s own cooldown (AUD-T09), a different cue population — there is no shared rate.
- `stg.news.teletype`: cooldown 8.0 s and max 3 per game day (09's cap, restated here as the implementing spec).
- Daily caps count game days (canon §6 calendar: 12 × 30-day months, Veld through Ender); cooldowns count real time, so 4× speed cannot machine-gun the alerts bus.

> New Canon: ascent stingers are first-attainment-only per region per run; the severity-ordered global coalesce rule above; the stinger/sfx division of labor for repeat state changes (`sfx.map.rim_shine` on every Controlled entry, `sfx.map.state_shift` on every other repeat change).

### 3.3 Stinger catalog

TUNING: **AUD-T08 — Stinger catalog (mono, Opus 48 kbps; durations rounded)**
| Cue ID | Trigger | Musical content | Duration | Priority | Duck | Cooldown |
|---|---|---|---|---|---|---|
| `stg.phase.pattern` | The Meridian Files forms (Exposure 40; 25 Mythic) — with its full-screen popup | Meridian figure, both voices, cold reverb tail | 4.0 s | 0 | DUCK-A | once/run |
| `stg.phase.reckoning` | Commission Aletheia convenes (Exposure 80) — with its popup | Aletheia figure + gavel, brass swell | 4.5 s | 0 | DUCK-A | once/run |
| `stg.region.foothold` | region first reaches Foothold | single plucked D, paper slide | 1.0 s | 1 | DUCK-S | coalesce §3.2 |
| `stg.region.entrenched` | first Entrenched | two-note rise D–A, soft stamp | 1.2 s | 1 | DUCK-S | coalesce §3.2 |
| `stg.region.dominated` | first Dominated | Ledger motif head (D–C), low strings | 1.5 s | 1 | DUCK-S | coalesce §3.2 |
| `stg.region.controlled` | first Controlled (Influence ≥90, Resistance <10) | full Ledger motif + gold chime (the rim, canon §5.6) | 2.5 s | 1 | DUCK-S | coalesce §3.2 |
| `stg.region.contested` | region enters Contested | amber detune: fifth bends a quarter-tone flat | 1.5 s | 1 | DUCK-S | 30 s/region |
| `stg.region.defiant` | region enters Defiant (Resistance ≥60) | low strings col legno, snare-wire rattle | 2.0 s | 1 | DUCK-S | 30 s/region |
| `stg.region.liberated` | region flips Liberated | chain-break foley + defiant unison C (out of key, deliberately) | 2.5 s | 1 | DUCK-A | none |
| `stg.region.collapse` | region enters Collapse (Stability <10) | pitchless rumble, cracking plaster, air | 3.0 s | 1 | DUCK-A | none |
| `stg.res.front` | a network organizes into a **Front** (Resistance 60, 06) | three snare-wire hits accelerating into silence | 2.0 s | 1 | DUCK-A | 4 s global |
| `stg.res.expose` | Exposé published (06 action or `expose` event) | camera shutter ×3 + Meridian figure, one voice | 2.0 s | 1 | DUCK-S | 4 s global |
| `stg.op.success` | Operation resolves success | short muted-brass affirmation, D–A, dry | 1.2 s | 1 | DUCK-S | 1.5 s |
| `stg.op.fail` | Operation resolves failure (adds Exposure +2..+8) | same figure inverted, tape-stop tail | 1.5 s | 1 | DUCK-S | 1.5 s |
| `stg.op.mirror_trace` | failed op in Tsingara triggers a Mirror Trace (02 — the "distinct red stinger popup") | `stg.op.fail` + a second, colder echo a tritone off | 2.2 s | 1 | DUCK-S | 1.5 s |
| `stg.election.favorable` | election report popup, outcome class favorable (07 §6) | ballot-box thunk + major-third resolve | 2.0 s | 1 | DUCK-S | per popup |
| `stg.election.hostile` | report popup, hostile outcome | thunk + minor-second smear | 2.0 s | 1 | DUCK-S | per popup |
| `stg.election.mixed` | report popup, mixed outcome | thunk + unresolved open fifth | 2.0 s | 1 | DUCK-S | per popup |
| `stg.org.doctrine_major` | Doctrine node purchase, cost tier T4–T5 (canon §6) | Ledger motif, single cello + stamp | 2.0 s | 1 | DUCK-S | 3 s |
| `stg.meta.achievement` | achievement earned (SealPress toast, 13) | wax-seal press + two-note glass figure | 1.2 s | 1 | DUCK-S | 3 s queue |
| `stg.meta.objective` | objective completed (04 §9 tray) | small stamp + rising D–E | 0.8 s | 2 | DUCK-N | 2 s |
| `stg.meta.report` | ReportIris into S-13 end-of-game | held low D, all air, hands off the keys | 3.0 s | 0 | DUCK-A | once/run |
| `stg.map.windfall` | Windfall collected (04 §4.3 — canonical ID of 04's "coin" stinger) | one bright coin-glass tick in D | 0.4 s | 2 | DUCK-N | 120 ms; pitch-stack §4.3 |
| `stg.news.teletype` | ticker T0 priority-1 item lands (09 §) | three muted teletype strikes (the Typist, solo) | 0.8 s | 3 | DUCK-N | 8 s + 3/game-day |

> New Canon: `stg.map.windfall` is the canonical cue ID for 04 §4.3's "coin" stinger; `stg.op.mirror_trace` is the audio half of 02's Mirror Trace red stinger popup; election stingers are classified favorable/hostile/mixed by a field 07 supplies on the report payload.

---

## 4. SFX Inventory

### 4.1 Contract with the components doc

**Trigger:** every UI interaction and transition named in 10 §0.4's Transition Name Registry.
**Effect:** exactly the cue mapped below, at the cue's own gain; no transition may invent an unlisted sound.
**UI surface:** all of them — this table *is* the interface's sound.
**Interactions:** 10 (Transition Name Registry — the left column below cites its names), 11 (fires each cue at the animation's contact frame, not its start, unless noted), 04 (IP credit/debit flyups), 09 (ticker cues).

Rule of thumb encoded below: **taps click, commits stamp, refusals buzz dry, paper moves when panels move.**

### 4.2 Cue table

TUNING: **AUD-T09 — SFX cue inventory (mono, Opus 48 kbps; priority 2 and DUCK-N throughout unless noted)**
| Cue ID | Fires on (10/11 binding) | Description | Duration | Cooldown |
|---|---|---|---|---|
| `sfx.ui.tap` | any standard button/chip/row tap | dry mechanical click, felt-damped | 0.10 s | 60 ms |
| `sfx.ui.confirm` | primary commits: launch Operation, confirm start region, save, export | deeper click + ink-stamp ghost | 0.25 s | 150 ms |
| `sfx.ui.choice_commit` | choice popup option confirmed (11 SND-T01 `choice-commit`) | pen strike + ink-stamp ghost, drier than `confirm` | 0.20 s | 150 ms |
| `sfx.ui.cancel` | close X, cancel buttons, Esc-close | reversed tap, softer | 0.12 s | 100 ms |
| `sfx.ui.refuse` | **FieldRefuse** (rejected text input) | dry double-buzz, no pitch | 0.20 s | 250 ms |
| `sfx.ui.deny` | disabled/locked/cooldown tap; insufficient IP (11 `ui-deny`) | single dead buzz, shorter than `refuse` | 0.15 s | 250 ms |
| `sfx.ui.tab_switch` | **TabSlide** (Org/World sheet tabs) | card slid across a desk | 0.15 s | 100 ms |
| `sfx.ui.sheet_open` | **SheetRise** (+VeilDim, silent itself) | folder lifted + paper settle | 0.30 s | 200 ms |
| `sfx.ui.sheet_close` | **SheetDrop** / VeilLift | folder laid down | 0.25 s | 200 ms |
| `sfx.ui.panel_dock` | **PanelDock** (Region panel, S-03 confirm panel) | drawer roll-in, rubber stop | 0.30 s | 200 ms |
| `sfx.ui.panel_retract` | **PanelRetract** | drawer roll-out | 0.25 s | 200 ms |
| `sfx.ui.popup_stamp` | **StampLand** (any L3 popup without its own stinger, §3.1) | ink-stamp thud + paper flex | 0.35 s | 300 ms |
| `sfx.ui.dossier_tuck` | **DossierTuck** (choice popup minimized) | file slid into a rack | 0.20 s | 200 ms |
| `sfx.ui.dossier_pull` | **DossierPull** (restore) | file pulled from a rack | 0.20 s | 200 ms |
| `sfx.ui.graph_open` | **GraphExpand** (Data row → full-screen graph) | tracing-paper unroll + soft click | 0.30 s | 250 ms |
| `sfx.ui.graph_close` | **GraphCollapse** | re-roll, shorter | 0.20 s | 250 ms |
| `sfx.ui.ticker_unfurl` | **TickerUnfurl** (ticker → S-08 News archive) | teletype platen roll | 0.35 s | 300 ms |
| `sfx.ui.type` | Org Creation name field keystrokes (Registrar, 10 §3) | single typewriter strike, round-robin ×3 | 0.08 s | 40 ms |
| `sfx.ui.slider_tick` | Settings slider detents (Master/Music/Effects) | fine ratchet tick | 0.05 s | 40 ms |
| `sfx.ui.toggle` | Settings toggles, checkbox rows | toggle-lever snap | 0.10 s | 100 ms |
| `sfx.ui.toast_in` | any non-error toast appears (11 `toast-in`); error toasts play `sfx.ui.error_toast` instead, SealPress toasts add `stg.meta.achievement` | small paper slip + felt tick (priority 3) | 0.15 s | 300 ms |
| `sfx.ui.error_toast` | storage-error toast (10 §0.6 "The archive refuses the page.") | dull book-thump + buzz tail | 0.40 s | 1 s |
| `sfx.ui.ledger_fault` | sim-fault hard-pause dialog (10 §5 "Ledger fault" error state; 11 `ledger-fault`) | heavy ledger slam + dead buzz tail | 0.50 s | 1 s |
| `sfx.ui.secretary_note` | Secretary bubble presentation, one per bubble (14's `secretary-note` handoff) | pen-nib tick + soft paper touch | 0.15 s | 300 ms |
| `sfx.hud.pause` | pause engaged | clock stopped: single escapement click into silence | 0.20 s | 300 ms |
| `sfx.hud.resume` | pause released (11 `tick-resume`) | escapement restart: one click, the clock breathing again | 0.12 s | 300 ms |
| `sfx.hud.speed_shift` | speed change 1×/2×/4× (pitch +0/+2/+4 semitones) | escapement restart tick | 0.15 s | 300 ms |
| `sfx.hud.ip_credit` | **CounterFlyup** credit lands on IP counter (04 §1.1) | soft abacus tick, pitched up | 0.12 s | 80 ms |
| `sfx.hud.ip_debit` | CounterFlyup debit (any IP spend) | abacus tick, pitched down | 0.12 s | 80 ms |
| `sfx.hud.counter_warn` | Exposure amber blink, ORG leak flash, IP amber (11 `counter-warn`) | muted snare-wire snap, no pitch (priority 3) | 0.25 s | 5 s |
| `sfx.hud.exposure_click` | Exposure crosses an upward multiple of 10 | camera shutter, half-cocked (priority 3) | 0.15 s | 10 s |
| `sfx.hud.objective_tick` | objectives tray chip updates progress (04 §9) | pencil check-mark scratch (priority 3) | 0.10 s | 1 s |
| `sfx.hud.year_turn` | date reaches 1 Veld of a new year (after Ender 30) | single page turn, unhurried (priority 3) | 0.50 s | once/game-year |
| `sfx.map.windfall_pop` | **BubbleBurst** visual (plays layered under `stg.map.windfall`) | soft bubble collapse | 0.20 s | 120 ms |
| `sfx.map.bubble_merge` | Windfall bubbles merge (04 §4.3; 11 `bubble-merge`) | two glass ticks sliding into one | 0.25 s | 120 ms |
| `sfx.map.flashpoint_spawn` | Flashpoint appears on the map | struck match + faint alarm harmonic (priority 3) | 0.40 s | 2 s |
| `sfx.map.flashpoint_escalate` | Flashpoint escalates — per escalation, never per pulse cycle (11 `flash-escalate`) | match flare, alarm harmonic a step higher (priority 3) | 0.40 s | 2 s |
| `sfx.map.flashpoint_tap` | Flashpoint tapped (opens event/region panel) | match snuffed + tap | 0.20 s | 150 ms |
| `sfx.map.rim_shine` | every Controlled entry, incl. re-entry after erosion, with the RimShine FX (§3.2; 11 `rim-shine`) | gold-glass glint, noise-based shimmer | 0.30 s | 500 ms |
| `sfx.map.state_shift` | repeat promotion/demotion not covered by a stinger or `rim_shine` (§3.2; 11 `state-shift`) | soft ink blot + paper press (priority 3) | 0.20 s | 500 ms; batched ticks fire once |
| `sfx.map.arc_whisper` | **SpreadArc** arrival (11 `arc-whisper`) | filtered air brush, panned toward the arc endpoint (priority 3) | 0.30 s | 2 s |
| `sfx.map.zoom_step` | zoom wheel/pinch detent (zoom ships at 0.75×–3.0×, 10 UI-T07) | lens click (priority 3) | 0.05 s | 50 ms |
| `sfx.org.node_purchase` | Doctrine node purchase, cost tier T1–T3 (T4–T5 use `stg.org.doctrine_major`) | pen signature scratch + small stamp | 0.35 s | 300 ms |
| `sfx.org.op_launch` | Operation launched from ops launcher (Operative committed) | briefcase clasp shut | 0.30 s | 300 ms |
| `sfx.org.op_recall` | Operation cancelled/recalled | clasp reopened | 0.25 s | 300 ms |
| `sfx.news.headline_tap` | ticker headline / archive row opened | newsprint press | 0.15 s | 100 ms |

Total: 46 SFX cues. Intentional silences, matching 11 MOT-T03's `—` column: `InkSettle` (loading shimmer, 10 §0.6), TitleDissolve, VeilDim/VeilLift (SheetRise/SheetDrop carry the sound), **PopupFade**, **TickerFurl**, and **MapFocus**. Region tap and deselect carry no cue of their own — `sfx.ui.panel_dock`/`panel_retract` *are* that interaction's sound (10 §5: region select → PanelDock + MapFocus). Anything not listed makes no sound.

> New Canon: the 1 Veld page-turn (`sfx.hud.year_turn`); `sfx.hud.exposure_click` at each upward 10-point Exposure crossing; speed-shift pitch mapping +0/+2/+4 semitones for 1×/2×/4×; the `refuse`/`deny` split (11's two cues are two sounds); `arc-whisper` realized as `sfx` (unpitched air on the ui bus — a per-2 s cue would swamp the alerts rate cap, AUD-T12); the intentional silence of PopupFade, TickerFurl, MapFocus, and region tap/deselect (11 MOT-T03's `—` wins).

### 4.3 The Windfall pitch-stack

**Trigger:** each `stg.map.windfall` within 2.0 s of the previous collection.
**Effect:** playback pitch +15 cents per consecutive collection, cap +75 cents (6 collections); resets after 2.0 s idle. Rapid sweeps of Windfall bubbles rise audibly — greed, quantified.
**UI surface:** the map's Windfall bubbles and the IP counter flyups.
**Interactions:** IP economy (04 §1.1/§4.3 — one stinger per credit); The Syndicate archetype (canon §5.2 — +20% IP changes nothing audibly; the stack rewards collection *rate*, not amount); cooldown system (§5.5 — the 120 ms lockout still applies inside the stack).

> New Canon: the Windfall pitch-stack rule (+15 cents per rapid collection, cap +75, 2.0 s reset).

---

## 5. Mixing

### 5.1 Bus structure

**Trigger:** static graph, built once at AudioDirector init.
**Effect:** four buses into a master limiter; per-bus gains below; Settings sliders map as listed.
**UI surface:** S-12 Settings — SOUND row: Master / Music / Effects sliders (10 §12).
**Interactions:** Settings persistence (13 — slider values save with profile, not with the run); ducking (§5.3 operates on bus gain nodes); ambient system (§6 lives under the Music slider).

TUNING: **AUD-T10 — Bus structure & routing**
| Bus | Contents | Base gain | Settings slider | Notes |
|---|---|---|---|---|
| `master` | everything | 0 dB | Master | soft-knee limiter, ceiling −1.0 dBFS |
| `music` | `mus.*` | −2 dB | Music | pause dim −3 dB (AUD-T03); focus dim §5.2 |
| `ambient` | `amb.*` | −8 dB | Music | ducked hardest (AUD-T02) |
| `ui` | `sfx.*` | −4 dB | Effects | never ducked, never ducks |
| `alerts` | `stg.*` | −3 dB | Effects | carries all ducking classes |

> New Canon: the Music slider governs `music` + `ambient`; the Effects slider governs `ui` + `alerts`. (10 owns the slider layout; routing is decided here.)

### 5.2 Focus dim

**Trigger:** any L2 sheet or panel opens (VeilDim, 10 §0.4).
**Effect:** music −2 dB, ambient −6 dB, 400 ms ramp; restored on VeilLift over 600 ms. Reading a dossier quiets the room.
**UI surface:** all L2 sheets (S-05…S-08, S-10…S-12) and the Region panel.
**Interactions:** UI layer model (10 §0.1 — L2 exclusivity means at most one dim active); pause dim (AUD-T03 — stacks with focus dim, max total −5 dB on music).

### 5.3 Ducking

The full spec is AUD-T02 (§0.4). Restated for implementers: **alerts duck music −6 dB with 300 ms attack** (DUCK-A) or −4 dB / 200 ms (DUCK-S), release 700/500 ms, max-not-sum on overlap, and nothing ever ducks the `ui` bus.

### 5.4 Loudness and voices

TUNING: **AUD-T11 — Loudness targets (mastering + runtime)**
| Item | Target |
|---|---|
| All assets, true peak | ≤ −1.0 dBTP |
| Music stems (each, solo) | −20 LUFS-I |
| Menu & end themes | −16 LUFS-I |
| Stingers | −14 LUFS momentary |
| SFX | −18 LUFS momentary |
| Ambient beds | −28 LUFS-I |
| Runtime full mix, typical play | −16 LUFS-I |
| Runtime full mix, Reckoning ceiling | −13 LUFS momentary |
| Master limiter ceiling | −1.0 dBFS |

TUNING: **AUD-T12 — Voice caps & global cooldowns**
| Parameter | Value |
|---|---|
| Total Web Audio voices | 32 |
| `music` reserved voices | 10 (9 stems always playing + 1 theme) |
| `ambient` voices | 4 |
| `ui` voices | 8 |
| `alerts` voices | 6 |
| Overflow policy | steal lowest priority, then oldest (AUD-T01) |
| Default per-cue retrigger lockout | 90 ms (overridden per cue in AUD-T08/T09) |
| Identical-cue simultaneity | max 2 overlapping instances of any one cue |
| Alerts bus rate cap | max 4 stinger starts per 3.0 s real time; excess priority-1 queue, priority-2/3 drop |

### 5.5 Anti-spam interaction

**Trigger:** any cue request.
**Effect:** rejected silently if inside its lockout, over the identical-cue cap, or over the alerts rate cap; priority-1 rejects queue (max queue 3, FIFO, stale entries >5 s dropped).
**UI surface:** none — the visual (flyup, recolor, toast) always still plays; audio throttling never blocks UI.
**Interactions:** game speed (canon §6 — at 4× a day passes per 250 ms; real-time cooldowns keep the ticker and region stingers civilized); popup queue (10 §1.6 — a popup's stinger fires when the popup actually lands, so the popup queue is also the stinger queue); Windfall pitch-stack (§4.3).

---

## 6. Ambient (optional layer)

Ambient is a polish tier, not a dependency: the mix is complete without it (it sits at −28 LUFS-I). All ambient work is priority P3 in AUD-T15 and ships only if the budget of §7.3 holds.

**Trigger:** `amb.world.floor` starts with MS-RUN; regional accents (if shipped) crossfade in when MapFocus lands the camera on a member region at close zoom, out on departure (2 s fades).
**Effect:** loops at the gains below; ducked per AUD-T02; muted entirely below 640 px viewport height (mobile speakers add nothing but mud).
**UI surface:** the map itself; no controls beyond the Music slider.
**Interactions:** MapFocus / camera (10 §0.4, 11 — arrival at close zoom is the trigger; zoom ships at 0.75×–3.0× per 10 UI-T07, so the accents and `sfx.map.zoom_step` stand — their only remaining gate is the P3 budget, §7.3); region states (accents mute in a region while it is in Collapse — dead air over dead ground); Settings (Music slider, §5.1).

TUNING: **AUD-T13 — Ambient beds (Opus 48 kbps stereo / 32 kbps mono)**
| Cue ID | Content | Member regions (accents) | Loop | Gain | Est. size |
|---|---|---|---|---|---|
| `amb.world.floor` | air, faint radio hash, distant traffic — the planet idling | all (always on in MS-RUN) | 48 s stereo | −28 LUFS | 288 KB |
| `amb.coast.swell` | slow surf, gull-adjacent cries (original, unidentifiable) | Solmara, Maylaru, Kestrel Isles, Maruwai, Mbaza | 24 s mono | −30 LUFS | 96 KB |
| `amb.khaldera.wind` | dry wind, sand grain, wire hum | Qassara, Meknara, Ashkara, Awran, Sonhara | 24 s mono | −30 LUFS | 96 KB |
| `amb.megacity.hum` | dense HVAC drone, layered crowds, rail rumble | Chandara, Tsingara, Mbaza, Corvado, Arlenne | 24 s mono | −30 LUFS | 96 KB |

> New Canon: the four ambient bed names and their member-region lists; ambient is officially optional (P3) and the game must mix complete without it.

---

## 7. Implementation

### 7.1 Module contract

`AudioDirector` (15) exposes `play(cueId, opts?)`, `setState(musicState)`, `setLayerInputs(diff)`, `setBusGain(bus, dB)`. It subscribes to EMIT diffs (03 step 13) and to the UI event bus (11); it never reads or writes simulation state. Music state is derived, never saved: loading a save reconstructs MS-* and the layer matrix from current meters in one evaluation — audio adds zero bytes to the save format.

### 7.2 Howler.js sprite strategy

- **SFX and stingers** ship as four sprite files (one `Howl` each, `preload` per the priority ladder in AUD-T15): `veil_sfx_core` (all `sfx.ui.*` + `sfx.hud.*`), `veil_sfx_map` (`sfx.map.*` + `sfx.org.*` + `sfx.news.*`), `veil_stg_a` (high-frequency stingers: windfall, teletype, op, region, objective), `veil_stg_b` (rare stingers: phase, election, res, org, meta). Sprite maps are generated at build time (audiosprite-compatible JSON) with 150 ms silence padding between entries; cue IDs map 1:1 to sprite keys.
- **Music stems and themes** are individual files (independent looping + gain automation require it), `html5: false` — Web Audio only, since the Conductor needs `AudioContext.currentTime` scheduling and per-stem `GainNode` ramps. Howler's `volume()` tween is not used for layers; the Conductor drives gain ramps directly for bar accuracy.
- **Ambient** beds are individual looping files, `html5: false`.

### 7.3 Formats and file budget

Primary format **WebM/Opus 48 kHz** (music/ambient stereo 64/48 kbps, SFX/stingers mono 48 kbps); fallback **MP3** (~112 kbps) for browsers without WebM/Opus support, via Howler's format cascade `['webm','mp3']`. The budget below counts the primary set — a client downloads one format, never both; the MP3 set is ~35–40% larger and only reaches legacy Safari.

TUNING: **AUD-T14 — File budget (primary format set, per client)**
| Group | Contents | Est. size |
|---|---|---|
| Music stems | AUD-T06 (9 files) | 2,880 KB |
| Menu & end themes | AUD-T07 (6 files) | 2,112 KB |
| Stinger sprites | `veil_stg_a` + `veil_stg_b` (24 cues) | 350 KB |
| SFX sprites | `veil_sfx_core` + `veil_sfx_map` (46 cues) | 165 KB |
| Ambient | AUD-T13 (4 files) | 576 KB |
| **Total** | | **6,083 KB** |
| **Hard cap** | | **8,192 KB (8 MB)** — the ~2 MB headroom absorbs encoder variance and late additions; exceeding the cap cuts P3 assets first, then P2 |

### 7.4 Sample-lock and drift

All stems are authored to exact integer-bar sample counts (144,000 samples/bar, §2.1) and encoded with length-preserving Opus (`opusenc` with original-length metadata) so decoded loops are gapless. All nine stems start in the same `AudioContext` tick at run start (silent layers at gain 0); because every loop length is a multiple of one bar, they stay phase-locked indefinitely. Guard: every 30 s the Conductor compares each stem's playback position against the bar clock and hard-reseeks any stem off by >25 ms (AUD-T03).

### 7.5 Autoplay unlock

Web Audio starts suspended. The first pointer/key event on the Title screen resumes the context and enters MS-TITLE (§1.2). Cues requested before unlock are dropped, not queued — nothing should burp two minutes late.

### 7.6 Asset production list

Priorities: **P0** ship-blocking (game feels broken without), **P1** launch, **P2** launch-polish, **P3** post-launch/optional.

TUNING: **AUD-T15 — Asset production list**
| Priority | Asset (file) | Contents | Duration | Est. size |
|---|---|---|---|---|
| P0 | `veil_sfx_core` | 33 UI/HUD cues (AUD-T09) | ~12 s net | 110 KB |
| P0 | `veil_sfx_map` | 13 map/org/news cues | ~6 s net | 55 KB |
| P0 | `veil_stg_a` | windfall, teletype, op ×3, region ×8, objective | ~24 s net | 160 KB |
| P0 | `mus.bed.pulse` | base bed | 48 s | 384 KB |
| P0 | `mus.layer.strings` | strings layer | 48 s | 384 KB |
| P0 | `mus.layer.circuit` | electronics layer | 24 s | 192 KB |
| P0 | `mus.theme.menu` | "The Long Table" | 60 s | 480 KB |
| P1 | `veil_stg_b` | phase ×2, election ×3, res ×2, doctrine, achievement, report | ~22 s net | 190 KB |
| P1 | `mus.layer.typist` | paper-percussion layer | 24 s | 192 KB |
| P1 | `mus.layer.meridian` | Pattern layer | 48 s | 384 KB |
| P1 | `mus.layer.aletheia` | Reckoning layer | 48 s | 384 KB |
| P1 | `mus.theme.defeat_rc` | "Names Read Aloud" | 36 s | 288 KB |
| P1 | `mus.theme.victory_sh` | "No Author Named" | 48 s | 384 KB |
| P2 | `mus.layer.brass` | brass layer | 48 s | 384 KB |
| P2 | `mus.layer.disorder` | low-WSI layer | 24 s | 192 KB |
| P2 | `mus.layer.ascend` | control-share layer | 48 s | 384 KB |
| P2 | `mus.theme.victory_ms` | "A Year of Order" | 48 s | 384 KB |
| P2 | `mus.theme.defeat_wc` | "Nothing Left Worth Ruling" | 36 s | 288 KB |
| P2 | `mus.theme.defeat_er` | "An Empty Chair" | 36 s | 288 KB |
| P2 | `amb.world.floor` | world ambient bed | 48 s | 288 KB |
| P3 | `amb.coast.swell` | coastal accent | 24 s | 96 KB |
| P3 | `amb.khaldera.wind` | desert accent | 24 s | 96 KB |
| P3 | `amb.megacity.hum` | megacity accent | 24 s | 96 KB |

Load order at runtime: P0 files preload at boot (before Title interactivity); P1 at run start; P2 lazily during The Quiet Phase; end themes prefetch when Exposure ≥70 **or** Dominated+Controlled count ≥20, so no verdict ever waits on a download. All assets original works for hire or openly licensed source recordings, per canon §5.7.

---

## 8. Accessibility & options

- **Playable silent:** every audio alert has a visual twin already specified elsewhere (popups, recolors, toasts, ticker). Audio is reinforcement, never sole channel.
- **Settings (S-12):** Master / Music / Effects sliders per §5.1 routing; slider moves play `sfx.ui.slider_tick` on the post-change gain so the user hears the new level.
- **Reduced motion** (10 §0.6) does not reduce audio; a separate implicit behavior applies: when Effects is at 0, priority-3 cues are not even scheduled (saves voices on low-end devices).
- **No flashing-equivalent audio:** nothing loops faster than the Typist's 16th grid; no siren-type cues anywhere — alarm semantics are carried by *timbre* (snare wire, col legno), not repetition.

---

## 9. Cross-doc handoffs

| Doc | What it must consume from here |
|---|---|
| `11-ui-components-animation.md` | the §9.1 name map — every SND-T01 cue name resolves 1:1 to a cue ID here; each Transition Registry name fires its listed AUD-T09 cue at contact frame; region stingers land within ±100 ms of recolor start |
| `14-tutorial.md` | `sfx.ui.secretary_note` is its `secretary-note` cue (one per Secretary bubble presentation) |
| `09-news-feed.md` | `stg.news.teletype` implements its "muted teletype stinger, max 3/day" |
| `04-influence-economy.md` | `stg.map.windfall` is its "coin" stinger; `sfx.hud.ip_credit`/`ip_debit` are its flyup sounds |
| `02-world-atlas.md` | `stg.op.mirror_trace` is the Mirror Trace red stinger's audio |
| `07-politics-elections.md` | report popup payload must carry outcome class `favorable | hostile | mixed` |
| `13-meta.md` | `stg.meta.achievement` on SealPress; slider values persist in profile |
| `15-architecture.md` | AudioDirector contract §7.1; no audio state in saves |
| `16-balancing.md` | consolidates AUD-T01…AUD-T15 |

### 9.1 Binding ↔ cue ID map (verified 1:1)

11 §7 owns the bindings and their rate limits, and its SND-T01 references canonical cue IDs directly. Every SND-T01 binding resolves to exactly one cue defined in AUD-T08/AUD-T09 (rows that resolve by payload class are noted). The left column below preserves the legacy working names used during drafting — kept only as a traceability aid for the transition names in `10`/`11` prose. A cue ID bound in 11 with no inventory row here is a build defect (§0.1).

| SND-T01 name (11 §7) | Cue ID here |
|---|---|
| `ui-tap` | `sfx.ui.tap` |
| `ui-deny` | `sfx.ui.deny` |
| `veil-rise` / `veil-drop` | `sfx.ui.sheet_open` / `sfx.ui.sheet_close` |
| `tab-flick` | `sfx.ui.tab_switch` |
| `panel-dock` / `panel-retract` | `sfx.ui.panel_dock` / `sfx.ui.panel_retract` |
| `paper-slip` | `sfx.ui.ticker_unfurl` |
| `stamp-land` | `sfx.ui.popup_stamp` |
| `gavel` | `stg.election.favorable` / `.hostile` / `.mixed` (by outcome class, §3.3) |
| `choice-commit` | `sfx.ui.choice_commit` |
| `dossier-tuck` / `dossier-pull` | `sfx.ui.dossier_tuck` / `sfx.ui.dossier_pull` |
| `acquire-stamp` | `sfx.org.node_purchase` (tiers T1–T3) / `stg.org.doctrine_major` (T4–T5) |
| `flyup-credit` / `flyup-debit` | `sfx.hud.ip_credit` / `sfx.hud.ip_debit` |
| `coin` (04) | `stg.map.windfall` (+ `sfx.map.windfall_pop` layered) |
| `bubble-merge` | `sfx.map.bubble_merge` |
| `flash-spawn` / `flash-escalate` | `sfx.map.flashpoint_spawn` / `sfx.map.flashpoint_escalate` |
| `rim-shine` | `sfx.map.rim_shine` (first attainment additionally fires `stg.region.controlled`, §3.2) |
| `chain-break` | `stg.region.liberated` |
| `state-shift` | `sfx.map.state_shift` |
| `arc-whisper` | `sfx.map.arc_whisper` |
| `graph-open` / `graph-close` | `sfx.ui.graph_open` / `sfx.ui.graph_close` |
| `seal-press` | `stg.meta.achievement` |
| `toast-in` | `sfx.ui.toast_in` |
| `tick-pause` / `tick-resume` / `tick-speed` | `sfx.hud.pause` / `sfx.hud.resume` / `sfx.hud.speed_shift` |
| `refuse` | `sfx.ui.refuse` |
| `ledger-fault` | `sfx.ui.ledger_fault` |
| `iris-close` | `stg.meta.report` |
| `teletype` (09) | `stg.news.teletype` |
| `counter-warn` | `sfx.hud.counter_warn` |
| `secretary-note` (14 — not in SND-T01) | `sfx.ui.secretary_note` |

> New Canon: the 1:1 map above. Where 11 MOT-T03 marks a transition `—` (TitleDissolve, VeilDim/VeilLift, TickerFurl, PopupFade, MapFocus, InkSettle), it is silent here too.

**Open handoffs:** `11` — confirm contact-frame timestamps for StampLand/SealPress; `15` — reserve the `AudioDirector` module name. (Resolved: `07` §6 defines the outcome-class field `audioOutcomeClass ∈ favorable | hostile | mixed` on the election report payload, consumed by AUD-T08 unchanged. Resolved: map zoom ships at 0.75×–3.0× per 10 UI-T07, so `sfx.map.zoom_step` and the three ambient accents stand.)
