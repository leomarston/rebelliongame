# VEIL — 10 UI Screens: Complete Screen Specification

> **Owns (per canon §7):** every screen — layout, wireframe, navigation, interactive elements, states. Also: the navigation graph and 2-tap reachability guarantee, pause semantics per overlay, the keyboard shortcut map, and the popup queue policy.
> **Consumes:** canon §5.5 screen inventory, §5.6 color language, §5.7 Dossier noir art direction; `03-simulation.md` (tick pipeline, EMIT diffs, SIM-T24/T25/T26, Reach/Grip/Heat §6.4, Operating Tier §5.5, "Cipher" seed §2.3, autosave cadence SIM-T01); `04-influence-economy.md` (IP pipeline §1.1, Windfall collection §4.3, objectives tray §9, HUD amber 9,500); `06-resistance.md` (Resistance disclosure ladder, tier badges, ember pips, LIBERATED banner); `07-politics-elections.md` (election card §2.2/§3, report popup §6 consumed unchanged, Ballots row POL-T19); `08-events-*.md` (popup classes, PE-T02 choice rules, dossier tabs, family stamps); `02-world-atlas.md` (tag chips, bonus badges, region-specific meters).
> **Feeds:** `11-ui-components-animation.md` (every transition named here gets its timing there), `09-news-feed.md` (ticker/archive geometry to fill), `13-meta.md` (Legacy Marks, achievement/statistics screen contracts), `15-architecture.md` (screen IDs, layer model), `16-balancing.md` (all `TUNING:` tables here).

> New Canon: everything in this document that prior canon does not state is hereby New Canon — the screen ID registry and five-layer model, the Transition Name Registry, the fast-path rules (long-press deep links, keyboard deep links), the pause semantics table, the full keyboard map, the popup priority classes, the Registrar (name filter), the emblem picker matrix, the start-region advisory score, the bottom-center pill contents, the ORG/WORLD button badges, the News archive geometry and masthead, the sparkline/trend conventions, save slots, the Notable display states, and Legacy Marks. Each section repeats a `> New Canon:` marker at its point of decision.

---

## 0. Conventions

### 0.1 Screen registry and layer model

Fourteen canonical screens — canon §5.5's thirteen plus S-14 Lexicon, registered as New Canon by `14-tutorial.md` §5 and consumed here. Everything except S-01…S-03 and S-13 renders **over the live world map**: the map is the home screen; all else is an overlay.

| ID | Screen | Layer | Kind |
|---|---|---|---|
| S-01 | Title | — | pre-game, full-screen |
| S-02 | Org Creation | — | pre-game, full-screen |
| S-03 | Start Region Select | L0+L2 | pre-game, map + docked panel |
| S-04 | Main Map HUD | L0+L1 | persistent home |
| S-05 | Org sheet | L2 | full-screen overlay sheet, 4 tabs |
| S-06 | World sheet | L2 | full-screen overlay sheet, 3 tabs |
| S-07 | Region panel | L2 | docked panel (map stays visible) |
| S-08 | News archive | L2 | full-screen overlay sheet |
| S-09 | Event popups | L3 | modal popups (info / choice / election report) |
| S-10 | Achievements | L2 | full-screen overlay sheet |
| S-11 | Statistics | L2 | full-screen overlay sheet |
| S-12 | Settings | L2 | full-screen overlay sheet |
| S-13 | End-of-game report | L4 | terminal, full-screen |
| S-14 | Lexicon | L2 | full-screen overlay sheet (consumes 14 §5) |

Layers (bottom to top): **L0** map canvas (PixiJS) · **L1** HUD chrome (DOM) · **L2** sheets & panels (DOM, one open at a time; opening one closes the previous via its exit transition) · **L3** popups (one visible at a time, §1.6) · **L4** system-terminal surfaces (end-of-game) and flyups/toasts. The simulation never touches the DOM (03 §1.2); every screen consumes EMIT diff events.

> New Canon: the S-01…S-13 registry and the L0–L4 layer model; L2 exclusivity (at most one sheet or panel open; Region panel counts as L2). S-14 Lexicon is 14 §5's New Canon, consumed here — its content (40 terms, popover behavior) stays owned by `14`.

### 0.2 Refresh cadence vocabulary

Every data binding in this document cites one cadence token.

| Token | Meaning |
|---|---|
| `static` | fixed for the whole run (names, tags, formats) |
| `open` | snapshot when the surface opens, then live via `diff` |
| `diff` | updated from tick step 13 EMIT events (once per game day) |
| `event` | updated when a named event fires (collection, purchase, resolution) |
| `frame` | animated every render frame (bars easing, pulses) — values still come from `diff`/`event` |

### 0.3 Input vocabulary

- **Tap** = mouse click = touch tap. **Long-press** = press-and-hold (threshold timing owned by `11`); on desktop, right-click is an alias for long-press.
- **Hover** exists on desktop only. On touch devices, **long-press on a non-actionable element shows its hover card**; long-press on an actionable element performs its long-press action if it has one, else shows the hover card.
- Every interactive element is keyboard-focusable (Tab order = reading order); Enter activates. Focus ring: 2 px gold `#c9a227`.
- One interaction = one tap, one long-press, or one keypress (for §1.2 counting).

> New Canon: right-click = long-press alias; long-press = hover-card fallback on touch.

### 0.4 Transition Name Registry

Names only — `11-ui-components-animation.md` owns every duration, curve, and effect. No screen may invent a transition outside this table.

| Transition | Used by (from → to) |
|---|---|
| **TitleDissolve** | S-01 → S-02; S-01 → S-04 (Continue) |
| **SheetRise / SheetDrop** | any L2 sheet open / close (S-05, S-06, S-08, S-10, S-11, S-12) |
| **VeilDim / VeilLift** | map dim-and-tint under any L2 surface (paired with SheetRise/Drop) |
| **TabSlide** | tab change inside an open sheet |
| **PanelDock / PanelRetract** | S-07 Region panel open / close; S-03 confirm panel |
| **TickerUnfurl / TickerFurl** | ticker bar → S-08 News archive and back |
| **StampLand** | any L3 popup arrival (ink-stamp motif, canon §5.7) |
| **PopupFade** | info popup dismissal |
| **DossierTuck / DossierPull** | choice popup minimize to edge tab / restore |
| **GraphExpand / GraphCollapse** | Data list row → full-screen graph and back |
| **MapFocus** | camera fly-to (region select, Flashpoint/Windfall cycling, OPEN REGION buttons) |
| **BubbleBurst** | Windfall collection (04 §4.3 owns the credit; 11 owns the burst) |
| **CounterFlyup** | every IP credit/debit flyup (04 §1.1) |
| **FieldRefuse** | rejected text entry (Registrar, §3) |
| **ReportIris** | S-04 → S-13 end-of-game entry |
| **SealPress** | achievement earn toast; end-of-game verdict stamp |

> New Canon: the sixteen transition names above and their usage bindings.

### 0.5 Global layout metrics

Desktop reference viewport 1440×900; mobile-landscape floor 640×360. All px values are CSS px at 1× UI scale.

TUNING: **UI-T01 — Global layout metrics**
| Metric | Desktop | Mobile-landscape |
|---|---|---|
| Minimum touch target | 44×44 px | 44×44 px |
| Top bar height (ticker + chrome) | 40 px | 32 px |
| Bottom HUD height | 64 px | 56 px |
| ORG / WORLD button | 112×64 px | 88×56 px |
| IP chip / Exposure chip | 128×40 px | 104×36 px |
| Saturation coin-stack icon (04 §4.4) | 48×20 px | 40×18 px |
| Bottom-center pill max width | 480 px | 40% viewport |
| Objectives tray chip (04 §9) | 156×36 px | 128×32 px |
| Sheet tab bar height | 48 px | 40 px |
| Sheet close X button | 40×40 px | 44×44 px |
| Region panel width | 420 px | min(45% viewport, 360 px) |
| Hex tag chip | 28 px across flats | 24 px |
| Notable card | 128×88 px | 112×80 px |
| Doctrine node chip | 56 px hex | 48 px hex |
| Sparkline | 56×16 px | 48×14 px |
| Popup width (info/choice) | 520 px | min(70% viewport, 480 px) |
| Popup width (election report) | 640 px | min(84% viewport, 560 px) |
| Popup max height (all L3) | viewport height − 2×`sp-5` (11 TOK-T03: 48 px total) | viewport height − 2×`sp-5` |
| Dossier tab (minimized choice) | 48×96 px | 40×88 px |
| Dossier tab (viewport height < 480 px) | — | 40×64 px; all 3 pending → single stacked tab + ×N badge |
| Supported viewport floor | 960×600 | 640×360 |

**Popup vertical overflow.** Every L3 popup clamps to the max height above. When content exceeds it, the header stamp row and the footer button row pin in place and the body zone scrolls internally (`overflow-y`); the surface behind never scrolls. The rule applies to all §10 variants — it is what keeps the election / succession / congress reports (§10.3) and The Morning Brief (14 §7, 10 stacked rows) legal at the 640×360 floor. Scroll-affordance styling (edge fades, scrollbar art) is handed to `11`.

> New Canon: the metric table above; the 640×360 mobile-landscape support floor; the L3 popup max-height and pinned-chrome overflow rule; the < 480 px dossier-tab compression.

### 0.6 Global state conventions

Every screen defines its **empty / loading / locked / error** states in its own section. Global rules:

- **Loading**: the game is offline and local; the only loads are save hydration (S-01 Continue) and sheet-open snapshots (< 1 frame). Loading presentation is a paper-grain shimmer named **InkSettle** (timing in `11`). Nothing shows a spinner.
- **Locked**: locked elements render embossed at 40% contrast with a wax-seal glyph and a hover card stating the exact unlock condition. Locked elements are focusable (so the condition is discoverable by keyboard) but not activatable.
- **Error**: local-storage failures raise a toast anchored above the bottom HUD: "The archive refuses the page." + retry button; JSON import failures show the failing field. Errors never eat input silently.
- **Reduced motion** (S-12 toggle): all registry transitions swap to their reduced variants (owned by `11`); pulses become static halos.

> New Canon: InkSettle loading shimmer; the storage-error toast wording; locked-element presentation rule.

---

## 1. Navigation

### 1.1 Navigation graph

```
                              ┌────────────────────────────────────────────┐
                              │                 S-04 MAIN MAP              │
                              │   (home; everything returns here via Esc)  │
                              └┬────┬─────┬─────┬─────┬─────┬─────┬────────┘
              tap region ──────┘    │     │     │     │     │     └────── auto (sim)
                   │           ORG btn  WORLD  ticker gear  pill          │
                   ▼                │   btn     │     │     │             ▼
             S-07 REGION            ▼     ▼     ▼     ▼     ▼       S-09 POPUPS ──▶ S-13 END REPORT
             PANEL                S-05  S-06  S-08  S-12  S-07/S-06   │  (info/choice/election)
              │  │                ORG   WORLD NEWS  SETTINGS          │
   ops row ───┘  └── Notable      │     │     │       │  ├─▶ S-10 ACHIEVEMENTS
   (launch op)       hover card   │     │     │       │  ├─▶ S-11 STATISTICS
                                 tabs  tabs  headline │  └─▶ save/export rows
                                  │     │    detail   │
                    Overview·Network·  World·Reckoning·Data ──▶ full-screen graphs
                    Operations·Doctrines
```

### 1.2 The 2-tap reachability guarantee

Every canonical destination is reachable from the bare Main Map in ≤ 2 interactions (§0.3 counting). The table is normative; a build failing any row is a navigation defect.

| Destination | Path (interactions) | Count |
|---|---|---|
| Region panel (any visible region) | tap region | 1 |
| Org sheet → Overview | tap ORG | 1 |
| Org sheet → Network / Operations / Doctrines | tap ORG → tap tab | 2 |
| Org sheet → Doctrines (fast path) | long-press ORG · or key `D` | 1 |
| Org sheet → Operations (fast path) | key `P` | 1 |
| World sheet → World | tap WORLD | 1 |
| World sheet → Reckoning / Data | tap WORLD → tap tab | 2 |
| World sheet → Data (fast path) | long-press WORLD · or key `G` | 1 |
| Full-screen graph (any of four) | long-press WORLD → tap graph row | 2 |
| News archive | tap ticker · or key `N` | 1 |
| Headline detail | tap ticker → tap headline | 2 |
| Settings | tap gear · or Esc (with nothing open) | 1 |
| Achievements | tap gear → tap "Achievements" | 2 |
| Statistics | tap gear → tap "Statistics" | 2 |
| Save / export | tap gear → tap "The Archive" group | 2 |
| Lexicon (S-14, 14 §5) | key `L` · or tap gear → tap "Lexicon" | 1–2 |
| Ops launcher (selected region) | tap region → tap Operations row | 2 |
| Event popup (queued) | auto-presents · restore minimized: tap dossier tab | 0–1 |
| Windfall collection | tap bubble | 1 |
| Flashpoint (event or region) | tap pulse | 1 |
| Pause / speed | tap speed control · or Space/1/2/3 | 1 |

**Fast-path mechanics.** Trigger: long-press on ORG / WORLD (or keys `D`/`P`/`G`). Effect: opens the named sheet directly on the named tab, skipping the default tab (0 extra interactions). UI surface: the buttons show a faint split-line hint on hover naming the long-press target. Interactions: Doctrines economy (`04` — one interaction between "I have IP" and spending it), Operations (`03` §7 — op slots one keypress away), Data graphs (`13` statistics reuse the same views).

> New Canon: the reachability table; long-press ORG = Doctrines tab, long-press WORLD = Data tab.

### 1.3 Back/close discipline

- **X** (top-right of every sheet/panel) and **Esc** close the top-most L2/L3 surface. Esc order: L3 info popup → L2 surface → (nothing open) opens S-12 Settings.
- Closing a sheet returns to S-04 with map state untouched (camera, selection preserved).
- Choice popups have **no X**: they resolve (tap an option) or minimize (DossierTuck; tap outside the popup or Esc). Election reports dismiss only via `[ACKNOWLEDGE]` or `[OPEN REGION]` (07 §6).
- Autosave fires on sheet close and on pause (03 SIM-T01).

### 1.4 Pause semantics

The simulation never blocks on the UI (03 §1.2 step 3b: "popup queues, sim continues"). "Pause" is always the UI issuing speed 0 through the normal speed control; "restores speed" means the pre-pause speed is re-applied.

| Surface | Sim behavior | Notes |
|---|---|---|
| S-01/S-02/S-03 | not running | Day 0; sim starts on S-03 confirm |
| S-04 Main Map | runs at selected speed | — |
| S-07 Region panel | **runs** | live rows tick under your eyes |
| S-05 Org / S-06 World / S-08 News archive | **runs** | S-12 toggle "Hold the Room" forces pause-on-sheets (default OFF) |
| S-09 info popup | **runs** | reference pattern: game keeps moving behind info |
| S-09 election / succession / congress report | **runs** | S-12 toggle "Pause for the Count" forces pause (default OFF) |
| S-09 choice popup (front-most) | **auto-pause (soft)** | stores speed; restores on resolve **or** minimize; while minimized the 7-game-day auto-resolve clock (PE-T02) runs |
| S-09 The Morning Brief | **hard pause on hydration** | presents before speed restores; dismissal restores speed **0** — the player restarts the clock. Explicit exception row consuming 14 §7 |
| S-10 / S-11 / S-12 / S-14 (in-run) | **auto-pause (hard)** | restores speed on close (S-14 classed here by this doc — 14 §5 is silent on pause) |
| Full-screen graphs | runs | samples append live to the plot |
| S-13 End-of-game report | sim terminated | — |

**Choice auto-pause mechanic.** Trigger: a choice popup becomes front-most. Effect: speed → 0 (stored speed remembered; re-presenting a minimized choice re-pauses). UI surface: speed control shows the pause state; the popup header shows "THE CLOCK WAITS" in small caps, replaced by the PE-T02 auto-resolve countdown ("resolves in N days — Option A") whenever the sim is running with this choice pending. Interactions: events (`08` PE-T02 timeout and 3-pending cap), autosave (`03` SIM-T01 fires on the pause), audio (`12` ducks the bed on pause).

> New Canon: the pause table; toggles "Hold the Room" and "Pause for the Count" (both default OFF); soft-pause = stored-speed restore; the "THE CLOCK WAITS" / countdown header.

### 1.5 Keyboard shortcut map

Desktop only; the full map is remappable in a future pass (not at release). Context column wins on conflict: while a choice popup is front-most, `1/2/3` mean options, not speeds.

| Key | Context | Action |
|---|---|---|
| `Space` | in-run, no choice front-most | toggle pause / restore stored speed |
| `1` / `2` / `3` | in-run, no choice front-most | speed 1× / 2× / 4× |
| `1` / `2` / `3` | choice popup front-most | focus option A / B / C (Enter confirms) |
| `O` | in-run | toggle Org sheet (reopens last-viewed tab) |
| `W` | in-run | toggle World sheet (last-viewed tab) |
| `D` | in-run | open Org sheet → Doctrines |
| `P` | in-run | open Org sheet → Operations |
| `G` | in-run | open World sheet → Data |
| `N` | in-run | toggle News archive |
| `L` | in-run | toggle S-14 Lexicon (consumes 14 §5, TUT-T07) |
| `R` | in-run | reopen Region panel on last selected region |
| `F` | in-run | cycle camera across active Flashpoints (MapFocus) |
| `Z` | in-run | cycle camera across active Windfalls (MapFocus; focused bubble gets the keyboard ring) |
| `Enter` | focused element | activate (collect focused Windfall per 04 §4.3; confirm focused option; press focused button) |
| `←↑↓→` | map focused | pan map · in sheets/popups: move focus |
| `+` / `−` | map focused | zoom in / out |
| `Q` / `E` | sheet open | previous / next tab |
| `Esc` | anywhere | close top-most surface; else open Settings (§1.3) |
| `X` | info popup front-most | dismiss (alias of Esc) |
| `M` | in-run | close all overlays, return to bare map |
| `Tab` / `Shift+Tab` | any overlay | focus next / previous element |
| `Ctrl+S` | in-run | manual save to the last-used manual slot (toast confirms) |

> New Canon: the complete keyboard map above, including the choice-popup context override (the `L` binding is consumed from 14 §5, not declared here).

### 1.6 Popup queue policy

Trigger: any system emits a popup (08 events, 07 reports, 03 phase thresholds, op resolutions). Effect: exactly one L3 popup visible; the rest queue. Priority classes drain in order, FIFO within class. UI surface: queued count shows as a small ink dot row under the ticker ("● ● ●", max 5 dots then "●×N"). Interactions: events (`08` — 1 popup-event/day cap and PE-T02 pending-choice cap are upstream of this queue), elections (`07` — reports exempt from the daily cap but still one-visible), audio (`12` — one stinger per presentation, never per enqueue).

TUNING: **UI-T02 — Popup queue policy**
| Rule | Value |
|---|---|
| Visible popups | 1 |
| Priority classes | P1 choice > P2 reports (election/succession/congress/op-resolution) > P3 info |
| Queue bound | 12; overflow drops the oldest **P3** to News-archive-only (never drops P1/P2) |
| Present next after dismissal | after the exit transition completes (timing in `11`) |
| Minimized choice tabs | right screen edge, newest on top, max 3 (PE-T02) |
| Phase-threshold popups (The Meridian Files forms, Commission Aletheia convenes) | class P2 |
| The Morning Brief (14 §7) | class P2; on CONTINUE hydration presents **before** all queued popups — explicit exception to FIFO-within-class, consuming 14 §7 |

> New Canon: the priority classes, 12-deep bound with P3-only overflow, ink-dot queue indicator, and P2 classing of phase-threshold popups.

---

## 2. S-01 Title

**Purpose.** Entry point; routes to a new run, the saved run, and meta screens. Sets tone in one screen: a dark map of Orbis breathing slowly under a title.

**Wireframe.**

```
┌────────────────────────────────────────────────────────────────┐
│  [Z0: slow ambient map of Orbis, desaturated, no markers]      │
│                                                                │
│                    V   E   I   L                               │  Z1 title (display serif)
│              Rule everything. Reveal nothing.                  │  Z2 tagline
│                                                                │
│                   ┌──────────────────┐                         │
│                   │    NEW GAME      │                         │  Z3 menu stack
│                   │  WEEKLY CIPHER   │  (hidden pre-verdict)   │
│                   │    CONTINUE      │                         │
│                   │   ACHIEVEMENTS   │                         │
│                   │    SETTINGS      │                         │
│                   └──────────────────┘                         │
│  v0.0.0 · Cipher of last run: XXXX-XXXX          [♪ mute]      │  Z4 footer
└────────────────────────────────────────────────────────────────┘
```

**Interactive elements.**

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| NEW GAME | → S-02 (TitleDissolve) | underline gold | ↑↓ focus, Enter |
| WEEKLY CIPHER (consumes 13 §6.3) | → S-02 preloaded with the week's fixed setup | hover card: week number, setup chips, personal best | Enter |
| CONTINUE | hydrate autosave → S-04 (TitleDissolve) | hover card: org name, emblem, date, Day N, difficulty badge (04 §7) | Enter |
| ACHIEVEMENTS | → S-10 | — | Enter |
| SETTINGS | → S-12 (title variant) | — | Enter |
| ♪ mute | toggle master mute | tooltip | Enter |

**States.** *Empty:* no save → CONTINUE renders locked (§0.6) with hover card "No standing organization." *Loading:* CONTINUE press → InkSettle over the menu until hydration completes (fail → error toast + save-slot picker). *Locked:* n/a beyond CONTINUE; WEEKLY CIPHER is **hidden** (not sealed) until the profile's first verdict, then appears below NEW GAME (13 META-T14). *Error:* corrupt autosave → toast "The archive refuses the page." + the S-12 save-slot list opens so a manual slot can be chosen.

**Data bindings.** Save-slot summaries (`localStorage` index) — `open`. Last-run Cipher (03 §2.3) — `open`. Weekly Cipher entry (week index, setup chips, personal best — 13 §6.3) — `open`. Version string — `static`.

**Transitions.** Enter: cold boot fade (11 owns). Exit: TitleDissolve.

**Mobile-landscape.** Menu stack right-aligned (thumb side), title left; footer collapses to version only.

---

## 3. S-02 Org Creation

**Purpose.** Name the organization, forge its emblem, choose Archetype and Difficulty (canon §5.1–5.3). One screen, four zones, one CONTINUE.

**Wireframe.**

```
┌────────────────────────────────────────────────────────────────┐
│  ◀ BACK                 FOUND THE ORGANIZATION            [?]  │ Z0 header
│ ┌───────────────────────────┐ ┌──────────────────────────────┐ │
│ │ Z1 NAME                   │ │ Z2 EMBLEM                    │ │
│ │  ┌──────────────────────┐ │ │   ┌───────┐  SHAPE  ◀ ▶      │ │
│ │  │ The Lantern Bureau_  │ │ │   │ (sig) │  GLYPH  ◀ ▶      │ │
│ │  └──────────────────────┘ │ │   │       │  INK    ◀ ▶      │ │
│ │  2–24 characters ·        │ │   └───────┘  [RANDOM ⟳]      │ │
│ │  the Registrar reviews    │ │                              │ │
│ ├───────────────────────────┤ ├──────────────────────────────┤ │
│ │ Z3 ARCHETYPE (7 cards, horizontal rail)                    │ │
│ │ [SYNDICATE][COMBINE][DIRECTORATE][ORDER][COLLECTIVE]…      │ │
│ │  selected card's identity + signature twist text below     │ │
│ ├────────────────────────────────────────────────────────────┤ │
│ │ Z4 DIFFICULTY  ( ) Casual (•) Standard ( ) Brutal ( ) Mythic│ │
│ │  one-line modifier summary of selection (canon §5.3)       │ │
│ └────────────────────────────────────────────────────────────┘ │
│                       [ CONTINUE ▸ ]                           │ Z5 footer
└────────────────────────────────────────────────────────────────┘
```

**Name entry and the Registrar.** Trigger: text input commit (blur, Enter, or CONTINUE). Effect: validate per the table; on rejection, FieldRefuse plays and the message "The Registrar declines this filing." renders under the field with the specific reason. UI surface: Z1; the accepted name renders everywhere the canon rule "the org is 'the organization' (player-named)" applies — HUD hover cards, Org sheet header, end report. Interactions: news feed (`09` templates take the name as a slot only in leak/defection headlines), save system (name keys the save-slot label), Cohesion (`03` §6.3 leak headlines print it — the name is what leaks).

TUNING: **UI-T03 — Name entry and the Registrar**
| Rule | Value |
|---|---|
| Length | 2–24 characters after trim |
| Allowed characters | Unicode letters, digits, space, hyphen, apostrophe, period |
| Whitespace | no leading/trailing; no consecutive spaces |
| Profanity check ("the Registrar") | normalize (casefold, strip diacritics, leet-map `0→o 1→i 3→e 4→a 5→s 7→t @→a $→s`, strip separators) → substring match against the packaged denylist (≈1,400 entries, launch language) |
| Rejection message | "The Registrar declines this filing." + reason line |
| Placeholder example | "e.g. The Lantern Bureau" |
| Live counter | "N/24" under the field, amber at 22+ |

> New Canon: the Registrar — VEIL's name validator — and every rule in the table; the placeholder org name "The Lantern Bureau".

**Emblem picker.** Trigger: ◀ ▶ steppers or RANDOM. Effect: sigil = shape × glyph × ink composited procedurally; RANDOM draws all three axes (UI-local RNG — never a simulation stream, 03 §2.2 rule 3); the *default* emblem on entry comes from the `worldgen` stream's pre-rolled "emblem defaults" (03 SIM-T03). UI surface: 160 px live preview; the sigil then appears on the Org sheet header, save slots, and end report seal. Interactions: determinism (`03` — worldgen default is seed-stable; player edits are cosmetic state in the save), meta (`13` — emblem renders on legacy records).

TUNING: **UI-T04 — Emblem picker matrix**
| Axis | Count | Values |
|---|---|---|
| Shape | 8 | Seal, Shield, Hex, Ring, Lozenge, Chevron, Keystone, Knot |
| Glyph | 12 | Eye, Key, Lantern, Serpent, Compass, Quill, Hourglass, Moth, Spire, Anchor, Laurel, Mask |
| Ink | 8 | Gold `#c9a227`, Bone `#e8e2d0`, Crimson `#c23b33`, Teal `#2e8f9e`, Verdant `#3fae6a`, Ember `#d68f3c`, Iris `#7a5fa0`, Ash `#8a8f98` |
| Total sigils | 768 | — |

> New Canon: the 8×12×8 emblem matrix, all axis value names, and the ink hex values.

**Archetype rail.** Cards show name, identity line, and signature twist (canon §5.2 text, verbatim). Locked cards (unlock chain, canon §5.2): embossed 40% contrast, wax-seal glyph stamped "SEALED", hover card = exact unlock line ("Win with The Combine."). Locked cards are focusable, not selectable. The Syndicate is default-selected.

**Difficulty.** Four radio rows with canon §5.3 summaries; Standard preselected; all four available from the first run. Mythic row carries a small skull-seal glyph and the extra line "The Meridian Files begins at Exposure 25."

**Post-FTUE rows (consumes 13 §6/§7).** Two further controls render between Z4 and the Z5 footer once unlocked per 13 META-T14: a small **CIPHER paste field** (hidden until the profile's first verdict) — paste a Cipher to reproduce that run's Day-1 world, blank = random seed (13 §5.4); and the **DIRECTIVES chip row** (hidden until the profile's first victory) — pick up to 2 mutator chips (13 META-T11) with exact-effect hovers; chosen chips repeat on the save-slot label, HUD date chip, and S-13 page 1 (13 §6.2). On a Weekly Cipher launch from S-01 both rows render locked to the week's fixed setup (13 §6.3).

**Interactive elements.**

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Name field | focus/edit | — | type; Enter commits |
| Shape/Glyph/Ink steppers | cycle value | preview of next value | ←→ when focused |
| RANDOM ⟳ | reroll all axes | — | Enter |
| Archetype card | select (locked: no-op) | twist text + unlock line | ←→ across rail |
| Difficulty radio | select | full modifier list | ↑↓ |
| CIPHER paste field (post-first-verdict, 13 §5.4) | focus/paste | "Share the seed, not the save." | type; Enter commits |
| DIRECTIVES chip (post-first-victory, 13 META-T11) | toggle mutator (max 2) | exact effect text | ←→ + Enter |
| CONTINUE | validate name → S-03 | — | Enter |
| ◀ BACK | → S-01 | — | Esc |

**States.** *Empty:* name empty → CONTINUE disabled with hint "The organization requires a name." *Loading:* none. *Locked:* archetype cards per unlock chain (read from meta store — `open`). *Error:* Registrar rejection (above); meta-store read failure → all archetypes unlocked EXCEPT none — i.e., fall back to The Syndicate only, toast shown.

**Data bindings.** Unlock flags (`13` meta store) — `open`. Worldgen emblem default (03 SIM-T03) — `open`. Everything else — `static`.

**Transitions.** Enter: TitleDissolve. Exit: TitleDissolve (to S-03).

**Mobile-landscape.** Z1/Z2 stack into one left column; archetype rail scrolls horizontally with snap; difficulty becomes a 4-chip row. CONTINUE pinned bottom-right.

---

## 4. S-03 Start Region Select

**Purpose.** Pick the first foothold on the live map of Orbis (canon §5.1 step 3). The sim is built but frozen at Day 0.

**Wireframe.**

```
┌────────────────────────────────────────────────────────────────┐
│  CHOOSE YOUR FIRST FOOTHOLD                    ◀ BACK          │ Z0 header
│                                                                │
│        [Z1: full map, all 24 regions Untouched gray-blue,      │
│         3 regions wear a gold "ADVISED" corner badge]          │
│                                                                │
│   ┌The Secretary──────────────┐        ┌Z3 confirm panel────┐  │
│   │ "Somewhere quiet, with    │        │ VELGRAD            │  │
│   │  good sightlines. Your    │        │ Zarova · Tier 3    │  │
│   │  first foothold, Director."│       │ [tag chips]        │  │
│   └───────────────────────────┘        │ Stab 55 · Econ 48… │  │
│         Z2 tutorial bubble             │ Bonus: Palace Doors│  │
│                                        │ [CONFIRM FOOTHOLD] │  │
│                                        └────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

**Advised badges.** Trigger: screen open. Effect: the 3 regions with the highest `startScore = (100 − IntelligenceActivity) + (100 − PublicConfidence) / 2` (atlas Day-1 stats; ties by region index ascending) wear the badge — pure advice, zero sim effect. UI surface: gold corner badge + one Secretary line naming them. Interactions: atlas start stats (`02`), tutorial (`14` — The Secretary may override the badge set on scripted first runs), archetypes (`13` may later add archetype terms; at release the score is flat).

TUNING: **UI-T05 — Start-region advisory**
| Constant | Value |
|---|---|
| Advised badge count | 3 |
| startScore | `(100 − IntelligenceActivity) + (100 − PublicConfidence) / 2` |
| Tie-break | region index ascending |

> New Canon: the ADVISED badge and startScore formula.

**Interactive elements.**

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Region polygon | select → Z3 panel (PanelDock) + MapFocus | region name label tooltip | arrows pan, `+/−` zoom, Enter selects region under crosshair |
| CONFIRM FOOTHOLD | start run: sim Day 1, **1 Veld 2041** → S-04 | — | Enter |
| ◀ BACK | → S-02 (choices preserved) | — | Esc |
| Secretary bubble | dismiss | — | Esc dismisses bubble first |

**States.** *Empty:* nothing selected → Z3 hidden, footer hint "Tap a region." *Loading:* worldgen build on entry (InkSettle over map, sub-second). *Locked:* none — all 24 regions are legal starts. *Error:* worldgen failure (should be impossible; deterministic) → toast + return to S-02.

**Data bindings.** Atlas Day-1 stats, tags, bonus names (`02`) — `static`. Advised computation — `open`.

**Transitions.** Enter: TitleDissolve. Exit: VeilLift into S-04 (the map is already the map).

**Mobile-landscape.** Z3 panel width per UI-T01; Secretary bubble docks top-left under the header.

---

## 5. S-04 Main Map HUD

**Purpose.** The home screen. The whole game is playable from here: watch the map, harvest Windfalls, answer Flashpoints, and jump anywhere in ≤2 interactions.

**Wireframe.**

```
┌────────────────────────────────────────────────────────────────────┐
│[⚙]────────────── NEWS TICKER (tap → S-08) ───────────[12 Serot 2041]│ Z0 top bar
│ ● ●  (queued popups §1.6)                            [⏸][1×][2×][4×]│
│                                                                    │
│                 [Z1: world map — regions colored per canon §5.6,   │
│                  Windfall gold bubbles, Flashpoint red pulses,     │
│                  ballot-box pins (Stump regions, 07 §2.2),         │
│                  chokepoint glyphs ×3]                             │
│                                                                    │
│                     [obj chip][obj chip][obj chip]  ▾              │ Z2 objectives tray (04 §9)
│┌─────────┐ ┌────────────────────────────────────────┐ ┌──────────┐ │
││ ORG  ⑤ │ │ IP 312 ⛁⛁⛁ ORBIS·D204·7/24·WSI 61   EXP 34.2% │ WORLD ②││ Z3 bottom HUD
│└─────────┘ └────────────────────────────────────────┘ └──────────┘ │
│  big btn   IP chip·coins  center pill      Exposure chip  big btn  │
└────────────────────────────────────────────────────────────────────┘
```

**Interactive elements.**

| Element | Tap | Long-press / hover | Keyboard |
|---|---|---|---|
| ⚙ gear | → S-12 | tooltip "Settings" | Esc (nothing open) |
| News ticker | → S-08 (TickerUnfurl) | pauses the crawl while hovered (crawl behavior owned by 09/11) | `N` |
| Date display | none (display) | hover card: Day N, phase name (The Quiet Phase / The Pattern Phase / The Reckoning) | — |
| ⏸/1×/2×/4× | set speed | tooltip with key hints | `Space`, `1/2/3` |
| Region polygon | select + open S-07 (PanelDock) | hover: name + state label tooltip | `R` reopens last |
| Windfall bubble | collect on pointer-down (04 §4.3): BubbleBurst + CounterFlyup | hover card: value, source, days left, riders (04 §3) | `Z` cycles, Enter collects |
| Flashpoint pulse | open bound event popup if one exists, else S-07 on that region (03 §9.2) | hover card: source type, escalation clock, count badge | `F` cycles, Enter opens |
| Ballot-box pin | open S-07 scrolled to the election card | hover: "Vote in N days" | via region select |
| Objectives tray chip | expand full text card | hover: requirement + reward | Tab focus |
| Tray collapse ▾ | collapse/expand tray | — | Enter |
| ORG button (badge = free Operatives) | → S-05 Overview | long-press → S-05 Doctrines | `O` |
| WORLD button (badge = elections surfacing ≤30 d, 03 step 9d) | → S-06 World | long-press → S-06 Data | `W` |
| IP chip | → S-05 Overview | hover card: last 5 credits/debits | `O` |
| Saturation coin-stack (beside IP chip, 04 §4.4) | show its hover card (touch parity, §0.3) | hover card: "the market absorbs only so much" + exact timed-collection count this 30-day window + reset day (04 ECO-T05) | focusable |
| Exposure chip | → S-06 Reckoning | hover card: today's net gain, phase, itemized sources (03 §6.1) | tap only (no dedicated key) |
| Center pill | region mode → S-07; world mode → S-06 | long-press: deselect region (pill → world mode) | `R` |

**Center pill.** Trigger: region selection change or `diff`. Effect: world mode shows `ORBIS · D<day> · <Dominated+>/24 · WSI <n>`; region mode shows `<REGION> · Inf <n> · Res <n> · Stab <n>` (Resistance respects the 06 disclosure ladder — band or "—" when not Revealed). UI surface: bottom-center pill. Interactions: victory tracking (`03` step 12d — the `/24` counter is the Silent Hegemony ledger), WSI (`03` §6.2), Resistance intel (`06` §"Suspected" banding).

**HUD refresh and thresholds.**

TUNING: **UI-T06 — HUD refresh and thresholds**
| Binding | Source | Cadence | Threshold behavior |
|---|---|---|---|
| IP counter | 04 §1.1 pipeline | `event` (every credit/debit) | amber at 9,500 with tooltip "reserves near capacity" (04 §1.1) |
| Saturation coin-stack | 04 ECO-T05 ledger (§4.4) | `event` (timed-Windfall collection; window roll-off) | 3/2/1 lit coins = full/half/quarter tier, unlit coins dimmed; hidden on first runs until first timed collection (14 TUT-T06) |
| Exposure chip | 03 §6.1 | `diff` | amber blink on any gain ≥ 1.0 that day; underline: none / Ember `#d68f3c` (Pattern) / Crimson `#c23b33` (Reckoning) |
| Center pill | 03 EMIT | `diff` | — |
| Date / day | 03 step 1 | `diff` | — |
| ORG badge (free Operatives) | 03 §7 pool | `event` (launch/resolve) | badge crimson at 0 free |
| ORG button flash | 03 §6.3 leak/defection | `event` | red flash (transition owned by 11) |
| WORLD badge (elections ≤30 d) | 03 step 9d | `diff` (weekly gate) | — |
| Objectives tray | 04 §9, step 11c | `diff` | DONE stamp on completion |
| Map region colors | canon §5.6 | `diff`, 800 ms ease (canon) | pulsing reserved for Flashpoints/Windfalls only (canon §5.6) |
| Ticker headline | 09 queue | `event` | — |

> New Canon: the Exposure-chip phase underline colors and ≥1.0 amber-blink rule; ORG badge = free Operatives with crimson-at-0; WORLD badge = surfacing-election count; center pill formats (both modes).

**Map interaction.**

TUNING: **UI-T07 — Map interaction**
| Constant | Value |
|---|---|
| Zoom range | 0.75× (whole Orbis) – 3.0× |
| Double-tap / double-click | toggle 1.0× ↔ 2.0× centered on point |
| Pinch / wheel zoom step | continuous / 0.25× per notch |
| Region hit test | polygon + 8 px slop at every zoom |
| Marker hit circles | Windfall per 04 §4.3 (60 px, 44 px floor); Flashpoint identical |
| Edge pan (desktop) | 24 px hot band, S-12 toggle, default ON desktop / OFF touch |
| Keyboard pan step | 48 px per press, 4× with Shift |

> New Canon: the map interaction table (Windfall hit geometry cited from 04, not redefined).

**States.** *Empty:* Day 1 map has no markers — the tutorial (`14`) seeds the first Windfall; ticker shows the masthead line "ORBIS WIRE — quiet morning." until the first headline. *Loading:* save hydration (from S-01) → InkSettle. *Locked:* none. *Error:* autosave write failure → storage toast (§0.6); sim assertion failure → hard pause + "Ledger fault" dialog offering JSON export (never silent).

**Data bindings.** See UI-T06 above; map geometry (`02`) — `static`.

**Transitions.** Enter: VeilLift (from S-03 or any closing sheet). Exit: SheetRise/VeilDim (to sheets), PanelDock (to S-07), StampLand (popups), ReportIris (to S-13).

**Mobile-landscape.** Top bar 32 px; ticker truncates with fade; objectives tray starts collapsed; ORG/WORLD 88×56; the saturation coin-stack compresses to 40×18 (UI-T01) riding the IP chip's right edge, card via long-press; pinch-zoom primary; hover cards via long-press (§0.3).

---

## 6. S-05 Org sheet

**Purpose.** Everything the organization *is*: health (Overview), territory ledger (Network), missions (Operations), upgrades (Doctrines). Full-screen sheet over the dimmed, tinted map (VeilDim).

**Shared chrome.** Tab bar `OVERVIEW | NETWORK | OPERATIONS | DOCTRINES` (active tab gold-underlined), X at top-right, and a **persistent footer** on all four tabs: IP counter + the three bars **Reach / Grip / Heat** (03 §6.4). Hovering any bar itemizes its contributions by source (03 §3, 07 POL-T19). Tabs: `Q`/`E` cycle; last-viewed tab is remembered per run.

```
┌──────────────────────────────────────────────────────────[X]──┐
│  OVERVIEW │ NETWORK │ OPERATIONS │ DOCTRINES                   │ Z0 tabs
│ ┌────────────────────────────────────────────────────────────┐ │
│ │                    (tab content, Z1)                       │ │
│ └────────────────────────────────────────────────────────────┘ │
│  IP 312   REACH ▮▮▮▮▮▯▯ 47   GRIP ▮▮▮▯▯▯▯ 33   HEAT ▮▮▯▯▯▯▯ 21 │ Z2 footer
└────────────────────────────────────────────────────────────────┘
```

### 6.1 Overview tab

Content, top to bottom: org header (emblem sigil + name + archetype + "Day N · <date>"); **Cohesion** meter 0–100 (canon §3.1) with hover itemization (03 §6.3; Administration nodes annotate here per `upgrades/administration.md`); **Operating Tier** line ("Operating Tier: 3 — your tradecraft is tuned to industrial societies", 03 §5.5); region-state count strip (Untouched…Collapse, 9 chips); active **global-scope modifier list** (03 §3.4 — source, value, remaining days); full-text objectives list (04 §9); victory tracker rows (Silent Hegemony X/24 · Mandate of Silence streak N/365).

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Cohesion meter | none | itemized sources | focusable |
| Modifier row | if region-scoped source: MapFocus + S-07 | full source string | Enter |
| Objective row | MapFocus on bound region | template details | Enter |
| State-strip chip | → Network tab filtered to that state | count detail | Enter |

**Bindings.** Cohesion, modifiers, Operating Tier — `diff`. Objectives — `diff` (step 11c). Header — `static`/`open`.

### 6.2 Network tab

The territorial ledger: 24 rows grouped by continent (Vespria, Zarova, Khaldera, Suvarna, Tembala, Meridios), sortable by column header.

```
 ▸ VESPRIA
   Arlenne        ENTRENCHED   Inf 41  Res 12   Stab 66   dI +0.21 ▂▃▅  ›
   Norvela        FOOTHOLD     Inf  8  Res  —   Stab 81   dI +0.05 ▁▂▂  ›
```

Columns: Region · state label · Influence · Resistance (06 disclosure: number / band / "—") · Stability · dI/day with 7-day sparkline · chevron. Header row above the list: three chokepoint status chips (Maylaru Straits, Qassara Canal, Kestrel Air Hub — open/screened/closed per `02` §6) and active-ops-per-region dots.

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Row | close sheet → S-07 on region (SheetDrop + PanelDock + MapFocus) | mini-card: top 3 modifiers | ↑↓ + Enter |
| Column header | sort ↓/↑ | — | Enter |
| Continent header | collapse/expand group | — | Enter |
| Chokepoint chip | MapFocus on chokepoint | gate rule text | Enter |

**Bindings.** All stats — `diff`. Sort/collapse — UI state, session-persistent.

### 6.3 Operations tab

Top: **Operative pool** — pips `● ● ● ○ ○` (filled = free), caption "Operatives 3/5 free" (canon §3.3: start 2, max 10). Middle: **active op slots** — one card per running Operation: name, target region, progress ring (launch → duration, 03 §7), projected success P with hover breakdown (03's P math itemized), ABORT button — shown only until the op's first progress tick completes (03 §7.2: ops are not cancellable after day 1); aborting refunds 50% of the IP spent (04 §5.2) and releases the Operative next tick. After day 1 the button's slot renders the inline reason "Committed — past the first day." instead (same no-dead-buttons rule as launch-disables). Bottom: **launch rail** — the standard eight (canon §3.5: Infiltrate, Media Blitz, Counter-Sweep, Election Levers, Financial Injection, Leverage Dossier, Disinformation, Extraction) as cards with IP cost, duration, risk band; tapping one enters **target-pick mode**: the sheet drops to half-veil, eligible regions highlight on the map, tap a region to stage, then CONFIRM. Below: **op history log** — last 10 resolutions with stamped OUTCOME seals (success/crit/fail/botch).

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Op launch card | enter target-pick mode | full payload text + doctrine modifiers applied | Enter |
| Eligible region (pick mode) | stage target | projected P for THIS region (breakdown) | arrows + Enter |
| CONFIRM / CANCEL (pick mode) | launch (IP debited, Operative occupied) / exit mode | — | Enter / Esc |
| Active op card | MapFocus on target | P breakdown, days remaining | Enter |
| ABORT (day-1 window only, 03 §7.2) | confirm dialog → 50% IP refund, release Operative | consequence text (refund amount) | Enter |
| History row | open its archived resolution popup (read-only) | — | Enter |

Launch-disable reasons render on the card, never as dead buttons: "No Operative free" / "Insufficient IP (needs 25)" / "No valid target" (e.g., Election Levers with no election 15–45 days out, SIM-T20) / "Already active in every valid region".

**Bindings.** Pool, slots, P values — `event` + `diff`. Costs/durations — `static` from 03/04. Eligibility — `diff`.

> New Canon: target-pick mode (half-veil map picking), the ABORT presentation (the day-1/50%-refund rule itself is 03 §7.2's, consumed unchanged; this doc adds only the Operative-released-next-tick timing and the "Committed — past the first day." disabled-state string), and the four launch-disable reason strings.

### 6.4 Doctrines tab

Reference pattern: constellation of icon chips with prerequisite lines; side info panel; footer already carries IP + Reach/Grip/Heat.

```
│ [MEDIA][ECONOMY][TECHNOLOGY][INTELLIGENCE][INFRASTRUCTURE]     │ Z1 tree rail (10)
│ [DIPLOMACY][SECURITY][ADMINISTRATION][RESEARCH][CULTURE]       │
│ ┌──────────────────────────────┬───────────────────────────┐  │
│ │   Z2 constellation viewport  │ Z3 info panel             │  │
│ │      (pan/zoom, nodes as     │  node name · tier · cost  │  │
│ │       hex chips, prereq      │  effect (exact numbers)   │  │
│ │       lines lit when met)    │  trade-off (red)          │  │
│ │                              │  synergy chips            │  │
│ │                              │  income last 30 d: 96 IP  │  │
│ │                              │  [ ACQUIRE — 18 IP ]      │  │
│ └──────────────────────────────┴───────────────────────────┘  │
```

Node states: **Owned** (ink-filled, gold rim) · **Available** (lit, affordable) · **Unaffordable** (lit outline, cost in crimson) · **Locked** (embossed; prereq lines dim; hover card names the exact missing prereqs/tier gate — `upgrades/economy.md` ECO-T07 gates) · **Tree capstone sealed** (T5 wax seal until both T4s owned where the tree requires it). Purchase is two-step: tap node (select, info panel fills) → tap ACQUIRE (IP debits via 04 §1.1, CounterFlyup, node stamps in; owned auto-collect automations list at the tab's foot per 04 §4.5). Tree rail chips show owned/total ("MEDIA 4/15") and the per-tree Operative-cap contributions where applicable (canon §6). The info panel foot carries an **"income last 30 d"** line beside the cost chip (04 §6.4 — saving time toward a cost is readable at the point of purchase); cadence `diff` (rolling sum of the trailing 30 days of IP credits).

| Element | Tap | Long-press / hover | Keyboard |
|---|---|---|---|
| Tree rail chip | switch tree (TabSlide within Z2) | tree summary: spent/total IP | `Q`/`E` within rail after Tab |
| Node chip | select → info panel | hover card: name, cost, one-line effect | arrows walk the constellation graph |
| ACQUIRE | purchase | — | Enter |
| Viewport | drag pan / pinch zoom | — | arrows pan when viewport focused |

**States.** *Empty:* never (trees are static). *Loading:* none. *Locked:* node states above. *Error:* purchase raced by a same-tick IP debit (event option) → ACQUIRE re-validates on tap; on failure the button FieldRefuses and re-renders the true IP.

**Bindings.** Node catalog (`upgrades/*.md`) — `static`. Owned set, IP, affordability — `event`. Income last 30 d (04 §6.4) — `diff`. Reach/Grip/Heat footer — `diff`.

**Transitions (S-05).** Enter: SheetRise+VeilDim. Exit: SheetDrop+VeilLift. Tab: TabSlide. To S-07 via Network row: SheetDrop then PanelDock.

**Mobile-landscape (S-05).** Tab labels become icons+short labels; Network table drops the Stability column (hover card keeps it); Doctrines info panel becomes a bottom drawer over the constellation; footer bars compress to 64 px each with numeric labels.

---

## 7. S-06 World sheet

**Purpose.** The world's condition (World), the hunt for you (Reckoning), and the run's history (Data). Tabs: `WORLD | RECKONING | DATA`. Same chrome as S-05 but the footer shows **WSI + Exposure** instead of the Org bars.

> New Canon: the World-sheet footer = WSI value + Exposure value (mirrors the Org sheet's footer pattern; hover itemizes per 03 §6.2/§6.1).

### 7.1 World tab

Rows, top to bottom: **WSI dial** 0–100 with monthly delta and hover itemization (03 §6.2); world aggregates strip (avg Influence · avg Resistance · avg Stability · population share held in Controlled regions vs the 80% Mandate bar); region-state count strip (same component as S-05 Overview); **Ballots row** (07 POL-T19) — the next three votes world-wide as chips: region, date, and forecast band chip (precision gated by Research: none / three-band / exact per `upgrades/research.md`); **Coordinated networks: n** row (06 §8) with member regions listed on hover; chokepoint status chips ×3; active global/continental Regional Events list.

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Ballots chip | close → S-07 on region, scrolled to election card | forecast band + vessel | Enter |
| Networks row | map overlays red filaments between members (06 §8) until sheet closes | member list | Enter |
| State-strip chip | → S-05 Network filtered (cross-sheet jump) | — | Enter |
| Chokepoint chip | MapFocus | gate rule | Enter |

### 7.2 Reckoning tab

The investigation dossier. Top: **Exposure dial** (large, 0–100%, phase bands marked at 40/80). **Phase card**: current phase name + effects in force (The Quiet Phase — "investigations local, containable" / The Pattern Phase — The Meridian Files consortium card, ×1.25 ratchet note / The Reckoning — Commission Aletheia card, passive +0.20/day note, hysteresis per 03 §6.1). **Source breakdown**: today's gains itemized — Heat conversion (0.004 %/day/pt, 03 SIM-T17), journalism drip by region, event gains, op failures; reductions — Disinformation, Doctrines; net line with the −0.5/day floor noted (canon §6). **Consortium dossier**: The Meridian Files status (formed/not; formation day), Commission Aletheia status, **stolen-election history count** (07 POL-T19), Exposure-drip top-5 contributing regions with OPEN REGION chevrons.

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Source line | if regional: close → S-07 on region | exact formula slice | Enter |
| Drip region row | → S-07 | contribution/day | Enter |
| Phase card | none | threshold reminder ("Pattern at 40 — permanent") | — |

### 7.3 Data tab — the four graphs

List of four rows with chevrons (reference pattern); each opens a full-screen graph (GraphExpand) with legend chips (tap chip = toggle series), axis labels, and a live right edge (sim keeps running, §1.4).

| Graph | Series | Axes |
|---|---|---|
| **World Graph** | WSI · world avg Stability · world avg Economy | X: calendar (month/year ticks: Veld, Corun, Maris, Avel, Junos, Serot, Helion, Aster, Ombre, Novem, Frost, Ender) · Y: 0–100 |
| **Exposure Graph** | Exposure % line over phase-shaded bands (0–39 / 40–79 / 80–100); event pips on exposé spikes; toggleable stacked-area underlay of daily gain by source (Heat / drip / events / op failures) | X: calendar · Y: 0–100% |
| **Influence Graph** | stacked band of the 24 regions by derived state (canon §3.2 colors) + overlay lines: world avg Influence, world avg Resistance | X: calendar · Y: regions 0–24 / overlay 0–100 |
| **Spread Summary** | not a time series: continent-grouped table — per continent: regions by state, best/worst 7-day ΔInfluence (top 3 each), route-flow arrows into/out of the continent, chokepoint status | — |

TUNING: **UI-T08 — Data graphs**
| Constant | Value |
|---|---|
| Sampling | 1 sample per series per game day (tick step 13) |
| History retention | full run (int arrays; ≈1,400 days typical, canon §6) |
| Display decimation | > 720 points → largest-triangle-three-buckets to 720 |
| Event pips on Exposure Graph | any single-day gain ≥ 2.0 |
| Legend chips | max 6 per graph; series color = its canon meaning color where one exists |
| Spread Summary Δ window | 7 days |

> New Canon: the four graph definitions, sampling/decimation rules, and the ≥2.0 event-pip threshold.

**States (S-06).** *Empty:* graphs with < 7 samples render the axes plus "The ledger is young." *Loading:* none. *Locked:* Ballots forecast chips show "—" until the Research precision node exists (locked hover card names the node). *Error:* none beyond global.

**Bindings.** WSI, aggregates — `diff` (WSI recomputes monthly, 03 step 10c). Ballots — `diff` (weekly gate). Exposure breakdown — `diff`. Graph buffers — `diff` append.

**Transitions.** Enter: SheetRise+VeilDim. Exit: SheetDrop+VeilLift. Graphs: GraphExpand/GraphCollapse. Tab: TabSlide.

**Mobile-landscape.** Dials shrink to 96 px; source breakdown becomes an accordion; graphs rotate to true full-screen with the legend as a top strip.

---

## 8. S-07 Region panel

**Purpose.** One region, everything about it, instantly (reference: region taps open the panel instantly). Left-docked over the live map; the region stays visible and selected beside it.

**Wireframe.**

```
┌Z0──────────────────────────[X]┐
│ VELGRAD          ZAROVA        │  name · continent
│ ENTRENCHED  ⬡state-media ⬡…    │  state label · tag chips (02)
│ ⛨ Palace Doors    [banner slot]│  bonus badge · LIBERATED/Collapse banner
├Z1 STATS────────────────────────┤
│ Population      41.2M      ↗   │
│ Stability        55  ▄▅▅▄▃▃▄ ↘ │
│ Influence        41  ▂▃▃▄▅▅▆ ↗ │  (bar shows atlas cap/floor hatching)
│ Resistance   est.20–40 [CELL?] │  (06 disclosure; ember pips ○○●)
│ Economy          48  ▄▄▄▄▅▅▅ → │
│ Infrastructure   52  ▅▅▅▅▅▅▅ → │
│ Public Conf.     44  ▅▄▄▄▃▃▃ ↘ │
│ Intel Activity   63  ▅▅▆▆▆▇▇ ↗ │
│ Development     TIER 3         │
│ Regional Events [Dock Strike 12d][…]                        
│ ▸ dI/day +0.21   ▸ dR/day +0.08   (expanders)               
├Z2 REGION METER (atlas slot)────┤
│ COURT LEDGER ▮▮▮▮▮▮▯▯▯▯ 62     │  (Velgrad; Mosaic/Boom-Bust/etc. per 02)
├Z3 MODIFIERS────────────────────┤
│ + Hearthright rider · PC +0.06/d · 322d                      
│ − Policy: Emergency Powers Act · 141d                        
├Z4 ELECTION CARD (07)───────────┤
│ THE STUMP · vote in 22d [SNAP] │
│ vessel: ⬡FRE Free Quays All. ★ │
│ [BACK A BLOC ▾]  polls ▂▃▃▅    │
│ Forecast: TOSS-UP (RES-gated)  │
│ swing lines: +12 Levers · +2 … │
├Z5 NOTABLES─────────────────────┤
│ [Premier Davor Volkun          │
│  Strongman·Paranoid]  [⬤][⬤]  │
├Z6 OPS LAUNCHER─────────────────┤
│ OPERATIVES ●●○○  2/4 free      │
│ Infiltrate      10 IP · 12d · Low  · P 78%  [LAUNCH]         
│ Media Blitz      8 IP ·  6d · Low  · P 80%  [LAUNCH]         
│ Counter-Sweep   12 IP · 10d · Med  · P 61%  [LAUNCH]         
│ Election Levers 25 IP · 14d · Med  · P 65%  [LAUNCH]         
│ Financial Inj.  18 IP ·  8d · Low  · P 82%  [LAUNCH]         
│ Leverage Doss.  35 IP · 20d · High · —  no valid target      
│ Disinformation  20 IP · 10d · Med  · P 64%  [LAUNCH]         
│ Extraction      12 IP ·  5d · High · —  no burned asset      
└────────────────────────────────┘
```

*(IP/duration figures in Z6 are the base values of 04 ECO-T09 and 03 SIM-T20; those tables own the columns — the panel renders whatever they publish, post-Doctrine modifiers.)*

**Zone rules.**

- **Z0**: tag chips are hexagonal, hover = effect text (02 §2); bonus badge hover = full bonus card; banner slot renders LIBERATED ("the organization's era here is a museum exhibit", 06) or Collapse crack motif. The state label carries a small **ledger icon** on states this region has already cashed (04 ECO-T02 — first-transition IP awards are once per region per state); hover itemizes the spent awards; cadence `event`.
- **Z1**: all ten canon region stats (canon §3.2), each 0–100 stat with value + 7-day sparkline + trend arrow; Population shows absolute + trend arrow only; Development is a tier chip; Regional Events render as chips with remaining days (02/08). The Influence bar draws atlas hatch zones (caps/floors, e.g., the Influence-40 floor hatch, "Build the roads" cap). The Resistance row obeys the 06 disclosure ladder: Hidden → "no confirmed network"; Suspected → band + tier badge with "?"; Revealed → exact value + trend; ember pips beneath when unlocked (06 §6). The dI/day expander itemizes growth/spread/erosion (03 §4.1) including the italic-red "unattributed friction" row (06); dR/day likewise (03 §4.2). The Intelligence Activity row shows the teal `#2e8f9e` **counter-intel icon** whenever A ≥ 60 (03 §4.5); hover: the throttle it signals ("hostile counter-intelligence — Influence growth damped, op success penalized"); threshold checked at cadence `diff`.
- **Z2**: one slot for the region's atlas meter where one exists (Court Ledger bar, Mosaic meter, Boom-Bust dial, Corridor Load counter, Standing, carnival countdown — definitions in `02`).
- **Z3**: region-scoped modifier list — source, value, remaining days (03 §3.4; election riders and policies itemized per 07).
- **Z4**: the election card exactly per 07 §2.2/§3: state name (Docket / The Stump / The Count / The Settling), "Next vote: <date>" or countdown, SNAP stamp, suspended row where applicable, vessel chip highlighted gold, BACK A BLOC dropdown (the four eligible non-hostile parties), poll sparkline with MoE on hover, projected turnout, itemized swing lines with sources and expiry, Research-gated Forecast strip. Autocracies swap in the succession/congress card (window state, faction rows, Install button when Court Ledger ≥ 60 — 07 §8).
- **Z5**: up to 3 Notable cards (atlas roster) + any global celebrity Notables present: portrait glyph, title + name, role; leaders carry 2 trait chips (07 POL-T16). Display states: **Hostile** (crimson corner stamp), **Neutral** (no stamp), **Compromised** (gold stamp, 07 §7.3), **Neutralized** (gray, struck name, post-Leverage Dossier). Tap a Hostile Notable = shortcut that stages Leverage Dossier in Z6 with this Notable as target.
- **Z6**: header = Operative pips + "N/M free" (canon §3.3). Eight rows, always all eight visible; each row shows IP cost, duration, risk band, projected P for THIS region (hover = breakdown), LAUNCH. Disabled rows state the reason inline (§6.3 strings). Contextual toggles appear per 02/07: Velgrad Succession Window faction toggle (Garrison/Chancery/Vault), Drazna staging toggle for Drazna-adjacent targets.

**Interactive elements.**

| Element | Tap | Long-press / hover | Keyboard |
|---|---|---|---|
| X / map tap outside | PanelRetract (selection kept) | — | Esc |
| Tag chip / bonus badge | none | effect text | focus + hover card |
| Stat row | toggle its expander (where one exists) | formula slice | Enter |
| Regional Event chip | open its archived popup (read-only) | remaining days, effects | Enter |
| Modifier row | none | full source string | — |
| BACK A BLOC ▾ | pick party (once per election, 07 §3.1) | party stances | Enter |
| Notable card | Hostile: stage Dossier; else none | dossier card: role, traits, disposition | Enter |
| LAUNCH | confirm-in-place (button arms → second tap fires; IP debit, Operative occupied) | P breakdown | Enter twice |
| Faction/staging toggle | set launch parameter | rule text | Enter |

> New Canon: Notable display states (Hostile / Neutral / Compromised / Neutralized) and the Hostile-Notable → Leverage Dossier staging shortcut; the two-tap arm-then-fire LAUNCH pattern.

**Sparklines and trends.**

TUNING: **UI-T09 — Sparklines and trends**
| Constant | Value |
|---|---|
| Sparkline window | 7 days, 1 sample/day |
| Trend arrow ↗ / ↘ | Δ7d ≥ +1.0 / ≤ −1.0 (0–100 stats) |
| Trend arrow → | otherwise |
| Population trend | ↗/↘ at ±0.5% over 30 days |
| Sparkline render | 56×16 px, no axes, current-day dot |

> New Canon: the sparkline/trend table.

**States.** *Empty:* Untouched region → Z3–Z6 collapse to "No standing here."; Z6 still offers Infiltrate (the door in — 03: Infiltrate seeds Influence on Untouched). *Loading:* none. *Locked:* Forecast strip pre-Research; Resistance number pre-Revealed; Z2 hidden until its atlas reveal condition (e.g., Court Ledger at Influence ≥ 25). *Error:* launch validation failure re-renders the true state (no dead clicks).

**Bindings.** All stats, sparklines, expanders — `diff`. Election card — `diff` (+ poll rows at weekly gates). Ops rows — `event` + `diff`. Static identity (name, tags, format) — `static`.

**Transitions.** Enter: PanelDock (+ MapFocus when opened from a list or button). Exit: PanelRetract. From popups' [OPEN REGION]: StampLand-out then PanelDock.

**Mobile-landscape.** Width per UI-T01; zones Z4–Z6 start collapsed to headers (tap to expand); sparklines 48×14; the map remains pannable beside the panel.

---

## 9. S-08 News archive

**Purpose.** Expand the ticker: the run's full press record, filterable by category. Headlines, categories, tiers, and retention rules are written by `09` (wording, templates, item model, ticker playlist); this screen owns geometry and navigation only.

**Wireframe.**

```
┌──────────────────────────────────────────────────────────[X]──┐
│  THE ORBIS WIRE                                                │ Z0 masthead
│  [ALL][category chips per 09 vocabulary…]                      │ Z1 filter chips
│ ── 12 Serot 2041 ───────────────────────────────────────────── │
│  ▸ "Recount petitions cite impossible arithmetic…"  OSTRENIA › │ Z2 day-grouped rows
│  ▸ "Civic Pulse: Free Quays Alliance 34% (±4)"      SOLMARA  › │
│ ── 11 Serot 2041 ───────────────────────────────────────────── │
│  ▸ …                                                           │
└────────────────────────────────────────────────────────────────┘
```

**Interactive elements.**

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Filter chip | filter list (single-select) | category definition | ←→ |
| Headline row | expand detail: full body (09), source chip, [OPEN REGION] where regional, linked popup replay where one exists | — | ↑↓ + Enter |
| [OPEN REGION] | close → S-07 (MapFocus) | — | Enter |
| X | TickerFurl back to S-04 | — | Esc / `N` |

Archive content rules are 09's (append-only, retractions render as strikethrough, item `read` flags, category vocabulary — `09` §1.1); this table owns only the rendering constants.

TUNING: **UI-T10 — News archive rendering**
| Constant | Value |
|---|---|
| List rendering | virtualized, 60 rows per page window (full append-only history per 09 §1.1 remains scrollable) |
| Filter chips | ALL + one chip per 09 category (single-select) |
| Day group header | canon calendar date |
| New-since-last-visit marker | thin gold rule above the oldest row with `read = false` (09 item model) |
| Row detail | headline + outlet byline + exact sim value line, per 09 §3.3/§3.7 |

> New Canon: "THE ORBIS WIRE" masthead label (display string of this screen; 09 owns all headline wording); the virtualized 60-row window; the gold unseen-rule bound to 09's `read` flag.

**States.** *Empty:* pre-first-headline → masthead + "Quiet morning. It will not last." *Loading:* none. *Locked:* none. *Error:* none beyond global.

**Bindings.** Headline list (09 archive, append-only) — `event`. Category chips (09 vocabulary) — `static`. Retracted items — strikethrough render per 09 §8.4.

**Transitions.** Enter: TickerUnfurl. Exit: TickerFurl.

**Mobile-landscape.** Filter chips scroll horizontally; rows two-line clamp with fade.

---

## 10. S-09 Event popups

**Purpose.** The game speaks: information, dilemmas, and election nights. Three variants on one skeleton — dark translucent card, paper-grain, ink stamps (canon §5.7). Queue policy per §1.6; pause semantics per §1.4; vertical overflow per §0.5 (max height = viewport − 2×`sp-5`; stamp row and footer buttons pinned, body scrolls — binding on the report variants and on The Morning Brief, 14 §7).

### 10.1 Info popup

```
┌──────────────────────────────[X]┐
│ ▣ [family stamps]  ICON          │
│ DOCK STRIKE PARALYZES OSTRENIA   │  headline, display serif
│ Two sentences, maybe three. The  │
│ numbers are already applied.     │
│ −  Stability −6 (Ostrenia)       │  effect lines (07 §6 +/− convention)
│ −  Economy −4 (Ostrenia)         │
│ [ACKNOWLEDGE]      [OPEN REGION] │  OPEN REGION only when regional
└──────────────────────────────────┘
```

Behavior: sim keeps running; X / Esc / ACKNOWLEDGE dismiss (PopupFade); effects are already applied on arrival — the popup never applies anything (07 §6 rule generalized). Second-beat events wear the "consequence" stamp (08 §2.3). Effect lines follow the 07 §6 convention verbatim: `+` favorable in `#3fae6a`, `−` unfavorable in `#c23b33`, exact numbers and durations in parentheses, canonical ordering.

> New Canon: the 07 +/− effect-line convention is generalized to ALL popups (events, op resolutions, phase thresholds), not just election reports.

### 10.2 Choice popup

```
┌──────────────────────────────────┐
│ ▣ [stamps]  THE CLOCK WAITS      │  or "resolves in Nd — Option A" (§1.4)
│ A QUIET PROPOSAL                 │
│ Body ≤3 sentences (08 template). │
│ ┌A─────────────────────────────┐ │
│ │ Decline politely.   FREE     │ │  Option A: always 0 IP, 0 Operatives (PE-T02)
│ ├B─────────────────────────────┤ │
│ │ Fund it quietly.   −25 IP    │ │  costs visible; Hidden lines never render (08)
│ ├C─────────────────────────────┤ │
│ │ Send an Operative.  1 OP·12d │ │  disabled + reason if pool empty
│ └──────────────────────────────┘ │
│         (tap outside = set aside)│
└──────────────────────────────────┘
```

Behavior: auto-pauses on present (§1.4); 2–3 stacked option cards (08; storyline beat-2 popups may show 4, `08-events-world-storylines.md`); Option A first and free; unaffordable/unstaffable options disabled with reason. No X: resolve, or tap-outside/Esc = DossierTuck to a right-edge tab (max 3 pending, PE-T02; 4th arrival force-resolves oldest to A upstream). Keyboard: `1/2/3(/4)` focus, Enter confirms (§1.5).

### 10.3 Election report (and succession/congress variants)

Layout is `07-politics-elections.md` §6, consumed unchanged: stamp row ▣ ELECTION REPORT + date → region + government type + format tag → results table (party, family chip, %, seats/pledges/colleges; vessel arrow; BALLOT-P round-two pair) → turnout line (+SNAP) → outcome line → effects block in the +/− convention → footer `[ACKNOWLEDGE]` `[OPEN REGION]`. Stolen wins carry the discreet "margin of record" watermark (07 §4, player-only). Succession/Congress reports swap the stamp and use faction rows (07 §8). Reports are exempt from the daily event cap but queue P2 (§1.6). Sim keeps running unless "Pause for the Count" is on (§1.4).

**States (all variants).** *Empty:* n/a. *Loading:* n/a. *Locked:* disabled option cards (reason inline). *Error:* an option's cost invalidated between present and tap (sim ran on) → card re-renders disabled with reason; no partial spends.

**Bindings.** Content — `event` (immutable snapshot at fire time; archived copies replayable from S-08 and Regional Event chips). Countdown header — `diff`. Option affordability — `event` + `diff`.

**Transitions.** Enter: StampLand. Exit: PopupFade (info), DossierTuck/DossierPull (choice), StampLand-out (reports). [OPEN REGION]: → PanelDock + MapFocus.

**Mobile-landscape.** Widths per UI-T01; option cards min 44 px tall; dossier tabs 40×88 on the right edge above the WORLD button. At viewport heights < 480 px (which includes the 640×360 floor) tabs compress to 40×64 px (UI-T01), and when all 3 are pending they collapse to a single stacked tab with a ×N count badge (tap restores the newest; DossierPull the rest in order). The stack keeps ≥ 8 px clearance from both the WORLD button and the top bar, so it never collides with the queue-dot row, the objectives tray, or the Exposure chip.

---

## 11. S-10 Achievements

**Purpose.** The trophy wall — wax seals in a dossier. Catalog (66 seals, ACH-01…ACH-66; the count and every criterion are owned by `13-meta.md` §1) — this screen owns presentation.

**Wireframe.**

```
┌──────────────────────────────────────────────────────────[X]──┐
│  ACHIEVEMENTS ▸  · RECORDS        EARNED 23/66   [ALL][EARNED][SEALED] │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐                    │
│  │seal│ │seal│ │////│ │▒▒▒▒│ │seal│ │////│   grid, 6-up       │
│  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘                    │
│   name    name  sealed REDACTED name  sealed                   │
│  LEGACY LEDGER   ◈ 16 MARKS   [OPEN THE CATALOG ▾]  (13 §6.4)  │
└────────────────────────────────────────────────────────────────┘
```

- Header toggle `ACHIEVEMENTS ▸ · RECORDS` swaps to S-11 in place (TabSlide) — the two meta screens are siblings behind one surface, keeping both ≤2 interactions from the map via S-12.
- Earned: full-color seal + earn date (canon calendar) + run name on hover. Unearned: embossed outline "sealed" + criteria text. **Hidden** achievements render `▒ REDACTED ▒` until earned (13 flags which).
- Earn moment (in-run): SealPress toast above the bottom HUD; tapping the toast opens this screen focused on the seal.
- **Legacy Ledger footer strip** (consumes 13 §6.4): Marks balance + a catalog drawer. Visible from install, sealed until the first Legacy Marks are earned (hover: "The ledger opens when there is something to spend."). Catalog contents, prices, and the never-power rule are 13's; this strip owns only placement and the drawer gesture.

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Seal | flip card: criteria, earn date, rarity %app-local | name + one-liner | arrows + Enter |
| Filter chips | filter grid | — | ←→ |
| RECORDS toggle | → S-11 | — | `E` |
| Legacy Ledger strip | open/close the catalog drawer (13 §6.4) | Marks balance; sealed-state line pre-first-Marks | Enter |
| X | back (S-04 or S-01, whence it came) | — | Esc |

**States.** *Empty:* fresh install → all sealed, header "EARNED 0/66", Ledger strip sealed. *Loading:* meta store read (InkSettle, first open only). *Locked:* sealed/REDACTED presentation; Ledger strip sealed pre-first-Marks (13 META-T14). *Error:* meta store unreadable → read-only grid from save-embedded flags + storage toast.

**Bindings.** Catalog (`13`) — `static`. Earned flags — `open` (+ `event` for in-run earns). Marks balance / Ledger purchases (13 §6.4) — `open` + `event`.

**Transitions.** Enter: SheetRise+VeilDim (in-run) / TitleDissolve (from S-01). Exit: SheetDrop / TitleDissolve. Toggle: TabSlide.

**Mobile-landscape.** Grid 4-up; flip cards become bottom drawer.

> New Canon: the ACHIEVEMENTS/RECORDS sibling toggle; REDACTED presentation for hidden achievements; the SealPress earn toast.

---

## 12. S-11 Statistics

**Purpose.** The numbers of the tenure — current run beside all-time. List rows with chevrons open full-screen graphs (reference pattern), reusing the S-06 Data graph views scoped to the current run.

**Wireframe.**

```
┌──────────────────────────────────────────────────────────[X]──┐
│  ACHIEVEMENTS · RECORDS ▸              [THIS RUN][ALL TIME]    │
│  TENURE                                                        │
│   Days governed              204        1,912                › │
│  TERRITORY                                                     │
│   Peak regions Controlled      3            9                › │
│   Liberations suffered         0            4                 │
│  OPERATIONS                                                    │
│   Launched / succeeded      18/13        141/96              › │
│   Botches                      1           11                 │
│  BALLOTS                                                       │
│   Elections swung (Levers)     2           17                 │
│   Stolen wins undetected       1            6                 │
│  THE RECKONING                                                 │
│   Peak Exposure             41.2%        97.0%                › │
│   Exposés weathered            4           38                 │
│  LEDGER                                                        │
│   IP earned / spent       312/280    4,102/3,996             › │
│   Windfalls collected         39          402                 │
└────────────────────────────────────────────────────────────────┘
```

Six categories are canonical here: **TENURE, TERRITORY, OPERATIONS, BALLOTS, THE RECKONING, LEDGER**; the row list within each is owned by `13-meta.md` (this doc fixes the categories and the two-column THIS RUN / ALL TIME layout). Chevron rows open the matching graph (GraphExpand): Days→World Graph, Territory→Influence Graph, Reckoning→Exposure Graph, Ledger→an IP-over-time single-line variant of World Graph.

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Column toggle | switch THIS RUN / ALL TIME emphasis | — | ←→ |
| Chevron row | full-screen graph | exact definition of the stat | ↑↓ + Enter |
| ACHIEVEMENTS toggle | → S-10 | — | `Q` |

**States.** *Empty:* no completed runs → ALL TIME column shows "—" with hover "No archive yet." *Loading:* meta store (first open). *Locked:* none. *Error:* as S-10.

**Bindings.** Run counters — `diff`. Lifetime (`13` meta store) — `open`.

**Transitions/mobile.** As S-10; two columns collapse to a swappable single column on mobile.

> New Canon: the six statistics categories and the two-column layout contract for `13`.

---

## 13. S-12 Settings

**Purpose.** Preferences, saves, and the machine room. Opens paused in-run (§1.4). Title variant hides run-specific groups.

**Wireframe.**

```
┌──────────────────────────────────────────────────────────[X]──┐
│  SETTINGS                                                      │
│  SOUND      Master ▮▮▮▮▮▮▯▯ · Music ▮▮▮▮▯▯ · Effects ▮▮▮▮▮▯    │
│             Haptics ⬡                                          │
│  DISPLAY    Map labels [Full|Sparse|Off]                       │
│             Colorblind assist [Off|Patterns|Reinked]           │
│             Reduced motion ⬡ · UI scale [90|100|110%]          │
│  GAMEPLAY   Hold the Room (pause on sheets) ⬡                  │
│             Pause for the Count (election reports) ⬡           │
│             Pause auto-collect (04 §4.5) ⬡ · Edge pan ⬡        │
│             Guidance [Attentive|Measured|Silent] · [RE-ARM TIPS]│
│             Lexicon underlines ⬡                               │
│             Assists: Slow Burn (0.5× speed) ⬡ · Long Fuse ⬡    │
│  THE ARCHIVE  Autosave: Day 200 · 12 Serot 2041   [SAVE NOW]   │
│             Slot I / II / III (name·emblem·date·difficulty)    │
│             [EXPORT DOSSIER (JSON)] [IMPORT] · Cipher: A7QK-…  │
│             [ABANDON RUN]                                      │
│  META       Achievements › · Statistics › · Lexicon › · Credits ›│
└────────────────────────────────────────────────────────────────┘
```

**Save system.**

TUNING: **UI-T11 — Save system**
| Constant | Value |
|---|---|
| Autosave slots | 1, rolling; cadence per 03 SIM-T01 (every 30 days + on pause + on sheet close) |
| Manual slots | 3 (I / II / III) |
| Slot label | org name + emblem sigil + date + Day N + difficulty badge (04 §7) |
| Export | full save JSON, "Dossier Export", filename `veil-<orgname>-d<day>.json` |
| Import validation | schema check (15 owns schema); failures name the field |
| ABANDON RUN | type-to-confirm (org name) → ends run as defeat-by-resignation in `13` records → S-01 |

> New Canon: 1 autosave + 3 manual slots, the Dossier Export name/filename, and the type-to-confirm ABANDON RUN (recorded as resignation).

**Other rows.** Colorblind assist is a three-state control — off / **Patterns** (overlay geometry on map states: stripes for Contested, dots for Defiant — pattern art owned by `11` AXS-T02) / **Reinked** (full palette swap, patterns auto-enabled — 11 §6.2 AXS-T03); the canon §5.6 palette stays the default, and Patterns never swaps it (consumes 11 §6.2). **Haptics** toggle (SOUND group) = master switch for the Vibration-API haptics, default ON where supported (consumes 11 §7). **Guidance** `[Attentive|Measured|Silent]` selector and the **[RE-ARM TIPS]** action (resets consumed once-tips for this run) — consumes 14 §6 (TUT-T08) and 14 §3.1. **Lexicon underlines** toggle (default ON pre-`ftueComplete`, OFF after) and the META **Lexicon ›** row routing to S-14 — consumes 14 §5 (TUT-T07). **Assists** row: Slow Burn (adds a 0.5× speed, 2000 ms/tick) and Long Fuse — consumes 13 §4.2 (META-T07; achievement-affecting assists show the quill glyph on the HUD date chip, owned there). Cipher = the run seed as a shareable string (03 §2.3). Meta rows route to S-10/S-11/S-14 (the §1.2 two-tap paths).

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| Sliders | drag | value | ←→ |
| Toggles | flip | exact rule text | Enter |
| Guidance / Colorblind selectors | pick state | mode rule text (14 §6 / 11 §6.2) | ←→ |
| RE-ARM TIPS | re-arm consumed once-tips (14 §3.1) | — | Enter |
| Lexicon › | → S-14 (14 §5) | — | Enter |
| SAVE NOW / slot | save / load-or-overwrite dialog | slot summary | Enter |
| EXPORT / IMPORT | file download / picker | — | Enter |
| ABANDON RUN | confirm flow | — | Enter |
| Cipher | tap = copy to clipboard, toast "Copied." | "Share the seed, not the save." | Enter |

**States.** *Empty:* empty slots read "UNUSED LEAF". *Loading:* import parse (InkSettle on the row). *Locked:* run-specific groups hidden at title. *Error:* storage/import errors per §0.6, inline on the failing row.

**Bindings.** Preferences — `open`, persisted immediately on change. Slots — `open` + `event`. Autosave line — `event`.

**Transitions.** Enter: SheetRise+VeilDim (auto-pause). Exit: SheetDrop (restores speed).

**Mobile-landscape.** Groups become an accordion; sliders get ± steppers.

---

## 14. S-13 End-of-game report

**Purpose.** The verdict, the ledger, the legacy (canon §5.5: win/lose cinematic + full run stats + IP-to-legacy conversion). Three pages, forward-only then free navigation.

**Wireframe (page flow).**

```
PAGE 1 — VERDICT                    PAGE 2 — THE LEDGER              PAGE 3 — LEGACY
┌────────────────────────┐          ┌────────────────────────┐       ┌────────────────────────┐
│  (cinematic vignette,  │          │ run stats, S-11 layout │       │  IP earned    1,412    │
│   owned by 11/12)      │          │ THIS RUN column only + │       │  Legacy Marks   +16    │
│                        │          │ final map thumbnail +  │       │  [SEALED→UNSEALED:     │
│   ▣ SILENT HEGEMONY    │          │ Exposure Graph inset + │       │   THE COMBINE] (if won)│
│   achieved 20 Veld 2044│          │ liberations, stolen    │       │  [NEW GAME][TITLE]     │
│   [CONTINUE ▸]         │          │ wins, days at 4× …     │       │  [EXPORT DOSSIER]      │
└────────────────────────┘          └────────────────────────┘       └────────────────────────┘
```

Verdict stamps (SealPress): **SILENT HEGEMONY** / **MANDATE OF SILENCE** / archetype variants (13) for victory; **THE RECKONING COMPLETES** / **ERADICATION** / **WORLD COLLAPSE** for defeat (canon §5.4); **RESIGNATION** for abandoned runs. Defeat vignettes name the instrument (Commission Aletheia for Exposure 100).

**Legacy conversion.** Trigger: report page 3 renders (run already terminated and recorded). Effect: per the table, credited to the `13` meta store once. UI surface: page 3 lines + unlock stamp animation for the next Archetype in the chain (canon §5.2). Interactions: meta/replayability (`13` consumes Legacy Marks for its legacy systems), Archetype unlock chain (canon §5.2 — the unlock is win-based, not Marks-based; Marks are the meta currency on top), statistics (`13` lifetime table absorbs the run).

TUNING: **UI-T12 — Legacy conversion**
| Outcome | Legacy Marks |
|---|---|
| Victory | `floor(totalIPEarned / 100)` + difficulty bonus: Casual +0 · Standard +2 · Brutal +4 · Mythic +6 |
| Defeat | `floor(totalIPEarned / 200)` |
| Resignation | 0 |
| Minimum on victory | 4 |

> New Canon: **Legacy Marks** — the meta-progression currency produced by the IP-to-legacy conversion — and the conversion table above (`13-meta.md` consumes; spending lives there). Also the RESIGNATION verdict stamp.

**Interactive elements.**

| Element | Tap | Hover | Keyboard |
|---|---|---|---|
| CONTINUE ▸ / page dots | advance / jump (after first full pass) | — | Enter / ←→ |
| Graph inset | expand (GraphExpand, read-only) | — | Enter |
| Final map thumbnail | expand full map, final day, read-only pan/zoom | — | Enter |
| EXPORT DOSSIER | final-state JSON download | — | Enter |
| NEW GAME | → S-02 | — | Enter |
| TITLE | → S-01 | — | Esc |

**States.** *Empty:* n/a. *Loading:* n/a (state already in memory). *Locked:* archetype unlock stamp only when the chain condition is met. *Error:* meta-store write failure → Marks shown with "unrecorded" warning + retry; export always available.

**Bindings.** Everything — frozen `open` snapshot of the terminal state; meta writes — `event`, exactly once.

**Transitions.** Enter: ReportIris (from S-04; hard-stops the sim first). Exit: TitleDissolve.

**Mobile-landscape.** Pages swipe; ledger becomes a single scrolling column.

---

## 15. Consolidation and handoffs

- **Numeric authority here:** the twelve `TUNING:` tables UI-T01 (layout metrics, §0.5), UI-T02 (popup queue, §1.6), UI-T03 (Registrar, §3), UI-T04 (emblem matrix, §3), UI-T05 (start advisory, §4), UI-T06 (HUD refresh, §5), UI-T07 (map interaction, §5), UI-T08 (data graphs, §7.3), UI-T09 (sparklines/trends, §8), UI-T10 (news archive, §9), UI-T11 (save system, §13), UI-T12 (Legacy conversion, §14) — consolidate verbatim into `16-balancing.md`.
- **To `11-ui-components-animation.md`:** every Transition Name Registry entry needs timing/curve; long-press threshold; ticker crawl behavior; colorblind overlay pattern art; reduced-motion variants; InkSettle, SealPress, FieldRefuse; L3 popup scroll-affordance styling (edge fades, scrollbar art — §0.5 overflow rule).
- **To `09-news-feed.md`:** ticker/archive wording, playlist rotation, item model, categories, and retention are 09's; this doc fixes only the S-08 geometry, the masthead label "THE ORBIS WIRE", and the empty-state line.
- **To `13-meta.md`:** achievement catalog + hidden flags; statistics row lists under the six categories; Legacy Marks spending; RESIGNATION record type; archetype-select unlock flags.
- **To `14-tutorial.md`:** The Secretary's S-03 bubble script; onboarding pins on the objectives tray and first Windfall.
- **To `15-architecture.md`:** screen IDs S-01…S-14, layer model L0–L4, diff-event subscription lists per binding table.
- **Consumed unchanged (no restatement):** 07 §6 report layout and +/− convention; 04 §4.3 Windfall hit geometry and pointer-down rule; PE-T02 choice rules; SIM-T01 autosave cadence; 06 disclosure ladder; 03 §7.2 op-abort rule (day-1 window, 50% refund); 04 §4.4/ECO-T05 saturation coin-stack semantics; 04 ECO-T02 cashed-ledger icon; 03 §4.5 counter-intel icon threshold; 04 §6.4 income-last-30-d line; 14 §5 Lexicon registrations (S-14, key `L`, the two S-12 Lexicon rows); 14 §6 Guidance matrix + RE-ARM TIPS; 14 §7 Morning Brief; 11 §6.2 two-level Colorblind assist; 11 §7 Haptics toggle; 13 §4.2 assist toggles; 13 §6/§7 Weekly Cipher entry, Cipher paste field, DIRECTIVES row, and Legacy Ledger strip.
