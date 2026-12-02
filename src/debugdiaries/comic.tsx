// "Comic History Cartoon" kit: cream halftone paper, inked panels with hard offset shadows, speech bubbles
// with real tails, yellow narration captions, SFX starbursts, and original cartoon props/characters:
// Dude (person with moods), Servo (server with a face), Envelope (a request with a stamp/key), PhoneToon,
// Ledger, Ticket, Receipt, Rays, InkArrow. Everything is drawn here (no brand art). First used in SystemUnlocked01Comic.
import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, random} from "remotion";
import "@fontsource/bangers/400.css";
import "@fontsource/kalam/700.css";
import {clamp} from "./cine";

export const K = {
  paper: "#FFF3D6", ink: "#17120D", yel: "#FFD23F", red: "#E8443A", blue: "#2F80ED", sky: "#8FD3FF",
  pink: "#FF8FB1", mint: "#2BB673", coral: "#FF6B5B", orange: "#FF9F1C", purple: "#8E6CEF", grey: "#B9B4AA",
};
export const TITLE = "'Bangers', 'Kalam', sans-serif";
export const HAND = "'Kalam', 'Comic Relief', sans-serif";
export const MONOC = "'JetBrains Mono', monospace";

const sp = (f: number, at: number, fps: number, damping = 11, mass = 0.6) => spring({frame: f - at, fps, config: {damping, mass}});
export const inked = (w = 6): React.CSSProperties => ({border: `${w}px solid ${K.ink}`});

// ---------- backgrounds ----------
export const Paper: React.FC<{tint?: string}> = ({tint}) => (
  <>
    <AbsoluteFill style={{background: K.paper}} />
    {tint ? <AbsoluteFill style={{background: `radial-gradient(900px 900px at 50% 45%, ${tint}55, transparent 75%)`}} /> : null}
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${K.ink} 22%, transparent 24%)`, backgroundSize: "20px 20px", opacity: 0.07}} />
  </>
);
export const Rays: React.FC<{color: string; x?: string; y?: string; op?: number; speed?: number}> = ({color, x = "50%", y = "50%", op = 0.5, speed = 0.25}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: op, background: `repeating-conic-gradient(from ${f * speed}deg at ${x} ${y}, ${color} 0deg 7deg, transparent 7deg 14deg)`}} />;
};
export const Dots: React.FC<{color?: string; size?: number; op?: number}> = ({color = K.ink, size = 16, op = 0.12}) => (
  <AbsoluteFill style={{backgroundImage: `radial-gradient(${color} 26%, transparent 28%)`, backgroundSize: `${size}px ${size}px`, opacity: op}} />
);

// ---------- panel ----------
export const Panel: React.FC<{x: number; y: number; w: number; h: number; at: number; bg?: string; rot?: number; from?: "left" | "right" | "up" | "pop"; dots?: string; children?: React.ReactNode}> = ({x, y, w, h, at, bg = "#FFFFFF", rot = 0, from = "pop", dots, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = sp(f, at, fps, 13, 0.7);
  if (f < at) return null;
  const tx = from === "left" ? (1 - s) * -1100 : from === "right" ? (1 - s) * 1100 : 0;
  const ty = from === "up" ? (1 - s) * 900 : 0;
  const sc = from === "pop" ? 0.6 + 0.4 * s : 1;
  return (
    <div style={{position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc})`, opacity: Math.min(1, s * 3)}}>
      <div style={{position: "absolute", inset: 0, background: K.ink, transform: "translate(12px, 12px)", borderRadius: 8}} />
      <div style={{position: "absolute", inset: 0, background: bg, ...inked(7), borderRadius: 8, overflow: "hidden", boxSizing: "border-box"}}>
        {dots ? <Dots color={dots} size={18} op={0.22} /> : null}
        <div style={{position: "absolute", inset: 0}}>{children}</div>
      </div>
    </div>
  );
};

// ---------- narration caption ----------
export const Caption: React.FC<{x: number; y: number; at: number; children: React.ReactNode; size?: number; bg?: string; rot?: number}> = ({x, y, at, children, size = 40, bg = K.yel, rot = -1.5}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = sp(f, at, fps, 14);
  if (f < at) return null;
  return (
    <div style={{position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) translateX(${(1 - s) * -80}px)`, opacity: Math.min(1, s * 3), background: bg, ...inked(5), boxShadow: `7px 7px 0 ${K.ink}`, padding: "8px 18px 4px", fontFamily: TITLE, fontSize: size, letterSpacing: "0.04em", color: K.ink, whiteSpace: "nowrap"}}>
      {children}
    </div>
  );
};

// ---------- speech bubble with a real tail ----------
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; at: number; tail: [number, number]; children: React.ReactNode; size?: number; fill?: string; color?: string; font?: string}> = ({x, y, w, h, at, tail, children, size = 44, fill = "#FFFFFF", color = K.ink, font = HAND}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = sp(f, at, fps, 9, 0.55);
  if (f < at) return null;
  const [tx, ty] = tail;
  const below = ty > y + h;
  const bx = Math.max(x + 50, Math.min(x + w - 50, tx));
  const by = below ? y + h - 7 : y + 7;
  const half = Math.min(34, w / 6);
  return (
    <div style={{position: "absolute", inset: 0, transform: `scale(${s})`, transformOrigin: `${tx}px ${ty}px`, pointerEvents: "none"}}>
      <div style={{position: "absolute", left: x, top: y, width: w, height: h, background: fill, ...inked(6), borderRadius: h / 2.4, boxSizing: "border-box", display: "grid", placeItems: "center", padding: "0 26px", textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: size, lineHeight: 1.05, color}}>
        <div>{children}</div>
      </div>
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0, overflow: "visible"}}>
        <polygon points={`${bx - half},${by} ${bx + half},${by} ${tx},${ty}`} fill={fill} />
        <polyline points={`${bx - half},${by + (below ? 3 : -3)} ${tx},${ty} ${bx + half},${by + (below ? 3 : -3)}`} fill="none" stroke={K.ink} strokeWidth={6} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// ---------- SFX starburst ----------
export const Burst: React.FC<{x: number; y: number; r: number; at: number; text: string; fill?: string; size?: number; rot?: number; textColor?: string; seed?: string}> = ({x, y, r, at, text, fill = K.yel, size = 72, rot = -8, textColor = "#FFFFFF", seed = "b"}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = sp(f, at, fps, 7, 0.5);
  if (f < at) return null;
  const n = 16;
  const pts = Array.from({length: n * 2}, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? r * (0.68 + random(`${seed}${i}`) * 0.08) : r * (0.95 + random(`${seed}${i}`) * 0.12);
    return `${Math.cos(a) * rr * 1.25},${Math.sin(a) * rr}`;
  }).join(" ");
  const wob = Math.sin((f - at) / 4) * 2;
  return (
    <div style={{position: "absolute", left: x, top: y, width: 0, height: 0, transform: `scale(${s}) rotate(${rot + wob}deg)`}}>
      <svg width={r * 3} height={r * 2.6} viewBox={`${-r * 1.5} ${-r * 1.3} ${r * 3} ${r * 2.6}`} style={{position: "absolute", left: -r * 1.5, top: -r * 1.3, overflow: "visible"}}>
        <polygon points={pts} fill={K.ink} transform="translate(10 10)" />
        <polygon points={pts} fill={fill} stroke={K.ink} strokeWidth={7} strokeLinejoin="round" />
      </svg>
      <div style={{position: "absolute", left: -r * 1.4, width: r * 2.8, top: -size * 0.62, textAlign: "center", fontFamily: TITLE, fontSize: size, lineHeight: 1.1, color: textColor, WebkitTextStroke: `${Math.max(3, size / 16)}px ${K.ink}`, paintOrder: "stroke fill", letterSpacing: "0.03em", whiteSpace: "nowrap"}}>{text}</div>
    </div>
  );
};

// Big comic title text (Bangers with ink outline and hard shadow).
export const Pow: React.FC<{at: number; size: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at, size, color = K.yel, children, style}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = sp(f, at, fps, 8, 0.55);
  if (f < at) return null;
  return (
    <div style={{fontFamily: TITLE, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${Math.max(4, size / 14)}px ${K.ink}`, paintOrder: "stroke fill", textShadow: `${size / 16}px ${size / 16}px 0 ${K.ink}`, transform: `scale(${0.3 + 0.7 * s}) rotate(${(1 - s) * -10}deg)`, letterSpacing: "0.03em", whiteSpace: "nowrap", ...style}}>{children}</div>
  );
};

// ---------- characters & props (all SVG, thick ink) ----------
export type Mood = "happy" | "worry" | "shock" | "smug" | "think";
export const Dude: React.FC<{x: number; y: number; scale?: number; mood?: Mood; shirt?: string; hair?: string; skin?: string; flip?: boolean; arm?: "up" | "down" | "phone"}> = ({x, y, scale = 1, mood = "happy", shirt = K.blue, hair = "#3B2A1E", skin = "#F2C29B", flip, arm = "down"}) => {
  const f = useCurrentFrame();
  const blink = f % 90 > 84;
  const bob = Math.sin(f / 9) * 3;
  const ink = {stroke: K.ink, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
  const eyeR = mood === "shock" ? 20 : 15;
  const pupil = mood === "shock" ? 5 : 8;
  return (
    <svg width={300} height={380} viewBox="0 0 300 380" style={{position: "absolute", left: x, top: y, transform: `scale(${scale * (flip ? -1 : 1)}, ${scale}) translateY(${bob}px)`, transformOrigin: "50% 100%", overflow: "visible"}}>
      {/* body */}
      <path d="M60 380 Q60 250 150 250 Q240 250 240 380 Z" fill={shirt} {...ink} />
      {arm === "up" ? <path d="M228 290 Q275 240 262 180" fill="none" {...ink} strokeWidth={26} stroke={K.ink} /> : null}
      {arm === "up" ? <path d="M228 290 Q275 240 262 180" fill="none" strokeWidth={14} stroke={shirt} strokeLinecap="round" /> : null}
      {arm === "phone" ? <><rect x={188} y={250} width={70} height={110} rx={12} fill="#2A2D34" {...ink} /><rect x={198} y={262} width={50} height={78} rx={6} fill={K.sky} /></> : null}
      {/* neck + head */}
      <rect x={128} y={215} width={44} height={45} fill={skin} {...ink} />
      <ellipse cx={150} cy={150} rx={92} ry={98} fill={skin} {...ink} />
      {/* hair */}
      <path d="M62 140 Q55 50 150 46 Q250 44 240 140 Q225 95 196 92 Q170 112 140 94 Q110 116 88 98 Q70 112 62 140 Z" fill={hair} {...ink} />
      {/* brows */}
      {mood === "worry" ? <><path d="M95 108 L130 120" {...ink} /><path d="M205 108 L170 120" {...ink} /></> : null}
      {mood === "smug" ? <><path d="M95 118 L130 112" {...ink} /><path d="M170 112 L205 118" {...ink} /></> : null}
      {mood === "shock" ? <><path d="M92 98 Q112 86 132 98" fill="none" {...ink} /><path d="M168 98 Q188 86 208 98" fill="none" {...ink} /></> : null}
      {/* eyes */}
      {blink ? <><path d="M100 148 L134 148" {...ink} /><path d="M166 148 L200 148" {...ink} /></> : (
        <>
          <circle cx={117} cy={148} r={eyeR} fill="#fff" {...ink} strokeWidth={5} />
          <circle cx={183} cy={148} r={eyeR} fill="#fff" {...ink} strokeWidth={5} />
          <circle cx={mood === "think" ? 124 : 119} cy={mood === "think" ? 141 : 150} r={pupil} fill={K.ink} />
          <circle cx={mood === "think" ? 190 : 185} cy={mood === "think" ? 141 : 150} r={pupil} fill={K.ink} />
        </>
      )}
      {/* mouth */}
      {mood === "happy" ? <path d="M112 192 Q150 228 188 192" fill="#9E2B25" {...ink} /> : null}
      {mood === "smug" ? <path d="M120 198 Q160 212 190 188" fill="none" {...ink} /> : null}
      {mood === "worry" ? <path d="M115 205 Q130 192 145 205 Q160 218 175 205 Q185 196 190 202" fill="none" {...ink} /> : null}
      {mood === "shock" ? <ellipse cx={150} cy={206} rx={20} ry={26} fill="#9E2B25" {...ink} /> : null}
      {mood === "think" ? <path d="M125 202 L178 198" {...ink} /> : null}
      {/* sweat */}
      {mood === "worry" || mood === "shock" ? <path d={`M236 ${92 + (f % 40) * 0.6} q14 22 0 32 q-14 -10 0 -32 z`} fill={K.sky} {...ink} strokeWidth={4} /> : null}
    </svg>
  );
};

export type SMood = "happy" | "confused" | "dizzy" | "smug" | "alert";
export const Servo: React.FC<{x: number; y: number; scale?: number; mood?: SMood; body?: string; label?: string}> = ({x, y, scale = 1, mood = "happy", body = "#8AA4C8", label = "SERVER"}) => {
  const f = useCurrentFrame();
  const ink = {stroke: K.ink, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
  const blink = f % 100 > 94;
  const sway = Math.sin(f / 14) * 2;
  return (
    <svg width={300} height={420} viewBox="0 0 300 420" style={{position: "absolute", left: x, top: y, transform: `scale(${scale}) rotate(${sway}deg)`, transformOrigin: "50% 100%", overflow: "visible"}}>
      <rect x={58} y={395} width={50} height={22} rx={8} fill={K.ink} />
      <rect x={192} y={395} width={50} height={22} rx={8} fill={K.ink} />
      <rect x={30} y={20} width={240} height={385} rx={30} fill={body} {...ink} />
      {/* face screen */}
      <rect x={58} y={48} width={184} height={150} rx={20} fill="#1E2430" {...ink} strokeWidth={5} />
      {blink ? <><path d="M95 110 L130 110" stroke={K.yel} strokeWidth={8} strokeLinecap="round" /><path d="M170 110 L205 110" stroke={K.yel} strokeWidth={8} strokeLinecap="round" /></> : mood === "dizzy" ? (
        <><path d="M98 96 L126 124 M126 96 L98 124" stroke={K.coral} strokeWidth={8} strokeLinecap="round" /><path d="M174 96 L202 124 M202 96 L174 124" stroke={K.coral} strokeWidth={8} strokeLinecap="round" /></>
      ) : (
        <>
          <circle cx={112} cy={110} r={mood === "alert" ? 18 : 14} fill={K.yel} />
          <circle cx={188} cy={mood === "confused" ? 104 : 110} r={mood === "confused" ? 9 : mood === "alert" ? 18 : 14} fill={K.yel} />
        </>
      )}
      {mood === "happy" ? <path d="M118 152 Q150 176 182 152" fill="none" stroke={K.yel} strokeWidth={8} strokeLinecap="round" /> : null}
      {mood === "smug" ? <path d="M120 158 Q160 168 184 146" fill="none" stroke={K.yel} strokeWidth={8} strokeLinecap="round" /> : null}
      {mood === "confused" ? <path d="M120 160 Q135 148 150 160 Q165 172 180 158" fill="none" stroke={K.yel} strokeWidth={7} strokeLinecap="round" /> : null}
      {mood === "dizzy" ? <path d="M125 162 Q150 146 175 162" fill="none" stroke={K.coral} strokeWidth={8} strokeLinecap="round" /> : null}
      {mood === "alert" ? <ellipse cx={150} cy={160} rx={14} ry={12} fill={K.yel} /> : null}
      {/* drive slots + LEDs */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={60} y={222 + i * 52} width={180} height={36} rx={8} fill="#6C83A6" {...ink} strokeWidth={5} />
          <circle cx={216} cy={240 + i * 52} r={8} fill={(Math.floor(f / 6) + i) % 3 === 0 ? K.mint : "#3A4A60"} stroke={K.ink} strokeWidth={3} />
        </g>
      ))}
      <text x={150} y={384} textAnchor="middle" fontFamily="Bangers" fontSize={30} fill={K.ink} letterSpacing={2}>{label}</text>
    </svg>
  );
};

// A request drawn as an envelope; `stamp` is the idempotency key.
export const Envelope: React.FC<{x: number; y: number; scale?: number; text?: string; stamp?: string; color?: string; stampColor?: string; rot?: number}> = ({x, y, scale = 1, text = "POST /pay", stamp, color = "#FFFFFF", stampColor = K.mint, rot = 0}) => (
  <div style={{position: "absolute", left: x, top: y, width: 230, height: 150, transform: `scale(${scale}) rotate(${rot}deg)`, transformOrigin: "50% 50%"}}>
    <svg width={230} height={150} viewBox="0 0 230 150" style={{position: "absolute", inset: 0, overflow: "visible"}}>
      <rect x={6} y={6} width={218} height={138} rx={10} fill={K.ink} transform="translate(7 7)" />
      <rect x={6} y={6} width={218} height={138} rx={10} fill={color} stroke={K.ink} strokeWidth={6} />
      <path d="M8 10 L115 82 L222 10" fill="none" stroke={K.ink} strokeWidth={6} strokeLinejoin="round" />
    </svg>
    <div style={{position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: MONOC, fontWeight: 700, fontSize: 22, color: K.ink}}>{text}</div>
    {stamp ? (
      <div style={{position: "absolute", right: -26, top: -24, padding: "6px 10px", background: stampColor, ...inked(4), transform: "rotate(10deg)", fontFamily: MONOC, fontWeight: 800, fontSize: 18, color: K.ink, boxShadow: `4px 4px 0 ${K.ink}`}}>🔑 {stamp}</div>
    ) : null}
  </div>
);

export const PhoneToon: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; children?: React.ReactNode; screen?: string}> = ({x, y, w = 420, h = 760, rot = 0, children, screen = "#FFFFFF"}) => (
  <div style={{position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`}}>
    <div style={{position: "absolute", inset: 0, background: K.ink, borderRadius: 56, transform: "translate(12px, 12px)"}} />
    <div style={{position: "absolute", inset: 0, background: "#2A2D34", ...inked(7), borderRadius: 56, boxSizing: "border-box"}}>
      <div style={{position: "absolute", left: 22, right: 22, top: 50, bottom: 50, background: screen, borderRadius: 26, ...inked(5), overflow: "hidden"}}>{children}</div>
      <div style={{position: "absolute", left: "50%", top: 18, width: 90, height: 18, marginLeft: -45, borderRadius: 9, background: "#111"}} />
    </div>
  </div>
);

export const Ledger: React.FC<{x: number; y: number; w?: number; rows: {text: string; at: number; hl?: number}[]; title?: string}> = ({x, y, w = 440, rows, title = "SEEN KEYS"}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: "absolute", left: x, top: y, width: w}}>
      <div style={{position: "absolute", inset: 0, background: K.ink, transform: "translate(10px, 10px)", borderRadius: 10}} />
      <div style={{position: "relative", background: "#FFFDF5", ...inked(6), borderRadius: 10, padding: "14px 22px 18px", backgroundImage: "repeating-linear-gradient(transparent 0 46px, #9AC3E6 46px 48px)", backgroundPosition: "0 56px"}}>
        <div style={{fontFamily: TITLE, fontSize: 36, letterSpacing: "0.06em", borderBottom: `4px solid ${K.red}`, paddingBottom: 4}}>📒 {title}</div>
        {rows.map((r, i) => {
          const n = Math.max(0, Math.floor((f - r.at) * 1.4));
          const on = r.hl !== undefined && f > r.hl;
          return (
            <div key={i} style={{height: 48, display: "flex", alignItems: "center", fontFamily: HAND, fontWeight: 700, fontSize: 32, color: K.blue, background: on ? `${K.yel}` : "transparent", borderRadius: 6, padding: "0 6px"}}>
              {f > r.at ? r.text.slice(0, n) : ""}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Ticket: React.FC<{x: number; y: number; num: string; code: string; rot?: number; w?: number}> = ({x, y, num, code, rot = -4, w = 620}) => (
  <div style={{position: "absolute", left: x, top: y, width: w, height: 170, transform: `rotate(${rot}deg)`}}>
    <div style={{position: "absolute", inset: 0, background: K.ink, transform: "translate(10px, 10px)", borderRadius: 18}} />
    <div style={{position: "absolute", inset: 0, background: K.yel, ...inked(6), borderRadius: 18, display: "flex", overflow: "hidden"}}>
      <div style={{width: 190, borderRight: `6px dashed ${K.ink}`, display: "grid", placeItems: "center", textAlign: "center"}}>
        <div><div style={{fontFamily: TITLE, fontSize: 30, letterSpacing: "0.1em"}}>TOKEN</div><div style={{fontFamily: TITLE, fontSize: 76, lineHeight: 1}}>#{num}</div></div>
      </div>
      <div style={{flex: 1, padding: "20px 26px"}}>
        <div style={{fontFamily: TITLE, fontSize: 28, letterSpacing: "0.1em"}}>IDEMPOTENCY KEY</div>
        <div style={{fontFamily: MONOC, fontWeight: 800, fontSize: 50, marginTop: 8}}>{code}</div>
      </div>
    </div>
    <div style={{position: "absolute", left: 172, top: -14, width: 36, height: 36, borderRadius: 18, background: K.paper, ...inked(6)}} />
    <div style={{position: "absolute", left: 172, bottom: -14, width: 36, height: 36, borderRadius: 18, background: K.paper, ...inked(6)}} />
  </div>
);

export const Receipt: React.FC<{x: number; y: number; title: string; amount: string; color?: string; rot?: number; stamp?: string}> = ({x, y, title, amount, color = "#FFFFFF", rot = 3, stamp}) => (
  <div style={{position: "absolute", left: x, top: y, width: 300, transform: `rotate(${rot}deg)`}}>
    <div style={{background: color, ...inked(6), borderBottom: "none", padding: "16px 20px 26px", clipPath: "polygon(0 0,100% 0,100% 92%,92% 100%,84% 92%,76% 100%,68% 92%,60% 100%,52% 92%,44% 100%,36% 92%,28% 100%,20% 92%,12% 100%,4% 92%,0 100%)"}}>
      <div style={{fontFamily: TITLE, fontSize: 32, letterSpacing: "0.06em"}}>{title}</div>
      <div style={{fontFamily: MONOC, fontWeight: 800, fontSize: 44, marginTop: 6}}>{amount}</div>
    </div>
    {stamp ? <div style={{position: "absolute", right: -18, top: 40, padding: "4px 12px", border: `5px solid ${K.red}`, color: K.red, fontFamily: TITLE, fontSize: 36, transform: "rotate(-14deg)", background: "#ffffffcc"}}>{stamp}</div> : null}
  </div>
);

// Hand-inked arrow that draws itself (p 0..1) along a quadratic curve.
export const InkArrow: React.FC<{from: [number, number]; to: [number, number]; bend?: number; p: number; color?: string; dashed?: boolean}> = ({from, to, bend = -80, p, color = K.ink, dashed}) => {
  const [x0, y0] = from, [x1, y1] = to;
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + bend;
  const len = Math.hypot(x1 - x0, y1 - y0) * 1.2;
  const pt = (t: number) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1];
  const [ex, ey] = pt(Math.max(0.01, p));
  const [bx, by] = pt(Math.max(0, p - 0.04));
  const a = Math.atan2(ey - by, ex - bx);
  return (
    <svg width={1080} height={1920} style={{position: "absolute", inset: 0, overflow: "visible"}}>
      <path d={`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={dashed ? "18 16" : `${len}`} strokeDashoffset={dashed ? 0 : len * (1 - p)} opacity={dashed ? Math.min(1, p * 3) : 1} />
      {p > 0.05 ? <polygon points="0,-20 34,0 0,20" fill={color} stroke={K.ink} strokeWidth={4} transform={`translate(${ex} ${ey}) rotate(${(a * 180) / Math.PI})`} /> : null}
    </svg>
  );
};

// Point along the same quadratic curve (for props travelling on an arrow).
export const along = (from: [number, number], to: [number, number], bend: number, t: number) => {
  const [x0, y0] = from, [x1, y1] = to;
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + bend;
  return [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1] as const;
};

// Speed lines radiating behind an impact.
export const Speed: React.FC<{x: number; y: number; at: number; color?: string; n?: number}> = ({x, y, at, color = K.ink, n = 18}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 10], [0, 1], clamp);
  if (f < at || p >= 1 && f > at + 30) return null;
  const o = interpolate(f, [at + 14, at + 30], [1, 0], clamp);
  return (
    <svg width={1080} height={1920} style={{position: "absolute", inset: 0, opacity: o}}>
      {Array.from({length: n}).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + random(`s${i}`) * 0.2;
        const r0 = 140 + random(`r${i}`) * 40, r1 = r0 + 90 * p + random(`q${i}`) * 60 * p;
        return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={color} strokeWidth={7} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// Comic masthead (top) — replaces the dark HUD on paper themes.
export const ComicHud: React.FC<{series: string; ep: string; total: number; page: number; pages: number}> = ({series, ep, total, page, pages}) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: "absolute", left: 50, right: 50, top: 92, display: "flex", alignItems: "center", gap: 14}}>
        <div style={{background: K.ink, color: K.paper, fontFamily: TITLE, fontSize: 44, letterSpacing: "0.06em", padding: "6px 18px 2px", transform: "rotate(-2deg)"}}>{series}</div>
        <div style={{background: K.yel, ...inked(5), fontFamily: TITLE, fontSize: 44, padding: "2px 14px 0", transform: "rotate(3deg)", boxShadow: `5px 5px 0 ${K.ink}`}}>#{ep}</div>
        <div style={{marginLeft: "auto", fontFamily: TITLE, fontSize: 34, letterSpacing: "0.08em", color: K.ink}}>PAGE {page}/{pages}</div>
      </div>
      <div style={{position: "absolute", left: 50, right: 50, top: 178, height: 14, ...inked(4), background: "#fff", borderRadius: 8, overflow: "hidden"}}>
        <div style={{width: `${(f / total) * 100}%`, height: "100%", background: `repeating-linear-gradient(45deg, ${K.red} 0 12px, ${K.orange} 12px 24px)`}} />
      </div>
    </>
  );
};
