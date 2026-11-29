// Book Bytes · EP 01 — Atomic Habits (James Clear): the "1% better every day" idea, explained in our own words.
// Math (verified in Python): 1.01^365 = 37.78, 0.99^365 = 0.0255 ≈ 0.03. Book shown as a generic slab, not the real cover.
// Voice: Sarvam (shubh_enhi_ads, bulbul:v4-flash), content/books/pilot-atomic/. Timing is driven by CUTS: every animation
// inside a scene is placed at a fraction of that scene's length, so new voice timings only need new CUTS.
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring, Easing} from "remotion";
import {TransitionSeries, linearTiming, springTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {wipe} from "@remotion/transitions/wipe";
import {flip} from "@remotion/transitions/flip";
import {clockWipe} from "@remotion/transitions/clock-wipe";
import {fade} from "@remotion/transitions/fade";
import {MONO, SANS, clamp, out, typed} from "../debugdiaries/cine";
import {Grain, Reveal} from "../debugdiaries/glass";
import {Slab, Shadow} from "../debugdiaries/depth";
import {glitch} from "../debugdiaries/tseries";

// ---- timing (seconds of final voice.wav) ----
const T = (s: number) => Math.round(s * 30);
export const A1_CUES = [0, 7.2, 16.93, 23.89, 31.69, 40.41];
export const A1_END = 46.83;
const CUTS = A1_CUES.map(T);
export const A1_TOTAL = T(A1_END) + 15;
const TR = 16;

// ---- warm "library at night" palette ----
const K = {bg: "#14110E", paper: "#F3E9D2", ink: "#EFE6D6", dim: "#8E8372", line: "#2E2821", amber: "#F5B841", bad: "#FF7A6B", good: "#7BE0A0"};
const lbl: React.CSSProperties = {fontFamily: MONO, fontSize: 24, letterSpacing: "0.16em", color: K.dim};

const Bg: React.FC<{hue?: string}> = ({hue = K.amber}) => {
  const f = useCurrentFrame();
  const a = f / 100;
  return (
    <>
      <AbsoluteFill style={{background: K.bg}} />
      <AbsoluteFill style={{background: `radial-gradient(600px 600px at ${340 + Math.sin(a) * 120}px ${700 + Math.cos(a * 0.8) * 150}px, ${hue}26, transparent 70%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(520px 520px at ${760 + Math.cos(a * 0.9) * 100}px ${1300 + Math.sin(a * 0.7) * 160}px, ${K.bad}14, transparent 70%)`}} />
      {/* faint ruled-paper lines */}
      <AbsoluteFill style={{backgroundImage: "linear-gradient(rgba(243,233,210,.035) 2px, transparent 2px)", backgroundSize: "100% 64px"}} />
    </>
  );
};

// scene-local helpers: p(x) = frame at fraction x of this scene's length
const useScene = (i: number) => {
  const f = useCurrentFrame();
  const len = (i + 1 < CUTS.length ? CUTS[i + 1] : T(A1_END)) - CUTS[i];
  const p = (x: number) => Math.round(len * x);
  return {f, len, p};
};

const Tag: React.FC<{text: string; color?: string}> = ({text, color = K.amber}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: "absolute", left: 64, top: 262, display: "flex", alignItems: "center", gap: 20, fontFamily: MONO, fontSize: 30, letterSpacing: "0.16em", color}}>
      <span style={{width: out(f, 0, 10) * 60, height: 4, background: color}} />
      <span>{typed(text, f, 3, 80)}</span>
    </div>
  );
};

const Big: React.FC<{at: number; size: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at, size, color = K.ink, children, style}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 12, mass: 0.6}});
  return (
    <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", lineHeight: 0.95, fontSize: size, color, opacity: interpolate(f, [at, at + 4], [0, 1], clamp), transform: `scale(${1 + (1 - s) * 1.1})`, filter: s < 0.6 ? `blur(${(0.6 - s) * 10}px)` : undefined, whiteSpace: "nowrap", ...style}}>{children}</div>
  );
};

// ================= 1 · hook: 1x → 37.78x =================
const Hook: React.FC = () => {
  const {f, p} = useScene(0);
  const day = Math.round(interpolate(f, [p(0.12), p(0.62)], [0, 365], {...clamp, easing: Easing.in(Easing.quad)}));
  const val = Math.pow(1.01, day);
  const bars = 36;
  return (
    <AbsoluteFill>
      <Bg />
      <Tag text="BOOK IDEA · 60 SEC" />
      <div style={{position: "absolute", left: 64, right: 90, top: 340}}>
        <Reveal at={0} size={76} color={K.ink}>37x better</Reveal>
        <Reveal at={6} size={76} color={K.amber} style={{marginTop: 6}}>in one year?</Reveal>
      </div>
      {/* live counter */}
      <div style={{position: "absolute", left: 0, right: 0, top: 620, textAlign: "center"}}>
        <div style={{...lbl}}>DAY {String(day).padStart(3, "0")} / 365</div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "70%", fontSize: 250, lineHeight: 1, color: day >= 365 ? K.amber : K.ink, textShadow: day >= 365 ? `0 0 60px ${K.amber}88` : undefined, fontVariantNumeric: "tabular-nums"}}>
          {val.toFixed(2)}x
        </div>
      </div>
      {/* growing bar chart */}
      <div style={{position: "absolute", left: 90, right: 120, top: 1000, height: 420, display: "flex", alignItems: "flex-end", gap: 6}}>
        {Array.from({length: bars}).map((_, i) => {
          const d = (i + 1) * (365 / bars);
          const h = (Math.pow(1.01, d) / 37.8) * 420;
          const on = day >= d;
          return <div key={i} style={{flex: 1, height: on ? Math.max(6, h) : 6, borderRadius: 4, background: on ? `linear-gradient(${K.amber}, ${K.amber}66)` : K.line}} />;
        })}
      </div>
      {f > p(0.33) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1470, display: "flex", gap: 18, alignItems: "baseline", opacity: out(f, p(0.33), p(0.33) + 8)}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: K.dim, textDecoration: "line-through"}}>big goals</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: K.dim, textDecoration: "line-through"}}>motivation</span>
        </div>
      ) : null}
      {f > p(0.68) ? <div style={{position: "absolute", left: 64, top: 1540}}><Big at={p(0.68)} size={92} color={K.amber}>JUST 1% A DAY</Big></div> : null}
    </AbsoluteFill>
  );
};

// ================= 2 · the book + the formula =================
const Book3D: React.FC<{ry: number}> = ({ry}) => (
  <div style={{display: "grid", placeItems: "center"}}>
    <Slab w={420} h={600} d={90} rx={-6} ry={ry} color="#2A2117" radius={10} glow={K.amber}
      front={<div style={{width: "100%", height: "100%", padding: "70px 40px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", background: `linear-gradient(160deg, #3A2C1C, #1E1710)`}}>
        <div style={{...lbl, color: K.amber}}>THE BOOK</div>
        <div>
          <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 92, lineHeight: 0.95, color: K.paper}}>ATOMIC<br />HABITS</div>
          <div style={{width: 80, height: 6, background: K.amber, margin: "26px 0"}} />
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: K.dim}}>James Clear</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 20, color: K.dim}}>(illustration)</div>
      </div>} />
    <Shadow w={420} style={{marginTop: 22}} />
  </div>
);

const Formula: React.FC = () => {
  const {f, p} = useScene(1);
  const fx = (x: number, at: number) => ({opacity: out(f, at, at + 8), transform: `translateY(${(1 - out(f, at, at + 8)) * 30}px)`, display: "inline-block"});
  const res = Math.min(37.78, interpolate(f, [p(0.74), p(0.86)], [1, 37.78], clamp));
  return (
    <AbsoluteFill>
      <Bg />
      <Tag text="THE IDEA" />
      <div style={{position: "absolute", left: 0, right: 0, top: 360, transform: `translateY(${(1 - out(f, 0, 18)) * 200}px)`, opacity: out(f, 0, 12)}}>
        <Book3D ry={-24 + interpolate(f, [0, p(1)], [0, 30], clamp)} />
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 1130, textAlign: "center"}}>
        {f > p(0.18) ? <div style={{...lbl, opacity: out(f, p(0.18), p(0.18) + 8)}}>1% BETTER · EVERY DAY · FOR A YEAR</div> : null}
        <div style={{marginTop: 26, fontFamily: MONO, fontWeight: 700, fontSize: 92, color: K.ink}}>
          {f > p(0.22) ? <span style={fx(0, p(0.22))}>1.01</span> : null}
          {f > p(0.34) ? <sup style={{...fx(0, p(0.34)), fontSize: 56, color: K.amber, verticalAlign: "top", marginLeft: 6}}>365</sup> : null}
        </div>
        {f > p(0.74) ? (
          <div style={{marginTop: 24}}>
            <span style={{fontFamily: MONO, fontSize: 60, color: K.dim}}>= </span>
            <span style={{fontFamily: SANS, fontWeight: 900, fontStretch: "72%", fontSize: 170, color: K.amber, textShadow: `0 0 50px ${K.amber}77`, fontVariantNumeric: "tabular-nums"}}>{res.toFixed(2)}x</span>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

// ================= 3 · the reverse =================
const W = 900, H = 640;
const pathFor = (fn: (d: number) => number, upto: number, maxY: number) => {
  let s = "";
  for (let d = 0; d <= upto; d += 3) {
    const x = (d / 365) * W, y = H - (fn(d) / maxY) * H;
    s += `${d === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return s;
};
const Reverse: React.FC = () => {
  const {f, p} = useScene(2);
  const maxY = 2;
  const dn = Math.round(interpolate(f, [p(0.2), p(0.72)], [0, 365], clamp));
  const val = Math.pow(0.99, dn);
  return (
    <AbsoluteFill>
      <Bg hue={K.bad} />
      <Tag text="AND THE REVERSE?" color={K.bad} />
      <div style={{position: "absolute", left: 64, right: 90, top: 340}}>
        <Reveal at={0} size={74} color={K.ink}>1% worse a day</Reveal>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 64, color: K.bad, marginTop: 20, opacity: out(f, p(0.1), p(0.1) + 8)}}>0.99<sup style={{fontSize: 38}}>365</sup> = {val.toFixed(2)}x</div>
      </div>
      <svg width={W + 40} height={H + 80} style={{position: "absolute", left: 70, top: 640, overflow: "visible"}}>
        <line x1={0} y1={H - H / maxY} x2={W} y2={H - H / maxY} stroke={K.dim} strokeDasharray="8 10" strokeWidth={2} />
        <text x={W} y={H - H / maxY - 14} fill={K.dim} fontFamily={MONO} fontSize={22} textAnchor="end">START · 1.00x</text>
        <line x1={0} y1={H} x2={W} y2={H} stroke={K.line} strokeWidth={3} />
        <path d={pathFor((d) => Math.pow(0.99, d), dn, maxY)} stroke={K.bad} strokeWidth={9} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${K.bad}88)`}} />
        {dn > 0 ? <circle cx={(dn / 365) * W} cy={H - (val / maxY) * H} r={16} fill={K.bad} /> : null}
        <text x={0} y={H + 50} fill={K.dim} fontFamily={MONO} fontSize={22}>DAY 0</text>
        <text x={W} y={H + 50} fill={K.dim} fontFamily={MONO} fontSize={22} textAnchor="end">DAY 365</text>
      </svg>
      {f > p(0.72) ? <div style={{position: "absolute", left: 64, top: 1470}}><Big at={p(0.72)} size={104} color={K.bad}>ALMOST ZERO.</Big></div> : null}
    </AbsoluteFill>
  );
};

// ================= 4 · the trap: results come late =================
const Trap: React.FC = () => {
  const {f, p} = useScene(3);
  const maxY = 38;
  const draw = interpolate(f, [p(0.03), p(0.42)], [0, 365], clamp);
  const exp = (d: number) => Math.pow(1.01, d);
  const lin = (d: number) => 1 + d * (36.78 / 365);
  // the quit point: where the gap between expectation and reality is largest
  const qd = 230;
  const qx = (qd / 365) * W, qy = H - (exp(qd) / maxY) * H;
  return (
    <AbsoluteFill>
      <Bg />
      <Tag text="THE TRAP" />
      <div style={{position: "absolute", left: 64, right: 90, top: 340}}>
        <Reveal at={0} size={70} color={K.ink}>At first, you see</Reveal>
        <Reveal at={6} size={70} color={K.amber} style={{marginTop: 6}}>no difference.</Reveal>
      </div>
      <svg width={W + 40} height={H + 80} style={{position: "absolute", left: 70, top: 640, overflow: "visible"}}>
        <line x1={0} y1={H} x2={W} y2={H} stroke={K.line} strokeWidth={3} />
        <path d={pathFor(lin, draw, maxY)} stroke={K.dim} strokeWidth={5} strokeDasharray="14 12" fill="none" />
        <path d={pathFor(exp, draw, maxY)} stroke={K.amber} strokeWidth={9} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${K.amber}88)`}} />
        {f > p(0.12) ? <text x={W * 0.08} y={H - (lin(365 * 0.3) / maxY) * H - 40} fill={K.dim} fontFamily={MONO} fontSize={24} opacity={out(f, p(0.12), p(0.12) + 8)}>what you expect</text> : null}
        {f > p(0.2) ? <text x={W * 0.42} y={H - 30} fill={K.amber} fontFamily={MONO} fontSize={24} opacity={out(f, p(0.2), p(0.2) + 8)}>what actually happens</text> : null}
        {f > p(0.5) ? (
          <g opacity={out(f, p(0.5), p(0.5) + 8)}>
            <line x1={qx} y1={H - (lin(qd) / maxY) * H} x2={qx} y2={qy} stroke={K.bad} strokeWidth={4} />
            <circle cx={qx} cy={qy} r={20 + Math.sin(f / 4) * 3} fill="none" stroke={K.bad} strokeWidth={5} />
            <text x={qx + 34} y={qy + 56} fill={K.bad} fontFamily={MONO} fontSize={28} fontWeight={700}>✕ most quit here</text>
          </g>
        ) : null}
      </svg>
      {f > p(0.24) ? <div style={{position: "absolute", left: 64, top: 1470, fontFamily: SANS, fontWeight: 800, fontSize: 54, color: K.ink, opacity: out(f, p(0.24), p(0.24) + 8)}}>Results arrive <span style={{color: K.amber}}>late.</span></div> : null}
    </AbsoluteFill>
  );
};

// ================= 5 · systems over goals =================
const System: React.FC = () => {
  const {f, p} = useScene(4);
  const {fps} = useVideoConfig();
  const days = 28;
  const filled = Math.round(interpolate(f, [p(0.43), p(0.95)], [0, days], clamp));
  return (
    <AbsoluteFill>
      <Bg hue={K.good} />
      <Tag text="THE FIX" color={K.good} />
      <div style={{position: "absolute", left: 64, right: 64, top: 340, display: "flex", gap: 28}}>
        {[{t: "GOAL", s: "where you want to go", c: K.dim, at: 0, off: true}, {t: "SYSTEM", s: "what you do daily", c: K.good, at: p(0.25), off: false}].map((b) => {
          const s = spring({frame: f - b.at, fps, config: {damping: 14}});
          const strike = b.off ? interpolate(f, [p(0.15), p(0.24)], [0, 1], clamp) : 0;
          return (
            <div key={b.t} style={{flex: 1, opacity: s, transform: `translateY(${(1 - s) * 60}px)`}}>
              <Slab w={460} h={230} d={40} rx={-8} ry={b.off ? 10 : -10} color={b.off ? "#1E1A15" : "#183024"} glow={b.off ? undefined : K.good} radius={22}
                front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", textAlign: "center"}}>
                  <div>
                    <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 80, color: b.c, position: "relative", display: "inline-block"}}>
                      {b.t}
                      {b.off ? <div style={{position: "absolute", left: -10, right: -10, top: "50%", height: 7, background: K.bad, transform: `scaleX(${strike})`, transformOrigin: "0 50%"}} /> : null}
                    </div>
                    <div style={{fontFamily: MONO, fontSize: 22, color: K.dim, marginTop: 8}}>{b.s}</div>
                  </div>
                </div>} />
            </div>
          );
        })}
      </div>
      {/* habit chips */}
      <div style={{position: "absolute", left: 64, right: 64, top: 660, display: "flex", gap: 22}}>
        {[["📖", "10 pages / day", p(0.43)], ["🚶", "10 min walk / day", p(0.6)]].map(([i, t, at]) => (
          f > (at as number) ? <div key={t as string} style={{flex: 1, padding: "22px 24px", borderRadius: 24, background: "rgba(243,233,210,.06)", border: `1.5px solid ${K.good}55`, fontFamily: SANS, fontWeight: 800, fontSize: 38, color: K.ink, opacity: out(f, at as number, (at as number) + 8)}}>{i} {t}</div> : <div key={t as string} style={{flex: 1}} />
        ))}
      </div>
      {/* 4-week streak calendar, solid tiles */}
      <div style={{position: "absolute", left: 90, right: 90, top: 860, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 16}}>
        {Array.from({length: days}).map((_, i) => {
          const on = i < filled;
          const pop = on ? spring({frame: f - (p(0.43) + i * ((p(0.95) - p(0.43)) / days)), fps, config: {damping: 11}}) : 0;
          return (
            <div key={i} style={{aspectRatio: "1", borderRadius: 16, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 24, color: on ? K.bg : K.dim,
              background: on ? K.good : "#1E1A15", border: `1.5px solid ${on ? K.good : K.line}`, transform: `scale(${on ? 0.8 + pop * 0.2 : 1}) translateY(${on ? 0 : 0}px)`,
              boxShadow: on ? `0 8px 0 #2F7A4E, 0 0 22px ${K.good}55` : "0 8px 0 #0C0A08"}}>{on ? "✓" : i + 1}</div>
          );
        })}
      </div>
      {f > p(0.79) ? <div style={{position: "absolute", left: 64, top: 1480}}><Big at={p(0.79)} size={84} color={K.good}>SMALL. BUT DAILY.</Big></div> : null}
    </AbsoluteFill>
  );
};

// ================= 6 · start today =================
const Start: React.FC = () => {
  const {f, p} = useScene(5);
  return (
    <AbsoluteFill>
      <Bg />
      <Tag text="START TODAY" />
      <div style={{position: "absolute", left: 0, right: 0, top: 440, display: "grid", placeItems: "center"}}>
        <Slab w={760} h={520} d={70} rx={-8 + Math.sin(f / 30) * 3} ry={Math.sin(f / 40) * 10} color="#2A2117" glow={K.amber} radius={34}
          front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", textAlign: "center"}}>
            <div>
              <div style={{...lbl}}>TODAY = DAY</div>
              <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "70%", fontSize: 300, lineHeight: 1, color: K.amber, textShadow: `0 0 60px ${K.amber}77`}}>1</div>
            </div>
          </div>} />
        <Shadow w={760} style={{marginTop: 26}} />
      </div>
      <div style={{position: "absolute", left: 64, right: 90, top: 1130, display: "flex", gap: 24, alignItems: "baseline"}}>
        {f > p(0.16) ? <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: K.dim, textDecoration: "line-through", opacity: out(f, p(0.16), p(0.16) + 8)}}>tomorrow</span> : null}
        {f > p(0.36) ? <Big at={p(0.36)} size={90} color={K.ink}>TODAY.</Big> : null}
      </div>
      {f > p(0.5) ? (
        <div style={{position: "absolute", left: 64, right: 90, top: 1300, padding: "24px 28px", borderRadius: 26, background: "rgba(243,233,210,.06)", border: `1.5px solid ${K.amber}55`, borderLeft: `8px solid ${K.amber}`, opacity: out(f, p(0.5), p(0.5) + 8)}}>
          <div style={lbl}>ONE BOOK IDEA AT A TIME</div>
          <div style={{fontFamily: MONO, fontSize: 36, color: K.amber, marginTop: 10}}>{typed("follow for more book ideas →", f, p(0.52), 50)}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// bottom chapter strip
const STEPS = ["Hook", "Idea", "Reverse", "Trap", "System", "Start"];
const Strip: React.FC = () => {
  const f = useCurrentFrame();
  let idx = 0;
  CUTS.forEach((c, i) => { if (f >= c) idx = i; });
  return (
    <div style={{position: "absolute", left: 64, right: 64, top: 1690, height: 76, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", background: "rgba(243,233,210,.05)", border: "1.5px solid rgba(243,233,210,.12)", opacity: out(f, 8, 20), zIndex: 10}}>
      {STEPS.map((st, i) => {
        const done = i < idx, cur = i === idx;
        return (
          <React.Fragment key={st}>
            <span style={{fontFamily: MONO, fontSize: 21, padding: "6px 10px", borderRadius: 10, whiteSpace: "nowrap", color: done ? K.good : cur ? K.amber : K.dim, background: cur ? `${K.amber}1f` : "transparent", border: cur ? `1.5px solid ${K.amber}66` : "1.5px solid transparent"}}>{done ? "✓ " : cur ? "● " : ""}{st}</span>
            {i < STEPS.length - 1 ? <span style={{color: K.dim, fontSize: 18}}>›</span> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const Header: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: "absolute", left: 64, right: 64, top: 140, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 30, letterSpacing: "0.12em", color: K.dim}}>
        <span>BOOK BYTES · <span style={{color: K.amber}}>EP 01</span></span>
        <span>ATOMIC HABITS</span>
      </div>
      <div style={{position: "absolute", left: 64, right: 64, top: 200, height: 5, background: K.line, borderRadius: 3}}>
        <div style={{width: `${Math.min(1, f / A1_TOTAL) * 100}%`, height: "100%", background: K.amber, borderRadius: 3}} />
      </div>
    </>
  );
};

const COMPS: React.FC[] = [Hook, Formula, Reverse, Trap, System, Start];
export const BookBytes01: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : A1_TOTAL - CUTS[i]));
  const pres = [slide({direction: "from-right"}), glitch(), wipe({direction: "from-bottom-left"}), flip({direction: "from-right"}), clockWipe({width: 1080, height: 1920})];
  return (
    <AbsoluteFill style={{background: K.bg, color: K.ink}}>
      <TransitionSeries>
        {COMPS.map((Comp, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={durs[i]}><Comp /></TransitionSeries.Sequence>
            {i + 1 < COMPS.length ? <TransitionSeries.Transition presentation={pres[i] as never} timing={i === 3 ? springTiming({config: {damping: 200}, durationInFrames: TR}) : linearTiming({durationInFrames: TR})} /> : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Strip />
      <AbsoluteFill style={{zIndex: 20}}><Header /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
// keep fade import used for quick swaps
void fade;
