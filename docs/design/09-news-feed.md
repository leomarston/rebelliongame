# VEIL — 09 World News Feed

> **Owns (per canon §7):** the headline generator — grammar, 150+ templates (this doc ships 204), tone rules, ticker/archive behavior. Plus contracts accepted from siblings: the `07` §7.2 generated-leader **name pools**, wording for every `07` POL headline hook, `08` fixed-headline transport and disaster **inquest follow-ups**, the `news.volume.mult` hook consumed by `08-events-world-storylines.md` ("THE FEED REPLACES THE FRONT PAGE"), and lead-story IP rows flagged for consolidation into `04`/`16`.
> **Consumes:** tick pipeline step 13 EMIT and the `news` RNG stream (`03` §1.2, SIM-T03); Exposure phases and ratchets (`03` §6.1, canon §3.8); region states (canon §3.2); election hooks and party/poll vocabulary (`07`); event catalogs and fixed headlines (`08-events-*`); Notables and regional identities (`02`); Windfall credit pipeline (`04` §1.1); forecast suite surfaces (`upgrades/research.md` §1.3).
> **Feeds:** `10-ui-screens.md` / `11-ui-components-animation.md` (ticker + archive layout, popups), `16-balancing.md` (every `TUNING:` table here), `04-influence-economy.md` (Newsprint Windfall row), `13-meta.md` (achievement flags §12).
>
> The world does not know you exist. The news is how it keeps almost finding out.

---

## 0. Contracts honored

1. **Determinism.** All feed randomness lives on the `news` stream or in stream-free hashes (`03` §2.2). The `news` stream never writes simulation state (SIM-T03); §11 lists the exact draw sites.
2. **Emission point.** Facts queue during tick steps 1–12; the feed renders and flushes them in step 13 EMIT (`03` §1.2). Info-only news items are uncapped (`03` §8.3); the popup cap is untouched by this doc.
3. **Fixed headlines.** Every `08` catalog event carries its own headline string. The feed transports those verbatim (tier T0, §1.2) — it never rewrites text owned by `08`. Follow-ups, covers, and murmurs about those events are 09 wording.
4. **Canon pulse rule.** Nothing in the ticker pulses (canon §5.6 reserves pulsing for Flashpoints and Windfalls). New-item emphasis uses a single non-repeating light sweep (§7).
5. **07 handoffs.** §5 Group C words every POL-T19 hook; §3.6 delivers the §7.2 name pools (≥16 given + ≥16 surnames per continent).

> New Canon: two registry keys added to the `03` §3.3 registry — **`news.volume.mult`** (×; multiplies the ambient daily cap and the daily minimum in NEWS-T01; consumed by `08-events-world-storylines.md` "THE FEED REPLACES THE FRONT PAGE" at ×1.25) and **`news.lead.chance.add`** (pp; adds to the lead-story gate in NEWS-T09; no current writer — reserved for Media Doctrine hooks).

---

## 1. Architecture: sim first, flavor second

### 1.1 Item model

Every feed item is `{ factKey, category, tier, register, templateId, slots, day, tappable, leadType, expiresDay, read }`. `factKey` identifies the underlying truth (e.g. `RES_TIER:Zerimba:2` or `AMBIENT:NF-WEA-04`); everything else is presentation. Items are immutable once emitted; the archive is append-only (retraction renders as strikethrough, never deletion — §8.4).

### 1.2 Four tiers, priority-ordered

Real state changes always outrank flavor. Ambient exists to keep the world humming between verdicts, and is cooldown-limited so it never drowns signal.

TUNING: **NEWS-T01 — Feed tiers and daily volume**

| Tier | Name | Source | Daily cap | Ticker guarantee |
|---|---|---|---|---|
| T0 | SYSTEM | `08` event fixed headlines; election reports (`07` §6 mirror line); phase ratchets (The Meridian Files forms, Commission Aletheia forms); chokepoint gate changes (`02` §: Maylaru Straits, Qassara Canal, Kestrel Air Hub); defeat/victory precursors | uncapped (`03` §8.3) | always enters ticker playlist, front position |
| T1 | MILESTONE | fact catalog NEWS-T05 (sim state transitions) | 4 | enters playlist in priority order; overflow → archive-only |
| T2 | MURMUR | foreshadow system §10 | 2 per weekly gate | enters playlist if a slot is free |
| T3 | AMBIENT | template pool §5, cooldown-gated | 3 × `news.volume.mult` | fills playlist only up to the daily minimum |
| — | Daily minimum (all tiers) | — | 3 × `news.volume.mult` | shortfall filled from T3 |
| — | Daily hard max (T1+T2+T3 combined) | — | 7 × `news.volume.mult` | T0 exempt |

- **Trigger:** step 13 EMIT flushes the day's queue; ambient fill runs last.
- **Effect:** exact caps above; overflow T1 items are archived unticked (they still exist, they just never scroll).
- **UI surface:** ticker playlist (§7) and News archive (§8).
- **Interactions:** events (`08` — a 3-headline disaster day pushes ambient out entirely); world storylines (`news.volume.mult ×1.25` raises ambient throughput after THE FEED REPLACES THE FRONT PAGE); Research (`upgrades/research.md` RES-F4 — the Signals drawer sits under the ticker and suppresses murmurs, §10.3).

### 1.3 Queue and ordering

TUNING: **NEWS-T02 — Emission priority and ticker queue**

| Rule | Value |
|---|---|
| Flush order at step 13 | tier ascending (T0 first), then NEWS-T05 priority ascending, then queue insertion order |
| Ticker playlist size | 8 items |
| Playlist eviction | lowest tier first, then oldest; T0 items are evictable only by newer T0 |
| Item ticker life | 3 days, then archive-only |
| Lead story re-air | one repeat airing per day while tappable (max 4 re-airs) |
| Register freeze | register fixed at emission day's Exposure phase; never re-rendered |

- **Trigger:** every flush; every playlist change.
- **Effect:** table values; a saved game restores playlist and read-state bit-exactly.
- **UI surface:** ticker (§7).
- **Interactions:** Exposure (`03` §6.1 — register freeze means an old Quiet headline stays mundane in the archive even after The Pattern Phase begins; the contrast is the storytelling); lead stories (§9 re-air rule); save format (`15-architecture.md` — playlist, cooldowns, and slot memory are save state).

---

## 2. Tone registers

### 2.1 The three registers

The same fact reads differently as the world wakes up. Register is selected by the Exposure phase **on the emission day** (canon §3.8) and frozen (NEWS-T02).

| Register | Phase | Voice |
|---|---|---|
| **R0 — Quiet** | The Quiet Phase (Exposure 0–39) | mundane, procedural, faintly bored; anomalies are clerical |
| **R1 — Pattern** | The Pattern Phase (Exposure 40–79) | suspicious, connective; every second headline notices a shape |
| **R2 — Reckoning** | The Reckoning (Exposure 80–100) | alarmed, prosecutorial; The Meridian Files and Commission Aletheia are recurring bylines |

TUNING: **NEWS-T03 — Register selection and severity promotion**

| Rule | Value |
|---|---|
| Base register | Exposure phase at emission (R0 / R1 / R2) |
| Severity promotion | if the emitting fact itself added Exposure ≥ +2.0 that day, render one register higher (cap R2) |
| Mythic note | The Meridian Files ratchet at Exposure 25 (canon §5.3) moves the R1 boundary with it — register always follows the *phase*, not the raw number |
| Variant fallback | if a template has no variant for the selected register, fall back R2→R1→R0 |
| Ambient register shift | T3 categories `weather`, `sports` are register-invariant; all other T3 categories use register variants where provided |

- **Trigger:** every emission.
- **Effect:** template-set selection per table.
- **UI surface:** none directly — the words are the surface.
- **Interactions:** Exposure phases (`03` §6.1 ratchets); Operations (a botched High-risk op adds +8 Exposure (canon §3.5 band +2..+8, SIM-T21) → its headline promotes to the next register — the world reacts louder exactly when you slipped hardest); difficulty (`03` SIM-T23 — Mythic's early Meridian start makes R1 wording arrive at Exposure 25).

### 2.2 The org-shadow lexicon — `{org}`

The organization is never named in print (it has never been proven to exist). The `{org}` slot resolves from a register-keyed lexicon, rotated least-recently-used with `news`-stream tie-breaks.

| Register | Lexicon (rotate LRU) |
|---|---|
| R0 — Quiet | *an unnamed consortium* · *offshore interests* · *a clerical error* · *administrative irregularities* |
| R1 — Pattern | *a coordinated actor* · *an unregistered network* · *the same fingerprints* · *the pattern* |
| R2 — Reckoning | *the Quiet Hand* · *the Hand* · *the network* |

Grammar lint: R0 templates may not use `{org}` in subject position (in the Quiet Phase nobody believes there is a subject).

> New Canon: **the Quiet Hand** — The Meridian Files' working name for the unproven network, coined in their first Reckoning-phase chapter; Commission Aletheia adopts it in hearings. The full org-shadow lexicon above.

- **Trigger:** any template containing `{org}`.
- **Effect:** LRU pick from the register's row.
- **UI surface:** headline text; archive search-by-chip treats all `{org}` renderings as the Investigation category.
- **Interactions:** Exposure arc (`03` §6.1 — the lexicon is the player-facing thermometer of the investigation); Resistance (`06` — Front-stage movements adopt "the Quiet Hand" in their own R2 headlines, Group F); Disinformation op (`03` SIM-T22 — a successful Disinformation emits NF-EXP-07..09, which mock the lexicon itself).

---

## 3. Headline grammar

### 3.1 Slot system

Templates are strings with typed slots. The renderer fills slots from the fact payload, applies agreement rules (§3.2), then cases the result (§3.4).

| Slot | Resolves to | Source |
|---|---|---|
| `{region}` / `{region2}` | region display name (second region where a fact names two) | canon §4 |
| `{adj}` | region demonym adjective (§3.5) | this doc |
| `{region:loc}` | "IN {region}" locative; renderer may elide "IN" after verbs of motion | this doc |
| `{continent}` | continent name; `{continent:adj}` adjective (§3.5) | canon §4 / this doc |
| `{notable:leader}` `{notable:journalist}` `{notable:third}` | atlas Notable of that role in the fact's region — title + full name on first use per day, surname after | `02` (72 Notables) |
| `{leader}` | sitting or incoming head of government (named or generated per `07` §7.2) | `07` |
| `{faction}` | the local party name the fact is about (e.g. "Open Exchange Alliance") | `07` §1.3 |
| `{party}` | counterparty local party name (incumbent in result facts) | `07` |
| `{family}` | faction family name (The Veritists, The Palisade, The Freehold, The Common Seam, The Hearthright, The Greenward) | `07` POL-T01 |
| `{house}` | polling house (Quorum House, The Standard Count, Civic Pulse, Ashgrove Panel, Harbinger Numbers) | `07` POL-T12 |
| `{policy}` | enacted policy display name | `07` §5 |
| `{outlet}` | press outlet name (§3.7) | this doc |
| `{org}` | org-shadow lexicon (§2.2) | this doc |
| `{number}` / `{number:count}` / `{pct}` / `{moe}` | formatted numerals (§3.3) | fact payload |
| `{month}` | current calendar month (Veld, Corun, Maris, Avel, Junos, Serot, Helion, Aster, Ombre, Novem, Frost, Ender) | canon §6 |
| `{chokepoint}` | Maylaru Straits · Qassara Canal · Kestrel Air Hub | canon §4 |
| `{a}` | indefinite article, resolved against the next word | renderer |

### 3.2 Agreement rules

1. **Article elision:** `{a}` renders A/AN by the following phoneme; renders empty before plurals.
2. **Number agreement:** unit words after `{number:count}` pluralize; exactly 1 collapses to the singular and drops the numeral ("A MARCHER", not "1 MARCHERS").
3. **Notable naming:** first mention in a calendar day = title + given + surname ("JUDGE HALENE MOSS"); later mentions that day = surname only. The per-day memory is part of slot memory (§6).
4. **Demonym vs locative:** a template uses `{adj}` *or* `{region:loc}`, never both for the same region — lint-enforced.
5. **Faction chips:** family monograms (two-letter hexagonal chips, canon §5.7) render beside `{faction}`/`{party}` in the archive, never inside ticker text.
6. **No pronouns for Notables** in headlines (gender is never asserted by the generator).
7. **Two-region facts** order slots by the fact payload (source before destination), matching `08` conventions ("{SOURCE}–{DESTINATION}").

### 3.3 Number formatting — the register bends the numbers

Same value, different confidence. Quiet prints figures; Pattern hedges; Reckoning counts crowds.

TUNING: **NEWS-T04 — {number} formatting bands per register**

| Input magnitude | R0 — Quiet | R1 — Pattern | R2 — Reckoning |
|---|---|---|---|
| 1–99 | exact | exact | exact |
| 100–9,999 | exact with separator ("2,140") | round to 2 significant digits + "MORE THAN" the floor ("MORE THAN 2,100") | round to 1 significant digit ("SOME 2,000") |
| 10,000–999,999 | round to 3 significant digits | "TENS OF THOUSANDS" band words | "TENS OF THOUSANDS" band words |
| ≥ 1,000,000 | "{n} MILLION" to 1 decimal | "{n} MILLION" to nearest integer | "MILLIONS" |
| `{pct}` | 1 decimal | integer | integer |
| `{moe}` | always "±{n}" integer, all registers | — | — |

- **Trigger:** any numeric slot render.
- **Effect:** table; banding is deterministic (no draws).
- **UI surface:** headline text; the archive detail row shows the exact simulation value under the headline ("sim: 41,During" — rendered as "sim: 41,283").
- **Interactions:** polls (`07` POL-T12 — `{pct}`/`{moe}` follow the R0 column always, because polling houses publish their own precision); Exposure (register source); Research (`upgrades/research.md` — Almanac/Forecast strip numbers are never news-banded; forecast surfaces bypass this table entirely).

### 3.4 Casing and length

- Templates are authored in headline caps; ticker renders small-caps display serif (canon §5.7).
- Max render length 92 characters; the renderer prefers the shortest slot form (surname, band word) before ellipsis at 89 + "…". Lint: templates must fit 92 with worst-case slots.

### 3.5 Demonyms

> New Canon: the 24 region demonyms and 6 continent adjectives below.

| Region | Demonym | Region | Demonym | Region | Demonym |
|---|---|---|---|---|---|
| Arlenne | Arlennese | Velgrad | Velgradi | Chandara | Chandaran |
| Norvela | Norvelan | Ostrenia | Ostrenian | Tsingara | Tsingaran |
| Solmara | Solmaran | Tirvala | Tirvalan | Maylaru | Maylaran |
| Kestrel Isles | Kestrelian | Drazna | Draznai | Okaru | Okaran |
| Qassara | Qassari | Awran | Awrani | Kwahari | Kwaharian |
| Meknara | Meknari | Ashkara | Ashkaran | Mbaza | Mbazan |
| Zerimba | Zerimban | Sonhara | Sonharan | Australis | Australine |
| Maruwai | Maruwaian | Patagora | Patagoran | Corvado | Corvadan |

Continent adjectives: **Vesprian, Zarovan, Khalderan, Suvarnan, Tembalan, Meridiosan** ("Meridian" is deliberately avoided — that word belongs to The Meridian Files).

### 3.6 Name pools (contract with `07` §7.2)

Per-continent pools for generated leaders (and reusable for generated bylines): 16 given names + 16 surnames each, hash-picked per `07` §7.2. Collision rule (lint-enforced): no given name below appears among the given names of the 72 atlas Notables (`02`) or of the `06` §7.4 RES-T06b resistance-leader pools, and no surname below appears among either source's surnames — the two generators can never mint the same name.

> New Canon: the 96 given names and 96 surnames below.

| Continent | Given names (16) | Surnames (16) |
|---|---|---|
| Vespria | Ansel, Beatrix, Briony, Caspar, Delphine, Edda, Florin, Greta, Hollis, Imke, Jorun, Leonor, Nils, Oriane, Piers, Tamsin | Aldenmere, Bracken, Corliss, Dunmore, Elsworth, Fairhall, Granver, Hartewell, Iversen, Kestwick, Lanphier, Merrow, Norcliffe, Ostrander, Pellworth, Quillan |
| Zarova | Aleksa, Borys, Danika, Emil, Feodora, Grigor, Irena, Jarek, Kliment, Marek, Nadya, Oksana, Olek, Radomir, Vessa, Zlata | Barsovin, Chernova, Dravik, Golenko, Ilyvar, Kastrov, Lubenz, Mirovic, Nezhin, Ostrovak, Pavlin, Rzevin, Stanek, Velin, Vranek, Zorich |
| Khaldera | Adira, Bassam, Dalia, Emin, Farid, Ghada, Hakim, Idris, Jamila, Karam, Layth, Mouna, Nadir, Rafiqa, Samir, Zahra | Anwari, Badran, Chorfa, Dahane, Ghazal, Harouni, Idrissi, Jebel, Kassar, Lakhdar, Mahri, Nassef, Qadiri, Rahal, Sabbagh, Tazir |
| Suvarna | Anaya, Bao, Deven, Eiko, Farhan, Gita, Harun, Indrani, Jun, Kavita, Liang, Mei, Nikhil, Ryo, Sarala, Suchin | Anandan, Bhatta, Chetri, Feng, Gunawan, Harada, Ishvari, Jayaram, Kusuma, Liem, Matsuura, Narayan, Prasetyo, Sundaram, Takemori, Widjaja |
| Tembala | Bakari, Chipo, Dayo, Esi, Jelani, Kagiso, Kwame, Lindiwe, Mosi, Naledi, Obi, Panya, Thandi, Uzoma, Zola, Zuri | Abara, Bwalya, Diallo, Gakuru, Ilunga, Juma, Kagwe, Makena, Ndlovu, Okafor, Sankale, Tembo, Umaru, Wekesa, Zawadi, Chiweta |
| Meridios | Anaru, Aroha, Beltrán, Dario, Facundo, Iluka, Joaquín, Kiri, Manaia, Marisol, Otavio, Paloma, Rosario, Teo, Valentina, Ximena | Albarrán, Bramwell, Duarte, Escalante, Ferreyra, Gallardo, Herewini, Kahurangi, Mendarra, Oliveira, Paredes, Quiroga, Rangitane, Silveira, Tualagi, Whitcombe |

- **Trigger:** `07` §7.3 leadership change with no named Notable available; `09` byline generation for `{outlet}` quotes.
- **Effect:** `07` hash-pick contract fulfilled; pools are static data, zero RNG.
- **UI surface:** Region panel Notables row, election cards, headlines.
- **Interactions:** elections (`07` §7.2/§7.3); resistance (`06` §7.4 — the RES-T06b resistance-leader pools are kept disjoint from these by the collision rule above; a generated head of government and a generated cell leader can never share a name); determinism (`03` §2.2 — hash-derived, stream-free); meta (`13` — generated leaders count toward leader-related achievements).

### 3.7 Press outlets

Twelve named outlets for the `{outlet}` slot, two per continent, rotated LRU. The Open Ledger already exists (`02` Norvela — Espen Vorn's paper); eleven are new.

> New Canon: the outlet roster — Vespria: **The Morning Charter** (Arlenne), **Open Ledger** (Norvela). Zarova: **Velgrad Gazette**, **The Foundry Bell** (Ostrenia). Khaldera: **The Caravan Post** (Awran), **Meknara Review**. Suvarna: **The Straits Signal** (Maylaru), **Chandara Chronicle**. Tembala: **The Harbour Drum** (Mbaza), **Basin Courier** (Zerimba). Meridios: **The Longwave** (Australis), **Reef Herald** (Maruwai).

- **Trigger:** any `{outlet}` render; investigation-arc templates prefer outlets from `press-freedom`-tagged regions (`02` ATLAS-TAGS) when the fact's region has none.
- **Effect:** LRU pick, `news`-stream tie-break.
- **UI surface:** headline text; archive rows show the outlet as a byline in 10-pt sans.
- **Interactions:** Media Doctrine (`upgrades/media.md` — exposé-weight tags make `press-freedom` outlets appear more often, purely as flavor correlation); The Meridian Files (`03` §6.1 — after formation, R1/R2 investigation items append "— A MERIDIAN FILES PARTNER" to member outlets, cosmetic).

---
## 4. The fact catalog — sim milestones that make news

Every row is a real state change that queues a T0/T1 item when it happens. Facts dedupe by `factKey` (§6). "Family" points at the §5 template group.

TUNING: **NEWS-T05 — Fact catalog (sim milestone → headline)**

| Fact key | Emitting system | Tier | Priority | Template family | Re-emit gap |
|---|---|---|---|---|---|
| `EVT_FIXED:<id>` | `08` catalog firing (fixed headline) | T0 | 1 | verbatim transport | per event cooldown (`08`) |
| `PHASE_MERIDIAN` / `PHASE_ALETHEIA` | `03` §6.1 ratchets | T0 | 1 | NF-EXP-16 / NF-EXP-18 | once per run |
| `ELEC_*` (all `07` POL-T19 hooks) | `07` state machine | T0 | 1 | Group C | per hook instance |
| `CHOKE_STATE:<point>` | `02` chokepoint gate change | T0 | 2 | NF-ECN-07..12 | per state change |
| `GAMES_CLOSE:<host>` | `08` TM-T03 window end | T0 | 2 | NF-SPT-01 | per Games |
| `OP_BOTCH:<region>` | `03` §7 BOTCH outcome | T1 | 1 | NF-ORG-16..18 | per botch |
| `LEAK` | `03` §6.3 leak hit | T1 | 1 | NF-ORG-10..12 | per hit |
| `DEFECTION` | `03` §6.3 defection hit | T1 | 1 | NF-ORG-13..15 | per hit |
| `EXPOSE_FIRED:<region>` | `06` exposé action | T1 | 1 | NF-EXP-01..03 | per exposé |
| `DISINFO_OK:<region>` | `03` SIM-T22 Disinformation success | T1 | 2 | NF-EXP-07..09 | per success |
| `RES_TIER:<region>:<tier>` | `03` §4.2 tier gained (Cell→Movement→Front) | T1 | 2 | NF-RES-01..06 | per gain (hysteresis prevents flap) |
| `RES_ACTION:<region>:<type>` | `06` protest/reclaim/Concord/martyr/Ember slate | T1 | 2 | NF-RES-07..16 | per action |
| `REGION_LIBERATED:<region>` | `06` Liberated entry | T1 | 1 | NF-RES-17..18 | max 2 per region (mirrors `06`) |
| `FOOTHOLD:<region>` | `03` step 6 Groundwork→Influence 1 | T1 | 3 | NF-ORG-01..03 | once per region entry |
| `STATE_DOMINATED:<region>` / `STATE_CONTROLLED:<region>` | canon §3.2 state promotion | T1 | 3 | NF-ORG-04..09 | 10 d per region |
| `STATE_COLLAPSE:<region>` | Stability < 10 onset | T1 | 1 | NF-DIS family reuse (NF-DIS-08) | 30 d per region |
| `ECON_SWING:<region>:<dir>` | `03` §4.6 monthly delta ≥ ±3 | T1 | 3 | NF-ECN-01..06 | 30 d per region (monthly by construction) |
| `DEV_TIER:<region>` | Development tier change (`02` Springboard et al.) | T1 | 2 | NF-REG special + NF-TEC | per change |
| `LEADER_CHANGE:<region>:<cause>` | `07` §7.3 | T0 | 1 | NF-ELC-24..26 | per change |
| `WSI_BAND:<band>` | WSI monthly recompute crosses 80/60/40/20 (either direction) | T1 | 2 | NF-POL-13..14 | per crossing, 60 d floor |
| `FLASH_ESCALATE:<region>` | `03` §9.2 escalation stage ≥ 2 | T1 | 2 | NF-RES-07..09 reuse | per escalation |
| `EXPOSURE_EBB` | trailing 14-day mean net dExp ≤ −0.3 | T1 | 3 | NF-EXP-21 | 45 d |
| `MURMUR:<source>` | §10 foreshadow rolls | T2 | — | Group M + NF-ELC-27..28 | once per source instance |

> New Canon: the fact catalog above, including the WSI band thresholds 80/60/40/20 as news triggers and the `EXPOSURE_EBB` condition (14-day mean net dExp ≤ −0.3).

- **Trigger:** each row's emitting system, at its own tick step.
- **Effect:** queue one item; template family + register variant chosen at flush.
- **UI surface:** ticker + archive.
- **Interactions:** every listed system by construction; Flashpoints (`03` §9.2 — `OP_BOTCH` and `EXPOSE_FIRED` items deep-link to their Flashpoint marker: tapping the headline centers the map on it); Windfalls (`04` — `STATE_DOMINATED`/`STATE_CONTROLLED` headlines fire alongside the milestone Windfall spawn, same day, and the archive row shows the bubble's IP value once collected).

---

## 5. Template inventory — 204 templates

One row = one template (register variants count individually). Reg column: Q/P/R = register-specific; A = any register. Counts per group are stated and sum to **204**.

### Group A — Organization traces (18) — category: Investigation

The organization's footprint, reported by a world that mostly can't see it. Cover stories in Quiet; silhouettes in Pattern; case files in Reckoning.

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-ORG-01 | FOOTHOLD | Q | QUIET MONEY: {a} UNNAMED CONSORTIUM BUYS INTO {region} |
| NF-ORG-02 | FOOTHOLD | P | WHO OWNS THE NEW FREIGHT CONCESSION {region:loc}? FILINGS POINT OFFSHORE |
| NF-ORG-03 | FOOTHOLD | R | COMMISSION ALETHEIA ASKS WHY {region} SIGNED WITH {org} |
| NF-ORG-04 | STATE_DOMINATED | Q | {region} POSTS A QUIET QUARTER; MINISTERS CREDIT 'GOOD MANAGEMENT' |
| NF-ORG-05 | STATE_DOMINATED | P | EVERYTHING RUNS ON TIME {region:loc}, AND NOBODY CAN SAY WHY |
| NF-ORG-06 | STATE_DOMINATED | R | 'A MANAGED COUNTRY': {outlet} MAPS {org} ACROSS {region} |
| NF-ORG-07 | STATE_CONTROLLED | Q | {region} TOPS STABILITY RANKINGS FOR A THIRD STRAIGHT QUARTER |
| NF-ORG-08 | STATE_CONTROLLED | P | OPPOSITION {region:loc} ASKS WHERE ITS OPPOSITION WENT |
| NF-ORG-09 | STATE_CONTROLLED | R | {outlet}: {region} IS 'THE FINISHED PROJECT' OF {org} |
| NF-ORG-10 | LEAK | Q | MISFILED PAPERS SURFACE AT A {continent:adj} REGISTRY; CLERK SUSPENDED |
| NF-ORG-11 | LEAK | P | LEAKED MEMO DESCRIBES 'THE DIRECTOR'; EDITORS SPLIT ON AUTHENTICITY |
| NF-ORG-12 | LEAK | R | NEW LEAK LANDS ON COMMISSION ALETHEIA'S DESK WITHIN THE HOUR |
| NF-ORG-13 | DEFECTION | Q | MID-LEVEL EXECUTIVE VANISHES FROM A FERRY MANIFEST; FAMILY 'NOT CONCERNED' |
| NF-ORG-14 | DEFECTION | P | A DEFECTOR IS TALKING TO SOMEONE — {outlet} WON'T SAY WHO |
| NF-ORG-15 | DEFECTION | R | DEFECTOR TESTIFIES BEHIND GLASS; {org} NAMED UNDER OATH |
| NF-ORG-16 | OP_BOTCH | Q | BUNGLED BURGLARY AT A {region} LAW OFFICE PUZZLES POLICE |
| NF-ORG-17 | OP_BOTCH | P | THE {region} BREAK-IN LOOKS PROFESSIONAL, PROSECUTORS SAY — TOO PROFESSIONAL |
| NF-ORG-18 | OP_BOTCH | R | FAILED OPERATION {region:loc} HANDS COMMISSION ALETHEIA ITS BEST FILE YET |

### Group B — Investigation / Exposure arc (21) — category: Investigation

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-EXP-01 | EXPOSE_FIRED | Q | LOCAL PAPER ALLEGES VOTE-BUYING {region:loc}; OFFICIALS SHRUG |
| NF-EXP-02 | EXPOSE_FIRED | P | {outlet} PUBLISHES THE '{region} PAPERS'; THREE RESIGNATIONS BY NOON |
| NF-EXP-03 | EXPOSE_FIRED | R | THE {region} PAPERS GO GLOBAL; THE MERIDIAN FILES ADD A CHAPTER |
| NF-EXP-04 | ambient (Intelligence Activity ≥ 60 region) | Q | PROFILE: {notable:journalist}, THE EDITOR WHO READS SHIPPING MANIFESTS FOR FUN |
| NF-EXP-05 | ambient (same) | P | {notable:journalist} HIRES FORENSIC ACCOUNTANTS; 'WE ARE CLOSE' |
| NF-EXP-06 | ambient (same) | R | {notable:journalist} GETS A SECURITY DETAIL AND A STANDING OVATION |
| NF-EXP-07 | DISINFO_OK | Q | '{region} PAPERS' STORY CORRECTED; SOURCE DOCUMENTS 'UNRELIABLE' |
| NF-EXP-08 | DISINFO_OK | P | DUELING DOSSIERS: NOBODY CAN AGREE WHAT THE {region} FILES SHOW |
| NF-EXP-09 | DISINFO_OK | R | THE MERIDIAN FILES RETRACT A CHAPTER; COMMISSION ALETHEIA FUMES |
| NF-EXP-10 | ambient (`expose`-tag event aftermath) | Q | CUSTOMS AUDITOR {region:loc} REQUESTS THREE MORE FILING CABINETS |
| NF-EXP-11 | ambient (same) | P | AUDITORS ACROSS {continent} COMPARE NOTES; THE NOTES MATCH |
| NF-EXP-12 | ambient (same) | R | {number:count} AUDITORS SECONDED TO COMMISSION ALETHEIA IN ONE WEEK |
| NF-EXP-13 | ambient (transparency suit) | Q | TRANSPARENCY GROUP SUES FOR CUSTOMS RECORDS {region:loc} |
| NF-EXP-14 | ambient (same) | P | COURT UNSEALS {number:count} PAGES OF PROCUREMENT FILES {region:loc} |
| NF-EXP-15 | ambient (same) | R | UNSEALED FILES FEED THE MERIDIAN FILES' MASTER INDEX |
| NF-EXP-16 | PHASE_MERIDIAN | P | TWELVE NEWSROOMS, ONE SPREADSHEET: THE MERIDIAN FILES GO LIVE |
| NF-EXP-17 | Meridian chapter (each +10 Exposure while R1) | P | THE MERIDIAN FILES PUBLISH CHAPTER {number}: 'THE {continent:adj} LEDGER' |
| NF-EXP-18 | PHASE_ALETHEIA | R | COMMISSION ALETHEIA SEATED; MANDATE: 'FIND THE HAND' |
| NF-EXP-19 | Aletheia activity (weekly while R2) | R | COMMISSION ALETHEIA SUBPOENAS {number:count} SHELL REGISTRIES IN A DAY |
| NF-EXP-20 | Aletheia activity (weekly while R2) | R | ALETHEIA INVESTIGATORS LAND {region:loc} WITH SEALED WARRANTS |
| NF-EXP-21 | EXPOSURE_EBB | A | INVESTIGATION FATIGUE: EDITORS QUIETLY REASSIGN THE CONSPIRACY DESK |

### Group C — Election cycle (30) — category: Elections

Words for every `07` POL-T19 hook. `{class}` vocabulary is owned by `07`; unknown classes fall back to NF-ELC-09.

| ID | Hook | Reg | Template |
|---|---|---|---|
| NF-ELC-01 | ELEC_STUMP_OPEN | Q | CAMPAIGN SEASON OPENS {region:loc}: {faction} PROMISES 'STEADY HANDS' |
| NF-ELC-02 | ELEC_STUMP_OPEN | P | {region} CAMPAIGN OPENS UNDER FOREIGN-MONEY RUMORS |
| NF-ELC-03 | ELEC_STUMP_OPEN | R | OBSERVERS FLOOD {region} AS CAMPAIGN OPENS; ALETHEIA WATCHES THE WATCHERS |
| NF-ELC-04 | ELEC_POLL | A | {house}: {faction} AT {pct}% ({moe}) {region:loc} |
| NF-ELC-05 | ELEC_POLL | A | POLL OF POLLS {region:loc}: {faction} EDGES AHEAD; {house} DISSENTS |
| NF-ELC-06 | ELEC_RESULT (sweep) | A | {faction} SWEEPS {region}: {pct}% AND A MANDATE |
| NF-ELC-07 | ELEC_RESULT (narrow) | A | {faction} SCRAPES HOME BY {number} POINTS {region:loc} |
| NF-ELC-08 | ELEC_RESULT (upset) | A | UPSET {region:loc}: {faction} UNSEATS {party} AGAINST EVERY POLL |
| NF-ELC-09 | ELEC_RESULT (hold) | A | NO CHANGE {region:loc}: {party} HOLDS; TURNOUT {pct}% |
| NF-ELC-10 | ELEC_HUNG | A | HUNG ASSEMBLY {region:loc}; COALITION MATH BEGINS |
| NF-ELC-11 | ELEC_ANNULLED | A | {region} COURT ANNULS THE VOTE; RERUN ORDERED |
| NF-ELC-12 | ELEC_SNAP | A | SNAP ELECTION CALLED {region:loc}; MARKETS BLINK |
| NF-ELC-13 | ELEC_SNAP | A | GOVERNMENT FALLS {region:loc}: SNAP VOTE IN {number} DAYS |
| NF-ELC-14 | ELEC_DISPUTED | A | RECOUNT {region:loc}: MARGIN INSIDE {number:count} BALLOTS |
| NF-ELC-15 | ELEC_DISPUTED | A | LOSERS ALLEGE 'IRREGULARITIES' {region:loc}; COMMISSION COUNTS AGAIN |
| NF-ELC-16 | ELEC_STOLEN_SCANDAL | P | 'THE STOLEN BALLOT': {outlet} PUBLISHES THE {region} TAPES |
| NF-ELC-17 | ELEC_STOLEN_SCANDAL | R | STOLEN-ELECTION FINDING {region:loc} GOES STRAIGHT TO COMMISSION ALETHEIA |
| NF-ELC-18 | SUCC_WINDOW_OPEN (Velgrad) | A | PALACE SILENCE IN VELGRAD: THE SUCCESSION QUESTION OPENS |
| NF-ELC-19 | SUCC_WINDOW_OPEN (generic) | A | {region} ENTERS A SUCCESSION WINDOW; THREE COURTS, ONE CHAIR |
| NF-ELC-20 | SUCC_RESULT (The Garrison) | A | THE GARRISON TAKES THE PALACE: RIFLES COUNTED, QUESTION SETTLED |
| NF-ELC-21 | SUCC_RESULT (The Chancery) | A | THE CHANCERY PREVAILS: SIGNATURES BEAT RIFLES IN VELGRAD |
| NF-ELC-22 | SUCC_RESULT (The Vault) | A | THE VAULT'S CANDIDATE EMERGES; NOBODY REMEMBERS VOTING |
| NF-ELC-23 | CONGRESS_RESULT | A | {faction} FACTION CARRIES THE CONGRESS IN TSINGARA |
| NF-ELC-24 | LEADER_CHANGE (election) | A | {leader} TAKES OFFICE {region:loc}, PROMISES 'AN ORDINARY TERM' |
| NF-ELC-25 | LEADER_CHANGE (scandal) | A | {leader} RESIGNS BY LETTER; DEPUTY SWORN IN BY LUNCH |
| NF-ELC-26 | LEADER_CHANGE (health) | A | {region} MOURNS: {leader} DIES IN OFFICE; SUCCESSION ORDERLY |
| NF-ELC-27 | POLICY_ENACTED | A | {region} ENACTS {policy}; {faction} CALLS IT 'DELIVERY' |
| NF-ELC-28 | POLICY_ENACTED | A | INK DRIES ON {policy} {region:loc}; IMPLEMENTATION 'IMMEDIATE' |
| NF-ELC-29 | MURMUR:election | A | COALITION SOUNDINGS BEGIN {region:loc}; PRINTERS QUOTE POSTER BULK RATES |
| NF-ELC-30 | MURMUR:election | A | {faction} BOOKS EVERY HALL {region:loc} FOR NEXT MONTH |

### Group D — Politics, non-election (15) — category: Politics

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-POL-01 | ambient (surveillance debate) | Q | {region} DEBATES A CAMERA BILL; PRIVACY GROUPS OBJECT POLITELY |
| NF-POL-02 | ambient (same) | P | WHO WROTE {region}'S CAMERA BILL? DRAFT METADATA POINTS ABROAD |
| NF-POL-03 | ambient (same) | R | CAMERA BILL {region:loc} SHELVED; SPONSORS CANNOT EXPLAIN ITS ORIGIN |
| NF-POL-04 | summit aftermath (`08` `summit` tag) | A | SUMMIT COMMUNIQUÉ RUNS {number} PAGES; VERBS MOSTLY FUTURE TENSE |
| NF-POL-05 | ambient | A | ASSEMBLY OF ORBIS VOTES {number}–{number} ON A NONBINDING EVERYTHING |
| NF-POL-06 | ambient | A | {region} CENSUS RETURNS: {number} MILLION AND COUNTING |
| NF-POL-07 | ambient | A | {region} AND {region2} INITIAL A BORDER PROTOCOL; MAPS UNCHANGED |
| NF-POL-08 | ambient | A | HIGH COURT {region:loc} VOIDS EMERGENCY DECREE {number} |
| NF-POL-09 | ambient | A | CABINET RESHUFFLE {region:loc}: FOUR PORTFOLIOS, ONE SURVIVOR |
| NF-POL-10 | ambient | A | {number:count} SIGNATURES DELIVERED BY WHEELBARROW {region:loc} |
| NF-POL-11 | ambient | A | {region} MARKS FOUNDING DAY WITH {a} {number}-GUN SALUTE AND MILD RAIN |
| NF-POL-12 | ambient | A | AMBASSADOR RECALLED 'FOR CONSULTATIONS'; AIRPORT PHOTO SAYS OTHERWISE |
| NF-POL-13 | WSI_BAND (falling) | A | WORLD DISORDER INDEX PRINTS ITS WORST QUARTER IN A DECADE |
| NF-POL-14 | WSI_BAND (rising) | A | 'A CALMER YEAR': GLOBAL ORDER MEASURES RECOVER |
| NF-POL-15 | ambient | A | {region} PARDONS {number:count} TAX EXILES; ONE DECLINES ON PRINCIPLE |

### Group E — Economy (18) — category: Economy

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-ECN-01 | ECON_SWING up | Q | FACTORY ORDERS {region:loc} UP {pct}%; MINISTRY TAKES CREDIT |
| NF-ECN-02 | ECON_SWING up | P | THE {region} RECOVERY HAS A QUIET INVESTOR NOBODY CAN NAME |
| NF-ECN-03 | ECON_SWING up | R | ALETHEIA AUDITORS ASK WHO REALLY FUNDS THE {region} BOOM |
| NF-ECN-04 | ECON_SWING down | Q | OUTPUT SLIPS {pct}% {region:loc}; 'SEASONAL,' SAYS THE CENTRAL BANK |
| NF-ECN-05 | ECON_SWING down | P | CAPITAL IS LEAVING {region} ON A SCHEDULE, ANALYSTS NOTICE |
| NF-ECN-06 | ECON_SWING down | R | THE {region} SLUMP READS LIKE A PUNISHMENT, WRITES {outlet} |
| NF-ECN-07 | CHOKE_STATE tighten | A | MAYLARU STRAITS CONVOYS DROP TO ONE LANE; INSURERS REPRICE BY NOON |
| NF-ECN-08 | CHOKE_STATE tighten | A | QASSARA CANAL POSTS RESTRICTED TRANSIT; TANKERS SWING SOUTH |
| NF-ECN-09 | CHOKE_STATE tighten | A | KESTREL AIR HUB GROUNDS LONG-HAUL SLOTS; MAIL MOVES BY SHIP |
| NF-ECN-10 | CHOKE_STATE ease | A | MAYLARU STRAITS REOPEN BOTH LANES; SPOT FREIGHT FALLS {pct}% |
| NF-ECN-11 | CHOKE_STATE ease | A | QASSARA CANAL CLEARS ITS QUEUE IN {number} DAYS FLAT |
| NF-ECN-12 | CHOKE_STATE ease | A | KESTREL AIR HUB RESTORES THE NIGHT BOARD; CARGO RATES EXHALE |
| NF-ECN-13 | ambient | A | HARVEST IN EARLY: {region} GRAIN COMES IN {pct}% OVER FORECAST |
| NF-ECN-14 | ambient | A | CONTAINER INDEX TICKS UP FOR A FIFTH WEEK; NOBODY THANKS ANYONE |
| NF-ECN-15 | ambient | A | {region} CENTRAL BANK HOLDS RATES; STATEMENT SHORTER THAN THIS HEADLINE |
| NF-ECN-16 | ambient | A | JOBS DAY {region:loc}: {number:count} HIRED, MOSTLY IN LOGISTICS |
| NF-ECN-17 | ambient | A | {region} BOURSE CLOSES AT A RECORD; FLOOR TRADERS BLAME THE WEATHER |
| NF-ECN-18 | ambient | A | SALT CONTRACT PRICES DOUBLE {region:loc}; SOUP UNAFFECTED, SAYS GUILD |

### Group F — Resistance (18) — category: Resistance

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-RES-01 | RES_TIER Cell→Movement | Q | NEIGHBORHOOD COMMITTEES {region:loc} FEDERATE; DEMANDS: BUSES, BREAD, BALLOTS |
| NF-RES-02 | RES_TIER Cell→Movement | P | THE {region} MOVEMENT PRINTS ITS OWN NEWSPAPER; CIRCULATION DOUBLES WEEKLY |
| NF-RES-03 | RES_TIER Cell→Movement | R | {region} MOVEMENT NAMES THE ENEMY: 'THE QUIET HAND' |
| NF-RES-04 | RES_TIER Movement→Front | Q | GENERAL ASSEMBLY {region:loc} DECLARES A 'FRONT'; POLICE KEEP THEIR DISTANCE |
| NF-RES-05 | RES_TIER Movement→Front | P | THE {region} FRONT CONTROLS THREE DISTRICTS AFTER DARK |
| NF-RES-06 | RES_TIER Movement→Front | R | THE {region} FRONT OFFERS COMMISSION ALETHEIA ITS ARCHIVES |
| NF-RES-07 | RES_ACTION protest | Q | {number:count} MARCH {region:loc}; ONE ARREST, FOR JAYWALKING |
| NF-RES-08 | RES_ACTION protest | P | {number:count} MARCH {region:loc} UNDER ONE SLOGAN: 'WHO SIGNS THE CHECKS?' |
| NF-RES-09 | RES_ACTION protest | R | GENERAL STRIKE {region:loc}: {number:count} OUT, PORTS DARK |
| NF-RES-10 | RES_ACTION reclaim | A | TOWN HALL {region:loc} CHANGES HANDS WITHOUT A SHOT |
| NF-RES-11 | RES_ACTION reclaim | A | THE FRONT RUNS THE PORT NOW, AND THE PORT RUNS ON TIME |
| NF-RES-12 | RES_ACTION Concord | A | DELEGATES FROM {number:count} MOVEMENTS MEET AT SEA; COMMUNIQUÉ ONE LINE LONG |
| NF-RES-13 | RES_ACTION Concord | A | 'THE CONCORD' SIGNS A MUTUAL-AID PACT ACROSS {number:count} REGIONS |
| NF-RES-14 | RES_ACTION martyr | A | A FUNERAL {region:loc} BECOMES A MARCH OF {number:count} |
| NF-RES-15 | RES_ACTION martyr | A | THE NAME ON EVERY WALL {region:loc} BELONGED TO A LIBRARIAN |
| NF-RES-16 | RES_ACTION Ember slate | A | THE EMBER SLATE FILES PAPERS {region:loc}; THE STREET MOVES TO THE BALLOT |
| NF-RES-17 | REGION_LIBERATED | A | {region} DECLARES ITSELF 'FREE OF THE HAND'; STREET RENAMING BEGINS |
| NF-RES-18 | REGION_LIBERATED | A | CROWDS {region:loc} BURN A FLAG NO COUNTRY CLAIMS |

### Group G — Disasters, follow-ups (10) — category: Disasters

`08-events-world-storylines.md` owns the disaster headlines; these are the aftermath beats it hands to 09 ("inquest follow-ups"). Keyed to active disaster modifiers by region.

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-DIS-01 | inquest (D+7) | Q | INQUEST OPENS INTO THE {region} DISASTER; ENGINEERS TESTIFY FIRST |
| NF-DIS-02 | inquest (D+7) | P | INQUEST FINDS THE {region} MAINTENANCE LEDGER... EDITED |
| NF-DIS-03 | inquest (D+7) | R | DISASTER INQUEST {region:loc} SUBPOENAS OFFSHORE OWNERS |
| NF-DIS-04 | relief (D+3) | A | RELIEF CONVOYS REACH {region}; {number:count} UNDER CANVAS TONIGHT |
| NF-DIS-05 | donor conference (D+14) | A | DONOR CONFERENCE PLEDGES {number} MILLION IN AID FOR {region}; DISBURSEMENT 'SOON' |
| NF-DIS-06 | reconstruction (D+60) | A | FIRST REBUILT BRIDGE OPENS {region:loc}; RIBBON RECYCLED |
| NF-DIS-07 | camps persist (D+90) | A | THE TENT CITY {region:loc} GETS STREET NAMES AND A SCHOOL BELL |
| NF-DIS-08 | STATE_COLLAPSE | A | {region} STOPS ANSWERING ITS OWN PHONES; NEIGHBORS SEAL CROSSINGS |
| NF-DIS-09 | anniversary (D+360) | A | ONE YEAR ON, {region} PAUSES AT THE HOUR THE SIRENS STARTED |
| NF-DIS-10 | decree lifted (modifier expiry) | A | {region} LIFTS ITS EMERGENCY DECREE AFTER {number} DAYS |

### Group H — Technology (12) — category: Technology

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-TEC-01 | ambient (data economy) | Q | {region} WELCOMES A DATA FIRM WITH NO CUSTOMERS AND FULL FLOORS |
| NF-TEC-02 | ambient (same) | P | WHAT DOES THE {region} DATA FIRM ACTUALLY SELL? FORMER STAFF GO QUIET |
| NF-TEC-03 | ambient (same) | R | RAIDED {region} DATA FIRM KEPT FILES ON {number} MILLION |
| NF-TEC-04 | ambient | A | {adj} ROCKET PUTS {number:count} RELAY SATELLITES UP IN ONE WINDOW |
| NF-TEC-05 | ambient | A | NEW SEA CABLE LANDS {region:loc}; PING TIMES HALVE, RENTS FOLLOW |
| NF-TEC-06 | ambient | A | SPECTRUM AUCTION {region:loc} RAISES {number} MILLION AND FOUR LAWSUITS |
| NF-TEC-07 | ambient | A | AUTOMATION CENSUS: ONE IN {number} {adj} JOBS NOW SUPERVISES A MACHINE |
| NF-TEC-08 | ambient | A | FREE CIPHER SUITE PASSES {number} MILLION INSTALLS {region:loc} |
| NF-TEC-09 | DEV_TIER / breakthrough aftermath | A | STANDARDS VOTE GOES {adj}: THE NEW GRID SPEAKS THEIR DIALECT |
| NF-TEC-10 | ambient | A | {region} OBSERVATORY FINDS A COMET; NAMING RIGHTS DISPUTE FINDS IT FIRST |
| NF-TEC-11 | ambient | A | DRIVERLESS FERRY CROSSES THE {chokepoint} WITH AN EMPTY BRIDGE |
| NF-TEC-12 | ambient | A | GRID STRESS TEST {region:loc} PASSES; ENGINEERS CELEBRATE BY CANDLELIGHT |

### Group I — Culture (10) — category: Culture

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-CUL-01 | ambient | A | {region} BIENNALE OPENS WITH {a} {number}-TON INSTALLATION OF SHREDDED FORMS |
| NF-CUL-02 | ambient | A | THE LAUREATE IS {adj}; ACCEPTANCE SPEECH THANKS 'EVERY CENSOR I OUTLIVED' |
| NF-CUL-03 | festival (`08` `festival` tag window) | A | LANTERN SEASON OPENS {region:loc}; {number:count} EXPECTED BY THE WATER |
| NF-CUL-04 | ambient | A | MEKNARA ARCHIVES DIGITIZE {number:count} FOLIOS; SCHOLARS MOURN THE DUST |
| NF-CUL-05 | ambient | A | {adj} FILM TAKES THE GOLDEN REEL; DIRECTOR CALLS IT 'A DOCUMENTARY, UNFORTUNATELY' |
| NF-CUL-06 | ambient | A | OPERA HOUSE {region:loc} REOPENS; FIRST NIGHT SOLD OUT TO SCAFFOLDERS |
| NF-CUL-07 | ambient | A | THE MURAL {region:loc} CHANGED OVERNIGHT AGAIN; CITY DENIES OWNING LADDERS |
| NF-CUL-08 | ambient (campus) | A | STUDENT CONGRESS {region:loc} DEBATES FOR 41 HOURS, RESOLVES TO KEEP DEBATING |
| NF-CUL-09 | ambient | A | DICTIONARY ADDS 'DOOMSCROLL,' DELETES 'PRIVACY' — EDITORS INSIST IT'S ALPHABETICAL |
| NF-CUL-10 | ambient | A | TOURING CHOIR FROM {region} SELLS OUT {region2}; ENCORE IN BOTH ANTHEMS |

### Group J — Sports (10) — category: Sports

> New Canon: Orbis sports fixtures — **courtball** (the world's most-followed team sport), **The Amphora Cup** (annual courtball championship, month Ombre), **The Straits Regatta** (annual open-water race through the Maylaru Straits, month Junos), **The Highland Rally** (annual mountain motor rally over the Drazna passes, month Aster). The Continental Games are canon from `08` TM-T03.

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-SPT-01 | GAMES_CLOSE | A | THE CONTINENTAL GAMES CLOSE IN {region}: {number:count} RECORDS, ONE ASTERISK PENDING |
| NF-SPT-02 | Games window ambient | A | {adj} SPRINTER TAKES THE HUNDRED; ANTHEM PLAYED TWICE BY REQUEST |
| NF-SPT-03 | Amphora Cup (Ombre) | A | THE AMPHORA CUP FINAL GOES TO EXTRA COURTS; {region} STOPS WORKING |
| NF-SPT-04 | Amphora Cup (Ombre) | A | {adj} SIDE LIFTS THE AMPHORA CUP; HARBOR HORNS UNTIL DAWN |
| NF-SPT-05 | Straits Regatta (Junos) | A | THE STRAITS REGATTA CROWNS ITS FIRST {adj} CHAMPION IN A GENERATION |
| NF-SPT-06 | Highland Rally (Aster) | A | FOG ON THE PASSES DECIDES THE HIGHLAND RALLY; A SHEPHERD FINISHES THIRD |
| NF-SPT-07 | ambient | A | COURTBALL TRANSFER RECORD BROKEN: {number} MILLION FOR A LEFT-HANDED KEEPER |
| NF-SPT-08 | ambient | A | NEW STADIUM {region:loc} OPENS UNDER BUDGET; INQUIRY OPENED INTO WHY |
| NF-SPT-09 | ambient | A | COURTBALL LEAGUE ADOPTS BLOOD PASSPORTS; RECORDS EXPECTED TO COOL |
| NF-SPT-10 | ambient | A | {adj} CAPTAIN RETIRES AFTER {number} SEASONS; STATUE COMMISSIONED, POSE DISPUTED |

### Group K — Weather-lite ambient (10) — category: Weather

Zero simulation effect by definition; disaster weather belongs to `08`. These exist so the world has skies.

| ID | Fact | Reg | Template |
|---|---|---|---|
| NF-WEA-01 | ambient (Serot–Helion) | A | SEROT HEAT BREAKS RECORDS {region:loc}; FOUNTAINS DECLARED PUBLIC |
| NF-WEA-02 | ambient (Frost–Ender) | A | FIRST SNOW CLOSES THE {region} PASSES; SLEDGE MAIL RESUMES |
| NF-WEA-03 | ambient | A | FOG SHUTS THE {region} HARBOR FOR A MORNING; POETS FILE EARLY |
| NF-WEA-04 | ambient | A | METEOR SHOWER PEAKS OVER {continent} TONIGHT; DIM YOUR PORCHES |
| NF-WEA-05 | ambient (coastal region) | A | KING TIDE FLOODS THE {region} ESPLANADE; CAFES MOVE ONE STREET UP |
| NF-WEA-06 | ambient (Avel–Junos) | A | POLLEN FRONT CROSSES {region}; PHARMACIES POST SUNRISE HOURS |
| NF-WEA-07 | ambient (Vespria/Zarova) | A | AURORA VISIBLE AS FAR SOUTH AS {region}; TRAFFIC SLOWS TO LOOK |
| NF-WEA-08 | ambient (Khaldera) | A | DUST BLOOM PAINTS {region} SUNSETS RED FOR A WEEK |
| NF-WEA-09 | ambient (Suvarna) | A | THE MONSOON ARRIVES {region:loc} ON THE DAY THE OLD CALENDARS PROMISED |
| NF-WEA-10 | ambient | A | PERFECT WEATHER {region:loc}; NO FURTHER DETAILS |

### Group L — Region-flavored specials (24) — category: per template

One per region (≥3 per continent, satisfied 4× over). Category chip shown in parentheses. Cooldown 30 days each (NEWS-T06).

| ID | Region | Template |
|---|---|---|
| NF-REG-01 | Arlenne (Economy) | ARLENNE REGULATOR FINES A BANK MORE THAN ITS FOUNDING CAPITAL |
| NF-REG-02 | Norvela (Politics) | NORVELA PUBLISHES EVERY MINISTER'S CALENDAR, AGAIN, ON TIME |
| NF-REG-03 | Solmara (Economy) | SOLMARA'S CRUISE SEASON OPENS: {number:count} BERTHS, ONE GANGWAY STRIKE |
| NF-REG-04 | Kestrel Isles (Politics) | KESTREL ISLES DECLASSIFIES A 60-YEAR-OLD FILE; THREE NOVELS RUINED |
| NF-REG-05 | Velgrad (Politics) | VELGRAD PARADE REHEARSES AT NIGHT; RESIDENTS ASKED NOT TO NOTICE |
| NF-REG-06 | Ostrenia (Economy) | OSTRENIA'S BLAST FURNACE NO. 9 RELIGHTS; THE UNION BAND PLAYS |
| NF-REG-07 | Tirvala (Politics) | TIRVALA HOSTS BOTH NEIGHBORS' TRADE FAIRS IN THE SAME WEEK, CAREFULLY |
| NF-REG-08 | Drazna (Politics) | DRAZNA CUSTOMS SEIZES {number:count} CRATES LABELED 'HONEY'; NONE CONTAIN HONEY |
| NF-REG-09 | Qassara (Technology) | QASSARA UNVEILS A TOWER TALLER THAN ITS LAST TOWER |
| NF-REG-10 | Meknara (Culture) | MEKNARA ARCHIVES DATE A DISPUTED FOLIO; TWO SCHOOLS RECONCILE, ONE SPLITS |
| NF-REG-11 | Ashkara (Politics) | ASHKARA EXTENDS CONSCRIPTION BY 90 DAYS; BORDER 'CALM BUT ATTENTIVE' |
| NF-REG-12 | Awran (Politics) | AWRAN'S NOMAD FEDERATIONS AGREE GRAZING MAPS BY SATELLITE PHONE |
| NF-REG-13 | Chandara (Politics) | CHANDARA'S RAIL TIMETABLE REWRITTEN OVERNIGHT; A BILLION ADAPT BY LUNCH |
| NF-REG-14 | Tsingara (Economy) | TSINGARA SHIPS ITS TEN-MILLIONTH FREIGHT DRONE; QUOTA RAISED |
| NF-REG-15 | Maylaru (Culture) | MAYLARU LIGHTS THE STRAITS FESTIVAL: {number:count} LANTERN BOATS COUNTED |
| NF-REG-16 | Okaru (Economy) | OKARU'S OLDEST FIRM TURNS 400; APOLOGIZES FOR THE FUSS |
| NF-REG-17 | Kwahari (Economy) | KWAHARI ASSAYS A NEW SEAM; BOOMTOWN RENTS DOUBLE BEFORE THE PRESS RELEASE |
| NF-REG-18 | Mbaza (Technology) | MBAZA STARTUP DELIVERS BY KITE; ROOFTOPS BECOME ADDRESSES |
| NF-REG-19 | Zerimba (Economy) | ZERIMBA'S GRAIN BARGES QUEUE {number:count} DEEP AT THE RIVER MOUTH |
| NF-REG-20 | Sonhara (Technology) | SONHARA'S SOLAR FIELDS EXPORT NOON TO THREE NEIGHBORS |
| NF-REG-21 | Australis (Economy) | AUSTRALIS MINE TOWN VOTES TO MOVE ITSELF 40 KILOMETERS WEST |
| NF-REG-22 | Maruwai (Politics) | MARUWAI COURT GRANTS A REEF LEGAL PERSONHOOD; THE REEF DECLINES COMMENT |
| NF-REG-23 | Patagora (Economy) | PATAGORA CELEBRATES THE BOOM; ECONOMISTS PRE-WRITE THE BUST COLUMN |
| NF-REG-24 | Corvado (Culture) | CORVADO CARNIVAL HIRES {number:count} DRUMMERS; PRODUCTIVITY FORGIVEN |

### Group M — Murmurs, non-election (8) — category: matches source

Foreshadow wording (§10). Election murmurs live in Group C (NF-ELC-29/30).

| ID | Murmur source | Reg | Template |
|---|---|---|---|
| NF-MRM-01 | unrest brewing (watch-pin-grade spawn P) | A | SHOPKEEPERS {region:loc} BOARD THEIR WINDOWS 'JUST FOR THE SEASON' |
| NF-MRM-02 | scheduled economy beat | A | OPTIONS DESKS PRICE A {region} SHOCK NOBODY WILL NAME |
| NF-MRM-03 | succession arming | A | PALACE PHYSICIANS {region:loc} CANCEL LEAVE; STATEMENT PROMISED 'SHORTLY' |
| NF-MRM-04 | disaster season month | A | INSURERS RE-READ THE {month} CHARTS; COASTAL PREMIUMS TICK UP |
| NF-MRM-05 | scheduled summit beat | A | ADVANCE TEAMS BOOK EVERY SUITE {region:loc}; FLAGS UNCONFIRMED |
| NF-MRM-06 | scheduled breakthrough beat | A | A {region} LAB ORDERS CHAMPAGNE-GRADE GLASSWARE IN BULK |
| NF-MRM-07 | Continental Games eligible | A | SURVEYORS MEASURE STADIUMS ACROSS {continent}; BID SEASON SUSPECTED |
| NF-MRM-08 | chokepoint stress trending | A | THE PILOTS' GUILD AT THE {chokepoint} QUIETLY DOUBLES ITS RETAINER |

**Inventory total: 18 + 21 + 30 + 15 + 18 + 18 + 10 + 12 + 10 + 10 + 10 + 24 + 8 = 204 templates.**

---

## 6. Anti-repetition

Three defenses, applied in order: fact dedupe, cooldowns, slot memory.

TUNING: **NEWS-T06 — Anti-repetition constants**

| Constant | Value |
|---|---|
| Fact dedupe | one item per `factKey` instance; repeatable facts re-emit no sooner than the NEWS-T05 gap |
| Ambient template cooldown | Politics 6 d · Economy 5 d · Resistance 4 d · Disasters 8 d · Technology 8 d · Culture 8 d · Sports 6 d · Weather 4 d · Investigation-ambient 5 d · Region specials 30 d |
| Ambient category cooldown | same category twice in one day: second candidate weight ×0.5; three: ×0 |
| Slot memory ring | last 12 emitted items (regions, notables, outlets, org-shadow terms) |
| Region reuse penalty | region appeared in last 5 items → candidate weight ×0.5 |
| Notable reuse penalty | notable appeared in last 10 items → candidate weight ×0.25 |
| Variant rotation | among a fact's register-matching variants, pick least-recently-used; ties broken by one `news`-stream draw |
| Ambient selection | one weighted draw per ambient slot on the `news` stream: weight = category base 1.0 × cooldown gates × slot-memory penalties |
| Seasonal gates | month-conditioned templates (NF-WEA, NF-SPT-03..06) have weight 0 outside their months |

- **Trigger:** every flush (ambient selection); every emission (memory update).
- **Effect:** table values; cooldowns and the memory ring are save state.
- **UI surface:** none — the absence of déjà vu is the feature.
- **Interactions:** determinism (`03` §2.2 — all draws on the `news` stream, §11); Windfall saturation (`04` ECO-T05 is the same design pattern applied to IP; the two systems share the "the market absorbs only so much" philosophy but no code); events (`08` per-ID cooldowns already gate T0 — this table never overrides them).

> New Canon: the NEWS-T06 constants.

---

## 7. Ticker behavior

The ticker is the top-HUD strip (canon §5.5), one line of small-caps display serif on charcoal (`#14161a`), gold accents (`#c9a227`) reserved for lead stories.

TUNING: **NEWS-T07 — Ticker UI constants**

| Constant | Value |
|---|---|
| Scroll speed | 90 px/s at 1× (1280-px reference width; scales with root font) |
| Speed at 2× / 4× game speed | 105 / 120 px/s (readability cap — news influx rises with game speed, scroll barely does) |
| Paused game | ticker keeps scrolling current playlist; no new items (sim is stopped) |
| Hover / touch-hold | pauses scroll; release resumes over 400 ms ease-out |
| Separator | small gold ◆ with 32 px padding |
| Item order | playlist order per NEWS-T02 (T0 → priority → age) |
| New-item entrance | single 300 ms paper-light sweep behind the text — never a pulse (canon §5.6) |
| Lead-story styling | gold underline + ● glyph before text; tap target = full headline extent, min 44 px height |
| Unread badge | left end-cap shows unread archive count, "99+" cap |
| Category glyph | 12 px thin-line glyph before each item (10 categories, `11` owns the glyph set) |
| Headline tap | opens News archive scrolled to that item; tap elsewhere on strip opens archive at top |
| Fact deep-link | items with a region payload show a ▸ chevron; tapping it centers the map on the region instead |

- **Trigger:** playlist changes at step 13; user hover/tap.
- **Effect:** table values.
- **UI surface:** top HUD strip; coexists with the Signals drawer (`upgrades/research.md` RES-F4) which slides down *from under* the ticker — drawer open pauses ticker scroll.
- **Interactions:** speed controls (canon §5.5 — speed changes retune scroll rate live); Flashpoints (deep-link chevron can center on a Flashpoint region, complementing canon §3.7 tap behavior); Research (Signals drawer interplay above); audio (`12-audio.md` — T0 items of priority 1 fire a single muted teletype stinger, max 3/day).

> New Canon: the NEWS-T07 constants and the ▸ deep-link chevron.

---

## 8. News archive

Full-screen dossier panel (aged paper `#e8e2d0`, canon §5.7), opened from the ticker (canon §5.5).

### 8.1 Layout and filtering

Reverse-chronological list under day headers ("14 SEROT 2041"). Filter row: **ALL** · Politics · Elections · Economy · Resistance · Investigation · Disasters · Technology · Culture · Sports · Weather · **LEADS** (multi-select chips; LEADS intersects with category chips).

### 8.2 Constants

TUNING: **NEWS-T08 — News archive constants**

| Constant | Value |
|---|---|
| Capacity | 500 items FIFO; unexpired lead stories are never pruned |
| Unread marker | gold dot, cleared after 1 s in viewport or via "mark all read" |
| Unread definition | item never fully scrolled past on the ticker AND never viewed in archive |
| Row detail | tap row → expands: exact sim value under banded numbers (§3.3), source system, region link, faction chips |
| Aging style | rows > 7 d at 80% ink; > 30 d at 60% ink |
| Lead rows | gold left rule + "LEAD" stamp; expired uncollected leads restamp "LAPSED" |
| Retraction | Disinformation-retracted items render strikethrough with a one-line correction note — never deleted |
| Search | none in v1 (explicit non-goal; filters + day headers suffice) |

- **Trigger:** ticker tap; any emission (append).
- **Effect:** table values; archive contents and read-bits are save state.
- **UI surface:** the archive panel; unread count feeds the ticker badge.
- **Interactions:** lead stories (§9 — the archive is where near-expiry leads are rescued); Disinformation op (`03` SIM-T22 — retraction rendering above); statistics (`13` — items read / leads tapped counters); UI docs (`10`/`11` own final layout and animation curves).

### 8.3 Aging out

Items leave the ticker after 3 days (NEWS-T02) but persist in the archive until FIFO pruning. Nothing the player has flagged (long-press → pin, max 20 pins) is ever pruned.

### 8.4 Retraction rule

A successful Disinformation op against an exposé strikes through the target item (§8.2) and emits its own NF-EXP-07..09 item. History is edited in plain sight — the archive shows both lines, which is the joke.

---

## 9. Lead stories — the tappable 12%

A minority of headlines are **lead stories**: tappable items that open a small opportunity. They are the feed's mechanical hook — news you can *act on*.

### 9.1 Selection

TUNING: **NEWS-T09 — Lead-story selection**

| Rule | Value |
|---|---|
| Eligible tiers | T1 facts and T3 ambient; T0, T2, and Weather category excluded |
| Eligible categories | Economy, Politics, Culture, Sports, Technology, Region specials, Elections (Stump only), Investigation (org-trace facts → Dossier type only) |
| Gate | `fnv1a32(runSeed + ":" + day + ":" + factKey) mod 1000 < 120 + 10 × news.lead.chance.add` (base 12.0%) |
| Daily cap | 1 lead story per day (first eligible item in flush order wins the gate) |
| 30-day cap | 8 lead stories per rolling 30 days |
| Type split | same hash, next bit: 55% **Windfall lead**, 45% **Dossier lead**; Windfall leads beyond the NEWS-T10 ledger downgrade to Dossier |
| Tappable window | 5 days from emission, then LAPSED |
| Target share | 10–15% of eligible headlines across a run (12.0% design center) |

**Why hash, not stream:** SIM-T03 reserves the `news` stream for picks that never feed back into state. A tapped lead *does* change state (via player input, like collecting a Windfall) — so selection is stream-free hashing, and the `news` stream stays cosmetically pure.

- **Trigger:** flush of an eligible item.
- **Effect:** item marked tappable with type + expiry; gold styling (NEWS-T07).
- **UI surface:** ticker gold underline + ● ; archive LEAD stamp.
- **Interactions:** IP economy (`04` — Windfall leads, §9.2); Operations/Exposure (Dossier options write real modifiers, §9.3); Research (`news.lead.chance.add` reserved hook); determinism (`03` §2.2 hash discipline).

### 9.2 Windfall leads — the Newsprint Windfall

Tapping a Windfall lead credits IP through the `04` §1.1 pipeline (steps 3–5 and 8 apply: `windfall.ip.mult` — Syndicate ×1.20 — and `ip.gain.mult` count; saturation tier and lifetime decay are skipped).

TUNING: **NEWS-T10 — Newsprint Windfall payoffs**

| Constant | Quiet | Pattern | Reckoning |
|---|---|---|---|
| Base IP on tap | 3 | 3 | 2 |
| Newsprint ledger (rolling 30 d) | 3 | 3 | 3 |
| Budget ceiling | ≤ 9 IP / 30 d → ≈ 70–110 IP per Standard run (5–7% of canon §6 run income) |

> New Canon: the **Newsprint Windfall** — a Windfall-class IP credit from tapped lead stories, phase-valued 3/3/2, ledger-capped 3 per rolling 30 days, saturation-exempt; extends `04` ECO-T03 and must be consolidated there and in `16-balancing.md`.

- **Trigger:** player taps a Windfall lead within its 5-day window.
- **Effect:** IP credit per table; `+N` gold flyup to the IP counter (`04` §1); item restamps "COLLECTED".
- **UI surface:** ticker/archive gold items; IP counter.
- **Interactions:** archetypes (Syndicate `windfall.ip.mult ×1.20` applies — canon §5.2); difficulty (Casual `ip.gain.mult ×1.25`, SIM-T23); Windfall saturation (`04` ECO-T05 explicitly *not* incremented — the Newsprint ledger is its own throttle); Research (`upgrades/research.md` RES-B5 `windfall.ip.mult` also applies).

### 9.3 Dossier leads — mini-choices

Tapping a Dossier lead opens a two-option choice popup (standard `08` choice popup skin; player-initiated, so exempt from the daily popup cap). Option B is always "Let it print." (decline, no effect). Option A buys a small edge — and every Option A leaves a paper trail: **Exposure eventGain +0.1** (`03` §6.1 event channel), except NEWS-T11 row 8 whose net effect is negative by design.

TUNING: **NEWS-T11 — Dossier lead mini-choice catalog (Option A; source `news:<factKey>:<day>`)**

| # | Lead category | Option A label | Cost | Effect (exact) |
|---|---|---|---|---|
| 1 | Economy | "Place an insider column" | 4 IP | Economy +2 one-time in {region} |
| 2 | Politics | "Buy the access briefing" | 3 IP | Public Confidence +2 one-time in {region} |
| 3 | Culture / Sports | "Take the patron's box" | 3 IP | `pc.daily.add +0.05` in {region}, 30 d |
| 4 | Technology | "Pre-brief the standards vote" | 4 IP | `intel.daily.add −0.10` in {region}, 30 d |
| 5 | Region special | "Fund the local angle" | 3 IP | Stability +2 one-time in {region} |
| 6 | Elections (Stump active) | "Arrange a friendly endorsement" | 4 IP | `election.swing.add +1` for your vessel in {region}, expires at The Count |
| 7 | Resistance-adjacent ambient | "Seed a community fund" | 5 IP | `res.growth.mult ×0.90` in {region}, 30 d |
| 8 | Investigation (org-trace fact) | "Kill the follow-up" | 6 IP | Exposure eventGain −0.5 (floor 0); source item retracted per §8.4; **no** +0.1 paper trail |

- **Trigger:** player taps a Dossier lead; picks A or B.
- **Effect:** table; one-time deltas apply immediately, timed effects via the modifier stack (`03` §3).
- **UI surface:** choice popup (aged paper, ink-stamp seal, canon §5.7); Region panel modifier list shows `news:` sources.
- **Interactions:** Exposure (`03` §6.1 — the +0.1 paper-trail drip and row 8's −0.5); elections (`07` — row 6 lands in the POL-T08b swing ledger as an op-goodwill-style line); Resistance (`06` — row 7 growth damping); IP (`04` — costs debit through the standard pipeline).

> New Canon: the Dossier lead catalog NEWS-T11 and the +0.1 paper-trail rule.

---

## 10. Foreshadowing — Murmurs

The news telegraphs the near future, cheaply and unreliably. Research buys the expensive, reliable version; Murmurs are the free rumor mill underneath it.

### 10.1 Sources and probabilities

At each weekly gate, the feed scans qualifying future facts and rolls murmur chances on the `news` stream (§11). A murmur is a T2 item using Group M / NF-ELC-29..30 wording: region + category, never a date, never effects.

TUNING: **NEWS-T12 — Murmur (foreshadow) configuration**

| Source | Qualifying window | Roll cadence | P per roll | Cap |
|---|---|---|---|---|
| Election upcoming | vote in [W+1, W+15] days, where W = 30 + `election.window.add` (`03` step 9d default; RES-F2 moves it) | weekly gate | 0.40 | 1 per election |
| Scheduled `08` beat (second beats, chain beats with fixed day) | fires ≥ 5 days ahead | weekly gate | 0.35 | 1 per instance |
| Succession arming | autocracy with Stability < 30 streak ≥ 40 d (`02` triggers) | weekly gate | 0.30 | 1 per window |
| Disaster season | first weekly gate of a month whose `08` WS seasonal weight ≥ ×1.5 for any disaster family | monthly | 0.25 | 1 per month |
| Continental Games eligible | TM-T03 cooldown elapsed + eligible continent exists | weekly gate | 0.20 | 1 per 600 d |
| Chokepoint stress | chokepoint gate degraded 2+ states within 30 d | weekly gate | 0.30 | 1 per episode |
| Unrest brewing | any region's SIM-T08 spawn P ≥ 0.08 this gate (same threshold as Research watch pins) | weekly gate | 0.25 | 1 per region per 60 d |
| Global cap | — | — | — | max 2 murmurs per weekly gate; priority: election > `08` beat > succession > chokepoint > unrest > season > Games |

Never murmured: pending Exposure spikes and anything else the Signals queue excludes (`upgrades/research.md` §1.3) — the rumor mill must not out-perform the intelligence apparatus on its blind spots.

### 10.2 Precision

Murmurs are deliberately vague: "{region}, soon, this kind of thing." They resolve to the same `factKey` as the eventual real item, and the archive threads them: when the real headline lands, its detail row links back "AS MURMURED, {number} DAYS AGO" — the feed keeps score of its own prophecy.

### 10.3 Research interplay (binding)

| Research state | Effect on Murmurs |
|---|---|
| RES-F4 The Signals Annex owned (`event.lead.add` > 0) | any event currently visible in the **Signals drawer** suppresses its murmur — the drawer supersedes the rumor |
| RES-F2 Ballot Meteorology owned | election murmur window shifts with W (band becomes days 61–75 out); the **Forecast strip** supersedes murmurs for surfaced elections |
| RES-X1 The Ephemeris owned | all murmurs for facts visible on any forecast surface (Forecast strip, Signals drawer, Exposure horizon, Almanac) are suppressed; only sources Research cannot see still murmur |

The division of labor is exact: **Murmurs are free, vague, probabilistic; Research forecasts are bought, precise, guaranteed** (`upgrades/research.md` §1.3 — "display, never destiny"). A Research-heavy Director stops hearing rumors because the rumors became instruments.

- **Trigger:** weekly gate scan (step 13 queues; the scan itself reads state frozen at step 12).
- **Effect:** NEWS-T12 probabilities; T2 emission per NEWS-T01.
- **UI surface:** ticker/archive; murmur rows use an italic style and a ? glyph.
- **Interactions:** Research (table above); elections (`07` — pre-window murmurs give unaided players a soft 15-day head start on The Stump); events (`08` — scheduled beats get atmospheric buildup); Resistance (`06` — the unrest murmur shares the watch-pin threshold, so Research players see the pin and everyone else may hear the rumor).

> New Canon: the Murmur system and all NEWS-T12 values.

---

## 11. Determinism and draw sites

Per SIM-T03 the `news` stream is display-only. This doc refines its draw-site list.

> New Canon (refines SIM-T03; display-only invariant preserved): `news` stream draw sites are exactly — (1) template/variant tie-breaks after LRU rotation (§6), (2) ambient weighted selection, one draw per ambient slot (§6), (3) murmur chance rolls (§10.1), (4) org-shadow and outlet LRU tie-breaks (§2.2, §3.7). Lead-story gating uses stream-free `fnv1a32` hashing (§9.1) because tapped leads change state via player input; the `news` stream itself still never feeds back into state.

Draw order within a flush is fixed: murmur rolls (weekly gates only), then ambient selection, then tie-breaks in item order. Saves restore stream state, cooldowns, slot memory, playlist, and read-bits bit-exactly (`03` §2.3, `15-architecture.md`).

---

## 12. Worked examples — one fact, three registers

Twenty-one fully worked headlines: seven facts, each rendered in all three registers with slots filled.

| # | Fact | Register | Rendered headline |
|---|---|---|---|
| 1 | FOOTHOLD:Mbaza | R0 Quiet | QUIET MONEY: AN UNNAMED CONSORTIUM BUYS INTO MBAZA |
| 2 | FOOTHOLD:Mbaza | R1 Pattern | WHO OWNS THE NEW FREIGHT CONCESSION IN MBAZA? FILINGS POINT OFFSHORE |
| 3 | FOOTHOLD:Mbaza | R2 Reckoning | COMMISSION ALETHEIA ASKS WHY MBAZA SIGNED WITH THE QUIET HAND |
| 4 | LEAK (Cohesion 37) | R0 Quiet | MISFILED PAPERS SURFACE AT A ZAROVAN REGISTRY; CLERK SUSPENDED |
| 5 | LEAK (Cohesion 37) | R1 Pattern | LEAKED MEMO DESCRIBES 'THE DIRECTOR'; EDITORS SPLIT ON AUTHENTICITY |
| 6 | LEAK (Cohesion 37) | R2 Reckoning | NEW LEAK LANDS ON COMMISSION ALETHEIA'S DESK WITHIN THE HOUR |
| 7 | ELEC_STUMP_OPEN:Tirvala | R0 Quiet | CAMPAIGN SEASON OPENS IN TIRVALA: LANTERN MOVEMENT PROMISES 'STEADY HANDS' |
| 8 | ELEC_STUMP_OPEN:Tirvala | R1 Pattern | TIRVALA CAMPAIGN OPENS UNDER FOREIGN-MONEY RUMORS |
| 9 | ELEC_STUMP_OPEN:Tirvala | R2 Reckoning | OBSERVERS FLOOD TIRVALA AS CAMPAIGN OPENS; ALETHEIA WATCHES THE WATCHERS |
| 10 | ECON_SWING:Ostrenia:down (−4.2%) | R0 Quiet | OUTPUT SLIPS 4.2% IN OSTRENIA; 'SEASONAL,' SAYS THE CENTRAL BANK |
| 11 | ECON_SWING:Ostrenia:down (−4.2%) | R1 Pattern | CAPITAL IS LEAVING OSTRENIA ON A SCHEDULE, ANALYSTS NOTICE |
| 12 | ECON_SWING:Ostrenia:down (−4.2%) | R2 Reckoning | THE OSTRENIA SLUMP READS LIKE A PUNISHMENT, WRITES THE FOUNDRY BELL |
| 13 | RES_TIER:Zerimba:Movement | R0 Quiet | NEIGHBORHOOD COMMITTEES IN ZERIMBA FEDERATE; DEMANDS: BUSES, BREAD, BALLOTS |
| 14 | RES_TIER:Zerimba:Movement | R1 Pattern | THE ZERIMBA MOVEMENT PRINTS ITS OWN NEWSPAPER; CIRCULATION DOUBLES WEEKLY |
| 15 | RES_TIER:Zerimba:Movement | R2 Reckoning | ZERIMBA MOVEMENT NAMES THE ENEMY: 'THE QUIET HAND' |
| 16 | OP_BOTCH:Kestrel Isles (Leverage Dossier, +8 Exposure per SIM-T21 → severity promotion applies at R0/R1) | R0 Quiet → renders R1 | THE KESTREL ISLES BREAK-IN LOOKS PROFESSIONAL, PROSECUTORS SAY — TOO PROFESSIONAL |
| 17 | OP_BOTCH:Kestrel Isles (same fact, emitted during Pattern → promotes to R2) | R1 Pattern → renders R2 | FAILED OPERATION IN KESTREL ISLES HANDS COMMISSION ALETHEIA ITS BEST FILE YET |
| 18 | OP_BOTCH:Kestrel Isles (low-risk botch, +2 Exposure, no promotion) | R0 Quiet | BUNGLED BURGLARY AT A KESTREL ISLES LAW OFFICE PUZZLES POLICE |
| 19 | DATA_BROKER ambient:Qassara | R0 Quiet | QASSARA WELCOMES A DATA FIRM WITH NO CUSTOMERS AND FULL FLOORS |
| 20 | DATA_BROKER ambient:Qassara | R1 Pattern | WHAT DOES THE QASSARA DATA FIRM ACTUALLY SELL? FORMER STAFF GO QUIET |
| 21 | DATA_BROKER ambient:Qassara (files on 4,100,000) | R2 Reckoning | RAIDED QASSARA DATA FIRM KEPT FILES ON MILLIONS |

Notes: #7 shows a `07` §1.3 local party render (Tirvala VER root "Lantern" + Zarova assembly word "Movement" → "Lantern Movement"); #12 shows outlet LRU landing on The Foundry Bell (Ostrenia's own paper); #16–18 demonstrate NEWS-T03 severity promotion; #21 shows NEWS-T04 Reckoning banding collapsing 4,100,000 to "MILLIONS".

---

## 13. Interactions ledger and handoffs

| System | Interaction |
|---|---|
| Simulation (`03`) | step 13 EMIT flush; `news` stream discipline §11; NEWS-T05 facts read step-12-frozen state |
| Exposure (`03` §6.1) | registers, severity promotion, org-shadow lexicon; Dossier row 8 writes −0.5 eventGain; paper trail +0.1 |
| Events (`08`) | T0 transport of fixed headlines; disaster follow-ups Group G; murmurs for scheduled beats; `news.volume.mult` consumed |
| Elections (`07`) | all POL-T19 hooks worded in Group C; name pools §3.6; poll precision rule §3.3; Dossier row 6 swing line |
| Resistance (`06`) | Groups F facts; Hidden networks stay silent (`06` — no headline is information); unrest murmur shares the watch-pin threshold |
| Research (`upgrades/research.md`) | Signals drawer/Forecast strip supersede murmurs §10.3; forecast numbers bypass news banding §3.3 |
| IP economy (`04`) | Newsprint Windfall NEWS-T10 (extends ECO-T03); Dossier costs; milestone-Windfall value shown in archive rows |
| Operations (`03` §7) | OP_BOTCH facts; Disinformation retraction §8.4; Extraction prevents the spike, so prevents the headline |
| World atlas (`02`) | Notables in slots; chokepoint T0 facts; region specials Group L; storyline headline hooks honored |
| UI/audio (`10`/`11`/`12`) | ticker & archive layout, glyph set, teletype stinger — final specs owned there, constants here |
| Meta (`13`) | flags exposed: `newsHound` (tap 25 lead stories in one run), `inkDry` (read 200 archive items), `quietType` (reach The Pattern Phase with zero LEAK/DEFECTION/OP_BOTCH headlines emitted) |

> New Canon: the three achievement flags `newsHound`, `inkDry`, `quietType`.

**Open handoffs:** `10`/`11` — ticker strip, archive panel, murmur italic style, LEAD/LAPSED stamps; `04`/`16` — consolidate NEWS-T10 into ECO-T03 and all NEWS-T01..T12 tables; `12` — teletype stinger; `13` — flag wiring.

---

## 14. New Canon register (summary)

1. Registry keys `news.volume.mult`, `news.lead.chance.add` (§0).
2. Feed tier model T0–T3 and volume constants (NEWS-T01/T02).
3. Severity promotion rule (NEWS-T03) and number banding (NEWS-T04).
4. Org-shadow lexicon; **the Quiet Hand** (§2.2).
5. 24 region demonyms + 6 continent adjectives, including **Meridiosan** (§3.5).
6. Name pools: 96 given names + 96 surnames, fulfilling `07` §7.2; disjoint from atlas Notables and the `06` §7.4 RES-T06b pools (§3.6).
7. Outlet roster: The Morning Charter, Velgrad Gazette, The Foundry Bell, The Caravan Post, Meknara Review, The Straits Signal, Chandara Chronicle, The Harbour Drum, Basin Courier, The Longwave, Reef Herald (§3.7).
8. Fact catalog NEWS-T05, incl. WSI news bands 80/60/40/20 and EXPOSURE_EBB (§4).
9. Sports fixtures: courtball, The Amphora Cup, The Straits Regatta, The Highland Rally (§5 Group J).
10. Anti-repetition constants NEWS-T06 (§6).
11. Ticker constants NEWS-T07 and deep-link chevron (§7); archive constants NEWS-T08 (§8).
12. Lead stories: selection NEWS-T09, **Newsprint Windfall** NEWS-T10 (extends ECO-T03), Dossier catalog NEWS-T11 with the +0.1 paper-trail rule (§9).
13. Murmur foreshadow system NEWS-T12 (§10).
14. `news` stream draw-site refinement of SIM-T03 (§11).
15. Achievement flags `newsHound`, `inkDry`, `quietType` (§13).




