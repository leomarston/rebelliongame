# VEIL — 13 Meta Systems

> Owns: the achievement catalog (66 seals), all run and lifetime statistics, the end-of-game report content, the full difficulty modifier matrix and assist policy, save/load and the on-disk format, and every replayability system — the archetype rider matrix and variant victories, mutators, the Weekly Cipher, the Legacy Ledger, and first-run gating.
> Consumes: canon `00-canon.md` (§5.2 archetype chain, §5.3 difficulty, §5.4 victory/defeat); `03-simulation.md` (SIM-T01 autosave cadence, SIM-T03 RNG streams, SIM-T23 difficulty constants, §2.3 save invariance); `04-influence-economy.md` (ECO-T13, anti-farm register §8.3); `06-resistance.md` (RES-T13); `07-politics-elections.md` (POL-T08b Directorate rider values); `08-events-resistance-security.md` (RSEV-T03); `10-ui-screens.md` (S-10/S-11/S-12/S-13 surface contracts, UI-T11 save system, UI-T12 Legacy conversion, six statistics categories).
> Feeds: `15-architecture.md` (save schema, meta store), `16-balancing.md` (all `TUNING:` tables herein).

The run ends. The organization is judged, filed, and — if the Director was careful — never named. This document is the filing system.

---

## 0. Conventions and contracts

- **Region-state shorthand:** `Foothold+` = Influence ≥ 1; `Entrenched+` = Influence ≥ 25; `Dominated+` = Influence ≥ 60 (Dominated or Controlled); `Controlled` = Influence ≥ 90 AND Resistance < 10 (canon §3.2).
- **Verdict enum** (exact strings, used by achievements, statistics, and the report):
  - Victories: `SILENT_HEGEMONY`, `MANDATE_OF_SILENCE`, plus the seven variant verdicts of META-T10: `GOLDEN_LEDGER`, `VERTICAL_MONOPOLY`, `LONG_GAME`, `UNBROKEN_RITE`, `SIGNAL_SATURATION`, `HUNDRED_YEAR_TABLE`, `ONE_VOICE`.
  - Defeats: `RECKONING_COMPLETES`, `ERADICATION`, `WORLD_COLLAPSE`, `RESIGNATION` (per UI-T11 ABANDON RUN).
- **Evaluation timing:** every condition in this document is tested against the day's **final state at tick step 13 (EMIT)** — never mid-pipeline — plus two extra evaluation points: Org Creation (name/emblem conditions) and the S-13 report (verdict conditions). "Simultaneously" always means "in one step-13 snapshot".
- **Two stores:** run-scoped data lives inside the save (travels with export/import); lifetime data lives in the meta store (`veil.meta`, §5.6) and never travels inside a save.

> New Canon: The verdict enum above; achievement/statistic evaluation occurs only at tick step 13, Org Creation, and the S-13 report; run data lives in the save, lifetime data in `veil.meta`.

---

## 1. Achievements

### 1.1 System spec

- **Trigger:** conditions in META-T02 evaluated per §0 timing. Each seal earns **once per profile, ever** (lifetime flags in `veil.meta`).
- **Effect:** seal flips to earned; its Legacy Marks reward (META-T01) is credited to the meta store **immediately at the earn moment** (not deferred to the report). Multiple earns in one day queue their toasts through the UI-T02 popup queue.
- **UI surface:** S-10 Achievements (10 §11): seal grid, SealPress earn toast, flip-card criteria, `▒ REDACTED ▒` for hidden seals until earned. The header count renders **EARNED n/66** (this catalog fixes the size 10 left open). Rarity on the flip card is **app-local**: `runs that earned it ÷ completed runs`, since VEIL has no server.
- **Interactions:** statistics (§2 — every condition reads §2 stat keys or 03 sim flags, so achievements are free once stats exist); Legacy Ledger (§6.4 — Marks are its only income besides UI-T12 conversion); anti-farm register (`04` §8.3 — no seal below rewards a loop that register closes); difficulty (§4 — no seal is difficulty-gated except where its condition names one).

**Policy rows (normative):**

1. All seals are earnable on **any difficulty** unless the condition names one (ACH-12, ACH-16).
2. **Day-bounded seals** (ACH-13, 14, 15, 16, 34, 46) are disabled for the run while any SOFT mutator (META-T11) or the Long Fuse assist (META-T07) is active.
3. The **Long Fuse** assist additionally disables all Gold-tier seals for the run (the noted exception of §4.2; no other assist touches achievements).
4. Weekly Cipher runs earn seals normally. Imported Dossiers earn run seals normally; earned-seal flags themselves never travel inside a save.
5. Defeat is a valid earn moment (ACH-65, ACH-66 exist to be lost gracefully).

TUNING: **META-T01 — Achievement tiers and rewards**

| Tier | Count | Legacy Marks on earn | Seal art (11 owns) |
|---|---|---|---|
| Bronze | 12 | 2 | wax, ochre |
| Silver | 37 | 5 | wax, silver leaf |
| Gold | 17 | 10 | wax, gold leaf + rim |
| Hidden (flag, any tier) | 15 | — (tier reward applies) | REDACTED until earned |
| Catalog total | 66 | 379 possible | — |

> New Canon: The achievement catalog is exactly **66** seals (ACH-01…ACH-66); Bronze/Silver/Gold award 2/5/10 Legacy Marks at the earn moment; 15 seals carry the hidden flag; rarity is app-local.

### 1.2 The catalog

Conditions are predicates over §2 stat keys (`run.*`, `life.*`), 03 sim flags, and the §0 verdict enum. "Victory" = any verdict in the victory set.

TUNING: **META-T02 — Achievement catalog (66)**

| ID | Name | Condition (exact, testable) | Hidden | Tier | Marks |
|---|---|---|---|---|---|
| ACH-01 | The First Leaf | `life.wins` transitions 0 → 1 (first victory, any verdict in the victory set) | no | Bronze | 2 |
| ACH-02 | The Whole Board | run verdict = `SILENT_HEGEMONY` | no | Silver | 5 |
| ACH-03 | A Year of Quiet | run verdict = `MANDATE_OF_SILENCE` | no | Gold | 10 |
| ACH-04 | By Other Means | run verdict ∈ the seven META-T10 variant verdicts | no | Silver | 5 |
| ACH-05 | Ledger Closed | victory with `run.archetype` = The Syndicate | no | Silver | 5 |
| ACH-06 | Company Town | victory with `run.archetype` = The Combine | no | Silver | 5 |
| ACH-07 | Handlers' Holiday | victory with `run.archetype` = The Directorate | no | Silver | 5 |
| ACH-08 | Older Than Nations | victory with `run.archetype` = The Order | no | Silver | 5 |
| ACH-09 | No Head to Cut | victory with `run.archetype` = The Collective | no | Silver | 5 |
| ACH-10 | The Long Table | victory with `run.archetype` = The Dynasty | no | Silver | 5 |
| ACH-11 | Hummed, Not Spoken | victory with `run.archetype` = The Chorus | no | Gold | 10 |
| ACH-12 | Against the Light | victory with `run.difficulty` = Mythic | no | Gold | 10 |
| ACH-13 | The Short Century | verdict = `SILENT_HEGEMONY` AND `run.daysGoverned` ≤ 700 | no | Gold | 10 |
| ACH-14 | Opening Sprint | `run.territory.firstControlledDay` ≤ 200 | no | Silver | 5 |
| ACH-15 | Six Footholds | on any day ≤ 150, every one of the six continents has ≥ 1 region at Foothold+ (one step-13 snapshot) | no | Silver | 5 |
| ACH-16 | No Time to Bleed | victory with `run.difficulty` ∈ {Brutal, Mythic} AND `run.daysGoverned` ≤ 900 | no | Gold | 10 |
| ACH-17 | Clean Hands | victory with `run.ops.launched.total` ≤ 10 | no | Gold | 10 |
| ACH-18 | Never Our Fingerprints | victory with `run.ops.launched.total` ≥ 25 AND `run.ops.botched.total` = 0 | no | Gold | 10 |
| ACH-19 | No Names in the River | victory with `run.ops.launched[Leverage Dossier]` = 0 | no | Silver | 5 |
| ACH-20 | The Abstainer | victory with `run.ops.launched[Election Levers]` = 0 | no | Silver | 5 |
| ACH-21 | Standing Army | `run.ops.launched.total` ≥ 100 in one run | no | Bronze | 2 |
| ACH-22 | Full Bench | `run.ops.peakConcurrent` ≥ 8 | no | Silver | 5 |
| ACH-23 | The Whole Toolbox | `run.ops.launched[t]` ≥ 1 for all 8 Operation types (canon §3.5) in one run | no | Bronze | 2 |
| ACH-24 | Nothing Ever Happened | victory with 03 flag `meridianFormed` = false (The Meridian Files never formed; peak Exposure stayed below the SIM-T23 threshold all run) | no | Gold | 10 |
| ACH-25 | The Brink | victory with `run.reckoning.peakExposure` ≥ 95.000 | yes | Gold | 10 |
| ACH-26 | The Eraser | `run.reckoning.longestNetDeclineStreak` ≥ 30 (Exposure strictly lower at step 13 for 30 consecutive days) | no | Silver | 5 |
| ACH-27 | No One Left Behind | `run.ops.succeeded[Extraction]` ≥ 6 in one run | no | Silver | 5 |
| ACH-28 | Weathervane | victory with `run.reckoning.exposesWeathered` ≥ 10 | no | Silver | 5 |
| ACH-29 | Glass House | Norvela reaches Controlled | no | Gold | 10 |
| ACH-30 | A Billion Doors | Chandara reaches Dominated+ | no | Silver | 5 |
| ACH-31 | The Watcher Watched | Tsingara reaches Controlled | no | Gold | 10 |
| ACH-32 | The Vesprian Set | Arlenne, Norvela, Solmara, Kestrel Isles all Controlled simultaneously | no | Gold | 10 |
| ACH-33 | Chokehold | Maylaru, Qassara, Kestrel Isles all Dominated+ simultaneously (hosts of the Maylaru Straits, Qassara Canal, Kestrel Air Hub chokepoints) | no | Silver | 5 |
| ACH-34 | Desert Quartet | Qassara, Meknara, Ashkara, Awran all Dominated+ simultaneously on any day ≤ 500 | no | Silver | 5 |
| ACH-35 | Old Scholars | Meknara reaches Controlled while `run.archetype` = The Order | yes | Silver | 5 |
| ACH-36 | The Young Continent | Kwahari, Mbaza, Zerimba, Sonhara all Dominated+ simultaneously | no | Silver | 5 |
| ACH-37 | The Palace Listens | Velgrad reaches Controlled | yes | Silver | 5 |
| ACH-38 | Everywhere at Once | all 24 regions at Foothold+ simultaneously | no | Silver | 5 |
| ACH-39 | Cartographer | lifetime: each of the 24 regions has been Controlled at least once across all runs (`life.regionsControlledEver` all true) | no | Gold | 10 |
| ACH-40 | The Hard Way | victory in a run with `run.startRegion` = Norvela | yes | Gold | 10 |
| ACH-41 | Returning Officer | `run.ballots.electionsSwung` ≥ 10 in one run | no | Silver | 5 |
| ACH-42 | By a Whisper | an election resolves in the organization's favor with final margin < 2.0 swing pts AND an Election Levers payload was consumed at that Count (07 §5) | yes | Silver | 5 |
| ACH-43 | Unstolen | `run.ballots.stolenWinsUndetected` ≥ 6 in one run | no | Silver | 5 |
| ACH-44 | No Broken Chains | victory with `run.territory.liberationsSuffered` = 0 | no | Silver | 5 |
| ACH-45 | The Long Way Back | a region that entered Liberated reaches Dominated+ in the same run | yes | Silver | 5 |
| ACH-46 | Hydra Hunter | any region's Resistance, having been ≥ 60.000 (Front), reads < 20.000 within the following 120 days | no | Silver | 5 |
| ACH-47 | The Unheard Concord | within 90 days of a Concord forming (06 §8), every member region's Resistance reads < 20.000 | yes | Gold | 10 |
| ACH-48 | Doctrinaire | every node of any one Doctrine tree owned | no | Silver | 5 |
| ACH-49 | The Generalist | ≥ 1 node owned in each of the 10 Doctrine trees | no | Bronze | 2 |
| ACH-50 | Monument Builders | 3 Tier-5 Doctrine nodes owned simultaneously in one run | no | Gold | 10 |
| ACH-51 | The Quiet South | Australis, Maruwai, Patagora, Corvado all Dominated+ simultaneously | no | Silver | 5 |
| ACH-52 | The Family Firm | victory with `run.org.minCohesion` ≥ 50.000 | no | Silver | 5 |
| ACH-53 | Leaky Vessel | victory with `run.org.defections` ≥ 3 | yes | Silver | 5 |
| ACH-54 | Broke It, Bought It | a region that entered Collapse (Stability < 10) later reads Stability ≥ 50.000 AND Influence ≥ 60.000 in the same run | yes | Silver | 5 |
| ACH-55 | The Gardener | WSI ≥ 70.000 for 365 consecutive days | no | Silver | 5 |
| ACH-56 | House Rules | victory with ≥ 1 mutator active (META-T11) | no | Silver | 5 |
| ACH-57 | Glass Orbis | victory with the Transparent World mutator active | no | Gold | 10 |
| ACH-58 | Calibrated | a Weekly Cipher run (§6.3) reaches any verdict | no | Bronze | 2 |
| ACH-59 | Self-Made Rival | a Weekly Cipher score strictly exceeds `life.weekly.bestEver`, with ≥ 1 previously scored week on record | no | Silver | 5 |
| ACH-60 | Patron of Small Things | first Legacy Ledger purchase (`life.marksSpent` transitions 0 → >0) | no | Bronze | 2 |
| ACH-61 | Brand Loyalty | reach any verdict with `run.emblemDefault` = true (the Org Creation default emblem, never edited) | yes | Bronze | 2 |
| ACH-62 | Cold Feet | `run.pauses` ≥ 100 in one run | yes | Bronze | 2 |
| ACH-63 | Money on the Table | `run.ledger.windfallsExpired` ≥ 10 in one run (Casual's half-value expiry mercy still counts as expiry) | yes | Bronze | 2 |
| ACH-64 | Full Letterhead | organization name is exactly 24 characters at Org Creation (the canon §5.1 maximum) | yes | Bronze | 2 |
| ACH-65 | Named and Known | run verdict = `RECKONING_COMPLETES` (Commission Aletheia finishes the file) | yes | Bronze | 2 |
| ACH-66 | Nothing Left Worth Ruling | run verdict = `WORLD_COLLAPSE` | yes | Bronze | 2 |

Flavor discipline: seal one-liners (S-10 hover) are owned by `09-news-feed.md`'s tone rules; each is ≤ 1 sentence and never gloats.

---

## 2. Statistics

### 2.1 System spec

- **Trigger:** counters increment from tick step 13 diff events; series sample once per game day at step 13 (UI-T08 cadence).
- **Effect:** exact keys below; integers and milli-points only (SIM-T02 discipline). Lifetime rows update **exactly once**, when the S-13 report absorbs the run (10 §14 "meta writes — event, exactly once").
- **UI surface:** S-11 Statistics (10 §12): six canonical categories **TENURE, TERRITORY, OPERATIONS, BALLOTS, THE RECKONING, LEDGER**, two columns THIS RUN / ALL TIME; chevron rows open graphs (Days→World Graph, Territory→Influence Graph, Reckoning→Exposure Graph, Ledger→IP line). The full sheet reappears on S-13 page 2.
- **Interactions:** achievements (§1 conditions read these keys); end-of-game report (§3 renders them); save system (§5 — run stats serialize inside the save); Weekly Cipher (§6.3 scoring reads `daysGoverned`, `peakExposure`, `ipEarned.total`).

### 2.2 Per-run stat catalog (the row list 10 delegates)

Keys are `run.<category>.<name>`. Types: `int`, `mpt` (milli-points), `day`, `enum`, `map`, `log`.

**TENURE**

| Key | Type | Definition |
|---|---|---|
| daysGoverned | day | current day (final = run length) |
| verdict | enum | §0 verdict enum; unset while running |
| archetype / difficulty / startRegion / orgName | enum | fixed at Org Creation |
| mutators | list | active META-T11 mutator ids |
| seedCipher | string | the run seed as Cipher (§5.5) |
| emblemDefault | bool | true if the default emblem proposal was never edited |
| pauses | int | count of player pause actions |
| daysAtSpeed.1x / .2x / .4x | int | ticks advanced while each speed was set ("days at 4×" per S-13) |
| org.minCohesion | mpt | lowest Cohesion ever read at step 13 |
| org.defections | int | defection events suffered (03 §6.3) |
| org.leaks | int | leak events suffered (Cohesion < 40 rolls) |
| org.peakOperatives | int | highest Operative capacity reached |
| org.peakReach / org.peakGrip / org.peakHeat | mpt | highest readings of the three Org sheet footer bars — Reach, Grip, Heat (03 §6.4 aggregates) |

**TERRITORY**

| Key | Type | Definition |
|---|---|---|
| peakFootholdPlus / peakEntrenchedPlus / peakDominatedPlus / peakControlled | int | max simultaneous count of regions at each threshold |
| firstControlledDay | day | day the first region reached Controlled (0 = never) |
| liberationsSuffered | int | entries into the Liberated state |
| collapsesWitnessed | int | entries into Collapse (Stability < 10), any region |
| regionsTouched | int | regions ever at Foothold+ this run |
| peakPopShareControlled | mpt | max share of world population in Controlled regions (Mandate tracker) |
| transitions | log | the **regions timeline**: append `(day, regionIndex, fromState, toState)` on every derived-state change; retention per META-T03 |

**OPERATIONS** — every `[type]` map runs over the canon §3.5 eight: Infiltrate, Media Blitz, Counter-Sweep, Election Levers, Financial Injection, Leverage Dossier, Disinformation, Extraction.

| Key | Type | Definition |
|---|---|---|
| launched.total / launched[type] | int, map | Operations launched |
| succeeded.total / succeeded[type] | int, map | resolved success or critical success |
| crits.total | int | critical successes (03 §7.3 crit band) |
| botched.total / botched[type] | int, map | failures |
| peakConcurrent | int | max Operations active at once |
| longestSuccessStreak | int | consecutive resolutions without a botch |

**BALLOTS**

| Key | Type | Definition |
|---|---|---|
| electionsHeld | int | elections resolved worldwide (07 §4) |
| leversLaunched | int | Election Levers Operations launched (**elections influenced**) |
| electionsSwung | int | elections whose outcome class flipped favorable with a consumed Levers payload |
| stolenWinsUndetected | int | swung elections that fired no 07 fraud/backlash rider within 30 days of the Count |
| hostileTurnovers | int | elections that installed a hostile family (07 §5.2) |

**THE RECKONING**

| Key | Type | Definition |
|---|---|---|
| peakExposure / peakExposureDay | mpt, day | highest Exposure and when |
| meridianDay / aletheiaDay | day | day The Meridian Files / Commission Aletheia formed (0 = never) |
| exposureGained | mpt | Σ gross gains after phase and difficulty multipliers (03 §6.1) |
| exposureSuppressed | mpt | Σ reductions applied |
| longestNetDeclineStreak | int | max consecutive days Exposure strictly fell |
| exposesWeathered | int | exposé events resolved against the organization |
| flashpointsResolved / flashpointsEscalated | int | Flashpoints cleared before escalation / escalation firings (SIM-T25) |

**LEDGER** — source keys: `grant`, `windfall.timed`, `windfall.milestone`, `objective`, `event`, `passive`, `comeback` (04 taxonomy). Sink keys: `doctrine.<tree>` (10 trees), `op.<type>` (8 types).

| Key | Type | Definition |
|---|---|---|
| ipEarned.total / ipEarned[source] | int, map | **IP earned by source** (post `ip.gain.mult`) |
| ipSpent.total / ipSpent.doctrine[tree] / ipSpent.op[type] | int, map | **IP spent by sink** |
| peakIP / overflowLost | int | max held; IP lost above the 9999 cap (04 §1.1) |
| windfallsCollected / windfallsExpired | int | Windfall bubbles collected / expired uncollected |
| objectivesCompleted / objectivesExpired / objectivesRerolled | int | objective slot outcomes (04 §9) |
| eventsResolved | int | event popups resolved (chosen or RSEV-T03 default) |
| eventsDefaulted | int | Choice popups resolved by timeout default |
| doctrineNodesOwned / treesCompleted | int | Doctrine progress at last sample |

That is 46 scalar rows plus four maps — comfortably past the 30-value floor, and every S-11 wireframe row (Days governed, Peak regions Controlled, Liberations suffered, Launched/succeeded, Botches, Elections swung, Stolen wins undetected, Peak Exposure, Exposés weathered, IP earned/spent, Windfalls collected) resolves to a key above.

### 2.3 Time series and retention

Six daily series (step 13): `series.influenceMean`, `series.resistanceMean`, `series.exposure`, `series.wsi`, `series.cohesion`, `series.ip` — int arrays, one sample per game day, decimated for display per UI-T08.

TUNING: **META-T03 — Statistics sampling and retention**

| Constant | Value |
|---|---|
| Series sampling | 1 sample/series/day at step 13 (UI-T08) |
| Series retention in save | full run, int arrays (mpt / IP int) |
| `transitions` log cap | 2,000 entries; on overflow drop oldest entries whose toState < Dominated (milestone transitions are never dropped) |
| Storage-quota decimation (last resort, §5.7) | series → 720 points (largest-triangle-three-buckets, UI-T08); never touches sim state |
| Lifetime write moment | once, at S-13 report absorb |

> New Canon: The §2.2 run stat catalog, the six daily series, and the META-T03 retention rules.

### 2.4 Lifetime profile stats (meta store)

| Key | Definition |
|---|---|
| life.runsStarted / runsCompleted | Org Creations / runs reaching any verdict |
| life.wins / defeats / resignations | verdict-class counts |
| life.winsByVerdict[9] / winsByArchetype[7] / winsByDifficulty[4] | victory breakdowns |
| life.fastestWinDays | min `daysGoverned` among victories |
| life.highestPeakExposureSurvived | max `peakExposure` among victories |
| life.totalDaysGoverned / totalIpEarned / totalIpSpent | Σ across runs |
| life.totalWindfallsCollected / totalOpsLaunched / totalElectionsSwung / totalLiberationsSuffered / totalExposesWeathered | Σ across runs |
| life.regionsControlledEver[24] | flags, canonical region index order (03 §0) — feeds ACH-39 |
| life.marksEarned / marksSpent | Legacy Marks economy |
| life.achievementsEarned[66] | earn flags + earn dates (canon calendar) |
| life.weekly.participated / bestByWeek{weekIndex→score} / bestEver | Weekly Cipher record (§6.3) |
| life.dossierExports / dossierImports | §5 usage counters |

ALL TIME column rows in S-11 are the Σ/max analogues of §2.2; empty profile renders "—" per 10 §12.

---

## 3. End-of-game report (S-13 content)

**Trigger:** any §0 verdict; 03 hard-stops the sim; ReportIris to S-13. **Effect:** three pages per 10 §14 — this section owns their content. **UI surface:** S-13. **Interactions:** statistics (§2 supplies every number), Legacy conversion (UI-T12), achievements (§1 seals earned in-run re-listed), archetype unlock chain (§6.1 stamp), news feed (highlight cards borrow 09 headline tone).

### 3.1 Page 1 — VERDICT

Verdict banner: full-screen stamp (SealPress) of the verdict name — the §0 enum rendered in display serif, dated in the canon calendar (e.g., "achieved 20 Veld 2044"). Defeat vignettes name the instrument: Commission Aletheia for `RECKONING_COMPLETES`, the last Liberated region's name for `ERADICATION`, the twelfth collapsed region for `WORLD_COLLAPSE`. Active mutator chips render under the stamp.

### 3.2 Page 2 — THE LEDGER

Content stack (top to bottom):

1. **Five run highlights** — auto-picked cards, rules in §3.4.
2. **The Tenure Chart** — the page-2 graph inset (10 §14) rendered as the Exposure Graph **plus two overlay lines**: world mean Influence (influence green `#3fae6a`) and world mean Resistance (resistance crimson `#c23b33`), Exposure in gold `#c9a227`, over the phase-shaded bands 0–39 / 40–79 / 80–100. Tap = GraphExpand, read-only. Source: `series.*` (§2.3).
3. **Full stat sheet** — every §2.2 row, S-11 layout, THIS RUN column only.
4. **Final map thumbnail** — expandable, read-only (10 §14).

> New Canon: The **Tenure Chart** — the S-13 page-2 inset is the Exposure Graph extended with world-mean Influence and Resistance overlays — and the five-highlight strip at the top of page 2.

### 3.3 Page 3 — LEGACY

Lines, in order: IP earned → **Legacy Marks** conversion per **UI-T12** (Victory `floor(totalIPEarned / 100)` + difficulty bonus +0/+2/+4/+6, minimum 4; Defeat `floor(totalIPEarned / 200)`; Resignation 0) → **"Seals earned this tenure: +n Marks"** (§1 achievement Marks, itemized) → archetype unlock stamp when the §6.1 chain condition is met → NEW GAME / TITLE / EXPORT DOSSIER.

> New Canon: Page 3 itemizes achievement Marks earned during the run as a separate line from the UI-T12 conversion.

### 3.4 Run highlights — selection rules

Each family below yields at most one candidate. Evaluate all, sort by salience descending (ties: table order), take the top **5**. Families marked ∞ are always eligible, guaranteeing five cards even for a Day-31 disaster. Card text: one 09-toned sentence with bound values; no adjectives without numbers.

TUNING: **META-T04 — Highlight families**

| # | Family | Eligibility (exact) | Salience | Card binds |
|---|---|---|---|---|
| 1 | The Closest Call | victory AND `peakExposure` ≥ 90.000 | 100 | peak %, `peakExposureDay` |
| 2 | The Steal | any election with margin < 2.0 and consumed Levers (ACH-42 test) | 90 | region, margin, date |
| 3 | The Long Way Back | a Liberated region reached Dominated+ | 88 | region, days between |
| 4 | The Fall of {region} | first Liberated entry | 85 | region, date |
| 5 | Spotless / The Worst Day | `botched.total` = 0 AND `launched.total` ≥ 25 → "Spotless"; else the single op failure with the largest Exposure gain ≥ 6.000 | 80 | ops count / op type, region, +Exposure |
| 6 | Glass House | Norvela reached Controlled | 70 | date |
| 7 | The Quiet Year | a 360-day window exists with every daily Exposure gain ≤ 0.500 | 60 | window dates |
| 8 | Iron Grip | any region with ≥ 1 day Controlled | 50 | region with max consecutive Controlled days, count |
| 9 | The Best Month ∞ | day ≥ 30 | 40 | calendar month with max IP earned, amount |
| 10 | First Light ∞ | any region ever Foothold+ (start region qualifies) | 30 | first region beyond the start region, or the start region itself |
| 11 | The Ledger Line ∞ | always | 5 | ipEarned.total / ipSpent.total |
| 12 | The Tenure ∞ | always | 4 | daysGoverned, verdict |

TUNING: **META-T05 — Report constants**

| Constant | Value |
|---|---|
| Pages | 3, forward-only first pass (10 §14) |
| Highlight cards | exactly 5 |
| Tenure Chart series | Exposure + influenceMean + resistanceMean |
| Tenure Chart decimation | > 720 points → 720 (UI-T08 rule) |
| Lifetime absorb + Marks credit | once, on page-3 render |

---

## 4. Difficulty

### 4.1 The full modifier matrix

**Trigger:** difficulty picked at Org Creation (canon §5.1); immutable in-run (RES-T13 note). **Effect:** the consolidated matrix below — this table restates the named source rows so `16-balancing.md` can verify one grid; **source tables remain authoritative**. **UI surface:** difficulty badge on save slots (UI-T11), the S-13 verdict page, and the S-02 radio rows (all four available from the first run, 10 §4). **Interactions:** every consuming system named per row; Legacy conversion (UI-T12); archetype unlock (§6.1 — The Chorus requires a Dynasty win on Brutal or Mythic).

TUNING: **META-T06 — Difficulty master matrix (consolidation; sources authoritative)**

| Constant (source table) | Casual | Standard | Brutal | Mythic | Consumed in |
|---|---|---|---|---|---|
| `K_diff.exposureGain` (SIM-T23) | 0.75 | 1.00 | 1.25 | 1.25 | 03 §6.1 |
| `ip.gain.mult` (SIM-T23 / ECO-T13) | ×1.25 | ×1.00 | ×1.00 | ×1.00 | 04 §1.1 |
| `K_diff.resGrowth` (SIM-T23 / RES-T13) | 0.70 | 1.00 | 1.00 | 1.00 | SIM-T07 |
| `K_diff.resSpawn` (SIM-T23 / RES-T13) | 0.50 | 1.00 | 1.00 + weakest-region +0.04 | 1.00 + weakest-region +0.04 | SIM-T08 |
| `K_diff.opSuccessAdd` (SIM-T23) | +3 | 0 | −5 | −5 | 03 §7.3 |
| Election lean, swing pts (SIM-T23 / SIM-T27) | +8 | 0 | −8 | −8 | 07 SwingTotal |
| Flashpoint escalation clock (SIM-T23 / SIM-T25b) | 15 d | 10 d | 8 d | 7 d | 03 §9.2 |
| The Meridian Files threshold (SIM-T23) | 40 | 40 | 40 | 25 | 03 §6.1 ratchet |
| Cohesion decay `coh.daily.add` (SIM-T23) | — | — | — | −0.10 | 03 §6.3 |
| Start grant (ECO-T13) | 40 IP | 30 IP | 30 IP | 30 IP | 04 §2 |
| Windfall saturation thresholds full/half end (ECO-T05 / ECO-T13) | 6 / 10 | 4 / 8 | 4 / 8 | 4 / 8 | 04 §4 |
| Windfall expiry mercy (ECO-T13) | yes (50%) | no | no | no | 04 §4 |
| Objective deadline multiplier (ECO-T13) | ×1.5 | ×1.0 | ×1.0 | ×0.85 | 04 §9 |
| Objective reroll cooldown (ECO-T13) | 20 d | 30 d | 30 d | 45 d | 04 §9 |
| Comeback events (ECO-T13 / ECO-T14) | on | on | on | off | 04 §8.2 |
| Repeat-op surcharge step (ECO-T10 / ECO-T13) | +20% | +25% | +25% | +30% | 04 §5 |
| Utility exponent γ (RES-T13) | 1 | 2 | 4 | 4 | 06 §9 |
| Weakest-link / blood / chokepoint biases (RES-T13) | off | off | on | on | 06 §9 |
| Uprising unlock day (RES-T13) | 400 | 250 | 150 | 100 | 06 RES-T03 |
| Uprising cooldown per region (RES-T13) | 120 d | 90 d | 90 d | 60 d | 06 §5.1 |
| Concord minimum size (RES-T13) | 4 | 3 | 2 | 2 | 06 §8 |
| Concord sync cadence (RES-T13) | 35 d | 28 d | 28 d | 21 d | 06 §8 |
| Detection accrual multiplier (RES-T13) | ×1.25 | ×1.00 | ×0.85 | ×0.70 | 06 §10 |
| Telegraph visibility floor (RES-T13) | Suspected | Revealed | Revealed | Revealed | 06 §3.1 |
| Exposé magnitude cap before Day 300 (RES-T13) | 3 | 5 | 5 | 5 | 06 RES-T03 |
| Martyrdom decay window (RES-T13) | 60 d | 90 d | 120 d | 150 d | 06 RES-T08 |
| Choice popup timeout (RSEV-T03) | — (auto-pause) | 3 d | 3 d | 2 d | 08 §1.4 |
| Legacy Marks victory bonus (UI-T12) | +0 | +2 | +4 | +6 | §3.3 |

### 4.2 Assist toggles

**Trigger:** S-12 Settings, changeable any time (assists are preferences, not difficulty). **Effect:** per table. **UI surface:** S-12 DISPLAY/GAMEPLAY groups; active assists that carry an achievement note show a small quill glyph on the HUD date chip. **Interactions:** achievements (§1.1 policy rows 2–3), speed controls (03 §1.1 — Slow Burn adds a tick rate, never changes tick math), Weekly Cipher (§6.3 — only Long Fuse suspends scoring), map rendering (colorblind patterns owned by 11).

TUNING: **META-T07 — Assist toggles and achievement policy**

| Assist | Exact effect | Achievements |
|---|---|---|
| Colorblind assist (existing, 10 §13) | pattern overlays on map states (stripes Contested, dots Defiant); canon §5.6 palette untouched | unaffected |
| Reduced motion (existing) | 11-owned reduced transition variants; pulses become halos | unaffected |
| UI scale (existing) | 90 / 100 / 110% | unaffected |
| Hold the Room / Pause for the Count / Pause auto-collect (existing) | pause-on-surface toggles (10 §1.4, 04 §4.5) | unaffected |
| **Slow Burn** (new) | adds a **0.5× speed** to the HUD control: 2000 ms/tick; tick math bit-identical (03 §1.1) | unaffected — no seal measures real time |
| **Long Fuse** (new) | Flashpoint escalation clocks +3 d (all difficulties, applied at spawn and re-arm); Windfall lifetime 20 → 25 d | **disables Gold-tier seals and day-bounded seals (ACH-13/14/15/16/34/46) for the run** — the only noted exception |

> New Canon: The Slow Burn (0.5× = 2000 ms/tick) and Long Fuse assists, and the quill-glyph HUD indicator for achievement-affecting assists.

---

## 5. Save / Load

### 5.1 Slots and cadence

**Trigger:** SIM-T01 autosave cadence (every 30 game days + on pause + on sheet close) **plus save-on-exit** (browser `pagehide`/`visibilitychange: hidden`). Manual saves via S-12 THE ARCHIVE. **Effect:** per META-T08. **UI surface:** S-12 slot rows (UI-T11 labels: org name + emblem sigil + date + Day N + difficulty badge); title CONTINUE hydrates the newest valid autosave generation. **Interactions:** determinism (03 §2.3 — saved RNG stream states make reload-scumming replay identical draws, closing 04 §8.3 row 10), UI error states (10 §0.6 storage toasts), statistics (§2 run data serializes inside the save).

TUNING: **META-T08 — Save system constants**

| Constant | Value |
|---|---|
| Manual slots | 3 (I / II / III, UI-T11) |
| Autosave | 1 player-visible slot, **2 rotating generations** (`auto.a` / `auto.b`, alternate writes; newest valid generation presents as "the autosave") |
| Autosave cadence | every 30 game days + on pause + on sheet close (SIM-T01) **+ on exit** |
| Autosave debounce | ≥ 10 s real time between writes (sheet-close bursts collapse) |
| Save size budget | ≤ 300 KB per slot (localStorage) |
| Format version | starts at 1; integer, monotonic |
| Checksum | FNV-1a32 over the canonical serialization, checksum field excluded |

> New Canon: The autosave keeps two rotating generations behind one visible slot; save-on-exit joins the SIM-T01 cadence; the 10 s debounce and 300 KB budget.

### 5.2 Format: versioned JSON snapshot (decision)

The save is a **full-state snapshot**, not a seed + event log. Justification: (1) 03 §2.3 already mandates "a save is the complete simulation state; no replay/resimulation is ever needed" — event-log replay would break on every balance patch, and VEIL patches tuning constantly via `16-balancing.md`; (2) O(1) load regardless of run length; (3) determinism survives anyway, because the seven mulberry32 stream states travel in the snapshot, so all future draws are fixed (anti-save-scum intact). The seed + `worldgen` stream still allow **run reproduction from Day 1** for QA via the Cipher — the best of both.

Envelope (field-complete schema owned by `15-architecture.md`):

```json
{
  "kind": "veil.save",
  "formatVersion": 1,
  "gameVersion": "0.0.0",
  "checksum": 0,
  "meta": { "orgName": "", "emblem": {}, "archetype": "", "difficulty": "",
            "mutators": [], "weeklyIndex": null, "runSeed": 0, "cipher": "" },
  "sim":  { "day": 0, "regions": [], "groundwork": [], "globals": {},
            "rngStreams": [0,0,0,0,0,0,0], "modifiers": [], "ops": [],
            "windfalls": [], "flashpoints": [], "ratchets": {}, "queues": {} },
  "stats": { "run": {}, "series": {}, "transitions": [] },
  "news":  { "ring": [] }
}
```

`sim` carries exactly the 03 §2.3 sim-critical field list. `meta.weeklyIndex` is non-null only for Weekly Cipher runs.

### 5.3 Export / import (cloud-less)

- **Export:** Dossier Export per UI-T11 — file download `veil-<orgname>-d<day>.json` — **plus clipboard copy** (same JSON string) via a long-press on the EXPORT button.
- **Import:** S-12 IMPORT opens a file picker **and a paste field**; either path runs schema validation (failures name the field, UI-T11), checksum verification, and version migration before touching any slot. Import lands in a manual slot the player picks; it never overwrites the autosave.
- Imported saves earn achievements normally; lifetime stats and earned seals never travel inside a Dossier (§0).

> New Canon: Clipboard export (long-press EXPORT) and the IMPORT paste field; imports land only in manual slots.

### 5.4 Version migration

On load, if `formatVersion` < current: run the pure migration chain v1→v2→…→current, then verify checksum of the migrated form and re-save. If `formatVersion` > current: refuse with "This Dossier was written by a later edition." and offer read-only meta salvage (§5.5 rung 5). `gameVersion` is informational only; tuning-constant changes never invalidate a save (snapshot format is why).

### 5.5 Corruption recovery

**Trigger:** JSON parse failure, schema failure, or checksum mismatch on any load. **Effect:** descend the ladder; never silently delete — a failing blob is renamed (`.corrupt` suffix key), not destroyed. **UI surface:** 10 §2's toast "The archive refuses the page." + the S-12 slot list. **Interactions:** title CONTINUE (10 §2 error state), autosave generations (§5.1), meta store (§5.6).

TUNING: **META-T09 — Recovery ladder**

| Rung | Attempt | On success |
|---|---|---|
| 1 | other autosave generation (`auto.b` if `auto.a` failed, vice versa) | hydrate; toast names days lost |
| 2 | newest valid manual slot | hydrate; toast |
| 3 | prompt Dossier import (file/paste) | normal import path |
| 4 | fresh run offer (S-02), corrupt blob retained | — |
| 5 | meta salvage: parse `meta` block only from the corrupt blob; record the run as `RESIGNATION` with recovered org name so the ledger stays honest | lifetime store updated once |

### 5.6 Storage keys

`veil.meta` (lifetime stats, seals, Marks, Weekly record, Ledger purchases) · `veil.settings` (preferences/assists) · `veil.save.auto.a` / `veil.save.auto.b` · `veil.save.slot1..3`. Quota pressure sheds in order: `news.ring` → series decimation to 720 (META-T03) → refuse the write with the storage toast. `veil.meta` writes are checksummed like saves and keep one `.prev` generation.

> New Canon: The `veil.*` localStorage key map, the shed order under quota pressure, and the `.prev` generation on the meta store.

### 5.7 Cipher

The run seed renders as a **Cipher**: uint32 in Crockford base32, 8 characters, grouped 4-4 (e.g., `A7QK-3M0P`). Tap to copy (10 §13). At Org Creation (post-FTUE, §7) a Cipher may be pasted to reproduce a run's Day-1 world; "Share the seed, not the save."

> New Canon: Cipher format — Crockford base32 of the uint32 run seed, 4-4 grouping.

---

## 6. Replayability

### 6.1 Archetypes: unlock chain, rider matrix, and variant victories

**Trigger:** the canon §5.2 chain — each victory (any verdict in the victory set) with archetype N unlocks archetype N+1; The Chorus requires a Dynasty win on **Brutal or Mythic** (Mythic satisfies "on Brutal" — it is Brutal plus). Unlock stamps on S-13 page 3; sealed cards on S-02 show their unlock line. **Effect:** variant victories below are additional win conditions checked as tick step **12f**, after the canon §5.4 checks 12a–e (canon verdicts win same-day ties); each is live **only while playing its archetype**. **UI surface:** a "MANDATE" progress row on the Org sheet → Overview (current values vs. thresholds); S-13 verdict stamp. **Interactions:** each row names ≥ 2 systems; all feed UI-T12 conversion and ACH-04.

TUNING: **META-T10 — Variant victories (all seven, exact)**

| Archetype | Verdict (stamp) | Condition (one step-13 snapshot unless noted) | Interacts with |
|---|---|---|---|
| The Syndicate | `GOLDEN_LEDGER` | `run.ledger.ipEarned.total` ≥ 1,800 AND ≥ 12 regions Dominated+ AND Exposure < 50.000 | 04 IP economy (canon §6 envelope 1,200–2,000; BAL-T17 ceiling ≤ 2,150 keeps this demanding); Windfall pipeline (Syndicate ×1.20) |
| The Combine | `VERTICAL_MONOPOLY` | Technology Doctrine tree complete AND ≥ 12 regions with Infrastructure ≥ 70.000 AND Influence ≥ 60.000 each | Technology tree (discount); 03 §4.7 Infrastructure |
| The Directorate | `LONG_GAME` | `run.ballots.stolenWinsUndetected` ≥ 10 AND ≥ 12 regions Dominated+ AND Exposure < 60.000 | 07 elections; Election Levers ops |
| The Order | `UNBROKEN_RITE` | Meknara Controlled for 720 consecutive days AND `meridianFormed` = false AND ≥ 10 regions Dominated+ | 02 Meknara synergy; 03 §6.1 Exposure phases |
| The Collective | `SIGNAL_SATURATION` | Influence ≥ 40.000 in all 24 regions AND Exposure < 70.000 AND Cohesion ≥ 40.000 | Development-tier spread; 03 §6.3 Cohesion |
| The Dynasty | `HUNDRED_YEAR_TABLE` | start region Controlled for 900 consecutive days AND ≥ 8 regions Controlled AND Cohesion ≥ 50.000 | start-Entrenched twist; 06 erosion pressure |
| The Chorus | `ONE_VOICE` | population share of Dominated+ regions ≥ 60% AND mean Public Confidence across those regions ≥ 60.000 AND Exposure < 80.000 | Population-scaled spread; 03 §4.4 Public Confidence |

Streak conditions persist their counters in the save (`sim.ratchets`). All variant victories require Exposure < 100 by construction (defeat checks 12a run first).

> New Canon: The seven variant verdicts, their exact conditions, tick step 12f ordering, the MANDATE progress row, and "Brutal or Mythic" satisfying the Chorus unlock.

**The rider matrix.** Canon §5.2 states each archetype's twist in words; this table is the numbers — the single source six documents defer to (03 §5.3 Dynasty start, 03 §5.4/SIM-T19 spread hooks, 03 §6.3 Cohesion injections, 04 §5.1 Combine rate, 07 POL-T08b consolidation, `upgrades/media.md` Backlash binding).

**Trigger:** archetype committed at Org Creation; every registry write below lands on Day 0, before the first tick, as one batch with `source: "archetype:<name>"`, `expiresOnDay: PERMANENT`, default REFRESH stacking — archetypes never bypass the 03 §3 stack, exactly like mutators. **Effect:** per META-T15. **UI surface:** S-02 archetype card hover lists each rider verbatim; the global writes itemize on Org sheet → Overview and in the Reach/Grip/Heat hover breakdowns (03 §3.3 UI contract). **Interactions:** modifier stack (03 §3); Cohesion (03 §6.3); spread overrides (SIM-T19); elections (POL-T08b); IP credit pipeline (04 §1.1); Doctrine pricing (04 §5, TM-T01 multiplicative rule); each META-T10 variant victory is tuned against its own archetype's riders.

TUNING: **META-T15 — Archetype rider matrix (day-0 writes and overrides, all seven, exact)**

| Archetype | Day-0 registry writes (key · op · value · scope) | Non-modifier overrides |
|---|---|---|
| The Syndicate | `windfall.ip.mult` MULT ×1.20 global (the 03 §3.3 / 04 §1.1 committed value); `doctrine.cost.mult:economy` MULT ×0.90 global (the "+Economy synergy") | — |
| The Combine | `doctrine.cost.mult:technology` MULT ×0.80 global (the rate 04 §5.1 defers here); `exposure.gain.mult` MULT ×1.15 global, applied only to Exposure gains whose source is an Operation (`op:*` — failed ops and op-attributed riders, 03 §6.1) | — |
| The Directorate | `operative.cap.add` ADD +2 global (rides the hard max 10, 03 §7.1); `op.success.add` ADD +10 scope `opType:Election Levers`; `election.swing.add` ADD +3 global (consolidates POL-T08b; that table stays authoritative for the swing stack) | — |
| The Order | `ip.gain.mult` MULT ×0.85 global (every IP credit, 04 §1.1 — the "slow IP"); `exposure.gain.mult` MULT ×0.90 global AND `heat.add` ADD −5 global (the "low Exposure", 03 §6.1/§6.4); `doctrine.cost.mult:culture` MULT ×0.85 global (stacks multiplicatively with MEK-BONUS ×0.80 under the TM-T01 ≥50%-of-nominal clamp); `inf.growth.mult` MULT ×1.25 scope `region:10` (Meknara — the 02 §4.10 synergy) | — |
| The Collective | `coh.eq.add` ADD −10 global AND `coh.daily.add` ADD −0.05 global (the 03 §6.3 injection; untended equilibrium ≈ 43.75, so SIGNAL_SATURATION's Cohesion ≥ 40.000 floor stays live; stacks with Mythic's −0.10) | Spread override SIM-T19: propagates by Development tier; routes, W, and chokepoint gates ignored |
| The Dynasty | — (its one write is recomputed, right) | Start region initializes at **Influence 30.000 (Entrenched)** instead of the standard 10.000 Foothold (03 §5.3 override); **size decay:** one `coh.eq.add` modifier, value `−1 × floor(max(0, countEntrenchedPlus − 6) / 3)`, recomputed daily at step 8b (REFRESH, same source) — the ledger of names grows heavier than the names on it |
| The Chorus | — | Spread override SIM-T19: standard graph, W_land = W_sea = W_air = 0.80, receiver K_pop = clamp(Population/120, 0.3, 1.6); **Backlash binding:** `BACKLASH:Media` effects apply at ×0, `BACKLASH:Culture` at ×2 (tag system owned by `upgrades/media.md`; the multipliers are fixed here) |

> New Canon: The META-T15 rider matrix — Syndicate Economy tree ×0.90; Combine Technology ×0.80 and op-scoped Exposure ×1.15; Directorate +2 cap / +10 Levers / +3 swing (POL-T08b consolidated); Order IP ×0.85, Exposure ×0.90, Heat −5, Culture ×0.85, Meknara growth ×1.25; Collective `coh.eq.add −10` / `coh.daily.add −0.05`; Dynasty start Influence 30.000 and `coh.eq.add` −1 per 3 Entrenched+ regions beyond 6; Chorus Backlash ×0 Media / ×2 Culture. All writes route through the 03 §3 registry, PERMANENT, `source: "archetype:<name>"`.

### 6.2 Mutators ("Directives")

**Trigger:** unlocked at the profile's **first victory**; chosen at Org Creation on a new "DIRECTIVES" chip row on S-02 (hidden until unlocked); **max 2 active**; immutable in-run. **Effect:** per META-T11, applied as day-0 modifiers with `source: "mutator:<id>"` through the 03 §3 stack — mutators never bypass the registry. **UI surface:** S-02 chips with exact-effect hovers; chips repeat on the save-slot label, HUD date chip, and S-13 page 1. **Interactions:** per row; class SOFT disables day-bounded seals (§1.1); Weekly Cipher fixes one mutator (§6.3); ACH-56/57.

TUNING: **META-T11 — Region mutators (8)**

| # | Mutator | Class | Exact effect | Systems touched |
|---|---|---|---|---|
| 1 | **Transparent World** | HARD | every region's Controlled-region journalism drip ×1.5 (03 §6.1); all exposé Exposure magnitudes +1.0 | Exposure; 06 exposés. The whole world gets Norvela's conscience. |
| 2 | **Old Grudges** | HARD | on Day 1, the 3 regions with highest Intelligence Activity (ties: canonical index) are seeded Resistance 20.000 (Cell); Martyrdom decay window +30 d (RES-T08) | 06 lifecycle; 03 §4.2. Someone remembers the last organization that tried this. |
| 3 | **Loud World** | HARD | event cadence `K_chaos` ×1.5 (03 §8.3); Flashpoint escalation clocks −2 d (floor 5 d) | 08 events; SIM-T25 |
| 4 | **Hungry Ledger** | HARD | all Doctrine node costs ×1.25 round-up (04 pipeline); start grant +10 IP | 04 economy; Doctrines |
| 5 | **Gray Meridian** | HARD | The Meridian Files threshold 40 → 30 (Mythic stays 25); Disinformation payload ×0.8 | 03 §6.1 ratchet; Operations |
| 6 | **Glass Borders** | SOFT | all three chokepoints (Maylaru Straits, Qassara Canal, Kestrel Air Hub) locked open; route spread multipliers ×1.25 for Influence **and** Resistance spread | 02 routes; 03 §5 spread. Cuts both ways. |
| 7 | **Slow Bloom** | SOFT | Influence base growth ×0.8, Resistance growth ×0.8, all Operation durations ×1.25 | 03 §4.1/§4.2; Operations |
| 8 | **Second Shadow** | HARD | on Days 60, 120, 180 … the region with the player's highest Influence (ties: canonical index) gains Intelligence Activity +8.000 and the oldest active Windfall (if any) despawns | 03 §4.5; Windfalls. A rival service, never named, always punctual. |

> New Canon: The eight mutators, the HARD/SOFT classes, the 2-mutator cap, the S-02 DIRECTIVES row, and unlock at first victory.

### 6.3 Weekly Cipher

**Trigger:** a title-screen entry (below NEW GAME; hidden until the profile's first verdict) offering one fixed setup per real-world week. The only wall-clock read in VEIL — legal because it happens at Org Creation, outside the simulation (03 §2.2 bans clocks *inside* the sim; the run itself is fully seeded). **Effect:** per META-T12; unlimited attempts; **personal best only — no leaderboard, no network** (canon: offline, no server). The week's archetype and mutator are playable that week even if not yet unlocked (temporary access; no permanent unlock). **UI surface:** title entry shows week number, setup chips, personal best; S-13 page 3 gains a "CIPHER SCORE" line on Weekly runs. **Interactions:** achievements (ACH-58/59 and normal earns), assists (Long Fuse suspends scoring; the fixed mutator never does — the setup is identical for every attempt), statistics (`life.weekly.*`).

TUNING: **META-T12 — Weekly Cipher**

| Constant | Value |
|---|---|
| `unixDay` | `floor(deviceUTCms / 86,400,000)` |
| `weekIndex` | `floor((unixDay − 20458) / 7)` — anchor 20458 = Monday 2026-01-05 UTC; weeks roll Monday 00:00 UTC |
| Run seed | `fnv1a32("VEIL-WEEKLY-" + weekIndex)` (03 §2.2 hash) |
| Archetype | chain order index `1 + (weekIndex mod 7)` (canon §5.2 order), temporary access |
| Difficulty | Standard; Brutal when `weekIndex mod 4 == 3` |
| Mutator | META-T11 id `1 + (weekIndex mod 8)`, temporary access, fixed on |
| Start region | canonical region index `1 + ((weekIndex × 5) mod 24)` |
| Score | `V + T + E + L`: V = 1,200 if victory else 0; T = victory ? max(0, 1,400 − daysGoverned) : 0; E = `floor((100 − peakExposure) × 5)`; L = `floor(ipEarned.total ÷ 4)` |
| Record | best score per `weekIndex` + `bestEver`, in `veil.meta`; defeats still score E + L |
| Long Fuse active | run unscored (all other assists score normally) |

> New Canon: The Weekly Cipher — formulas, rotations, scoring, temporary access rule, and its status as the sole permitted wall-clock read.

### 6.4 Legacy Ledger (Marks spending)

**Trigger:** hosted as a footer strip on S-10 Achievements (balance + catalog drawer; 10 delegated "Legacy Marks spending" here); visible from install, purchasable once Marks exist. **Effect:** per META-T13. **Hard rule: nothing sold may write a modifier into the 03 §3 registry or alter any TUNING value — cosmetics and interface convenience only, never power.** Purchases are permanent, profile-wide, refund-free. **UI surface:** S-10 footer; owned cosmetics select in S-12 (skins, mastheads) and S-02 (sigil sets). **Interactions:** achievements (§1 income; ACH-60), UI-T12 conversion (second income), emblem Registrar UI-T04 (sigil sets extend its matrix), news feed (mastheads restyle THE ORBIS WIRE chrome only — 09 owns all wording).

TUNING: **META-T13 — Legacy Ledger catalog**

| Item | Type | Marks | Exact content |
|---|---|---|---|
| The Foundry Set | sigil cosmetics | 20 | +8 emblem shapes in the UI-T04 matrix |
| The Cartouche Set | sigil cosmetics | 20 | +8 emblem glyphs |
| The Meridian Inks | sigil cosmetics | 25 | +6 emblem colors |
| Vellum Atlas | map skin | 45 | aged-vellum terrain/paper texture; canon §5.6 state colors byte-identical |
| Night Desk | map skin | 45 | deep-charcoal desk texture; same color guarantee |
| Blueprint Orbis | map skin | 60 | drafting-linen texture; same color guarantee |
| Broadsheet | masthead style | 25 | THE ORBIS WIRE ticker/archive chrome, serif broadsheet |
| Teletype | masthead style | 25 | monospaced wire-service chrome |
| Gilded Edition | masthead style | 35 | gold-ruled chrome |
| Blood-Red Seal / Verdigris Seal / Gold-Leaf Seal | verdict inks | 15 / 15 / 20 | alternate S-13 stamp inks |
| Brass Ink / Bone Ink | HUD accents | 10 / 10 | HUD accent recolor (never map states) |
| **Opening Docket** | QoL | 30 | at Org Creation, the Day-2 objective draws render for approval; one tap rerolls all three at once. Consumes each slot's **standard ECO-T15 reroll budget** — same power, earlier and in one gesture |
| **Deep Archive** | QoL | 20 | autosave keeps 3 generations instead of 2 (§5.1) |
| **Marginalia** | QoL | 15 | pin up to 3 §2.2 stat rows onto Org sheet → Overview |
| Catalog total | — | **435** | vs. 379 achievement Marks + UI-T12 run conversions — full clearance ≈ a finished profile |

> New Canon: The Legacy Ledger catalog and prices; the never-power rule (no 03-registry writes); Opening Docket consumes the standard reroll budget; Ledger hosted as the S-10 footer.

---

## 7. First-run FTUE gating

**Trigger:** profile state `life.runsCompleted = 0` ("first run") and the unlock events below. **Effect:** locked surfaces render sealed (10 §0.6 locked pattern) or stay hidden per table. **UI surface:** per row. **Interactions:** archetype chain (§6.1), mutators (§6.2), Weekly Cipher (§6.3), tutorial (`14-tutorial.md` owns The Secretary's script and contextual pins — nothing here gates tutorial content).

TUNING: **META-T14 — FTUE gates**

| Surface | First-run state | Unlocks on | Presentation |
|---|---|---|---|
| Archetypes 2–7 (S-02) | locked | canon §5.2 chain wins | sealed cards + unlock line |
| DIRECTIVES row / mutators (S-02) | **hidden** | first victory | row appears with a one-time stamp animation |
| Weekly Cipher (title entry) | **hidden** | first verdict (any) | entry appears below NEW GAME |
| Cipher paste field (S-02) | hidden | first verdict | small CIPHER field, blank = random seed |
| Legacy Ledger (S-10 footer) | visible, sealed | first Legacy Marks earned | hover: "The ledger opens when there is something to spend." |
| Hidden achievements | REDACTED (always, all profiles) | earn | S-10 rule |
| S-11 ALL TIME column | "—" | first completed run | 10 §12 empty state |
| CONTINUE (title) | locked (no save) | first autosave | 10 §2 |
| Difficulties, speeds, manual slots, Dossier Export, all assists | **never gated** | — | all four difficulties from the first run per 10 §4 |

> New Canon: The META-T14 gate set — Weekly Cipher and the Cipher paste field unlock at first verdict; mutators at first victory; the Legacy Ledger at first Marks; nothing else is FTUE-gated.

---

## 8. Consolidation and handoffs

- **Numeric authority here:** META-T01 (achievement tiers), META-T02 (achievement catalog), META-T03 (statistics retention), META-T04 (highlight families), META-T05 (report constants), META-T06 (difficulty master matrix — consolidation; SIM-T23/ECO-T13/RES-T13/RSEV-T03/UI-T12 stay authoritative), META-T07 (assists), META-T08 (save constants), META-T09 (recovery ladder), META-T10 (variant victories), META-T11 (mutators), META-T12 (Weekly Cipher), META-T13 (Legacy Ledger), META-T14 (FTUE gates), META-T15 (archetype rider matrix — fills the "archetype discounts (13-meta)" stub in 16 §13 and joins the 16 §18 grid family) — consolidate into `16-balancing.md`.
- **To `15-architecture.md`:** the §5.2 envelope and full field schema; migration chain; `veil.*` key map; checksum spec; the step-12f variant-victory check and step-13 evaluation bus.
- **To `11-ui-components-animation.md`:** MANDATE progress row, DIRECTIVES chips, highlight card component, Tenure Chart overlays, Ledger footer drawer, unlock stamp animations.
- **To `14-tutorial.md`:** nothing in §7 gates tutorial beats; The Secretary may reference the objectives tray and first Windfall freely on run one.
- **Consumed unchanged:** UI-T11 save slots/labels/export naming; UI-T12 conversion values; SIM-T01 cadence; the six S-11 categories; the S-13 three-page frame; RSEV-T03 timeout rows.

### New Canon recap (merge to `00-canon.md`)

1. Verdict enum incl. seven variant verdicts; step-13/Org-Creation/report evaluation points.
2. Achievement catalog = exactly 66; tier rewards 2/5/10 Legacy Marks; 15 hidden; app-local rarity.
3. Run stat catalog, six daily series, META-T03 retention.
4. Tenure Chart and the five-highlight strip on S-13 page 2; page-3 achievement-Marks line.
5. Slow Burn and Long Fuse assists and their achievement policy.
6. Two-generation rotating autosave + save-on-exit; snapshot-format decision; clipboard export/import; recovery ladder; `veil.*` keys; Cipher format.
7. Variant victories (META-T10), step 12f, MANDATE row, Chorus unlock "Brutal or Mythic".
8. Eight mutators, HARD/SOFT classes, 2-cap, DIRECTIVES row, first-victory unlock.
9. Weekly Cipher formulas, scoring, temporary access, sole wall-clock read.
10. Legacy Ledger catalog, never-power rule, S-10 footer host.
11. META-T14 FTUE gates.
12. The META-T15 archetype rider matrix — exact day-0 registry writes and non-modifier overrides for all seven archetypes (Combine Technology ×0.80, Order IP ×0.85 / Exposure ×0.90, Dynasty Influence 30.000 start and size-scaled `coh.eq.add`, Collective fragile-Cohesion values, Directorate POL-T08b consolidation, Chorus Backlash ×0/×2).
