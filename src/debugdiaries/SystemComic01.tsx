// SYSTEM UNLOCKED EP01 "Idempotency" — comic-book cartoon edition (same voice/timing as System01.tsx).
// Built from the comic kit (comic.tsx): panels, bubbles, SFX bursts, Dude (user), Servo (server with a face),
// Envelope (a request; its stamp = the idempotency key), Ticket (bank-counter token), Ledger (seen keys), Receipt.
// Story, amounts and keys are illustrative.
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";
import {TransitionSeries, linearTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {clockWipe} from "@remotion/transitions/clock-wipe";
import {wipe} from "@remotion/transitions/wipe";
import {flip} from "@remotion/transitions/flip";
import {clamp} from "./cine";
import {K, TITLE, HAND, MONOC, Paper, Rays, Panel, Caption, Bubble, Burst, Pow, Dude, Servo, Envelope, PhoneToon, Ledger, Ticket, Receipt, InkArrow, along, Speed, ComicHud, inked} from "./comic";

const T = (s: number) => Math.round(s * 30);
const STARTS = [0, 5.234, 11.142, 19.156, 26.53, 43.94, 55.426, 61.404];
const CUTS = STARTS.map((s, i) => (i ? T(s - 0.04) : 0));
export const SYSC01_TOTAL = T(66.35) + 36;
const TR = 14;
const KEY = "pay_7f3a9c";
const io = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const Hand: React.FC<{x: number; y: number; w?: number; size?: number; color?: string; at: number; f: number; children: React.ReactNode; align?: "left" | "center"}> = ({x, y, w = 900, size = 40, color = K.ink, at, f, children, align = "left"}) =>
  f > at ? <div style={{position: "absolute", left: x, top: y, width: w, textAlign: align, fontFamily: HAND, fontWeight: 700, fontSize: size, lineHeight: 1.1, color, opacity: io(f, at, at + 8), transform: `translateY(${(1 - io(f, at, at + 8)) * 20}px)`}}>{children}</div> : null;

const Checkout: React.FC<{busy: boolean; pressed: boolean; f: number}> = ({busy, pressed, f}) => (
  <div style={{padding: "26px 22px", height: "100%", boxSizing: "border-box", position: "relative"}}>
    <div style={{fontFamily: TITLE, fontSize: 30, letterSpacing: "0.1em", color: "#888"}}>CHECKOUT</div>
    <div style={{fontSize: 90, textAlign: "center", marginTop: 6}}>👟</div>
    <div style={{fontFamily: HAND, fontWeight: 700, fontSize: 36, textAlign: "center"}}>Running Shoes</div>
    <div style={{fontFamily: MONOC, fontWeight: 800, fontSize: 40, textAlign: "center", marginTop: 6}}>₹499</div>
    <div style={{position: "absolute", left: 22, right: 22, bottom: 26, height: 96, borderRadius: 22, background: busy ? K.grey : K.mint, ...inked(5), display: "grid", placeItems: "center", fontFamily: TITLE, fontSize: 46, letterSpacing: "0.05em", transform: `translateY(${pressed ? 6 : 0}px)`, boxShadow: pressed ? "none" : `0 6px 0 ${K.ink}`}}>
      {busy ? <span style={{display: "inline-block", transform: `rotate(${(f * 14) % 360}deg)`}}>⏳</span> : "PAY ₹499"}
    </div>
  </div>
);

// ================= 1 · incident =================
const Incident: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const taps = [L(0.9), L(2.6), L(2.95)];
  const pressed = taps.some((t) => f >= t && f < t + 5);
  return (
    <AbsoluteFill>
      <Paper tint={K.sky} />
      <Caption x={60} y={236} at={0}>CH.1 · THE INCIDENT</Caption>
      <Panel x={50} y={320} w={980} h={640} at={1} bg="#DDF1FF" dots={K.blue} from="left">
        <Dude x={40} y={230} mood={f < L(1.45) ? "happy" : "worry"} arm="phone" shirt={K.blue} />
        <PhoneToon x={500} y={36} w={380} h={560} rot={4}><Checkout busy={f > taps[0] + 5} pressed={pressed} f={f} /></PhoneToon>
      </Panel>
      <Bubble x={70} y={346} w={420} h={130} at={L(1.45)} tail={[230, 560]} size={42}>Network slow hai…</Bubble>
      <Burst x={905} y={880} r={78} at={taps[0]} text="TAP!" fill={K.yel} size={64} seed="t1" />
      <Burst x={890} y={600} r={100} at={taps[1]} text="TAP! TAP!" fill={K.orange} size={52} seed="t2" rot={6} />
      <Panel x={50} y={1000} w={980} h={610} at={L(3.7)} bg="#FFE1E6" dots={K.red} from="right">
        {f > L(3.86) ? <Receipt x={60} y={60} title="BANK · DEBITED" amount="₹499" rot={-5} /> : null}
        {f > L(4.0) ? <Receipt x={110} y={290} title="BANK · DEBITED" amount="₹499" rot={4} /> : null}
        <Dude x={600} y={210} mood={f > L(3.9) ? "shock" : "worry"} shirt={K.blue} />
      </Panel>
      <Speed x={520} y={1250} at={L(3.9)} />
      <Burst x={560} y={1250} r={150} at={L(3.95)} text="KA-CHING ×2!" fill={K.red} size={66} seed="kc" rot={-6} />
    </AbsoluteFill>
  );
};

// ================= 2 · why =================
const Why: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const a = io(f, L(5.9), L(6.7)), b = io(f, L(6.4), L(7.2));
  const greedy = f > L(9.27);
  return (
    <AbsoluteFill>
      <Paper tint={K.yel} />
      <Caption x={60} y={236} at={0}>CH.2 · WHY?</Caption>
      <Panel x={50} y={320} w={980} h={1290} at={1} bg="#FFFBEA" dots={K.orange}>
        <Servo x={340} y={430} scale={1.15} mood={greedy ? "smug" : "confused"} />
        {["?", "?", "?"].map((q, i) => f > L(6.0) + i * 6 && !greedy ? (
          <div key={i} style={{position: "absolute", left: 300 + i * 160, top: 330 - Math.sin((f + i * 20) / 10) * 14, fontFamily: TITLE, fontSize: 90, color: K.purple, WebkitTextStroke: `4px ${K.ink}`, paintOrder: "stroke fill"}}>{q}</div>
        ) : null)}
        <Envelope x={-260 + a * 320} y={900 - a * 120} text="POST /pay ₹499" rot={-8 + a * 4} />
        <Envelope x={1000 - b * 330} y={900 - b * 120} text="POST /pay ₹499" rot={8 - b * 4} />
        {f > L(7.0) ? <div style={{position: "absolute", left: 110, top: 728, fontFamily: TITLE, fontSize: 34, opacity: io(f, L(7), L(7.3))}}>TAP 1</div> : null}
        {f > L(7.4) ? <div style={{position: "absolute", left: 770, top: 728, fontFamily: TITLE, fontSize: 34, opacity: io(f, L(7.4), L(7.7))}}>TAP 2</div> : null}
        {f > L(8.0) ? <div style={{position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 36, opacity: io(f, L(8), L(8.4))}}>same user · same amount · koi pehchaan nahi</div> : null}
      </Panel>
      <Bubble x={300} y={380} w={640} h={140} at={L(6.1)} tail={[560, 700]} size={46}>{greedy ? "Ek aur naya order!! 🤑" : "Hmm… naya order?"}</Bubble>
      {f > L(9.27) ? (
        <div style={{position: "absolute", left: 0, right: 0, top: 1420, display: "grid", placeItems: "center"}}>
          <Pow at={L(9.3)} size={104} color={K.red}>2 ALAG REQUESTS!</Pow>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ================= 3 · how (3-panel strip) =================
const How: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const go1 = io(f, L(11.2), L(12.25));
  const back = io(f, L(13.3), L(14.25));
  const go3 = io(f, L(17.85), L(18.6));
  const lane = (p: number, y: number, rev = false) => along(rev ? [600, y] : [170, y], rev ? [170, y] : [600, y], -60, p);
  const P = (x: number) => x; // panel-local helper for readability
  return (
    <AbsoluteFill>
      <Paper tint={K.pink} />
      <Caption x={60} y={236} at={0}>CH.3 · HOW?</Caption>
      {/* panel 1: request goes, server charges */}
      <Panel x={50} y={320} w={980} h={400} at={1} bg="#E8FFF1" dots={K.mint} from="left">
        <div style={{position: "absolute", left: 14, top: 10, fontFamily: TITLE, fontSize: 40}}>1.</div>
        <PhoneToon x={40} y={60} w={150} h={290} rot={-4}><div style={{display: "grid", placeItems: "center", height: "100%", fontFamily: TITLE, fontSize: 40}}>APP</div></PhoneToon>
        <Servo x={P(690)} y={-30} scale={0.85} mood={f > L(12.4) ? "happy" : "alert"} />
        {go1 > 0 && go1 < 1 ? <Envelope x={lane(go1, 120)[0]} y={lane(go1, 120)[1]} scale={0.75} text="POST /pay" /> : null}
        {f > L(12.4) ? <Receipt x={P(390)} y={150} title="PAID ✓" amount="₹499" rot={-6} color="#C9F7D9" /> : null}
      </Panel>
      {/* panel 2: the reply is lost */}
      <Panel x={50} y={750} w={980} h={400} at={L(13.2)} bg="#FFF4D0" dots={K.orange} from="right">
        <div style={{position: "absolute", left: 14, top: 10, fontFamily: TITLE, fontSize: 40}}>2.</div>
        <PhoneToon x={40} y={60} w={150} h={290} rot={-4}><div style={{display: "grid", placeItems: "center", height: "100%", fontFamily: TITLE, fontSize: 40}}>APP</div></PhoneToon>
        <Servo x={690} y={-30} scale={0.85} mood="happy" />
        {back > 0 && f < L(14.25) ? <Envelope x={lane(back * 0.55, 120, true)[0]} y={lane(back * 0.55, 120, true)[1]} scale={0.75} text="200 OK ✓" color="#C9F7D9" /> : null}
        {f > L(14.25) ? <div style={{position: "absolute", left: 330, top: 120, fontSize: 90, opacity: 1 - io(f, L(14.4), L(15.2)), transform: `translateY(${io(f, L(14.3), L(15.2)) * 120}px) rotate(${io(f, L(14.3), L(15.2)) * 80}deg)`}}>✉️</div> : null}
      </Panel>
      <Burst x={500} y={930} r={120} at={L(14.25)} text="ZAP! TIMEOUT" fill={K.purple} size={54} seed="zap" rot={-4} />
      {/* panel 3: app retries, charged again */}
      <Panel x={50} y={1180} w={980} h={420} at={L(15.2)} bg="#FFE1E6" dots={K.red} from="left">
        <div style={{position: "absolute", left: 14, top: 10, fontFamily: TITLE, fontSize: 40}}>3.</div>
        <Dude x={10} y={60} scale={0.9} mood="worry" shirt={K.blue} />
        <Servo x={690} y={-10} scale={0.85} mood={f > L(18.5) ? "smug" : "happy"} />
        {go3 > 0 && go3 < 1 ? <Envelope x={along([260, 140], [600, 140], -60, go3)[0]} y={along([260, 140], [600, 140], -60, go3)[1]} scale={0.75} text="POST /pay (retry)" color="#FFD9D4" /> : null}
        {f > L(18.5) ? <Receipt x={390} y={170} title="PAID AGAIN" amount="₹499" rot={5} color="#FFD9D4" stamp="×2" /> : null}
      </Panel>
      <Bubble x={300} y={1200} w={330} h={110} at={L(16.0)} tail={[230, 1340]} size={40}>Fail hua?? 😰</Bubble>
    </AbsoluteFill>
  );
};

// ================= 4 · when =================
const Snail: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={260} height={170} viewBox="0 0 260 170" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
    <path d="M20 150 Q20 120 60 120 L230 120 Q250 120 250 140 L250 150 Z" fill="#B8E08A" stroke={K.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M225 122 L232 70 M240 122 L256 74" stroke={K.ink} strokeWidth={6} strokeLinecap="round" />
    <circle cx={232} cy={66} r={9} fill={K.ink} /><circle cx={257} cy={70} r={9} fill={K.ink} />
    <circle cx={120} cy={88} r={70} fill={K.orange} stroke={K.ink} strokeWidth={7} />
    <path d="M120 88 m0 -40 a40 40 0 1 1 -1 0 m1 18 a22 22 0 1 0 1 0" fill="none" stroke={K.ink} strokeWidth={6} />
  </svg>
);
const When: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const crawl = interpolate(f, [L(20.1), L(26.4)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Paper tint={K.orange} />
      <Rays color={K.yel} y="78%" op={f > L(25.8) ? 0.45 : 0} />
      <Caption x={60} y={236} at={0}>CH.4 · YE KAB HOTA HAI?</Caption>
      <Panel x={50} y={320} w={980} h={390} at={L(20.15)} bg="#E9F7D9" dots={K.mint} from="left">
        <div style={{position: "absolute", left: 30, top: 20, fontFamily: TITLE, fontSize: 64}}>SLOW NETWORK</div>
        <div style={{position: "absolute", left: 30, top: 96, fontFamily: HAND, fontWeight: 700, fontSize: 34}}>response late… user ghabraaya</div>
        <Snail x={60 + crawl * 380} y={190} />
        <Envelope x={130 + crawl * 380} y={140} scale={0.55} text="200 OK" />
      </Panel>
      <Panel x={50} y={740} w={470} h={430} at={L(21.65)} bg="#FFF1C9" dots={K.orange} from="up" rot={-1.5}>
        <div style={{position: "absolute", left: 24, top: 16, fontFamily: TITLE, fontSize: 56}}>DOUBLE TAP</div>
        <PhoneToon x={150} y={110} w={170} h={290}><div style={{display: "grid", placeItems: "center", height: "100%", fontSize: 70}}>👆</div></PhoneToon>
      </Panel>
      <Burst x={330} y={1060} r={90} at={L(22.0)} text="TAP TAP!" fill={K.yel} size={46} seed="dt" />
      <Panel x={560} y={740} w={470} h={430} at={L(23.95)} bg="#EAE3FF" dots={K.purple} from="up" rot={1.5}>
        <div style={{position: "absolute", left: 24, top: 16, fontFamily: TITLE, fontSize: 56}}>AUTO RETRY</div>
        <div style={{position: "absolute", left: 140, top: 120, fontSize: 170, transform: `rotate(${f * 4}deg)`}}>🔁</div>
        <div style={{position: "absolute", left: 24, bottom: 18, fontFamily: HAND, fontWeight: 700, fontSize: 30}}>app / SDK khud bhejta hai</div>
      </Panel>
      {f > L(25.05) ? <div style={{position: "absolute", left: 120, top: 1300, fontFamily: HAND, fontWeight: 700, fontSize: 56, opacity: io(f, L(25.1), L(25.4))}}>matlab…</div> : null}
      {f > L(25.8) ? <div style={{position: "absolute", left: 0, right: 0, top: 1330, display: "grid", placeItems: "center"}}><Pow at={L(25.84)} size={210} color={K.red}>ROZ!</Pow></div> : null}
    </AbsoluteFill>
  );
};

// ================= 5 · the system =================
const System: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const phaseB = io(f, L(34.3), L(34.9));
  const tk = io(f, L(28.5), L(29.1));
  return (
    <AbsoluteFill>
      <Paper tint={K.mint} />
      <Caption x={60} y={236} at={0}>CH.5 · THE SYSTEM</Caption>
      <div style={{position: "absolute", left: 0, right: 0, top: 318, display: "grid", placeItems: "center"}}>
        <Pow at={L(26.6)} size={100} color={K.yel}>IDEMPOTENCY KEY!</Pow>
      </div>
      {/* phase A: the token and the stamped envelopes */}
      <div style={{position: "absolute", inset: 0, transform: `translateX(${-phaseB * 1100}px)`, opacity: 1 - phaseB}}>
        <div style={{position: "absolute", inset: 0, transform: `translateX(${(1 - tk) * 900}px)`}}>
          <Ticket x={200} y={490} num={f > L(31.06) ? "042" : "—"} code={KEY.slice(0, Math.floor(interpolate(f, [L(29.1), L(30.4)], [0, KEY.length], clamp)))} w={700} />
        </div>
        <Hand x={60} y={710} w={960} align="center" at={L(28.6)} f={f} size={40}>App har payment ke liye ek unique key banati hai</Hand>
        <Hand x={60} y={770} w={960} align="center" at={L(31.1)} f={f} size={44} color={K.red}>= bank counter ka token 🎟️</Hand>
        {[0, 1, 2].map((i) => {
          const at = L(32.9) + i * 9;
          const p = io(f, at, at + 10);
          return f > at ? <Envelope key={i} x={90 + i * 320} y={960 + (1 - p) * 300 + (i % 2) * 40} rot={-6 + i * 6} text={`retry #${i + 1}`} stamp={KEY} /> : null;
        })}
        <Hand x={60} y={1250} w={960} align="center" at={L(33.4)} f={f} size={46}>har retry pe <span style={{background: K.yel, padding: "0 10px"}}>SAME key</span> 🔑</Hand>
      </div>
      {/* phase B: server checks its ledger first */}
      {f > L(34.3) ? (
        <div style={{position: "absolute", inset: 0, transform: `translateX(${(1 - phaseB) * 1100}px)`}}>
          <Servo x={60} y={580} mood={f > L(40.44) ? "smug" : f > L(37.56) ? "happy" : "alert"} />
          <Ledger x={560} y={600} w={470} rows={[{text: "pay_1a2b3c  ✓", at: L(34.4)}, {text: "pay_9z8y7x  ✓", at: L(34.5)}, {text: `${KEY}  ✓ ₹499`, at: L(39.05), hl: L(40.44)}]} />
          <Panel x={50} y={1080} w={470} h={520} at={L(37.56)} bg="#DFF8E8" dots={K.mint} from="up" rot={-1}>
            <div style={{position: "absolute", left: 24, top: 14}}><Pow at={L(37.6)} size={80} color={K.mint}>NAHI?</Pow></div>
            <Hand x={24} y={130} w={420} at={L(38.14)} f={f} size={40}>1. payment karo 💸</Hand>
            <Hand x={24} y={196} w={420} at={L(39.05)} f={f} size={40}>2. result likh lo ✍️</Hand>
            {f > L(39.3) ? <Receipt x={110} y={280} title="PAID ✓" amount="₹499" rot={-4} color="#C9F7D9" /> : null}
          </Panel>
          <Panel x={560} y={1080} w={470} h={520} at={L(40.44)} bg="#FFF3C4" dots={K.orange} from="up" rot={1}>
            <div style={{position: "absolute", left: 24, top: 14}}><Pow at={L(40.5)} size={80} color={K.yel}>HAAN?</Pow></div>
            <Hand x={24} y={130} w={420} at={L(40.89)} f={f} size={40}>charge ❌ nahi!</Hand>
            <Hand x={24} y={196} w={420} at={L(42.4)} f={f} size={40}>purani receipt ↩️</Hand>
            {f > L(42.5) ? <Receipt x={110} y={280} title="SAME RECEIPT" amount="₹499" rot={4} stamp="COPY" /> : null}
          </Panel>
        </div>
      ) : null}
      <Bubble x={330} y={444} w={640} h={130} at={L(36.3)} tail={[250, 680]} size={44}>Ye key pehle aayi hai? 🧐</Bubble>
    </AbsoluteFill>
  );
};

// ================= 6 · take care =================
const Rule: React.FC<{n: number; y: number; at: number; bg: string; dots: string; title: string; good: string; bad: string; icon: React.ReactNode; f: number}> = ({n, y, at, bg, dots, title, good, bad, icon, f}) => (
  <Panel x={50} y={y} w={980} h={400} at={at} bg={bg} dots={dots} from={n % 2 ? "left" : "right"} rot={n % 2 ? -0.8 : 0.8}>
    <div style={{position: "absolute", left: 26, top: 18}}><Pow at={at + 2} size={92} color={K.yel}>#{n}</Pow></div>
    <div style={{position: "absolute", left: 150, top: 28, fontFamily: TITLE, fontSize: 60, letterSpacing: "0.02em"}}>{title}</div>
    <div style={{position: "absolute", left: 30, top: 150, width: 600, fontFamily: HAND, fontWeight: 700, fontSize: 38, color: "#11804A"}}>✅ {good}</div>
    {f > at + 20 ? <div style={{position: "absolute", left: 30, top: 250, width: 600, fontFamily: HAND, fontWeight: 700, fontSize: 38, color: K.red, opacity: io(f, at + 20, at + 30)}}>❌ {bad}</div> : null}
    <div style={{position: "absolute", left: 650, top: 110, width: 300, height: 260}}>{icon}</div>
  </Panel>
);
const Care: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  const jam = Math.sin(f / 3) * 6;
  return (
    <AbsoluteFill>
      <Paper tint={K.red} />
      <Caption x={60} y={236} at={0} bg={K.coral}>CH.6 · 3 BAATEIN DHYAN RAKHO!</Caption>
      <Rule n={1} y={320} at={L(45.16)} bg="#E6F3FF" dots={K.blue} f={f} title="KEY PER ATTEMPT" good="har payment ki nayi key" bad="user_id ko key banana"
        icon={<><Envelope x={0} y={20} scale={0.6} text="₹499" stamp="pay_7f3a" /><Envelope x={60} y={130} scale={0.6} text="₹120" stamp="pay_b21c" stampColor={K.sky} /></>} />
      <Rule n={2} y={750} at={L(47.95)} bg="#FFF0D6" dots={K.orange} f={f} title="CHECK + SAVE = ATOMIC" good="unique constraint / lock" bad="warna 2 requests ghus jaayengi"
        icon={<><div style={{position: "absolute", left: 120, top: 10, width: 120, height: 220, background: "#A0703F", ...inked(6), borderRadius: 8}}><div style={{position: "absolute", right: 14, top: 100, width: 16, height: 16, borderRadius: 8, background: K.yel, ...inked(3)}} /></div>
          <Envelope x={-40} y={40 + jam} scale={0.5} text="A" stamp="same" /><Envelope x={-30} y={120 - jam} scale={0.5} text="B" stamp="same" /><div style={{position: "absolute", left: 160, top: -40, fontSize: 70}}>🔒</div></>} />
      <Rule n={3} y={1180} at={L(52.8)} bg="#EFE6FF" dots={K.purple} f={f} title="KEYS KO EXPIRY DO" good="TTL rakho, e.g. 24h" bad="hamesha ke liye store"
        icon={<><div style={{position: "absolute", left: 40, top: 0, fontSize: 150, transform: `rotate(${Math.floor(f / 30) % 2 ? 180 : 0}deg)`}}>⏳</div><div style={{position: "absolute", left: 160, top: 150, background: K.yel, ...inked(5), boxShadow: `5px 5px 0 ${K.ink}`, fontFamily: TITLE, fontSize: 50, padding: "0 14px"}}>24H</div></>} />
    </AbsoluteFill>
  );
};

// ================= 7 · recap =================
const Recap: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  return (
    <AbsoluteFill>
      <Paper tint={K.yel} />
      <Rays color={K.yel} y="58%" op={0.4} />
      <div style={{position: "absolute", left: 0, right: 0, top: 290, display: "grid", placeItems: "center"}}>
        <Pow at={L(55.45)} size={130} color={K.mint}>1 KEY = 1 KAAM!</Pow>
      </div>
      <Servo x={390} y={760} scale={1.1} mood={f > L(57.81) ? "happy" : "alert"} />
      {[0, 1, 2].map((i) => {
        const p = io(f, L(56.72) + i * 8, L(56.72) + i * 8 + 18);
        if (p <= 0 || p >= 1) return null;
        const [x, y] = along([[-240, 520], [-240, 820], [1100, 650]][i] as [number, number], [420, 860], -80, p);
        return <Envelope key={i} x={x} y={y} scale={0.8} rot={(i - 1) * 10} text={`retry #${i + 1}`} stamp={KEY} />;
      })}
      {f > L(57.81) ? <Receipt x={660} y={720} title="PAID ONCE" amount="₹499" rot={8} color="#C9F7D9" stamp="1×" /> : null}
      <Burst x={260} y={760} r={110} at={L(57.85)} text="KA-CHING!" fill={K.mint} size={52} seed="once" rot={-10} />
      <Hand x={60} y={1260} w={960} align="center" at={L(56.72)} f={f} size={50}>kitni bhi baar bhejo → <span style={{background: K.yel, padding: "0 10px"}}>₹499 ek hi baar</span></Hand>
      <Caption x={110} y={1420} at={L(59.35)} size={50} rot={-1}>TOH AISE KAAM KARTA HAI YE SYSTEM!</Caption>
    </AbsoluteFill>
  );
};

// ================= 8 · you just learned =================
const Learned: React.FC<{off: number}> = ({off}) => {
  const f = useCurrentFrame();
  const L = (x: number) => T(x) - off;
  return (
    <AbsoluteFill>
      <Paper tint={K.red} />
      <Rays color={K.orange} y="40%" op={0.35} speed={0.4} />
      <Caption x={190} y={300} at={L(61.45)} size={58} rot={-2}>AAPNE ABHI SEEKHA…</Caption>
      <Burst x={540} y={760} r={290} at={L(62.69)} text="IDEMPOTENCY!" fill={K.yel} size={116} seed="end" rot={-5} />
      <Hand x={60} y={1080} w={960} align="center" at={L(63.3)} f={f} size={42}>same request × N → result ek hi baar</Hand>
      {f > L(63.6) ? (
        <div style={{position: "absolute", left: 0, right: 0, top: 1160, display: "grid", placeItems: "center"}}>
          <div style={{padding: "8px 26px 2px", border: `7px solid ${K.mint}`, color: "#11804A", fontFamily: TITLE, fontSize: 56, transform: `rotate(-6deg) scale(${1 + (1 - io(f, L(63.6), L(63.9))) * 0.8})`, background: "#ffffffcc", letterSpacing: "0.05em"}}>✓ SYSTEM UNLOCKED #01</div>
        </div>
      ) : null}
      <Dude x={20} y={1260} scale={0.85} mood="happy" arm="up" shirt={K.blue} />
      <Servo x={760} y={1220} scale={0.8} mood="smug" />
      <Caption x={330} y={1440} at={L(65.5)} size={40} rot={2} bg="#FFFFFF">FOLLOW @debugdiaries.io</Caption>
      {f > L(65.6) ? <div style={{position: "absolute", left: 330, top: 1530, fontFamily: HAND, fontWeight: 700, fontSize: 26, color: "#6B5F50"}}>story, amounts & keys: illustrative</div> : null}
    </AbsoluteFill>
  );
};

// bottom strip: comic chapter tabs
const STEPS = ["INCIDENT", "WHY", "HOW", "WHEN", "SYSTEM", "CARE", "RECAP"];
const Tabs: React.FC = () => {
  const f = useCurrentFrame();
  const cur = CUTS.filter((c) => f >= c + 6).length - 1;
  return (
    <div style={{position: "absolute", left: 40, right: 40, top: 1680, display: "flex", gap: 8, zIndex: 10}}>
      {STEPS.map((s, i) => {
        const on = i === cur, past = i < cur;
        return (
          <div key={s} style={{flex: 1, textAlign: "center", padding: "10px 0 4px", background: on ? K.yel : past ? "#FFFFFF" : "#EDE3CC", ...inked(4), boxShadow: on ? `5px 5px 0 ${K.ink}` : "none", transform: on ? "translateY(-8px) rotate(-2deg)" : "none", fontFamily: TITLE, fontSize: 28, letterSpacing: "0.04em", color: past || on ? K.ink : "#9B8F7A"}}>
            {past ? "✓ " : ""}{s}
          </div>
        );
      })}
    </div>
  );
};

const COMPS: React.FC<{off: number}>[] = [Incident, Why, How, When, System, Care, Recap, Learned];

export const SystemUnlocked01Comic: React.FC = () => {
  const f = useCurrentFrame();
  const durs = COMPS.map((_, i) => (i + 1 < CUTS.length ? CUTS[i + 1] - CUTS[i] + TR : SYSC01_TOTAL - CUTS[i]));
  const pres = [slide({direction: "from-right"}), wipe({direction: "from-left"}), flip({direction: "from-right"}), slide({direction: "from-bottom"}), clockWipe({width: 1080, height: 1920}), wipe({direction: "from-top"}), slide({direction: "from-left"})];
  const page = CUTS.filter((c) => f >= c).length;
  return (
    <AbsoluteFill style={{background: K.paper, color: K.ink}}>
      <TransitionSeries>
        {COMPS.map((Comp, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={durs[i]}>
              <Comp off={CUTS[i]} />
            </TransitionSeries.Sequence>
            {i + 1 < COMPS.length ? <TransitionSeries.Transition presentation={pres[i] as never} timing={linearTiming({durationInFrames: TR, easing: Easing.inOut(Easing.cubic)})} /> : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Tabs />
      <AbsoluteFill style={{zIndex: 20}}><ComicHud series="SYSTEM UNLOCKED" ep="01" total={SYSC01_TOTAL} page={page} pages={8} /></AbsoluteFill>
    </AbsoluteFill>
  );
};
