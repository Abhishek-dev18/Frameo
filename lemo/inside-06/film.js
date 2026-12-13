// Debug Diaries · Sunday Inside EP 06 — "Pay → an OTP in seconds: where do those six digits travel from?" (OTP SMS, Scale Zoom Explainer, 1080×1920).
// Route: India (the bank's data centre far away, you in your city; a magnifier on the bank server making a random 6-digit code)
// → your city (the DLT check on business-SMS routes: registered passes, unregistered is rejected; the operator's SMSC stores,
// finds your phone, forwards, retries when the phone is off) → your neighbourhood (your tower, radio, mobile data off)
// → your phone (one SMS = 140 bytes ≈ 160 characters) → the message's last line (SMS Retriever's 11-character app hash → auto-fill)
// → pull back through every ring to India (server · DLT · SMSC · tower · phone).
// Sources: TRAI press release 92/2024 (11 Dec 2024: SMS sent through unregistered paths is rejected; ~1.13 lakh principal
// entities onboarded; paths declared on blockchain-based DLT); TRAI TCCCPR 2018 (DLT registration for commercial SMS);
// 3GPP TS 23.040 / GSM 03.40 (SMS user data up to 140 octets = 160 7-bit characters; the service centre stores and forwards);
// Google Developers "Verify an SMS" for the SMS Retriever API (message ≤ 140 bytes, contains the one-time code and an
// 11-character hash string that identifies the app; no SMS permission needed). 6 digits → 10^6 codes is arithmetic.
// SIMPLIFIED on screen: map, buildings, tower and the DLT gate are illustrative (the DLT check happens in operators' systems);
// the code 482917 and the hash Kq3+Xb9Rt2w are made up; tower lookup and radio are simplified; field-of-view values approximate.
// Guide: Kanchu (lemo/inside-kit/guide.js). Engine pieces from Lemo-Opuscar flat-space-explainer.
const S0 = [W / 2, H / 2];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eo = x => 1 - Math.pow(1 - clamp(x), 3);
const spr = x => { x = clamp(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
// ───────── timing (from vo/dur.json: v1 7.25 · v2 12.54 · v3 14.57 · v4 13.86 · v5 11.27 · v6 10.53 · v7 15.65 · v8 10.36)
const VO = [['v1', 1.0], ['v2', 8.9], ['v3', 24.0], ['v4', 39.1], ['v5', 55.5], ['v6', 69.3], ['v7', 82.4], ['v8', 99.5]];
const V = Object.fromEntries(VO);
const DIVES = [[21.9, 23.5], [53.4, 55.0], [67.2, 68.8], [80.3, 81.9]], BACK = [98.5, 101.0], FILM = 112.2, NL = 4;
function depth(t) {
  if (t >= BACK[0]) return NL * (1 - eio(seg(t, BACK[0], BACK[1])));
  let d = 0; for (const [a, b] of DIVES) d += eio(seg(t, a, b)); return d;
}
// ───────── next-stop rings (in each level's own frame)
const DC = [400, 930], YOU = [730, 760], IN = [650, 1235];
const GATE = [330, 640], SMSC = [740, 900], HOME = [420, 1250];
const TOWER = [660, 760], HM2 = [470, 1080];
const RINGS = [
  { x: YOU[0], y: YOU[1], r: 62, tag: 'NEXT STOP', label: 'Your city', lx: 640, ly: 560, t: V.v2 + 12.0 },
  { x: HOME[0], y: HOME[1], r: 70, tag: 'NEXT STOP', label: 'Your area', lx: 560, ly: 1410, t: V.v4 + 12.9 },
  { x: HM2[0], y: HM2[1], r: 52, tag: 'NEXT STOP', label: 'Your phone', lx: 560, ly: 1420, t: V.v5 + 9.3 },
  { x: 500, y: 868, r: 96, tag: 'NEXT STOP', label: 'The last line', lx: 560, ly: 1450, t: V.v6 + 8.9 },
];
const FOV = [3000000, 20000, 600, 0.2, 0.05];   // metres across the frame (approximate)
const REACH = 1102;
function envelope(p, x, y, s, base = C.sun, sh = C.sunD) {
  const G2 = g(p, { transform: `translate(${r1(x)},${r1(y)}) scale(${s.toFixed(3)})` });
  shaded(G2, 'rect', { x: -32, y: -22, width: 64, height: 44, rx: 7 }, base, sh, 3, 3);
  el('path', { d: 'M-26,-15 L0,4 L26,-15', fill: 'none', stroke: C.night, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, G2);
  return G2;
}
function cross(p, x, y, r, col) { el('path', { d: `M${x - r},${y - r}L${x + r},${y + r}M${x + r},${y - r}L${x - r},${y + r}`, stroke: col, 'stroke-width': 9, 'stroke-linecap': 'round' }, p); }
function tick(p, x, y, r, col) { el('path', { d: `M${x - r},${y}L${x - r * .3},${y + r * .7}L${x + r},${y - r * .6}`, fill: 'none', stroke: col, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p); }
function chip(p, x, y, w, tag, line, a) {   // a label wiping in left → right
  const G2 = g(p, { 'clip-path': clipOf('rect', { x: x - 10, y: y - 50, width: (w + 20) * a, height: 90 }) });
  el('rect', { x: x - 10, y: y - 46, width: w, height: 80, rx: 14, fill: C.night }, G2);
  text(G2, x + 6, y - 18, tag, { 'font-size': 18, 'font-weight': 600, fill: C.sun, 'letter-spacing': 3 });
  text(G2, x + 6, y + 18, line, { 'font-size': 32, 'font-weight': 600, fill: C.cream });
}
// ───────── level 0: India (~3,000 km): the bank's data centre, you, the route; a magnifier on the bank server
const INDIA = [[505, 420], [600, 455], [660, 540], [760, 585], [870, 600], [960, 590], [985, 665], [905, 700], [835, 730], [770, 800],
  [720, 900], [665, 1020], [615, 1150], [565, 1270], [520, 1190], [480, 1060], [445, 950], [400, 890], [320, 860], [290, 790], [360, 750], [415, 690], [440, 590], [470, 500]];
const ROUTE_MID = [560, 720];
const routeAt = s => { const u = 1 - s; return [u * u * DC[0] + 2 * u * s * ROUTE_MID[0] + s * s * YOU[0], u * u * DC[1] + 2 * u * s * ROUTE_MID[1] + s * s * YOU[1]]; };
const DIG = '482917';
function level0(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  stars(p, 6, 320, (x, y) => Math.hypot(x - 620, y - 840) < 470);
  halo(p, 630, 860, 480, 540);
  el('path', { d: blobPath(INDIA), fill: C.mintD }, p);
  const G0 = g(p, { 'clip-path': clipOf('path', { d: blobPath(INDIA) }) });
  el('path', { d: blobPath(INDIA.map(([x, y]) => [x - 14, y - 14])), fill: C.mint }, G0);
  // a few city lights
  [[520, 610], [600, 1080], [690, 640], [470, 760], [560, 900], [820, 690]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 7, fill: C.creamD }, p));
  // the route (dotted), revealed while "where did they come from?"
  const rv = eo(seg(t, V.v1 + 3.4, V.v1 + 4.6)), aft = t > BACK[1];
  if (rv > 0) for (let i = 0; i <= 24; i++) { const s = i / 24; if (s > rv) break; const [x, y] = routeAt(s);
    el('circle', { cx: r1(x), cy: r1(y), r: aft ? 6 : 4.5, fill: C.sun }, p); }
  // the bank's data centre
  const dc = spr(seg(t, V.v1 + 3.0, V.v1 + 3.5));
  if (dc > .01) { const G2 = g(p, { transform: `translate(${DC[0]},${DC[1]}) scale(${dc.toFixed(3)})` });
    halo(G2, 0, 0, 40, 58); shaded(G2, 'rect', { x: -30, y: -24, width: 60, height: 48, rx: 8 }, C.cream, C.creamD, 4, 4);
    for (let k = 0; k < 3; k++) el('rect', { x: -20, y: -16 + k * 13, width: 40, height: 7, rx: 3, fill: C.blueD }, G2);
    const w = eo(seg(t, V.v1 + 3.6, V.v1 + 4.2)) * (1 - seg(t, V.v2 + 0.2, V.v2 + 0.5));
    if (w > 0) chip(G2, -330, -10, 270, 'THE BANK', 'data centre', w); }
  // you
  halo(p, YOU[0], YOU[1], 20, 32); el('circle', { cx: YOU[0], cy: YOU[1], r: 13, fill: C.cream }, p); el('circle', { cx: YOU[0], cy: YOU[1], r: 7, fill: C.coral }, p);
  const yw = eo(seg(t, V.v1 + 0.8, V.v1 + 1.3)) * (1 - seg(t, V.v1 + 6.0, V.v1 + 6.3));
  if (yw > 0) chip(p, YOU[0] + 30, YOU[1] + 110, 200, 'YOU', 'your phone', yw);
  // the magnifier on the bank server: rolling digits, then a draining timer
  const op = spr(seg(t, V.v2 + 0.4, V.v2 + 0.95)) * (1 - eio(seg(t, V.v2 + 10.9, V.v2 + 11.3)));
  if (op > .01 && t < BACK[0]) {
    const R = 190 * op;
    el('path', { d: `M${DC[0]},${DC[1] + 30}L${r1(lerp(DC[0], IN[0] - 120, op))},${r1(lerp(DC[1] + 30, IN[1] - 140, op))}`, stroke: C.sun, 'stroke-width': 3, 'stroke-linecap': 'round' }, p);
    el('circle', { cx: IN[0], cy: IN[1], r: r1(R + 16), fill: C.night }, p);
    el('circle', { cx: IN[0], cy: IN[1], r: r1(R), fill: C.n2 }, p);
    const G2 = g(g(p, { 'clip-path': clipOf('circle', { cx: IN[0], cy: IN[1], r: r1(R) }) }), { transform: `translate(${IN[0]},${IN[1]}) scale(${op.toFixed(3)})` });
    shaded(G2, 'rect', { x: -170, y: -86, width: 340, height: 172, rx: 18 }, C.n3, '#262B6E', 6, 6);
    text(G2, -150, -52, 'BANK SERVER', { 'font-size': 17, 'font-weight': 600, fill: C.mist, 'letter-spacing': 3 });
    for (let i = 0; i < 6; i++) { const x = -147 + i * 50, set = t >= V.v2 + 3.0 + .22 * i;
      el('rect', { x, y: -32, width: 42, height: 66, rx: 9, fill: set ? C.cream : C.creamD }, G2);
      const dgt = set ? DIG[i] : String(Math.floor(t * 13 + i * 3) % 10);
      text(G2, x + 21, 18, dgt, { 'font-size': 46, 'font-weight': 700, fill: C.night, 'text-anchor': 'middle', 'data-noread': 1 }); }
    el('circle', { cx: -150, cy: 60, r: 6, fill: t > V.v2 + 3.0 + 1.4 ? C.mint : C.mist }, G2);
    text(G2, -136, 66, t > V.v2 + 9.4 ? 'remembered · expires soon' : 'random code', { 'font-size': 20, 'font-weight': 500, fill: C.mist });
    // timer ring around the magnifier
    const tm = 1 - .78 * seg(t, V.v2 + 9.4, V.v2 + 10.9), L = 2 * Math.PI * (R + 8);
    if (t > V.v2 + 9.2) el('circle', { cx: IN[0], cy: IN[1], r: r1(R + 8), fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-dasharray': `${r1(L * tm)} ${r1(L)}`, transform: `rotate(-90 ${IN[0]} ${IN[1]})`, 'stroke-linecap': 'round' }, p);
  }
  // after the pull-back: an envelope zips along the whole route again
  if (aft) { const s = seg(t, V.v8 + 0.2, V.v8 + 6.6); if (s > 0 && s < 1) { const [x, y] = routeAt(eio(s)); envelope(p, x, y - 34, .9); } }
}
// ───────── level 1: your city (~20 km): the DLT check on the incoming route, the operator's SMS centre, your home
function level1(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  const R = rng(61);
  for (let y = -600; y < 2500; y += 130) for (let x = -600; x < 1700; x += 130) { const k = R(); if (k < .14) continue;
    el('rect', { x: x + 16, y: y + 16, width: 98, height: 98, rx: 16, fill: k < .25 ? C.n3 : C.n2 }, p); }
  el('path', { d: 'M-600,380 C 100,300 500,470 1700,330 L1700,420 C 500,560 100,390 -600,470 Z', fill: C.blueD }, p);
  // the road in from the bank (off frame, top left) → the gate → the SMSC
  el('path', { d: `M-300,-260 L${GATE[0]},${GATE[1]} L${SMSC[0]},${SMSC[1]}`, fill: 'none', stroke: C.n3, 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  text(p, 70, 250, '← from the bank', { 'font-size': 26, 'font-weight': 500, fill: C.mist, transform: 'rotate(56 70 250)' });
  // the DLT gate: two posts and a bar that lifts for a registered route
  const lift = eio(seg(t, V.v3 + 6.0, V.v3 + 6.5)) * (1 - eio(seg(t, V.v3 + 8.6, V.v3 + 9.0)));
  halo(p, GATE[0], GATE[1], 90, 120);
  shaded(p, 'rect', { x: GATE[0] - 70, y: GATE[1] - 40, width: 26, height: 96, rx: 8 }, C.cream, C.creamD, 3, 3);
  shaded(p, 'rect', { x: GATE[0] + 44, y: GATE[1] - 40, width: 26, height: 96, rx: 8 }, C.cream, C.creamD, 3, 3);
  el('rect', { x: GATE[0] - 60, y: GATE[1] - 26, width: 124, height: 16, rx: 8, fill: C.sun, transform: `rotate(${r1(-70 * lift)} ${GATE[0] - 57} ${GATE[1] - 18})` }, p);
  el('rect', { x: GATE[0] - 44, y: GATE[1] + 66, width: 88, height: 40, rx: 10, fill: C.night }, p);
  text(p, GATE[0], GATE[1] + 96, 'DLT', { 'font-size': 28, 'font-weight': 700, fill: C.sun, 'text-anchor': 'middle' });
  // envelope A: registered route → waits → passes → into the SMSC
  const a1 = eio(seg(t, V.v3 + 0.5, V.v3 + 2.6)), a2 = eio(seg(t, V.v3 + 6.3, V.v3 + 8.4)), aIn = seg(t, V.v3 + 8.4, V.v3 + 8.8);
  if (a1 > 0 && aIn < 1) { let x, y; if (a2 <= 0) { x = lerp(-160, GATE[0] - 110, a1); y = lerp(-110, GATE[1] - 150, a1); } else { x = lerp(GATE[0] - 110, SMSC[0] - 30, a2); y = lerp(GATE[1] - 150, SMSC[1] - 60, a2); }
    envelope(p, x, y, 1.1 * (1 - aIn));
    if (t > V.v3 + 5.9 && a2 < 1) { const k = spr(seg(t, V.v3 + 5.9, V.v3 + 6.3)); tick(p, x + 52, y - 40, 16 * k, C.mint); } }
  // envelope B (coral): an unregistered route → rejected
  const b1 = eio(seg(t, V.v3 + 9.2, V.v3 + 11.0)), bb = eio(seg(t, V.v3 + 13.2, V.v3 + 14.2));
  if (b1 > 0 && bb < 1) { const x = lerp(-160, GATE[0] - 110, b1) - bb * 260, y = lerp(-110, GATE[1] - 150, b1) - bb * 300;
    envelope(p, x, y, 1.1 * (1 - bb * .6), C.coral, C.coralD);
    if (t > V.v3 + 13.0) cross(p, x + 50, y - 40, 15 * spr(seg(t, V.v3 + 13.0, V.v3 + 13.4)), C.coral); }
  // the SMSC building
  halo(p, SMSC[0], SMSC[1], 130, 165);
  shaded(p, 'rect', { x: SMSC[0] - 90, y: SMSC[1] - 110, width: 180, height: 210, rx: 16 }, C.cream, C.creamD, 6, 6);
  const st = spr(seg(t, V.v4 + 5.0, V.v4 + 5.5)), away = t > V.v4 + 9.5 && t < V.v4 + 12.3;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const hot = r === 1 && c === 1;
    el('rect', { x: SMSC[0] - 64 + c * 46, y: SMSC[1] - 88 + r * 44, width: 36, height: 30, rx: 5, fill: hot && st > .01 && !away ? C.sun : C.blueD }, p); }
  if (st > .01 && !away) el('path', { d: `M${SMSC[0] - 12},${SMSC[1] - 38}L${SMSC[0]},${SMSC[1] - 30}L${SMSC[0] + 12},${SMSC[1] - 38}`, fill: 'none', stroke: C.night, 'stroke-width': 3, 'stroke-linecap': 'round' }, p);
  el('rect', { x: SMSC[0] - 6, y: SMSC[1] - 150, width: 12, height: 42, fill: C.creamD }, p); el('circle', { cx: SMSC[0], cy: SMSC[1] - 154, r: 10, fill: C.coral }, p);
  // the short road to your home, the attempt, phone off, the retry
  el('path', { d: `M${SMSC[0]},${SMSC[1] + 100} L${SMSC[0]},${HOME[1]} L${HOME[0]},${HOME[1]}`, fill: 'none', stroke: C.n3, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  const on = t < V.v4 + 11.5 || t > V.v4 + 12.6;
  halo(p, HOME[0], HOME[1], 22, 34); el('circle', { cx: HOME[0], cy: HOME[1], r: 14, fill: on ? C.cream : C.n3 }, p); el('circle', { cx: HOME[0], cy: HOME[1], r: 7, fill: on ? C.coral : C.mist }, p);
  text(p, HOME[0] - 40, HOME[1] + 10, 'you', { 'font-size': 30, 'font-weight': 600, fill: C.cream, 'text-anchor': 'end' });
  const pth = s => { const L1 = HOME[1] - SMSC[1] - 100, L2 = SMSC[0] - HOME[0], d = s * (L1 + L2); return d < L1 ? [SMSC[0], SMSC[1] + 100 + d] : [SMSC[0] - (d - L1), HOME[1]]; };
  const go = eio(seg(t, V.v4 + 9.5, V.v4 + 11.4)), bk = eio(seg(t, V.v4 + 11.7, V.v4 + 12.3));
  if (go > 0 && t < V.v4 + 12.3) { const [x, y] = pth(go * (1 - bk * .9)); envelope(p, x, y - 30, .8); }
  if (t > V.v4 + 11.6 && t < V.v4 + 12.8) { const a = spr(seg(t, V.v4 + 11.6, V.v4 + 11.9)); text(p, HOME[0], HOME[1] - 52, 'off', { 'font-size': r1(30 * a), 'font-weight': 700, fill: C.coral, 'text-anchor': 'middle' }); }
  if (t > V.v4 + 12.0 && t < V.v4 + 13.6) { const sp = (t - V.v4 - 12.0) * 260, G2 = g(p, { transform: `translate(${SMSC[0] + 130},${SMSC[1] - 80}) rotate(${r1(sp)})` });
    el('path', { d: 'M0,-26 A26,26 0 1 1 -26,0', fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round' }, G2); el('path', { d: 'M-36,-6 L-26,8 L-14,-6 Z', fill: C.sun }, G2); }
  const sl = eo(seg(t, V.v4 + 0.5, V.v4 + 1.0));
  if (sl > 0) chip(p, SMSC[0] + 30, SMSC[1] + 190, 280, 'YOUR OPERATOR', 'SMS centre', sl);
}
// ───────── level 2: your neighbourhood (~600 m): your tower, radio, mobile data off
const TW = [[TOWER[0], TOWER[1]], [950, 1330], [230, 620]];
function towerShape(p, x, y, s, hot) {
  const G2 = g(p, { transform: `translate(${x},${y}) scale(${s})` });
  if (hot) halo(G2, 0, -40, 90, 118);
  el('path', { d: 'M-34,70 L-6,-110 L6,-110 L34,70 Z', fill: C.creamD }, G2);
  el('path', { d: 'M-26,70 L-4,-104 L2,-104 L-10,70 Z', fill: C.cream }, G2);
  for (const yy of [-20, 20, 50]) el('rect', { x: -26 + (yy + 110) * .03, y: yy, width: 52 - (yy + 110) * .06, height: 6, rx: 3, fill: C.creamD }, G2);
  for (const dx of [-26, 14]) shaded(G2, 'rect', { x: dx, y: -100, width: 14, height: 40, rx: 5 }, hot ? C.blue : C.n3, hot ? C.blueD : '#262B6E', 2, 2);
  el('circle', { cx: 0, cy: -118, r: 8, fill: hot ? C.coral : C.mist }, G2);
}
function level2(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  for (let y = -600; y < 2600; y += 260) el('rect', { x: -1400, y, width: W + 2800, height: 26, fill: C.n2 }, p);
  for (let x = -600; x < 1800; x += 300) el('rect', { x, y: -1400, width: 26, height: H + 2800, fill: C.n2 }, p);
  const R = rng(9);
  for (let y = -600; y < 2600; y += 260) for (let x = -600; x < 1800; x += 300) for (let k = 0; k < 3; k++) { const hx = x + 50 + k * 80, hy = y + 70 + (R() * 90 | 0);
    if (Math.hypot(hx - HM2[0], hy - HM2[1]) < 90 || TW.some(([a, b]) => Math.hypot(hx - a, hy - b) < 110)) continue;
    el('rect', { x: hx, y: hy, width: 52, height: 44, rx: 8, fill: C.n3 }, p); el('path', { d: `M${hx - 6},${hy + 4}L${hx + 26},${hy - 20}L${hx + 58},${hy + 4}Z`, fill: R() < .5 ? C.coralD : '#3A4090' }, p); }
  // which tower? a scan over the towers, then yours lights up
  const pick = t > V.v5 + 3.0;
  TW.forEach(([x, y], i) => { const sc = t > V.v5 + .6 + i * .7 && t < V.v5 + 1.2 + i * .7; towerShape(p, x, y, i ? .9 : 1.4, (i === 0 && pick) || sc); });
  // radio from your tower to you, the envelope riding it
  if (t > V.v5 + 3.75 && t < BACK[0]) for (let i = 0; i < 4; i++) { const ph = ((t - V.v5 - 3.75) * .6 + i / 4) % 1, rr = 40 + ph * 420;
    const k = 1 - ph; if (k < .05) continue;
    el('path', { d: `M${r1(TOWER[0] - rr * .5)},${r1(TOWER[1] - 120 + rr * .87)} A${r1(rr)},${r1(rr)} 0 0 1 ${r1(TOWER[0] - rr * .87)},${r1(TOWER[1] - 120 + rr * .5)}`, fill: 'none', stroke: C.sun, 'stroke-width': r1(3 + 3 * k), 'stroke-linecap': 'round' }, p); }
  const ev = eio(seg(t, V.v5 + 4.7, V.v5 + 6.6));
  if (ev > 0 && ev < 1) envelope(p, lerp(TOWER[0] - 20, HM2[0] + 10, ev), lerp(TOWER[1] - 110, HM2[1] - 40, ev), .9);
  // you: a marker (a phone is too small to see at this scale)
  halo(p, HM2[0], HM2[1], 24, 36); el('circle', { cx: HM2[0], cy: HM2[1], r: 15, fill: C.cream }, p); el('circle', { cx: HM2[0], cy: HM2[1], r: 8, fill: C.coral }, p);
  const got = spr(seg(t, V.v5 + 6.6, V.v5 + 7.0)); if (got > .01) tick(p, HM2[0] + 44, HM2[1] - 44, 20 * got, C.mint);
  const ml = eo(seg(t, V.v5 + .4, V.v5 + .9)) * (1 - seg(t, V.v5 + 7.2, V.v5 + 7.5)); if (ml > 0) chip(p, HM2[0] - 330, HM2[1] + 110, 330, 'YOU · MARKER', 'phone not to scale', ml);
  // mobile data: OFF
  const dt = spr(seg(t, V.v5 + 7.7, V.v5 + 8.2));
  if (dt > .01 && t < BACK[0]) { const G2 = g(p, { transform: `translate(${HM2[0] + 90},${HM2[1] + 120}) scale(${dt.toFixed(3)})` });
    el('rect', { x: -20, y: -46, width: 360, height: 92, rx: 20, fill: C.night }, G2);
    text(G2, 4, 12, 'mobile data', { 'font-size': 32, 'font-weight': 600, fill: C.cream });
    el('rect', { x: 210, y: -20, width: 100, height: 42, rx: 21, fill: C.n3 }, G2); el('circle', { cx: 232, cy: 1, r: 16, fill: C.mist }, G2);
    text(G2, 290, -2, 'OFF', { 'font-size': 14, 'font-weight': 700, fill: C.mist, 'text-anchor': 'middle', 'letter-spacing': 1 }); }
}
// ───────── level 3: your phone (~20 cm): the SMS lands; 140 bytes ≈ 160 characters
const MSG = ['482917 is your OTP', 'for this payment.', 'Do not share it.', '', 'Kq3+Xb9Rt2w'], MSGN = MSG.join('\n').length;
function level3(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  stars(p, 31, 90, (x, y) => x > 280 && x < 820);
  shaded(p, 'rect', { x: 300, y: 430, width: 480, height: 920, rx: 64 }, C.n3, '#262B6E', 8, 8);
  el('rect', { x: 326, y: 470, width: 428, height: 840, rx: 40, fill: C.cream }, p);
  el('rect', { x: 490, y: 486, width: 100, height: 16, rx: 8, fill: C.n3 }, p);
  text(p, 360, 560, 'Messages', { 'font-size': 30, 'font-weight': 700, fill: C.night });
  el('rect', { x: 360, y: 580, width: 360, height: 4, rx: 2, fill: C.creamD }, p);
  // the bubble and its text, typed in
  const bb = spr(seg(t, V.v6 + 0.2, V.v6 + 0.6)), ty = seg(t, V.v6 + 1.9, V.v6 + 6.2), shown = Math.floor(ty * MSGN);
  if (bb > .01) { const G2 = g(p, { transform: `translate(360,640) scale(${bb.toFixed(3)})` });
    shaded(G2, 'rect', { x: 0, y: 0, width: 340, height: 290, rx: 26 }, C.blue, C.blueD, 4, 4);
    let n = 0; MSG.forEach((ln, i) => { const k = clamp(shown - n, 0, ln.length); n += ln.length + 1; if (k <= 0) return;
      text(G2, 26, 50 + i * 52, ln.slice(0, k), { 'font-size': i === 4 ? 34 : 30, 'font-weight': i === 4 ? 700 : 500, fill: C.cream, 'data-noread': 1 }); }); }
  // the character meter on the screen
  if (t > V.v6 + 1.7) { const a = eo(seg(t, V.v6 + 1.7, V.v6 + 2.1)), G2 = g(p, { transform: 'translate(360,1110)' });
    text(G2, 0, 0, 'CHARACTERS', { 'font-size': 17, 'font-weight': 600, fill: C.night, 'letter-spacing': 3, opacity: 1 });
    text(G2, 360, 0, `${shown} / 160`, { 'font-size': 26, 'font-weight': 700, fill: C.night, 'text-anchor': 'end', 'data-noread': 1 });
    el('rect', { x: 0, y: 22, width: r1(360 * a), height: 22, rx: 11, fill: C.creamD }, G2);
    el('rect', { x: 0, y: 22, width: r1(Math.max(22, 360 * shown / 160) * a), height: 22, rx: 11, fill: C.sunD }, G2);
    text(G2, 0, 90, '1 SMS = 140 bytes', { 'font-size': 26, 'font-weight': 600, fill: C.blueD }); }
}
// ───────── level 4: the message's last line (~5 cm): the 11-character app hash → the app reads only this SMS → auto-fill
const HASH = 'Kq3+Xb9Rt2w', HX = i => 136 + i * 74;
function level4(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.cream }, p);
  shaded(p, 'rect', { x: 70, y: 470, width: 940, height: 600, rx: 60 }, C.blue, C.blueD, 8, 8);
  ['482917 is your OTP', 'for this payment.', 'Do not share it.'].forEach((ln, i) => text(p, 136, 580 + i * 80, ln, { 'font-size': 64, 'font-weight': 600, fill: C.cream, 'data-noread': 1 }));
  // the 11 boxes of the hash
  const hl = t > V.v7 + 4.3;
  for (let i = 0; i < 11; i++) { const a = spr(seg(t, V.v7 + 6.6 + i * .12, V.v7 + 6.9 + i * .12)), x = HX(i);
    if (a > .01) { el('rect', { x: r1(x - 4 - 30 * (a - 1)), y: r1(905 - 40 * (a - 1)), width: r1(66 * a), height: r1(96 * a), rx: 12, fill: C.sun }, p); }
    text(p, x + 29, 975, HASH[i], { 'font-size': 64, 'font-weight': 700, fill: a > .5 ? C.night : C.cream, 'text-anchor': 'middle', 'data-noread': 1 }); }
  if (hl && t < V.v7 + 6.6) { const a = eo(seg(t, V.v7 + 4.3, V.v7 + 4.8)); el('rect', { x: 124, y: 1012, width: r1(820 * a), height: 8, rx: 4, fill: C.sun }, p); }
  const cn = Math.min(11, Math.max(0, Math.floor((t - V.v7 - 6.6) / .12) + 1));
  if (t > V.v7 + 6.6) { el('rect', { x: 820, y: 1030, width: 150, height: 64, rx: 18, fill: C.night }, p);
    text(p, 895, 1074, `${cn} / 11`, { 'font-size': 32, 'font-weight': 700, fill: C.sun, 'text-anchor': 'middle', 'data-noread': 1 }); }
  // your app
  const ap = spr(seg(t, V.v7 + 9.8, V.v7 + 10.3)), APP = [470, 1230];
  if (ap > .01) { const G2 = g(p, { transform: `translate(${APP[0]},${APP[1]}) scale(${ap.toFixed(3)})` });
    shaded(G2, 'rect', { x: -56, y: -56, width: 112, height: 112, rx: 28 }, C.mint, C.mintD, 5, 5);
    el('rect', { x: -26, y: -30, width: 52, height: 64, rx: 10, fill: C.night }, G2); el('circle', { cx: 0, cy: 18, r: 7, fill: C.mint }, G2);
    el('rect', { x: 76, y: -40, width: 290, height: 80, rx: 16, fill: C.night }, G2);
    text(G2, 92, -12, 'HASH NAMES', { 'font-size': 18, 'font-weight': 600, fill: C.sun, 'letter-spacing': 3 });
    text(G2, 92, 24, 'your app', { 'font-size': 32, 'font-weight': 600, fill: C.cream }); }
  // match: a dotted line from the hash to the app, then the OTP fills itself
  const mt = seg(t, V.v7 + 12.3, V.v7 + 12.9);
  if (mt > 0 && t < BACK[0] + .3) for (let i = 0; i < 6; i++) { const s = i / 5; if (s > mt) break; el('circle', { cx: r1(lerp(560, APP[0] + 10, s)), cy: r1(lerp(1012, APP[1] - 66, s)), r: 6, fill: C.sunD }, p); }
  if (t > V.v7 + 12.9) { const k = spr(seg(t, V.v7 + 12.9, V.v7 + 13.3)); tick(p, APP[0] + 60, APP[1] - 60, 18 * k, C.mintD); }
  if (t > V.v7 + 1.6) { const a = eo(seg(t, V.v7 + 1.6, V.v7 + 2.0)), G2 = g(p, { 'clip-path': clipOf('rect', { x: 330, y: 1300, width: 700 * a, height: 140 }) });
    text(G2, 360, 1330, 'ENTER OTP', { 'font-size': 18, 'font-weight': 600, fill: C.blueD, 'letter-spacing': 3 });
    for (let i = 0; i < 6; i++) { const x = 360 + i * 100, f = t > V.v7 + 13.4 + i * .18;
      el('rect', { x, y: 1345, width: 80, height: 92, rx: 16, fill: f ? C.night : C.creamD }, G2);
      if (f) text(G2, x + 40, 1408, DIG[i], { 'font-size': 52, 'font-weight': 700, fill: C.cream, 'text-anchor': 'middle', 'data-noread': 1 }); } }
}
const LEVELS = [level0, level1, level2, level3, level4];
function drawLevel(p, k, t) { LEVELS[k](p, t); }
// ───────── the camera: dive k → k+1 at u (log space); also used backwards for the pull-back
function scene(p, t) {
  const d = depth(t), k = Math.min(NL - 1, Math.floor(d)), u = d - k;
  if (d >= NL - 1e-6) { drawLevel(p, NL, t); return { k: NL, u: 0 }; }
  const Rg = RINGS[k], Z = Math.exp(u * Math.log(REACH / Rg.r));
  const C2 = [lerp(Rg.x, S0[0], eio(u)), lerp(Rg.y, S0[1], eio(u))];
  const outer = g(p, { transform: `translate(${r1(C2[0])},${r1(C2[1])}) scale(${Z.toFixed(5)}) translate(${-Rg.x},${-Rg.y})` });
  drawLevel(outer, k, t);
  if (u > 0.001) {
    const rr = Rg.r * Z, s = rr / REACH;
    const clip = clipOf('circle', { cx: r1(C2[0]), cy: r1(C2[1]), r: r1(rr) });
    const inner = g(g(p, { 'clip-path': clip }), { transform: `translate(${r1(C2[0])},${r1(C2[1])}) scale(${s.toFixed(5)}) translate(${-S0[0]},${-S0[1]})` });
    drawLevel(inner, k + 1, t);
    el('circle', { cx: r1(C2[0]), cy: r1(C2[1]), r: r1(rr), fill: 'none', stroke: C.sun, 'stroke-width': 4 }, p);
    el('circle', { cx: r1(C2[0]), cy: r1(C2[1]), r: r1(rr + 13), fill: 'none', stroke: C.sun, 'stroke-width': 2.5, 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' }, p);
  }
  return { k, u, C2, Z };
}
function ringLock(p, t, k) {
  const Rg = RINGS[k], a = spr(seg(t, Rg.t, Rg.t + .5)); if (a <= 0) return;
  el('circle', { cx: Rg.x, cy: Rg.y, r: r1(Rg.r * a), fill: 'none', stroke: C.sun, 'stroke-width': 5 }, p);
  el('circle', { cx: Rg.x, cy: Rg.y, r: r1((Rg.r + 14) * a), fill: 'none', stroke: C.sun, 'stroke-width': 3, 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' }, p);
  const w = eo(seg(t, Rg.t + .2, Rg.t + .7)), below = Rg.ly > Rg.y;
  const ex = Rg.lx - 16, ey = below ? Rg.ly - 34 : Rg.ly + 24;
  const ang = Math.atan2(ey - Rg.y, ex - Rg.x), sx = Rg.x + Math.cos(ang) * (Rg.r + 22), sy = Rg.y + Math.sin(ang) * (Rg.r + 22);
  el('path', { d: `M${r1(sx)},${r1(sy)}L${r1(lerp(sx, ex, w))},${r1(lerp(sy, ey, w))}`, stroke: C.sun, 'stroke-width': 3, 'stroke-linecap': 'round' }, p);
  const G2 = g(p, { 'clip-path': clipOf('rect', { x: Rg.lx - 10, y: Rg.ly - 50, width: 420 * w, height: 84 }) });
  el('rect', { x: Rg.lx - 10, y: Rg.ly - 46, width: 300, height: 80, rx: 14, fill: C.night }, G2);
  text(G2, Rg.lx + 6, Rg.ly - 18, Rg.tag, { 'font-size': 18, 'font-weight': 600, fill: C.sun, 'letter-spacing': 3 });
  text(G2, Rg.lx + 6, Rg.ly + 18, Rg.label, { 'font-size': 36, 'font-weight': 600, fill: C.cream });
}
function sightLine(p, t, k, lens) {
  const Rg = RINGS[k], t0 = Rg.t - .7, t1 = Rg.t; if (t < t0 || t > Rg.t + 1.6) return;
  const fade = 1 - seg(t, Rg.t + 1.2, Rg.t + 1.6);
  const dx = Rg.x - lens[0], dy = Rg.y - lens[1], D = Math.hypot(dx, dy), L = D - Rg.r - 20, n = Math.floor(L / 24);
  for (let i = 1; i <= n; i++) { const ti = t0 + (t1 - t0) * i / n, a = seg(t, ti, ti + .12); if (a <= 0) continue;
    const s = (a < .6 ? lerp(0, 1.3, a / .6) : lerp(1.3, 1, (a - .6) / .4)) * fade, f = (i * 24 + (t - t0) * 30) % L;
    el('circle', { cx: r1(lens[0] + dx / D * f), cy: r1(lens[1] + dy / D * f), r: r1(4.5 * s), fill: C.sun }, p); }
}
// ───────── headlines: one big number or label per beat (rise through a clip, exit backwards)
const HEADS = [
  { lv: 0, t0: V.v1 + 0.9, t1: V.v2 + 1.4, tag: 'YOU TAP PAY · AN OTP ARRIVES', big: '6 digits', size: 150, sub: 'where did they come from?' },
  { lv: 0, t0: V.v2 + 1.7, t1: V.v2 + 6.2, tag: 'STEP 1 · THE BANK\'S SERVER', big: 'random code', size: 130 },
  { lv: 0, t0: V.v2 + 6.4, t1: V.v2 + 11.6, tag: '6 DIGITS → 10 × 10 × … = 10⁶ CODES', big: '10,00,000', size: 150, sub: 'ten lakh possible codes' },
  { lv: 1, t0: V.v3 + 0.3, t1: V.v3 + 5.6, tag: 'STEP 2 · OUT AS AN SMS', big: 'DLT check', size: 140, sub: 'illustrated as a gate (simplified)' },
  { lv: 1, t0: V.v3 + 5.9, t1: V.v3 + 8.8, tag: 'TRAI · BUSINESS SMS ROUTES', big: 'registered', size: 140, sub: '≈1.13 lakh businesses onboarded' },
  { lv: 1, t0: V.v3 + 9.0, t1: V.v3 + 14.6, tag: 'TRAI · SINCE 11 DEC 2024', big: 'rejected', size: 150, sub: 'SMS on an unregistered route' },
  { lv: 1, t0: V.v4 + 4.9, t1: V.v4 + 11.4, tag: 'SHORT MESSAGE SERVICE CENTRE', big: 'SMSC', size: 160, sub: 'store → find your phone → forward' },
  { lv: 1, t0: V.v4 + 11.6, t1: RINGS[1].t - .2, tag: 'PHONE SWITCHED OFF?', big: 'retry later', size: 130 },
  { lv: 2, t0: V.v5 + 0.3, t1: V.v5 + 3.6, tag: 'STEP 4 · WHICH TOWER?', big: 'your tower', size: 140 },
  { lv: 2, t0: V.v5 + 3.8, t1: V.v5 + 7.4, tag: 'TOWER → YOUR PHONE', big: 'by radio', size: 150 },
  { lv: 2, t0: V.v5 + 7.7, t1: RINGS[2].t - .2, tag: 'NO MOBILE DATA NEEDED', big: 'data: off', size: 150, sub: 'the SMS still arrives' },
  { lv: 3, t0: V.v6 + 1.9, t1: V.v6 + 7.3, tag: 'ONE SMS · 3GPP TS 23.040', big: '140 bytes', size: 150, sub: '≈ 160 characters (7-bit alphabet)' },
  { lv: 3, t0: V.v6 + 7.5, t1: RINGS[3].t - .2, tag: 'SO OTP TEXTS STAY', big: 'short', size: 150 },
  { lv: 4, t0: V.v7 + 0.3, t1: V.v7 + 4.1, tag: 'STEP 5 · INSIDE YOUR PHONE', big: 'auto-fill', size: 150 },
  { lv: 4, t0: V.v7 + 4.4, t1: V.v7 + 12.1, tag: 'GOOGLE · SMS RETRIEVER API', big: '11 chars', size: 150, sub: 'a hash that names your app' },
  { lv: 4, t0: V.v7 + 12.3, t1: BACK[0] - .1, tag: 'HASH MATCHES · NO SMS PERMISSION', big: 'only this SMS', size: 120 },
  { lv: 0, t0: V.v8 + 0.3, t1: V.v8 + 6.8, tag: 'THE JOURNEY', big: 'bank → you', size: 130, sub: 'server · DLT · SMSC · tower · phone' },
  { lv: 0, t0: V.v8 + 7.0, t1: FILM + 1, tag: 'SUNDAY INSIDE · EP 06', big: 'OTP, inside', size: 140 },
];
function headline(p, t, lv) {
  for (const h of HEADS) { if (h.lv !== lv || t < h.t0 || t > h.t1) continue;
    const a = spr(seg(t, h.t0, h.t0 + .55)), o = eio(seg(t, h.t1 - .4, h.t1)), dy = (1 - a) * 170 + o * 170;
    const hh = h.sub ? 290 : 240, G2 = g(p, { 'clip-path': clipOf('rect', { x: 40, y: 140, width: 1000, height: hh }) });
    el('rect', { x: 40, y: 140 + dy, width: 1000, height: hh - 10, rx: 28, fill: C.night }, G2);
    text(G2, 70, 196 + dy, h.tag, { 'font-size': 20, 'font-weight': 600, fill: C.sun, 'letter-spacing': 3 });
    text(G2, 64, 216 + h.size * .78 + dy, h.big, { 'font-size': h.size, 'font-weight': 700, fill: C.cream, 'letter-spacing': -2 });
    if (h.sub) text(G2, 70, 216 + h.size * .78 + 58 + dy, h.sub, { 'font-size': 34, 'font-weight': 500, fill: C.mist }); }
}
// ───────── corner instrument (right, above the subtitles) and subtitles (bottom)
function fmt(m) { if (m >= 1000) { const k = m / 1000; return [k >= 1000 ? Math.round(k).toLocaleString('en-US') : k.toFixed(k >= 99.5 ? 0 : 1), 'km']; } if (m >= 10) return [String(Math.round(m)), 'm']; if (m >= 1) return [m.toFixed(1), 'm']; const c = m * 100; return [c >= 10 ? String(Math.round(c)) : c.toFixed(1), 'cm']; }
function instrument(p, d) {
  const k = Math.min(NL - 1, Math.floor(d)), u = d - k, f = Math.exp(lerp(Math.log(FOV[k]), Math.log(FOV[Math.min(NL, k + 1)]), u)), [num, unit] = fmt(f);
  const x0 = 640, y = 1645, L = 360;
  el('rect', { x: x0 - 28, y: 1496, width: L + 56, height: 184, rx: 22, fill: C.night }, p);
  text(p, x0, 1530, 'FIELD OF VIEW ≈', { 'font-size': 17, 'font-weight': 600, fill: C.mist, 'letter-spacing': 3 });
  text(p, x0, 1592, `${num}<tspan font-size="30" font-weight="500" fill="${C.mist}" dx="10">${unit}</tspan>`, { 'font-size': 56, 'font-weight': 600, fill: C.cream });
  el('rect', { x: x0, y: y - 5, width: L, height: 10, rx: 5, fill: C.n3 }, p);
  const pos = v => x0 + v / NL * L;
  el('rect', { x: x0, y: y - 5, width: r1(Math.max(10, pos(d) - x0)), height: 10, rx: 5, fill: C.sun }, p);
  for (let i = 0; i <= NL; i++) { const lit = d >= i - .02; el('circle', { cx: r1(pos(i)), cy: y, r: lit ? 11 : 8, fill: lit ? C.sun : C.n3 }, p); }
}
let LINES = {}, DURS = {};
function subtitles(p, t) {
  el('rect', { x: 0, y: 1700, width: W, height: 220, fill: C.night }, p);
  for (let i = 0; i < VO.length; i++) { const [id, t0] = VO[i], Ln = LINES[id]; if (!Ln) continue;
    const end = Math.min(t0 + (DURS[id] || 5) + .6, i + 1 < VO.length ? VO[i + 1][1] - .05 : 1e9);
    for (let c = 0; c < Ln.cues.length; c++) { const a = t0 + Ln.cues[c].t, b = c + 1 < Ln.cues.length ? t0 + Ln.cues[c + 1].t - .02 : end;
      if (t < a || t >= b) continue; const rise = eo(seg(t, a, a + .16)), dy = (1 - rise) * 24, q = Ln.cues[c];
      el('rect', { x: 64, y: 1724 + dy, width: 5, height: 96, fill: C.sun }, p);
      const G2 = g(p, { 'clip-path': clipOf('rect', { x: 70, y: 1706, width: 1000, height: 140 }) });
      text(G2, 88, 1764 + dy, q.hg, { 'font-size': 38, 'font-weight': 600, fill: C.cream, ...(q.hg.length > 46 ? { textLength: 940, lengthAdjust: 'spacingAndGlyphs' } : {}) });
      text(G2, 88, 1806 + dy, q.en, { 'font-size': 27, 'font-weight': 500, fill: C.mist, ...(q.en.length > 64 ? { textLength: 940, lengthAdjust: 'spacingAndGlyphs' } : {}) }); } }
}
function render(t) {
  svg = document.getElementById('s'); while (svg.firstChild) svg.removeChild(svg.firstChild); defs = el('defs', {}, svg); uid = 0;
  const p = g(svg), st = scene(p, t), d = depth(t), still = st.u < 1e-4, back = t >= BACK[0] && t < BACK[1];
  if (still && st.k < NL && t < BACK[0]) ringLock(p, t, st.k);
  if (still && !back) headline(p, t, st.k);
  // the guide: Kanchu, screen-space, bottom left; looks at each ring, fires the sight line, leans into dives
  const ox = 180, oy = 1455 + Math.sin(t * 1.6) * 6, os = 230, rk = st.k < NL && t < BACK[0] ? RINGS[st.k] : null;
  const look = rk ? [clamp((rk.x - ox) / 420, -1, 1), clamp((rk.y - oy) / 600, -1, 1)] : [.5, -.5];
  const zoomPose = st.u > 0 ? Math.sin(Math.PI * st.u) : 0, fire = rk ? Math.sin(Math.PI * seg(t, rk.t - 1.0, rk.t + .5)) : 0;
  const end = eo(seg(t, V.v8 + 7.8, V.v8 + 8.6)), lid = (t % 3.9) < .12 ? Math.sin(Math.PI * (t % 3.9) / .12) : 0;
  const P = { rot: -4 + Math.sin(t * 1.2) * 3, look, lid, smile: Math.max(end, .4 * seg(t, BACK[1], BACK[1] + .8)), zoom: Math.max(zoomPose, fire * .7), wide: fire * .3, squash: .04 * Math.sin(t * 2.4) - zoomPose * .06, step: t * 2.2, wave: end * (.6 + .4 * Math.sin(t * 5)) };
  const lens = guideLens(ox, oy, os, P);
  if (still && rk) sightLine(p, t, st.k, lens);
  guide(p, ox, oy, os, P);
  instrument(p, d);
  subtitles(p, t);
}
window.DUR = FILM;
window.render = render;
const EV = [];
VO.forEach(([id, t]) => EV.push({ t, type: 'vo', id }));
RINGS.forEach((r, k) => { EV.push({ t: r.t, type: 'lock', k }); EV.push({ t: r.t - .7, type: 'sight', k, d: .7 }); });
DIVES.forEach(([a, b], k) => EV.push({ t: a, type: 'dive', k, d: b - a }));
HEADS.forEach(h => EV.push({ t: h.t0, type: 'reveal' }));
EV.push({ t: V.v1 + 3.0, type: 'pop' }, { t: V.v1 + 3.4, type: 'route', d: 1.2 }, { t: V.v2 + 0.4, type: 'lens' }, { t: V.v2 + 9.4, type: 'timer', d: 1.5 },
  { t: V.v3 + 0.5, type: 'whiz', d: 2.1 }, { t: V.v3 + 5.9, type: 'ok' }, { t: V.v3 + 6.0, type: 'gate' }, { t: V.v3 + 9.2, type: 'whiz', d: 1.8 }, { t: V.v3 + 13.0, type: 'no' },
  { t: V.v4 + 5.0, type: 'store' }, { t: V.v4 + 9.5, type: 'whiz', d: 1.9 }, { t: V.v4 + 11.6, type: 'no' }, { t: V.v4 + 12.0, type: 'retry' },
  { t: V.v5 + 3.0, type: 'pop' }, { t: V.v5 + 3.75, type: 'radio', d: 3.4 }, { t: V.v5 + 6.6, type: 'ok' }, { t: V.v5 + 7.7, type: 'pop' },
  { t: V.v6 + 0.2, type: 'pop' }, { t: V.v6 + 1.9, type: 'type', d: 4.3 }, { t: V.v7 + 9.8, type: 'pop' }, { t: V.v7 + 12.3, type: 'route', d: .6 }, { t: V.v7 + 12.9, type: 'ok' },
  { t: BACK[0], type: 'back', d: BACK[1] - BACK[0] });
for (let i = 0; i < 6; i++) EV.push({ t: V.v2 + 3.0 + .22 * i, type: 'digit', i }, { t: V.v7 + 13.4 + i * .18, type: 'digit', i });
for (let i = 0; i < 11; i++) EV.push({ t: V.v7 + 6.6 + i * .12, type: 'box', i });
window.EV = EV.sort((a, b) => a.t - b.t);
window.TEXTS = () => [];
Promise.all([document.fonts.load('600 40px Jost'), document.fonts.load('700 40px Jost'), document.fonts.load('500 40px Jost'),
  fetch('vo/lines.json').then(r => r.json()).then(a => a.forEach(l => LINES[l.id] = l)), fetch('vo/dur.json').then(r => r.json()).then(x => DURS = x)])
  .then(() => { render(0); window.READY = true; });
