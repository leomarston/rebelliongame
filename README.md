# VEIL

> *Rule everything. Reveal nothing.*

An original real-time grand-strategy / influence simulation for the web. You direct a secret organization on the fictional world of **Orbis** — expanding influence across 24 regions, steering elections, weathering scandals and disasters, and suppressing resistance movements, all while a slow-burning global investigation races to expose you.

Inspired by the pacing and accessibility of pandemic-sim strategy games; entirely original in setting, mechanics, art, audio, and code.

## Status

**Design phase complete.** The full pre-implementation design bible lives in [`docs/design/`](docs/design/README.md) — ~19,400 lines covering the world atlas, deterministic simulation math, the Influence Point economy, 10 doctrine trees (152 upgrades), the resistance and election systems, 231 events, the news generator, every UI screen and animation, audio, meta systems, tutorial, technical architecture, and a consolidated balancing reference.

Implementation follows the 12-milestone roadmap in [`docs/design/15-architecture.md`](docs/design/15-architecture.md):
TypeScript + Vite, PixiJS map canvas with a DOM overlay UI, Howler audio, deterministic seeded simulation, localStorage saves. No server required.

## Repository layout

```
docs/design/          the design bible (start at README.md / 00-canon.md)
docs/design/upgrades/ the ten Doctrine trees
```
