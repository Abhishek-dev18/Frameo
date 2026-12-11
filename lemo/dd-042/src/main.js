// Debug Diaries #042 "Directory Down" — Halftone Dossier (Canvas 2D). Deterministic: render(t) draws frame t only.
// Cue times come from tighten.py (content/debug-diaries/042). Facts: Roblox "Return to Service 10/28-10/31 2021".
'use strict';
const W = 1080, H = 1920;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const PAPER = '#EFE2C4', INK = '#2A1E16', TEAL = '#2C7C78', MUST = '#E7A928', RED = '#D8432B', SEPIA = '#5A4430';
const DUR = 85.0;
const CUT = [0, 7.5, 18.25, 34.62, 49.58, 68.08, 75.55];
const F = (w, s, fam) => `${w} ${s}px ${fam}`;
const SLAB = s => `${s}px Slab`, FAT = s => `700 ${s}px Fat`, MONO = s => `700 ${s}px Mono`, SANS = (s, w = 900) => `${w} ${s}px Sans`;

// ---------- helpers ----------
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const backOut = x => { const c = 1.9; x = clamp(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const easeIO = x => (x = clamp(x), x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
// boil offset for props (10 fps), never for text
let T = 0, S0 = 0;
function boil(k = 1.6) { const r = mulberry(Math.floor(T * 10) * 7919 + 13); return [(r() - .5) * k * 2, (r() - .5) * k * 2]; }
function inkBox(x, y, w, h, fill, r = 18, lw = 7) {
  const [bx, by] = boil(); X.save(); X.translate(bx, by);
  rr(x, y, w, h, r); X.fillStyle = fill; X.fill(); X.lineWidth = lw; X.strokeStyle = INK; X.stroke(); X.restore();
}
// halftone: rotated grid of circles, radius = dens * step * k
function halftone(x0, y0, w, h, step, ang, dens, color, k = 0.68, mult = true) {
  X.save(); X.beginPath(); X.rect(x0, y0, w, h); X.clip();
  if (mult) X.globalCompositeOperation = 'multiply';
  X.fillStyle = color; X.beginPath();
  const ca = Math.cos(ang), sa = Math.sin(ang), cx = x0 + w / 2, cy = y0 + h / 2, R = Math.hypot(w, h) / 2 + step;
  for (let u = -R; u <= R; u += step) for (let v = -R; v <= R; v += step) {
    const px = cx + u * ca - v * sa, py = cy + u * sa + v * ca;
    if (px < x0 - step || px > x0 + w + step || py < y0 - step || py > y0 + h + step) continue;
    const d = dens(px, py); if (d <= 0.02) continue;
    const r = Math.min(d, 1) * step * k; X.moveTo(px + r, py); X.arc(px, py, r, 0, 6.2832);
  }
  X.fill(); X.restore();
}
// per-character pop headline; returns width
function pop(str, x, y, font, color, shadow = TEAL, stagger = 0.045, align = 'left', t0 = S0) {
  X.save(); X.font = font; X.textBaseline = 'alphabetic';
  const ws = [...str].map(c => X.measureText(c).width), tw = ws.reduce((a, b) => a + b, 0);
  let cx = align === 'center' ? x - tw / 2 : x;
  [...str].forEach((c, i) => {
    const p = seg(T, t0 + i * stagger, t0 + i * stagger + 0.32);
    if (p <= 0) { cx += ws[i]; return; }
    const e = backOut(p), dy = (1 - e) * 70, sq = 1 + Math.sin(p * Math.PI) * 0.18;
    X.save(); X.translate(cx + ws[i] / 2, y + dy); X.scale(1 / sq, sq);
    if (shadow) { X.globalCompositeOperation = 'multiply'; X.fillStyle = shadow; X.fillText(c, -ws[i] / 2 + 8, 8); X.globalCompositeOperation = 'source-over'; }
    X.fillStyle = color; X.fillText(c, -ws[i] / 2, 0); X.restore(); cx += ws[i];
  });
  X.restore(); return tw;
}
function txt(str, x, y, font, color, align = 'left', base = 'alphabetic') { X.save(); X.font = font; X.fillStyle = color; X.textAlign = align; X.textBaseline = base; X.fillText(str, x, y); X.restore(); }
function enter(t0, d = 0.4) { return backOut(seg(T, t0, t0 + d)); }
// stamp slam
const stampRng = mulberry(99);
const STAMP_SPECKS = Array.from({ length: 160 }, () => [stampRng(), stampRng(), 1 + stampRng() * 3.5]);
function stamp(label, x, y, rot, t0, color, size = 96) {
  if (T < t0) return;
  const p = T - t0; let s;
  if (p < 0.09) s = 2.6 - 1.6 * (p / 0.09) ** 2; else s = 1 + 0.06 * Math.exp(-(p - 0.09) * 9) * Math.cos((p - 0.09) * 30);
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.globalAlpha = 0.93;
  X.font = SANS(size); const tw = X.measureText(label).width, w = tw + 70, h = size * 1.45;
  X.strokeStyle = color; X.lineWidth = 9; rr(-w / 2, -h / 2, w, h, 16); X.stroke();
  X.lineWidth = 4; rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 9); X.stroke();
  X.fillStyle = color; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(label, 0, 6);
  // ink grain: paper specks eat the stamp
  X.globalAlpha = 1; X.fillStyle = PAPER;
  for (const [a, b, r] of STAMP_SPECKS) { X.beginPath(); X.arc(-w / 2 + a * w, -h / 2 + b * h, r, 0, 6.28); X.fill(); }
  X.restore();
}
function wrap(str, font, maxW) {
  X.save(); X.font = font; const words = str.split(' '), lines = []; let cur = '';
  for (const w of words) { const tryL = cur ? cur + ' ' + w : w; if (X.measureText(tryL).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tryL; }
  if (cur) lines.push(cur); X.restore(); return lines;
}

// ---------- subtitles (English, keyword in mustard) ----------
const SUBS = [
  [0.06, 'Halloween weekend… you open Roblox, hit Play', 'Play'],
  [3.28, "and the game just won't load.", "won't load"],
  [4.62, 'Not for an hour —', 'hour'],
  [5.63, 'for three whole days.', 'three whole days'],
  [6.53, 'So what happened?', 'what happened?'],
  [7.55, 'About 50 million people play Roblox every day.', '50 million'],
  [10.48, 'On 28 October 2021 it all went down', '28 October 2021'],
  [13.62, 'and stayed down for 73 hours.', '73 hours'],
  [15.79, 'The funny part? The servers were all running.', 'running'],
  [18.31, "Let's follow one join request of yours.", 'one join request'],
  [21.03, "You hit Play. It asks: where's my game server?", "where's my game server?"],
  [22.92, 'The address comes from Consul —', 'Consul'],
  [24.84, "Roblox's phone directory.", 'phone directory'],
  [28.10, 'Consul writes every new address in its diary:', 'diary'],
  [31.30, 'a database file called BoltDB.', 'BoltDB'],
  [34.67, 'That day the directory stopped answering.', 'stopped answering'],
  [37.10, 'Your request waited in line, millions behind it.', 'millions'],
  [40.95, 'Everyone thought: bad hardware.', 'bad hardware'],
  [42.12, 'They swapped machines, then put in bigger 128-core ones.', '128-core'],
  [47.26, 'Nothing got better. It got worse.', 'worse'],
  [49.64, 'There were two real causes.', 'two real causes'],
  [51.64, "One: Consul's new streaming feature, switched on a day earlier,", 'streaming'],
  [54.95, 'jammed all the traffic into one narrow lane under heavy load.', 'one narrow lane'],
  [58.46, 'Two: the diary had bloated.', 'bloated'],
  [60.69, 'Every small entry rewrote about 8 MB of bookkeeping.', '8 MB'],
  [65.17, 'The twist: monitoring ran on Consul too —', 'on Consul too'],
  [66.15, 'so the people debugging were flying blind.', 'flying blind'],
  [68.13, 'Fix: streaming off, the diary compacted,', 'streaming off'],
  [70.52, 'and players let back in, 10% at a time.', '10% at a time'],
  [75.60, 'Test hardest the thing everything asks,', 'everything asks'],
  [79.42, "and don't rest your monitoring on it.", 'monitoring'],
  [81.81, 'Follow Debug Diaries.', 'Debug Diaries'],
];
function caption() {
  let i = -1; for (let k = 0; k < SUBS.length; k++) if (T >= SUBS[k][0]) i = k;
  if (i < 0) return; const [t0, s, kw] = SUBS[i];
  const end = i + 1 < SUBS.length ? SUBS[i + 1][0] : DUR; if (T > end + 0.2) return;
  const font = SANS(42, 800); const lines = wrap(s, font, 880); const lh = 56;
  const h = lines.length * lh + 40, y = 1640 - h / 2; const e = backOut(seg(T, t0, t0 + 0.3));
  X.save(); X.translate(540, y + h / 2); X.scale(0.85 + 0.15 * e, 0.85 + 0.15 * e); X.translate(-540, -(y + h / 2));
  X.globalCompositeOperation = 'multiply'; rr(70 + 9, y + 9, 940, h, 34); X.fillStyle = TEAL; X.fill(); X.globalCompositeOperation = 'source-over';
  rr(70, y, 940, h, 34); X.fillStyle = INK; X.fill();
  X.font = font; X.textBaseline = 'middle';
  lines.forEach((ln, j) => {
    const ly = y + 20 + lh * j + lh / 2, lw = X.measureText(ln).width; let x = 540 - lw / 2;
    const ki = kw ? ln.indexOf(kw) : -1;
    if (ki >= 0) {
      const a = ln.slice(0, ki), b = ln.slice(ki + kw.length);
      X.fillStyle = PAPER; X.fillText(a, x, ly); x += X.measureText(a).width;
      X.fillStyle = MUST; X.fillText(kw, x, ly); x += X.measureText(kw).width;
      X.fillStyle = PAPER; X.fillText(b, x, ly);
    } else { X.fillStyle = PAPER; X.fillText(ln, x, ly); }
  });
  X.restore();
}

// ---------- HUD + 5 folder tabs ----------
const TABS = ['IMPACT', 'INVESTIGATE', 'CLUE', 'ROOT CAUSE', 'FIX'];
const TAB_T = [0, 18.25, 49.58, 58.4, 68.08];
function hud(dark) {
  const fg = dark ? PAPER : INK, bg = dark ? INK : PAPER;
  rr(40, 46, 470, 62, 12); X.fillStyle = fg; X.fill();
  txt('DEBUG DIARIES · #042', 62, 87, MONO(30), bg);
  const blink = Math.floor(T * 2) % 2 === 0;
  X.fillStyle = RED; X.globalAlpha = blink ? 1 : 0.25; X.beginPath(); X.arc(712, 77, 11, 0, 6.28); X.fill(); X.globalAlpha = 1;
  txt('REC  CASE 28·10·21', 1040, 87, MONO(28), fg, 'right');
  // tabs
  let active = 0; TAB_T.forEach((t0, i) => { if (T >= t0) active = i; });
  const tw = [150, 228, 112, 210, 96]; let x = 40; const y = 132;
  TABS.forEach((lab, i) => {
    const w = tw[i] + 26; const on = i === active, done = i < active;
    let fill = dark ? '#3A2B20' : '#E2D2AE', col = dark ? '#9C8A72' : '#8C7A60';
    if (done) { fill = dark ? '#6A5640' : '#CDB98F'; col = fg; }
    if (on) { fill = i === 4 ? TEAL : (i === 3 || i === 0) ? RED : MUST; col = i === 2 ? INK : PAPER; }
    const lift = on ? -8 : 0;
    X.beginPath(); X.moveTo(x, y + 56); X.lineTo(x + 10, y + lift); X.lineTo(x + w - 10, y + lift); X.lineTo(x + w, y + 56); X.closePath();
    X.fillStyle = fill; X.fill(); X.lineWidth = 4; X.strokeStyle = dark ? PAPER : INK; X.stroke();
    txt((done ? '✓ ' : '') + lab, x + w / 2, y + 38 + lift / 2, MONO(done ? 21 : 23), col, 'center');
    x += w + 6;
  });
}

// ---------- props ----------
function phone(cx, cy, w, h, t, state) {
  inkBox(cx - w / 2, cy - h / 2, w, h, '#3C2C20', 46, 8);
  rr(cx - w / 2 + 22, cy - h / 2 + 60, w - 44, h - 120, 20); X.fillStyle = PAPER; X.fill();
  // screen: dots edge density
  halftone(cx - w / 2 + 22, cy - h / 2 + 60, w - 44, h - 120, 20, 0.4, (x, y) => 0.15 + 0.35 * Math.abs(y - cy) / (h / 2), MUST, 0.6);
  const st = state(t);
  if (st === 'load' || st === 'stall') {
    const n = 10; const rot = st === 'load' ? t * 6 : 3.28 * 6;
    for (let i = 0; i < n; i++) {
      const a = rot + i * 6.283 / n; X.fillStyle = st === 'stall' ? RED : INK; X.globalAlpha = 0.25 + 0.75 * (i / n);
      X.beginPath(); X.arc(cx + Math.cos(a) * 70, cy - 40 + Math.sin(a) * 70, 13, 0, 6.28); X.fill();
    }
    X.globalAlpha = 1;
    txt(st === 'stall' ? "CAN'T CONNECT" : 'LOADING…', cx, cy + 100, MONO(34), st === 'stall' ? RED : INK, 'center');
  }
  // generic Play button
  rr(cx - 110, cy + 150, 220, 80, 40); X.fillStyle = st === 'load' ? TEAL : '#9C8A72'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  txt('PLAY', cx, cy + 205, FAT(44), PAPER, 'center');
}
function slip(x, y, label, rot = 0, col = PAPER, wid = 250) {
  X.save(); X.translate(x, y); X.rotate(rot); const [bx, by] = boil(1.2);
  rr(-wid / 2 + bx, -42 + by, wid, 84, 8); X.fillStyle = col; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
  X.fillStyle = RED; X.fillRect(-wid / 2 + 16, -26, 12, 52);
  X.restore(); txtRot(label, x, y, rot);
}
function txtRot(label, x, y, rot) { X.save(); X.translate(x, y); X.rotate(rot); txt(label, 8, 11, MONO(25), INK, 'center'); X.restore(); }
function book(cx, cy, w, h, fill, title, sub) {
  inkBox(cx - w / 2, cy - h / 2, w, h, fill, 14, 7);
  // index tabs
  for (let i = 0; i < 5; i++) { const ty = cy - h / 2 + 24 + i * (h - 48) / 5; X.fillStyle = [MUST, PAPER, TEAL, PAPER, MUST][i]; X.fillRect(cx + w / 2 - 4, ty, 26, (h - 48) / 5 - 8); X.lineWidth = 4; X.strokeStyle = INK; X.strokeRect(cx + w / 2 - 4, ty, 26, (h - 48) / 5 - 8); }
  txt(title, cx, cy - 6, SLAB(56), INK, 'center');
  if (sub) txt(sub, cx, cy + 46, MONO(26), INK, 'center');
}
function diary(cx, cy, w, h, title, fat = 0) {
  inkBox(cx - w / 2, cy - h / 2, w, h, '#E6CF9A', 10, 7);
  for (let i = 0; i < 7; i++) { X.beginPath(); X.arc(cx - w / 2, cy - h / 2 + 22 + i * (h - 44) / 6, 10, 0, 6.28); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); }
  for (let i = 0; i < 4; i++) { X.fillStyle = '#B99D66'; X.fillRect(cx - w / 2 + 40, cy - h / 2 + 30 + i * 24, w - 80, 6); }
  txt(title, cx, cy + h / 2 - 30, SLAB(48), INK, 'center');
}
function rack(cx, cy, w, h, label, t, hot) {
  inkBox(cx - w / 2, cy - h / 2, w, h, '#4A3828', 12, 8);
  for (let i = 0; i < 6; i++) {
    const y = cy - h / 2 + 24 + i * (h - 48) / 6; rr(cx - w / 2 + 20, y, w - 40, (h - 48) / 6 - 12, 6); X.fillStyle = '#6E5840'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
    for (let j = 0; j < 3; j++) { const on = Math.floor(t * 6 + i * 3 + j * 5) % 4 !== 0; X.fillStyle = hot ? (on ? RED : '#7a2a1c') : (on ? MUST : '#6E5840'); X.beginPath(); X.arc(cx + w / 2 - 44 - j * 26, y + ((h - 48) / 6 - 12) / 2, 7, 0, 6.28); X.fill(); }
  }
  if (label) txt(label, cx, cy + h / 2 + 50, FAT(40), PAPER, 'center');
}
function bigNumeral(str, x, y, size, fill, dots, id) {
  X.save(); X.font = FAT(size); X.textBaseline = 'alphabetic';
  X.globalCompositeOperation = 'multiply'; X.fillStyle = fill; X.fillText(str, x, y);
  // halftone clipped to glyph via offscreen mask
  const m = mask(str, x, y, size, id);
  X.drawImage(m, 0, 0); X.restore();
  function mask() {
    const c = MASKS[id] || (MASKS[id] = document.createElement('canvas')); c.width = W; c.height = H; const g = c.getContext('2d');
    g.clearRect(0, 0, W, H);
    g.fillStyle = dots; g.beginPath(); const step = 24, a = 0.78;
    for (let u = -1400; u < 1400; u += step) for (let v = -1400; v < 1400; v += step) {
      const px = 540 + u * Math.cos(a) - v * Math.sin(a), py = 960 + u * Math.sin(a) + v * Math.cos(a);
      if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
      const d = 0.25 + 0.55 * clamp((py - (y - size * 0.75)) / (size * 0.8)); const r = d * step * 0.66; g.moveTo(px + r, py); g.arc(px, py, r, 0, 6.28);
    }
    g.fill(); g.globalCompositeOperation = 'destination-in'; g.font = FAT(size); g.fillStyle = '#000'; g.fillText(str, x, y);
    return c;
  }
}
const MASKS = {};

// ---------- scenes ----------
function sHook(t) {
  // night evidence bag: ink ground + lighter sepia dots
  X.fillStyle = INK; X.fillRect(-200, -200, W + 400, H + 400);
  halftone(0, 0, W, H, 24, 0.3, (x, y) => 0.55 - 0.5 * Math.hypot(x - 540, y - 1000) / 900, SEPIA, 0.66, false);
  const e = enter(0.0, 0.5);
  X.save(); X.translate(540, 1010); X.scale(e, e); X.translate(-540, -1010);
  phone(540, 1010, 470, 820, t, tt => tt < 3.28 ? 'load' : 'stall'); X.restore();
  pop('HALLOWEEN', 70, 330, SLAB(112), PAPER, RED, 0.04);
  pop('WEEKEND.', 70, 450, SLAB(112), PAPER, RED, 0.04, 'left', 0.6);
  if (t > 4.62) {
    // clock tag counting hours
    const hrs = t < 5.63 ? 1 : Math.min(72, Math.round(1 + (t - 5.63) * 90));
    const ce = enter(4.62);
    X.save(); X.translate(860, 560); X.scale(ce, ce); X.rotate(0.08);
    rr(-150, -60, 300, 120, 18); X.fillStyle = MUST; X.fill(); X.lineWidth = 7; X.strokeStyle = PAPER; X.stroke();
    txt(hrs + (hrs === 1 ? ' HOUR' : ' HRS'), 0, 22, FAT(64), INK, 'center'); X.restore();
  }
  stamp('OFFLINE', 560, 870, -0.16, 5.63, RED, 104);
  if (t > 6.53) pop('WHAT HAPPENED?', 540, 1480, FAT(86), MUST, RED, 0.03, 'center', 6.53);
}
function sCase(t) {
  bigNumeral('73', 330, 1430, 760, TEAL, INK, 'n73');
  txt('CASE FILE 042 · ROBLOX', 70, 280, MONO(30), RED);
  pop('THE CASE OF', 70, 390, SLAB(96), INK, TEAL, 0.035);
  pop('THE 73-HOUR', 70, 500, SLAB(96), INK, TEAL, 0.035, 'left', 7.9);
  pop('OUTAGE.', 70, 610, SLAB(96), RED, TEAL, 0.035, 'left', 8.3);
  const counts = [[8.0, 'COUNT 1', '~50 MILLION', 'PLAYERS A DAY'], [10.48, 'COUNT 2', '28 OCT 2021', 'EVERYTHING DOWN'], [13.62, 'COUNT 3', '73 HOURS', 'HALLOWEEN WEEKEND']];
  counts.forEach(([t0, c, big, small], i) => {
    if (t < t0) return; const e = enter(t0, 0.45); const y = 720 + i * 230;
    X.save(); X.translate(0, (1 - e) * 900);
    inkBox(70, y, 620, 190, PAPER, 16, 7);
    rr(70, y, 150, 190, 16); X.fillStyle = i === 2 ? RED : MUST; X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.stroke();
    txt(c.split(' ')[0], 145, y + 82, MONO(24), INK, 'center'); txt(c.split(' ')[1], 145, y + 140, FAT(64), INK, 'center');
    txt(big, 245, y + 98, FAT(64), INK); txt(small, 247, y + 150, MONO(28), SEPIA);
    X.restore();
  });
  stamp('SERVERS: UP', 760, 1430, 0.12, 16.85, TEAL, 74);
}
function sFollow(t) {
  bigNumeral('A', 610, 1480, 900, MUST, INK, 'nA');
  txt('EXHIBIT A', 70, 300, MONO(32), RED);
  pop('ONE JOIN', 70, 410, SLAB(104), INK, TEAL, 0.04);
  pop('REQUEST.', 70, 525, SLAB(104), INK, TEAL, 0.04, 'left', 18.7);
  // stations stacked
  const P = [800, 610], C = [540, 960], D = [540, 1330];
  // route
  X.save(); X.setLineDash([18, 16]); X.lineWidth = 6; X.strokeStyle = INK;
  X.beginPath(); X.moveTo(P[0], P[1] + 90); X.quadraticCurveTo(P[0], C[1] - 120, C[0] + 220, C[1]); X.stroke();
  X.beginPath(); X.moveTo(C[0], C[1] + 110); X.lineTo(D[0], D[1] - 110); X.stroke(); X.restore();
  // phone mini
  const pe = enter(18.4);
  X.save(); X.translate(P[0], P[1]); X.scale(pe, pe); inkBox(-80, -120, 160, 240, '#3C2C20', 26, 6); rr(-62, -90, 124, 170, 10); X.fillStyle = TEAL; X.fill(); txt('PLAY', 0, 8, FAT(36), PAPER, 'center'); X.restore();
  txt('YOU', P[0] + 120, P[1] + 10, FAT(48), INK);
  if (t > 22.6) { const e = enter(22.6); X.save(); X.translate(C[0], C[1]); X.scale(e, e); X.translate(-C[0], -C[1]); book(C[0], C[1], 440, 220, MUST, 'CONSUL', t > 24.84 ? '= phone directory' : ''); X.restore(); }
  if (t > 28.0) { const e = enter(28.0); X.save(); X.translate(D[0], D[1]); X.scale(e, e); X.translate(-D[0], -D[1]); diary(D[0], D[1], 400, 220, t > 32.5 ? 'BOLTDB' : 'DIARY'); X.restore(); }
  // the slip journey
  const WP = [[19.0, 800, 640, -0.05], [19.6, 790, 800, -0.05], [23.0, 790, 800, 0.04], [24.4, 540, 792, 0.04], [28.2, 540, 792, -0.03], [29.6, 540, 1168, -0.03]];
  let k = 0; while (k < WP.length - 2 && t >= WP[k + 1][0]) k++;
  const pp = easeIO(seg(t, WP[k][0], WP[k + 1][0]));
  const sx = WP[k][1] + (WP[k + 1][1] - WP[k][1]) * pp, sy = WP[k][2] + (WP[k + 1][2] - WP[k][2]) * pp, rot = WP[k + 1][3];
  if (t > 19.0) slip(sx, sy, 'JOIN REQUEST', rot);
  if (t > 21.03 && t < 28.1) {
    const e = enter(21.03); X.save(); X.translate(330, 650); X.scale(e, e);
    rr(-190, -60, 380, 104, 50); X.fillStyle = PAPER; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.moveTo(40, 40); X.lineTo(80, 90); X.lineTo(90, 40); X.fillStyle = PAPER; X.fill();
    txt('where is my', 0, -8, SANS(34, 800), INK, 'center'); txt('game server?', 0, 30, SANS(34, 800), RED, 'center'); X.restore();
  }
  if (t > 25.8 && t < 28.1) { const e = enter(25.8); X.save(); X.globalAlpha = clamp(e); txt('→ game-7 · 10.0.4.12', 540, 1130, MONO(30), TEAL, 'center'); txt('(illustrative)', 540, 1170, MONO(20), SEPIA, 'center'); X.restore(); }
  if (t > 30.2) {
    const s = 'append: game-7 → 10.0.4.12'; const n = Math.floor(clamp((t - 30.2) / 1.6) * s.length);
    txt(s.slice(0, n), 540, 1500, MONO(30), INK, 'center');
  }
}
function sBreak(t) {
  if (t < 40.9) {
    // directory jammed, queue piles, dots crowd edges
    const tension = seg(t, 34.6, 40.5);
    halftone(0, 220, W, 1360, 22, 0.6, (x, y) => tension * 0.9 * Math.pow(Math.max(Math.abs(x - 540) / 540, Math.abs(y - 900) / 680), 3), RED, 0.68);
    pop('NO ANSWER.', 70, 330, SLAB(112), RED, INK, 0.04);
    book(540, 560, 440, 220, MUST, 'CONSUL', '…');
    // queue of slips growing downward in a zigzag
    const n = Math.floor(1 + seg(t, 35.0, 40.0) * 17);
    for (let i = n - 1; i >= 0; i--) {
      const row = Math.floor(i / 3), col = i % 3; const x = 250 + col * 290 + (row % 2) * 40, y = 800 + row * 120;
      const e = i === 0 ? 1 : enter(35.0 + i * 0.29, 0.3);
      if (e <= 0) continue; X.save(); X.translate(0, (1 - e) * 300);
      slip(x, y, i === 0 ? 'YOUR REQUEST' : 'REQUEST', ((i * 37) % 9 - 4) * 0.02, i === 0 ? MUST : PAPER, 260); X.restore();
    }
    if (t > 37.1) { const v = Math.floor(seg(t, 37.1, 40.5) * 1000000); rr(190, 1430, 700, 72, 12); X.fillStyle = INK; X.fill(); txt('WAITING: ' + v.toLocaleString('en-US') + '+', 540, 1480, MONO(36), MUST, 'center'); }
  } else {
    // mugshot of the wrong suspect
    X.fillStyle = '#D9C69B'; X.fillRect(60, 240, 960, 1290);
    for (let i = 0; i <= 12; i++) { const y = 300 + i * 100; X.fillStyle = INK; X.fillRect(60, y, i % 2 ? 40 : 80, 5); txt(String(7 - i * 0.5).replace('.5', '½'), 150, y + 12, MONO(24), INK); }
    halftone(60, 240, 960, 1290, 22, 0.2, (x, y) => 0.35 * (1 - Math.hypot(x - 560, y - 820) / 700), TEAL, 0.66);
    const big = t > 43.3;
    rack(570, 840, big ? 420 : 340, big ? 680 : 560, '', t, t > 47.26);
    if (big) { const e = enter(43.3); X.save(); X.translate(820, 560); X.scale(e, e); X.rotate(-0.1); rr(-130, -56, 260, 112, 56); X.fillStyle = MUST; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); txt('128 CORES', 0, 14, FAT(44), INK, 'center'); X.restore(); }
    if (t > 42.12 && t < 43.3) txt('SWAP NODES…', 570, 1240, MONO(34), INK, 'center');
    // name plate
    rr(250, 1300, 640, 150, 10); X.fillStyle = INK; X.fill();
    txt('SUSPECT: HARDWARE', 570, 1365, MONO(42), PAPER, 'center'); txt('CASE 042 · 28·10·21', 570, 1420, MONO(26), MUST, 'center');
    stamp('NOT GUILTY', 560, 820, -0.14, 47.26, RED, 108);
  }
}
function sCause(t) {
  const w2 = pop('TWO REAL ', 70, 335, SLAB(84), INK, TEAL, 0.035);
  pop('CAUSES.', 70 + w2, 335, SLAB(84), RED, TEAL, 0.035, 'left', 50.3);
  // board string
  // Exhibit B (streaming)
  const zoomC = seg(t, 60.4, 61.0) * (1 - seg(t, 64.4, 65.0));
  if (t > 51.6) {
    const e = enter(51.6); X.save(); X.translate(0, (1 - e) * 600);
    inkBox(60, 400, 960, 520, PAPER, 16, 7);
    txt('EXHIBIT B · STREAMING', 90, 460, MONO(30), RED);
    // switch
    rr(90, 500, 190, 90, 45); X.fillStyle = TEAL; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.arc(235, 545, 34, 0, 6.28); X.fillStyle = PAPER; X.fill(); X.stroke();
    txt('ON · 27 OCT, 14:00', 310, 560, MONO(32), INK); txt('(a day earlier)', 312, 598, MONO(22), SEPIA);
    // funnel into one lane
    if (t > 54.9) {
      X.lineWidth = 7; X.strokeStyle = INK; X.beginPath(); X.moveTo(110, 650); X.lineTo(560, 760); X.lineTo(980, 760); X.moveTo(110, 890); X.lineTo(560, 800); X.lineTo(980, 800); X.stroke();
      const r = mulberry(5); const prog = t - 54.9;
      for (let i = 0; i < 46; i++) {
        const sy0 = 660 + r() * 220, sp = 0.4 + r() * 0.5, ph = r() * 3;
        let u = (prog * sp + ph * 0.0) - i * 0.07; if (u < 0) continue;
        // pile up at the mouth; only one in lane at a time
        const cap = 0.9 + (i % 6 === 0 ? (prog * 0.25) % 1 : 0); u = Math.min(u, cap);
        const x = 130 + u * 470, y = sy0 + (780 - sy0) * Math.min(1, u / 1.0);
        X.fillStyle = u >= 0.9 ? RED : MUST; X.beginPath(); X.arc(Math.min(x, 520 + (i % 5) * 8), y, 12, 0, 6.28); X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
      }
      const lx = 600 + ((prog * 260) % 380); X.fillStyle = MUST; X.beginPath(); X.arc(lx, 780, 12, 0, 6.28); X.fill(); X.stroke();
      txt('one lane (a single Go channel)', 790, 860, MONO(23), INK, 'center');
    }
    X.restore();
  }
  // Exhibit C (BoltDB freelist), snap zoom target
  if (t > 58.4) {
    const e = enter(58.4); X.save();
    const zc = 1 + 0.08 * easeIO(zoomC); X.translate(540, 1240); X.scale(zc, zc); X.translate(-540, -1240);
    X.translate(0, (1 - e) * 700);
    inkBox(60, 950, 960, 560, PAPER, 16, 7);
    txt('EXHIBIT C · THE DIARY (BOLTDB)', 90, 1010, MONO(30), RED);
    // to scale: 16 kB vs 7.8 MB area ratio ~ 1:490 → side ratio ~1:22
    const big = 330, small = big / Math.sqrt(7800 / 16);
    const gp = easeOut(seg(t, 60.7, 62.4));
    rr(140, 1420 - small, small, small, 2); X.fillStyle = TEAL; X.fill();
    txt('NEW ENTRY', 120, 1110, MONO(26), INK); txt('≤ 16 KB', 120, 1150, FAT(52), TEAL);
    X.lineWidth = 5; X.strokeStyle = INK; X.beginPath(); X.moveTo(160, 1170); X.lineTo(150, 1395); X.stroke();
    if (gp > 0) {
      const s = big * gp; X.save(); X.globalCompositeOperation = 'multiply';
      X.fillStyle = MUST; X.fillRect(520 - s / 2, 1440 - s, s, s); X.restore();
      halftone(520 - s / 2, 1440 - s, s, s, 18, 0.9, () => 0.55, RED, 0.6);
      X.lineWidth = 6; X.strokeStyle = INK; X.strokeRect(520 - s / 2, 1440 - s, s, s);
      txt('~7.8 MB', 720, 1180, FAT(64), RED, 'left'); txt('freelist', 722, 1225, MONO(26), INK); txt('rewritten', 722, 1258, MONO(26), INK); txt('every time', 722, 1291, MONO(26), INK);
    }
    txt('to scale', 140, 1480, MONO(20), SEPIA);
    X.restore();
  }
  stamp('ROOT CAUSE', 560, 930, -0.1, 62.9, RED, 100);
  // twist: monitoring rides on the suspect
  if (t > 65.17) {
    const e = enter(65.17, 0.45);
    X.save(); X.translate(0, (1 - e) * 1200);
    X.fillStyle = INK; rr(40, 640, 1000, 640, 24); X.fill();
    halftone(40, 640, 1000, 640, 22, 0.5, (x, y) => 0.4, SEPIA, 0.6, false);
    txt('THE TWIST', 90, 720, MONO(32), MUST);
    txt('MONITORING', 540, 860, SLAB(96), PAPER, 'center');
    txt('runs on', 540, 930, MONO(34), PAPER, 'center');
    txt('CONSUL', 540, 1040, SLAB(96), MUST, 'center');
    if (t > 66.15) { const p = easeOut(seg(t, 66.15, 66.6)); X.fillStyle = PAPER; X.fillRect(120, 1100, 840 * p, 120); txt('FLYING BLIND', 540, 1185, SANS(80), INK, 'center'); X.save(); X.beginPath(); X.rect(120 + 840 * p, 1080, 900, 160); X.clip(); X.fillStyle = INK; X.fillRect(0, 1080, W, 160); X.restore(); }
    X.restore();
  }
}
function sFix(t) {
  halftone(0, 220, W, 1360, 24, 0.3, (x, y) => 0.25 * (1 - Math.abs(y - 900) / 700), TEAL, 0.66);
  pop('THE FIX.', 70, 340, SLAB(120), TEAL, INK, 0.05);
  const items = [[68.13, 'STREAMING', 'OFF'], [69.2, 'BOLTDB', 'COMPACTED']];
  items.forEach(([t0, a, b], i) => {
    if (t < t0) return; const e = enter(t0); const y = 470 + i * 200;
    X.save(); X.translate(-(1 - e) * 1000, 0);
    inkBox(70, y, 940, 160, PAPER, 16, 7);
    rr(100, y + 30, 100, 100, 14); X.fillStyle = TEAL; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
    X.lineWidth = 14; X.strokeStyle = PAPER; X.beginPath(); X.moveTo(122, y + 80); X.lineTo(145, y + 106); X.lineTo(182, y + 52); X.stroke();
    txt(a, 240, y + 98, FAT(62), INK); txt(b, 990, y + 98, MONO(38), TEAL, 'right'); X.restore();
  });
  if (t > 70.5) {
    const e = enter(70.5); X.save(); X.translate(0, (1 - e) * 800);
    inkBox(70, 900, 940, 420, PAPER, 16, 7);
    txt('PLAYERS LET BACK IN', 110, 975, MONO(34), INK);
    const steps = Math.min(10, 1 + Math.floor(seg(t, 70.6, 74.4) * 10));
    for (let i = 0; i < 10; i++) {
      const x = 110 + i * 86; rr(x, 1020, 72, 180, 8); X.fillStyle = i < steps ? TEAL : '#E2D2AE'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
    }
    txt(steps * 10 + '%', 540, 1290, FAT(72), TEAL, 'center');
    X.restore();
  }
  stamp('CASE CLOSED', 560, 1440, -0.08, 74.55, TEAL, 92);
}
function sEnd(t) {
  const pull = easeIO(seg(t, 81.3, 82.4));
  X.save(); X.translate(540, 900); X.scale(1 - 0.42 * pull, 1 - 0.42 * pull); X.translate(-540, -900 + pull * 120);
  inkBox(60, 250, 960, 1250, PAPER, 18, 8);
  txt('LESSON · CASE 042', 110, 340, MONO(32), RED);
  pop('TEST', 110, 480, SLAB(120), INK, TEAL, 0.04, 'left', 75.7);
  pop('HARDEST', 110, 610, SLAB(120), INK, TEAL, 0.04, 'left', 76.1);
  pop('WHAT', 110, 740, SLAB(120), INK, TEAL, 0.04, 'left', 76.6);
  pop('EVERYTHING', 110, 870, SLAB(120), RED, TEAL, 0.035, 'left', 77.0);
  pop('ASKS.', 110, 1000, SLAB(120), INK, TEAL, 0.04, 'left', 77.6);
  if (t > 79.4) { const e = enter(79.4); X.save(); X.globalAlpha = clamp(e); txt("…and don't rest your", 110, 1150, SANS(52, 800), INK); txt('monitoring on it.', 110, 1220, SANS(52, 800), TEAL); X.restore(); }
  txt('src: Roblox, Return to Service 10/28–10/31 2021', 110, 1440, MONO(22), SEPIA);
  X.restore();
  if (pull > 0) {
    // drawer of identical files below, our file drops in; Follow card on top
    const dy = (1 - pull) * 900;
    X.save(); X.translate(0, dy);
    for (let i = 0; i < 6; i++) { inkBox(120 + i * 14, 1380 + i * 16, 840, 120, i % 2 ? '#E2D2AE' : '#D4BF92', 10, 5); }
    X.restore();
  }
  if (t > 81.81) {
    const e = enter(81.81, 0.45);
    X.save(); X.translate(540, 1210); X.scale(e, e);
    rr(-430, -140, 860, 280, 26); X.fillStyle = INK; X.fill();
    X.globalCompositeOperation = 'multiply'; rr(-420, -128, 860, 280, 26); X.fillStyle = TEAL; X.fill(); X.globalCompositeOperation = 'source-over';
    rr(-430, -140, 860, 280, 26); X.fillStyle = INK; X.fill();
    txt('FOLLOW', 0, -40, MONO(36), MUST, 'center');
    txt('Debug Diaries', 0, 40, SLAB(84), PAPER, 'center');
    txt('@debugdiaries.io', 0, 100, MONO(34), PAPER, 'center');
    X.restore();
    stamp('NEXT CASE SOON', 760, 1000, 0.1, 82.5, RED, 56);
  }
}
const SCENES = [sHook, sCase, sFollow, sBreak, sCause, sFix, sEnd];

// ---------- camera, wipes, paper ----------
const STAMPS = [5.63, 16.85, 47.26, 62.9, 74.55, 82.5];
const FLASH = [40.95, 47.26, 62.9];
function camera(t) {
  let s = 1, x = 0, y = 0;
  if (t < 7.5) s = 1 + 0.06 * seg(t, 0, 7.5);
  else if (t < 18.25) s = 1 + 0.006 * Math.sin(t * Math.PI * 100 / 60) ** 2;
  else if (t < 34.62) { s = 1.03; y = -40 * easeIO(seg(t, 27.5, 31)); }
  else if (t < 49.58) s = 1 + 0.07 * seg(t, 40.9, 49.5);
  else if (t < 68.08) s = 1 + 0.03 * seg(t, 49.6, 60);
  for (const t0 of STAMPS) { const p = t - t0 - 0.09; if (p > 0 && p < 0.5) { const a = 22 * (1 - p / 0.5) ** 2; const r = mulberry(Math.floor(t * 30)); x += (r() - .5) * 2 * a; y += (r() - .5) * 2 * a; } }
  return { s, x, y };
}
const WIPE_COL = [null, RED, TEAL, MUST, INK, null, RED];
function wipe(t) {
  for (let i = 1; i < CUT.length; i++) {
    if (!WIPE_COL[i]) continue; const c = CUT[i]; const p = (t - (c - 0.22)) / 0.44; if (p < 0 || p > 1) continue;
    const step = 120; X.fillStyle = WIPE_COL[i]; X.beginPath();
    for (let gx = 0; gx <= W + step; gx += step) for (let gy = 0; gy <= H + step; gy += step) {
      const delay = (gx / W + gy / H) * 0.18; const q = clamp((p - delay) / (1 - 0.36));
      const r = Math.sin(clamp(q) * Math.PI) * step * 0.75 * 1.02; if (r <= 0) continue; X.moveTo(gx + r, gy); X.arc(gx, gy, r, 0, 6.28);
    }
    X.fill();
  }
}
let PAPERC = null;
function buildPaper() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const tile = document.createElement('canvas'); tile.width = 54; tile.height = 96; const tg = tile.getContext('2d'); const r = mulberry(42);
  const id = tg.createImageData(54, 96); for (let i = 0; i < id.data.length; i += 4) { const v = 236 + r() * 19; id.data[i] = v; id.data[i + 1] = v - 3; id.data[i + 2] = v - 10; id.data[i + 3] = 255; } tg.putImageData(id, 0, 0);
  g.imageSmoothingEnabled = true; g.drawImage(tile, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H); for (let i = 0; i < d.data.length; i += 4) { const n = (r() - .5) * 16; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n - 2; } g.putImageData(d, 0, 0);
  const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1200); vg.addColorStop(0, 'rgba(255,255,255,0)'); vg.addColorStop(1, 'rgba(120,90,50,0.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(120,90,50,0.10)'; g.fillRect(0, 958, W, 3);
  PAPERC = c;
}
function grain(t) {
  const r = mulberry(Math.floor(t * 15) + 1);
  for (let i = 0; i < 380; i++) { X.fillStyle = i < 300 ? 'rgba(239,226,196,0.8)' : 'rgba(42,30,22,0.6)'; X.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); }
}
function render(t) {
  T = t; X.setTransform(1, 0, 0, 1, 0, 0); X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1;
  X.fillStyle = PAPER; X.fillRect(0, 0, W, H);
  let si = 0; for (let i = 0; i < CUT.length; i++) if (t >= CUT[i]) si = i;
  S0 = CUT[si] + 0.12; const cam = camera(t);
  X.save(); X.translate(540 + cam.x, 960 + cam.y); X.scale(cam.s, cam.s); X.translate(-540, -960);
  SCENES[si](t); X.restore();
  hud(si === 0);
  caption();
  wipe(t);
  X.save(); X.globalCompositeOperation = 'multiply'; X.drawImage(PAPERC, 0, 0); X.restore();
  grain(t);
  for (const f of FLASH) { const p = t - f - 0.09; if (p >= 0 && p < 0.35) { X.fillStyle = `rgba(255,250,235,${0.5 * (1 - p / 0.35)})`; X.fillRect(0, 0, W, H); } }
  if (t > DUR - 0.5) { X.fillStyle = `rgba(42,30,22,${seg(t, DUR - 0.5, DUR)})`; X.fillRect(0, 0, W, H); }
}

// ---------- sound events ----------
const EV = [];
SUBS.forEach(([t0]) => EV.push({ t: t0, type: 'tick' }));
[0.0, 7.6, 18.4, 34.7, 49.7, 68.1, 75.6].forEach(t0 => EV.push({ t: t0, type: 'pop' }));
CUT.slice(1).forEach((c, i) => EV.push({ t: c - 0.22, type: WIPE_COL[i + 1] ? 'whoosh' : 'cut' }));
STAMPS.forEach(t0 => EV.push({ t: t0, type: 'stamp' }));
FLASH.forEach(t0 => EV.push({ t: t0 + 0.02, type: 'shutter' }));
[8.0, 10.48, 13.62, 51.6, 58.4, 65.17, 70.5].forEach(t0 => EV.push({ t: t0, type: 'slide' }));
[19.0, 22.9, 28.1].forEach(t0 => EV.push({ t: t0, type: 'paper' }));
for (let k = 0; k < 18; k++) EV.push({ t: 30.2 + k * 0.09, type: 'type' });
for (let k = 0; k < 17; k++) EV.push({ t: 35.0 + k * 0.29, type: 'plop' });
for (let k = 0; k < 10; k++) EV.push({ t: 70.6 + k * 0.38, type: 'bell', n: k });
[68.13, 69.2].forEach(t0 => EV.push({ t: t0, type: 'ding' }));
[{ t: 46.6, type: 'silence', d: 0.66 }, { t: 62.25, type: 'silence', d: 0.65 }, { t: 74.0, type: 'silence', d: 0.55 }].forEach(e => EV.push(e));
EV.push({ t: 49.58, type: 'mood', v: 'tense' }, { t: 68.08, type: 'mood', v: 'bright' }, { t: 34.62, type: 'mood', v: 'tense' }, { t: 0, type: 'mood', v: 'night' }, { t: 7.5, type: 'mood', v: 'calm' }, { t: 18.25, type: 'mood', v: 'calm' });
EV.sort((a, b) => a.t - b.t);

window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([SLAB(40), FAT(40), MONO(40), SANS(40)].map(f => document.fonts.load(f, 'ABCxyz0123·…→✓½≤~')))
  .then(() => document.fonts.ready).then(() => { buildPaper(); render(0); window.READY = true; });
