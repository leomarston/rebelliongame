/**
 * The map stage — PixiJS renderer for the world of Orbis (15 §6).
 * Layers bottom-to-top: geography (routes), fills, rims, fx, bubbles, labels.
 * The renderer holds zero authoritative state; it reads the SimState each
 * update and tweens presentation only (800 ms recolors per canon §5.6).
 */
import { Application, Container, Graphics, Polygon, Text } from "pixi.js";
import type { SimState } from "../../core/types";
import { derivedState, type DerivedState } from "../../core/derived";
import { REGION_SHAPES, WORLD_SIZE } from "./geometry";
import { RESOLVED_EDGES } from "../../core/tick/spread";

// Canon §5.6 map color language
const STATE_COLORS: Record<DerivedState, number> = {
  Untouched: 0x5b6472,
  Foothold: 0x79a884,
  Entrenched: 0x4e9e63,
  Dominated: 0x2e7d4f,
  Controlled: 0x1f6b43,
  Contested: 0xd68f3c,
  Defiant: 0xb0413e,
  Liberated: 0xd64541,
  Collapse: 0x3a3f47,
};
const GOLD = 0xc9a227;
const OCEAN = 0x10141b;
const STROKE = 0x0d0f13;
const RECOLOR_MS = 800;

interface RegionView {
  g: Graphics;
  rim: Graphics;
  label: Text;
  from: number;
  to: number;
  t0: number;
  controlled: boolean;
}

export interface MapCallbacks {
  onRegionTap: (region: number) => void;
  onWindfallTap: (uid: number) => void;
  onFlashpointTap: (region: number) => void;
}

function lerpColor(a: number, b: number, t: number): number {
  const ar = (a >> 16) & 0xff, ag = (a >> 8) & 0xff, ab = a & 0xff;
  const br = (b >> 16) & 0xff, bg = (b >> 8) & 0xff, bb = b & 0xff;
  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease-in-out
  return (
    (Math.round(ar + (br - ar) * e) << 16) |
    (Math.round(ag + (bg - ag) * e) << 8) |
    Math.round(ab + (bb - ab) * e)
  );
}

export class MapStage {
  app = new Application();
  world = new Container();
  private fills = new Container();
  private rims = new Container();
  private routes = new Graphics();
  private bubbles = new Container();
  private labels = new Container();
  private regions = new Map<number, RegionView>();
  private markers = new Map<string, Graphics>();
  private cb: MapCallbacks;
  private dragging = false;
  private dragStart = { x: 0, y: 0, wx: 0, wy: 0 };
  private lastState: SimState | null = null;
  private disposed = false;

  constructor(cb: MapCallbacks) {
    this.cb = cb;
  }

  async init(host: HTMLElement): Promise<void> {
    await this.app.init({
      background: OCEAN,
      resizeTo: host,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(2, globalThis.devicePixelRatio || 1),
    });
    if (this.disposed) {
      this.app.destroy(true);
      return;
    }
    host.appendChild(this.app.canvas);

    this.world.addChild(this.routes, this.fills, this.rims, this.bubbles, this.labels);
    this.app.stage.addChild(this.world);

    this.drawRoutes();
    for (const shape of REGION_SHAPES) {
      const g = new Graphics();
      g.eventMode = "static";
      g.cursor = "pointer";
      g.hitArea = new Polygon(shape.points);
      g.on("pointertap", () => {
        if (!this.dragMoved()) this.cb.onRegionTap(shape.index);
      });
      this.fills.addChild(g);

      const rim = new Graphics();
      rim.visible = false;
      this.rims.addChild(rim);

      const label = new Text({
        text: shapeName(shape.index),
        style: {
          fontFamily: "Georgia, serif",
          fontSize: 15,
          fill: 0xe8e2d0,
          letterSpacing: 1,
          dropShadow: { distance: 1, blur: 2, alpha: 0.8, color: 0x000000 },
        },
      });
      label.anchor.set(0.5);
      label.position.set(shape.cx, shape.cy);
      label.alpha = 0.82;
      this.labels.addChild(label);

      this.regions.set(shape.index, {
        g,
        rim,
        label,
        from: STATE_COLORS.Untouched,
        to: STATE_COLORS.Untouched,
        t0: 0,
        controlled: false,
      });
      this.paintRegion(shape.index, STATE_COLORS.Untouched);
    }

    this.fitWorld(host);
    this.bindNavigation();
    this.app.ticker.add(() => this.frame());
    this.update(this.lastState); // catch up on any state that arrived during async init
  }

  private drawRoutes(): void {
    const byIndex = new Map(REGION_SHAPES.map((s) => [s.index, s]));
    for (const e of RESOLVED_EDGES) {
      const a = byIndex.get(e.a)!;
      const b = byIndex.get(e.b)!;
      const isLand = e.w === 1;
      this.routes.moveTo(a.cx, a.cy).lineTo(b.cx, b.cy).stroke({
        width: isLand ? 0 : 1.2,
        color: e.chokepoint ? GOLD : 0x2e8f9e,
        alpha: isLand ? 0 : 0.22,
      });
    }
  }

  private fitWorld(host: HTMLElement): void {
    const scale = Math.min(host.clientWidth / WORLD_SIZE.w, host.clientHeight / WORLD_SIZE.h);
    this.world.scale.set(scale);
    this.world.position.set(
      (host.clientWidth - WORLD_SIZE.w * scale) / 2,
      (host.clientHeight - WORLD_SIZE.h * scale) / 2,
    );
  }

  private moved = 0;
  private bindNavigation(): void {
    // Pan at the DOM level: a stage-level hitArea would block child hit-testing.
    const canvas = this.app.canvas;
    canvas.addEventListener("pointerdown", (ev) => {
      this.dragging = true;
      this.moved = 0;
      this.dragStart = { x: ev.clientX, y: ev.clientY, wx: this.world.x, wy: this.world.y };
    });
    canvas.addEventListener("pointermove", (ev) => {
      if (!this.dragging) return;
      const dx = ev.clientX - this.dragStart.x;
      const dy = ev.clientY - this.dragStart.y;
      this.moved = Math.max(this.moved, Math.abs(dx) + Math.abs(dy));
      if (this.moved > 8) {
        this.world.x = this.dragStart.wx + dx;
        this.world.y = this.dragStart.wy + dy;
      }
    });
    const end = () => (this.dragging = false);
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointerleave", end);
    this.app.canvas.addEventListener(
      "wheel",
      (ev) => {
        ev.preventDefault();
        const factor = ev.deltaY < 0 ? 1.12 : 1 / 1.12;
        const ns = Math.max(0.5, Math.min(3.0, this.world.scale.x * factor));
        const r = this.app.canvas.getBoundingClientRect();
        const px = ev.clientX - r.left;
        const py = ev.clientY - r.top;
        const wx = (px - this.world.x) / this.world.scale.x;
        const wy = (py - this.world.y) / this.world.scale.y;
        this.world.scale.set(ns);
        this.world.position.set(px - wx * ns, py - wy * ns);
      },
      { passive: false },
    );
  }

  private dragMoved(): boolean {
    return this.moved > 8; // a pan gesture must not end as a region tap
  }

  /** Called by the app layer after each notify. */
  update(state: SimState | null): void {
    this.lastState = state;
    if (this.regions.size === 0) return; // init() not finished yet
    const now = performance.now();
    for (const shape of REGION_SHAPES) {
      const v = this.regions.get(shape.index)!;
      const st = state ? derivedState(state.regions[shape.index - 1]!) : "Untouched";
      const target = STATE_COLORS[st];
      if (target !== v.to) {
        v.from = v.to === v.from ? v.to : lerpColor(v.from, v.to, Math.min(1, (now - v.t0) / RECOLOR_MS));
        v.to = target;
        v.t0 = now;
      }
      v.controlled = st === "Controlled";
    }
    this.syncMarkers(state);
  }

  private paintRegion(index: number, color: number): void {
    const shape = REGION_SHAPES.find((s) => s.index === index)!;
    const v = this.regions.get(index)!;
    v.g.clear();
    v.g.poly(shape.points).fill(color).stroke({ width: 2, color: STROKE, alpha: 0.9 });
    v.rim.clear();
    if (v.controlled) {
      v.rim.visible = true;
      v.rim.poly(shape.points).stroke({ width: 3.5, color: GOLD, alpha: 0.95 });
    } else {
      v.rim.visible = false;
    }
  }

  private syncMarkers(state: SimState | null): void {
    const wanted = new Set<string>();
    if (state) {
      for (const w of state.windfalls) wanted.add(`w:${w.uid}`);
      for (const f of state.flashpoints) wanted.add(`f:${f.region}`);
    }
    for (const [key, g] of this.markers) {
      if (!wanted.has(key)) {
        g.destroy();
        this.markers.delete(key);
      }
    }
    if (!state) return;
    for (const w of state.windfalls) {
      const key = `w:${w.uid}`;
      if (this.markers.has(key)) continue;
      const shape = REGION_SHAPES.find((s) => s.index === w.region)!;
      const g = new Graphics();
      g.circle(0, 0, 14).fill({ color: GOLD, alpha: 0.95 }).stroke({ width: 3, color: 0xfff2c0, alpha: 0.9 });
      g.circle(0, 0, 5).fill(0xfff2c0);
      g.position.set(shape.cx + 26, shape.cy - 20);
      g.eventMode = "static";
      g.cursor = "pointer";
      g.on("pointertap", () => this.cb.onWindfallTap(w.uid));
      this.bubbles.addChild(g);
      this.markers.set(key, g);
    }
    for (const f of state.flashpoints) {
      const key = `f:${f.region}`;
      if (this.markers.has(key)) continue;
      const shape = REGION_SHAPES.find((s) => s.index === f.region)!;
      const g = new Graphics();
      g.circle(0, 0, 12).fill({ color: 0xd64541, alpha: 0.75 }).stroke({ width: 2.5, color: 0xff8a80, alpha: 0.9 });
      g.position.set(shape.cx - 26, shape.cy - 20);
      g.eventMode = "static";
      g.cursor = "pointer";
      g.on("pointertap", () => this.cb.onFlashpointTap(f.region));
      this.bubbles.addChild(g);
      this.markers.set(key, g);
    }
  }

  /** Per-frame: advance color tweens and marker pulses. */
  private frame(): void {
    const now = performance.now();
    for (const shape of REGION_SHAPES) {
      const v = this.regions.get(shape.index)!;
      const t = Math.min(1, (now - v.t0) / RECOLOR_MS);
      const color = t >= 1 ? v.to : lerpColor(v.from, v.to, t);
      this.paintRegionCached(shape.index, color);
    }
    // Windfall breathe / Flashpoint pulse — the only pulsing elements (canon §5.6)
    const s = Math.sin(now / 300) * 0.1;
    for (const [key, g] of this.markers) {
      g.scale.set(key.startsWith("w:") ? 1 + s : 1 + Math.max(0, s) * 1.6);
    }
  }

  private lastPainted = new Map<number, number>();
  private paintRegionCached(index: number, color: number): void {
    const v = this.regions.get(index)!;
    const cacheKey = color * 2 + (v.controlled ? 1 : 0);
    if (this.lastPainted.get(index) === cacheKey) return;
    this.lastPainted.set(index, cacheKey);
    this.paintRegion(index, color);
  }

  destroy(): void {
    this.disposed = true;
    if (this.app.renderer) this.app.destroy(true, { children: true });
  }

  get state(): SimState | null {
    return this.lastState;
  }
}

import { REGIONS } from "../../content/data/regions";
function shapeName(index: number): string {
  return REGIONS[index - 1]!.name.toUpperCase();
}
