// Debug Diaries · Entry 033 "Too Many Threads" (Crashes) — the Amazon Kinesis outage, AWS US-EAST-1, 25 Nov 2020.
// Facts (AWS "Summary of the Amazon Kinesis Event in the Northern Virginia (US-EAST-1) Region", aws.amazon.com/message/11201):
// 2:44 AM PST a small capacity addition to the Kinesis front-end fleet began, finished 3:47 AM; 5:15 AM first alarms for
// errors putting/getting records; CloudWatch, Cognito, Lambda, EventBridge, ECS/EKS impacted. Team suspected the new capacity
// and began removing it; 9:39 AM root cause confirmed: each front-end server creates an OS thread for each other server in the
// front-end fleet; the new capacity made all servers exceed the OS maximum thread count → shard-map cache construction failed →
// servers could not route requests to back-end clusters. Recovery: full fleet restart, only "a few hundred [servers] per hour";
// 10:07 AM first restarted servers take traffic; 10:23 PM Kinesis fully normal. Follow-ups: larger CPU/memory servers (fewer
// servers, fewer threads), fine-grained alarms on thread consumption, test higher OS thread limit, cellularization.
// Server counts, thread counts and the limit line on screen are illustrative. Voice: scripts/audio/sarvam_tts.py (calm defaults,
// pace 0.95), tighten.py defaults. CSS-only transitions.
import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame, Easing} from "remotion";
import {TransitionSeries, linearTiming, springTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {clockWipe} from "@remotion/transitions/clock-wipe";
import {wipe} from "@remotion/transitions/wipe";
import {flip} from "@remotion/transitions/flip";
import {C, MONO, SANS, clamp, out, typed, Hud, Section, Slam} from "./cine";
import {GlassBg, Grain, Glass, Marker, Reveal, LiveChip, Push} from "./glass";
import {Slab, Shadow} from "./depth";
import {glitch} from "./tseries";

const T = (s: number) => Math.round(s * 30);
const CUTS = [0, 16.46, 24.0, 36.21, 43.94, 54.49].map(T);
export const E33_TOTAL = T(61.9) + 36;
const TR = 14;
const AMBER = "#FFD27A";
const label: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.dim};

// ---------- 3D front-end fleet: lit extruded server columns ----------
const Fleet: React.FC<{n: number; state: (i: number) => "ok" | "warn" | "bad" | "off"; tilt?: number; newFrom?: number}> = ({n, state, tilt = 0, newFrom = 99}) => {
  const f = useCurrentFrame();
  return (
    <div style={{width: 1080, height: 520, display: "grid", placeItems: "center", perspective: 1800}}>
      <div style={{transformStyle: "preserve-3d", transform: `rotateX(58deg) rotateZ(${-28 + Math.sin(f / 60) * 5 + tilt}deg)`, display: "grid", gridTemplateColumns: "repeat(6, 96px)", gap: 30, padding: 30, borderRadius: 26, background: "rgba(255,255,255,.035)", border: "2px solid rgba(255,255,255,.08)"}}>
        {Array.from({length: n}).map((_, i) => {
          const s = state(i);
          const col = s === "bad" ? C.bug : s === "warn" ? AMBER : s === "off" ? "#3A3D45" : C.g;
          const side = s === "bad" ? "#4A2420" : s === "warn" ? "#4A3C1E" : s === "off" ? "#25272C" : "#1E3527";
          const h = s === "off" ? 30 : 90 + (random(`h${i}`) * 50);
          return (
            <div key={i} style={{position: "relative", width: 96, height: 96, transformStyle: "preserve-3d"}}>
              {Array.from({length: 7}).map((_, k) => (
                <div key={k} style={{position: "absolute", inset: 0, borderRadius: 12, background: side, transform: `translateZ(${(k / 6) * h}px)`}} />
              ))}
              <div style={{position: "absolute", inset: 0, borderRadius: 12, background: col, opacity: 0.92, transform: `translateZ(${h + 1}px)`, boxShadow: `0 0 34px ${col}99`, outline: i >= newFrom ? `4px dashed ${C.text}` : "none"}} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ================= 1 · symptom =================
const SERVICES: [string, number][] = [["Kinesis", 9.3], ["CloudWatch", 11.2], ["Cognito", 12.3], ["Lambda", 13.3], ["EventBridge", 14.0], ["ECS / EKS", 14.6]];
const Symptom: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={{position: "absolute", left: 64, top: 255}}><LiveChip text="INCIDENT · 25 NOV 2020 · US-EAST-1" /></div>
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Reveal at={L(0.1)} size={72}>Real-time data streams…</Reveal>
        {f > L(9.2) ? <Reveal at={L(9.31)} size={72} color={C.bug} style={{marginTop: 6}}>start failing.</Reveal> : null}
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 600, display: "grid", placeItems: "center", opacity: out(f, L(1.5), L(2))}}>
        <Slab w={880} h={640} d={44} rx={-9} ry={Math.sin(f / 45) * 8} color="#1A1C21" radius={34} glow={f > L(9.3) ? C.bug : undefined}
          front={<div style={{width: "100%", height: "100%", padding: "28px 36px", boxSizing: "border-box"}}>
            <div style={{display: "flex", alignItems: "center"}}>
              <div style={label}>SERVICE HEALTH · N. VIRGINIA</div>
              <div style={{marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.dim}}>{f > L(4) ? "05:15 AM PST" : "04:59 AM PST"}</div>
            </div>
            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 24}}>
              {SERVICES.map(([n, at], i) => {
                const bad = f > L(at);
                const p = out(f, L(at), L(at) + 8);
                return (
                  <div key={n} style={{padding: "22px 22px", borderRadius: 18, background: bad ? `${C.bug}22` : "rgba(255,255,255,.05)", border: `2px solid ${bad ? C.bug : C.line}`, transform: `scale(${bad ? 1 + 0.06 * (1 - p) : 1})`}}>
                    <div style={{display: "flex", alignItems: "center", gap: 12}}>
                      <span style={{width: 16, height: 16, borderRadius: 8, background: bad ? C.bug : C.g, boxShadow: `0 0 14px ${bad ? C.bug : C.g}`}} />
                      <span style={{fontFamily: SANS, fontSize: 34, fontWeight: 900}}>{n}</span>
                    </div>
                    <div style={{fontFamily: MONO, fontSize: 22, color: bad ? C.bug : C.dim, marginTop: 8}}>{bad ? (i === 0 ? "PutRecord · 5xx" : "errors / delays") : "operational"}</div>
                  </div>
                );
              })}
            </div>
          </div>} />
        <Shadow w={880} style={{marginTop: 22}} />
      </div>
      {f > L(3.9) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1340, fontFamily: MONO, fontSize: 28, color: "#A3A7B0", opacity: out(f, L(4), L(4.4))}}>
          one region → many services that depend on it
        </div>
      ) : null}
      {f > L(14.9) ? (
        <div style={{position: "absolute", left: 0, right: 0, top: 1440, display: "grid", placeItems: "center"}}>
          <div style={{padding: "14px 36px", borderRadius: 26, background: "rgba(18,19,22,.88)", border: `3px solid ${C.bug}`, boxShadow: `0 0 80px ${C.bug}66`}}>
            <Slam at={L(14.95)} size={96} color={C.bug} origin="center">cascade</Slam>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 2 · investigation =================
const Investigate: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const added = Math.round(interpolate(f, [L(18.2), L(19.8)], [0, 4], clamp));
  const rows: [string, string, number][] = [["02:44", "capacity addition starts", 17.8], ["03:47", "capacity addition done", 18.6], ["05:15", "first error alarms", 19.4]];
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="THE INVESTIGATION" />
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Reveal at={L(16.55)} size={70}>What changed today?</Reveal>
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 470, opacity: out(f, L(17.6), L(18))}}>
        <Glass>
          <div style={label}>TIMELINE · PST · FRONT-END FLEET</div>
          {rows.map(([t, s, at], i) => (
            <div key={t} style={{display: "flex", gap: 24, marginTop: 14, fontFamily: MONO, fontSize: 30, opacity: out(f, L(at), L(at) + 8)}}>
              <span style={{color: i === 2 ? C.bug : AMBER, fontWeight: 800}}>{t}</span><span style={{color: i === 2 ? C.bug : C.text}}>{s}</span>
            </div>
          ))}
        </Glass>
      </div>
      <div style={{position: "absolute", left: 0, top: 790}}><Push len={240} amount={0.05}>
        <Fleet n={8 + added} newFrom={8} state={(i) => (i >= 8 ? "warn" : "ok")} />
      </Push></div>
      {f > L(20.7) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1330, display: "flex", alignItems: "center", gap: 24, opacity: out(f, L(20.75), L(21.1))}}>
          <span style={{fontFamily: MONO, fontSize: 26, color: C.dim}}>SUSPECT #1</span>
          <Slam at={L(20.85)} size={76} color={AMBER}>new servers?</Slam>
        </div>
      ) : null}
      {f > L(22.1) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1460, fontFamily: SANS, fontWeight: 900, fontSize: 50, opacity: out(f, L(22.15), L(22.5))}}>
          the trigger, yes. <Marker at={L(22.6)} color={C.bug}>the cause? deeper.</Marker>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 3 · root cause: threads per peer =================
const Mesh: React.FC<{n: number; hot: boolean}> = ({n, hot}) => {
  const f = useCurrentFrame();
  const R = 300, cx = 400, cy = 360;
  const pts = Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2 + f / 240;
    return [cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.78];
  });
  return (
    <svg width={800} height={720}>
      {pts.map((p, i) => pts.slice(i + 1).map((q, j) => (
        <line key={`${i}-${j}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={hot ? C.bug : C.g} strokeOpacity={hot ? 0.55 : 0.35} strokeWidth={hot ? 3 : 2} />
      )))}
      {pts.map((p, i) => (
        <g key={i}>
          <rect x={p[0] - 30} y={p[1] - 30} width={60} height={60} rx={12} fill="#20232A" stroke={hot ? C.bug : C.g} strokeWidth={4} />
          <rect x={p[0] - 16} y={p[1] - 12} width={32} height={6} rx={3} fill={hot ? C.bug : C.g} />
          <rect x={p[0] - 16} y={p[1] + 4} width={32} height={6} rx={3} fill={hot ? C.bug : C.g} />
        </g>
      ))}
    </svg>
  );
};
const Threads: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const n = Math.round(interpolate(f, [L(30.1), L(31.6)], [6, 11], clamp));
  const per = n - 1;
  const use = interpolate(f, [L(31.2), L(34.8)], [0.55, 1.08], clamp);
  const over = use > 1;
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="ROOT CAUSE" />
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Reveal at={L(24.1)} size={58}>1 thread for every other server</Reveal>
      </div>
      <div style={{position: "absolute", left: 140, top: 440, opacity: out(f, L(25), L(25.5)), transform: `scale(${0.85 + 0.15 * out(f, L(25), L(26))})`}}>
        <Mesh n={n} hot={over} />
      </div>
      {f > L(28.4) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1150, opacity: out(f, L(28.5), L(28.9))}}>
          <Glass glow={over ? C.bug : undefined}>
            <div style={{display: "flex", alignItems: "baseline", gap: 18, fontFamily: MONO}}>
              <span style={{fontSize: 30, color: "#A3A7B0"}}>servers</span><span style={{fontSize: 60, fontWeight: 800, color: AMBER}}>{n}</span>
              <span style={{fontSize: 30, color: "#A3A7B0", marginLeft: 20}}>threads each</span><span style={{fontSize: 60, fontWeight: 800, color: over ? C.bug : C.g}}>{per}</span>
            </div>
            <div style={{...label, marginTop: 18}}>OS THREAD BUDGET PER SERVER</div>
            <div style={{position: "relative", height: 30, marginTop: 10, borderRadius: 15, background: C.line}}>
              <div style={{width: `${Math.min(100, use * 88)}%`, height: "100%", borderRadius: 15, background: over ? C.bug : use > 0.85 ? AMBER : C.g, boxShadow: over ? `0 0 24px ${C.bug}` : "none"}} />
              <div style={{position: "absolute", left: "88%", top: -12, bottom: -12, width: 5, background: C.text}} />
            </div>
            <div style={{display: "flex", fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 10}}><span>(illustrative numbers)</span><span style={{marginLeft: "auto"}}>max limit ┘</span></div>
          </Glass>
        </div>
      ) : null}
      {f > L(35.2) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1490}}>
          <Slam at={L(35.3)} size={84} color={C.bug}>LIMIT EXCEEDED</Slam>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 4 · shard map fails =================
const ShardMap: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const build = interpolate(f, [L(36.3), L(38.2)], [0, 0.63], clamp);
  const failed = f > L(38.3);
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="WHY REQUESTS FAILED" />
      <div style={{position: "absolute", left: 0, right: 0, top: 340, display: "grid", placeItems: "center"}}>
        <Slab w={900} h={300} d={40} rx={-8} ry={Math.sin(f / 40) * 7} color="#1C1E24" radius={28} glow={failed ? C.bug : undefined}
          front={<div style={{padding: "28px 34px", height: "100%", boxSizing: "border-box"}}>
            <div style={label}>FRONT-END · SHARD-MAP CACHE</div>
            <div style={{fontFamily: MONO, fontSize: 30, marginTop: 16, color: "#A3A7B0"}}>{typed("building shard map…", f, L(36.4), 40)}</div>
            <div style={{height: 26, marginTop: 20, borderRadius: 13, background: C.line}}>
              <div style={{width: `${build * 100}%`, height: "100%", borderRadius: 13, background: failed ? C.bug : AMBER}} />
            </div>
            {failed ? <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.bug, marginTop: 18}}>✗ BUILD FAILED · no threads left</div> : null}
          </div>} />
      </div>
      {f > L(39.0) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 760, opacity: out(f, L(39.1), L(39.5))}}>
          <svg width={952} height={560}>
            <rect x={20} y={220} width={230} height={120} rx={20} fill="#20232A" stroke={C.bug} strokeWidth={4} />
            <text x={135} y={272} fill={C.text} fontFamily="monospace" fontSize={28} fontWeight={800} textAnchor="middle">front-end</text>
            <text x={135} y={312} fill={C.bug} fontFamily="monospace" fontSize={22} textAnchor="middle">map = ∅</text>
            {[60, 250, 440].map((y, i) => (
              <g key={i}>
                <path d={`M250 280 C 450 280, 520 ${y + 60}, 690 ${y + 60}`} stroke={C.dim} strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={-f * 2} fill="none" />
                <rect x={690} y={y} width={240} height={120} rx={20} fill="#20232A" stroke={C.line} strokeWidth={3} />
                <text x={810} y={y + 70} fill="#A3A7B0" fontFamily="monospace" fontSize={26} textAnchor="middle">shard {["A–F", "G–P", "Q–Z"][i]}</text>
                <text x={500} y={[150, 270, 420][i]} fill={AMBER} fontFamily="sans-serif" fontWeight={900} fontSize={64} textAnchor="middle" opacity={0.5 + 0.5 * Math.sin(f / 6 + i)}>?</text>
              </g>
            ))}
          </svg>
          <div style={{fontFamily: MONO, fontSize: 24, color: "#A3A7B0"}}>which back-end owns this data? unknown.</div>
        </div>
      ) : null}
      {f > L(42.0) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1440}}>
          <Slam at={L(42.1)} size={92} color={C.bug}>requests → fail</Slam>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 5 · fix =================
const Fix: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const up = interpolate(f, [L(44.8), L(49.6)], [0, 12], clamp);
  const fu: [string, number][] = [["bigger servers → fewer threads", 51.4], ["alarms on thread count", 52.9]];
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="THE FIX" />
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Glass style={{opacity: out(f, L(44), L(44.4))}}>
          <div style={{fontFamily: MONO, fontSize: 34}}><span style={{color: C.g}}>$</span> {typed("restart front-end fleet --slowly", f, L(44.8), 45)}</div>
          <div style={{fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 8}}>(illustrative command)</div>
        </Glass>
      </div>
      <div style={{position: "absolute", left: 0, top: 500}}><Fleet n={12} tilt={-6} state={(i) => (i < up ? "ok" : "bad")} /></div>
      {f > L(47.0) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1010, opacity: out(f, L(47.05), L(47.4))}}>
          <Slam at={L(47.1)} size={70} color={AMBER}>a few hundred / hour</Slam>
        </div>
      ) : null}
      {f > L(49.0) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1130, fontFamily: MONO, fontSize: 30, opacity: out(f, L(49.1), L(49.5))}}>
          <div><span style={{color: AMBER}}>10:07 AM</span> first restarted servers take traffic</div>
          <div style={{marginTop: 8}}><span style={{color: C.g, fontWeight: 800}}>10:23 PM</span> <span style={{color: C.g}}>Kinesis fully normal ✓</span></div>
        </div>
      ) : null}
      {f > L(51.3) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1300}}>
          <Glass>
            <div style={label}>AWS FOLLOW-UPS</div>
            {fu.map(([s, at]) => (
              <div key={s} style={{fontFamily: MONO, fontSize: 30, marginTop: 14, opacity: out(f, L(at), L(at) + 8)}}><span style={{color: C.g}}>✓</span> {s}</div>
            ))}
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
  const cards: [number, string, string, string][] = [
    [55.34, "01", "Scaling can break you", "more servers = more work per server"],
    [57.6, "02", "Watch hidden limits", "threads · file handles · connections"],
  ];
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="THE LESSON" />
      <div style={{position: "absolute", left: 64, right: 90, top: 340, display: "flex", flexDirection: "column", gap: 34}}>
        {cards.map(([at, n, t, sub], i) => {
          const p = out(f, L(at), L(at) + 12);
          return f > L(at) - 1 ? (
            <div key={i} style={{transform: `translateY(${(1 - p) * 80}px)`, opacity: p}}>
              <Slab w={952} h={190} d={42} rx={-10} ry={Math.sin(f / 40 + i) * 6} color="#20232A" radius={24} glow={C.g}
                front={<div style={{display: "flex", alignItems: "center", gap: 30, height: "100%", padding: "0 36px"}}>
                  <span style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.g}}>{n}</span>
                  <div>
                    <div style={{fontFamily: SANS, fontSize: 52, fontWeight: 900}}>{t}</div>
                    <div style={{fontFamily: MONO, fontSize: 26, color: "#A3A7B0", marginTop: 6}}>{sub}</div>
                  </div>
                </div>} />
            </div>
          ) : null;
        })}
      </div>
      {f > L(59.2) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 860, opacity: out(f, L(59.25), L(59.6))}}>
          <Glass>
            <div style={{fontFamily: MONO, fontSize: 32}}><span style={{color: C.g}}>alert</span> if threads &gt; <Marker at={L(59.6)} color={C.g}>80% of limit</Marker></div>
            <div style={{fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 10}}>(illustrative alert rule)</div>
          </Glass>
        </div>
      ) : null}
      {f > L(60.3) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1180, opacity: out(f, L(60.37), L(60.7))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>REAL OUTAGES, DEBUGGED</div>
            <div style={{fontFamily: MONO, fontSize: 34, color: C.g, marginTop: 10}}>{typed("follow @debugdiaries.io", f, L(60.4), 60)}</div>
          </Glass>
          <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 14}}>Source: AWS, "Summary of the Amazon Kinesis Event in the Northern Virginia (US-EAST-1) Region"</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// bottom status strip: incident → restored, thread budget meter
const Status: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const th = t < 30 ? 55 : t < 35 ? interpolate(t, [30, 35], [55, 100]) : t < 49 ? 100 : 60;
  const restored = t >= 49.4;
  const col = restored ? C.g : t > 9.3 ? C.bug : AMBER;
  return (
    <div style={{position: "absolute", left: 64, right: 90, top: 1670, height: 80, borderRadius: 20, display: "flex", alignItems: "center", gap: 18, padding: "0 22px", background: "rgba(255,255,255,.05)", border: `1.5px solid ${col}55`, backdropFilter: "blur(18px)", opacity: out(f, 8, 20), zIndex: 10, fontFamily: MONO, fontSize: 21}}>
      <span style={{width: 14, height: 14, borderRadius: 7, background: col, opacity: restored ? 1 : Math.floor(f / 12) % 2 ? 1 : 0.35}} />
      <span style={{color: col, fontWeight: 800, letterSpacing: "0.1em"}}>{restored ? "RESTORED" : "INCIDENT"}</span>
      <span style={{color: C.dim}}>{restored ? "10:23 PM PST" : "05:15 AM PST"}</span>
      <span style={{marginLeft: "auto", color: C.dim}}>threads</span>
      <div style={{width: 120, height: 12, borderRadius: 6, background: C.line, overflow: "hidden"}}><div style={{width: `${th}%`, height: "100%", background: th > 95 ? C.bug : C.g}} /></div>
      <span style={{color: th > 95 ? C.bug : C.g, width: 70, textAlign: "right"}}>{th > 99 ? "MAX" : `${Math.round(th)}%`}</span>
    </div>
  );
};

const COMPS: React.FC<{off: number}>[] = [Symptom, Investigate, Threads, ShardMap, Fix, Lesson];

export const DebugDiaries033: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : E33_TOTAL - CUTS[i]));
  const pres = [glitch(), slide({direction: "from-right"}), flip({direction: "from-left"}), clockWipe({width: 1080, height: 1920}), wipe({direction: "from-bottom"})];
  return (
    <AbsoluteFill style={{background: "#121316", color: C.text}}>
      <TransitionSeries>
        {COMPS.map((Comp, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={durs[i]}>
              <Comp off={CUTS[i]} />
            </TransitionSeries.Sequence>
            {i + 1 < COMPS.length ? (
              <TransitionSeries.Transition presentation={pres[i] as never} timing={i === 1 ? springTiming({config: {damping: 200}, durationInFrames: TR}) : linearTiming({durationInFrames: TR, easing: Easing.inOut(Easing.cubic)})} />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Status />
      <AbsoluteFill style={{zIndex: 20}}><Hud ep="033" total={E33_TOTAL} /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
