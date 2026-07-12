# VEIL — Design Canon (Single Source of Truth)

> **Working title:** `VEIL`
> **Tagline:** *Rule everything. Reveal nothing.*
> **Genre:** Real-time grand-strategy / influence simulation, inspired by the pacing and accessibility of pandemic-sim strategy games, with an entirely original setting, mechanics, art, audio, and code.
> **Platform:** Web (desktop-first, landscape mobile supported). TypeScript + Vite. Map rendered on canvas (PixiJS), UI panels as DOM overlay. Offline-capable, no server. Saves in localStorage + JSON export.
>
> **This document is canon.** Every other design document MUST use the exact names, numbers, and definitions below. Where this document is silent, other documents may decide — and must flag their decisions as "New Canon" so they can be merged back here.

---

## 1. Fantasy & Premise

The player is the **Director** of a secret organization (name chosen by the player at game start) operating in **Orbis** — a fictional alternate world at a near-modern technology level (year **2041 O.C.**, Orbis Calendar). The organization's goal is **Silent Hegemony**: decisive influence over every region of Orbis, achieved and held without ever being publicly proven to exist.

Two forces oppose you:

1. **Resistance movements** — decentralized cells that emerge dynamically in regions, grow, spread, protest, expose your operations, and try to reclaim territory.
2. **The Reckoning** — a slow-burning global investigation (journalists, prosecutors, defected insiders, rival intelligence services). It is measured by the global **Exposure** meter. At 100% Exposure, the world moves against you in a coordinated purge and the game is lost.

Tone: political thriller. Cold, elegant, procedural. The player is never shown as cartoonishly evil; the fiction is written with dry wit and moral ambiguity ("stability has a price"). No real countries, religions, parties, or people are referenced, ever.

---

## 2. Core Loop (one paragraph)

Time runs continuously (pausable). Your **Influence** spreads through regions along trade, media, and diplomatic routes, colored **green** on the map; **Resistance** appears and spreads as **red**; contested regions blend through amber. Playing well generates **Influence Points (IP)** — collected from **Windfall bubbles** on the map and from milestones, crises managed, and objectives. You spend IP in ten **Doctrine trees** (upgrades) and on **Operations** (active, risky missions executed by a limited pool of **Operatives**). Elections, random events, and news headlines continuously reshape regional conditions. You race to consolidate control everywhere before **Exposure** reaches 100%.

---

## 3. Named Things (exact spellings)

### 3.1 Global meters

| Meter | Range | Meaning | Analogous UI slot |
|---|---|---|---|
| **Influence Points (IP)** | 0–9999 | Primary spendable currency | Bottom-left HUD counter |
| **Exposure** | 0–100% | Global investigation progress; 100% = loss | Bottom-right HUD counter |
| **World Stability Index (WSI)** | 0–100 | Average world order; low WSI raises event chaos | World sheet |
| **Cohesion** | 0–100 | Internal loyalty of the organization; low Cohesion causes leaks & defections | Org sheet |

### 3.2 Region stats (every region tracks all ten)

| Stat | Range | Short definition |
|---|---|---|
| **Population** | absolute (millions) | People living in the region |
| **Stability** | 0–100 | Public order; <20 = Unrest, <10 = Collapse |
| **Influence** | 0–100 | Organization's grip on the region |
| **Resistance** | 0–100 | Strength of anti-organization movements |
| **Economy** | 0–100 | Economic output index |
| **Infrastructure** | 0–100 | Transport, energy, connectivity quality |
| **Public Confidence** | 0–100 | Trust in the region's *official* institutions |
| **Intelligence Activity** | 0–100 | Hostile counter-intelligence pressure |
| **Development** | Tier 1–5 | Composite of tech/education level |
| **Regional Events** | list | Active event modifiers on the region |

Derived region states (map color & labels):
- **Untouched** (Influence 0, Resistance 0) — neutral gray-blue
- **Foothold** (Influence 1–24) — pale green edge glow
- **Entrenched** (Influence 25–59) — green
- **Dominated** (Influence 60–89) — deep green
- **Controlled** (Influence ≥90 AND Resistance <10) — deep green + gold rim
- **Contested** (Influence ≥25 AND Resistance ≥25) — amber/orange blend
- **Defiant** (Resistance ≥60) — red
- **Liberated** (region was Dominated+, then Resistance forced Influence <10) — bright red + broken-chain icon
- **Collapse** (Stability <10) — desaturated, cracked overlay

### 3.3 Currencies of action

- **IP** — spend on Doctrines (upgrades) and Operations.
- **Operatives** — capacity pool (start 2, max 10 via upgrades). Each active Operation occupies 1 Operative for its duration.

### 3.4 The ten Doctrine trees (upgrade categories)

1. **Media** — narrative control, press assets, platform algorithms
2. **Economy** — market leverage, shell companies, debt diplomacy
3. **Technology** — surveillance stacks, data brokers, automation
4. **Intelligence** — tradecraft, infiltration, counter-espionage
5. **Infrastructure** — ports, grids, logistics dependency
6. **Diplomacy** — treaties, summits, proxy alliances
7. **Security** — private forces, policing capture, protection rackets
8. **Administration** — bureaucratic capture, legal shields, cohesion
9. **Research** — R&D vantage, forecasting, breakthrough monopolies
10. **Culture** — arts patronage, education, memetic engineering

### 3.5 Operations (active missions; the standard eight)

| Operation | Effect summary | Base risk |
|---|---|---|
| **Infiltrate** | Establish/boost Influence growth in a region | Low |
| **Media Blitz** | Fast Public Confidence & Influence bump, decays | Low |
| **Counter-Sweep** | Reduce a resistance cell's strength / find hidden cells | Medium |
| **Election Levers** | Shift an upcoming election's outcome | Medium |
| **Financial Injection** | +Economy, +Stability in a region for a cost | Low |
| **Leverage Dossier** | Neutralize a hostile Notable (leader/journalist) | High |
| **Disinformation** | Reduce Exposure contribution from a region; muddy an exposé | Medium |
| **Extraction** | Rescue a burned asset; prevents an Exposure spike | High |

Failed operations add Exposure (+2 to +8 by risk) and can spawn events. Doctrines modify all parameters.

### 3.6 Org summary meters (shown as three bars on the Org sheet footer)

- **Reach** — how fast Influence spreads (aggregate of spread modifiers)
- **Grip** — how strongly held regions resist erosion (aggregate of control modifiers)
- **Heat** — how much Exposure the organization generates per day (aggregate of risk modifiers)

### 3.7 Map collectibles

- **Windfall** (gold bubble) — tap to collect IP. Spawn on milestones/good events.
- **Flashpoint** (red pulse) — a resistance/crisis marker; tapping opens the event or region panel. Ignoring flashpoints lets them escalate.

### 3.8 Global timeline names

- **The Quiet Phase** (Exposure 0–39): investigations local, containable.
- **The Pattern Phase** (Exposure 40–79): cross-border journalist consortium **The Meridian Files** forms; Exposure gains accelerate.
- **The Reckoning** (Exposure 80–100): a global task force (**Commission Aletheia**) works actively; Exposure ticks up passively unless suppressed. End-game sprint, analogous to a cure countdown.

---

## 4. The World of Orbis

Six continents, **24 regions**. Names and one-line identities are canon; full profiles (all stats, bonuses, storylines, adjacency) live in `02-world-atlas.md`.

### Vespria — wealthy northwestern continent; liberal market democracies, strong press, strong institutions
1. **Arlenne** — federal republic, global finance capital; huge economy, fierce regulators.
2. **Norvela** — high-trust social democracy; the world's most transparent society (hardest entry).
3. **Solmara** — sunny coastal republic; tourism, ports, patronage politics.
4. **Kestrel Isles** — island constitutional monarchy; old intelligence power, older money.

### Zarova — post-imperial northeastern bloc; security states, gray markets, brittle institutions
5. **Velgrad** — the old imperial core; pervasive security services, palace politics.
6. **Ostrenia** — rust-belt industrial plains; unions, oligarchs, discontent.
7. **Tirvala** — young fragile democracy squeezed between powers.
8. **Drazna** — mountainous frontier; smuggling routes, clan loyalties.

### Khaldera — central desert belt; sovereign-wealth city-states, ancient scholarly capitals, contested interiors
9. **Qassara** — gleaming futurist city-state; oil wealth pivoting to tech.
10. **Meknara** — ancient scholarly capital; moral authority, seminaries and archives.
11. **Ashkara** — militarized republic; chronic border tension, conscription.
12. **Awran** — vast interior; nomad federations, resource frontier, weak center.

### Suvarna — populous southeastern continent; rising giants and tiger economies
13. **Chandara** — billion-person federal democracy; chaotic, vibrant, unbossable.
14. **Tsingara** — one-party developmental state; manufacturing superpower, its own surveillance ambitions.
15. **Maylaru** — archipelago trade federation; straits, shipping, syncretic culture.
16. **Okaru** — high-tech island nation; aging population, formal politeness, deep conventions.

### Tembala — equatorial southern continent; youngest population, resource-rich, infrastructure-poor
17. **Kwahari** — mineral-rich highlands; mining concessions, boomtowns.
18. **Mbaza** — coastal megacity boom state; startups and slums side by side.
19. **Zerimba** — river-basin agrarian giant; breadbasket, land disputes.
20. **Sonhara** — desert-edge federation; solar frontier, migration crossroads.

### Meridios — deep-south continent and ocean realm; remote, stable, watchful
21. **Australis** — vast remote federation; mining, surfers, five time zones.
22. **Maruwai** — twin-island green democracy; environmental moral leadership.
23. **Patagora** — southern-cone republic; boom-bust economy, proud gauchesque culture.
24. **Corvado** — tropical federative republic; carnival culture, megacity inequality.

**Adjacency & routes:** every region declares land neighbors + sea/air routes; three global chokepoints (Maylaru Straits, Qassara Canal, Kestrel Air Hub) gate long-distance spread. Full graph in the atlas.

---

## 5. Player-facing structure

### 5.1 New game flow
1. **Title screen** → New Game / Continue / Achievements / Settings.
2. **Org Creation** — player types the organization name (2–24 chars, profanity-filtered), picks an **emblem** (procedural sigil: shape × glyph × color), picks an **Archetype** (below), picks **Difficulty**.
3. **Start Region select** — tap the map (tutorial bubble like "your first foothold").
4. Game begins on Day 1, **1 Veld 2041**.

### 5.2 Archetypes (org classes; unlock chain for replayability)

| # | Archetype | Identity | Signature twist | Unlock |
|---|---|---|---|---|
| 1 | **The Syndicate** | finance/organized crime web | +Economy synergy; Windfalls give +20% IP | default |
| 2 | **The Combine** | corporate technocracy | Technology tree discount; Exposure from ops +15% | win w/ Syndicate |
| 3 | **The Directorate** | rogue intelligence network | +2 Operative cap; election ops stronger | win w/ Combine |
| 4 | **The Order** | centuries-old fraternal lodge | Culture/Meknara synergy; slow IP but low Exposure | win w/ Directorate |
| 5 | **The Collective** | decentralized hacktivist swarm | Spreads via Development tier, not routes; fragile Cohesion | win w/ Order |
| 6 | **The Dynasty** | old-money family constellation | Starts Entrenched in home region; Cohesion decays with size | win w/ Collective |
| 7 | **The Chorus** | memetic movement / idea cult | Influence spreads person-to-person (Population-scaled); immune to Media backlash, weak to Culture backlash | win w/ Dynasty on Brutal |

### 5.3 Difficulty

| Difficulty | Summary of modifiers |
|---|---|
| **Casual** | −25% Exposure gain, +25% IP, forgiving elections, resistance grows slow |
| **Standard** | Baseline |
| **Brutal** | +25% Exposure gain, smarter resistance (targets weakest regions), elections lean hostile, ops riskier |
| **Mythic** | Brutal + Cohesion decays over time + The Meridian Files starts at Exposure 25 + no Casual mercy timers |

### 5.4 Victory & defeat

**Victory (any):**
- **Silent Hegemony** — all 24 regions **Dominated or Controlled** (Influence ≥60) simultaneously with Exposure <100.
- **Mandate of Silence** — hold ≥80% of world population in Controlled regions for **365 consecutive days** with Exposure <50%.
- Archetype-specific variant victories defined per archetype (see meta doc).

**Defeat (any):**
- **The Reckoning Completes** — Exposure reaches 100%.
- **Eradication** — after Day 30, org holds Influence <5 in every region.
- **World Collapse** — 12+ regions simultaneously in Collapse (Stability <10): there is nothing left worth ruling.

### 5.5 Screen inventory (canonical list; specs in UI docs)

- Title, Org Creation, Region Select
- **Main Map HUD** — news ticker (top), date + speed controls (top-right: pause/1×/2×/4×), settings gear (top-left), IP counter (bottom-left), Exposure meter (bottom-right), world/selected-region status bar (bottom-center), two primary nav buttons: **ORG** (bottom-left button) and **WORLD** (bottom-right button)
- **Org sheet** (4 tabs): **Overview | Network | Operations | Doctrines**
- **World sheet** (3 tabs): **World | Reckoning | Data** (Data hosts graphs: World Graph, Exposure Graph, Influence Graph, Spread Summary)
- **Region panel** (tap region): stats, trends, active events, notables, ops launcher
- **News archive** (tap ticker), **Event popups** (info / choice / election report), **Achievements**, **Statistics**, **Settings**, **End-of-game report** (win/lose cinematic + full run stats + IP-to-legacy conversion)

### 5.6 Map color language (exact)

- Untouched `#5b6472` → Foothold `#79a884` → Entrenched `#4e9e63` → Dominated `#2e7d4f` → Controlled `#1f6b43` + gold rim `#c9a227`
- Contested blends toward amber `#d68f3c`; Defiant `#b0413e`; Liberated `#d64541`; Collapse desaturates to `#3a3f47` with crack texture.
- Transitions animate over 800ms ease-in-out; pulsing only for Flashpoints and Windfalls.

### 5.7 Art direction

"**Dossier noir**": dark charcoal surfaces (`#14161a`, `#1d2026`), aged-paper panels (`#e8e2d0`), gold accent (`#c9a227`), influence green (`#3fae6a`), resistance crimson (`#c23b33`), intel teal (`#2e8f9e`). Display serif for headlines/news (e.g., a Playfair-like open font), geometric sans for UI (e.g., an Inter-like open font). Iconography: thin-line glyphs in stamped seals/hexagonal chips. Paper-grain and ink-stamp motifs for popups. All assets original or openly licensed.

---

## 6. Simulation constants (coarse canon; balancing doc refines)

- **Tick** = 1 game day. Speeds: pause / 1× (1s per day) / 2× / 4×. Weekly subsystems (elections check, resistance planning) run every 7 days; monthly (economy, WSI) every 30.
- **Calendar**: 12 months × 30 days: Veld, Corun, Maris, Avel, Junos, Serot, Helion, Aster, Ombre, Novem, Frost, Ender. Start: 1 Veld 2041.
- **Influence growth** in a region ≈ base 0.15/day at Foothold, scaled by (Doctrines, Infrastructure, Development match, Media presence, neighbor influence via routes) and damped by (Intelligence Activity, Public Confidence, active Resistance).
- **Resistance growth** ≈ triggered by low Stability, high Influence with low Public Confidence ("occupied feeling"), exposé events; spreads along adjacency; organizes at thresholds 20/40/60 into **Cell → Movement → Front**.
- **Exposure** rises from: failed ops, exposés (+1..+5), Controlled-region journalism (each wealthy uncontrolled region contributes drip), Reckoning phase passive tick. Falls from: Disinformation ops, specific Doctrines, capped at −0.5/day net decline.
- **IP economy target**: a winning Standard run lasts ~2.5–4 game years (900–1400 days ≈ 35–60 real minutes) and earns **1200–2000 IP total** (P10–P90 envelope of winning runs; the theoretical all-source ceiling may exceed the band by ≤8%, i.e. ≤2150 — master ledger in `16-balancing.md` BAL-T17); full Doctrine catalog costs ~4200–4800 IP → forces build choices. Upgrade cost tiers: T1 8–14, T2 15–25, T3 26–45, T4 50–80, T5 90–150.
- **Operative pool**: start 2, +1 per relevant Doctrine tier (max 10). Operation durations 5–30 days.

RNG: seeded (`mulberry32`), one stream per subsystem (events, elections, resistance, news) for save-stable determinism.

---

## 7. Systems index (which doc owns what)

| Doc | Owns |
|---|---|
| `02-world-atlas.md` | 24 region full profiles, adjacency graph, routes, chokepoints, regional bonuses, per-region storyline hooks |
| `03-simulation.md` | All formulas: influence/resistance/stability/economy/exposure/cohesion updates, spread graph math, tick pipeline, pseudocode |
| `04-influence-economy.md` | IP sources/sinks, pacing curves per phase, difficulty multipliers, Windfall rules |
| `upgrades/*.md` (10 files) | Full node lists per Doctrine tree: costs, prereqs, branches, trade-offs, hidden synergies, regional modifiers |
| `06-resistance.md` | Cell lifecycle, AI behavior, protest/exposé/reclaim actions, counterplay, leaders |
| `07-politics-elections.md` | Election cycles per region, faction families, popups (vote %, turnout, effects), leadership & policy shifts |
| `08-events-*.md` (4 files) | Random events catalog (≈220 events): triggers, weights, choices, effects |
| `09-news-feed.md` | Headline generator: grammar, 150+ templates, tone rules, ticker/archive behavior |
| `10-ui-screens.md` | Every screen: layout, wireframe, navigation, states |
| `11-ui-components-animation.md` | Component library, tooltips, popups, transitions, map FX, timing curves, haptics/notifications |
| `12-audio.md` | Music states, stingers, SFX inventory, mixing rules |
| `13-meta.md` | Achievements (60+), statistics, save/load, difficulty details, replayability & legacy systems, endgame report |
| `14-tutorial.md` | Onboarding, contextual tips, advisor voice ("The Secretary") |
| `15-architecture.md` | Code modules, data schemas, event bus, save format, implementation order |
| `16-balancing.md` | Consolidated tuning tables; single source for every numeric constant |

---

## 8. Writing rules for all design docs

1. Use canon names exactly (**Orbis, Exposure, Windfall, Flashpoint, Doctrines, Operatives, The Meridian Files, Commission Aletheia**, region names §4).
2. The player is "the Director"; the org is "the organization" (player-named).
3. No real-world countries, parties, religions, companies, or people. No copying any existing game's text or assets.
4. Every mechanic must state: trigger → effect → UI surface → interaction with ≥2 other systems.
5. Numbers belong in tables. Every table that defines tuning values must carry the marker `TUNING:` so `16-balancing.md` can consolidate them.
6. Tone: dry, precise, thriller-flavored. Flavor text ≤2 sentences per item.
7. Mark any decision that extends this canon with a `> New Canon:` blockquote.
