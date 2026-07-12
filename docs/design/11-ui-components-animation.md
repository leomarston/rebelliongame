# VEIL — 11 UI Components & Motion

> **Owns (per canon §7):** the component library, design tokens, tooltips, popup presentation, every transition timing and curve, map FX, haptics, and in-app notifications. Every transition **named** in `10-ui-screens.md` §0.4 gets its duration, curve, and reduced-motion variant here. Nothing in this document changes what a screen *contains* — only how it looks, moves, and sounds when touched.
> **Consumes:** canon §5.6 map color language (exact hexes, 800 ms ease rule, pulse reservation), §5.7 Dossier noir art direction; `10-ui-screens.md` (screen registry S-01…S-13, layer model L0–L4, UI-T01 layout metrics, UI-T02 queue policy, UI-T06 HUD thresholds, Transition Name Registry, locked/loading/error conventions); `04-influence-economy.md` §1.1/§4.3–4.5 (flyups, Windfall hit geometry, 250 ms collapse, `coin` cue — canonical ID `stg.map.windfall` per `12` §0.1, saturation coin-stack); `09-news-feed.md` NEWS-T07 (ticker constants; the category glyph set is delegated here); `03-simulation.md` §9 (Windfall/Flashpoint timing, escalation clocks, dormancy); `06-resistance.md` (disclosure ladder, telegraph rings, Liberated definition, network filaments); `07-politics-elections.md` §6 (report layout, +/− effect-line convention).
> **Feeds:** `12-audio.md` (the cue-ID → interaction map in §7 — audio owns every cue's content, mix, and priority ducking, plus the §0.1 cue ID grammar; this doc owns *which interaction fires which cue ID*), `15-architecture.md` (token file format, animation layer, FX budget), `16-balancing.md` (every `TUNING:` table here), `10-ui-screens.md` (fulfils its §15 handoff list: registry timings, long-press threshold, ticker crawl details, colorblind pattern art, reduced-motion variants, InkSettle, SealPress, FieldRefuse).

> New Canon: everything in this document that prior canon does not state is hereby New Canon — the full token set and its hex values, the five named easing curves, the duration ladder, the font candidates and role names, the icon grid and chip containers, the ticker category glyph set, the component state recipes (including the Excluded doctrine-node state and Rival pairs), AcquireStamp, the tooltip timings, the Contested blend formula, the gold-rim shader and RimShine, the Flashpoint pulse constants, the Windfall idle breathe, SpreadArc, ChainBreak, the popup inter-presentation gap, the full reduced-motion table, the Reinked colorblind palette, the screen-reader policies, the sound-cue bindings, the haptic patterns, and the FX performance budget. Each section repeats a `> New Canon:` marker at its point of decision.

---

## 0. Conventions

- All px values are CSS px at 1× UI scale on the `10` §0.5 reference viewports (desktop 1440×900, mobile-landscape floor 640×360). UI scale 90/100/110% (S-12) multiplies spacing, radius, and type tokens; it never scales the map canvas.
- Token syntax is `kebab-case`, exported as CSS custom properties (`--surface-1`) and a TypeScript constants module (`15-architecture.md` owns the file layout). Hex values in this document are the single source; no component may hard-code a color.
- Animatable properties are restricted to `transform`, `opacity`, `filter` (blur/saturate on the map layer only), and canvas-side shader uniforms. Nothing animates layout (`width`, `top`, margins). This is a performance rule, not a preference (§5.6).
- State vocabulary for every interactive component: **default / hover / pressed / disabled / locked / cooldown**, plus component-specific states named per section. Hover exists on desktop only; touch substitutes the long-press hover card (`10` §0.3).
- The simulation never touches the DOM (`03` §1.2). Every animation is a *reaction* to an EMIT diff or a named event; no animation may block, delay, or reorder simulation state.

---

## 1. Design tokens

### 1.1 Color

Canon §5.6/§5.7 supplies fourteen anchor hexes. The full set below expands them into surfaces, text, interactive states, and semantics. Anchors are marked ◆ and must never drift; expansion values are New Canon.

TUNING: **TOK-T01 — Core color tokens**
| Token | Hex | Source | Use |
|---|---|---|---|
| `surface-0` | `#0e1013` | new | map void, deepest background, scrim base |
| `surface-1` | `#14161a` ◆ | canon §5.7 | HUD chrome, ticker strip, app background |
| `surface-2` | `#1d2026` ◆ | canon §5.7 | sheets, cards, popup body |
| `surface-3` | `#262a31` | new | raised rows, hover fills, input fields |
| `surface-4` | `#2f343d` | new | pressed fills, active row |
| `paper-0` | `#e8e2d0` ◆ | canon §5.7 | aged-paper panels (News archive, dossier cards) |
| `paper-1` | `#ded6c0` | new | paper shaded zones, alternating rows on paper |
| `paper-2` | `#d2c8ad` | new | paper pressed / stamped areas |
| `text-hi` | `#e8e2d0` | = paper-0 | primary text on dark surfaces |
| `text-mid` | `#a7a294` | new | secondary text on dark surfaces |
| `text-low` | `#8a8f98` | = emblem ink Ash (10 UI-T04) | tertiary, disabled text |
| `ink-hi` | `#1d2026` | = surface-2 | primary text on paper |
| `ink-mid` | `#4a4e56` | new | secondary text on paper |
| `line-1` | `#33383f` | new | hairlines, axis lines, dividers on dark |
| `line-paper` | `#c4b998` | new | hairlines on paper |
| `gold` | `#c9a227` ◆ | canon §5.7 | accent, focus, Controlled rim, Windfall |
| `gold-bright` | `#e3bd45` | new | gold hover, bevel highlight |
| `gold-deep` | `#a5851c` | new | gold pressed, gold-on-paper text |
| `gold-wash` | `rgba(201,162,39,0.12)` | new | selection fills, active-tab wash |
| `green` | `#3fae6a` ◆ | canon §5.7 | influence, favorable deltas, success |
| `green-deep` | `#2e7d4f` ◆ | canon §5.6 | owned/positive fills |
| `crimson` | `#c23b33` ◆ | canon §5.7 | resistance, unfavorable deltas, danger fills |
| `crimson-bright` | `#d64541` ◆ | canon §5.6 | Liberated, urgent badges |
| `crimson-text` | `#e0655c` | new | danger text at body sizes on dark (contrast, §6.1) |
| `ember` | `#d68f3c` ◆ | canon §5.6 | warnings, Contested, The Pattern Phase |
| `teal` | `#2e8f9e` ◆ | canon §5.7 | intel/info accents, neutral data series |
| `teal-bright` | `#3fa8b8` | new | teal hover, info-toast icon |
| `focus-ring` | `#c9a227`, 2 px, 2 px offset | 10 §0.3 | `:focus-visible` only |

Map state hexes (`map-untouched #5b6472` … `map-collapse #3a3f47`) are consumed verbatim from canon §5.6 as tokens `map-*`; they are listed with their Reinked counterparts in AXS-T02 (§6.2) and not restated here.

> New Canon: every token above not marked ◆, including the exact expansion hexes.

### 1.2 Elevation, scrim, blur

TUNING: **TOK-T02 — Elevation and blur**
| Token | Value | Use |
|---|---|---|
| `e-0` | none | flush elements (rows, chips at rest) |
| `e-1` | `0 2px 8px rgba(0,0,0,0.35)` | hover-raised cards, tooltips |
| `e-2` | `0 6px 20px rgba(0,0,0,0.45)` | sheets, Region panel, toasts |
| `e-3` | `0 12px 32px rgba(0,0,0,0.55)` | L3 popups, dragged elements |
| `veil-tint` | `surface-1` at 55% alpha | VeilDim overlay color |
| `veil-blur` | 6 px | map blur under L2 sheets |
| `veil-desat` | saturate 0.55, brightness 0.70 | map filter under L2 sheets |
| `scrim-info` | `surface-0` at 45% + blur 3 px | under info popups |
| `scrim-choice` | `surface-0` at 60% + blur 6 px | under choice popups (auto-pause emphasis) |
| `grain` | paper-noise texture, 6% opacity overlay | popups, paper panels (canon §5.7 paper-grain) |

> New Canon: the elevation/scrim/blur values; the two-tier popup scrim (choice heavier than info).

### 1.3 Spacing

TUNING: **TOK-T03 — Spacing scale (px)**
| Token | `sp-0` | `sp-1` | `sp-2` | `sp-3` | `sp-4` | `sp-5` | `sp-6` | `sp-7` | `sp-8` |
|---|---|---|---|---|---|---|---|---|---|
| Value | 0 | 4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 |

Component-internal padding uses `sp-2`/`sp-3`; card padding `sp-4`; sheet gutters `sp-5` desktop, `sp-4` mobile; zone separation `sp-6`. Adjacent interactive targets keep ≥ `sp-2` clear space (§6.3).

### 1.4 Radius

TUNING: **TOK-T04 — Radius scale (px)**
| Token | Value | Use |
|---|---|---|
| `r-0` | 0 | tables, hairline boxes, stamps |
| `r-1` | 4 | chips, tags, small buttons |
| `r-2` | 8 | cards, rows, tooltips |
| `r-3` | 12 | popups, toasts |
| `r-4` | 16 | sheet top corners (bottom corners square — sheets sit on the HUD) |
| `r-pill` | 999 | counter chips, center pill, speed buttons |
| hex/seal | n/a | hex chips and seal chips are clipped polygons, not radii (§1.6) |

> New Canon: TOK-T03 and TOK-T04 as written.

### 1.5 Type

Two families only. Canon §5.7 names the roles ("Playfair-like" display serif, "Inter-like" geometric sans); the concrete open-licensed candidates below are New Canon. All candidates are SIL OFL licensed.

- **`font-display`** — display serif for headlines, news, verdict stamps. Primary candidate: **Playfair Display**. Alternates (metric-compatible enough for fallback): **Fraunces**, **Cormorant Garamond**.
- **`font-ui`** — geometric sans for all UI text and numerals. Primary candidate: **Inter**. Alternates: **Manrope**, **Space Grotesk**.
- Numerals everywhere (counters, tables, graphs, costs) render in `font-ui` with `font-feature-settings: "tnum"` (tabular figures) so values never jitter horizontally while counting. Cipher strings (`10` S-12) additionally use `letter-spacing: 0.12em`.
- No third family. Small-caps effects use `font-variant-caps: all-small-caps` on `font-ui`, or letter-spaced uppercase where small-caps rendering is unreliable.

TUNING: **TOK-T05 — Type scale**
| Token | Family | Size/line (desktop) | Size/line (mobile) | Weight | Use |
|---|---|---|---|---|---|
| `type-display-xl` | display | 40/48 | 34/40 | 700 | title screen, verdict stamps |
| `type-display-l` | display | 28/34 | 24/30 | 700 | popup headlines, sheet titles |
| `type-display-m` | display | 22/28 | 19/24 | 600 | masthead, tab-content headers |
| `type-headline-s` | display | 18/24 | 16/22 | 600 | news detail, popup subheads |
| `type-ui-l` | ui | 16/24 | 15/22 | 600 | buttons, tab labels, option cards |
| `type-ui-m` | ui | 14/20 | 13/18 | 500 | body, rows, tooltips |
| `type-ui-s` | ui | 12/16 | 12/16 | 500 | chips, axis labels, captions |
| `type-ui-xs` | ui | 11/14 | 11/14 | 600 caps +0.08em | overlines, state labels, stamps |
| `type-num-l` | ui tnum | 20/24 | 18/22 | 700 | HUD counters (IP, Exposure) |
| `type-num-m` | ui tnum | 14/20 | 13/18 | 600 | table numerals, costs, deltas |

> New Canon: the font candidates (Playfair Display / Fraunces / Cormorant Garamond; Inter / Manrope / Space Grotesk), the two-family rule, the tabular-numeral rule, and TOK-T05.

### 1.6 Iconography

Thin-line glyphs in stamped seals and hexagonal chips (canon §5.7). Rules:

TUNING: **TOK-T06 — Icon construction**
| Rule | Value |
|---|---|
| Grid | 24×24 px, 20 px live area, 2 px safety margin |
| Stroke | 1.5 px at 24 px, scaling linearly (2 px at 32, 1 px at 16 floor) |
| Caps / joins | butt caps, miter joins (ink-drafted look; no rounded caps) |
| Fills | none in glyphs; fills belong to chip containers and stamps only |
| Hex chip | hexagon, flat-top, 28 px across flats (24 mobile, UI-T01), 1 px outline `line-1`, fill `surface-3`; glyph optical size 14 px |
| Seal chip | 26 px circle with 24-tooth serrated edge, used for stamps, locks, achievements; glyph optical size 13 px |
| Color | glyphs render `currentColor`; never multicolor |
| Delivery | single SVG sprite, one `<symbol>` per glyph (`15` owns bundling) |

**Ticker category glyph set** (delegated by `09` NEWS-T07 — 10 categories, one 12 px glyph each): Politics **Rostrum** · Elections **Ballot Slot** · Economy **Ingot** · Resistance **Torch** · Investigation **Lens** · Disasters **Fissure** · Technology **Circuit Node** · Culture **Mask** · Sports **Pennant** · Weather **Cloudline**. The same glyphs key the S-08 filter chips.

> New Canon: TOK-T06, the Hex chip and Seal chip container definitions, and the ten ticker category glyph names.

---

## 2. Motion foundation

Defined here so §3–§4 can cite tokens; full choreography in §5.

TUNING: **MOT-T01 — Duration tokens (ms)**
| Token | Value | Use |
|---|---|---|
| `dur-micro` | 80 | fades of tooltips out, hover fills, focus ring |
| `dur-fast` | 120 | press feedback, tooltip in, counter bump |
| `dur-standard` | 240 | tabs, panels, popup arrival/exit, meter fills |
| `dur-emphasis` | 280 | stamps (SealPress, ChainBreak, DossierTuck) |
| `dur-sheet` | 320 | sheet rise, veil dim, ticker unfurl, graph expand |
| `dur-focus` | 400–800 | MapFocus flight (distance-proportional, MOT-T03) |
| `dur-map` | 800 | region color lerp (canon §5.6, fixed) |
| `dur-cinematic` | 900 | ReportIris, title moments |

TUNING: **MOT-T02 — Easing curves**
| Name | cubic-bezier | Character | Default pairing |
|---|---|---|---|
| **Snap** | `(0.20, 0, 0, 1)` | hard start, long decelerate | press feedback, tab underline, flyup flight |
| **Settle** | `(0.33, 0, 0.16, 1)` | even, weighty | sheets, panels, fills, tooltips |
| **Tide** | `(0.45, 0, 0.55, 1)` | symmetric ease-in-out | map lerps (canon "ease-in-out"), camera, iris |
| **Stamp** | `(0.34, 1.30, 0.50, 1)` | single overshoot, no bounce | StampLand, SealPress, AcquireStamp, ChainBreak |
| **Slip** | `(0.40, 0, 1, 1)` | accelerate out | every exit/dismiss (exits are faster than entries) |

Global rules: entries use Settle or Stamp; exits use Slip at the next-shorter duration tier; nothing loops except the three sanctioned loops — Flashpoint pulse, Windfall breathe, InkSettle shimmer (canon §5.6 reserves pulsing for Flashpoints and Windfalls; InkSettle is a loading shimmer on DOM, not a map pulse).

> New Canon: MOT-T01, MOT-T02, the five curve names, and the entries-Settle/exits-Slip rule.

---

## 3. Component library

Every component lists its states and cites its cue IDs (§7). Metrics not restated here come from `10` UI-T01.

### 3.1 Buttons

Four kinds: **Primary** (gold fill: ACQUIRE, CONFIRM FOOTHOLD, armed LAUNCH, CONTINUE), **Secondary** (gold outline: ABORT, EXPORT, BACK A BLOC), **Tab** (sheet tab bar), **Big-nav** (ORG / WORLD).

TUNING: **CMP-T01 — Button states**
| State | Primary | Secondary | Tab | Big-nav |
|---|---|---|---|---|
| default | fill `gold`, text `surface-1`, `r-1` | 1 px `gold` outline, text `text-hi`, transparent | text `text-mid`, `type-ui-l` caps | fill `surface-2`, 1 px `line-1`, label `type-ui-l` caps + badge |
| hover | fill `gold-bright`, 120 ms | fill `gold-wash` | text `text-hi`; split-line long-press hint (10 §1.2) | fill `surface-3`; split-line hint |
| pressed | fill `gold-deep`; scale 0.97, `dur-fast` Snap | fill `gold-wash` at 2×; scale 0.97 | scale 0.97 | scale 0.96, `dur-fast` |
| disabled | fill `surface-3`, text `text-low`; reason renders inline or as hover card — never a silent dead button (10 §6.3) | outline `line-1`, text `text-low` | n/a | n/a |
| locked | embossed recipe: contrast 40%, 1 px inner shadow `surface-0` at 60%, Seal-chip wax glyph top-right; focusable, not activatable (10 §0.6) | same | same | n/a |
| cooldown | conic-gradient wipe of `surface-0` at 45% sweeping clockwise, granularity 1 game day; remaining-days numeral `type-num-m` centered; input ignored, `sfx.ui.deny` on tap | same | n/a | n/a |
| active (tab only) | — | — | text `text-hi` + 2 px `gold` underline; underline **slides** between tabs, `dur-standard` Snap | — |

- **Press feedback (all buttons).** Trigger: pointer-down. Effect: scale 0.97 (0.96 big-nav) over `dur-fast` Snap; release rebound `dur-fast`; cue `sfx.ui.tap` on activation, `sfx.ui.deny` on disabled/locked/cooldown tap. UI surface: everywhere. Interactions: haptics (§7.2 light on activation); audio (`12` owns cue content); accessibility (§6.3 — pressed state also sets `aria-pressed` where stateful).
- **ORG leak flash** (consumes `10` UI-T06 "red flash"). Trigger: `03` §6.3 leak/defection event. Effect: one 600 ms `crimson` wash over the ORG button (opacity 0 → 0.5 → 0, Tide) + badge nudge ±3 px, 2 oscillations — a discrete flash, not a pulse (canon §5.6). UI surface: ORG big-nav button. Interactions: Cohesion (`03` §6.3 is the emitter), news feed (`09` prints the leak headline the same tick), audio (cue `sfx.hud.counter_warn`).

> New Canon: CMP-T01, the cooldown conic-wipe presentation, the embossed-lock recipe values, and the 600 ms ORG leak flash.

### 3.2 Counter chips (IP, Exposure)

Pill chips per UI-T01 (128×40 desktop). Numerals `type-num-l`.

TUNING: **CMP-T02 — Counter chip behavior**
| Behavior | Value |
|---|---|
| Value tween | 300 ms Snap count-up/down on any change; tabular numerals |
| Credit flash (IP) | chip outline `gold` at 100% → 0 over `dur-standard` |
| Debit flash (IP) | chip fill dips to `surface-4` for `dur-fast` |
| Arrival bump | scale 1.0 → 1.12 → 1.0 over `dur-fast` when a CounterFlyup lands |
| IP amber state | at 9,500 (04 §1.1): outline `ember`, tooltip "reserves near capacity" |
| Exposure precision | one decimal ("34.2%") below 99; integers at ≥99 |
| Exposure gain blink | day gain ≥ 1.0 (10 UI-T06): two 200 ms opacity dips to 0.55, then steady — discrete, never sustained |
| Exposure phase underline | none (The Quiet Phase) / `ember` (The Pattern Phase) / `crimson` (The Reckoning), 2 px (10 UI-T06) |
| Exposure numeral color | `text-hi`; `crimson-text` at Exposure ≥ 80 |

- **Counter update.** Trigger: `04` §1.1 credit/debit event (IP) or daily diff (Exposure). Effect: table above. UI surface: bottom HUD chips. Interactions: Windfall economy (`04` — every credit arrives via CounterFlyup §4.5), Exposure phases (`03` §6.1 thresholds 40/80 drive the underline), screen reader (§6.4 announcement policy), audio (cues `sfx.hud.ip_credit`/`sfx.hud.ip_debit`/`sfx.hud.counter_warn`).

> New Canon: CMP-T02 (the 300 ms tween, bump, blink, and ≥80 crimson numeral).

### 3.3 Meter bars (Reach / Grip / Heat, Cohesion, region stats)

One bar component, three profiles.

TUNING: **CMP-T03 — Meter bars**
| Profile | Track | Fill | Size | Fill colors |
|---|---|---|---|---|
| Org footer (Reach / Grip / Heat) | `surface-3`, `r-1` | animates `dur-standard` Settle on diff | 96×8 px + numeral | Reach `green` · Grip `gold` · Heat gradient `ember`→`crimson` mapped to value 0→100 |
| Sheet meter (Cohesion, WSI dial fills, atlas meters) | `surface-3` | `dur-standard` Settle | 160×10 px | `teal`; drops below named thresholds recolor `ember` (Cohesion < 40) / `crimson` (< 20) |
| Region stat row | hairline `line-1` | `dur-standard` | row-width ×4 px | stat-neutral `text-mid`; Influence `green`, Resistance `crimson` |

- **Delta ghost.** Trigger: any bar value change ≥ 1.0 in one diff. Effect: the changed span renders as a brighter ghost segment (gain: fill color at 140% lightness; loss: hatched 45°/3 px) fading over 1,200 ms linear. UI surface: all bar profiles. Interactions: Doctrines (`upgrades/*` purchases move Reach/Grip/Heat — the ghost shows exactly what a node bought), Operations (`03` §7 active ops feed Heat; abort shows the loss ghost), hover itemization (10 §6 — the ghost and the itemized source list must agree).
- **Atlas hatch zones.** Region Influence bars draw cap/floor hatch bands (10 §8 Z1): 45° stripes, 3 px pitch, `text-low` at 30%, static.

> New Canon: CMP-T03, the delta-ghost (1,200 ms), and the hatch-zone geometry.

### 3.4 Doctrine node chip

56 px hex (48 mobile, UI-T01) in the S-05 Doctrines constellation. Prerequisite lines: 1.5 px, `line-1`; lit `gold` at 60% when the prereq is met.

TUNING: **CMP-T04 — Doctrine node states**
| State | Recipe |
|---|---|
| **Locked** | embossed 40% contrast, glyph `text-low`, prereq lines at 20%; Seal-chip wax glyph; hover card names exact missing prereqs (10 §6.4) |
| **Available** (affordable) | outline `gold` 1.5 px, fill `surface-3`, glyph `text-hi`, cost `type-num-m` `text-hi` |
| **Unaffordable** | outline `text-mid` 1 px, fill `surface-3`, cost numeral `crimson-text` |
| **Owned** | ink-filled `surface-4`, glyph `gold`, rim `gold` 2 px (10 §6.4) |
| **Excluded** (rival owned) | 30% desaturation + one 2 px `crimson` diagonal strike across the hex; hover card: "Foreclosed by <rival node>."; focusable, not purchasable |
| **Capstone sealed** | T5 wax-seal overlay until the tree's gate is met (10 §6.4) |

- **Rival pairs.** Trigger: a Doctrine tree declares two nodes as an either/or pair in its `upgrades/*.md` file; purchasing one sets the other Excluded permanently for the run. Effect: the Excluded recipe above; the strike draws over `dur-standard` on the rival's purchase. UI surface: constellation + both hover cards (each names its rival before purchase: "Rival: <node>"). Interactions: IP economy (`04` — Excluded nodes leave their cost permanently unspendable, sharpening build choices), balancing (`16` consolidates which pairs exist per tree), info panel (10 §6.4 trade-off line hosts the rival warning).
- **AcquireStamp** (the purchase animation). Trigger: ACQUIRE tap validates (10 §6.4 re-validation). Effect, timeline: t0 IP debit + CounterFlyup launches from the ACQUIRE button toward the node; t+100 ms hex interior ink-floods radially over `dur-standard` Settle; t+240 ms gold rim stamps in — ring scale 1.2 → 1.0, Stamp curve, `dur-standard`, one 48 px gold flash at 40% fading `dur-standard`; t+360 ms outgoing prereq lines ignite one by one, 120 ms each, 60 ms stagger, and each newly Available node brightens once for `dur-standard` (no loop). Cue `sfx.org.node_purchase` for T1–T3 nodes, `stg.org.doctrine_major` for T4–T5 (`12` AUD-T09/AUD-T08); haptic medium. UI surface: S-05 Doctrines tab. Interactions: IP pipeline (`04` §1.1 debit flyup), Reach/Grip/Heat (footer bars move with delta ghosts the same event), Operative pool (nodes granting `+1` Operative also bump the ORG badge, 10 UI-T06), audio (`12`).

> New Canon: CMP-T04, the Excluded state, Rival pairs, and the AcquireStamp timeline.

### 3.5 Event popup frame

One skeleton, three variants (10 §10): **info**, **choice**, **election/succession/congress report**. Widths per UI-T01. Frame: `surface-2`, `r-3`, `e-3`, `grain` overlay, 1 px `line-1` border; stamp row of Seal chips top-left; headline `type-display-l`; body `type-ui-m`, ≤ 3 lines; effect lines in the `07` §6 +/− convention (`+` `green`, `−` `crimson-text`, numbers and durations in parentheses).

TUNING: **CMP-T05 — Popup frame metrics**
| Element | Value |
|---|---|
| Scrim | info: `scrim-info` · choice: `scrim-choice` · report: `scrim-info` |
| Arrival / exit | StampLand `dur-standard` Stamp / PopupFade or StampLand-out `dur-standard` Slip |
| Option card | min height 64 px (44 floor mobile), `r-2`, fill `surface-3`; hover raise `e-1`; pressed `surface-4`; disabled 40% + inline reason |
| Option select emphasis | chosen card outlines `gold` 2 px for `dur-fast`, others fade to 40%, then resolve (total ≤ 400 ms before effect lines apply) |
| Countdown header swap | "THE CLOCK WAITS" ↔ "resolves in Nd — Option A" crossfade `dur-standard` (10 §1.4) |
| Report table row | 32 px; vessel arrow `gold`; "margin of record" watermark: diagonal, `type-ui-xs`, 8% alpha (07 §4, player-only) |
| Dossier edge tab | 48×96 px (40×88 mobile, UI-T01), newest on top, max 3 (10 UI-T02) |

- **Choice presentation.** Trigger: a choice popup becomes front-most (10 §1.6 queue). Effect: `scrim-choice`, StampLand, auto-pause (10 §1.4), keyboard focus to Option A, cue `sfx.ui.popup_stamp` then silence (one stinger per presentation — 10 §1.6). Tap-outside/Esc → DossierTuck (`dur-emphasis` Settle: the card morphs — translate + scale — into its right-edge tab; cue `sfx.ui.dossier_tuck`). UI surface: L3. Interactions: events (`08` PE-T02 pending cap and auto-resolve countdown render in the header), pause semantics (`10` §1.4 stored-speed restore), audio (`12` ducks the music bed while `scrim-choice` is up).

### 3.6 Toast / notification

VEIL is offline (canon header); "notifications" are exclusively in-app toasts. Anchored above the bottom HUD, `r-3`, `e-2`, `surface-2`, max width 420 px.

TUNING: **CMP-T06 — Toasts**
| Rule | Value |
|---|---|
| Enter / exit | translateY 16 → 0 + fade, `dur-standard` Settle / fade `dur-fast` Slip |
| Default lifetime | 5,000 ms; error toasts 8,000 ms; storage-error toast sticky with RETRY (10 §0.6) |
| Stack | max 2 visible; older compresses to a single line; further toasts queue |
| Variants | info (glyph `teal-bright`) · warning (`ember`) · error (`crimson-bright`) · SealPress achievement (Seal chip + SealPress animation §5.1; tap opens S-10 focused, 10 §11) |
| Tap | performs the toast's named action (RETRY, open S-10) or dismisses |

- Trigger: system events (autosave failure, Ctrl+S confirm, achievement earn, Cipher copied). Effect: table. UI surface: L4, above bottom HUD, never covering the ORG/WORLD buttons. Interactions: achievements (`13` earn events arrive as SealPress toasts), save system (10 UI-T11 confirms and failures), audio (cues `sfx.ui.toast_in`, `stg.meta.achievement`, `sfx.ui.error_toast`).

### 3.7 Tooltip and hover-card system

Two tiers: **tooltip** (one line: name, key hint) and **hover card** (rich: title, body, delta rows, source footer; max width 320 px, `r-2`, `e-1`, `surface-2` with `grain`).

TUNING: **CMP-T07 — Tooltip timing and behavior**
| Rule | Value |
|---|---|
| Desktop hover delay | 400 ms |
| Warm window | 300 ms — moving to another tooltip target within 300 ms of one being visible shows the next with 0 delay |
| Mobile long-press threshold | 350 ms (this is THE global long-press threshold `10` §0.3 delegates here — it also arms long-press actions like ORG → Doctrines) |
| Long-press cancel slop | 8 px movement cancels |
| Fade in / out | `dur-fast` Snap, scale 0.98 → 1 / `dur-micro` |
| Placement | 12 px offset from anchor; flip-to-fit; never covers its anchor; touch: above the finger |
| Dismiss | pointer leaves anchor, scroll, any tap elsewhere, Esc |
| Delta row format | `+0.21/day Influence (Media Blitz, 6d left)` — sign colored per the +/− convention, `type-num-m` |

- **Rich hover cards.** Trigger: hover delay elapses or long-press threshold met on any element that declares a card (region polygons, chips, bars, ops rows, Notables, Windfalls, Flashpoints). Effect: card renders the element's live itemization; delta rows use exact numbers from the diff, never rounded prose. UI surface: L4, above everything except toasts. Interactions: simulation (`03` itemizations — P breakdowns, Reach/Grip/Heat sources — are the card bodies), Resistance disclosure (`06` — Resistance rows show band or "—" per the ladder; the card must not leak Hidden data), input system (long-press threshold shared with 10 §1.2 fast paths), haptics (light buzz on long-press trigger, §7.2).

> New Canon: CMP-T07 — the 400 ms hover delay, 300 ms warm window, 350 ms long-press threshold, and the delta-row format.

### 3.8 List rows

The workhorse of sheets (Network ledger, Data rows, News archive, Statistics). Height 48 px desktop (44 floor mobile); chevron `›` `text-low` right-aligned; hover `surface-3`; pressed `surface-4`; focus 2 px `gold` inset ring; day-group headers sticky; virtualized lists per `10` UI-T10.

TUNING: **CMP-T08 — List rows**
| Rule | Value |
|---|---|
| Height / padding | 48 px, `sp-4` horizontal |
| Hover / press fill fade | `dur-micro` / instant |
| Chevron nudge on hover | translateX 2 px, `dur-fast` Snap |
| Expander open/close (stat rows, accordions) | height-clip via transform scaleY on inner mask, `dur-standard` Settle / `dur-fast` Slip |
| Sort re-order | rows crossfade in place, `dur-standard`; no fly-around |
| New-row entrance (news, log) | fade + translateY 8 → 0, `dur-standard`, max 3 staggered at 40 ms |

### 3.9 Graph frame

Hosts the four canon graphs (**World Graph, Exposure Graph, Influence Graph, Spread Summary** — canon §5.5, `10` §7.3).

TUNING: **CMP-T09 — Graph frame**
| Element | Value |
|---|---|
| Plot padding | 48 px left, 24 right, 32 top, 40 bottom |
| Axis / gridlines | 1 px `line-1`; 4 horizontal gridlines at 40% alpha; labels `type-ui-s` `text-mid` |
| X ticks | canon month abbreviations: VEL COR MAR AVE JUN SER HEL AST OMB NOV FRO END; year label at each Veld |
| Line style | 2 px, series color; current-day dot 4 px; live right-edge tick (sim runs under graphs, 10 §1.4) |
| Area style | vertical gradient, series color 24% top → 8% bottom |
| Legend chips | 24 px Hex chips, series color, `type-ui-s`; tap toggles series (off = 40% + strike); max 6 (10 UI-T08) |
| Exposure Graph phase bands | 0–39 none · 40–79 `ember` 8% wash · 80–100 `crimson` 10% wash; vertical caps labels "THE PATTERN PHASE" / "THE RECKONING" |
| Event pips | 6 px `gold` diamonds on ≥ 2.0 single-day gains (10 UI-T08) |
| Influence Graph bands | stacked by derived state in canon §5.6 colors; overlay lines `text-hi` (avg Influence) / `crimson` (avg Resistance) |
| Hover / scrub | 1 px `gold` crosshair hairline + value flags per visible series, `type-num-m` |
| Draw-in | on GraphExpand, lines draw left → right over 600 ms Settle, once; areas fade in the last 240 ms |
| Spread Summary | not a time series: continent-grouped table (10 §7.3) using CMP-T08 rows + SpreadArc-styled route-flow arrows (static, §4.6 art) |

- Trigger: GraphExpand from a Data/Statistics row. Effect: table above; buffers per `10` UI-T08 (1 sample/day, LTTB decimation to 720). UI surface: full-screen L2. Interactions: statistics (`13` reuses these views scoped to the run, 10 §12), Exposure phases (`03` §6.1 thresholds paint the bands), news (`09` exposé headlines are the usual authors of pip days), audio (cues `sfx.ui.graph_open`/`sfx.ui.graph_close`).

> New Canon: CMP-T09, the month tick abbreviations, the 600 ms draw-in, and the phase-band washes.

### 3.10 Region label

Map-layer text (canvas-rendered, not DOM). `type-ui-s` small caps, +0.08em tracking, fill `paper-0` at 85%, 1 px `surface-0` halo (4-direction shadow). State sub-label (`ENTRENCHED`, `CONTESTED`…) in `type-ui-xs` appears at zoom ≥ 1.5 or on hover/selection.

TUNING: **CMP-T10 — Region label rules**
| Rule | Value |
|---|---|
| Modes (S-12 "Map labels") | **Full**: all 24 names at zoom ≥ 1.0; below 1.0 only the six continent names + selected region. **Sparse**: selected + hovered + regions with an active Flashpoint or Windfall. **Off**: selected region only, while its panel is open |
| Collision | labels never overlap; priority selected > Flashpoint-bearing > higher Population; losers hide at that zoom |
| Fade | mode/zoom visibility changes fade `dur-standard`; labels never slide |
| Continent labels | `type-display-m` at 40% alpha, letterspaced, behind region labels |

- Trigger: zoom/selection/diff changes. Effect: table. UI surface: L0 map. Interactions: Flashpoints/Windfalls (`03` §9 markers force their region's label visible in Sparse), settings (`10` S-12 Map labels row), accessibility (labels are mirrored in the off-screen region list, §6.4).

> New Canon: CMP-T10 — the three label modes' exact rules and collision priority.

### 3.11 Ticker

Constants live in `09` NEWS-T07 (scroll 90/105/120 px/s, hover pause with 400 ms ease-out resume, ◆ separators, 300 ms light sweep). This doc owns the delegated pieces:

- **Category glyphs**: the ten named glyphs of §1.6, 12 px, `text-mid`, tinted `gold` on lead stories.
- **Light sweep recipe**: a 60 px band of white at 8% alpha, inclined 20°, translating across the new item once over 300 ms, Snap — never repeating (canon §5.6; `09` §7).
- **Resume ease**: the 400 ms resume uses Settle.
- **Unread badge**: left end-cap pill, `type-ui-xs`, fill `surface-3`, numeral `gold`; "99+" cap per NEWS-T07.
- **Reduced-motion mode** (this doc's addition, §5.5): the crawl is replaced by **page-flip** — each headline renders statically for 5,000 ms, then crossfades to the next over 160 ms; T0 items jump the flip queue immediately. Trigger: reduced-motion active. Effect: as stated; scroll-speed constants idle. UI surface: top HUD strip. Interactions: news queue (`09` NEWS-T02 playlist order preserved), accessibility (§6.4 — the flip cadence is also the screen-reader-friendly presentation), speed controls (flip dwell does not change with game speed; influx guarantees are `09`'s).

> New Canon: the light-sweep recipe values, Settle on ticker resume, and the page-flip reduced-motion mode (5,000 ms dwell / 160 ms crossfade).

---

## 4. Map FX

All map FX run on the PixiJS canvas (L0). Colors come from the `map-*` tokens; Reinked palette (§6.2) substitutes uniformly.

### 4.1 Region color lerp

- **Trigger:** a region's derived state or Contested blend weight changes at the daily diff.
- **Effect:** the region's fill lerps from its current rendered color to the target over **800 ms Tide** (canon §5.6 "800ms ease-in-out"). Interpolation is done in **OKLCH** space (perceptually even; no gray dip between green and amber). One lerp per region; a retarget mid-flight starts from the current interpolated value. Batch rule: when > 6 regions change in one tick, starts stagger 40 ms apiece, capped at 240 ms total spread.
- **UI surface:** L0 region polygons.
- **Interactions:** simulation (`03` EMIT step 13 provides the day's states), Contested blend (§4.2 output feeds this lerp), Collapse overlay (§4.7 runs its crack fade in parallel with this lerp), reduced motion (§5.5 swaps to a 200 ms crossfade).

TUNING: **FX-T01 — Region color lerp**
| Constant | Value |
|---|---|
| Duration / curve | 800 ms / Tide (canon-fixed) |
| Color space | OKLCH |
| Batch stagger | 40 ms per region when > 6 change, cap 240 ms |
| Retarget | from current interpolated value, full 800 ms restart |

> New Canon: OKLCH interpolation and the batch-stagger rule (the 800 ms/ease itself is canon).

### 4.2 Contested amber blending function

Canon §5.6: "Contested blends toward amber `#d68f3c`". The exact function:

```
w      = 0.35 + 0.50 × clamp((min(Influence, Resistance) − 25) / 50, 0, 1)
color  = mixOKLCH( influenceLadderColor(Influence), map-contested #d68f3c, w )
```

`influenceLadderColor` is the region's green-band color from its Influence value alone (Foothold/Entrenched/Dominated hexes, canon §5.6). At the Contested threshold (both stats 25) the region is 35% amber; at both ≥ 75 it saturates at 85% amber — always visibly amber, never pure, so the underlying green band stays legible.

- **Trigger:** daily diff while the region satisfies Contested (Influence ≥ 25 AND Resistance ≥ 25, canon §3.2).
- **Effect:** the formula above; output feeds the §4.1 lerp.
- **UI surface:** L0 fill.
- **Interactions:** Resistance disclosure (`06` — the map may blend on true Resistance even when the panel shows a band; canon colors are world-truth, and the amber shift is itself the player's tell), Flashpoints (`03` §9.2 — Contested regions usually carry one; the amber field plus red pulse is the designed "trouble here" composite), colorblind assist (§6.2 stripes overlay exactly when `w > 0`).

TUNING: **FX-T02 — Contested blend**
| Constant | Value |
|---|---|
| Base weight at threshold | 0.35 |
| Weight span | +0.50 over `min(Inf,Res)` 25 → 75 |
| Ceiling | 0.85 |
| Mix space | OKLCH |

> New Canon: the Contested blend formula and constants.

### 4.3 Controlled gold-rim shader

- **Trigger:** region enters **Controlled** (Influence ≥ 90 AND Resistance < 10, canon §3.2).
- **Effect:** a signed-distance-field pass over the region polygon renders, at rest: a solid `gold` rim in the 0–2.5 px band from the edge; an outer glow 2.5–8 px falling from 25% alpha to 0 (exponential falloff); a 1 px `gold-bright` inner bevel at 30% alpha. On the promotion moment only, **RimShine** plays: a 60 px highlight band inclined 35° sweeps once along the polygon's bounding box over 700 ms Settle, brightening the rim to `gold-bright` as it passes. No looping animation — the rim is static at rest (canon §5.6 pulse reservation).
- **UI surface:** L0, above the fill, below markers.
- **Interactions:** victory tracking (`03` step 12d — the rim is the visible Silent Hegemony/Mandate of Silence ledger on the map), Windfall economy (`04` — promotion to Controlled is a milestone spawn; the RimShine and the bubble appear together), audio (cue `stg.region.controlled`, once), demotion (losing Controlled removes rim via a 240 ms fade, no reverse sweep).

TUNING: **FX-T03 — Controlled rim**
| Constant | Value |
|---|---|
| Rim band / glow band | 0–2.5 px solid / 2.5–8 px, 25% → 0 |
| Inner bevel | 1 px `gold-bright` at 30% |
| RimShine | 60 px band, 35°, 700 ms Settle, once |
| Rim removal fade | 240 ms |

> New Canon: FX-T03 and the RimShine name.

### 4.4 Flashpoint pulse

- **Trigger:** Flashpoint marker active (`03` §9.2 spawns; one marker per region, count badge stacks).
- **Effect:** core dot 10 px `crimson-bright`; a ring expands from 12 px to 26 px radius while fading 0.85 → 0; core scales 1.0 → 1.15 → 1.0 over the first 400 ms of each cycle. Period **1,600 ms**; when the escalation clock is ≤ 2 days, period tightens to **1,000 ms** (urgency without changing color). **Dormant** (after 3 escalations, `03` SIM-T25): pulse stops entirely; static ember-tinted dot at 55% opacity, still tappable. Telegraph ring (`06` §3.1): a static `ember` ring at 30 px radius, 2 px — never pulsing — while a telegraphed heavy action is visible per `06` §3.1/RES-T13 (Revealed on every difficulty; Casual's Suspected visibility floor also draws the ring, without action text — the hover card keeps `06`'s "activity spike" wording); Concord synchronized weeks tint member Flashpoints' telegraph rings amber (`06` §8). Count badge: 14 px pill, `type-ui-xs`, top-right of the core.
- **UI surface:** L0 marker layer; hover card shows source type, escalation clock, count (10 §5).
- **Interactions:** escalation clocks (`03` SIM-T25 drives the ≤ 2-day tempo change), Resistance telegraphs (`06` §3.1/§10 ring visibility gated by detection state and the RES-T13 visibility floor), keyboard cycling (`F` MapFocus per 10 §1.5), audio (cues `sfx.map.flashpoint_spawn` on spawn, `sfx.map.flashpoint_escalate` on each escalation — never per pulse cycle).

TUNING: **FX-T04 — Flashpoint pulse**
| Constant | Value |
|---|---|
| Period (normal / urgent ≤ 2 d) | 1,600 ms / 1,000 ms |
| Ring radius / opacity | 12 → 26 px / 0.85 → 0 |
| Core size / scale beat | 10 px / 1.0 → 1.15 → 1.0 over 400 ms |
| Dormant | no pulse, 55% opacity static dot |
| Telegraph ring | static, 30 px radius, 2 px `ember` |

> New Canon: FX-T04 in full.

### 4.5 Windfall bubble — idle, collect burst, CounterFlyup

Hit geometry, pointer-down collection, merging, and the 250 ms collapse are `04` §4.3's (consumed unchanged). This section owns the art and motion around them.

- **Idle breathe.** Trigger: Windfall active. Effect: scale oscillates 1.00 ↔ 1.05 on a 2,400 ms sine; vertical bob ±2 px, same period, 90° phase offset; a glint highlight sweeps the bubble once every 5,000 ms over 300 ms. Saturated state (`04` §4.4 dimmed coin-stack): idle motion off, 60% opacity, static. Decay days (final 5, ECO-T04): a thin arc depletes around the bubble, one segment per remaining day. UI surface: L0 marker layer. Interactions: Windfall value (`04` §4 tooltip data), keyboard focus (`Z` cycling puts the 2 px gold ring on the focused bubble, 10 §1.5), canon pulse reservation (Windfalls are one of the two sanctioned pulsing elements).
- **Collect burst.** Trigger: pointer-down inside the hit circle or Enter on focus (`04` §4.3). Effect: the `04` 250 ms collapse plays as scale 1.0 → 1.25 → 0 (Stamp then Slip); simultaneously 8 gold particles (3–5 px) burst 24–40 px outward over 350 ms, fading and shrinking; a ring flash expands 36 → 64 px over 250 ms at 40% → 0; cue `stg.map.windfall` (the canonical ID of `04`'s "coin", `12` §0.1); haptic light. UI surface: L0. Interactions: IP pipeline (`04` §1.1 credit), CounterFlyup below, auto-collect (`04` §4.5 automations play the same burst at 60% particle count with the ledger-stamp icon).
- **CounterFlyup.** Trigger: any IP credit or debit (`04` §1.1 — bubbles, objectives, milestones, purchases, op launches). Effect: a `+N` (`gold`, `type-ui-l` tnum) or `−N` (`text-low`) numeral travels a quadratic bézier from source to the IP chip (credits) or chip to sink (debits) over **600 ms Snap**, arc lift 12% of chord length; on arrival the chip bumps (CMP-T02) and the value tween runs. Concurrency: max 6 in flight; further credits in the same window **merge** — one flyup carries the summed value. UI surface: L4 (DOM, above sheets — a credit earned under an open sheet still lands on the chip). Interactions: Windfalls/objectives/milestones (`04` sources), Doctrine purchases (§3.4 AcquireStamp debit), audio (`sfx.hud.ip_credit`/`sfx.hud.ip_debit`, debounced 150 ms), reduced motion (§5.5 — instant credit + chip flash only).

TUNING: **FX-T05 — Windfall and flyup motion**
| Constant | Value |
|---|---|
| Idle breathe | scale 1.00–1.05, 2,400 ms sine; bob ±2 px |
| Glint | every 5,000 ms, 300 ms sweep |
| Burst particles | 8 (auto-collect 5), 3–5 px, 24–40 px travel, 350 ms |
| Ring flash | 36 → 64 px, 250 ms, 40% → 0 |
| Flyup flight | 600 ms Snap, arc lift 12% of chord |
| Flyup concurrency | 6; overflow merges values into one flyup |
| Cue debounce | `sfx.hud.ip_credit`/`sfx.hud.ip_debit` 150 ms |

> New Canon: FX-T05 in full (the 250 ms collapse and hit rules remain `04`'s).

### 4.6 SpreadArc — route-arc travel particles

- **Trigger:** a region enters Foothold **via route spread** (the `03` EMIT diff names the source edge) or an Infiltrate Operation resolves success into a new region; crimson variant when Resistance spreads to a new region **and** the destination network is at least Suspected (`06` §10 — Hidden emits nothing, ever).
- **Effect:** 5 ink-mote particles (2–4 px) travel the route as a quadratic arc lifted 12% of chord, 900 ms each, 80 ms stagger, trailing a 200 ms fade; color `green` at 80% (influence) or `crimson` at 80% (resistance variant). Arcs crossing a chokepoint (Maylaru Straits, Qassara Canal, Kestrel Air Hub) hold 120 ms at the gate glyph before continuing — the world's doors are visible. On arrival the destination region's edge glows once for `dur-standard`.
- **UI surface:** L0, above fills, below markers.
- **Interactions:** spread graph (`02` adjacency/routes define the path geometry), chokepoints (`02` §6 gate status — a closed gate spawns no arc because no spread occurred), Resistance disclosure (`06` gates the crimson variant), audio (cue `sfx.map.arc_whisper`, max 1 per 2,000 ms), reduced motion (§5.5 — arcs off; destination edge-glow only).

TUNING: **FX-T06 — SpreadArc**
| Constant | Value |
|---|---|
| Particles / size | 5 / 2–4 px |
| Travel / stagger / trail | 900 ms / 80 ms / 200 ms fade |
| Arc lift | 12% of chord |
| Chokepoint hold | 120 ms |
| Cue rate cap | `sfx.map.arc_whisper` ≤ 1 per 2,000 ms |

> New Canon: SpreadArc and FX-T06.

### 4.7 Stamps and overlays — Liberated, Collapse, DONE

- **ChainBreak (Liberated stamp).** Trigger: region enters **Liberated** (`06` §"Liberated": everDominated, Influence < 10 while Resistance ≥ 40). Effect: the broken-chain icon (canon §3.2) stamps at the region centroid — scale 1.6 → 1.0 with rotation −8° → 0°, 280 ms Stamp; a crimson splash ring expands 20 → 56 px over 400 ms at 35% → 0; the icon persists at 20 px beside the region label; fill lerps to `#d64541` per §4.1. Cue `stg.region.liberated`; haptic heavy. UI surface: L0 + Region panel LIBERATED banner (10 §8). Interactions: Resistance (`06` emits the event and the `res.liberated` headline via `09`), end-of-game report (`13` liberation count), Eradication defeat tracking (`03` — Liberated regions are Influence < 10 by definition).
- **Collapse overlay.** Trigger: Stability < 10 (canon §3.2). Effect: fill desaturates to `#3a3f47` via the §4.1 lerp while a crack texture fades in over 800 ms as 3 mask reveals staggered 120 ms; overlay persists until Stability ≥ 10. UI surface: L0. Interactions: WSI/World Collapse defeat (`03` §6.2 — 12 simultaneous overlays is the losing screen's look), events (`08` crisis chains are the usual authors), colorblind assist (crack texture is already a non-color cue; no extra pattern needed).
- **DONE stamp (objective chips)** and **OUTCOME seals (op history)**: ink-stamp motif — scale 1.3 → 1.0, 240 ms Stamp, 2° settle rotation, `grain` pressed through at 10%. Trigger: objective completion (`04` §9) / op resolution (`03` §7). Interactions: IP pipeline (DONE fires the reward flyup), audio (cue `sfx.ui.popup_stamp` at 70% for these minor stamps).

TUNING: **FX-T07 — Stamps and overlays**
| Constant | Value |
|---|---|
| ChainBreak | 280 ms Stamp, −8° → 0°, splash 20 → 56 px / 400 ms |
| Persistent chain icon | 20 px beside label |
| Collapse crack fade | 800 ms, 3 masks, 120 ms stagger |
| Minor stamps (DONE, OUTCOME) | 240 ms Stamp, 1.3 → 1.0, 2° settle |

> New Canon: ChainBreak name and FX-T07.

---

## 5. Motion system

### 5.1 Transition Name Registry — timings

Every name from `10` §0.4 plus InkSettle (the `10` §0.6 loading shimmer, deferred here). No screen may use an unlisted transition; no transition may change duration per-screen.

TUNING: **MOT-T03 — Transition timings**
| Transition | Duration | Curve | Motion recipe | Cue (§7) |
|---|---|---|---|---|
| TitleDissolve | 480 ms | Settle | crossfade + `grain` dissolve | — |
| SheetRise | 320 ms | Settle | translateY 24 → 0 + fade 0 → 1 | `sfx.ui.sheet_open` |
| SheetDrop | 240 ms | Slip | translateY 0 → 16 + fade 1 → 0 | `sfx.ui.sheet_close` |
| VeilDim | 320 ms | Settle | map: `veil-desat` + `veil-blur` + `veil-tint` in, parallel with SheetRise | — |
| VeilLift | 240 ms | Settle | reverse, parallel with SheetDrop | — |
| TabSlide | 240 ms | Snap | content 16 px directional slide + crossfade; underline slides same clock | `sfx.ui.tab_switch` |
| PanelDock | 240 ms | Snap | translateX −48 → 0 + fade | `sfx.ui.panel_dock` |
| PanelRetract | 200 ms | Slip | reverse | `sfx.ui.panel_retract` |
| TickerUnfurl | 320 ms | Settle | archive drops from top bar: translateY −24 + fade; masthead ink-draws over the last 160 ms | `sfx.ui.ticker_unfurl` |
| TickerFurl | 240 ms | Slip | reverse | — |
| StampLand | 240 ms | Stamp | scale 1.12 → 1.0, rotate −1.5° → 0, fade 0 → 1; scrim fades in parallel | `sfx.ui.popup_stamp` (reports: `stg.election.*`) |
| PopupFade | 200 ms | Slip | fade + scale 1.0 → 0.98 | — |
| DossierTuck | 280 ms | Settle | translate + scale morph into 48×96 edge tab | `sfx.ui.dossier_tuck` |
| DossierPull | 280 ms | Settle | reverse; re-pauses per 10 §1.4 | `sfx.ui.dossier_pull` |
| GraphExpand | 320 ms | Settle | shared-element rect morph from row to full-screen; draw-in follows (CMP-T09) | `sfx.ui.graph_open` |
| GraphCollapse | 240 ms | Slip | reverse morph | `sfx.ui.graph_close` |
| MapFocus | 400–800 ms | Tide | camera pan+zoom; duration = 400 + 0.4 × distance-px, clamped 800 | — |
| BubbleBurst | 250 ms (+350 particles) | Stamp/Slip | per FX-T05 (collapse duration is `04`'s) | `stg.map.windfall` |
| CounterFlyup | 600 ms | Snap | per FX-T05 | `sfx.hud.ip_credit` / `sfx.hud.ip_debit` |
| FieldRefuse | 240 ms | linear | translateX shake ±6 px, 3 oscillations; `crimson` underline flash 400 ms | `sfx.ui.refuse` |
| ReportIris | 900 ms + 400 ms | Tide | iris-close vignette to `surface-0`, then report fades in 400 ms | `stg.meta.report` |
| SealPress | 280 ms + 120 ms | Stamp | seal scale 1.5 → 1.0; radial crack lines draw 120 ms after landing | `stg.meta.achievement` |
| InkSettle | 600 ms/loop | Tide | paper-noise shimmer at 8% with vertical settle gradient; content fades in 120 ms when ready | — |

> New Canon: every duration/curve/recipe pairing above.

### 5.2 Sheet choreography

- **Trigger:** any L2 sheet opens (10 §0.1 — L2 is exclusive; opening one closes the previous).
- **Effect:** VeilDim and SheetRise run in parallel (320 ms); inside the sheet, the tab bar renders at t0 and content zones fade+rise 8 px each with a 40 ms stagger, max 3 staggers (later zones pop with the third). When a sheet replaces another: outgoing SheetDrop (240 ms) and incoming SheetRise overlap by 120 ms — total sheet-to-sheet 440 ms, and the veil never lifts between them. Footer bars (IP + Reach / Grip / Heat) render at t0 with no stagger — the Director's vitals never arrive late.
- **UI surface:** L2 + L0 filter.
- **Interactions:** pause semantics (`10` §1.4 — S-10/S-11/S-12 auto-pause lands on the same frame SheetRise starts), autosave (`03` SIM-T01 fires on sheet close, after SheetDrop completes, never blocking it), audio (`sfx.ui.sheet_open`/`sfx.ui.sheet_close`, one per transition).

### 5.3 Popup queue choreography

- **Trigger:** the `10` §1.6 queue presents, replaces, or drains popups.
- **Effect:** exactly one L3 popup visible; on dismissal, the exit transition plays (PopupFade / StampLand-out / DossierTuck), then a **160 ms beat** of empty scrim, then the next popup's StampLand. The scrim itself persists across a drain (it fades only after the last popup exits) — the screen doesn't strobe. Ink-dot queue indicators (10 §1.6) update at each presentation, fading `dur-micro`.
- **UI surface:** L3 + scrim.
- **Interactions:** queue policy (`10` UI-T02 priorities decide *what* presents; this section owns *how*), pause semantics (a choice arriving mid-drain re-pauses on its StampLand frame, 10 §1.4), audio (`12` — one stinger per presentation, fired at StampLand start, never during the beat).

TUNING: **MOT-T04 — Popup choreography**
| Constant | Value |
|---|---|
| Inter-presentation beat | 160 ms after exit completes |
| Scrim behavior | persists across drain; fades `dur-standard` after last exit |
| Choice option resolve emphasis | ≤ 400 ms total before effect lines apply (CMP-T05) |

> New Canon: the 160 ms beat and persistent-scrim rule.

### 5.4 Micro-interactions

Global, cheap, everywhere: press scale 0.97 `dur-fast` (§3.1); hover fills `dur-micro`; focus ring appears instantly (never animated — assistive tech needs it now); chevron nudges 2 px; toggle knobs slide `dur-fast` Snap; checkbox/radio stamps fill with a `dur-fast` ink dot. Speed-control change: the active speed chip underlines with a `dur-fast` slide; pause stamps a 1 px gold frame around the date display for the duration of the pause (cues `sfx.hud.pause` on pause, `sfx.hud.resume` on pause release, `sfx.hud.speed_shift` on speed change).

### 5.5 Reduced motion

Two triggers, OR'd: OS-level `prefers-reduced-motion: reduce`, or the S-12 "Reduced motion" toggle (10 §0.6). The table is exhaustive — every animation in this document has a listed variant.

TUNING: **MOT-T05 — Reduced-motion variants**
| Animation | Reduced variant |
|---|---|
| All registry transitions (MOT-T03) | 80 ms crossfade, no translate/scale/rotate |
| VeilDim / VeilLift | tint + desat apply in 80 ms; blur omitted |
| Region color lerp (800 ms) | 200 ms crossfade |
| Contested blend | applies instantly with the crossfade |
| RimShine | omitted; rim appears via 200 ms fade |
| Flashpoint pulse | static halo: core dot + fixed ring at 40% (10 §0.6 "pulses become static halos"); urgent state = ring at 70% |
| Windfall breathe / glint | off; bubble static, decay arc still renders |
| BubbleBurst | bubble fades out 120 ms; no particles |
| CounterFlyup | no flight; instant credit + chip flash + value tween |
| SpreadArc | off; destination edge-glow only (240 ms) |
| ChainBreak / stamps | final frame + 80 ms fade |
| Collapse crack fade | crack appears with the 200 ms crossfade |
| Ticker crawl | page-flip mode (§3.11: 5,000 ms dwell, 160 ms crossfade) |
| Graph draw-in | instant; crosshair unaffected |
| InkSettle shimmer | static 8% grain, no loop |
| Delta ghosts | render at fixed 60% for 1,200 ms, no fade animation |
| Micro-interactions | press scale and hover fills retained (≤ 120 ms, non-vestibular); shakes (FieldRefuse) become a 400 ms crimson underline only |
| MapFocus | instant cut with 120 ms crossfade |
| ReportIris | 400 ms fade to black, then report |

> New Canon: MOT-T05 in full, including the retained ≤ 120 ms micro-interactions.

### 5.6 Performance budget

- **Trigger:** every frame.
- **Effect:** 60 fps target on the reference desktop, 30 fps floor on mobile-landscape; DOM animations use `transform`/`opacity` only (compositor-safe); map FX particle cap **120 live particles** (SpreadArc + bursts pooled; excess bursts drop particles, never the credit); flyup pool 6 (FX-T05 merge rule); region lerps are shader-uniform tweens, not per-frame color allocations; when the frame budget is exceeded for > 30 consecutive frames, the FX layer self-degrades in order: SpreadArc off → burst particles halved → glints off (never touching popups, counters, or the lerp).
- **UI surface:** invisible when working.
- **Interactions:** architecture (`15` owns the FX pool implementation and the degradation flag), settings (degradation state is logged, surfaced in S-12 Credits/diagnostics), reduced motion (a degraded frame budget never auto-enables reduced motion — that is the player's setting alone).

> New Canon: the 120-particle cap, the 30-frame degradation trigger, and the degradation order.

---

## 6. Accessibility

### 6.1 Contrast requirements

Standard: WCAG 2.1. Body text ≥ 4.5:1; large text (≥ 24 px, or ≥ 18.66 px bold) ≥ 3:1; non-text UI (meter fills against tracks, focus ring, chip outlines) ≥ 3:1. Measured anchor pairs (WCAG relative-luminance formula, rounded):

TUNING: **AXS-T01 — Verified contrast pairs**
| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `text-hi #e8e2d0` | `surface-1 #14161a` | 13.9:1 | body ✓ |
| `ink-hi #1d2026` | `paper-0 #e8e2d0` | 13.9:1 | body ✓ |
| `gold #c9a227` | `surface-1` | 7.5:1 | body ✓ |
| `surface-1` (text) | `gold` (fill) | 7.5:1 | primary button ✓ |
| `ember #d68f3c` | `surface-1` | 6.8:1 | body ✓ |
| `green #3fae6a` | `surface-1` | 6.5:1 | body ✓ |
| `text-low #8a8f98` | `surface-1` | 5.6:1 | body ✓ (disabled text exempt but passing) |
| `crimson-text #e0655c` | `surface-1` | 5.4:1 | body ✓ — use for danger **text**; `crimson #c23b33` (3.4:1) is fills/large-only |
| `gold` | `paper-0` | 1.9:1 | ✗ — gold is decorative-only on paper; gold text on paper uses `gold-deep` or `ink-hi` |

Rules: `crimson` and `crimson-bright` never set body text on dark surfaces (use `crimson-text`); `gold` never sets text on paper; every new pairing must be measured before shipping.

> New Canon: AXS-T01 and the two never-rules.

### 6.2 Colorblind assist — patterns and the Reinked palette

The S-12 "Colorblind assist" control has **two levels** (off / Patterns / Reinked). `10` §13 anticipated patterns only; the Reinked level is added here as New Canon and flagged for merge review with `10`.

**Level 1 — Patterns** (canon palette intact). Overlay geometry on the red/green-confusable map states:

TUNING: **AXS-T02 — Pattern overlays**
| State | Pattern | Geometry |
|---|---|---|
| Contested | 45° stripes | 6 px pitch, 2 px stroke, `ember` at 35% |
| Defiant | dot grid | 6 px pitch, 2 px dots, `crimson` at 40% |
| Liberated | cross-hatch | 45°+135°, 8 px pitch, 1.5 px stroke, `crimson-bright` at 35% |
| Controlled | none needed | gold rim is already a shape cue |
| Collapse | none needed | crack texture is already a non-color cue |

**Level 2 — Reinked** (full palette swap; patterns auto-enabled). Influence remaps to a blue ladder, Resistance to vermillion — the blue/orange axis survives deuteranopia, protanopia, and tritanopia. Meaning-parallel to canon §5.6, hue-for-hue:

TUNING: **AXS-T03 — Reinked map palette**
| State | Canon | Reinked |
|---|---|---|
| Untouched | `#5b6472` | `#5b6472` (unchanged) |
| Foothold | `#79a884` | `#9ec7e8` |
| Entrenched | `#4e9e63` | `#6ea3d4` |
| Dominated | `#2e7d4f` | `#3f77ad` |
| Controlled | `#1f6b43` + gold rim | `#205283` + gold rim `#c9a227` |
| Contested blend target | `#d68f3c` | `#b07aa8` (reddish purple — reads as "both inks present") |
| Defiant | `#b0413e` | `#d55e00` |
| Liberated | `#d64541` | `#cc3311` (+ cross-hatch and chain icon carry the distinction from Defiant) |
| Collapse | `#3a3f47` | `#3a3f47` (unchanged) |
| Windfall | `#c9a227` | `#c9a227` + 1.5 px white ring (separates from Defiant vermillion) |
| Flashpoint | `crimson-bright` core | `#d55e00` core + 1 px white ring |

- **Trigger:** S-12 setting change. **Effect:** the `map-*` token table swaps atomically; all FX (§4) read tokens, so lerps, blends, and stamps recolor without code paths; UI semantic tokens (`green`/`crimson` in chips, graphs, effect lines) also remap: `green → #56a8e0`, `crimson → #d55e00`, `crimson-text → #e8825a` under Reinked. **UI surface:** entire map + all delta/graph colorings. **Interactions:** graphs (`CMP-T09` series colors follow the swap so the Influence Graph stays readable), Contested blend (§4.2 formula unchanged, target token swapped), news/UI text (unaffected — text colors already pass AXS-T01).

> New Canon: the two-level assist control, AXS-T02 geometry, and the complete Reinked hex set including the UI semantic remaps.

### 6.3 Hit targets and input

Minimum touch target **44×44 px** everywhere (canon-adjacent via `10` UI-T01; restated as a hard floor): map markers per `04` §4.3 (60 px circle, 44 floor), option cards ≥ 44 px tall, sheet X per UI-T01, adjacent targets keep ≥ 8 px (`sp-2`) separation. Keyboard: every interactive element focusable, focus ring per §1.1, order = reading order (`10` §0.3). Long-press: 350 ms / 8 px slop (CMP-T07) uniformly — one threshold for hover cards and fast-path actions.

### 6.4 Screen-reader support

- **Trigger:** assistive technology present (no detection hacks — semantics are always rendered).
- **Effect:** the policies below; the map canvas is mirrored by an off-screen list of 24 region buttons whose labels compose live state: "Velgrad. Entrenched. Influence 41. Resistance estimated 20 to 40. Stability 55." (Resistance wording respects the `06` disclosure ladder — Hidden reads "No confirmed network.").
- **UI surface:** ARIA layer over L0–L4.
- **Interactions:** disclosure ladder (`06` — labels must not leak Hidden data), popup queue (`10` §1.6 — choice popups are `role="alertdialog"` with focus trap; info popups `role="status"`), news feed (`09` — the crawling ticker is `aria-hidden`; the archive is the accessible record, its unread count announced on the ticker's accessible name).

TUNING: **AXS-T04 — Live announcement policies**
| Surface | ARIA | Policy |
|---|---|---|
| IP counter | `aria-live="polite"` | announce "Influence Points {n}", throttled to 1 per 2,000 ms (merged flyups announce once) |
| Exposure chip | `aria-live="polite"`; assertive at phase crossings | announce on integer change: "Exposure {n} percent."; at 40/80: "Exposure {n} percent. The Pattern Phase begins." / "…The Reckoning begins." |
| Center pill | polite | announce only on region selection change, not per diff |
| Windfall / Flashpoint spawns | polite | "A Windfall has appeared in {region}." / "A Flashpoint has formed in {region}." — max 1 per 10,000 ms; overflow silent (markers remain in the region list) |
| Choice popup | `role="alertdialog"` | focus trapped; options announced "Option A of 3: {text}. Free." |
| Info popup | `role="status"` | headline + effect lines read once |
| Toasts | `role="status"` | read once; sticky error toasts `role="alert"` |
| Speed controls | `aria-pressed` | state on each button; pause announces "Paused." |
| Ticker | `aria-hidden="true"` | archive carries content; ticker's container labeled "News. {n} unread. Opens the archive." |

> New Canon: AXS-T04 and the region-button mirror list with its label grammar.

---

## 7. Sound hooks and haptics

`12-audio.md` owns every cue's sound, mix, priority, and ducking — and, per its §0.1, the cue ID grammar: every ID below is a `class.domain.name` cue ID, and code, this document, and `12` must use identical IDs. This section owns the **binding**: which interaction fires which cue ID, with rate limits. `04` §4.3's "coin" and `09` §7's teletype are carried under their canonical IDs `stg.map.windfall` and `stg.news.teletype` (`12` §0.1). Every cue ID below is defined in `12`'s inventory (AUD-T08/AUD-T09); per `12` §0.1, a cue referenced here but undefined there is a build defect.

TUNING: **SND-T01 — Cue bindings**
| Interaction (emitter) | Cue ID (12 §0.1 grammar) | Rate limit |
|---|---|---|
| Any button/row/chip activation | `sfx.ui.tap` | 1 per 80 ms |
| Disabled / locked / cooldown tap | `sfx.ui.deny` | 1 per 250 ms |
| Sheet open / close (SheetRise / SheetDrop) | `sfx.ui.sheet_open` / `sfx.ui.sheet_close` | per transition |
| Tab change (TabSlide) | `sfx.ui.tab_switch` | per transition |
| Region panel open / close | `sfx.ui.panel_dock` / `sfx.ui.panel_retract` | per transition |
| News archive open (TickerUnfurl) | `sfx.ui.ticker_unfurl` | per transition |
| Popup arrival (StampLand, info/choice) | `sfx.ui.popup_stamp` (unless `12` AUD-T08 gives the popup its own stinger — `12` §3.1 override) | 1 per presentation (10 §1.6) |
| Election / succession / congress report arrival | `stg.election.favorable` / `stg.election.hostile` / `stg.election.mixed` (outcome class per 07 §6) | 1 per presentation |
| Choice option confirmed | `sfx.ui.choice_commit` | per resolve |
| Primary commit (LAUNCH an Operation, confirm start region, save, export) | `sfx.ui.confirm` | per commit |
| Choice set aside / restored | `sfx.ui.dossier_tuck` / `sfx.ui.dossier_pull` | per transition |
| Doctrine purchase (AcquireStamp) | `sfx.org.node_purchase` (T1–T3) / `stg.org.doctrine_major` (T4–T5) | per purchase |
| IP credit / debit flyup | `sfx.hud.ip_credit` / `sfx.hud.ip_debit` | 1 per 150 ms (merged flyups = one cue) |
| Windfall collected (manual or auto) | `stg.map.windfall` (canonical ID of 04's "coin") | per collection |
| Windfall merge (04 §4.3) | `sfx.map.bubble_merge` | per merge |
| Flashpoint spawn / escalation | `sfx.map.flashpoint_spawn` / `sfx.map.flashpoint_escalate` | per event, never per pulse cycle |
| Region enters Controlled (RimShine) | `stg.region.controlled` | per promotion |
| Region enters Liberated (ChainBreak) | `stg.region.liberated` | per event |
| Other derived-state change (promotion/demotion) | `stg.region.*` per-state stingers (12 AUD-T08) | 1 per 500 ms, batched ticks fire once |
| SpreadArc arrival | `sfx.map.arc_whisper` | 1 per 2,000 ms |
| Graph open / close | `sfx.ui.graph_open` / `sfx.ui.graph_close` | per transition |
| Achievement earn (SealPress) | `stg.meta.achievement` | per earn |
| Toast appears | `sfx.ui.toast_in` | 1 per 300 ms |
| Pause / resume / speed change | `sfx.hud.pause` / `sfx.hud.resume` / `sfx.hud.speed_shift` | per change |
| Rejected input (FieldRefuse) | `sfx.ui.refuse` | per refusal |
| Storage / sim fault dialog | `sfx.ui.error_toast` | per fault |
| End-of-game entry (ReportIris) | `stg.meta.report` | once |
| Ticker T0 priority-1 item | `stg.news.teletype` (09's teletype) | 09's cap: max 3/day |
| Exposure amber blink / ORG leak flash / IP amber | `sfx.hud.counter_warn` | 1 per 5,000 ms |
| Global polyphony | — | max 3 UI cues simultaneous; excess dropped lowest-priority (`12` owns priority order) |

- **Trigger:** the listed interactions. **Effect:** exactly one named cue event on the audio bus per row, within rate limits; the animation never waits for audio. **UI surface:** none (audible). **Interactions:** audio doc (`12` consumes this table as its required cue list under the §0.1 identical-ID rule), popup queue (`10` §1.6 one-stinger rule enforced here), Windfall economy (`04`'s "coin" preserved as `stg.map.windfall`), news (`09` teletype cap on `stg.news.teletype`).

**Haptics.** Mobile/gamepad-capable browsers via the Vibration API; master toggle "Haptics" lives in the S-12 SOUND group (default ON where supported — handoff noted to `10`).

TUNING: **SND-T02 — Haptic patterns (ms)**
| Pattern | Vibration | Bound to |
|---|---|---|
| light | 10 | `sfx.ui.tap` activations, Windfall collect, long-press trigger |
| medium | 20 | choice commit, Doctrine purchase, LAUNCH fire |
| heavy | [30, 40, 30] | ChainBreak, Exposure phase crossing, defeat precursors |
| deny | [8, 40, 8] | `sfx.ui.deny` (disabled/locked/cooldown taps) and `sfx.ui.refuse` (FieldRefuse) |
| success | [10, 30, 20] | SealPress, victory-track milestones (Controlled promotion) |

> New Canon: the SND-T01 bindings (the cue IDs follow `12` §0.1's grammar; every ID is defined in `12`'s cue inventory AUD-T08/AUD-T09); the 3-cue polyphony cap; SND-T02; the S-12 Haptics toggle.

---

## 8. Consolidation and handoffs

- **Numeric authority here:** the thirty-four `TUNING:` tables — TOK-T01…TOK-T06 (§1), MOT-T01…MOT-T05 (§2, §5), CMP-T01…CMP-T10 (§3), FX-T01…FX-T07 (§4), AXS-T01…AXS-T04 (§6), SND-T01/SND-T02 (§7) — consolidate verbatim into `16-balancing.md`.
- **To `12-audio.md`:** SND-T01 is the binding contract — cue IDs use `12` §0.1's `class.domain.name` grammar and must match its inventory exactly (the identical-ID rule); every bound ID is defined in its AUD-T08/AUD-T09 cue tables; `12` owns content, mix, priority order, and ducking; the one-stinger-per-presentation and polyphony rules are restated there from here.
- **To `10-ui-screens.md`:** fulfilled handoffs — MOT-T03 timings for all sixteen registry transitions; 350 ms long-press threshold (CMP-T07); ticker crawl details (§3.11); colorblind pattern art (AXS-T02); reduced-motion variants (MOT-T05); InkSettle/SealPress/FieldRefuse recipes (MOT-T03). Flagged for merge review: the Reinked assist level (§6.2) extends 10 §13's patterns-only stance; the S-12 Haptics toggle (§7).
- **To `09-news-feed.md`:** the ten category glyph names (§1.6), light-sweep recipe, Settle resume ease, and the reduced-motion page-flip mode (§3.11); all crawl constants remain NEWS-T07's.
- **To `15-architecture.md`:** token export format (§0), FX particle pools and degradation ladder (§5.6), the ARIA mirror-list for the map canvas (§6.4), OKLCH mix utility (§4.1–4.2).
- **Consumed unchanged (no restatement):** canon §5.6 hexes and the 800 ms rule; `04` §4.3 Windfall hit geometry, pointer-down rule, 250 ms collapse, and the `coin` stinger (bound under its canonical ID `stg.map.windfall`, `12` §0.1); `10` UI-T01 metrics and UI-T02 queue policy; `07` §6 +/− effect-line convention; `06` disclosure ladder wording; `09` NEWS-T07 ticker constants.
