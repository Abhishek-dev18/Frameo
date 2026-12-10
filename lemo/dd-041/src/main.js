// Debug Diaries #041 "Just Waiting" — Slack, 4 Jan 2021. Style: pip-simulation (Blob Simulation), drawn in Canvas 2D
// through a real pinhole camera. The crowd is a seeded simulation run once on load and recorded per frame:
// messages spawn at the users' strip, take a thread on a web server, process, then wait at the hub (AWS Transit
// Gateway) which passes C(t) per second. CPU per server = share of its held threads that are working (not waiting).
// Autoscaler (enabled when the voice names it): every 0.8 s, if mean CPU < 35 %, remove a server. Messages waiting
// longer than their patience are dropped (grey). Fix: C raised by hand.
// Facts: Slack Engineering, "Slack's Outage on January 4th 2021". Hook message text is illustrative.
(() => {
'use strict';
const W = 1080, H = 1920, FPS = 30;
const DUR = 74.0;
const cv = document.getElementById('c'), g = cv.getContext('2d');

// ---------- palette (STYLE.md §3) ----------
const P = {
  cobalt: '#4A6FE3', violet: '#8B67D6', rose: '#E0607E', tomato: '#F2604A', butter: '#F6BE45',
  mint: '#4FBF8F', ink: '#262A3B', board: '#ECE6DA', grid1: '#E0D7C7', grid2: '#D3C6B1', edge: '#C4BFB6',
  haze: '#E9E2D5', hazeL: '#EFE8DC', floor: '#E2D9C9', spent: '#B9B2A6', blush: '#FF9A8F', fluff: '#FFF7EA',
};
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rgb = a => `rgb(${a[0] | 0},${a[1] | 0},${a[2] | 0})`;
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const C = {}; for (const k in P) C[k] = hex(P[k]);

// ---------- helpers ----------
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ss = t => t * t * (3 - 2 * t);
const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eo = t => 1 - Math.pow(1 - t, 3);
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = n => { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- voice timeline (tighten.py phrase starts) ----------
const PART = [0.06, 7.74, 17.68, 30.37, 44.59, 65.66];
const T = {
  laptop: 1.6, typed: 2.9, stuck: 5.05, why: 6.6,
  date: 7.74, chat: 10.21, wobble: 13.0, fun: 14.48, notcode: 15.54,
  follow: 18.2, web: 19.69, db: 22.37, hub: 24.26, tgw: 26.75, joins: 27.77,
  surge: 30.44, slow: 34.62, drop: 36.31, suspect: 38.18, rollback: 39.48, notit: 41.85,
  twist: 44.66, waiting: 45.78, cpulow: 48.14, auto: 49.74, removed: 52.95, req: 55.09, prov: 57.08, ofl: 59.34,
  fix: 62.34, normal: 63.6, lesson: 65.74, notidle: 68.64, waits: 70.0, follow2: 71.64,
};

// ---------- board layout (units; screen-up = -z) ----------
const BX0 = -4.9, BX1 = 4.9, BZ0 = -15.5, BZ1 = 9.5;
const USERS_Z = -13.2, SERVER_Z = -7.2, GHOST_Z = -9.6, HUB_Z = -0.6, DB_Z = 6.2;
const NS = 6; // servers at start
const serverX = i => (i - (NS - 1) / 2) * 1.55;
const ghostX = i => (i - 3.5) * 1.18;

// rate functions
const R = t => t < T.surge - 2.0 ? 2.0 : t < T.surge + 1.0 ? lerp(2.0, 7.0, seg(t, T.surge - 2.0, T.surge + 1.0)) : t < T.fix ? 7.0 : t < T.lesson ? 4.0 : 2.0;
const CAP = t => t < T.surge ? 6.5 : t < T.fix ? 2.6 : 22;
const gateW = t => t < T.fix ? 1.3 : lerp(1.3, 5.2, eo(seg(t, T.fix, T.fix + 1.4)));

// ---------- simulation (deterministic, recorded) ----------
const NF = Math.ceil(DUR * FPS) + 2;
const rnd = mulberry(4012021);
const msgs = [];
const servers = [];
for (let i = 0; i < NS; i++) servers.push({ x: serverX(i), on: true, offAt: 1e9, held: 0, work: 0, cpu: 0.7, thr: 0.2 });
const ghosts = [];
const frames = new Array(NF);
const EVS = [];
const stats = new Array(NF);
let queue = [], dropped = 0, nextSpawn = 0.3, lastAuto = 0, nid = 0;
const HERO = { id: -1 };
const SPEED = 2.4, STRIDE = 0.42;
function spawn(t) {
  const m = { id: nid++, x: lerp(-4.2, 4.2, rnd()), z: USERS_Z + (rnd() - .5) * 0.8, st: 'toServer', srv: -1, t0: t, dist: rnd() * 3,
    tx: 0, tz: 0, wait0: 0, pat: 2.4 + rnd() * 7.0, gone: -1, deadAt: -1, col: 0, ph: rnd() * 6.28, moving: 0 };
  // least-loaded live server
  let best = -1, bl = 1e9;
  servers.forEach((s, i) => { if (s.on && s.held < bl) { bl = s.held; best = i; } });
  m.srv = best; servers[best].held++;
  m.tx = servers[best].x + (rnd() - .5) * 0.7; m.tz = SERVER_Z + (rnd() - .5) * 0.5;
  msgs.push(m);
  if (m.id % 5 === 0) EVS.push({ t, type: 'pop', v: (m.x + 6) / 12 });
}
function steer(m, dt) {
  const dx = m.tx - m.x, dz = m.tz - m.z, d = Math.hypot(dx, dz);
  const sp = SPEED * dt;
  if (d > 0.02) { const k = Math.min(1, sp / d); m.x += dx * k; m.z += dz * k; m.dist += Math.min(d, sp); m.moving = Math.min(1, m.moving + dt * 6); return d <= sp; }
  m.moving = Math.max(0, m.moving - dt * 5); return true;
}
function qslot(k) { const row = Math.floor(k / 7), col = k % 7; const off = (row % 2) * 0.35; return [(col - 3) * 0.78 + off, HUB_Z - 0.75 - row * 0.72]; }
let passAcc = 0;
const dt = 1 / FPS;
for (let f = 0; f < NF; f++) {
  const t = f * dt;
  // spawn
  while (nextSpawn <= t) { spawn(nextSpawn); nextSpawn += (1 / R(nextSpawn)) * (0.6 + rnd() * 0.8); }
  // ghost servers requested
  if (t >= T.req && ghosts.length === 0) for (let i = 0; i < 8; i++) ghosts.push({ x: ghostX(i), at: T.req + i * 0.12 });
  // hub passing
  passAcc += CAP(t) * dt;
  while (passAcc >= 1 && queue.length) {
    passAcc -= 1;
    const m = queue.shift();
    m.st = 'toDB'; m.tx = (rnd() - .5) * 3.2; m.tz = DB_Z + (rnd() - .5) * 1.4;
    if (m.srv >= 0) { servers[m.srv].held--; m.srv = -1; }
  }
  if (!queue.length) passAcc = Math.min(passAcc, 1);
  // per message
  for (const m of msgs) {
    if (m.gone >= 0) continue;
    if (m.st === 'toServer') { if (steer(m, dt)) { m.st = 'proc'; m.p0 = t; } }
    else if (m.st === 'proc') { steer(m, dt); if (t - m.p0 > 0.35) { m.st = 'queue'; m.wait0 = t; queue.push(m); } }
    else if (m.st === 'queue') {
      const k = queue.indexOf(m); const [qx, qz] = qslot(k); m.tx = qx; m.tz = qz; steer(m, dt);
      const pat = (t > T.surge && t < T.fix) ? m.pat : 1e9;
      if (t - m.wait0 > pat) { m.st = 'drop'; m.deadAt = t; queue.splice(k, 1); if (m.srv >= 0) { servers[m.srv].held--; m.srv = -1; } dropped++; if (dropped % 2 === 0) EVS.push({ t, type: 'drop' }); }
    }
    else if (m.st === 'toDB') { if (steer(m, dt)) { m.st = 'done'; m.doneAt = t; if (m.id % 4 === 0) EVS.push({ t, type: 'nom', v: (m.x + 3) / 6 }); } }
    else if (m.st === 'done') { if (t - m.doneAt > 0.5) m.gone = t; }
    else if (m.st === 'drop') { if (t - m.deadAt > 1.1) m.gone = t; }
  }
  // server CPU: share of held threads doing work (processing or travelling), not waiting at the hub
  for (let i = 0; i < servers.length; i++) {
    const s = servers[i]; if (!s.on) continue;
    let held = 0, work = 0;
    for (const m of msgs) if (m.gone < 0 && m.srv === i && (m.st === 'proc' || m.st === 'queue')) {
      held++; if (m.st === 'proc' || t - m.wait0 < 2.6) work++; }
    const cpu = held ? 0.85 * work / held : 0.6; const thr = clamp(held / 10, 0, 1);
    s.cpu += (cpu - s.cpu) * 0.06; s.thr += (thr - s.thr) * 0.08;
  }
  // autoscaler
  const live = servers.filter(s => s.on);
  const meanCpu = live.reduce((a, s) => a + s.cpu, 0) / Math.max(1, live.length);
  if (t >= T.auto + 0.6 && t < T.fix && t - lastAuto > 0.8 && live.length > 2 && meanCpu < 0.5) {
    lastAuto = t;
    // remove the server with the lowest CPU
    let wi = -1, wc = 9; servers.forEach((s, i) => { if (s.on && s.cpu < wc) { wc = s.cpu; wi = i; } });
    const s = servers[wi]; s.on = false; s.offAt = t; EVS.push({ t, type: 'poof' });
    for (const m of msgs) if (m.gone < 0 && m.srv === wi) { // its in-flight requests die with it
      if (m.st === 'queue') { queue.splice(queue.indexOf(m), 1); }
      if (m.st !== 'toDB' && m.st !== 'done' && m.st !== 'drop') { m.st = 'drop'; m.deadAt = t; dropped++; }
      m.srv = -1;
    }
  }
  // record
  const rec = [];
  for (const m of msgs) {
    if (m.gone >= 0 && t - m.gone > 0) continue;
    rec.push([m.x, m.z, m.st === 'drop' ? 2 : m.st === 'queue' ? 1 : m.st === 'done' ? 3 : 0, m.dist, m.moving, m.id, m.st === 'drop' ? t - m.deadAt : m.st === 'done' ? t - m.doneAt : 0, m.st === 'queue' ? t - m.wait0 : 0]);
  }
  frames[f] = rec;
  stats[f] = { q: queue.length, dropped, cpu: meanCpu, nLive: live.length, srv: servers.map(s => [s.on ? 1 : 0, s.cpu, s.thr, s.offAt]) };
}
// drop rings (grey ring stays where a Pip went)
const rings = [];
for (const m of msgs) if (m.deadAt >= 0) rings.push([m.x, m.z, m.deadAt]);

// ---------- hero (the viewer's message): scripted path, the one Pip the story follows ----------
function heroAt(t) {
  // hook: leaves laptop, stalls in the queue area (flash-forward), spinner
  if (t < PART[1]) {
    const a = seg(t, T.typed, T.stuck);
    return { x: lerp(-0.4, -0.2, a), z: lerp(USERS_Z + 0.2, USERS_Z + 3.4, eio(a)), mv: (t > T.typed && t < T.stuck) ? 1 : 0, show: t > T.laptop - 0.2, stuck: t > T.stuck, dist: a * 8 };
  }
  if (t < T.follow) return { show: false };
  if (t < PART[3] + 0.5) {
    const k = [[T.follow, -1.0, USERS_Z + 0.2], [T.web - 0.2, -0.6, SERVER_Z + 0.1], [T.db - 0.3, -0.6, SERVER_Z + 0.4], [T.hub + 0.6, -0.2, HUB_Z - 1.0], [T.tgw + 0.4, 0, HUB_Z + 0.9], [T.joins + 1.4, 0.4, DB_Z - 0.2], [99, 0.4, DB_Z - 0.2]];
    let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++;
    const a = seg(t, k[i][0], k[i + 1][0]);
    const e = ss(a);
    const d = Math.hypot(k[i + 1][1] - k[i][1], k[i + 1][2] - k[i][2]);
    let dist = 0; for (let j = 0; j < i; j++) dist += Math.hypot(k[j + 1][1] - k[j][1], k[j + 1][2] - k[j][2]);
    dist += d * e;
    const mv = d > 0.3 && a > 0 && a < 1 ? 1 : 0;
    return { x: lerp(k[i][1], k[i + 1][1], e), z: lerp(k[i][2], k[i + 1][2], e), mv, show: t < PART[3] + 0.3, stuck: false, dist, done: t > T.joins + 1.4 };
  }
  return { show: false };
}

// ---------- camera ----------
const KEYS = [ // t, tx, tz, pitch(deg), dist
  [T.date + 0.6, -0.2, USERS_Z + 3.65, 28, 5.2],
  [T.chat, 0, -3.4, 60, 40],
  [T.notcode, 0, -3.8, 62, 38],
  [PART[2] - 0.2, 0, -4.5, 60, 36],
  [T.follow + 0.3, -0.8, USERS_Z + 2.0, 42, 13],
  'hero',
  [PART[3] - 0.2, 0.2, DB_Z - 2.0, 48, 16],
  [T.slow, 0, -3.6, 56, 30],
  [T.suspect, 0, -3.4, 57, 31],
  [T.notit + 1.5, 0, -3.8, 57, 31],
  [T.waiting, 0, SERVER_Z + 1.4, 52, 25],
  [T.removed + 1.0, 0, SERVER_Z + 1.2, 54, 25],
  [T.req + 0.6, 0, SERVER_Z - 0.2, 56, 27],
  [T.ofl + 2.0, 0, SERVER_Z - 0.2, 56, 27],
  [T.fix + 1.2, 0, -3.0, 60, 36],
  [T.lesson, 0, -3.2, 62, 38],
  [T.waits, 0, -3.4, 70, 39],
  [DUR, 0, -3.4, 70, 39],
];
function camAt(t) {
  if (t < T.date + 0.6) {
    const h = heroAt(Math.min(t, PART[1] - 0.2)); const hx = h.show ? h.x : -0.4, hz = h.show ? h.z : USERS_Z + 0.2;
    const a = seg(t, 0, T.date + 0.6);
    return { tx: hx, tz: hz + 0.25, p: lerp(22, 28, a), d: lerp(6.4, 5.2, ss(a)) };
  }
  // hero-follow window
  if (t >= T.follow + 0.3 && t < PART[3] - 0.2) {
    const h = heroAt(t); const a = seg(t, T.follow + 0.3, T.follow + 1.5), b = seg(t, PART[3] - 1.4, PART[3] - 0.2);
    let tx = h.show ? h.x * 0.6 : 0, tz = h.show ? h.z + 1.2 : DB_Z - 1.5;
    const base = { tx, tz, p: 44, d: 13 };
    const from = KEYS[6], to = KEYS[8];
    const k1 = ss(a), k2 = ss(b);
    return {
      tx: lerp(lerp(from[1], base.tx, k1), to[1], k2), tz: lerp(lerp(from[2], base.tz, k1), to[2], k2),
      p: lerp(lerp(from[3], base.p, k1), to[3], k2), d: Math.exp(lerp(lerp(Math.log(from[4]), Math.log(base.d), k1), Math.log(to[4]), k2)),
    };
  }
  const ks = KEYS.filter(k => k !== 'hero');
  let i = 0; while (i < ks.length - 2 && t > ks[i + 1][0]) i++;
  const A = ks[i], B = ks[i + 1];
  const e = eio(seg(t, A[0], B[0]));
  return { tx: lerp(A[1], B[1], e), tz: lerp(A[2], B[2], e), p: lerp(A[3], B[3], e), d: Math.exp(lerp(Math.log(A[4]), Math.log(B[4]), e)) };
}
let CAM = null;
const VIEW_CY = 1030; // board centre on screen (top band for type, bottom band for subtitles)
function setCam(t) {
  const c = camAt(t);
  // slow orbit so overhead never sits dead
  const yaw = Math.sin(t * 0.11) * 0.035;
  const ph = c.p * Math.PI / 180;
  const fov = 34 * Math.PI / 180, F = (H / 2) / Math.tan(fov / 2);
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const back = [sy * Math.cos(ph), Math.sin(ph), cy * Math.cos(ph)];
  const pos = [c.tx + back[0] * c.d, back[1] * c.d, c.tz + back[2] * c.d];
  const f = [-back[0], -back[1], -back[2]];
  const r = [cy, 0, -sy];
  const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  CAM = { pos, f, r, u, F, d: c.d, pitch: ph };
}
function proj(x, y, z) {
  const v = [x - CAM.pos[0], y - CAM.pos[1], z - CAM.pos[2]];
  const zc = v[0] * CAM.f[0] + v[1] * CAM.f[1] + v[2] * CAM.f[2];
  const xc = v[0] * CAM.r[0] + v[1] * CAM.r[1] + v[2] * CAM.r[2];
  const yc = v[0] * CAM.u[0] + v[1] * CAM.u[1] + v[2] * CAM.u[2];
  return [W / 2 + CAM.F * xc / zc, VIEW_CY - CAM.F * yc / zc, zc];
}
// local affine for printed matter lying on the board at (x,z), 1 unit -> projected basis
function printAt(x, z, fn, alpha = 1) {
  const p0 = proj(x, 0.002, z), px = proj(x + 1, 0.002, z), pz = proj(x, 0.002, z + 1);
  if (p0[2] < 0.5) return;
  g.save(); g.globalAlpha *= alpha;
  g.setTransform(px[0] - p0[0], px[1] - p0[1], pz[0] - p0[0], pz[1] - p0[1], p0[0], p0[1]);
  fn(); g.restore();
}
function polyBoard(pts, y = 0.002) { g.beginPath(); pts.forEach(([x, z], i) => { const p = proj(x, y, z); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); }
function lineBoard(x0, z0, x1, z1, n = 1) { g.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n; const p = proj(lerp(x0, x1, a), 0.002, lerp(z0, z1, a)); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } }
function rrectU(x, z, w, h, r) { g.beginPath(); g.moveTo(x + r, z); g.arcTo(x + w, z, x + w, z + h, r); g.arcTo(x + w, z + h, x, z + h, r); g.arcTo(x, z + h, x, z, r); g.arcTo(x, z, x + w, z, r); g.closePath(); }
const INK = (a = 1) => `rgba(38,42,59,${a})`;

// ---------- fonts ----------
const FT = (w, px) => `${w} ${px}px Fredoka, InterL, sans-serif`;
const FI = (w, px) => `${w} ${px}px InterL, sans-serif`;

// ---------- paper grain ----------
const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const gg = grain.getContext('2d'); const id = gg.createImageData(256, 256); const r2 = mulberry(7);
  for (let i = 0; i < id.data.length; i += 4) { const v = 120 + r2() * 135; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gg.putImageData(id, 0, 0); }
let grainPat = null;

// ---------- board ----------
function drawBoard(t) {
  // floor
  g.fillStyle = P.haze; g.fillRect(0, 0, W, H);
  // slab side (near edge)
  g.fillStyle = P.edge;
  g.beginPath(); [[BX0, BZ1, 0], [BX1, BZ1, 0], [BX1, BZ1, -0.45], [BX0, BZ1, -0.45]].forEach(([x, z, y], i) => { const p = proj(x, y, z); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.fill();
  // board top
  polyBoard([[BX0, BZ0], [BX1, BZ0], [BX1, BZ1], [BX0, BZ1]], 0);
  g.fillStyle = P.board; g.fill();
  g.save(); g.clip();
  // grid
  for (let x = Math.ceil(BX0); x <= BX1; x++) { g.strokeStyle = x % 5 === 0 ? P.grid2 : P.grid1; g.lineWidth = x % 5 === 0 ? 2 : 1; lineBoard(x, BZ0, x, BZ1, 8); g.stroke(); }
  for (let z = Math.ceil(BZ0); z <= BZ1; z++) { g.strokeStyle = z % 5 === 0 ? P.grid2 : P.grid1; g.lineWidth = z % 5 === 0 ? 2 : 1; lineBoard(BX0, z, BX1, z, 1); g.stroke(); }
  // fog towards far edge
  g.restore();
  polyBoard([[BX0, BZ0], [BX1, BZ0], [BX1, BZ1], [BX0, BZ1]], 0);
  g.strokeStyle = P.edge; g.lineWidth = 2; g.stroke();
}

// printed stations
function drawPrinted(t, S) {
  const lit = (a) => seg(t, a, a + 0.5);
  // users strip: small laptop pictograms
  for (let i = 0; i < 5; i++) {
    const x = -4 + i * 2;
    printAt(x, USERS_Z, () => {
      g.globalAlpha *= clamp((CAM.d - 4.5) / 5, 0.12, 1) * (Math.abs(x) < 1 ? 1.6 : 1);
      g.strokeStyle = INK(0.75); g.lineWidth = 0.05; rrectU(-0.45, -0.75, 0.9, 0.58, 0.06); g.stroke();
      g.beginPath(); g.moveTo(-0.62, -0.1); g.lineTo(0.62, -0.1); g.stroke();
    });
  }
  const hl = (on, f) => on > 0 ? `rgba(${C.butter.join(',')},${0.95 * on})` : 'rgba(0,0,0,0)';
  if (CAM.d > 9) printAt(-4.6, USERS_Z + 1.05, () => { g.fillStyle = INK(0.75); g.font = FI(600, 0.42); g.fillText('USERS', 0, 0); });
  // web servers
  const sLit = lit(T.web) * (1 - seg(t, T.db, T.db + .5));
  if (CAM.d > 9) printAt(0, SERVER_Z - 1.0, () => {
    g.fillStyle = hl(sLit); g.fillRect(-2.2, 0.1, 4.4, 0.14);
    g.fillStyle = INK(0.85); g.font = FI(700, 0.42); g.textAlign = 'center'; g.fillText('SLACK WEB SERVERS', 0, 0); g.textAlign = 'left';
  });
  S.srv.forEach(([on, cpu, thr, offAt], i) => {
    const x = serverX(i);
    const gone = on ? 0 : seg(t, offAt, offAt + 0.6);
    const a = 1 - gone;
    printAt(x, SERVER_Z, () => {
      // pad
      g.lineWidth = 0.07; g.strokeStyle = INK(0.85 * a + 0.25 * gone); g.fillStyle = `rgba(255,255,255,${0.35 * a})`;
      if (!on) g.setLineDash([0.18, 0.14]);
      rrectU(-0.6, -0.6, 1.2, 1.2, 0.14); g.fill(); g.stroke(); g.setLineDash([]);
      if (!on) { g.strokeStyle = `rgba(${C.spent.join(',')},${0.9})`; g.lineWidth = 0.08; g.beginPath(); g.moveTo(-0.45, -0.45); g.lineTo(0.45, 0.45); g.moveTo(0.45, -0.45); g.lineTo(-0.45, 0.45); g.stroke(); }
      // bars printed below pad: CPU and THREADS
      if (on && t > T.waiting - 0.5) {
        const k = seg(t, T.waiting - 0.5, T.waiting + 0.3);
        g.globalAlpha *= k;
        const low = cpu < 0.5;
        g.font = FI(700, 0.24); g.fillStyle = low ? P.tomato : INK(0.85); g.fillText('CPU', -0.66, 0.95);
        g.fillStyle = `rgba(${C.board.join(',')},1)`; g.strokeStyle = INK(0.6); g.lineWidth = 0.03;
        g.strokeRect(-0.12, 0.77, 0.78, 0.2);
        g.fillStyle = low ? P.tomato : P.mint; g.fillRect(-0.12, 0.77, 0.78 * clamp(cpu, 0, 1), 0.2);
        g.font = FI(700, 0.24); g.fillStyle = INK(0.85); g.fillText('THR', -0.66, 1.27);
        g.strokeRect(-0.12, 1.09, 0.78, 0.2);
        g.fillStyle = INK(0.7); g.fillRect(-0.12, 1.09, 0.78 * clamp(thr, 0, 1), 0.2);
      }
    });
  });
  // ghost servers (+1,200 requested, stuck provisioning)
  ghosts.forEach((gh, i) => {
    const a = seg(t, gh.at, gh.at + 0.4) * (1 - seg(t, T.fix + 0.8, T.fix + 2.0));
    if (a <= 0) return;
    printAt(gh.x, GHOST_Z, () => {
      g.globalAlpha *= a; g.setLineDash([0.16, 0.12]); g.lineWidth = 0.06; g.strokeStyle = INK(0.55);
      rrectU(-0.45, -0.42, 0.9, 0.84, 0.1); g.stroke(); g.setLineDash([]);
      // spinner arc (stuck)
      const ang = t * 4 + i;
      g.strokeStyle = t > T.ofl ? P.tomato : INK(0.5); g.lineWidth = 0.08;
      g.beginPath(); g.arc(0, 0, 0.24, ang, ang + 4.2); g.stroke();
    });
  });
  if (t > T.req) printAt(0, GHOST_Z - 0.75, () => { g.textAlign = 'center';
    g.globalAlpha *= seg(t, T.req, T.req + .4) * (1 - seg(t, T.fix + 0.8, T.fix + 2.0));
    g.fillStyle = INK(0.8); g.font = FI(700, 0.36); g.fillText('+1,200 REQUESTED · SETTING UP…', 0, 0); g.textAlign = 'left';
  });
  // hub gate (printed walls with an opening)
  const gw = gateW(t) / 2;
  const hubLit = lit(T.hub) * (1 - seg(t, T.joins + 1.5, T.joins + 2));
  printAt(0, HUB_Z, () => {
    const fixA = seg(t, T.fix, T.fix + 0.8);
    const jam = t > T.slow && t < T.fix ? 1 : 0;
    const wallC = fixA > 0 ? `rgb(${mixc(C.ink, C.mint, fixA).map(v => v | 0).join(',')})` : jam ? P.tomato : P.ink;
    g.fillStyle = wallC;
    g.fillRect(-4.9, -0.22, 4.9 - gw, 0.44); g.fillRect(gw, -0.22, 4.9 - gw, 0.44);
    // posts
    g.beginPath(); g.arc(-gw, 0, 0.3, 0, 6.29); g.arc(gw, 0, 0.3, 0, 6.29); g.fill();
    g.textAlign = 'center'; g.fillStyle = hl(hubLit); g.fillRect(-1.8, 1.0, 3.6, 0.14);
    g.fillStyle = INK(0.9); g.font = FI(700, 0.44); g.fillText('NETWORK HUB', 0, 0.9);
    g.font = FI(600, 0.32); g.fillStyle = INK(0.7); g.fillText('AWS TRANSIT GATEWAY', 0, 1.5);
    // capacity print
    g.font = FI(700, 0.36);
    g.fillStyle = t > T.fix ? P.mint : t > T.slow ? P.tomato : INK(0.75);
    g.font = FI(700, 0.32); g.fillText(t > T.fix ? 'CAPACITY ↑ BY HAND' : t > T.slow ? 'CAPACITY: NOT GROWING' : 'CAPACITY: OK', 0, 2.05);
    g.textAlign = 'left';
  });
  // database
  const dbLit = lit(T.db) * (1 - seg(t, T.hub, T.hub + .5)) + lit(T.joins + 1.0) * (1 - seg(t, T.joins + 2.2, T.joins + 2.7));
  printAt(0, DB_Z, () => {
    g.strokeStyle = INK(0.85); g.lineWidth = 0.08; g.fillStyle = `rgba(255,255,255,0.35)`;
    rrectU(-2.3, -1.0, 4.6, 2.0, 0.3); g.fill(); g.stroke();
    g.fillStyle = hl(dbLit); g.fillRect(-2.6, 1.85, 5.2, 0.14);
    g.fillStyle = INK(0.9); g.font = FI(700, 0.46); g.textAlign = 'center'; g.fillText('DATABASE', 0, 1.75); g.textAlign = 'left';
  });
  // drop rings
  for (const [x, z, at] of rings) {
    if (t < at + 0.9 || t > at + 5) continue;
    const a = 1 - seg(t, at + 3, at + 5);
    printAt(x, z, () => { g.strokeStyle = `rgba(${C.spent.join(',')},${0.9 * a})`; g.lineWidth = 0.06; g.beginPath(); g.arc(0, 0, 0.36, 0, 6.29); g.stroke(); });
  }
  // morning wave (fix): mint band sweeping diagonally
  if (t > T.fix && t < T.fix + 2.6) {
    const a = seg(t, T.fix, T.fix + 2.4);
    const zc = lerp(HUB_Z + 3, BZ0 - 2, eio(a));
    g.save(); polyBoard([[BX0, BZ0], [BX1, BZ0], [BX1, BZ1], [BX0, BZ1]], 0); g.clip();
    polyBoard([[BX0, zc - 0.9], [BX1, zc - 2.0], [BX1, zc + 0.3], [BX0, zc + 1.4]]);
    g.fillStyle = `rgba(${C.mint.join(',')},${0.35 * Math.sin(a * Math.PI)})`; g.fill(); g.restore();
  }
  // follow card printed on the board (end)
  if (t > T.follow2 - 0.3) {
    const a = eo(seg(t, T.follow2 - 0.3, T.follow2 + 0.5));
    printAt(0, -3.4, () => {
      g.globalAlpha *= a;
      g.fillStyle = P.board; rrectU(-4.6, -1.7, 9.2, 3.6, 0.4); g.fill();
      g.strokeStyle = P.ink; g.lineWidth = 0.08; g.stroke();
      g.textAlign = 'center'; g.fillStyle = P.ink; g.font = FT(600, 0.82); g.fillText('Follow Debug Diaries', 0, -0.25);
      g.font = FI(600, 0.42); g.fillStyle = INK(0.75); g.fillText('@debugdiaries.io · a real bug, every day', 0, 0.75);
      g.fillStyle = P.mint; g.fillRect(-2.4, 1.05, 4.8, 0.12);
      g.textAlign = 'left';
    });
  }
}

// ---------- Pip ----------
function drawPip(x, z, col, opts) {
  const base = proj(x, 0, z); if (base[2] < 0.3) return;
  const unit = CAM.F / base[2];
  const R0 = 0.36 * unit * (opts.scale ?? 1);
  if (R0 < 1.2) return;
  const top = proj(x, 0.62 * (opts.scale ?? 1), z);
  let Hh = (base[1] - top[1]);
  const hop = opts.hop || 0, sq = opts.sq || 0;
  const lift = hop * 0.16 * unit;
  const sx = base[0], sy = base[1];
  const fog = clamp((base[2] - (opts.fogNear ?? 1e9)) / 18, 0, 0.85);
  const c0 = mixc(col, C.haze, fog);
  // contact shadow
  const sh = 1 - hop * 0.5;
  g.fillStyle = `rgba(38,42,59,${0.2 * sh * (1 - fog)})`;
  g.beginPath(); g.ellipse(sx, sy, R0 * 1.1 * sh, R0 * 1.1 * sh * Math.max(0.25, Math.sin(CAM.pitch)) * 0.55, 0, 0, 6.29); g.fill();
  const rx = R0 * (1 + sq * 0.5), hy = Hh * (1 - sq);
  const by = sy - lift;
  const bot = R0 * 0.3 * Math.sin(CAM.pitch);
  // feet
  const feet = rgb(mixc(c0, [0, 0, 0], 0.2));
  if (R0 > 5) { g.fillStyle = feet; g.beginPath(); g.ellipse(sx - rx * 0.38, by + bot * 0.55, rx * 0.26, rx * 0.15, 0, 0, 6.29); g.ellipse(sx + rx * 0.38, by + bot * 0.55, rx * 0.26, rx * 0.15, 0, 0, 6.29); g.fill(); }
  // body (mochi dome)
  g.beginPath();
  g.moveTo(sx - rx, by);
  g.bezierCurveTo(sx - rx * 1.08, by - hy * 0.75, sx - rx * 0.62, by - hy * 1.02, sx, by - hy * 1.02);
  g.bezierCurveTo(sx + rx * 0.62, by - hy * 1.02, sx + rx * 1.08, by - hy * 0.75, sx + rx, by);
  g.ellipse(sx, by, rx, bot, 0, 0, Math.PI, false);
  g.closePath();
  const gr = g.createRadialGradient(sx - rx * 0.35, by - hy * 0.72, rx * 0.1, sx, by - hy * 0.4, rx * 1.35);
  gr.addColorStop(0, rgb(mixc(c0, [255, 255, 255], 0.28)));
  gr.addColorStop(0.55, rgb(c0));
  gr.addColorStop(1, rgb(mixc(c0, C.ink, 0.22)));
  g.fillStyle = gr; g.fill();
  // fibre edge glow
  g.strokeStyle = `rgba(${mixc(c0, [255, 255, 255], 0.5).map(v => v | 0).join(',')},0.55)`; g.lineWidth = Math.max(1, rx * 0.07); g.stroke();
  // tuft
  if (R0 > 4) {
    g.strokeStyle = rgb(mixc(c0, C.ink, 0.08)); g.lineCap = 'round'; g.lineWidth = rx * 0.16;
    g.beginPath(); g.moveTo(sx, by - hy * 0.98); g.quadraticCurveTo(sx + rx * 0.05, by - hy * 1.3, sx + rx * 0.28, by - hy * 1.22); g.stroke();
    g.lineWidth = rx * 0.09; g.beginPath(); g.moveTo(sx + rx * 0.28, by - hy * 1.22); g.quadraticCurveTo(sx + rx * 0.38, by - hy * 1.1, sx + rx * 0.25, by - hy * 1.07); g.stroke(); g.lineCap = 'butt';
  }
  // face
  if (R0 > 7 && fog < 0.6) {
    const ex = rx * 0.3, ey = by - hy * 0.55, eh = Math.max(2, rx * 0.2), ew = Math.max(1.5, rx * 0.12);
    const ex2 = opts.expr || 'n';
    const blink = opts.blink || 0;
    g.fillStyle = P.ink;
    for (const s of [-1, 1]) {
      if (blink > 0.5 || ex2 === 'sleepy') { g.strokeStyle = P.ink; g.lineWidth = Math.max(1, rx * 0.05); g.beginPath(); g.arc(sx + s * ex, ey, ew, 0.2, Math.PI - 0.2); g.stroke(); }
      else {
        g.beginPath(); g.ellipse(sx + s * ex, ey, ew, eh * (ex2 === 'surprised' ? 1.15 : 1), 0, 0, 6.29); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(sx + s * ex - ew * 0.3, ey - eh * 0.4, ew * 0.42, 0, 6.29); g.fill();
        g.beginPath(); g.arc(sx + s * ex + ew * 0.35, ey + eh * 0.25, ew * 0.18, 0, 6.29); g.fill(); g.fillStyle = P.ink;
      }
    }
    // brows
    if (ex2 === 'sad' || ex2 === 'determined') {
      g.strokeStyle = P.ink; g.lineWidth = Math.max(1, rx * 0.05);
      for (const s of [-1, 1]) { const inner = ex2 === 'sad' ? -1 : 1; g.beginPath(); g.moveTo(sx + s * ex * 0.45, ey - eh * 1.35 - inner * eh * 0.25); g.lineTo(sx + s * ex * 1.5, ey - eh * 1.35 + inner * eh * 0.25); g.stroke(); }
    }
    // blush
    g.fillStyle = `rgba(${mixc(c0, C.blush, 0.3).map(v => v | 0).join(',')},0.75)`;
    g.beginPath(); g.ellipse(sx - ex * 1.55, ey + eh * 0.95, rx * 0.13, rx * 0.07, 0, 0, 6.29); g.ellipse(sx + ex * 1.55, ey + eh * 0.95, rx * 0.13, rx * 0.07, 0, 0, 6.29); g.fill();
    // mouth
    g.strokeStyle = P.ink; g.lineWidth = Math.max(1, rx * 0.05);
    const my = ey + eh * 1.25;
    g.beginPath();
    if (ex2 === 'happy') g.arc(sx, my - rx * 0.06, rx * 0.14, 0.15 * Math.PI, 0.85 * Math.PI);
    else if (ex2 === 'sad') g.arc(sx, my + rx * 0.12, rx * 0.12, 1.2 * Math.PI, 1.8 * Math.PI);
    else if (ex2 === 'surprised') { g.ellipse(sx, my + rx * 0.02, rx * 0.06, rx * 0.08, 0, 0, 6.29); }
    else { g.moveTo(sx - rx * 0.08, my); g.lineTo(sx + rx * 0.08, my); }
    g.stroke();
  }
  return { sx, sy: by - hy, R: rx };
}
const COLS = [C.cobalt, C.violet];

// ---------- the top band (type on clean haze) ----------
const STEPS = ['IMPACT', 'INVESTIGATE', 'CLUE', 'ROOT CAUSE', 'FIX'];
const STEP_T = [PART[1], PART[2], PART[3], PART[4], T.fix];
function drawTop(t, S) {
  // faint plate so type stays on clean ground
  const gr = g.createLinearGradient(0, 0, 0, 640);
  gr.addColorStop(0, 'rgba(239,232,220,0.97)'); gr.addColorStop(0.75, 'rgba(239,232,220,0.9)'); gr.addColorStop(1, 'rgba(239,232,220,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, 640);
  g.textBaseline = 'alphabetic';
  g.fillStyle = INK(0.8); g.font = FI(700, 26); g.letterSpacing = '3px';
  g.fillText('DEBUG DIARIES · #041', 60, 96);
  g.textAlign = 'right'; g.fillStyle = INK(0.55); g.fillText('SLACK · 4 JAN 2021', W - 60, 96); g.textAlign = 'left';
  g.letterSpacing = '0px';
  // progress stamps
  const x0 = 60, w = (W - 120) / 5;
  STEPS.forEach((s, i) => {
    const on = t >= STEP_T[i] - 0.1;
    const cur = on && (i === 4 || t < STEP_T[i + 1] - 0.1);
    const x = x0 + i * w;
    const isFix = i === 4 && on;
    const col = isFix ? P.mint : cur ? P.tomato : on ? P.ink : 'rgba(38,42,59,0.25)';
    g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 3;
    g.beginPath(); g.arc(x + 12, 140, 10, 0, 6.29); on ? g.fill() : g.stroke();
    if (i < 4) { g.fillStyle = 'rgba(38,42,59,0.2)'; g.fillRect(x + 28, 139, w - 36, 2); }
    g.font = FI(700, 20); g.letterSpacing = '1px'; g.fillStyle = on ? col : 'rgba(38,42,59,0.4)';
    g.fillText(s, x, 180); g.letterSpacing = '0px';
  });
  // headline + big number per beat
  const B = beat(t, S);
  if (B) {
    const a = eo(seg(t, B.t, B.t + 0.35));
    g.globalAlpha = a;
    if (B.eye) { g.font = FI(700, 24); g.letterSpacing = '3px'; g.fillStyle = B.eyeCol || INK(0.65); g.fillText(B.eye, 60, 262); g.letterSpacing = '0px'; }
    if (B.big) {
      let px = B.size || 132; g.font = FT(600, px);
      while (g.measureText(B.big).width > W - 120 && px > 60) { px -= 4; g.font = FT(600, px); }
      g.fillStyle = B.bigCol || P.ink; g.fillText(B.big, 60 - (1 - a) * 0, 262 + px * 0.95);
      if (B.under) { const wd = g.measureText(B.big).width; g.fillStyle = B.underCol || P.mint; g.fillRect(60, 262 + px * 1.08, wd * eo(seg(t, B.t + 0.2, B.t + 0.8)), 8); }
      if (B.sub) { g.font = FI(500, 32); g.fillStyle = INK(0.75); wrap(B.sub, 60, 262 + px * 1.08 + 58, W - 120, 42); }
    }
    g.globalAlpha = 1;
  }
}
function wrap(s, x, y, mw, lh) { const ws = s.split(' '); let line = ''; for (const w of ws) { const tt = line ? line + ' ' + w : w; if (g.measureText(tt).width > mw && line) { g.fillText(line, x, y); line = w; y += lh; } else line = tt; } g.fillText(line, x, y); }
function beat(t, S) {
  const L = [
    [0.06, { eye: 'MONDAY · FIRST DAY BACK', big: '', }],
    [T.why, { eye: 'MONDAY · FIRST DAY BACK', big: 'Why is it stuck?', size: 118 }],
    [T.date, { eye: 'IMPACT', big: '4 Jan 2021', sub: 'Slack — the office chat of companies worldwide — wobbles for hours.' }],
    [T.fun, { eye: 'IMPACT · 6:57 AM PST', big: '99% sent', bigCol: P.tomato, sub: 'Normal: more than 99.999% of messages go through.' }],
    [T.notcode, { eye: 'TWIST IN ADVANCE', big: "Slack's code: fine", bigCol: P.ink, under: 1, sub: 'The trouble was somewhere else on the path.', size: 112 }],
    [T.follow, { eye: 'FOLLOW ONE MESSAGE', big: 'your laptop', size: 120 }],
    [T.web, { eye: 'FOLLOW ONE MESSAGE · STOP 1', big: 'web server', size: 120 }],
    [T.db, { eye: 'FOLLOW ONE MESSAGE · GOAL', big: 'database', size: 120 }],
    [T.hub, { eye: 'IN BETWEEN', big: 'a network hub', size: 116 }],
    [T.tgw, { eye: 'IN BETWEEN', big: 'Transit Gateway', size: 112, sub: "AWS's hub that joins the parts of Slack's network." }],
    [T.surge, { eye: 'CLUE · HOLIDAYS OVER', big: 'traffic jumps', size: 120, sub: 'Everyone back at once, app caches empty → much bigger data pulls.' }],
    [T.slow, { eye: 'CLUE · HUB DIDN\'T GROW · SIMULATED', dyn: 'queue' }],
    [T.drop, { eye: 'CLUE · PACKET LOSS · SIMULATED', dyn: 'drop' }],
    [T.suspect, { eye: 'FIRST SUSPECT', big: "today's code change", size: 96, bigCol: P.ink }],
    [T.rollback, { eye: 'FIRST SUSPECT', big: 'rolled back ↺', size: 104, sub: "Changes pushed that day were reverted…" }],
    [T.notit + 0.3, { eye: 'FIRST SUSPECT', big: 'NOT IT', bigCol: P.tomato, size: 150, sub: '…and the errors stayed.' }],
    [T.twist, { eye: 'ROOT CAUSE · THE TWIST', big: 'servers waiting', size: 112, bigCol: P.ink }],
    [T.cpulow, { eye: 'ROOT CAUSE · WAITING ≠ WORKING · SIMULATED', dyn: 'cpu' }],
    [T.auto, { eye: 'AUTOSCALER · SIMULATED', dyn: 'servers' }],
    [T.req, { eye: 'THEN SCALE UP', big: '+1,200 servers', size: 112, sub: 'Requested 7:01–7:15 AM PST…' }],
    [T.prov, { eye: 'BUT THE SET-UP SERVICE…', big: 'stuck', bigCol: P.tomato, size: 140, sub: 'provision-service hit the Linux open-files limit (and an AWS quota).' }],
    [T.fix, { eye: 'FIX', eyeCol: P.mint, big: 'hub widened', bigCol: P.ink, under: 1, size: 120, sub: 'AWS raised Transit Gateway capacity by hand.' }],
    [T.normal, { eye: 'FIX', eyeCol: P.mint, big: '10:40 AM', under: 1, size: 140, sub: 'PST · network, errors and latency back to normal.' }],
    [T.lesson, { eye: 'TAKEAWAY', big: 'Low CPU ≠ healthy', size: 112, under: 1, underCol: P.tomato }],
    [T.notidle, { eye: 'TAKEAWAY', big: 'Low CPU ≠ healthy', size: 112, under: 1, underCol: P.tomato, sub: "Sometimes a server isn't idle —", keep: 1 }],
    [T.waits, { eye: 'TAKEAWAY', big: 'Low CPU ≠ healthy', size: 112, under: 1, underCol: P.tomato, sub: "Sometimes a server isn't idle — it's just waiting.", keep: 1 }],
  ];
  let cur = null, ct = 0, prevBig = null;
  for (const [tt, b] of L) if (t >= tt) { prevBig = cur && cur.big; cur = b; ct = tt; }
  if (!cur) return null;
  const B = Object.assign({}, cur, { t: cur.keep && prevBig === cur.big ? -99 : ct });
  if (cur.dyn === 'surge') { B.big = 'traffic ×' + (R(t) / 2).toFixed(1); }
  if (cur.dyn === 'queue') { B.big = 'queue: ' + S.q; B.bigCol = S.q > 12 ? P.tomato : P.ink; B.sub = 'Hub rate stayed the same while traffic jumped.'; }
  if (cur.dyn === 'drop') { B.big = S.dropped ? 'dropped: ' + S.dropped : 'packets dropping'; B.bigCol = P.tomato; B.sub = 'Messages that wait too long at the hub are lost.'; }
  if (cur.dyn === 'cpu') { B.big = 'CPU ' + Math.round(S.cpu * 100) + '%'; B.bigCol = S.cpu < 0.5 ? P.tomato : P.ink; B.sub = 'Threads held while they wait for the network — so CPU looks low.'; B.size = 140; }
  if (cur.dyn === 'servers') { B.big = 'servers: ' + S.nLive; B.bigCol = S.nLive < NS ? P.tomato : P.ink; B.sub = 'Rule: CPU low → "too many servers" → remove one. Wrong reading, wrong move.'; B.size = 132; }
  return B;
}

// ---------- subtitles (English, per phrase) ----------
const SUBS = [
  [0.06, 'The first Monday of the new year.'], [1.6, 'You opened your laptop,'], [2.9, 'typed "Happy New Year, team" on Slack…'],
  [5.05, '…and the message just kept spinning.'], [6.6, 'So what happened?'],
  [7.74, '4 January, 2021.'], [10.21, 'Slack, the office chat of companies worldwide,'], [13.0, 'stumbled for hours.'],
  [14.48, 'And the funny part?'], [15.54, "The problem wasn't in Slack's code at all."],
  [17.68, "Let's follow your message."], [19.69, 'From your phone it reached a Slack web server.'],
  [22.37, 'From there it has to get to the database.'], [24.26, 'But in between sits an AWS network hub,'],
  [26.75, 'the Transit Gateway,'], [27.77, 'which joins the different parts of Slack.'],
  [30.44, 'After the holidays everyone came back at once,'], [32.4, 'app caches were empty, so traffic suddenly jumped.'],
  [34.62, "The hub didn't grow fast enough,"], [36.31, 'and packets started dropping.'],
  [38.18, 'First suspect: a code change from today.'], [39.48, 'The team rolled the changes back…'], [41.85, "…but that wasn't the cause."],
  [44.66, "Here's the twist:"], [45.78, 'the web servers were waiting for replies,'], [48.14, 'so their CPU looked low.'],
  [49.74, 'The autoscaler thought there were too many servers'], [52.95, 'and removed some.'],
  [55.09, 'Then 1,200 new servers were requested,'], [57.08, 'but the service that sets them up'], [59.34, "got stuck on Linux's open-files limit."],
  [62.34, "Finally AWS raised the hub's capacity by hand,"], [64.0, 'and by 10:40 everything was normal.'],
  [65.74, "Low CPU doesn't mean all is well."], [68.64, "Sometimes a server isn't idle,"], [70.0, "it's just sitting there waiting."],
  [71.64, 'Follow Debug Diaries.'],
];
const ENDS = [65.44, 73.13, 1e9];
function drawSub(t) {
  let s = null, st = 0, i = -1;
  SUBS.forEach(([tt, x], k) => { if (t >= tt) { s = x; st = tt; i = k; } });
  if (!s) return;
  // hide in gaps longer than the part pause after a part's end
  const partEnd = [7.52, 17.46, 30.15, 44.37, 65.44, 73.13];
  for (let k = 0; k < 6; k++) if (t > partEnd[k] + 0.12 && t < (PART[k + 1] ?? 1e9) - 0.05 && st < partEnd[k]) return;
  if (t > 73.4) return;
  let px = 38; g.font = FI(600, px);
  while (g.measureText(s).width > W - 160 && px > 26) { px -= 1; g.font = FI(600, px); }
  const w = g.measureText(s).width;
  const x = 60, y = 1660, ph = px + 34;
  g.fillStyle = `rgba(${C.board.join(',')},0.86)`;
  rr(x, y - ph / 2, w + 48, ph, 18); g.fill();
  g.fillStyle = INK(0.9); g.textBaseline = 'middle'; g.fillText(s, x + 24, y + 1); g.textBaseline = 'alphabetic';
}
function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

// ---------- hero tag ----------
function drawTag(p, text, sub, col) {
  g.font = FI(700, 30); const w = Math.max(g.measureText(text).width, sub ? (g.font = FI(600, 22), g.measureText(sub).width) : 0) + 36;
  const x = clamp(p.sx + p.R * 1.2, 30, W - w - 30), y = p.sy - 30;
  g.fillStyle = 'rgba(239,232,220,0.92)'; rr(x, y - 34, w, sub ? 76 : 50, 14); g.fill();
  g.strokeStyle = col || P.ink; g.lineWidth = 3; g.stroke();
  g.fillStyle = P.ink; g.font = FI(700, 30); g.fillText(text, x + 18, y + 2);
  if (sub) { g.font = FI(600, 22); g.fillStyle = col || INK(0.7); g.fillText(sub, x + 18, y + 32); }
}

// ---------- render ----------
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const f = Math.min(NF - 1, Math.round(t * FPS));
  setCam(t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  drawBoard(t);
  const S = stats[f];
  drawPrinted(t, S);
  // gather pips
  const list = [];
  const fogNear = CAM.d < 8 ? CAM.d * 1.35 : 1e9;
  for (const r of frames[f]) {
    const [x, z, st, dist, mv, id, age, wait] = r;
    let col = COLS[id % 7 === 0 ? 1 : 0];
    let scale = 1, expr = 'n', sq = 0;
    const ph = (dist / STRIDE) * Math.PI;
    let hop = Math.abs(Math.sin(ph)) * mv;
    if (st === 1) { expr = wait > 2 ? 'sad' : 'sleepy'; }
    if (st === 2) { const k = seg(age, 0, 0.45); col = mixc(col, C.spent, k); expr = 'sad'; sq = 0.18 * k; scale = 1 - eo(seg(age, 0.6, 1.1)) * 0.95; hop = 0; if (age < 0.6) scale *= 1 + 0.06 * Math.sin(seg(age, 0.45, 0.6) * Math.PI); }
    if (st === 3) { expr = 'happy'; scale = 1 - ss(seg(age, 0.1, 0.5)) * 0.95; }
    // breathing
    sq += Math.sin(t * 2.4 + id) * 0.02 * (1 - mv);
    const blink = ((t * 0.6 + hash(id)) % 1) < 0.04 ? 1 : 0;
    const p = proj(x, 0, z);
    if (t < PART[1] + 0.8 && p[2] < 9) continue;
    list.push({ x, z, col, scale, expr, sq, hop, blink, d: p[2] });
  }
  // relax drawn positions apart (drawing only)
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j]; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), m = 0.66 * Math.min(a.scale, b.scale);
    if (d < m && d > 1e-4) { const k = (m - d) / d * 0.5; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; }
  }
  const h = heroAt(t);
  if (h.show) {
    const hp = proj(h.x, 0, h.z);
    let hop = Math.abs(Math.sin((h.dist / STRIDE) * Math.PI)) * h.mv;
    let expr = h.stuck ? 'surprised' : h.done ? 'happy' : (t > T.follow ? 'determined' : 'n');
    if (h.done) expr = 'happy';
    list.push({ x: h.x, z: h.z, col: C.butter, scale: 1.12, expr, sq: Math.sin(t * 2.4) * 0.02 * (1 - h.mv), hop, blink: 0, d: hp[2], hero: 1 });
  }
  list.sort((a, b) => b.d - a.d);
  let heroP = null;
  for (const q of list) { const p = drawPip(q.x, q.z, q.col, Object.assign({ fogNear }, q)); if (q.hero) heroP = p; }
  // hero tag + spinner
  if (h.show && heroP) {
    if (t < PART[1]) {
      if (t > T.typed - 0.1) {
        const sub = t > T.stuck ? 'sending…' : null;
        drawTag(heroP, '"Happy New Year, team!"', sub, t > T.stuck ? P.tomato : P.ink);
      }
      if (t > T.stuck) { // spinner ring printed around it
        printAt(h.x, h.z, () => { const a = t * 5; g.strokeStyle = P.tomato; g.lineWidth = 0.07; g.beginPath(); g.arc(0, 0, 0.62, a, a + 4.4); g.stroke(); });
      }
    } else if (t < PART[3]) drawTag(heroP, 'your message', h.done ? 'delivered' : null, h.done ? P.mint : P.ink);
  }
  // paper grain
  if (!grainPat) grainPat = g.createPattern(grain, 'repeat');
  g.globalAlpha = 0.045; g.globalCompositeOperation = 'multiply'; g.fillStyle = grainPat; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  // vignette
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75);
  vg.addColorStop(0, 'rgba(38,42,59,0)'); vg.addColorStop(1, 'rgba(38,42,59,0.10)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  drawTop(t, S);
  drawSub(t);
  // sources (last seconds)
  if (t > T.follow2) { g.globalAlpha = seg(t, T.follow2, T.follow2 + 0.5); g.font = FI(500, 20); g.fillStyle = INK(0.55); g.fillText("Source: Slack Engineering, \"Slack's Outage on January 4th 2021\". Simulation illustrative.", 60, 1800); g.globalAlpha = 1; }
}

// ---------- events for the mix ----------
const EV = [];
PART.forEach((p, i) => { if (i) EV.push({ t: p - 0.05, type: 'cut' }); });
EV.push({ t: T.laptop, type: 'pop', v: 0.6 }, { t: T.stuck, type: 'stuck' });
[T.web, T.db, T.hub, T.tgw].forEach(x => EV.push({ t: x, type: 'station' }));
EV.push({ t: T.joins + 1.4, type: 'deliver' });
EV.push({ t: T.notit + 0.25, type: 'stamp' }, { t: T.rollback, type: 'rollback' });
EV.push({ t: T.fix, type: 'fix' }, { t: T.normal, type: 'fix2' }, { t: T.lesson, type: 'verdict' }, { t: T.follow2, type: 'end' });
for (const e of EVS) if (e.t > 0.5 && e.t < DUR - 1) EV.push(e);
// hero steps (felt)
for (let t = 0; t < DUR; t += 1 / FPS) { const h = heroAt(t), h2 = heroAt(t + 1 / FPS); if (h.show && h2.show && h.mv) { const a = Math.floor(h.dist / STRIDE), b = Math.floor(h2.dist / STRIDE); if (b > a) EV.push({ t, type: 'step' }); } }
EV.sort((a, b) => a.t - b.t);

window.DUR = DUR;
window.EV = EV;
window.render = render;
window.STATS = stats;
document.fonts.load(FT(600, 40)).then(() => document.fonts.load(FI(600, 40))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
})();
