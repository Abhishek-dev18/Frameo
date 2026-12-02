// Debug Diaries #034 "43 Seconds" — GitHub, 21–22 Oct 2018: a 43 s optical-link cut between the East Coast hub and the
// primary data centre → Orchestrator promoted West Coast primaries → seconds of East writes never replicated → no safe
// failback → 24 h 11 min degraded; data integrity chosen over speed (restore from backups, reconcile writes); follow-up:
// stop cross-region promotion. Bug type: failover / split-brain / replication. Style: Lemo-Opuscar circuit-board.
// Source: GitHub Blog, "October 21 post-incident analysis" (30 Oct 2018). Board, topology drawing and text are ours.
// Timeline follows the Sarvam voice (content/debug-diaries/034, tighten.py phrase times). render(t) depends on t only.
import { Board, setSize, camMatrix, toScreen } from './render.js';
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

export const DUR = 53.5;
const RED = { h: [255, 170, 150], g: [255, 70, 55] };
const CY = { h: PAL.water.h, g: PAL.water.g };

// ---------------- camera: keys [t, x, y, z]; eased between keys, zoom in log space ----------------
const WHOLE = [500, 900, 0.98];
const K = [
  [0, 620, 1500, 2.5], [5.3, 630, 1480, 2.75],
  [5.75, 500, 300, 1.5], [14.45, 500, 305, 1.62],
  [14.95, 700, 1300, 1.45], [19.5, 700, 1290, 1.55], [21.4, 300, 700, 1.5], [22.0, 300, 700, 1.5], [23.2, ...WHOLE], [25.1, 500, 905, 1.0],
  [25.6, 740, 1470, 2.1], [29.75, 740, 1480, 2.2], [30.25, 300, 720, 1.5], [31.85, 300, 715, 1.55], [32.35, 560, 1290, 1.75], [34.75, 560, 1290, 1.85],
  [35.3, ...WHOLE], [44.4, 500, 890, 1.03],
  [45.0, 580, 820, 1.9], [49.2, 580, 820, 2.0], [49.9, 500, 640, 1.1], [DUR, 500, 640, 1.16],
];
function camAt(t) {
  let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], e = eio(seg(t, a[0], b[0]));
  return { x: lerp(a[1], b[1], e), y: lerp(a[2], b[2], e), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), e)), r: 0 };
}

// ---------------- labels: [start, plot duration, end] ----------------
const PL = {
  h43: [1.1, 0.5, 5.6], hday: [2.9, 0.5, 5.6],
  date: [5.75, 0.5, 14.6], utc: [6.2, 0.4, 14.6], s_hooks: [5.8, 0.4], s_pages: [5.9, 0.4], s_data: [6.0, 0.4], deg: [12.1, 0.6, 14.6],
  east: [15.0, 0.4], pri: [15.8, 0.4, 29.9], writes: [17.0, 0.4], west: [18.2, 0.4], rep: [19.6, 0.4, 29.9], replL: [20.2, 0.4], orch: [21.2, 0.5],
  maint: [25.3, 0.7, 34.8], cut: [27.95, 0.3, 34.8], newpri: [29.95, 0.5, 42.5], xc: [30.6, 0.5], stuck: [32.2, 0.5, 42.4],
  neq: [35.2, 0.5, 44.5], integ: [38.3, 0.5, 44.5], speed: [39.0, 0.4, 44.5], restore: [40.95, 0.5, 44.6], recon: [42.5, 0.5, 44.6],
  gate: [47.2, 0.5], gate2: [47.5, 0.4], e43: [49.5, 0.5], e24: [50.75, 0.5], follow: [51.75, 0.6],
};
const plot = t => { const o = {}; for (const [id, [t0, d, t1]] of Object.entries(PL)) o[id] = t1 !== undefined && t > t1 ? 0 : clamp((t - t0) / d); return o; };

const T = id => BW.byId(id);
const CUT_P = [700, 1495];
const CUT1 = 2.2, CUT2 = 27.95, FIX = 42.5;
const cutOn = t => (t >= CUT1 && t < 5.6) || (t >= CUT2 && t < FIX + 0.6);

// a second flow (replication, heartbeats) as moving cyan dashes along a trace, cut with sub()
function pulses(sc, tr, t, v, gap, len, a = 1, s1 = tr.m.len) {
  const off = (t * v) % gap;
  for (let s = off; s < s1; s += gap) {
    const p = sub(tr.m, Math.max(0, s - len), Math.min(s1, s)); if (p.length < 2) continue;
    sc.glow.push({ pts: p, w: tr.w * 0.5, a: 0.85 * a, c: CY.g });
    sc.flashes.push({ p: at(tr.m, Math.min(s1, s)), r: tr.w * 1.1, a: 0.6 * a, c: CY, maxPx: 40 });
  }
}
function stream(sc, id, t, t0, a = 0.95) { const tr = T(id); if (t < t0) return; sc.dc.push({ trace: tr, head: tr.m.len * clamp((t - t0) / 0.7), a, decay: 1e9, floor: 0.75, v: 140, maxPx: 40, minPx: 5, headGlow: t < t0 + 0.7 }); }
const die = (sc, P, a, c) => sc.flashes.push({ p: P.c, r: 90, a, c, maxPx: 160 });

function scene(t) {
  const sc = { t, labels: plot(t), ac: [], dc: [], glow: [], flashes: [] };
  // writes: users → hub → link → EAST (amber), whenever the link is up
  const writesOn = t < 5.6 || t >= 15.8;
  if (writesOn) { stream(sc, 'users', t, t < 5.6 ? -1 : 15.8); if (!cutOn(t)) stream(sc, 'link', t, t < 5.6 ? -1 : (t >= FIX ? FIX : 16.3)); }
  if (writesOn && !cutOn(t) && t >= 16.6) die(sc, BW.EAST, 0.28, PAL.cur);
  if (t < CUT1) die(sc, BW.EAST, 0.28, PAL.cur);
  // the cut: one red fault
  for (const c of [CUT1, CUT2]) if (t >= c && t < c + 0.9) sc.flashes.push({ p: CUT_P, r: 60, a: Math.exp(-(t - c) / 0.25), c: RED, maxPx: 220 });
  if (cutOn(t)) sc.flashes.push({ p: CUT_P, r: 16, a: 0.35 + 0.15 * Math.sin(t * 9), c: RED, maxPx: 50 });
  // status panel (impact): lit until each fails, relit at the fix
  const fail = { hooks: 7.2, pages: 8.7, data: 10.06 };
  for (const s of BW.STATUS) {
    const on = (t > 5.6 && t < fail[s.id]) || t > 43.7;
    if (on) sc.flashes.push({ p: [s.x, s.y], r: 34, a: 0.75, maxPx: 90 });
    if (t >= fail[s.id] && t < fail[s.id] + 0.35) sc.flashes.push({ p: [s.x, s.y], r: 60, a: 0.6 * (1 - (t - fail[s.id]) / 0.35), maxPx: 140 });
  }
  // replication EAST → WEST (cyan) while healthy
  if ((t >= 19.6 && t < CUT2) || t >= 43.9) { pulses(sc, T('repl'), t, 160, 90, 26); die(sc, BW.WEST, 0.18, CY); }
  // orchestrator heartbeats
  if (t >= 22.9) { pulses(sc, T('hbE'), t, 70, 60, 10, 0.7); if (t < 47.2) pulses(sc, T('hbW'), t, 70, 60, 10, 0.7); die(sc, BW.ORCH, 0.15, CY); }
  // failover: WEST becomes primary, traffic takes the cross-country route
  if (t >= 29.95 && t < FIX + 1.2) { stream(sc, 'xc', t, 30.3, 0.8); die(sc, BW.WEST, 0.3 + 0.2 * Math.exp(-(t - 29.95) / 0.3), PAL.cur); }
  // the clue: writes stranded on EAST's replication exit
  if (t >= 32.07 && t < FIX) for (let k = 0; k < 3; k++) sc.flashes.push({ p: [560 - k * 34, 1290], r: 14, a: 0.55 + 0.35 * Math.sin(t * 6 + k * 2), maxPx: 46 });
  if (t >= 32.07 && t < FIX) die(sc, BW.EAST, 0.22, PAL.cur);
  // reconcile: the stranded writes finally travel to WEST
  if (t >= FIX && t < FIX + 1.4) { const tr = T('repl'), s = tr.m.len * clamp((t - FIX) / 1.3); for (let k = 0; k < 3; k++) { const q = Math.max(0, s - k * 34); sc.flashes.push({ p: at(tr.m, q), r: 16, a: 0.9, maxPx: 50 }); } }
  if (t >= FIX + 1.2) { die(sc, BW.EAST, 0.3, PAL.cur); die(sc, BW.WEST, 0.22, PAL.cur); }
  // the gate on the orchestrator → WEST route (the follow-up), drawn as silk after the board
  if (t >= 47.0) sc.after = (g, M, z) => {
    const p = clamp((t - 47.0) / 0.5), c = toScreen(M, [520, 815]), s = 26 * z;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = PAL.silk; g.lineWidth = 2.6 * z; g.lineCap = 'round';
    g.beginPath(); g.rect(c[0] - s, c[1] - s, 2 * s * p, 2 * s); g.stroke();
    if (p >= 1) { const q = clamp((t - 47.5) / 0.3); g.beginPath(); g.moveTo(c[0] - s * 0.6, c[1] - s * 0.6); g.lineTo(c[0] - s * 0.6 + 1.2 * s * q, c[1] - s * 0.6 + 1.2 * s * q); g.moveTo(c[0] + s * 0.6, c[1] - s * 0.6); g.lineTo(c[0] + s * 0.6 - 1.2 * s * q, c[1] - s * 0.6 + 1.2 * s * q); g.stroke(); }
    g.restore();
  };
  return sc;
}

// ---------------- screen overlay: series tag + progress pads (silkscreen), subtitles ----------------
const STEPS = [['IMPACT', 0.06], ['INVESTIGATE', 14.7], ['CLUE', 32.07], ['ROOT CAUSE', 34.93], ['FIX', 40.92]];
function overlay(t) {
  const a = ss(seg(t, 0.2, 0.8)) * (1 - ss(seg(t, 49.3, 49.8)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(3,14,9,0.55)'; ctx.beginPath(); ctx.roundRect(40, 60, W - 80, 150, 14); ctx.fill();
  ctx.strokeStyle = PAL.silk; drawText(ctx, 'DEBUG DIARIES', 70, 86, 26, { sw: 3.2 });
  const n = '#034'; drawText(ctx, n, W - 70 - textWidth(n, 26), 86, 26, { sw: 3.2 });
  const cur = STEPS.reduce((k, s, i) => (t >= s[1] ? i : k), 0), done = t >= 43.9;
  const xs = STEPS.map((_, i) => 100 + i * 220);
  ctx.strokeStyle = 'rgba(242,238,225,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xs[0], 152); ctx.lineTo(xs[4], 152); ctx.stroke();
  STEPS.forEach(([lab], i) => {
    const lit = i < cur || (i === cur) || done, now = i === cur && !done;
    ctx.beginPath(); ctx.arc(xs[i], 152, now ? 13 : 10, 0, 6.2832); ctx.fillStyle = lit ? PAL.pad.fill : '#0E3A25'; ctx.fill();
    if (lit) { const g = ctx.createRadialGradient(xs[i], 152, 0, xs[i], 152, 34); g.addColorStop(0, rgb(PAL.cur.g, now ? 0.55 : 0.25)); g.addColorStop(1, rgb(PAL.cur.g, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(xs[i], 152, 34, 0, 6.2832); ctx.fill(); }
    ctx.strokeStyle = lit ? PAL.silk : 'rgba(242,238,225,0.45)';
    const cap = 13, w = textWidth(lab, cap); drawText(ctx, lab, xs[i] - w / 2, 176, cap, { sw: 1.9 });
  });
  ctx.restore();
}
const SUBS = [
  [0.06, 2.7, "GitHub's network broke for just 43 seconds,"], [2.74, 4.6, 'and the site stayed degraded for a whole day.'], [4.67, 5.5, 'How?'],
  [5.64, 7.1, 'October 2018.'], [7.19, 10.0, 'Webhooks were not delivered, Pages builds stopped,'], [10.06, 12.0, 'and stale data showed up in places.'], [12.07, 14.5, 'Over 24 hours of degraded service.'],
  [14.71, 16.9, 'The system: on the East Coast, the primary database,'], [16.96, 18.1, 'where every write goes.'], [18.19, 21.1, 'On the West Coast, its copies.'], [21.18, 25.0, 'And Orchestrator, which picks a new primary if one fails.'],
  [25.25, 27.85, 'During maintenance an optical link was replaced,'], [27.91, 29.8, 'and East was cut off for seconds.'], [29.86, 32.0, 'Orchestrator made West the primary.'], [32.07, 34.7, 'But some East writes had never reached West.'],
  [34.93, 38.2, "Now each side had different data. Switching back wasn't safe."], [38.27, 40.85, 'So the team chose data integrity over speed:'], [40.92, 42.4, 'restored from backups,'], [42.49, 44.4, 'and reconciled the leftover writes by hand.'],
  [44.58, 49.4, 'Lesson: stop automatic failover from crossing regions.'], [49.5, 51.6, '43 seconds, one whole day.'], [51.71, 53.3, 'Follow Debug Diaries.'],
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
const DOF = t => (t < 5.6 ? 0.35 : t < 14.6 ? 0.1 : t < 25.3 ? 0.18 : t < 34.9 ? 0.3 : t < 44.5 ? 0.08 : 0.12);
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
for (const [id, [t0]] of Object.entries(PL)) EV.push({ t: t0, type: 'plot' });
EV.push({ t: CUT1, type: 'cut' }, { t: CUT2, type: 'cut' }, { t: 7.2, type: 'off' }, { t: 8.7, type: 'off' }, { t: 10.06, type: 'off' },
  { t: 5.6, type: 'whip' }, { t: 21.0, type: 'whip' }, { t: 29.9, type: 'promote' }, { t: 32.07, type: 'clue' }, { t: 34.93, type: 'drop' },
  { t: 38.27, type: 'verdict' }, { t: FIX, type: 'fix' }, { t: 43.7, type: 'fix' }, { t: 47.5, type: 'gate' }, { t: 49.5, type: 'echo' });
window.EV = EV.sort((a, b) => a.t - b.t);
window.READY = true;
