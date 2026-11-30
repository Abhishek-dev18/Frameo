// Access Granted 18 — "Account lockout and rate limiting"
// Debug Diaries · IAM series · Level 02 (Authentication Basics) · reel 18/148
// Lemo-Opuscar "Isometric People Scene" style, 1080x1920 portrait, neon green + Claude orange look (lemo/iam-kit/PALETTE.md).
// Voice: content/debug-diaries/iam-18/p1..p6.mp3
// Story: quiz answer — the A ring lights. An attacker walks up to the /login turnstile and a GUESSES counter races to
// 1000. The ATTEMPTS board explains lockout (3 wrong → lock) and the RATE LIMIT board fills 5 req/min, the 6th blocked.
// He taps three wrong badges, three lamps turn orange, the gate bar drops and the board says LOCKED · wait 30s → 60s.
// Then Priya arrives with her real badge and is DENIED: the attacker locked her out (denial of service). The BACKOFF
// board crosses out "lock forever" and lights 1s 2s 4s 8s. At the server, a burst of requests bounces back with
// 429 Too Many Requests; meters per account and per IP fill and "spraying" is caught. Quiz: one password on thousands
// of accounts — what catches it?
import { iso, W, H, C, TOPS, LEGS, tri, mix, hex, css, clamp, lerp, seg, ss, eo, eio, onPlane, fillPoly,
  phraseLayout, floorType, phraseWorld, drawPerson, font } from './kit.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
await Promise.all(['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Newsreader`)).concat(
  ['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Inter`))));

// ---------- timeline (voice starts at VO; cue times from scripts/audio/tighten.py) ----------
const VO = 1.0, v = x => x + VO;
const PART = [0.06, 12.284, 21.054, 29.586, 39.463, 49.29].map(v), VEND = v(62.356);
const DUR = +(VEND + 1.6).toFixed(2);
const SUBS = [
  [0.06, 'Last quiz answer:'], [1.538, 'A!'], [2.335, 'A new session ID at login'], [4.308, 'stops session fixation directly.'], [6.634, 'Today:'], [7.425, 'what if someone guesses a password a thousand times?'], [9.898, 'Account lockout and rate limiting.'],
  [12.284, 'Account lockout means'], [13.65, 'after a few wrong attempts,'], [15.038, 'the account locks for a while.'], [16.765, 'Rate limiting means'], [17.844, 'a cap on how many requests can arrive in a set time.'],
  [21.054, 'Think of the office lobby.'], [22.384, 'Someone keeps tapping the wrong badge at the gate.'], [24.867, 'After three misses the guard locks the gate,'], [27.73, 'and each time the wait gets a little longer.'],
  [29.586, 'But careful:'], [30.585, 'an attacker can enter wrong passwords on purpose'], [33.321, 'and lock Priya herself out.'], [35.139, 'That is denial of service.'], [36.468, 'So no permanent lock:'], [38.01, 'a growing delay is better.'],
  [39.463, 'In real apps, too many requests get HTTP 429 Too Many Requests.'], [43.458, 'Limit per account,'], [44.917, 'and per IP too,'], [46.962, 'so password spraying gets caught as well.'],
  [49.29, 'Clearance check!'], [50.254, 'An attacker tries one password'], [51.994, 'on thousands of different accounts. What catches it?'], [54.958, 'A,'], [55.519, 'per-account lockout,'], [56.317, 'or B,'], [57.096, 'IP and global rate limiting?'], [59.665, 'Answer in the next reel.'], [61.101, 'Follow Debug Diaries.'],
].map(([t, text], i, a) => ({ t0: v(t), t1: i + 1 < a.length ? v(a[i + 1][0]) : DUR, text }));

// ---------- the place (metres; x down-right, y down-left) ----------
const WALL_Y = -1.4, WALL_X = -3, WH = 2.8;
const SUBJ = '#D97757', GREEN = '#00FF66', DARK = '#0F1A12', WHITE = '#FFFFFF', MUTE = '#6F8F78';
const LOGIN = { x: 3.2, w: 1.6 };                         // the /login door behind the turnstile
const AB = { x: -2.0, w: 4.6 }, RB = { x: 5.4, w: 4.6 }, BB = { x: 10.6, w: 4.6 }, SB = { x: 16.2, w: 4.8 }, QB = { x: 22.4, w: 4.8 };
const GATE = { x: 3.3, y: .7 };                           // turnstile posts at x 3.3 and 4.55
const SERVER = { x: 15.6, y: 1.5 };
const SPOT = [4.0, 1.7];                                  // where you stand to tap a badge
const PRIYA = { h: 1.66, top: TOPS[0], legs: LEGS[0], hairLong: true };
const GUARD = { h: 1.80, top: WHITE, legs: LEGS[2] };
const THIEF = { h: 1.78, top: SUBJ, legs: LEGS[1] };

// beats
const T_A = v(1.538);
const T_G0 = v(7.6), T_G1 = v(10.2);                      // guesses counter races
const T_RULE = v(13.8);                                   // "3 wrong → lock" rule appears
const T_RS = [17.9, 18.4, 18.9, 19.4, 19.9].map(v), T_R6 = v(20.4);   // rate slots fill; 6th blocked
const T_TAP = [v(23.0), v(24.0), v(25.0)], T_LOCK = v(25.6), T_W2 = v(28.0);
const T_PTAP = v(33.6), T_DOS = v(35.2);
const T_NOPERM = v(36.6), T_BO = [38.1, 38.45, 38.8, 39.15].map(v);
const T_REQ0 = v(39.6), T_429 = v(41.2), T_MA = v(43.6), T_MI = v(45.0), T_SPR = v(47.2);
const T_Q = v(50.254), T_QA = v(54.958), T_QB = v(56.317);

function walker(keys) {
  return t => {
    for (let i = 0; i < keys.length - 1; i++) {
      const [t0, x0, y0] = keys[i], [t1, x1, y1] = keys[i + 1];
      if (t <= t1) {
        const moving = Math.hypot(x1 - x0, y1 - y0) > 0, f = clamp((t - t0) / (t1 - t0));
        const e = moving ? eio(f) : 0;
        const x = lerp(x0, x1, e), y = lerp(y0, y1, e);
        let L = 0; for (let j = 0; j < i; j++) L += Math.hypot(keys[j + 1][1] - keys[j][1], keys[j + 1][2] - keys[j][2]);
        L += Math.hypot(x - x0, y - y0);
        return { x, y, walking: moving && f > 0 && f < 1, phase: L / .72 * Math.PI };
      }
    }
    const k = keys[keys.length - 1]; return { x: k[1], y: k[2], walking: false, phase: 0 };
  };
}
const FLOOR = '#020403', FLOOR_LINE = '#0B2412', BEYOND = '#000000';
function floor(g) {
  { const _g = g.createLinearGradient(0, 0, W * .35, H); _g.addColorStop(0, BEYOND); _g.addColorStop(1, '#00CC54'); g.fillStyle = _g; g.fillRect(0, 0, W, H); }
  const P = (x, y) => iso.P(x, y, 0);
  fillPoly(g, [P(WALL_X, WALL_Y), P(60, WALL_Y), P(60, 60), P(WALL_X, 60)], FLOOR);
  g.save(); g.strokeStyle = FLOOR_LINE; g.lineWidth = 1.5;
  for (let x = WALL_X; x < 40; x += 1.5) { const a = P(x, WALL_Y), b = P(x, 40); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  for (let y = WALL_Y; y < 40; y += 1.5) { const a = P(WALL_X, y), b = P(40, y); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  g.restore();
}
function ring(g, x, y, r, col, a, lw = .07) { if (a <= 0) return; onPlane(g, x, y, 0, 'xy', gg => { gg.globalAlpha = a; gg.beginPath(); gg.arc(0, 0, r, 0, Math.PI * 2); gg.strokeStyle = col; gg.lineWidth = lw; gg.stroke(); }); }
function floorLabel(g, x, y, s, col, a) { if (a <= 0) return; onPlane(g, x, y, 0, 'xy', gg => { gg.globalAlpha = a; gg.fillStyle = col; gg.font = font(700, 100); gg.textAlign = 'center'; gg.save(); gg.scale(.0045, .0045); gg.fillText(s, 0, 35); gg.restore(); }); }
const on = (t, ranges) => { let a = 0; for (const [t0, t1] of ranges) a = Math.max(a, ss(seg(t, t0, t0 + .3)) * (1 - ss(seg(t, t1 - .3, t1)))); return a; };
function lamp(gg, x, y, lit, col, r = .12) {
  gg.beginPath(); gg.arc(x, y, r, 0, Math.PI * 2); gg.fillStyle = css(mix(C.ghost, col, lit)); gg.fill();
  if (lit > .01) { gg.globalAlpha = lit * .4; gg.beginPath(); gg.arc(x, y, r * 2, 0, Math.PI * 2); gg.fillStyle = col; gg.fill(); gg.globalAlpha = 1; }
}
function label(gg, s, x, y, sc = .0026, col = C.ink, al = 'center', fam = 'Newsreader') { gg.fillStyle = col; gg.font = font(600, 100, fam); gg.textAlign = al; gg.save(); gg.translate(x, y); gg.scale(sc, sc); gg.fillText(s, 0, 0); gg.restore(); }
function board(g, B, top, h, fn) { onPlane(g, B.x, WALL_Y + .002, 0, 'xz', gg => { gg.fillStyle = DARK; gg.fillRect(0, -top, B.w, h); gg.strokeStyle = SUBJ; gg.lineWidth = .06; gg.strokeRect(0, -top, B.w, h); fn(gg); }); }
function wrap(g, s, maxW) { const out = []; let line = ''; for (const w of s.split(' ')) { const tst = line ? line + ' ' + w : w; if (g.measureText(tst).width > maxW && line) { out.push(line); line = w; } else line = tst; } if (line) out.push(line); return out; }

const PEOPLE = [
  [PRIYA, walker([[0, 7.4, 4.4], [v(29.8), 7.4, 4.4], [v(33.3), SPOT[0], SPOT[1]], [DUR, SPOT[0], SPOT[1]]])],
  [GUARD, walker([[0, 2.2, .2], [DUR, 2.2, .2]])],
  [THIEF, walker([[0, 5.6, 3.4], [v(6.0), 5.6, 3.4], [v(7.4), SPOT[0], SPOT[1]], [v(28.9), SPOT[0], SPOT[1]], [v(31.0), 1.2, 3.0], [DUR, 1.2, 3.0]])],
];
// Priya only steps into the scene in part 4 (she waits off the strip before that)
const priyaA = t => ss(seg(t, v(29.6), v(30.0)));

// ---------- camera: keys in (s, d) with X = s + d/2, Y = s - d/2 ----------
const K = (t, X, Y, k) => [t, (X + Y) / 2, X - Y, k];
const CAM = [K(0, 3.4, 1.6, 79), K(v(6.0), 3.4, 1.6, 79), K(v(7.6), 3.0, 1.2, 76), K(v(15.8), 3.0, 1.2, 76),
  K(v(17.0), 8.2, .9, 74), K(v(21.0), 8.2, .9, 74), K(v(22.2), 3.0, 1.4, 78), K(v(29.6), 3.0, 1.4, 78), K(v(31.0), 4.0, 2.2, 72), K(v(36.0), 3.6, 1.8, 74),
  K(v(37.2), 12.8, .7, 74), K(v(39.3), 12.8, .7, 74), K(v(40.4), 17.8, .9, 70), K(v(49.0), 18.0, .9, 70),
  K(v(50.2), 24.8, -0.1, 76), K(DUR, 24.8, -0.1, 76)];
function camAt(t) {
  let a = CAM[0], b = CAM[CAM.length - 1];
  for (let i = 0; i < CAM.length - 1; i++) if (t >= CAM[i][0] && t <= CAM[i + 1][0]) { a = CAM[i]; b = CAM[i + 1]; break; }
  if (t > b[0]) a = b;
  const f = a === b ? 0 : eio((t - a[0]) / (b[0] - a[0]));
  const s = lerp(a[1], b[1], f), d = lerp(a[2], b[2], f), k = lerp(a[3], b[3], f);
  return { x: s + d / 2, y: s - d / 2, z: 0, k };
}

// ---------- floor phrases (English, Newsreader; one accent word each) ----------
const PH = [
  { t0: v(0.3), at: v(1.6), lines: [[['answer: ', 'n'], ['A', 'na']]] },
  { t0: v(7.5), at: v(8.6), lines: [[['1000 ', 'n'], ['guesses?', 'na']]] },
  { t0: v(12.3), at: v(13.4), lines: [[['account ', 'n'], ['lockout', 'na']]] },
  { t0: v(16.8), at: v(18.2), lines: [[['rate ', 'n'], ['limiting', 'na']]] },
  { t0: v(22.4), at: v(23.4), lines: [[['wrong ', 'na'], ['badge', 'n']]] },
  { t0: v(25.0), at: v(26.0), lines: [[['gate ', 'n'], ['locked', 'na']]] },
  { t0: v(27.8), at: v(28.6), lines: [[['longer ', 'na'], ['wait', 'n']]] },
  { t0: v(33.3), at: v(34.0), lines: [[['Priya locked ', 'n'], ['out', 'na']]] },
  { t0: v(35.2), at: v(35.9), lines: [[['denial', 'na'], [' of service', 'n']]] },
  { t0: v(38.0), at: v(38.8), lines: [[['growing ', 'n'], ['delay', 'na']]] },
  { t0: v(41.0), at: v(42.0), lines: [[['429', 'na'], [' too many', 'n']]] },
  { t0: v(43.5), at: v(44.5), lines: [[['per account · per ', 'n'], ['IP', 'na']]] },
  { t0: v(47.0), at: v(48.0), lines: [[['spraying ', 'n'], ['caught', 'na']]] },
  { t0: v(52.0), at: v(53.0), lines: [[['what ', 'n'], ['catches', 'na'], [' it?', 'n']]] },
];
PH.forEach((P, i) => { P.t1 = i + 1 < PH.length ? PH[i + 1].t0 - .35 : DUR + 1; P.gap = .25; });
PH[8].t1 = v(35.95); PH[12].t1 = v(48.95); PH[9].t1 = Math.min(PH[9].t1, v(39.25)); PH[0].t1 = v(5.9); PH[1].t1 = Math.min(PH[1].t1, v(11.9)); PH[3].t1 = v(20.95);
const SCREEN_Y = 1340;
for (const P of PH) {
  Object.assign(P, { x: 0, y: 0, z: 0, step: .11, scale: .56, dv: 1.6, indent: .4 });
  P.lineGap = P.gap;
  const L = phraseLayout(P);
  iso.cam = camAt(P.at);
  const [x0, x1, y0, y1] = phraseWorld(P, L), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const [tx, ty] = iso.unP(W / 2 + (P.dx || 0), SCREEN_Y + (P.dy || 0), 0);
  P.x = tx - cx; P.y = ty - cy; P.L = L;
}
function under(t, sx, sy) { const keep = iso.cam; iso.cam = camAt(t); const p = iso.unP(sx, sy, 0); iso.cam = keep; return p; }
const RA = under(v(2), 400, 1140), RBp = under(v(2), 680, 1140);
const QA = under(v(55), 400, 1160), QBp = under(v(55), 680, 1160);

// ---------- events (sound) ----------
const EV = [];
const E = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
PART.forEach((t, i) => E(Math.max(0, t - .05), 'chord', { i }));
for (const P of PH) { let last = -1; for (const c of P.L) { if (c.tc - last > .2) { E(c.tc, 'char', { acc: c.col === C.accent, big: c.size > 1 }); last = c.tc; } } }
for (const [pp, w] of PEOPLE) { let last = -1; for (let t = 0; t < DUR; t += 1 / 60) { if (pp === PRIYA && t < v(29.6)) continue; const p = w(t); if (!p.walking) { last = -1; continue; } const n = Math.floor(p.phase / Math.PI); if (n !== last) { if (last >= 0) E(t, 'step'); last = n; } } }
E(T_A, 'lamp');
for (let t = T_G0; t < T_G1; t += .16) E(t, 'tick');
E(T_RULE, 'lamp');
T_RS.forEach(t => E(t, 'tick')); E(T_R6, 'deny');
T_TAP.forEach(t => { E(t, 'beep'); E(t + .2, 'deny'); });
E(T_LOCK, 'gate'); E(T_LOCK + .5, 'lock'); E(T_W2, 'tick');
E(T_PTAP, 'beep'); E(T_PTAP + .2, 'deny');
E(T_NOPERM, 'lock'); T_BO.forEach(t => E(t, 'lamp'));
for (let i = 0; i < 6; i++) E(T_REQ0 + i * .25, 'tick');
E(T_429, 'deny'); E(T_MA, 'beep'); E(T_MI, 'beep'); E(T_SPR, 'lamp');
E(T_Q, 'lamp'); E(T_QA, 'tick'); E(T_QB, 'tick');
EV.sort((a, b) => a.t - b.t);

// ---------- the room ----------
const fails = t => T_TAP.filter(x => t > x + .15).length;
const locked = t => ss(seg(t, T_LOCK, T_LOCK + .4));
function walls(g, t) {
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, .25, 60, WH, tri('#0A100C', .1, .12));
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, 60, .25, WH, tri('#0A100C', .1, .12));
  for (const y0 of [2.6, 6.6]) onPlane(g, WALL_X + .001, y0, 0, 'yz', gg => { gg.fillStyle = GREEN; gg.fillRect(-2.2, -2.3, 2.2, 1.3); gg.fillStyle = DARK; gg.fillRect(-1.15, -2.3, .06, 1.3); });
  onPlane(g, WALL_X, WALL_Y + .002, 0, 'xz', gg => { gg.fillStyle = SUBJ; gg.fillRect(0, -.16, 40, .16); });
  // /login door: green, dims to dark while locked
  const lk = locked(t);
  onPlane(g, LOGIN.x, WALL_Y + .002, 0, 'xz', gg => {
    gg.fillStyle = hex(mix(GREEN, mix(DARK, SUBJ, .25), lk)); gg.fillRect(0, -2.1, LOGIN.w, 2.1);
    gg.strokeStyle = SUBJ; gg.lineWidth = .07; gg.strokeRect(0, -2.1, LOGIN.w, 2.1);
    label(gg, '/login', LOGIN.w / 2, -2.32, .0022, '#DFFFE6', 'center', 'Inter');
  });
  // ATTEMPTS board: guesses counter (part 1), then three fail lamps + lock state
  board(g, AB, 2.6, 2.1, gg => {
    label(gg, 'ATTEMPTS', AB.w / 2, -2.2, .0026, GREEN);
    const gc = on(t, [[T_G0 - .2, v(12.0)]]);
    if (gc > .01) { gg.globalAlpha = gc; const n = Math.round(1000 * eo(clamp(seg(t, T_G0, T_G1))));
      label(gg, 'guesses', AB.w / 2, -1.55, .0022, MUTE, 'center', 'Inter'); label(gg, String(n).padStart(4, '0'), AB.w / 2, -.75, .0062, SUBJ, 'center', 'Inter'); gg.globalAlpha = 1; }
    const la = ss(seg(t, v(12.0), v(12.4)));
    if (la > .01) { gg.globalAlpha = la;
      const nf = fails(t);
      for (let i = 0; i < 3; i++) { const demo = t < v(21.5) ? on(t, [[T_RULE + i * .25, v(21.0)]]) : 0; lamp(gg, 1.2 + i * 1.1, -1.55, Math.max(demo, i < nf ? 1 : 0), SUBJ, .16); }
      const rule = ss(seg(t, T_RULE, T_RULE + .3));
      if (t < T_LOCK) label(gg, '3 wrong  →  lock', AB.w / 2, -.65, .0022, css(mix(MUTE, '#DFFFE6', rule)), 'center', 'Inter');
      else { const w2 = t > T_W2; label(gg, w2 ? 'LOCKED · next wait 60s' : 'LOCKED · wait 30s', AB.w / 2, -.65, .0021, SUBJ, 'center', 'Inter'); }
      gg.globalAlpha = 1; }
  });
  // RATE LIMIT board: 5 slots per minute, the 6th request is blocked
  board(g, RB, 2.6, 2.1, gg => {
    label(gg, 'RATE LIMIT', RB.w / 2, -2.2, .0026, GREEN);
    label(gg, '5 requests / minute', RB.w / 2, -1.72, .0019, '#DFFFE6', 'center', 'Inter');
    for (let i = 0; i < 6; i++) { const a = ss(seg(t, i < 5 ? T_RS[i] : T_R6, (i < 5 ? T_RS[i] : T_R6) + .2)), x = .35 + i * .68;
      gg.fillStyle = i < 5 ? css(mix('#0B2412', GREEN, a)) : css(mix('#0B2412', SUBJ, a)); gg.fillRect(x, -1.35, .5, .45);
      if (i === 5 && a > .01) { gg.globalAlpha = a; label(gg, '✗', x + .25, -.98, .003, DARK, 'center', 'Inter'); gg.globalAlpha = 1; } }
    const b = ss(seg(t, T_R6, T_R6 + .3));
    label(gg, b > .5 ? '6th: blocked, wait' : 'each slot = 1 request', RB.w / 2, -.45, .0019, b > .5 ? SUBJ : MUTE, 'center', 'Inter');
  });
  // BACKOFF board: no permanent lock, a growing delay
  board(g, BB, 2.6, 2.1, gg => {
    label(gg, 'BACKOFF', BB.w / 2, -2.2, .0026, GREEN);
    const np = ss(seg(t, T_NOPERM, T_NOPERM + .4));
    label(gg, 'lock forever', BB.w / 2, -1.62, .0021, css(mix('#DFFFE6', MUTE, np)), 'center', 'Inter');
    if (np > .01) { gg.strokeStyle = SUBJ; gg.lineWidth = .06; gg.beginPath(); gg.moveTo(1.0, -1.69); gg.lineTo(1.0 + (BB.w - 2.0) * np, -1.69); gg.stroke(); }
    ['1s', '2s', '4s', '8s'].forEach((s, i) => { const a = ss(seg(t, T_BO[i], T_BO[i] + .25)), x = .75 + i * 1.04;
      lamp(gg, x, -1.0, a, GREEN, .1 + i * .03); label(gg, s, x, -.42, .0022, css(mix(MUTE, '#DFFFE6', a)), 'center', 'Inter'); });
  });
  // SERVER board: 429 + meters per account / per IP
  board(g, SB, 2.6, 2.2, gg => {
    const a4 = ss(seg(t, T_429, T_429 + .3));
    label(gg, '429', SB.w / 2, -1.78, .0052, css(mix(MUTE, SUBJ, a4)), 'center', 'Inter');
    label(gg, 'Too Many Requests', SB.w / 2, -1.35, .0021, css(mix(MUTE, '#DFFFE6', a4)), 'center', 'Inter');
    [['per account', T_MA], ['per IP', T_MI]].forEach(([n, t0], i) => { const y = -.95 + i * .45, f = eo(clamp(seg(t, t0, t0 + .9)));
      label(gg, n, .3, y + .1, .0019, '#DFFFE6', 'left', 'Inter');
      gg.fillStyle = '#0B2412'; gg.fillRect(2.1, y - .08, 2.3, .22); gg.fillStyle = i ? SUBJ : GREEN; gg.fillRect(2.1, y - .08, 2.3 * f * .85, .22); });
  });
  const q = on(t, [[T_Q, DUR]]);
  board(g, QB, 2.5, 2.0, gg => { label(gg, '1 password ×', QB.w / 2, -2.05, .0023, SUBJ); label(gg, '1000s of accounts', QB.w / 2, -1.62, .0023, SUBJ);
    label(gg, 'caught by?', QB.w / 2, -1.18, .0026, css(mix(MUTE, '#DFFFE6', q)));
    label(gg, 'A  per-account lockout', QB.w / 2, -.75, .0019, css(mix(MUTE, GREEN, ss(seg(t, T_QA, T_QA + .3)))), 'center', 'Inter');
    label(gg, 'B  IP + global rate limit', QB.w / 2, -.4, .0019, css(mix(MUTE, SUBJ, ss(seg(t, T_QB, T_QB + .3)))), 'center', 'Inter'); });
}

function badge(x, y, z, col, a, sc = 1, txt) {
  if (a <= .01) return;
  iso.bill(x, y, z, gg => { gg.globalAlpha = a; gg.fillStyle = '#EEC677'; gg.beginPath(); gg.roundRect(-.13 * sc, -.18 * sc, .26 * sc, .2 * sc, .03); gg.fill();
    gg.fillStyle = col; gg.fillRect(-.09 * sc, -.15 * sc, .18 * sc, .05 * sc);
    if (txt) { gg.font = font(600, 100, 'Inter'); gg.save(); gg.scale(.0021, .0021); const tw = gg.measureText(txt).width * .0021; gg.restore();
      gg.fillStyle = 'rgba(4,8,5,.88)'; gg.beginPath(); gg.roundRect(-tw / 2 - .12, -.62, tw + .24, .3, .06); gg.fill(); label(gg, txt, 0, -.41, .0021, col, 'center', 'Inter'); }
    gg.globalAlpha = 1; }, { bias: 3, cull: false });
}
function props(t) {
  // turnstile: two orange posts, a bar that is green (open) and turns orange and drops when locked
  const lk = locked(t);
  iso.box(GATE.x, GATE.y, 0, .22, .5, 1.0, tri(SUBJ, .2, .2), { bias: -.5 });
  iso.box(GATE.x + 1.25, GATE.y, 0, .22, .5, 1.0, tri(SUBJ, .2, .2), { bias: -.5 });
  iso.box(GATE.x + .22, GATE.y + .2, lerp(.8, .2, lk), 1.03, .08, .09, tri(hex(mix(GREEN, SUBJ, lk)), .2, .2), { bias: -.4 });
  // badge reader lamp on the right post: flashes orange on every wrong tap, green otherwise
  const flash = Math.max(...T_TAP.map(x => on(t, [[x, x + .7]])), on(t, [[T_PTAP, T_PTAP + 1.2]]));
  iso.bill(GATE.x + 1.36, GATE.y + .25, 1.12, gg => { lamp(gg, 0, 0, Math.max(.35, flash), flash > .05 || lk > .5 ? SUBJ : GREEN, .07); }, { bias: 3, cull: false });
  // guard's stool-desk
  iso.box(1.6, -.4, 0, .9, .4, .8, tri(DARK, .25, .2), { bias: -.55 });
  // server box with blinking lights
  iso.box(SERVER.x, SERVER.y, 0, .9, .7, 1.6, tri(DARK, .25, .2), { bias: -.5, decal: (I, b) => {
    onPlane(g, b.x, b.y + b.d + .001, 0, 'xz', gg => { for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { gg.fillStyle = (Math.floor(t * 5 + i + r * 2) % 4) ? '#0B2412' : (t > T_429 ? SUBJ : GREEN); gg.fillRect(.15 + i * .22, -1.4 + r * .32, .14, .08); } });
  } });
  // a burst of requests flies at the server; after 429 they bounce back orange
  for (let i = 0; i < 8; i++) { const t0 = T_REQ0 + i * .28, f = seg(t, t0, t0 + .9); if (f <= 0 || f >= 1) continue;
    const back = t0 + .9 > T_429 && i >= 5; const x0 = 12.4, y0 = 3.8, x1 = SERVER.x + .2, y1 = SERVER.y + 1.0;
    const ff = back ? (f < .5 ? f * 2 : 2 - f * 2) : f;
    iso.bill(lerp(x0, x1, eio(ff)), lerp(y0, y1, eio(ff)), .9 + Math.sin(ff * Math.PI) * .3, gg => { gg.fillStyle = back && f > .5 ? SUBJ : GREEN; gg.beginPath(); gg.roundRect(-.14, -.1, .28, .2, .04); gg.fill(); }, { bias: 3, cull: false }); }

  const pr = PEOPLE[0][1](t), th = PEOPLE[2][1](t);
  badge(th.x + .3, th.y - .15, 1.15, SUBJ, on(t, [[v(7.4), v(30.6)]]), 1.2, t > T_LOCK ? 'LOCKED' : t > T_TAP[0] ? 'wrong ×' + fails(t) : 'guessing…');
  badge(pr.x + .3, pr.y - .15, 1.15, t > T_PTAP ? SUBJ : GREEN, on(t, [[v(29.8), v(39.2)]]) * priyaA(t), 1.2, t > T_PTAP ? 'Priya · LOCKED OUT' : 'Priya · real badge');
}

function people(t) {
  for (const [pp, w] of PEOPLE) { const a = pp === PRIYA ? priyaA(t) : 1; if (a <= .01) continue; const s = w(t);
    iso.bill(s.x, s.y, 0, gg => { gg.globalAlpha = a; drawPerson(gg, pp, { walking: s.walking, phase: s.phase }); gg.globalAlpha = 1; }); }
}

function marks(g, t) {
  const endP1 = v(6.0);
  const aA = on(t, [[T_A, endP1]]), aB = on(t, [[v(.9), endP1]]);
  ring(g, RA[0], RA[1], .5, GREEN, aA); floorLabel(g, RA[0], RA[1], 'A', GREEN, aA);
  ring(g, RBp[0], RBp[1], .5, MUTE, aB); floorLabel(g, RBp[0], RBp[1], 'B', MUTE, aB);
  const th = PEOPLE[2][1](t); ring(g, th.x, th.y, .55, SUBJ, on(t, [[T_G0, v(12)], [T_TAP[0], v(29.2)]]));
  const pr = PEOPLE[0][1](t); ring(g, pr.x, pr.y, .55, SUBJ, on(t, [[T_PTAP, v(37.0)]]) * priyaA(t));
  const endA = 1 - ss(seg(t, DUR - 1.2, DUR - .6));
  const qa = ss(seg(t, T_QA, T_QA + .3)) * endA, qb = ss(seg(t, T_QB, T_QB + .3)) * endA;
  ring(g, QA[0], QA[1], .5, GREEN, qa); floorLabel(g, QA[0], QA[1], 'A', GREEN, qa);
  ring(g, QBp[0], QBp[1], .5, C.accent, qb); floorLabel(g, QBp[0], QBp[1], 'B', C.accent, qb);
}

// ---------- screen overlay ----------
function overlay(g, t) {
  g.save();
  g.fillStyle = 'rgba(4,8,5,.88)'; g.beginPath(); g.roundRect(40, 56, W - 80, 128, 22); g.fill();
  g.textBaseline = 'alphabetic'; g.font = font(700, 46); g.fillStyle = '#34D399'; g.fillText('ACCESS GRANTED', 76, 118);
  const w1 = g.measureText('ACCESS GRANTED ').width; g.fillStyle = C.accent; g.fillText('· 18', 76 + w1, 118);
  g.font = font(500, 27); g.fillStyle = '#DFFFE6'; g.fillText('Account lockout and rate limiting', 78, 158);
  g.font = font(600, 21, 'Inter'); g.fillStyle = '#DFFFE6'; g.textAlign = 'right'; g.letterSpacing = '3px'; g.fillText('DEBUG DIARIES', W - 72, 112); g.letterSpacing = '0px';
  g.textAlign = 'center';
  for (const s of SUBS) {
    if (t < s.t0 || t >= s.t1) continue;
    g.font = font(600, 42); const lines = wrap(g, s.text, 880), lh = 54, bottom = 1720, padY = 22;
    const tw = Math.max(...lines.map(l => g.measureText(l).width));
    const top = bottom - lines.length * lh - padY * 2 + 8;
    g.fillStyle = 'rgba(4,8,5,.88)'; g.beginPath(); g.roundRect(W / 2 - tw / 2 - 30, top, tw + 60, bottom - top, 18); g.fill();
    g.fillStyle = '#DFFFE6'; lines.forEach((l, i) => g.fillText(l, W / 2, top + padY + 38 + i * lh));
  }
  g.font = font(600, 22, 'Inter'); g.fillStyle = '#DFFFE6'; g.letterSpacing = '2px'; g.fillText('LVL 02 · AUTHENTICATION BASICS · 18/148', W / 2, 1808); g.letterSpacing = '0px';
  g.restore();
}

function render(g, t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  iso.g = g; iso.cam = camAt(t);
  floor(g);
  marks(g, t);
  for (const P of PH) floorType(g, t, P, P.L);
  walls(g, t);
  props(t); people(t); iso.flush();
  overlay(g, t);
}

window.DUR = DUR; window.EV = EV;
window.render = t => { render(g, t);
  if (!window.__bc) { window.__bc = document.createElement('canvas'); window.__bc.width = W; window.__bc.height = H; }
  const bx = window.__bc.getContext('2d'); bx.clearRect(0, 0, W, H);
  bx.filter = 'blur(12px)'; bx.drawImage(cv, 0, 0); bx.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .75; g.drawImage(window.__bc, 0, 0); g.restore(); };
window.READY = true;
