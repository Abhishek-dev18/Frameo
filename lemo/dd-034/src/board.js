// Debug Diaries #034 — the board: GitHub's MySQL topology, Oct 2018, drawn as one PCB (portrait, world units ≈ px at z=1).
// WEST data centre (top left), ORCHESTRATOR (middle), EAST data centre (lower right), EAST network HUB and the USERS edge
// connector (bottom). Traces: users→hub, the optical LINK hub→EAST (the one that breaks), REPL EAST→WEST (replication),
// orchestrator heartbeats to both sites, and the long CROSS-COUNTRY route hub→WEST used after the failover.
import { measure } from './geo.js';
import { chip } from './parts.js';
import { mulberry } from '/core/lib.js';

export const BOARD = { x0: -900, y0: -700, x1: 1900, y1: 2600, r: 30, inset: 4 };
export const CLR = 6, VIA_R = 4, FENCE_R = 3.4;

// integrated-circuit footprint: body outline in silk, pin-1 notch, pads along the left and right edges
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
  // the die: a gold square in the middle (exposed thermal pad)
  pads.push({ x, y, w: w * 0.42, h: h * 0.42, shape: 'rect', r: 6, id: o.id });
  return { pads, silk, keep, c: [x, y], top: [x, y - h / 2 - 12], bot: [x, y + h / 2 + 12], left: [x - w / 2 - 40, y], right: [x + w / 2 + 40, y] };
}

export const WEST = ic([300, 660], 300, 220, 6, { id: 'west' });
export const ORCH = ic([720, 930], 200, 120, 3, { id: 'orch' });
export const EAST = ic([700, 1290], 300, 220, 6, { id: 'east' });
export const HUB = ic([700, 1640], 190, 100, 3, { id: 'hub' });

const tr = (id, pts, w, net) => ({ id, pts, w, net, m: measure(pts) });
export const TRACES = [
  tr('users', [[700, 1900], [700, 1690]], 14, 'cur'),
  tr('link', [[700, 1590], [700, 1400]], 14, 'cur'),
  tr('repl', [[550, 1290], [440, 1290], [300, 1150], [300, 770]], 12, 'cur'),
  tr('hbE', [[720, 990], [720, 1180]], 5, 'sig'),
  tr('hbW', [[620, 930], [520, 930], [520, 700], [490, 700]], 5, 'sig'),
  tr('xc', [[605, 1640], [150, 1640], [60, 1550], [60, 720], [110, 670]], 12, 'cur'),
  // idle buses (real routes on any board: power and ground along the edge)
  tr('gnd1', [[-900, 1820], [1900, 1820]], 6, 'idle'),
  tr('gnd2', [[-900, 1860], [1900, 1860]], 6, 'idle'),
];
export const byId = id => TRACES.find(t => t.id === id);

export const PADS = [], SILK = [], KEEP = [], VIAS = [], DESIG = [];
for (const P of [WEST, ORCH, EAST, HUB]) { PADS.push(...P.pads); SILK.push(...P.silk); KEEP.push(...P.keep); }
// status panel: three LED pads with silk rings
export const STATUS = [{ id: 'hooks', x: 230, y: 200, t: 'WEBHOOKS' }, { id: 'pages', x: 500, y: 200, t: 'PAGES' }, { id: 'data', x: 770, y: 200, t: 'DATA' }];
for (const s of STATUS) { PADS.push({ x: s.x, y: s.y, r: 26, shape: 'round', hole: 8 }); SILK.push({ circle: [s.x, s.y, 40], w: 3 }); }
SILK.push({ pts: [[110, 120], [890, 120], [890, 300], [110, 300], [110, 120]], w: 2.4 });
// edge connector fingers (USERS)
for (let i = -4; i <= 4; i++) PADS.push({ x: 700 + i * 34, y: 1930, w: 20, h: 70, shape: 'rect', r: 4 });
// decoupling chips around the ICs (texture that real boards have)
const rnd = mulberry(34);
for (const [x, y] of [[90, 470], [880, 1130], [880, 1450], [480, 1480], [950, 860], [940, 640], [450, 1100]]) {
  const c = chip([x, y], 26, 12, 16, { sw: 2 }); PADS.push(...c.pads); SILK.push(...c.silk); KEEP.push(...c.keep);
}
export function stitch() { const out = []; const r = mulberry(7); for (let i = 0; i < 420; i++) out.push([-900 + r() * 2800, -700 + r() * 3300]); return out.filter(([x, y]) => !(x > 60 && x < 940 && y > 100 && y < 1960)); }
void rnd;

const L = (id, text, x, y, cap, sw, align = 'center', extra = {}) => ({ id, text, x, y, cap, sw, align, ...extra });
export const LABELS = [
  // hook
  L('h43', '43 SEC', 675, 1436, 40, 4.4, 'right'),
  L('hday', '= 1 DAY ?', 675, 1500, 30, 3.6, 'right'),
  // impact / status
  L('date', 'OCT 21 2018', 500, 340, 34, 3.6),
  L('utc', '22:52 UTC', 500, 400, 26, 3),
  ...STATUS.map(s => L('s_' + s.id, s.t, s.x, 258, 18, 2.4)),
  L('deg', '24H 11M DEGRADED', 500, 470, 34, 4),
  // system
  L('east', 'EAST COAST', 680, 1418, 20, 2.4, 'right'),
  L('pri', 'PRIMARY', 680, 1452, 22, 2.8, 'right'),
  L('west', 'WEST COAST', 300, 520, 22, 2.6),
  L('rep', 'REPLICAS', 300, 790, 24, 3),
  L('orch', 'ORCHESTRATOR', 720, 1010, 18, 2.4),
  L('writes', 'WRITES', 740, 1780, 22, 2.6, 'left'),
  L('replL', 'REPLICATION', 268, 1000, 18, 2.4, 'right'),
  // investigation
  L('maint', 'OPTICAL LINK SWAP', 722, 1510, 17, 2.3, 'left'),
  L('cut', 'CUT', 722, 1436, 40, 4.4, 'left'),
  L('newpri', 'NEW PRIMARY', 300, 790, 24, 3),
  L('xc', 'CROSS-COUNTRY', 100, 1200, 18, 2.4, 'left', {}),
  L('stuck', 'NOT REPLICATED', 560, 1235, 18, 2.4, 'right'),
  // root cause / fix
  L('neq', 'EAST ≠ WEST', 500, 340, 44, 5),
  L('integ', 'DATA INTEGRITY', 500, 420, 34, 4),
  L('speed', '> SPEED', 500, 480, 34, 4),
  L('restore', 'RESTORE FROM BACKUP', 300, 850, 18, 2.4),
  L('recon', 'RECONCILE WRITES', 268, 1060, 18, 2.4, 'right'),
  // lesson
  L('gate', 'NO CROSS-REGION', 552, 760, 18, 2.4, 'left'),
  L('gate2', 'PROMOTION', 552, 788, 18, 2.4, 'left'),
  L('e43', '43 SEC', 500, 336, 44, 5),
  L('e24', '= 24H 11M', 500, 400, 30, 3.6),
  L('follow', 'FOLLOW DEBUG DIARIES', 500, 456, 22, 2.8),
];
export const CHILD = null;
