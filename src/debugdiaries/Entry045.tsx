// Debug Diaries · Entry 045 "Host Agent" (Crashes) — the Azure Storage multi-region outage, 13–14 Dec 2026 (~11 h).
// Facts (Microsoft Azure status history, tracking ID YG6T-SK8, as reported by The Register, Verdict/Yahoo Finance and
// Hardware Busters; IndiGo impact via Deccan Herald / Inc42): from ~17:20 UTC on 13 Dec a subset of Azure Storage clusters in
// many regions failed; VMs, Azure SQL Database, Cosmos DB, Key Vault, App Service etc. saw failures. The Host Agent (RDAgent)
// on storage servers was unexpectedly terminating or failing to start; Microsoft found "indications of memory corruption"
// and suspected a recent software or configuration change (preliminary; root cause not yet confirmed, PIR due). Microsoft:
// no evidence of a cybersecurity event. ~19:20 UTC deployments paused, new failures stabilised; ~20:11 a recovery procedure
// (clear agent state, restart without full reboot, reset health) validated, then rolled out; ~97.8% of affected storage
// nodes back by 00:28 UTC 14 Dec; mitigated 04:30 UTC. Paired regions failed together, so failover was not a safe escape.
// IndiGo cancelled hundreds of flights (reports range ~230–290). Server tiles, memory cells and meter are illustrative.
// Voice: scripts/audio/sarvam_tts.py (calm defaults, pace 0.95), tighten.py defaults. CSS-only transitions.
import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame, Easing} from "remotion";
import {TransitionSeries, linearTiming, springTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {clockWipe} from "@remotion/transitions/clock-wipe";
import {wipe} from "@remotion/transitions/wipe";
import {flip} from "@remotion/transitions/flip";
import {C, MONO, SANS, clamp, out, typed, Hud} from "./cine";
import {GlassBg, Grain, Glass, Marker, Reveal, LiveChip, Push} from "./glass";
import {Slab, Shadow} from "./depth";
import {glitch} from "./tseries";

const T = (s: number) => Math.round(s * 30);
const CUTS = [0, 11.06, 22.71, 33.68, 44.69, 58.68].map(T);
export const E45_TOTAL = T(63.3) + 30;
const TR = 14;
const AMBER = "#FFD27A";
const label: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.dim};
const head: React.CSSProperties = {position: "absolute", left: 64, right: 90, top: 270};
const big: React.CSSProperties = {fontFamily: SANS, fontWeight: 900, fontStretch: "74%", textTransform: "uppercase", lineHeight: 1.02};

// 3D server rack: rows of extruded blades, each ok → down at a given frame
const Rack: React.FC<{n: number; downAt: (i: number) => number; upAt?: (i: number) => number}> = ({n, downAt, upAt = () => 1e9}) => {
  const f = useCurrentFrame();
  return (
    <div style={{perspective: 1700, display: "grid", placeItems: "center"}}>
      <div style={{transformStyle: "preserve-3d", transform: `rotateX(48deg) rotateZ(${-22 + Math.sin(f / 50) * 4}deg)`, display: "grid", gridTemplateColumns: "repeat(6, 70px)", gap: 18, padding: 26, borderRadius: 22, background: "rgba(255,255,255,.04)", border: "2px solid rgba(255,255,255,.08)"}}>
        {Array.from({length: n}).map((_, i) => {
          const down = f > downAt(i) && f < upAt(i);
          const col = down ? C.bug : C.g;
          const h = down ? 10 : 36 + random(`r${i}`) * 34;
          return (
            <div key={i} style={{position: "relative", width: 70, height: 46, transformStyle: "preserve-3d"}}>
              {Array.from({length: 5}).map((_, k) => (
                <div key={k} style={{position: "absolute", inset: 0, borderRadius: 8, background: down ? "#4A2420" : "#1E3527", transform: `translateZ(${(k / 4) * h}px)`}} />
              ))}
              <div style={{position: "absolute", inset: 0, borderRadius: 8, background: col, opacity: 0.92, transform: `translateZ(${h + 1}px)`, boxShadow: `0 0 24px ${col}88`}} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ================= 1 · symptom =================
const SERVICES: [string, number][] = [["Virtual Machines", 4.2], ["SQL Database", 4.9], ["Key Vault", 5.6], ["Cosmos DB", 6.4], ["App Service", 6.7], ["Backup", 7.0]];
const Symptom: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  return (
    <AbsoluteFill>
      <GlassBg />
      <Push len={T(11.5)}>
        <div style={{...head, top: 255}}><LiveChip text="INCIDENT · 13 DEC 2026 · ~17:20 UTC" /></div>
        <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
          <Reveal at={L(1.5)} size={80}>Cloud apps</Reveal>
          {f > L(2.4) ? <Reveal at={L(2.5)} size={80} color={C.bug} style={{marginTop: 4}}>started failing.</Reveal> : null}
        </div>
        <div style={{position: "absolute", left: 0, right: 0, top: 600, display: "grid", placeItems: "center", opacity: out(f, L(0.3), L(0.9))}}>
          <Slab w={920} h={560} d={46} rx={-8} ry={Math.sin(f / 45) * 8} color="#1A1C21" radius={34} glow={f > L(6.4) ? C.bug : undefined}
            front={<div style={{width: "100%", height: "100%", padding: "28px 36px", boxSizing: "border-box"}}>
              <div style={{display: "flex", alignItems: "center"}}>
                <div style={label}>CLOUD STATUS · SERVICES</div>
                <div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: f > L(6.4) ? C.bug : C.dim}}>{f > L(6.4) ? "errors everywhere" : "all green"}</div>
              </div>
              <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 26}}>
                {SERVICES.map(([n, at]) => {
                  const bad = f > L(at);
                  const p = out(f, L(at), L(at) + 8);
                  return (
                    <div key={n} style={{display: "flex", alignItems: "center", gap: 14, padding: "20px 20px", borderRadius: 16, background: bad ? `${C.bug}1A` : "rgba(255,255,255,.04)", border: `1.5px solid ${bad ? C.bug : C.line}`, transform: `scale(${1 + Math.sin(p * Math.PI) * 0.06})`}}>
                      <span style={{width: 16, height: 16, borderRadius: 8, background: bad ? C.bug : C.g}} />
                      <span style={{fontFamily: MONO, fontSize: 27, fontWeight: 700}}>{n}</span>
                      <span style={{marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: bad ? C.bug : C.g}}>{bad ? "ERR" : "OK"}</span>
                    </div>
                  );
                })}
              </div>
            </div>} />
          <Shadow w={820} style={{marginTop: 26}} />
        </div>
        {f > L(7.45) ? (
          <div style={{position: "absolute", left: 64, right: 90, top: 1260, opacity: out(f, L(7.48), L(7.9)), transform: `translateY(${(1 - out(f, L(7.48), L(7.9))) * 50}px)`}}>
            <Glass glow={f > L(8.6) ? C.bug : undefined} style={{borderLeft: `8px solid ${C.bug}`}}>
              <div style={label}>✈ DEPARTURES · INDIA</div>
              {["IndiGo   07:40", "IndiGo   08:15", "IndiGo   09:05"].map((r, i) => (
                <div key={r} style={{display: "flex", fontFamily: MONO, fontSize: 32, marginTop: 10}}>
                  <span>{r}</span>
                  <span style={{marginLeft: "auto", color: C.bug, fontWeight: 800}}>{f > L(8.7) + i * 5 ? "CANCELLED" : "· · ·"}</span>
                </div>
              ))}
              <div style={{fontFamily: MONO, fontSize: 18, color: C.dim, marginTop: 10}}>hundreds of flights cancelled (rows illustrative)</div>
            </Glass>
          </div>
        ) : null}
      </Push>
    </AbsoluteFill>
  );
};

// ================= 2 · investigate =================
const Investigate: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const chain: [string, number, string][] = [["app", 11.2, C.bug], ["VM · database", 11.9, C.bug], ["STORAGE", 12.6, C.bug]];
  const flick = f > L(17.6) ? (Math.floor(f / 7) % 3 === 0 ? 0.25 : 1) : 1;
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>STEP 1 · FOLLOW THE ERRORS</div>
        <div style={{display: "flex", alignItems: "center", gap: 12, marginTop: 22}}>
          {chain.map(([t, at, col], i) => (
            <React.Fragment key={t}>
              <div style={{opacity: out(f, L(at), L(at) + 7), padding: "16px 22px", borderRadius: 16, border: `2px solid ${i === 2 ? col : C.line}`, background: i === 2 ? `${col}22` : "rgba(255,255,255,.04)", fontFamily: MONO, fontSize: i === 2 ? 34 : 28, fontWeight: 800, color: i === 2 ? col : C.text}}>{t}</div>
              {i < 2 ? <span style={{fontFamily: MONO, fontSize: 34, color: C.dim, opacity: out(f, L(at) + 6, L(at) + 12)}}>→</span> : null}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 520, display: "grid", placeItems: "center", opacity: out(f, L(14.0), L(14.5))}}>
        <Slab w={900} h={560} d={60} rx={-10} ry={Math.sin(f / 50) * 9} color="#1A1C21" radius={30} glow={f > L(17.6) ? C.bug : undefined}
          front={<div style={{padding: "28px 36px"}}>
            <div style={{display: "flex"}}><div style={label}>STORAGE SERVER · PROCESSES</div><div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: C.dim}}>(illustrative)</div></div>
            {[["storage-io", true], ["Host Agent (RDAgent)", false], ["telemetry", true]].map(([n, ok], i) => {
              const agent = !ok;
              const dead = agent && f > L(17.6);
              return (
                <div key={String(n)} style={{display: "flex", alignItems: "center", gap: 18, marginTop: 22, padding: agent ? "18px 20px" : "6px 20px", borderRadius: 16, border: agent ? `2px solid ${dead ? C.bug : AMBER}` : "none", background: agent ? (dead ? `${C.bug}1E` : `${AMBER}12`) : "transparent", opacity: agent ? flick : 1}}>
                  <span style={{width: 14, height: 14, borderRadius: 7, background: dead ? C.bug : C.g}} />
                  <span style={{fontFamily: MONO, fontSize: agent ? 36 : 28, fontWeight: agent ? 800 : 400, color: agent ? (dead ? C.bug : AMBER) : C.dim}}>{String(n)}</span>
                  <span style={{marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: dead ? C.bug : C.g}}>{agent ? (dead ? "CRASHED" : "running") : "running"}</span>
                </div>
              );
            })}
            <div style={{fontFamily: MONO, fontSize: 24, color: C.bug, marginTop: 26, lineHeight: 1.5}}>
              {f > L(18.0) ? <div>{typed("agent terminated unexpectedly", f, L(18.0), 50)}</div> : null}
              {f > L(19.2) ? <div>{typed("agent failed to start", f, L(19.2), 50)}</div> : null}
            </div>
          </div>} />
        <Shadow w={820} style={{marginTop: 30}} />
      </div>
      {f > L(20.3) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1250, transform: `scale(${1.25 - out(f, L(20.3), L(20.7)) * 0.25})`, transformOrigin: "left center"}}>
          <div style={{...big, fontSize: 70}}>No agent =</div>
          {f > L(21.6) ? <div style={{...big, fontSize: 84, color: C.bug}}>no storage I/O</div> : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 3 · clue =================
const Clue: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const roll = interpolate(f, [L(26.2), L(30.8)], [8, 74], clamp);
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>STEP 2 · THE CLUE</div>
        <Reveal at={L(23.6)} size={72} color={AMBER} style={{marginTop: 14}}>Memory corruption</Reveal>
        {f > L(24.4) ? <Reveal at={L(24.5)} size={50} style={{marginTop: 6}}>inside the agent</Reveal> : null}
      </div>
      {/* memory cells */}
      <div style={{position: "absolute", left: 64, right: 90, top: 560, opacity: out(f, L(23.7), L(24.2))}}>
        <Glass>
          <div style={label}>AGENT MEMORY (illustrative)</div>
          <div style={{display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10, marginTop: 16}}>
            {Array.from({length: 32}).map((_, i) => {
              const bad = random(`m${i}`) < 0.28 && f > L(24.0) + i * 0.8;
              const v = Math.floor(random(`v${i}`) * 255).toString(16).toUpperCase().padStart(2, "0");
              return <div key={i} style={{padding: "10px 0", textAlign: "center", borderRadius: 8, fontFamily: MONO, fontSize: 24, background: bad ? `${C.bug}30` : "rgba(255,255,255,.05)", color: bad ? C.bug : C.dim, border: `1px solid ${bad ? C.bug : "transparent"}`}}>{bad ? "??" : v}</div>;
            })}
          </div>
        </Glass>
      </div>
      {/* suspected change rolling out */}
      <div style={{position: "absolute", left: 64, right: 90, top: 1000, opacity: out(f, L(25.9), L(26.4))}}>
        <div style={label}>SUSPECT · A RECENT SOFTWARE / CONFIG CHANGE</div>
        <div style={{position: "relative", height: 70, marginTop: 18, borderRadius: 16, background: C.line, overflow: "hidden"}}>
          <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: `${roll}%`, background: `linear-gradient(90deg, ${AMBER}55, ${AMBER})`}} />
          <div style={{position: "absolute", left: 22, top: 18, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: "#0B0D12"}}>rolling out…</div>
        </div>
        <div style={{display: "flex", fontFamily: MONO, fontSize: 22, color: C.dim, marginTop: 10}}><span>servers</span><span style={{marginLeft: "auto", color: AMBER}}>{f > L(28.5) ? "still spreading" : ""}</span></div>
        <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 6}}>Microsoft: preliminary, still under investigation</div>
      </div>
      {f > L(31.3) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1340, opacity: out(f, L(31.36), L(31.8)), transform: `translateY(${(1 - out(f, L(31.36), L(31.8))) * 40}px)`}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={{fontFamily: MONO, fontSize: 34}}>cyberattack? <span style={{color: C.g, fontWeight: 800}}>no evidence</span></div>
            <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 8}}>— Microsoft</div>
          </Glass>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 4 · fix =================
const Fix: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const pts = Array.from({length: 40}).map((_, i) => {
    const x = i / 39;
    const y = x < 0.45 ? 0.15 + x * 1.6 : 0.87 + Math.sin(i) * 0.015;
    return [x * 820, 170 - y * 150];
  });
  const drawn = interpolate(f, [L(34.6), L(37.0)], [0, 1], clamp);
  const line = pts.slice(0, Math.max(2, Math.floor(drawn * pts.length))).map((p) => p.join(",")).join(" ");
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>STEP 3 · STOP, THEN RECOVER</div>
        {f > L(34.5) ? <div style={{...big, fontSize: 92, color: AMBER, marginTop: 12, transform: `scale(${1.3 - out(f, L(34.6), L(35.0)) * 0.3})`, transformOrigin: "left center"}}>⏸ pause all deploys</div> : null}
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 520, opacity: out(f, L(34.8), L(35.3))}}>
        <Glass>
          <div style={{display: "flex"}}><div style={label}>NEW SERVER FAILURES</div><div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: f > L(36.2) ? C.g : C.bug}}>{f > L(36.2) ? "stabilised" : "climbing"}</div></div>
          <svg width={820} height={180} style={{marginTop: 10}}>
            <line x1={0.45 * 820} y1={0} x2={0.45 * 820} y2={180} stroke={AMBER} strokeDasharray="6 8" strokeWidth={2} />
            <polyline points={line} fill="none" stroke={C.bug} strokeWidth={6} strokeLinejoin="round" />
          </svg>
          <div style={{fontFamily: MONO, fontSize: 18, color: C.dim}}>curve illustrative · deploys paused ~19:20 UTC</div>
        </Glass>
      </div>
      {f > L(37.5) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 880, opacity: out(f, L(37.57), L(38.0))}}>
          <Glass glow={C.g}>
            <div style={label}>RECOVERY PROCEDURE</div>
            <div style={{fontFamily: MONO, fontSize: 32, lineHeight: 1.7, marginTop: 8}}>
              <div style={{opacity: out(f, L(37.9), L(38.3))}}><span style={{color: C.g}}>1</span> clear agent state</div>
              <div style={{opacity: out(f, L(40.0), L(40.4))}}><span style={{color: C.g}}>2</span> restart agent · <Marker at={L(40.6)} color={C.g}>no reboot</Marker></div>
              <div style={{opacity: out(f, L(41.2), L(41.6))}}><span style={{color: C.g}}>3</span> reset server health</div>
            </div>
          </Glass>
        </div>
      ) : null}
      <div style={{position: "absolute", left: 0, right: 0, top: 1230, height: 260, overflow: "hidden", opacity: out(f, L(42.0), L(42.5))}}>
        <Rack n={18} downAt={() => -1} upAt={(i) => L(42.2) + i * 2} />
      </div>
      {f > L(43.6) ? <div style={{position: "absolute", left: 64, right: 90, top: 1500, ...big, fontSize: 64, color: C.g, opacity: out(f, L(43.68), L(44.0))}}>~11 hours · back</div> : null}
    </AbsoluteFill>
  );
};

// ================= 5 · twist + lesson =================
const Lesson: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const stages: [string, boolean][] = [["1 ring", false], ["health check", true], ["next ring", false], ["rollback ready", true]];
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>TWIST</div>
        <div style={{display: "flex", gap: 20, marginTop: 16, alignItems: "center"}}>
          {["Region A", "Region B"].map((r, i) => (
            <div key={r} style={{flex: 1, opacity: out(f, L(45.4) + i * 6, L(45.4) + i * 6 + 7)}}>
              <Glass glow={C.bug} style={{borderTop: `6px solid ${C.bug}`, padding: "20px 22px"}}>
                <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800}}>{r}</div>
                <div style={{fontFamily: MONO, fontSize: 24, color: C.bug, marginTop: 6}}>DOWN</div>
              </Glass>
            </div>
          ))}
        </div>
        {f > L(47.1) ? <div style={{fontFamily: MONO, fontSize: 32, color: C.bug, marginTop: 16, opacity: out(f, L(47.13), L(47.5))}}>failover A ⇄ B ✗  (paired regions hit together)</div> : null}
      </div>
      {f > L(48.8) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 690}}>
          <div style={label}>LESSON</div>
          <Reveal at={L(49.5)} size={64} style={{marginTop: 12}}>One change.</Reveal>
          {f > L(50.6) ? <Reveal at={L(50.7)} size={64} color={AMBER}>Never everywhere at once.</Reveal> : null}
        </div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 90, top: 1010, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16}}>
        {stages.map(([s, check], i) => {
          const at = L([52.0, 53.1, 52.6, 54.2][i]);
          return (
            <div key={s} style={{opacity: out(f, at, at + 6), transform: `translateY(${(1 - out(f, at, at + 6)) * 40}px)`, padding: "24px 10px", borderRadius: 16, textAlign: "center", fontFamily: MONO, fontSize: 28, fontWeight: 800, color: check ? C.g : "#0B0D12", background: check ? "transparent" : C.g, border: check ? `2px dashed ${C.g}` : "none"}}>{check ? `✓ ${s}` : s}</div>
          );
        })}
      </div>
      {f > L(55.9) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1300, opacity: out(f, L(55.98), L(56.4))}}>
          <Glass style={{borderLeft: `8px solid ${AMBER}`}}>
            <div style={label}>STILL DEVELOPING</div>
            <div style={{fontFamily: MONO, fontSize: 28, marginTop: 8}}>full root cause → Microsoft's <span style={{color: AMBER}}>post-incident review</span></div>
          </Glass>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 6 · CTA =================
const Outro: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>YOUR TURN</div>
        <Reveal at={L(58.8)} size={76} style={{marginTop: 14}}>How slow is</Reveal>
        <Reveal at={L(59.6)} size={76} color={AMBER}>your rollout?</Reveal>
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 640, height: 380, overflow: "hidden"}}>
        <Rack n={18} downAt={() => 1e9} />
      </div>
      {f > L(61.0) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1090, opacity: out(f, L(61.1), L(61.5))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={{fontFamily: MONO, fontSize: 30, color: C.dim}}>💬 comment karo</div>
            <div style={{fontFamily: MONO, fontSize: 36, color: C.g, marginTop: 10}}>{typed("follow @debugdiaries.io", f, L(61.9), 60)}</div>
          </Glass>
          <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 14, lineHeight: 1.5}}>Sources: Azure status history (YG6T-SK8) via The Register, Verdict, Hardware Busters · IndiGo: Deccan Herald, Inc42</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// bottom status strip: incident → restored, storage nodes meter
const Status: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const on = t < 1.5 ? 100 : t < 7 ? interpolate(t, [1.5, 7], [100, 35]) : t < 42.1 ? 35 : interpolate(t, [42.1, 43.7], [35, 100], clamp);
  const restored = t >= 43.68;
  const col = restored ? C.g : t > 1.5 ? C.bug : AMBER;
  return (
    <div style={{position: "absolute", left: 64, right: 90, top: 1670, height: 80, borderRadius: 20, display: "flex", alignItems: "center", gap: 18, padding: "0 22px", background: "rgba(255,255,255,.05)", border: `1.5px solid ${col}55`, backdropFilter: "blur(18px)", opacity: out(f, 8, 20), zIndex: 10, fontFamily: MONO, fontSize: 21}}>
      <span style={{width: 14, height: 14, borderRadius: 7, background: col, opacity: restored ? 1 : Math.floor(f / 12) % 2 ? 1 : 0.35}} />
      <span style={{color: col, fontWeight: 800, letterSpacing: "0.1em"}}>{restored ? "RESTORED" : "INCIDENT"}</span>
      <span style={{color: C.dim}}>{restored ? "14 DEC 04:30 UTC" : "13 DEC 17:20 UTC"}</span>
      <span style={{marginLeft: "auto", color: C.dim}}>storage</span>
      <div style={{width: 110, height: 12, borderRadius: 6, background: C.line, overflow: "hidden"}}><div style={{width: `${on}%`, height: "100%", background: on < 60 ? C.bug : C.g}} /></div>
      <span style={{color: on < 60 ? C.bug : C.g, width: 80, textAlign: "right"}}>{on < 60 ? "FAIL" : on > 99 ? "OK" : "…"}</span>
    </div>
  );
};

const COMPS: React.FC<{off: number}>[] = [Symptom, Investigate, Clue, Fix, Lesson, Outro];

export const DebugDiaries045: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : E45_TOTAL - CUTS[i]));
  const pres = [glitch(), wipe({direction: "from-right"}), slide({direction: "from-bottom"}), flip({direction: "from-left"}), clockWipe({width: 1080, height: 1920})];
  return (
    <AbsoluteFill style={{background: "#121316", color: C.text}}>
      <TransitionSeries>
        {COMPS.map((Comp, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={durs[i]}>
              <Comp off={CUTS[i]} />
            </TransitionSeries.Sequence>
            {i + 1 < COMPS.length ? (
              <TransitionSeries.Transition presentation={pres[i] as never} timing={i === 2 ? springTiming({config: {damping: 200}, durationInFrames: TR}) : linearTiming({durationInFrames: TR, easing: Easing.inOut(Easing.cubic)})} />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Status />
      <AbsoluteFill style={{zIndex: 20}}><Hud ep="045" total={E45_TOTAL} /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
