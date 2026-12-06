// Debug Diaries · Sunday Inside EP 05 — "Play → it starts at once: where does the video actually come from?" (CDN, Scale Zoom Explainer, 1080×1920).
// Route: the whole Earth (a far data centre, light in fibre, the long round trip) → your city (a copy kept near you: the CDN)
// → your ISP's building (racks of Netflix Open Connect cache servers) → one server (off-peak fill at night)
// → inside its drive (the video cut into ~6 s chunks, each kept in many qualities; the player picks a quality per chunk)
// → pull back through every ring to the Earth (nearby copy · small chunks · right quality).
// Sources: CommScope white paper "Latency in optical fiber systems" (light is ~1.5× slower in fibre; latency 5 µs per km);
// Netflix Open Connect Overview (OCAs inside ISP networks and at IXPs; proactive caching; off-peak fill windows);
// Netflix "How Netflix works with ISPs around the globe…" (2016-03-17: Open Connect delivers 100 % of Netflix video traffic;
// appliances in close to 1,000 locations; copying done during off-peak hours); Apple "HLS Authoring Specification for Apple
// Devices" (7.5 target durations SHOULD be 6 s; 9.9 MUST provide multiple bit rates of video).
// SIMPLIFIED on screen: map, Earth and buildings are illustrative; the 10,000 km → 50 ms line is a worked example (5 µs × km);
// chunks are drawn as tiles; quality picks and speeds are illustrative; field-of-view values are approximate.
// Guide: Kanchu (lemo/inside-kit/guide.js). Engine pieces from Lemo-Opuscar flat-space-explainer.
const S0 = [W / 2, H / 2];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eo = x => 1 - Math.pow(1 - clamp(x), 3);
const spr = x => { x = clamp(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
// ───────── timing (from vo/dur.json: v1 6.86 · v2 13.34 · v3 12.63 · v4 9.77 · v5 11.06 · v6 10.25 · v7 11.02 · v8 9.53)
const VO = [['v1', 1.0], ['v2', 8.6], ['v3', 24.4], ['v4', 39.5], ['v5', 51.7], ['v6', 65.2], ['v7', 75.9], ['v8', 88.3]];
const V = Object.fromEntries(VO);
const DIVES = [[22.3, 23.9], [37.4, 39.0], [49.6, 51.2], [63.1, 64.7]], BACK = [87.3, 90.1], FILM = 100.5, NL = 4;
function depth(t) {
  if (t >= BACK[0]) return NL * (1 - eio(seg(t, BACK[0], BACK[1])));
  let d = 0; for (const [a, b] of DIVES) d += eio(seg(t, a, b)); return d;
}
// ───────── next-stop rings (in each level's own frame)
const YOU = [660, 1000], DC = [330, 660];
const ISP = [700, 820], HOME = [400, 1170];
const RINGS = [
  { x: YOU[0], y: YOU[1], r: 62, tag: 'NEXT STOP', label: 'Your city', lx: 640, ly: 1240, t: V.v2 + 11.9 },
  { x: ISP[0], y: ISP[1], r: 96, tag: 'NEXT STOP', label: 'ISP building', lx: 560, ly: 560, t: V.v3 + 11.0 },
  { x: 640, y: 905, r: 56, tag: 'NEXT STOP', label: 'One server', lx: 600, ly: 1190, t: V.v4 + 8.4 },
  { x: 415, y: 930, r: 64, tag: 'NEXT STOP', label: 'Inside a drive', lx: 520, ly: 1290, t: V.v5 + 10.0 },
];
const FOV = [14000000, 20000, 10, 0.7, 0.08];   // metres across the frame (approximate)
const REACH = 1102;
// ───────── level 0: the whole Earth, a far data centre and you
function level0(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  stars(p, 5, 260, (x, y) => Math.hypot(x - 540, y - 860) < 420);
  stars(p, 6, 120, () => false);
  halo(p, 540, 860, 430, 470);
  const E = { cx: 540, cy: 860, r: 390 };
  twoTone(p, 'circle', E, 22, 22, (G, sh) => {
    el('circle', { ...E, fill: sh ? C.blueD : C.blue }, G);
    const land = sh ? C.mintD : C.mint;
    el('path', { d: blobPath([[200, 560], [330, 520], [420, 600], [400, 700], [300, 760], [210, 700]]), fill: land }, G);
    el('path', { d: blobPath([[520, 760], [640, 720], [760, 760], [800, 860], [700, 920], [660, 1080], [610, 960], [540, 880]]), fill: land }, G);
    el('path', { d: blobPath([[780, 1000], [880, 980], [910, 1060], [830, 1120], [770, 1080]]), fill: land }, G);
    el('path', { d: blobPath([[300, 980], [400, 1010], [420, 1110], [330, 1150], [270, 1060]]), fill: land }, G);
    el('path', { d: blobPath([[420, 520], [560, 500], [660, 560], [600, 620], [470, 610]]), fill: sh ? C.creamD : C.cream }, G);
  });
  // the far data centre: a cream block with blue slots
  const dc = spr(seg(t, V.v2 + 3.2, V.v2 + 3.7));
  if (dc > .01) { const G2 = g(p, { transform: `translate(${DC[0]},${DC[1]}) scale(${dc.toFixed(3)})` });
    halo(G2, 0, 0, 40, 58); shaded(G2, 'rect', { x: -30, y: -24, width: 60, height: 48, rx: 8 }, C.cream, C.creamD, 4, 4);
    for (let k = 0; k < 3; k++) el('rect', { x: -20, y: -16 + k * 13, width: 40, height: 7, rx: 3, fill: C.blueD }, G2);
    const w = eo(seg(t, V.v2 + 3.6, V.v2 + 4.2)), G3 = g(G2, { 'clip-path': clipOf('rect', { x: -60, y: -150, width: 400 * w, height: 90 }) });
    el('rect', { x: -60, y: -146, width: 330, height: 80, rx: 14, fill: C.night }, G3);
    text(G3, -44, -118, 'ORIGINAL COPY', { 'font-size': 18, 'font-weight': 600, fill: C.sun, 'letter-spacing': 3 });
    text(G3, -44, -82, 'Far data centre', { 'font-size': 32, 'font-weight': 600, fill: C.cream }); }
  // you: a small phone marker in India
  halo(p, YOU[0], YOU[1], 20, 32); el('circle', { cx: YOU[0], cy: YOU[1], r: 13, fill: C.cream }, p); el('circle', { cx: YOU[0], cy: YOU[1], r: 7, fill: C.coral }, p);
  // light in fibre: dots walk the long cable there and back
  const A = DC, B = YOU, mid = [520, 560];
  const at = s => { const u = 1 - s; return [u * u * A[0] + 2 * u * s * mid[0] + s * s * B[0], u * u * A[1] + 2 * u * s * mid[1] + s * s * B[1]]; };
  const go = seg(t, V.v2 + 5.3, V.v2 + 8.8), rt = seg(t, V.v2 + 10.2, V.v2 + 13.0);
  if (go > 0 && t < V.v2 + 9.6) for (let i = 0; i < 14; i++) { const s = clamp(go * 1.4 - i * .03); if (s <= 0 || s >= 1) continue; const [x, y] = at(s);
    el('circle', { cx: r1(x), cy: r1(y), r: 6, fill: C.sun }, p); }
  if (rt > 0 && t < V.v2 + 13.3) for (let i = 0; i < 10; i++) { const ph = (rt * 2 + i / 10) % 2, s = ph < 1 ? 1 - ph : ph - 1; const [x, y] = at(s);
    el('circle', { cx: r1(x), cy: r1(y), r: 5, fill: ph < 1 ? C.cream : C.sun }, p); }
  // after the pull-back: a nearby copy glows next to you, the far one fades to a ghost route
  const nb = spr(seg(t, V.v8 + 1.4, V.v8 + 1.9));
  if (t > BACK[1] && nb > .01) { const G2 = g(p, { transform: `translate(${YOU[0] + 70},${YOU[1] - 60}) scale(${nb.toFixed(3)})` });
    halo(G2, 0, 0, 30, 44); shaded(G2, 'rect', { x: -22, y: -18, width: 44, height: 36, rx: 7 }, C.sun, C.sunD, 3, 3);
    el('path', { d: 'M-6,-9 L9,0 L-6,9 Z', fill: C.night }, G2);
    for (let i = 0; i < 4; i++) { const s = ((t * .8 + i / 4) % 1); el('circle', { cx: r1(lerp(-20, -64, s)), cy: r1(lerp(18, 56, s)), r: 4, fill: C.sun }, G2); } }
}
// ───────── level 1: your city (~20 km across): a copy arrives at the ISP building near your home
function house(p, x, y) { shaded(p, 'rect', { x: x - 46, y: y - 30, width: 92, height: 70, rx: 10 }, C.coral, C.coralD, 5, 5);
  el('path', { d: `M${x - 60},${y - 26} L${x},${y - 78} L${x + 60},${y - 26} Z`, fill: C.creamD }, p);
  el('rect', { x: x - 14, y: y + 4, width: 28, height: 36, rx: 6, fill: C.night }, p); }
function level1(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  const R = rng(55);
  for (let y = -600; y < 2500; y += 130) for (let x = -600; x < 1700; x += 130) { const k = R(); if (k < .12) continue;
    el('rect', { x: x + 16, y: y + 16, width: 98, height: 98, rx: 16, fill: k < .25 ? C.n3 : C.n2 }, p); }
  el('path', { d: 'M-600,1420 C 200,1300 600,1560 1700,1380 L1700,1480 C 600,1660 200,1400 -600,1520 Z', fill: C.blueD }, p);
  for (let y = -600; y < 2500; y += 130) el('rect', { x: -1400, y: y - 3, width: W + 2800, height: 6, fill: '#2A2F70' }, p);
  for (let x = -600; x < 1700; x += 130) el('rect', { x: x - 3, y: -1400, width: 6, height: H + 2800, fill: '#2A2F70' }, p);
  // the long road to the far data centre (off frame, top left)
  el('path', { d: `M${ISP[0]},${ISP[1]} L-300,-300`, stroke: C.n3, 'stroke-width': 14, 'stroke-linecap': 'round' }, p);
  text(p, 120, 560, '← far data centre', { 'font-size': 26, 'font-weight': 500, fill: C.mist, transform: 'rotate(42 120 560)' });
  // your home and the short road to the ISP building
  el('path', { d: `M${HOME[0]},${HOME[1]} L${HOME[0]},${ISP[1] + 120} L${ISP[0]},${ISP[1] + 120} L${ISP[0]},${ISP[1]}`, fill: 'none', stroke: C.n3, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  house(p, HOME[0], HOME[1]); text(p, HOME[0], HOME[1] + 88, 'you', { 'font-size': 30, 'font-weight': 600, fill: C.cream, 'text-anchor': 'middle' });
  // the ISP building
  halo(p, ISP[0], ISP[1], 110, 140);
  shaded(p, 'rect', { x: ISP[0] - 70, y: ISP[1] - 80, width: 140, height: 160, rx: 14 }, C.cream, C.creamD, 6, 6);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) el('rect', { x: ISP[0] - 50 + c * 36, y: ISP[1] - 62 + r * 34, width: 24, height: 20, rx: 4, fill: C.blueD }, p);
  el('rect', { x: ISP[0] - 4, y: ISP[1] - 120, width: 8, height: 42, fill: C.creamD }, p); el('circle', { cx: ISP[0], cy: ISP[1] - 124, r: 9, fill: C.coral }, p);
  text(p, ISP[0] + 92, ISP[1] + 70, 'your ISP', { 'font-size': 28, 'font-weight': 600, fill: C.cream });
  // the copy flies in from the far data centre and lands in the building
  const cp = eio(seg(t, V.v3 + 2.0, V.v3 + 3.6));
  if (cp > 0) { const x = lerp(-120, ISP[0] + 40, cp), y = lerp(-100, ISP[1] - 30, cp), G2 = g(p, { transform: `translate(${r1(x)},${r1(y)})` });
    shaded(G2, 'rect', { x: -34, y: -26, width: 68, height: 52, rx: 9 }, C.sun, C.sunD, 4, 4); el('path', { d: 'M-9,-13 L13,0 L-9,13 Z', fill: C.night }, G2); }
  // and from there, short trips to your home
  const sh = seg(t, V.v3 + 4.0, V.v3 + 30);
  if (sh > 0) { const pts = [[ISP[0], ISP[1]], [ISP[0], ISP[1] + 120], [HOME[0], ISP[1] + 120], [HOME[0], HOME[1]]];
    const L = [120, ISP[0] - HOME[0], HOME[1] - ISP[1] - 120], tot = L[0] + L[1] + L[2];
    for (let i = 0; i < 6; i++) { let s = ((t - V.v3 - 4.0) * .45 + i / 6) % 1 * tot, k = 0; while (k < 2 && s > L[k]) { s -= L[k]; k++; }
      const f = s / L[k], x = lerp(pts[k][0], pts[k + 1][0], f), y = lerp(pts[k][1], pts[k + 1][1], f); el('circle', { cx: r1(x), cy: r1(y), r: 7, fill: C.sun }, p); } }
}
// ───────── level 2: inside the ISP building (~10 m across), racks; one rack is Netflix's Open Connect cache
const RX = [150, 395, 640, 885];
function level2(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.n2 }, p);
  el('rect', { x: -1400, y: 1300, width: W + 2800, height: 1600, fill: C.n3 }, p);
  for (let x = -400; x < 1500; x += 120) el('rect', { x, y: 1300, width: 6, height: 1600, fill: C.n2 }, p);
  // overhead cable tray
  el('rect', { x: -1400, y: 520, width: W + 2800, height: 26, rx: 8, fill: C.n3 }, p);
  const lit = spr(seg(t, V.v4 + 2.6, V.v4 + 3.1));
  RX.forEach((x, i) => { const oc = i === 2;
    el('rect', { x: x - 8, y: 546, width: 6, height: 40, fill: C.mist }, p);
    shaded(p, 'rect', { x: x - 100, y: 580, width: 200, height: 730, rx: 16 }, oc ? C.blueD : C.n3, oc ? '#2E4FB8' : '#262B6E', 8, 8);
    for (let k = 0; k < 12; k++) { const y = 610 + k * 56; const on = oc && lit > .01;
      el('rect', { x: x - 80, y, width: 160, height: 40, rx: 7, fill: on ? C.cream : '#3A4090' }, p);
      el('circle', { cx: x + 62, cy: y + 20, r: 6, fill: on ? C.mint : C.mist }, p);
      if (on) el('rect', { x: x - 68, y: y + 15, width: 80, height: 10, rx: 5, fill: C.creamD }, p); } });
  if (lit > .01) { const G2 = g(p, { transform: `translate(${RX[2]},1350) scale(${lit.toFixed(3)})` });
    el('rect', { x: -130, y: 0, width: 260, height: 60, rx: 16, fill: C.night }, G2);
    text(G2, 0, 40, 'Netflix cache', { 'font-size': 28, 'font-weight': 600, fill: C.sun, 'text-anchor': 'middle' }); }
  // all video flows out of this rack, down the line to homes
  const fl = seg(t, V.v4 + 7.3, V.v4 + 7.8);
  if (fl > 0) for (let i = 0; i < 12; i++) { const s = ((t - V.v4 - 7.3) * .5 + i / 12) % 1;
    el('circle', { cx: r1(RX[2] + 110 + 40 * Math.sin(i)), cy: r1(lerp(640, 1290, s)), r: r1(6 * fl), fill: C.sun }, p); }
}
// ───────── level 3: one cache server (~70 cm across): drive bays fill at night
const BAYS = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) BAYS.push([170 + c * 245, 780 + r * 150]);
const FILLED0 = [1, 4, 6, 11], FILLN = [0, 2, 3, 5, 7, 8, 9, 10];
function level3(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  stars(p, 77, 60, (x, y) => y > 600 && y < 1300);
  // the moon: the internet is quiet
  const mn = spr(seg(t, V.v5 + 2.2, V.v5 + 2.7));
  if (mn > .01) { const G2 = g(p, { transform: `translate(880,560) scale(${mn.toFixed(3)})` });
    halo(G2, 0, 0, 62, 84); el('circle', { cx: 0, cy: 0, r: 46, fill: C.cream }, G2); el('circle', { cx: 22, cy: -14, r: 40, fill: C.n3 }, G2);
    text(G2, -150, 10, 'internet quiet', { 'font-size': 26, 'font-weight': 500, fill: C.mist, 'text-anchor': 'end' }); }
  shaded(p, 'rect', { x: 50, y: 680, width: 980, height: 520, rx: 26 }, C.cream, C.creamD, 10, 10);
  el('rect', { x: 80, y: 702, width: 920, height: 22, rx: 8, fill: C.creamD }, p);
  const fi = seg(t, V.v5 + 5.0, V.v5 + 8.4);
  BAYS.forEach(([x, y], i) => { el('rect', { x: x - 100, y: y - 52, width: 200, height: 112, rx: 12, fill: C.n3 }, p);
    const j = FILLN.indexOf(i), on = FILLED0.includes(i) ? 1 : j >= 0 ? eo(seg(fi, j / 8, j / 8 + .14)) : 0;
    if (on > 0) { const G2 = g(p, { 'clip-path': clipOf('rect', { x: x - 90, y: y - 42, width: 180, height: 92, rx: 8 }) });
      const dy = (1 - on) * -100;
      shaded(G2, 'rect', { x: x - 86, y: y - 38 + dy, width: 172, height: 84, rx: 8 }, i % 3 ? C.blue : C.coral, i % 3 ? C.blueD : C.coralD, 4, 4);
      el('path', { d: `M${x - 12},${y - 14 + dy} L${x + 16},${y + 4 + dy} L${x - 12},${y + 22 + dy} Z`, fill: C.cream }, G2); }
    el('circle', { cx: x + 84, cy: y + 46, r: 5, fill: on > .5 ? C.mint : C.mist }, p); });
  // streams of tiles arriving from above while filling
  if (fi > 0 && fi < 1) FILLN.forEach((i, j) => { const u = seg(fi, j / 8 - .14, j / 8); if (u <= 0 || u >= 1) return; const [x, y] = BAYS[i];
    el('rect', { x: x - 20, y: r1(lerp(380, y - 40, eo(u))), width: 40, height: 28, rx: 6, fill: C.sun }, p); });
}
// ───────── level 4: inside the drive (~8 cm): one episode as ~6 s chunks, each in four qualities; the player picks per chunk
const NC = 7, CX0 = 200, CW = 100, CG = 17, Q = ['1080p', '720p', '480p', '240p'], QY = [640, 780, 920, 1060];
const PICK = [0, 0, 3, 2, 1, 0, 0], PT = i => V.v7 + 0.8 + i * 1.3;
function level4(p, t) {
  el('rect', { x: -1400, y: -1400, width: W + 2800, height: H + 2800, fill: C.night }, p);
  for (const r of [900, 760, 620]) el('circle', { cx: 540, cy: 880, r, fill: r === 760 ? C.n2 : C.night, stroke: C.n2, 'stroke-width': 3 }, p);
  el('circle', { cx: 540, cy: 880, r: 90, fill: C.n3 }, p);
  const cut = eio(seg(t, V.v6 + 2.9, V.v6 + 3.7)), stk = eio(seg(t, V.v6 + 7.9, V.v6 + 9.0));
  // one long file before the cut, then chunks; then each chunk grows a column of qualities
  for (let i = 0; i < NC; i++) { const x = CX0 + i * (CW + CG * cut) - (1 - cut) * 0, w = CW + CG * (1 - cut);
    for (let q = 0; q < 4; q++) { if (q > 0 && stk <= 0) continue;
      const yq = lerp(920, QY[q], stk), base = q === 0 ? 1 : stk; if (q === 0 && stk > 0 && false) continue;
      const shade = [[C.blue, C.blueD], [C.mint, C.mintD], [C.sunD, '#D9862A'], [C.coral, C.coralD]][stk > 0 ? q : 0];
      const picked = t >= PT(i) && t < BACK[0] && stk >= 1 && PICK[i] === q;
      if (picked) el('rect', { x: x - 10, y: yq - 58, width: CW + 20, height: 116, rx: 16, fill: C.cream }, p);
      shaded(p, 'rect', { x: r1(x), y: r1(yq - 48), width: r1(w), height: 96, rx: 12 }, shade[0], shade[1], 4, 4);
      // inner detail gets coarser with lower quality
      const n = stk >= 1 ? [6, 4, 3, 2][q] : 6;
      for (let k = 0; k < n; k++) el('rect', { x: r1(x + 10 + k * (w - 20) / n), y: yq - 34, width: r1((w - 20) / n - 6), height: 10, rx: 4, fill: C.night }, p); } }
  if (stk > 0) Q.forEach((q, i) => { const a = eo(seg(t, V.v6 + 8.6 + i * .1, V.v6 + 9.0 + i * .1)); if (a > 0) text(p, 180, QY[i] + 10, q, { 'font-size': 28, 'font-weight': 600, fill: C.cream, 'text-anchor': 'end', opacity: 1 }); });
  // "6 s" under every chunk
  const lb = eo(seg(t, V.v6 + 6.0, V.v6 + 6.5)) * (1 - seg(t, V.v6 + 7.8, V.v6 + 8.0));
  if (lb > 0) for (let i = 0; i < NC; i++) text(p, r1(CX0 + i * (CW + CG) + CW / 2), 1020, '6 s', { 'font-size': r1(32 * lb), 'font-weight': 700, fill: C.sun, 'text-anchor': 'middle' });
  // the player's path through the grid, and a speed bar
  if (stk >= 1 && t >= PT(0) && t < BACK[0]) { let d = '';
    for (let i = 0; i < NC; i++) { if (t < PT(i)) break; const x = CX0 + i * (CW + CG) + CW / 2, y = QY[PICK[i]]; d += (d ? 'L' : 'M') + `${x},${y}`; }
    el('path', { d, fill: 'none', stroke: C.night, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
    el('path', { d, fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
    const sp = 1 - .78 * eio(seg(t, V.v7 + 2.9, V.v7 + 3.3)) + .78 * eio(seg(t, V.v7 + 6.4, V.v7 + 6.9)), col = sp < .6 ? C.coral : C.mint;
    const G4 = g(p, { transform: 'translate(600,1240)' });
    el('rect', { x: -330, y: -52, width: 660, height: 104, rx: 24, fill: C.n2 }, G4);
    text(G4, -306, -14, 'YOUR SPEED →', { 'font-size': 20, 'font-weight': 600, fill: C.mist, 'letter-spacing': 3 });
    el('rect', { x: -306, y: 8, width: 612, height: 22, rx: 11, fill: C.n3 }, G4);
    el('rect', { x: -306, y: 8, width: r1(612 * sp), height: 22, rx: 11, fill: col }, G4); }
  // the file label before the cut
  if (cut < 1) text(p, 540, 1030, 'one episode = one file?', { 'font-size': 30, 'font-weight': 500, fill: C.mist, 'text-anchor': 'middle', opacity: 1 - cut });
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
  { lv: 0, t0: V.v1 + 1.0, t1: V.v2 + 6.8, tag: 'YOU HIT PLAY ▶', big: 'from where?', size: 140 },
  { lv: 0, t0: V.v2 + 7.2, t1: RINGS[0].t - .2, tag: 'LIGHT IN FIBRE · COMMSCOPE', big: '5 µs / km', size: 140, sub: 'e.g. 10,000 km ≈ 50 ms, one way' },
  { lv: 1, t0: V.v3 + 4.9, t1: V.v3 + 8.6, tag: 'CONTENT DELIVERY NETWORK', big: 'CDN', size: 160, sub: 'a copy near you' },
  { lv: 1, t0: V.v3 + 8.9, t1: DIVES[1][0] - .1, tag: 'NETFLIX CACHE LOCATIONS · NETFLIX, 2016', big: '~1,000', size: 160, sub: 'places worldwide' },
  { lv: 2, t0: V.v4 + 5.6, t1: V.v4 + 7.1, tag: "NETFLIX'S OWN CACHE SERVERS", big: 'Open Connect', size: 124 },
  { lv: 2, t0: V.v4 + 7.3, t1: DIVES[2][0] - .1, tag: 'NETFLIX VIDEO VIA OPEN CONNECT · 2016', big: '100%', size: 160 },
  { lv: 3, t0: V.v5 + 0.4, t1: V.v5 + 8.6, tag: 'ONE SERVER · LIMITED SPACE', big: 'not all fits', size: 130 },
  { lv: 3, t0: V.v5 + 8.9, t1: DIVES[3][0] - .1, tag: 'NETFLIX OPEN CONNECT', big: 'off-peak fill', size: 124 },
  { lv: 4, t0: V.v6 + 5.9, t1: V.v6 + 8.7, tag: 'SEGMENT LENGTH · APPLE HLS SPEC', big: '~6 s chunks', size: 124 },
  { lv: 4, t0: V.v6 + 9.0, t1: V.v7 + 2.6, tag: 'HLS SPEC: MULTIPLE BIT RATES', big: 'many qualities', size: 116 },
  { lv: 4, t0: V.v7 + 2.9, t1: V.v7 + 7.9, tag: 'ADAPTIVE BITRATE · PER CHUNK', big: 'speed → quality', size: 110 },
  { lv: 4, t0: V.v7 + 8.1, t1: BACK[0] - .1, tag: 'THE TRADE', big: 'blur, not buffer', size: 112 },
  { lv: 0, t0: V.v8 + 1.4, t1: V.v8 + 6.0, tag: 'THE SECRET', big: 'near · small · right', size: 96, sub: 'nearby copy · ~6 s chunks · quality per chunk' },
  { lv: 0, t0: V.v8 + 6.3, t1: FILM + 1, tag: 'SUNDAY INSIDE · EP 05', big: 'play → instant', size: 120 },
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
      text(G2, 88, 1764 + dy, q.hg, { 'font-size': 38, 'font-weight': 600, fill: C.cream, ...(q.hg.length > 44 ? { textLength: 930, lengthAdjust: 'spacingAndGlyphs' } : {}) });
      text(G2, 88, 1806 + dy, q.en, { 'font-size': 27, 'font-weight': 500, fill: C.mist, ...(q.en.length > 62 ? { textLength: 930, lengthAdjust: 'spacingAndGlyphs' } : {}) }); } }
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
EV.push({ t: V.v2 + 3.2, type: 'pop' }, { t: V.v2 + 5.3, type: 'light', d: 3.5 }, { t: V.v2 + 7.2, type: 'reveal' }, { t: V.v2 + 10.2, type: 'light', d: 2.8 },
  { t: V.v3 + 2.0, type: 'whiz', d: 1.6 }, { t: V.v3 + 3.6, type: 'pop' }, { t: V.v3 + 4.9, type: 'reveal' }, { t: V.v3 + 8.9, type: 'reveal' },
  { t: V.v4 + 2.6, type: 'rack' }, { t: V.v4 + 7.3, type: 'reveal' }, { t: V.v5 + 2.2, type: 'moon' });
FILLN.forEach((i, j) => EV.push({ t: V.v5 + 5.0 + 3.4 * j / 8, type: 'fill', j }));
EV.push({ t: V.v5 + 8.9, type: 'reveal' }, { t: V.v6 + 2.9, type: 'cut' }, { t: V.v6 + 6.0, type: 'reveal' }, { t: V.v6 + 7.9, type: 'stack' }, { t: V.v7 + 2.9, type: 'drop' }, { t: V.v7 + 6.4, type: 'rise' });
PICK.forEach((q, i) => EV.push({ t: PT(i), type: 'pick', q }));
EV.push({ t: V.v8 + 1.4, type: 'reveal' }, { t: BACK[0], type: 'back', d: BACK[1] - BACK[0] });
window.EV = EV.sort((a, b) => a.t - b.t);
window.TEXTS = () => [];
Promise.all([document.fonts.load('600 40px Jost'), document.fonts.load('700 40px Jost'), document.fonts.load('500 40px Jost'),
  fetch('vo/lines.json').then(r => r.json()).then(a => a.forEach(l => LINES[l.id] = l)), fetch('vo/dur.json').then(r => r.json()).then(x => DURS = x)])
  .then(() => { render(0); window.READY = true; });
