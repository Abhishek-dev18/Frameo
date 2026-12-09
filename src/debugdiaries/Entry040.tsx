// Debug Diaries · Entry 040 "Auto-Update" (Crashes) — the Datadog multi-region outage, 8 Mar 2023.
// Facts (Datadog, "2023-03-08 Incident: Infrastructure Connectivity Issue Affecting Multiple Regions" and
// "2023-03-08 Incident: A Deep Dive Into the Platform-Level Impact"): impact from 06:03 UTC in US1, EU1, US3, US4, US5,
// all services; internal monitoring alerted ~3 min after the trigger. A systemd security patch (249.11-0ubuntu3.7, published
// 7 Mar) was auto-applied in the daily 06:00–07:00 UTC update window via a legacy security update channel left enabled in the
// base OS image; installing it restarted systemd-networkd, which (since systemd v248) flushes IP rules it doesn't manage,
// deleting the rules Cilium relies on (priority 100 local, 111 pod source routing). Ubuntu 22.04 nodes (>90% of fleet) were hit,
// 20.04 (systemd v245) was not. >60% of instances lost networking; on AWS ~60% of US1 instances were terminated and replaced
// by 08:00, on Google Cloud / Azure instances kept running with packets near 0. Web access 09:13; all services operational in
// all regions 9 Mar 08:58 UTC; fully resolved (backfill) 10 Mar 06:25 UTC. Fixes: legacy update channel disabled everywhere,
// systemd-networkd configured to leave the routing table alone, audit for other update channels, test for degraded operation.
// Node dots, meter values and the config snippet on screen are illustrative. Voice: scripts/audio/sarvam_tts.py (calm
// defaults, pace 0.95), tighten.py defaults. CSS-only transitions.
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
const CUTS = [0, 8.24, 17.73, 28.37, 41.45, 51.34].map(T);
export const E40_TOTAL = T(60.2) + 45;
const TR = 14;
const AMBER = "#FFD27A";
const label: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.dim};
const head: React.CSSProperties = {position: "absolute", left: 64, right: 90, top: 270};

// node grid (3D tiles with thickness): each tile ok → off at a given frame
const Nodes: React.FC<{n: number; cols: number; offAt: (i: number) => number; offColor?: string; size?: number}> = ({n, cols, offAt, offColor = C.bug, size = 58}) => {
  const f = useCurrentFrame();
  return (
    <div style={{perspective: 1600, display: "grid", placeItems: "center"}}>
      <div style={{transformStyle: "preserve-3d", transform: `rotateX(52deg) rotateZ(${-24 + Math.sin(f / 50) * 4}deg)`, display: "grid", gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 18, padding: 26, borderRadius: 22, background: "rgba(255,255,255,.04)", border: "2px solid rgba(255,255,255,.08)"}}>
        {Array.from({length: n}).map((_, i) => {
          const off = f > offAt(i);
          const col = off ? offColor : C.g;
          const h = off ? 10 : 40 + random(`n${i}`) * 30;
          return (
            <div key={i} style={{position: "relative", width: size, height: size, transformStyle: "preserve-3d"}}>
              {Array.from({length: 5}).map((_, k) => (
                <div key={k} style={{position: "absolute", inset: 0, borderRadius: 9, background: off ? "#4A2420" : "#1E3527", transform: `translateZ(${(k / 4) * h}px)`}} />
              ))}
              <div style={{position: "absolute", inset: 0, borderRadius: 9, background: col, opacity: 0.92, transform: `translateZ(${h + 1}px)`, boxShadow: `0 0 26px ${col}88`}} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ================= 1 · symptom =================
const REGIONS: [string, number][] = [["US1", 6.2], ["EU1", 6.5], ["US3", 6.8], ["US4", 7.1], ["US5", 7.4]];
const Symptom: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  return (
    <AbsoluteFill>
      <GlassBg />
      <Push len={T(8.5)}>
        <div style={{...head, top: 255}}><LiveChip text="INCIDENT · 8 MAR 2023 · 06:03 UTC" /></div>
        <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
          <Reveal at={L(2.0)} size={78}>The monitoring tool</Reveal>
          {f > L(5.0) ? <Reveal at={L(5.11)} size={78} color={C.bug} style={{marginTop: 6}}>went down itself.</Reveal> : null}
        </div>
        <div style={{position: "absolute", left: 0, right: 0, top: 640, display: "grid", placeItems: "center", opacity: out(f, L(0.3), L(0.9))}}>
          <Slab w={900} h={640} d={46} rx={-8} ry={Math.sin(f / 45) * 8} color="#1A1C21" radius={34} glow={f > L(6.2) ? C.bug : undefined}
            front={<div style={{width: "100%", height: "100%", padding: "28px 36px", boxSizing: "border-box"}}>
              <div style={{display: "flex", alignItems: "center"}}>
                <div style={label}>MONITORING PLATFORM · STATUS</div>
                <div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.dim}}>{f > L(6) ? "06:31 UTC" : "05:58 UTC"}</div>
              </div>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.text, marginTop: 18}}>{typed("watches servers for other companies", f, L(2.9), 50)}</div>
              <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 26}}>
                {REGIONS.map(([n, at]) => {
                  const bad = f > L(at);
                  const p = out(f, L(at), L(at) + 8);
                  return (
                    <div key={n} style={{display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", borderRadius: 16, background: bad ? `${C.bug}1A` : "rgba(255,255,255,.04)", border: `1.5px solid ${bad ? C.bug : C.line}`, transform: `scale(${1 + Math.sin(p * Math.PI) * 0.06})`}}>
                      <span style={{width: 16, height: 16, borderRadius: 8, background: bad ? C.bug : C.g}} />
                      <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{n}</span>
                      <span style={{marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: bad ? C.bug : C.g}}>{bad ? "DOWN" : "OK"}</span>
                    </div>
                  );
                })}
                <div style={{display: "flex", alignItems: "center", padding: "18px 20px", borderRadius: 16, border: `1.5px dashed ${C.line}`, fontFamily: MONO, fontSize: 20, color: C.dim}}>dashboards · APIs · alerts</div>
              </div>
              {f > L(7.5) ? <div style={{marginTop: 26, fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 64, color: C.bug, textTransform: "uppercase", transform: `scale(${1.3 - out(f, L(7.5), L(7.9)) * 0.3})`, transformOrigin: "left center"}}>5 regions. All down.</div> : null}
            </div>} />
        </div>
      </Push>
    </AbsoluteFill>
  );
};

// ================= 2 · investigate =================
const Investigate: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const pk = interpolate(f, [L(16.3), L(17.2)], [92, 4], clamp);
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>STEP 1 · LOOK AT THE SIGNALS</div>
        <div style={{marginTop: 14, display: "flex", alignItems: "center", gap: 18}}>
          <div style={{fontFamily: MONO, fontSize: 40, color: AMBER}}>{f > L(8.3) ? "⚠ alert fired" : ""}</div>
          <div style={{fontFamily: MONO, fontSize: 30, color: C.dim}}>{f > L(9.06) ? "+3 min" : ""}</div>
        </div>
        {f > L(10.1) ? <Reveal at={L(10.13)} size={70} style={{marginTop: 18}}>But the picture was weird.</Reveal> : null}
      </div>
      {/* AWS card */}
      <div style={{position: "absolute", left: 64, right: 90, top: 640, opacity: out(f, L(11.3), L(11.8)), transform: `translateY(${(1 - out(f, L(11.3), L(11.8))) * 60}px)`}}>
        <Glass glow={f > L(12) ? C.bug : undefined}>
          <div style={{display: "flex", alignItems: "center"}}><div style={label}>CLOUD A · US1</div><div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 24, color: C.bug}}>{f > L(12.2) ? "TerminateInstances ↑↑↑" : ""}</div></div>
          <div style={{display: "flex", alignItems: "center", gap: 30, marginTop: 8}}>
            <div style={{width: 470, height: 300, overflow: "hidden"}}><Nodes n={12} cols={4} size={54} offAt={(i) => L(11.8) + i * 4 + random(`a${i}`) * 10} /></div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 54, textTransform: "uppercase", color: C.bug, lineHeight: 1.05}}>machines<br />terminated</div>
          </div>
        </Glass>
      </div>
      {/* GCP / Azure card */}
      <div style={{position: "absolute", left: 64, right: 90, top: 1130, opacity: out(f, L(13.7), L(14.2)), transform: `translateY(${(1 - out(f, L(13.7), L(14.2))) * 60}px)`}}>
        <Glass glow={f > L(16.3) ? C.bug : undefined}>
          <div style={{display: "flex", alignItems: "center"}}><div style={label}>CLOUD B + C · EU1</div><div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 24, color: C.g}}>instances: running ✓</div></div>
          <div style={{display: "flex", alignItems: "center", gap: 20, marginTop: 22}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: C.dim, width: 170}}>packets/s</div>
            <div style={{flex: 1, height: 34, borderRadius: 10, background: C.line, overflow: "hidden"}}><div style={{width: `${pk}%`, height: "100%", background: pk < 20 ? C.bug : C.g}} /></div>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, width: 120, textAlign: "right", color: pk < 20 ? C.bug : C.g}}>{pk < 10 ? "≈ 0" : "OK"}</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 14}}>alive… but nobody can reach them</div>
        </Glass>
      </div>
    </AbsoluteFill>
  );
};

// ================= 3 · clue =================
const Clue: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const hour = interpolate(f, [L(23.5), L(25.5)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>STEP 2 · WHAT CHANGED?</div>
        <div style={{fontFamily: MONO, fontSize: 40, marginTop: 16}}>$ deploys today <span style={{color: C.g}}>{f > L(18.3) ? "→ 0" : ""}</span></div>
        {f > L(19.2) ? <Reveal at={L(19.28)} size={76} color={AMBER} style={{marginTop: 22}}>Then a clue.</Reveal> : null}
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 640, display: "grid", gap: 20}}>
        {([["Ubuntu 22.04 nodes", "DOWN", C.bug, 20.6], ["Ubuntu 20.04 nodes", "fine", C.g, 21.6]] as [string, string, string, number][]).map(([n, s, col, at]) => (
          <div key={n} style={{opacity: out(f, L(at), L(at) + 8), transform: `translateX(${(1 - out(f, L(at), L(at) + 8)) * -80}px)`}}>
            <Glass style={{borderLeft: `8px solid ${col}`}}>
              <div style={{display: "flex", alignItems: "center", fontFamily: MONO, fontSize: 36}}>
                <span>{n}</span><span style={{marginLeft: "auto", color: col, fontWeight: 800}}>{s}</span>
              </div>
            </Glass>
          </div>
        ))}
      </div>
      {/* 24h clock band */}
      <div style={{position: "absolute", left: 64, right: 90, top: 1060, opacity: out(f, L(23.4), L(23.9))}}>
        <div style={label}>WHEN DID EACH NODE DROP? (UTC)</div>
        <div style={{position: "relative", height: 150, marginTop: 20}}>
          <div style={{position: "absolute", left: 0, right: 0, top: 60, height: 24, borderRadius: 12, background: C.line}} />
          <div style={{position: "absolute", left: `${(6 / 24) * 100}%`, width: `${(1 / 24) * 100 * hour}%`, top: 48, height: 48, borderRadius: 10, background: C.bug, boxShadow: `0 0 30px ${C.bug}`}} />
          {Array.from({length: 26}).map((_, i) => {
            const x = 6 / 24 + (random(`t${i}`) / 24);
            return <div key={i} style={{position: "absolute", left: `${x * 100}%`, top: 10 + random(`y${i}`) * 20, width: 8, height: 8, borderRadius: 4, background: C.bug, opacity: f > L(23.6) + i * 1.5 ? 1 : 0}} />;
          })}
          {[0, 6, 7, 12, 18, 24].map((h) => (
            <div key={h} style={{position: "absolute", left: `${(h / 24) * 100}%`, top: 104, transform: "translateX(-50%)", fontFamily: MONO, fontSize: 22, color: h === 6 || h === 7 ? C.bug : C.dim}}>{String(h).padStart(2, "0")}</div>
          ))}
        </div>
        {f > L(25.8) ? (
          <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 60, textTransform: "uppercase", marginTop: 26, lineHeight: 1.1}}>
            06:00–07:00 = <Marker at={L(25.9)} color={AMBER}>daily auto-update window</Marker>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

// ================= 4 · root cause =================
const RULES: [string, string, boolean][] = [["100", "local · Cilium", true], ["111", "pod source route · Cilium", true], ["32766", "main", false], ["32767", "default", false]];
const Root: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const chain: [string, number, string][] = [["systemd security patch", 29.4, "auto-installed"], ["systemd-networkd", 31.5, "restarts"]];
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>STEP 3 · ROOT CAUSE</div>
        <Reveal at={L(28.45)} size={64} color={C.bug} style={{marginTop: 12}}>Not a deploy. A patch.</Reveal>
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 410, display: "flex", gap: 22}}>
        {chain.map(([t, at, s], i) => (
          <div key={t} style={{flex: 1, opacity: out(f, L(at), L(at) + 8), transform: `translateY(${(1 - out(f, L(at), L(at) + 8)) * 50}px)`}}>
            <Glass glow={i === 1 && f > L(32.9) ? AMBER : undefined}>
              <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{t}</div>
              <div style={{fontFamily: MONO, fontSize: 22, color: AMBER, marginTop: 8}}>{s}</div>
            </Glass>
          </div>
        ))}
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 620, display: "grid", placeItems: "center", opacity: out(f, L(32.8), L(33.3))}}>
        <Slab w={920} h={470} d={44} rx={-10} ry={Math.sin(f / 50) * 7} color="#1A1C21" radius={30} glow={f > L(33.4) ? C.bug : undefined}
          front={<div style={{padding: "26px 34px"}}>
            <div style={{display: "flex"}}><div style={label}>$ ip rule  (node routing rules)</div><div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: C.bug}}>{f > L(33.4) ? "FLUSHED" : ""}</div></div>
            {RULES.map(([p, n, gone], i) => {
              const at = L(33.4) + i * 5;
              const g = gone && f > at;
              return (
                <div key={p} style={{display: "flex", alignItems: "center", gap: 22, marginTop: 20, fontFamily: MONO, fontSize: 32, color: g ? C.bug : C.text, opacity: g ? 0.85 : 1}}>
                  <span style={{width: 110, color: g ? C.bug : C.dim}}>{p}:</span>
                  <span style={{position: "relative"}}>{n}<span style={{position: "absolute", left: -6, right: -6, top: "52%", height: 4, background: C.bug, transformOrigin: "0 50%", transform: `scaleX(${gone ? out(f, at, at + 7) : 0})`}} /></span>
                  <span style={{marginLeft: "auto", fontSize: 22, color: g ? C.bug : C.g}}>{gone ? (g ? "deleted" : "") : "kept"}</span>
                </div>
              );
            })}
            <div style={{fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 24}}>{f > L(35.4) ? "networkd removes rules it didn't create" : ""}</div>
          </div>} />
        <Shadow w={820} style={{marginTop: 30}} />
      </div>
      {f > L(38.7) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1300, transform: `scale(${1.25 - out(f, L(38.8), L(39.2)) * 0.25})`, transformOrigin: "left center"}}>
          <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 104, color: C.bug, textTransform: "uppercase", lineHeight: 1}}>60%+ machines</div>
          <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 64, color: C.text, textTransform: "uppercase"}}>lost their network</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 5 · fix =================
const Fix: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>STEP 4 · RECOVER + FIX</div>
        <Reveal at={L(41.55)} size={64} style={{marginTop: 14}}>Thousands of machines</Reveal>
        <Reveal at={L(42.3)} size={64} color={AMBER}>restarted · replaced</Reveal>
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 560, height: 360, overflow: "hidden"}}>
        <Nodes n={18} cols={6} size={52} offColor={C.g} offAt={() => 99999} />
        <div style={{position: "absolute", inset: 0}} />
      </div>
      {f > L(44.0) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 940, opacity: out(f, L(44.03), L(44.4))}}>
          <Glass glow={C.g} style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>ALL SERVICES OPERATIONAL</div>
            <div style={{fontFamily: MONO, fontSize: 40, color: C.g, marginTop: 8}}>next day · 9 Mar, 08:58 UTC</div>
          </Glass>
        </div>
      ) : null}
      {f > L(46.3) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1170, opacity: out(f, L(46.4), L(46.8))}}>
          <Glass>
            <div style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.6}}>
              <div><span style={{color: C.bug}}>- legacy security update channel</span></div>
              <div><span style={{color: C.g}}>+ channel disabled, all regions</span></div>
              {f > L(48.2) ? <>
                <div style={{color: C.dim, marginTop: 8}}># networkd.conf</div>
                <div>[Network]</div>
                <div><Marker at={L(48.4)} color={C.g}>ManageForeignRoutingPolicyRules=no</Marker></div>
              </> : null}
            </div>
            <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 12}}>(illustrative config: leave others' routes alone)</div>
          </Glass>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 6 · lesson =================
const Lesson: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const stages = ["1 region", "bake", "next region", "bake", "all"];
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={head}>
        <div style={label}>LESSON</div>
        <Reveal at={L(52.1)} size={74} style={{marginTop: 14}}>A security patch</Reveal>
        <Reveal at={L(52.9)} size={74} color={AMBER}>is still a change.</Reveal>
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 640, opacity: out(f, L(54.0), L(54.4))}}>
        <Glass style={{borderLeft: `8px solid ${C.bug}`}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: C.bug}}>✗ everywhere, same hour</div>
        </Glass>
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 800, display: "flex", gap: 12, alignItems: "center"}}>
        {stages.map((s, i) => {
          const at = L(55.8) + i * 7;
          const bake = s === "bake";
          return (
            <React.Fragment key={i}>
              <div style={{flex: bake ? 0.7 : 1, opacity: out(f, at, at + 6), transform: `translateY(${(1 - out(f, at, at + 6)) * 40}px)`, padding: "22px 10px", borderRadius: 16, textAlign: "center", fontFamily: MONO, fontSize: bake ? 20 : 24, color: bake ? C.dim : "#0B0D12", background: bake ? "transparent" : C.g, border: bake ? `2px dashed ${C.line}` : "none", fontWeight: 700}}>{bake ? "⏳ bake" : s}</div>
            </React.Fragment>
          );
        })}
      </div>
      {f > L(57.6) ? <div style={{position: "absolute", left: 64, top: 950, fontFamily: MONO, fontSize: 30, color: C.g}}>✓ roll out region by region</div> : null}
      {f > L(58.5) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1180, opacity: out(f, L(58.54), L(58.9))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>REAL OUTAGES, DEBUGGED</div>
            <div style={{fontFamily: MONO, fontSize: 34, color: C.g, marginTop: 10}}>{typed("follow @debugdiaries.io", f, L(58.6), 60)}</div>
          </Glass>
          <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 14}}>Source: Datadog engineering blog, "2023-03-08 Incident" post-mortems</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// bottom status strip: incident → restored, fleet-online meter
const Status: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const on = t < 6 ? 100 : t < 8 ? interpolate(t, [6, 8], [100, 38]) : t < 41.5 ? 38 : interpolate(t, [41.5, 44], [38, 100], clamp);
  const restored = t >= 44.03;
  const col = restored ? C.g : t > 5.1 ? C.bug : AMBER;
  return (
    <div style={{position: "absolute", left: 64, right: 90, top: 1670, height: 80, borderRadius: 20, display: "flex", alignItems: "center", gap: 18, padding: "0 22px", background: "rgba(255,255,255,.05)", border: `1.5px solid ${col}55`, backdropFilter: "blur(18px)", opacity: out(f, 8, 20), zIndex: 10, fontFamily: MONO, fontSize: 21}}>
      <span style={{width: 14, height: 14, borderRadius: 7, background: col, opacity: restored ? 1 : Math.floor(f / 12) % 2 ? 1 : 0.35}} />
      <span style={{color: col, fontWeight: 800, letterSpacing: "0.1em"}}>{restored ? "RESTORED" : "INCIDENT"}</span>
      <span style={{color: C.dim}}>{restored ? "9 MAR 08:58 UTC" : "8 MAR 06:03 UTC"}</span>
      <span style={{marginLeft: "auto", color: C.dim}}>fleet online</span>
      <div style={{width: 110, height: 12, borderRadius: 6, background: C.line, overflow: "hidden"}}><div style={{width: `${on}%`, height: "100%", background: on < 60 ? C.bug : C.g}} /></div>
      <span style={{color: on < 60 ? C.bug : C.g, width: 70, textAlign: "right"}}>{on < 60 ? "<40%" : on > 99 ? "OK" : "…"}</span>
    </div>
  );
};

const COMPS: React.FC<{off: number}>[] = [Symptom, Investigate, Clue, Root, Fix, Lesson];

export const DebugDiaries040: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : E40_TOTAL - CUTS[i]));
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
      <AbsoluteFill style={{zIndex: 20}}><Hud ep="040" total={E40_TOTAL} /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
