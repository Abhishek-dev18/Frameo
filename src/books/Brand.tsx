// Ek Panna — channel icon + per-book highlight covers (each in its book's Lemo-Opuscar style palette).
import React from "react";
import {AbsoluteFill} from "remotion";
import "@fontsource/noto-sans-devanagari/900.css";
import "@fontsource/kalam/700.css";

const DEV = "'Noto Sans Devanagari', sans-serif";
const KALAM = "'Kalam', cursive";

// ---------- channel icon: a cream page with a folded corner, "एक" on it, amber marker swipe ----------
export const EkPannaIcon: React.FC = () => (
  <AbsoluteFill style={{background: "radial-gradient(circle at 50% 40%, #2A2520, #14110E 75%)"}}>
    <svg width={1080} height={1080} viewBox="0 0 1080 1080">
      <defs>
        <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#000" floodOpacity="0.55" /></filter>
      </defs>
      {/* page */}
      <g filter="url(#sh)" transform="rotate(-4 540 540)">
        <path d="M290 190 H700 L800 290 V890 H290 Z" fill="#F4EEE2" />
        <path d="M700 190 L800 290 H700 Z" fill="#D9CFBA" />
        {/* ruled lines */}
        {[0, 1, 2].map((i) => <line key={i} x1={350} x2={740} y1={760 + i * 36} y2={760 + i * 36} stroke="#CFC5AF" strokeWidth={6} strokeLinecap="round" />)}
      </g>
      {/* marker swipe */}
      <rect x={300} y={560} width={470} height={86} rx={22} fill="#F5B841" opacity={0.9} transform="rotate(-4 540 540)" />
    </svg>
    <div style={{position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: DEV, fontWeight: 900, fontSize: 280, lineHeight: 1, color: "#1E1E22", transform: "rotate(-4deg)"}}>एक</div>
  </AbsoluteFill>
);

// ---------- highlight covers (1080x1920, art inside the centre circle) ----------
const Cover: React.FC<{bg: string; children: React.ReactNode; texture?: React.ReactNode}> = ({bg, children, texture}) => (
  <AbsoluteFill style={{background: bg}}>
    {texture}
    <AbsoluteFill style={{display: "grid", placeItems: "center"}}>
      <svg width={760} height={760} viewBox="0 0 760 760">{children}</svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

// A · Habits — sketchnote: dot grid, black fineliner, one yellow marker
export const HlHabits: React.FC = () => (
  <Cover bg="#FBFAF6" texture={<AbsoluteFill style={{backgroundImage: "radial-gradient(#C9C6BE 3px, transparent 3.5px)", backgroundSize: "44px 44px"}} />}>
    <path d="M150 300 q20 -12 60 -8 q120 6 300 0 q40 -2 64 10" stroke="none" fill="none" />
    <rect x={140} y={250} width={480} height={150} rx={40} fill="#F5AA00" opacity={0.85} transform="rotate(-3 380 325)" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(170 ${170 + i * 160})`}>
        <rect x={0} y={0} width={110} height={110} rx={18} fill="none" stroke="#1E1E22" strokeWidth={14} />
        <path d="M22 58 L48 86 L94 22" fill="none" stroke="#1E1E22" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M150 55 q100 ${i % 2 ? -10 : 8} 260 0`} fill="none" stroke="#1E1E22" strokeWidth={14} strokeLinecap="round" />
      </g>
    ))}
  </Cover>
);

// B · Money — risograph: overprinted pink coin + blue ₹, offset registration, halftone
export const HlMoney: React.FC = () => (
  <Cover bg="#F4EEE2" texture={<AbsoluteFill style={{backgroundImage: "radial-gradient(rgba(0,120,191,.10) 2.5px, transparent 3px)", backgroundSize: "18px 18px"}} />}>
    <g style={{mixBlendMode: "multiply"}}>
      <circle cx={392} cy={392} r={270} fill="#FF48B0" opacity={0.92} />
      <circle cx={368} cy={372} r={210} fill="none" stroke="#0078BF" strokeWidth={22} opacity={0.9} />
      <text x={368} y={372} textAnchor="middle" dominantBaseline="central" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize={330} fill="#0078BF" opacity={0.92}>₹</text>
      <rect x={120} y={600} width={260} height={46} fill="#FFE800" opacity={0.95} transform="rotate(-6 250 623)" />
    </g>
  </Cover>
);

// C · Ikigai — ink-wash: one ensō brushstroke on rice paper + red seal
export const HlIkigai: React.FC = () => (
  <Cover bg="#F2ECDE" texture={<AbsoluteFill style={{background: "radial-gradient(900px 900px at 50% 45%, transparent 40%, rgba(120,100,70,.12))"}} />}>
    <defs>
      <filter id="ink"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" /><feDisplacementMap in="SourceGraphic" scale="22" /></filter>
    </defs>
    <g filter="url(#ink)">
      <path d="M520 160 C 360 90, 140 190, 130 380 C 120 560, 300 660, 450 620 C 610 580, 660 430, 600 300" fill="none" stroke="#141414" strokeWidth={70} strokeLinecap="round" />
      <path d="M600 300 C 585 270, 570 255, 548 240" fill="none" stroke="#141414" strokeWidth={30} strokeLinecap="round" opacity={0.7} />
    </g>
    <rect x={560} y={560} width={110} height={110} rx={10} fill="#B02E22" />
    <rect x={580} y={580} width={70} height={70} rx={4} fill="none" stroke="#F2ECDE" strokeWidth={8} />
  </Cover>
);

// D · Mind — chalkboard: green slate, chalk lightning (fast) vs spiral (slow)
export const HlMind: React.FC = () => (
  <Cover bg="#1F3A2E" texture={<AbsoluteFill style={{background: "radial-gradient(1200px 900px at 40% 40%, rgba(255,255,255,.06), transparent 70%)"}} />}>
    <defs>
      <filter id="chalk"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" /><feDisplacementMap in="SourceGraphic" scale="7" /></filter>
    </defs>
    <g filter="url(#chalk)" fill="none" stroke="#EDEBE2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M230 110 L150 340 L250 340 L170 560" strokeWidth={30} />
      <line x1={380} y1={150} x2={380} y2={610} strokeWidth={10} opacity={0.6} />
      <path d="M570 380 m0 0 a 18 18 0 1 1 36 0 a 54 54 0 1 1 -108 0 a 90 90 0 1 1 180 0 a 126 126 0 1 1 -252 0" strokeWidth={22} stroke="#F2D46A" />
    </g>
    <text x={190} y={720} textAnchor="middle" fontFamily={KALAM} fontWeight={700} fontSize={120} fill="#EDEBE2">1</text>
    <text x={570} y={720} textAnchor="middle" fontFamily={KALAM} fontWeight={700} fontSize={120} fill="#F2D46A">2</text>
  </Cover>
);

// E · Rich Dad — midcentury-toon: flat offset cels, two geometric heads, a coin
export const HlRichDad: React.FC = () => {
  const off = 9;
  const Head: React.FC<{x: number; fill: string; hat?: boolean}> = ({x, fill, hat}) => (
    <g>
      <ellipse cx={x + off} cy={400 + off} rx={120} ry={150} fill={fill} />
      <ellipse cx={x} cy={400} rx={120} ry={150} fill="none" stroke="#1C1A17" strokeWidth={9} strokeDasharray="420 14" />
      <circle cx={x - 40} cy={380} r={12} fill="#1C1A17" /><circle cx={x + 40} cy={380} r={12} fill="#1C1A17" />
      <path d={`M${x - 40} 460 q40 ${hat ? 30 : -18} 80 0`} fill="none" stroke="#1C1A17" strokeWidth={9} strokeLinecap="round" />
      {hat ? <g><rect x={x - 80 + off} y={190 + off} width={160} height={70} fill="#1C1A17" /><rect x={x - 130 + off} y={255 + off} width={260} height={20} fill="#1C1A17" /></g> : <rect x={x - 70} y={232} width={140} height={22} rx={8} fill="#5B5852" />}
    </g>
  );
  return (
    <Cover bg="#E9B949">
      <rect x={40} y={560} width={680} height={170} fill="#D9822B" />
      <Head x={220} fill="#F3E3C3" />
      <Head x={540} fill="#F3E3C3" hat />
      <circle cx={380 + off} cy={610 + off} r={70} fill="#2E7D74" />
      <circle cx={380} cy={610} r={70} fill="none" stroke="#1C1A17" strokeWidth={9} />
      <text x={380} y={612} textAnchor="middle" dominantBaseline="central" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize={80} fill="#1C1A17">₹</text>
    </Cover>
  );
};


// ---------- One Page (English name) icon options ----------
const IconBg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = "radial-gradient(circle at 50% 40%, #2A2520, #14110E 75%)"}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={1080} height={1080} viewBox="0 0 1080 1080">
      <defs><filter id="sh2" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#000" floodOpacity="0.5" /></filter></defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const SANSB = "'Archivo Variable', sans-serif";

// A: one page with a folded corner, a huge "1", amber marker swipe
export const OnePageIconA: React.FC = () => (
  <IconBg>
    <g filter="url(#sh2)" transform="rotate(-4 540 540)">
      <path d="M300 170 H700 L800 270 V910 H300 Z" fill="#F4EEE2" />
      <path d="M700 170 L800 270 H700 Z" fill="#D9CFBA" />
      <rect x={330} y={640} width={440} height={80} rx={20} fill="#F5B841" />
      <text x={550} y={600} textAnchor="middle" fontFamily={SANSB} fontWeight={900} fontSize={520} fill="#1E1E22" style={{fontStretch: "70%"} as React.CSSProperties}>1</text>
      {[0, 1].map((i) => <line key={i} x1={360} x2={740} y1={790 + i * 44} y2={790 + i * 44} stroke="#CFC5AF" strokeWidth={8} strokeLinecap="round" />)}
    </g>
  </IconBg>
);

// B: an open book seen from above; the right page lifts into a "1"-shaped page turn
export const OnePageIconB: React.FC = () => (
  <IconBg bg="#F5B841">
    <g filter="url(#sh2)">
      <path d="M170 360 Q350 300 540 380 V820 Q350 740 170 800 Z" fill="#F4EEE2" />
      <path d="M910 360 Q730 300 540 380 V820 Q730 740 910 800 Z" fill="#E8E0CC" />
      <path d="M540 380 Q640 250 700 160 L720 175 Q680 300 560 820 L540 820 Z" fill="#FFFFFF" />
      <line x1={540} y1={380} x2={540} y2={820} stroke="#1E1E22" strokeWidth={10} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M230 ${440 + i * 70} Q350 ${410 + i * 70} 480 ${450 + i * 70}`} stroke="#B8AE98" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    </g>
  </IconBg>
);

// C: monogram — a page with "OP" set like a book title + a bookmark ribbon
export const OnePageIconC: React.FC = () => (
  <IconBg bg="#1E2A3A">
    <g filter="url(#sh2)">
      <rect x={250} y={170} width={580} height={740} rx={26} fill="#F4EEE2" />
      <path d="M690 170 V370 L740 330 L790 370 V170 Z" fill="#E0573E" />
      <text x={540} y={620} textAnchor="middle" fontFamily={SANSB} fontWeight={900} fontSize={300} fill="#1E2A3A" style={{fontStretch: "72%"} as React.CSSProperties}>OP</text>
      <rect x={350} y={690} width={380} height={12} rx={6} fill="#1E2A3A" />
      <text x={540} y={790} textAnchor="middle" fontFamily={SANSB} fontWeight={700} fontSize={56} letterSpacing="10" fill="#6B6458">ONE PAGE</text>
    </g>
  </IconBg>
);
export const ONE_PAGE_ICONS = {A: OnePageIconA, B: OnePageIconB, C: OnePageIconC};


// ---------- One Page Bytes icon: a page with a "1" and a bite taken out of its corner ----------
const biteMask = (_cx: number, _cy: number) => [[690, 168, 64], [762, 196, 70], [806, 262, 68], [810, 338, 56]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />);
export const OnePageBytesIcon: React.FC<{bg?: string; paper?: string; ink?: string; accent?: string}> = ({bg = "radial-gradient(circle at 50% 40%, #2A2520, #14110E 75%)", paper = "#F4EEE2", ink = "#1E1E22", accent = "#F5B841"}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={1080} height={1080} viewBox="0 0 1080 1080">
      <defs>
        <filter id="sh3" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#000" floodOpacity="0.5" /></filter>
        <mask id="bite">
          <rect x={0} y={0} width={1080} height={1080} fill="#fff" />
          {biteMask(800, 170)}
        </mask>
      </defs>
      <g filter="url(#sh3)" transform="rotate(-4 540 540)">
        <g mask="url(#bite)">
          <rect x={290} y={170} width={510} height={740} rx={18} fill={paper} />
          <rect x={325} y={640} width={440} height={80} rx={20} fill={accent} />
          <text x={540} y={600} textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize={520} fill={ink} style={{fontStretch: "70%"} as React.CSSProperties}>1</text>
          {[0, 1].map((i) => <line key={i} x1={355} x2={735} y1={790 + i * 44} y2={790 + i * 44} stroke="#CFC5AF" strokeWidth={8} strokeLinecap="round" />)}
        </g>
        {/* crumbs */}
        <rect x={850} y={410} width={22} height={18} rx={4} fill={paper} transform="rotate(20 841 309)" />
        <rect x={888} y={455} width={14} height={12} rx={3} fill={paper} transform="rotate(-15 877 351)" />
      </g>
    </svg>
  </AbsoluteFill>
);
export const OnePageBytesIconAmber: React.FC = () => <OnePageBytesIcon bg="#F5B841" accent="#1E1E22" />;


// ---------- One Page Bytes YouTube banner (2560x1440; everything key inside the 1546x423 safe area) ----------
const MiniHL: React.FC<{C: React.FC; label: string}> = ({C, label}) => {
  const d = 112, sc = d / 1080;
  return (
    <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 10}}>
      <div style={{width: d, height: d, borderRadius: "50%", overflow: "hidden", position: "relative", boxShadow: "0 10px 30px rgba(0,0,0,.45)", border: "3px solid rgba(244,238,226,.18)"}}>
        <div style={{position: "absolute", left: 0, top: -420 * sc, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: "0 0"}}><C /></div>
      </div>
      <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 18, letterSpacing: "0.12em", color: "#B9AF9C"}}>{label}</div>
    </div>
  );
};
export const OnePageBytesBanner: React.FC = () => (
  <AbsoluteFill style={{background: "radial-gradient(1400px 900px at 50% 50%, #2A2520, #14110E 70%)"}}>
    {/* faint ruled-paper lines across the full banner (visible on TV, harmless on phone) */}
    <AbsoluteFill style={{backgroundImage: "linear-gradient(rgba(243,233,210,.035) 3px, transparent 3px)", backgroundSize: "100% 72px"}} />
    {/* safe area 1546x423 centred */}
    <div style={{position: "absolute", left: (2560 - 1546) / 2, top: (1440 - 423) / 2, width: 1546, height: 423, display: "flex", alignItems: "center", justifyContent: "center", gap: 46}}>
      <div style={{width: 330, height: 330, flexShrink: 0, position: "relative", overflow: "hidden", borderRadius: 40}}>
        <div style={{position: "absolute", left: 0, top: 0, width: 1080, height: 1080, transform: `scale(${330 / 1080})`, transformOrigin: "0 0"}}><OnePageBytesIcon bg="transparent" /></div>
      </div>
      <div>
        <div style={{fontFamily: "'Archivo Variable', sans-serif", fontWeight: 900, fontStretch: "72%", fontSize: 118, lineHeight: 0.95, color: "#F4EEE2", whiteSpace: "nowrap"}}>
          ONE PAGE <span style={{color: "#F5B841"}}>BYTES</span>
        </div>
        <div style={{fontFamily: "'Archivo Variable', sans-serif", fontWeight: 700, fontSize: 40, color: "#CFC5AF", marginTop: 10}}>One book. One idea. One minute.</div>
        <div style={{display: "flex", gap: 26, marginTop: 24}}>
          <MiniHL C={HlHabits} label="HABITS" />
          <MiniHL C={HlMoney} label="MONEY" />
          <MiniHL C={HlIkigai} label="IKIGAI" />
          <MiniHL C={HlMind} label="MIND" />
          <MiniHL C={HlRichDad} label="RICH DAD" />
        </div>
      </div>
    </div>
    <div style={{position: "absolute", left: 0, right: 0, top: (1440 - 423) / 2 + 423 + 40, textAlign: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 28, letterSpacing: "0.2em", color: "#8E8372"}}>NEW EPISODES DAILY · HINGLISH BOOK EXPLAINERS</div>
  </AbsoluteFill>
);

export const BOOK_HIGHLIGHTS = {Habits: HlHabits, Money: HlMoney, Ikigai: HlIkigai, Mind: HlMind, RichDad: HlRichDad};
