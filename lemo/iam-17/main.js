// Access Granted 17 — "Session hijacking and session fixation"
// Debug Diaries · IAM series · Level 02 (Authentication Basics) · reel 17/148
// Lemo-Opuscar "Isometric People Scene" style, 1080x1920 portrait, neon green + Claude orange look (lemo/iam-kit/PALETTE.md).
// Voice: content/debug-diaries/iam-17/p1..p6.mp3
// Story: quiz answer — the A ring lights. Priya walks to the door row with her green pass. Over an open Wi-Fi router the
// pass is sniffed and a copy flies to an attacker (hijacking); he walks to /admin and /files and the lamps turn green —
// the guard checks the pass, not the face. Fixation: back at the guard desk the attacker hands Priya a pre-made orange
// pass, she logs in, the guard activates that same sid on the SESSIONS register and the attacker's copy turns live.
// Fix: on login the register strikes the old sid and writes a new one; the attacker's copy is DENIED. The FIX board ticks
// HTTPS / HttpOnly / short timeout / logout ends it on the server. Quiz: what stops fixation most directly?
import { iso, W, H, C, TOPS, LEGS, tri, mix, hex, css, clamp, lerp, seg, ss, eo, eio, onPlane, fillPoly,
  phraseLayout, floorType, phraseWorld, drawPerson, font } from './kit.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
await Promise.all(['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Newsreader`)).concat(
  ['500', '600', '700'].map(w => document.fonts.load(`${w} 40px Inter`))));

// ---------- timeline (voice starts at VO; cue times from scripts/audio/tighten.py) ----------
const VO = 1.0, v = x => x + VO;
const PART = [0.06, 11.336, 21.6, 29.947, 39.49, 50.608].map(v), VEND = v(60.804);
const DUR = +(VEND + 2.0).toFixed(2);
const SUBS = [
  [0.06, 'Last quiz answer:'], [1.493, 'A!'], [2.34, 'The HttpOnly flag stops JavaScript from reading the cookie.'], [6.44, 'Today: what if the session itself gets stolen?'], [9.021, 'Session hijacking and session fixation.'],
  [11.336, 'Session hijacking means'], [12.587, 'the attacker steals your valid session ID,'], [16.219, 'for example via XSS or open Wi-Fi.'], [18.855, 'Then, with no password, they get in as you.'],
  [21.6, 'Think of the office lobby.'], [22.967, 'Someone picked up Priya\'s visitor pass.'], [25.221, 'The guard only checks the pass, not the face.'], [27.135, 'So the doors open for them too.'],
  [29.947, 'Session fixation is the reverse.'], [31.452, 'The attacker hands Priya a pass in advance.'], [34.447, 'Priya logs in,'], [35.693, 'the guard activates that same pass,'], [37.709, 'and the attacker holds a copy.'],
  [39.49, 'Fix:'], [40.226, 'on login, the server makes a new session ID'], [42.848, 'and deletes the old one.'], [43.707, 'Plus HTTPS, HttpOnly cookies, a short timeout,'], [47.099, 'and on logout, end the session on the server.'],
  [50.608, 'Clearance check!'], [51.737, 'What stops session fixation most directly?'], [54.246, 'A,'], [54.727, 'a new session ID at login,'], [56.305, 'or B,'], [56.927, 'a longer password?'], [57.961, 'Answer in the next reel.'], [59.209, 'Follow Debug Diaries.'],
].map(([t, text], i, a) => ({ t0: v(t), t1: i + 1 < a.length ? v(a[i + 1][0]) : DUR, text }));

// ---------- the place (metres; x down-right, y down-left) ----------
const WALL_Y = -1.4, WALL_X = -3, WH = 2.8;
const SUBJ = '#D97757', GREEN = '#00FF66', DARK = '#0F1A12', WHITE = '#FFFFFF', MUTE = '#6F8F78';
const DOORS = ['home', 'mail', 'files', 'admin'].map((n, i) => ({ n, x: 3.6 + i * 2.4, w: 1.6 }));
const dc = i => DOORS[i].x + DOORS[i].w / 2;
const RG = { x: -1.6, w: 4.2 }, WF = { x: 13.3, w: 1.6 }, FB = { x: 15.4, w: 4.4 }, QB = { x: 21.2, w: 4.6 };
const DESK = { x: .4, y: .5 };
const ROUTER = { x: 13.6, y: .6 };
const PRIYA = { h: 1.66, top: TOPS[0], legs: LEGS[0], hairLong: true };
const GUARD = { h: 1.80, top: WHITE, legs: LEGS[2] };
const THIEF = { h: 1.78, top: SUBJ, legs: LEGS[1] };

// beats
const T_A = v(1.493);
const T_IN = v(8.2);                       // Priya's pass checked at /home
const T_SNIFF = v(14.1), T_COPY0 = v(16.3), T_COPY1 = v(17.3);
const T_TD = [v(25.3), v(28.0)];           // attacker at /admin, then /files
const T_HAND0 = v(31.7), T_HAND1 = v(32.7);
const T_LOGIN = v(35.0), T_ACT = v(35.8), T_LIVE = v(37.8);
const T_NEW0 = v(40.3), T_NEW1 = v(41.2), T_DENY = v(42.9);
const T_F = [v(44.0), v(44.8), v(45.9), v(47.4)];
const T_Q = v(51.737), T_QA = v(54.246), T_QB = v(56.305);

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
  [PRIYA, walker([[0, 2.6, 2.6], [v(5.6), 2.6, 2.6], [T_IN - .1, dc(0), -.3], [v(11.0), dc(0), -.3], [v(12.6), dc(1), -.3],
    [v(28.9), dc(1), -.3], [v(31.2), 2.7, 2.3], [v(33.2), 2.7, 2.3], [T_LOGIN, DESK.x + .5, DESK.y + 1.4], [DUR, DESK.x + .5, DESK.y + 1.4]])],
  [GUARD, walker([[0, DESK.x + .5, DESK.y - .5], [DUR, DESK.x + .5, DESK.y - .5]])],
  [THIEF, walker([[0, ROUTER.x - .4, ROUTER.y + 1.4], [v(23.4), ROUTER.x - .4, ROUTER.y + 1.4], [T_TD[0] - .1, dc(3), -.3], [T_TD[0] + 1.2, dc(3), -.3],
    [T_TD[1] - .1, dc(2), -.3], [v(29.4), dc(2), -.3], [v(29.41), 1.6, 3.4], [DUR, 1.6, 3.4]])],
];
// the attacker fades out at the door row and back in by the desk while the camera pans (hidden swap)
const thiefA = t => t < v(29.05) ? 1 - ss(seg(t, v(28.75), v(29.05))) : ss(seg(t, v(30.0), v(30.4)));

// ---------- camera: keys in (s, d) with X = s + d/2, Y = s - d/2 ----------
const K = (t, X, Y, k) => [t, (X + Y) / 2, X - Y, k];
const CAM = [K(0, 2.2, 1.6, 78), K(v(5.4), 2.2, 1.6, 78), K(v(7.6), 5.4, 0.9, 70), K(v(10.6), 5.4, 0.9, 70),
  K(v(12.4), 9.0, 0.8, 60), K(v(28.6), 9.6, 0.8, 60),
  K(v(30.0), 2.0, 1.4, 76), K(v(43.0), 2.0, 1.4, 76),
  K(v(44.0), 19.4, 0.8, 66), K(v(50.0), 19.6, 0.8, 66), K(v(51.0), 24.4, -0.2, 72), K(DUR, 24.4, -0.2, 72)];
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
  { t0: v(6.4), at: v(7.0), lines: [[['stolen ', 'na'], ['session?', 'n']]] },
  { t0: v(11.4), at: v(12.8), lines: [[['session ', 'n'], ['hijacking', 'na']]] },
  { t0: v(16.2), at: v(17.4), lines: [[['XSS · open ', 'n'], ['Wi-Fi', 'na']]] },
  { t0: v(18.9), at: v(20.0), lines: [[['no ', 'n'], ['password', 'na']]] },
  { t0: v(23.0), at: v(24.4), lines: [[['pass, not ', 'n'], ['face', 'na']]] },
  { t0: v(27.2), at: v(28.0), lines: [[['doors ', 'n'], ['open', 'na']]] },
  { t0: v(30.4), at: v(31.6), lines: [[['session ', 'n'], ['fixation', 'na']]] },
  { t0: v(34.4), at: v(35.8), lines: [[['same ', 'n'], ['pass', 'na']]] },
  { t0: v(37.7), at: v(38.6), lines: [[['attacker\'s ', 'n'], ['copy', 'na']]] },
  { t0: v(40.2), at: v(41.4), lines: [[['new ', 'n'], ['session ID', 'na']]] },
  { t0: v(44.0), at: v(45.2), lines: [[['short ', 'n'], ['timeout', 'na']]] },
  { t0: v(47.1), at: v(48.2), lines: [[['logout = ', 'n'], ['end', 'na']]] },
  { t0: v(51.8), at: v(53.0), lines: [[['fixation ', 'n'], ['stops?', 'na']]] },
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
const QA = under(v(55), 400, 1150), QBp = under(v(55), 680, 1150);


// ---------- events (sound) ----------
const EV = [];
const E = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
PART.forEach((t, i) => E(Math.max(0, t - .05), 'chord', { i }));
for (const P of PH) { let last = -1; for (const c of P.L) { if (c.tc - last > .2) { E(c.tc, 'char', { acc: c.col === C.accent, big: c.size > 1 }); last = c.tc; } } }
for (const [, w] of PEOPLE) { let last = -1; for (let t = 0; t < DUR; t += 1 / 60) { const p = w(t); if (!p.walking) { last = -1; continue; } const n = Math.floor(p.phase / Math.PI); if (n !== last) { if (last >= 0) E(t, 'step'); last = n; } } }
E(T_A, 'lamp');
E(T_IN, 'beep'); E(T_IN + .15, 'lamp');
E(T_SNIFF, 'tick'); E(T_COPY0, 'tick'); E(T_COPY1, 'beep');
T_TD.forEach(t => { E(t, 'beep'); E(t + .15, 'lamp'); E(t + .2, 'gate'); });
E(T_HAND1, 'tick'); E(T_LOGIN, 'beep'); E(T_ACT, 'tick'); E(T_LIVE, 'lamp');
E(T_NEW0, 'lock'); E(T_NEW1, 'beep'); E(T_DENY, 'deny');
T_F.forEach(t => E(t, 'beep'));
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



function doorLamp(i, t) {
  if (i === 0) return [GREEN, t > T_IN ? ss(seg(t, T_IN, T_IN + .25)) * (1 - ss(seg(t, v(29), v(29.4)))) : 0];
  const k = i === 3 ? 0 : i === 2 ? 1 : -1;
  if (k < 0) return [GREEN, 0];
  const t0 = T_TD[k];
  return [GREEN, t > t0 ? ss(seg(t, t0, t0 + .25)) * (1 - ss(seg(t, v(29), v(29.4)))) : 0];
}
function walls(g, t) {
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, .25, 60, WH, tri('#0A100C', .1, .12));
  iso.boxNow(WALL_X - .25, WALL_Y - .25, 0, 60, .25, WH, tri('#0A100C', .1, .12));
  for (const y0 of [2.6, 6.6]) onPlane(g, WALL_X + .001, y0, 0, 'yz', gg => { gg.fillStyle = GREEN; gg.fillRect(-2.2, -2.3, 2.2, 1.3); gg.fillStyle = DARK; gg.fillRect(-1.15, -2.3, .06, 1.3); });
  onPlane(g, WALL_X, WALL_Y + .002, 0, 'xz', gg => { gg.fillStyle = SUBJ; gg.fillRect(0, -.16, 40, .16); });
  // the room doors
  DOORS.forEach((D, i) => {
    const open = (i === 3 ? on(t, [[T_TD[0] + .2, T_TD[0] + 1.4]]) : 0) + (i === 2 ? on(t, [[T_TD[1] + .2, T_TD[1] + 1.2]]) : 0) + (i === 0 ? on(t, [[T_IN + .2, T_IN + 1.6]]) : 0);
    onPlane(g, D.x, WALL_Y + .002, 0, 'xz', gg => {
      gg.fillStyle = hex(mix(mix(DARK, GREEN, .28), GREEN, Math.min(1, open))); gg.fillRect(0, -2.1, D.w, 2.1);
      gg.strokeStyle = SUBJ; gg.lineWidth = .07; gg.strokeRect(0, -2.1, D.w, 2.1);
      label(gg, '/' + D.n, D.w / 2, -2.32, .0022, '#DFFFE6', 'center', 'Inter');
      const [col, lit] = doorLamp(i, t);
      lamp(gg, D.w + .22, -1.25, lit, col, .1);
    });
  });
  // "OPEN WI-FI" sign above the router
  onPlane(g, WF.x, WALL_Y + .002, 0, 'xz', gg => { gg.fillStyle = DARK; gg.fillRect(0, -2.5, WF.w, .7); gg.strokeStyle = SUBJ; gg.lineWidth = .05; gg.strokeRect(0, -2.5, WF.w, .7);
    label(gg, 'OPEN WI-FI', WF.w / 2, -2.06, .0021, SUBJ, 'center', 'Inter'); });
  // the guard's SESSIONS register (server-side session store)
  board(g, RG, 2.6, 2.1, gg => {
    label(gg, 'SESSIONS', RG.w / 2, -2.2, .0026, GREEN);
    const r = ss(seg(t, T_ACT, T_ACT + .4));
    if (r > .01) { gg.globalAlpha = r; label(gg, 'sid 9b21  →  priya', .3, -1.62, .0021, css(mix('#DFFFE6', MUTE, ss(seg(t, T_NEW0, T_NEW0 + .3)))), 'left', 'Inter'); gg.globalAlpha = 1; }
    const x = ss(seg(t, T_NEW0, T_NEW0 + .4));
    if (x > .01) { gg.strokeStyle = SUBJ; gg.lineWidth = .06; gg.beginPath(); gg.moveTo(.25, -1.7); gg.lineTo(.25 + (RG.w - .5) * x, -1.7); gg.stroke(); }
    const n = ss(seg(t, T_NEW1, T_NEW1 + .4));
    if (n > .01) { gg.globalAlpha = n; label(gg, 'sid c4e8  →  priya', .3, -1.1, .0021, GREEN, 'left', 'Inter'); label(gg, 'new on login', RG.w / 2, -.62, .0019, GREEN, 'center', 'Inter'); gg.globalAlpha = 1; }
    if (t < T_ACT && t > v(30)) label(gg, 'login: activate the pass shown', RG.w / 2, -1.1, .0017, MUTE, 'center', 'Inter');
  });
  // FIX board
  board(g, FB, 2.6, 2.3, gg => {
    label(gg, 'FIX', FB.w / 2, -2.25, .0028, GREEN);
    ['HTTPS everywhere', 'HttpOnly cookie', 'short idle timeout', 'logout: delete on server'].forEach((n, i) => { const y = -1.72 + i * .42, a = ss(seg(t, T_F[i], T_F[i] + .3));
      label(gg, n, .3, y, .0019, css(mix(MUTE, '#DFFFE6', a)), 'left', 'Inter');
      label(gg, '✓', FB.w - .3, y, .0026, css(mix(MUTE, GREEN, a)), 'center', 'Inter'); });
  });
  const q = on(t, [[T_Q, DUR]]);
  board(g, QB, 2.5, 1.9, gg => { label(gg, 'SESSION FIXATION', QB.w / 2, -2.0, .0025, SUBJ); label(gg, 'stopped by?', QB.w / 2, -1.5, .0028, css(mix(MUTE, '#DFFFE6', q)));
    label(gg, 'A  new session ID at login', QB.w / 2, -1.0, .0019, css(mix(MUTE, GREEN, ss(seg(t, T_QA, T_QA + .3)))), 'center', 'Inter');
    label(gg, 'B  a longer password', QB.w / 2, -.65, .0019, css(mix(MUTE, SUBJ, ss(seg(t, T_QB, T_QB + .3)))), 'center', 'Inter'); });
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
  // guard's desk
  iso.box(DESK.x, DESK.y, 0, 1.2, .5, .9, tri(DARK, .25, .2), { bias: -.55 });
  // open Wi-Fi router: a low box with an antenna and pulsing arcs while the pass is sniffed
  iso.box(ROUTER.x, ROUTER.y, 0, .7, .5, .45, tri(DARK, .25, .2), { bias: -.5, decal: (I, b) => {
    onPlane(g, b.x, b.y + b.d + .001, 0, 'xz', gg => { for (let i = 0; i < 3; i++) { gg.fillStyle = (Math.floor(t * 4 + i) % 3) ? '#0B2412' : SUBJ; gg.fillRect(.12 + i * .18, -.3, .1, .07); } });
  } });
  iso.box(ROUTER.x + .55, ROUTER.y + .2, .45, .05, .05, .5, tri(SUBJ, .2, .2), { bias: -.4 });
  const sn = on(t, [[T_SNIFF, T_COPY1]]);
  if (sn > .01) iso.bill(ROUTER.x + .55, ROUTER.y + .2, 1.0, gg => { for (let i = 0; i < 3; i++) { const f = ((t * 1.6 + i / 3) % 1);
    gg.globalAlpha = sn * (1 - f); gg.strokeStyle = SUBJ; gg.lineWidth = .04; gg.beginPath(); gg.arc(0, 0, .15 + f * .6, -Math.PI * .85, -Math.PI * .15); gg.stroke(); } gg.globalAlpha = 1; }, { bias: 3, cull: false });

  const pr = PEOPLE[0][1](t), th = PEOPLE[2][1](t);
  // Priya's pass: green (sid 7f3a) until the fixation scene, then the attacker's orange 9b21, then the new green c4e8
  const firstA = on(t, [[0, v(29.6)]]);
  badge(pr.x + .3, pr.y - .15, 1.15, GREEN, firstA, 1.2, 'pass · 7f3a');
  // hijack: copy flies from Priya via the router to the attacker
  const cf = seg(t, T_COPY0, T_COPY1);
  if (cf > 0 && cf < 1) { const f = eio(cf); badge(lerp(pr.x + .3, th.x + .3, f), lerp(pr.y - .15, th.y - .15, f), 1.2 + Math.sin(f * Math.PI) * .6, SUBJ, 1, 1.2, 'copy 7f3a'); }
  badge(th.x + .3, th.y - .15, 1.15, GREEN, on(t, [[T_COPY1, v(28.9)]]) * thiefA(t), 1.2, 'STOLEN · 7f3a');
  // fixation: the attacker hands Priya a pre-made pass
  const hf = seg(t, T_HAND0, T_HAND1);
  if (hf > 0 && hf < 1) { const f = eio(hf); badge(lerp(th.x + .3, pr.x + .3, f), lerp(th.y - .15, pr.y - .15, f), 1.2 + Math.sin(f * Math.PI) * .5, SUBJ, 1, 1.2, 'pass · 9b21'); }
  const live = t > T_ACT;
  badge(pr.x + .3, pr.y - .15, 1.15, live ? GREEN : SUBJ, on(t, [[T_HAND1, T_NEW0 + .2]]), 1.2, live ? 'live · 9b21' : 'pass · 9b21');
  badge(pr.x + .3, pr.y - .15, 1.15, GREEN, on(t, [[T_NEW1, DUR]]), 1.2, 'new · c4e8');
  const thCol = t > T_DENY ? SUBJ : t > T_LIVE ? GREEN : MUTE, thTxt = t > T_DENY ? 'DENIED · 9b21' : t > T_LIVE ? 'LIVE copy · 9b21' : 'copy · 9b21';
  badge(th.x + .3, th.y - .15, 1.15, thCol, on(t, [[T_HAND1, v(50)]]), 1.2, thTxt);
}

function people(t) {
  for (const [pp, w] of PEOPLE) { const a = pp === THIEF ? thiefA(t) : 1; if (a <= .01) continue; const s = w(t);
    iso.bill(s.x, s.y, 0, gg => { gg.globalAlpha = a; drawPerson(gg, pp, { walking: s.walking, phase: s.phase }); gg.globalAlpha = 1; }); }
}

function marks(g, t) {
  const endP1 = v(5.4);
  const aA = on(t, [[T_A, endP1]]), aB = on(t, [[v(.9), endP1]]);
  ring(g, RA[0], RA[1], .5, GREEN, aA); floorLabel(g, RA[0], RA[1], 'A', GREEN, aA);
  ring(g, RB[0], RB[1], .5, MUTE, aB); floorLabel(g, RB[0], RB[1], 'B', MUTE, aB);
  const th = PEOPLE[2][1](t); ring(g, th.x, th.y, .55, SUBJ, on(t, [[T_SNIFF, v(28.8)], [T_HAND0, T_DENY + 1.5]]) * thiefA(t));
  const pr = PEOPLE[0][1](t); ring(g, pr.x, pr.y, .55, GREEN, on(t, [[T_NEW1, v(43)]]));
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
  const w1 = g.measureText('ACCESS GRANTED ').width; g.fillStyle = C.accent; g.fillText('· 17', 76 + w1, 118);
  g.font = font(500, 27); g.fillStyle = '#DFFFE6'; g.fillText('Session hijacking and session fixation', 78, 158);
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
  g.font = font(600, 22, 'Inter'); g.fillStyle = '#DFFFE6'; g.letterSpacing = '2px'; g.fillText('LVL 02 · AUTHENTICATION BASICS · 17/148', W / 2, 1808); g.letterSpacing = '0px';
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
