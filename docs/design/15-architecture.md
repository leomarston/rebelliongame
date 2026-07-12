# VEIL — 15 Technical Architecture

> **Owns (per canon §7):** code modules, data schemas, event bus, save format, implementation order. Concretely: the package map and dependency law; the sim–UI contract (fixed tick, snapshot selectors, the typed event bus catalog); the command pattern for player actions; the full save JSON schema, checksum, and migration chain (fulfilling `13-meta.md` §5's delegation); the content pipeline (authoring, zod validation, hot-reload, content lint); the render and audio module contracts (fulfilling `10`/`11`/`12` handoffs); performance and memory budgets; the determinism CI matrix; the folder tree; and the 12-milestone roadmap to v1.0.
> **Consumes:** canon `00-canon.md` (platform: TypeScript + Vite, PixiJS map canvas, DOM overlay UI, offline, no server, localStorage + JSON export, seeded `mulberry32`); `03-simulation.md` (tick pipeline §1.2, fixed-point §2.1, RNG streams SIM-T03, modifier stack §3, save invariance §2.3, performance notes §12); `13-meta.md` §5 (save envelope, META-T08/T09, `veil.*` keys, Cipher); `02`/`04`/`06`/`07`/`08`/`09` (content shapes, schema hooks); `10-ui-screens.md` (S-01…S-13 registry, L0–L4 layer model); `11-ui-components-animation.md` (token source, transition registry, FX handoff); `12-audio.md` (AudioDirector contract, Howler integration); `14-tutorial.md` (tutorial state block).
> **Feeds:** `16-balancing.md` (all `TUNING:` tables here); every implementation ticket.
>
> Orbis runs on paper. The paper is TypeScript, and it must never lie.

> New Canon: everything in this document that prior canon does not state is hereby New Canon — the package map and dependency law, the event bus catalog and its flush rule, the SimCommand catalog and inter-tick application rule, the ViewSnapshot contract, the field-complete save schema and stream ordering, the single-instance profile lock, the PredicateExpr and EffectAtom content DSLs, the content pack layout and hot-reload policy, the six map render layers and geometry pipeline, the token build pipeline, the performance/memory budgets, the determinism CI matrix and golden seed, the lint bans, The Back Office dev overlay, and the milestone plan M1–M12. Each section repeats a `> New Canon:` marker at its point of decision.

---

## 0. Ground rules (restated as build law)

These are canon and `03` decisions restated as enforceable engineering rules. CI enforces every one (§8).

1. **The simulation is pure.** `core/` imports nothing from `app/`, `render/`, `ui/`, `audio/`, `save/`, or the DOM. No `window`, no `document`, no `Math.random`, no `Date`, no `performance.now` (03 §2.2). One exception: `core/` imports types and data from `content/`.
2. **One tick = one game day** (canon §6); speeds pause / 1× / 2× / 4× at 1000/500/250 ms (SIM-T01) plus the Slow Burn assist 0.5× at 2000 ms (META-T07). Speed never enters tick math.
3. **All continuous stats are int32 milli-points** (SIM-T02); IP is a plain int; writes quantize round-half-up; intermediates are float64.
4. **Seven mulberry32 streams** — `events`, `elections`, `resistance`, `news`, `operations`, `spawns`, `worldgen` — seeded `(fnv1a32(name) XOR runSeed) >>> 0` (SIM-T03). UI, render, and audio never touch them.
5. **Saves are full-state snapshots**, never replay logs (03 §2.3, META §5.2). This document defines the field-complete schema (§4).
6. **Everything that bends a number goes through the modifier stack** (03 §3). Content may only write registry keys; there are no ad-hoc multipliers anywhere in code.
7. **The sim never touches the DOM** (03 §1.2). UI is a subscriber, not a participant.

> New Canon: rules 1–7 as lint- and CI-enforced build law; ESLint bans `Math.random`, `Date`, and `performance.now` inside `src/core/**` and `src/content/**`.

---

## 1. Module map

### 1.1 Packages

Seven source packages under `src/`, one tools directory, one tests root. Full tree in §9.

| Package | Contents | May import | DOM? |
|---|---|---|---|
| `core/` | the deterministic simulation: RNG, fixed-point, calendar, modifier stack, the 13-step tick pipeline, Operations, Exposure/Cohesion/WSI, spread graph, elections/events/resistance engines (math per `03`/`06`/`07`/`08`), verdict checks 12a–f, stats recorder, diff emitter | `content/` (types + data) | never |
| `content/` | zod schemas per content kind; the ContentDB loader; the data itself (JSON + compiled markdown): regions, doctrines, operations, events, news templates, achievements, archetypes, mutators, politics, tutorial, audio cue registry, UI tokens, tuning | nothing | never |
| `app/` | the store, the typed event bus, the tick scheduler (rAF accumulator), the command dispatcher, snapshot selectors, session lifecycle (new game / hydrate / end of run), meta store bridge | `core/`, `content/`, `save/` | yes |
| `render/` | the PixiJS map stage: six layers (§6), camera, picking, map FX | `app/` (bus + selectors), `content/` | canvas |
| `ui/` | React components per `10`/`11`: HUD, sheets S-05/06/08/10/11/12/14, Region panel S-07, popups S-09, pre-game S-01/02/03, report S-13, tokens module | `app/`, `content/` | yes |
| `audio/` | AudioDirector, the Conductor bar clock, Howler bus graph, cue playback per `12` | `app/` (bus), `content/` (cue registry) | Web Audio |
| `save/` | serialization, checksum, Cipher, localStorage adapter, Dossier export/import, migration chain, recovery ladder (META-T09) | `core/` (types), `content/` (schema version) | localStorage |

**Dependency law:** arrows point inward only — `ui`/`render`/`audio` → `app` → `core` → `content`. `save` sits beside `app` and is called only by `app`. A dependency-cruiser rule in CI fails the build on any violation.

- **Trigger:** every import statement, checked at build. **Effect:** violations fail CI; `core/` compiles and runs headless in Node (this is what makes §8's tests possible). **UI surface:** none. **Interactions:** determinism tests (§8 run `core` + `content` alone in Node); content pipeline (§5 — `content/` having zero imports is what makes hot-reload safe); save (§4 — schema types live in `core`/`save`, data never in `ui`).

> New Canon: the seven-package map and the inward-only dependency law, enforced by dependency-cruiser in CI.

### 1.2 What lives where (disputed custody resolved)

- **Statistics recorder (`13` §2)** lives in `core/` — run stats serialize inside the save and must be bit-stable, so they are computed inside the tick at step 13, not by a UI subscriber.
- **Achievement evaluation (`13` §1)** is a pure function in `core/` (predicates over stats + sim flags at step 13); the *lifetime earn flags* live in the app-layer meta store and are passed into the session as inert input at hydrate (they never affect sim math).
- **News feed generator (`09`)** lives in `core/` (it consumes the `news` stream and its playlist/cooldowns/slot memory are save state) but is firewalled: it reads sim state, it never writes it.
- **The Weekly Cipher wall-clock read (META-T12)** lives in `app/session.ts` at Org Creation — the single permitted `Date` call in the codebase, outside `core/` by construction.
- **Emblem sigil rendering** (procedural shape × glyph × color) is a `ui/` concern; the emblem *choice* is save data.

---

## 2. The sim–UI contract

### 2.1 Tick scheduler

**Trigger:** `requestAnimationFrame` loop in `app/scheduler.ts`; an accumulator converts wall time into due ticks at the active speed. **Effect:** for each due tick it calls `runTick(world)` (synchronous, `core/`), then flushes the diff queue to the bus (§2.3) and publishes a fresh ViewSnapshot (§2.4). Pending ticks are clamped to 8 on background-tab return and simulated in a burst, ≤ 8 per rAF before yielding a frame (03 §12). **UI surface:** date + speed controls (top-right HUD, canon §5.5); the pause states per `10` §1.4. **Interactions:** commands (§2.5 — applied between ticks); render (§6 — reads the snapshot each frame, interpolates the 800 ms map transitions across ticks); audio (§7 — bus subscriber); statistics (`run.daysAtSpeed.*` counts ticks per speed setting).

TUNING: **ARCH-T02 — Scheduler & batching constants**

| Constant | Value |
|---|---|
| Tick interval 1× / 2× / 4× | 1000 / 500 / 250 ms (SIM-T01) |
| Slow Burn assist | 2000 ms (META-T07) |
| Background pending-tick clamp | 8 ticks |
| Max burst ticks per rAF | 8, then yield one frame |
| Diff flush | once per tick, at step 13, synchronous |
| React commit coalescing | ≤ 1 commit per animation frame at any speed |
| Snapshot publication | 1 per tick, immutable (`Object.freeze` in dev builds) |

### 2.2 The typed event bus

**Trigger:** tick step 13 EMIT flushes every diff record queued during steps 1–12; app-level events (saves, session) publish on the same bus outside ticks. **Effect:** synchronous dispatch in emission order to typed subscribers (`bus.on("ElectionResolved", fn)`); subscribers may not mutate payloads (frozen in dev) and may not call back into the sim (dev assertion). The bus never drops messages; a dev-only assertion warns above 256 events in one tick. **UI surface:** none directly — the bus *is* the surface every screen consumes. **Interactions:** render/audio/ui are pure subscribers; statistics and achievements consume the same records *inside* `core` at step 13 (§1.2) so what the player sees and what the ledger counts are one stream; the news feed's published items ride the bus as `NewsPublished`.

> New Canon: the bus is synchronous, in-order, lossless, and flushed once per tick at step 13; app-level messages (`AutosaveWritten`, `SaveFailed`) share the bus but are namespaced `app.*` internally.

### 2.3 Event bus message catalog

Payload columns list key fields only; every payload also carries `day`. All names are exact and case-sensitive. This catalog is closed — a new event requires a doc change here first.

| # | Event | Payload (key fields) | Emitted (03 step) | Primary consumers |
|---|---|---|---|---|
| 1 | `DayAdvanced` | `day, dateLabel` | 1 | HUD date chip, graphs |
| 2 | `MonthTurned` | `month, year` | 1 | monthly UI toasts, audio |
| 3 | `YearTurned` | `year` | 1 (each 1 Veld) | `sfx.hud.year_turn` (12) |
| 4 | `RegionStatsChanged` | `region, changed:{stat→mpt}` (batched, ≤1/region/tick) | 7, 10 | Region panel, map fills |
| 5 | `RegionStateChanged` | `region, from, to` (derived states, canon §3.2) | 7 | map recolor (800 ms), ECO awards, stats |
| 6 | `RegionLiberated` | `region` | 7 | ChainBreak FX (11), `stg.region.liberated` (12) |
| 7 | `RegionCollapsed` | `region` | 7 | crack overlay, `stg.region.collapse` |
| 8 | `GroundworkChanged` | `region, mpt` | 6 | dashed-ring map hint, Spread Summary |
| 9 | `ResistanceTierChanged` | `region, from, to` (Embers/Cell/Movement/Front) | 7 | tier badge, Flashpoint spawn echo, stingers |
| 10 | `DevelopmentTierChanged` | `region, from, to` | 3 (event effect) | Region panel, K_D tooltip |
| 11 | `ModifierAdded` | `rec` (03 §3.1 record) | any | Region panel chips, Org sheet lists |
| 12 | `ModifierExpired` | `id, key, scope, source` | 2 | same |
| 13 | `ExposureChanged` | `mpt, delta, breakdown` | 8c | Exposure chip, Reckoning tab, Exposure Graph |
| 14 | `ExposurePhaseChanged` | `from, to` (The Quiet Phase / The Pattern Phase / The Reckoning) | 8d | full-screen popup, music phase layers, registers (09) |
| 15 | `MeridianFilesFormed` | `day` | 8d | popup, `stg.phase.pattern`, news T0 |
| 16 | `CommissionAletheiaConvened` | `day` | 8d | popup, `stg.phase.reckoning`, news T0 |
| 17 | `CohesionChanged` | `mpt, delta` | 8a | Org sheet meter |
| 18 | `LeakSprung` | `exposureAdd` | 8a | ticker headline, Org button flash |
| 19 | `OperativeDefected` | `untilDay` | 9c | slot token UI, headline |
| 20 | `OrgAggregatesChanged` | `reach, grip, heat` | 8b | the three Org sheet footer bars (Reach / Grip / Heat) |
| 21 | `OrgTierChanged` | `from, to` | 10d | Org sheet Overview line |
| 22 | `WsiRecomputed` | `mpt, kChaos` | 10c | World sheet dial, World Graph |
| 23 | `IpCredited` | `source, base, final, region?` | any | CounterFlyup (11), IP chip, LEDGER stats |
| 24 | `IpDebited` | `sink, amount` | command | same |
| 25 | `WindfallSpawned` | `uid, region, source, valueIP, expiresDay` | 9.1 / 11b | gold bubble sprite, tooltip |
| 26 | `WindfallCollected` | `uid, credit` | command | BubbleBurst FX, `stg.map.windfall` pitch-stack |
| 27 | `WindfallExpired` | `uid` | 11b | despawn, `run.ledger.windfallsExpired` |
| 28 | `ObjectiveIssued` | `slot, id, deadlineDay` | 04 §9 cadence | objectives tray chip |
| 29 | `ObjectiveCompleted` | `slot, id, rewardIP` | 13 eval | tray stamp, `stg.meta.objective` |
| 30 | `ObjectiveExpired` | `slot, id` | 13 eval | tray fade |
| 31 | `OperationLaunched` | `uid, type, region, durationDays, costIP` | command | Operations tab ring, Heat recompute |
| 32 | `OperationResolved` | `uid, type, region, outcome, pFinal, exposureAdd` | 4 | OUTCOME seal popup, `stg.op.*`, ticker |
| 33 | `OperativePoolChanged` | `cap, busy, disabled` | any | slot tokens |
| 34 | `FlashpointSpawned` | `uid, region, source, clockDays` | 9.2 | red pulse sprite |
| 35 | `FlashpointEscalated` | `uid, region, count, effect` | 11a | pulse intensify, headline |
| 36 | `FlashpointResolved` | `uid, region, beforeEscalation` | command/event | despawn, Windfall award check (ECO-T03) |
| 37 | `FlashpointDormant` | `uid` | 11a | pulse → static marker |
| 38 | `ResistanceSpawned` | `region, value` | 9a | headline, map |
| 39 | `ResistanceActionExecuted` | `region, action, outcome` | 9b | Region panel log, headlines (06) |
| 40 | `ExposePublished` | `region, magnitude, exposureAdd` | 9b / 3b | Exposure breakdown, Flashpoint, `stg.res.expose` |
| 41 | `ConcordFormed` | `id, regions[]` | 06 §8 cadence | network filaments FX, headline |
| 42 | `UprisingStarted` | `region` | 06 §5 | crisis popup, `stg.res.front` |
| 43 | `ElectionCalled` | `region, electionDay, snap` | 3c / 07 §2.3 | ballot-box pin |
| 44 | `ElectionWindowOpened` | `region, daysOut` | 9d | Election Levers targeting enable |
| 45 | `ElectionResolved` | `region, day, family, party, marginPts, turnoutPct, outcomeClass` | 3c | election report popup (07 §6), BALLOTS stats |
| 46 | `LeadershipChanged` | `region, leaderName, via` | 3c / 07 §8 | Notables row, headlines |
| 47 | `PolicyEnacted` | `region, policyId` | 3c | Region panel modifier list |
| 48 | `StolenBallotDiscovered` | `region` | 06 §12.2 | forced-spawn echo, headline |
| 49 | `EventFired` | `instanceId, eventId, region?, popup` | 3b | StampLand popup, family stamps |
| 50 | `ChoiceRequired` | `instanceId, timeoutDay` | 3b | choice popup / dossier tab |
| 51 | `ChoiceResolved` | `instanceId, option, byTimeout` | command / 3b | popup dismiss, `run.ledger.eventsDefaulted` |
| 52 | `SecondBeatScheduled` | `instanceId, dueDay` | resolution | none (debug overlay only) |
| 53 | `NewsPublished` | `items: NewsItem[]` | 13 | ticker playlist, archive |
| 54 | `StatsSampled` | `day` | 13 | Data-tab graphs append |
| 55 | `AchievementEarned` | `id, marks` | 13 | SealPress toast, meta store write |
| 56 | `MandateProgress` | `streakDays, popShare` | 12e/f | MANDATE row (13 §6.1) |
| 57 | `GameEnded` | `verdict, day` | 12 | ReportIris → S-13, sim hard-stop |
| 58 | `AutosaveWritten` | `generation, bytes` | app | S-12 slot rows |
| 59 | `SaveFailed` | `key, reason` | app | "The archive refuses the page." toast (10 §0.6) |

> New Canon: the 59-message catalog above, closed by policy.

### 2.4 ViewSnapshot and selectors

**Trigger:** published once per tick after step 13 (and once on hydrate/new game). **Effect:** an immutable plain-object view of the world — all 24 region records, global meters, active ops/Windfalls/Flashpoints, modifier summaries, election cards, feed playlist — plus memoized selectors in `app/selectors.ts` (`selectRegion(i)`, `selectExposureBreakdown()`, `selectOrgBars()`, `selectDataSeries(name)`, …). React reads snapshots via a `useSnapshot(selector)` hook; Pixi reads them directly per frame. Bus events tell subscribers *that* something changed; the snapshot tells them *what is true now* — payloads stay small, state stays canonical. **UI surface:** every screen. **Interactions:** scheduler (one snapshot per tick keeps React commits ≤ 1/frame, ARCH-T02); determinism (snapshots are derived, never written back); save (§4 serializes sim state, not snapshots).

> New Canon: the ViewSnapshot contract — bus for *change*, snapshot for *truth*; selectors memoized on `day` plus a monotonic `snapshotId`.

### 2.5 Commands (the player acts)

All player actions route through `app/commands.ts` as typed commands. **SimCommands** mutate sim state; they validate in `core/commands.ts` (pure) and apply **synchronously between ticks** — JavaScript's single thread guarantees the sim is never mid-tick when UI code runs, so a command is an atomic inter-tick transition. Determinism holds because saves capture state, and the golden run (§8) scripts commands to "before tick N". **AppCommands** touch the scheduler, save system, or meta store and never enter `core`.

| Command | Kind | Payload | Validation (reject ⇒ UI disabled state, never a silent no-op) |
|---|---|---|---|
| `LaunchOperation` | Sim | `type, region, targetRef?` | free Operative; target validity SIM-T20; IP ≥ cost (04) |
| `AbortOperation` | Sim | `uid` | op progress ≤ 1 day (03 §7.2; 50% IP refund) |
| `PurchaseDoctrine` | Sim | `nodeId` | IP ≥ cost; prereq edges; ECO-T07 tier gate |
| `CollectWindfall` | Sim | `uid` | Windfall exists, not expired |
| `ResolveChoice` | Sim | `instanceId, option` | choice pending; option affordable (PE-T02) |
| `RerollObjective` | Sim | `slot` | reroll cooldown elapsed (ECO-T13) |
| `AbandonRun` | Sim | — | confirm dialog (verdict `RESIGNATION`) |
| `SetSpeed` | App | `0 / 0.5 / 1 / 2 / 4` | Slow Burn requires assist on |
| `TogglePause` | App | — | increments `run.pauses` via a Sim echo |
| `SaveManual` / `ExportDossier` / `ImportDossier` | App | `slot / — / json` | §4 validation ladder |
| `SelectRegion`, `OpenSheet`, `SetAssist`, `PinStat` | App | various | UI/meta only, zero sim effect |

- **Trigger:** UI input → dispatcher. **Effect:** exact per row; every Sim mutation goes through the same `core` functions the tick uses (modifier stack, IP pipeline). **UI surface:** the originating control plus its bus echo (e.g., `OperationLaunched`). **Interactions:** IP pipeline (04 §1.1 debits), Operatives pool (03 §7.1), determinism (§8 command scripts), statistics (pauses, launches).

> New Canon: the SimCommand/AppCommand split and the inter-tick synchronous application rule.

---

## 3. Determinism

Restating the stack that makes replays and saves exact, and what this document adds:

1. Fixed-point storage + quantized writes (SIM-T02).
2. Seven streams, fixed draw sites and orders (SIM-T03); zero RNG in continuous updates.
3. Canonical region index 1–24 (Arlenne, Norvela, Solmara, Kestrel Isles, Velgrad, Ostrenia, Tirvala, Drazna, Qassara, Meknara, Ashkara, Awran, Chandara, Tsingara, Maylaru, Okaru, Kwahari, Mbaza, Zerimba, Sonhara, Australis, Maruwai, Patagora, Corvado) for all iteration.
4. Commands apply between ticks (§2.5).
5. **simHash** (new): the state fingerprint used by every test and the save checksum is `fnv1a32` over the canonical serialization of the save's `sim` block (§4.3). One function, one truth.

> New Canon: `simHash = fnv1a32(canonicalSerialize(save.sim))`; all invariance tests and the release golden hash use it.

---

## 4. Save format

Decision (made in `13-meta.md` §5.2, implemented here): **versioned JSON snapshot with pure migrations** — not seed + command-log replay. Justification, restated for the record: (a) `03` §2.3 mandates that a save is complete state with no resimulation; (b) VEIL retunes constants continuously through `16-balancing.md`, and a command log replays into a *different* world after any tuning patch — snapshots are patch-proof; (c) load is O(1) regardless of run length; (d) nothing is lost: the seven stream states travel in the snapshot so all *future* draws are fixed (anti-save-scum), and the Cipher + `worldgen` stream still reproduce any run from Day 1 for QA. Replay is a QA tool (§8 golden scripts), not a storage format.

### 4.1 Envelope and field-complete schema

Illustrative TypeScript (the real types live in `save/schema.ts` and are zod-mirrored):

```ts
interface SaveFile {
  kind: "veil.save";
  formatVersion: number;        // int, starts at 1, monotonic (META-T08)
  gameVersion: string;          // semver, informational only
  checksum: number;             // fnv1a32 over canonical serialization, checksum field = 0 while hashing
  meta: RunMeta;
  sim: SimState;                // the deterministic block; simHash covers exactly this
  stats: StatsState;            // 13 §2 run catalog + six daily series + transitions log
  news: NewsState;              // 09: archive ring, ticker playlist, cooldowns, slot memory, read flags
  tutorial: TutorialState;      // 14: current step, sentinel arms, per-run tip state
}

interface RunMeta {
  orgName: string;              // 2–24 chars, post-Registrar
  emblem: { shape: string; glyph: string; color: string };
  archetype: string;            // "The Syndicate" … "The Chorus"
  difficulty: "Casual" | "Standard" | "Brutal" | "Mythic";
  mutators: string[];           // META-T11 ids, ≤2
  weeklyIndex: number | null;   // Weekly Cipher runs only
  runSeed: number;              // uint32
  cipher: string;               // Crockford base32, 4-4 (META §5.7)
  contentHash: number;          // fnv1a32 of the loaded content pack (§5.4); warn-only on mismatch
}

interface SimState {
  day: number;
  regions: RegionState[];       // length 24, canonical index order
  groundwork: number[];         // 24 × int32 milli-points (base64 Int32Array on disk)
  globals: {
    exposure: number; cohesion: number; wsi: number; ip: number;
    orgTier: number;            // 03 §5.5
    operativeCap: number; operativeDisabledUntil: number[];
  };
  rngStreams: [number, number, number, number, number, number, number];
  modifiers: ModifierRec[];     // 03 §3.1 records, ordered by id
  nextModifierId: number;
  doctrines: {
    owned: string[];            // node ids, purchase order — prereq/tier-gate checks (§2.5
                                // PurchaseDoctrine), ACH-48/49/50, run.ledger.doctrineNodesOwned/
                                // treesCompleted (13 §2), count-based hidden-synergy arming;
                                // unlock-style nodes gate capabilities rather than registry
                                // writes, so ownership is NOT reconstructible from `modifiers`
    synergiesArmed: string[];   // hidden synergy ids — "invisible until active, permanent once
                                // active" (upgrades/economy.md §6); arming condition sets can be
                                // transient, so the armed flag itself must persist
  };
  diplomacy: {                  // The Ledger of Accords (upgrades/diplomacy.md §1.3/§1.4)
    accords: Record<string, -2 | -1 | 0 | 1 | 2>;  // edgeId → Accord level (DIP-T18)
    accordChangedDay: Record<string, number>;      // edgeId → last-change day — the 120 d drift anchor
    corridors: EdgeDef[];       // Charter Corridor edges: permanent run-created graph edges (DIP-T19)
    summitCooldownUntil: number;                   // global shared Summit cooldown (DIP-T19)
  };
  ops: ActiveOp[];              // { uid, type, region, launchDay, duration, progress }
  windfalls: WindfallRec[];     // { uid, region, source, baseValue, phaseAtSpawn, spawnDay, expiresDay }
  flashpoints: FlashpointRec[]; // { uid, region, source, clockDays, escalations, dormant, stackCount }
  ratchets: {
    meridianFormed: boolean; aletheiaFormed: boolean;
    meridianDay: number; aletheiaDay: number;
    mandateStreak: number;
    variantCounters: Record<string, number>;   // META-T10 streaks (Unbroken Rite, Hundred-Year Table…)
  };
  queues: {
    scheduledEvents: ScheduledEvent[];   // second beats, storyline beats (08)
    pendingSpikes: PendingSpike[];       // { amount, dueDay } (03 §7.4)
    pendingChoices: PendingChoice[];     // ≤3, PE-T02, with timeout days
    electionCalendar: ElectionSlot[];    // per-region next election day (07/atlas)
  };
  elections: RegionPolitics[];  // 24: vessel family, incumbent family+party, lastElectionDay,
                                // lastMargin, incumbentAligned, termsHeld (POL-T05 fatigue term),
                                // stolen: { flagged, rerollSpent, everCount } (POL-T13 undetected
                                // flag + half-P re-roll; POL-T12 Meridian poll line; Reckoning-tab
                                // history count), policies[], leader{name,traits,source}
  resistance: RegionNetwork[];  // 24 (06 §0): leaderRef, detectionScore, posture, telegraphs[],
                                // martyrdomStacks, martyrdomWindow: { daysAccrued, creditDays }
                                // (RES-T08 decay-window progress incl. the Financial Injection
                                // +30 d credit), uprisingCooldownUntil (RES-T10, per-difficulty
                                // RES-T13), concordId, hiddenCellsRevealed
  atlasMeters: {                // 02 regional-bonus meters — dynamic, event-written, not derivable
    courtLedger: number;        // Velgrad VEL-BONUS: 0–100, +5 per successful op, −3/month decay
    standing: number;           // Tsingara Mirror Protocol: +5 per Infiltrate success, −2/month decay
  };                            // Patagora's Boom-Bust dial is day-derived (fixed 360 d cycle
                                // starting at cycle day 200, PAT-BONUS) and is deliberately not stored
  economy: {                    // 04: objectives + anti-farm registers
    objectives: ObjectiveSlot[];         // 3 slots: { id, issuedDay, deadlineDay, rerollReadyDay }
    onceFlags: Record<string, boolean>;  // per-region "first time ever" award flags (ECO-T02/T03)
    saturation: { collectedWindow: number[] };
    opLaunches: Record<string, number[]>;   // op type → launch days in the trailing 30 d window
                                            // (ECO-T10 repeat-op surcharge; Extraction is exempt)
    comebackCooldownUntil: number;
    wsiStreak: number;
  };
}

interface RegionState {
  stats: {                      // int32 milli-points each
    influence: number; resistance: number; stability: number; economy: number;
    infrastructure: number; publicConfidence: number; intelligenceActivity: number;
  };
  populationTenthM: number;     // int, 1/10 million units (SIM-T02)
  devTier: 1 | 2 | 3 | 4 | 5;
  resistanceTier: 0 | 1 | 2 | 3;   // Embers/Cell/Movement/Front — stored (hysteresis is path-dependent)
  liberated: boolean;              // canon Liberated flag — stored (path-dependent)
  everDominated: boolean;          // set permanently the first day Influence ≥ 60 (RES-T10) —
                                   // gates Liberated entry; not derivable from current stats
  collapsedEver: boolean;
  activeEventIds: string[];        // Regional Events chips
}
```

Derived region states (Untouched … Controlled, Contested, Defiant, Collapse) are **recomputed** from stats on load; only path-dependent flags (`resistanceTier`, `liberated`, `everDominated`) persist. `stats` and `news` blocks are outside `simHash` but inside the file checksum. Every block declared above lives inside `sim` and therefore inside `simHash` — including `doctrines`, `diplomacy`, `atlasMeters`, `economy.opLaunches`, and the per-region `termsHeld`/`stolen`/`martyrdomWindow`/`uprisingCooldownUntil` fields; no doc-declared persistent state sits outside the fingerprint.

> New Canon: the field-complete schema above; `rngStreams` array order is exactly `[events, elections, resistance, news, operations, spawns, worldgen]`; `meta.contentHash` (warn-only); derived states recomputed on load; `resistanceTier`, `liberated`, and `everDominated` are the only stored derived facts; the `doctrines`, `diplomacy`, and `atlasMeters` blocks and the politics/resistance/economy registers named above join `simHash` with the rest of `sim`.

### 4.2 Serialization discipline

Canonical serialization = `JSON.stringify` with keys in schema declaration order (a hand-rolled ordered serializer, not object-key luck), arrays in canonical index order, all `Int32Array`-backed fields (region stats, groundwork, series) encoded base64 (03 §12). The checksum is `fnv1a32` over the canonical string with `checksum: 0`. Loads verify checksum → zod-parse → migrate → re-verify (META §5.4/§5.5 ladder implemented in `save/recovery.ts`).

### 4.3 Storage and constants (consolidation — META-T08 stays authoritative)

TUNING: **ARCH-T04 — Save & storage constants**

| Constant | Value | Source |
|---|---|---|
| Keys | `veil.meta` · `veil.settings` · `veil.save.auto.a/.b` · `veil.save.slot1..3` | META §5.6 |
| Manual slots / autosave generations | 3 / 2 rotating (3 with Deep Archive) | META-T08/T13 |
| Autosave cadence | every 30 game days + pause + sheet close + exit; ≥10 s debounce | SIM-T01, META-T08 |
| Size budget per slot | ≤ 300 KB | META-T08 |
| Typical size (Day 1400) | 40–120 KB (series dominate) | new estimate |
| formatVersion | 1 at v1.0 launch; frozen in M12 | META-T08 |
| Checksum / simHash | fnv1a32, canonical serialization | §4.2 |
| Int32Array encoding | base64 | 03 §12 |
| Quota shed order | `news.ring` → series decimation to 720 → refuse write + toast | META §5.6 |
| Cipher | uint32 → Crockford base32, 4-4 grouping | META §5.7 |

### 4.4 Migrations

`save/migrations/` holds one pure function per version step: `migrate_v1_v2(raw: unknown): unknown`, chained until current, each unit-tested against a committed fixture save of its source version (`tests/fixtures/saves/v1/*.json`). Rules: migrations never touch `core/`; they may fill defaults, rename fields, and recompute derived flags, never re-run simulation; a future `formatVersion` refuses load with the META §5.4 message and offers meta salvage (rung 5). Every release that bumps `formatVersion` must commit (a) the migration, (b) a fixture of the previous version, (c) a golden-load test asserting the migrated simHash.

- **Trigger:** any load with `formatVersion` < current. **Effect:** chain runs, checksum re-verified, slot re-saved at current version. **UI surface:** silent on success; META-T09 ladder toasts on failure. **Interactions:** determinism (migrated saves must resume tick-exact — G4 in ARCH-T06); Dossier import (same path); meta store (`veil.meta` migrates with the same machinery, one `.prev` generation).

### 4.5 Single instance (multi-tab policy)

Two tabs on the same profile would interleave the `auto.a`/`auto.b` autosave generations, double-credit Legacy Marks, and clobber `veil.meta` — corruption the META-T09 recovery ladder can repair but not prevent, because its cause is a concurrent writer, not a bad blob. The rule: **one writer per profile, ever.**

- **Trigger:** app boot. **Effect:** the app acquires an exclusive **Web Lock** on `veil.profile` (`navigator.locks`); where Web Locks are unavailable, a `BroadcastChannel("veil.instance")` heartbeat is the fallback claim (ARCH-T09). Holding the lock is a precondition for every `veil.*` localStorage write in `save/storage.ts`. A second tab that fails to acquire renders a blocking full-screen state — **"The desk is occupied."** — with a single **TAKE OVER** action: it requests transfer; the first tab hard-stops its scheduler, performs one final save, releases the lock, and itself falls to the occupied screen. `veil.meta` writes are **last-writer-wins under takeover** and `veil.meta` is always re-read on lock acquisition — never trusted from memory across a lock boundary. **UI surface:** the occupied screen; its strings mirrored in `10` §0.6 alongside "The archive refuses the page.". **Interactions:** save system (§4.3 — the write path asserts lock ownership); recovery ladder (META-T09 — this rule removes the concurrent-writer cause the ladder cannot); scheduler (§2.1 — hard-stop precedes the final save); meta store (Legacy Marks credit exactly once because only the lock holder may write `veil.meta`).

TUNING: **ARCH-T09 — Single-instance lock constants**

| Constant | Value |
|---|---|
| Lock | Web Lock `veil.profile`, exclusive |
| Fallback | `BroadcastChannel("veil.instance")` heartbeat every 1000 ms; claim stale after 3 missed beats |
| Takeover grace (old tab: stop sim → final save → release) | ≤ 2000 ms; on timeout the new tab proceeds and the old tab's writes stay refused |
| Occupied-screen strings | "The desk is occupied." · **TAKE OVER** — registered in `10` §0.6 |

> New Canon: the single-instance rule — one Web Lock holder per profile with BroadcastChannel fallback, the TAKE OVER transfer, last-writer-wins `veil.meta` re-read on lock acquisition, and ARCH-T09.

---

## 5. Content pipeline

### 5.1 Authoring model

Designers author **JSON for anything mechanical** and **markdown for anything spoken**. Markdown compiles to JSON at build; the runtime loads JSON only.

| Content kind | Authored as | Compiled by | Runtime schema (zod + TS) |
|---|---|---|---|
| Regions, edges, tags, start events | JSON (`content/src/regions/`) | — | `RegionDef`, `EdgeDef`, `TagDef` |
| Doctrine trees (10) | JSON (`content/src/doctrines/`) | — | `DoctrineNodeDef` |
| Operations (the standard eight) | JSON | — | `OperationDef` (SIM-T20/T21/T22 rows) |
| Events (≈220, 4 catalogs) | JSON | — | `EventDef` |
| News templates (≥204), facts, demonyms, outlets, name pools, org-shadow lexicon | JSON | — | `NewsTemplateDef`, `FactDef` |
| Achievements (66) | JSON | — | `AchievementDef` |
| Politics: families, base support, party grammar, policies, polling houses | JSON | — | `FamilyDef`, `PolicyDef` |
| Archetypes (7), mutators (8), Legacy Ledger, objectives | JSON | — | `ArchetypeDef`, `MutatorDef` |
| Secretary script, tips, Lexicon (14) | markdown + front-matter | `tools/content-build.ts` | `TutorialStepDef`, `TipDef`, `LexiconEntryDef` |
| Audio cue registry (12 AUD tables) | JSON | — | `CueDef` |
| UI tokens (11 TOK tables) | JSON (`content/src/ui/tokens.json`) | `tools/tokens-build.ts` → `tokens.css` + `tokens.ts` | `TokenSetDef` |
| Tuning constants (every `TUNING:` table, mirrored from `16-balancing.md`) | JSON (`content/src/tuning.json`) | — | `TuningDef` (fully typed, no `Record<string, number>` grab-bags) |

> New Canon: the content-kind table above; `tuning.json` is the machine mirror of `16-balancing.md` — a CI check diffs the two and fails on drift once 16 lands.

### 5.2 Schema types (field-for-field with the owning docs)

Illustrative interfaces; zod schemas in `content/schema/` are the enforced source.

```ts
// ——— 02-world-atlas.md ———
interface RegionDef {
  index: number;                     // 1–24 canonical (03 §0)
  code: string;                      // "ARL" … "COR" (02 §0)
  name: string; continent: "Vespria"|"Zarova"|"Khaldera"|"Suvarna"|"Tembala"|"Meridios";
  demonym: string;                   // 09 §3.5
  flavor: string;                    // ≤2 sentences
  layoutBox: { x: [number, number]; y: [number, number] };   // 02 §1.2 art guidance
  start: {                           // TUNING: {CODE}-START, field-for-field
    populationM: number; stability: number; influence: 0; resistance: 0;
    economy: number; infrastructure: number; publicConfidence: number;
    intelligenceActivity: number; developmentTier: 1|2|3|4|5;
    regionalEvents: string[];        // ATLAS-START-EVENTS ids
    government: string; electionCadenceDays: number | null;  // null = succession state (07 §8)
    firstElectionDay: number | null;
  };
  bonus: { id: string; name: string; trigger: PredicateExpr | "always";
           effects: EffectAtom[]; uiBadge: string };          // {CODE}-BONUS
  tags: string[];                    // ATLAS-TAGS vocabulary (20)
  notables: { role: "leader"|"journalist"|"judge"|"spymaster"|"wildcard"|string;
              name: string; line: string }[];                 // 3 per region, 72 total
  storyline: { name: string; stages: { label: string; body: string;
              effects: EffectAtom[]; options?: ChoiceDef[] }[] };
}
interface EdgeDef { a: string; b: string; type: "land"|"sea"|"air";
                    chokepoint?: "Maylaru Straits"|"Qassara Canal"|"Kestrel Air Hub"; }

// ——— upgrades/*.md ———
interface DoctrineNodeDef {
  id: string;                        // "MED-A1"
  tree: "Media"|"Economy"|"Technology"|"Intelligence"|"Infrastructure"
       |"Diplomacy"|"Security"|"Administration"|"Research"|"Culture";
  name: string; slug: string; branch: string; tier: 1|2|3|4|5; costIP: number;
  prereqs: { anyOf?: string[]; allOf?: string[] };   // node ids; cross-tree edges legal, never satisfy tier gates
  writes: ModifierWrite[];           // exact registry writes (03 §3.3 keys only)
  rider?: { condition: PredicateExpr; writes: ModifierWrite[] };  // conditional doctrine rider (economy.md rule)
  tradeoffs: ModifierWrite[];
  backlash?: "Media"|"Culture";      // Backlash tag (media.md)
  clandestine?: boolean;
  synergyTags: string[]; hiddenSynergyId?: string;
  flavor: string;
}
interface ModifierWrite { key: string; op: "ADD"|"MULT"|"CLAMP_MIN"|"CLAMP_MAX";
  value: number; scope: "global"|`region:${number}`|`continent:${string}`|`opType:${string}`;
  durationDays: number | "PERMANENT"; stackRule?: "REFRESH"|"STACK"; }

// ——— 08-events-*.md ———
interface EventDef {
  id: string;                        // "EVT-PE-07"
  name: string; category: string; tags: string[];             // PE-T03 vocabulary
  class: "common"|"uncommon"|"rare"|"unique";                 // PE-T01
  scope: "region"|"regionPair"|"continent"|"global";
  popup: "info"|"choice"; valence: "+"|"-"|"±";
  eligibility: PredicateExpr;
  weightMults: { condition: PredicateExpr; mult: number }[];
  targetRule?: "uniform" | { script: string };                // default uniform among eligible (08 §1.2)
  headline: string;                  // fixed T0 string, transported verbatim by 09
  body: string;                      // ≤3 sentences
  choices?: ChoiceDef[];             // Option A first, always 0 IP / 0 Operatives (PE-T02)
  effects?: EffectAtom[];            // info events
  secondBeat?: { id: string; delayDays: number | [number, number];
                 condition?: PredicateExpr };                 // cancels if false on due day
  managed?: PredicateExpr;           // crisis events → crisisManaged Windfall (ECO-T03)
  flashpoint?: boolean;
}
interface ChoiceDef { label: string; costIP: number; occupiesOperative?: boolean;
  effects: EffectAtom[]; hidden?: { p: number; effects: EffectAtom[] }[]; }

// ——— 09-news-feed.md ———
interface NewsTemplateDef {
  id: string;                        // "NF-EXP-07"
  family: string; category: string; tier: "T0"|"T1"|"T2"|"T3";
  variants: { r0?: string[]; r1?: string[]; r2?: string[] };  // register fallback R2→R1→R0 (NEWS-T03)
  slots: string[];                   // declared slot names for lint (§3.1 slot table)
  cooldownDays?: number;             // ambient gating
  tappable?: boolean; leadType?: string;
}
interface FactDef { factKeyPattern: string; tier: "T0"|"T1"; priority: number; family: string; }

// ——— 13-meta.md ———
interface AchievementDef {
  id: string;                        // "ACH-01" … "ACH-66"
  name: string; tier: "Bronze"|"Silver"|"Gold"; marks: 2|5|10; hidden: boolean;
  condition: PredicateExpr;          // over run.*, life.*, sim flags, verdict enum
  flavor: string;                    // ≤1 sentence, 09 tone rules
}
```

**The two content DSLs.** Conditions and effects are data, interpreted by pure functions in `core/`:

```ts
type PredicateExpr =
  | ["all", ...PredicateExpr[]] | ["any", ...PredicateExpr[]] | ["not", PredicateExpr]
  | [">="|">"|"<="|"<"|"=="|"!=", RefExpr, number | string | boolean]
  | ["flag", string]                              // "meridianFormed", "aletheiaFormed", …
  | ["state", RegionRef, DerivedState]            // region in a canon §3.2 state
  | ["tag", RegionRef, string];                   // region carries an ATLAS tag
type RefExpr = string;   // "global.exposure" | "region.stability" | "run.ops.launched.total" | …

type EffectAtom =
  | { kind: "stat"; region: RegionRef; stat: string; delta: number }       // one-time, points
  | { kind: "modifier"; write: ModifierWrite; region?: RegionRef }
  | { kind: "exposure"; amount: number; attributedRegion?: RegionRef }     // eventGain (03 §6.1)
  | { kind: "ip"; amount: number }                                         // 04 §1.1 pipeline
  | { kind: "windfall"; region: RegionRef; source: string }
  | { kind: "flashpoint"; region: RegionRef; source: "tier-up"|"expose"|"crisis"|"botch" }
  | { kind: "scheduleBeat"; beatId: string; delayDays: number | [number, number] }
  | { kind: "subRoll"; p: number; then: EffectAtom[]; else?: EffectAtom[] } // draws on `events` stream
  | { kind: "script"; name: string; args?: Record<string, number | string> };
```

The `script` escape hatch names a handler in a closed registry (`core/scripts.ts`) for the few bespoke effects content cannot express (e.g., `moveElection`, `lockChokepointOpen`, Old Grudges' Day-1 seeding). Content lint fails on any unregistered script name.

> New Canon: the PredicateExpr and EffectAtom DSLs; the closed `script` registry; `RegionRef` = `"target" | "self" | <region code>`.

### 5.3 Validation and hot-reload

- **Trigger:** app boot (dev and prod) and, in dev, any change under `content/src/**`. **Effect:** the ContentDB zod-parses every file, cross-links references (ids resolve, prereq edges exist), computes `contentHash`, and freezes. In dev, Vite HMR (via `import.meta.glob` with `{ eager: false }` accept handlers) re-validates after a 250 ms debounce and hot-swaps the ContentDB **without touching sim state** — a mid-run swap marks the session `dirty` (dev flag; golden hashes never claimed on dirty sessions). A failed parse keeps the last-good pack and raises a dev toast naming the file, path, and zod issue; content errors can never crash a running game. **UI surface:** dev toast + The Back Office overlay (§8.5) content tab. **Interactions:** determinism (contentHash in saves, §4.1); events/doctrines/news (all consume the swapped DB on their next read); content lint (§8.3 runs the same schemas headless).

TUNING: **ARCH-T05 — Content pipeline constants**

| Constant | Value |
|---|---|
| Boot validation budget (full pack, reference laptop) | ≤ 150 ms |
| Hot-reload debounce | 250 ms |
| Invalid content policy | keep last-good, toast, never crash |
| contentHash | fnv1a32 over canonical concatenation of all content JSON |
| Pack size (gz, v1.0 target) | ≤ 600 KB |
| Catalog sizes enforced by lint | 24 regions · 8 Operations · 10 Doctrine trees · ≈220 events · ≥204 news templates · 66 achievements · 7 archetypes · 8 mutators |

---

## 6. Render architecture (the map)

### 6.1 Layer stack

One PixiJS `Application` on the L0 canvas (10 §0.1). Six layers, bottom to top — the exact set:

| Layer | Contents | Update source |
|---|---|---|
| `geography` | terrain silhouette, water bodies (Boreal Reach … Austral Ocean), route lines, chokepoint glyphs (Maylaru Straits, Qassara Canal, Kestrel Air Hub) | static after load; chokepoint gate state via `diff` |
| `fills` | 24 region meshes tinted per canon §5.6 hexes; Contested amber blend; Collapse desaturation + crack texture | `RegionStateChanged` → 800 ms ease-in-out tween |
| `rims` | Controlled gold rim `#c9a227` (RimShine shader), Foothold edge glow, Groundwork dashed ring | `RegionStateChanged`, `GroundworkChanged` |
| `fx` | SpreadArc, ChainBreak, election glints, border glow — all pooled sprites | bus events; caps in ARCH-T08 |
| `bubbles` | Windfall gold bubbles (idle breathe + last-3-day fade pulse), Flashpoint red pulses (the only pulsing elements, canon §5.6), stack badges, escalation clocks on hover | `WindfallSpawned/…`, `FlashpointSpawned/…` |
| `labels` | region names + state badges, BitmapText, zoom-decluttered | snapshot per frame |

**Geometry pipeline:** the artist draws one SVG per region against the 02 §1.2 layout boxes; `tools/geometry-build.ts` triangulates to indexed meshes + simplified hit polygons, packaged as one binary blob. Picking is point-in-polygon on the hit polygons (24 regions — brute force is fine), bubbles/pulses picked first by sprite bounds.

- **Trigger:** bus events + per-frame snapshot read. **Effect:** exact tint/tween per canon §5.6; renderer holds zero authoritative state. **UI surface:** the map is the home screen (10 §0.1). **Interactions:** VeilDim under L2 sheets is a CSS filter on the canvas element, not a Pixi filter (keeps GPU cost fixed); scheduler (interpolates tweens across ticks at 4×); accessibility (Reinked palette + pattern overlays swap tint tables, 11 §6.2).

TUNING: **ARCH-T08 — FX & render caps**

| Constant | Value |
|---|---|
| Live FX display objects | ≤ 300 (pooled; overflow drops cosmetic-class FX first) |
| Pixi filters active | ≤ 2 (RimShine, crack overlay); map dim/blur under sheets is CSS on the canvas element |
| Draw calls per frame (target) | ≤ 60 |
| Label declutter threshold | hide labels < 9 px rendered height |
| Map texture atlases | ≤ 8 × 2048×2048 |
| Tween budget per tick at 4× | coalesce recolors: 1 tween per region per tick max |

> New Canon: the six-layer stack, SVG→mesh geometry pipeline, point-in-polygon picking, CSS-filter VeilDim, and ARCH-T08 caps.

### 6.2 UI (React) and tokens

`ui/` implements S-01…S-14 with the `10` layer model: L1 HUD, L2 sheets/panels (one open at a time), L3 popups (UI-T02 queue), L4 toasts/flyups/Secretary bubble. Components consume tokens from `src/ui/tokens.ts` / `tokens.css`, both generated by `tools/tokens-build.ts` from `content/src/ui/tokens.json` — the single source `11` §0 requires. No component hard-codes a color (lint greps for hex literals outside the tokens module). Transitions implement the `10` §0.4 registry with timings from `11`; reduced-motion variants switch via a root data attribute.

> New Canon: the tokens.json → tokens.css + tokens.ts build step; hex-literal lint outside the token module.

---

## 7. Audio module

`audio/AudioDirector.ts` fulfils `12`'s contract: subscribes to the bus, maps interactions/events to cue IDs (`class.domain.name`), owns the Conductor bar clock (80 BPM, 3.000 s bars, `AudioContext.currentTime`), the bus graph (music/ambient/alerts/ui), ducking classes, and voice stealing. Howler integration: stems load as Web Audio buffers (sample-locked loops per 12 §7.4); SFX/stingers load from sprite maps. All audio lazy-loads after the first user gesture (which also unlocks Web Audio); the Title screen is silent until then by design (12 §1.2). Variant rotation uses UI-local counters — never a sim stream.

- **Trigger:** bus events + player input. **Effect:** cue playback per 12's AUD tables (loaded from `content/src/audio/cues.json`); zero writes to game state. **UI surface:** S-12 sliders route to buses. **Interactions:** Exposure phases (layer matrix), 11's interaction-cue map, scheduler (music tempo ignores game speed).

---

## 8. Performance budget & testing

### 8.1 Budgets

TUNING: **ARCH-T01 — Frame & tick budget (reference hardware: 2018 mid-range laptop, integrated GPU)**

| Metric | Budget |
|---|---|
| Frame rate | 60 fps sustained on S-04 with 12 active FX |
| Frame budget | 16.6 ms: Pixi ≤ 6 ms · React ≤ 2 ms · audio ≤ 0.5 ms · headroom ≥ 8 ms |
| Sim tick, typical | ≤ 0.5 ms |
| Sim tick, worst case (Day 1400, 200 modifiers, 10 ops, weekly + monthly gate) | ≤ 4.0 ms — holds 4× (250 ms cadence) with 62× headroom |
| Bus flush + snapshot build per tick | ≤ 1.0 ms |
| Per-tick allocation in steps 5–8 | 0 bytes (double-buffered Int32Arrays, pooled diff records) |
| Input → visual acknowledgment | ≤ 100 ms |
| Cold boot to Title (cached) | ≤ 2.5 s |

TUNING: **ARCH-T07 — Memory & asset budget**

| Constant | Value |
|---|---|
| JS heap steady-state | ≤ 192 MB (dev warning at 160) |
| GPU texture memory | ≤ 96 MB |
| Decoded audio buffers | ≤ 64 MB (Reckoning-only layers decode on The Pattern Phase ratchet) |
| Initial JS bundle (gz, incl. Pixi + React + Howler) | ≤ 900 KB |
| Content pack (gz) | ≤ 600 KB |
| First-load transfer, no audio (gz) | ≤ 2.0 MB |
| Compressed audio assets total | ≤ 18 MB, lazy after first gesture |
| Graph ring buffers | 1,600 entries × 6 series, int32 (03 §12) |
| localStorage footprint (all `veil.*`) | ≤ 4.5 MB |

- **Trigger:** CI perf smoke (headless tick benchmark) + manual profiling gates at M9/M12. **Effect:** budgets above; a PR that regresses the tick benchmark >20% fails CI. **UI surface:** The Back Office overlay shows live frame/tick timings. **Interactions:** scheduler batching (ARCH-T02), FX caps (ARCH-T08), save size (ARCH-T04).

### 8.2 Determinism tests (vitest, headless Node)

TUNING: **ARCH-T06 — Determinism CI matrix**

| Test | Procedure | Pass condition |
|---|---|---|
| G1 Golden run | seed `fnv1a32("VEIL-GOLDEN-01")`, Standard, The Syndicate, start region Solmara, scripted command fixture (`tests/fixtures/commands/golden-01.json`), 1,400 days | final `simHash` equals the committed constant |
| G2 Save/load invariance | 400 scripted days continuous vs. save+reload every 13 days (03 §2.3a) | equal `simHash` |
| G3 Speed invariance | same run stepped at 1× and 4× through the real scheduler with a mocked clock (03 §2.3b) | equal `simHash` |
| G4 Migration corpus | every fixture save v1..N−1 → migrate → load → run 30 days | checksums verify; `simHash` after 30 days equals per-fixture constant |
| G5 Worked examples | 03 §11.1 (Day 14) and §11.2 (Day 812) dawn states injected | every written value matches to the milli-point |
| G6 Stream isolation | run 200 days with the `news` stream replaced by a poisoned stub | `simHash` unchanged (news never feeds back into state) |
| G7 Persistent-field manifest | a committed manifest (`tests/fixtures/persistent-fields.json`) lists every path-dependent field the owning docs declare as save state (`everDominated`, `termsHeld`, stolen memory, Accords + drift anchors + corridors, armed synergies, atlas meters, Martyrdom windows, uprising cooldowns, `opLaunches`, …); the content lint (§8.3) diffs it against `save/schema.ts` | any doc-declared persistent flag absent from the SimState schema fails the build |
| Golden refresh rule | any PR changing a `TUNING:` value or tick code | must update golden constants in the same PR, alongside `16-balancing.md` |

### 8.3 Unit and content tests

- **Sim unit tests, one file per formula family:** `influence.test.ts` (SIM-T04/T05), `resistance.test.ts` (T07/T08), `stability.test.ts` (T09), `economy.test.ts` (T10/T11), `publicConfidence.test.ts` (T12), `intel.test.ts` (T13), `cohesion.test.ts` (T14), `wsi.test.ts` (T15), `exposure.test.ts` (T16 incl. ratchets and the −0.5 floor), `aggregates.test.ts` (T17), `spread.test.ts` (T18/T19 incl. chokepoint gates and archetype overrides), `operations.test.ts` (T20–T22 incl. crit/botch bands), `modifiers.test.ts` (ADD→MULT→CLAMP, scope inheritance, REFRESH), `windfalls.test.ts` (T24 + ECO pipeline order), `flashpoints.test.ts` (T25), `elections.test.ts` (07 math), `verdicts.test.ts` (12a–f ordering, incl. defeat-beats-victory same-day).
- **Content lint (`tests/content/lint.test.ts`)** — the cross-doc consistency contract, in code: every `EventDef` references existing region codes, ATLAS tags, registry keys, and stat names; every effect's registry key exists in the 03 §3.3 registry (as extended by 04/06/09/upgrades); every doctrine prereq id exists and tier gates are satisfiable; per-tree cost totals sit in the canon 420–480 IP envelope and node costs in their canon §6 tier bands; every achievement condition references defined stat keys; every news template's declared slots appear in its variants and worst-case renders fit 92 chars (NEWS §3.4); demonyms cover all 24 regions; edges are symmetric and every chokepoint tag names a real host; POL base-support rows sum to 100; every cue ID referenced by `11`'s interaction map exists in the cue registry; every `script` effect names a registered handler; exposé-tagged events stay inside the canon +1..+5 band; and every field in the persistent-state manifest (G7, ARCH-T06) resolves to a declared field in `save/schema.ts` — a design doc adding save state without a schema field is a lint failure, not a runtime surprise.
- **Save tests:** schema round-trip, checksum tamper detection, recovery ladder rungs 1–5, quota-shed order.
- **UI:** component tests for state recipes (locked/disabled/cooldown); one Playwright smoke (boot → new game → 30 days at 4× → save → reload) from M9.

> New Canon: the test file taxonomy above; content lint is a merge-blocking CI job from M2 onward.

### 8.4 Static enforcement

ESLint config: `no-restricted-globals` (`Math.random`, `Date`, `performance`) in `core/**` and `content/**`; dependency-cruiser for §1.1's law; a grep lint for raw hex colors outside `tokens.*`; TypeScript `strict` everywhere, `noUncheckedIndexedAccess` on.

### 8.5 The Back Office (dev overlay)

**Trigger:** `~` in dev builds only. **Effect:** panels for tick timings, bus tail, stream draw counters, modifier table, content reload log, `warpTo(day)` (runs real ticks — never extrapolates), `grantIP(n)`, `forceEvent(id)` — every cheat marks the session `dirty`. Stripped from production bundles. **UI surface:** its own DOM root above L4. **Interactions:** scheduler, ContentDB, determinism (dirty flag voids golden claims).

> New Canon: The Back Office overlay, its dirty-flag rule, and its exclusion from production builds.

---

## 9. Folder tree

```
veil/
├─ index.html · vite.config.ts · package.json · tsconfig.json · .eslintrc.cjs
├─ src/
│  ├─ core/
│  │  ├─ rng.ts               # mulberry32, fnv1a32, 7 streams (SIM-T03)
│  │  ├─ fixed.ts             # milli-point quantize/clamp (SIM-T02)
│  │  ├─ calendar.ts          # Veld, Corun, Maris, Avel, Junos, Serot, Helion,
│  │  │                       # Aster, Ombre, Novem, Frost, Ender; gates (SIM-T01)
│  │  ├─ modifiers.ts         # stack + per-(key,scope) caches (03 §3)
│  │  ├─ predicates.ts        # PredicateExpr interpreter
│  │  ├─ effects.ts           # EffectAtom applier
│  │  ├─ scripts.ts           # closed script registry
│  │  ├─ commands.ts          # SimCommand validation + apply
│  │  ├─ statsRecorder.ts     # 13 §2 run stats + series
│  │  ├─ achievements.ts      # step-13 earn evaluation
│  │  ├─ newsgen/             # 09 grammar, registers, playlist
│  │  ├─ tick/
│  │  │  ├─ pipeline.ts       # steps 1–13, normative order
│  │  │  ├─ spread.ts         # §5 graph, Groundwork, archetype overrides
│  │  │  ├─ regionStats.ts    # §4.1–4.7
│  │  │  ├─ globals.ts        # Exposure, Cohesion, WSI, Reach/Grip/Heat
│  │  │  ├─ operations.ts     # §7 lifecycle + resolution
│  │  │  ├─ resistance.ts     # SIM-T08 + 06 organism
│  │  │  ├─ elections.ts      # 07 state machine + the Count
│  │  │  ├─ events.ts         # 08 selection, beats, lockouts
│  │  │  ├─ spawns.ts         # Windfalls + Flashpoints (§9)
│  │  │  └─ verdicts.ts       # steps 12a–f
│  │  ├─ emit.ts              # diff queue → bus records
│  │  └─ types.ts
│  ├─ content/
│  │  ├─ schema/              # zod: region.ts doctrine.ts event.ts news.ts achievement.ts …
│  │  ├─ db.ts                # ContentDB load, cross-link, hot-swap
│  │  └─ src/
│  │     ├─ regions/          # arl nor sol kes vel ost tir dra qas mek ash awr
│  │     │                    # cha tsi may oka kwa mba zer son aus mar pat cor .json
│  │     │  └─ edges.json · tags.json · start-events.json
│  │     ├─ doctrines/        # media economy technology intelligence infrastructure
│  │     │                    # diplomacy security administration research culture .json
│  │     ├─ operations.json
│  │     ├─ events/           # political-economic · resistance-security ·
│  │     │                    # tech-media-culture · world-storylines .json
│  │     ├─ news/             # templates.json facts.json demonyms.json outlets.json
│  │     │                    # name-pools.json org-lexicon.json
│  │     ├─ politics/         # families.json base-support.json party-grammar.json
│  │     │                    # policies.json polling-houses.json
│  │     ├─ achievements.json · archetypes.json · mutators.json
│  │     ├─ objectives.json · legacy-ledger.json
│  │     ├─ tutorial/         # secretary.md tips.md lexicon.md (compiled at build)
│  │     ├─ audio/cues.json
│  │     ├─ ui/tokens.json
│  │     └─ tuning.json       # 16-balancing mirror
│  ├─ app/
│  │  ├─ store.ts · bus.ts · scheduler.ts · commands.ts · selectors.ts
│  │  ├─ session.ts           # new game, hydrate, Weekly Cipher clock read, end-of-run
│  │  └─ metaStore.ts         # veil.meta bridge (lifetime stats, seals, Marks)
│  ├─ render/map/
│  │  ├─ MapStage.ts · camera.ts · picking.ts
│  │  └─ layers/              # geography.ts fills.ts rims.ts fx.ts bubbles.ts labels.ts
│  ├─ ui/
│  │  ├─ tokens.ts · tokens.css        # generated — do not edit
│  │  ├─ hud/                 # Ticker, DateSpeed, IpChip, ExposureChip, CenterPill,
│  │  │                       # OrgButton, WorldButton, ObjectivesTray
│  │  ├─ sheets/              # OrgSheet(S-05) WorldSheet(S-06) NewsArchive(S-08)
│  │  │                       # Achievements(S-10) Statistics(S-11) Settings(S-12)
│  │  │                       # Lexicon(S-14, registered by 14)
│  │  ├─ panels/RegionPanel/  # S-07, zones Z0–Z6
│  │  ├─ popups/              # S-09: InfoPopup ChoicePopup ElectionReport DossierTabs
│  │  ├─ pregame/             # Title(S-01) OrgCreation(S-02) RegionSelect(S-03)
│  │  ├─ report/              # S-13, three pages, Tenure Chart
│  │  ├─ tutorial/            # SecretaryBubble, Lantern, MorningBrief (14)
│  │  └─ components/          # chips, seals, sparklines, graphs, toasts (11 library)
│  ├─ audio/                  # AudioDirector.ts conductor.ts buses.ts cues.ts
│  ├─ save/                   # schema.ts serialize.ts checksum.ts cipher.ts storage.ts
│  │                          # dossier.ts recovery.ts migrations/
│  └─ main.tsx
├─ tools/                     # content-build.ts tokens-build.ts geometry-build.ts golden.ts
├─ assets/                    # SVG sources, audio masters (not bundled raw)
└─ tests/
   ├─ sim/ · content/ · save/ · golden/ · ui/
   └─ fixtures/               # saves/v1/ commands/golden-01.json worked-examples/
```

> New Canon: the tree above; `tokens.ts`/`tokens.css` are build artifacts committed with a "generated" header.

---

## 10. Implementation roadmap — 12 milestones to v1.0

Rules: each milestone ends with CI green, budgets holding, and its exit criteria demonstrably true. A **playable loop exists at the end of M4**. "Consumes" names the design docs a milestone implements; later milestones never rewrite earlier systems, only extend through the modifier stack and content DSLs.

| # | Milestone | Scope | Exit criteria | Consumes |
|---|---|---|---|---|
| M1 | **Bedrock** | repo scaffold (Vite + TS strict + vitest + ESLint + dependency-cruiser); `core/rng`, `fixed`, `calendar`; modifier stack + caches; tick pipeline skeleton (steps 1, 2, 13); bus + snapshot stubs; simHash | headless 1,000-tick run in Node; simHash stable across 100 repeats; dependency law enforced in CI | 00 §6; 03 §1–3 |
| M2 | **Cartography** | content pipeline v1 (zod schemas: regions, edges, tags, tuning; ContentDB; hot-reload; content lint job); spread graph + Groundwork; region stat updates §4.1–4.7; Reach/Grip/Heat | G5 Day-14 worked example passes to the milli-point; lint blocks a deliberately broken region file; 24 regions load with atlas Day-1 stats | 02; 03 §4–6.4; 09 demonyms (data only) |
| M3 | **The Living Map** | Pixi MapStage + six layers (geography, fills, rims, fx, bubbles, labels); geometry build from SVG; picking; scheduler with speeds; HUD skeleton (ticker strip, date/speed, IP chip, Exposure chip, ORG/WORLD buttons); tokens build; Region panel v0 (stats readout) | watch Influence spread from Solmara in real time at 1×/2×/4×; state recolors animate 800 ms; 60 fps on reference hardware; G3 speed invariance passes | 10 §0–1, S-04/S-07; 11 tokens; canon §5.6 |
| M4 | **The Quiet Loop** *(playable)* | IP pipeline + direct awards; Windfalls + Flashpoints (spawn, collect, escalate); all 8 Operations + Operatives pool; Doctrines purchase UI with 2 real trees (Media, Economy) + placeholder-costed rest; Exposure with phases, The Meridian Files and Commission Aletheia ratchets; Cohesion; victory/defeat 12a–e; Org/World sheets v1; info-event popups v0; autosave v1 + Continue; Org Creation v1 (name, difficulty, start region) | a tester starts a run and reaches any canon verdict unaided; golden run G1 v0 recorded; G2 save/load invariance passes; tick worst-case ≤ 4 ms | 04; 03 §6–9, §10; 13 §5 (envelope); 10 S-01/02/03 minimal |
| M5 | **The Opposition** | full 06 organism: Embers ladder, postures, weekly actions (Protest, Exposé, Sabotage, Reclaim family), leaders, detection + telegraph disclosure ladder, Martyrdom, Concord, Uprising, Liberated + ChainBreak; hydra + counterplay; Brutal targeting | scripted scenario tests: a Front forms, publishes an exposé, and Liberates a neglected region; Counter-Sweep/Leverage Dossier counterplay verified; G1 rerecorded | 06; 08-events-resistance-security (hooks only) |
| M6 | **The Ballot** | full 07: Docket/Stump/Count/Settling state machine, six families, party naming, polls + houses, vote/turnout math, policies, riders, succession/coups, stolen-ballot backfire; Election Levers end-to-end; election report popup | Tirvala's Day-60-window election resolves on schedule with correct payload modifiers; ACH-42-style margin cases reproducible; `elections` stream draw sites match POL-T11 exactly | 07; 10 §9 (report popup) |
| M7 | **The Catalog** | all four 08 event files (~220 events) as content; choice popups, dossier tabs, PE-T02 timeouts, second beats, courtesy lockout, crisisManaged Windfalls; storyline beats incl. atlas storylines; remaining 8 doctrine trees as content | content lint extended to full cross-doc checks passes on the complete catalog; event cadence and K_chaos verified statistically over 10k simulated days | 08 (×4); upgrades (×10); 02 storylines |
| M8 | **The Wire** | full 09: item model, tiers, registers + severity promotion, grammar/slots/agreement, fact catalog, murmurs, lead stories, ticker playlist + News archive screen; org-shadow lexicon; outlets, name pools | 200-day run produces a readable archive with zero lint violations (92-char, slot agreement); register freeze verified across a phase ratchet; `news` stream isolation test G6 green | 09; 10 S-08 |
| M9 | **The Dossier** | full 10/11 pass: all screens to spec (Data-tab graphs, Statistics, Achievements shell, Settings incl. assists, Registrar + emblem picker), Transition Name Registry with 11 timings, tooltips/hover cards, popup queue, keyboard map, colorblind Reinked + reduced motion + screen-reader policies; Playwright smoke | every S-01…S-14 surface matches its wireframe states (empty/loading/locked/error); 2-tap reachability audit passes; 60 fps holds with sheets open | 10; 11 |
| M10 | **The Score** | full 12: "The Quiet Work" adaptive suite, Conductor, layer matrix, all stingers/SFX per cue registry, ducking, voice budget, settings buses, lazy loading | phase ratchet fires `stg.phase.pattern` bar-locked; audio never desyncs stems after 2 h; decoded-buffer budget holds; mute-all runs bit-identical sim (G-series unaffected) | 12 |
| M11 | **The Filing System** | full 13 + 14: 66 achievements, run/lifetime statistics, S-13 report (verdict, Tenure Chart, highlights, Legacy conversion), archetypes 2–7 with variant victories (step 12f), mutators, Weekly Cipher, Legacy Ledger; save polish: Dossier export/import (file + clipboard), recovery ladder, migration harness + first fixture corpus; The Secretary, TUT-01…14, tips, Lexicon, Morning Brief | new-profile FTUE run passes gating table META-T14; all 7 archetypes winnable in scripted sims; import of a tampered save fails checksum loudly; tutorial completable keyboard-only | 13; 14; 03 §5.4 archetype hooks |
| M12 | **Cold Press v1.0** | `16-balancing.md` consolidation + tuning.json parity check; difficulty tuning batch sims (win-rate and run-length targets per canon §6); performance audit vs ARCH-T01/T07/T08; golden hash freeze; formatVersion frozen at 1; browser matrix QA (Chromium/Firefox/WebKit, landscape mobile floor 640×360); offline/PWA packaging; store page assets | Standard median run 900–1,400 days earning 1,200–2,000 IP over 50 scripted-persona sims; zero P0/P1 bugs for 2 weeks; all ARCH budgets green on reference hardware; ship | 16; everything |

> New Canon: the milestone names and ordering M1–M12; the M4 playable-loop gate; the rule that later milestones extend only through the modifier stack and content DSLs.

---

## Appendix A — TUNING table index

ARCH-T01 Frame & tick budget · ARCH-T02 Scheduler & batching constants · ARCH-T04 Save & storage constants · ARCH-T05 Content pipeline constants · ARCH-T06 Determinism CI matrix · ARCH-T07 Memory & asset budget · ARCH-T08 FX & render caps · ARCH-T09 Single-instance lock constants

## Appendix B — New Canon declared by this document

1. The seven-package module map (`core`, `content`, `app`, `render`, `ui`, `audio`, `save`) and the inward-only dependency law, CI-enforced; lint bans on `Math.random`/`Date`/`performance.now` in `core/**` and `content/**`.
2. Custody rulings: stats recorder, achievement evaluation, and the news generator live in `core/`; the Weekly Cipher wall-clock read lives in `app/session.ts`.
3. The 59-message typed event bus catalog; synchronous, in-order, lossless, flushed once per tick at step 13; closed by policy.
4. The ViewSnapshot contract (bus for change, snapshot for truth) and one-React-commit-per-frame coalescing.
5. The SimCommand/AppCommand split and the inter-tick synchronous command application rule.
6. `simHash = fnv1a32(canonicalSerialize(save.sim))` as the single state fingerprint.
7. The field-complete save schema (§4.1); `rngStreams` order `[events, elections, resistance, news, operations, spawns, worldgen]`; `meta.contentHash` (warn-only); derived region states recomputed on load with only `resistanceTier`, `liberated`, and `everDominated` stored; the path-dependent state blocks (`doctrines`, `diplomacy`, `atlasMeters`, the per-region politics/resistance registers, `economy.opLaunches`) inside `simHash`; the persistent-field manifest and its G7 lint; the ordered canonical serializer with base64 Int32Arrays.
8. The migration regime: pure per-version functions, committed fixture corpus, golden-load assertions, and the three-artifact rule for any `formatVersion` bump.
9. The PredicateExpr and EffectAtom content DSLs; the closed `script` handler registry; `RegionRef` vocabulary.
10. The content pack layout (§5.1/§9), `tuning.json` as the machine mirror of `16-balancing.md` with a CI parity check, markdown-to-JSON compilation for spoken text, zod validation at boot, 250 ms-debounced hot-reload with keep-last-good policy, and the dev `dirty` flag.
11. The six map render layers (geography, fills, rims, fx, bubbles, labels), the SVG→triangulated-mesh geometry pipeline, point-in-polygon picking, and CSS-filter VeilDim.
12. The tokens build pipeline (`tokens.json` → generated `tokens.css` + `tokens.ts`) and the hex-literal lint.
13. Audio lazy-load after first gesture with Web Audio buffer stems; phase-gated decoding of Reckoning layers.
14. The performance, memory, FX, and bundle budgets (ARCH-T01/T07/T08) and the 20%-regression CI gate on the tick benchmark.
15. The determinism CI matrix (ARCH-T06), golden seed `fnv1a32("VEIL-GOLDEN-01")`, the 1,400-day golden run, the poisoned-`news`-stream isolation test, and the golden-refresh rule tying tuning changes to hash updates.
16. The test file taxonomy and the merge-blocking content lint from M2.
17. The Back Office dev overlay, its session-dirty rule, and its exclusion from production builds.
18. Milestones M1 Bedrock … M12 Cold Press v1.0, with the M4 playable-loop gate and the extend-only-through-content rule.
19. The single-instance rule (§4.5): one Web Lock holder on `veil.profile` per profile with BroadcastChannel heartbeat fallback, the TAKE OVER transfer, last-writer-wins `veil.meta` re-read on lock acquisition, and ARCH-T09.
