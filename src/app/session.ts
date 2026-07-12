/**
 * Game session — the app-layer owner of the SimState (15-architecture.md §2).
 * rAF-accumulator tick scheduler (ARCH-T02), command dispatch between ticks,
 * subscriber notification for React (useSyncExternalStore), and the event
 * feed consumed by the ticker and popup queue.
 */
import type { Difficulty, OpType } from "../content/types";
import { newGame } from "../core/init";
import { runTick } from "../core/tick/pipeline";
import type { SimEvent, SimState } from "../core/types";
import {
  abortOperation,
  collectWindfallCommand,
  launchOperation,
  validateLaunch,
  opCost,
  type CommandResult,
} from "../core/commands";
import { readSave, writeSave } from "../save/serialize";
import { headlineFor } from "./headlines";

export type Speed = 0 | 1 | 2 | 4;

const TICK_MS: Record<Exclude<Speed, 0>, number> = { 1: 1000, 2: 500, 4: 250 };
const MAX_BURST = 8;

export interface TickerItem {
  id: number;
  day: number;
  text: string;
  tone: "neutral" | "good" | "bad" | "alert";
}

export interface PopupItem {
  id: number;
  kind: "info" | "phase" | "election" | "end";
  title: string;
  body: string;
  event: SimEvent;
}

const AUTOSAVE_KEY = "veil.save.auto";

export class GameSession {
  state: SimState | null = null;
  orgName = "";
  speed: Speed = 0;
  private storedSpeed: Speed = 1;
  private version = 0;
  private listeners = new Set<() => void>();
  private raf = 0;
  private lastTime = 0;
  private accumulator = 0;
  private nextItemId = 1;
  ticker: TickerItem[] = [];
  popups: PopupItem[] = [];
  lastEvents: SimEvent[] = [];

  // ——— store plumbing ———
  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };
  getVersion = (): number => this.version;
  private notify(): void {
    this.version++;
    for (const fn of this.listeners) fn();
  }

  // ——— lifecycle ———
  newGame(orgName: string, difficulty: Difficulty, startRegion: number): void {
    this.orgName = orgName;
    this.state = newGame({
      runSeed: (Math.random() * 0xffffffff) >>> 0, // app-layer seed roll; the sim itself never calls Math.random
      difficulty,
      startRegion,
    });
    this.ticker = [];
    this.popups = [];
    this.pushTicker({
      day: 1,
      text: `${orgName} convenes for the first time. The world does not notice.`,
      tone: "neutral",
    });
    this.setSpeed(1);
    this.notify();
  }

  hydrate(): boolean {
    try {
      const raw = localStorage.getItem(AUTOSAVE_KEY);
      if (!raw) return false;
      const file = readSave(raw);
      this.state = file.sim;
      this.orgName = localStorage.getItem("veil.orgName") ?? "The Organization";
      this.setSpeed(0);
      this.notify();
      return true;
    } catch {
      return false;
    }
  }

  autosave(): void {
    if (!this.state) return;
    try {
      localStorage.setItem(AUTOSAVE_KEY, writeSave(this.state));
      localStorage.setItem("veil.orgName", this.orgName);
    } catch {
      this.pushTicker({ day: this.state.day, text: "The archive refuses the page.", tone: "alert" });
    }
  }

  // ——— scheduler (ARCH-T02) ———
  setSpeed(speed: Speed): void {
    if (speed === 0 && this.speed !== 0) this.storedSpeed = this.speed;
    this.speed = speed;
    this.accumulator = 0;
    this.lastTime = 0;
    if (speed === 0) {
      cancelAnimationFrame(this.raf);
      this.autosave();
    } else {
      cancelAnimationFrame(this.raf);
      this.loop();
    }
    this.notify();
  }

  togglePause(): void {
    this.setSpeed(this.speed === 0 ? this.storedSpeed : 0);
  }

  private loop = (): void => {
    this.raf = requestAnimationFrame((t) => {
      if (this.speed === 0 || !this.state || this.state.ended) return;
      if (this.lastTime === 0) this.lastTime = t;
      this.accumulator += t - this.lastTime;
      this.lastTime = t;
      const interval = TICK_MS[this.speed as 1 | 2 | 4];
      let due = Math.floor(this.accumulator / interval);
      if (due > 0) this.accumulator -= due * interval;
      if (due > MAX_BURST) due = MAX_BURST; // background-tab clamp
      for (let i = 0; i < due && !this.state.ended; i++) this.tickOnce();
      if (due > 0) this.notify();
      this.loop();
    });
  };

  private tickOnce(): void {
    if (!this.state) return;
    const events = runTick(this.state);
    this.lastEvents = events;
    for (const e of events) this.routeEvent(e);
    if (this.state.day % 30 === 0) this.autosave();
    if (this.state.ended) {
      this.setSpeed(0);
      this.autosave();
    }
  }

  private routeEvent(e: SimEvent): void {
    const h = headlineFor(e, this.orgName);
    if (h) this.pushTicker({ day: e.day, ...h });
    if (e.type === "MeridianFilesFormed") {
      this.pushPopup("phase", "THE MERIDIAN FILES", "A cross-border consortium of investigative journalists begins comparing notes. Patterns emerge. From today, everything you do echoes louder.", e);
    } else if (e.type === "CommissionAletheiaConvened") {
      this.pushPopup("phase", "COMMISSION ALETHEIA CONVENES", "A global task force with subpoena power and very good lawyers. The Reckoning has begun — suppress it, or finish before it finishes you.", e);
    } else if (e.type === "ElectionResolved") {
      const region = regionName(e["region"] as number);
      const favorable = e["outcomeClass"] === "favorable";
      this.pushPopup(
        "election",
        `ELECTION REPORT — ${region.toUpperCase()}`,
        favorable
          ? `The count favors interests aligned with yours. Influence in ${region} will grow more freely this cycle.`
          : `A hostile government takes office in ${region}. Expect sharper counter-intelligence and bolder opposition.`,
        e,
      );
    } else if (e.type === "GameEnded") {
      this.pushPopup("end", verdictTitle(e["verdict"] as string), verdictBody(e["verdict"] as string), e);
    }
  }

  private pushTicker(item: Omit<TickerItem, "id">): void {
    this.ticker.push({ ...item, id: this.nextItemId++ });
    if (this.ticker.length > 200) this.ticker.splice(0, this.ticker.length - 200);
  }

  private pushPopup(kind: PopupItem["kind"], title: string, body: string, event: SimEvent): void {
    this.popups.push({ id: this.nextItemId++, kind, title, body, event });
  }

  dismissPopup(id: number): void {
    this.popups = this.popups.filter((p) => p.id !== id);
    this.notify();
  }

  // ——— commands (applied between ticks — JS single thread guarantees it) ———
  launchOp(type: OpType, region: number): CommandResult {
    if (!this.state) return { ok: false, reason: "no session" };
    const res = launchOperation(this.state, type, region, (e) => this.routeEvent(e));
    this.notify();
    return res;
  }
  abortOp(uid: number): CommandResult {
    if (!this.state) return { ok: false, reason: "no session" };
    const res = abortOperation(this.state, uid, (e) => this.routeEvent(e));
    this.notify();
    return res;
  }
  collectWindfall(uid: number): CommandResult {
    if (!this.state) return { ok: false, reason: "no session" };
    const res = collectWindfallCommand(this.state, uid, (e) => this.routeEvent(e));
    this.notify();
    return res;
  }
  validateOp(type: OpType, region: number): CommandResult {
    if (!this.state) return { ok: false, reason: "no session" };
    return validateLaunch(this.state, type, region);
  }
  costOf(type: OpType): number {
    return this.state ? opCost(this.state, type) : 0;
  }
}

import { REGIONS } from "../content/data/regions";
export function regionName(index: number): string {
  return REGIONS[index - 1]?.name ?? `Region ${index}`;
}

function verdictTitle(verdict: string): string {
  switch (verdict) {
    case "Silent Hegemony":
      return "SILENT HEGEMONY";
    case "Mandate of Silence":
      return "MANDATE OF SILENCE";
    case "The Reckoning Completes":
      return "THE RECKONING COMPLETES";
    case "World Collapse":
      return "THE WORLD COMES APART";
    case "Eradication":
      return "ERADICATED";
    default:
      return verdict.toUpperCase();
  }
}

function verdictBody(verdict: string): string {
  switch (verdict) {
    case "Silent Hegemony":
      return "Every region of Orbis now bends toward your table. No parade, no proclamation — just a world that quietly stopped resisting. You win.";
    case "Mandate of Silence":
      return "For a full year, four-fifths of humanity lived under your steady hand and never learned your name. You win.";
    case "The Reckoning Completes":
      return "Commission Aletheia publishes everything. Warrants follow within the hour. The organization ends as a museum exhibit. You lose.";
    case "World Collapse":
      return "Too many regions burned while you built. There is nothing coherent left to rule. You lose.";
    case "Eradication":
      return "The last cell went quiet and no one answered the dead drop. The organization is a rumor now. You lose.";
    default:
      return "";
  }
}
