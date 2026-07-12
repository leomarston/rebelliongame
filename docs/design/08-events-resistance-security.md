# VEIL — 08 Events: Resistance, Security & Intelligence (EVT-RS-01…EVT-RS-60)

> **Owns (per canon §7):** the Resistance, Security & Intelligence slice of the ≈220-event random catalog — 60 events, IDs `EVT-RS-01`…`EVT-RS-60`: emergence, protests, strikes, martyr incidents, defections, moles, double agents, burned assets, exposés, whistleblowers, leak drops, counter-intelligence stings, op-failure aftermaths, safehouse raids, informant networks, and the escalation arcs of **The Meridian Files** and **Commission Aletheia**.
> **Depends on:** `00-canon.md` (names, meters, phases); `03-simulation.md` (event cadence SIM-T26, scheduled-event queue step 3b, Exposure §6.1, Cohesion SIM-T14, ops §7, Flashpoints §9.2, modifier registry §3.3); `06-resistance.md` (network lifecycle, Martyrdom RES-T08, detection RES-T07, exposé aftermath RES-T02); `02-world-atlas.md` (tags, Notables, Corridor Load); `04-influence-economy.md` (IP pricing rules §5.4, ECO-T09); `07-politics-elections.md` (Levers aftermath).
> **Feeds:** `09-news-feed.md` (every event emits a headline hook), `10/11` UI docs (popup specs), `16-balancing.md` (all `TUNING:` tables herein, `RSEV-T01`…`RSEV-T05` plus one per-event effects table each).

These sixty events are the war the player actually feels. The map shows arithmetic; the popups show the nineteen-year-old, the burned courier, and the judge who will not stop asking.

---

## 0. Scope and the shared 08 template

Every event in the 08 family (this catalog and its political/economic siblings) uses one template with eleven fields:

**ID · Name · Category · Trigger (weights/cooldowns) · Scope · Popup type · Headline · Body (max 3 sentences) · Choices (exact effects) · Effects (non-choice payloads) · Frequency class · Interactions.**

> New Canon: The eleven-field 08 event template above is the shared standard for all four `08-events-*.md` catalogs. Body text is capped at 3 sentences; flavor at ≤2 sentences per canon §8.6.

Category vocabulary for this catalog (New Canon, phase-pacing keys consumed by RSEV-T02 only — categories are **not** weightable tags; `event.weight.mult` binds solely to the shared 33-tag registry consolidated in 16 §15):

| Category | Contents |
|---|---|
| `unrest` | emergence flavor, protests, strikes |
| `martyr` | martyr incidents, funerals, recantations |
| `cohesion` | defections, moles, double agents, payroll, internal purges |
| `asset` | burned assets, safehouse losses, Extraction feeders |
| `press` | exposés, investigations, whistleblowers, leak drops |
| `counterintel` | stings, dangles, raids, informant networks |
| `aftermath` | op-failure consequences |
| `reckoning` | The Meridian Files / Commission Aletheia arc |

---

## 1. How RS events enter the simulation

### 1.1 Weighted events (the daily roll)

**Trigger:** 03's daily cadence roll (SIM-T26: `P_event = (0.06 + 0.02 × phaseIndex) × K_chaos`, max 1 weighted popup/day). On a hit, one draw on the `events` stream picks from all *eligible* events across the four 08 catalogs, weighted. **Effect:** `weight = classBase (RSEV-T01) × categoryPhaseMult (RSEV-T02) × Π event.weight.mult:<tag> × (K_chaos if the event is Flashpoint-flagged crisis)`. `<tag>` ranges over the event's shared-registry tags only (the 33-tag vocabulary of 16 §15 — e.g. `expose`, `crisis`, `incident`); the §0 category names are not tags and enter the weight solely as `categoryPhaseMult`. Eligibility = the event's Trigger conditions AND cooldown elapsed AND max/run not reached. **UI surface:** popup queue (canon §5.5); ticker headline on fire. **Interactions:** WSI via K_chaos (03 §6.2); phases via RSEV-T02; Doctrines via `event.weight.mult` writers; every payload lands through the 03 §3 modifier stack.

### 1.2 Arc events (deterministic)

Arc events fire on exact state conditions (e.g., `meridianFormed` flips true), the same day, with **no draw** and **exempt from the 1/day weighted cap** — the same exemption election reports already hold (07 §2.2). Arc popups render full-screen (paper-grain, ink-stamp seal per canon §5.7).

> New Canon: Popup type vocabulary for 08 events is **Info / Choice / Arc**; Arc events are deterministic, draw-free, fire-day-guaranteed, cap-exempt, and full-screen.

### 1.3 Chains (delayed second beats)

A first-beat event may push `scheduledEvent {id, dueDay, context}` into 03's step-3b queue. Chain events fire on their due day (cap-exempt, like Arcs), carry their parent's context (region, chosen option, flags), and are never picked by the weighted roll. This catalog's chains are consolidated in RSEV-T04.

> New Canon: Chain events — scheduled second beats via 03's step-3b queue; cap-exempt; context-carrying; enumerated per catalog in a scheduling registry table.

### 1.4 Choice resolution, defaults, and timeouts

**Trigger:** a Choice popup enters the queue; the simulation does not pause (03 §1.2). **Effect:** if unanswered after the RSEV-T03 timeout (game-days while unpaused), the option marked ◄ applies automatically. On Casual, Choice popups instead auto-pause the simulation (a mercy timer — exactly what Mythic removes per canon §5.3). Sub-rolls printed as `P=x` in an option are one draw each on the `events` stream at resolution (legal per SIM-T03 "choice sub-rolls"). **UI surface:** countdown ring on the popup stamp; the default option carries a faint ink underline. **Interactions:** difficulty (RSEV-T03 row), determinism (03 §2.2), UI popup spec (10/11).

TUNING: **RSEV-T03 — Choice defaults and timeouts**

| Constant | Casual | Standard | Brutal | Mythic |
|---|---|---|---|---|
| Choice timeout (game-days queued, unpaused) | — (sim auto-pauses) | 3 | 3 | 2 |
| Timeout resolution | n/a | ◄default option | ◄default option | ◄default option |
| IP-priced option with insufficient IP | greyed out | greyed | greyed | greyed |
| Operative-priced option with no free Operative | greyed out | greyed | greyed | greyed |

> New Canon: The RSEV-T03 timeout/default rule, including Casual auto-pause and the greying rule for unaffordable options.

### 1.5 Conventions binding every event below

1. **Exposure attribution.** Every Exposure delta is `eventGain` (03 §6.1): The Meridian Files ×1.25 and `K_diff.exposureGain` apply. Deltas listed on region-scoped events are region-attributed (`exposure.region.mult` applies); global-scope deltas are not.
2. **Exposé typing.** Events marked *counts as exposé* trigger RES-T02 exposé aftermath (+0.06 spawn, echo +0.03), SIM-T13's recent-exposé bump (+15), and spawn an exposé Flashpoint. Magnitudes respect canon's +1..+5 band at source.
3. **Deterministic targeting.** Region-scoped weighted events select their region by the rule in their Scope line, with ties broken by lowest canonical region index (03 §0). No extra draw.
4. **Martyrdom grants.** Options marked "Martyrdom +1/−1" add/remove a RES-T08 stack (cap 5, floor 0).
   > New Canon: 08 events may grant or remove Martyrdom stacks where explicitly marked; this extends the RES-T08 trigger list.
5. **Burned-asset spikes.** Options that create `pendingSpike {amount, dueDay}` feed the Extraction op exactly per 03 §7.4; spikes marked "not targetable" fire regardless.
6. **Detection writes.** Options marked "Detection +N (network)" add one-time Detection Score points to the named region's network (RES-T07 scale).
   > New Canon: 08 events may write one-time Detection Score points; this extends RES-T07's accrual sources.
7. **Operative pricing.** Options may occupy (busy, returns) or disable (defection-style, 03 §6.3 precedent) an Operative slot for a stated duration.
   > New Canon: Event options may occupy or disable Operative slots for stated durations.
8. **IP pricing.** All single options cost ≤ 50 IP and honor 04 §5.4 (no repeatable purchase cheaper than the equivalent Doctrine node — every purchasable modifier below is duration-limited, cooldown-gated, or once-per-run).

**Reconciliation with the political/economic catalog (`08-events-political-economic.md`).** The eleven-field template (§0) is shared; frequency-class *constants* are per-catalog tuning (RSEV-T01 here, PE-T01 there — RS classes recur harder because this catalog is the threat's emotional spine), and `16-balancing.md` consolidates them side by side, not merged. The political/economic catalog's 21-day per-region popup courtesy lockout applies to this catalog's **weighted** picks too; Arc and Chain events bypass it (they are consequences, not draws — same exemption both catalogs give second beats).

TUNING: **RSEV-T01 — Frequency classes (defaults; per-event lines override)**

| Class | Base weight | Default cooldown | Default max/run |
|---|---|---|---|
| Common | 100 | 60 d | 4 |
| Uncommon | 60 | 90 d | 3 |
| Rare | 30 | 180 d | 2 |
| Arc | — (deterministic) | — | 1 unless stated |
| Chain | — (scheduled) | — | bound to parent |

TUNING: **RSEV-T02 — Category weight multipliers by phase (the pacing lever)**

| Category | The Quiet Phase | The Pattern Phase | The Reckoning |
|---|---|---|---|
| `unrest` | 1.0 | 1.2 | 1.0 |
| `martyr` | 0.8 | 1.2 | 1.5 |
| `cohesion` | 0.6 | 1.0 | 1.8 |
| `asset` | 0.8 | 1.2 | 1.5 |
| `press` | 1.0 | 1.6 | 1.2 |
| `counterintel` | 0.7 | 1.3 | 1.6 |
| `aftermath` | 1.0 | 1.0 | 1.0 |
| `reckoning` | 0 | 1.0 | 1.8 |

> New Canon: RSEV-T01 frequency classes and RSEV-T02 phase multipliers.

---

## 2. The catalog

Format per event: meta line (Category · Scope · Popup · Frequency), Trigger, Headline, Body, one `TUNING:` effects table, Effects (non-choice payloads), Interactions. ⚖ marks a hard-trade-off Choice (Exposure vs Influence vs Cohesion); the full list is §5.1. All timed effects write modifiers with `source: "event:EVT-RS-NN"`.

### 2.1 Unrest & emergence (EVT-RS-01…10)

#### EVT-RS-01 — Unattributed Friction
**Category** `unrest` · **Scope** region — first region whose Hidden network reaches R ≥ 8 · **Popup** Info · **Frequency** Arc (once/run)
**Trigger.** Deterministic: fires the day any Hidden network first reaches Resistance 8.000 anywhere.
**Headline.** "ANALYSTS FLAG 'STATISTICAL NOISE' IN PROVINCIAL RETURNS"
**Body.** Something in the region is pushing back, and it does not have a name yet. Your analysts recommend watching the erosion row.

TUNING: **EVT-RS-01 — effects**

| Payload | Value |
|---|---|
| Detection Score (that network) | +5 one-time |
| Region panel | "unattributed friction" row highlighted 14 d (tutorialization) |

**Effects.** No Flashpoint; ticker item only.
**Interactions.** Detection (RES-T07 §10 — the UI tell this event teaches); Influence erosion (SIM-T05); tutorial voice (14).

#### EVT-RS-02 — The Mimeograph
**Category** `unrest` · **Scope** region — network that organized to Cell (R crossed 20) within the last 7 d, most recent first · **Popup** Info · **Frequency** Common (w 100 · cd 45 d · max 4/run)
**Trigger.** Weighted; eligible while any network organized to Cell in the trailing 7 d.
**Headline.** "PAMPHLETS WITH NO PRINTER'S MARK CIRCULATE IN {REGION}"
**Body.** The paper is cheap and the argument is not. Someone has decided the region's story needs a second author.

TUNING: **EVT-RS-02 — effects**

| Payload | Value |
|---|---|
| `res.growth.add` (region) | +0.02, 14 d |
| Public Confidence (region) | −1.000 one-time |

**Effects.** Feeds the existing tier-up Flashpoint (badge count +1, clock reset per SIM §9.2).
**Interactions.** Resistance lifecycle (RES-T01); Flashpoints (SIM-T25); news feed (09 `res.tierup` family).

#### EVT-RS-03 — Dockside Walkout
**Category** `unrest` · **Scope** region — **Solmara** · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 120 d · max 2/run)
**Trigger.** Weighted; eligible when Solmara Influence ≥ 25 AND Economy ≥ 45.
**Headline.** "HARBOR CREWS DROP HOOKS AT DAWN"
**Body.** The port that pays your patronage ladder has stopped moving. The crews want wages; their organizers want an audience.

TUNING: **EVT-RS-03 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Pay the crews quietly | 20 IP | Stability +2.000; `econ.monthly.add −1` (Solmara) 30 d | none |
| B — Break it with hired muscle | — | Stability −3.000; PC −4.000; `res.growth.add +0.05` (Solmara) 60 d; Martyrdom +1 (Solmara) | schedules EVT-RS-04 at +10 d |
| C — Let it run its course ◄ | — | Stability −2.000; `econ.monthly.add −2` (Solmara) 60 d; `res.growth.add +0.03` (Solmara) 30 d | schedules EVT-RS-04 at +10 d if Solmara Stability < 45 on that day |

**Effects.** Crisis Flashpoint (Solmara) on fire.
**Interactions.** Economy→Stability loop (SIM-T09/T10); Martyrdom (RES-T08); Solmara patronage bonus (02 §4.3); General Strike precedent pricing (RES-T11).

#### EVT-RS-04 — The Docker's Ballad
**Category** `unrest` · **Scope** region — Solmara (inherited) · **Popup** Info · **Frequency** Chain (parent EVT-RS-03)
**Trigger.** Chain — scheduled by EVT-RS-03 per its table.
**Headline.** "A SONG FROM THE QUAYS IS EVERYWHERE THIS WEEK"
**Body.** Somebody set the walkout to music. It rhymes, which is worse.

TUNING: **EVT-RS-04 — effects**

| Payload | Value |
|---|---|
| PC (Solmara) | −2.000 one-time |
| `res.growth.add` (Solmara) | +0.04, 30 d |
| If parent choice was B | additionally Exposure +1.0 (region-attributed; footage of the muscle) |

**Effects.** Ticker headline; no new Flashpoint.
**Interactions.** Culture Doctrine counterplay (memetic engineering, canon §3.4); Exposure (03 §6.1); Martyrdom echo (RES-T08).

#### EVT-RS-05 — Wage Winter
**Category** `unrest` · **Scope** region — **Ostrenia** · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 150 d · max 2/run)
**Trigger.** Weighted; eligible when Ostrenia Resistance ≥ 20 OR Ostrenia Stability < 45.
**Headline.** "FOUNDRY TOWNS VOTE TO FREEZE THE LINE"
**Body.** The unions remember every promise made across three ownership changes. This is the prologue the Long Winter storyline warned about.

TUNING: **EVT-RS-05 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Fund the settlement | 25 IP | Stability +4.000; `res.growth.mult ×0.9` (Ostrenia) 60 d | none |
| B — Back the owners | — | Influence +3.000 (Ostrenia); PC −4.000; `res.growth.add +0.06` (Ostrenia) 60 d | none |
| C — Stay out ◄ | — | Stability −2.000; `econ.monthly.add −2` (Ostrenia) 60 d | none |

**Effects.** Crisis Flashpoint (Ostrenia).
**Interactions.** Ostrenia Rust Dividend & Long Winter Strike storyline (02 §4.6); resistance growth (SIM-T07); Economy (SIM-T10).

#### EVT-RS-06 — March of Empty Pots
**Category** `unrest` · **Scope** region — highest (50 − Stability) among regions with R ≥ 20 · **Popup** Choice · **Frequency** Common (w 100 · cd 60 d · max 4/run)
**Trigger.** Weighted; eligible while any region has R ≥ 20 AND Stability < 50.
**Headline.** "KITCHENWARE AS ARGUMENT IN {REGION}"
**Body.** Nobody organizes hunger; it organizes them.

TUNING: **EVT-RS-06 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Permit it, then co-opt the organizers | 10 IP | PC +2.000; `res.growth.add +0.02` (region) 14 d | none |
| B — Disperse by force | — | Stability +2.000; PC −4.000; `res.growth.add +0.06` (region) 30 d; Exposure +0.5 (region-attributed — the footage travels) | none |
| C — Ignore it ◄ | — | Stability −2.000; `res.growth.add +0.03` (region) 14 d | none |

**Effects.** Feeds/creates crisis Flashpoint (region).
**Interactions.** `civic-protest` tag (+20% growth, 02 §2); Stability→WSI (SIM-T15); Media Blitz counterplay (RES-T11).

#### EVT-RS-07 — Feed Timeline Rising
**Category** `unrest` · **Scope** region — **Mbaza** · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 120 d · max 2/run)
**Trigger.** Weighted; eligible when Mbaza Resistance ≥ 20.
**Headline.** "A HASHTAG BECOMES A CROWD BECOMES A CAMP"
**Body.** Mbaza's median citizen is nineteen and streaming. The camp outside the port authority grew faster than the master plan, like everything else here.

TUNING: **EVT-RS-07 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Throttle the platforms (requires ≥1 Technology Doctrine node) | — | Stability +2.000; PC −5.000; Exposure +1.0 (region-attributed); `res.growth.add +0.04` (Mbaza) 30 d | none |
| B — Flood the feeds with counter-content | 15 IP | PC +3.000; `res.growth.mult ×0.9` (Mbaza) 30 d | none |
| C — Let it burn out ◄ | — | Stability −4.000; `res.growth.add +0.06` (Mbaza) 21 d | none |

**Effects.** Crisis Flashpoint (Mbaza).
**Interactions.** `youth-bulge`/`civic-protest` tags (02 §4.18); Technology Doctrine gating (canon §3.4); Exposure (03 §6.1).

#### EVT-RS-08 — A Crore of Candles
**Category** `unrest` · **Scope** region — **Chandara** · **Popup** Choice · **Frequency** Rare (w 30 · cd 240 d · max 1/run)
**Trigger.** Weighted; eligible when Chandara Resistance ≥ 40.
**Headline.** "TEN MILLION LIGHTS AND NOT ONE PERMIT"
**Body.** Chandara does not do small. The candlelight march is visible from the weather satellites, which is a sentence your analysts wrote twice to make sure.

TUNING: **EVT-RS-08 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Shadow-fund a rival cause to split the street | 20 IP | `res.growth.add −0.03` (Chandara) 30 d; Exposure +0.5 (region-attributed) | none |
| B — Have your proxies salute it | — | PC +2.000; Influence −2.000 (Chandara); Cohesion +1.000 | none |
| C — Nothing ◄ | — | Stability −2.000; `res.growth.add +0.04` (Chandara) 21 d | none |

**Effects.** Crisis Flashpoint (Chandara); WSI dent via Chandara's population weight (06 §12.4 worked example).
**Interactions.** WSI (SIM-T15); Ember slate math if an election is near (RES-T12); Cohesion (SIM-T14).

#### EVT-RS-09 — General Strike Ballot
**Category** `unrest` · **Scope** region — highest-R region with a Front (R ≥ 60) · **Popup** Choice · **Frequency** Uncommon (w 60 · cd 90 d · max 3/run)
**Trigger.** Weighted; eligible while any region hosts a Front.
**Headline.** "FEDERATION BALLOTS ON A TOTAL STOPPAGE"
**Body.** The count is Serot the 14th; the outcome is not in doubt unless someone makes it doubtful.

TUNING: **EVT-RS-09 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Bribe the count | 15 IP | any pending General Strike telegraph in region cancels (06 §3.1); Exposure +1.0 (region-attributed) | none |
| B — Concede a wage board | — | Stability +3.000; `econ.monthly.add −1` (region) 90 d; `res.growth.add −0.02` (region) 60 d | none |
| C — Prepare and endure ◄ | — | `stab.daily.add +0.10` (region) 21 d (pre-positioned logistics) | none |

**Effects.** Amber tint on the region's Flashpoint for 7 d (telegraph-flavor).
**Interactions.** Telegraph system (06 §3.1); General Strike payload (RES-T03); Economy (SIM-T10).

#### EVT-RS-10 — The Quiet Quarter
**Category** `unrest` · **Scope** region — highest-Stability Entrenched+ region with R = 0 and Stability ≥ 65 · **Popup** Info · **Frequency** Common (w 100 · cd 90 d · max 3/run)
**Trigger.** Weighted; eligible while any such region exists.
**Headline.** "NOTHING HAPPENED IN {REGION} AGAIN TODAY"
**Body.** Ninety days without an incident. The absence of noise is your most expensive product, and nobody will ever thank you for it.

TUNING: **EVT-RS-10 — effects**

| Payload | Value |
|---|---|
| PC (region) | +2.000 one-time |
| `stab.daily.add` (region) | +0.05, 14 d |

**Effects.** None else — deliberately; the irony is that rising PC hardens K_P (SIM-T04) against your own growth.
**Interactions.** Public Confidence (SIM-T12); Influence damping K_P (SIM-T04); news feed silence-as-information rule (06 §12.3).

### 2.2 Martyrdom (EVT-RS-11…15)

#### EVT-RS-11 — Death in Custody
**Category** `martyr` · **Scope** region — most recent qualifying Counter-Sweep · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 120 d · max 3/run)
**Trigger.** Weighted; eligible when a Counter-Sweep resolved success in a region within the trailing 14 d AND the RES-T08 grievance test reads unhealed there.
**Headline.** "DETAINEE FROM LAST WEEK'S SWEEP DIES IN CELL 4"
**Body.** The coroner's draft says cardiac event; the corridor cameras say the draft is optimistic. The family has already been to a newspaper.

TUNING: **EVT-RS-11 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Stage an independent inquiry | 15 IP | PC +2.000; Exposure +1.0 (region-attributed — the inquiry finds threads); Martyrdom +0 (prevented) | none |
| B — Bury it | — | Exposure +2.0 region-attributed (+1.0 more if region has `press-freedom`); Martyrdom +1; `res.growth.add +0.05` (region) 30 d | schedules EVT-RS-12 at +6 d |
| C — Feed a scapegoat officer to the courts ◄ | — | Cohesion −3.000 (the service watches its own get eaten); PC +1.000; Martyrdom +1 | schedules EVT-RS-12 at +6 d |

**Effects.** Crisis Flashpoint (region).
**Interactions.** Martyrdom (RES-T08 — this event extends its trigger list per §1.5.4); Counter-Sweep second-order costs (RES-T11); Cohesion (SIM-T14); Exposure (03 §6.1).

#### EVT-RS-12 — The Funeral March
**Category** `martyr` · **Scope** region (inherited) · **Popup** Info · **Frequency** Chain (parent EVT-RS-11)
**Trigger.** Chain — scheduled by EVT-RS-11 B/C at +6 d.
**Headline.** "THIRTY THOUSAND WALK BEHIND ONE COFFIN"
**Body.** The procession route was not agreed with anyone. It did not need to be.

TUNING: **EVT-RS-12 — effects**

| Payload | Value |
|---|---|
| Stability (region) | −3.000 one-time |
| `res.growth.add` (region) | +0.06, 21 d |
| If region has `civic-protest` | PC −2.000 one-time additionally |

**Effects.** Crisis Flashpoint (region; clock reset if one exists).
**Interactions.** Martyrdom spawn bonus (RES-T02); tags (02 §2); Flashpoint escalation (SIM-T25).

#### EVT-RS-13 — The Seminarian
**Category** `martyr` · **Scope** region — **Meknara** · **Popup** Choice ⚖ · **Frequency** Rare (w 30 · cd 300 d · max 1/run)
**Trigger.** Weighted; eligible when Meknara Influence ≥ 40 AND Meknara Resistance ≥ 20.
**Headline.** "A STUDENT BURNS HIMSELF BEFORE THE ARCHIVES"
**Body.** Brother Yunas Kel, twenty-two, left a four-line note about who really runs the Curatorium. Moral authority is Meknara's export commodity, and it has just been weaponized.

TUNING: **EVT-RS-13 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Honor him through your captured clerics | — | PC +3.000; Influence −3.000 (Meknara — the gesture reads as guilt); `res.growth.add −0.02` (Meknara) 30 d; Martyrdom +0 | none |
| B — Censor all coverage | — | Exposure +2.0 (region-attributed); `res.growth.add +0.04` (Meknara) 30 d; Martyrdom +1 | none |
| C — A quiet stipend to the family ◄ | 10 IP | PC +1.000; Martyrdom +0 | none |

**Effects.** Crisis Flashpoint (Meknara).
**Interactions.** Meknara moral authority / Curatorium (02 §4.10); Culture Doctrine synergy (canon §5.2 The Order); Martyrdom (RES-T08).

> New Canon: Named minor figure **Brother Yunas Kel** (Meknara seminarian martyr).

#### EVT-RS-14 — Portrait Stencils
**Category** `martyr` · **Scope** region — highest Martyrdom stacks (≥ 2) · **Popup** Info · **Frequency** Common (w 100 · cd 60 d · max 4/run)
**Trigger.** Weighted; eligible while any region holds Martyrdom ≥ 2.
**Headline.** "THE SAME FACE, EVERY UNDERPASS, OVERNIGHT"
**Body.** You neutralized a person and received a symbol in exchange. The exchange rate is poor.

TUNING: **EVT-RS-14 — effects**

| Payload | Value |
|---|---|
| `res.growth.add` (region) | +0.03, 21 d |
| `res.growth.add` (adjacent region with highest 03 spread score) | +0.02, 21 d |

**Effects.** Ticker headline (09 `res.hydra.respawn` family).
**Interactions.** Martyrdom (RES-T08); adjacency/spread (SIM-T18); news feed (09).

#### EVT-RS-15 — The Recantation
**Category** `martyr` · **Scope** region — Martyrdom ≥ 1 AND Influence ≥ 60, highest Influence first · **Popup** Choice · **Frequency** Rare (w 30 · cd 180 d · max 2/run)
**Trigger.** Weighted; eligible while any such region exists.
**Headline.** "MARTYR'S CLOSEST FRIEND: 'WE WERE WRONG'"
**Body.** Your Media assets midwifed the interview; the grief in it is real, which is why it works.

TUNING: **EVT-RS-15 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Amplify it everywhere | 10 IP | Martyrdom −1 (region); PC −1.000 (cynics smell production); Exposure +0.5 (region-attributed) | none |
| B — Let it breathe on its own ◄ | — | `res.growth.mult ×0.9` (region) 30 d | none |

**Effects.** None else.
**Interactions.** Martyrdom decay (RES-T08); Media Doctrine (canon §3.4); Public Confidence (SIM-T12).

### 2.3 The interior — Cohesion, defections, moles, doubles (EVT-RS-16…24)

#### EVT-RS-16 — Exit Interview
**Category** `cohesion` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Common (w 100 · cd 75 d · max 4/run)
**Trigger.** Weighted; eligible when Cohesion < 45.
**Headline.** "A SENIOR HANDLER REQUESTS 'A LIFE'"
**Body.** Fourteen years, three continents, zero mistakes, and now a letter asking to keep bees somewhere with weather. People leave organizations; they do not usually get to leave yours.

TUNING: **EVT-RS-16 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Golden parachute | 20 IP | Cohesion +2.000 | none |
| B — Let them walk, unpaid | — | Cohesion −2.000; Exposure +1.0 (global — they talk, eventually, to someone) | none |
| C — Reassign to a quiet desk ◄ | — | Cohesion −1.000; `op.success.add −2` (global) 30 d (a distracted service) | none |

**Effects.** None else.
**Interactions.** Cohesion (SIM-T14); op success math (SIM-T20 §7.3); Exposure (03 §6.1).

#### EVT-RS-17 — The Vanishing
**Category** `cohesion` · **Scope** region — highest Intelligence Activity among Entrenched+ regions · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 90 d · max 3/run)
**Trigger.** Weighted; eligible when Cohesion < 35.
**Headline.** "REGIONAL CHIEF MISSES THREE CHECK-INS"
**Body.** Her safe is open, her files are gone, and her cat has been fed through Thursday. She planned this.

TUNING: **EVT-RS-17 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Intercept (Extraction posture) | — | creates `pendingSpike {+6.0, due +5 d}` (Extraction-targetable); ops launcher deep-link opens | schedules EVT-RS-18 at +20 d if the spike fires |
| B — Character assassination first | 15 IP | spike created at +3.0 instead (targetable); Cohesion −2.000 (colleagues watch you shred a friend) | schedules EVT-RS-18 at +20 d if the spike fires |
| C — Let it ride ◄ | — | creates `pendingSpike {+6.0, due +5 d}` (targetable) | schedules EVT-RS-18 at +20 d if the spike fires |

**Effects.** Ticker headline; Org button flashes red (SIM-T14 UI precedent).
**Interactions.** Extraction op economy (03 §7.4, ECO-T09); Cohesion (SIM-T14); Meridian follow-through (EVT-RS-18).

#### EVT-RS-18 — Memoirs of a Ghost
**Category** `cohesion` · **Scope** global · **Popup** Info · **Frequency** Chain (parent EVT-RS-17)
**Trigger.** Chain — scheduled by EVT-RS-17 at +20 d; fires only if the parent's spike fired (was not extracted or cancelled).
**Headline.** "'I KEPT THE RECEIPTS': AN INSIDER SPEAKS"
**Body.** The prose is bad; the appendices are not.

TUNING: **EVT-RS-18 — effects**

| Condition | Effect |
|---|---|
| `meridianFormed = false` | Exposure +2.0 (global); Cohesion −2.000 |
| `meridianFormed = true` | Exposure +3.0 (global); Cohesion −2.000 |

**Effects.** Counts as exposé for RES-T02 aftermath in the parent's region.
**Interactions.** The Meridian Files ratchet (03 §6.1); Cohesion (SIM-T14); exposé aftermath (RES-T02).

#### EVT-RS-19 — Payroll Audit
**Category** `cohesion` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Common (w 100 · cd 90 d · max 3/run)
**Trigger.** Weighted; eligible when IP ≥ 150 AND Cohesion < 55.
**Headline.** "INTERNAL LEDGER REVIEW LANDS ON YOUR DESK"
**Body.** The organization runs on belief and on-time deposits, in that order on good months only.

TUNING: **EVT-RS-19 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Bonus round | 25 IP | Cohesion +4.000 | none |
| B — Austerity ◄ | — | Cohesion −1.000 | none |
| C — Creative accounting | — | IP +10; Exposure +1.0 (global — the ledger has a shape) | none |

**Effects.** None else.
**Interactions.** IP economy (04 §5.4 — priced above the funded-payroll C_eq bonus it mimics); Cohesion (SIM-T14); Exposure (03 §6.1).

#### EVT-RS-20 — The Anomaly
**Category** `cohesion` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 150 d · max 2/run)
**Trigger.** Weighted; eligible when `aletheiaFormed` OR ≥ 3 regions have Intelligence Activity ≥ 60.
**Headline.** "COUNTER-INTEL FLAGS A PATTERN IN OUR OWN TRAFFIC"
**Body.** Four operations, four soft failures, one common access list. Either the world got lucky four times, or someone on the list is not yours anymore.

TUNING: **EVT-RS-20 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Full internal investigation | — | Cohesion −4.000 (suspicion corrodes) | schedules EVT-RS-21 at +14 d, flag `hunt` |
| B — Quiet surveillance | 15 IP | Cohesion −1.000 | schedules EVT-RS-21 at +14 d, flag `quiet` |
| C — Refuse to eat your own ◄ | — | `exposure.daily.add +0.05` (global) 60 d (the leak keeps dripping) | none |

**Effects.** None else.
**Interactions.** Cohesion (SIM-T14); Exposure daily budget (03 §6.1); the mole chain (EVT-RS-21/22/23).

#### EVT-RS-21 — The Mole
**Category** `cohesion` · **Scope** global · **Popup** Info · **Frequency** Chain (parent EVT-RS-20)
**Trigger.** Chain — scheduled by EVT-RS-20 A/B at +14 d. One sub-roll: P(mole is real) = 0.6.
**Headline.** "INTERNAL REVIEW CONCLUDES" (variant subheads below)
**Body.** The answer arrives in a sealed folder, which you read twice.

TUNING: **EVT-RS-21 — effects**

| Variant | Effect |
|---|---|
| Real + `hunt` | mole caught: cancel any EVT-RS-20-C drip; Cohesion +2.000 (relief); Intelligence Activity −5.000 in the region with highest A |
| Real + `quiet` | mole identified, not arrested: schedules EVT-RS-22 at +3 d, flag `turned-candidate` |
| Not real + `hunt` | a loyal officer was burned: Cohesion −3.000 |
| Not real + `quiet` | Cohesion −1.000 |

**Effects.** Ticker headline (vague wording; 09 owns it).
**Interactions.** Cohesion (SIM-T14); Intelligence Activity (SIM-T13); the double-agent branch (EVT-RS-22).

#### EVT-RS-22 — The Turned Coat
**Category** `cohesion` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Rare (w 30 · cd 180 d · max 2/run) — also fires as Chain from EVT-RS-21
**Trigger.** Weighted; eligible when `aletheiaFormed` (a Commission field officer offers to double) — OR Chain per EVT-RS-21.
**Headline.** "THE MOLE OFFERS TO WORK FOR US INSTEAD"
**Body.** Everyone at this table has two employers now except you, and the mole finds that funny.

TUNING: **EVT-RS-22 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Run them back as a double agent | — | `exposure.daily.add −0.08` (global) 90 d | schedules EVT-RS-23 at +30 d |
| B — Trade them away, loudly | — | Exposure +1.0 (global); Cohesion +2.000 (the ranks like clean endings) | none |
| C — Terminate ◄ | — | Cohesion −2.000; Intelligence Activity +5.000 in the region with highest A (handlers notice silence) | none |

**Effects.** None else.
**Interactions.** Exposure suppression economy (03 §6.1 reductions); Cohesion (SIM-T14); Commission Aletheia arc (§2.8).

#### EVT-RS-23 — Double Exposure
**Category** `cohesion` · **Scope** global · **Popup** Info · **Frequency** Chain (parent EVT-RS-22)
**Trigger.** Chain — scheduled by EVT-RS-22-A at +30 d. One sub-roll: P(channel holds) = 0.5.
**Headline.** "PRODUCT REVIEW: THE DOUBLE'S TAKE" (variants below)
**Body.** Either you have been reading their mail for a month, or they have been writing yours.

TUNING: **EVT-RS-23 — effects**

| Variant | Effect |
|---|---|
| Holds (P = 0.5) | Exposure −2.0 one-time (global; applied through the −0.5/day net-decline cap as `exposure.daily.add −0.5` for 4 d); Cohesion +1.000 |
| Blown (P = 0.5) | they were a triple: Exposure +4.0 (global); Cohesion −3.000; `intel.daily.add +0.15` (global) 30 d |

**Effects.** EVT-RS-22-A's `exposure.daily.add −0.08` modifier is removed on either variant.
**Interactions.** Exposure decline cap (03 §6.1); Intelligence Activity (SIM-T13); Cohesion (SIM-T14).

#### EVT-RS-24 — Family Matters
**Category** `cohesion` · **Scope** region — highest-R Defiant region (R ≥ 60) · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 120 d · max 2/run)
**Trigger.** Weighted; eligible while any region is Defiant AND ≥ 1 op is active.
**Headline.** "AN OPERATIVE'S SISTER IS IN A FRONT'S HOLDING CELL"
**Body.** The Front knows exactly whose sister she is. So does your Operative, who has stopped sleeping.

TUNING: **EVT-RS-24 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Trade a captured courier for her | — | `res.growth.add +0.02` (region) 30 d; Cohesion +3.000 | none |
| B — The organization does not negotiate ◄ | — | Cohesion −3.000; `op.success.add −5` (global) 21 d | none |
| C — Snatch operation | 12 IP; occupies 1 Operative 5 d | sub-roll P = 0.65: success → Cohesion +4.000; failure → Exposure +2.0 (region-attributed) | none |

**Effects.** None else.
**Interactions.** Operative pool (03 §7.1); Cohesion (SIM-T14); resistance leverage (06 §7 — a Front that takes hostages is a Front with a Quartermaster's instincts).

### 2.4 Burned assets — the Extraction feed (EVT-RS-25…28)

#### EVT-RS-25 — Burn Notice
**Category** `asset` · **Scope** region — highest Intelligence Activity among regions with A ≥ 55 AND Influence ≥ 25 · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 75 d · max 3/run)
**Trigger.** Weighted; eligible while any such region exists.
**Headline.** "OUR STATION IN {REGION} IS BLOWN"
**Body.** The asset's cover lasted six years and one careless lunch. Counter-intelligence is watching the apartment; the question is whether you get there before the confession does.

TUNING: **EVT-RS-25 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Go get them | — | creates `pendingSpike {+6.0, due +5 d}` (Extraction-targetable); Extraction launcher deep-link opens | schedules EVT-RS-26 at +6 d if the spike fires |
| B — Abandon the asset ◄ | — | creates `pendingSpike {+6.0, due +5 d}` (targetable, but the abandonment is on the record) | schedules EVT-RS-26 at +6 d if the spike fires; RS-26 adds Cohesion −2.000 extra |
| C — Buy silence through cutouts | 30 IP | spike created at +2.0, **not targetable** (it simply fires small); Cohesion −1.000 | none |

**Effects.** Crisis Flashpoint (region).
**Interactions.** Extraction op (SIM-T20/T22 — 5-day duration races the 5-day fuse by design); Cohesion (SIM-T14); Intelligence Activity (SIM-T13).

#### EVT-RS-26 — The Confession Tapes
**Category** `asset` · **Scope** region (inherited) · **Popup** Info · **Frequency** Chain (parent EVT-RS-25)
**Trigger.** Chain — scheduled by EVT-RS-25 A/B at +6 d; fires only if the spike fired unextracted.
**Headline.** "DETAINED 'CONSULTANT' NAMES NAMES ON CAMERA"
**Body.** They kept your secrets for six years and their own for six hours.

TUNING: **EVT-RS-26 — effects**

| Condition | Effect |
|---|---|
| Always | Cohesion −2.000; `intel.daily.add +0.10` (region) 30 d |
| Parent choice was B | Cohesion −2.000 additional (the ranks saw you leave someone behind) |
| `meridianFormed = true` | Exposure +1.0 (region-attributed; the consortium picks up the tape) |

**Effects.** Ticker headline; the parent's Flashpoint escalates once immediately (SIM-T25 botch-type: Intelligence Activity +10.000).
**Interactions.** Cohesion (SIM-T14); Flashpoint escalation (SIM-T25); The Meridian Files (03 §6.1).

#### EVT-RS-27 — The Canal Manifest
**Category** `asset` · **Scope** region — **Qassara** · **Popup** Choice · **Frequency** Rare (w 30 · cd 240 d · max 1/run)
**Trigger.** Weighted; eligible when Qassara Influence ≥ 25.
**Headline.** "CUSTOMS SEIZES A COURIER'S MANIFEST AT THE CANAL"
**Body.** Forty containers, one false floor, and a ledger that reads like your org chart if you squint. The harbormaster is accepting bids on his memory.

TUNING: **EVT-RS-27 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Pay the harbormaster | 20 IP | none further | none |
| B — Sink the inspection boat | — | Stability −2.000 (Qassara); Exposure +2.0 (region-attributed) | none |
| C — Let the manifest surface ◄ | — | creates `pendingSpike {+6.0, due +5 d}` (Extraction-targetable — the names on the manifest) | none |

**Effects.** Crisis Flashpoint (Qassara).
**Interactions.** Qassara Canal chokepoint (SIM-T18 — a Qassara sliding toward Defiant flips the gate); Extraction economy (03 §7.4); Sovereign Ledger storyline (02 §4.9).

#### EVT-RS-28 — Safehouse Cold
**Category** `asset` · **Scope** region — highest Intelligence Activity among Entrenched+ regions · **Popup** Choice · **Frequency** Rare (w 30 · cd 150 d · max 2/run)
**Trigger.** Weighted; eligible when `aletheiaFormed` OR ≥ 2 pendingSpikes have fired this run.
**Headline.** "SAFEHOUSE NINE HAS NOT ANSWERED IN NINE DAYS"
**Body.** Protocol says silence means compromised. Sentiment says silence means the radio broke. Protocol has better actuarial tables.

TUNING: **EVT-RS-28 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Send a wellness team | 8 IP; occupies 1 Operative 3 d | sub-roll P = 0.5: fine → Cohesion +2.000; surveilled → Intelligence Activity +8.000 (region); Exposure +1.0 (region-attributed) | none |
| B — Cauterize: cut all contact ◄ | — | Cohesion −1.000; `inf.growth.add −0.05` (region) 30 d (holes in the network) | none |

**Effects.** None else.
**Interactions.** Operative pool (03 §7.1); Influence growth (SIM-T04); Cohesion (SIM-T14).

### 2.5 The press war — exposés, whistleblowers, leak drops (EVT-RS-29…38)

#### EVT-RS-29 — The Shell Game
**Category** `press` · **Scope** region — **Arlenne** · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 150 d · max 2/run)
**Trigger.** Weighted; eligible when Arlenne is not Controlled AND ≥ 6 regions are Entrenched+. *Counts as exposé.*
**Headline.** "FINANCE DAILY MAPS A LATTICE OF NOBODY'S COMPANIES"
**Body.** Fourteen shells, one auditor of record, zero beneficial owners. Arlenne's regulators read the same paper you do, at breakfast, with pens.

TUNING: **EVT-RS-29 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Litigate it into the ground | 25 IP | Exposure +1.0 (region-attributed); PC −1.000 (Arlenne — the lawsuit is the confession) | none |
| B — Buy the masthead | 40 IP | Exposure +1.0 (region-attributed); `exposure.region.mult ×0.7` (Arlenne) 90 d | none |
| C — Ride it out ◄ | — | Exposure +3.0 (region-attributed) | none |

**Effects.** Exposé Flashpoint (Arlenne); RES-T02 aftermath applies.
**Interactions.** Wealthy-press drip (03 §6.1 — Arlenne is a drip engine); Disinformation stacking (`exposure.region.mult` products, SIM-T22); Clearing Rooms bonus (02 §4.1).

#### EVT-RS-30 — The Open Ledger Query
**Category** `press` · **Scope** region — **Norvela** · **Popup** Choice ⚖ · **Frequency** Rare (w 30 · cd 240 d · max 2/run)
**Trigger.** Weighted; eligible when Norvela Influence ≥ 10. *Counts as exposé on the B-failure branch only.*
**Headline.** "STATUTORY AUDIT REACHES A FOUNDATION YOU FUND"
**Body.** In Norvela the paperwork is the state religion, and your front NGO has just been asked to pray in public.

TUNING: **EVT-RS-30 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Dissolve the front tonight | — | Influence −4.000 (Norvela); Exposure +0.5 (region-attributed) | none |
| B — Falsify the filings | — | sub-roll P = 0.6: clean → none; caught → Exposure +3.0 (region-attributed; exposé Flashpoint) | none |
| C — Comply, partially ◄ | — | Exposure +1.0 (region-attributed); Influence −2.000 (Norvela) | none |

**Effects.** None else.
**Interactions.** Norvela hardest-entry identity (canon §4, Glass Charter 02 §4.2); Exposure (03 §6.1); Influence (SIM-T04).

#### EVT-RS-31 — Bylines and Basements
**Category** `press` · **Scope** region — region of the most recent exposé in the trailing 30 d; else highest drip contributor (03 §6.1 w_r) · **Popup** Choice · **Frequency** Common (w 100 · cd 60 d · max 4/run)
**Trigger.** Weighted; eligible when any exposé fired in the trailing 30 d OR Exposure ≥ 25.
**Headline.** "PROVINCIAL REPORTER REQUESTS SEVEN LAND-REGISTRY FILES"
**Body.** She works nights, owns a bicycle, and has subpoenaed nothing because she has needed to subpoena nothing. Her editor thinks she is chasing a zoning story.

TUNING: **EVT-RS-31 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Mark her | — | she becomes a hostile Notable (valid Leverage Dossier target, SIM-T20) for 21 d | schedules EVT-RS-32 at +21 d |
| B — Feed her a decoy story | 15 IP | flag `decoy` | schedules EVT-RS-32 at +21 d |
| C — Ignore ◄ | — | none now | schedules EVT-RS-32 at +21 d |

**Effects.** None else — the dread is the effect.
**Interactions.** Leverage Dossier targeting (SIM-T20/T22); The Meridian Files (EVT-RS-32); RES-T11's "a neutralized journalist is exactly what The Meridian Files eats."

#### EVT-RS-32 — Print Run
**Category** `press` · **Scope** region (inherited) · **Popup** Info · **Frequency** Chain (parent EVT-RS-31)
**Trigger.** Chain — scheduled by EVT-RS-31 at +21 d. *Counts as exposé in the published variants.*
**Headline.** "SUNDAY EDITION: 'WHO OWNS THE REGISTRY?'" (variants below)
**Body.** Either the story runs, or the absence of the reporter becomes the story.

TUNING: **EVT-RS-32 — effects**

| Variant | Effect |
|---|---|
| Journalist neutralized (Dossier success before due day) + `meridianFormed` | Exposure +2.0 (region-attributed — the colleague's disappearance becomes the story); `res.growth.add +0.03` (region) 30 d |
| Journalist neutralized + not `meridianFormed` | `res.growth.add +0.03` (region) 30 d |
| `decoy` fed | Exposure +1.0 (region-attributed); exposé Flashpoint |
| Untouched | Exposure +2.0 (region-attributed); exposé Flashpoint; RES-T02 aftermath applies |

**Effects.** Per variant table.
**Interactions.** Martyrdom-adjacent journalist logic (RES-T11); exposé aftermath (RES-T02); Meridian ratchet (03 §6.1).

#### EVT-RS-33 — The Alumni Letter
**Category** `press` · **Scope** region — **Kestrel Isles** · **Popup** Choice · **Frequency** Rare (w 30 · cd 300 d · max 1/run)
**Trigger.** Weighted; eligible when Kestrel Isles Influence ≥ 25 AND `meridianFormed`.
**Headline.** "RETIRED OFFICERS: 'THERE IS A SIGNATURE IN THE NOISE'"
**Body.** Air Marshal (ret.) Colm Verrick and eleven pensioned spies publish an open letter describing, with terrible accuracy, a pattern with a signature. Old intelligence powers do not forget tradecraft; they retire it.

TUNING: **EVT-RS-33 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Recruit Verrick | 30 IP | `op.success.add +3, scope opType:Counter-Sweep` (global) 360 d; Exposure +1.0 (region-attributed — the lunch was seen) | none |
| B — Dismiss as nostalgia ◄ | — | Exposure +1.0 (region-attributed) | none |
| C — Mark Verrick | — | Verrick becomes a hostile Notable (Dossier target) 30 d; on neutralization SIM-T22's spymaster payload applies (`intel.daily.add −0.30` Kestrel Isles 90 d) but Exposure +2.0 (region-attributed) fires with it | none |

**Effects.** Ticker headline.
**Interactions.** Signals College bonus (02 §4.4); Leverage Dossier payloads (SIM-T22); Meridian synergy (03 §6.1).

> New Canon: Named minor figure **Air Marshal (ret.) Colm Verrick** (Kestrel Isles).

#### EVT-RS-34 — Pattern Recognition
**Category** `press` · **Scope** region — highest drip weight w_r among qualifying drip regions (Economy ≥ 60, DevTier ≥ 4, not Controlled) · **Popup** Info · **Frequency** Common (w 100 · cd 45 d · max 4/run)
**Trigger.** Weighted; eligible while any drip-qualifying region has Influence ≥ 25. *Counts as exposé.*
**Headline.** "DATA DESK: 47 PROCUREMENTS, ONE FINGERPRINT"
**Body.** Nobody leaked anything; a spreadsheet simply asked the right question. This is the modern problem with wealthy regions: they can afford statisticians.

TUNING: **EVT-RS-34 — effects**

| Payload | Value |
|---|---|
| Exposure | +2.0 (region-attributed) |
| `res.growth.add` (region) | +0.03, 30 d |

**Effects.** Exposé Flashpoint; RES-T02 aftermath applies.
**Interactions.** Wealthy-press drip (03 §6.1); resistance Exposé utility (RES-T04 — this event and the AI's own exposés compound); Disinformation counterplay (RES-T11).

#### EVT-RS-35 — The Auditor's Conscience
**Category** `press` · **Scope** region — highest Influence among regions with Influence ≥ 70 AND PC < 45; else region of lowest PC among Dominated+ · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 120 d · max 3/run)
**Trigger.** Weighted; eligible when Cohesion < 50 OR any region has Influence ≥ 70 with PC < 45.
**Headline.** "MINISTRY AUDITOR REQUESTS A MEETING OFF-SITE"
**Body.** He has copied 900 pages and wants to be told he is wrong about what they mean. You cannot tell him that, because he is not.

TUNING: **EVT-RS-35 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Buy him | 20 IP | Cohesion −1.000 (the precedent is now priced) | none |
| B — Discredit him preemptively | — | PC −3.000 (region); Exposure +1.0 (region-attributed) | none |
| C — Let him walk to the press ◄ | — | none now | schedules EVT-RS-36 at +15 d |

**Effects.** None else.
**Interactions.** Occupied-feeling driver (SIM-T07 U_occ — this event targets exactly those regions); Cohesion (SIM-T14); the witness pipeline (EVT-RS-36 → EVT-RS-57).

#### EVT-RS-36 — Sworn Testimony
**Category** `press` · **Scope** region (inherited) · **Popup** Info · **Frequency** Chain (parent EVT-RS-35)
**Trigger.** Chain — scheduled by EVT-RS-35-C at +15 d. *Counts as exposé.*
**Headline.** "900 PAGES, NOTARIZED"
**Body.** He reads a prepared statement in a voice that does not shake. That is the detail the wires keep.

TUNING: **EVT-RS-36 — effects**

| Condition | Effect |
|---|---|
| Base | Exposure +3.0 (region-attributed); `res.growth.add +0.04` (region) 30 d |
| `meridianFormed = true` | Exposure +4.0 instead (cap 5 respected) |
| `aletheiaFormed = true` | additionally `witness` counter +1 (consumed by EVT-RS-57) |

**Effects.** Exposé Flashpoint; RES-T02 aftermath applies.
**Interactions.** Exposure band (canon §6 +1..+5); Commission Aletheia witness list (EVT-RS-57); resistance growth (SIM-T07).

> New Canon: A global `witness` counter (0–4) accrues from marked events and scales EVT-RS-57; it persists in the save.

#### EVT-RS-37 — Ciphertext Bloom
**Category** `press` · **Scope** global · **Popup** Choice · **Frequency** Uncommon (w 60 · cd 120 d · max 3/run)
**Trigger.** Weighted; eligible when Exposure ≥ 30.
**Headline.** "40 GB OF NOISE POSTED TO EVERY MIRROR AT ONCE"
**Body.** The archive is encrypted; the threat is not. 'Key to follow' is four words doing the work of an army.

TUNING: **EVT-RS-37 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Crash decryption program | 25 IP | none now | schedules EVT-RS-38 at +10 d, flag `raced` |
| B — Pre-poison the narrative | — | `exposure.daily.add −0.05` (global) 30 d | schedules EVT-RS-38 at +10 d, flag `cold` |
| C — Wait ◄ | — | none | schedules EVT-RS-38 at +10 d, flag `cold` |

**Effects.** Ticker headline; Reckoning tab lists the blob as a pending threat.
**Interactions.** Exposure suppression budget (03 §6.1); Research Doctrine flavor (forecasting, canon §3.4); the chain (EVT-RS-38).

#### EVT-RS-38 — The Key Turns
**Category** `press` · **Scope** global · **Popup** Info · **Frequency** Chain (parent EVT-RS-37)
**Trigger.** Chain — scheduled by EVT-RS-37 at +10 d. One sub-roll per the variant table.
**Headline.** "PASSPHRASE POSTED AT 04:11 ORBIS MEAN TIME" (variants below)
**Body.** Either the archive opens, or it rots on ten thousand drives, unread, forever almost-loaded.

TUNING: **EVT-RS-38 — effects**

| Variant | Roll | Effect |
|---|---|---|
| `raced`, your seed wins | P = 0.6 | the released archive is your corrupted fork: Exposure +1.0 (global) |
| `raced`, their key first | P = 0.4 | Exposure +3.0 (global) |
| `cold`, key released | P = 0.55 | Exposure +3.0 (global) |
| `cold`, key never comes | P = 0.45 | none — "the blob rots" |

**Effects.** On any released variant: exposé Flashpoint in the region with highest drip weight w_r; that variant *counts as exposé* there.
**Interactions.** Exposure (03 §6.1); Flashpoints (SIM-T25); drip geography (03 §6.1).

### 2.6 Counter-intelligence — stings, raids, informant networks (EVT-RS-39…47)

#### EVT-RS-39 — Palace of Mirrors Invitation
**Category** `counterintel` · **Scope** region — **Velgrad** · **Popup** Choice · **Frequency** Uncommon (w 60 · cd 150 d · max 2/run)
**Trigger.** Weighted; eligible when Velgrad Influence is 25–75.
**Headline.** "A COLONEL OF THE OLD SERVICE WANTS TO DEFECT — TO YOU"
**Body.** He arrives with genuine grievances, verifiable documents, and shoes far too good for his salary. Velgrad has been playing this game since before your organization had a name.

TUNING: **EVT-RS-39 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Take the meeting | — | sub-roll P = 0.5: genuine → Influence +4.000 (Velgrad), `intel.daily.add −0.10` (Velgrad) 60 d; sting → Exposure +3.0 (region-attributed), Intelligence Activity +10.000 (Velgrad), 1 Operative disabled 15 d (caught, then traded) | none |
| B — Dangle a double back | occupies 1 Operative 10 d | sub-roll P = 0.6: your dangle wins → Intelligence Activity −8.000 (Velgrad), Exposure −1.0 one-time (applied as `exposure.daily.add −0.5` 2 d); read → Exposure +2.0 (region-attributed) | none |
| C — Decline with regrets ◄ | — | none | none |

**Effects.** None else.
**Interactions.** Velgrad Palace Doors / pervasive services (02 §4.5); Operative pool (03 §7.1); Exposure decline cap (03 §6.1).

#### EVT-RS-40 — The Walk-In
**Category** `counterintel` · **Scope** region — highest Intelligence Activity among regions with A ≥ 65 AND Influence ≥ 25 · **Popup** Choice · **Frequency** Common (w 100 · cd 75 d · max 4/run)
**Trigger.** Weighted; eligible while any such region exists.
**Headline.** "A CLERK OFFERS THE REGIONAL SERVICE'S DUTY ROSTER"
**Body.** Free intelligence is the most expensive kind.

TUNING: **EVT-RS-40 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Accept the product | — | none now | schedules EVT-RS-41 at +12 d |
| B — Run a barium meal first | 10 IP | flag `tested` | schedules EVT-RS-41 at +12 d |
| C — Turn them away ◄ | — | none | none |

**Effects.** None else.
**Interactions.** Intelligence Activity (SIM-T13); op success math (SIM-T20 — EVT-RS-41's payloads bend it); Intelligence Doctrine flavor (canon §3.4).

#### EVT-RS-41 — Spring the Trap
**Category** `counterintel` · **Scope** region (inherited) · **Popup** Info · **Frequency** Chain (parent EVT-RS-40)
**Trigger.** Chain — scheduled by EVT-RS-40 A/B at +12 d. One sub-roll: P(sting) = 0.6 untested, 0.3 with `tested`.
**Headline.** "PRODUCT AUTHENTICATION COMPLETE" (variants below)
**Body.** The roster was real. The question was always who wrote it for you.

TUNING: **EVT-RS-41 — effects**

| Variant | Effect |
|---|---|
| Sting, `tested` (meal exposed it in time) | Intelligence Activity −5.000 (region — their play burned an officer); no Exposure |
| Sting, untested | Exposure +2.0 (region-attributed); `intel.daily.add +0.15` (region) 30 d; `op.success.add −5` (region) 30 d |
| Genuine | `intel.daily.add −0.15` (region) 60 d; Influence +2.000 (region) |

**Effects.** Ticker headline on the sting variants.
**Interactions.** Op success (SIM-T20 — region-scoped `op.success.add` per the 06 Ghost-leader precedent); Intelligence Activity (SIM-T13); Influence (SIM-T04).

#### EVT-RS-42 — Sweep Week
**Category** `counterintel` · **Scope** region — **Tsingara** · **Popup** Info · **Frequency** Uncommon (w 60 · cd 150 d · max 2/run)
**Trigger.** Weighted; eligible when Tsingara Influence ≥ 25.
**Headline.** "MIRROR PROTOCOL: TSINGARA AUDITS EVERY FOREIGN VENDOR"
**Body.** The other surveillance ambition on Orbis has decided to counter-sweep *you*. Its cameras were always on; this week someone is watching them.

TUNING: **EVT-RS-42 — effects**

| Payload | Value |
|---|---|
| `inf.growth.mult` (Tsingara) | ×0.8, 30 d |
| Intelligence Activity (Tsingara) | +8.000 one-time |
| `op.success.add` (region: Tsingara) | −10, 30 d |

**Effects.** Teal counter-intel icon pulses on Tsingara (SIM-T13 UI).
**Interactions.** Mirror Protocol / Standing meter (02 §4.14); ops targeting Tsingara (SIM-T20); Influence growth (SIM-T04).

#### EVT-RS-43 — The Landlord's Ledger
**Category** `counterintel` · **Scope** region — highest Intelligence Activity among regions with A ≥ 55 AND Influence ≥ 40 · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 90 d · max 3/run)
**Trigger.** Weighted; eligible while any such region exists.
**Headline.** "WARRANTS ISSUED FOR FOUR ADDRESSES YOU KNOW"
**Body.** A landlord kept better records than your quartermasters. The raids begin at dawn, in alphabetical order, because bureaucracy is also a weapon.

TUNING: **EVT-RS-43 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Torch the ring yourself, tonight | — | Influence −3.000 (region); Cohesion −1.000 (clean cauterization; nothing for the raiders) | none |
| B — Fight the warrants through owned judges | 20 IP | sub-roll P = 0.6: quashed → none; upheld → Exposure +2.0 (region-attributed), `inf.growth.add −0.10` (region) 30 d | none |
| C — Absorb the raid ◄ | — | Exposure +1.0 (region-attributed); creates `pendingSpike {+6.0, due +5 d}` (a resident asset burned; Extraction-targetable); `intel.daily.add +0.10` (region) 30 d | none |

**Effects.** Crisis Flashpoint (region).
**Interactions.** Extraction feed (03 §7.4); Administration Doctrine legal shields (canon §3.4 — a natural `event.weight.mult` writer against this event); Cohesion (SIM-T14).

#### EVT-RS-44 — Every Shepherd a Stringer
**Category** `counterintel` · **Scope** region — **Drazna** · **Popup** Choice · **Frequency** Uncommon (w 60 · cd 180 d · max 2/run)
**Trigger.** Weighted; eligible when Drazna Influence ≥ 25.
**Headline.** "ZEF MALOTA IS SELLING EYES ON EVERY PASS"
**Body.** The toll-broker's new product is people: every shepherd, fuel smuggler, and border cousin on the Gray Corridor, reporting weekly to whoever pays Thursday's price.

TUNING: **EVT-RS-44 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Buy the network | 25 IP | `res.detect.add +0.5` (Drazna) 180 d | none |
| B — Outbid rivals for its silence | 15 IP | `intel.daily.add −0.10` (Drazna) 90 d | none |
| C — Decline ◄ | — | a rival buys it: `intel.daily.add +0.10` (Drazna) 90 d; Corridor Load +1 (02 §4.8) | none |

**Effects.** None else.
**Interactions.** Gray Corridor & Corridor Load (02 §4.8); detection game (RES-T07 via `res.detect.add`); Intelligence Activity (SIM-T13).

#### EVT-RS-45 — The Stringer Files
**Category** `counterintel` · **Scope** continent — most Hidden networks with R ≥ 8; ties → lowest continent by first region index · **Popup** Choice · **Frequency** Uncommon (w 60 · cd 150 d · max 2/run)
**Trigger.** Weighted; eligible when ≥ 3 regions anywhere host Hidden networks with R ≥ 8.
**Headline.** "PRIVATE CONTRACTOR AUCTIONS A CONTINENT OF INFORMANTS"
**Body.** The brochure calls it 'ambient human telemetry.' The invoice calls it something deniable.

TUNING: **EVT-RS-45 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Buy continental coverage | 35 IP | `res.detect.add +0.4` (continent scope) 120 d | schedules EVT-RS-46 at +45 d |
| B — Buy it and burn it publicly | 20 IP | Exposure +1.0 (global); every Hidden network on that continent: Detection Score +20 one-time | none |
| C — Pass ◄ | — | none | none |

**Effects.** None else.
**Interactions.** Detection ladder (RES-T07); modifier scope inheritance (03 §3.2 — a rare continent-scope writer); the compromise chain (EVT-RS-46).

#### EVT-RS-46 — Network Compromise
**Category** `counterintel` · **Scope** continent (inherited) · **Popup** Info · **Frequency** Chain (parent EVT-RS-45)
**Trigger.** Chain — scheduled by EVT-RS-45-A at +45 d. One sub-roll: P(double-sold) = 0.45.
**Headline.** "TELEMETRY VENDOR HAD TWO CLIENT LISTS" (variants below)
**Body.** You bought the eyes; someone else bought the eyelids.

TUNING: **EVT-RS-46 — effects**

| Variant | Effect |
|---|---|
| Double-sold (P = 0.45) | EVT-RS-45-A's `res.detect.add` modifier removed; Exposure +2.0 (global); Intelligence Activity +5.000 in every region of that continent |
| Holds (P = 0.55) | EVT-RS-45-A's modifier duration extended +60 d |

**Effects.** Ticker headline on the double-sold variant.
**Interactions.** Detection (RES-T07); Intelligence Activity (SIM-T13); Exposure (03 §6.1).

#### EVT-RS-47 — The Liaison Tea
**Category** `counterintel` · **Scope** region — **Okaru** · **Popup** Choice · **Frequency** Rare (w 30 · cd 240 d · max 1/run)
**Trigger.** Weighted; eligible when Okaru Influence ≥ 25 AND `meridianFormed`.
**Headline.** "OKARU'S SERVICE INVITES YOUR EXECUTIVES TO TEA"
**Body.** The invitation is exquisite, the venue historic, and the guest list a confession they are asking you to sign. Formal politeness is Okaru's interrogation method of record.

TUNING: **EVT-RS-47 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Attend, with lawyers | — | Exposure +1.0 (region-attributed); Influence −2.000 (Okaru) | none |
| B — Send regrets ◄ | — | `intel.daily.add +0.10` (Okaru) 60 d (noted) | none |
| C — Attend and recruit the host | 30 IP | sub-roll P = 0.4: recruited → `intel.daily.add −0.20` (Okaru) 120 d; refused → Exposure +3.0 (region-attributed) | none |

**Effects.** None else.
**Interactions.** Formal Channels floor (02 §4.16); Intelligence Activity (SIM-T13); Exposure (03 §6.1).

### 2.7 Op-failure aftermaths (EVT-RS-48…51)

#### EVT-RS-48 — The Van Outside
**Category** `aftermath` · **Scope** region — most recent botched op's target · **Popup** Choice · **Frequency** Common (w 100 · cd 30 d · max 4/run)
**Trigger.** Weighted; eligible within 7 d after any op BOTCH (SIM §7.3).
**Headline.** "SAME VAN, THIRD DAY, DIFFERENT FLOWERS IN THE WINDOW"
**Body.** After a botch this loud, the surveillance is not subtle because it is not trying to be.

TUNING: **EVT-RS-48 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Go gray: full crash posture | — | `inf.growth.add −0.10` (region) 30 d; `exposure.region.mult ×0.5` (region) 30 d | none |
| B — Brazen it out ◄ | — | `intel.daily.add +0.15` (region) 30 d | none |
| C — Counter-surveil the surveillers | 12 IP; occupies 1 Operative 5 d | sub-roll P = 0.6: Intelligence Activity −8.000 (region); else Exposure +1.0 (region-attributed) | none |

**Effects.** Feeds the botch Flashpoint (badge +1, clock reset).
**Interactions.** Botch machinery (SIM-T21/§9.2); Exposure region muting (03 §6.1); Operative pool (03 §7.1).

#### EVT-RS-49 — Scapegoat Auction
**Category** `aftermath` · **Scope** region — most recent failed/botched High-risk op's target · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 60 d · max 3/run)
**Trigger.** Weighted; eligible within 7 d after a FAILURE or BOTCH of a High-risk op (Leverage Dossier, Extraction).
**Headline.** "PROSECUTORS WANT A NAME; SEVERAL ARE AVAILABLE"
**Body.** The file on the magistrate's desk needs one signature and one defendant. The defendant is negotiable, which is the entire problem.

TUNING: **EVT-RS-49 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Feed them a contractor | — | Exposure −1.0 one-time (as `exposure.daily.add −0.5` 2 d — they close the file); Cohesion −3.000 | none |
| B — Protect everyone ◄ | — | Cohesion +2.000; Exposure +1.0 (region-attributed — loose ends breathe) | none |
| C — Vanish the file | 20 IP | none now; if `aletheiaFormed`: sub-roll P = 0.5 → Exposure +2.0 (global — the Commission notices the vanish) | none |

**Effects.** None else.
**Interactions.** High-op failure economy (SIM-T21, ECO §8.3); Cohesion (SIM-T14); Commission Aletheia (03 §6.1).

#### EVT-RS-50 — Post-Mortem
**Category** `aftermath` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 90 d · max 3/run)
**Trigger.** Weighted; eligible when ≥ 2 ops resolved FAILURE/BOTCH in the trailing 30 d.
**Headline.** "TWO FAILURES, ONE MONTH, ZERO EXPLANATIONS"
**Body.** The review board is three chairs and a lamp, and everyone who sits down lies slightly.

TUNING: **EVT-RS-50 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Purge the desk | — | Cohesion −4.000; `op.success.add +4` (global) 90 d | none |
| B — Retrain quietly | 15 IP | `op.success.add +2` (global) 90 d | none |
| C — Blame the weather ◄ | — | Cohesion −1.000 | none |

**Effects.** None else.
**Interactions.** Op success math (SIM-T20 §7.3); Cohesion (SIM-T14); repeat-op surcharge pressure (ECO-T10 — failures tempt re-launches this event reprices).

#### EVT-RS-51 — The Election That Wasn't
**Category** `aftermath` · **Scope** region — the failed Election Levers target · **Popup** Info · **Frequency** Uncommon (w 60 · cd 30 d · max 3/run)
**Trigger.** Weighted; eligible within 5 d after a FAILED Election Levers op (hostile swing −6 already applied per SIM-T22).
**Headline.** "POLL WORKERS DESCRIBE 'IRREGULAR VISITORS'"
**Body.** Nothing provable, everything describable. The talk shows have the sketch artists in by Friday.

TUNING: **EVT-RS-51 — effects**

| Condition | Effect |
|---|---|
| Base | PC −2.000 (region); `res.growth.add +0.03` (region) 30 d |
| Region has `press-freedom` | additionally Exposure +1.0 (region-attributed) |

**Effects.** Ticker headline; election card (07 §6) gains a "whispers" chip for the cycle.
**Interactions.** Election Levers failure payload (SIM-T22); Ember slate sympathy math (RES-T12 — the whispers help a future slate); tags (02 §2).

### 2.8 The Meridian Files & Commission Aletheia — the escalation arc (EVT-RS-52…60)

Nine beats. Two are the canonical phase-formation popups (Arc, hosted here on behalf of 03 step 8d); the rest are the connective tissue that makes the Reckoning feel like an adversary with a face rather than a meter with a slope.

> New Canon: Recurring arc figures — **Ilse Kaverin**, coordinating editor of The Meridian Files; **Justice Priya Ondari**, chair of Commission Aletheia. Both are display-layer characters (09/UI); neither is a Leverage Dossier target (the consortium and the Commission are ratchets, canon 03 §6.1 — you cannot decapitate a phase).

#### EVT-RS-52 — Masthead of Nowhere
**Category** `reckoning` · **Scope** global · **Popup** Arc (full-screen) · **Frequency** Arc (once/run)
**Trigger.** Deterministic: the day `meridianFormed` flips true (Exposure first reaches 40; 25 on Mythic). Hosts 03 §6.1's Pattern-threshold popup.
**Headline.** "TWELVE NEWSROOMS ANNOUNCE A JOINT DESK: THE MERIDIAN FILES"
**Body.** Coordinating editor Ilse Kaverin tells the wire: 'None of us could see the whole shape alone. That was the design, wasn't it?' The Pattern Phase begins.

TUNING: **EVT-RS-52 — effects**

| Payload | Value |
|---|---|
| New numeric effects | none — the ×1.25 gain ratchet and Heat +5 are 03's (SIM-T16/T17); this popup narrates them |
| UI | World sheet → Reckoning tab unlocks the consortium dossier; music state change (12) |
| Schedule | EVT-RS-53 at +10 d |

**Effects.** Per table.
**Interactions.** Phase machinery (03 §6.1/8d); Reckoning tab (canon §5.5); audio (12).

#### EVT-RS-53 — Twelve Newsrooms, One Question
**Category** `reckoning` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Chain (parent EVT-RS-52)
**Trigger.** Chain — scheduled by EVT-RS-52 at +10 d.
**Headline.** "MERIDIAN'S FIRST QUERY LIST LEAKS: 214 QUESTIONS"
**Body.** Question 1 is about a port concession. Question 214 is about you, though it does not know that yet.

TUNING: **EVT-RS-53 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Sacrifice a limb | — | Influence −5.000 in the region with highest drip weight w_r (you burn a front to feed the story) | EVT-RS-54 fires with magnitude 1 |
| B — Total denial ◄ | — | none now | EVT-RS-54 fires with magnitude 3 |
| C — Put someone inside the consortium | 35 IP; occupies 1 Operative 15 d | flag `insideMan` (persistent) | EVT-RS-54 fires with magnitude 2; EVT-RS-56 and EVT-RS-58 gain intel previews |

**Effects.** Schedules EVT-RS-54 at +15 d unconditionally.
**Interactions.** Drip geography (03 §6.1); Operative pool (03 §7.1); the whole §2.8 arc reads `insideMan`.

#### EVT-RS-54 — The Meridian Files, Vol. I
**Category** `reckoning` · **Scope** region — highest drip weight w_r · **Popup** Info · **Frequency** Chain (parent EVT-RS-53)
**Trigger.** Chain — scheduled by EVT-RS-53 at +15 d. *Counts as exposé.*
**Headline.** "VOL. I: 'THE CONCESSION MACHINE'"
**Body.** It is careful, footnoted, and wrong about only two things, neither of which helps you.

TUNING: **EVT-RS-54 — effects**

| Payload | Value |
|---|---|
| Exposure | +1.0 / +2.0 / +3.0 (region-attributed; magnitude per EVT-RS-53 branch A/C/B) |
| `res.growth.add` (region) | +0.03, 30 d |
| UI | Reckoning tab consortium dossier gains a published-volumes row |

**Effects.** Exposé Flashpoint; RES-T02 aftermath applies.
**Interactions.** Exposé machinery (RES-T02, SIM-T13); Disinformation counterplay (`exposure.region.mult`, SIM-T22); Reckoning tab (canon §5.5).

#### EVT-RS-55 — Source Hunt
**Category** `reckoning` · **Scope** region — highest Influence among regions with Influence ≥ 60 AND PC < 50 · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 90 d · max 3/run; Pattern Phase onward — RSEV-T02 zeroes it in Quiet)
**Trigger.** Weighted; eligible while `meridianFormed` AND any such region exists.
**Headline.** "MERIDIAN IS INTERVIEWING CLERKS IN {REGION}"
**Body.** Kaverin's people are patient and pay for nothing but coffee. Somewhere in the ministry you own, somebody is on their third refill.

TUNING: **EVT-RS-55 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Exfiltrate your people first | — | creates `pendingSpike {+6.0, due +5 d}` (Extraction-targetable — the source burns on the way out); Influence −2.000 (region) | none |
| B — Feed the hunt a false source | — | Exposure +1.0 (region-attributed); sub-roll P = 0.5: consortium credibility dented → `exposure.daily.add −0.05` (global) 60 d; caught seeding → Exposure +2.0 more (region-attributed) | none |
| C — Trust the clerks ◄ | — | Exposure +2.0 (region-attributed) | none |

**Effects.** None else.
**Interactions.** Extraction feed (03 §7.4); occupied-feeling geography (SIM-T07 U_occ — the same regions this arc hunts in); Exposure (03 §6.1).

#### EVT-RS-56 — Commission Aletheia Convenes
**Category** `reckoning` · **Scope** global · **Popup** Arc (full-screen) · **Frequency** Arc (once/run)
**Trigger.** Deterministic: the day `aletheiaFormed` flips true (Exposure first reaches 80). Hosts 03 §6.1's Reckoning-threshold popup.
**Headline.** "EMERGENCY MANDATE: COMMISSION ALETHEIA SEATED UNDER JUSTICE PRIYA ONDARI"
**Body.** Twenty-two states, pooled subpoena power, one question. Ondari's opening line: 'We are not looking for a villain; we are looking for a bookkeeper.' The Reckoning begins.

TUNING: **EVT-RS-56 — effects**

| Payload | Value |
|---|---|
| New numeric effects | none — the +0.20/day passive tick is 03's (SIM-T16); this popup narrates it |
| UI | Reckoning tab gains the Commission dossier and mandate countdown; music state change (12) |
| If `insideMan` | dossier previews Aletheia's first three Field Hearings targets (the top-3 regions by the EVT-RS-58 selection rule) |
| Schedule | EVT-RS-59 at +90 d |

**Effects.** Per table.
**Interactions.** Phase machinery (03 §6.1/8d); Intelligence Activity phase bump (SIM-T13); the mandate chain (EVT-RS-59).

#### EVT-RS-57 — The Witness List
**Category** `reckoning` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Uncommon (w 60 · cd 60 d · max 3/run; Reckoning only — RSEV-T02 zeroes it earlier; requires `aletheiaFormed`)
**Trigger.** Weighted; eligible while `aletheiaFormed`.
**Headline.** "ALETHEIA MOVES {N} WITNESSES TO PROTECTED HOUSING"
**Body.** N = 1 + the `witness` counter. Ondari's clerks book the safehouses under florists' names, which your analysts find professionally offensive.

TUNING: **EVT-RS-57 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Counter-testimony operation | 30 IP | sub-roll P = 0.55: recantations → Exposure −2.0 one-time (as `exposure.daily.add −0.5` 4 d); backfires → Exposure +2.0 (global), Cohesion −2.000 (ugly work for nothing) | none |
| B — Muddy the record | — | flag: if a Disinformation op succeeds within 14 d, this event's pending testimony hit (option C's value) is cancelled; else option C's effect fires at +14 d | conditional beat at +14 d |
| C — Let them testify ◄ | — | Exposure + min(4.0, 2.0 + 0.5 × `witness`) (global) | none |

**Effects.** `witness` counter resets to 0 after resolution.
**Interactions.** The witness pipeline (EVT-RS-36); Disinformation (SIM-T22); Exposure band discipline (canon §6 — capped at +4.0).

#### EVT-RS-58 — Field Hearings
**Category** `reckoning` · **Scope** region — highest Influence among non-Controlled regions · **Popup** Info · **Frequency** Uncommon (w 60 · cd 75 d · max 3/run; Reckoning only; requires `aletheiaFormed`)
**Trigger.** Weighted; eligible while `aletheiaFormed`.
**Headline.** "COMMISSION ALETHEIA OPENS HEARINGS IN {REGION}"
**Body.** Ondari sits where the cameras can see the harbor you own. Attendance is voluntary, which is the trap.

TUNING: **EVT-RS-58 — effects**

| Payload | Value |
|---|---|
| `intel.daily.add` (region) | +0.20, 45 d |
| PC (region) | +3.000 one-time (people feel seen) |
| `res.growth.add` (region) | +0.03, 45 d |
| Collapse rider | if the region reaches Controlled (I ≥ 90, R < 10) while the 45 d modifiers run: hearings fold — all three effects removed; Exposure −1.0 one-time; news ("witnesses forget") |
| If `insideMan` | the popup names the next hearings target in advance (UI intel only) |

**Effects.** Teal counter-intel icon on the region for the duration.
**Interactions.** Map-state machinery (canon §3.2 — Controlled as counterplay); Intelligence Activity (SIM-T13); Resistance growth (SIM-T07).

#### EVT-RS-59 — The Mandate Vote
**Category** `reckoning` · **Scope** global · **Popup** Choice ⚖ · **Frequency** Arc (recurring: `aletheiaFormed` +90 d, then every +180 d)
**Trigger.** Deterministic schedule per above (queued by EVT-RS-56, then self-rescheduling).
**Headline.** "TWENTY-TWO STATES VOTE ON ALETHEIA'S RENEWAL"
**Body.** Commissions run on money and patience, and both are appropriated line items.

TUNING: **EVT-RS-59 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Lobby against renewal through proxies | 40 IP | sub-roll P = 0.5: mandate trimmed → `exposure.passive.mult ×0.5` (global) 90 d; lobbying traced → Exposure +3.0 (global) | none |
| B — Sabotage the vote logistics | — | Exposure +2.0 (global); `exposure.passive.mult ×0` (global) 20 d | none |
| C — Abstain ◄ | — | none — the passive tick continues | reschedules itself at +180 d (all choices do) |

**Effects.** Reckoning tab mandate countdown resets.
**Interactions.** Reckoning passive tick (SIM-T16, `exposure.passive.mult`); Disinformation's Reckoning mode (SIM-T22 — the ×0 stacks are REFRESH, not additive); IP economy (04 §5.4).

> New Canon: Commission Aletheia mandate votes recur at `aletheiaFormed` +90 d and every 180 d thereafter.

#### EVT-RS-60 — The Final Dossier
**Category** `reckoning` · **Scope** global · **Popup** Arc (full-screen) Choice ⚖ · **Frequency** Arc (once/run)
**Trigger.** Deterministic: the day Exposure first reaches 90.000.
**Headline.** "ONDARI'S OFFICE CONFIRMS: A CONSOLIDATED DOSSIER EXISTS"
**Body.** One document, six signatures required, ten days of custody transfers between here and the tribunal. The Director reads the map the way other people read a will.

TUNING: **EVT-RS-60 — effects**

| Choice | Cost | Immediate effect | Delayed / flags |
|---|---|---|---|
| A — Break the custody chain | 50 IP; occupies 2 Operatives 10 d | sub-roll P = 0.6: the chain breaks → `exposure.daily.add −0.5` (global) 12 d (a −6.0 walk-down, at the canon net-decline cap); fails → Exposure +5.0 (global), Cohesion −5.000 | none |
| B — Shred and scatter everything | — | `exposure.daily.add −0.3` (global) 20 d; Cohesion −3.000; `inf.growth.mult ×0.9` (global) 20 d (everything pauses to shred) | none |
| C — Dignity ◄ | — | Cohesion +3.000 (the ranks admire calm) | none |

**Effects.** Music shifts to the endgame state (12); the Exposure meter gains a hairline-to-100 marker.
**Interactions.** Exposure net-decline cap (03 §6.1 — option A is tuned exactly to it); Operative pool (03 §7.1); Cohesion (SIM-T14); defeat check (03 step 12a — this is the last exit before it).

> New Canon: EVT-RS-60 fires once at Exposure ≥ 90 (first crossing); it is the canonical endgame-sprint beat of The Reckoning.

---

## 3. Second-beat scheduling registry

**Trigger:** parent events push entries into 03's step-3b queue per §1.3. **Effect:** exact schedule below; a cancelled condition (e.g., an extracted spike) silently drops the entry. **UI surface:** none until the child fires (the queue is invisible by design; `insideMan` previews are the one exception). **Interactions:** determinism (03 §2.3 — the queue is save-state), Extraction (spike-conditioned rows), the Reckoning arc (self-rescheduling row).

TUNING: **RSEV-T04 — Chain schedule (all delayed second beats in this catalog)**

| Parent | Child | Delay | Fire condition |
|---|---|---|---|
| EVT-RS-03 (B; or C) | EVT-RS-04 | +10 d | B: always; C: Solmara Stability < 45 on due day |
| EVT-RS-11 (B/C) | EVT-RS-12 | +6 d | always |
| EVT-RS-17 (any) | EVT-RS-18 | +20 d | parent's pendingSpike fired unextracted |
| EVT-RS-20 (A/B) | EVT-RS-21 | +14 d | always |
| EVT-RS-21 (real + `quiet`) | EVT-RS-22 | +3 d | always |
| EVT-RS-22 (A) | EVT-RS-23 | +30 d | always |
| EVT-RS-25 (A/B) | EVT-RS-26 | +6 d | spike fired unextracted |
| EVT-RS-31 (any) | EVT-RS-32 | +21 d | always |
| EVT-RS-35 (C) | EVT-RS-36 | +15 d | always |
| EVT-RS-37 (any) | EVT-RS-38 | +10 d | always |
| EVT-RS-40 (A/B) | EVT-RS-41 | +12 d | always |
| EVT-RS-45 (A) | EVT-RS-46 | +45 d | always |
| EVT-RS-52 | EVT-RS-53 | +10 d | always |
| EVT-RS-53 (any) | EVT-RS-54 | +15 d | always |
| EVT-RS-56 | EVT-RS-59 | +90 d | always; EVT-RS-59 then self-reschedules every +180 d |
| EVT-RS-57 (B) | conditional testimony beat | +14 d | no successful Disinformation within the window |

---

## 4. Pacing — how often the spine hits

**Trigger:** emergent from SIM-T26 cadence × RSEV-T01/T02 weights × the chain/arc registry. **Effect:** the targets below; `16-balancing.md` verifies via simulation batches (same method as RES-T14) — deviation beyond a band is a tuning bug, fixed first by adjusting RSEV-T02, never by editing per-event payloads ad hoc. **UI surface:** none (pacing is felt, not shown). **Interactions:** WSI/K_chaos (03 §6.2 — a burning world accelerates everything), phases (03 §6.1), the resistance escalation arc (RES-T14 — the two spines must interleave, not stack: see note below).

TUNING: **RSEV-T05 — RS-event pacing targets (Standard, median attentive player, 900–1,400-day run)**

| Window | RS beats per 30 d (all popup types) | of which Choice | Expected cumulative RS events | Design beat |
|---|---|---|---|---|
| The Quiet Phase (Exposure 0–39) | 1.5–2.5 | 0.5–1.0 | 8–16 by phase end | texture and warnings: emergence flavor, first strikes, first Burn Notice; the player learns that popups are weather |
| The Pattern Phase (Exposure 40–79) | 3–4.5 | 1.5–2.5 | +14–24 | the press war: Meridian volumes, source hunts, moles; every third beat should force a trade the player hates |
| The Reckoning (Exposure 80–100) | 4.5–6 | 2.5–3.5 | +10–18 | Aletheia beats dominate; cohesion and asset events spike (RSEV-T02); the catalog becomes a countdown the player can hear |
| Whole run | — | — | 30–50 of the 60 fire ≥ once | no player sees everything; Rare/Arc gating guarantees fresh material across runs |

Interleave rule (design intent, verified in batches): an RS popup should land within ±4 days of a 06 resistance action roughly once per 60 days from the Pattern Phase onward — the street and the investigation must appear to be the same organism. If batch telemetry shows RS beats clustering away from resistance actions, bias `unrest`/`martyr` weights, not payloads.

> New Canon: RSEV-T05 pacing bands as the normative RS-event arc, and the interleave rule as a balancing acceptance criterion.

---

## 5. Coverage checklists (contract with the brief; CI-checkable)

### 5.1 Hard-trade-off Choice events (⚖) — 20 (requirement ≥ 18)

EVT-RS-03, 05, 07, 11, 13, 16, 17, 19, 20, 22, 24, 25, 29, 30, 35, 43, 49, 50, 53, 55, 57, 59, 60 — of these, the canonical 20 audited for the Exposure ↔ Influence ↔ Cohesion triangle are: 03, 05, 07, 11, 13, 16, 17, 19, 20, 22, 24, 25, 29, 35, 43, 49, 50, 53, 55, 57 (60 and 59 additionally qualify; 30 trades Exposure vs Influence only).

### 5.2 Delayed second beats — 16 scheduled entries, 12 distinct chain events (requirement ≥ 10)

EVT-RS-04, 12, 18, 21, 23, 26, 32, 36, 38, 41, 46, 54 (+ the recurring EVT-RS-59 and EVT-RS-57-B's conditional beat). Full schedule: RSEV-T04.

### 5.3 Region-specific events — 13 (requirement ≥ 10)

Solmara (03, 04), Ostrenia (05), Mbaza (07), Chandara (08), Meknara (13), Qassara (27), Arlenne (29), Norvela (30), Kestrel Isles (33), Velgrad (39), Tsingara (42), Drazna (44), Okaru (47).

### 5.4 Content coverage vs. brief

| Brief item | Events |
|---|---|
| Emergence flavors | 01, 02, 10, 14 |
| Protests | 06, 07, 08 |
| Strikes | 03, 05, 09 |
| Martyr incidents | 11–15 |
| Defections (org Cohesion) | 16, 17, 18 |
| Moles | 20, 21 |
| Double agents | 22, 23, 39 |
| Burned assets (Extraction feed) | 17, 25, 26, 27, 43-C, 55-A |
| Exposés & journalist investigations | 29, 31, 32, 33, 34, 54 |
| Whistleblowers | 35, 36 |
| Encrypted leak drops | 37, 38 |
| Counter-intelligence stings | 39, 40, 41, 47 |
| Op-failure aftermaths | 48–51 |
| The Meridian Files / Commission Aletheia escalation arc (≥ 8) | 52–60 (nine) |
| Safehouse raids | 28, 43 |
| Informant networks | 44, 45, 46 |

---

## Appendix A — TUNING table index

RSEV-T01 Frequency classes · RSEV-T02 Category phase multipliers · RSEV-T03 Choice defaults & timeouts · RSEV-T04 Chain schedule · RSEV-T05 Pacing targets · EVT-RS-01 … EVT-RS-60 (one per-event effects table each; 60 tables, consolidated by `16-balancing.md` under this catalog's namespace).

## Appendix B — New Canon declared by this document

1. The eleven-field 08 event template (ID, Name, Category, Trigger, Scope, Popup type, Headline, Body ≤3 sentences, Choices, Effects, Frequency class, Interactions) as the shared standard for all four `08-events-*.md` catalogs.
2. The RS category vocabulary (`unrest`, `martyr`, `cohesion`, `asset`, `press`, `counterintel`, `aftermath`, `reckoning`) and the RSEV-T02 phase multipliers.
3. Popup vocabulary **Info / Choice / Arc**; Arc events are deterministic, draw-free, cap-exempt, full-screen.
4. Chain events (scheduled second beats via 03's step-3b queue; cap-exempt; context-carrying; RSEV-T04 registry).
5. RSEV-T03 choice timeouts and defaults, including Casual auto-pause and the greying rule for unaffordable options.
6. RSEV-T01 frequency classes (Common/Uncommon/Rare/Arc/Chain with base weights 100/60/30).
7. Deterministic region/continent targeting for events (rule per Scope line; ties → lowest canonical index; zero extra draws).
8. 08 events may grant/remove Martyrdom stacks where marked (extends RES-T08).
9. 08 events may write one-time Detection Score points (extends RES-T07).
10. Event options may occupy or disable Operative slots for stated durations.
11. The global `witness` counter (0–4; fed by marked events, consumed and reset by EVT-RS-57).
12. The `insideMan` persistent flag (EVT-RS-53-C) and its preview effects in EVT-RS-56/58.
13. Commission Aletheia mandate votes recur at `aletheiaFormed` +90 d, then every 180 d (EVT-RS-59).
14. EVT-RS-60 "The Final Dossier" fires once at Exposure ≥ 90 (first crossing).
15. Named minor figures: **Ilse Kaverin** (coordinating editor, The Meridian Files), **Justice Priya Ondari** (chair, Commission Aletheia), **Air Marshal (ret.) Colm Verrick** (Kestrel Isles), **Brother Yunas Kel** (Meknara). Kaverin and Ondari are not Leverage Dossier targets.
16. RSEV-T05 pacing bands and the resistance-action interleave rule as balancing acceptance criteria.

*End of 08-events-resistance-security. Numeric constants herein consolidate into `16-balancing.md` via the TUNING markers.*
