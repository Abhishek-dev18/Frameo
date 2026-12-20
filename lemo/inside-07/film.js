// Debug Diaries · Sunday Inside EP 07 — "Tap the screen → it knows where: how does glass feel your finger?" (capacitive touchscreen, Scale Zoom Explainer, 1080×1920).
// Route: you holding your phone (~1 m) → the phone (~16 cm: just glass on top; a thin transparent touch sensor under it; a cut-away
// of the sandwich: cover glass · touch sensor (ITO) · display) → the sensor grid (~3 cm: rows × columns of diamonds, 4–8 mm each;
// the touch chip drives one line at a time and listens on the others, crossing by crossing, nonstop) → under your fingertip (~1.2 cm:
// a finger > 7 mm changes several crossings; readings combined → one point; each crossing read on its own → multi-touch)
// → one crossing (~3 mm: row meets column = a tiny capacitor with a field between; your finger conducts and disturbs it; femtofarads)
// → pull back through every ring to you.
// Sources: Analog Devices, "Projected-Capacitive Touch Systems from the Controller Point of View" (ITO X/Y patterns e.g. diamond;
// mutual capacitance = true multitouch, self capacitance ghosting; normal finger > 7 mm); Mouser, "Resistive and Capacitive Touch
// Technology: How Does It Work?" (two transparent ITO layers form a grid; drive a column, scan every row that crosses it; intersections
// scanned individually; mutual-sensing capacitances in the femtofarad range; the user is a capacitively coupled path to ground);
// Future Electronics, "Projected Capacitive Technology" (rows and columns etched in ITO; diamond pattern, diamonds 4–8 mm; a finger
// interrupts the charge field; results from several intersections combined to triangulate the location; up to ten touch points).
// SIMPLIFIED on screen: person, phone, UI tiles, layer thicknesses, scan order/speed, reading discs and field lines are illustrative;
// field-of-view values approximate. 1 fF = 10⁻¹⁵ F is the SI prefix.
// Guide: Kanchu (lemo/inside-kit/guide.js). Engine pieces from Lemo-Opuscar flat-space-explainer.
const S0 = [W / 2, H / 2];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eo = x => 1 - Math.pow(1 - clamp(x), 3);
const spr = x => { x = clamp(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
// ───────── timing (from vo/dur.json: v1 8.96 · v2 11.11 · v3 14.18 · v4 12.71 · v5 12.53 · v6 14.62 · v7 17.34 · v8 11.31)
const VO = [['v1', 1.0], ['v2', 12.1], ['v3', 23.8], ['v4', 40.2], ['v5', 53.5], ['v6', 68.2], ['v7', 85.1], ['v8', 103.4]];
const V = Object.fromEntries(VO);
const DIVES = [[10.2, 11.8], [38.3, 39.9], [66.3, 67.9], [83.3, 84.9]], BACK = [102.7, 105.2], FILM = 118.0, NL = 4;
function depth(t) {
  if (t >= BACK[0]) return NL * (1 - eio(seg(t, BACK[0], BACK[1])));
  let d = 0; for (const [a, b] of DIVES) d += eio(seg(t, a, b)); return d;
}
// ───────── next-stop rings (in each level's own frame)
const PH0 = [560, 905], TP = [600, 860];
const RINGS = [
  { x: PH0[0], y: PH0[1], r: 170, tag: 'NEXT STOP', label: 'Your phone', lx: 640, ly: 1250, t: V.v1 + 7.4 },
  { x: TP[0], y: TP[1], r: 72, tag: 'NEXT STOP', label: 'Under the glass', lx: 560, ly: 480, t: V.v3 + 12.2 },
  { x: 540, y: 960, r: 175, tag: 'NEXT STOP', label: 'Under your finger', lx: 560, ly: 1270, t: V.v5 + 10.6 },
  { x: 540, y: 960, r: 62, tag: 'NEXT STOP', label: 'One crossing', lx: 610, ly: 1170, t: V.v6 + 13.0 },
];
const FOV = [1.2, 0.16, 0.03, 0.012, 0.003];   // metres across the frame (approximate)
const REACH = 1102;
function chip(p, x, y, w, tag, line, a) {   // a label wiping in left → right
  const G2 = g(p, { 'clip-path': clipOf('rect', { x: x - 10, y: y - 50, width: (w + 20) * a, height: 90 }) });
  el('rect', { x: x - 10, y: y - 46, width: w, height: 80, rx: 14, fill: C.night }, G2);
  text(G2, x + 6, y - 18, tag, { 'font-size': 18, 'font-weight': 600, fill: C.sun, 'letter-spacing': 3 });
  text(G2, x + 6, y + 18, line, { 'font-size': 32, 'font-weight': 600, fill: C.cream });
}
function ripple(p, x, y, t, t0, R = 90) { const k = seg(t, t0, t0 + .7); if (k <= 0 || k >= 1) return;
  for (const o of [0, .25]) { const q = clamp((k - o) / (1 - o)); if (q <= 0) continue;
    el('circle', { cx: x, cy: y, r: r1(12 + R * q), fill: 'none', stroke: C.sun, 'stroke-width': r1(6 * (1 - q) + 1), opacity: r1(1 - q) }, p); } }
const TAPS0 = [V.v1 + 0.3, V.v1 + 2.3, V.v8 + 8.0, V.v8 + 9.4];
// ───────── level 0: you (~1 m): a person holding a phone, tapping
function level0(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  stars(p, 7, 260, (x, y) => Math.hypot(x - 560, y - 960) < 560);
  halo(p, 560, 960, 470, 540);
  // body and head
  shaded(p, 'path', { d: 'M300,1520 C300,1180 380,1090 560,1090 C740,1090 820,1180 820,1520 Z' }, C.blue, C.blueD, 10, 0);
  el('rect', { x: 520, y: 1010, width: 80, height: 100, rx: 30, fill: C.coralD }, p);
  shaded(p, 'circle', { cx: 560, cy: 880, r: 150 }, C.coral, C.coralD, 8, 6);
  el('path', { d: 'M410,860 C410,720 500,700 560,700 C660,700 720,760 712,860 C680,800 600,790 560,800 C500,790 440,820 410,860 Z', fill: C.n3 }, p);
  // arms up to the phone
  el('path', { d: 'M360,1260 C380,1080 440,1010 500,980', fill: 'none', stroke: C.blueD, 'stroke-width': 70, 'stroke-linecap': 'round' }, p);
  el('path', { d: 'M760,1260 C760,1120 720,1060 650,1010', fill: 'none', stroke: C.blueD, 'stroke-width': 70, 'stroke-linecap': 'round' }, p);
  // the phone, held in front of the face
  shaded(p, 'rect', { x: PH0[0] - 92, y: PH0[1] - 160, width: 184, height: 320, rx: 26 }, C.n3, '#262B6E', 5, 5);
  el('rect', { x: PH0[0] - 80, y: PH0[1] - 146, width: 160, height: 292, rx: 16, fill: C.cream }, p);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) el('rect', { x: PH0[0] - 64 + c * 46, y: PH0[1] - 120 + r * 50, width: 34, height: 34, rx: 9, fill: [C.blue, C.mint, C.sun, C.coral][(r * 3 + c) % 4] }, p);
  el('circle', { cx: PH0[0] - 66, cy: PH0[1] + 60, r: 40, fill: C.coral }, p);   // left hand
  // the tapping finger (right hand)
  let tp = 0; for (const a of TAPS0) tp = Math.max(tp, Math.sin(Math.PI * seg(t, a - .3, a + .3)));
  const fx = PH0[0] + 40 + 50 * (1 - tp), fy = PH0[1] + 40 + 70 * (1 - tp);
  el('path', { d: `M${fx + 160},${fy + 200} L${fx},${fy}`, stroke: C.coralD, 'stroke-width': 44, 'stroke-linecap': 'round' }, p);
  el('path', { d: `M${fx + 160},${fy + 200} L${fx + 4},${fy + 4}`, stroke: C.coral, 'stroke-width': 34, 'stroke-linecap': 'round' }, p);
  for (const a of TAPS0) ripple(p, PH0[0] + 40, PH0[1] + 40, t, a, 70);
  const yw = eo(seg(t, V.v1 + 0.9, V.v1 + 1.4)) * (1 - seg(t, V.v1 + 6.6, V.v1 + 6.9));
  if (yw > 0) chip(p, 690, 1210, 200, 'YOU', 'one tap', yw);
}
// ───────── level 1: the phone (~16 cm): glass on top, the hidden sensor, the sandwich cut-away
const PX = [320, 760], PY = [520, 1400], IN = [540, 1120];
function level1(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  stars(p, 12, 120, (x, y) => x > 260 && x < 820);
  shaded(p, 'rect', { x: PX[0], y: PY[0], width: PX[1] - PX[0], height: PY[1] - PY[0], rx: 64 }, C.n3, '#262B6E', 8, 8);
  const SX = [PX[0] + 24, PX[1] - 24], SY = [PY[0] + 40, PY[1] - 40];
  el('rect', { x: SX[0], y: SY[0], width: SX[1] - SX[0], height: SY[1] - SY[0], rx: 40, fill: C.cream }, p);
  el('rect', { x: 490, y: PY[0] + 16, width: 100, height: 14, rx: 7, fill: C.n2 }, p);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) el('rect', { x: 384 + c * 120, y: 620 + r * 140, width: 88, height: 88, rx: 22, fill: [C.blue, C.mint, C.sun, C.coral, C.blueD][(r * 3 + c) % 5] }, p);
  const scr = clipOf('rect', { x: SX[0], y: SY[0], width: SX[1] - SX[0], height: SY[1] - SY[0], rx: 40 });
  // glass gloss sweep ("just a piece of glass")
  const gs = seg(t, V.v2 + 1.5, V.v2 + 3.2);
  if (gs > 0 && gs < 1) { const G2 = g(p, { 'clip-path': scr }), x = lerp(SX[0] - 300, SX[1] + 300, eio(gs));
    el('path', { d: `M${x},${SY[0]} l120,0 l-420,${SY[1] - SY[0]} l-120,0 Z`, fill: '#FFFFFF', opacity: .45 }, G2); }
  // the hidden sensor: a faint grid revealed under the glass
  const sv = eo(seg(t, V.v2 + 5.4, V.v2 + 7.0)) * (1 - .55 * eio(seg(t, V.v3 + 0.2, V.v3 + 1.0))) + .45 * eio(seg(t, V.v3 + 11.0, V.v3 + 11.8));
  if (sv > 0) { const G2 = g(p, { 'clip-path': scr, opacity: r1(.75 * clamp(sv)) });
    for (let y = SY[0] + 30; y < SY[1]; y += 46) el('rect', { x: SX[0], y, width: SX[1] - SX[0], height: 6, fill: C.mintD }, G2);
    for (let x = SX[0] + 26; x < SX[1]; x += 46) el('rect', { x, y: SY[0], width: 6, height: SY[1] - SY[0], fill: C.blue }, G2); }
  // the finger: in from bottom right, tip on TP; lifts before the ring
  const lift = eio(seg(t, V.v3 + 11.0, V.v3 + 11.8)), fin = 1;
  if (lift < 1) { const G2 = g(p, { transform: `translate(${r1(TP[0] + 260 * lift + 200 * (1 - fin))},${r1(TP[1] + 380 * lift + 300 * (1 - fin))}) rotate(-34)`, opacity: r1(1 - lift) });
    shaded(G2, 'rect', { x: -62, y: -62, width: 124, height: 760, rx: 62 }, C.coral, C.coralD, 6, 0);
    el('rect', { x: -40, y: -50, width: 80, height: 70, rx: 30, fill: '#FFB4A9' }, G2); }
  if (t > V.v3 + 11.4) { const a = eo(seg(t, V.v3 + 11.4, V.v3 + 11.9)); el('circle', { cx: TP[0], cy: TP[1], r: r1(26 * a), fill: C.sun, opacity: .85 }, p); }
  // the cut-away magnifier: the sandwich
  const op = spr(seg(t, V.v3 + 0.3, V.v3 + 0.9)) * (1 - eio(seg(t, V.v3 + 11.0, V.v3 + 11.5)));
  if (op > .01 && t < BACK[0]) {
    const R = 250 * op;
    el('path', { d: `M${TP[0]},${TP[1]}L${IN[0]},${r1(IN[1] - R)}`, stroke: C.sun, 'stroke-width': 3, 'stroke-linecap': 'round' }, p);
    el('circle', { cx: IN[0], cy: IN[1], r: r1(R + 16), fill: C.night }, p);
    el('circle', { cx: IN[0], cy: IN[1], r: r1(R), fill: C.n2 }, p);
    const G2 = g(g(p, { 'clip-path': clipOf('circle', { cx: IN[0], cy: IN[1], r: r1(R) }) }), { transform: `translate(${IN[0]},${IN[1]}) scale(${op.toFixed(3)})` });
    const L1 = spr(seg(t, V.v3 + 2.4, V.v3 + 2.9)), L2 = spr(seg(t, V.v3 + 4.1, V.v3 + 4.6)), L3 = spr(seg(t, V.v3 + 5.6, V.v3 + 6.1));
    // finger pad above the glass
    el('ellipse', { cx: 30, cy: -250, rx: 170, ry: 80, fill: C.coral }, G2);
    if (L3 > .01) { const y = 20 + 60 * (1 - L3); el('rect', { x: -260, y, width: 520, height: 130, fill: C.blue }, G2);
      for (let x = -240; x < 260; x += 40) el('rect', { x, y: y + 18, width: 26, height: 30, rx: 4, fill: [C.coral, C.mint, C.blueD][((x + 240) / 40) % 3] }, G2);
      text(G2, -150, y + 96, 'display', { 'font-size': 30, 'font-weight': 600, fill: C.cream }); }
    if (L2 > .01) { const y = -36 - 40 * (1 - L2), hot = t > V.v3 + 6.9;
      el('rect', { x: -260, y, width: 520, height: 44, fill: hot ? C.sun : C.sunD }, G2);
      for (let x = -240; x < 260; x += 34) el('rect', { x, y: y + 4, width: 18, height: 8, rx: 3, fill: C.night, opacity: .35 }, G2);
      text(G2, -150, y + 36, 'touch sensor · ITO', { 'font-size': 22, 'font-weight': 700, fill: C.night }); }
    if (L1 > .01) { const y = -150 - 40 * (1 - L1);
      el('rect', { x: -260, y, width: 520, height: 100, fill: '#C9E9F2', opacity: .92 }, G2);
      el('rect', { x: -260, y, width: 520, height: 10, fill: '#FFFFFF', opacity: .7 }, G2);
      text(G2, -150, y + 64, 'cover glass', { 'font-size': 30, 'font-weight': 600, fill: C.night }); }
    // light passes through ("doesn't hide the picture")
    const lt = seg(t, V.v3 + 10.8, V.v3 + 12.0);
    if (lt > 0) for (let i = 0; i < 4; i++) { const x = -150 + i * 100, y0 = 40, y1 = lerp(40, -220, eo(lt));
      el('path', { d: `M${x},${y0}L${x},${r1(y1)}`, stroke: '#FFFFFF', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '2 16', opacity: .9 }, G2); }
  }
}
// ───────── level 2: the sensor grid (~3 cm): rows × columns of diamonds; the chip scans crossing by crossing
const P2 = 216;
function diamonds(p, cx0, cy0, P, h, rowFill, colFill, rangeI, rangeJ) {
  for (let j = rangeJ[0]; j <= rangeJ[1]; j++) for (let i = rangeI[0]; i <= rangeI[1]; i++) {
    const rx = cx0 + (i + .5) * P, ry = cy0 + j * P, kx = cx0 + i * P, ky = cy0 + (j + .5) * P;
    const rf = typeof rowFill === 'function' ? rowFill(j) : rowFill, cf = typeof colFill === 'function' ? colFill(i) : colFill;
    el('path', { d: `M${rx},${ry - h}L${rx + h},${ry}L${rx},${ry + h}L${rx - h},${ry}Z`, fill: rf }, p);
    el('path', { d: `M${kx},${ky - h}L${kx + h},${ky}L${kx},${ky + h}L${kx - h},${ky}Z`, fill: cf }, p);
    el('rect', { x: kx - h * .35, y: ry - h * .1, width: h * .7, height: h * .2, fill: rf }, p);
    el('rect', { x: kx - h * .1, y: ry - h * .38, width: h * .2, height: h * .76, rx: h * .05, fill: cf }, p);
  }
}
const SCAN0 = V.v5 + 2.4, ROWT = .42, FING2 = [540, 960];
function level2(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  const rowsOn = eo(seg(t, V.v4 + 2.9, V.v4 + 3.4)), colsOn = eo(seg(t, V.v4 + 4.4, V.v4 + 4.9));
  const scanning = t > SCAN0 && t < BACK[0], k = Math.floor((t - SCAN0) / ROWT), drv = scanning ? ((k % 5) + 5) % 5 - 2 : 99;
  const rowF = j => j === drv ? C.sun : (rowsOn > .5 ? C.mint : C.mintD), colF = () => colsOn > .5 ? C.blue : C.blueD;
  diamonds(p, 540, 960, P2, P2 / 2 - 12, rowF, colF, [-4, 3], [-6, 6]);
  // one diamond measured: 4–8 mm
  const dm = eo(seg(t, V.v4 + 9.9, V.v4 + 10.5)) * (1 - seg(t, V.v4 + 12.4, V.v4 + 12.7));
  if (dm > 0) { const cx = 540 + .5 * P2, cy = 960 - P2, h = P2 / 2 - 12;
    el('path', { d: `M${cx},${cy - h}L${cx + h},${cy}L${cx},${cy + h}L${cx - h},${cy}Z`, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: r1(dm) }, p);
    el('path', { d: `M${cx - h},${cy + h + 34}L${r1(cx - h + 2 * h * dm)},${cy + h + 34}`, stroke: C.sun, 'stroke-width': 5, 'stroke-linecap': 'round' }, p); }
  // labels: rows / columns
  const rl = eo(seg(t, V.v4 + 3.0, V.v4 + 3.5)) * (1 - seg(t, V.v4 + 9.6, V.v4 + 9.9)), cl = eo(seg(t, V.v4 + 4.5, V.v4 + 5.0)) * (1 - seg(t, V.v4 + 9.6, V.v4 + 9.9));
  if (rl > 0) chip(p, 90, 1290, 190, 'ACROSS', 'rows', rl);
  if (cl > 0) chip(p, 760, 1290, 230, 'DOWN', 'columns', cl);
  // the finger above the glass
  const fa = eo(seg(t, V.v5 + 0.2, V.v5 + 1.2));
  if (fa > 0) { el('ellipse', { cx: FING2[0], cy: FING2[1], rx: 140, ry: 165, fill: C.coral, opacity: r1(.32 * fa) }, p);
    el('ellipse', { cx: FING2[0], cy: FING2[1], rx: 140, ry: 165, fill: 'none', stroke: C.coral, 'stroke-width': 5, 'stroke-dasharray': '6 12', opacity: r1(fa) }, p); }
  // the touch chip, wired to the driven row
  const cp = spr(seg(t, V.v5 + 0.3, V.v5 + 0.8));
  if (cp > .01 && t < BACK[0]) { const G2 = g(p, { transform: `translate(150,600) scale(${cp.toFixed(3)})` });
    if (scanning) el('path', { d: `M60,0 L90,0 L90,${960 + drv * P2 - 600} L120,${960 + drv * P2 - 600}`, fill: 'none', stroke: C.sun, 'stroke-width': 6 }, G2);
    for (let i = 0; i < 4; i++) { el('rect', { x: -78, y: -40 + i * 24, width: 20, height: 8, fill: C.creamD }, G2); el('rect', { x: 58, y: -40 + i * 24, width: 20, height: 8, fill: C.creamD }, G2); }
    shaded(G2, 'rect', { x: -62, y: -60, width: 124, height: 120, rx: 14 }, C.n3, '#262B6E', 4, 4);
    text(G2, 0, -8, 'TOUCH', { 'font-size': 20, 'font-weight': 700, fill: C.sun, 'text-anchor': 'middle', 'letter-spacing': 2 });
    text(G2, 0, 22, 'CHIP', { 'font-size': 20, 'font-weight': 700, fill: C.sun, 'text-anchor': 'middle', 'letter-spacing': 2 }); }
  // listening: pings at every crossing of the driven row; crossings under the finger turn coral and stay marked
  if (scanning) {
    for (let i = -4; i <= 4; i++) { const x = 540 + i * P2, y = 960 + drv * P2, q = ((t - SCAN0) % ROWT) / ROWT;
      el('circle', { cx: x, cy: y, r: r1(10 + 26 * q), fill: 'none', stroke: C.cream, 'stroke-width': 3, opacity: r1(1 - q) }, p); }
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const x = 540 + i * P2, y = 960 + j * P2, d = Math.hypot((x - FING2[0]) / 140, (y - FING2[1]) / 165);
      const seen = (t - SCAN0) > (j + 2 + .5) * ROWT; if (d > 1.15 || !seen) continue;
      el('circle', { cx: x, cy: y, r: r1(30 - 8 * d), fill: C.coral }, p); el('circle', { cx: x, cy: y, r: r1(12 - 4 * d), fill: C.cream }, p); }
  }
}
// ───────── level 3: under your fingertip (~1.2 cm): several crossings change; combined → one point; multi-touch
const P3 = 300, F3 = [600, 900], F3b = [880, 1250];
const strength = (x, y, f, s) => Math.exp(-((x - f[0]) ** 2 + (y - f[1]) ** 2) / (2 * s * s));
function level3(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  diamonds(p, 540, 960, P3, P3 / 2 - 16, C.mint, C.blue, [-4, 3], [-5, 5]);
  const fa = eo(seg(t, V.v6 + 0.1, V.v6 + 1.0)), fb = eo(seg(t, V.v6 + 12.4, V.v6 + 13.0));
  const fing = (f, rx, ry, a) => { el('ellipse', { cx: f[0], cy: f[1], rx, ry, fill: C.coral, opacity: r1(.3 * a) }, p);
    el('ellipse', { cx: f[0], cy: f[1], rx, ry, fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '8 14', opacity: r1(a) }, p); };
  if (fa > 0) fing(F3, 290, 330, fa);
  if (fb > 0) fing(F3b, 170, 200, fb);
  // finger width marker: > 7 mm
  const wm = eo(seg(t, V.v6 + 1.0, V.v6 + 1.8)) * (1 - seg(t, V.v6 + 5.8, V.v6 + 6.2));
  if (wm > 0) { const y = F3[1] - 360; el('path', { d: `M${F3[0] - 290},${y}L${r1(F3[0] - 290 + 580 * wm)},${y}`, stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round' }, p);
    for (const x of [F3[0] - 290, F3[0] - 290 + 580 * wm]) el('path', { d: `M${r1(x)},${y - 18}L${r1(x)},${y + 18}`, stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round' }, p); }
  // readings at the crossings (illustrative discs)
  const XS = []; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) XS.push([540 + i * P3, 960 + j * P3]);
  XS.forEach(([x, y], n) => { const s1 = strength(x, y, F3, 230) * spr(seg(t, V.v6 + 3.0 + n * .03, V.v6 + 3.6 + n * .03));
    const s2 = strength(x, y, F3b, 150) * spr(seg(t, V.v6 + 12.8, V.v6 + 13.3)), s = Math.max(s1, s2); if (s < .08) return;
    el('circle', { cx: x, cy: y, r: r1(14 + 50 * s), fill: C.sun, opacity: .9 }, p); el('circle', { cx: x, cy: y, r: r1(6 + 12 * s), fill: C.night }, p); });
  // combined → one point
  const cm = seg(t, V.v6 + 6.5, V.v6 + 7.6), cf = 1 - seg(t, V.v6 + 12.0, V.v6 + 12.4);
  if (cm > 0 && cf > 0) { const top = XS.filter(([x, y]) => strength(x, y, F3, 230) > .3);
    top.forEach(([x, y]) => { for (let i = 1; i < 8; i++) { const s = i / 8; if (s > cm) break; el('circle', { cx: r1(lerp(x, F3[0], s)), cy: r1(lerp(y, F3[1], s)), r: 5, fill: C.cream, opacity: r1(cf) }, p); } }); }
  const tg = (f, a) => { if (a <= .01) return; el('circle', { cx: f[0], cy: f[1], r: r1(34 * a), fill: 'none', stroke: C.cream, 'stroke-width': 7 }, p);
    el('path', { d: `M${f[0] - 56 * a},${f[1]}L${f[0] + 56 * a},${f[1]}M${f[0]},${f[1] - 56 * a}L${f[0]},${f[1] + 56 * a}`, stroke: C.cream, 'stroke-width': 5, 'stroke-linecap': 'round' }, p); };
  tg(F3, spr(seg(t, V.v6 + 7.7, V.v6 + 8.2)) * cf); tg(F3b, spr(seg(t, V.v6 + 13.3, V.v6 + 13.8)));
}
// ───────── level 4: one crossing (~3 mm): a tiny capacitor; its field; your finger disturbs it
function level4(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  const cx = 540, cy = 960, nk = 60;
  // row (mint) wedges left/right, column (blue) wedges up/down
  el('path', { d: `M${cx - 90},${cy - nk}L${cx - 900},${cy - 900}L${cx - 900},${cy + 900}L${cx - 90},${cy + nk}Z`, fill: C.mintD }, p);
  el('path', { d: `M${cx + 90},${cy - nk}L${cx + 900},${cy - 900}L${cx + 900},${cy + 900}L${cx + 90},${cy + nk}Z`, fill: C.mintD }, p);
  el('path', { d: `M${cx - nk},${cy - 90}L${cx - 900},${cy - 900}L${cx + 900},${cy - 900}L${cx + nk},${cy - 90}Z`, fill: C.blueD }, p);
  el('path', { d: `M${cx - nk},${cy + 90}L${cx - 900},${cy + 900}L${cx + 900},${cy + 900}L${cx + nk},${cy + 90}Z`, fill: C.blueD }, p);
  // gaps between electrodes (the wedges must not touch)
  for (const s of [-1, 1]) for (const u of [-1, 1]) el('path', { d: `M${cx + s * 80},${cy + u * 80}L${cx + s * 1000},${cy + u * 1000}`, stroke: C.night, 'stroke-width': 26 }, p);
  // the neck: row passes under, an insulator, the column bridge over
  el('rect', { x: cx - 200, y: cy - nk, width: 400, height: 2 * nk, fill: C.mint }, p);
  shaded(p, 'rect', { x: cx - 80, y: cy - 80, width: 160, height: 160, rx: 18 }, C.cream, C.creamD, 4, 4);
  el('rect', { x: cx - 44, y: cy - 220, width: 88, height: 440, rx: 22, fill: C.blue }, p);
  const lb = eo(seg(t, V.v7 + 2.0, V.v7 + 2.5)) * (1 - seg(t, V.v7 + 8.8, V.v7 + 9.1));
  if (lb > 0) { chip(p, 90, 1250, 190, 'ACROSS', 'row', lb); chip(p, 770, 600, 230, 'DOWN', 'column', lb); }
  // field lines in each quadrant, row edge → column edge
  const fl = eo(seg(t, V.v7 + 6.5, V.v7 + 7.4)), dis = eio(seg(t, V.v7 + 11.2, V.v7 + 12.4)), fin = eio(seg(t, V.v7 + 9.0, V.v7 + 11.2));
  if (fl > 0) for (const s of [-1, 1]) for (const u of [-1, 1]) for (const a of [150, 230, 310]) {
    const near = u < 0 && s > 0 ? 1 : (u < 0 ? .6 : .2), k = dis * near;
    const d = `M${cx + s * a},${cy + u * (nk + 10)} Q${cx + s * a},${cy + u * a} ${cx + s * (nk + 10)},${cy + u * a}`;
    el('path', { d, fill: 'none', stroke: k > .5 ? C.coral : C.sun, 'stroke-width': 6, 'stroke-dasharray': '10 14', 'stroke-dashoffset': r1(-t * 40), 'stroke-linecap': 'round', opacity: r1(fl * (1 - .7 * k)) }, p); }
  // the finger arrives (over the glass) and pulls some field toward itself
  if (fin > 0) { const fx = lerp(620, 640, fin), fy = lerp(-400, 640, fin);
    el('ellipse', { cx: fx, cy: fy, rx: 320, ry: 280, fill: C.coral, opacity: r1(.34 * fin) }, p);
    el('ellipse', { cx: fx, cy: fy, rx: 320, ry: 280, fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '8 14', opacity: r1(fin) }, p);
    if (dis > 0) for (const a of [-200, 0, 200]) el('path', { d: `M${cx + a + 60},${cy - 100} Q${cx + a},${cy - 260} ${r1(lerp(cx + a, fx, .6))},${r1(fy + 120)}`, fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '10 14', 'stroke-dashoffset': r1(t * 40), opacity: r1(dis) }, p); }
  // the reading: a bar that drops when the field is disturbed (illustrative)
  const rd = eo(seg(t, V.v7 + 6.8, V.v7 + 7.4));
  if (rd > 0 && t < BACK[0]) { const G2 = g(p, { transform: 'translate(690,1260)', opacity: r1(rd) });
    el('rect', { x: 0, y: 0, width: 320, height: 110, rx: 18, fill: C.n2 }, G2);
    text(G2, 22, 36, 'READING', { 'font-size': 18, 'font-weight': 600, fill: C.mist, 'letter-spacing': 3 });
    el('rect', { x: 22, y: 58, width: 276, height: 26, rx: 13, fill: C.n3 }, G2);
    el('rect', { x: 22, y: 58, width: r1(276 * (1 - .32 * dis)), height: 26, rx: 13, fill: dis > .5 ? C.coral : C.sun }, G2); }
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
  el('rect', { x: Rg.lx - 10, y: Rg.ly - 46, width: 340, height: 80, rx: 14, fill: C.night }, G2);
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
  { lv: 0, t0: V.v1 + 0.9, t1: V.v1 + 6.9, tag: 'ONE TAP · THE PHONE KNOWS WHERE', big: 'how?', size: 170, sub: 'a hard glass feels your finger?' },
  { lv: 1, t0: V.v2 + 1.3, t1: V.v2 + 3.5, tag: 'FROM THE TOP', big: 'just glass', size: 150 },
  { lv: 1, t0: V.v2 + 3.7, t1: V.v2 + 10.9, tag: 'HIDDEN UNDER THE GLASS', big: 'touch sensor', size: 130, sub: 'a very thin, transparent layer' },
  { lv: 1, t0: V.v3 + 0.3, t1: V.v3 + 6.8, tag: 'THE SCREEN IS A SANDWICH', big: '3 layers', size: 150, sub: 'glass · touch sensor · display (simplified)' },
  { lv: 1, t0: V.v3 + 7.0, t1: RINGS[1].t - .2, tag: 'TRANSPARENT CONDUCTOR', big: 'ITO', size: 170, sub: 'indium tin oxide: conducts, lets light through' },
  { lv: 2, t0: V.v4 + 1.3, t1: V.v4 + 6.6, tag: 'THE SENSOR IS A GRID', big: 'rows × columns', size: 110 },
  { lv: 2, t0: V.v4 + 6.8, t1: V.v4 + 12.6, tag: 'ONE DIAMOND · A COMMON DESIGN', big: '4–8 mm', size: 160 },
  { lv: 2, t0: V.v5 + 0.3, t1: V.v5 + 7.1, tag: 'THE TOUCH CHIP', big: 'send · listen', size: 130, sub: 'signal on one line, listen on the others' },
  { lv: 2, t0: V.v5 + 7.3, t1: RINGS[2].t - .2, tag: 'CROSSING BY CROSSING', big: 'scan', size: 170, sub: 'again and again, nonstop' },
  { lv: 3, t0: V.v6 + 0.3, t1: V.v6 + 6.3, tag: 'A NORMAL FINGER', big: '> 7 mm', size: 160, sub: 'wider than one crossing' },
  { lv: 3, t0: V.v6 + 6.5, t1: V.v6 + 10.0, tag: 'READINGS COMBINED', big: '1 point', size: 160, sub: 'the centre of your touch (simplified)' },
  { lv: 3, t0: V.v6 + 10.2, t1: RINGS[3].t - .2, tag: 'EACH CROSSING READ ON ITS OWN', big: 'multi-touch', size: 130, sub: 'many screens track up to 10 points' },
  { lv: 4, t0: V.v7 + 0.3, t1: V.v7 + 6.3, tag: 'ROW MEETS COLUMN', big: 'a capacitor', size: 130 },
  { lv: 4, t0: V.v7 + 6.5, t1: V.v7 + 10.9, tag: 'CHARGE BETWEEN THEM', big: 'a field', size: 150 },
  { lv: 4, t0: V.v7 + 11.1, t1: V.v7 + 14.0, tag: 'YOUR FINGER CONDUCTS', big: 'field disturbed', size: 105 },
  { lv: 4, t0: V.v7 + 14.2, t1: BACK[0] - .1, tag: 'THE CHANGE · MUTUAL SENSING', big: 'femtofarads', size: 130, sub: '1 fF = 10⁻¹⁵ farad' },
  { lv: 0, t0: V.v8 + 0.3, t1: V.v8 + 7.0, tag: 'THE JOURNEY', big: 'glass → field', size: 130, sub: 'sensor · grid · crossing · field' },
  { lv: 0, t0: V.v8 + 7.2, t1: FILM + 1, tag: 'SUNDAY INSIDE · EP 07', big: 'touch, inside', size: 140 },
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
  const end = eo(seg(t, V.v8 + 9.6, V.v8 + 10.4)), lid = (t % 3.9) < .12 ? Math.sin(Math.PI * (t % 3.9) / .12) : 0;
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
EV.push({ t: TAPS0[0], type: 'pop' }, { t: TAPS0[1], type: 'pop' }, { t: V.v1 + 0.9, type: 'pop' }, { t: V.v2 + 1.5, type: 'whiz', d: 1.7 }, { t: V.v2 + 5.4, type: 'store' },
  { t: V.v3 + 0.3, type: 'lens' }, { t: V.v3 + 2.4, type: 'pop' }, { t: V.v3 + 4.1, type: 'pop' }, { t: V.v3 + 5.6, type: 'pop' }, { t: V.v3 + 6.9, type: 'ok' }, { t: V.v3 + 10.8, type: 'route', d: 1.2 },
  { t: V.v4 + 2.9, type: 'gate' }, { t: V.v4 + 4.4, type: 'gate' }, { t: V.v4 + 9.9, type: 'route', d: .6 }, { t: V.v5 + 0.3, type: 'pop' }, { t: V.v5 + 0.2, type: 'store' },
  { t: V.v6 + 0.1, type: 'whiz', d: .9 }, { t: V.v6 + 1.0, type: 'route', d: .8 }, { t: V.v6 + 6.5, type: 'route', d: 1.1 }, { t: V.v6 + 7.7, type: 'ok' }, { t: V.v6 + 12.4, type: 'whiz', d: .6 }, { t: V.v6 + 13.3, type: 'ok' },
  { t: V.v7 + 2.0, type: 'pop' }, { t: V.v7 + 6.5, type: 'radio', d: 4.2 }, { t: V.v7 + 9.0, type: 'whiz', d: 2.2 }, { t: V.v7 + 11.2, type: 'no' }, { t: V.v7 + 14.3, type: 'store' },
  { t: V.v8 + 8.0, type: 'pop' }, { t: V.v8 + 9.4, type: 'pop' },
  { t: BACK[0], type: 'back', d: BACK[1] - BACK[0] });
for (let k = 0; SCAN0 + k * ROWT < RINGS[2].t + 1.5; k++) EV.push({ t: SCAN0 + k * ROWT, type: k % 5 === 0 ? 'digit' : 'box', i: k % 5 });
for (let i = 0; i < 6; i++) EV.push({ t: V.v6 + 3.0 + i * .12, type: 'digit', i });
window.EV = EV.sort((a, b) => a.t - b.t);
window.TEXTS = () => [];
Promise.all([document.fonts.load('600 40px Jost'), document.fonts.load('700 40px Jost'), document.fonts.load('500 40px Jost'),
  fetch('vo/lines.json').then(r => r.json()).then(a => a.forEach(l => LINES[l.id] = l)), fetch('vo/dur.json').then(r => r.json()).then(x => DURS = x)])
  .then(() => { render(0); window.READY = true; });
