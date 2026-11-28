// Access Granted 16 — "Sessions and cookies: what happens after login"
// Debug Diaries · IAM series · Level 02 (Authentication Basics) · reel 16/148
// Lemo-Opuscar "Isometric People Scene" style, 1080x1920 portrait, neon green + Claude orange look (lemo/iam-kit/PALETTE.md).
// Voice: content/debug-diaries/iam-16/p1..p6.mp3
// Story: quiz answer — the A ring lights. Priya walks to two room doors (home, mail) and each lamp blinks orange "who?":
// HTTP is stateless. She goes back to the guard desk, shows her ID once; a random session ID row lands on the wall
// SESSIONS register and a visitor pass flies to her (Set-Cookie). With the pass she walks the whole door row and each lamp
// turns green as the guard's register ticks. A thief copies the pass and the admin door opens with no password. The
// COOKIE FLAGS board ticks HttpOnly / Secure / SameSite; logout strikes the register row and every lamp goes dark together,
// the thief is denied. Quiz: what does the HttpOnly flag stop?
import { iso, W, H, C, TOPS, LEGS, tri, mix, hex, css, clamp, lerp, seg, ss, eo, eio, onPlane, fillPoly,
  phraseLayout, floorType, phraseWorld, drawPerson, font } from './kit.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
await Promise.all(['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Newsreader`)).concat(
  ['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Inter`))));

// ---------- timeline (voice starts at VO; cue times from scripts/audio/tighten.py) ----------
const VO = 1.0, v = x => x + VO;
const PART = [0.06, 9.862, 16.707, 25.804, 34.681, 45.055].map(v), VEND = v(56.153);
const DUR = +(VEND + 2.0).toFixed(2);
const SUBS = [
  [0.06, 'Last quiz answer:'], [1.404, 'A,'], [2.017, 'brute force!'], [3.155, 'Lockout stops many wrong tries on one account.'], [6.547, 'Today: what happens after login?'], [8.233, 'Sessions and cookies.'],
  [9.862, 'HTTP is stateless.'], [11.396, 'Every request is new,'], [12.784, 'the server doesn\'t remember who you are.'], [14.771, 'So a password on every click?'],
  [16.707, 'No.'], [17.313, 'On login, the server creates a random session ID,'], [20.341, 'and sends it to the browser with a Set-Cookie header.'], [22.864, 'Then the browser sends that cookie'], [24.671, 'with every request.'],
  [25.804, 'Think of the office lobby.'], [27.14, 'The guard checked your ID once and gave you a day visitor pass.'], [30.827, 'Now just show the pass at each door,'], [33.188, 'the guard checks the register.'],
  [34.681, 'So the session cookie is your pass.'], [36.92, 'Stolen?'], [37.839, 'Then no password is needed at all.'], [39.247, 'In tech: set the HttpOnly, Secure and SameSite flags,'], [42.854, 'and on logout, delete the session on the server.'],
  [45.055, 'Clearance check!'], [45.96, 'What does the HttpOnly flag stop?'], [48.139, 'A,'], [48.714, 'JavaScript reading the cookie,'], [50.706, 'or B,'], [51.463, 'the cookie going over plain HTTP?'], [53.517, 'Answer in the next reel.'], [54.746, 'Follow Debug Diaries.'],
].map(([t, text], i, a) => ({ t0: v(t), t1: i + 1 < a.length ? v(a[i + 1][0]) : DUR, text }));

// ---------- the place (metres; x down-right, y down-left) ----------
const WALL_Y = -1.4, WALL_X = -3, WH = 2.8;
const SUBJ = '#D97757', GREEN = '#00FF66', DARK = '#0F1A12', WHITE = '#FFFFFF', MUTE = '#6F8F78';
const DOORS = ['home', 'mail', 'files', 'admin'].map((n, i) => ({ n, x: 3.6 + i * 2.4, w: 1.6 }));
const dc = i => DOORS[i].x + DOORS[i].w / 2;
const RG = { x: -1.6, w: 4.2 }, FB = { x: 13.2, w: 3.8 }, QB = { x: 18.2, w: 4.4 };
const DESK = { x: .4, y: .5 };
const PRIYA = { h: 1.66, top: TOPS[0], legs: LEGS[0], hairLong: true };
const GUARD = { h: 1.80, top: WHITE, legs: LEGS[2] };
const THIEF = { h: 1.78, top: SUBJ, legs: LEGS[1] };

// beats
const T_A = v(1.404);
const T_WHO = [v(11.6), v(13.4)];
const T_ID = v(18.4), T_ROW = v(18.9), T_SET0 = v(20.4), T_SET1 = v(21.4);
const T_DOOR = [v(23.6), v(26.4), v(29.4), v(32.4)];
const T_COPY = v(36.9), T_TOPEN = v(38.0);
const T_F = [v(39.9), v(40.6), v(41.4)];
const T_OUT = v(43.2);
const T_Q = v(45.96), T_QA = v(48.139), T_QB = v(50.706);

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


const PEOPLE = [
  [PRIYA, walker([[0, 2.6, 2.6], [v(10.0), 2.6, 2.6], [T_WHO[0] - .1, dc(0), -.3], [T_WHO[0] + .8, dc(0), -.3], [T_WHO[1] - .1, dc(1), -.3], [v(15.0), dc(1), -.3],
    [T_ID - .3, DESK.x + .5, DESK.y + 1.4], [v(22.0), DESK.x + .5, DESK.y + 1.4],
    ...T_DOOR.flatMap((t, i) => [[t - .1, dc(i), -.3], [t + .9, dc(i), -.3]]), [v(35.0), dc(3) - .9, .6], [DUR, dc(3) - .9, .6]])],
  [GUARD, walker([[0, DESK.x + .5, DESK.y - .5], [DUR, DESK.x + .5, DESK.y - .5]])],
  [THIEF, walker([[0, 14.4, 2.8], [v(35.6), 14.4, 2.8], [T_TOPEN - .1, dc(3) + .3, -.3], [T_OUT + 1.2, dc(3) + .3, -.3], [v(46), dc(3) + .6, 1.8], [DUR, dc(3) + .6, 1.8]])],
];

// ---------- camera: keys in (s, d) with X = s + d/2, Y = s - d/2 ----------
const K = (t, X, Y, k) => [t, (X + Y) / 2, X - Y, k];
const CAM = [K(0, 2.2, 1.6, 78), K(v(9.4), 2.2, 1.6, 78), K(v(10.6), 4.8, 0.9, 76), K(v(15.0), 4.8, 0.9, 76),
  K(v(16.2), 2.0, 1.4, 76), K(v(21.8), 2.0, 1.4, 77), K(v(23.0), 6.4, 0.7, 62), K(v(33.4), 7.6, 0.7, 62),
  K(v(34.8), 12.6, 0.8, 66), K(v(44.4), 13.0, 0.8, 66), K(v(45.4), 21.6, -0.2, 72), K(DUR, 21.6, -0.2, 72)];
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
  { t0: v(6.5), at: v(7.8), lines: [[['after ', 'n'], ['login', 'na']]] },
  { t0: v(10.0), at: v(11.4), lines: [[['HTTP ', 'n'], ['forgets', 'na']]] },
  { t0: v(17.0), at: v(18.4), lines: [[['random ', 'n'], ['session ID', 'na']]] },
  { t0: v(20.4), at: v(21.4), lines: [[['Set-Cookie', 'na']]] },
  { t0: v(23.0), at: v(24.6), lines: [[['every ', 'n'], ['request', 'na']]] },
  { t0: v(26.0), at: v(27.6), lines: [[['visitor ', 'n'], ['pass', 'na']]] },
  { t0: v(31.0), at: v(32.4), lines: [[['check the ', 'n'], ['register', 'na']]] },
  { t0: v(34.8), at: v(36.4), lines: [[['cookie = ', 'n'], ['pass', 'na']]] },
  { t0: v(37.8), at: v(38.8), lines: [[['no ', 'n'], ['password', 'na']]] },
  { t0: v(39.4), at: v(40.6), lines: [[['set the ', 'n'], ['flags', 'na']]] },
  { t0: v(42.9), at: v(44.0), lines: [[['logout: ', 'n'], ['delete', 'na']]] },
  { t0: v(46.0), at: v(47.4), lines: [[['HttpOnly ', 'n'], ['stops?', 'na']]] },
];
PH.forEach((P, i) => { P.t1 = i + 1 < PH.length ? PH[i + 1].t0 - .35 : DUR + 1; P.gap = .25; });
const SCREEN_Y = 1330;
for (const P of PH) {
  Object.assign(P, { x: 0, y: 0, z: 0, step: .11, scale: .56, dv: 1.6, indent: .4 });
  P.lineGap = P.gap;
  const L = phraseLayout(P);
  iso.cam = camAt(P.at);
  const [x0, x1, y0, y1] = phraseWorld(P, L), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const [tx, ty] = iso.unP(W / 2 + (P.dx || 0), SCREEN_Y + (P.dy || 0), 0);
  P.x = tx - cx; P.y = ty - cy; P.L = L;
}
// a floor point under a screen point at time t (for rings)
function under(t, sx, sy) { const keep = iso.cam; iso.cam = camAt(t); const p = iso.unP(sx, sy, 0); iso.cam = keep; return p; }
const RA = under(v(2), 400, 1130), RB = under(v(2), 680, 1130);
const QA = under(v(48), 400, 1150), QBp = under(v(48), 680, 1150);

// ---------- events (sound) ----------
const EV = [];
const E = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
PART.forEach((t, i) => E(Math.max(0, t - .05), 'chord', { i }));
for (const P of PH) { let last = -1; for (const c of P.L) { if (c.tc - last > .2) { E(c.tc, 'char', { acc: c.col === C.accent, big: c.size > 1 }); last = c.tc; } } }
for (const [, w] of PEOPLE) { let last = -1; for (let t = 0; t < DUR; t += 1 / 60) { const p = w(t); if (!p.walking) { last = -1; continue; } const n = Math.floor(p.phase / Math.PI); if (n !== last) { if (last >= 0) E(t, 'step'); last = n; } } }
E(T_A, 'lamp');
T_WHO.forEach(t => E(t, 'deny'));
E(T_ID, 'beep'); E(T_ROW, 'tick'); E(T_SET0, 'tick'); E(T_SET1, 'beep');
T_DOOR.forEach(t => { E(t, 'beep'); E(t + .15, 'lamp'); });
E(T_COPY, 'tick'); E(T_TOPEN - .1, 'beep'); E(T_TOPEN, 'gate');
T_F.forEach(t => E(t, 'beep'));
E(T_OUT, 'lock'); E(T_OUT + .9, 'deny');
E(T_Q, 'lamp'); E(T_QA, 'tick'); E(T_QB, 'tick');
EV.sort((a, b) => a.t - b.t);

// ---------- drawing helpers ----------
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


const DOOR_OUT = t => 1 - ss(seg(t, T_OUT, T_OUT + .4));
function doorLamp(i, t) {
  // stateless part: orange "who?"; with the pass: green from its check until logout
  const who = i < 2 ? on(t, [[T_WHO[i] - .1, T_WHO[i] + 1.3]]) : 0;
  const ok = t > T_DOOR[i] ? ss(seg(t, T_DOOR[i], T_DOOR[i] + .25)) * DOOR_OUT(t) : 0;
  return ok > who ? [GREEN, ok] : [SUBJ, who];
}
function walls(g, t) {
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, .25, 60, WH, tri('#0A100C', .1, .12));
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, 60, .25, WH, tri('#0A100C', .1, .12));
  for (const y0 of [2.6, 6.6]) onPlane(g, WALL_X + .001, y0, 0, 'yz', gg => { gg.fillStyle = GREEN; gg.fillRect(-2.2, -2.3, 2.2, 1.3); gg.fillStyle = DARK; gg.fillRect(-1.15, -2.3, .06, 1.3); });
  onPlane(g, WALL_X, WALL_Y + .002, 0, 'xz', gg => { gg.fillStyle = SUBJ; gg.fillRect(0, -.16, 40, .16); });
  // the room doors (requests)
  DOORS.forEach((D, i) => {
    const open = i === 3 ? on(t, [[T_TOPEN, T_OUT + .2]]) : 0;
    onPlane(g, D.x, WALL_Y + .002, 0, 'xz', gg => {
      gg.fillStyle = hex(mix(mix(DARK, GREEN, .28), GREEN, open)); gg.fillRect(0, -2.1, D.w, 2.1);
      gg.strokeStyle = SUBJ; gg.lineWidth = .07; gg.strokeRect(0, -2.1, D.w, 2.1);
      label(gg, '/' + D.n, D.w / 2, -2.32, .0022, '#DFFFE6', 'center', 'Inter');
      const [col, lit] = doorLamp(i, t);
      lamp(gg, D.w + .22, -1.25, lit, col, .1);
      if (i < 2) { const w = on(t, [[T_WHO[i], T_WHO[i] + 1.3]]); if (w > .01) { gg.globalAlpha = w; gg.fillStyle = 'rgba(4,8,5,.88)'; gg.fillRect(.15, -1.75, D.w - .3, .45); label(gg, 'who?', D.w / 2, -1.43, .0024, SUBJ, 'center', 'Inter'); gg.globalAlpha = 1; } }
    });
  });
  // the guard's SESSIONS register (server-side session store)
  board(g, RG, 2.6, 2.1, gg => {
    label(gg, 'SESSIONS', RG.w / 2, -2.2, .0026, GREEN);
    const r = ss(seg(t, T_ROW, T_ROW + .4));
    if (r > .01) { gg.globalAlpha = r; label(gg, 'sid 7f3a…  →  priya', .3, -1.6, .0021, '#DFFFE6', 'left', 'Inter'); gg.globalAlpha = 1; }
    const nChk = T_DOOR.filter(x => t > x).length;
    for (let i = 0; i < 4; i++) { const a = ss(seg(t, T_DOOR[i], T_DOOR[i] + .3)); gg.fillStyle = css(mix('#0B2412', GREEN, a * DOOR_OUT(t))); gg.fillRect(.3 + i * .5, -1.1, .36, .22); }
    if (nChk && t < T_OUT) label(gg, `✓ ${nChk}`, RG.w - .5, -.92, .0022, GREEN, 'center', 'Inter');
    const x = ss(seg(t, T_OUT, T_OUT + .4));
    if (x > .01) { gg.strokeStyle = SUBJ; gg.lineWidth = .06; gg.beginPath(); gg.moveTo(.25, -1.68); gg.lineTo(.25 + (RG.w - .5) * x, -1.68); gg.stroke(); label(gg, 'deleted', RG.w - .5, -.92, .0022, SUBJ, 'center', 'Inter'); }
  });
  // COOKIE FLAGS board
  board(g, FB, 2.6, 2.2, gg => {
    label(gg, 'COOKIE FLAGS', FB.w / 2, -2.22, .0026, GREEN);
    [['HttpOnly', 'no JS access'], ['Secure', 'HTTPS only'], ['SameSite', 'no cross-site']].forEach(([n, d], i) => { const y = -1.6 + i * .5, a = ss(seg(t, T_F[i], T_F[i] + .3));
      label(gg, n, .3, y, .0021, css(mix(MUTE, '#DFFFE6', a)), 'left', 'Inter');
      label(gg, d, FB.w - .75, y, .0016, css(mix(MUTE, '#DFFFE6', a)), 'right', 'Inter');
      label(gg, '✓', FB.w - .3, y, .0026, css(mix(MUTE, GREEN, a)), 'center', 'Inter'); });
  });
  const q = on(t, [[T_Q, DUR]]);
  board(g, QB, 2.5, 1.9, gg => { label(gg, 'HttpOnly FLAG', QB.w / 2, -2.0, .0026, SUBJ); label(gg, 'stops what?', QB.w / 2, -1.5, .0028, css(mix(MUTE, '#DFFFE6', q)));
    label(gg, 'A  JS reading cookie', QB.w / 2, -1.0, .0021, css(mix(MUTE, GREEN, ss(seg(t, T_QA, T_QA + .3)))), 'center', 'Inter');
    label(gg, 'B  cookie over HTTP', QB.w / 2, -.65, .0021, css(mix(MUTE, SUBJ, ss(seg(t, T_QB, T_QB + .3)))), 'center', 'Inter'); });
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
  // guard's desk + a server box by the wall (the session store)
  iso.box(DESK.x, DESK.y, 0, 1.2, .5, .9, tri(DARK, .25, .2), { bias: -.55 });
  iso.box(FB.x + FB.w + .2, WALL_Y + .1, 0, .7, .6, 1.3, tri(DARK, .25, .2), { bias: -.5, decal: (I, b) => {
    onPlane(g, b.x, b.y + b.d + .001, 0, 'xz', gg => { for (let i = 0; i < 4; i++) { gg.fillStyle = (Math.floor(t * 3 + i) % 3) ? '#0B2412' : GREEN; gg.fillRect(.1, -1.15 + i * .25, .12, .08); } });
  } });
  const pr = PEOPLE[0][1](t);
  // the ID shown once at the desk
  badge(pr.x + .3, pr.y - .15, 1.15, '#DFFFE6', on(t, [[T_ID - .6, T_ID + .5]]), 1.2, 'ID');
  // the pass (session cookie) flies from the desk to Priya
  const fl = seg(t, T_SET0, T_SET1);
  if (fl > 0 && fl < 1) { const f = eio(fl); badge(lerp(DESK.x + .6, pr.x + .3, f), lerp(DESK.y + .2, pr.y - .15, f), 1.2 + Math.sin(f * Math.PI) * .5, GREEN, 1, 1.2, 'Set-Cookie'); }
  const has = t >= T_SET1 ? 1 : 0;
  badge(pr.x + .3, pr.y - .15, 1.15, t > T_OUT ? MUTE : GREEN, has * on(t, [[T_SET1, v(45)]]), 1.2, t > T_OUT ? 'logged out' : 'pass · 7f3a');
  // the thief's copy
  const th = PEOPLE[2][1](t);
  const cf = seg(t, T_COPY, T_COPY + .9);
  if (cf > 0 && cf < 1) { const f = eio(cf); badge(lerp(pr.x + .3, th.x + .3, f), lerp(pr.y - .15, th.y - .15, f), 1.2 + Math.sin(f * Math.PI) * .6, SUBJ, 1, 1.2, 'copy'); }
  badge(th.x + .3, th.y - .15, 1.15, t > T_OUT + .5 ? SUBJ : GREEN, on(t, [[T_COPY + .9, v(45)]]), 1.2, t > T_OUT + .5 ? 'DENIED' : 'STOLEN pass');
}

function people(t) {
  for (const [pp, w] of PEOPLE) { if (pp === THIEF && t < v(33.6)) continue; const s = w(t); iso.bill(s.x, s.y, 0, gg => drawPerson(gg, pp, { walking: s.walking, phase: s.phase })); }
}

function marks(g, t) {
  const endP1 = v(9.0);
  const aA = on(t, [[T_A, endP1]]), aB = on(t, [[v(.9), endP1]]);
  ring(g, RA[0], RA[1], .5, GREEN, aA); floorLabel(g, RA[0], RA[1], 'A', GREEN, aA);
  ring(g, RB[0], RB[1], .5, MUTE, aB); floorLabel(g, RB[0], RB[1], 'B', MUTE, aB);
  const th = PEOPLE[2][1](t); ring(g, th.x, th.y, .55, SUBJ, on(t, [[T_COPY, v(44.6)]]));
  const pr = PEOPLE[0][1](t); ring(g, pr.x, pr.y, .55, GREEN, on(t, [[T_SET1, v(33.6)]]));
  const endA = 1 - ss(seg(t, DUR - 1.2, DUR - .6));
  const qa = ss(seg(t, T_QA, T_QA + .3)) * endA, qb = ss(seg(t, T_QB, T_QB + .3)) * endA;
  ring(g, QA[0], QA[1], .5, GREEN, qa); floorLabel(g, QA[0], QA[1], 'A', GREEN, qa);
  ring(g, QBp[0], QBp[1], .5, C.accent, qb); floorLabel(g, QBp[0], QBp[1], 'B', C.accent, qb);
}

// ---------- screen overlay ----------
function wrap(g, s, maxW) { const out = []; let line = ''; for (const w of s.split(' ')) { const tst = line ? line + ' ' + w : w; if (g.measureText(tst).width > maxW && line) { out.push(line); line = w; } else line = tst; } if (line) out.push(line); return out; }
function overlay(g, t) {
  g.save();
  g.fillStyle = 'rgba(4,8,5,.88)'; g.beginPath(); g.roundRect(40, 56, W - 80, 128, 22); g.fill();
  g.textBaseline = 'alphabetic'; g.font = font(700, 46); g.fillStyle = '#34D399'; g.fillText('ACCESS GRANTED', 76, 118);
  const w1 = g.measureText('ACCESS GRANTED ').width; g.fillStyle = C.accent; g.fillText('· 16', 76 + w1, 118);
  g.font = font(500, 27); g.fillStyle = '#DFFFE6'; g.fillText('Sessions and cookies: what happens after login', 78, 158);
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
  g.font = font(600, 22, 'Inter'); g.fillStyle = '#DFFFE6'; g.letterSpacing = '2px'; g.fillText('LVL 02 · AUTHENTICATION BASICS · 16/148', W / 2, 1808); g.letterSpacing = '0px';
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
