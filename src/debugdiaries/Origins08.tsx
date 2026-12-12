// Weekend Origins · EP08 "Why does an SMS have 160 characters?"
// Facts (LA Times / TechCrunch 2009 interview with Friedhelm Hillebrand; NPR 2012 & 2017; Smithsonian; HISTORY.com;
// GSM 03.38 / 03.40): in 1985 Friedhelm Hillebrand (Deutsche Bundespost), chairing GSM's non-voice services work,
// typed random sentences and questions on a typewriter in Bonn and counted characters: nearly all fit in 160.
// Postcards and telex messages were usually shorter than that too. The signalling channel had room for 140 bytes
// (1120 bits); with a 7-bit alphabet 1120 / 7 = 160 characters. 3 Dec 1992: Neil Papworth (22, Sema Group engineer
// working for Vodafone, UK) sent "Merry Christmas" from a PC to Vodafone director Richard Jarvis's Orbitel 901
// handset; Jarvis couldn't reply because phones could not send texts yet.
// Visual: real-geometry 3D (counter plate, typewriter slab, byte bar, generic handset slab), bottom history timeline.
// Timed to the Hinglish Sarvam voice (content/debug-diaries/origins-08/voice.wav, calm defaults).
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
const CUTS = [0, 9.24, 19.48, 30.8, 42.48, 54.08].map(T);
export const O8_TOTAL = T(62.18) + 20;
const TR = 15;
const AMBER = "#FFB020";

const big = (size: number, color: string): React.CSSProperties => ({fontFamily: SANS, fontWeight: 900, fontStretch: "76%", fontSize: size, lineHeight: 1.05, color});
const label: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.dim};
const ease3 = Easing.inOut(Easing.cubic);
const pop = (f: number, at: number) => interpolate(f, [at, at + 7], [1.8, 1], {...clamp, easing: Easing.out(Easing.back(2))});
const rise = (f: number, at: number) => ({opacity: out(f, at, at + 10), transform: `translateY(${(1 - out(f, at, at + 10)) * 50}px)`});

const Plate: React.FC<{text: string; at: number; color?: string; w?: number; h?: number; size?: number; sub?: string}> = ({text, at, color = C.text, w = 440, h = 230, size = 76, sub}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return (
    <div style={{opacity: k, transform: `translateY(${(1 - k) * 120}px)`}}>
      <Slab w={w} h={h} d={70} rx={-18} ry={Math.sin(f / 45) * 9} color="#262931" radius={28}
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

// ================= 1 · hook: why 160? =================
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [4, 40], [0, 160], {...clamp, easing: Easing.out(Easing.cubic)}));
  return (
    <AbsoluteFill>
      <div style={{position: "absolute", left: 64, top: 250}}><LiveChip text="WEEKEND ORIGINS · EP08" /></div>
      <div style={{position: "absolute", left: 0, right: 40, top: 360, display: "grid", placeItems: "center"}}>
        <Plate text={`${n}`} at={2} w={640} h={300} size={190} color={AMBER} sub="CHARACTERS PER SMS" />
      </div>
      <div style={{position: "absolute", left: 64, right: 110, top: 800, display: "flex", gap: 30, justifyContent: "center"}}>
        {[["150", T(3.1)], ["200", T(4.0)]].map(([t, at]) => f > (at as number) ? (
          <div key={t as string} style={{transform: `scale(${pop(f, at as number)})`, position: "relative"}}>
            <Glass style={{padding: "16px 40px"}}><div style={big(80, C.dim)}>{t}</div></Glass>
            <div style={{position: "absolute", left: 10, right: 10, top: "50%", height: 10, borderRadius: 5, background: C.bug, transform: "rotate(-12deg)"}} />
          </div>
        ) : null)}
      </div>
      {f > T(4.9) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1010, textAlign: "center", ...big(66, C.bug), transform: `scale(${pop(f, T(4.9))})`}}>not a random number.</div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 110, top: 1190}}>
        <Reveal at={T(6.8)} size={84}>It came from a</Reveal>
        <Reveal at={T(8.0)} size={84} color={C.g} style={{marginTop: 4}}>typewriter.</Reveal>
      </div>
    </AbsoluteFill>
  );
};

// ================= 2 · 1985, Germany =================
const Germany: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="1985 / GERMANY" />
      <div style={{position: "absolute", left: 0, right: 40, top: 320, display: "grid", placeItems: "center"}}>
        <div style={{opacity: out(f, L(9.3), L(9.8))}}>
          <Slab w={520} h={340} d={60} rx={-14} ry={Math.sin(f / 50) * 10} color="#F2EEE4" radius={24}
            front={<div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column"}}>
              <div style={{height: 96, background: C.bug, borderRadius: "24px 24px 0 0", display: "grid", placeItems: "center", ...big(50, "#fff")}}>BONN</div>
              <div style={{flex: 1, display: "grid", placeItems: "center", ...big(150, "#1A1A1A")}}>1985</div>
            </div>} />
          <Shadow w={520} style={{marginTop: 14}} />
        </div>
      </div>
      {f > L(11.5) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 790, ...rise(f, L(11.5))}}>
          <Glass style={{display: "flex", alignItems: "center", gap: 24, padding: "20px 28px"}}>
            <div style={{width: 84, height: 84, borderRadius: 42, background: "#2E323A", display: "grid", placeItems: "center", fontFamily: SANS, fontWeight: 900, fontSize: 36, color: AMBER}}>FH</div>
            <div>
              <div style={{fontFamily: SANS, fontSize: 44, fontWeight: 800}}>Friedhelm Hillebrand</div>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 4}}>{typed("engineer · GSM mobile standard", f, L(13.8), 30)}</div>
            </div>
          </Glass>
        </div>
      ) : null}
      {f > L(16.2) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1040, ...rise(f, L(16.2))}}>
          <Glass glow={AMBER}>
            <div style={{...label, color: AMBER}}>THE QUESTION</div>
            <div style={{fontFamily: SANS, fontSize: 52, fontWeight: 800, marginTop: 8, lineHeight: 1.2}}>how many letters does a <Marker at={L(17.6)}>short message</Marker> need?</div>
          </Glass>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 3 · the typewriter count =================
const LINES: [string, number][] = [["Running late, start without me.", 32], ["Where shall we meet tomorrow?", 28], ["Call me when you land.", 22], ["Is the meeting still at 3?", 26]];
const Typewriter: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="THE TYPEWRITER TEST" />
      <div style={{position: "absolute", left: 0, right: 40, top: 300, display: "grid", placeItems: "center", opacity: out(f, L(19.5), L(19.9))}}>
        {/* paper */}
        <div style={{position: "relative", zIndex: 1, marginBottom: -60}}>
          <Slab w={760} h={420} d={10} rx={-8} ry={Math.sin(f / 50) * 5} color="#F6F2E8" radius={6}
            front={<div style={{width: "100%", height: "100%", padding: "28px 34px", boxSizing: "border-box", fontFamily: "Courier New, monospace", color: "#222"}}>
              {LINES.map(([s, n], i) => {
                const at = L(19.9) + i * 22;
                const cnt = L(23.3) + i * 6;
                return (
                  <div key={i} style={{display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, marginTop: i ? 26 : 0}}>
                    <span>{typed(s, f, at, 40)}</span>
                    {f > cnt ? <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: "#fff", background: "#2E8B57", borderRadius: 8, padding: "2px 10px", transform: `scale(${pop(f, cnt)})`}}>{n}</span> : null}
                  </div>
                );
              })}
              <div style={{fontSize: 18, color: "#777", marginTop: 26}}>illustrative sentences</div>
            </div>} />
        </div>
        {/* body */}
        <Slab w={860} h={220} d={120} rx={-24} ry={Math.sin(f / 50) * 5} color="#3B3F47" radius={30}
          front={<div style={{width: "100%", height: "100%", padding: "34px 50px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12}}>
            {Array.from({length: 20}).map((_, i) => {
              const hit = Math.floor(f / 3) % 20 === i && f < L(23.3);
              return <div key={i} style={{borderRadius: 30, background: hit ? AMBER : "#1C1E22", border: "3px solid #6B707A", transform: hit ? "translateY(6px)" : "none"}} />;
            })}
          </div>} />
        <Shadow w={860} style={{marginTop: 14}} />
      </div>
      {f > L(24.8) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1010, textAlign: "center", transform: `scale(${pop(f, L(24.8))})`}}>
          <div style={big(84, C.g)}>almost all &lt; <Marker at={L(25.6)}>160</Marker></div>
        </div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 110, top: 1200, display: "flex", gap: 24, justifyContent: "center"}}>
        {["postcards", "telex"].map((c, i) => {
          const at = L(27.2) + i * 20;
          return f > at ? (
            <div key={c} style={{transform: `scale(${pop(f, at)})`}}>
              <Slab w={330} h={130} d={36} rx={-18} ry={0} color="#2C2A24" radius={18} glow={AMBER}
                front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", ...big(54, AMBER)}}>✓ {c}</div>} />
            </div>
          ) : null;
        })}
      </div>
    </AbsoluteFill>
  );
};

// ================= 4 · 140 bytes × 8 ÷ 7 =================
const Bits: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  const fill = interpolate(f, [L(33.2), L(35.4)], [0, 1], {...clamp, easing: ease3});
  return (
    <AbsoluteFill>
      <Section text="THE ENGINEERING REASON" />
      <div style={{position: "absolute", left: 64, right: 110, top: 320, ...rise(f, L(30.9))}}>
        <Glass>
          <div style={label}>NETWORK SIGNALLING CHANNEL</div>
          <div style={{fontFamily: SANS, fontSize: 56, fontWeight: 800, marginTop: 10}}>room for only <span style={{color: AMBER}}>140 bytes</span></div>
        </Glass>
      </div>
      <div style={{position: "absolute", left: 0, right: 40, top: 620, display: "grid", placeItems: "center"}}>
        <Slab w={860} h={150} d={70} rx={-22} ry={Math.sin(f / 50) * 6} color="#24272E" radius={20}
          front={<div style={{width: "100%", height: "100%", padding: 22, boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(20, 1fr)", gap: 6}}>
            {Array.from({length: 40}).map((_, i) => (
              <div key={i} style={{borderRadius: 4, background: i / 40 < fill ? AMBER : "#15171B", boxShadow: i / 40 < fill ? `0 0 8px ${AMBER}88` : "none"}} />
            ))}
          </div>} />
        <Shadow w={860} style={{marginTop: 12}} />
      </div>
      {f > L(36.7) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 900, textAlign: "center", ...rise(f, L(36.7))}}>
          <div style={{fontFamily: MONO, fontSize: 52, lineHeight: 1.5}}>
            <div>140 bytes × 8 = <span style={{color: AMBER}}>1120 bits</span></div>
            {f > L(38.9) ? <div style={{transform: `scale(${pop(f, L(38.9))})`}}>1 char = <span style={{color: C.g}}>7 bits</span></div> : null}
          </div>
        </div>
      ) : null}
      {f > L(40.7) ? (
        <div style={{position: "absolute", left: 0, right: 40, top: 1150, display: "grid", placeItems: "center"}}>
          <Plate text="1120 ÷ 7 = 160" at={L(40.7)} w={820} h={200} size={100} color={C.g} sub="CHARACTERS" />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 5 · 3 Dec 1992, first SMS =================
const FirstSms: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (s: number) => T(s) - off;
  return (
    <AbsoluteFill>
      <Section text="3 DEC 1992 / UK" />
      <div style={{position: "absolute", left: 64, right: 110, top: 320, ...rise(f, L(42.6))}}>
        <Glass style={{display: "flex", alignItems: "center", gap: 24, padding: "20px 28px"}}>
          <div style={{width: 84, height: 84, borderRadius: 42, background: "#2E323A", display: "grid", placeItems: "center", fontFamily: SANS, fontWeight: 900, fontSize: 36, color: AMBER}}>NP</div>
          <div>
            <div style={{fontFamily: SANS, fontSize: 44, fontWeight: 800}}>Neil Papworth, 22</div>
            <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 4}}>{typed("engineer · sent from a PC", f, L(45.0), 30)}</div>
          </div>
        </Glass>
      </div>
      {/* generic handset */}
      <div style={{position: "absolute", left: 0, right: 40, top: 560, display: "grid", placeItems: "center", ...rise(f, L(44.9))}}>
        <Slab w={380} h={720} d={90} rx={-12} ry={-16 + Math.sin(f / 40) * 8} color="#2A2D33" radius={46}
          front={<div style={{width: "100%", height: "100%", padding: 34, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 24}}>
            <div style={{height: 300, borderRadius: 14, background: "#9DB58A", boxShadow: "inset 0 0 24px #4B5E3F", padding: 20, boxSizing: "border-box", fontFamily: MONO, color: "#1E2A18"}}>
              <div style={{fontSize: 20, letterSpacing: "0.1em"}}>1 MESSAGE</div>
              <div style={{fontSize: 40, fontWeight: 700, marginTop: 20, lineHeight: 1.25}}>{typed("MERRY CHRISTMAS", f, L(48.0), 24)}</div>
            </div>
            <div style={{flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14}}>
              {Array.from({length: 12}).map((_, i) => <div key={i} style={{borderRadius: 14, background: "#1A1C20", border: "2px solid #555A63"}} />)}
            </div>
          </div>} />
        <Shadow w={380} style={{marginTop: 12}} />
      </div>
      {f > L(50.6) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1400, ...rise(f, L(50.6))}}>
          <Glass style={{borderLeft: `8px solid ${C.bug}`, padding: "18px 26px"}}>
            <div style={{fontFamily: SANS, fontSize: 46, fontWeight: 800}}>reply? <span style={{color: C.bug}}>✕ phones couldn't text yet</span></div>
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
  const n = Math.round(interpolate(f, [L(54.3), L(56.3)], [120, 160], clamp));
  return (
    <AbsoluteFill>
      <Section text="NEXT TIME IT CUTS OFF" />
      <div style={{position: "absolute", left: 64, right: 110, top: 330, ...rise(f, L(54.2))}}>
        <Glass style={{borderLeft: `8px solid ${n >= 160 ? C.bug : C.g}`}}>
          <div style={{fontFamily: SANS, fontSize: 44, fontWeight: 700, lineHeight: 1.3}}>Hey, running late, start without me, I'll explain everything when I get th…</div>
          <div style={{fontFamily: MONO, fontSize: 30, marginTop: 12, textAlign: "right", color: n >= 160 ? C.bug : C.dim}}>{n}/160</div>
        </Glass>
      </div>
      {f > L(57.3) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 760, display: "flex", gap: 24, justifyContent: "center", alignItems: "center"}}>
          <div style={{transform: `scale(${pop(f, L(57.3))})`}}>
            <Slab w={360} h={150} d={44} rx={-18} ry={0} color="#2C2A24" radius={20} glow={AMBER}
              front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", ...big(54, AMBER)}}>typewriter</div>} />
          </div>
          {f > L(58.3) ? <div style={{...big(80, C.text), transform: `scale(${pop(f, L(58.3))})`}}>+</div> : null}
          {f > L(58.4) ? (
            <div style={{transform: `scale(${pop(f, L(58.4))})`}}>
              <Slab w={300} h={150} d={44} rx={-18} ry={0} color="#1F2B24" radius={20} glow={C.g}
                front={<div style={{width: "100%", height: "100%", display: "grid", placeItems: "center", ...big(54, C.g)}}>7 bits</div>} />
            </div>
          ) : null}
        </div>
      ) : null}
      {f > L(58.9) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1010, textAlign: "center", ...big(70, C.text), opacity: out(f, L(58.9), L(59.3))}}>
          = <Marker at={L(59.3)}>160 characters</Marker>
        </div>
      ) : null}
      {f > L(60.6) ? (
        <div style={{position: "absolute", left: 64, right: 110, top: 1250, ...rise(f, L(60.6))}}>
          <Glass style={{borderLeft: `8px solid ${C.g}`}}>
            <div style={label}>WEEKEND ORIGINS</div>
            <div style={{fontFamily: MONO, fontSize: 34, color: C.g, marginTop: 10}}>{typed("follow @debugdiaries.io", f, L(60.7), 40)}</div>
          </Glass>
        </div>
      ) : null}
      <div style={{position: "absolute", left: 64, right: 110, top: 1600, fontFamily: MONO, fontSize: 19, color: C.dim, opacity: out(f, L(54.5), L(54.9))}}>sources: LA Times / TechCrunch (F. Hillebrand, 2009) · NPR · Smithsonian</div>
    </AbsoluteFill>
  );
};

// bottom history timeline
const YEARS: [string, number][] = [["1985", 0.08], ["1992", 0.5], ["TODAY", 0.93]];
const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  const steps: [number, number][] = [[CUTS[1], 0], [CUTS[4], 1], [CUTS[5], 2]];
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

const COMPS: React.FC<{off: number}>[] = [() => <Hook />, Germany, Typewriter, Bits, FirstSms, Recap];

export const Origins08: React.FC = () => {
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : O8_TOTAL - CUTS[i]));
  const pres = [
    slide({direction: "from-bottom"}),
    wipe({direction: "from-right"}),
    clockWipe({width: 1080, height: 1920}),
    iris({width: 1080, height: 1920}),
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
      <AbsoluteFill style={{zIndex: 20}}><Hud series="ORIGINS" ep="08" total={O8_TOTAL} /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 30, pointerEvents: "none"}}><Grain /></AbsoluteFill>
    </AbsoluteFill>
  );
};
