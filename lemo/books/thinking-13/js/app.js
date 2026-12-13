// One Page · Thinking, Fast and Slow — chalkboard compositor (portrait 1080×1920), shared by every episode.
// World units: one long classroom board, slate x 0…3300, y 0…1420 (three portrait "sections" A/B/C at cx 550/1650/2750),
// wooden frame, tray with chalk, warm wall + green dado, a clock. Canvas 2D only (no WebGL post: a 2D vignette instead).
// The episode's film.js (project root) exports build(W, H) → { S, DUR, camAt, wipe, SUBS, EV, TX, HEADER, FOLLOW0 }.
// window.render(t) depends on t only.
import { clamp, lerp } from '/core/lib.js';
import { bake, drawStroke, n1, rng, COLORS } from './chalk.js';
import { installDeposit, grainTile } from './r2d.js';
import { loadSvgFont } from './hand.js';

const Q = new URLSearchParams(location.search), W = innerWidth, H = innerHeight;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
await loadSvgFont('fonts/EMSReadability.svg');
installDeposit();
await document.fonts.load('600 40px Jost');

export const BOARD = { x0: 0, y0: 0, x1: 3300, y1: 1420 };
const WALL = [-2600, -2400, 8500, 7000];
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

function noiseLayer(w, h, seed, rgb, aMax) {
  const o = new OffscreenCanvas(w, h), x = o.getContext('2d'), img = x.createImageData(w, h), R = rng(seed);
  for (let i = 0; i < w * h; i++) { img.data[4 * i] = rgb[0]; img.data[4 * i + 1] = rgb[1]; img.data[4 * i + 2] = rgb[2]; img.data[4 * i + 3] = Math.round(clamp((R() - .2) / .6) * aMax * 255); }
  x.putImageData(img, 0, 0); return o;
}
function wood(c, x, y, w, h, horiz, seed) {
  const R = rng(seed); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = '#6a4a2e'; c.fillRect(x, y, w, h);
  for (let i = 0; i < 70; i++) {
    const t = R(), a = .04 + R() * .1; c.strokeStyle = R() < .5 ? `rgba(40,22,10,${a})` : `rgba(160,118,74,${a})`; c.lineWidth = .6 + R() * 2.2; c.beginPath();
    if (horiz) { const yy = y + t * h; c.moveTo(x, yy); for (let k = 1; k <= 40; k++) c.lineTo(x + w * k / 40, yy + (n1(k * .7 + i, seed) - .5) * 4); }
    else { const xx = x + t * w; c.moveTo(xx, y); for (let k = 1; k <= 40; k++) c.lineTo(xx + (n1(k * .7 + i, seed) - .5) * 4, y + h * k / 40); }
    c.stroke();
  }
  const g = horiz ? c.createLinearGradient(0, y, 0, y + h) : c.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, 'rgba(255,225,180,.16)'); g.addColorStop(.45, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)');
  c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
}
function chalkStick(c, x, y, len, r, col, ang = 0) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.save(); c.filter = 'blur(3px)'; c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(4, r * .9, len / 2, r * .45, 0, 0, 6.29); c.fill(); c.restore();
  const g = c.createLinearGradient(0, -r, 0, r);
  g.addColorStop(0, css(col.map(v => Math.min(255, v + 20)))); g.addColorStop(.45, css(col)); g.addColorStop(1, css(col.map(v => v * .62)));
  c.fillStyle = g; c.beginPath(); c.roundRect(-len / 2, -r, len, 2 * r, r * .5); c.fill(); c.restore();
}
// the whole front wall at 0.5 px/unit (only seen whole in the wide shot); the slate itself at 1 px/unit
function bakeRoom() {
  const [X0, Y0, WW, HH] = WALL, R = .5, o = new OffscreenCanvas(WW * R, HH * R), c = o.getContext('2d');
  c.scale(R, R); c.translate(-X0, -Y0);
  c.fillStyle = '#ece4d4'; c.fillRect(X0, Y0, WW, HH);                                   // warm white paint
  c.drawImage(noiseLayer(240, 200, 3, [200, 188, 166], .12), X0, Y0, WW, HH);
  c.fillStyle = '#3f6b55'; c.fillRect(X0, 2050, WW, HH);                                  // green dado
  c.fillStyle = '#2f5442'; c.fillRect(X0, 2030, WW, 26);
  // clock above the board, right of centre
  const cx = 2250, cy = -330, r = 150;
  c.fillStyle = '#2b2b2b'; c.beginPath(); c.arc(cx, cy, r + 16, 0, 6.29); c.fill();
  c.fillStyle = '#f7f3ea'; c.beginPath(); c.arc(cx, cy, r, 0, 6.29); c.fill();
  c.strokeStyle = '#333'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.lineWidth = i % 3 ? 4 : 9; c.beginPath(); c.moveTo(cx + Math.sin(a) * r * .8, cy - Math.cos(a) * r * .8); c.lineTo(cx + Math.sin(a) * r * .92, cy - Math.cos(a) * r * .92); c.stroke(); }
  const hand = (a, l, w) => { c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(a) * l, cy - Math.cos(a) * l); c.stroke(); };
  hand((2 + 23 / 60) / 12 * 6.283, r * .5, 12); hand(23 / 60 * 6.283, r * .78, 8);        // 2:23, the slot's hour
  // frame around the slate
  const B = BOARD, f = 46;
  c.save(); c.filter = 'blur(18px)'; c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(B.x0 - f + 10, B.y0 - f + 22, B.x1 - B.x0 + 2 * f, B.y1 - B.y0 + 2 * f + 60); c.restore();
  wood(c, B.x0 - f, B.y0 - f, B.x1 - B.x0 + 2 * f, f, true, 11);
  wood(c, B.x0 - f, B.y0, f, B.y1 - B.y0, false, 12); wood(c, B.x1, B.y0, f, B.y1 - B.y0, false, 13);
  wood(c, B.x0 - f, B.y1, B.x1 - B.x0 + 2 * f, 30, true, 14);
  // tray
  wood(c, B.x0 - f - 20, B.y1 + 22, B.x1 - B.x0 + 2 * f + 40, 34, true, 15);
  chalkStick(c, 420, B.y1 + 26, 150, 11, [238, 236, 228], -.03); chalkStick(c, 640, B.y1 + 28, 90, 11, [238, 236, 228], .05);
  chalkStick(c, 2950, B.y1 + 27, 70, 11, [242, 212, 106], .02);
  // the felt duster at the right end of the tray
  c.fillStyle = '#5a4634'; c.beginPath(); c.roundRect(3080, B.y1 - 6, 170, 40, 8); c.fill(); c.fillStyle = '#8b8f8a'; c.fillRect(3086, B.y1 + 26, 158, 12);
  return o;
}
function bakeSlate() {
  const B = BOARD, w = B.x1 - B.x0, h = B.y1 - B.y0, o = new OffscreenCanvas(w, h), c = o.getContext('2d');
  c.fillStyle = '#0f1c15'; c.fillRect(0, 0, w, h);
  c.imageSmoothingQuality = 'high';
  c.drawImage(noiseLayer(Math.ceil(w / 260), Math.ceil(h / 260), 61, [22, 36, 29], .5), 0, 0, w, h);
  c.drawImage(noiseLayer(Math.ceil(w / 60), Math.ceil(h / 60), 62, [10, 18, 14], .28), 0, 0, w, h);
  return o;
}

const { build } = await import('../film.js');
const F = build(W, H);
for (const s of F.S) bake(s, s.o.R || 2);
window.DUR = F.DUR; window.EV = F.EV;
const ROOM = bakeRoom(), SLATE = bakeSlate(), TILE = grainTile();
const PAT = ctx.createPattern(TILE, 'repeat');
const la = new OffscreenCanvas(W, H), lx = la.getContext('2d');
const view = c => ({ ...c, m: [c.s, 0, 0, c.s, W / 2 - c.cx * c.s, H / 2 - c.cy * c.s], toScreen: (x, y) => [W / 2 + (x - c.cx) * c.s, H / 2 + (y - c.cy) * c.s] });

function wipePath(t) {
  const w = F.wipe; if (!w || t <= w.t0) return null;
  const P = w.path, n = Math.max(2, Math.round(P.length * clamp((t - w.t0) / (w.t1 - w.t0))));
  const p = new Path2D(); P.slice(0, n).forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); return p;
}
function front(t, v, x, y, color, w) {                   // a few bright grains at the writing tip (no glow)
  const [sx, sy] = v.toScreen(x, y), col = COLORS[color] || COLORS.white, R = rng(Math.floor(t * 240) * 7 + 3), r = Math.max(4, w * v.s * 1.4);
  for (let i = 0; i < 7; i++) { const a = R() * 6.28, d = Math.pow(R(), .7) * r * 1.2, z = .8 + R() * 1.5; ctx.fillStyle = `rgba(${col.map(c => Math.round(Math.min(1, c * 1.2) * 255)).join(',')},${.4 + R() * .5})`; ctx.fillRect(sx + Math.cos(a) * d - z / 2, sy + Math.sin(a) * d - z / 2, z, z); }
}

function frame(t) {
  const c = F.camAt(t), v = view(c), B = BOARD;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(...v.m); ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(ROOM, WALL[0], WALL[1], WALL[2], WALL[3]);
  ctx.drawImage(SLATE, B.x0, B.y0);
  // wipeable chalk on its own layer, the eraser band cut out of it
  const hp = wipePath(t);
  lx.setTransform(1, 0, 0, 1, 0, 0); lx.clearRect(0, 0, W, H); lx.setTransform(...v.m);
  for (const s of F.S) if (s.layer === 'W' && t > s.t0) drawStroke(lx, s, t);
  if (hp) { lx.globalCompositeOperation = 'destination-out'; lx.filter = `blur(${Math.max(1, 16 * v.s)}px)`; lx.lineCap = 'round'; lx.lineJoin = 'round'; lx.lineWidth = F.wipe.w; lx.strokeStyle = '#000'; lx.stroke(hp); lx.globalCompositeOperation = 'source-over'; lx.filter = 'none'; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(la, 0, 0); ctx.setTransform(...v.m);
  if (hp) { ctx.save(); ctx.filter = `blur(${Math.max(1, 12 * v.s)}px)`; ctx.strokeStyle = 'rgba(160,176,168,.03)'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = F.wipe.w * .9; ctx.stroke(hp); ctx.restore(); }
  for (const s of F.S) if (s.layer !== 'W' && t > s.t0) drawStroke(ctx, s, t);
  if (v.s > .6) {                                            // slate micro grain in close frames
    ctx.save(); ctx.beginPath(); ctx.rect(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0); ctx.clip();
    PAT.setTransform(new DOMMatrix([.25, 0, 0, .25, 0, 0])); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = Math.min(.2, (v.s - .6) * .3);
    ctx.fillStyle = PAT; ctx.fillRect(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0); ctx.restore();
  }
  // light: soft falloff from the windows on the left, a faint warm patch low left
  ctx.save(); ctx.setTransform(...v.m);
  const lg = ctx.createLinearGradient(-1500, 0, 4800, 0); lg.addColorStop(0, 'rgb(255,250,240)'); lg.addColorStop(.5, 'rgb(236,236,232)'); lg.addColorStop(1, 'rgb(200,202,204)');
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = lg; ctx.fillRect(WALL[0], WALL[1], WALL[2], WALL[3]); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const s of F.S) { if (t <= s.t0 || t >= s.t1) continue; const p = s.at(s.prog(t) * s.len); front(t, v, p[0], p[1], s.color, Math.min(s.w, 9)); }
  // vignette
  const vg = ctx.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.38)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}

// overlays: header plate (top), subtitle plate (bottom, above y 1720), follow pill (last part)
const FONT = (w, px) => `${w} ${px}px Jost`;
function plate(x0, y0, w, h, r, a) { ctx.globalAlpha = a; ctx.fillStyle = '#0a0f0c'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fill(); ctx.globalAlpha = 1; }
function overlays(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = FONT(600, 30); ctx.letterSpacing = '3px';
  const hw = ctx.measureText(F.HEADER).width + 56; plate((W - hw) / 2, 58, hw, 58, 29, .72);
  ctx.fillStyle = '#f3efe4'; ctx.fillText(F.HEADER, W / 2, 88); ctx.letterSpacing = '0px';
  if (t >= F.FOLLOW0) {
    const a = clamp((t - F.FOLLOW0) / .25); ctx.globalAlpha = a; ctx.font = FONT(600, 28);
    const txt = 'Follow @onepagebytes', fw = ctx.measureText(txt).width + 44;
    ctx.fillStyle = '#F2D46A'; ctx.beginPath(); ctx.roundRect((W - fw) / 2, 134, fw, 48, 24); ctx.fill();
    ctx.fillStyle = '#1F3A2E'; ctx.fillText(txt, W / 2, 159); ctx.globalAlpha = 1;
  }
  if (Q.has('nosubs')) return;
  const q = F.SUBS.find(q => t >= q.t0 && t < q.t1); if (!q) return;
  const a = Math.min(1, (t - q.t0) / .12, (q.t1 - t) / .12);
  ctx.font = FONT(500, 42); const lines = wrap(q.en, 940);
  const lh = 54, h = lines.length * lh + 34, y1 = 1712, y0 = y1 - h, w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 64;
  plate((W - w) / 2, y0, w, h, 18, .66 * a);
  ctx.globalAlpha = a; ctx.fillStyle = '#f6f2e8'; lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + 17 + lh * (i + .5))); ctx.globalAlpha = 1;
}
function wrap(s, maxw) { const out = []; let cur = ''; for (const w of s.split(' ')) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > maxw && cur) { out.push(cur); cur = w; } else cur = n; } if (cur) out.push(cur); return out; }

window.render = t => { frame(t); overlays(t); };
window.TEXTS = t => [];
window.F = F;
window.render(+(Q.get('t') || 0));
window.READY = true;
