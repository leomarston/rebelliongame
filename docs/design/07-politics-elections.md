# VEIL — 07 Politics & Elections

> **Owns (per canon §7):** election cycles per region (state machine, resolution math), faction families, election popups (vote %, turnout, effects), leadership & policy shifts, succession/coup rules for the non-democracies.
> **Depends on:** `00-canon.md` (names, meters, calendar, difficulty); `02-world-atlas.md` (government type, cadence, first-election day, regional bonuses/tags — this doc never restates those numbers); `03-simulation.md` (tick pipeline step 3c/9d, modifier stack §3, `elections` RNG stream, SIM-T20/T22/T27); `04-influence-economy.md` (Election Levers IP cost, election Windfalls/IP awards); `upgrades/*.md` (`election.swing.add` writers, `election.window.add`, the `forecast()` contract in `upgrades/research.md` §1.3).
> **Feeds:** `06-resistance.md` (ballot valve, stolen-election backfire; `06` §12.2 supplies the Ember-slate inputs RES-T12 that §3.7 here resolves), `08-events-*.md` (scandal/`topple` events, snap triggers), `09-news-feed.md` (headline hooks, generated-leader name pools), `10-ui-screens.md` / `11-ui-components-animation.md` (election card, report popup spec §6), `13-meta.md` (achievements, Directorate rider), `16-balancing.md` (all `TUNING:` tables here).

> New Canon: everything in this document that `00-canon.md` and `02-world-atlas.md` do not state is hereby New Canon — the six faction families and their stances, the local party naming grammar, base-support matrices, the Docket/Stump/Count/Settling state machine, the vote-share and turnout formulas, the polling houses, the stolen-election rules, the 24-policy catalog, the leader-trait system, and the succession/coup procedures. Each section repeats a `> New Canon:` marker at its point of decision.

---

## 0. Conventions and contracts honored

- **Family** = one of six world-spanning political tendencies (§1). **Party** = a family's locally named ballot line in one region (§1.3). The simulation runs on families; the UI speaks in parties.
- 21 regions hold elections; **Velgrad**, **Qassara**, **Tsingara** use succession dynamics (§8), and **Ashkara** can fall into a junta interregnum (§8.4). Cadences and first-election days are atlas canon (`02` §5) and are never re-rolled.
- All election effects write through the `03` §3 modifier stack, `source = election:<region>:<day>` (results), `policy:<id>:<region>` (policies), `leader:<region>` (traits). Durations "one cycle" = that region's atlas cadence in days.
- The `elections` RNG stream is consumed **only** at the draw sites in POL-T11. Election *dates* are deterministic (atlas), so this doc refines SIM-T03: the init-time date draw is not used for the 21 fixed calendars; it is reserved for snap-election date jitter (§2.3).
- `forecast(region)` (required by `upgrades/research.md` §1.3) is the pure, zero-RNG function defined in §3.6.
- Every subsection states trigger → exact effect → UI surface → ≥2 interacting systems, per canon §8.4.

> New Canon: SIM-T03's `elections` stream draw sites are refined to the exhaustive list in POL-T11; SIM-T27's default cycle/first-election draws are superseded by the atlas calendars.

---

## 1. The six faction families

### 1.1 Roster and stances

Every electoral politics in Orbis is a local remix of six tendencies. A family's **stance** describes what the organization can do with it, not what it says on posters.

- **Exploitable** — the family's machinery has doors money and favors open. Backing it is cheap; owning it is possible.
- **Hostile** — the family's project includes finding you. Its governments raise counter-intelligence pressure and feed exposés.
- **Indifferent** — transactional. It neither hunts you nor works for you; it can be rented one election at a time.

TUNING: POL-T01 — Faction families, stances, stance hooks
| Family | Code | Tendency | Stance | Stance hook (exact, applies whenever the family is your vessel §3.1 or the sitting government) |
|---|---|---|---|---|
| **The Veritists** | VER | civic reform, audits, clean ballots | hostile | as government: Election Levers success −10 pp in region; stolen-election detection +10 (POL-T13) |
| **The Palisade** | PAL | national order, borders, uniformed pride | exploitable | as vessel: Election Levers IP cost ×0.85 for this election; as government: Leverage Dossier success +5 pp in region |
| **The Freehold** | FRE | open markets, ports, low levies | exploitable | as vessel: Election Levers IP cost ×0.85; as government: Financial Injection effect +25% in region |
| **The Common Seam** | SEA | labor, wages, works | indifferent | as vessel: each op-goodwill swing line (POL-T08b Injection/Infiltrate rows) grants +1 extra — deliverables buy the shop floor |
| **The Hearthright** | HEA | custom, patronage, the old families | indifferent | as vessel: turnout −3 in region (machines prefer quiet ballots; stacks with POL-T09) |
| **The Greenward** | GRN | renewal, stewardship, grids-and-gardens | hostile | as government: exposé event weight ×1.25 in region (multiplies POL-T02 rider where both apply) |

Flavor, one line each. VER: they believe sunlight is a policy; you are the shade. PAL: they will sell order to anyone who can pay in fear. FRE: everything is negotiable, which is the whole problem and the whole opportunity. SEA: they count in shifts and strikes; deliver wages and they will not ask whose ledger paid. HEA: nothing new is trusted until it is old; you are patient. GRN: they audit rivers today and shell companies tomorrow.

> New Canon: family names, codes, and stances exactly as in POL-T01 — The Veritists, The Palisade, The Freehold, The Common Seam, The Hearthright, The Greenward.

- **Trigger:** static data, loaded at world init. **Effect:** POL-T01 hooks apply continuously while the condition holds. **UI surface:** family chip (two-letter monogram in a hexagonal chip, canon §5.7) rendered beside every local party name in polls, popups, and the Region panel election card. **Interactions:** Operations (Levers/Dossier/Injection hooks), Exposure (detection/exposé hooks), elections (§3), Doctrines (`election.swing.add` writers land on the vessel).

### 1.2 Stat effects when governing (family riders)

When a family wins a government (§3.5), its **family rider** applies to the region for one cycle, alongside the alignment payload (POL-T14). ADD-type values scale by the mandate factor μ (POL-T14).

TUNING: POL-T02 — Family governing riders (region scope, one cycle, source `election:<region>:<day>`)
| Family | Rider 1 | Rider 2 | Rider 3 |
|---|---|---|---|
| VER | `pc.daily.add +0.10` | `event.weight.mult:expose ×1.5` | `intel.daily.add +0.10` |
| PAL | `stab.daily.add +0.08` | `res.decay.add +0.03` | `pc.daily.add −0.04` |
| FRE | `econ.monthly.add +2` | `windfall.ip.mult ×1.10` | — |
| SEA | `stab.daily.add +0.05` | `res.growth.mult ×0.90` | `econ.monthly.add −1` |
| HEA | `pc.daily.add +0.06` | `spread.in.mult ×0.90` | `res.growth.mult ×0.95` |
| GRN | `pc.daily.add +0.08` | `infra.monthly.add +1` | `event.weight.mult:expose ×1.25` |

- **Trigger:** government seated at The Count (§2.2). **Effect:** table values via the modifier stack. **UI surface:** Region panel modifier list, itemized under the government's local party name. **Interactions:** Public Confidence/Stability ticks (`03` §4.3–4.4), Resistance growth (`03` §4.2), Exposure via exposé weights (`08`), Windfall economy (`04`).

### 1.3 Local party naming grammar

Local party names are display-only, generated deterministically at world init: `pick = fnv1a32(regionCode + familyCode) mod listLength` over the word lists below (no RNG stream consumed; same rule family as `03` §2.2 hashing). Pattern: **[Root word (family)] + [Assembly word (continent)]**, with an optional regional epithet prefix where the root alone collides with another party in the same region.

Family root words — VER: Lantern, Clear, Charter, Open Page. PAL: Shield, Wall, Watch, Banner. FRE: Open, Free, Exchange, Harbor. SEA: Loom, Seam, Wage, Smelter. HEA: Hearth, Grove, Custom, Elder. GRN: Green, Tide, Root, Basin.

| Continent | Assembly words | Example 1 | Example 2 |
|---|---|---|---|
| Vespria | Party, League, Alliance, Union | **Open Exchange Alliance** (Arlenne, FRE) | **Glass Charter League** (Norvela, VER — the ballot line of the Glass Charter culture) |
| Zarova | Bloc, Union, Movement, Pact | **United Smelter Bloc** (Ostrenia, SEA) | **Pact of the Passes** (Drazna, HEA — clan slates file as one pact) |
| Khaldera | Compact, Circle, Council | **Circle of the Open Page** (Meknara, VER) | **Frontier Shield Compact** (Ashkara, PAL) |
| Suvarna | Congress, Union, Party, Circle | **United Loom Congress** (Chandara, SEA) | **Old Grove Party** (Okaru, HEA) |
| Tembala | Assembly, Voice, Union | **Copperline Assembly** (Kwahari, SEA) | **Green Basin Voice** (Zerimba, GRN) |
| Meridios | Compact, Alliance, Union, Party | **Reef Ward Alliance** (Maruwai, GRN) | **Long Coast Union** (Patagora, SEA) |

> New Canon: the naming grammar, root/assembly word lists, and the twelve example party names above.

- **Trigger:** world init (names are stable for the whole run). **Effect:** display names only; zero simulation effect. **UI surface:** polls, election cards, report popups, news headlines (`09` consumes these names via template slots). **Interactions:** news feed (`09`), UI popups (`10`/`11`); determinism (`03` §2 — hash-derived, stream-free).

### 1.4 Base support

Each electoral region has a fixed base-support profile (points, each row sums to 100). This is the political terrain; conditions and your thumb move it (§3.2).

TUNING: POL-T03 — Base support B(f, r), 21 electoral regions
| Region | VER | PAL | FRE | SEA | HEA | GRN |
|---|---|---|---|---|---|---|
| Arlenne | 18 | 22 | 30 | 14 | 10 | 6 |
| Norvela | 28 | 6 | 14 | 20 | 10 | 22 |
| Solmara | 12 | 16 | 24 | 16 | 26 | 6 |
| Kestrel Isles | 20 | 12 | 24 | 7 | 28 | 9 |
| Ostrenia | 14 | 20 | 18 | 32 | 10 | 6 |
| Tirvala | 24 | 18 | 18 | 16 | 14 | 10 |
| Drazna | 10 | 24 | 12 | 14 | 34 | 6 |
| Meknara | 22 | 10 | 12 | 12 | 30 | 14 |
| Ashkara | 12 | 36 | 12 | 16 | 18 | 6 |
| Awran | 10 | 16 | 16 | 18 | 30 | 10 |
| Chandara | 16 | 14 | 16 | 22 | 20 | 12 |
| Maylaru | 14 | 12 | 28 | 18 | 16 | 12 |
| Okaru | 12 | 14 | 22 | 12 | 32 | 8 |
| Kwahari | 12 | 14 | 22 | 26 | 14 | 12 |
| Mbaza | 16 | 12 | 26 | 22 | 12 | 12 |
| Zerimba | 12 | 12 | 12 | 26 | 24 | 14 |
| Sonhara | 14 | 14 | 14 | 20 | 18 | 20 |
| Australis | 12 | 12 | 24 | 18 | 16 | 18 |
| Maruwai | 24 | 6 | 12 | 12 | 12 | 34 |
| Patagora | 12 | 20 | 18 | 24 | 14 | 12 |
| Corvado | 14 | 16 | 20 | 20 | 16 | 14 |

### 1.5 Starting incumbents

The atlas leader Notable holds office on Day 1 under the family below (chosen to match each leader's atlas description; the leader's traits are POL-T17).

TUNING: POL-T04 — Starting incumbent family (Day 1) and consecutive terms held
| Region | Incumbent family | Terms held | Region | Incumbent family | Terms held |
|---|---|---|---|---|---|
| Arlenne | FRE | 1 | Chandara | SEA | 1 |
| Norvela | VER | 2 | Maylaru | FRE | 1 |
| Solmara | HEA | 2 | Okaru | HEA | 3 |
| Kestrel Isles | HEA | 1 | Kwahari | SEA | 2 |
| Ostrenia | VER | 1 | Mbaza | FRE | 1 |
| Tirvala | VER | 1 | Zerimba | SEA | 1 |
| Drazna | HEA | 2 | Sonhara | SEA | 1 |
| Meknara | HEA | 1 | Australis | FRE | 1 |
| Ashkara | PAL | 2 | Maruwai | GRN | 1 |
| Awran | HEA | 1 | Patagora | FRE | 1 |
| — | — | — | Corvado | FRE | 1 |

> New Canon: POL-T03 base-support matrix and POL-T04 starting incumbencies.

- **Trigger:** world init. **Effect:** POL-T03/T04 seed §3's math; "Terms held" feeds the fatigue term (POL-T05). **UI surface:** Region panel → election card shows the sitting party, family chip, and leader. **Interactions:** vote model (§3), leadership (§7), Patagora Boom-Bust incumbency rule (POL-T05 honoring PAT-BONUS).

---

## 2. The election calendar and state machine

### 2.1 Election formats

Government type (atlas) maps to one of five resolution formats. Formats change display and a few resolution constants; the core math (§3) is shared.

TUNING: POL-T05 — Raw-score adjustments (applied before normalization in §3.2)
| Adjustment | Condition | Exact effect on raw_f |
|---|---|---|
| Incumbency confidence | always, incumbent family only | `+0.10 × (PublicConfidence − 50)` |
| Incumbent fatigue | incumbent family has held ≥2 consecutive terms | `−4` |
| Ballot pressure valve | Resistance ≥ 40 (Movement+) | VER and GRN each `+0.075 × Resistance`; PAL `+0.10 × Resistance` if Resistance ≥ 60 (Front backlash cuts both ways) |
| Patagora bust penalty (PAT-BONUS) | vote day falls in a Bust segment of the Boom-Bust Meter | incumbent family `−8` |
| Zerimba land anger | Land Dispute event still active on vote day | SEA `+4`, HEA `−4` |
| Floor | always, every family | `raw_f = max(raw_f, 2)` |

TUNING: POL-T06 — Formats, base turnout, chamber math
| Format | Regions | Base turnout | Result display | Format-specific rules |
|---|---|---|---|---|
| BALLOT-P (presidential / two-round) | Arlenne, Maylaru, Corvado, Kwahari, Mbaza, Patagora, Tirvala | 62 | round-two vote % (two candidates) | popup shows top-two families only in round two; others listed as round-one eliminations |
| BALLOT-L (parliamentary, seats) | Norvela, Solmara, Kestrel Isles, Ostrenia, Okaru, Zerimba, Sonhara, Australis, Maruwai, Chandara | 58 | seats: `round(V_f/100 × C)`, chamber `C = 60 + 2 × round(Population_M / 10)`, cap 500 | winner needs plurality; Chandara hung rule (POL-T10); snap-capable (§2.3) |
| ASSEMBLY (brokered delegates) | Drazna, Awran | 76 | council pledges (delegate counts out of 100 pledges) | Media-sourced swing ×0.5 (atlas); op-goodwill swing doubled in Awran (POL-T08) |
| CONCLAVE (indirect) | Meknara | 97 | college ballots (9 colleges, majority 5) | Media-sourced swing ×0.5; Culture Doctrine and Leverage Dossier swing lines active (POL-T08) |
| MANAGED (single-list approval) | Ashkara | 78 | approval % for the official list | annulment check (POL-T10); junta interregnum on annulment (§8.4) |

> New Canon: the five formats, format assignments, chamber formula, and the 9-college / 100-pledge display conventions.

- **Trigger:** static per region. **Effect:** POL-T06 constants enter §3.4–3.5. **UI surface:** report popup layout variant per format (§6). **Interactions:** atlas governance notes (`02` — every deferred detail lands here), turnout model (POL-T09), Operations (format-specific swing rules bind Media Blitz, Infiltrate, Financial Injection, Leverage Dossier).

### 2.2 State machine

Every electoral region cycles through four states. Names are canonical.

TUNING: POL-T07 — Election state machine timing
| State | Enter | Exit | Duration |
|---|---|---|---|
| **Docket** | aftermath ends, or world init | vote day − 60 | until 60 days out |
| **The Stump** (campaign) | vote day − 60 | vote day | 60 days (45 for snap elections) |
| **The Count** (vote day) | vote day, tick step 3c | same tick | 1 day |
| **The Settling** (aftermath) | vote day + 1 | vote day + 14 | 14 days |

State behavior:

1. **Docket.** The next vote date is public record (fixed cadence): the Region panel election row always shows "Next vote: <date>". No polls publish.
2. **The Stump.** Vessel auto-selected on entry (§3.1); "Back a Bloc" enabled; polls publish every weekly gate (§3.6); election surfaces on the HUD/World-sheet at ≤30 days out per `03` step 9d (extended by `election.window.add`); Election Levers targeting validity remains 15–45 days out (SIM-T20, extended by the same key).
3. **The Count.** Resolution runs inside tick step 3c in the fixed draw order POL-T11. The report popup (§6) queues immediately — election reports are exempt from the 1-popup/day event cap (`03` SIM-T26); simultaneous elections queue in region-index order.
4. **The Settling.** Result modifiers are already live (written at The Count). Disputed-count rule: if |m_real| < 3 (POL-T10) AND PublicConfidence < 65 → Stability −2 one-time and a news headline on vote day + 1. Stolen-election detection lands at vote day + 5 (POL-T13). At +14 the region returns to Docket with the next date = vote day + cadence.
5. **Collapse rule.** A vote day falling while the region is in Collapse (Stability < 10, canon §3.2) **proceeds** — the misery is already priced: the c_S/c_P raw-score terms, the POL-T05 valve or a registered Ember slate (§3.7), and turnout near its 32 floor make HOSTILE and slate outcomes the expected result. Collapse never postpones or annuls a Count; the only low-Stability ballot rule in Orbis is Ashkara's annulment check (POL-T10, Stability < 35). Succession windows likewise run through Collapse — Velgrad's interregnum rule (Stability < 25 at window close, POL-T18a) already covers the collapsed case.

> New Canon: state names Docket, The Stump, The Count, The Settling; the 60-day campaign, 14-day aftermath, the report-popup cap exemption, and the Collapse rule (votes proceed at Stability < 10).

- **Trigger:** day thresholds above (deterministic). **Effect:** state gates the actions listed. **UI surface:** Region panel election card shows state, countdown, vessel, last poll; map shows a small ballot-box pin on regions in The Stump (non-pulsing, per canon §5.6 pulse rule). **Interactions:** tick pipeline (`03` §1.2 steps 3c/9d), Research window extensions (`upgrades/research.md` RES-F2/X1), Operations targeting (SIM-T20), news feed (`09` campaign/result templates).

### 2.3 Snap elections, suspensions, re-anchoring

- **Snap-capable regions:** all BALLOT-L regions plus Kestrel Isles' scandal rule (atlas: "snap elections possible on scandal").
- **Trigger (checked at each weekly gate, region-index order, guard-first):** a snap check runs only if (a) an `08` event with the `topple` tag fired in this region within the last 30 days, OR (b) Stability < 30 AND PublicConfidence < 35. If the guard holds and the region is in Docket: one draw on `elections`; P(snap) = 0.15 (0.30 for Kestrel Isles under guard (a)).
- **Effect:** vote day = current day + 45 + floor(u₂ × 15) (second draw, 45–59 days); campaign compresses to 45 days; turnout −8 (POL-T09); the regular cadence **re-anchors** from the snap vote day (next vote = snap day + cadence).
- **Suspensions:** storyline/event outcomes may suspend a region's elections for a stated period (e.g., Tirvala outcome B suspends 720 days, atlas). A suspended region sits in Docket with the row "Elections suspended — <days>"; Election Levers cannot target it. Corvado's "clean election" storyline flag makes the next Corvado election **Levers-proof**: Election Levers targeting invalid for it, and all `election.swing.add` from op sources is discarded at resolution.
- **UI surface:** ticker headline on snap call; election card flips to The Stump with a "SNAP" stamp. **Interactions:** events (`08` `topple` tag), Stability/PC ticks (`03`), Operations (targeting validity), atlas storylines (`02`).

> New Canon: snap rules, probabilities, 45-day snap campaign, cadence re-anchoring, and the Levers-proof clean-election flag.

### 2.4 Hooks exposed to 08

`08-events-political-economic.md` §1.5 declares five hooks this doc must expose (consumed by EVT-PE-19/33/44/45/51/57, EVT-TM-24, EVT-WS-37; `15-architecture.md` persists the backing fields on `RegionPolitics`). Signatures and exact semantics:

| Hook | Returns / does |
|---|---|
| `nextElectionDay(region)` | the next scheduled vote day (region in Docket or The Stump); `null` for Velgrad/Qassara/Tsingara (succession windows are not election days) and for suspended regions (§2.3) |
| `lastElectionDay(region)` | day of the region's most recent Count; `null` before its first |
| `lastMargin(region)` | \|m_real\| of the most recent Count, in percentage points (POL-T10 realized margin) |
| `incumbentAligned(region)` | `true` iff the sitting government was seated by a FRIENDLY outcome (it was your vessel, §3.5) or by the bankrolled-junta rule (POL-T18c), and still holds office; `false` after any other seating — NEUTRAL, HOSTILE, HUNG caretakers, and slate wins included |
| `moveElection(region, ±days)` | reschedules the next vote day; rules below |

**moveElection semantics.** No-op for Velgrad/Qassara/Tsingara and for suspended regions (§2.3). The new date clamps to ≥ today + 45 — the snap-campaign minimum (§2.3). The regular cadence **re-anchors** from the moved date (next vote = moved day + cadence), exactly as for a snap. If the moved date lands within 60 days of today, the region enters (or stays in) The Stump immediately under §2.3's snap rules — 45-day campaign class, turnout −8 (POL-T09), "SNAP" stamp; the vessel auto-selects on entry if none is set (§3.1). If a `+days` move pushes the date beyond 60 days out, the region returns to Docket (polls stop; vessel and Back a Bloc reset on the next Stump entry). Swing lines scoped "this election" follow the moved date; Election Levers targeting validity (15–45 days out, SIM-T20) re-evaluates against it. All five hooks are deterministic — no `elections` draws (POL-T11 unchanged); the event that calls `moveElection` owns any randomness in choosing to call it.

- **Trigger:** hook reads any tick; `moveElection` only from `08` effect scripts (`15` closed script registry). **Effect:** exactly as the table and semantics above. **UI surface:** the Region panel election card and the World-sheet Ballots row (§9) re-render on a moved date; ticker headline via the calling event. **Interactions:** events (`08` §1.5 consumers), state machine (§2.2–2.3 — Stump re-entry and re-anchoring), Operations (Levers window re-evaluation), save schema (`15`).

> New Canon: the five hook signatures' exact semantics above, including `incumbentAligned` = FRIENDLY-seated (or bankrolled junta) and the moveElection clamp/re-entry/re-anchor rules.

---

## 3. The vote model

### 3.1 The vessel

The organization does not run candidates; it rides one. On Stump entry, the **vessel** — the family your swing lands on — auto-selects: `argmax over families with stance ≠ hostile of (B(f,r) + 6 × [stance = exploitable])`, ties broken by POL-T03 column order. Requires Influence ≥ 10 in the region; below that the organization sits out (no vessel, no swing, FRIENDLY outcome impossible).

**Back a Bloc** (player action): once per election, during The Stump, from the Region panel election card; free; re-points the vessel to any non-hostile family. Deterministic, no draw.

- **Trigger:** Stump entry / player click. **Effect:** exactly as above. **UI surface:** vessel family chip highlighted gold on the election card; "Back a Bloc" button with the four eligible parties. **Interactions:** swing stack (§3.3 — everything lands on the vessel), forecast (§3.6 — M is measured for the vessel), Doctrines (Diplomacy DIP-P3 "friendly regime" checks read the vessel), Influence stat (the ≥10 gate).

> New Canon: vessel mechanic, auto-select rule, the Influence ≥ 10 participation gate, and Back a Bloc.

### 3.2 Vote shares (deterministic core)

Computed at The Count from that day's stats; `forecast()` computes the same expression any day with current stats.

```
raw_f = B(f, r)                                        # POL-T03
      + c_E,f × (Economy − 50)
      + c_S,f × (Stability − 50)
      + c_P,f × (PublicConfidence − 50)
      + c_R,f × Resistance
      + POL-T05 adjustments (incumbency, fatigue, valve, region rules)
      + [f = vessel] × SwingTotal                      # §3.3
raw_f = max(raw_f, 2)
V_f   = 100 × raw_f / Σ_g raw_g                        # shares, float64; display rounds to 0.1
```

TUNING: POL-T08a — Share sensitivity coefficients
| Family | c_E (Economy) | c_S (Stability) | c_P (Public Confidence) | c_R (Resistance) |
|---|---|---|---|---|
| VER | −0.04 | −0.02 | −0.10 | +0.06 |
| PAL | −0.02 | −0.12 | −0.02 | +0.10 |
| FRE | +0.12 | +0.04 | +0.04 | −0.04 |
| SEA | −0.10 | −0.02 | −0.02 | +0.02 |
| HEA | +0.02 | +0.08 | +0.08 | −0.06 |
| GRN | +0.04 | +0.04 | +0.02 | −0.08 |

**Where the five levers enter (normative reading):** *Influence* enters through the vessel mechanism (a vessel exists and absorbs SwingTotal; the ≥10 gate) and through op-goodwill swing you can only generate where you operate. *Media* enters twice: Media Doctrine `election.swing.add` inside SwingTotal, and Media Blitz's Public Confidence arc through c_P. *Public Confidence* enters through c_P and the incumbency term. *Stability* through c_S and the Palisade valve. *Economy* through c_E and the Patagora/Zerimba rules.

### 3.3 SwingTotal (the thumb on the scale)

```
SwingTotal = Σ election.swing.add (global + continent + region scope, per 03 §3.2)
           + K_diff lean (+8 Casual / 0 / −8 Brutal / −8 Mythic; SIM-T23)
           + op-goodwill lines (POL-T08b)
           + regional rider lines (POL-T08b)
then: format filters (Media-source ×0.5 in ASSEMBLY/CONCLAVE), caps (Okaru ±5), clean-election discard (§2.3)
```

TUNING: POL-T08b — Swing sources, riders, caps
| Source | Swing (pts) | Rule |
|---|---|---|
| Election Levers success | +12 (crit +18) | SIM-T22; consumed by this election, then expires |
| Election Levers failure | −6 | hostile swing (SIM-T22) |
| Media Doctrine nodes | up to +9 global | MED-B2/B4/B5 (`upgrades/media.md`) |
| Economy ECN-C3 / Soft Collateral | +3 / +2 | only in regions with Economy < 50 |
| Diplomacy DIP-P2 | +2 | aligned regions only (`upgrades/diplomacy.md`) |
| Op goodwill: Financial Injection success | +2 (Awran +4) | per success in-region during the current cycle; expires at The Count; max 2 stacks |
| Op goodwill: Infiltrate success | +1 (Awran +2) | same rule; max 2 stacks |
| Op goodwill: Leverage Dossier success | +3 (Drazna +8; Meknara +8) | per hostile Notable neutralized in-region within 180 days of the vote; max 1 |
| Culture Doctrine (Meknara conclave only) | +0.5 per owned Culture node | cap +6 |
| Tirvala Buffer Dynamics (TIR-BONUS) | ±10 | toward the lean of the neighbor with your highest Influence; hostile neighbors pull negative |
| Media-source filter | ×0.5 | ASSEMBLY and CONCLAVE formats: swing whose source is `doctrine:media:*` or `op:Media Blitz:*` |
| Chandara doctrine filter (CHA-BONUS) | region-scoped doctrine swing ×0.5 | global-scope doctrine swing unaffected |
| Okaru cap (`aging`) | clamp SwingTotal to [−5, +5] | after all other lines |
| The Directorate archetype | `op.success.add +10` scope `opType:Election Levers`; `election.swing.add +3` global | exact values New Canon here; `13-meta.md` consolidates |

> New Canon: op-goodwill swing (Injection/Infiltrate/Dossier lines, honoring the atlas "double election weight" and "responds to Leverage Dossier" rules), the Meknara Culture line, format filters, and the Directorate rider values.

- **Trigger:** SwingTotal is assembled at The Count and inside every `forecast()` call. **Effect:** exact table. **UI surface:** the election card itemizes every live swing line (value, source, expiry); RES-X1 shows the same list on the Forecast strip. **Interactions:** Operations (`03` SIM-T20/T22), Doctrines (Media/Economy/Diplomacy/Culture), difficulty (SIM-T23), atlas bonuses (TIR/CHA/MEK/AWR/DRA/OKA rules land here).

### 3.4 Turnout

```
T = T_base(format)                                  # POL-T06
  + 0.20 × (PublicConfidence − 50)
  + 0.10 × (Stability − 50)
  + tag terms (POL-T09) + leader/vessel terms + snap −8
  + j                                                # display jitter, hash(region, voteDay) → [−3, +3], 0 inside forecast()
T = clamp(T, 32, 96)                                 # percent
```

TUNING: POL-T09 — Turnout terms
| Term | Value |
|---|---|
| `high-trust` tag | +8 |
| `civic-protest` tag | +6 |
| `patronage` tag | +5 (machines deliver) |
| `aging` tag | +4 |
| `low-trust` tag | −6 |
| `youth-bulge` tag | −4 |
| Leader trait Charismatic | +6 |
| Vessel is HEA (POL-T01 hook) | −3 |
| Snap election | −8 |
| Turnout→margin coupling | `m += 0.15 × (T − 55) × d`, cap ±6; `d = +1` if vessel ∈ {VER, SEA, GRN}, `−1` if vessel ∈ {PAL, FRE, HEA}, 0 if no vessel |
| Mandate factor μ | `clamp(0.75 + 0.005 × T, 0.90, 1.20)` — scales ADD-type rider values (POL-T02/T14) |

High turnout floods machines and carries mass movements; low turnout is where bought ballots live. The coupling term makes rigging low-turnout machine elections the comfortable crime it should be.

- **Trigger:** computed once at The Count (jitter live) and inside `forecast()` (jitter 0). **Effect:** table; T prints on the popup; coupling enters m before the shock (POL-T10). **UI surface:** popup turnout line; election card shows projected T during The Stump. **Interactions:** atlas tags (`02` ATLAS-TAGS), detection risk (low T raises it, POL-T13), aftermath scaling (μ on POL-T02/T14), leadership traits (§7).

> New Canon: turnout formula, all POL-T09 values, and the mandate factor μ.

### 3.5 Outcome resolution (The Count)

Definitions: vessel share `V_v` (if no vessel, substitute the leading non-hostile family); leading hostile-stance share `V_h` (a registered Ember slate counts as hostile-stance here — `V_h = max(leading hostile family, S_slate)`, §3.7). **True margin** `m_true = V_v − V_h + turnout coupling`. One shock draw models the night itself.

```
u1 (annulment, Ashkara only, only if Stability < 35): u1 < 0.40 → ANNULLED → §8.4 (no further draws)
u2 (shock): shock = (2 × u2 − 1) × σ_E
m_real = m_true + shock
Chandara only: |m_real| < 4 → HUNG (caretaker outcome)
m_real > 0 → winner = vessel (FRIENDLY) or leading non-hostile family (NEUTRAL if it is not the vessel or no vessel exists)
m_real ≤ 0 → winner = leading hostile family (HOSTILE)
```

Displayed shares reconcile to the realized night: transfer `t = (m_real − m_true)/2` from loser to winner (`V_v += t`, `V_h −= t`); if any third family then equals or exceeds the winner, set winner's display to third-best + 0.7 and rescale the rest proportionally. Seats/pledges/colleges derive from displayed shares per POL-T06.

TUNING: POL-T10 — Outcome constants
| Constant | Value |
|---|---|
| Shock half-width σ_E | 6 pts (Okaru 3 — `aging`) |
| Win probability (closed form, for forecast/W) | `W = clamp(50 + 50 × m_true / σ_E, 3, 97)` % |
| Chandara hung band | \|m_real\| < 4 |
| Hung (caretaker) outcome | no payload, no policy; PC −4 one-time, Stability −3 one-time; incumbent leader stays |
| Ashkara annulment | P = 0.40 iff Stability < 35 on vote day (atlas) |
| Disputed count | \|m_real\| < 3 AND PC < 65 → Stability −2 one-time (The Settling, day +1) |
| Outcome classes | FRIENDLY (vessel wins) / NEUTRAL (non-hostile non-vessel wins) / HOSTILE (hostile-stance family wins) |

TUNING: POL-T11 — `elections` stream draw order (exhaustive; refines SIM-T03)
| # | Draw | When | Guard |
|---|---|---|---|
| 1 | annulment u1 | The Count | Ashkara, Stability < 35 |
| 2 | shock u2 | The Count | always (skipped if annulled) |
| 3 | detection u3 | The Count (effect scheduled +5 d) | stolen flag set (POL-T13) |
| 4 | policy pick u4 (+u5 if 2 policies) | The Count | winner seated, not HUNG/caretaker |
| 5 | leader traits u6, u7 | The Count / succession close | a new generated leader is seated |
| 6 | succession/congress u8 | window close (§8) | per §8 formulas |
| 7 | snap check u / date u₂ | weekly gate | §2.3 guards |

> New Canon: the shock model, reconciliation transfer, W closed form, hung caretaker numbers, and the POL-T11 draw order.

- **Trigger:** tick step 3c on vote day. **Effect:** outcome class + winner family; writes POL-T14 payloads, POL-T02 riders, policies (§5.2), leader change (§7.3). **UI surface:** report popup (§6); map region flashes its new state color over 800 ms (canon §5.6). **Interactions:** determinism (`03` §2 — fixed draw order), difficulty (lean inside m_true), Resistance (valve terms, ballot-valve aftermath POL-T14), Windfalls/IP (`04` awards).

### 3.6 Polling and `forecast()`

**`forecast(region)`** (pure, zero RNG, per `upgrades/research.md` §1.3): computes §3.2–3.5 with today's stats, jitter 0, shock 0; returns `M = m_true` and `W` (POL-T10). Chandara returns three probabilities: `P_hung = clamp(4/σ_E × 50 − |M| × 50/σ_E, 0, 100)` evaluated as the shock-band overlap, `P_friendly = max(0, W − P_hung/2)`, `P_hostile = 100 − P_friendly − P_hung`. Research gates precision: RES-F2 three-band call (FRIENDLY M ≥ +6 / TOSS-UP / HOSTILE M ≤ −6); RES-X1 exact M, itemized swing, W%.

**Published polls** (flavor with honest uncertainty): during The Stump, each weekly gate publishes one poll: `P_poll = M + h + n`, where `h` is the polling house's fixed lean and `n = hash(region, day) → [−MoE, +MoE]`, `MoE = 2 + 4 × daysOut/60`. Poll vote-share tables render via §3.2 with SwingTotal replaced by `SwingTotal + (P_poll − M)`. Display-only; no stream draws.

TUNING: POL-T12 — Polling constants
| Constant | Value |
|---|---|
| Poll cadence | 1 per weekly gate during The Stump (≈8; 6 for snap) |
| Margin of error | ±(2 + 4 × daysOut/60) pts, printed on the poll |
| Polling houses (h) | **Quorum House** −3 · **The Standard Count** −1 · **Civic Pulse** 0 · **Ashgrove Panel** +1 · **Harbinger Numbers** +3 |
| House pick | `hash(region, voteDay, gateIndex) mod 5` |
| Meridian distortion | while The Meridian Files is formed: polls in `press-freedom` regions print an extra line if a stolen election occurred here before (POL-T13 memory) |

> New Canon: the five polling-house names and the polling model above.

- **Trigger:** weekly gate during The Stump. **Effect:** display only. **UI surface:** ticker item ("Civic Pulse: Free Quays Alliance 34% (±4)"), election card sparkline of successive polls, Forecast strip bands (Research). **Interactions:** Research suite (`upgrades/research.md` — precision gates), news feed (`09` poll templates), UI (`10` Forecast strip), determinism (hash-only noise).

### 3.7 The Ember slate

The resistance's own ballot line. `06-resistance.md` §12.2 owns the inputs (RES-T12, "interface consumed by 07"); this section owns how they resolve inside the vote model.

**Registration.** At the 30-days-out election-window check (`03` step 9d — mid-Stump; the Stump opens at 60 days and the slate joins late, per `06`'s announcement rule), any eligible region with Resistance ≥ 40 registers the **Ember slate** for that election. MANAGED (Ashkara) is excluded — a single-list approval ballot has no line to join; its resistance pressure routes through the annulment check, consistent with `06` §12.2's autocracy note. The base share reads R on announcement day and is fixed thereafter (RES-T11 counterplay: reduce R below 40 *before* announcement to shrink or prevent the seed).

**Share carve-out.** The slate is not a seventh family and does not enter the §3.2 normalization. It takes its share off the top; the six families rescale into the remainder:

```
S_slate = clamp(0.45 × R_announce, 5, 45)          # RES-T12 base
        + RES-T12 adjustment lines                 # Campaign +2 (+3 Tribune), Meridian +5, martyr +8,
                                                   # Levers −12, Media Blitz −4, Disinformation −4
S_slate = clamp(S_slate, 2, 60)                    # final clamp, New Canon here
V_f     = (100 − S_slate) × raw_f / Σ_g raw_g      # §3.2 shares fill the remainder
```

While a slate is registered, the POL-T05 ballot-pressure valve rows (VER/GRN, and PAL backlash) are **skipped** for that election — the movement runs its own line instead of lending votes; the valve is superseded, not stacked. The §9 electoralist-cell flag still applies during The Stump. Election Levers is not double-counted within one pool: its −12 pp (RES-T12) hits the slate's slice, and its +12 swing (SIM-T22) still lands on the vessel inside the remainder — one op, two ledgers, one pool each.

**Outcome.** At The Count the slate counts as a hostile-stance line: §3.5's `V_h` becomes `max(leading hostile family share, S_slate)`; m_true, shock, and reconciliation run unchanged. If `m_real ≤ 0` and the slate holds the largest hostile share, the result is a **slate win** — a HOSTILE-class outcome whose payload is POL-T14 HOSTILE (read RES-T12's "SIM-T27 hostile payload" citation as POL-T14, which superseded that table — §10) plus RES-T12's extras: Resistance −20 one-time ("into the ministries"), `inf.growth.mult ×0.75` and `res.decay.add −0.03` region-scope for the cycle. The R −20 **replaces** the POL-T14 ballot-valve −8; they do not stack.

TUNING: POL-T20 — Ember slate resolution (share inputs owned by RES-T12; resolution owned here)
| Constant | Value |
|---|---|
| Eligible formats | BALLOT-P, BALLOT-L, ASSEMBLY, CONCLAVE; MANAGED (Ashkara) excluded — pressure routes through annulment (POL-T10, `06` §12.2) |
| Registration | Resistance ≥ 40 on announcement day (30 days out, `03` step 9d); once per election; base share reads R that day |
| Final share clamp | S_slate ∈ [2, 60] pp after all RES-T12 lines |
| Normalization | slate off the top; families share the remainder: `V_f = (100 − S_slate) × raw_f / Σ raw_g` |
| Valve supersession | POL-T05 ballot-pressure valve rows skipped in any election with a registered slate |
| Outcome class | slate is hostile-stance in §3.5 (`V_h = max(leading hostile family, S_slate)`); slate win = HOSTILE class: POL-T14 HOSTILE payload + RES-T12 extras; R −20 replaces the valve −8 |
| Slate government | no POL-T02 family rider, no POL-T15 policy (the payload *is* the program); leader generated (§7.2, POL-T11 #5 draws) from the slate deck {Reformer, Incorruptible, Charismatic, Strongman} |
| Scandal precedence | the POL-T13 detection draw (POL-T11 #3) runs first where its flag is set; if it detects, The Stolen Ballot fires alone; otherwise RES-T12's deterministic **Stolen Ballot discovered** (slate loses by < 5 pp, Levers used, `press-freedom` OR meridianFormed) fires at vote day + 5 with RES-T12's payload — one scandal per election, never both |
| forecast() / polls | slate included from registration: S_slate with current lines (jitter 0 in `forecast()`); W and RES-F2/X1 bands use the slate-aware m_true; published polls print the slate row at the same MoE; pre-registration, `forecast()` shows a display-only "slate projected" flag if R ≥ 40 today |
| Turnout | no slate term — POL-T09 unchanged (mobilization is already priced by tags, R-driven stats, and the coupling) |
| Draws | none added — POL-T11 is unchanged (slate share deterministic; RES-T12 discovery deterministic) |

**Report popup (§6).** A registered slate adds one results row: display name **the Ember Slate**, an ember glyph in place of the family chip (`06` §12.2), ordered by share like every other row. BALLOT-P: the slate contests round one and, if top-two, takes the round-two hostile slot. BALLOT-L / ASSEMBLY / CONCLAVE: seats, pledges, and colleges derive from its displayed share per POL-T06. A slate win prints the outcome line "New Government: the Ember Slate — <leader title + name>" and the RES-T12 payload lines in the effects block.

- **Trigger:** registration at `03` step 9d; resolution at The Count. **Effect:** exactly POL-T20 + RES-T12. **UI surface:** election card and polls gain the ember-glyph row from registration day; report popup per above; ticker via `06`'s `res.slate.registered` / `res.slate.result` headline hooks (`09`). **Interactions:** Resistance (`06` — RES-T12 inputs, Campaign action, R −20 conversion), Operations (Levers/Blitz/Disinformation counter lines), Exposure (deterministic discovery), forecast/Research (`upgrades/research.md`), news (`09`).

> New Canon: the carve-out normalization, the [2, 60] final clamp, POL-T05 valve supersession, slate = hostile-stance for §3.5 (HOSTILE class on a win, POL-T14 payload superseding RES-T12's stale SIM-T27 citation, R −20 replacing the valve −8), the no-rider/no-policy slate government and its trait deck, the POL-T13-first scandal precedence, and the forecast/poll/turnout treatment — all of POL-T20. `16-balancing.md` §14 consolidates this ruling alongside RES-T12.

---

## 4. Election Levers and rigging

The Operation itself is owned by `03` (SIM-T20/T22: 25 IP per `04`, Medium risk, base 65%, 14 days, occupies 1 of your Operatives for its duration per canon §3.3, targets an election 15–45 days out; success `election.swing.add +12` for that election, crit +18; failure −6 hostile swing and PC −3; botch also +5 Exposure and an exposé Flashpoint). This section owns what rigging *means*.

**What rigging does.** The +12 lands on the vessel inside SwingTotal (§3.3) — registration purges that miss the other side's streets, counting-room arithmetic, a returning officer with a mortgage you hold. It shifts the margin; it does not fabricate turnout (T is unaffected — one reason low-turnout machine elections launder rigs best, per the POL-T09 coupling).

**The stolen flag.** At The Count, if the outcome is FRIENDLY and recomputing `m_true` **without** all swing whose source is `op:Election Levers:*` yields `m_true′` with `m_true′ + shock ≤ 0` — i.e., the rig flipped the night — the election is flagged **stolen**.

**Detection and backfire.** One draw (POL-T11 #3):

TUNING: POL-T13 — Stolen-election detection and backfire
| Constant | Value |
|---|---|
| Base detection P | 25% |
| `press-freedom` tag | +15 |
| `state-media` tag | −15 |
| The Meridian Files formed | +10 |
| Commission Aletheia active (Exposure ≥ 80) | +10 (stacks with the Meridian line) |
| Turnout < 45 | +10 |
| Veritist government was the incumbent | +10 (POL-T01 hook) |
| Active Disinformation regional effect (`exposure.region.mult ×0.3`) | −10 |
| Clamp | [5, 90] |
| If detected → **"The Stolen Ballot"** scandal, fires vote day + 5 | Exposure eventGain +4.0; Resistance +8 one-time; PublicConfidence −10 one-time; exposé-type Flashpoint; WSI −1 one-time; `res.growth.add +0.05` region 120 d; news headline; region remembered as stolen (POL-T12 Meridian line) |
| If undetected | nothing — but the flag persists; any later exposé event in this region within the same cycle re-rolls detection once at half P |

Doctrine/archetype modifiers that bear on rigging (cross-reference, values owned by their docs): Media MED-B5 adds +1.0 Exposure eventGain per Levers launch ("receipts"); MED-B2/B5 raise Levers success to 80; Diplomacy DIP-P3 cuts Levers cost/success; Research RES-F2/X1 extend the targeting window (15–75/15–105 days); Solmara `patronage` cuts Levers IP cost −25% (`02`/`04`); The Directorate rider per POL-T08b. Ballot Custody Act (POL-T15) and an incumbent Veritist government harden the target region.

- **Trigger:** flag at The Count; scandal at +5 days. **Effect:** exact table. **UI surface:** the report popup shows a discreet "margin of record" watermark on stolen wins (player-only knowledge); the scandal arrives as an event popup + Flashpoint. **Interactions:** Exposure (`03` §6.1 — eventGain, so phase/difficulty multipliers apply), Resistance (`06` — the +8 and growth rider), events (`08` exposé re-roll), news (`09`), Windfalls (`04` — the once-per-cycle Levers Windfall still pays on stolen wins; crime pays until it doesn't).

> New Canon: the stolen flag counterfactual, POL-T13 detection table, and The Stolen Ballot scandal.

---

## 5. Aftermath: payloads, mandate, policies

### 5.1 Alignment payloads

Refines SIM-T27 (permitted: "07 may refine"). Region scope, one cycle, `source = election:<region>:<day>`; ADD values ×μ (POL-T09).

TUNING: POL-T14 — Alignment payloads and aftermath rules
| Outcome | Payload | Extra |
|---|---|---|
| FRIENDLY | `inf.growth.mult ×1.15`; `intel.daily.add −0.10` | +3 IP organic-win award or 6 IP Levers Windfall per `04` (their rules); if Resistance ≥ 40 here: `res.growth.add +0.03` one cycle — the street concludes ballots are furniture |
| NEUTRAL | none (family rider only) | — |
| HOSTILE | `intel.daily.add +0.20`; `res.decay.add −0.02` | if Resistance ≥ 40 here: Resistance −8 one-time (**ballot valve** — the movement stands down to watch its party govern) |
| HUNG (Chandara) | POL-T10 caretaker line | no family rider, no policy |
| ANNULLED (Ashkara) | §8.4 junta interregnum | no family rider, no policy |

- **Trigger:** The Count. **Effect:** table + POL-T02 family rider + §5.2 policies. **UI surface:** popup effect lines (§6); Region panel modifier list. **Interactions:** Influence growth (`03` §4.1 — the ×1.15 compounds with Doctrines per `03` §3.2), Intelligence Activity (`03` §4.5), Resistance (`06` — valve both directions), IP economy (`04`).

> New Canon: NEUTRAL class payload (none), the ballot valve (±), and μ scaling of ADD payloads.

### 5.2 Policy shifts

Each new government (FRIENDLY/NEUTRAL/HOSTILE — not HUNG, not caretaker, not juntas) enacts policies from the 24-policy catalog. **Count is deterministic:** 2 policies if |m_real| ≥ 15 (landslide mandate), else 1. **Pick is random:** each family lists exactly 8 affinity policies; draw u over the winner's affinity list in catalog order (skip policies already active in the region; if all 8 active, no enactment). Duration "cycle" = until this region's next election resolves.

TUNING: POL-T15 — Policy catalog (24)
| ID | Policy | Families | Exact effect (region scope) | Duration |
|---|---|---|---|---|
| POL-01 | Sunlight Statute | VER, GRN | `event.weight.mult:expose ×1.5`; `pc.daily.add +0.08` | cycle |
| POL-02 | Ballot Custody Act | VER, HEA | `op.success.add −15` scope `opType:Election Levers` (region); detection +15 at next election here | until next election |
| POL-03 | Clean Hands Purge | VER, PAL | `intel.daily.add +0.15` 90 d; PC +6 one-time; Influence −4 one-time | 90 d + one-times |
| POL-04 | Open Archives Act | VER, GRN | if Influence ≥ 40 here: Exposure eventGain +2.0 one-time; `pc.daily.add +0.05` | cycle |
| POL-05 | Civic Curriculum | VER, HEA | `pc.daily.add +0.04`; `res.growth.mult ×0.92` | cycle |
| POL-06 | Whistleblower Shield | VER, SEA | `event.weight.mult:expose ×1.25`; all op risk here +5 pp | cycle |
| POL-07 | Judicial Fast-Track | VER, PAL | `stab.daily.add +0.05`; `op.success.add −10` scope `opType:Leverage Dossier` (region) | cycle |
| POL-08 | Public Registry of Owners | VER, FRE | `heat.add +1` while active; Financial Injection effect −25% here | cycle |
| POL-09 | Emergency Powers Act | PAL, HEA | `stab.daily.add +0.15`; `pc.daily.add −0.10`; `res.growth.add +0.02` | 180 d |
| POL-10 | Border Hardening | PAL, HEA | `spread.in.mult ×0.6`; resistance route-spread into region −40% (`06` applies) | cycle |
| POL-11 | National Service Levy | PAL, SEA | `stab.daily.add +0.05`; `econ.monthly.add −1`; Resistance −3 one-time | cycle |
| POL-12 | Surveillance Charter | PAL, FRE | `intel.daily.add +0.20`; Counter-Sweep effect +25% here | cycle |
| POL-13 | Militia Amnesty | PAL, SEA | Resistance −10 one-time; `res.decay.add +0.03` 120 d; PC +4 one-time | 120 d + one-times |
| POL-14 | Arms Works Subsidy | PAL, FRE | `econ.monthly.add +2`; WSI −1 one-time | cycle |
| POL-15 | Green Ports Accord | FRE, GRN | `econ.monthly.add +1`; `spread.in.mult ×1.2` | cycle |
| POL-16 | Flat Levy Reform | FRE, HEA | `econ.monthly.add +2`; `pc.daily.add −0.05`; `res.growth.add +0.01` | cycle |
| POL-17 | Concession Round | FRE, SEA | Windfall spawn chance here +15%; Economy +4 one-time; Resistance +3 one-time | 180 d |
| POL-18 | Currency Anchor | FRE, HEA | economy-category event swings ×0.5 here; `econ.monthly.add −1` | cycle |
| POL-19 | Startup Charter | FRE, GRN | `infra.monthly.add +1`; if Development ≥ Tier 3: `econ.monthly.add +1` | cycle |
| POL-20 | Wage Floor Act | SEA, GRN | `pc.daily.add +0.06`; `econ.monthly.add −1`; `res.growth.mult ×0.90` | cycle |
| POL-21 | Land Redistribution | SEA, GRN | Stability −4 one-time; `stab.daily.add +0.08`; Resistance −6 one-time | cycle |
| POL-22 | Grain Reserve Program | SEA, HEA | Stability losses from economy-category events −50% here; `econ.monthly.add −1` | cycle |
| POL-23 | Public Works Bill | SEA, GRN | `infra.monthly.add +2`; `econ.monthly.add +1` | cycle |
| POL-24 | Heritage & Festivals Fund | HEA, GRN | `pc.daily.add +0.08`; `res.growth.mult ×0.95`; in Corvado both values ×2 during Serot (Carnival Pulse) | cycle |

Affinity check: VER 01–08; PAL 03, 07, 09–14; FRE 08, 12, 14–19; SEA 06, 11, 13, 17, 20–23; HEA 02, 05, 09, 10, 16, 18, 22, 24; GRN 01, 04, 15, 19, 20, 21, 23, 24 — eight each.

- **Trigger:** The Count (draws POL-T11 #4). **Effect:** table, via modifier stack with `source = policy:<id>:<region>`. **UI surface:** popup effect lines name the policy; Region panel lists active policies with remaining days; ticker headline on enactment. **Interactions:** every named stat tick (`03` §4), Operations (op-key policies), events (`08` category swings, exposé weights), Windfalls (`04`), Carnival Pulse and other atlas bonuses (`02`).

> New Canon: the 24-policy catalog, family affinities, and the landslide 2-policy rule.

---

## 6. The election report popup

Reference pattern (canon §5.5 "election report"; visual language canon §5.7 — aged-paper panel, ink-stamp seal, display-serif headline). This spec is normative for `10-ui-screens.md` / `11-ui-components-animation.md`.

**Layout, top to bottom:**
1. Stamp row: seal glyph + "ELECTION REPORT" (serif, small caps) + date (canon calendar).
2. Title: region name; subtitle: government type (atlas string) + format tag.
3. Results table: one row per party — local party name, family chip, vote % (or approval %), seats/pledges/colleges per POL-T06. Order: descending share. BALLOT-P shows a "Round Two" pair above a collapsed round-one list. A registered Ember slate adds one row, ember glyph in place of the family chip (§3.7).
4. Turnout line: "Turnout NN.N%" (+ "SNAP" stamp when applicable).
5. Outcome line: "New Government: <party> (<family>) — <leader title + name>" or "Re-elected: …" / "Hung chamber — caretaker continues" / "Ballot annulled — junta interregnum".
6. Effects block: one effect per line, prefixed `+` (favorable to the organization, influence green `#3fae6a`) or `−` (unfavorable, resistance crimson `#c23b33`); exact numbers and durations in parentheses; order: alignment payload → family rider → policies → IP/Windfall awards → flags.
7. Footer buttons: `[ACKNOWLEDGE]` `[OPEN REGION]`.

**Report payload.** The report's data payload carries **`audioOutcomeClass`** for `12-audio.md` (AUD-T08 election stingers, cited there by this field name): FRIENDLY → `favorable`; HOSTILE (Ember-slate wins included, §3.7) → `hostile`; everything else — NEUTRAL, HUNG/caretaker, ANNULLED/junta interregnum — → `mixed`. Succession and Congress reports (§8, which reuse this popup skeleton) always carry `mixed`. The mapping is total: every report arrival selects exactly one stinger deterministically.

> New Canon: the +/− effect-line convention (glyph, colors, ordering) — `10-ui-screens.md` and `11-ui-components-animation.md` must consume it unchanged; and the `audioOutcomeClass` payload field with the mapping above — `12-audio.md` AUD-T08 consumes the field name unchanged.

**Example 1 — standard (BALLOT-L), Solmara, Day 320:**

```
▣ ELECTION REPORT — 20 Frost 2041
SOLMARA — Unitary parliamentary republic · BALLOT-L (90 seats)

  Old Harbor League        HEA   31.4%   28 seats
  Free Quays Alliance      FRE   24.9%   22 seats   ← vessel
  Dockhands' Union         SEA   15.7%   14 seats
  Seawall Party            PAL   13.2%   12 seats
  Clean Slate Party        VER    9.6%    9 seats
  Green Terrace Union      GRN    5.2%    5 seats

  Turnout 61.3%

  Re-elected: Old Harbor League (Hearthright) — Prime Minister Rafel Doria

  −  No alignment payload (vessel lost — NEUTRAL outcome)
  +  Hearthright rider: Public Confidence +0.06/day (540 days)
  +  Hearthright rider: incoming spread ×0.90 (540 days)
  −  Policy enacted: Heritage & Festivals Fund — resistance growth ×0.95, PC +0.08/day (540 days)

  [ACKNOWLEDGE]                 [OPEN REGION]
```

**Example 2 — three-outcome (Chandara, CHA-BONUS), Day 130:**

```
▣ ELECTION REPORT — 10 Junos 2041
CHANDARA — Federal parliamentary democracy · BALLOT-L (424 seats) · THREE-WAY CALL

  United Loom Congress     SEA   26.1%   111 seats  ← vessel
  Elder Banyan Circle      HEA   23.8%   101 seats
  River Lantern Congress   VER   19.0%    81 seats
  Open Bazaar Congress     FRE   13.4%    57 seats
  High Wall Union          PAL   10.9%    46 seats
  Monsoon Root Union       GRN    6.8%    28 seats

  Turnout 64.8%

  New Government: United Loom Congress (Common Seam) — Prime Minister Ishani Devar

  +  FRIENDLY: Influence growth ×1.15 in Chandara (600 days)
  +  FRIENDLY: Intelligence Activity −0.10/day (600 days)
  +  Common Seam rider: Stability +0.05/day; resistance growth ×0.90; Economy −1/month (600 days)
  +  Policy enacted: Public Works Bill — Infrastructure +2/month, Economy +1/month (600 days)
  +  Organic election win: +3 IP

  [ACKNOWLEDGE]                 [OPEN REGION]
```

**Example 3 — stolen-election scandal (event popup, fires vote day + 5), Ostrenia, Day 95:**

```
▣ THE STOLEN BALLOT — 5 Avel 2041
OSTRENIA — "Recount petitions cite impossible arithmetic in three freight districts."

  −  Exposure +4.0 (event gain — phase and difficulty multipliers apply)
  −  Resistance +8 in Ostrenia
  −  Public Confidence −10 in Ostrenia
  −  Resistance growth +0.05/day in Ostrenia (120 days)
  −  World Stability Index −1
  ▲  Flashpoint spawned: Ostrenia (exposé)

  [ACKNOWLEDGE]                 [OPEN REGION]
```

- **Trigger:** The Count (reports); +5 days (scandal). **Effect:** display of already-applied effects; never applies anything itself. **UI surface:** modal popup queue (reports exempt from the daily event cap, §2.2). **Interactions:** UI docs (`10`/`11` consume the spec), news feed (`09` mirrors the outcome line as a headline), Flashpoints (`03` §9.2 for the scandal marker).

---

## 7. Leadership

### 7.1 Leaders are Notables

Each region's sitting head of government is a Notable (the atlas "Leader" slot). A leader carries exactly **2 traits**; trait modifiers apply to the region while the leader holds office (`source = leader:<region>`, PERMANENT until replaced).

TUNING: POL-T16 — Leader trait vocabulary (12)
| Trait | Effect 1 | Effect 2 |
|---|---|---|
| Reformer | `pc.daily.add +0.05` | `event.weight.mult:expose ×1.2` |
| Machine Boss | Election Levers IP cost ×0.80 here | `pc.daily.add −0.03` |
| Technocrat | `econ.monthly.add +1` | `stab.daily.add +0.02` |
| Strongman | `stab.daily.add +0.06` | `res.growth.add +0.015` |
| Charismatic | `pc.daily.add +0.06` | turnout +6 (POL-T09) |
| Paranoid | `intel.daily.add +0.10` | all op risk here +5 pp |
| Pliable | Election Levers & Leverage Dossier success +10 pp here | scandal-category event weight ×1.3 here |
| Incorruptible | SwingTotal consumed here ×0.75 | `pc.daily.add +0.04` |
| Warhawk | `intel.daily.add +0.05` | WSI −0.2/month while in office |
| Peacemaker | `stab.daily.add +0.03` | WSI +0.2/month while in office |
| Spendthrift | `econ.monthly.add −1` | `pc.daily.add +0.05` |
| Austere | `econ.monthly.add +2` | `pc.daily.add −0.04` |

TUNING: POL-T17 — Sitting leaders (Day 1): traits
| Region | Leader (atlas Notable) | Traits |
|---|---|---|
| Arlenne | President Corin Vale | Technocrat, Machine Boss |
| Norvela | Premier Sigrun Aldervik | Incorruptible, Peacemaker |
| Solmara | Prime Minister Rafel Doria | Machine Boss, Charismatic |
| Kestrel Isles | Prime Minister Edwin Harrowgate | Charismatic, Pliable |
| Velgrad | Premier Davor Volkun | Strongman, Paranoid |
| Ostrenia | First Minister Karol Brezan | Reformer, Austere |
| Tirvala | President Ruta Kalvane | Technocrat, Peacemaker |
| Drazna | Speaker Luan Gjerak | Machine Boss, Pliable |
| Qassara | Sovereign Nadim Rasal | Austere, Paranoid |
| Meknara | First Curator Hala Nurem | Incorruptible, Charismatic |
| Ashkara | Marshal Ilhan Derem | Strongman, Warhawk |
| Awran | Convener Altan Berkut | Pliable, Peacemaker |
| Chandara | Prime Minister Ishani Devar | Machine Boss, Charismatic |
| Tsingara | Chairman Ruo Ganlin | Paranoid, Technocrat |
| Maylaru | President Amina Saleko | Pliable, Charismatic |
| Okaru | Prime Minister Arata Kishimo | Machine Boss, Austere |
| Kwahari | President Tendai Mokolo | Machine Boss, Spendthrift |
| Mbaza | President Dara Okoye | Technocrat, Charismatic |
| Zerimba | President Lusa Ndoto | Technocrat, Reformer |
| Sonhara | Federation Chair Yassin Korou | Pliable, Spendthrift |
| Australis | Prime Minister Bronwyn Hale | Machine Boss, Technocrat |
| Maruwai | Prime Minister Hana Terewa | Incorruptible, Peacemaker |
| Patagora | President Camila Ostrero | Technocrat, Austere |
| Corvado | President Nara Vellozo | Charismatic, Spendthrift |

> New Canon: the 12-trait vocabulary and the POL-T17 assignments.

### 7.2 Generated leaders

When a leadership change seats no named Notable, a leader is generated: title from the atlas government string; name from per-continent name pools owned by `09-news-feed.md` (contract: `09` must provide ≥16 surnames and ≥16 given names per continent, hash-picked); family = the seating family; traits = 2 draws (POL-T11 #5) from a family-weighted deck — first draw from the family's favored four, second from the remaining eleven (re-draw index shift on duplicate is impossible by construction).

Favored traits: VER {Reformer, Incorruptible, Technocrat, Austere} · PAL {Strongman, Warhawk, Paranoid, Machine Boss} · FRE {Technocrat, Machine Boss, Pliable, Spendthrift} · SEA {Charismatic, Reformer, Spendthrift, Peacemaker} · HEA {Machine Boss, Pliable, Austere, Charismatic} · GRN {Reformer, Peacemaker, Incorruptible, Charismatic}.

### 7.3 Leadership change triggers

| Trigger | Rule |
|---|---|
| Election lost | outgoing leader's traits removed at The Count; winner seats the family's leader (named Notable if that family's atlas leader is out of office and alive in fiction; else generated) |
| Re-election | leader retained; terms held +1 |
| Scandal (`topple` event, `08`) | leader replaced mid-cycle by a generated same-family deputy; PC −8 one-time; in snap-capable regions the snap guard (§2.3-a) arms |
| Leverage Dossier success vs a sitting leader | leader becomes **Compromised**: first-listed trait replaced by Pliable; +6 swing at their next election (stacks in POL-T08b as an op-goodwill line) |
| Coup / succession (§8) | per §8 outcome tables |
| Death/health events (`08`) | as scandal, without the PC penalty |

- **Trigger:** table. **Effect:** trait modifier swap via `leader:<region>` REFRESH. **UI surface:** Region panel Notables row re-renders; ticker headline; the election card shows the leader's traits as two small chips. **Interactions:** Operations (Dossier), events (`08` topple/health), elections (§3), Org meters (Warhawk/Peacemaker touch WSI).

> New Canon: generated-leader contract (09 name pools), favored-trait decks, and the Compromised rule.

---

## 8. Autocracies: succession and coups

No ballots in Velgrad, Qassara, Tsingara; Ashkara can lapse. Atlas owns the triggers and windows; this section owns resolution.

### 8.1 Velgrad — the Succession Window

Three court factions bid when a Succession Window opens (atlas VEL: Premier-health event ~1/720 d, or Stability < 30 for 60 consecutive days).

- **The Garrison** — the services and General Piotr Kassian. **The Chancery** — ministries and the old families. **The Vault** — the gray-finance houses. One line each: the Garrison counts rifles; the Chancery counts signatures; the Vault counts everything else.
- During the window (30 days): all Influence/Resistance changes in Velgrad ×2 (VEL-BONUS); each successful Operation in Velgrad during the window adds +10 to a faction chosen at launch (toggle on the op launcher); the player may **Install** a candidate if Court Ledger ≥ 60 (one-time: Influence +20, Intelligence Activity −10 — atlas numbers).
- **Close (window day 30, draw u8):** if Installed, the chosen faction wins. Else winner = argmax of score = base + backing + u8 × 5 (single jitter draw).

TUNING: POL-T18a — Velgrad succession
| Constant | Value |
|---|---|
| Faction base scores | Garrison 40 · Chancery 35 · Vault 25 |
| Backing per successful op in-window | +10 to the toggled faction |
| Garrison wins | Stability +8 one-time; `intel.daily.add +0.10` 360 d; `state-media` hardening: Media Doctrine −25% here becomes −40% for 360 d |
| Chancery wins | PC +6 one-time; `econ.monthly.add +1` 360 d |
| Vault wins | Economy +6 one-time; Election Levers & Leverage Dossier IP cost ×0.8 here 360 d |
| Backed the loser | Exposure eventGain +2.0 (your fingerprints on a losing hand) |
| Interregnum (Stability < 25 at close) | no winner; Stability −10, Resistance +8, WSI −2; window re-opens in 90 d |
| Coup-window variant (Stability trigger) | same table; additionally Stability −6 one-time at close |

New Premier: generated (PAL-deck traits), or Kassian himself if the Garrison wins un-Installed (Strongman, Machine Boss).

### 8.2 Qassara — the heir of the Ledger

Triggers per atlas (scripted Sovereign-health window ~Day 900, or a successful Leverage Dossier against Sovereign Nadim Rasal). Resolution: if your Qassara Influence ≥ 50, you pick the heir from two candidate cards (traits shown pre-pick; one-time Influence +15 — atlas); else RNG heir (u8): Stability swing ±10 (u8 < 0.5 → −10, else +10 — atlas band made exact). Heir traits: your pick's card, or 2 draws from the FRE deck. Council of the Ledger continuity: no alignment payload; QAS gate states (`02`) unaffected by succession itself.

### 8.3 Tsingara — the Party Congress

Congress at Day 600, then every 720 (atlas). Two Party factions: **the Anvil** (hard-liners) and **the Current** (modernizers). One draw u8:

TUNING: POL-T18b — Party Congress
| Constant | Value |
|---|---|
| P(Current wins) | `clamp(35 + 0.6 × Standing + 0.2 × (Economy − 50), 10, 90)` % (Standing per TSI-BONUS) |
| Current wins | `econ.monthly.add +1` 360 d; exposé chance modifier here −40% → −25% for 360 d; if Standing ≥ 40: `inf.growth.mult ×1.10` 360 d |
| Anvil wins | `intel.daily.add +0.15` 360 d; Standing −10 |
| Purge rule (atlas) | if the Anvil loses AND Standing < 60: purge event fires — Intelligence Activity +10 for 180 d |
| Chairmanship change | if the sitting Chairman's faction loses twice consecutively: new Chairman generated (PAL deck if Anvil, FRE deck if Current) |

### 8.4 Ashkara — annulment and the junta interregnum

On annulment (POL-T10): a junta holds power until the next scheduled election (cadence unchanged; the missed cycle is simply skipped).

TUNING: POL-T18c — Junta interregnum
| Constant | Value |
|---|---|
| Interregnum modifiers (until next vote day) | `intel.daily.add +0.10`; `pc.daily.add −0.08`; `stab.daily.add +0.10`; WSI −2 one-time at annulment |
| Player option: bankroll the junta | first successful Financial Injection during interregnum → FRIENDLY alignment payload (POL-T14) for the remainder; junta counts as a PAL government (rider applies) |
| Player option: undermine | first successful Media Blitz during interregnum → PC +6 one-time extra and next election's PAL raw −6 |
| Next election | PAL raw +6 (uniformed nostalgia) unless undermined; both riders mutually exclusive, first-come |

- **Trigger (all §8):** atlas windows / POL-T10 annulment. **Effect:** tables above; all writes through the modifier stack with `source = election:<region>:<day>` (juntas/congresses use the window-close day). **UI surface:** gold Flashpoint + ticker on window open (VEL, atlas); Succession/Congress report popup uses the §6 skeleton with "SUCCESSION REPORT" / "CONGRESS REPORT" stamps and faction rows instead of parties; candidate cards for Qassara picks. **Interactions:** Operations (backing, Standing, Injection/Blitz options), Court Ledger & Standing meters (`02`), Exposure (loser-backing), WSI (§9), Resistance (interregnum pressure), news (`09`).

> New Canon: faction names the Garrison, the Chancery, the Vault (Velgrad) and the Anvil, the Current (Tsingara); all POL-T18 values; the junta options.

---

## 9. Cross-system interactions

TUNING: POL-T19 — Cross-system constants owned here
| Interaction | Rule |
|---|---|
| WSI ← elections | peaceful transfer of power in a region with Population ≥ 500M: WSI +1 one-time; annulment/coup/interregnum: WSI −2 one-time; Stolen Ballot scandal: WSI −1 one-time (POL-T13); leader Warhawk/Peacemaker: ∓0.2/month (POL-T16) |
| Resistance ← elections | ballot valve ±(POL-T14); valve raw-score terms (POL-T05); stolen scandal +8 & growth rider (POL-T13); HOSTILE governments slow decay (`res.decay.add −0.02`, SIM-T27) |
| Resistance-aligned factions | in regions at Movement+ (Resistance ≥ 40) with no registered Ember slate, VER/GRN function as the movement's electoral arm (POL-T05 valve); once a slate registers, it supersedes the valve and the movement contests directly (§3.7, POL-T20); `06-resistance.md` may flag a cell "electoralist": while flagged, its exposé action weight ×0.5 during The Stump (it saves the file for the count) |
| Exposure ← elections | Levers botch +5 (SIM-T21); MED-B5 receipts +1/launch; Stolen Ballot +4 eventGain; Open Archives Act +2; Velgrad loser-backing +2 |
| Economy events ← elections | policies POL-14/16/17/18/22 modify economy-event behavior; economy-category events during The Stump also shift polls via c_E on their stat effects (no special code — the shares just move) |
| News (`09` hooks) | template hooks: `ELEC_STUMP_OPEN`, `ELEC_POLL` (party, share, MoE, house), `ELEC_RESULT_<CLASS>`, `ELEC_HUNG`, `ELEC_ANNULLED`, `ELEC_SNAP`, `ELEC_DISPUTED`, `ELEC_STOLEN_SCANDAL`, `SUCC_WINDOW_OPEN`, `SUCC_RESULT_<FACTION>`, `CONGRESS_RESULT_<FACTION>`, `POLICY_ENACTED` (policy, party, region), `LEADER_CHANGE` (leader, cause) — parameters in parentheses; `09` owns wording |
| Org bars ← elections | election-written modifiers aggregate into the Org sheet footer bars per `03` §6.4: FRIENDLY `inf.growth.mult` lines feed **Reach**, `res.decay.add` lines (PAL rider, POL-13) feed **Grip**, and POL-08's `heat.add +1` plus MED-B5 Levers receipts feed **Heat**; hovering each bar itemizes the election sources |
| IP (`04`, cited) | organic friendly win +3 IP (Influence ≥ 25, not via Levers); Levers-won election spawns a 6 IP Windfall — both once per region per cycle (ECO tables) |
| Achievements (`13`) | this doc exposes flags: `stolenWinUndetected`, `cleanSweepContinent` (all of a continent's governments FRIENDLY simultaneously), `kingmakerInstall` (Velgrad Install used), `valveRelease` (ballot valve −8 fired) |

- **Trigger:** as each row. **Effect:** exact values. **UI surface:** World sheet → World tab gains a **Ballots row**: next three vote dates world-wide with band chips (Research-gated precision); Reckoning tab notes stolen-election history count. **Interactions:** this table *is* the interaction ledger — WSI (`03` §6.2), Resistance (`06`), Exposure (`03` §6.1), events (`08`), news (`09`), IP (`04`), meta (`13`).

> New Canon: the Ballots row, the electoralist-cell flag contract, and the four achievement flags.

---

## 10. Consolidation notes for 16-balancing

- All numeric authority here lives in POL-T01 … POL-T20; `16-balancing.md` consolidates them verbatim.
- This doc **refines** (permitted by their owners): SIM-T27 payload table (superseded by POL-T14), SIM-T03 `elections` draw sites (superseded by POL-T11), SIM-T27 cycle/first-election defaults (superseded by atlas calendars + §2), and RES-T12's slate-win citation (`06` §12.2's "SIM-T27 hostile payload" is read as POL-T14 HOSTILE, §3.7).
- This doc **does not touch:** Election Levers cost/risk/duration/payload numbers (SIM-T20/T22, `04`), atlas cadences and succession triggers (`02`), swing-writer node values (`upgrades/*`), Windfall IP amounts (`04`), RES-T12 share inputs (`06` owns the values; §3.7 owns their resolution).
- Open handoffs: `09` name pools (§7.2) and headline hooks (POL-T19); `10`/`11` popup spec and Ballots row (§6, §9); `06` electoralist flag and route-spread policy hook (POL-T15 POL-10); `08` `topple` tag and scandal/health events (§2.3, §7.3) — the `08` §1.5 hook signatures are honored in §2.4; `12` consumes the `audioOutcomeClass` field (§6); `13` archetype rider consolidation (POL-T08b) and achievement flags (POL-T19); `16` §14 to consolidate POL-T20 and the RES-T12 rulings (§3.7).
