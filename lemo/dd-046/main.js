// Debug Diaries #046 "The Missing Filter" — Rogers outage, 8 Jul 2022. Style: precise-mechanism (Canvas 2D flat cel).
// Deterministic: everything is a function of t. Voice phrase times from tighten.py drive every cue.
const cv = document.getElementById('c'), X = cv.getContext('2d');
const W = 1080, H = 1920;
const COL = {ground: '#F3F0EA', neutral: '#DDD8CF', ink: '#25282D', energy: '#E6B94F', trans: '#79B09F', ctrl: '#8A97D4', acc: '#E8472A', mid: '#8C8A86'};
const DUR = 78.7; window.DUR = DUR;

// ---------- helpers ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => x * x * (3 - 2 * x);
const eo = x => 1 - Math.pow(1 - x, 3);
const lerp = (a, b, k) => a + (b - a) * k;
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rgb = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return rgb([lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]); };
const shade = (h, f) => { const A = hex(h); return rgb([A[0] * f, A[1] * f * 1.0, A[2] * Math.min(1.1, f * 1.06)]); };
const outl = h => { const A = hex(h), I = hex(COL.ink); return rgb([0, 1, 2].map(i => lerp(A[i] * .52, I[i], .28))); };
function hash(n) { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

// ---------- timeline (voice phrase starts) ----------
const P = [0.06, 8.307, 18.84, 34.609, 46.086, 67.817];
const T = {
  phoneDie: 1.22, cardDie: 3.29, e911Die: 4.6, how: 5.6,
  rogers: 8.307, n12: 12.216, n26: 14.144,
  follow: 18.84, route: 20.574, dist: 23.022, filter: 25.433, n10k: 26.948, core: 29.34, traffic: 30.426, dials: 32.472,
  five: 34.609, phase: 35.432, crash: 38.061, suspect: 40.68, cyber: 41.49, no: 42.498, inside: 43.531,
  removed: 46.086, flood: 48.841, n900: 50.297, nolimit: 52.727, twist: 55.209, staff: 56.209, sim: 59.187, h14: 61.601,
  rollback: 64.176, restart: 65.607,
  lesson: 67.817, dam: 70.231, ask: 71.303, holds: 73.522, follow2: 75.914,
};
const SUBS = [
  [0.06, "You're in Canada."], [1.221, 'Morning. You pick up your phone: no signal.'],
  [3.288, "Card fails at the shop. 9-1-1 won't connect…"], [5.6, 'How did a whole country go offline at once?'],
  [8.307, 'This was Rogers,'], [9.227, "Canada's biggest telecom company. 8 July 2022."],
  [12.216, 'Over 12 million customers,'], [14.144, 'about 26 hours'], [16.11, 'without phone or internet.'],
  [18.84, "Let's follow one route:"], [20.574, 'one entry for a path on the internet.'],
  [23.022, 'First it reaches a distribution router,'], [25.433, 'where a filter sits,'],
  [26.948, 'letting only the needed routes through: about 10,000.'], [29.34, 'Then it reaches the core router,'],
  [30.426, "which runs the whole network's traffic."],
  [34.609, 'Around 5 a.m.,'], [35.432, 'phase 6 of the upgrade ran,'], [38.061, 'and the core routers crashed within minutes.'],
  [40.68, 'First suspect:'], [41.49, 'a cyber attack?'], [42.498, 'Rogers said no.'],
  [43.531, "The trouble didn't come from outside."], [44.101, 'It came from inside.'],
  [46.086, 'During a config cleanup, that filter got removed.'], [48.841, 'Now not 10,000:'],
  [50.297, 'over 900,000 routes poured into the core,'], [52.727, 'and the core had no overload limit.'],
  [55.209, 'The twist:'], [56.209, "engineers also talked over Rogers' own network,"],
  [59.187, 'so SIM cards from other carriers had to be sent.'], [61.601, 'Finding the cause took about 14 hours.'],
  [64.176, 'Then the change was rolled back,'], [65.607, 'and routers restarted, site by site.'],
  [67.817, 'That filter was a small piece of config,'], [70.231, 'but it was the dam.'],
  [71.303, 'Before you remove something as "cleanup",'], [73.522, "ask what it's holding back."],
  [75.914, 'Follow Debug Diaries.'],
];

// ---------- world model ----------
const HOP = {x: 540, y: 470};
const VALVE = {x0: 330, x1: 750, y0: 640, y1: 820};
const FIL = {y: 722, h: 22, x0: 372, x1: 708};
const CORE = {x0: 230, x1: 850, y0: 900, y1: 1200};
const M = 7;
const GEARS = [{x: 420, y: 1060, z: 24}, {x: 420 + M * (24 + 16) / 2, y: 1060, z: 16}, {x: 420 + M * (24 + 16) / 2 + M * (16 + 12) / 2, y: 1060, z: 12}];
const DIALS = [{x: 230, label: 'PHONE'}, {x: 430, label: 'CARD'}, {x: 630, label: '9-1-1'}, {x: 860, label: "ENGINEERS'"}];
const DIAL_Y = 1305, DIAL_R = 58;

// gear speed (revolutions of the driver per second): dead → running (before) → crash → restart
function speed(t) {
  if (t < T.follow) return 0;
  if (t < T.crash) return .22 * ease(seg(t, T.follow, T.follow + .8));
  if (t < T.restart) return .22 * (1 - ease(seg(t, T.crash, T.crash + .7)));
  return .22 * ease(seg(t, T.restart, T.restart + 1.4));
}
const ANG = []; { let a = 0; for (let i = 0; i <= DUR * 120 + 2; i++) { ANG.push(a); a += speed(i / 120) / 120; } }
const driverRev = t => ANG[clamp(Math.round(t * 120), 0, ANG.length - 1)];

// state helpers
const coreAlive = t => (t >= T.follow && t < T.crash + .5) || t >= T.restart;
const dialDie = [T.phoneDie, T.cardDie, T.e911Die, 0];
function dialVal(i, t) { // 0..1 needle
  if (i === 3) { if (t < T.twist) return -1; if (t < T.restart) return 0; }
  if (t < T.follow) return t < dialDie[i] ? .72 + .04 * Math.sin(t * 9 + i) : .72 * (1 - eo(seg(t, dialDie[i], dialDie[i] + .5)));
  if (t < T.crash) return .72 * ease(seg(t, T.dials - .2 + i * .25, T.dials + .6 + i * .25)) + .03 * Math.sin(t * 7 + i);
  if (t < T.restart + .6 * i) return .72 * (1 - eo(seg(t, T.crash + .6 + i * .35, T.crash + 1.2 + i * .35)));
  return .72 * eo(seg(t, T.restart + .6 * i, T.restart + .6 * i + .7)) + .03 * Math.sin(t * 7 + i);
}
const dialDead = (i, t) => { const v = dialVal(i, t); return v >= 0 && v < .2 && (t < T.follow || t > T.crash); };
function load(t) { // route-table load 0..1.3 (1 = capacity)
  if (t < T.follow) return 1.25;
  if (t < T.flood) return .24 * ease(seg(t, T.follow, T.n10k)) + (t > T.crash ? .04 : 0);
  if (t < T.rollback) return lerp(.25, 1.28, eo(seg(t, T.flood, T.n900 + .6)));
  return lerp(1.28, .24, ease(seg(t, T.rollback, T.restart + .4)));
}
function routesIn(t) {
  if (t < T.n10k) return 0;
  if (t < T.flood) return 10000;
  if (t < T.rollback) return Math.round(lerp(10000, 900000, eo(seg(t, T.flood, T.n900 + .3))) / 1000) * 1000;
  return 10000;
}
const fmt = n => n.toLocaleString('en-US');

// ---------- camera (world → screen), viewport is the machine window ----------
const VIEW = {y0: 360, y1: 1395};
const CAM = [ // [moveStart, arrive, cx, cy, s]
  [0, 0, 430, 1290, 1.6],
  [8.0, 9.4, 540, 890, .98],
  [18.6, 20.2, 540, 560, 1.5],
  [22.6, 24.0, 540, 740, 1.55],
  [28.9, 30.3, 540, 1060, 1.4],
  [31.9, 33.2, 540, 890, .98],
  [37.6, 38.4, 540, 1070, 1.3],
  [40.2, 41.2, 540, 890, .98],
  [45.7, 46.9, 660, 760, 1.25],
  [48.6, 50.0, 560, 900, 1.0],
  [52.3, 53.3, 470, 1010, 1.45],
  [54.9, 56.0, 560, 900, .94],
  [63.9, 65.0, 540, 890, .98],
  [67.5, 72.5, 540, 880, .93],
];
function cam(t) {
  let c = CAM[0];
  let cur = {cx: c[2], cy: c[3], s: c[4]};
  for (let i = 1; i < CAM.length; i++) {
    const k = CAM[i]; if (t < k[0]) break;
    const e = ease(seg(t, k[0], k[1]));
    cur = {cx: lerp(cur.cx, k[2], e), cy: lerp(cur.cy, k[3], e), s: lerp(cur.s, k[4], e)};
  }
  return cur;
}
let CS = {cx: 540, cy: 880, s: 1};
const vcy = (VIEW.y0 + VIEW.y1) / 2;
const toS = (x, y) => [540 + (x - CS.cx) * CS.s, vcy + (y - CS.cy) * CS.s];

// ---------- drawing primitives ----------
function poly(pts) { X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.closePath(); }
function cel(fill, lw = 2.2) { X.fillStyle = fill; X.fill(); X.lineWidth = lw; X.strokeStyle = outl(fill.startsWith('#') ? fill : COL.neutral); X.stroke(); }
function rr(x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }
function hatchRect(x, y, w, h, col) {
  X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
  X.fillStyle = col; X.fillRect(x, y, w, h);
  X.strokeStyle = shade(col, .72); X.lineWidth = 1.6;
  for (let k = -h; k < w + h; k += 11) { X.beginPath(); X.moveTo(x + k, y + h); X.lineTo(x + k + h, y); X.stroke(); }
  X.restore(); X.strokeStyle = outl(col); X.lineWidth = 2.2; X.strokeRect(x, y, w, h);
}
function gearPath(g, rot) {
  const r = M * g.z / 2, ra = r + M * .9, rd = r - M * 1.15, n = g.z; X.beginPath();
  for (let i = 0; i < n; i++) {
    const a0 = rot + i * 2 * Math.PI / n, w = 2 * Math.PI / n;
    const pts = [[rd, a0], [rd, a0 + w * .12], [ra, a0 + w * .3], [ra, a0 + w * .55], [rd, a0 + w * .73]];
    pts.forEach(([rad, a], j) => { const px = g.x + rad * Math.cos(a), py = g.y + rad * Math.sin(a); (i || j) ? X.lineTo(px, py) : X.moveTo(px, py); });
  }
  X.closePath();
}
function drawGear(g, rot, col) {
  gearPath(g, rot); X.fillStyle = col; X.fill(); X.lineWidth = 2; X.strokeStyle = outl(col); X.stroke();
  const r = M * g.z / 2;
  X.beginPath(); X.arc(g.x, g.y, r * .62, 0, 7); X.fillStyle = shade(col, .86); X.fill();
  for (let k = 0; k < 4; k++) { const a = rot + k * Math.PI / 2; X.beginPath(); X.arc(g.x + Math.cos(a) * r * .38, g.y + Math.sin(a) * r * .38, r * .13, 0, 7); X.fillStyle = COL.ground; X.fill(); X.strokeStyle = outl(col); X.lineWidth = 1.5; X.stroke(); }
  X.beginPath(); X.arc(g.x, g.y, 9, 0, 7); X.fillStyle = COL.neutral; X.fill(); X.strokeStyle = outl(COL.neutral); X.stroke();
}
function chip(x, y, col, s = 1) {
  rr(x - 15 * s, y - 9 * s, 30 * s, 18 * s, 4 * s); X.fillStyle = col; X.fill(); X.lineWidth = 1.6; X.strokeStyle = outl(col); X.stroke();
  X.fillStyle = shade(col, .8); X.fillRect(x - 9 * s, y - 2 * s, 18 * s, 4 * s);
}
// dye: draw grey version, then the coloured version inside a growing circle from origin
function dyed(t0, ox, oy, drawFn, maxR = 700) {
  const r = (window.__t - t0) * 900;
  if (r <= 0) { drawFn(false); return; }
  if (r >= maxR) { drawFn(true); return; }
  drawFn(false);
  X.save(); X.beginPath(); X.arc(ox, oy, r, 0, 7); X.clip(); drawFn(true); X.restore();
  X.beginPath(); X.arc(ox, oy, r, 0, 7); X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 6; X.save(); X.clip(); X.stroke(); X.restore();
}

// ---------- the machine ----------
function drawMachine(t) {
  X.save(); X.translate(540, vcy); X.scale(CS.s, CS.s); X.translate(-CS.cx, -CS.cy);
  // contact shadow
  X.fillStyle = 'rgba(37,40,45,.06)'; X.beginPath(); X.ellipse(540, 1390, 420, 22, 0, 0, 7); X.fill();
  const lit = t >= T.follow;
  // pipes
  const pipe = (x, y0, y1, col) => { X.fillStyle = col; X.fillRect(x - 26, y0, 52, y1 - y0); X.strokeStyle = outl(col); X.lineWidth = 2.2; X.strokeRect(x - 26, y0, 52, y1 - y0); X.fillStyle = shade(col, .86); X.fillRect(x + 8, y0, 18, y1 - y0); };
  pipe(540, 530, VALVE.y0, COL.neutral);
  dyed(T.core, 540, 900, on => pipe(540, VALVE.y1, CORE.y0, on ? COL.trans : COL.neutral), 200);
  // hopper
  dyed(T.follow, HOP.x, 540, on => {
    const c = on ? COL.energy : COL.neutral;
    poly([[HOP.x - 190, 395], [HOP.x + 190, 395], [HOP.x + 52, 535], [HOP.x - 52, 535]]); cel(c);
    poly([[HOP.x + 60, 395], [HOP.x + 190, 395], [HOP.x + 52, 535], [HOP.x + 20, 535]]); X.fillStyle = shade(c, .85); X.fill();
    // chips resting in hopper
    for (let k = 0; k < 14; k++) { const cx = HOP.x - 140 + (k % 7) * 46 + (k > 6 ? 20 : 0), cy = 415 + (k > 6 ? 26 : 0); if (Math.abs(cx - HOP.x) < 160 - (cy - 400) * .9) chip(cx, cy, on ? '#F0CF7E' : '#E8E4DC', .9); }
  }, 260);
  // valve body (section cut: hatched walls)
  const vw = 26;
  X.fillStyle = '#FAF8F4'; X.fillRect(VALVE.x0, VALVE.y0, VALVE.x1 - VALVE.x0, VALVE.y1 - VALVE.y0);
  hatchRect(VALVE.x0, VALVE.y0, vw, VALVE.y1 - VALVE.y0, COL.neutral);
  hatchRect(VALVE.x1 - vw, VALVE.y0, vw, VALVE.y1 - VALVE.y0, COL.neutral);
  hatchRect(VALVE.x0, VALVE.y0, 210 - 26 - 0, vw, COL.neutral); hatchRect(540 + 26, VALVE.y0, VALVE.x1 - 566, vw, COL.neutral);
  hatchRect(VALVE.x0, VALVE.y1 - vw, 184, vw, COL.neutral); hatchRect(566, VALVE.y1 - vw, VALVE.x1 - 566, vw, COL.neutral);
  // filter slot (empty rails always visible)
  X.strokeStyle = outl(COL.neutral); X.lineWidth = 2; X.setLineDash([8, 6]);
  X.strokeRect(FIL.x0 - 6, FIL.y - 4, FIL.x1 - FIL.x0 + 12, FIL.h + 8); X.setLineDash([]);
  // chips: normal flow + flood (drawn before the filter plate)
  drawChips(t);
  drawFilter(t);
  // core housing
  X.fillStyle = '#FAF8F4'; X.fillRect(CORE.x0, CORE.y0, CORE.x1 - CORE.x0, CORE.y1 - CORE.y0);
  const cw = 28;
  hatchRect(CORE.x0, CORE.y0, cw, CORE.y1 - CORE.y0, COL.neutral); hatchRect(CORE.x1 - cw, CORE.y0, cw, CORE.y1 - CORE.y0, COL.neutral);
  hatchRect(CORE.x0, CORE.y0, 540 - 26 - CORE.x0, cw, COL.neutral); hatchRect(566, CORE.y0, CORE.x1 - 566, cw, COL.neutral);
  hatchRect(CORE.x0, CORE.y1 - cw, CORE.x1 - CORE.x0, cw, COL.neutral);
  // gears
  const rev = driverRev(t);
  const rots = [rev * 2 * Math.PI, -rev * 2 * Math.PI * 24 / 16 + Math.PI / 16, rev * 2 * Math.PI * 24 / 12];
  const gearCol = (tt) => (tt >= T.restart ? (tt < T.restart + 2.5 ? 'dye2' : COL.trans) : (tt >= T.core && tt < T.crash + .6 ? COL.trans : COL.neutral));
  const crashedFlash = t >= T.crash && t < T.restart;
  GEARS.forEach((g, i) => {
    const draw = on => drawGear(g, rots[i], on ? COL.trans : (crashedFlash && i === 0 && false ? COL.acc : COL.neutral));
    if (t >= T.restart) dyed(T.restart + i * .45, g.x, g.y, draw, 160);
    else if (t >= T.core && t < T.crash + .6) dyed(T.core + .25 * i, 540, 900, draw, 900);
    else draw(false);
  });
  // gauge (route table load)
  drawGauge(t);
  // overload limit slot (empty)
  const sl = {x: 262, y: 930, w: 92, h: 52};
  X.setLineDash([7, 5]); X.strokeStyle = t >= T.nolimit && t < T.twist + 1 ? COL.acc : outl(COL.neutral); X.lineWidth = t >= T.nolimit && t < T.twist + 1 ? 3.5 : 2;
  X.strokeRect(sl.x, sl.y, sl.w, sl.h); X.setLineDash([]);
  // flood pile inside core
  drawPile(t);
  // shafts + dials
  DIALS.forEach((d, i) => {
    if (i === 3 && t < T.twist) return;
    const appear = i === 3 ? eo(seg(t, T.twist, T.twist + .6)) : 1;
    X.globalAlpha = appear;
    const sh = i === 3 ? '#C9C4BA' : COL.neutral;
    X.fillStyle = sh; X.fillRect(d.x - 7, CORE.y1, 14, DIAL_Y - DIAL_R - CORE.y1); X.strokeStyle = outl(sh); X.lineWidth = 1.6; X.strokeRect(d.x - 7, CORE.y1, 14, DIAL_Y - DIAL_R - CORE.y1);
    drawDial(d, i, t);
    X.globalAlpha = 1;
  });
  drawSims(t);
  X.restore();
}

function drawFilter(t) {
  // state: present (neutral) → explained (accent) → present → removed (lifted out, accent) → back (trans)
  let dx = 0, dy = 0, rot = 0, col = COL.neutral;
  if (t >= T.filter && t < T.core) col = COL.acc;
  if (t >= T.removed && t < T.rollback) {
    const k = eo(seg(t, T.removed + .2, T.removed + 1.4)); dx = 300 * k; dy = -150 * k; rot = -.12 * k; col = COL.acc;
    if (t > T.twist) col = mix(COL.acc, COL.neutral, .0);
  }
  if (t >= T.rollback) { const k = 1 - ease(seg(t, T.rollback, T.rollback + 1.0)); dx = 300 * k; dy = -150 * k; rot = -.12 * k; col = COL.trans; }
  if (t < T.follow) col = COL.neutral, dx = 300, dy = -150, rot = -.12; // in the hook/stakes the outage state: filter already out
  X.save(); X.translate((FIL.x0 + FIL.x1) / 2 + dx, FIL.y + FIL.h / 2 + dy); X.rotate(rot);
  const w = FIL.x1 - FIL.x0;
  rr(-w / 2, -FIL.h / 2, w, FIL.h, 4); X.fillStyle = col; X.fill(); X.lineWidth = 2.2; X.strokeStyle = outl(col); X.stroke();
  for (let k = 0; k < 14; k++) { X.beginPath(); X.arc(-w / 2 + 18 + k * (w - 36) / 13, 0, 4.2, 0, 7); X.fillStyle = shade(col, .72); X.fill(); }
  X.restore();
}

function drawChips(t) {
  // normal flow while the core runs (before)
  if (t >= T.follow + 1.5 && t < T.crash + .2) {
    for (let k = 0; k < 80; k++) {
      const ts = T.follow + 1.2 + k * .42; const age = t - ts; if (age < 0 || age > 4.2) continue;
      const pass = hash(k) < .34, y0 = 540, yF = FIL.y - 12;
      let x = 540 + (hash(k + 9) - .5) * 30, y = y0 + age * 150, a = 1;
      if (y > yF) {
        if (pass) { y = y0 + age * 150; if (y > 980) continue; }
        else { const over = (y - yF) / 150; y = yF; x = 540 + (hash(k + 3) > .5 ? 1 : -1) * Math.min(150, over * 220) * (.5 + hash(k + 5) * .6); a = clamp(1.6 - over); }
      }
      X.globalAlpha = a * (t > T.crash ? 1 - seg(t, T.crash, T.crash + .2) : 1); chip(x, y, COL.energy, .8); X.globalAlpha = 1;
    }
  }
  // the protagonist route
  if (t >= T.follow && t < T.dials + 1.2) {
    const K = [[T.follow, 540, 470], [T.route + .4, 540, 560], [T.filter - .6, 540, FIL.y - 16], [T.n10k, 540, FIL.y - 16], [T.n10k + .7, 540, FIL.y + 40], [T.core, 540, 880], [T.traffic, 540, 960], [T.traffic + 1.0, 504, 1060], [T.dials + 1.2, 430, 1250]];
    let x = K[0][1], y = K[0][2];
    for (let i = 1; i < K.length; i++) { if (t >= K[i - 1][0]) { const e = ease(seg(t, K[i - 1][0], K[i][0])); x = lerp(K[i - 1][1], K[i][1], e); y = lerp(K[i - 1][2], K[i][2], e); } }
    X.globalAlpha = 1 - seg(t, T.dials + .7, T.dials + 1.2);
    X.beginPath(); X.arc(x, y, 30, 0, 7); X.strokeStyle = COL.ink; X.lineWidth = 2; X.setLineDash([5, 5]); X.stroke(); X.setLineDash([]);
    chip(x, y, COL.energy, 1.2); X.globalAlpha = 1;
    window.__hero = [x, y];
  } else window.__hero = null;
  // flood
  if (t >= T.flood && t < T.restart) {
    const end = t > T.rollback ? 1 - seg(t, T.rollback, T.rollback + .6) : 1;
    for (let k = 0; k < 500; k++) {
      const ts = T.flood + k * .045; const age = t - ts; if (age < 0) continue;
      const cyc = (age % 1.6); const x = 540 + (hash(k) - .5) * 40 + Math.sin(k + age * 3) * 6, y = 470 + cyc * 330;
      if (y > 905) continue;
      X.globalAlpha = end; chip(x, y, COL.energy, .75); X.globalAlpha = 1;
    }
  }
}

function pileLevel(t) {
  if (t < T.flood + .4) return 0;
  if (t < T.rollback) return eo(seg(t, T.flood + .4, T.twist));
  return 1 - ease(seg(t, T.rollback + .3, T.restart + .3));
}
function drawPile(t) {
  const L = pileLevel(t); if (L <= 0) return;
  const top = lerp(CORE.y1 - 28, CORE.y0 + 34, L);
  X.save(); X.beginPath(); X.rect(CORE.x0 + 28, top - 12, CORE.x1 - CORE.x0 - 56, CORE.y1 - 28 - top + 12); X.clip();
  let n = 0;
  for (let row = 0; row < 18; row++) for (let col = 0; col < 19; col++) {
    const x = CORE.x0 + 40 + col * 30 + (row % 2) * 15 + (hash(row * 31 + col) - .5) * 8;
    const y = CORE.y1 - 40 - row * 15 + (hash(row * 17 + col + 3) - .5) * 5;
    if (y < top) continue;
    chip(x, y, hash(row * 7 + col) > .5 ? COL.energy : '#EDC970', .78); n++;
  }
  X.restore();
}

function drawGauge(t) {
  const g = {x: 770, y: 980, r: 50};
  const on = t >= T.core;
  const c = on || t < T.follow ? COL.ctrl : COL.neutral;
  X.beginPath(); X.arc(g.x, g.y, g.r, 0, 7); X.fillStyle = '#FBFAF7'; X.fill(); X.lineWidth = 6; X.strokeStyle = c; X.stroke();
  // scale arc: safe part + red zone
  const a0 = Math.PI * .8, a1 = Math.PI * 2.2, aCap = lerp(a0, a1, 1 / 1.3);
  X.lineWidth = 7; X.beginPath(); X.arc(g.x, g.y, g.r - 12, a0, aCap); X.strokeStyle = shade(COL.ctrl, .9); X.stroke();
  X.beginPath(); X.arc(g.x, g.y, g.r - 12, aCap, a1); X.strokeStyle = COL.acc; X.stroke();
  const v = clamp(load(t) / 1.3) + (load(t) > 1 ? .015 * Math.sin(t * 40) : 0);
  const a = lerp(a0, a1, v);
  X.beginPath(); X.moveTo(g.x, g.y); X.lineTo(g.x + Math.cos(a) * (g.r - 8), g.y + Math.sin(a) * (g.r - 8)); X.strokeStyle = load(t) > 1 ? COL.acc : COL.ink; X.lineWidth = 4; X.stroke();
  X.beginPath(); X.arc(g.x, g.y, 6, 0, 7); X.fillStyle = COL.ink; X.fill();
}

function drawDial(d, i, t) {
  const v = dialVal(i, t), dead = dialDead(i, t);
  const c = dead ? COL.acc : (t >= T.dials || (t < T.follow && !dead) ? COL.ctrl : COL.neutral);
  const ring = (t >= T.follow && t < T.dials + i * .25) ? COL.neutral : c;
  X.beginPath(); X.arc(d.x, DIAL_Y, DIAL_R, 0, 7); X.fillStyle = '#FBFAF7'; X.fill(); X.lineWidth = 8; X.strokeStyle = ring; X.stroke();
  X.lineWidth = 2; X.strokeStyle = outl(ring); X.beginPath(); X.arc(d.x, DIAL_Y, DIAL_R + 4, 0, 7); X.stroke();
  for (let k = 0; k <= 8; k++) { const a = lerp(Math.PI * .8, Math.PI * 2.2, k / 8); X.beginPath(); X.moveTo(d.x + Math.cos(a) * (DIAL_R - 18), DIAL_Y + Math.sin(a) * (DIAL_R - 18)); X.lineTo(d.x + Math.cos(a) * (DIAL_R - 10), DIAL_Y + Math.sin(a) * (DIAL_R - 10)); X.strokeStyle = COL.mid; X.lineWidth = 2; X.stroke(); }
  const a = lerp(Math.PI * .8, Math.PI * 2.2, clamp(v));
  X.beginPath(); X.moveTo(d.x, DIAL_Y); X.lineTo(d.x + Math.cos(a) * (DIAL_R - 14), DIAL_Y + Math.sin(a) * (DIAL_R - 14)); X.strokeStyle = dead ? COL.acc : COL.ink; X.lineWidth = 4.5; X.stroke();
  X.beginPath(); X.arc(d.x, DIAL_Y, 6, 0, 7); X.fillStyle = COL.ink; X.fill();
  X.font = '700 21px Plex'; X.textAlign = 'center'; X.fillStyle = dead ? COL.acc : COL.ink;
  X.fillText(d.label, d.x, DIAL_Y + DIAL_R + 34);
  if (i === 3) { X.font = '700 17px Plex'; X.fillText('PHONES', d.x, DIAL_Y + DIAL_R + 56); }
  X.textAlign = 'left';
}

function drawSims(t) {
  if (t < T.sim || t > T.rollback + 1) return;
  for (let k = 0; k < 2; k++) {
    const e = eo(seg(t, T.sim + k * .3, T.sim + .9 + k * .3));
    const x = lerp(1200, 905 + k * 34, e), y = 1175 - k * 12;
    X.save(); X.translate(x, y); X.rotate(-.1 + k * .14);
    poly([[-26, -36], [16, -36], [26, -26], [26, 36], [-26, 36]]); cel(COL.ctrl);
    rr(-12, -8, 24, 20, 3); X.fillStyle = COL.energy; X.fill(); X.strokeStyle = outl(COL.energy); X.lineWidth = 1.5; X.stroke();
    X.restore();
  }
}

// ---------- labels with leaders (screen space, anchored to projected points) ----------
function label(t, t0, t1, wx, wy, tx, ty, name, line, col = COL.ink, dot = COL.ink) {
  const a = seg(t, t0, t0 + .35) * (1 - seg(t, t1 - .3, t1)); if (a <= 0) return;
  const [px, py] = toS(wx, wy);
  if (py < VIEW.y0 || py > VIEW.y1) return;
  X.save(); X.globalAlpha = a;
  const k = eo(seg(t, t0, t0 + .4));
  const ly = lerp(py, ty - 14, k);
  X.font = '650 34px Inter'; const tw = Math.max(X.measureText(name).width, (X.font = '500 23px Inter', X.measureText(line || '').width));
  const ex = px > tx + tw ? tx + tw + 10 : (px < tx ? tx - 10 : tx + tw / 2);
  X.textAlign = 'left';
  X.fillStyle = 'rgba(243,240,234,.94)'; X.fillRect(tx - 8, ty - 40, tw + 16, line ? 80 : 50);
  X.font = '650 34px Inter'; X.fillStyle = col; X.fillText(name, tx, ty - 4);
  if (line) { X.font = '500 23px Inter'; X.fillStyle = '#5B5A57'; X.fillText(line, tx, ty + 28); }
  const lx2 = lerp(px, ex, k);
  X.beginPath(); X.moveTo(px, py); X.lineTo(lx2, ly); X.strokeStyle = COL.ink; X.lineWidth = 2; X.stroke();
  X.beginPath(); X.arc(px, py, 6, 0, 7); X.fillStyle = dot; X.fill(); X.strokeStyle = COL.ink; X.lineWidth = 1.5; X.stroke();
  X.textAlign = 'left'; X.restore();
}

// ---------- screen text ----------
function headline(t, t0, t1, lines, opt = {}) {
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .25, t1)); if (a <= 0) return;
  X.save(); X.globalAlpha = a;
  const up = (1 - eo(seg(t, t0, t0 + .45))) * 26;
  let y = opt.y || 205;
  lines.forEach(L => {
    X.font = L.f || '650 60px Inter'; X.fillStyle = L.c || COL.ink; X.textAlign = L.al || 'left';
    X.fillText(L.s, L.x || 70, y + up); y += L.lh || 72;
  });
  X.textAlign = 'left'; X.restore();
}
function strike(t, t0, x0, x1, y) {
  const k = eo(seg(t, t0, t0 + .35)); if (k <= 0) return;
  X.beginPath(); X.moveTo(x0, y); X.lineTo(lerp(x0, x1, k), y); X.strokeStyle = COL.ink; X.lineWidth = 6; X.stroke();
}

function drawText(t) {
  // P1 hook
  headline(t, 0.06, T.how, [{s: 'No signal.', c: t > T.phoneDie ? COL.ink : COL.mid}, {s: 'No card payment. No 9-1-1.', f: '650 50px Inter', c: t > T.cardDie ? COL.ink : '#BDB9B1'}]);
  headline(t, T.how, T.rogers, [{s: 'A whole country,', f: '650 58px Inter'}, {s: 'offline at once. How?', f: '650 58px Inter', c: COL.acc}]);
  // P2 stakes
  headline(t, T.rogers, T.n12, [{s: 'ROGERS · CANADA', f: '700 30px Plex', c: COL.mid, lh: 74}, {s: 'Biggest telecom.', f: '650 62px Inter', lh: 66}, {s: '8 July 2022', f: '650 44px Inter', c: '#5B5A57'}], {y: 190});
  if (t >= T.n12 && t < T.follow) {
    const a = seg(t, T.n12, T.n12 + .3) * (1 - seg(t, T.follow - .3, T.follow));
    X.save(); X.globalAlpha = a;
    X.font = '700 128px Inter'; X.fillStyle = COL.ink; X.fillText('12M+', 70, 300);
    X.font = '500 26px Inter'; X.fillStyle = '#5B5A57'; X.fillText('customers · phone + internet', 74, 342);
    const b = seg(t, T.n26, T.n26 + .3);
    X.globalAlpha = a * b; X.font = '700 128px Inter'; X.fillStyle = COL.acc; X.textAlign = 'right'; X.fillText('~26 h', 1010, 300);
    X.font = '500 26px Inter'; X.fillStyle = '#5B5A57'; X.fillText('to restore', 1006, 342); X.textAlign = 'left';
    X.restore();
  }
  // P3 follow one route
  headline(t, T.follow, T.five, [{s: 'FIG. 2 · BEFORE THE UPGRADE', f: '700 26px Plex', c: COL.mid, lh: 64}, {s: 'Follow one route.', f: '650 60px Inter'}], {y: 190});
  if (t >= T.n10k && t < T.five) {
    const a = seg(t, T.n10k, T.n10k + .3) * (1 - seg(t, T.five - .3, T.five));
    X.save(); X.globalAlpha = a; X.font = '700 30px Plex'; X.fillStyle = COL.ink; X.fillText('ROUTES INTO CORE: ' + fmt(routesIn(t)), 70, 322); X.restore();
  }
  // P4 break + wrong guess
  headline(t, T.five, T.suspect, [{s: '04:58 EDT · UPGRADE PHASE 6 / 7', f: '700 28px Plex', c: COL.mid, lh: 74}, {s: t >= T.crash ? 'Core routers: crashed.' : 'Phase 6 runs…', f: '650 60px Inter', c: t >= T.crash ? COL.acc : COL.ink}], {y: 190});
  if (t >= T.suspect && t < T.removed) {
    const a = seg(t, T.suspect, T.suspect + .3) * (1 - seg(t, T.removed - .3, T.removed));
    X.save(); X.globalAlpha = a;
    X.font = '700 28px Plex'; X.fillStyle = COL.mid; X.fillText('FIRST SUSPECT', 70, 190);
    X.font = '650 66px Inter'; X.fillStyle = t >= T.no ? '#9C9890' : COL.ink; X.fillText('Cyber attack?', 70, 268);
    X.restore();
    X.save(); X.globalAlpha = a; strike(t, T.no, 64, 520, 247);
    if (t >= T.no) { X.globalAlpha = a * seg(t, T.no, T.no + .3); X.font = '650 44px Inter'; X.fillStyle = COL.ink; X.fillText('No.', 560, 262); }
    if (t >= T.inside) { X.globalAlpha = a * seg(t, T.inside, T.inside + .3); X.font = '650 44px Inter'; X.fillStyle = COL.acc; X.fillText('It came from inside.', 70, 336); }
    X.restore();
  }
  // P5 root cause, twist, fix
  headline(t, T.removed, T.nolimit, [{s: 'FIG. 3 · CONFIG CLEANUP', f: '700 26px Plex', c: COL.mid, lh: 64}, {s: 'The filter got removed.', f: '650 58px Inter', c: COL.acc}], {y: 190});
  if (t >= T.flood && t < T.twist) {
    const a = seg(t, T.flood, T.flood + .3) * (1 - seg(t, T.twist - .3, T.twist));
    X.save(); X.globalAlpha = a; X.font = '700 30px Plex'; X.fillStyle = COL.ink; X.fillText('ROUTES INTO CORE', 70, 300);
    X.font = '700 64px Plex'; X.fillStyle = routesIn(t) > 20000 ? COL.acc : COL.ink; X.fillText(fmt(routesIn(t)) + (t > T.n900 ? '+' : ''), 70, 366); X.restore();
  }
  headline(t, T.nolimit, T.twist, [{s: 'No overload limit.', f: '650 58px Inter'}], {y: 205});
  headline(t, T.twist, T.h14, [{s: 'TWIST', f: '700 28px Plex', c: COL.acc, lh: 64}, {s: "Engineers' phones ran", f: '650 54px Inter', lh: 62}, {s: 'on the same core.', f: '650 54px Inter'}], {y: 190});
  if (t >= T.h14 && t < T.rollback) {
    const a = seg(t, T.h14, T.h14 + .3) * (1 - seg(t, T.rollback - .3, T.rollback));
    X.save(); X.globalAlpha = a; X.font = '700 128px Inter'; X.fillStyle = COL.ink; X.fillText('~14 h', 70, 300);
    X.font = '500 28px Inter'; X.fillStyle = '#5B5A57'; X.fillText('just to find the cause', 74, 344); X.restore();
  }
  headline(t, T.rollback, T.lesson, [{s: 'FIX', f: '700 28px Plex', c: COL.trans, lh: 64}, {s: 'Change rolled back.', f: '650 56px Inter', lh: 64}, {s: 'Routers restarted on site.', f: '650 44px Inter', c: shade(COL.trans, .7)}], {y: 190});
  // P6 takeaway
  headline(t, T.lesson, T.ask, [{s: 'A small piece of config.', f: '650 60px Inter', lh: 74}, {s: 'It was the dam.', f: '650 60px Inter', c: t >= T.dam ? COL.trans : '#BDB9B1'}], {y: 205});
  headline(t, T.ask, T.follow2 + .2, [{s: 'Before "cleanup",', f: '650 58px Inter', lh: 70}, {s: 'ask what it holds back.', f: '650 58px Inter', c: t >= T.holds ? COL.trans : '#BDB9B1'}], {y: 205});

  // machine labels (anchored)
  label(t, 0.3, T.rogers, 230, 1305 - 58, 380, 520, 'Outputs', 'what you saw: dead dials', COL.ink, COL.ctrl);
  label(t, T.rogers + 1.2, T.follow, 540, 1060, 700, 1240, 'Core', 'stopped', COL.acc, COL.acc);
  if (window.__hero && t < T.dist) { const [hx, hy] = window.__hero; label(t, T.route, T.dist, hx, hy, 760, 520, 'ROUTE', 'one path entry', COL.ink, COL.energy); }
  label(t, T.dist, T.core, VALVE.x1 - 20, VALVE.y0 + 30, 800, 640, 'Distribution', 'router', COL.ink, COL.neutral);
  label(t, T.filter, T.core, FIL.x0 + 20, FIL.y + 10, 90, 960, 'FILTER', 'lets only needed routes in', COL.acc, COL.acc);
  label(t, T.core, T.five, CORE.x0 + 14, CORE.y0 + 40, 90, 560, 'Core router', 'runs all traffic', COL.ink, COL.trans);
  label(t, T.crash, T.suspect, 770, 980, 640, 470, 'Route table', 'over capacity', COL.acc, COL.acc);
  label(t, T.removed + 1.0, T.flood + 1.5, FIL.x1 + 260, FIL.y - 150, 760, 520, 'ACL FILTER', 'removed in cleanup', COL.acc, COL.acc);
  label(t, T.nolimit, T.twist, 308, 956, 90, 560, 'OVERLOAD LIMIT', 'slot empty: none set', COL.acc, COL.acc);
  label(t, T.sim, T.h14, 920, 1170, 700, 690, 'SIM cards', 'from other carriers', COL.ink, COL.ctrl);
  label(t, T.rollback + .6, T.restart, FIL.x0 + 20, FIL.y + 10, 90, 560, 'Filter back', '', shade(COL.trans, .7), COL.trans);
}

// ---------- title block: tag, progress, figure line ----------
const STAGES = ['IMPACT', 'INVESTIGATE', 'CLUE', 'ROOT CAUSE', 'FIX'];
const STAGE_T = [0, T.follow, T.five, T.removed, T.rollback];
function drawFrame(t) {
  X.font = '700 26px Plex'; X.fillStyle = COL.ink; X.fillText('DEBUG DIARIES · #046', 70, 96);
  X.textAlign = 'right'; X.fillStyle = COL.mid; X.font = '400 22px Plex'; X.fillText('ROGERS · 8 JUL 2022', 1010, 96); X.textAlign = 'left';
  X.fillStyle = COL.ink; X.fillRect(70, 116, 940, 2);
  // title block with progress cells
  const y = 1420, h = 86, x0 = 70, w = 940;
  X.strokeStyle = COL.ink; X.lineWidth = 2.5; X.strokeRect(x0, y, w, h);
  X.font = '400 16px Plex'; X.fillStyle = COL.mid; X.fillText('DWG. 046 · THE MISSING FILTER · MODEL ILLUSTRATIVE', x0 + 10, y + 22);
  X.fillStyle = COL.ink; X.fillRect(x0, y + 32, w, 1.5);
  let st = 0; STAGE_T.forEach((s, i) => { if (t >= s) st = i; });
  const cw = w / 5;
  STAGES.forEach((s, i) => {
    const cx = x0 + i * cw;
    if (i) { X.fillStyle = COL.ink; X.fillRect(cx, y + 32, 1.5, h - 32); }
    const active = i === st, done = i < st;
    if (active) { X.fillStyle = i === 3 ? COL.acc : i === 4 ? COL.trans : COL.ink; X.fillRect(cx + 3, y + 36, cw - 6, h - 39); }
    X.font = '700 19px Plex'; X.textAlign = 'center';
    X.fillStyle = active ? COL.ground : done ? COL.ink : '#A8A49C';
    X.fillText((done ? '✓ ' : '') + s, cx + cw / 2, y + 68);
    X.textAlign = 'left';
  });
}

// ---------- subtitles (bottom left, no plate) ----------
function wrap(s, maxW) { const words = s.split(' '); const out = []; let cur = ''; for (const w of words) { const n = cur ? cur + ' ' + w : w; if (X.measureText(n).width > maxW && cur) { out.push(cur); cur = w; } else cur = n; } if (cur) out.push(cur); return out; }
function drawSubs(t) {
  let cur = null; for (let i = 0; i < SUBS.length; i++) if (t >= SUBS[i][0]) cur = SUBS[i];
  if (!cur || t > DUR - .3) return;
  X.font = '600 42px Inter'; const lines = wrap(cur[1], 930);
  X.fillStyle = COL.ink; lines.forEach((l, i) => X.fillText(l, 70, 1610 + i * 54));
}

// ---------- follow card (title block landing) ----------
function drawFollow(t) {
  const k = eo(seg(t, T.follow2, T.follow2 + .6)); if (k <= 0) return;
  const y = lerp(1920, 560, k);
  X.fillStyle = COL.ground; X.fillRect(0, y - 40, W, 1920);
  X.fillStyle = COL.ink; X.fillRect(70, y - 40, 940, 3);
  X.strokeStyle = COL.ink; X.lineWidth = 3; X.strokeRect(110, y + 40, 860, 640);
  X.fillRect(110, y + 140, 860, 2); X.fillRect(110, y + 480, 860, 2); X.fillRect(540, y + 480, 2, 200);
  X.font = '700 24px Plex'; X.fillStyle = COL.mid; X.fillText('TITLE', 136, y + 100);
  X.font = '650 50px Inter'; X.fillStyle = COL.ink; X.fillText('Debug Diaries', 290, y + 106);
  X.font = '700 24px Plex'; X.fillStyle = COL.mid; X.fillText('FOLLOW', 136, y + 200);
  X.font = '700 112px Inter'; X.fillStyle = COL.ink; X.fillText('Follow', 136, y + 330);
  X.font = '650 54px Inter'; X.fillStyle = shade(COL.trans, .75); X.fillText('@debugdiaries.io', 140, y + 420);
  X.font = '700 22px Plex'; X.fillStyle = COL.mid; X.fillText('DWG.', 136, y + 530); X.fillText('NEXT', 566, y + 530);
  X.font = '650 40px Inter'; X.fillStyle = COL.ink; X.fillText('#046', 136, y + 600); X.fillText('a new bug daily', 566, y + 600);
  // colour key
  [[COL.energy, 'routes'], [COL.trans, 'core'], [COL.ctrl, 'outputs'], [COL.acc, 'filter']].forEach(([c, n], i) => {
    X.beginPath(); X.arc(160 + i * 210, y + 760, 14, 0, 7); X.fillStyle = c; X.fill(); X.font = '400 24px Plex'; X.fillStyle = COL.ink; X.fillText(n, 184 + i * 210, y + 768);
  });
}

// ---------- render ----------
function render(t) {
  window.__t = t;
  CS = cam(t);
  X.fillStyle = COL.ground; X.fillRect(0, 0, W, H);
  X.save(); X.beginPath(); X.rect(0, VIEW.y0, W, VIEW.y1 - VIEW.y0); X.clip();
  drawMachine(t);
  X.restore();
  drawText(t);
  drawFrame(t);
  drawSubs(t);
  drawFollow(t);
}
window.render = render;

// sound / cue events
window.EV = [
  ...[T.phoneDie, T.cardDie, T.e911Die].map(t => ({t, type: 'fall'})),
  {t: T.rogers, type: 'pull'}, {t: T.n12, type: 'num'}, {t: T.n26, type: 'num'},
  {t: T.follow, type: 'dye'}, {t: T.route, type: 'note', n: 0}, {t: T.dist, type: 'swish'}, {t: T.filter, type: 'clack'},
  {t: T.n10k, type: 'note', n: 2}, {t: T.core, type: 'dye'}, {t: T.dials, type: 'dye'},
  {t: T.five, type: 'tick'}, {t: T.phase, type: 'tick'}, {t: T.crash, type: 'crash'},
  ...[0, 1, 2].map(i => ({t: T.crash + .6 + i * .35, type: 'fall'})),
  {t: T.suspect, type: 'note', n: 1}, {t: T.no, type: 'strike'}, {t: T.inside, type: 'note', n: 3},
  {t: T.removed + .2, type: 'lift'}, {t: T.flood, type: 'flood', d: T.rollback - T.flood},
  {t: T.n900, type: 'num'}, {t: T.nolimit, type: 'clack'}, {t: T.twist, type: 'fall'},
  {t: T.sim, type: 'slide'}, {t: T.sim + .3, type: 'slide'}, {t: T.h14, type: 'num'},
  {t: T.rollback, type: 'lift'}, {t: T.rollback + 1.0, type: 'clack'},
  ...[0, 1, 2, 3].map(i => ({t: T.restart + .6 * i, type: 'note', n: 4 + i})),
  {t: T.dam, type: 'note', n: 8}, {t: T.holds, type: 'note', n: 9}, {t: T.follow2, type: 'land'},
];
document.fonts.load('650 40px Inter').then(() => document.fonts.load('700 20px Plex')).then(() => document.fonts.load('400 20px Plex')).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
