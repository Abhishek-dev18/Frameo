// Debug Diaries · Sunday Inside EP 04 — "How does Google Maps know the road ahead is red?" (Scale Zoom Explainer, 1080×1920).
// Route: your city at rush hour (green / orange / red roads) → one road (cars, phones, aggregate speed, a jam, a lane report)
// → one car (the phone on the dash, at least 4 GPS satellites in view) → the phone (signal travel time → distances → your dot)
// → pull back through every ring to the city (past patterns + live traffic → predicted ETA, over 97 % of trips accurate).
// Sources: Google blog "Google Maps 101: How AI helps predict traffic and determine routes" (2020-09-03: aggregate location
// data, historical patterns combined with live traffic, incident reports from drivers); DeepMind "Traffic prediction with
// advanced Graph Neural Networks" (2020-09-03: ETAs accurate for over 97 % of trips); GPS.gov "Space Segment" (MEO at
// ~20,200 km, each satellite circles Earth twice a day, at least four satellites in view from virtually any point).
// SIMPLIFIED on screen: the map, cars, speeds and the data path are illustrative; real positioning also needs clock correction;
// satellites not to scale; field-of-view values are approximate. Guide: Kanchu (lemo/inside-kit/guide.js).
const S0 = [W / 2, H / 2];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eo = x => 1 - Math.pow(1 - clamp(x), 3);
const spr = x => { x = clamp(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
// ───────── timing (from vo/dur.json: v1 8.55 · v2 10.79 · v3 12.89 · v4 11.14 · v5 12.72 · v6 10.34 · v7 14.02 · v8 9.74)
const VO = [['v1', 0.7], ['v2', 9.9], ['v3', 22.9], ['v4', 36.4], ['v5', 49.9], ['v6', 64.6], ['v7', 75.3], ['v8', 89.8]];
const V = Object.fromEntries(VO);
const DIVES = [[21.0, 22.5], [47.9, 49.4], [62.9, 64.4]], BACK = [75.0, 77.8], FILM = 101.5;
function depth(t) {
  if (t >= BACK[0]) return 3 * (1 - eio(seg(t, BACK[0], BACK[1])));
  let d = 0; for (const [a, b] of DIVES) d += eio(seg(t, a, b)); return d;
}
// ───────── level 1 traffic model (used by the ring position too)
const LANES = [{ y: 800, dir: -1 }, { y: 863, dir: -1 }, { y: 926, dir: -1 }, { y: 994, dir: 1 }, { y: 1057, dir: 1 }, { y: 1120, dir: 1 }];
const JAM0 = V.v4 + 0.3, JAM1 = V.v4 + 3.2, SPD = 90, PER = 1480;
function P(t, jam) {
  if (!jam || t < JAM0) return SPD * t;
  const u = Math.min(t, JAM1) - JAM0, T = JAM1 - JAM0; return SPD * (JAM0 + u - u * u / (2 * T));
}
const wrap = x => ((x + 200) % PER + PER) % PER - 200;
const CARCOL = [[C.blue, C.blueD], [C.cream, C.creamD], [C.mint, C.mintD], [C.coral, C.coralD], [C.mist, '#7A80C2']];
const R1LOCK = V.v4 + 9.6, TARGET = { lane: 4, i: 0, x: 640 };
const CARS = LANES.map((L, li) => { const R = rng(31 + li), a = [];
  for (let i = 0; i < 8; i++) a.push({ b: i * 185 + R() * 40, col: CARCOL[Math.floor(R() * 5)] }); return a; });
{ const L = LANES[TARGET.lane], c = CARS[TARGET.lane]; const shift = TARGET.x - wrap(c[0].b + L.dir * P(R1LOCK, L.dir > 0)); c.forEach(k => k.b += shift); c[0].col = CARCOL[0]; }
const carX = (li, i, t) => wrap(CARS[li][i].b + LANES[li].dir * P(t, LANES[li].dir > 0));
// ───────── next-stop rings (in each level's own frame)
const RINGS = [
  { x: 700, y: 1000, r: 90, tag: 'NEXT STOP', label: 'One road', lx: 380, ly: 1190, t: V.v2 + 8.8 },
  { x: TARGET.x, y: LANES[TARGET.lane].y, r: 70, tag: 'NEXT STOP', label: 'One car', lx: 560, ly: 660, t: R1LOCK },
  { x: 735, y: 900, r: 60, tag: 'NEXT STOP', label: 'The phone', lx: 400, ly: 1250, t: V.v5 + 10.3 },
];
const FOV = [9000, 60, 6, 0.2];   // metres across the frame (approximate)
const REACH = 1102;
// ───────── level 0: the city at rush hour, a flat night map
const ROADS = [
  { pts: [[-400, 1000], [1480, 1000]], c: 'red' },
  { pts: [[300, -400], [300, 2300]], c: 'green' },
  { pts: [[-400, 1560], [1480, 380]], c: 'orange' },
  { pts: [[860, -400], [860, 2300]], c: 'green' },
  { pts: [[-400, 640], [1480, 640]], c: 'green' },
  { pts: [[-400, 1360], [1480, 1360]], c: 'orange' },
  { pts: [[560, 1000], [560, 2300]], c: 'red' },
];
const TCOL = { green: [C.mint, C.mintD], orange: [C.sunD, '#D9862A'], red: [C.coral, C.coralD] }, TSPD = { green: .05, orange: .022, red: .007 };
function level0(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  // blocks
  const R = rng(404);
  for (let y = -600; y < 2500; y += 120) for (let x = -600; x < 1700; x += 120) {
    const k = R(); if (k < .1) continue;
    el('rect', { x: x + 14, y: y + 14, width: 92, height: 92, rx: 14, fill: k < .2 ? C.n3 : C.n2 }, p);
  }
  // a river and two parks
  el('path', { d: 'M-600,330 C 100,180 500,520 1700,260 L1700,380 C 500,640 100,300 -600,450 Z', fill: C.blueD }, p);
  shaded(p, 'path', { d: blobPath(polar(160, 1220, 9, a => 90 + 20 * Math.sin(a * 3))) }, C.mintD, '#1C9C79', 8, 8);
  shaded(p, 'path', { d: blobPath(polar(980, 820, 9, a => 70 + 16 * Math.cos(a * 4))) }, C.mintD, '#1C9C79', 8, 8);
  // minor streets
  for (let y = -600; y < 2500; y += 120) el('rect', { x: -1400, y: y - 3, width: W + 2800, height: 6, fill: '#2A2F70' }, p);
  for (let x = -600; x < 1700; x += 120) el('rect', { x: x - 3, y: -1400, width: 6, height: H + 2800, fill: '#2A2F70' }, p);
  // major roads: grey (mist) until the colours arrive, each colour on its spoken word
  const on = { green: seg(t, V.v2 + 2.8, V.v2 + 3.3), orange: seg(t, V.v2 + 4.4, V.v2 + 4.9), red: seg(t, V.v2 + 5.7, V.v2 + 6.2) };
  for (const r of ROADS) { const [a, b] = r.pts, k = on[r.c];
    el('path', { d: `M${a[0]},${a[1]}L${b[0]},${b[1]}`, stroke: C.n3, 'stroke-width': 30, 'stroke-linecap': 'round' }, p);
    el('path', { d: `M${a[0]},${a[1]}L${b[0]},${b[1]}`, stroke: C.mist, 'stroke-width': 16, 'stroke-linecap': 'round' }, p);
    if (k > 0) { const e = eo(k); el('path', { d: `M${a[0]},${a[1]}L${r1(lerp(a[0], b[0], e))},${r1(lerp(a[1], b[1], e))}`, stroke: TCOL[r.c][0], 'stroke-width': 16, 'stroke-linecap': 'round' }, p); } }
  // phones on the roads: cream dots flowing, slower on red
  const ph = spr(seg(t, V.v2 + 7.8, V.v2 + 8.4));
  if (ph > 0.01) ROADS.forEach((r, ri) => { const [a, b] = r.pts, n = 26;
    for (let i = 0; i < n; i++) { const s = ((i + .5) / n + t * TSPD[r.c] * (ri % 2 ? 1 : -1) + 10) % 1;
      el('circle', { cx: r1(lerp(a[0], b[0], s)), cy: r1(lerp(a[1], b[1], s)), r: r1(5 * ph), fill: C.cream }, p); } });
  // after the pull-back: a route, the AI chip and the ETA pill (no invented minutes)
  const rt = eo(seg(t, V.v7 + 1.2, V.v7 + 2.6));
  if (t > BACK[1] && rt > 0) {
    const pts = [[120, 1000], [860, 1000], [860, 560]], L1 = 740, L2 = 440, s = rt * (L1 + L2);
    const d = s <= L1 ? `M120,1000L${r1(120 + s)},1000` : `M120,1000L860,1000L860,${r1(1000 - (s - L1))}`;
    el('path', { d, fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '2 16' }, p);
    el('circle', { cx: 120, cy: 1000, r: 16, fill: C.cream }, p); el('circle', { cx: 120, cy: 1000, r: 9, fill: C.blue }, p);
    const pin = spr(seg(t, V.v7 + 2.4, V.v7 + 2.9));
    if (pin > .01) { const G2 = g(p, { transform: `translate(860,560) scale(${pin.toFixed(3)})` });
      el('rect', { x: -96, y: -112, width: 192, height: 72, rx: 36, fill: C.cream }, G2);
      el('circle', { cx: -54, cy: -76, r: 20, fill: 'none', stroke: C.night, 'stroke-width': 4 }, G2);
      el('path', { d: 'M-54,-88 L-54,-76 L-44,-70', stroke: C.night, 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }, G2);
      text(G2, 12, -63, 'ETA', { 'font-size': 36, 'font-weight': 700, fill: C.night, 'text-anchor': 'middle' });
      el('path', { d: 'M-12,-40 L0,-22 L12,-40 Z', fill: C.cream }, G2); }
    const ai = spr(seg(t, V.v7 + 4.8, V.v7 + 5.3));
    if (ai > .01) { const G3 = g(p, { transform: `translate(520,1180) scale(${ai.toFixed(3)})` });
      el('rect', { x: -150, y: -44, width: 300, height: 88, rx: 22, fill: C.night }, G3);
      shaded(G3, 'rect', { x: -138, y: -32, width: 64, height: 64, rx: 14 }, C.blue, C.blueD, 6, 6);
      text(G3, -106, 12, 'AI', { 'font-size': 30, 'font-weight': 700, fill: C.cream, 'text-anchor': 'middle' });
      text(G3, -54, -6, 'past + live', { 'font-size': 26, 'font-weight': 600, fill: C.cream });
      text(G3, -54, 26, '→ traffic ahead', { 'font-size': 26, 'font-weight': 500, fill: C.mist }); }
  }
}
// ───────── level 1: one road (~60 m across), six lanes, every car carries a phone
const SRV = [880, 520];
function car(p, x, y, col, w = 80, h = 38) { shaded(p, 'rect', { x: r1(x - w / 2), y: y - h / 2, width: w, height: h, rx: 12 }, col[0], col[1], 4, 4);
  el('rect', { x: r1(x + w * .12), y: y - h / 2 + 6, width: r1(w * .16), height: h - 12, rx: 5, fill: C.n3 }, p); }
function level1(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.n2 }, p);
  stars(p, 7, 30, (x, y) => y > 500);
  // verges with trees (mint), road surface, median, lane dashes
  const Rt = rng(12);
  for (let i = 0; i < 14; i++) { const x = -60 + i * 90 + Rt() * 30; shaded(p, 'circle', { cx: r1(x), cy: 700 + Rt() * 20, r: 30 + Rt() * 10 }, C.mint, C.mintD, 6, 6);
    shaded(p, 'circle', { cx: r1(x + 40), cy: 1222 + Rt() * 20, r: 26 + Rt() * 10 }, C.mint, C.mintD, 6, 6); }
  el('rect', { x: -1400, y: 768, width: W + 2800, height: 384, fill: C.n3 }, p);
  el('rect', { x: -1400, y: 953, width: W + 2800, height: 14, fill: C.mist }, p);
  for (const y of [831, 894, 1025, 1088]) for (let x = -400; x < 1500; x += 90) el('rect', { x, y: y - 2.5, width: 44, height: 5, rx: 2.5, fill: C.mist }, p);
  // the Maps line beside each direction: mint, the jammed side turns coral
  const red = eio(seg(t, V.v4 + 4.9, V.v4 + 5.6));
  el('rect', { x: -1400, y: 750, width: W + 2800, height: 10, rx: 5, fill: C.mint }, p);
  el('rect', { x: -1400, y: 1160, width: W + 2800, height: 10, rx: 5, fill: red > .5 ? C.coral : C.mint }, p);
  if (red > 0 && red <= .5) el('rect', { x: -1400, y: 1160, width: r1((W + 2800) * red * 2), height: 10, fill: C.coral }, p);
  // lane closed: a reported block ahead in the fast lane
  const rep = spr(seg(t, V.v4 + 7.1, V.v4 + 7.6));
  if (rep > .01) { const G2 = g(p, { transform: `translate(960,1120) scale(${rep.toFixed(3)})` });
    for (const dx of [-36, 0, 36]) { el('path', { d: `M${dx - 14},16 L${dx},-18 L${dx + 14},16 Z`, fill: C.coral }, G2); el('rect', { x: dx - 10, y: 2, width: 20, height: 5, fill: C.cream }, G2); } }
  // cars, with phone dots
  const phone = spr(seg(t, V.v3 + 1.6, V.v3 + 2.2)), ping = t > V.v3 + 5.0 && t < V.v4 + 4.0;
  LANES.forEach((L, li) => CARS[li].forEach((c, i) => { const x = carX(li, i, t);
    car(p, x, L.y, c.col);
    if (phone > .01) { el('circle', { cx: r1(x - 8), cy: L.y, r: r1(8 * phone), fill: C.sun }, p); }
    if (ping && x > 40 && x < 1040) { const ph = ((t - V.v3 - 5.0) * .7 + (li * 8 + i) * .137) % 1;
      if (ph < .55) { const u = eo(ph / .55); el('circle', { cx: r1(lerp(x - 8, SRV[0], u)), cy: r1(lerp(L.y, SRV[1] + 40, u)), r: 4, fill: C.sun }, p); } } }));
  // Google's servers (a small rack), only while data flows
  const sv = spr(seg(t, V.v3 + 4.8, V.v3 + 5.3)) * (1 - eio(seg(t, V.v4 + 4.0, V.v4 + 4.5)));
  if (sv > .01) { const G3 = g(p, { transform: `translate(${SRV[0]},${SRV[1]}) scale(${sv.toFixed(3)})` });
    el('rect', { x: -128, y: -80, width: 256, height: 170, rx: 22, fill: C.night }, G3);
    for (let k = 0; k < 3; k++) { shaded(G3, 'rect', { x: -104, y: -60 + k * 38, width: 120, height: 30, rx: 8 }, C.cream, C.creamD, 4, 4);
      el('circle', { cx: 0, cy: -45 + k * 38, r: 5, fill: C.mint }, G3); }
    text(G3, 30, -30, 'Google', { 'font-size': 26, 'font-weight': 600, fill: C.cream });
    text(G3, 30, 2, 'servers', { 'font-size': 26, 'font-weight': 500, fill: C.mist });
    text(G3, -104, 72, 'aggregate data', { 'font-size': 20, 'font-weight': 600, fill: C.mist, 'letter-spacing': 1 }); }
  // speed readout card (bar, no invented numbers)
  const sc = spr(seg(t, V.v3 + 8.7, V.v3 + 9.2));
  if (sc > .01) { const G4 = g(p, { transform: `translate(680,1300) scale(${sc.toFixed(3)})` }), v = 1 - .82 * eio(seg(t, JAM0, JAM1)), col = red > .5 ? C.coral : C.mint;
    el('rect', { x: -330, y: -52, width: 660, height: 104, rx: 24, fill: C.night }, G4);
    text(G4, -306, -14, 'THIS ROAD · SPEED →', { 'font-size': 20, 'font-weight': 600, fill: C.mist, 'letter-spacing': 3 });
    el('rect', { x: -306, y: 8, width: 612, height: 22, rx: 11, fill: C.n3 }, G4);
    el('rect', { x: -306, y: 8, width: r1(612 * v), height: 22, rx: 11, fill: col }, G4); }
}
// ───────── level 2: one car from above (~6 m across), the phone on the dash, satellites overhead (not to scale)
const SATS = [[170, 500], [420, 455], [680, 470], [930, 510]];
function sat(p, x, y, s) { const G2 = g(p, { transform: `translate(${x},${y}) scale(${s.toFixed(3)}) rotate(-12)` });
  for (const dx of [-62, 30]) { shaded(G2, 'rect', { x: dx, y: -14, width: 32, height: 28, rx: 4 }, C.blue, C.blueD, 3, 3); }
  el('rect', { x: -30, y: -3, width: 60, height: 6, fill: C.mist }, G2);
  shaded(G2, 'rect', { x: -18, y: -20, width: 36, height: 40, rx: 8 }, C.cream, C.creamD, 4, 4); }
function level2(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.n3 }, p);
  for (const y of [560, 1250]) for (let x = -400; x < 1500; x += 300) el('rect', { x, y: y - 6, width: 150, height: 12, rx: 6, fill: C.mist }, p);
  // the car (front to the right)
  shaded(p, 'rect', { x: 135, y: 735, width: 810, height: 330, rx: 120 }, C.blue, C.blueD, 12, 12);
  for (const [x, y] of [[700, 722], [700, 1078]]) shaded(p, 'ellipse', { cx: x, cy: y, rx: 26, ry: 16 }, C.blue, C.blueD, 4, 4);
  el('rect', { x: 690, y: 768, width: 104, height: 264, rx: 30, fill: C.night }, p);
  shaded(p, 'rect', { x: 390, y: 772, width: 290, height: 256, rx: 40 }, C.blueD, '#2E4FB8', 6, 6);
  el('rect', { x: 262, y: 778, width: 110, height: 244, rx: 30, fill: C.night }, p);
  for (const y of [744, 1046]) for (const x of [180, 860]) el('rect', { x: x - 26, y: y - 6, width: 52, height: 12, rx: 6, fill: x > 500 ? C.cream : C.coral }, p);
  // the phone on the dash: a marker (true size is ~15 cm)
  halo(p, 735, 900, 22, 34); el('rect', { x: 728, y: 886, width: 14, height: 28, rx: 3, fill: C.n2 }, p); el('circle', { cx: 735, cy: 900, r: 4, fill: C.sun }, p);
  // satellite signals and the satellites themselves
  const sg = seg(t, V.v5 + 3.0, V.v5 + 4.0);
  SATS.forEach(([sx, sy], i) => { const k = spr(seg(t, V.v5 + 9.1 + i * .3, V.v5 + 9.6 + i * .3)); const shown = Math.max(k, sg > 0 ? .0001 : 0);
    if (sg > 0) { const L = Math.hypot(735 - sx, 900 - sy), n = Math.floor(L / 26), off = ((t * 60) % 26);
      for (let j = 0; j < n * eo(sg); j++) { const f = (j * 26 + off) / L; if (f > .96) continue;
        el('circle', { cx: r1(lerp(sx, 735, f)), cy: r1(lerp(sy, 900, f)), r: 3, fill: C.cream }, p); } }
    if (sg > 0) sat(p, sx, sy, Math.max(.6 * eo(sg), k));
    if (k > .01) { el('circle', { cx: sx + 46, cy: sy - 40, r: r1(20 * k), fill: C.sun }, p); text(p, sx + 46, sy - 31, String(i + 1), { 'font-size': r1(24 * k), 'font-weight': 700, fill: C.night, 'text-anchor': 'middle' }); } });
  if (sg > 0) text(p, 1030, 640, 'satellites not to scale', { 'font-size': 20, 'font-weight': 500, fill: C.mist, 'text-anchor': 'end' });
}
// ───────── level 3: the phone (~20 cm across); signal travel times become distance circles that meet at your dot
const DOT = [540, 930], SC = [[-700, -300], [1900, -200], [-900, 1500], [1700, 2100]], ST = [3.3, 4.6, 7.1, 8.0];
function level3(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  stars(p, 19, 160, (x, y) => (x > 320 && x < 760 && y > 470 && y < 1330));
  shaded(p, 'rect', { x: 351, y: 495, width: 378, height: 810, rx: 54 }, C.cream, C.creamD, 10, 10);
  const scr = { x: 371, y: 525, width: 338, height: 750, rx: 36 }; el('rect', { ...scr, fill: C.n2 }, p);
  const G2 = g(p, { 'clip-path': clipOf('rect', scr) });
  for (let y = 525; y < 1275; y += 90) for (let x = 371; x < 709; x += 90) el('rect', { x: x + 10, y: y + 10, width: 70, height: 70, rx: 10, fill: C.n3 }, G2);
  el('rect', { x: 371, y: DOT[1] - 9, width: 338, height: 18, fill: C.mint }, G2);
  el('rect', { x: DOT[0] - 9, y: 525, width: 18, height: 750, fill: C.sunD }, G2);
  el('rect', { x: 500, y: 545, width: 6, height: 4, fill: C.n2 }, p);
  // distance circles sweep in from four satellites (off frame)
  SC.forEach(([cx, cy], i) => { const R = Math.hypot(DOT[0] - cx, DOT[1] - cy), k = eio(seg(t, V.v6 + ST[i], V.v6 + ST[i] + 1.1)); if (k <= 0) return;
    el('circle', { cx, cy, r: r1(R * k), fill: 'none', stroke: C.cream, 'stroke-width': 4, 'stroke-dasharray': '10 12', 'stroke-linecap': 'round' }, p); });
  const dot = spr(seg(t, V.v6 + 8.8, V.v6 + 9.3));
  el('circle', { cx: DOT[0], cy: DOT[1], r: 22, fill: C.cream }, p); el('circle', { cx: DOT[0], cy: DOT[1], r: 14, fill: C.blue }, p);
  if (dot > .01) { el('circle', { cx: DOT[0], cy: DOT[1], r: r1(44 * dot), fill: 'none', stroke: C.sun, 'stroke-width': 5 }, p);
    el('circle', { cx: DOT[0], cy: DOT[1], r: r1(58 * dot), fill: 'none', stroke: C.sun, 'stroke-width': 3, 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' }, p); }
  // Δt label on the first signal
  const dl = spr(seg(t, V.v6 + 3.6, V.v6 + 4.1)) * (1 - seg(t, V.v6 + 7.0, V.v6 + 7.3));
  if (dl > .01) { const G3 = g(p, { transform: `translate(830,700) scale(${dl.toFixed(3)})` });
    el('rect', { x: -10, y: -44, width: 230, height: 120, rx: 20, fill: C.n3 }, G3);
    text(G3, 12, 0, 'time × light speed', { 'font-size': 22, 'font-weight': 600, fill: C.cream });
    text(G3, 12, 46, '= distance', { 'font-size': 30, 'font-weight': 700, fill: C.sun }); }
}
const LEVELS = [level0, level1, level2, level3];
function drawLevel(p, k, t) { LEVELS[k](p, t); }
// ───────── the camera: dive k → k+1 at u (log space); also used backwards for the pull-back
function scene(p, t) {
  const d = depth(t), k = Math.min(2, Math.floor(d)), u = d - k;
  if (d >= 3 - 1e-6) { drawLevel(p, 3, t); return { k: 3, u: 0 }; }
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
  { lv: 0, t0: V.v1 + 1.0, t1: V.v2 + 2.4, tag: 'GOOGLE MAPS · 6 PM', big: 'why red?', size: 150 },
  { lv: 0, t0: V.v2 + 2.8, t1: RINGS[0].t - .2, tag: 'LIVE TRAFFIC COLOURS', big: 'red = stuck', size: 140 },
  { lv: 1, t0: V.v3 + 8.8, t1: V.v4 + 4.6, tag: 'AGGREGATE LOCATION DATA · GOOGLE', big: 'crowd speed', size: 130 },
  { lv: 1, t0: V.v4 + 5.0, t1: RINGS[1].t - .2, tag: 'EVERYONE SLOWS · + DRIVER REPORTS', big: 'jam → red', size: 140 },
  { lv: 2, t0: V.v5 + 9.1, t1: DIVES[2][0] - .1, tag: 'GPS SATELLITES IN VIEW · GPS.GOV', big: '4+', size: 170 },
  { lv: 3, t0: V.v6 + 0.3, t1: BACK[0] - .1, tag: 'GPS ORBIT HEIGHT · GPS.GOV', big: '~20,200 km', size: 124, sub: 'each circles Earth twice a day' },
  { lv: 0, t0: V.v7 + 1.2, t1: V.v7 + 8.6, tag: 'PAST PATTERNS + LIVE TRAFFIC', big: 'ETA', size: 150, sub: 'AI model built with DeepMind' },
  { lv: 0, t0: V.v7 + 8.9, t1: V.v8 + 3.9, tag: 'TRIPS WITH AN ACCURATE ETA · GOOGLE, 2020', big: '97%+', size: 160 },
  { lv: 0, t0: V.v8 + 4.3, t1: FILM + 1, tag: 'SUNDAY INSIDE · EP 04', big: 'satellite → dot → map', size: 76 },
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
function fmt(m) { if (m >= 1000) return [(m / 1000).toFixed(m >= 9950 ? 0 : 1), 'km']; if (m >= 10) return [String(Math.round(m)), 'm']; if (m >= 1) return [m.toFixed(1), 'm']; const c = m * 100; return [c >= 10 ? String(Math.round(c)) : c.toFixed(1), 'cm']; }
function instrument(p, d) {
  const k = Math.min(2, Math.floor(d)), u = d - k, f = Math.exp(lerp(Math.log(FOV[k]), Math.log(FOV[Math.min(3, k + 1)]), u)), [num, unit] = fmt(f);
  const x0 = 640, y = 1645, L = 360;
  el('rect', { x: x0 - 28, y: 1496, width: L + 56, height: 184, rx: 22, fill: C.night }, p);
  text(p, x0, 1530, 'FIELD OF VIEW ≈', { 'font-size': 17, 'font-weight': 600, fill: C.mist, 'letter-spacing': 3 });
  text(p, x0, 1592, `${num}<tspan font-size="30" font-weight="500" fill="${C.mist}" dx="10">${unit}</tspan>`, { 'font-size': 56, 'font-weight': 600, fill: C.cream });
  el('rect', { x: x0, y: y - 5, width: L, height: 10, rx: 5, fill: C.n3 }, p);
  const pos = v => x0 + v / 3 * L;
  el('rect', { x: x0, y: y - 5, width: r1(Math.max(10, pos(d) - x0)), height: 10, rx: 5, fill: C.sun }, p);
  for (let i = 0; i < 4; i++) { const lit = d >= i - .02; el('circle', { cx: r1(pos(i)), cy: y, r: lit ? 11 : 8, fill: lit ? C.sun : C.n3 }, p); }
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
      text(G2, 88, 1764 + dy, q.hg, { 'font-size': 38, 'font-weight': 600, fill: C.cream, ...(q.hg.length > 44 ? { textLength: 930, lengthAdjust: 'spacingAndGlyphs' } : {}) });
      text(G2, 88, 1806 + dy, q.en, { 'font-size': 27, 'font-weight': 500, fill: C.mist, ...(q.en.length > 62 ? { textLength: 930, lengthAdjust: 'spacingAndGlyphs' } : {}) }); } }
}
function render(t) {
  svg = document.getElementById('s'); while (svg.firstChild) svg.removeChild(svg.firstChild); defs = el('defs', {}, svg); uid = 0;
  const p = g(svg), st = scene(p, t), d = depth(t), still = st.u < 1e-4, back = t >= BACK[0] && t < BACK[1];
  if (still && st.k < 3 && t < BACK[0]) ringLock(p, t, st.k);
  if (still && !back) headline(p, t, st.k);
  // the guide: Kanchu, screen-space, bottom left; looks at each ring, fires the sight line, leans into dives
  const ox = 180, oy = 1455 + Math.sin(t * 1.6) * 6, os = 230, rk = st.k < 3 && t < BACK[0] ? RINGS[st.k] : null;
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
EV.push({ t: V.v2 + 2.8, type: 'colour', n: 0 }, { t: V.v2 + 4.4, type: 'colour', n: 1 }, { t: V.v2 + 5.7, type: 'colour', n: 2 }, { t: V.v2 + 7.8, type: 'phones' },
  { t: V.v3 + 5.0, type: 'pings', d: 4.0 }, { t: JAM0, type: 'jam', d: JAM1 - JAM0 }, { t: V.v4 + 7.1, type: 'report' });
SATS.forEach((s, i) => EV.push({ t: V.v5 + 9.1 + i * .3, type: 'sat', i }));
ST.forEach((s, i) => EV.push({ t: V.v6 + s, type: 'wave', i, d: 1.1 }));
EV.push({ t: V.v6 + 8.8, type: 'dot' }, { t: V.v7 + 2.4, type: 'eta' }, { t: V.v7 + 8.9, type: 'reveal' }, { t: BACK[0], type: 'back', d: BACK[1] - BACK[0] });
window.EV = EV.sort((a, b) => a.t - b.t);
window.TEXTS = () => [];
Promise.all([document.fonts.load('600 40px Jost'), document.fonts.load('700 40px Jost'), document.fonts.load('500 40px Jost'),
  fetch('vo/lines.json').then(r => r.json()).then(a => a.forEach(l => LINES[l.id] = l)), fetch('vo/dur.json').then(r => r.json()).then(x => DURS = x)])
  .then(() => { render(0); window.READY = true; });
