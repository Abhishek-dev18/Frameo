// Weekend Origins · EP09 "Why is Git called git?"
// Facts (git-scm.com Pro Git "A Short History of Git"; GitHub blog "Git turns 20: A Q&A with Linus Torvalds", 2025;
// InfoWorld, 19 Apr 2005; git's own README): from 2002 the Linux kernel used BitKeeper, a proprietary DVCS offered
// free of charge; in 2005 the relationship with its company broke down (dispute over Andrew Tridgell's tool that worked
// with BitKeeper data) and the free-of-charge status was revoked. Linus Torvalds paused kernel work and wrote git;
// first commit 7 Apr 2005 ("Initial revision of "git", the information manager from hell"); usable for the kernel in
// about 10 days. Name: British slang "git" = an unpleasant/rotten person; Torvalds: "I'm an egotistical bastard, so I
// name all my projects after myself. First Linux, now git." The README jokes: "global information tracker" when you're
// in a good mood, a rude expansion when it breaks. He handed maintenance to Junio Hamano in 2005.
// Myth busted: git is not officially an acronym for "Global Information Tracker"; that's the README's joke.
// Visual: real-geometry 3D (terminal slab, kernel/tool slabs, calendar slab, name plates), bottom history timeline.
// Timed to the Hinglish Sarvam voice (content/debug-diaries/origins-09/voice.wav, calm defaults).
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
const CUTS = [0, 7.58, 18.57, 32.61, 42.97, 52.11].map(T);
export const O9_TOTAL = T(61.16) + 20;
const TR = 15;
const AMBER = "#FFB020";

const big = (size: number, color: string): React.CSSProperties => ({fontFamily: SANS, fontWeight: 900, fontStretch: "76%", fontSize: size, lineHeight: 1.05, color});
const label: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.dim};
const ease3 = Easing.inOut(Easing.cubic);
const pop = (f: number, at: number) => interpolate(f, [at, at + 7], [1.8, 1], {...clamp, easing: Easing.out(Easing.back(2))});
const rise = (f: number, at: number) => ({opacity: out(f, at, at + 10), transform: `translateY(${(1 - out(f, at, at + 10)) * 50}px)`});

const Plate: React.FC<{text: string; at: number; color?: string; w?: number; h?: number; size?: number; sub?: string; bg?: string}> = ({text, at, color = C.text, w = 440, h = 230, size = 76, sub, bg = "#262931"}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return (
    <div style={{opacity: k, transform: `translateY(${(1 - k) * 120}px)`}}>
      <Slab w={w} h={h} d={70} rx={-18} ry={Math.sin(f / 45) * 9} color={bg} radius={28}
        front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", textAlign: "center"}}>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: size, color}}>{text}</div>
            {sub ? <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 6, letterSpacing: "0.1em"}}>{sub}</div> : null}
          </div>
        </div>} />
      <Shadow w={w} style={{marginTop: 14}} />
    </div>
  );
};

const Terminal: React.FC<{lines: [string, number, string?][]; w?: number; h?: number}> = ({lines, w = 860, h = 360}) => {
  const f = useCurrentFrame();
  return (
    <div>
      <Slab w={w} h={h} d={80} rx={-16} ry={Math.sin(f / 50) * 8} color="#1A1C21" radius={26}
        front={<div style={{width: "100%", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column"}}>
          <div style={{height: 54, display: "flex", gap: 12, alignItems: "center", padding: "0 24px", borderBottom: "2px solid #2E3138"}}>
            {[C.bug, AMBER, C.g].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
            <div style={{fontFamily: MONO, fontSize: 20, color: C.dim, marginLeft: 12}}>terminal</div>
          </div>
          <div style={{padding: "22px 30px", fontFamily: MONO, fontSize: 36, lineHeight: 1.6}}>
            {lines.map(([s, at, color], i) => f > at ? (
              <div key={i} style={{color: color || C.text}}>{s.startsWith("$") ? <><span style={{color: C.g}}>$</span>{typed(s.slice(1), f, at, 34)}</> : typed(s, f, at, 60)}</div>
            ) : null)}
          </div>
        </div>} />
      <Shadow w={w} style={{marginTop: 14}} />
    </div>
  );
};

// ================= 1 · hook: git = ? =================
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: "absolute", left: 64, top: 250}}><LiveChip text="WEEKEND ORIGINS · EP09" /></div>
      <div style={{position: "absolute", left: 0, right: 40, top: 350, display: "grid", placeItems: "center"}}>
        <Terminal lines={[["$ git commit -m \"fix\"", 2], ["$ git push", T(1.2)]]} h={300} />
      </div>
      {f > T(2.2) ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 780, display: "grid", placeItems: "center"}}>
          <Plate text="git = ?" at={T(2.2)} w={620} h={240} size={150} color={AMBER} />
        </div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 110, top: 1150}}>
        <Reveal at={T(4.25)} size={84}>How was it born?</Reveal>
        <Reveal at={T(5.6)} size={84} color={C.bug} style={{marginTop: 4}}>From a fight.</Reveal>
      </div>
    </AbsoluteFill>
  );
};

// ================= 2 · 2002 → 2005, BitKeeper =================
const Keeper: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  const revoked = f > L(16.75);
  return (
    <AbsoluteFill>
      <Section text={f > L(14.2) ? "2005 / THE BREAKUP" : "2002 / LINUX KERNEL"} />
      <div style={{position: "absolute", left: 0, right: 40, top: 320, display: "grid", placeItems: "center"}}>
        <Plate text="LINUX KERNEL" at={L(7.7)} w={720} h={200} size={84} sub="MILLIONS OF LINES OF CODE" />
      </div>
      {f > L(10.3) ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 620, display: "grid", placeItems: "center", ...rise(f, L(10.3))}}>
          <div style={{width: 8, height: 90, background: revoked ? C.bug : AMBER, opacity: revoked ? 0.35 : 1, borderRadius: 4}} />
        </div>
      ) : null}
      {f > L(10.4) ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 730, display: "grid", placeItems: "center", transform: `scale(${pop(f, L(10.4))})`}}>
          <Slab w={720} h={230} d={60} rx={-16} ry={Math.sin(f / 45) * 8} color="#2C2A24" radius={26} glow={revoked ? C.bug : AMBER}
            front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", textAlign: "center"}}>
              <div>
                <div style={big(78, C.text)}>BitKeeper</div>
                <div style={{fontFamily: MONO, fontSize: 26, color: C.dim, marginTop: 8}}>commercial version control</div>
              </div>
            </div>} />
        </div>
      ) : null}
      {f > L(13.3) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1060, ...rise(f, L(13.3))}}>
          <Glass glow={revoked ? C.bug : C.g} style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div style={{fontFamily: SANS, fontSize: 50, fontWeight: 800}}>license</div>
            <div style={{position: "relative"}}>
              <div style={big(64, revoked ? C.dim : C.g)}>FREE ✓</div>
              {revoked ? <div style={{position: "absolute", left: -10, right: -10, top: "48%", height: 9, borderRadius: 5, background: C.bug, transform: `rotate(-10deg) scaleX(${out(f, L(16.75), L(17.2))})`}} /> : null}
            </div>
          </Glass>
        </div>
      ) : null}
      {f > L(14.3) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1250, ...rise(f, L(14.3))}}>
          <Glass style={{borderLeft: `8px solid ${AMBER}`, padding: "18px 26px"}}>
            <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 700}}>after a dispute over a tool that read its data</div>
          </Glass>
        </div>
      ) : null}
      {revoked ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 1430, display: "grid", placeItems: "center"}}>
          <div style={{transform: `rotate(-6deg) scale(${pop(f, L(16.75))})`, border: `7px solid ${C.bug}`, borderRadius: 18, padding: "10px 34px", ...big(76, C.bug), letterSpacing: "0.04em"}}>FREE LICENSE REVOKED</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 3 · Linus writes git, 7 Apr 2005 =================
const Birth: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  const days = Math.round(interpolate(f, [L(29.5), L(31.6)], [0, 10], {...clamp, easing: ease3}));
  return (
    <AbsoluteFill>
      <Section text="APRIL 2005" />
      <div style={{position: "absolute", left: 64, right: 110, top: 300, ...rise(f, L(18.7))}}>
        <Glass style={{display: "flex", alignItems: "center", gap: 24, padding: "20px 28px"}}>
          <div style={{width: 84, height: 84, borderRadius: 42, background: "#2E323A", display: "grid", placeItems: "center", fontFamily: SANS, fontWeight: 900, fontSize: 36, color: AMBER}}>LT</div>
          <div>
            <div style={{fontFamily: SANS, fontSize: 44, fontWeight: 800}}>Linus Torvalds</div>
            <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 4}}>{typed("creator of Linux · no tool good enough", f, L(19.6), 34)}</div>
          </div>
        </Glass>
      </div>
      {f > L(22.6) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 520, display: "flex", gap: 22, justifyContent: "center"}}>
          {[["kernel work", "⏸ PAUSED", C.bug, L(22.7)], ["write own tool", "▶ START", C.g, L(24.1)]].map(([a, b, c, at]) => f > (at as number) ? (
            <div key={a as string} style={{transform: `scale(${pop(f, at as number)})`}}>
              <Glass glow={c as string} style={{padding: "16px 26px", textAlign: "center"}}>
                <div style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>{a}</div>
                <div style={big(52, c as string)}>{b}</div>
              </Glass>
            </div>
          ) : null)}
        </div>
      ) : null}
      {f > L(25.6) ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 760, display: "grid", placeItems: "center", ...rise(f, L(25.6))}}>
          <Slab w={420} h={260} d={60} rx={-14} ry={Math.sin(f / 50) * 10} color="#F2EEE4" radius={24}
            front={<div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column"}}>
              <div style={{height: 80, background: C.bug, borderRadius: "24px 24px 0 0", display: "grid", placeItems: "center", ...big(44, "#fff")}}>APRIL 2005</div>
              <div style={{flex: 1, display: "grid", placeItems: "center", ...big(140, "#1A1A1A")}}>7</div>
            </div>} />
          <Shadow w={420} style={{marginTop: 12}} />
        </div>
      ) : null}
      {f > L(27.0) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1110, ...rise(f, L(27.0))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`, padding: "18px 24px"}}>
            <div style={label}>FIRST COMMIT</div>
            <div style={{fontFamily: MONO, fontSize: 30, marginTop: 10, lineHeight: 1.4}}>
              <span style={{color: AMBER}}>e83c516</span> {typed("Initial revision of \"git\", the information manager from hell", f, L(27.3), 40)}
            </div>
          </Glass>
        </div>
      ) : null}
      {f > L(29.5) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1400, textAlign: "center", transform: `scale(${pop(f, L(29.5))})`}}>
          <div style={big(76, C.text)}>~<span style={{color: C.g}}>{days}</span> days → <Marker at={L(31.0)}>kernel-ready</Marker></div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 4 · the name =================
const Name: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="THE NAME" />
      <div style={{position: "absolute", left: 64, right: 110, top: 310, ...rise(f, L(33.6))}}>
        <Glass glow={AMBER}>
          <div style={{display: "flex", alignItems: "baseline", gap: 18}}>
            <div style={big(96, AMBER)}>git</div>
            <div style={{fontFamily: MONO, fontSize: 26, color: C.dim}}>noun · British slang</div>
          </div>
          <div style={{fontFamily: SANS, fontSize: 50, fontWeight: 700, marginTop: 12, lineHeight: 1.25}}>a stubborn, <Marker at={L(35.6)} color={C.bug}>unpleasant person</Marker></div>
        </Glass>
      </div>
      {f > L(37.4) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 720, ...rise(f, L(37.4))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>LINUS, 2005 (JOKING)</div>
            <div style={{fontFamily: SANS, fontSize: 46, fontWeight: 700, fontStyle: "italic", marginTop: 10, lineHeight: 1.3}}>{typed("“I name all my projects after myself.”", f, L(38.9), 26)}</div>
          </Glass>
        </div>
      ) : null}
      <div style={{position: "absolute", left: 0, right: 40, top: 1080, display: "flex", gap: 40, justifyContent: "center"}}>
        {f > L(41.2) ? <Plate text="Linux" at={L(41.2)} w={380} h={220} size={96} sub="1991" /> : null}
        {f > L(42.2) ? <Plate text="git" at={L(42.2)} w={380} h={220} size={110} color={AMBER} sub="2005" bg="#2C2A24" /> : null}
      </div>
    </AbsoluteFill>
  );
};

// ================= 5 · README joke =================
const Readme: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="README.md" />
      <div style={{position: "absolute", left: 0, right: 40, top: 310, display: "grid", placeItems: "center", ...rise(f, L(43.1))}}>
        <Slab w={880} h={620} d={50} rx={-10} ry={Math.sin(f / 55) * 6} color="#F6F2E8" radius={18}
          front={<div style={{width: "100%", height: "100%", padding: "40px 46px", boxSizing: "border-box", fontFamily: MONO, color: "#222"}}>
            <div style={{fontSize: 40, fontWeight: 700}}># git</div>
            <div style={{fontSize: 28, color: "#666", marginTop: 8}}>the stupid content tracker</div>
            <div style={{height: 2, background: "#ddd", margin: "26px 0"}} />
            {f > L(44.8) ? (
              <div style={{...rise(f, L(44.8))}}>
                <div style={{fontSize: 26, color: "#2E8B57", fontWeight: 700}}>☀ good mood:</div>
                <div style={{fontSize: 40, fontWeight: 700, marginTop: 8, lineHeight: 1.3}}>
                  <span style={{color: "#2E8B57"}}>G</span>lobal <span style={{color: "#2E8B57"}}>I</span>nformation <span style={{color: "#2E8B57"}}>T</span>racker
                </div>
              </div>
            ) : null}
            {f > L(48.3) ? (
              <div style={{marginTop: 46, ...rise(f, L(48.3))}}>
                <div style={{fontSize: 26, color: C.bug, fontWeight: 700}}>⚡ when it breaks:</div>
                <div style={{fontSize: 40, fontWeight: 700, marginTop: 8, display: "flex", gap: 14, flexWrap: "wrap"}}>
                  {["g*******", "i*******", "t*******"].map((w, i) => (
                    <span key={i} style={{background: "#1A1A1A", color: "#1A1A1A", borderRadius: 6, padding: "0 10px", opacity: out(f, L(49.6) + i * 4, L(49.6) + i * 4 + 6)}}>{w}</span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>} />
        <Shadow w={880} style={{marginTop: 12}} />
      </div>
      {f > L(50.75) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1020, textAlign: "center", transform: `scale(${pop(f, L(50.75))})`}}>
          <div style={big(72, C.bug)}>[ censored ]</div>
        </div>
      ) : null}
      {f > L(45.5) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1360, ...rise(f, L(45.5))}}>
          <Glass style={{borderLeft: `8px solid ${AMBER}`, padding: "16px 24px"}}>
            <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 700}}>myth: git is <span style={{color: AMBER}}>not</span> an official acronym</div>
          </Glass>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 6 · recap + follow =================
const Recap: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="NEXT TIME YOU PUSH" />
      <div style={{position: "absolute", left: 0, right: 40, top: 310, display: "grid", placeItems: "center"}}>
        <Terminal lines={[["$ git push", L(52.2)], ["→ world's most popular VCS", L(54.6), C.g]]} h={260} />
      </div>
      {f > L(56.9) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 730, display: "flex", gap: 20, justifyContent: "center", alignItems: "center"}}>
          <div style={{transform: `scale(${pop(f, L(56.9))})`}}>
            <Slab w={310} h={140} d={44} rx={-18} ry={0} color="#2B2224" radius={20} glow={C.bug}
              front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", ...big(52, C.bug)}}>a fight</div>} />
          </div>
          {f > L(57.6) ? <div style={{...big(80, C.text), transform: `scale(${pop(f, L(57.6))})`}}>+</div> : null}
          {f > L(58.0) ? (
            <div style={{transform: `scale(${pop(f, L(58.0))})`}}>
              <Slab w={340} h={140} d={44} rx={-18} ry={0} color="#2C2A24" radius={20} glow={AMBER}
                front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", ...big(52, AMBER)}}>a self-roast</div>} />
            </div>
          ) : null}
        </div>
      ) : null}
      {f > L(58.8) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 960, textAlign: "center", ...big(84, C.text), opacity: out(f, L(58.8), L(59.2))}}>
          = <Marker at={L(59.1)}>git</Marker>
        </div>
      ) : null}
      {f > L(59.8) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1180, ...rise(f, L(59.8))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>WEEKEND ORIGINS</div>
            <div style={{fontFamily: MONO, fontSize: 34, color: C.g, marginTop: 10}}>{typed("follow @debugdiaries.io", f, L(59.9), 40)}</div>
          </Glass>
        </div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 110, top: 1580, fontFamily: MONO, fontSize: 19, color: C.dim, opacity: out(f, L(52.4), L(52.8))}}>sources: git-scm.com (Pro Git) · GitHub blog Q&amp;A w/ Linus (2025) · InfoWorld (2005)</div>
    </AbsoluteFill>
  );
};

// bottom history timeline
const YEARS: [string, number][] = [["2002", 0.08], ["2005", 0.5], ["TODAY", 0.93]];
const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  const steps: [number, number][] = [[CUTS[1], 0], [T(14.28), 1], [CUTS[5], 2]];
  let cur = -1;
  steps.forEach(([m, i]) => { if (f >= m - 4) cur = i; });
  const reached = steps.filter(([m]) => f >= m);
  const prevX = reached.length >= 2 ? YEARS[reached[reached.length - 2][1]][1] : 0;
  const tgtX = reached.length >= 1 ? YEARS[reached[reached.length - 1][1]][1] : 0;
  const lastM = reached.length >= 1 ? reached[reached.length - 1][0] : 0;
  const x = interpolate(f, [lastM, lastM + 18], [prevX, tgtX], {...clamp, easing: ease3});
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

const COMPS: React.FC<{off: number}>[] = [() => <Hook />, Keeper, Birth, Name, Readme, Recap];

export const Origins09: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : O9_TOTAL - CUTS[i]));
  const pres = [
    wipe({direction: "from-right"}),
    slide({direction: "from-bottom"}),
    iris({width: 1080, height: 1920}),
    clockWipe({width: 1080, height: 1920}),
    flip({direction: "from-left"}),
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
      <AbsoluteFill style={{zIndex: 20}}><Hud series="ORIGINS" ep="09" total={O9_TOTAL} /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
