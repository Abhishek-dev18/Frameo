// Debug Diaries #044 "Someone Else's Page" — Steam Store Christmas 2015 cache leak. Style: pixel-rpg (portrait).
// Engine: indexed 180×320 framebuffer → palette LUT → ×6 nearest neighbour. Deterministic render(t).
import { text, textW, wrap } from './font.js';

const W = 180, H = 320, S = 6, DUR = 84.6;
const HEX = ['#be4a2f', '#d77643', '#ead4aa', '#e4a672', '#b86f50', '#733e39', '#3e2731', '#a22633',
  '#e43b44', '#f77622', '#feae34', '#fee761', '#63c74d', '#3e8948', '#265c42', '#193c3e',
  '#124e89', '#0099db', '#2ce8f5', '#ffffff', '#c0cbdc', '#8b9bb4', '#5a6988', '#3a4466',
  '#262b44', '#181425', '#ff0044', '#68386c', '#b55088', '#f6757a', '#e8b796', '#c28569'];
const C = { rust: 0, clay: 1, sand: 2, tan: 3, brown: 4, dbrown: 5, umber: 6, crimson: 7, red: 8, orange: 9, amber: 10,
  yellow: 11, lime: 12, green: 13, dgreen: 14, teal: 15, navy: 16, blue: 17, cyan: 18, white: 19, silver: 20, steel: 21,
  slate: 22, dslate: 23, night: 24, ink: 25, hot: 26, plum: 27, rose: 28, pink: 29, skin: 30, skinS: 31 };
const RGB = HEX.map(h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
const pack = ([r, g, b]) => (255 << 24) | (b << 16) | (g << 8) | r;
const lum = ([r, g, b]) => .299 * r + .587 * g + .114 * b;
const LUT_N = new Uint32Array(256); RGB.forEach((c, i) => LUT_N[i] = pack(c));
const RED_RAMP = [C.ink, C.umber, C.crimson, C.red, C.pink, C.white];
const LUT_R = new Uint32Array(256); RGB.forEach((c, i) => LUT_R[i] = pack(RGB[RED_RAMP[Math.min(5, Math.floor(Math.pow(lum(c) / 255, .9) * 6))]]));
const PROTECT = new Set([C.lime, C.red]);   // protected thread colours: fail red / fix lime
PROTECT.forEach(i => { LUT_R[i] = pack(RGB[i]); });
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bayer = (x, y) => (B4[(y & 3) * 4 + (x & 3)] + .5) / 16;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, y = 0) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

class FB {
  constructor() { this.w = W; this.h = H; this.d = new Uint8Array(W * H); }
  px(x, y, c) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= W || y >= H || c == null) return; this.d[y * W + x] = c; }
  rect(x, y, w, h, c) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < Math.round(h); j++) for (let i = 0; i < Math.round(w); i++) this.px(x + i, y + j, c); }
  hline(x0, x1, y, c) { for (let x = Math.round(x0); x <= Math.round(x1); x++) this.px(x, y, c); }
  vline(x, y0, y1, c) { for (let y = Math.round(y0); y <= Math.round(y1); y++) this.px(x, y, c); }
  dith(x0, y0, w, h, f, a, b) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x0 + x, Y = y0 + y; const c = bayer(X, Y) < f(X, Y) ? b : a; if (c !== 255) this.px(X, Y, c); } }
  gradV(x0, y0, w, h, cols) { const n = cols.length - 1; for (let y = 0; y < h; y++) { const v = y / Math.max(1, h - 1) * n, b = Math.min(n - 1, Math.floor(v)), f = v - b; for (let x = 0; x < w; x++) this.px(x0 + x, y0 + y, cols[bayer(x0 + x, y0 + y) < f ? b + 1 : b]); } }
  disc(cx, cy, r, c) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * .8) this.px(cx + x, cy + y, c); }
}
const fb = new FB();
const cv = document.getElementById('c'), o = cv.getContext('2d'); o.imageSmoothingEnabled = false;
const lo = document.createElement('canvas'); lo.width = W; lo.height = H;
const lg = lo.getContext('2d'), img = lg.createImageData(W, H), u32 = new Uint32Array(img.data.buffer);

// ── timeline (voice phrase starts from tighten.py) ──
const P = [0.06, 8.143, 20.332, 40.733, 59.279, 76.13];
const SUBS = [
  [0.06, 'Christmas morning.'], [1.31, 'You open Steam...'], [2.6, '...tap your account page, and there is someone else\'s name...'],
  [5.8, '...someone else\'s address.'], [7.09, 'So what happened?'],
  [8.14, '25 December 2015.'], [10.42, 'The Steam Store was under attack...'], [12.46, '...traffic 2000% above average.'],
  [15.06, 'In about 90 minutes, private pages of ~34,000 users were shown to other people.'],
  [20.33, 'Let\'s follow one request.'], [22.59, 'Your phone asks: "my account page".'], [25.36, 'It first reaches the cache...'],
  [27.39, '...a photocopy counter...'], [29.1, '...that keeps copies of pages so the server has less load.'],
  [32.26, 'The Store homepage is the same for everyone...'], [34.71, '...so sharing its copy is safe.'],
  [36.21, 'But your account page is only yours...'], [38.53, '...it must come straight from Steam\'s server.'],
  [40.73, 'In the second wave of the attack...'], [42.45, '...a new cache config went in.'], [44.64, 'From that moment...'],
  [45.61, '...logged-in pages got copied too.'], [47.7, 'User A opened their page...'], [49.37, '...the counter kept a copy.'],
  [50.72, 'Then User B asked for the same address...'], [52.85, '...and got A\'s copy.'], [53.73, 'Everyone thought...'],
  [54.68, '"Steam got hacked!"'], [56.78, 'But nobody broke into a database and stole anything.'],
  [59.28, 'The real cause:'], [60.27, 'a wrong cache rule...'], [61.95, '...that never checked WHOSE page it was.'],
  [64.13, 'The twist:'], [64.93, 'this config was put in...'], [65.4, '...to protect the Store from the attack.'],
  [67.5, 'The fix:'], [68.07, 'Valve shut the Store down...'], [69.67, '...checked every caching config...'],
  [71.67, '...and wiped the cached copies.'], [73.45, 'Full card numbers and passwords...'], [75.24, '...were never shown.'],
  [76.13, 'A cache doesn\'t know whose page it is.'], [78.19, 'Telling it is YOUR job.'], [79.62, 'Private page? Never copy it.'],
  [81.4, 'Follow Debug Diaries.'],
];
const SPEAKER = t => t < 8.14 ? 'you' : t >= 47.7 && t < 53.7 ? 'clerk' : t >= 76.1 ? 'you' : 'narr';
const STEPS = ['IMPACT', 'INVESTIGATE', 'CLUE', 'ROOT CAUSE', 'FIX'];
const stepAt = t => t < 20.33 ? 0 : t < 40.73 ? 1 : t < 59.28 ? 2 : t < 67.5 ? 3 : 4;

// sound events for mix.py
const EV = [];
SUBS.forEach(([t]) => EV.push({ t, type: 'blip' }));
[[2.6, 'select'], [5.8, 'swirl'], [8.14, 'cut'], [10.42, 'battle'], [12.46, 'fail', 1], [15.06, 'tick'], [20.33, 'cut'],
 [22.59, 'step'], [25.36, 'select'], [29.1, 'ok'], [32.26, 'select'], [36.21, 'step'], [40.73, 'battle'], [42.45, 'item'],
 [45.61, 'tick'], [47.7, 'save'], [50.72, 'swirl'], [52.85, 'fail'], [54.68, 'buzz'], [56.78, 'ok'], [59.28, 'cut'],
 [60.27, 'fail', 1], [64.13, 'shield'], [67.5, 'cut'], [68.07, 'door'], [69.67, 'tick'], [70.4, 'tick'], [71.67, 'purge'],
 [73.45, 'ok'], [76.13, 'levelup'], [81.4, 'save']].forEach(([t, type, soft]) => EV.push({ t, type, soft: !!soft }));
EV.sort((a, b) => a.t - b.t);

// ── sprites ──
function person(x, y, shirt, hair, t, walk = false, face = 1) {
  const f = walk ? Math.floor(t * 8) % 2 : 0;
  fb.rect(x + 2, y, 6, 2, hair); fb.rect(x + 1, y + 1, 8, 2, hair);           // hair (big spikes)
  fb.px(x + 1, y, hair); fb.px(x + 8, y, hair);
  fb.rect(x + 2, y + 3, 6, 5, C.skin); fb.rect(x + 2, y + 7, 6, 1, C.skinS);
  fb.px(x + (face > 0 ? 6 : 3), y + 5, C.ink);                                // one eye pixel
  fb.rect(x + 1, y + 8, 8, 7, shirt); fb.rect(x + 1, y + 14, 8, 1, C.ink);
  fb.rect(x + 2, y + 15, 2, 4 - f, C.dslate); fb.rect(x + 6, y + 15, 2, 4 - (1 - f) * (walk ? 1 : 0), C.dslate);
  fb.rect(x + 1, y + 19, 3, 1, C.ink); fb.rect(x + 6, y + 19, 3, 1, C.ink);
  // ink outline
  fb.vline(x, y + 2, y + 14, C.ink); fb.vline(x + 9, y + 2, y + 14, C.ink); fb.hline(x + 1, x + 8, y - 1, C.ink);
}
function clerk(x, y, t) {   // the cache: a copy clerk with a visor
  person(x, y, C.plum, C.dbrown, t, false, -1);
  fb.rect(x + 1, y + 2, 8, 1, C.lime); fb.rect(x - 1, y + 2, 3, 1, C.lime);   // green visor
}
function scroll(x, y, label, col, lockC = null) {
  fb.rect(x, y, 22, 9, C.sand); fb.rect(x, y, 22, 1, C.tan); fb.rect(x, y + 8, 22, 1, C.tan);
  fb.rect(x - 1, y - 1, 2, 11, C.brown); fb.rect(x + 21, y - 1, 2, 11, C.brown);
  text(fb, label, x + 11 - (textW(label) >> 1), y + 1, col);
  if (lockC != null) { fb.rect(x + 18, y - 4, 5, 4, lockC); fb.rect(x + 19, y - 6, 3, 2, C.ink); }
}
function win(x, y, w, h, fill = C.navy) {
  fb.rect(x + 1, y, w - 2, h, C.ink); fb.rect(x, y + 1, w, h - 2, C.ink);
  fb.rect(x + 1, y + 1, w - 2, h - 2, C.white); fb.rect(x + 2, y + 2, w - 4, h - 4, C.silver);
  fb.gradV(x + 3, y + 3, w - 6, h - 6, fill === C.navy ? [C.navy, C.night] : [fill, fill]);
}
const tC = (s, y, col, sh = C.ink) => text(fb, s, (W - textW(s)) >> 1, y, col, sh);
const slide = (t, t0, d = .3) => Math.round((1 - ss(t0, t0 + d, t)) * 40);

// ── scenes ── game area y 32..222
function sceneHook(t) {
  fb.gradV(0, 32, W, 190, [C.dslate, C.night, C.ink]);
  // window w/ snow
  fb.rect(14, 44, 46, 40, C.navy); fb.rect(14, 44, 46, 2, C.ink); fb.vline(37, 44, 84, C.ink);
  for (let i = 0; i < 14; i++) { const sx = 15 + hash(i) * 44, sy = 46 + ((hash(i, 2) * 38 + t * 9) % 38); fb.px(sx, sy, C.white); }
  // christmas tree
  const tx = 150, ty = 120;
  for (let r = 0; r < 4; r++) { const w0 = 6 + r * 6; for (let k = 0; k < 9; k++) fb.hline(tx - w0 / 2 - k / 2 + 3, tx + w0 / 2 + k / 2 - 3, ty - 40 + r * 12 + k, k % 3 ? C.green : C.dgreen); }
  fb.rect(tx - 3, ty + 8, 6, 8, C.brown);
  for (let i = 0; i < 8; i++) fb.px(tx - 12 + hash(i, 5) * 24, ty - 30 + hash(i, 6) * 36, (Math.floor(t * 3) + i) % 2 ? C.yellow : C.hot);
  fb.disc(tx, ty - 44, 2, C.yellow);
  // gifts
  fb.rect(128, 140, 12, 10, C.red); fb.vline(133, 140, 149, C.yellow); fb.rect(162, 142, 10, 8, C.blue); fb.vline(166, 142, 149, C.white);
  // desk + monitor
  fb.rect(0, 150, 120, 4, C.brown); fb.rect(0, 154, 120, 3, C.dbrown); fb.rect(0, 200, W, 22, C.umber); fb.gradV(0, 157, W, 43, [C.dbrown, C.umber]);
  const mx = 30, my = 102; fb.rect(mx, my, 64, 44, C.ink); fb.rect(mx + 2, my + 2, 60, 38, C.night);
  fb.rect(mx + 28, my + 44, 8, 6, C.slate);
  person(100, 170, C.teal, C.dbrown, t, false, -1);
  // on-screen page
  const op = ss(2.6, 3.0, t);
  if (t < 2.6) { text(fb, 'STORE', mx + 18, my + 8, C.cyan); fb.rect(mx + 8, my + 20, 46, 6, C.slate); text(fb, 'ACCOUNT', mx + 12, my + 28, t > 2.2 ? C.yellow : C.silver); }
  // the account window pops up over the scene
  if (t >= 2.6) {
    const y0 = 40 + slide(t, 2.6);
    win(14, y0, 152, 92);
    text(fb, 'MY ACCOUNT', 22, y0 + 7, C.yellow, C.ink);
    const wrong = t >= 3.4;
    text(fb, 'NAME', 22, y0 + 24, C.silver, C.ink); text(fb, wrong ? 'R. SILVA' : '...', 60, y0 + 24, wrong ? C.red : C.white, C.ink);
    text(fb, 'ADDR', 22, y0 + 38, C.silver, C.ink); text(fb, t >= 5.8 ? '12 ELM ST' : '...', 60, y0 + 38, t >= 5.8 ? C.red : C.white, C.ink);
    text(fb, 'ORDERS', 22, y0 + 52, C.silver, C.ink); text(fb, t >= 5.8 ? '3 GAMES' : '...', 60, y0 + 52, t >= 5.8 ? C.red : C.white, C.ink);
    if (t >= 6.4) text(fb, 'NOT YOU?!', 22, y0 + 72, C.hot, C.ink);
    if (t >= 7.1) text(fb, '???', 130, y0 + 72, Math.floor(t * 4) % 2 ? C.yellow : C.white, C.ink);
    text(fb, 'illustrative', 112, y0 + 84, C.slate);
  }
}
function castle(cx, by, t, hurt = 0, closed = false) {
  fb.rect(cx - 30, by - 50, 60, 50, C.steel); fb.dith(cx - 30, by - 50, 60, 50, (x, y) => .25, C.steel, C.slate);
  for (let i = 0; i < 6; i++) fb.rect(cx - 30 + i * 11, by - 56, 6, 6, C.steel);
  fb.rect(cx - 44, by - 64, 16, 64, C.slate); fb.rect(cx + 28, by - 64, 16, 64, C.slate);
  for (let i = 0; i < 3; i++) { fb.rect(cx - 44 + i * 6, by - 68, 4, 4, C.slate); fb.rect(cx + 28 + i * 6, by - 68, 4, 4, C.slate); }
  fb.rect(cx - 9, by - 24, 18, 24, closed ? C.dbrown : C.ink); fb.disc(cx, by - 24, 9, closed ? C.dbrown : C.ink);
  if (closed) { fb.hline(cx - 9, cx + 9, by - 14, C.ink); fb.hline(cx - 9, cx + 9, by - 6, C.ink); }
  fb.rect(cx - 30, by - 46, 60, 9, C.navy); text(fb, 'STEAM STORE', cx - 25, by - 45, C.white);
  if (hurt) for (let i = 0; i < 5; i++) if (hash(i, Math.floor(t * 8)) < hurt) fb.disc(cx - 30 + hash(i, 9) * 60, by - 20 - hash(i, 8) * 30, 2, C.orange);
}
function slime(x, y, t, i) {
  const sq = Math.floor(t * 6 + i) % 2;
  fb.rect(x + 1, y + sq, 8, 6 - sq, C.hot); fb.rect(x, y + 2 + sq, 10, 4 - sq, C.hot); fb.rect(x + 2, y + 1 + sq, 2, 1, C.pink);
  fb.px(x + 3, y + 3, C.ink); fb.px(x + 6, y + 3, C.ink); fb.hline(x, x + 9, y + 6, C.ink);
}
function sceneSiege(t) {
  fb.gradV(0, 32, W, 120, [C.night, C.navy, C.blue]); fb.gradV(0, 152, W, 70, [C.green, C.dgreen, C.dgreen]);
  for (let i = 0; i < 20; i++) fb.px(hash(i, 3) * W, 34 + hash(i, 4) * 50, C.silver);
  const sh = (t > 10.42 && t < 10.7) ? [3, 2, 1, 0][Math.floor((t - 10.42) / .07)] || 0 : 0;
  castle(90 + (Math.floor(t * 30) % 2 ? sh : -sh), 156, t, ss(10.4, 12, t));
  const n = Math.floor(4 + 60 * ss(10.42, 13, t));
  for (let i = 0; i < n; i++) {
    const a = hash(i, 11), x = (a * 220 - 20 + t * (6 + hash(i, 12) * 8) * (a < .5 ? 1 : -1)) % 200;
    slime(((x % 200) + 200) % 200 - 10, 160 + hash(i, 13) * 52, t, i);
  }
  // date title
  const y0 = 38 + slide(t, 8.14);
  win(34, y0, 112, 20); tC('25 DEC 2015', y0 + 6, C.yellow);
  if (t >= 10.42) { const y1 = 62 + slide(t, 10.42); win(20, y1, 140, 20, C.crimson); tC('TRAFFIC +2000%!', y1 + 6, C.white); }
  if (t >= 15.06) {
    const y2 = 140 + slide(t, 15.06); win(14, y2, 152, 62);
    const k = Math.round(34000 * ss(15.06, 17.4, t));
    text(fb, 'PAGES SHOWN TO', 22, y2 + 8, C.silver, C.ink); text(fb, 'OTHER PEOPLE', 22, y2 + 19, C.silver, C.ink);
    text(fb, '~' + k.toLocaleString('en-US') + ' USERS', 22, y2 + 33, C.red, C.ink, 1);
    text(fb, '11:50-13:20 PST  ~90 MIN', 22, y2 + 47, C.amber, C.ink);
  }
}
// the road: YOU → COPY CLERK (cache) → castle (server)
function road(t, phase) {
  fb.gradV(0, 32, W, 110, [C.blue, C.cyan, C.white]);
  for (let i = 0; i < 3; i++) { const cx = ((i * 70 - t * 4) % 220 + 220) % 220 - 20; fb.rect(cx, 48 + i * 9, 22, 5, C.white); fb.rect(cx + 4, 45 + i * 9, 12, 3, C.white); }
  fb.gradV(0, 142, W, 80, [C.lime, C.green, C.dgreen]); fb.rect(0, 172, W, 12, C.tan); fb.hline(0, W, 172, C.brown); fb.hline(0, W, 183, C.brown);
  // castle far right (server)
  castle(146, 172, t, 0, phase === 'closed');
  // the copy-clerk booth (cache)
  const bx = 52, by = 130;
  fb.rect(bx, by, 44, 42, C.brown); fb.rect(bx - 2, by - 8, 48, 9, C.red); for (let i = 0; i < 6; i++) fb.rect(bx - 2 + i * 8, by - 8, 4, 9, C.white);
  fb.rect(bx + 2, by + 22, 40, 4, C.tan); text(fb, 'CACHE', bx + 9, by + 30, C.yellow, C.ink);
  clerk(bx + 17, by + 11 - 9, t);
}
function shelf(x, y, items) {   // the clerk's saved copies (save files)
  win(x, y, 104, 14 + items.length * 13);
  text(fb, 'SAVED COPIES', x + 8, y + 5, C.yellow, C.ink);
  items.forEach((it, i) => { text(fb, it[0], x + 8, y + 17 + i * 13, it[1], C.ink); if (it[2]) text(fb, it[2], x + 64, y + 17 + i * 13, it[3] || C.silver, C.ink); });
}
function sceneJourney(t) {
  road(t);
  // YOU walking with a request scroll
  const walkT = clamp((t - 22.59) / 2.6, 0, 1), x = 4 + walkT * 44;
  person(Math.round(x), 152, C.teal, C.dbrown, t, walkT > 0 && walkT < 1);
  if (t >= 22.59) scroll(Math.round(x) - 6, 140 - (Math.floor(t * 4) % 2), 'GET', C.ink);
  const y0 = 36 + slide(t, 20.33);
  win(8, y0, 164, 22); tC(t < 22.59 ? 'QUEST: FOLLOW 1 REQUEST' : 'GET /account', y0 + 7, C.white);
  if (t >= 25.36 && t < 32.26) shelf(70, 62 + slide(t, 25.36), [['/home', C.white, t >= 29.1 ? 'SAFE' : '', C.lime], ['/sale', C.white, t >= 29.1 ? 'SAFE' : '', C.lime]]);
  if (t >= 32.26) {
    // account page bypasses the clerk: dotted path from YOU over the booth to the castle
    const p = ss(36.21, 39.5, t);
    for (let i = 0; i < 30; i++) { const u = i / 29; if (u > p) break; const px = 50 + u * 100, py = 120 - Math.sin(u * Math.PI) * 40; if (i % 2 === 0) fb.rect(px, py, 2, 2, C.lime); }
    scroll(14, 70 + slide(t, 32.26), '/account', C.ink, C.amber);
    if (t >= 36.21) { win(8, 88 + slide(t, 36.21), 92, 30); text(fb, 'ONLY YOURS:', 14, 96, C.amber, C.ink); text(fb, 'NO COPIES', 14, 106, C.lime, C.ink); }
  }
}
function sceneBreak(t) {
  road(t);
  const y0 = 36 + slide(t, 40.73);
  win(8, y0, 164, 22, t < 42.45 ? C.crimson : C.navy);
  tC(t < 42.45 ? 'ATTACK: WAVE 2!' : 'NEW CONFIG EQUIPPED', y0 + 7, C.white);
  if (t >= 42.45 && t < 47.7) {
    const y1 = 64 + slide(t, 42.45); win(8, y1, 164, 40);
    text(fb, 'cache logged-in', 16, y1 + 8, C.white, C.ink); text(fb, 'pages:', 16, y1 + 19, C.white, C.ink);
    text(fb, t >= 44.64 ? 'YES' : 'no', 58, y1 + 19, t >= 44.64 ? C.red : C.lime, C.ink);
    text(fb, 'illustrative', 112, y1 + 30, C.slate);
  }
  if (t >= 47.7) {
    const its = [['/home', C.white, 'ALL']];
    if (t >= 49.37) its.push(['/account', C.red, "A's PAGE", C.red]);
    shelf(70, 64 + slide(t, 45.61) + (t >= 47.7 ? 0 : 0), its);
  }
  // user A (blue) arrives and leaves, user B (orange) arrives
  if (t >= 47.7 && t < 50.72) { const u = clamp((t - 47.7) / 1.5, 0, 1); person(Math.round(4 + u * 40), 152, C.blue, C.ink, t, u < 1); text(fb, 'A', 10 + Math.round(u * 40) - 4, 142, C.blue, C.ink); }
  if (t >= 50.72) {
    const u = clamp((t - 50.72) / 1.4, 0, 1); const bx = Math.round(4 + u * 40);
    person(bx, 152, C.orange, C.amber, t, u < 1); text(fb, 'B', bx + 2, 142, C.orange, C.ink);
    if (t >= 52.85) { scroll(bx - 8, 138 - (Math.floor(t * 4) % 2), "A's", C.red); }
  }
  if (t >= 53.73) {
    const y2 = 100 + slide(t, 53.73); win(8, y2, 164, 66, C.night);
    text(fb, 'SUSPECT', 16, y2 + 8, C.silver, C.ink); text(fb, 'HACKER?', 70, y2 + 8, C.hot, C.ink);
    if (t >= 56.78) {
      text(fb, 'DATABASE', 16, y2 + 24, C.silver, C.ink); text(fb, 'INTACT', 82, y2 + 24, C.lime, C.ink);
      text(fb, 'NOTHING STOLEN', 16, y2 + 38, C.lime, C.ink);
      if (t >= 57.6) { fb.hline(68, 112, y2 + 11, C.red); fb.hline(68, 112, y2 + 12, C.red); text(fb, 'NOT IT', 118, y2 + 8, C.red, C.ink); }
    }
  }
}
function sceneCause(t) {
  fb.gradV(0, 32, W, 190, [C.night, C.ink]);
  const y0 = 40 + slide(t, 59.28); win(8, y0, 164, 74);
  text(fb, 'CACHE RULE (bug)', 16, y0 + 7, C.yellow, C.ink);
  text(fb, 'copy key = ADDRESS', 16, y0 + 22, C.white, C.ink);
  text(fb, '/account', 16, y0 + 36, C.silver, C.ink); text(fb, '-> 1 copy', 70, y0 + 36, C.silver, C.ink);
  if (t >= 61.95) { text(fb, 'WHOSE page?', 16, y0 + 52, C.red, C.ink); text(fb, 'not checked', 86, y0 + 52, C.red, C.ink); }
  text(fb, 'illustrative', 112, y0 + 64, C.slate);
  if (t >= 64.13) {
    const y1 = 124 + slide(t, 64.13); win(8, y1, 164, 84, C.plum);
    // shield
    const sx = 26, sy = y1 + 14; fb.rect(sx, sy, 18, 16, C.silver); for (let k = 0; k < 8; k++) fb.hline(sx + k, sx + 17 - k, sy + 16 + k, C.silver);
    fb.rect(sx + 3, sy + 3, 12, 12, C.blue); for (let k = 0; k < 6; k++) fb.hline(sx + 3 + k, sx + 14 - k, sy + 15 + k, C.blue);
    text(fb, 'TWIST', 56, y1 + 12, C.yellow, C.ink);
    text(fb, 'the config was', 56, y1 + 26, C.white, C.ink); text(fb, 'a DEFENSE', 56, y1 + 37, C.white, C.ink);
    text(fb, 'against the attack', 16, y1 + 56, C.white, C.ink);
    text(fb, '...that leaked pages', 16, y1 + 68, C.red, C.ink);
  }
}
function sceneFix(t) {
  road(t, 'closed');
  const y0 = 36 + slide(t, 67.5); win(8, y0, 164, 22, C.dgreen); tC(t < 68.07 ? 'THE FIX' : 'STORE: CLOSED', y0 + 7, C.white);
  if (t >= 69.67) {
    const y1 = 62 + slide(t, 69.67); win(8, y1, 164, 50);
    text(fb, 'CACHE CONFIGS', 16, y1 + 7, C.yellow, C.ink);
    for (let i = 0; i < 3; i++) { const on = t >= 69.9 + i * .5; fb.rect(16, y1 + 20 + i * 9, 6, 6, on ? C.lime : C.slate); text(fb, 'config ' + (i + 1) + (on ? '  CHECKED' : ''), 26, y1 + 19 + i * 9, on ? C.lime : C.silver, C.ink); }
  }
  if (t >= 71.67) {
    // mint dither wave purges the saved copies
    const p = ss(71.67, 73.2, t);
    shelf(70, 116, p < 1 ? [['/account', C.red, "A's PAGE", C.red], ['/account', C.red, "C's PAGE", C.red]] : [['(empty)', C.lime]]);
    fb.dith(70, 116, 104, 40, (x, y) => clamp(p * 1.6 - (x - 70) / 104 * .6, 0, 1) * (p < 1 ? 1 : 0), 255, C.lime);
  }
  if (t >= 73.45) {
    const y2 = 162 + slide(t, 73.45); win(8, y2, 164, 44, C.night);
    text(fb, 'FULL CARD NO.', 16, y2 + 8, C.silver, C.ink); text(fb, 'NOT SHOWN', 104, y2 + 8, C.lime, C.ink);
    text(fb, 'PASSWORDS', 16, y2 + 22, C.silver, C.ink); text(fb, 'NOT SHOWN', 104, y2 + 22, C.lime, C.ink);
  }
}
function sceneLesson(t) {
  fb.gradV(0, 32, W, 190, [C.dgreen, C.teal, C.night]);
  if (t < 81.4) {
    const y0 = 40 + slide(t, 76.13); win(8, y0, 164, 80);
    text(fb, 'LEVEL UP! NEW RULE', 16, y0 + 7, C.lime, C.ink);
    text(fb, 'copy key =', 16, y0 + 24, C.white, C.ink); text(fb, 'ADDRESS + WHO', 16, y0 + 36, C.yellow, C.ink);
    if (t >= 79.62) { text(fb, 'private page:', 16, y0 + 52, C.white, C.ink); text(fb, 'NEVER COPY', 16, y0 + 63, C.lime, C.ink); }
    text(fb, 'e.g. Cache-Control: private', 12, y0 + 92, C.silver, C.ink);
    text(fb, '(illustrative)', 12, y0 + 104, C.slate);
    person(84, 190, C.teal, C.dbrown, t);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t; const r = 18 + 6 * Math.sin(t * 3 + i); fb.px(89 + Math.cos(a) * r, 198 + Math.sin(a) * r * .5, i % 2 ? C.lime : C.yellow); }
  } else {
    // save-screen end card
    const y0 = 50 + slide(t, 81.4); win(8, y0, 164, 150);
    tC('SAVE COMPLETE', y0 + 10, C.lime);
    for (let i = 0; i < 3; i++) { fb.rect(18, y0 + 30 + i * 24, 144, 20, i === 0 ? C.blue : C.night); text(fb, 'FILE ' + (i + 1), 24, y0 + 36 + i * 24, C.white, C.ink); text(fb, i === 0 ? '#044 STEAM' : '---', 70, y0 + 36 + i * 24, i === 0 ? C.yellow : C.slate, C.ink); }
    text(fb, 'FOLLOW', 30, y0 + 108, C.white, C.ink, 2); text(fb, 'DEBUG DIARIES', 28, y0 + 128, C.yellow, C.ink);
    text(fb, '@debugdiaries.io', 38, y0 + 140, C.silver, C.ink);
  }
}

// ── HUD + dialog ──
function hud(t) {
  fb.rect(0, 0, W, 32, C.ink);
  text(fb, 'DEBUG DIARIES · #044', 4, 3, C.white, C.dslate);
  const s = stepAt(t);
  for (let i = 0; i < 5; i++) { const x = 4 + i * 12, c = i < s ? C.lime : i === s ? (s === 4 ? C.lime : C.amber) : C.dslate; fb.rect(x, 16, 9, 9, C.dslate); fb.rect(x + 1, 17, 7, 7, c); }
  text(fb, (s + 1) + '/5 ' + STEPS[s], 66, 17, s === 4 ? C.lime : C.amber);
}
function portrait(x, y, who, talking) {
  fb.rect(x, y, 28, 28, C.ink); fb.rect(x + 1, y + 1, 26, 26, who === 'clerk' ? C.plum : who === 'you' ? C.teal : C.navy);
  const hair = who === 'clerk' ? C.dbrown : who === 'you' ? C.dbrown : C.slate;
  fb.rect(x + 7, y + 6, 14, 15, C.skin); fb.rect(x + 6, y + 3, 16, 5, hair); fb.rect(x + 5, y + 5, 3, 8, hair); fb.rect(x + 20, y + 5, 3, 8, hair);
  fb.rect(x + 10, y + 11, 2, 2, C.ink); fb.rect(x + 16, y + 11, 2, 2, C.ink);
  fb.rect(x + 12, y + 16, 4, talking ? 2 : 1, C.crimson);
  if (who === 'clerk') fb.rect(x + 5, y + 8, 18, 2, C.lime);
  fb.rect(x + 7, y + 21, 14, 6, who === 'clerk' ? C.rose : C.cyan);
}
function dialog(t) {
  let k = -1; for (let i = 0; i < SUBS.length; i++) if (SUBS[i][0] <= t + .02) k = i;
  win(2, 226, 176, 92);
  if (k < 0) return;
  const [t0, s] = SUBS[k], who = SPEAKER(t0);
  portrait(8, 232, who, Math.floor(t * 8) % 2 === 0 && t - t0 < 1.6);
  text(fb, who === 'you' ? 'YOU' : who === 'clerk' ? 'CLERK' : 'LOG', 8, 264, C.yellow, C.ink);
  const n = Math.floor((t - t0) * 40), lines = wrap(s, 132);
  let left = n;
  lines.slice(0, 7).forEach((ln, i) => { const part = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; text(fb, part, 42, 234 + i * 11, C.white, C.ink); });
  if (n > s.length && Math.floor(t * 3) % 2) text(fb, '▼', 166, 306, C.white);
}

let alarm = 0;
function render(t) {
  fb.d.fill(C.ink);
  alarm = 0;
  if (t < P[1]) sceneHook(t); else if (t < P[2]) sceneSiege(t); else if (t < P[3]) sceneJourney(t);
  else if (t < P[4]) sceneBreak(t); else if (t < 67.5) sceneCause(t); else if (t < P[5]) sceneFix(t); else sceneLesson(t);
  hud(t); dialog(t);
  // red palette swap at the break moments (whole palette by table)
  const flashes = [5.8, 50.72, 52.85, 60.27];
  for (const f of flashes) if (t >= f && t < f + .18) alarm = 1;
  const L = alarm ? LUT_R : LUT_N;
  for (let i = 0; i < u32.length; i++) u32[i] = L[fb.d[i]];
  // cut transitions: mosaic in/out around scene starts + encounter mosaic
  let m = 1;
  for (const c of [P[1], P[2], P[3], P[4], 67.5, P[5], 81.4]) { const d = Math.abs(t - c); if (d < .2) m = Math.max(m, Math.round(8 * (1 - d / .2))); }
  for (const c of [5.8, 50.72]) { const d = t - c; if (d >= 0 && d < .35) m = Math.max(m, Math.round(6 * (1 - d / .35))); }
  if (m > 1) { const src = u32.slice(); for (let y = 32; y < 222; y++) for (let x = 0; x < W; x++) u32[y * W + x] = src[(32 + Math.floor((y - 32) / m) * m) * W + Math.floor(x / m) * m]; }
  lg.putImageData(img, 0, 0);
  o.drawImage(lo, 0, 0, W * S, H * S);
}
window.DUR = DUR; window.EV = EV;
window.render = t => render(clamp(t, 0, DUR - 1e-3));
window.render(0); window.READY = true;
