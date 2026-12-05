// Weekend Origins · EP07 "Why is Python called Python?"
// Facts (CWI "25 years of Python at CWI"; python.org "Python's early days" slide by Guido van Rossum; Python docs FAQ):
// Guido van Rossum started Python in December 1989 at CWI (Centrum Wiskunde & Informatica), Amsterdam, as a hobby
// project over the Christmas holidays ("Born Christmas 1989"). He named it after the BBC comedy series
// "Monty Python's Flying Circus" (1969–74), whose scripts he was reading; he wanted a name that was short, unique and
// slightly mysterious. First public release: 0.9.0, 20 Feb 1991, posted to the Usenet group alt.sources.
// Python docs examples famously use "spam" and "eggs" (Monty Python sketch references).
// Myth busted: the name is not from the snake. Visual: real-geometry 3D plates (Slab), generic snake drawn as a simple
// wavy SVG line (no logos), calendar slab, generic TV slab, Usenet post card, bottom history timeline.
// Timed to the Hinglish Sarvam voice (content/debug-diaries/origins-07/voice.wav, calm defaults).
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";
import {TransitionSeries, linearTiming, springTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {wipe} from "@remotion/transitions/wipe";
import {clockWipe} from "@remotion/transitions/clock-wipe";
import {flip} from "@remotion/transitions/flip";
import {iris} from "@remotion/transitions/iris";
import {C, MONO, SANS, clamp, out, typed, Hud, Section} from "./cine";
import {GlassBg, Grain, Glass, Marker, Reveal, LiveChip, Push} from "./glass";
import {Slab, Shadow} from "./depth";

const T = (s: number) => Math.round(s * 30);
const CUTS = [0, 9.79, 21.37, 30.07, 39.29, 53.3].map(T);
export const O7_TOTAL = T(61.23) + 20;
const TR = 15;
const AMBER = "#FFB020";

const big = (size: number, color: string): React.CSSProperties => ({fontFamily: SANS, fontWeight: 900, fontStretch: "76%", fontSize: size, lineHeight: 1.05, color});
const label: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.dim};
const ease3 = Easing.inOut(Easing.cubic);
const pop = (f: number, at: number) => interpolate(f, [at, at + 7], [1.8, 1], {...clamp, easing: Easing.out(Easing.back(2))});

const Plate: React.FC<{text: string; at: number; color?: string; ry?: number; w?: number; size?: number; sub?: string}> = ({text, at, color = C.text, ry = 0, w = 440, size = 76, sub}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return (
    <div style={{opacity: k, transform: `translateY(${(1 - k) * 120}px)`}}>
      <Slab w={w} h={230} d={70} rx={-18} ry={ry + Math.sin(f / 45) * 8} color="#262931" radius={28}
        front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", textAlign: "center"}}>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: size, color}}>{text}</div>
            {sub ? <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, marginTop: 6, letterSpacing: "0.1em"}}>{sub}</div> : null}
          </div>
        </div>} />
      <Shadow w={w} style={{marginTop: 14}} />
    </div>
  );
};

// generic wavy snake (original drawing, not a logo)
const Snake: React.FC<{at: number; w?: number; crossed?: number}> = ({at, w = 620, crossed}) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [at, at + 24], [0, 1], {...clamp, easing: ease3});
  const ph = f / 8;
  const pts = Array.from({length: 40}).map((_, i) => {
    const x = 40 + (i / 39) * (w - 140);
    const y = 110 + Math.sin(i / 4 + ph) * 46;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const hx = 40 + (w - 140) + 30, hy = 110 + Math.sin(39 / 4 + ph) * 46;
  const cross = crossed !== undefined ? interpolate(f, [crossed, crossed + 8], [0, 1], clamp) : 0;
  return (
    <svg width={w} height={220} style={{overflow: "visible"}}>
      <path d={pts} stroke="#6FBF5A" strokeWidth={34} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      {draw > 0.95 ? <>
        <ellipse cx={hx} cy={hy} rx={42} ry={30} fill="#6FBF5A" />
        <circle cx={hx + 12} cy={hy - 10} r={6} fill="#121316" />
        <path d={`M${hx + 40},${hy} l26,-8 M${hx + 40},${hy} l26,8`} stroke={C.bug} strokeWidth={5} strokeLinecap="round" />
      </> : null}
      {cross > 0 ? <>
        <line x1={20} y1={20} x2={20 + (w - 20) * cross} y2={20 + 180 * cross} stroke={C.bug} strokeWidth={18} strokeLinecap="round" />
        <line x1={w} y1={20} x2={w - (w - 20) * cross} y2={20 + 180 * cross} stroke={C.bug} strokeWidth={18} strokeLinecap="round" />
      </> : null}
    </svg>
  );
};

// ================= 1 · hook =================
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: "absolute", left: 64, top: 250}}><LiveChip text="WEEKEND ORIGINS · EP07" /></div>
      <div style={{position: "absolute", left: 0, right: 40, top: 360, display: "grid", placeItems: "center"}}>
        <Plate text="Python" at={2} w={620} size={120} color={AMBER} />
      </div>
      <div style={{position: "absolute", left: 0, right: 40, top: 720, display: "grid", placeItems: "center"}}>
        <Snake at={T(1.3)} crossed={T(4.4)} />
      </div>
      {f > T(4.0) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 990, textAlign: "center", ...big(64, C.bug), transform: `scale(${pop(f, T(4.0))})`}}>
          named after a snake? ✕
        </div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 110, top: 1160}}>
        <Reveal at={T(6.6)} size={84}>It started as a</Reveal>
        <Reveal at={T(7.6)} size={84} color={C.g} style={{marginTop: 4}}>Christmas hobby.</Reveal>
      </div>
    </AbsoluteFill>
  );
};

// ================= 2 · Dec 1989, Amsterdam =================
const Amsterdam: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="DEC 1989 / AMSTERDAM" />
      <div style={{position: "absolute", left: 0, right: 40, top: 320, display: "grid", placeItems: "center"}}>
        <div style={{opacity: out(f, L(9.9), L(10.4))}}>
          <Slab w={520} h={360} d={60} rx={-14} ry={Math.sin(f / 50) * 10} color="#F2EEE4" radius={24}
            front={<div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column"}}>
              <div style={{height: 100, background: C.bug, borderRadius: "24px 24px 0 0", display: "grid", placeItems: "center", ...big(56, "#fff")}}>DECEMBER</div>
              <div style={{flex: 1, display: "grid", placeItems: "center", ...big(150, "#1A1A1A")}}>1989</div>
            </div>} />
          <Shadow w={520} style={{marginTop: 14}} />
        </div>
      </div>
      {f > L(11.4) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 800, opacity: out(f, L(11.5), L(11.9)), transform: `translateY(${(1 - out(f, L(11.5), L(11.9))) * 40}px)`}}>
          <Glass style={{display: "flex", alignItems: "center", gap: 24, padding: "20px 28px"}}>
            <div style={{width: 84, height: 84, borderRadius: 42, background: "#2E323A", display: "grid", placeItems: "center", fontFamily: SANS, fontWeight: 900, fontSize: 36, color: AMBER}}>GvR</div>
            <div>
              <div style={{fontFamily: SANS, fontSize: 46, fontWeight: 800}}>Guido van Rossum</div>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 4}}>{typed("researcher · CWI, Amsterdam", f, L(12.4), 30)}</div>
            </div>
          </Glass>
        </div>
      ) : null}
      {f > L(17.8) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1060, opacity: out(f, L(17.9), L(18.3))}}>
          <Glass glow={C.g}>
            <div style={{...label, color: C.g}}>CHRISTMAS HOLIDAYS</div>
            <div style={{fontFamily: SANS, fontSize: 50, fontWeight: 800, marginTop: 8}}>needed: a <Marker at={L(19.8)}>hobby project</Marker></div>
          </Glass>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 3 · a new language needs a name =================
const NeedName: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  const reading = f >= L(25.8);
  return (
    <AbsoluteFill>
      <Section text="1990 / A NEW LANGUAGE" />
      <div style={{position: "absolute", left: 0, right: 40, top: 320, display: "grid", placeItems: "center", opacity: out(f, L(21.4), L(21.8))}}>
        <Slab w={860} h={400} d={60} rx={-10} ry={Math.sin(f / 50) * 8} color="#1B1D22" radius={20}
          front={<div style={{width: "100%", height: "100%", padding: 28, boxSizing: "border-box", fontFamily: MONO, fontSize: 38, lineHeight: 1.6}}>
            <div style={{display: "flex", gap: 10, marginBottom: 14}}>{[C.bug, AMBER, C.g].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />)}</div>
            <div style={{color: C.g}}>{typed('print("hello")', f, L(22.0), 20)}</div>
            <div style={{color: C.text}}>{typed("for x in items: ...", f, L(22.9), 20)}</div>
            {f > L(24.5) ? <div style={{color: AMBER}}>name = <span style={{color: C.bug}}>{"???"}</span></div> : null}
            <div style={{fontSize: 18, color: C.dim, marginTop: 6}}>illustrative · modern syntax</div>
          </div>} />
      </div>
      {f > L(24.5) && !reading ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 860, textAlign: "center", ...big(90, AMBER), transform: `scale(${pop(f, L(24.54))})`}}>Naming time.</div>
      ) : null}
      {reading ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 840, display: "grid", placeItems: "center"}}>
          <div style={{opacity: out(f, L(25.9), L(26.4)), transform: `translateY(${(1 - out(f, L(25.9), L(26.4))) * 80}px)`}}>
            <Slab w={620} h={600} d={36} rx={-16} ry={-14 + Math.sin(f / 40) * 6} color="#F6F2E8" radius={10}
              front={<div style={{width: "100%", height: "100%", padding: 36, boxSizing: "border-box", fontFamily: "Courier New, monospace", color: "#222"}}>
                <div style={{fontSize: 26, letterSpacing: "0.1em", color: "#555"}}>TV SCRIPT · SKETCH 1</div>
                <div style={{fontSize: 30, marginTop: 24, lineHeight: 1.5}}>INT. STUDIO — NIGHT</div>
                {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{height: 12, borderRadius: 6, background: "#D7D1C3", marginTop: 22, width: `${92 - (i % 3) * 18}%`}} />)}
                {f > L(28.0) ? <div style={{marginTop: 30, fontSize: 34, fontWeight: 700, color: C.bug}}>BRITISH COMEDY</div> : null}
              </div>} />
            <Shadow w={620} style={{marginTop: 12}} />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 4 · Monty Python → Python =================
const TheShow: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  const chips = ["short", "unique", "mysterious"];
  const named = f >= L(37.6);
  return (
    <AbsoluteFill>
      <Section text="THE NAME" />
      <div style={{position: "absolute", left: 0, right: 40, top: 320, display: "grid", placeItems: "center", opacity: out(f, L(30.1), L(30.5))}}>
        <Slab w={820} h={480} d={110} rx={-12} ry={Math.sin(f / 50) * 10} color="#3A3328" radius={36}
          front={<div style={{width: "100%", height: "100%", padding: 30, boxSizing: "border-box"}}>
            <div style={{width: "100%", height: "100%", borderRadius: 26, background: "radial-gradient(circle at 50% 40%, #2C3A4A, #0E1116)", display: "grid", placeItems: "center", textAlign: "center", boxShadow: "inset 0 0 40px #000"}}>
              <div>
                <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, letterSpacing: "0.14em"}}>BBC TV · 1969–74</div>
                <div style={{...big(70, "#fff"), marginTop: 14}}>Monty <span style={{color: AMBER}}>Python</span>'s</div>
                <div style={{...big(70, "#fff")}}>Flying Circus</div>
              </div>
            </div>
          </div>} />
        <Shadow w={820} style={{marginTop: 14}} />
      </div>
      <div style={{position: "absolute", left: 64, right: 110, top: 920, display: "flex", gap: 18, justifyContent: "center"}}>
        {chips.map((c, i) => {
          const at = L(35.3) + i * 18;
          return f > at ? (
            <div key={c} style={{opacity: out(f, at, at + 6), transform: `scale(${pop(f, at)})`}}>
              <Glass style={{padding: "16px 26px"}}><div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, color: C.g}}>✓ {c}</div></Glass>
            </div>
          ) : null;
        })}
      </div>
      {named ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 1150, display: "grid", placeItems: "center"}}>
          <Plate text="Python" at={L(37.6)} w={660} size={130} color={AMBER} sub="named after the show" />
        </div>
      ) : f > L(32.7) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1160, textAlign: "center", ...big(64, C.text), opacity: out(f, L(32.76), L(33.1))}}>
          Guido wanted a name that's…
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 5 · release + spam & eggs + today =================
const Release: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  const tags = ["AI", "web", "data", "scripts"];
  return (
    <AbsoluteFill>
      <Section text="FEB 1991 / PUBLIC" />
      <div style={{position: "absolute", left: 64, right: 110, top: 320, opacity: out(f, L(39.4), L(39.8)), transform: `translateY(${(1 - out(f, L(39.4), L(39.8))) * 40}px)`}}>
        <Glass glow={AMBER}>
          <div style={label}>USENET · alt.sources</div>
          <div style={{fontFamily: MONO, fontSize: 34, marginTop: 12, lineHeight: 1.5}}>
            Subject: <span style={{color: AMBER}}>Python 0.9.0</span><br />
            Date: <span style={{color: C.g}}>20 Feb 1991</span>
          </div>
        </Glass>
      </div>
      {f > L(42.8) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 640, opacity: out(f, L(42.83), L(43.2))}}>
          <Glass>
            <div style={label}>IN PYTHON DOCS & TUTORIALS</div>
            <div style={{fontFamily: MONO, fontSize: 42, marginTop: 14, lineHeight: 1.5}}>
              {typed('menu = ["spam", "eggs"]', f, L(44.2), 30)}
            </div>
            <div style={{fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 8}}>illustrative · a nod to a famous sketch</div>
          </Glass>
        </div>
      ) : null}
      {f > L(47.4) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 930, textAlign: "center", ...big(70, C.g), transform: `scale(${pop(f, L(47.47))})`}}>
          <Marker at={L(47.9)}>an inside joke</Marker>
        </div>
      ) : null}
      {f > L(48.9) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1110}}>
          <Reveal at={L(48.95)} size={64}>That hobby project, today:</Reveal>
          <div style={{display: "flex", gap: 18, marginTop: 30, flexWrap: "wrap"}}>
            {tags.map((t, i) => {
              const at = L(50.6) + i * 9;
              return f > at ? (
                <div key={t} style={{transform: `scale(${pop(f, at)})`}}>
                  <Slab w={180} h={110} d={30} rx={-20} ry={0} color="#3A3220" radius={16} glow={AMBER}
                    front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", ...big(46, AMBER)}}>{t}</div>} />
                </div>
              ) : null;
            })}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 6 · myth bust + follow =================
const Myth: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="MYTH BUSTED" />
      <div style={{position: "absolute", left: 64, right: 110, top: 330, opacity: out(f, L(53.4), L(53.8))}}>
        <Glass style={{borderLeft: `8px solid ${C.bug}`}}>
          <div style={label}>SOMEONE ASKS</div>
          <div style={{fontFamily: SANS, fontSize: 52, fontWeight: 800, marginTop: 10}}>“Python = <span style={{color: C.bug}}>the snake</span>?”</div>
        </Glass>
      </div>
      {f > L(56.4) ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 620, display: "grid", placeItems: "center"}}>
          <div style={{border: `8px solid ${C.bug}`, borderRadius: 18, padding: "10px 40px", ...big(110, C.bug), transform: `rotate(-5deg) scale(${pop(f, L(56.45))})`}}>MYTH ✕</div>
        </div>
      ) : null}
      {f > L(57.1) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 900, textAlign: "center", ...big(74, C.g), transform: `scale(${pop(f, L(57.12))})`}}>
          named after a <Marker at={L(57.9)}>comedy show.</Marker>
        </div>
      ) : null}
      {f > L(59.3) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1250, opacity: out(f, L(59.38), L(59.7))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>WEEKEND ORIGINS</div>
            <div style={{fontFamily: MONO, fontSize: 34, color: C.g, marginTop: 10}}>{typed("follow @debugdiaries.io", f, L(59.5), 40)}</div>
          </Glass>
        </div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 110, top: 1600, fontFamily: MONO, fontSize: 19, color: C.dim, opacity: out(f, L(54), L(54.4))}}>sources: CWI · python.org (G. van Rossum) · Python docs FAQ</div>
    </AbsoluteFill>
  );
};

// bottom history timeline (moves with the story, not strictly left→right)
const YEARS: [string, number][] = [["1969", 0.05], ["DEC 1989", 0.37], ["FEB 1991", 0.66], ["TODAY", 0.95]];
const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  // [frame, index of year active]
  const steps: [number, number][] = [[CUTS[1], 1], [T(30.2), 0], [CUTS[4], 2], [T(48.95), 3]];
  let cur = -1;
  steps.forEach(([m, i]) => { if (f >= m - 4) cur = i; });
  const fr = [0, ...steps.map(([m]) => m)];
  const xs = [0, ...steps.map(([, i]) => YEARS[i][1])];
  let x = 0;
  for (let k = 0; k < fr.length; k++) {
    if (f >= fr[k]) x = k + 1 < fr.length ? interpolate(f, [fr[k], fr[k] + 18], [xs[k], xs[k + 1] ?? xs[k]], {...clamp, easing: ease3}) : xs[k];
  }
  // x animates toward the NEXT step's target only once that step is reached
  const reached = steps.filter(([m]) => f >= m);
  const prevX = reached.length >= 2 ? YEARS[reached[reached.length - 2][1]][1] : 0;
  const tgtX = reached.length >= 1 ? YEARS[reached[reached.length - 1][1]][1] : 0;
  const lastM = reached.length >= 1 ? reached[reached.length - 1][0] : 0;
  x = interpolate(f, [lastM, lastM + 18], [prevX, tgtX], {...clamp, easing: ease3});
  return (
    <div style={{position: "absolute", left: 64, right: 110, top: 1670, height: 90, borderRadius: 20, background: "rgba(255,255,255,.05)", border: "1.5px solid rgba(255,255,255,.12)", backdropFilter: "blur(18px)", opacity: out(f, 8, 20), zIndex: 10}}>
      <div style={{position: "absolute", left: 30, right: 30, top: 30, height: 4, borderRadius: 2, background: "rgba(255,255,255,.12)"}}>
        <div style={{position: "absolute", left: 0, width: `${x * 100}%`, height: 4, borderRadius: 2, background: AMBER}} />
      </div>
      {YEARS.map(([y, p], i) => (
        <div key={y} style={{position: "absolute", left: `calc(30px + ${p} * (100% - 60px))`, top: 20, transform: "translateX(-50%)", textAlign: "center"}}>
          <div style={{width: 24, height: 24, borderRadius: 12, margin: "0 auto", background: i === cur ? AMBER : "#2A2D33", boxShadow: i === cur ? `0 0 16px ${AMBER}` : "none"}} />
          <div style={{fontFamily: MONO, fontSize: 20, color: i === cur ? C.text : C.dim, marginTop: 6, whiteSpace: "nowrap"}}>{y}</div>
        </div>
      ))}
    </div>
  );
};

const COMPS: React.FC<{off: number}>[] = [() => <Hook />, Amsterdam, NeedName, TheShow, Release, Myth];

export const Origins07: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : O7_TOTAL - CUTS[i]));
  const pres = [
    wipe({direction: "from-left"}),
    slide({direction: "from-right"}),
    iris({width: 1080, height: 1920}),
    clockWipe({width: 1080, height: 1920}),
    flip({direction: "from-bottom"}),
  ];
  return (
    <AbsoluteFill style={{background: "#121316", color: C.text}}>
      <GlassBg />
      <TransitionSeries>
        {COMPS.map((Comp, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={durs[i]}>
              <AbsoluteFill style={{background: "#121316"}}>
                <GlassBg />
                <Push len={durs[i]}><Comp off={CUTS[i]} /></Push>
              </AbsoluteFill>
            </TransitionSeries.Sequence>
            {i + 1 < COMPS.length ? (
              <TransitionSeries.Transition presentation={pres[i] as never} timing={i === 4 ? springTiming({config: {damping: 200}, durationInFrames: TR}) : linearTiming({durationInFrames: TR})} />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Timeline />
      <AbsoluteFill style={{zIndex: 20}}><Hud series="ORIGINS" ep="07" total={O7_TOTAL} /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
