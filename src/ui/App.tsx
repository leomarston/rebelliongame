/**
 * VEIL UI v0 — the M3/M4 playable shell per 10-ui-screens.md patterns:
 * persistent map home screen, HUD chrome, Org/World sheets, Region panel,
 * queued popups, pre-game flow. The full component library and every screen
 * state land at M9.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Difficulty, OpType } from "../content/types";
import { OPERATIONS } from "../content/data/operations";
import { REGIONS } from "../content/data/regions";
import { dateLabel } from "../core/calendar";
import { derivedState, countControlled, countDominatedPlus } from "../core/derived";
import { pts } from "../core/fixed";
import { operativeCap, freeOperatives } from "../core/tick/operations";
import { computeAggregates } from "../core/tick/globals";
import type { SimState } from "../core/types";
import { phaseIndex } from "../core/types";
import { GameSession, regionName, type Speed } from "../app/session";
import { MapStage } from "../render/map/MapStage";

const session = new GameSession();

type Phase = "title" | "select" | "run";

export default function App() {
  useSyncExternalStore(session.subscribe, session.getVersion);
  const [phase, setPhase] = useState<Phase>("title");
  const [orgName, setOrgName] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Standard");
  const [selectedRegion, setSelectedRegion] = useState<number | null>(null);
  const [sheet, setSheet] = useState<"org" | "world" | null>(null);
  const [pendingStart, setPendingStart] = useState<number | null>(null);
  const mapRef = useRef<MapStage | null>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // Map stage lifecycle
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const stage = new MapStage({
      onRegionTap: (region) => {
        if (phaseRef.current === "select") setPendingStart(region);
        else setSelectedRegion((cur) => (cur === region ? null : region));
      },
      onWindfallTap: (uid) => session.collectWindfall(uid),
      onFlashpointTap: (region) => setSelectedRegion(region),
    });
    mapRef.current = stage;
    void stage.init(host);
    return () => stage.destroy();
  }, []);

  // Push sim state into the renderer on every store change
  useEffect(() => {
    mapRef.current?.update(session.state);
  });

  // Keyboard map (10 §1.5 subset)
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (phaseRef.current !== "run") return;
      if (ev.target instanceof HTMLInputElement) return;
      if (ev.key === " ") {
        ev.preventDefault();
        session.togglePause();
      } else if (ev.key === "1") session.setSpeed(1);
      else if (ev.key === "2") session.setSpeed(2);
      else if (ev.key === "3") session.setSpeed(4);
      else if (ev.key.toLowerCase() === "o") setSheet((s) => (s === "org" ? null : "org"));
      else if (ev.key.toLowerCase() === "w") setSheet((s) => (s === "world" ? null : "world"));
      else if (ev.key === "Escape") {
        setSheet(null);
        setSelectedRegion(null);
      } else if (ev.key.toLowerCase() === "m") {
        setSheet(null);
        setSelectedRegion(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const s = session.state;

  return (
    <>
      <div className="map-host" ref={hostRef} />

      {phase === "title" && (
        <TitleScreen
          orgName={orgName}
          setOrgName={setOrgName}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          onBegin={() => setPhase("select")}
          onContinue={
            localStorage.getItem("veil.save.auto")
              ? () => {
                  if (session.hydrate()) setPhase("run");
                }
              : undefined
          }
        />
      )}

      {phase === "select" && (
        <>
          <div className="select-banner">SELECT YOUR FIRST FOOTHOLD — TAP A REGION</div>
          {pendingStart !== null && (
            <div className="popup-veil">
              <div className="popup">
                <div className="stamp">▣ FIRST FOOTHOLD</div>
                <h1>{regionName(pendingStart)}</h1>
                <p>{startBlurb(pendingStart)}</p>
                <div className="actions">
                  <button className="btn ghost" onClick={() => setPendingStart(null)}>
                    RECONSIDER
                  </button>
                  <button
                    className="btn"
                    onClick={() => {
                      session.newGame(orgName || "The Organization", difficulty, pendingStart);
                      setPendingStart(null);
                      setPhase("run");
                    }}
                  >
                    ESTABLISH
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {phase === "run" && s && (
        <>
          <TopBar s={s} />
          <BottomBar s={s} onOrg={() => setSheet("org")} onWorld={() => setSheet("world")} selectedRegion={selectedRegion} />
          {selectedRegion !== null && !sheet && (
            <RegionPanel s={s} region={selectedRegion} onClose={() => setSelectedRegion(null)} />
          )}
          {sheet === "org" && <OrgSheet s={s} onClose={() => setSheet(null)} />}
          {sheet === "world" && <WorldSheet s={s} onClose={() => setSheet(null)} />}
          {session.popups.length > 0 && <Popup />}
        </>
      )}
    </>
  );
}

// ——— pre-game ———

function TitleScreen(props: {
  orgName: string;
  setOrgName: (v: string) => void;
  difficulty: Difficulty;
  setDifficulty: (d: Difficulty) => void;
  onBegin: () => void;
  onContinue?: () => void;
}) {
  const nameOk = props.orgName.trim().length >= 2 && props.orgName.trim().length <= 24;
  return (
    <div className="pregame">
      <div className="pregame-card">
        <h1>VEIL</h1>
        <div className="tagline">RULE EVERYTHING. REVEAL NOTHING.</div>
        <input
          placeholder="Name your organization"
          value={props.orgName}
          maxLength={24}
          onChange={(e) => props.setOrgName(e.target.value)}
          autoFocus
        />
        <div className="diff-row">
          {(["Casual", "Standard", "Brutal", "Mythic"] as Difficulty[]).map((d) => (
            <button
              key={d}
              className={"diff-btn" + (props.difficulty === d ? " active" : "")}
              onClick={() => props.setDifficulty(d)}
            >
              {d.toUpperCase()}
            </button>
          ))}
        </div>
        <button className="btn" disabled={!nameOk} style={{ opacity: nameOk ? 1 : 0.4, width: "100%" }} onClick={props.onBegin}>
          BEGIN THE QUIET WORK
        </button>
        {props.onContinue && (
          <button className="btn ghost" style={{ width: "100%", marginTop: 10 }} onClick={props.onContinue}>
            CONTINUE
          </button>
        )}
        <div className="hint">
          The Syndicate archetype · a finance web with a taste for windfalls.
          <br />
          Archetypes 2–7 unlock through victories.
        </div>
      </div>
    </div>
  );
}

function startBlurb(region: number): string {
  const rd = REGIONS[region - 1]!;
  return `${rd.name}, ${rd.continent}. Population ${rd.start.populationM}M · Stability ${rd.start.stability} · Intelligence Activity ${rd.start.intelligenceActivity} · Development Tier ${rd.start.developmentTier}. The first office opens quietly here.`;
}

// ——— HUD ———

function TopBar({ s }: { s: SimState }) {
  const last = session.ticker[session.ticker.length - 1];
  return (
    <div className="hud-top">
      <div className="ticker" title="The wire — full archive arrives with the news desk milestone">
        {last ? <span className={`tone-${last.tone}`}>◈ {last.text}</span> : <span>◈ The wire is quiet.</span>}
      </div>
      <div className="datebox">
        <span className="date">{dateLabel(s.day)}</span>
        {([0, 1, 2, 4] as Speed[]).map((sp) => (
          <button
            key={sp}
            className={"speed-btn" + (session.speed === sp ? " active" : "")}
            onClick={() => session.setSpeed(sp)}
          >
            {sp === 0 ? "❚❚" : sp === 1 ? "▶" : sp === 2 ? "▶▶" : "▶▶▶"}
          </button>
        ))}
      </div>
    </div>
  );
}

function BottomBar(props: { s: SimState; onOrg: () => void; onWorld: () => void; selectedRegion: number | null }) {
  const { s } = props;
  const exposure = pts(s.globals.exposure);
  const phaseName = ["The Quiet Phase", "The Pattern Phase", "THE RECKONING"][phaseIndex(s)];
  return (
    <div className="hud-bottom">
      <button className="big-nav" onClick={props.onOrg}>
        ORG
      </button>
      <div className="chip ip">
        <span className="label">Influence Points</span>
        <span className="value">{s.globals.ip}</span>
      </div>
      <div className="center-pill">
        {props.selectedRegion
          ? `${regionName(props.selectedRegion)} — ${derivedState(s.regions[props.selectedRegion - 1]!)}`
          : `${countDominatedPlus(s)}/24 dominated · ${countControlled(s)} controlled · ${phaseName}`}
      </div>
      <div className={"chip exposure" + (exposure >= 70 ? " warm" : "")}>
        <span className="label">Exposure</span>
        <span className="value">{exposure.toFixed(1)}%</span>
      </div>
      <button className="big-nav" onClick={props.onWorld}>
        WORLD
      </button>
    </div>
  );
}

// ——— Region panel (S-07 v0) ———

const STAT_COLORS: Record<string, string> = {
  influence: "var(--green)",
  resistance: "var(--crimson)",
  stability: "var(--teal)",
  economy: "var(--gold)",
  infrastructure: "var(--gold)",
  publicConfidence: "var(--teal)",
  intelligenceActivity: "var(--crimson)",
};

function StatBar({ name, value, color }: { name: string; value: number; color: string }) {
  return (
    <div className="stat-row">
      <span className="name">{name}</span>
      <div className="bar">
        <div style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="num">{value.toFixed(1)}</span>
    </div>
  );
}

function RegionPanel({ s, region, onClose }: { s: SimState; region: number; onClose: () => void }) {
  const r = s.regions[region - 1]!;
  const rd = REGIONS[region - 1]!;
  const st = derivedState(r);
  const tierName = ["—", "Cell", "Movement", "Front"][r.resistanceTier];
  const groundwork = pts(s.groundwork[region - 1]!);
  return (
    <div className="region-panel">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>{rd.name}</h2>
        <button className="btn ghost" onClick={onClose} style={{ padding: "2px 10px" }}>
          ✕
        </button>
      </div>
      <div style={{ fontSize: 12, color: "var(--text-low)" }}>
        {rd.continent} · {rd.start.populationM}M · Development Tier {r.devTier}
      </div>
      <span className="state-chip" style={{ color: stateColor(st), borderColor: stateColor(st) }}>
        {st}
      </span>

      <StatBar name="Influence" value={pts(r.stats.influence)} color={STAT_COLORS.influence!} />
      <StatBar name="Resistance" value={pts(r.stats.resistance)} color={STAT_COLORS.resistance!} />
      {r.resistanceTier > 0 && <div className="op-reason">Opposition tier: {tierName}</div>}
      <StatBar name="Stability" value={pts(r.stats.stability)} color={STAT_COLORS.stability!} />
      <StatBar name="Economy" value={pts(r.stats.economy)} color={STAT_COLORS.economy!} />
      <StatBar name="Infrastructure" value={pts(r.stats.infrastructure)} color={STAT_COLORS.infrastructure!} />
      <StatBar name="Public Confidence" value={pts(r.stats.publicConfidence)} color={STAT_COLORS.publicConfidence!} />
      <StatBar name="Intelligence Activity" value={pts(r.stats.intelligenceActivity)} color={STAT_COLORS.intelligenceActivity!} />
      {r.stats.influence === 0 && groundwork > 0 && (
        <div className="op-reason">Groundwork {groundwork.toFixed(0)}% — a foothold forms at 100</div>
      )}
      {r.activeEventIds.length > 0 && (
        <div className="op-reason">Regional events: {r.activeEventIds.join(", ")}</div>
      )}

      <h3 className="section">Operations</h3>
      {OPERATIONS.map((op) => {
        const valid = session.validateOp(op.type, region);
        const cost = session.costOf(op.type);
        return (
          <div key={op.type}>
            <button className="op-btn" disabled={!valid.ok} onClick={() => session.launchOp(op.type, region)}>
              <span>{op.type}</span>
              <span className="cost">{cost} IP · {op.durationDays}d</span>
            </button>
            {!valid.ok && <div className="op-reason">{valid.reason}</div>}
          </div>
        );
      })}
    </div>
  );
}

function stateColor(st: string): string {
  switch (st) {
    case "Controlled":
    case "Dominated":
      return "var(--green)";
    case "Defiant":
    case "Liberated":
      return "var(--crimson)";
    case "Contested":
      return "var(--amber)";
    case "Collapse":
      return "var(--text-low)";
    default:
      return "var(--text-mid)";
  }
}

// ——— Org sheet (S-05 v0) ———

function OrgSheet({ s, onClose }: { s: SimState; onClose: () => void }) {
  const [tab, setTab] = useState<"overview" | "operations">("overview");
  const agg = computeAggregates(s);
  return (
    <div className="sheet">
      <div className="sheet-tabs">
        <div className={"sheet-tab" + (tab === "overview" ? " active" : "")} onClick={() => setTab("overview")}>
          OVERVIEW
        </div>
        <div className="sheet-tab locked" title="Arrives with the doctrine milestone">
          NETWORK
        </div>
        <div className={"sheet-tab" + (tab === "operations" ? " active" : "")} onClick={() => setTab("operations")}>
          OPERATIONS
        </div>
        <div className="sheet-tab locked" title="Arrives with the doctrine milestone">
          DOCTRINES
        </div>
        <div className="sheet-close" onClick={onClose}>
          ✕
        </div>
      </div>
      <div className="sheet-body">
        {tab === "overview" && (
          <>
            <h2 style={{ fontFamily: "var(--font-display)", letterSpacing: 2 }}>{session.orgName}</h2>
            <div style={{ color: "var(--text-low)", fontSize: 12, marginBottom: 18 }}>
              {s.meta.archetype} · {s.meta.difficulty} · Day {s.day} · Operating Tier {s.globals.orgTier}
            </div>
            <StatBar name="Reach" value={agg.reach} color="var(--green)" />
            <StatBar name="Grip" value={agg.grip} color="var(--teal)" />
            <StatBar name="Heat" value={agg.heat} color="var(--crimson)" />
            <h3 className="section">Internal</h3>
            <StatBar name="Cohesion" value={pts(s.globals.cohesion)} color="var(--gold)" />
            <div className="hint">
              Low Cohesion springs leaks (below 40) and defections (below 25). Running many operations
              stretches the organization thin; a funded treasury (IP ≥ 100) steadies it.
            </div>
          </>
        )}
        {tab === "operations" && (
          <>
            <h3 className="section">Operatives</h3>
            <div style={{ marginBottom: 14 }}>
              {Array.from({ length: operativeCap(s) }).map((_, i) => {
                const busy = i < s.ops.length;
                const disabled = i >= operativeCap(s) - s.globals.operativeDisabledUntil.length;
                return <span key={i} className={"slot-token" + (busy ? " busy" : disabled ? " disabled" : "")} />;
              })}
              <span style={{ fontSize: 12, color: "var(--text-low)", marginLeft: 8 }}>
                {freeOperatives(s)} free of {operativeCap(s)}
              </span>
            </div>
            <h3 className="section">Active operations</h3>
            {s.ops.length === 0 && <div className="hint">No operations in flight. Launch from a region panel.</div>}
            {s.ops.map((op) => (
              <div key={op.uid} className="op-btn" style={{ cursor: "default" }}>
                <span>
                  {op.type} — {regionName(op.region)}
                </span>
                <span className="cost">
                  day {op.progress}/{op.duration}
                  {op.progress <= 1 && (
                    <button className="btn ghost" style={{ marginLeft: 10, padding: "2px 8px" }} onClick={() => session.abortOp(op.uid)}>
                      recall
                    </button>
                  )}
                </span>
              </div>
            ))}
            <h3 className="section">Pending exposure spikes</h3>
            {s.queues.pendingSpikes.filter((sp) => sp.region !== 0).length === 0 && (
              <div className="hint">No burned assets awaiting extraction.</div>
            )}
            {s.queues.pendingSpikes
              .filter((sp) => sp.region !== 0)
              .map((sp) => (
                <div key={sp.uid} className="op-reason" style={{ color: "var(--crimson)" }}>
                  Burned asset — +{sp.amount.toFixed(0)} Exposure on day {sp.dueDay}
                  {sp.suspendedByOp ? " (extraction in flight)" : ` — Extraction available in ${regionName(sp.region)}`}
                </div>
              ))}
          </>
        )}
      </div>
    </div>
  );
}

// ——— World sheet (S-06 v0) ———

function WorldSheet({ s, onClose }: { s: SimState; onClose: () => void }) {
  const [tab, setTab] = useState<"world" | "reckoning">("world");
  const exposure = pts(s.globals.exposure);
  const pi = phaseIndex(s);
  const counts: Record<string, number> = {};
  for (const r of s.regions) counts[derivedState(r)] = (counts[derivedState(r)] ?? 0) + 1;
  let controlledPop = 0;
  let totalPop = 0;
  for (const r of s.regions) {
    totalPop += r.populationTenthM;
    if (derivedState(r) === "Controlled") controlledPop += r.populationTenthM;
  }
  return (
    <div className="sheet">
      <div className="sheet-tabs">
        <div className={"sheet-tab" + (tab === "world" ? " active" : "")} onClick={() => setTab("world")}>
          WORLD
        </div>
        <div className={"sheet-tab" + (tab === "reckoning" ? " active" : "")} onClick={() => setTab("reckoning")}>
          RECKONING
        </div>
        <div className="sheet-tab locked" title="Graphs arrive with the statistics milestone">
          DATA
        </div>
        <div className="sheet-close" onClick={onClose}>
          ✕
        </div>
      </div>
      <div className="sheet-body">
        {tab === "world" && (
          <>
            <StatBar name="World Stability Index" value={pts(s.globals.wsi)} color="var(--teal)" />
            <div className="hint" style={{ marginBottom: 16 }}>
              Population under full control: {((controlledPop / totalPop) * 100).toFixed(1)}% — the Mandate of
              Silence requires 80% for a full year with Exposure below 50.
            </div>
            <h3 className="section">Regions by state</h3>
            {Object.entries(counts)
              .sort((a, b) => b[1] - a[1])
              .map(([st, n]) => (
                <div key={st} className="stat-row">
                  <span className="name" style={{ color: stateColor(st) }}>
                    {st}
                  </span>
                  <span className="num">{n}</span>
                </div>
              ))}
          </>
        )}
        {tab === "reckoning" && (
          <>
            <h2 style={{ fontFamily: "var(--font-display)" }}>
              {["The Quiet Phase", "The Pattern Phase", "The Reckoning"][pi]}
            </h2>
            <StatBar name="Exposure" value={exposure} color="var(--crimson)" />
            <div className="hint" style={{ lineHeight: 1.7 }}>
              {pi === 0 &&
                "Investigations remain local and containable. The Meridian Files consortium forms when Exposure reaches 40 — from then on, every gain accelerates by a quarter, permanently."}
              {pi === 1 &&
                `The Meridian Files (formed day ${s.ratchets.meridianDay}) compare notes across borders. All Exposure gains run ×1.25. Commission Aletheia convenes at 80.`}
              {pi === 2 &&
                `Commission Aletheia (convened day ${s.ratchets.aletheiaDay}) works actively: +0.20 Exposure per day while the meter holds above 78, unless suppressed. At 100, the purge.`}
            </div>
            <h3 className="section">Standing sources</h3>
            <div className="op-reason">
              Heat converts to Exposure at 0.004%/day per point. Wealthy free presses drip while uncontrolled.
              Failed operations, exposés, and leaks spike it. Disinformation and doctrine work suppress it — the
              meter can never fall faster than 0.5/day.
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ——— Popups (S-09 v0: one visible, FIFO) ———

function Popup() {
  const p = session.popups[0]!;
  return (
    <div className="popup-veil">
      <div className="popup">
        <div className="stamp">
          ▣ {p.kind === "election" ? "ELECTION REPORT" : p.kind === "phase" ? "GLOBAL DEVELOPMENT" : p.kind === "end" ? "FINAL REPORT" : "BULLETIN"} — {dateLabel(p.event.day)}
        </div>
        <h1>{p.title}</h1>
        <p>{p.body}</p>
        <div className="actions">
          <button className="btn" onClick={() => session.dismissPopup(p.id)}>
            {p.kind === "end" ? "CLOSE THE FILE" : "ACKNOWLEDGE"}
          </button>
        </div>
      </div>
    </div>
  );
}
