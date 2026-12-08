// Debug Diaries #039 "Not in the Phone Book" (Series) — Zoom global outage, 16 Apr 2025, ~2:25–4:12 PM ET (about 2 h).
// Bug type: DNS / domain registry — GoDaddy Registry (operator of .us) put a "server block" (serverHold per WHOIS) on
// zoom.us after a communication error between Zoom's registrar MarkMonitor and GoDaddy Registry; the .us nameservers
// stopped answering for zoom.us (NXDOMAIN) while Zoom's own servers were fine; status page on the same domain also gone.
// Fix: block removed; users flushed DNS caches. Style: Lemo-Opuscar circuit-board.
// Sources: Zoom status incident pw9r9vnq5rvk (final update 16 Apr 2025); The Register 17 Apr 2025; Domain Incite;
// ICANN ttf list (WHOIS serverHold 18:25 UTC → cleared 20:12 UTC). Board, topology and text are ours (no logos).
// Timeline follows the Sarvam voice (content/debug-diaries/039, tighten.py phrase times). render(t) depends on t only.
import { Board, setSize, toScreen } from './render.js';
import * as BW from './board.js';
import { makePost } from './post.js';
import { drawText, textWidth } from './font.js';
import { sub, at } from './geo.js';
import { PAL, rgb } from './palette.js';
import { clamp, lerp, seg, ss, eio } from '/core/lib.js';

const W = 1080, H = 1920;
setSize(W, H);
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
const bcv = new OffscreenCanvas(W, H), board = new Board(bcv, BW, { unit: 6 });
const post = makePost(W, H);
const subFont = new FontFace('Sub', 'url(fonts/Inter.ttf)', { weight: '100 900' });
document.fonts.add(await subFont.load());

export const DUR = 84.4;
const RED = { h: [255, 170, 150], g: [255, 70, 55] };
const CY = { h: PAL.water.h, g: PAL.water.g };
const HOLD = 38.46, FIX = 67.19, BACK = 70.4;

// ---------------- camera keys [t, x, y, z] ----------------
const WHOLE = [500, 870, 0.85];
const K = [
  [0, 500, 1560, 2.2], [3.6, 500, 1540, 2.3], [4.2, 520, 1400, 1.7], [5.3, 520, 1400, 1.75], [5.9, 430, 1540, 2.1], [8.6, 430, 1540, 2.2],
  [9.2, 480, 380, 1.55], [18.9, 470, 400, 1.68],
  [19.6, 500, 1560, 1.9], [21.8, 500, 1540, 1.95], [23.7, 640, 1360, 1.65], [26.6, 660, 1300, 1.7], [27.7, 690, 980, 1.55], [29.6, 690, 960, 1.6],
  [31.6, 600, 640, 1.35], [32.4, 600, 640, 1.35], [34.6, ...WHOLE], [35.6, 510, 905, 0.88],
  [36.4, 600, 1150, 1.25], [38.4, 650, 980, 1.5], [40.6, 650, 970, 1.55], [41.6, 530, 640, 1.42], [49.4, 530, 650, 1.48],
  [50.2, 620, 900, 1.6], [56.2, 620, 910, 1.68], [57.0, 520, 840, 1.5], [62.9, 520, 830, 1.55], [63.8, 760, 470, 1.6], [66.6, 760, 480, 1.68],
  [67.5, 640, 980, 1.35], [69.5, 640, 1100, 1.3], [71.0, ...WHOLE], [DUR, 500, 870, 0.87],
];
function camAt(t) {
  let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], e = eio(seg(t, a[0], b[0]));
  return { x: lerp(a[1], b[1], e), y: lerp(a[2], b[2], e), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), e)), r: 0 };
}

// ---------------- labels: [start, plot duration, end] ----------------
const PL = {
  lap: [0.3, 0.4, 8.7], live: [0.6, 0.5, 2.74], nf: [5.37, 0.5, 8.7], hq: [6.45, 0.6, 8.7],
  date: [9.0, 0.5, 19.2], dur: [11.25, 0.5, 19.2], world: [12.6, 0.4, 19.2], zlab: [9.4, 0.4, 19.3], zlab2: [31.0, 0.4, 35.6], zlab3: [41.0, 0.4, 49.7], ok: [14.85, 0.5, 19.3],
  typed: [21.2, 0.5, 35.6], dns: [23.7, 0.5, 35.6], reg: [27.64, 0.5, 35.7], who: [29.62, 0.6, 35.7], conn: [34.54, 0.5, 35.7],
  nx: [38.46, 0.5, 49.7], nx2: [39.0, 0.5, 49.7], g1: [41.74, 0.4, 49.7], g2: [42.89, 0.4, 49.7], g3: [43.38, 0.4, 49.7], ng: [46.5, 0.5, 49.7],
  gd: [50.89, 0.5, 63.3], hold: [54.17, 0.5, 63.3], mm: [56.72, 0.4, 71.0], mm2: [57.0, 0.4, 71.0], err: [58.09, 0.6, 71.0],
  stp: [63.42, 0.4], same: [63.94, 0.4, 72.0], rm: [67.25, 0.5, 72.0], flush: [70.0, 0.5, 72.0],
  l1: [72.7, 0.6, 82.2], l2: [75.18, 0.6, 82.2], l3: [76.97, 0.5, 82.2], own: [79.97, 0.5], follow: [82.33, 0.6],
};
const plot = t => { const o = {}; for (const [id, [t0, d, t1]] of Object.entries(PL)) o[id] = t1 !== undefined && t > t1 ? 0 : clamp((t - t0) / d); return o; };

const T = id => BW.byId(id);
const REG_P = [700, 932];
const glowAt = (sc, P, a, c, r = 90, max = 160) => sc.flashes.push({ p: P, r, a, c, maxPx: max });

// one DNS question as a cyan head with a fading tail travelling along a trace between t0 and t1 (reverse = answer)
function shot(sc, id, t, t0, t1, rev = false, len = 70) {
  if (t < t0 || t > t1 + 0.25) return;
  const tr = T(id), L = tr.m.len, u = clamp((t - t0) / (t1 - t0)), fade = 1 - clamp((t - t1) / 0.25);
  const s = rev ? L * (1 - u) : L * u;
  const a0 = rev ? s : Math.max(0, s - len), a1 = rev ? Math.min(L, s + len) : s;
  const p = sub(tr.m, a0, a1); if (p.length >= 2) sc.glow.push({ pts: p, w: tr.w * 0.6, a: 0.95 * fade, c: CY.g });
  sc.flashes.push({ p: at(tr.m, s), r: tr.w * 1.6, a: 0.9 * fade, c: CY, maxPx: 60 });
}
function dashes(sc, id, t, v, gap, len, a = 1) {
  const tr = T(id), off = (t * v) % gap;
  for (let s = off; s < tr.m.len; s += gap) { const p = sub(tr.m, Math.max(0, s - len), s); if (p.length >= 2) sc.glow.push({ pts: p, w: tr.w * 0.5, a: 0.8 * a, c: CY.g }); }
}
function stream(sc, id, t, t0, a = 0.95) { const tr = T(id); if (t < t0) return; sc.dc.push({ trace: tr, head: tr.m.len * clamp((t - t0) / 0.8), a, decay: 1e9, floor: 0.75, v: 140, maxPx: 40, minPx: 5, headGlow: t < t0 + 0.8 }); }

function scene(t) {
  const sc = { t, labels: plot(t), ac: [], dc: [], glow: [], flashes: [] };
  // Zoom's servers stay healthy the whole film (the point of the story)
  glowAt(sc, BW.ZOOM.c, 0.3 + (t > 14.82 && t < 19.2 ? 0.25 * Math.exp(-(t - 14.82) / 0.5) : 0), PAL.cur);
  // the call (amber) laptop ↔ Zoom: live in the hook, again after the healthy lookup, and after the fix
  if (t < 2.74) stream(sc, 'conn', t, -1);
  if (t >= 33.6 && t < 35.69) stream(sc, 'conn', t, 33.6);
  if (t >= BACK) stream(sc, 'conn', t, BACK);
  if (t < 2.74 || (t > 34.4 && t < 35.69) || t > BACK + 0.8) glowAt(sc, BW.LAP.c, 0.25, PAL.cur, 60, 110);
  // hook: the call drops, you retry, the question dies at the registry
  shot(sc, 'q1', t, 3.9, 4.45); shot(sc, 'q2', t, 4.45, 4.95);
  // healthy lookup (follow one request)
  shot(sc, 'q1', t, 21.6, 23.68); shot(sc, 'q2', t, 26.4, 27.64);
  if (t >= 27.64 && t < 28.3) glowAt(sc, REG_P, 0.6 * (1 - (t - 27.64) / 0.66), CY, 60, 110);
  shot(sc, 'zr', t, 29.62, 31.9);
  shot(sc, 'q2', t, 32.28, 32.9, true); shot(sc, 'q1', t, 32.9, 33.55, true);
  // delegation path lit while the registry answers
  if ((t >= 31.9 && t < HOLD) || t >= FIX + 0.6) { dashes(sc, 'zr', t, 60, 70, 14, 0.5); dashes(sc, 'st', t, 60, 70, 12, 0.4); }
  // status page LED: lit when the domain resolves
  const stOn = (t >= 9 && t < HOLD) || t >= FIX + 0.6;
  if (stOn) glowAt(sc, BW.STATUSP.c, 0.55, PAL.cur, 34, 90);
  if (t >= 63.42 && t < 66.2) glowAt(sc, BW.STATUSP.c, 0.18 + 0.12 * Math.sin(t * 10), RED, 30, 70);
  // the break: the question reaches the registry and dies → the one red fault, held until the fix
  shot(sc, 'q1', t, 35.8, 36.7); shot(sc, 'q2', t, 36.7, HOLD);
  for (const c of [4.95, HOLD]) if (t >= c && t < c + 0.9) glowAt(sc, REG_P, Math.exp(-(t - c) / 0.25), RED, 60, 220);
  if ((t >= 4.95 && t < 8.7) || (t >= HOLD && t < FIX)) glowAt(sc, BW.REG.c, 0.35 + 0.15 * Math.sin(t * 9), RED, 50, 120);
  // registrar → registry instruction (the miscommunication)
  if (t >= 56.72 && t < 63.3) dashes(sc, 'mm', t, 50, 26, 8, 0.8);
  if (t >= 56.72 && t < 71) glowAt(sc, BW.MM.c, 0.22, CY, 40, 90);
  // fix: hold removed, the lookup flows again, caches flushed
  if (t >= FIX && t < FIX + 0.7) glowAt(sc, BW.REG.c, 0.9 * (1 - (t - FIX) / 0.7), PAL.cur, 90, 200);
  if (t >= FIX + 0.6) glowAt(sc, BW.REG.c, 0.25, PAL.cur, 60, 120);
  shot(sc, 'q1', t, 67.8, 68.6); shot(sc, 'q2', t, 68.6, 69.3); shot(sc, 'zr', t, 69.3, 70.0);
  if (t >= 70.0 && t < 70.8) glowAt(sc, BW.RES.c, 0.7 * (1 - (t - 70) / 0.8), CY, 70, 150);
  // strike-through on the wrong guesses (silk lines drawn after the board)
  if (t >= 45.01 && t < 49.7) sc.after = (g, M, z) => {
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = PAL.silk; g.lineWidth = 3.2 * z; g.lineCap = 'round';
    [[570, 45.1], [620, 46.0], [670, 47.4]].forEach(([y, t0]) => {
      const p = clamp((t - t0) / 0.35); if (p <= 0) return;
      const a = toScreen(M, [300, y + 18]), b = toScreen(M, [300 + 200 * p, y + 18]);
      g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    });
    g.restore();
  };
  return sc;
}

// ---------------- screen overlay: series tag + progress pads (silkscreen), subtitles ----------------
const STEPS = [['IMPACT', 0.06], ['INVESTIGATE', 19.42], ['CLUE', 38.46], ['ROOT CAUSE', 49.79], ['FIX', 67.19]];
function overlay(t) {
  const a = ss(seg(t, 0.2, 0.8));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(3,14,9,0.6)'; ctx.beginPath(); ctx.roundRect(40, 60, W - 80, 150, 14); ctx.fill();
  ctx.strokeStyle = PAL.silk; drawText(ctx, 'DEBUG DIARIES', 70, 86, 26, { sw: 3.2 });
  const n = '#039'; drawText(ctx, n, W - 70 - textWidth(n, 26), 86, 26, { sw: 3.2 });
  const cur = STEPS.reduce((k, s, i) => (t >= s[1] ? i : k), 0), done = t >= 72.1;
  const xs = STEPS.map((_, i) => 100 + i * 220);
  ctx.strokeStyle = 'rgba(242,238,225,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xs[0], 152); ctx.lineTo(xs[4], 152); ctx.stroke();
  STEPS.forEach(([lab], i) => {
    const lit = i <= cur || done, now = i === cur && !done;
    const bad = now && t >= HOLD && t < FIX;
    ctx.beginPath(); ctx.arc(xs[i], 152, now ? 13 : 10, 0, 6.2832); ctx.fillStyle = lit ? PAL.pad.fill : '#0E3A25'; ctx.fill();
    if (lit) { const col = bad ? RED.g : PAL.cur.g; const g = ctx.createRadialGradient(xs[i], 152, 0, xs[i], 152, 34); g.addColorStop(0, rgb(col, now ? 0.55 : 0.25)); g.addColorStop(1, rgb(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(xs[i], 152, 34, 0, 6.2832); ctx.fill(); }
    ctx.strokeStyle = lit ? PAL.silk : 'rgba(242,238,225,0.45)';
    const cap = 13, w = textWidth(lab, cap); drawText(ctx, lab, xs[i] - w / 2, 176, cap, { sw: 1.9 });
  });
  ctx.restore();
}
const SUBS = [
  [0.06, 2.7, "You're in a Zoom meeting, your boss is mid-sentence…"], [2.74, 3.8, 'and the call just drops.'],
  [3.86, 6.35, "You reopen it, and the browser says: this site doesn't exist."], [6.43, 8.6, 'Zoom… gone? How?'],
  [8.85, 11.2, '16 April 2025.'], [11.25, 14.75, "For about two hours, zoom.us wouldn't open anywhere in the world."],
  [14.82, 19.1, "And the funny part: Zoom's own servers were fine the whole time."],
  [19.42, 21.15, "Let's ride along with one request."], [21.2, 23.6, 'You type zoom.us.'],
  [23.68, 26.6, "Your computer first asks the internet's phone book,"], [26.66, 27.58, 'the DNS.'],
  [27.64, 29.55, 'First stop: the .us registry,'], [29.62, 32.2, 'which says who holds the address for zoom.us.'],
  [32.28, 35.4, "With that answer, the request reaches Zoom's servers."],
  [35.69, 38.4, 'That day, the request got stuck at the first stop.'], [38.46, 40.88, 'The registry said: no such domain exists.'],
  [40.94, 42.85, 'First suspects: a DDoS attack,'], [42.89, 44.95, "a hack, or Zoom's servers crashing."],
  [45.01, 47.4, 'But Zoom said clearly: no attack, no security issue,'], [47.44, 49.5, 'no network failure.'],
  [49.79, 50.83, 'The real cause?'], [50.89, 54.1, 'GoDaddy Registry, which runs .us, mistakenly put a block on zoom.us,'],
  [54.17, 56.66, 'a "server hold".'], [56.72, 58.03, "It traced back to Zoom's registrar, MarkMonitor,"],
  [58.09, 63.35, 'and a communication error between it and GoDaddy Registry.'],
  [63.42, 66.2, "Twist: Zoom's status page lived on the same domain,"], [66.27, 67.13, 'so it vanished too.'],
  [67.19, 69.93, 'Fix: the block was removed, the domain went back in the phone book,'], [70.0, 71.9, 'and users flushed their DNS cache.'],
  [72.16, 75.1, 'Lesson: your servers can be 100% healthy,'], [75.18, 78.08, "but if your name isn't in the phone book, you don't exist."],
  [78.14, 79.9, 'Treat your domain as production,'], [79.97, 82.25, 'and keep your status page on a separate domain.'],
  [82.33, 83.6, 'Follow Debug Diaries.'],
];
const SUB_Y = 1712;
function drawSubs(t) {
  for (const [t0, t1, txt] of SUBS) {
    const a = ss(seg(t, t0 - 0.05, t0 + 0.08)) * (1 - ss(seg(t, t1 - 0.06, t1 + 0.04))); if (a <= 0) continue;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = '600 40px Sub';
    const words = txt.split(' '), lines = []; let cur = '';
    for (const w of words) { const c = cur ? cur + ' ' + w : w; if (ctx.measureText(c).width > 900 && cur) { lines.push(cur); cur = w; } else cur = c; }
    lines.push(cur);
    const lh = 52, h = lines.length * lh + 30, wmax = Math.max(...lines.map(l => ctx.measureText(l).width));
    const y0 = SUB_Y - h / 2;
    ctx.fillStyle = 'rgba(3,14,9,0.72)'; ctx.beginPath(); ctx.roundRect(W / 2 - wmax / 2 - 28, y0, wmax + 56, h, 10); ctx.fill();
    ctx.fillStyle = '#F7F4EA'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + 15 + lh / 2 + i * lh));
    ctx.restore();
  }
}

// ---------------- frame ----------------
const DOF = t => (t < 8.7 ? 0.3 : t < 19.3 ? 0.1 : t < 35.6 ? 0.2 : t < 49.7 ? 0.15 : t < 72 ? 0.12 : 0.06);
window.DUR = DUR;
window.render = t => {
  const cam = camAt(t), sc = scene(t);
  board.frame(cam, sc);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(bcv, 0, 0);
  post(ctx, { t, dof: DOF(t), motes: 0.8, px: cam.x * cam.z, py: cam.y * cam.z });
  overlay(t); drawSubs(t);
};
window.TEXTS = t => {
  const out = board.texts(camAt(t), scene(t));
  for (const [t0, t1, txt] of SUBS) if (t >= t0 + 0.1 && t < t1 - 0.1) out.push({ id: 'sub' + t0, text: txt, x0: 60, y0: SUB_Y - 40, x1: W - 60, y1: SUB_Y + 40, pass: true });
  return out;
};
// sound events for mix.py
const EV = [];
for (const [, [t0]] of Object.entries(PL)) EV.push({ t: t0, type: 'plot' });
EV.push({ t: 2.74, type: 'drop' }, { t: 4.95, type: 'cut' }, { t: HOLD, type: 'cut' }, { t: 8.9, type: 'whip' }, { t: 19.45, type: 'whip' },
  { t: 23.68, type: 'arrive' }, { t: 27.64, type: 'arrive' }, { t: 32.28, type: 'arrive' }, { t: 34.54, type: 'connect' },
  { t: 41.74, type: 'off' }, { t: 42.89, type: 'off' }, { t: 43.38, type: 'off' }, { t: 49.79, type: 'verdict' },
  { t: 54.17, type: 'clue' }, { t: 63.42, type: 'clue' }, { t: FIX, type: 'fix' }, { t: BACK, type: 'fix' }, { t: 82.33, type: 'echo' });
window.EV = EV.sort((a, b) => a.t - b.t);
window.READY = true;
