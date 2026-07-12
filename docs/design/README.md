# VEIL — Design Bible

> *Rule everything. Reveal nothing.*

VEIL is an original real-time grand-strategy / influence simulation. The player directs a secret organization on the fictional world of **Orbis**, spreading **Influence** across 24 regions while **Resistance** movements and a global investigation (**Exposure**) race to unmask it. The pacing and accessibility are inspired by pandemic-sim strategy games; the setting, mechanics, art, audio, and code are entirely original.

This directory is the complete pre-implementation design: **~19,400 lines** across 29 documents, internally cross-referenced, with every numeric constant marked `TUNING:` and consolidated in `16-balancing.md`.

## Reading order

| # | Document | What it owns |
|---|---|---|
| 00 | [Canon](00-canon.md) | **Single source of truth** — names, meters, world, victory/defeat, art direction, writing rules |
| 01 | [Glossary](01-glossary.md) | Every canonical term, alphabetical, with owning document |
| 02 | [World Atlas](02-world-atlas.md) | 24 region profiles (all ten stats), adjacency graph, routes, 3 chokepoints, regional bonuses, 72 Notables, storyline hooks, map geometry |
| 03 | [Simulation](03-simulation.md) | Daily tick pipeline, every stat formula, spread model, modifier stack, Reach/Grip/Heat, Operation resolution, determinism (seeded RNG streams) |
| 04 | [Influence Economy](04-influence-economy.md) | IP sources/sinks, Windfall mechanics, pacing curves, objectives system, difficulty multipliers, anti-exploit rules |
| — | [Doctrines](upgrades/) | 10 trees · **152 nodes · 4,613 IP catalog**: [Media](upgrades/media.md) · [Economy](upgrades/economy.md) · [Technology](upgrades/technology.md) · [Intelligence](upgrades/intelligence.md) · [Infrastructure](upgrades/infrastructure.md) · [Diplomacy](upgrades/diplomacy.md) · [Security](upgrades/security.md) · [Administration](upgrades/administration.md) · [Research](upgrades/research.md) · [Culture](upgrades/culture.md) |
| 06 | [Resistance](06-resistance.md) | Cell → Movement → Front lifecycle, spawn/spread/action AI, the hydra principle, counterplay matrix |
| 07 | [Politics & Elections](07-politics-elections.md) | Six faction families, election state machine, polling/turnout math, rigging & backfire, policies, coups & succession |
| 08 | Events (231 total) | [Political & Economic](08-events-political-economic.md) · [Resistance & Security](08-events-resistance-security.md) · [Tech, Media & Culture](08-events-tech-media-culture.md) · [World & Storylines](08-events-world-storylines.md) (incl. one 3-beat chain per region) |
| 09 | [News Feed](09-news-feed.md) | Headline grammar, 160+ templates, three tone registers keyed to Exposure phase, tappable lead stories, anti-repetition |
| 10 | [UI Screens](10-ui-screens.md) | Every screen: wireframes, states, data bindings, pause semantics, popup queue, keyboard map |
| 11 | [Components & Motion](11-ui-components-animation.md) | Design tokens, component states, map FX, motion system, reduced motion, accessibility, sound-cue bindings |
| 12 | [Audio](12-audio.md) | Adaptive music layers, stingers, full SFX cue inventory, mixing/ducking, asset production list |
| 13 | [Meta Systems](13-meta.md) | 66 achievements, statistics, end-of-game report, save/load, difficulty matrix, 7 archetype victories, mutators, Legacy Ledger |
| 14 | [Tutorial](14-tutorial.md) | The Secretary (advisor), 14-step guided flow, 30 contextual tips, FTUE gating, Lexicon, the Morning Brief |
| 15 | [Architecture](15-architecture.md) | TypeScript module map, sim–UI contract, event bus, save schema, content pipeline, testing, 12-milestone roadmap |
| 16 | [Balancing](16-balancing.md) | Every `TUNING:` table consolidated; reconciliations; pacing dashboard; playtest checklist |

## Core loop in one paragraph

Time runs continuously (pause/1×/2×/4×; 1 tick = 1 day). Influence spreads along trade, media, and diplomatic routes — regions shade **green**; Resistance cells emerge and spread — regions shade **red**; contested regions blend amber. Good play yields **Influence Points** (Windfall bubbles, milestones, crises managed, objectives), spent on **Doctrines** (upgrades) and **Operations** (risky active missions run by a limited pool of Operatives). Elections, ~231 events, and a live news ticker reshape regions constantly. Win by holding all 24 regions (**Silent Hegemony**) or 80 % of world population for a year (**Mandate of Silence**) — before **Exposure** reaches 100 % and the world's Reckoning purges the organization.

## Fixed points (do not change casually)

- Run length target: 900–1,400 game days (≈ 35–60 min) on Standard.
- IP earn envelope: median ≈ 1,780, P10–P90 = 1,200–2,000; catalog 4,613 IP → winners buy ~26–30 % of nodes.
- Exposure phases: Quiet (0–39) → Pattern (40–79, The Meridian Files) → Reckoning (80–100, Commission Aletheia).
- All simulation randomness comes from named seeded RNG streams; a run is bit-identical across speeds and save/load.

## Provenance

Interaction patterns (map-as-home-screen, overlay sheets, bubble collection, event popups, news ticker) are inspired by the pacing of the pandemic-strategy genre. All names, text, mechanics, numbers, art direction, and assets in this design are original. No third-party game assets are included in this repository.
