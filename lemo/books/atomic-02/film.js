// One Page · Atomic Habits (James Clear) · EP 02/20 — "Results come late: the plateau of latent potential".
// Sketchnote page: guitar hook (14 days, still off-key) → title ribbon → results chart (yellow = what really happens)
// → pressure-cooker whistle → the straight line we expect + the valley of disappointment → today: count days, not
// results → pull-back poster with the loop on the breakthrough. Our own words; no quote from the book.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 02/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 57.8;
const CUE = { title: T(8.48), chart: T(11.4), cooker: T(18.25), whistle: T(22.36), valley: T(27.79), act: T(40.19), tick: T(46.6), pull: T(47.9), follow: T(50.67), end: T(54.6) };

const CAM = [
  [0.0, 225, 480, 2.3], [T(1.9), 240, 485, 2.2],                  // P1 close on the guitar
  [T(3.0), 470, 480, 1.8], [T(4.3), 480, 482, 1.78],               //    pan to the off-key note
  [T(4.9), 530, 480, 1.4], [T(8.1), 530, 482, 1.37],               //    the whole hook block
  [T(8.5), 540, 235, 1.55, 'whip'], [T(11.0), 540, 240, 1.6],      // P2 whip up to the title ribbon
  [T(11.5), 540, 870, 1.24], [T(17.9), 540, 875, 1.27],            //    the chart, slow push while the curve grows
  [T(18.4), 485, 1250, 1.2], [T(27.3), 485, 1252, 1.23],          // P3 pan down to the cooker
  [T(28.2), 540, 870, 1.24], [T(39.8), 540, 875, 1.28],            // P4 back up to the chart: the valley
  [T(40.5), 540, 1448, 1.3], [T(47.4), 540, 1450, 1.36],           // P5 the action box
  [T(49.6), 540, 962, 1.0], [DUR, 540, 962, 1.0]];                 // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'You practise guitar every day.');
sub(1.978, 'Two weeks later,');
sub(3.149, 'the song still sounds off-key.');
sub(4.5, "So you think: I can't do this.");
sub(6.586, 'But did nothing really happen?');
sub(8.48, 'James Clear, in his book Atomic Habits,');
sub(11.395, 'calls this the plateau of latent potential.');
sub(14.617, 'The effort keeps piling up inside,');
sub(16.458, 'but the result shows up later.');
sub(18.251, 'Think of a pressure cooker.');
sub(19.849, '10 minutes on the gas, nothing seems to happen.');
sub(22.356, 'Then suddenly, the whistle blows.');
sub(24.419, "Not the last second's magic - all 10 minutes'.");
sub(27.785, 'The problem:');
sub(28.934, 'we picture progress as a straight line.');
sub(31.425, 'In reality, early results come in lower than we expect.');
sub(34.876, 'Clear calls this gap the valley of disappointment.');
sub(37.793, "And that's where most people quit.");
sub(40.193, 'So today, do one thing.');
sub(42.241, 'The habit you were about to quit:');
sub(43.919, 'measure it in days, not results.');
sub(46.047, 'Tick today on your calendar.');
sub(47.895, "Effort isn't wasted,");
sub(49.402, "it's just piling up.");
sub(50.672, 'Comment below:');
sub(51.591, 'which habit did you quit on the plateau?');
sub(53.775, 'Gym, or guitar?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(55.22) + 1.2; });

// ---------- drawings ----------
const rot = (pts, cx, cy, a) => { const c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]); };
function guitar(cx, cy, t0) {
  const A = 0.62;   // tilted, neck up to the right
  const lower = rot(ell(cx, cy + 34, 66, 60, 0, TAU, 80), cx, cy, A), upper = rot(ell(cx, cy - 44, 50, 46, 0, TAU, 70), cx, cy, A);
  const neck = rot(rrect(cx - 13, cy - 210, 26, 130, 4), cx, cy, A), head = rot(rrect(cx - 19, cy - 258, 38, 52, 9), cx, cy, A);
  let t = t0;
  for (const p of [neck, head]) { FILL(p, t); MRK([p], { col: GRY2, w: 10 }, t + 0.15, 0.12); t = INK_(p, { closed: true, w: 3, amp: 0.7 }, t, 0.18); }
  for (const p of [upper, lower]) { FILL(p, t); t = INK_(p, { closed: true, w: 3.4, amp: 1.0 }, t, 0.25); }
  MRK([lower, upper], { col: GRY, w: 12, ang: 0.8 }, t, 0.2);
  t = INK_(rot(ell(cx, cy - 4, 20, 20, 0, TAU, 40), cx, cy, A), { closed: true, w: 3, amp: 0.4 }, t, 0.14);
  const br = rot(rrect(cx - 26, cy + 52, 52, 12, 3), cx, cy, A);
  t = INK_(br, { closed: true, w: 2.6, amp: 0.4, passes: 1 }, t, 0.1);
  for (const dx of [-6, 0, 6]) t = INK_(rot(line(cx + dx, cy - 248, cx + dx, cy + 56), cx, cy, A), { w: 1.4, amp: 0.2, passes: 1, col: INK2 }, t, 0.06);
  dropShadow(lower, 7, 8, t, 0.12, { w: 9 });
  return t + 0.1;
}
function wobblyNote(cx, cy, t0) {   // an off-key note: head + stem + flag, and a wobbling sound line
  const hd = ell(cx, cy, 15, 11, 0, TAU, 30, -0.4);
  MRK([hd], { col: INKM(0.85), w: 9 }, t0 + 0.12, 0.1);
  let t = INK_(hd, { closed: true, w: 2.6, amp: 0.3 }, t0, 0.12);
  t = INK_([[cx + 13, cy - 4], [cx + 13, cy - 64]], { w: 3, amp: 0.3 }, t, 0.1);
  t = INK_(bez([cx + 13, cy - 64], [cx + 30, cy - 56], [cx + 38, cy - 44], [cx + 30, cy - 28]), { w: 3, amp: 0.3 }, t, 0.1);
  const w = []; for (let i = 0; i <= 50; i++) { const x = cx - 80 + i * 3.2; w.push([x, cy + 34 + Math.sin(i * 0.9) * (6 + (i % 7))]); }
  return INK_(w, { w: 2.4, amp: 0.4, col: INK2 }, t, 0.35);
}
function cooker(cx, cy, t0) {
  const body = rrect(cx - 88, cy - 40, 176, 104, 22), lid = ell(cx, cy - 42, 92, 16, 0, TAU, 60);
  const handle = rrect(cx + 86, cy - 54, 120, 22, 10), weight = rrect(cx - 13, cy - 86, 26, 34, 6), cap = ell(cx, cy - 90, 10, 7, 0, TAU, 24);
  let t = t0;
  FILL(handle, t); MRK([handle], { col: GRYD, w: 10 }, t + 0.14, 0.12); t = INK_(handle, { closed: true, w: 3, amp: 0.7 }, t, 0.18);
  FILL(body, t); MRK([body], { col: GRY2, w: 12, ang: 0.9 }, t + 0.25, 0.15); t = INK_(body, { closed: true, w: 3.4, amp: 1.0 }, t, 0.3);
  FILL(lid, t); t = INK_(lid, { closed: true, w: 3, amp: 0.8 }, t, 0.2);
  FILL(weight, t); MRK([weight], { col: GRYD, w: 9 }, t + 0.1, 0.1); t = INK_(weight, { closed: true, w: 3, amp: 0.5 }, t, 0.14);
  t = INK_(cap, { closed: true, w: 2.6, amp: 0.3 }, t, 0.08);
  t = INK_(line(cx - 60, cy + 8, cx + 60, cy + 8), { w: 1.8, amp: 0.4, passes: 1, col: INK2 }, t, 0.08);
  // gas flame under it (pen only)
  for (const dx of [-50, -18, 14, 46]) t = INK_(bez([cx + dx - 8, cy + 92], [cx + dx - 10, cy + 80], [cx + dx + 2, cy + 74], [cx + dx + 4, cy + 66]).concat(bez([cx + dx + 4, cy + 66], [cx + dx + 8, cy + 76], [cx + dx + 12, cy + 82], [cx + dx + 8, cy + 92])), { w: 2.2, amp: 0.4, passes: 1 }, t, 0.06);
  dropShadow(body, 7, 8, t, 0.12, { w: 9 });
  return t;
}
function steam(cx, cy, t0) {   // the whistle: three curly puffs
  let t = t0;
  [[-34, -0.4], [0, 0], [34, 0.4]].forEach(([dx, k]) => {
    const p = []; for (let i = 0; i <= 30; i++) { const u = i / 30; p.push([cx + dx * u * 1.6 + Math.sin(u * 9) * 7, cy - u * 48]); }
    t = INK_(p, { w: 2.6, amp: 0.5 }, t, 0.12);
  });
  return sparks(cx, cy - 20, 40, 56, [-2.4, -1.57, -0.74], t);
}

// chart geometry: origin (200, 1050), u in [0,1] across 640 px. expected = straight line, actual = flat then steep.
const OX = 200, OY = 1050, XW = 640, B0 = OY - 30;
const expY = u => B0 - 230 * u, actY = u => B0 - 320 * Math.pow(u, 2.6);
const curve = (f, u0 = 0, u1 = 1) => { const p = []; for (let i = 0; i <= 60; i++) { const u = u0 + (u1 - u0) * i / 60; p.push([OX + u * XW, f(u)]); } return p; };
const UX = Math.pow(230 / 320, 1 / 1.6), CX = OX + UX * XW, CY = expY(UX);   // the crossing: where results finally show

function buildPage() {
  // P1 hook: guitar every day → 2 weeks → still off-key → "nothing happened?"
  guitar(215, 480, 0.15);
  TXT('practice', 215, 606, 28, { f: 'PH', align: 'center', col: INK2 }, T(0.9));
  TXT('every day', 215, 636, 28, { f: 'PH', align: 'center', col: INK2 }, T(1.3));
  inkArrow([[330, 470], [380, 452], [420, 466]], { w: 3, amp: 0.9 }, T(2.0), 0.3);
  TXT('14 days', 375, 430, 26, { f: 'PH', align: 'center', col: INK2 }, T(2.2));
  wobblyNote(505, 470, T(3.15));
  TXT('still off-key', 505, 548, 30, { f: 'KB', align: 'center' }, T(3.6));
  TXT('"I can\'t do this"', 505, 588, 26, { f: 'PH', align: 'center', col: INK2 }, T(4.6));
  TXT('Nothing', 810, 470, 46, { f: 'KB', align: 'center' }, T(6.65));
  TXT('happened?', 810, 524, 46, { f: 'KB', align: 'center' }, T(7.75));

  // P2 title + the results chart: the yellow curve = what really happens
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.5), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(9.6));
  box(120, 660, 840, 450, T(10.8), 0.45);
  INK_([[OX, OY], [OX + XW + 40, OY]], { w: 3, amp: 0.7 }, T(11.4), 0.3);
  arrowHead(OX + XW + 40, OY, 0, 12, {}, T(11.7));
  INK_([[OX, OY], [OX, 718]], { w: 3, amp: 0.6 }, T(11.5), 0.25);
  arrowHead(OX, 718, -Math.PI / 2, 12, {}, T(11.75));
  TXT('results', OX + 4, 706, 24, { f: 'PH', align: 'center', col: INK2 }, T(11.8));
  TXT('time', OX + XW + 20, OY + 36, 24, { f: 'PH', align: 'center', col: INK2 }, T(11.9));
  TXT('plateau of latent potential', 560, 722, 34, { f: 'KB', align: 'center' }, T(12.4), 1.6);
  const act = curve(actY);
  MST(act, { col: YEL, w: 18, amp: 1 }, T(14.7), 3.0);
  INK_(act, { w: 3.4, amp: 0.8 }, T(14.6), 3.0);
  TXT('effort piling up', 380, 1088, 24, { f: 'PH', align: 'center', col: INK2 }, T(15.0));
  TXT('what happens', 672, 768, 26, { f: 'PH', align: 'center' }, T(17.3));

  // P3 the pressure cooker
  cooker(220, 1262, T(18.3));
  TXT('10 min on the gas', 490, 1180, 28, { f: 'PH', align: 'center', col: INK2 }, T(19.9));
  TXT('...nothing?', 500, 1318, 28, { f: 'PH', align: 'center', col: INK2 }, T(21.2));
  fatArrow(445, 1252, 570, T(22.4));
  steam(220, 1172, T(22.6));
  TXT('WHISTLE!', 740, 1272, 62, { f: 'KB', align: 'center' }, T(23.3), 0.7);
  TXT('= all 10 minutes', 740, 1330, 30, { f: 'PH', align: 'center' }, T(25.4));
  swash(650, 830, 1340, T(26.4), 0.3);

  // P4 the straight line we expect + the valley of disappointment
  INK_([[OX, B0], [OX + XW, expY(1)]], { w: 3, amp: 0.6, col: INK2, dash: [14, 9] }, T(29.0), 1.6);
  TXT('what we expect', 560, 848, 26, { f: 'PH', align: 'center', col: INK2 }, T(30.0));
  const valley = curve(expY, 0.02, UX).concat(curve(actY, 0.02, UX).reverse());
  MRK([valley], { col: GRY2, w: 12, ang: 0.7 }, T(34.9), 0.8);
  TXT('valley of', 300, 800, 30, { f: 'KB', align: 'center' }, T(35.0));
  TXT('disappointment', 300, 838, 30, { f: 'KB', align: 'center' }, T(36.1));
  inkArrow([[330, 856], [375, 900], [420, 950]], { w: 2.6, amp: 0.5, head: 11 }, T(36.9), 0.2);
  const qx = OX + 0.52 * XW, qy = actY(0.52);
  INK_([[qx - 11, qy - 11], [qx + 11, qy + 11]], { w: 3.4, amp: 0.4 }, T(37.9), 0.1);
  INK_([[qx + 11, qy - 11], [qx - 11, qy + 11]], { w: 3.4, amp: 0.4 }, T(38.0), 0.1);
  TXT('most people quit here', qx + 20, 1012, 24, { f: 'PH', align: 'center', col: INK2 }, T(38.1));

  // P5 today's one thing
  box(150, 1395, 780, 150, T(40.25), 0.45);
  const cb = rrect(200, 1420, 52, 52, 8);
  FILL(cb, T(42.3)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(42.3), 0.2);
  TXT('TODAY: count days,', 280, 1462, 42, { f: 'KB' }, T(42.5), 1.0);
  TXT('not results', 650, 1462, 42, { f: 'KB' }, T(44.4), 0.6);
  MST([[207, 1443], [225, 1467], [263, 1409]], { col: YEL, w: 16, amp: 0.8 }, T(46.6), 0.3);
  INK_([[207, 1443], [225, 1467], [263, 1409]], { w: 4, amp: 0.6 }, T(46.65), 0.25);
  sparks(235, 1445, 44, 60, [-2.6, -2.0, -1.4], T(46.95));

  // P6 the closing loop on the breakthrough + the question
  loop(CX, CY, 46, 40, T(48.4), 0.9);
  sparks(CX, CY, 52, 74, [-2.2, -1.6, -1.0], T(49.3));
  TXT('Comment: gym or guitar?', 280, 1520, 32, { f: 'PH', col: INK2 }, T(50.8), 1.2);
}
