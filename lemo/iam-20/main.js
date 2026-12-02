// Access Granted 20 — "SMS OTP and why it's weak (SIM swap)"
// Debug Diaries · IAM series · Level 03 (MFA and Passwordless) · reel 20/148
// Lemo-Opuscar "Isometric People Scene" style, 1080x1920 portrait, neon green + Claude orange look (lemo/iam-kit/PALETTE.md).
// Voice: content/debug-diaries/iam-20/p1..p6.mp3
// Story: the LAST QUIZ board lights A (badge = HAVE, fingerprint = ARE -> 2FA). A door "SMS OTP" lights, then flickers orange: "weak?".
// The CODE PATH board: the code doesn't go to the PHONE, it goes to the NUMBER, and the CARRIER controls the number.
// Lobby analogy: a stranger tells the front desk "I'm Priya, lost my badge" -> the clerk issues a new badge, Priya's old one goes dark,
// the gate opens for him. SIM SWAP: the attacker talks the carrier tower into moving Priya's number tag onto his phone; her phone
// shows NO SIGNAL, the OTP lands on his screen. BETTER board: NIST calls SMS OTP "restricted"; authenticator app, passkey and
// security key light green (the last two phishing-resistant). Quiz: does an authenticator app make its code without internet?
import { iso, W, H, C, TOPS, LEGS, tri, mix, hex, css, clamp, lerp, seg, ss, eo, eio, onPlane, fillPoly,
  phraseLayout, floorType, phraseWorld, drawPerson, font } from './kit.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
await Promise.all(['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Newsreader`)).concat(
  ['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Inter`))));

// ---------- timeline (voice starts at VO; phrase starts from scripts/audio/tighten.py) ----------
const VO = 1.0, v = x => x + VO;
const PART = [0.06, 12.89, 19.98, 27.84, 37.63, 47.0].map(v), VEND = v(56.1);
const DUR = +(VEND + 1.6).toFixed(2);
const SUBS = [
  [0.06, 'Last quiz answer:'], [1.5, 'A!'], [2.26, 'You have the badge,'], [3.8, 'you are the fingerprint.'], [5.21, 'Two different factors,'],
  [6.58, 'so that is 2FA.'], [7.28, 'Today:'], [8.11, 'SMS OTP.'], [8.91, 'The most common second factor,'], [10.1, 'so why is it weak?'],
  [12.89, "An SMS code doesn't come to your phone,"], [14.9, 'it comes to your phone number.'], [16.67, 'And that number'], [18.0, 'is controlled by the telecom company.'],
  [19.98, 'Think of the office lobby.'], [21.17, 'Someone tells the front desk he is Priya:'], [23.03, '"I lost my badge."'], [24.25, 'The desk gives him a new badge.'],
  [26.0, 'Now the gate opens for him.'],
  [27.84, 'That is'], [28.62, 'a SIM swap.'], [29.44, 'The attacker convinces the carrier'], [31.69, 'to move the number to a new SIM.'],
  [33.49, "Priya's phone loses signal,"], [35.53, 'and the OTP goes to the attacker.'],
  [37.63, 'That is why NIST'], [38.52, 'treats SMS OTP as "restricted".'], [41.38, 'Better options:'], [42.55, 'an authenticator app,'],
  [43.71, 'or a passkey and a security key,'], [45.46, 'which also stop phishing.'],
  [47.0, 'Clearance check!'], [47.97, "An authenticator app's code:"], [49.55, 'is it made without internet?'], [50.9, 'A, yes,'], [52.08, 'or B, no?'],
  [52.88, 'Answer in the next reel.'], [54.72, 'Follow Debug Diaries.'],
].map(([t, text], i, a) => ({ t0: v(t), t1: i + 1 < a.length ? v(a[i + 1][0]) : DUR, text }));

// ---------- the place (metres; x down-right, y down-left) ----------
const WALL_Y = -1.4, WALL_X = -6, WH = 3.3;
const SUBJ = '#D97757', GREEN = '#00FF66', DARK = '#0F1A12', WHITE = '#FFFFFF', MUTE = '#6F8F78', TXT = '#DFFFE6', DIM = '#0B2412';
const RECAP = { x: -3.6, w: 4.2 };
const SMSDOOR = { x: 3.4, w: 1.6 };
const PATH = { x: 13.0, w: 6.4 };
const G1 = 31.0, G1B = { x: 26.4, w: 3.6 };              // front desk + gate, board up-left
const G2 = 46.0, G2B = { x: 39.6, w: 4.2 };              // SIM swap: two phones + carrier tower
const PH_P = { x: G2 - 1.2, y: .1 }, PH_A = { x: G2 + 1.9, y: .1 }, TOWER = { x: G2 + .35, y: -.7 };
const APPS = { x: 55.0, w: 7.2 }, PHONE = { x: 63.3, y: .1 }, SKEY = { x: 61.3, y: .4 };
const QUIZ = { x: 73.0, w: 5.8 }, QPHONE = { x: 79.1, y: 1.0 };
const PRIYA = { h: 1.66, top: TOPS[0], legs: LEGS[0], hairLong: true };
const IMP = { h: 1.78, top: TOPS[3], legs: LEGS[1] };
const CLERK = { h: 1.80, top: SUBJ, legs: LEGS[2] };

// beats
const T_A = v(1.5), T_HV = v(2.4), T_AR = v(3.9), T_2FA = v(6.58), T_SMS = v(8.11), T_WEAK = v(10.1);
const T_NOPH = v(12.95), T_NUM = v(14.9), T_CAR = v(18.0);
const T_CLAIM = v(21.3), T_LOST = v(23.05), T_NEW = v(24.3), T_OLD = v(25.0), T_OPEN1 = v(26.05);
const T_CALL = v(29.5), T_MOVE = v(31.7), T_SIG = v(33.5), T_OTP = v(35.55);
const T_NIST = v(38.6), T_APP = v(42.55), T_PK = v(43.75), T_PHISH = v(45.46);
const T_Q = v(47.0), T_QC = v(48.0), T_QA = v(50.9), T_QB = v(52.08);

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

function iconPhone(gg, cx, cy, s, col) {
  gg.fillStyle = col; gg.beginPath(); gg.roundRect(cx - s * .28, cy - s * .5, s * .56, s, s * .08); gg.fill();
  gg.fillStyle = DARK; gg.fillRect(cx - s * .2, cy - s * .4, s * .4, s * .7);
}
function iconTower(gg, cx, cy, s, col) {
  gg.strokeStyle = col; gg.lineWidth = s * .07; gg.lineCap = 'round';
  gg.beginPath(); gg.moveTo(cx - s * .25, cy + s * .5); gg.lineTo(cx, cy - s * .3); gg.lineTo(cx + s * .25, cy + s * .5); gg.stroke();
  gg.beginPath(); gg.moveTo(cx - s * .15, cy + s * .2); gg.lineTo(cx + s * .15, cy + s * .2); gg.stroke();
  for (const r of [.18, .32]) { gg.beginPath(); gg.arc(cx, cy - s * .3, s * r, -Math.PI * .8, -Math.PI * .2); gg.stroke(); }
}
function iconKey(gg, cx, cy, s, col) {
  gg.fillStyle = col; gg.beginPath(); gg.roundRect(cx - s * .18, cy - s * .5, s * .36, s * .7, s * .06); gg.fill();
  gg.fillRect(cx - s * .1, cy + s * .2, s * .2, s * .3); gg.fillStyle = DARK; gg.beginPath(); gg.arc(cx, cy - s * .2, s * .09, 0, Math.PI * 2); gg.fill();
}

// ---------- people ----------
const P1 = walker([[0, G1 + .62, 4.4], [v(20.2), G1 + .62, 4.4], [v(21.2), G1 + .62, 2.0], [T_OPEN1 + .25, G1 + .62, 2.0], [v(27.6), G1 + .62, -.5], [DUR, G1 + .62, -.5]]);
const PQ = walker([[0, QPHONE.x + .15, 5.6], [v(47.4), QPHONE.x + .15, 5.6], [v(48.8), QPHONE.x + .15, 3.2], [DUR, QPHONE.x + .15, 3.2]]);
const PEOPLE = [
  [IMP, P1, t => ss(seg(t, v(19.9), v(20.2))) * (1 - ss(seg(t, v(27.6), v(28.2))))],
  [CLERK, walker([[0, G1 - .9, 1.2], [DUR, G1 - .9, 1.2]]), () => 1],
  [PRIYA, walker([[0, PH_P.x + .1, 1.5], [DUR, PH_P.x + .1, 1.5]]), () => 1],
  [IMP, walker([[0, PH_A.x + .1, 1.5], [DUR, PH_A.x + .1, 1.5]]), () => 1],
  [PRIYA, PQ, t => ss(seg(t, v(47.1), v(47.4)))],
];

// ---------- camera: keys in (s, d) with X = s + d/2, Y = s - d/2 ----------
const key = (t, d, m, sy, k) => [t, m - (sy - H / 2) / k, d, k];
const CAM = [
  key(0, -.1, -3.15, 700, 79), key(v(6.9), -.1, -3.05, 700, 79),
  key(v(7.9), 5.9, 0, 700, 79), key(v(12.4), 5.9, .1, 700, 79),
  key(v(13.5), 17.6, 5.75, 700, 78), key(v(19.4), 17.6, 5.85, 700, 78),
  key(v(20.5), 29.6, 13.6, 880, 76), key(v(27.5), 29.6, 13.7, 880, 76),
  key(v(28.5), 44.6, 21.1, 880, 76), key(v(37.2), 44.6, 21.2, 880, 76),
  key(v(38.3), 60.6, 27.15, 720, 78), key(v(46.6), 60.6, 27.25, 720, 78),
  key(v(47.6), 77.3, 35.65, 720, 78), key(DUR, 77.3, 35.8, 720, 78)];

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
  { t0: v(0.3), at: v(1.5), t1: v(6.6), lines: [[['answer: ', 'n'], ['A', 'na']]] },
  { t0: v(8.0), at: v(8.9), t1: v(10.05), lines: [[['SMS ', 'n'], ['OTP', 'na']]] },
  { t0: v(10.1), at: v(10.6), t1: v(13.1), lines: [[['why ', 'n'], ['weak?', 'na']]] },
  { t0: v(14.9), at: v(15.6), t1: v(19.6), lines: [[['code → ', 'n'], ['number', 'na']]] },
  { t0: v(24.3), at: v(24.9), t1: v(27.6), lines: [[['badge ', 'n'], ['reissued', 'na']]] },
  { t0: v(31.7), at: v(32.4), t1: v(37.3), lines: [[['number ', 'n'], ['moved', 'na']]] },
  { t0: v(38.6), at: v(39.3), t1: v(41.3), lines: [[['SMS = ', 'n'], ['restricted', 'na']]] },
  { t0: v(42.6), at: v(43.3), t1: v(46.7), lines: [[['app · ', 'n'], ['passkey', 'na']]] },
  { t0: v(49.6), at: v(50.2), t1: DUR + 1, lines: [[['no ', 'n'], ['internet?', 'na']]] },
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
E(T_A, 'lamp'); E(T_HV, 'tick'); E(T_AR, 'tick'); E(T_2FA, 'lamp'); E(T_SMS, 'lamp'); E(T_WEAK, 'deny');
E(T_NOPH, 'deny'); E(T_NUM, 'lamp'); E(T_CAR, 'slide');
E(T_CLAIM, 'tick'); E(T_LOST, 'tick'); E(T_NEW, 'beep'); E(T_OLD, 'lock'); E(T_OPEN1, 'gate'); E(T_OPEN1 + .2, 'door');
E(T_CALL, 'tick'); E(T_MOVE, 'slide'); E(T_SIG, 'deny'); E(T_OTP, 'beep');
E(T_NIST, 'lock'); E(T_APP, 'lamp'); E(T_PK, 'lamp'); E(T_PHISH, 'tick');
E(T_Q, 'lamp'); E(T_QC, 'beep'); E(T_QA, 'tick'); E(T_QB, 'tick');
EV.sort((a, b) => a.t - b.t);

// ---------- the room ----------
const open1 = t => ss(seg(t, T_OPEN1, T_OPEN1 + .45));
function door(g, x, w, lit, name, nameCol, col = GREEN) {
  onPlane(g, x, WALL_Y + .002, 0, 'xz', gg => {
    gg.fillStyle = css(mix(DIM, col, lit)); gg.fillRect(0, -2.2, w, 2.2);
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
    label(gg, 'badge + fingerprint', RECAP.w / 2, -2.02, .0028, TXT);
    const a = ss(seg(t, T_A, T_A + .35));
    gg.fillStyle = css(mix(DARK, '#0B2412', a)); gg.fillRect(.2, -1.72, RECAP.w - .4, .5);
    label(gg, 'A  2FA', .35, -1.36, .0031, css(mix(MUTE, GREEN, a)), 'left');
    if (a > .01) { gg.save(); gg.globalAlpha = a; label(gg, '✓', RECAP.w - .4, -1.36, .0034, GREEN); gg.restore(); }
    label(gg, 'B  only 2-step', .35, -.8, .0029, MUTE, 'left');
    row(gg, -.3, 'HAVE + ARE', SUBJ, ss(seg(t, T_HV, T_HV + .35)), .0026, RECAP.w / 2, 'center');
  });
  // the SMS OTP door: lights green, then flickers orange ("weak?")
  const lit = ss(seg(t, T_SMS, T_SMS + .35)), wk = ss(seg(t, T_WEAK, T_WEAK + .3));
  const fl = wk > .01 && t < T_WEAK + 1.2 ? (Math.sin((t - T_WEAK) * 40) > 0 ? 1 : .3) : wk;
  door(g, SMSDOOR.x, SMSDOOR.w, lit, 'SMS OTP', css(mix(MUTE, TXT, lit)), hex(mix(GREEN, SUBJ, fl)));
  // a phone-shaped sign next to the door
  onPlane(g, SMSDOOR.x + 2.0, WALL_Y + .002, 0, 'xz', gg => { iconPhone(gg, .4, -1.6, .9, css(mix('#1E3324', GREEN, lit))); row(gg, -.9, '2nd factor', TXT, lit, .0024, .4, 'center'); });

  // CODE PATH board: PHONE ✗ / NUMBER / CARRIER
  board(g, PATH, 3.1, 2.9, gg => {
    label(gg, 'WHERE THE CODE GOES', PATH.w / 2, -2.6, .0036, GREEN);
    const cols = [['PHONE', 'the device', T_NOPH, iconPhone, SUBJ], ['NUMBER', '+91 ··· 12', T_NUM, null, GREEN], ['CARRIER', 'controls it', T_CAR, iconTower, SUBJ]];
    cols.forEach(([n, sub, t0, ic, col], i) => { const a = ss(seg(t, t0, t0 + .35)), cx = 1.07 + i * 2.13;
      gg.fillStyle = css(mix(DARK, '#0B2412', a)); gg.fillRect(cx - .95, -2.25, 1.9, 1.95);
      if (ic) ic(gg, cx, -1.62, .72, css(mix('#1E3324', col, a)));
      else { label(gg, '#', cx, -1.38, .0085, css(mix('#1E3324', col, a)), 'center', 'Newsreader', 700); }
      label(gg, n, cx, -.88, .0034, css(mix(MUTE, WHITE, a)));
      label(gg, sub, cx, -.5, .0021, css(mix('#2A4532', TXT, a))); });
    const x1 = ss(seg(t, T_NOPH, T_NOPH + .3));
    if (x1 > .01) { gg.save(); gg.globalAlpha = x1; gg.strokeStyle = SUBJ; gg.lineWidth = .08; gg.beginPath(); gg.moveTo(.5, -2.05); gg.lineTo(1.64, -1.15); gg.moveTo(1.64, -2.05); gg.lineTo(.5, -1.15); gg.stroke(); gg.restore(); }
    for (const [xa, t0] of [[2.13, T_NUM], [4.26, T_CAR]]) { const a = ss(seg(t, t0, t0 + .3)); if (a > .01) { gg.save(); gg.globalAlpha = a; label(gg, '→', xa, -1.45, .0042, TXT); gg.restore(); } }
  });

  // FRONT DESK door + board
  door(g, G1 - .02, 1.5, lerp(.25, 1, open1(t)), 'GATE', TXT);
  board(g, G1B, 3.0, 2.6, gg => {
    label(gg, 'FRONT DESK', G1B.w / 2, -2.5, .0042, GREEN);
    const c = ss(seg(t, T_CLAIM, T_CLAIM + .3)), l = ss(seg(t, T_LOST, T_LOST + .3)), n = ss(seg(t, T_NEW, T_NEW + .3)), o = ss(seg(t, T_OLD, T_OLD + .3));
    lamp(gg, .45, -1.98, c, SUBJ, .13); row(gg, -1.88, '"I am Priya"', css(mix(MUTE, TXT, c)), 1, .0029, .8);
    lamp(gg, .45, -1.38, n, GREEN, .13); row(gg, -1.28, 'new badge issued', css(mix(MUTE, TXT, n)), 1, .0029, .8);
    row(gg, -.72, "Priya's badge ✗", SUBJ, o, .0029);
    row(gg, -.3, 'gate opens for HIM', SUBJ, ss(seg(t, T_OPEN1, T_OPEN1 + .35)), .0026);
    if (l > .01 && c > .5) row(gg, -1.88, 'lost badge', SUBJ, l * (1 - n), .0022, G1B.w - .3, 'right');
  });
  // SIM SWAP board
  board(g, G2B, 3.0, 2.6, gg => {
    label(gg, 'SIM SWAP', G2B.w / 2, -2.5, .0044, GREEN);
    const ca = ss(seg(t, T_CALL, T_CALL + .3)), mv = ss(seg(t, T_MOVE, T_MOVE + .3)), sg = ss(seg(t, T_SIG, T_SIG + .3)), ot = ss(seg(t, T_OTP, T_OTP + .3));
    lamp(gg, .45, -1.98, ca, SUBJ, .13); row(gg, -1.88, 'carrier: "move my number"', css(mix(MUTE, TXT, ca)), 1, .0025, .8);
    lamp(gg, .45, -1.38, mv, SUBJ, .13); row(gg, -1.28, 'number → new SIM', css(mix(MUTE, TXT, mv)), 1, .0027, .8);
    row(gg, -.72, "Priya: no signal", SUBJ, sg, .0027);
    row(gg, -.3, 'OTP → attacker', SUBJ, ot, .0029);
  });
  // BETTER board
  board(g, APPS, 3.0, 2.7, gg => {
    label(gg, 'SECOND FACTOR', APPS.w / 2, -2.5, .0042, GREEN);
    const ni = ss(seg(t, T_NIST, T_NIST + .3)), ap = ss(seg(t, T_APP, T_APP + .3)), pk = ss(seg(t, T_PK, T_PK + .3)), ph = ss(seg(t, T_PHISH, T_PHISH + .3));
    row(gg, -1.95, 'SMS OTP', TXT, ni, .0029);
    row(gg, -1.95, 'NIST: RESTRICTED', SUBJ, ni, .0029, APPS.w - .35, 'right');
    gg.save(); gg.globalAlpha = ap; gg.fillStyle = '#1E3324'; gg.fillRect(.3, -1.7, APPS.w - .6, .03); gg.restore();
    row(gg, -1.3, 'authenticator app', TXT, ap, .0029);
    row(gg, -1.3, 'better ✓', GREEN, ap, .0029, APPS.w - .35, 'right');
    row(gg, -.78, 'passkey · security key', TXT, pk, .0029);
    row(gg, -.78, 'best ✓', GREEN, pk, .0029, APPS.w - .35, 'right');
    row(gg, -.3, 'phishing-resistant', GREEN, ph, .0025, APPS.w - .35, 'right');
  });
  // QUIZ board
  board(g, QUIZ, 3.0, 2.7, gg => {
    label(gg, 'CLEARANCE CHECK', QUIZ.w / 2, -2.5, .0038, GREEN);
    const b = ss(seg(t, T_QC, T_QC + .35));
    iconPhone(gg, QUIZ.w / 2 - .6, -1.62, .8, css(mix('#1E3324', GREEN, b)));
    label(gg, "no internet", QUIZ.w / 2 + 1.1, -1.5, .0028, css(mix('#1E3324', SUBJ, b)));
    row(gg, -.75, 'A   yes', GREEN, ss(seg(t, T_QA, T_QA + .3)), .0034, .5);
    row(gg, -.75, 'B   no', SUBJ, ss(seg(t, T_QB, T_QB + .3)), .0034, QUIZ.w - .45, 'right');
    row(gg, -.3, 'code?', TXT, ss(seg(t, T_QB + .6, T_QB + .9)), .0034, QUIZ.w / 2, 'center');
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
function phoneProp(t, P, screen, bias = 3) {
  iso.box(P.x - .3, P.y - .3, 0, .6, .6, .9, tri(DARK, .25, .2), { bias: -.5 });
  iso.bill(P.x, P.y, .9, gg => {
    gg.fillStyle = '#1A2A1E'; gg.beginPath(); gg.roundRect(-.32, -1.2, .64, 1.15, .1); gg.fill();
    gg.fillStyle = '#04140A'; gg.beginPath(); gg.roundRect(-.27, -1.12, .54, .99, .06); gg.fill();
    screen(gg);
  }, { bias, cull: false });
}
function bars(gg, n, col) { for (let i = 0; i < 4; i++) { gg.fillStyle = i < n ? col : '#1E3324'; gg.fillRect(-.16 + i * .09, -.98 - i * .04, .06, .08 + i * .04); } }
function props(t) {
  // front desk + gate
  gate(t, G1, open1(t), { k: 0, r: open1(t), rc: GREEN });
  iso.box(G1 - 1.75, .5, 0, .8, .45, .8, tri(DARK, .25, .2), { bias: -.55 });
  // SIM swap: carrier tower, Priya's phone, attacker's phone, the number tag moving between them
  iso.box(TOWER.x - .15, TOWER.y - .15, 0, .3, .3, 2.0, tri(SUBJ, .2, .2), { bias: -.5 });
  const ca = on(t, [[T_CALL, T_MOVE + 1.0]]);
  iso.bill(TOWER.x, TOWER.y, 2.0, gg => { lamp(gg, 0, -.1, Math.max(.3, ca * (Math.sin(t * 12) > 0 ? 1 : .4)), SUBJ, .09);
    gg.strokeStyle = SUBJ; gg.lineWidth = .03; for (const r of [.2, .32]) { gg.beginPath(); gg.arc(0, -.1, r, -Math.PI * .85, -Math.PI * .15); gg.stroke(); } }, { bias: 3, cull: false });
  const sg = ss(seg(t, T_SIG, T_SIG + .3)), ot = ss(seg(t, T_OTP, T_OTP + .3)), mv = ss(seg(t, T_MOVE, T_MOVE + 1.2));
  phoneProp(t, PH_P, gg => {
    bars(gg, sg > .5 ? 0 : 4, GREEN);
    label(gg, 'PRIYA', 0, -.3, .0013, TXT);
    if (sg > .01) { gg.globalAlpha = sg; label(gg, 'NO', 0, -.68, .0024, SUBJ, 'center', 'Inter', 700); label(gg, 'SIGNAL', 0, -.5, .0017, SUBJ, 'center', 'Inter', 700); gg.globalAlpha = 1; }
  });
  phoneProp(t, PH_A, gg => {
    bars(gg, mv > .5 ? 4 : 0, SUBJ);
    label(gg, 'NEW SIM', 0, -.3, .0012, TXT);
    if (ot > .01) { gg.globalAlpha = ot; label(gg, 'OTP', 0, -.75, .0016, TXT); label(gg, '4829', 0, -.52, .0024, SUBJ, 'center', 'Inter', 700); gg.globalAlpha = 1; }
  });
  // the number tag rides from Priya's phone, over the tower, to the attacker's phone
  const nt = ss(seg(t, T_NUM - 16, T_NUM - 15.6)) > 0 ? 1 : 0;
  { const x = lerp(PH_P.x, PH_A.x, mv), y = lerp(PH_P.y, PH_A.y, mv), z = 2.35 + Math.sin(Math.PI * mv) * .6;
    tag(x, y + .01, z, '+91 ··· 12', mv > .5 ? SUBJ : GREEN, on(t, [[v(28.6), v(37.4)]]), .0022); }
  // better options: authenticator phone + security key
  phoneProp(t, PHONE, gg => { const ph = ss(seg(t, T_APP - .2, T_APP + .2)); if (ph > .01) { gg.globalAlpha = ph;
    label(gg, '482 913', 0, -.62, .0021, GREEN, 'center', 'Inter', 700);
    const f = clamp(((t - T_APP) % 30) / 30); gg.strokeStyle = GREEN; gg.lineWidth = .025;
    gg.beginPath(); gg.arc(0, -.34, .09, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - f)); gg.stroke();
    label(gg, 'APP CODE', 0, -.92, .0011, TXT); gg.globalAlpha = 1; } });
  iso.box(SKEY.x - .3, SKEY.y - .3, 0, .6, .6, .9, tri(DARK, .25, .2), { bias: -.5 });
  const pk = ss(seg(t, T_PK, T_PK + .3));
  iso.box(SKEY.x - .09, SKEY.y - .2, .9, .18, .4, .07, tri(hex(mix('#3A3A3A', SUBJ, pk)), .2, .2), { bias: -.4 });
  iso.bill(SKEY.x, SKEY.y + .05, 1.0, gg => lamp(gg, 0, 0, pk, GREEN, .045), { bias: 4, cull: false });
  tag(SKEY.x, SKEY.y, 1.55, 'security key', GREEN, on(t, [[T_PK, v(46.7)]]), .002);
  // quiz: offline phone on a pedestal
  phoneProp(t, QPHONE, gg => { const b = ss(seg(t, T_QC, T_QC + .3)); bars(gg, 0, GREEN);
    if (b > .01) { gg.globalAlpha = b; label(gg, 'OFFLINE', 0, -.75, .0015, SUBJ, 'center', 'Inter', 700); label(gg, '??? ???', 0, -.5, .0021, GREEN, 'center', 'Inter', 700); gg.globalAlpha = 1; } });

  // tags + badge in hand (lobby scene)
  const p1 = P1(t);
  tag(p1.x, p1.y, 2.15, '"I\'m Priya. Lost my badge."', SUBJ, on(t, [[T_CLAIM, T_NEW]]), .0021);
  tag(G1 - 1.35, .7, 1.75, 'new badge ✓', GREEN, on(t, [[T_NEW, T_OPEN1 + .6]]));
  badgeCard(p1.x + .32, p1.y - .2, 1.1, SUBJ, on(t, [[T_NEW + .2, v(27.6)]]));
  tag(G1 + 1.75, .95, 2.3, "Priya's badge ✗", SUBJ, on(t, [[T_OLD, v(27.6)]]));
  tag(PH_A.x + .1, 1.5, 2.15, '"move my number"', SUBJ, on(t, [[T_CALL, T_MOVE + .4]]), .0021);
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
  const w1 = g.measureText('ACCESS GRANTED ').width; g.fillStyle = C.accent; g.fillText('· 20', 76 + w1, 118);
  g.font = font(500, 27); g.fillStyle = TXT; g.fillText('SMS OTP and why it\'s weak (SIM swap)', 78, 158);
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
  g.font = font(600, 22, 'Inter'); g.fillStyle = TXT; g.letterSpacing = '2px'; g.fillText('LVL 03 · MFA AND PASSWORDLESS · 20/148', W / 2, 1808); g.letterSpacing = '0px';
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
