// Debug Diaries #039 — the board: one zoom.us lookup drawn as a PCB (portrait, world units ≈ px at z=1).
// YOUR LAPTOP (bottom) → RESOLVER (the DNS "phone book") → .US REGISTRY (run by GoDaddy Registry) → ZOOM SERVERS (top),
// plus the registrar MARKMONITOR (left of the registry) and the STATUS PAGE pad (top right, same domain).
// Traces: q1 laptop→resolver and q2 resolver→registry (DNS questions, cyan), zr registry→Zoom (the delegation the
// registry hands out), st branch to the status page, mm registrar→registry (instructions), conn laptop→Zoom (the call, amber).
import { measure } from './geo.js';
import { chip } from './parts.js';
import { mulberry } from '/core/lib.js';

export const BOARD = { x0: -900, y0: -700, x1: 1900, y1: 2600, r: 30, inset: 4 };
export const CLR = 6, VIA_R = 4, FENCE_R = 3.4;

function ic(c, w, h, n, o = {}) {
  const [x, y] = c, pads = [], silk = [], pw = 26, ph = 12, pitch = (h - 40) / (n - 1);
  for (let i = 0; i < n; i++) {
    const yy = y - h / 2 + 20 + i * pitch;
    pads.push({ x: x - w / 2 - pw / 2 - 6, y: yy, w: pw, h: ph, shape: 'rect', r: 3 }, { x: x + w / 2 + pw / 2 + 6, y: yy, w: pw, h: ph, shape: 'rect', r: 3 });
  }
  const sw = o.sw ?? 3;
  silk.push({ pts: [[x - w / 2, y - h / 2], [x - 14, y - h / 2]], w: sw }, { pts: [[x + 14, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2, y - h / 2]], w: sw });
  silk.push({ circle: [x - w / 2 + 22, y - h / 2 + 22, 7], w: sw });
  const keep = [{ rect: [x - w / 2 - 40, y - h / 2 - 12, x + w / 2 + 40, y + h / 2 + 12] }];
  pads.push({ x, y, w: w * 0.42, h: h * 0.42, shape: 'rect', r: 6, id: o.id });
  return { pads, silk, keep, c: [x, y], top: [x, y - h / 2 - 12], bot: [x, y + h / 2 + 12], left: [x - w / 2 - 40, y], right: [x + w / 2 + 40, y] };
}

export const ZOOM = ic([400, 380], 300, 200, 6, { id: 'zoom' });
export const MM = ic([330, 820], 160, 120, 3, { id: 'mm' });
export const REG = ic([700, 820], 280, 200, 6, { id: 'reg' });
export const RES = ic([700, 1260], 220, 140, 4, { id: 'res' });
export const LAP = ic([500, 1650], 190, 100, 3, { id: 'lap' });
export const STATUSP = { c: [860, 410] };

const tr = (id, pts, w, net) => ({ id, pts, w, net, m: measure(pts) });
export const TRACES = [
  tr('q1', [[500, 1588], [500, 1460], [700, 1460], [700, 1342]], 10, 'sig'),
  tr('q2', [[700, 1178], [700, 932]], 10, 'sig'),
  tr('zr', [[700, 708], [700, 470], [610, 380], [590, 380]], 10, 'sig'),
  tr('st', [[700, 560], [860, 560], [860, 446]], 6, 'sig'),
  tr('mm', [[450, 820], [520, 820]], 6, 'sig'),
  tr('conn', [[365, 1650], [200, 1650], [120, 1570], [120, 460], [200, 380], [210, 380]], 14, 'cur'),
  tr('gnd1', [[-900, 1840], [1900, 1840]], 6, 'idle'),
  tr('gnd2', [[-900, 1880], [1900, 1880]], 6, 'idle'),
];
export const byId = id => TRACES.find(t => t.id === id);

export const PADS = [], SILK = [], KEEP = [], VIAS = [], DESIG = [];
for (const P of [ZOOM, MM, REG, RES, LAP]) { PADS.push(...P.pads); SILK.push(...P.silk); KEEP.push(...P.keep); }
PADS.push({ x: 860, y: 410, r: 26, shape: 'round', hole: 8 }); SILK.push({ circle: [860, 410, 40], w: 3 });
for (const [x, y] of [[90, 1000], [900, 1100], [880, 1500], [300, 1300], [930, 700], [140, 250], [250, 1450]]) {
  const c = chip([x, y], 26, 12, 16, { sw: 2 }); PADS.push(...c.pads); SILK.push(...c.silk); KEEP.push(...c.keep);
}
export function stitch() { const out = []; const r = mulberry(39); for (let i = 0; i < 420; i++) out.push([-900 + r() * 2800, -700 + r() * 3300]); return out.filter(([x, y]) => !(x > 60 && x < 960 && y > 40 && y < 1960)); }

const L = (id, text, x, y, cap, sw, align = 'center') => ({ id, text, x, y, cap, sw, align });
export const LABELS = [
  // hook (macro on the laptop)
  L('lap', 'YOUR LAPTOP', 500, 1730, 22, 2.8),
  L('live', 'IN A MEETING', 500, 1770, 28, 3.4),
  L('nf', 'SITE NOT FOUND', 500, 1770, 30, 3.8),
  L('hq', 'zoom.us ?', 330, 1320, 44, 5),
  // impact (Zoom servers)
  L('date', 'APR 16 2025', 480, 70, 40, 4.4),
  L('dur', '~2 HOURS', 480, 135, 36, 4.2),
  L('world', 'WORLDWIDE', 480, 196, 24, 3),
  L('zlab', 'ZOOM SERVERS', 400, 520, 24, 3),
  L('zlab2', 'ZOOM SERVERS', 400, 520, 24, 3),
  L('zlab3', 'ZOOM SERVERS', 400, 520, 24, 3),
  L('ok', 'SERVERS OK', 400, 570, 30, 3.6),
  // follow one lookup
  L('typed', 'zoom.us', 360, 1515, 30, 3.6),
  L('dns', 'DNS = PHONE BOOK', 700, 1390, 22, 2.8),
  L('reg', '.US REGISTRY', 680, 1000, 26, 3.2, 'right'),
  L('who', 'WHO HAS zoom.us ?', 680, 1045, 18, 2.4, 'right'),
  L('conn', 'CONNECTED', 400, 620, 26, 3.2),
  // the break + wrong guesses
  L('nx', 'NXDOMAIN', 700, 990, 40, 4.6),
  L('nx2', 'NO SUCH DOMAIN', 700, 1048, 20, 2.6),
  L('g1', 'DDOS ?', 400, 570, 30, 3.6),
  L('g2', 'HACK ?', 400, 620, 30, 3.6),
  L('g3', 'CRASH ?', 400, 670, 30, 3.6),
  L('ng', 'NONE OF THEM', 400, 722, 20, 2.6),
  // root cause, twist, fix
  L('gd', 'GODADDY REGISTRY', 700, 990, 24, 3),
  L('hold', 'SERVER HOLD', 700, 1032, 36, 4.4),
  L('mm', 'MARKMONITOR', 330, 905, 18, 2.4),
  L('mm2', 'REGISTRAR', 330, 932, 16, 2.2),
  L('err', 'COMMUNICATION ERROR', 330, 700, 18, 2.4),
  L('stp', 'STATUS PAGE', 860, 322, 20, 2.6),
  L('same', 'SAME DOMAIN', 860, 470, 18, 2.4),
  L('rm', 'HOLD REMOVED', 700, 1032, 36, 4.4),
  L('flush', 'FLUSH DNS CACHE', 700, 1390, 22, 2.8),
  // lesson
  L('l1', 'SERVERS 100% OK', 500, 60, 38, 4.4),
  L('l2', 'NOT IN PHONE BOOK', 500, 124, 34, 4),
  L('l3', '= DOWN', 500, 182, 34, 4),
  L('own', 'OWN DOMAIN', 860, 470, 18, 2.4),
  L('follow', 'FOLLOW DEBUG DIARIES', 500, 124, 30, 3.6),
];
export const CHILD = null;
