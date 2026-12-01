// Access Granted 19 — "MFA vs 2FA vs 2-step verification"
// Debug Diaries · IAM series · Level 03 (MFA and Passwordless) · reel 19/148
// Lemo-Opuscar "Isometric People Scene" style, 1080x1920 portrait, neon green + Claude orange look (lemo/iam-kit/PALETTE.md).
// Voice: content/debug-diaries/iam-19/p1..p6.mp3
// Story: the LAST QUIZ board lights B (IP + global rate limit). Three doors on the lobby wall light up: MFA, 2FA, 2-STEP —
// "all the same?". The FACTORS board lights KNOW (keypad), HAVE (badge), ARE (fingerprint); a bracket joins two different
// panels: MFA = 2+ different types. Gate 1: Priya types her PIN (know) and taps her badge (have) -> door opens, 2FA, a kind
// of MFA. Gate 2: Ravi types his PIN, the guard asks "first pet's name?" -> two steps, both KNOW -> the gate opens, but the
// board says 2-STEP yes, MFA no. REAL APPS board: password + authenticator code (a phone shows a rolling code) = real 2FA;
// password + security question = 2 steps, 1 factor. Quiz: badge + fingerprint — A 2FA, or B only 2-step?
import { iso, W, H, C, TOPS, LEGS, tri, mix, hex, css, clamp, lerp, seg, ss, eo, eio, onPlane, fillPoly,
  phraseLayout, floorType, phraseWorld, drawPerson, font } from './kit.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
await Promise.all(['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Newsreader`)).concat(
  ['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Inter`))));

// ---------- timeline (voice starts at VO; phrase starts from scripts/audio/tighten.py) ----------
const VO = 1.0, v = x => x + VO;
const PART = [0.06, 12.425, 23.759, 33.044, 42.072, 51.842].map(v), VEND = v(61.152);
const DUR = +(VEND + 1.6).toFixed(2);
const SUBS = [
  [0.06, 'Last quiz answer:'], [1.494, 'B!'], [2.152, 'IP and global rate limiting,'], [4.308, 'because spraying tries each account just once.'],
  [7.531, 'Today:'], [8.165, 'MFA,'], [9.175, '2FA and two-step verification.'], [11.178, 'Are all three the same?'],
  [12.425, 'A factor means'], [13.767, 'a category of proof:'], [15.408, 'something you know,'], [16.8, 'something you have,'], [18.461, 'or something you are.'],
  [20.289, 'MFA means'], [21.41, 'two or more different categories.'],
  [23.759, 'Think of the office lobby.'], [25.034, 'Priya tells the gate her PIN,'], [26.771, 'then taps her badge.'], [27.97, 'One she knows, one she has.'],
  [29.714, 'Two different factors: that is 2FA, one case of MFA.'],
  [33.044, 'Now a second gate.'], [34.187, 'First the PIN,'], [35.025, 'then the guard asks:'], [36.374, '"Your first pet\'s name?"'], [37.473, 'Two steps,'],
  [38.317, 'but both are things you know.'], [39.481, 'That is two-step verification,'], [41.179, 'not MFA.'],
  [42.072, 'In real apps, a password'], [44.1, 'then an authenticator app code:'], [45.93, 'that is real 2FA.'], [47.726, 'But a password, then a security question:'],
  [49.826, 'just two steps,'], [51.009, 'one factor.'],
  [51.842, 'Clearance check!'], [52.869, 'Badge plus fingerprint:'], [54.348, 'A, 2FA,'], [55.758, 'or B,'], [56.478, 'only two-step verification?'],
  [58.198, 'Answer in the next reel.'], [59.633, 'Follow Debug Diaries.'],
].map(([t, text], i, a) => ({ t0: v(t), t1: i + 1 < a.length ? v(a[i + 1][0]) : DUR, text }));

// ---------- the place (metres; x down-right, y down-left) ----------
const WALL_Y = -1.4, WALL_X = -6, WH = 3.3;
const SUBJ = '#D97757', GREEN = '#00FF66', DARK = '#0F1A12', WHITE = '#FFFFFF', MUTE = '#6F8F78', TXT = '#DFFFE6', DIM = '#0B2412';
const RECAP = { x: -3.6, w: 4.2 };
const DOORS = [{ x: 1.4, n: 'MFA' }, { x: 3.4, n: '2FA' }, { x: 5.4, n: '2-STEP' }];   // w 1.4
const FAC = { x: 13.0, w: 6.4 };
// each station lies along one X−Y line: the board on the wall sits straight above (on screen) the gate's walker
const G1 = 31.0, G1B = { x: 26.4, w: 3.6 };              // gate 1 posts at x 20.0 / 21.25, its board up-left of it
const G2 = 46.0, G2B = { x: 41.4, w: 3.6 };
const APPS = { x: 55.6, w: 6.6 }, PHONE = { x: 63.3, y: .1 };
const QUIZ = { x: 73.0, w: 5.8 }, READER = { x: 79.1, y: 1.8 };
const PRIYA = { h: 1.66, top: TOPS[0], legs: LEGS[0], hairLong: true };
const RAVI = { h: 1.78, top: TOPS[3], legs: LEGS[1] };
const GUARD = { h: 1.80, top: SUBJ, legs: LEGS[2] };

// beats
const T_B = v(1.494), T_D = [v(8.165), v(9.175), v(10.0)], T_SAME = v(11.178);
const T_KN = v(15.408), T_HV = v(16.8), T_AR = v(19.21), T_MFA = v(20.289), T_DIFF = v(21.41);
const T_PIN1 = v(25.1), T_BAD1 = v(26.85), T_BOTH1 = v(27.97), T_OPEN1 = v(29.75), T_CASE = v(31.4);
const T_PIN2 = v(34.2), T_ASK = v(35.05), T_ANS = v(36.9), T_2ST = v(37.47), T_BK = v(38.32), T_OPEN2 = v(39.5), T_NOT = v(41.18);
const T_PW = v(42.2), T_CODE = v(44.1), T_2FA = v(46.634), T_SQ = v(47.8), T_2S = v(49.83), T_1F = v(51.01);
const T_Q = v(51.85), T_QBF = v(52.87), T_QA = v(54.35), T_QB = v(55.76);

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
const on = (t, ranges) => { let a = 0; for (const [t0, t1] of ranges) a = Math.max(a, ss(seg(t, t0, t0 + .3)) * (1 - ss(seg(t, t1 - .3, t1)))); return a; };

const FLOOR = '#020403', FLOOR_LINE = '#0B2412';
function floor(g) {
  { const _g = g.createLinearGradient(0, 0, W * .35, H); _g.addColorStop(0, '#000000'); _g.addColorStop(1, '#00CC54'); g.fillStyle = _g; g.fillRect(0, 0, W, H); }
  const P = (x, y) => iso.P(x, y, 0);
  fillPoly(g, [P(WALL_X, WALL_Y), P(130, WALL_Y), P(130, 60), P(WALL_X, 60)], FLOOR);
  g.save(); g.strokeStyle = FLOOR_LINE; g.lineWidth = 1.5;
  for (let x = WALL_X; x < 110; x += 1.5) { const a = P(x, WALL_Y), b = P(x, 40); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  for (let y = WALL_Y; y < 40; y += 1.5) { const a = P(WALL_X, y), b = P(120, y); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  g.restore();
}
function lamp(gg, x, y, lit, col, r = .12) {
  gg.beginPath(); gg.arc(x, y, r, 0, Math.PI * 2); gg.fillStyle = css(mix(DIM, col, lit)); gg.fill();
  if (lit > .01) { gg.globalAlpha *= 1; gg.save(); gg.globalAlpha = lit * .35; gg.beginPath(); gg.arc(x, y, r * 2, 0, Math.PI * 2); gg.fillStyle = col; gg.fill(); gg.restore(); }
}
function label(gg, s, x, y, sc = .0032, col = TXT, al = 'center', fam = 'Inter', wt = 600) { gg.fillStyle = col; gg.font = font(wt, 100, fam); gg.textAlign = al; gg.save(); gg.translate(x, y); gg.scale(sc, sc); gg.fillText(s, 0, 0); gg.restore(); }
function board(g, B, top, h, fn) { onPlane(g, B.x, WALL_Y + .002, 0, 'xz', gg => { gg.fillStyle = DARK; gg.fillRect(0, -top, B.w, h); gg.strokeStyle = SUBJ; gg.lineWidth = .06; gg.strokeRect(0, -top, B.w, h); fn(gg); }); }
function wrap(g, s, maxW) { const out = []; let line = ''; for (const w of s.split(' ')) { const tst = line ? line + ' ' + w : w; if (g.measureText(tst).width > maxW && line) { out.push(line); line = w; } else line = tst; } if (line) out.push(line); return out; }

// icons, drawn in metres on a board (centre cx, cy; size s)
function iconKeypad(gg, cx, cy, s, col) {
  gg.fillStyle = col; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { gg.beginPath(); gg.roundRect(cx + (c - 1) * s * .36 - s * .13, cy + (r - 1) * s * .36 - s * .13, s * .26, s * .26, s * .05); gg.fill(); }
}
function iconBadge(gg, cx, cy, s, col) {
  gg.fillStyle = col; gg.beginPath(); gg.roundRect(cx - s * .38, cy - s * .5, s * .76, s, s * .08); gg.fill();
  gg.fillStyle = DARK; gg.beginPath(); gg.arc(cx, cy - s * .12, s * .16, 0, Math.PI * 2); gg.fill(); gg.fillRect(cx - s * .24, cy + s * .16, s * .48, s * .08); gg.fillRect(cx - s * .1, cy - s * .46, s * .2, s * .06);
}
function iconPrint(gg, cx, cy, s, col) {
  gg.strokeStyle = col; gg.lineWidth = s * .06; gg.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const r = s * (.1 + i * .09); gg.beginPath(); gg.ellipse(cx, cy + s * .05, r * .8, r, 0, Math.PI * (1.08 - i * .02), Math.PI * (1.92 + i * .04)); gg.stroke(); }
  gg.beginPath(); gg.moveTo(cx, cy - s * .02); gg.lineTo(cx, cy + s * .4); gg.stroke();
}

// ---------- people ----------
const P1 = walker([[0, G1 + .62, 4.4], [v(23.9), G1 + .62, 4.4], [v(25.0), G1 + .62, 2.0], [T_OPEN1 + .25, G1 + .62, 2.0], [v(31.6), G1 + .62, -.5], [DUR, G1 + .62, -.5]]);
const P2 = walker([[0, G2 + .62, 4.6], [v(32.9), G2 + .62, 4.6], [v(34.1), G2 + .62, 2.0], [T_OPEN2 + .3, G2 + .62, 2.0], [v(41.3), G2 + .62, -.5], [DUR, G2 + .62, -.5]]);
const P3 = walker([[0, READER.x + .15, 5.6], [v(52.1), READER.x + .15, 5.6], [v(53.6), READER.x + .15, 3.2], [DUR, READER.x + .15, 3.2]]);
const PEOPLE = [
  [PRIYA, P1, t => ss(seg(t, v(23.6), v(23.9))) * (1 - ss(seg(t, v(31.4), v(32.0))))],
  [RAVI, P2, t => ss(seg(t, v(32.6), v(32.9))) * (1 - ss(seg(t, v(41.2), v(41.8))))],
  [GUARD, walker([[0, G2 - .9, 1.2], [DUR, G2 - .9, 1.2]]), () => 1],
  [PRIYA, P3, t => ss(seg(t, v(51.9), v(52.2)))],
];

// ---------- camera: keys in (s, d) with X = s + d/2, Y = s - d/2 ----------
// key(t, d, m, sy, k): d = X−Y of the subject (screen x centre), m = its screen-depth (x+y)/2 − z, placed at screen y sy.
const key = (t, d, m, sy, k) => [t, m - (sy - H / 2) / k, d, k];
const CAM = [
  key(0, -.1, -3.15, 700, 79), key(v(6.6), -.1, -3.05, 700, 79),
  key(v(7.8), 5.5, -.05, 700, 79), key(v(12.2), 5.5, .05, 700, 79),
  key(v(13.4), 17.6, 5.75, 700, 78), key(v(23.2), 17.6, 5.85, 700, 78),
  key(v(24.4), 29.6, 13.6, 880, 76), key(v(32.3), 29.6, 13.7, 880, 76),
  key(v(33.4), 44.6, 21.1, 880, 76), key(v(42.1), 44.6, 21.2, 880, 76),
  key(v(43.3), 60.6, 27.15, 720, 78), key(v(51.4), 60.6, 27.25, 720, 78),
  key(v(52.5), 77.3, 35.65, 720, 78), key(DUR, 77.3, 35.8, 720, 78)];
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
  { t0: v(0.3), at: v(1.5), t1: v(6.5), lines: [[['answer: ', 'n'], ['B', 'na']]] },
  { t0: v(8.1), at: v(9.0), t1: v(10.95), lines: [[['MFA · 2FA · ', 'n'], ['2-step', 'na']]] },
  { t0: v(11.1), at: v(11.5), t1: v(12.95), lines: [[['all the ', 'n'], ['same?', 'na']]] },
  { t0: v(13.7), at: v(15.0), t1: v(20.0), lines: [[['factor = proof ', 'n'], ['type', 'na']]] },
  { t0: v(20.3), at: v(21.0), t1: v(23.35), lines: [[['2+ ', 'na'], ['different types', 'n']]] },
  { t0: v(27.9), at: v(28.5), t1: v(29.6), lines: [[['know + ', 'n'], ['have', 'na']]] },
  { t0: v(29.75), at: v(30.5), t1: v(32.4), lines: [[['2FA', 'na'], [' is MFA too', 'n']]] },
  { t0: v(37.4), at: v(38.5), t1: v(41.0), lines: [[['2 steps · ', 'n'], ['1 factor', 'na']]] },
  { t0: v(41.15), at: v(41.5), t1: v(42.25), lines: [[['not ', 'na'], ['MFA', 'n']]] },
  { t0: v(46.6), at: v(47.0), t1: v(49.6), lines: [[['real ', 'n'], ['2FA', 'na']]] },
  { t0: v(49.85), at: v(50.3), t1: v(51.6), lines: [[['still ', 'n'], ['1 factor', 'na']]] },
  { t0: v(52.9), at: v(53.5), t1: DUR + 1, lines: [[['badge + ', 'n'], ['fingerprint?', 'na']]] },
];
const SCREEN_Y = 1350;
for (const P of PH) {
  Object.assign(P, { x: 0, y: 0, z: 0, step: .11, scale: .56, dv: 1.6, indent: .4, gap: .25 });
  P.lineGap = P.gap;
  const L = phraseLayout(P);
  iso.cam = camAt(P.at);
  const [x0, x1, y0, y1] = phraseWorld(P, L), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const [tx, ty] = iso.unP(W / 2 + (P.dx || 0), SCREEN_Y + (P.dy || 0), 0);
  P.x = tx - cx; P.y = ty - cy; P.L = L;
}

// ---------- events (sound) ----------
const EV = [];
const E = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
PART.forEach((t, i) => E(Math.max(0, t - .05), 'chord', { i }));
for (const P of PH) { let last = -1; for (const c of P.L) { if (c.tc - last > .2) { E(c.tc, 'char', { acc: c.col === C.accent, big: c.size > 1 }); last = c.tc; } } }
for (const [pp, w, al] of PEOPLE) { let last = -1; for (let t = 0; t < DUR; t += 1 / 60) { if (al(t) < .5) { last = -1; continue; } const p = w(t); if (!p.walking) { last = -1; continue; } const n = Math.floor(p.phase / Math.PI); if (n !== last) { if (last >= 0) E(t, 'step'); last = n; } } }
E(T_B, 'lamp'); T_D.forEach(t => E(t, 'lamp')); E(T_SAME, 'tick');
[T_KN, T_HV, T_AR].forEach(t => E(t, 'lamp')); E(T_MFA, 'slide'); E(T_DIFF, 'tick');
for (let i = 0; i < 4; i++) E(T_PIN1 + i * .16, 'tick');
E(T_BAD1, 'beep'); E(T_OPEN1, 'gate'); E(T_OPEN1 + .2, 'door'); E(T_CASE, 'lamp');
for (let i = 0; i < 4; i++) E(T_PIN2 + i * .16, 'tick');
E(T_ASK, 'lamp'); E(T_ANS, 'tick'); E(T_2ST, 'tick'); E(T_BK, 'deny'); E(T_OPEN2, 'gate'); E(T_NOT, 'lock');
E(T_PW, 'tick'); E(T_CODE, 'beep'); E(T_2FA, 'lamp'); E(T_SQ, 'tick'); E(T_2S, 'tick'); E(T_1F, 'deny');
E(T_Q, 'lamp'); E(T_QBF, 'beep'); E(T_QA, 'tick'); E(T_QB, 'tick');
EV.sort((a, b) => a.t - b.t);

// ---------- the room ----------
const open1 = t => ss(seg(t, T_OPEN1, T_OPEN1 + .45)), open2 = t => ss(seg(t, T_OPEN2, T_OPEN2 + .45));
function door(g, x, w, lit, name, nameCol) {
  onPlane(g, x, WALL_Y + .002, 0, 'xz', gg => {
    gg.fillStyle = css(mix(DIM, GREEN, lit)); gg.fillRect(0, -2.2, w, 2.2);
    gg.strokeStyle = SUBJ; gg.lineWidth = .07; gg.strokeRect(0, -2.2, w, 2.2);
    gg.fillStyle = DARK; gg.beginPath(); gg.arc(w * .82, -1.05, .06, 0, Math.PI * 2); gg.fill();
    if (name) { gg.fillStyle = DARK; gg.fillRect(-.1, -2.95, w + .2, .55); label(gg, name, w / 2, -2.53, .0036, nameCol || TXT); }
  });
}
function row(gg, y, s, col, a = 1, sc = .0029, x = .35, al = 'left') { if (a <= .01) return; gg.save(); gg.globalAlpha = a; label(gg, s, x, y, sc, col, al); gg.restore(); }
function walls(g, t) {
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, .25, 60, WH, tri('#0A100C', .1, .12));
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, 140, .25, WH, tri('#0A100C', .1, .12));
  onPlane(g, WALL_X, WALL_Y + .002, 0, 'xz', gg => { gg.fillStyle = SUBJ; gg.fillRect(0, -.16, 140, .16); });
  for (const y0 of [3.0, 7.0]) onPlane(g, WALL_X + .001, y0, 0, 'yz', gg => { gg.fillStyle = GREEN; gg.fillRect(-2.2, -2.5, 2.2, 1.3); gg.fillStyle = DARK; gg.fillRect(-1.15, -2.5, .06, 1.3); });

  // LAST QUIZ recap board
  board(g, RECAP, 3.0, 2.6, gg => {
    label(gg, 'LAST QUIZ', RECAP.w / 2, -2.5, .0042, GREEN);
    label(gg, '1 password × 1000s of accounts', RECAP.w / 2, -2.02, .0026, TXT);
    const b = ss(seg(t, T_B, T_B + .35));
    label(gg, 'A  per-account lockout', .35, -1.42, .0029, MUTE, 'left');
    gg.fillStyle = css(mix(DARK, '#0B2412', b)); gg.fillRect(.2, -1.08, RECAP.w - .4, .5);
    label(gg, 'B  IP + global rate limit', .35, -.72, .0029, css(mix(MUTE, GREEN, b)), 'left');
    if (b > .01) { gg.save(); gg.globalAlpha = b; label(gg, '✓', RECAP.w - .4, -.72, .0034, GREEN); gg.restore(); }
  });
  // three doors: MFA, 2FA, 2-STEP
  const same = ss(seg(t, T_SAME, T_SAME + .3)) * (1 - ss(seg(t, v(12.6), v(13.0))));
  DOORS.forEach((d, i) => { const lit = ss(seg(t, T_D[i], T_D[i] + .35)) * (1 - .5 * ss(seg(t, v(22.0), v(23.0))));
    door(g, d.x, 1.4, lit, d.n, css(mix(MUTE, i === 2 ? SUBJ : TXT, lit))); });
  if (same > .01) for (const xx of [2.9, 4.9]) onPlane(g, xx, WALL_Y + .002, 0, 'xz', gg => { gg.save(); gg.globalAlpha = same; label(gg, '=?', 0, -1.0, .0046, SUBJ); gg.restore(); });

  // FACTORS board: KNOW / HAVE / ARE
  board(g, FAC, 3.1, 2.9, gg => {
    label(gg, 'FACTORS', FAC.w / 2, -2.6, .0044, GREEN);
    const cols = [['KNOW', 'PIN · password', T_KN, iconKeypad], ['HAVE', 'badge · phone', T_HV, iconBadge], ['ARE', 'fingerprint · face', T_AR, iconPrint]];
    cols.forEach(([n, sub, t0, ic], i) => { const a = ss(seg(t, t0, t0 + .35)), cx = 1.07 + i * 2.13;
      gg.fillStyle = css(mix(DARK, '#0B2412', a)); gg.fillRect(cx - .95, -2.25, 1.9, 1.95);
      ic(gg, cx, -1.62, .72, css(mix('#1E3324', GREEN, a)));
      label(gg, n, cx, -.88, .0036, css(mix(MUTE, WHITE, a)));
      label(gg, sub, cx, -.5, .0021, css(mix('#2A4532', TXT, a))); });
    // MFA bracket: joins two DIFFERENT columns
    const m = ss(seg(t, T_DIFF, T_DIFF + .5));
    if (m > .01) { gg.save(); gg.globalAlpha = m; gg.strokeStyle = SUBJ; gg.lineWidth = .07;
      gg.beginPath(); gg.moveTo(1.07, -.22); gg.lineTo(1.07, -.1); gg.lineTo(1.07 + 2.13 * m, -.1); gg.lineTo(1.07 + 2.13 * m, -.22); gg.stroke(); gg.restore(); }
    const mm = ss(seg(t, T_MFA, T_MFA + .4));
    if (mm > .01) { gg.save(); gg.globalAlpha = mm; label(gg, 'MFA = 2+ different', FAC.w - .3, -2.6, .0024, SUBJ, 'right'); gg.restore(); }
  });

  // GATE 1 door + board
  door(g, G1 - .02, 1.5, lerp(.25, 1, open1(t)), 'GATE 1', TXT);
  board(g, G1B, 3.0, 2.6, gg => {
    label(gg, 'GATE 1', G1B.w / 2, -2.5, .0042, GREEN);
    const k = ss(seg(t, T_PIN1 + .5, T_PIN1 + .8)), h = ss(seg(t, T_BAD1, T_BAD1 + .3));
    lamp(gg, .45, -1.98, k, GREEN, .13); row(gg, -1.88, 'PIN → KNOW', css(mix(MUTE, TXT, k)), 1, .0029, .8);
    lamp(gg, .45, -1.38, h, GREEN, .13); row(gg, -1.28, 'badge → HAVE', css(mix(MUTE, TXT, h)), 1, .0029, .8);
    const r = ss(seg(t, T_OPEN1, T_OPEN1 + .35));
    row(gg, -.72, '2 types = 2FA ✓', GREEN, r, .0031);
    row(gg, -.3, '2FA is a kind of MFA', SUBJ, ss(seg(t, T_CASE, T_CASE + .35)), .0024);
  });
  // GATE 2 door + board
  door(g, G2 - .02, 1.5, lerp(.25, 1, open2(t)), 'GATE 2', TXT);
  board(g, G2B, 3.0, 2.6, gg => {
    label(gg, 'GATE 2', G2B.w / 2, -2.5, .0042, GREEN);
    const k = ss(seg(t, T_PIN2 + .5, T_PIN2 + .8)), q = ss(seg(t, T_ANS, T_ANS + .3)), bk = ss(seg(t, T_BK, T_BK + .3));
    const kc = css(mix(GREEN, SUBJ, bk));
    lamp(gg, .45, -1.98, k, kc, .13); row(gg, -1.88, 'PIN → KNOW', css(mix(MUTE, TXT, k)), 1, .0029, .8);
    lamp(gg, .45, -1.38, q, kc, .13); row(gg, -1.28, 'pet name → KNOW', css(mix(MUTE, TXT, q)), 1, .0029, .8);
    const s2 = ss(seg(t, T_OPEN2, T_OPEN2 + .35)), nm = ss(seg(t, T_NOT, T_NOT + .35));
    row(gg, -.72, '2-STEP ✓', GREEN, s2, .0031);
    row(gg, -.72, 'MFA ✗', SUBJ, nm, .0031, G2B.w - .35, 'right');
    row(gg, -.3, '2 steps, 1 type', SUBJ, bk, .0024);
  });
  // REAL APPS board
  board(g, APPS, 3.0, 2.7, gg => {
    label(gg, 'REAL APPS', APPS.w / 2, -2.5, .0044, GREEN);
    const pw = ss(seg(t, T_PW, T_PW + .3)), cd = ss(seg(t, T_CODE, T_CODE + .3)), ok = ss(seg(t, T_2FA, T_2FA + .3));
    row(gg, -1.95, 'password', TXT, pw, .0029);
    row(gg, -1.95, '+ app code', TXT, cd, .0029, 2.0);
    row(gg, -1.95, 'KNOW + HAVE', GREEN, cd, .0022, 4.05);
    row(gg, -1.5, '= 2FA ✓', GREEN, ok, .0033, 4.05);
    gg.save(); gg.globalAlpha = ss(seg(t, T_SQ - .3, T_SQ)); gg.fillStyle = '#1E3324'; gg.fillRect(.3, -1.22, APPS.w - .6, .03); gg.restore();
    const sq = ss(seg(t, T_SQ, T_SQ + .3)), st = ss(seg(t, T_2S, T_2S + .3)), one = ss(seg(t, T_1F, T_1F + .3));
    row(gg, -.82, 'password', TXT, sq, .0029);
    row(gg, -.82, '+ security Q', TXT, sq, .0029, 2.0);
    row(gg, -.82, 'KNOW + KNOW', SUBJ, st, .0022, 4.05);
    row(gg, -.37, '= 1 factor ✗', SUBJ, one, .0033, 4.05);
  });
  // QUIZ board
  board(g, QUIZ, 3.0, 2.7, gg => {
    label(gg, 'CLEARANCE CHECK', QUIZ.w / 2, -2.5, .0038, GREEN);
    const b = ss(seg(t, T_QBF, T_QBF + .35));
    iconBadge(gg, QUIZ.w / 2 - 1.0, -1.65, .7, css(mix('#1E3324', SUBJ, b)));
    label(gg, '+', QUIZ.w / 2, -1.5, .005, css(mix('#1E3324', TXT, b)));
    iconPrint(gg, QUIZ.w / 2 + 1.0, -1.72, .78, css(mix('#1E3324', SUBJ, b)));
    row(gg, -.75, 'A   2FA', GREEN, ss(seg(t, T_QA, T_QA + .3)), .0034, .5);
    row(gg, -.75, 'B   only 2-step', SUBJ, ss(seg(t, T_QB, T_QB + .3)), .0034, QUIZ.w - .45, 'right');
    row(gg, -.3, '?', TXT, ss(seg(t, T_QB + .6, T_QB + .9)), .0034, QUIZ.w / 2, 'center');
  });
}

// floating tag (dark box + text) as a billboard
function tag(x, y, z, txt, col, a, sc = .0024) {
  if (a <= .01) return;
  iso.bill(x, y, z, gg => { gg.globalAlpha = a; gg.font = font(600, 100, 'Inter'); gg.save(); gg.scale(sc, sc); const tw = gg.measureText(txt).width * sc; gg.restore();
    const hh = sc * 130;
    gg.fillStyle = 'rgba(4,8,5,.88)'; gg.beginPath(); gg.roundRect(-tw / 2 - .14, -hh, tw + .28, hh + .02, .07); gg.fill();
    gg.strokeStyle = col; gg.lineWidth = .025; gg.stroke();
    label(gg, txt, 0, -hh * .27, sc, col); gg.globalAlpha = 1; }, { bias: 4, cull: false });
}
function badgeCard(x, y, z, col, a) {
  if (a <= .01) return;
  iso.bill(x, y, z, gg => { gg.globalAlpha = a; gg.fillStyle = '#EEC677'; gg.beginPath(); gg.roundRect(-.13, -.18, .26, .2, .03); gg.fill();
    gg.fillStyle = col; gg.fillRect(-.09, -.15, .18, .05); gg.globalAlpha = 1; }, { bias: 3, cull: false });
}
function gate(t, gx, op, flash) {
  iso.box(gx, .7, 0, .22, .5, 1.05, tri(SUBJ, .2, .2), { bias: -.5 });
  iso.box(gx + 1.25, .7, 0, .22, .5, 1.05, tri(SUBJ, .2, .2), { bias: -.5 });
  const len = 1.03 * (1 - .92 * op);
  iso.box(gx + .22, .9, .8, Math.max(.05, len), .08, .09, tri(hex(mix(SUBJ, GREEN, op)), .2, .2), { bias: -.4 });
  // keypad on the left post, reader lamp on the right post
  iso.bill(gx + .11, .95, 1.12, gg => { for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { gg.fillStyle = flash.k > .5 && ((r * 3 + c + Math.floor(t * 8)) % 3 === 0) ? GREEN : (flash.k > .05 ? '#1E6B3A' : DIM); gg.fillRect(-.09 + c * .065, -.1 + r * .065, .05, .05); } }, { bias: 3, cull: false });
  iso.bill(gx + 1.36, .95, 1.12, gg => lamp(gg, 0, 0, Math.max(.35, flash.r), flash.rc, .07), { bias: 3, cull: false });
}
function props(t) {
  // gate 1: PIN, then badge
  gate(t, G1, open1(t), { k: on(t, [[T_PIN1, T_PIN1 + .9]]), r: on(t, [[T_BAD1, T_BAD1 + .9]]) + open1(t), rc: GREEN });
  gate(t, G2, open2(t), { k: on(t, [[T_PIN2, T_PIN2 + .9]]), r: open2(t), rc: GREEN });
  // guard's desk at gate 2
  iso.box(G2 - 1.75, .5, 0, .8, .45, .8, tri(DARK, .25, .2), { bias: -.55 });
  // authenticator phone on a pedestal next to the REAL APPS board
  iso.box(PHONE.x - .3, PHONE.y - .3, 0, .6, .6, .9, tri(DARK, .25, .2), { bias: -.5 });
  const ph = ss(seg(t, T_CODE - .2, T_CODE + .2));
  iso.bill(PHONE.x, PHONE.y, .9, gg => {
    gg.fillStyle = '#1A2A1E'; gg.beginPath(); gg.roundRect(-.32, -1.2, .64, 1.15, .1); gg.fill();
    gg.fillStyle = css(mix(DARK, '#04140A', ph)); gg.beginPath(); gg.roundRect(-.27, -1.12, .54, .99, .06); gg.fill();
    if (ph > .01) { gg.globalAlpha = ph;
      const code = (Math.floor((t - T_CODE) / 30) % 2) ? '730 158' : '482 913';
      label(gg, code, 0, -.62, .0021, GREEN, 'center', 'Inter', 700);
      const f = clamp(((t - T_CODE) % 30) / 30); gg.strokeStyle = GREEN; gg.lineWidth = .025;
      gg.beginPath(); gg.arc(0, -.34, .09, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - f)); gg.stroke();
      label(gg, 'APP CODE', 0, -.92, .0011, TXT); gg.globalAlpha = 1; }
  }, { bias: 3, cull: false });
  // quiz reader post: badge lamp + fingerprint pad
  iso.box(READER.x, READER.y, 0, .3, .4, 1.1, tri(SUBJ, .2, .2), { bias: -.5 });
  const qb = ss(seg(t, T_QBF, T_QBF + .3));
  iso.bill(READER.x + .15, READER.y + .4, 1.22, gg => { lamp(gg, -.07, 0, qb, GREEN, .05); iconPrint(gg, .1, 0, .16, css(mix('#2A4532', SUBJ, qb))); }, { bias: 3, cull: false });

  // tags + badge in hand
  const p1 = P1(t), p2 = P2(t), p3 = P3(t);
  tag(G1 - .2, .95, 1.6, 'PIN · KNOW', GREEN, on(t, [[T_PIN1 + .4, T_OPEN1 + .6]]));
  tag(G1 + 1.7, .95, 2.3, 'badge · HAVE', GREEN, on(t, [[T_BAD1, T_OPEN1 + .6]]));
  badgeCard(p1.x + .32, p1.y - .2, 1.1, GREEN, on(t, [[v(25.9), v(30.6)]]));
  tag(G2 + 1.6, .95, 1.7, 'PIN · KNOW', css(mix(GREEN, SUBJ, ss(seg(t, T_BK, T_BK + .3)))), on(t, [[T_PIN2 + .4, T_OPEN2 + .4]]));
  tag(G2 - 1.0, 1.2, 2.35, "first pet's name?", SUBJ, on(t, [[T_ASK, T_ANS + .9]]));
  tag(p2.x, p2.y, 2.1, '"Bruno" · KNOW', css(mix(GREEN, SUBJ, ss(seg(t, T_BK, T_BK + .3)))), on(t, [[T_ANS, T_OPEN2 + .4]]));
  badgeCard(p3.x + .32, p3.y - .2, 1.1, SUBJ, on(t, [[v(53.3), DUR]]));
}

function people(t) {
  for (const [pp, w, al] of PEOPLE) { const a = al(t); if (a <= .01) continue; const s = w(t);
    iso.bill(s.x, s.y, 0, gg => { gg.globalAlpha = a; drawPerson(gg, pp, { walking: s.walking, phase: s.phase }); gg.globalAlpha = 1; }); }
}

// ---------- screen overlay ----------
function overlay(g, t) {
  g.save();
  g.fillStyle = 'rgba(4,8,5,.88)'; g.beginPath(); g.roundRect(40, 56, W - 80, 128, 22); g.fill();
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = font(700, 46); g.fillStyle = '#34D399'; g.fillText('ACCESS GRANTED', 76, 118);
  const w1 = g.measureText('ACCESS GRANTED ').width; g.fillStyle = C.accent; g.fillText('· 19', 76 + w1, 118);
  g.font = font(500, 27); g.fillStyle = TXT; g.fillText('MFA vs 2FA vs 2-step verification', 78, 158);
  g.font = font(600, 21, 'Inter'); g.fillStyle = TXT; g.textAlign = 'right'; g.letterSpacing = '3px'; g.fillText('DEBUG DIARIES', W - 72, 112); g.letterSpacing = '0px';
  g.textAlign = 'center';
  for (const s of SUBS) {
    if (t < s.t0 || t >= s.t1) continue;
    g.font = font(600, 42); const lines = wrap(g, s.text, 880), lh = 54, bottom = 1720, padY = 22;
    const tw = Math.max(...lines.map(l => g.measureText(l).width));
    const top = bottom - lines.length * lh - padY * 2 + 8;
    g.fillStyle = 'rgba(4,8,5,.88)'; g.beginPath(); g.roundRect(W / 2 - tw / 2 - 30, top, tw + 60, bottom - top, 18); g.fill();
    g.fillStyle = TXT; lines.forEach((l, i) => g.fillText(l, W / 2, top + padY + 38 + i * lh));
  }
  g.font = font(600, 22, 'Inter'); g.fillStyle = TXT; g.letterSpacing = '2px'; g.fillText('LVL 03 · MFA AND PASSWORDLESS · 19/148', W / 2, 1808); g.letterSpacing = '0px';
  g.restore();
}

function render(g, t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  iso.g = g; iso.cam = camAt(t);
  floor(g);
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
