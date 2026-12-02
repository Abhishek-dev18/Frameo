// Debug Diaries · SYSTEM UNLOCKED EP01 "Idempotency" — explainer format:
// incident → why → how → when → the system (end to end) → take care → recap → "Aapne abhi seekha".
// Story is illustrative (no real company): a double-tapped Pay button charges twice because the server
// can't tell a retry from a new payment. Fix: client-generated Idempotency-Key sent on every retry; the server
// checks the key first, charges + stores the result once, and replays the stored result for repeats.
// Gotchas: one key per payment attempt (not per user), check-and-save must be atomic (unique constraint / lock),
// keys expire (e.g. 24 h). Amounts, keys and requests on screen are illustrative.
// Voice: scripts/audio/sarvam_tts.py defaults (pace 0.95), tighten.py defaults.
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring, Easing} from "remotion";
import {TransitionSeries, linearTiming, springTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {clockWipe} from "@remotion/transitions/clock-wipe";
import {wipe} from "@remotion/transitions/wipe";
import {flip} from "@remotion/transitions/flip";
import {fade} from "@remotion/transitions/fade";
import {C, MONO, SANS, clamp, out, typed, Hud, Section, Slam} from "./cine";
import {GlassBg, Grain, Glass, Marker, Reveal, LiveChip, Push} from "./glass";
import {Slab, Shadow} from "./depth";
import {glitch} from "./tseries";

const T = (s: number) => Math.round(s * 30);
const STARTS = [0, 5.234, 11.142, 19.156, 26.53, 43.94, 55.426, 61.404];
const CUTS = STARTS.map((s, i) => (i ? T(s - 0.04) : 0));
export const SYS01_TOTAL = T(66.35) + 36;
const TR = 14;
const AMBER = "#FFD27A";
const KEY = "pay_7f3a9c";
const label: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.dim};
const pop = (f: number, at: number, fps: number) => spring({frame: f - at, fps, config: {damping: 12, mass: 0.6}});

// ---------- phone (3D slab) with a checkout screen ----------
const Phone: React.FC<{f: number; taps: number[]; charged: number; at: number}> = ({f, taps, charged, at}) => {
  const tapping = taps.find((t) => f >= t && f < t + 12);
  const busy = taps.length > 0 && f >= taps[0] && charged === 0;
  return (
    <Slab w={500} h={860} d={46} rx={-6} ry={-14 + Math.sin(f / 40) * 6} color="#17181C" radius={64} glow={charged > 1 ? C.bug : undefined}
      front={<div style={{position: "relative", width: "100%", height: "100%", padding: "70px 40px", boxSizing: "border-box"}}>
        <div style={{position: "absolute", left: 190, top: 26, width: 120, height: 26, borderRadius: 13, background: "#000"}} />
        <div style={label}>CHECKOUT</div>
        <div style={{fontFamily: SANS, fontSize: 46, fontWeight: 900, marginTop: 18}}>Running Shoes</div>
        <div style={{fontFamily: MONO, fontSize: 26, color: "#A3A7B0", marginTop: 6}}>qty 1 · size 9</div>
        <div style={{height: 2, background: C.line, margin: "34px 0"}} />
        <div style={{display: "flex", fontFamily: MONO, fontSize: 30}}><span style={{color: C.dim}}>Total</span><span style={{marginLeft: "auto", fontWeight: 800}}>₹499</span></div>
        <div style={{position: "absolute", left: 40, right: 40, bottom: 90, height: 120, borderRadius: 30, background: busy ? "#2A2C31" : C.g, display: "grid", placeItems: "center", transform: `scale(${tapping !== undefined ? 0.94 : 1})`, fontFamily: SANS, fontSize: 44, fontWeight: 900, color: busy ? C.dim : "#0B0D12"}}>
          {busy ? (
            <span style={{display: "flex", alignItems: "center", gap: 18}}>
              <span style={{width: 40, height: 40, borderRadius: 20, border: `6px solid ${C.line}`, borderTopColor: C.text, transform: `rotate(${(f * 14) % 360}deg)`}} />
              Processing…
            </span>
          ) : "Pay ₹499"}
        </div>
        {tapping !== undefined ? (
          <div style={{position: "absolute", left: 250 - 60, bottom: 90 + 60 - 60, width: 120, height: 120, borderRadius: 60, border: `6px solid ${C.text}`, opacity: 1 - (f - tapping) / 12, transform: `scale(${0.4 + ((f - tapping) / 12) * 1.4})`}} />
        ) : null}
        <div style={{position: "absolute", left: 24, right: 24, top: 390, display: "flex", flexDirection: "column", gap: 16}}>
          {Array.from({length: charged}).map((_, i) => {
            const p = out(f, at + i * 8, at + i * 8 + 10);
            return (
              <div key={i} style={{padding: "18px 22px", borderRadius: 22, background: "#2A1A19", border: `2px solid ${C.bug}`, transform: `translateY(${(1 - p) * -60}px)`, opacity: p, boxShadow: `0 10px 30px rgba(0,0,0,.5)`}}>
                <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>BANK · just now</div>
                <div style={{fontFamily: SANS, fontSize: 34, fontWeight: 900, color: C.bug, marginTop: 4}}>₹499 debited</div>
              </div>
            );
          })}
        </div>
      </div>} />
  );
};

// ================= 1 · incident =================
const Incident: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const charged = f > L(3.86) ? 2 : 0;
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={{position: "absolute", left: 64, top: 255}}><LiveChip text="INCIDENT · CHECKOUT" /></div>
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Reveal at={L(0.1)} size={78}>Pay dabaya…</Reveal>
        {f > L(2.45) ? <Reveal at={L(2.5)} size={78} color={AMBER} style={{marginTop: 4}}>phir se dabaya.</Reveal> : null}
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 560, display: "grid", placeItems: "center", opacity: out(f, L(0.2), L(0.7))}}>
        <Phone f={f} taps={[L(0.9), L(2.6), L(2.95)]} charged={charged} at={L(3.86)} />
        <Shadow w={500} style={{marginTop: 20}} />
      </div>
      {f > L(1.45) && f < L(3.8) ? (
        <div style={{position: "absolute", right: 70, top: 640, opacity: out(f, L(1.5), L(1.8))}}>
          <Glass style={{padding: "14px 20px"}}><div style={{fontFamily: MONO, fontSize: 26, color: AMBER}}>📶 network: slow…</div></Glass>
        </div>
      ) : null}
      {f > L(4.2) ? (
        <div style={{position: "absolute", left: 0, right: 0, top: 1460, display: "grid", placeItems: "center"}}>
          <div style={{padding: "14px 36px", borderRadius: 26, background: "rgba(18,19,22,.9)", border: `3px solid ${C.bug}`, boxShadow: `0 0 80px ${C.bug}66`}}>
            <Slam at={L(4.25)} size={112} color={C.bug} origin="center">charged twice</Slam>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 2 · why =================
const ReqCard: React.FC<{name: string; f: number; at: number; x: number}> = ({name, f, at, x}) => {
  const {fps} = useVideoConfig();
  const s = pop(f, at, fps);
  return (
    <div style={{position: "absolute", left: x, top: 640, width: 440, transform: `translateY(${(1 - s) * 120}px) scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 2)}}>
      <Glass>
        <div style={{...label, color: AMBER}}>{name}</div>
        <div style={{fontFamily: MONO, fontSize: 30, marginTop: 14, lineHeight: 1.55, whiteSpace: "pre"}}>
          <span style={{color: C.g}}>POST</span> /pay{"\n"}<span style={{color: C.dim}}>user:</span>   42{"\n"}<span style={{color: C.dim}}>amount:</span> 499
        </div>
      </Glass>
    </div>
  );
};
const Why: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const q = f > L(6.6);
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="WHY?" />
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Reveal at={L(5.9)} size={70}>Server ko pata hi nahi tha</Reveal>
      </div>
      <ReqCard name="REQUEST A · tap 1" f={f} at={L(6.4)} x={64} />
      <ReqCard name="REQUEST B · tap 2" f={f} at={L(6.9)} x={576} />
      {f > L(6.6) ? <div style={{position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: MONO, fontSize: 30, color: "#A3A7B0", opacity: out(f, L(7.6), L(8))}}>same user · same amount · same cart</div> : null}
      <div style={{position: "absolute", left: 0, right: 0, top: 980, display: "grid", placeItems: "center", opacity: out(f, L(7.2), L(7.7))}}>
        <Slab w={560} h={280} d={60} rx={-12} ry={Math.sin(f / 35) * 10} color="#1C1E24" radius={28} glow={f > L(9.27) ? C.bug : undefined}
          front={<div style={{display: "flex", alignItems: "center", justifyContent: "center", gap: 30, height: "100%"}}>
            <div style={{fontFamily: SANS, fontSize: 52, fontWeight: 900}}>SERVER</div>
            {q ? <div style={{fontFamily: SANS, fontSize: 130, fontWeight: 900, color: AMBER, transform: `rotate(${Math.sin(f / 6) * 8}deg)`}}>?</div> : null}
          </div>} />
        <Shadow w={560} style={{marginTop: 18}} />
      </div>
      {f > L(9.2) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 1390, textAlign: "center"}}>
          <Slam at={L(9.3)} size={104} color={C.bug} origin="center">2 alag requests</Slam>
          <div style={{fontFamily: MONO, fontSize: 32, color: "#A3A7B0", marginTop: 18, opacity: out(f, L(10), L(10.4))}}>= 2 alag payments</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 3 · how (sequence diagram) =================
const Arrow: React.FC<{y: number; dir: 1 | -1; p: number; color: string; text: string; cut?: number}> = ({y, dir, p, color, text, cut}) => {
  const x0 = dir === 1 ? 250 : 830, x1 = dir === 1 ? 830 : 250;
  const lim = cut !== undefined ? Math.min(p, cut) : p;
  const x = x0 + (x1 - x0) * lim;
  return (
    <>
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0}}>
        <line x1={x0} y1={y} x2={x} y2={y} stroke={color} strokeWidth={8} strokeLinecap="round" strokeDasharray={cut !== undefined ? "0" : undefined} />
        {p > 0.02 && (cut === undefined || p < cut) ? <polygon points={`${x},${y} ${x - 26 * dir},${y - 16} ${x - 26 * dir},${y + 16}`} fill={color} /> : null}
        {p > 0.02 && (cut === undefined || p < cut) ? <circle cx={x} cy={y} r={16} fill={color} opacity={0.35} /> : null}
      </svg>
      <div style={{position: "absolute", left: 270, right: 270, top: y - 58, textAlign: "center", fontFamily: MONO, fontSize: 26, color, opacity: Math.min(1, p * 4)}}>{text}</div>
    </>
  );
};
const How: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const a1 = interpolate(f, [L(11.2), L(12.2)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const a2 = interpolate(f, [L(13.3), L(14.3)], [0, 1], clamp);
  const a3 = interpolate(f, [L(17.85), L(18.6)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const Life: React.FC<{x: number; name: string}> = ({x, name}) => (
    <>
      <div style={{position: "absolute", left: x - 150, top: 440, width: 300}}>
        <Slab w={300} h={130} d={36} rx={-10} ry={x < 540 ? 12 : -12} color="#20232A" radius={22}
          front={<div style={{display: "grid", placeItems: "center", height: "100%", fontFamily: SANS, fontSize: 48, fontWeight: 900}}>{name}</div>} />
      </div>
      <div style={{position: "absolute", left: x - 2, top: 600, width: 4, height: 980, background: `repeating-linear-gradient(${C.line} 0 18px, transparent 18px 32px)`}} />
    </>
  );
  const badge = (at: number, text: string, col: string, y: number) => f > L(at) ? (
    <div style={{position: "absolute", left: 630, right: 40, top: y, opacity: out(f, L(at), L(at) + 8), transform: `scale(${0.8 + 0.2 * out(f, L(at), L(at) + 8)})`}}>
      <div style={{padding: "12px 18px", borderRadius: 18, background: `${col}22`, border: `2.5px solid ${col}`, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: col, textAlign: "center"}}>{text}</div>
    </div>
  ) : null;
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="HOW?" />
      <div style={{position: "absolute", left: 64, right: 90, top: 330, fontFamily: MONO, fontSize: 30, color: "#A3A7B0"}}>{typed("what actually happened, step by step", f, 4, 60)}</div>
      <Life x={250} name="APP" />
      <Life x={830} name="SERVER" />
      <Arrow y={720} dir={1} p={a1} color={C.g} text="POST /pay" />
      {badge(12.4, "✓ charged ₹499", C.g, 770)}
      <Arrow y={960} dir={-1} p={a2} color={AMBER} text="200 OK…" cut={0.55} />
      {f > L(14.25) ? (
        <div style={{position: "absolute", left: 440, top: 915, fontFamily: SANS, fontSize: 80, fontWeight: 900, color: C.bug, transform: `scale(${1 + (1 - out(f, L(14.25), L(14.6))) * 0.8})`}}>✗</div>
      ) : null}
      {f > L(14.25) ? <div style={{position: "absolute", left: 270, right: 270, top: 1010, textAlign: "center", fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.bug, opacity: out(f, L(14.3), L(14.6))}}>timeout</div> : null}
      {f > L(15.25) ? (
        <div style={{position: "absolute", left: 60, width: 380, top: 1110, opacity: out(f, L(15.3), L(15.6))}}>
          <Glass style={{padding: "14px 18px", textAlign: "center"}}>
            <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 900}}>App: <span style={{color: C.bug}}>{f > L(16.1) ? "fail hua?" : "…"}</span></div>
          </Glass>
        </div>
      ) : null}
      <Arrow y={1330} dir={1} p={a3} color={C.bug} text="POST /pay  (retry)" />
      {badge(18.5, "✓ charged ₹499 AGAIN", C.bug, 1380)}
      {f > L(18.55) ? <div style={{position: "absolute", left: 64, right: 64, top: 1530, textAlign: "center", fontFamily: MONO, fontSize: 28, color: "#A3A7B0", opacity: out(f, L(18.6), L(18.9))}}>paisa kata tha. sirf jawab kho gaya.</div> : null}
    </AbsoluteFill>
  );
};

// ================= 4 · when =================
const When: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const cards: [number, string, string, string][] = [
    [20.19, "📶", "Slow network", "response late, user waits, worries"],
    [21.66, "👆", "Double tap", "impatient finger, two requests"],
    [23.97, "🔁", "Auto retry", "app / SDK / load balancer retries"],
  ];
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="WHEN?" />
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Reveal at={L(19.2)} size={78}>Ye kab hota hai?</Reveal>
      </div>
      <div style={{position: "absolute", left: 64, right: 64, top: 500, display: "flex", flexDirection: "column", gap: 40}}>
        {cards.map(([at, ic, t, sub], i) => {
          const p = out(f, L(at), L(at) + 12);
          return f > L(at) - 1 ? (
            <div key={i} style={{transform: `translateX(${(1 - p) * (i % 2 ? 300 : -300)}px)`, opacity: p}}>
              <Slab w={952} h={190} d={42} rx={-10} ry={Math.sin(f / 40 + i) * 6} color="#20232A" radius={24} glow={AMBER}
                front={<div style={{display: "flex", alignItems: "center", gap: 30, height: "100%", padding: "0 36px"}}>
                  <span style={{fontSize: 76}}>{ic}</span>
                  <div>
                    <div style={{fontFamily: SANS, fontSize: 58, fontWeight: 900}}>{t}</div>
                    <div style={{fontFamily: MONO, fontSize: 26, color: "#A3A7B0", marginTop: 6}}>{sub}</div>
                  </div>
                </div>} />
            </div>
          ) : null;
        })}
      </div>
      {f > L(25.05) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 1290, display: "flex", alignItems: "center", justifyContent: "center", gap: 30}}>
          <span style={{fontFamily: SANS, fontSize: 64, fontWeight: 900, color: "#A3A7B0", opacity: out(f, L(25.1), L(25.4))}}>matlab</span>
          <Slam at={L(25.84)} size={190} color={C.bug} origin="center">ROZ.</Slam>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 5 · the system =================
const Box: React.FC<{p: number; col: string; head: string; lines: string[]; style?: React.CSSProperties}> = ({p, col, head, lines, style}) => (
  <div style={{position: "absolute", width: 440, opacity: p, transform: `translateY(${(1 - p) * 50}px)`, ...style}}>
    <div style={{borderRadius: 24, padding: "18px 22px", background: `${col}1A`, border: `3px solid ${col}`, boxShadow: `0 0 40px ${col}44`}}>
      <div style={{fontFamily: SANS, fontSize: 46, fontWeight: 900, color: col}}>{head}</div>
      {lines.map((s, i) => <div key={i} style={{fontFamily: MONO, fontSize: 26, marginTop: 8, color: C.text}}>{s}</div>)}
    </div>
  </div>
);
const System: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const {fps} = useVideoConfig();
  const tk = pop(f, L(28.6), fps);
  const keyTxt = KEY.slice(0, Math.floor(interpolate(f, [L(29.0), L(30.4)], [0, KEY.length], clamp)));
  const retries = f > L(33.3) ? 1 + Math.min(2, Math.floor((f - L(33.3)) / 14)) : 0;
  const diam = out(f, L(36.3), L(36.8));
  const no = out(f, L(37.56), L(38.0));
  const yes = out(f, L(40.44), L(40.9));
  const lit = f > L(40.44) ? "yes" : f > L(37.56) ? "no" : "";
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="THE SYSTEM" />
      <div style={{position: "absolute", left: 64, right: 64, top: 320, fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 92, textTransform: "uppercase", lineHeight: 1}}>
        <Slam at={L(27.4)} size={92} color={C.text}><Marker at={L(27.8)}>Idempotency Key</Marker></Slam>
      </div>
      {/* token ticket */}
      <div style={{position: "absolute", left: 0, right: 0, top: 460, display: "grid", placeItems: "center", opacity: Math.min(1, tk * 2), transform: `translateY(${(1 - tk) * 80}px)`}}>
        <Slab w={900} h={180} d={34} rx={-14} ry={Math.sin(f / 45) * 7} color="#1F2229" radius={26} glow={C.g}
          front={<div style={{display: "flex", height: "100%"}}>
            <div style={{width: 230, display: "grid", placeItems: "center", borderRight: `4px dashed ${C.line}`, textAlign: "center"}}>
              <div><div style={label}>TOKEN</div><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: AMBER}}>#{f > L(31.06) ? "042" : "—"}</div></div>
            </div>
            <div style={{flex: 1, padding: "28px 34px"}}>
              <div style={label}>UNIQUE · ONE PER PAYMENT</div>
              <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.g, marginTop: 10}}>{keyTxt}<span style={{opacity: keyTxt.length < KEY.length ? 1 : 0}}>▌</span></div>
            </div>
          </div>} />
      </div>
      {f > L(31.06) ? <div style={{position: "absolute", left: 0, right: 0, top: 676, textAlign: "center", fontFamily: MONO, fontSize: 26, color: "#A3A7B0", opacity: out(f, L(31.1), L(31.5))}}>jaise bank counter ka token</div> : null}
      {/* request with the key, repeated */}
      {f > L(32.87) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 740, opacity: out(f, L(32.9), L(33.3))}}>
          <Glass style={{padding: "16px 22px"}}>
            <div style={{display: "flex", alignItems: "center", fontFamily: MONO, fontSize: 28}}>
              <span><span style={{color: C.g}}>POST</span> /pay  <span style={{color: C.dim}}>Idempotency-Key:</span> <span style={{color: C.g}}>{KEY}</span></span>
              <span style={{marginLeft: "auto", padding: "4px 14px", borderRadius: 12, background: `${AMBER}26`, color: AMBER, fontWeight: 800}}>×{retries}</span>
            </div>
          </Glass>
        </div>
      ) : null}
      {/* server decision */}
      {f > L(34.5) ? (
        <div style={{position: "absolute", left: 0, right: 0, top: 880, display: "grid", placeItems: "center", opacity: out(f, L(34.6), L(35))}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.dim, letterSpacing: "0.14em"}}>SERVER · CHECK FIRST</div>
        </div>
      ) : null}
      {diam > 0 ? (
        <div style={{position: "absolute", left: 540 - 170, top: 940, width: 340, height: 340, transform: `scale(${0.6 + 0.4 * diam})`, opacity: diam}}>
          <div style={{position: "absolute", inset: 50, transform: "rotate(45deg)", borderRadius: 26, background: "#1F2229", border: `3px solid ${lit === "yes" ? C.g : lit === "no" ? C.g : AMBER}`, boxShadow: `0 0 50px ${AMBER}33`}} />
          <div style={{position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center", fontFamily: SANS, fontSize: 40, fontWeight: 900, lineHeight: 1.1}}>key pehle<br />aayi hai?</div>
        </div>
      ) : null}
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0}}>
        {no > 0 ? <path d={`M 370 1110 L ${370 - 120 * no} 1110 L ${250} ${1110 + 160 * no}`} stroke={C.g} strokeWidth={7} fill="none" /> : null}
        {yes > 0 ? <path d={`M 710 1110 L ${710 + 120 * yes} 1110 L ${830} ${1110 + 160 * yes}`} stroke={AMBER} strokeWidth={7} fill="none" /> : null}
      </svg>
      <Box p={no} col={C.g} head="NAHI →" lines={[f > L(38.14) ? "1. charge ₹499" : "", f > L(39.05) ? "2. result save" : ""]} style={{left: 40, top: 1290}} />
      <Box p={yes} col={AMBER} head="HAAN →" lines={[f > L(40.89) ? "charge ✗ nahi" : "", f > L(42.4) ? "saved result ↩" : ""]} style={{left: 600, top: 1290}} />
      {f > L(42.6) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 1560, textAlign: "center", fontFamily: MONO, fontSize: 28, color: C.g, opacity: out(f, L(42.7), L(43.1))}}>retry ko wahi jawab · paisa ek baar</div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 6 · take care =================
const Care: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const cards: [number, string, string, string, string][] = [
    [45.16, "01", "Key per attempt", "✓ har payment ki nayi key", "✗ user_id as key"],
    [47.95, "02", "Check + save = atomic", "✓ unique constraint / lock", "✗ warna 2 requests ghus jaayengi"],
    [52.8, "03", "Keys ko expiry do", "✓ TTL, e.g. 24h", "✗ hamesha ke liye store"],
  ];
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="TAKE CARE" />
      <div style={{position: "absolute", left: 64, right: 90, top: 330}}>
        <Reveal at={L(44)} size={74}>3 baatein dhyan rakho</Reveal>
      </div>
      <div style={{position: "absolute", left: 64, right: 64, top: 490, display: "flex", flexDirection: "column", gap: 38}}>
        {cards.map(([at, n, t, good, bad], i) => {
          const p = out(f, L(at), L(at) + 12);
          return (
            <div key={i} style={{transform: `translateY(${(1 - p) * 80}px)`, opacity: f > L(at) - 1 ? p : 0}}>
              <Slab w={952} h={300} d={42} rx={-9} ry={Math.sin(f / 40 + i) * 6} color="#20232A" radius={24} glow={C.g}
                front={<div style={{display: "flex", gap: 30, height: "100%", padding: "30px 36px", boxSizing: "border-box"}}>
                  <span style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.g}}>{n}</span>
                  <div>
                    <div style={{fontFamily: SANS, fontSize: 54, fontWeight: 900}}>{t}</div>
                    <div style={{fontFamily: MONO, fontSize: 28, color: C.g, marginTop: 16}}>{good}</div>
                    <div style={{fontFamily: MONO, fontSize: 28, color: C.bug, marginTop: 10}}>{bad}</div>
                  </div>
                </div>} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ================= 7 · recap =================
const Recap: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const n = f > L(56.72) ? Math.min(3, 1 + Math.floor((f - L(56.72)) / 9)) : 0;
  const lane = (i: number) => {
    const p = interpolate(f, [L(56.72) + i * 9, L(56.72) + i * 9 + 22], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
    return p;
  };
  return (
    <AbsoluteFill>
      <GlassBg />
      <Section text="RECAP" />
      <div style={{position: "absolute", left: 64, right: 64, top: 340, display: "flex", gap: 30, alignItems: "baseline"}}>
        <Slam at={L(55.45)} size={120} color={C.g}>1 key</Slam>
        <Slam at={L(56.05)} size={120} color={C.text}>= 1 kaam</Slam>
      </div>
      <Push len={180} amount={0.04}>
        {/* three requests, same key, into the server; one charge */}
        {[0, 1, 2].map((i) => {
          const p = lane(i);
          const y = 700 + i * 150;
          return (
            <div key={i} style={{position: "absolute", left: 64 + p * 360, top: y, opacity: n > i ? 1 - Math.max(0, p - 0.85) * 6 : 0}}>
              <div style={{padding: "14px 22px", borderRadius: 18, background: "rgba(255,255,255,.07)", border: `2px solid ${C.g}`, fontFamily: MONO, fontSize: 26, color: C.g}}>{KEY}</div>
            </div>
          );
        })}
        <div style={{position: "absolute", left: 560, top: 680}}>
          <Slab w={420} h={420} d={60} rx={-10} ry={-16 + Math.sin(f / 40) * 6} color="#1C1E24" radius={30} glow={C.g}
            front={<div style={{display: "grid", placeItems: "center", height: "100%", textAlign: "center"}}>
              <div>
                <div style={{fontFamily: SANS, fontSize: 52, fontWeight: 900}}>SERVER</div>
                <div style={{fontFamily: MONO, fontSize: 26, color: C.dim, marginTop: 12}}>requests: {n}</div>
                <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.g, marginTop: 12}}>charged: {f > L(57.81) ? "1×" : n > 0 ? "1×" : "0"}</div>
              </div>
            </div>} />
        </div>
      </Push>
      {f > L(57.81) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 1190, textAlign: "center", fontFamily: SANS, fontSize: 46, fontWeight: 900, opacity: out(f, L(57.85), L(58.2))}}>
          kitni bhi baar bhejo → <span style={{color: C.g}}>₹499 ek baar</span>
        </div>
      ) : null}
      {f > L(59.3) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 1360}}>
          <Reveal at={L(59.38)} size={64} color="#A3A7B0">toh aise kaam karta hai ye system.</Reveal>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 8 · you just learned =================
const Learned: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const {fps} = useVideoConfig();
  const b = pop(f, L(62.6), fps);
  return (
    <AbsoluteFill>
      <GlassBg />
      <div style={{position: "absolute", left: 0, right: 0, top: 420, textAlign: "center"}}>
        <Reveal at={L(61.45)} size={62} color="#A3A7B0" style={{justifyContent: "center"}}>Aapne abhi seekha</Reveal>
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 560, display: "grid", placeItems: "center", transform: `scale(${0.6 + 0.4 * b})`, opacity: Math.min(1, b * 2)}}>
        <Slab w={940} h={380} d={64} rx={-10} ry={Math.sin(f / 35) * 9} color="#1C2A22" radius={36} glow={C.g}
          front={<div style={{display: "grid", placeItems: "center", height: "100%", textAlign: "center"}}>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 900, fontStretch: "74%", fontSize: 128, textTransform: "uppercase", color: C.g, lineHeight: 1}}>Idempotency</div>
              <div style={{fontFamily: MONO, fontSize: 28, color: "#A3A7B0", marginTop: 18}}>same request × N  →  same result, ek baar</div>
            </div>
          </div>} />
        <Shadow w={940} style={{marginTop: 22}} />
      </div>
      {f > L(63.2) ? (
        <div style={{position: "absolute", left: 0, right: 0, top: 1100, display: "flex", justifyContent: "center", opacity: out(f, L(63.25), L(63.6))}}>
          <div style={{padding: "16px 30px", borderRadius: 999, background: `${C.g}22`, border: `2.5px solid ${C.g}`, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.g, letterSpacing: "0.12em"}}>✓ SYSTEM UNLOCKED · 01</div>
        </div>
      ) : null}
      {f > L(65.5) ? (
        <div style={{position: "absolute", left: 64, right: 64, top: 1300, opacity: out(f, L(65.55), L(65.9))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>NEXT SYSTEM, NEXT WEEK</div>
            <div style={{fontFamily: MONO, fontSize: 36, color: C.g, marginTop: 10}}>{typed("follow @debugdiaries.io", f, L(65.6), 60)}</div>
          </Glass>
          <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, marginTop: 14}}>story, amounts and keys are illustrative</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// bottom strip: the explainer path, advancing per scene
const STEPS = ["INCIDENT", "WHY", "HOW", "WHEN", "SYSTEM", "CARE", "RECAP"];
const Path: React.FC = () => {
  const f = useCurrentFrame();
  const cur = Math.min(STEPS.length - 1, CUTS.filter((c) => f >= c + 6).length - 1);
  const done = f >= CUTS[7] + 6;
  return (
    <div style={{position: "absolute", left: 50, right: 50, top: 1670, height: 80, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", background: "rgba(255,255,255,.05)", border: `1.5px solid ${C.line}`, backdropFilter: "blur(18px)", opacity: out(f, 8, 20), zIndex: 10, fontFamily: MONO, fontSize: 19}}>
      {STEPS.map((s, i) => {
        const on = i === cur && !done, past = i < cur || done;
        return (
          <React.Fragment key={s}>
            <span style={{padding: "6px 10px", borderRadius: 10, background: on ? `${C.g}26` : "transparent", color: on ? C.g : past ? "#A3A7B0" : C.dim, fontWeight: on ? 800 : 400, letterSpacing: "0.06em"}}>{past ? "✓" : ""}{s}</span>
            {i < STEPS.length - 1 ? <span style={{color: C.line}}>›</span> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const COMPS: React.FC<{off: number}>[] = [Incident, Why, How, When, System, Care, Recap, Learned];

export const SystemUnlocked01: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : SYS01_TOTAL - CUTS[i]));
  const pres = [glitch(), slide({direction: "from-right"}), flip({direction: "from-left"}), wipe({direction: "from-bottom"}), clockWipe({width: 1080, height: 1920}), slide({direction: "from-bottom"}), fade()];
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
      <Path />
      <AbsoluteFill style={{zIndex: 20}}><Hud ep="01" series="SYSTEM UNLOCKED" total={SYS01_TOTAL} /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
