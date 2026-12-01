// One Page · Atomic Habits (James Clear) · EP 03/20 — "Goals vs systems: winners and losers often share the same goal".
// Sketchnote page: January gym full → February half empty (same goal) → title ribbon → GOAL (target) vs SYSTEM
// (yellow stairs = the one thing that matters) → board exams: everyone wants 95%, one student revises at 7 PM daily
// → the catch: a goal has a finish line, a system doesn't → today: under one goal, write one daily step → pull-back
// poster with the loop on the system stairs. Our own words; no quote from the book.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 03/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 58.2;
const CUE = { title: T(7.29), box: T(10.0), exam: T(20.1), catch: T(30.59), arrow: T(37.65), act: T(40.57), tick: T(48.2), pull: T(49.07), follow: T(52.5), end: T(55.0) };

const CAM = [
  [0.0, 205, 470, 2.2], [T(1.6), 215, 472, 2.15],                 // P1 close on the dumbbell
  [T(2.1), 530, 470, 1.65], [T(3.5), 540, 472, 1.62],              //    JAN full → FEB half empty
  [T(3.9), 560, 520, 1.32], [T(6.9), 560, 522, 1.3],               //    the whole hook block
  [T(7.3), 540, 290, 1.55, 'whip'], [T(9.8), 540, 295, 1.57],       // P2 whip up to the title ribbon
  [T(10.3), 540, 845, 1.25], [T(19.6), 540, 850, 1.29],            //    GOAL vs SYSTEM, slow push
  [T(20.1), 540, 1170, 1.3], [T(30.2), 540, 1172, 1.33],           // P3 board exams
  [T(30.7), 540, 1290, 1.4], [T(40.1), 540, 1292, 1.42],           // P4 the finish line vs no finish line
  [T(40.7), 540, 1466, 1.3], [T(48.7), 540, 1468, 1.35],           // P5 the action box
  [T(50.6), 540, 962, 1.0], [DUR, 540, 962, 1.0]];                 // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Every January, the gym fills up.');
sub(1.869, "By February, it's half empty.");
sub(3.68, 'Everyone had the same goal: get fit.');
sub(5.991, 'So where was the difference?');
sub(7.289, 'James Clear, in his book Atomic Habits, says:');
sub(11.036, 'winners and losers often have the same goals.');
sub(14.209, "The difference isn't the goal - it's the system.");
sub(16.506, 'Meaning: the daily method that gets you there.');
sub(20.105, 'Think of board exams.');
sub(21.715, 'The whole class wants 95%.');
sub(23.821, 'But one student, every evening at 7,');
sub(26.204, 'revises one chapter.');
sub(27.928, 'Same goal for all - a different routine.');
sub(30.59, 'And goals have a catch.');
sub(32.43, 'Hit the goal, and the effort often stops too.');
sub(35.633, 'Marathon over, running over.');
sub(37.648, 'A system has no finish line,');
sub(39.189, 'so the progress keeps going.');
sub(40.568, 'So today, do one thing.');
sub(42.377, 'Take one goal, and under it write');
sub(45.001, 'one small daily step.');
sub(46.5, "Not 'lose 10 kg', but");
sub(47.6, 'a 20-minute walk after dinner, every day.');
sub(49.067, 'Goals give direction; systems move you forward daily.');
sub(52.501, 'Comment below:');
sub(53.382, 'are you a goal person, or a system person?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(55.16) + 1.4; });

// ---------- drawings ----------
function dumbbell(cx, cy, t0) {
  const bar = rrect(cx - 70, cy - 7, 140, 14, 5);
  let t = t0;
  FILL(bar, t); t = INK_(bar, { closed: true, w: 3, amp: 0.5 }, t, 0.16);
  for (const sd of [-1, 1]) {
    const big = rrect(cx + sd * 62 - 15, cy - 52, 30, 104, 9), sm = rrect(cx + sd * 92 - 11, cy - 38, 22, 76, 7);
    for (const p of [big, sm]) { FILL(p, t); MRK([p], { col: GRYD, w: 11, ang: 0.9 }, t + 0.12, 0.12); t = INK_(p, { closed: true, w: 3.2, amp: 0.8 }, t, 0.16); }
  }
  dropShadow(bar, 6, 7, t, 0.1, { w: 8 });
  return t;
}
function head(cx, cy, t0, s = 1) {   // a tiny person: round head + shoulders
  const h = ell(cx, cy, 12 * s, 12 * s, 0, TAU, 30), sh = ell(cx, cy + 34 * s, 22 * s, 16 * s, Math.PI, TAU, 30);
  FILL(h, t0);
  const t = INK_(h, { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t0, 0.06);
  return INK_(sh, { w: 2.4, amp: 0.3, passes: 1 }, t, 0.06);
}
function sheet(x, y, w, h, label, t0) {   // a calendar page with two rings
  const p = rrect(x, y, w, h, 10);
  FILL(p, t0); dropShadow(p, 7, 8, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(p, { closed: true, w: 3, amp: 0.8 }, t0, 0.2);
  t = INK_(line(x, y + 40, x + w, y + 40), { w: 2.2, amp: 0.4, passes: 1 }, t, 0.08);
  MRK([rrect(x, y, w, 40, 10)], { col: GRY2, w: 12 }, t, 0.1);
  for (const dx of [0.3, 0.7]) INK_(ell(x + w * dx, y, 6, 10, 0, TAU, 20), { closed: true, w: 2.2, amp: 0.2, passes: 1 }, t, 0.05);
  return TXT(label, x + w / 2, y + 31, 28, { f: 'KB', align: 'center' }, t, 0.25);
}
function target(cx, cy, t0) {
  let t = t0;
  for (const r of [70, 46, 22]) { const c = ell(cx, cy, r, r, 0, TAU, 70); FILL(c, t); t = INK_(c, { closed: true, w: 3, amp: 0.7 }, t, 0.14); }
  MRK([ell(cx, cy, 46, 46, 0, TAU, 60)], { col: GRY, w: 12 }, t, 0.12);
  t = inkArrow([[cx + 110, cy - 70], [cx + 60, cy - 36], [cx + 8, cy - 4]], { w: 3, amp: 0.3, head: 13 }, t, 0.2);
  return t;
}
const STEPS = (() => { const p = [], x0 = 660, y0 = 930, sw = 52, sh = 26; let x = x0, y = y0; p.push([x, y]);
  for (let i = 0; i < 5; i++) { y -= sh; p.push([x, y]); x += sw; p.push([x, y]); } return p; })();
function stairs(t0) {
  MST(STEPS, { col: YEL, w: 18, amp: 0.8 }, t0 + 0.1, 1.0);
  let t = INK_(STEPS, { w: 3.4, amp: 0.6 }, t0, 1.0);
  for (let i = 0; i < 5; i++) { const [x, y] = STEPS[2 + i * 2]; INK_(line(x, y, x, 930), { w: 1.6, amp: 0.3, passes: 1, col: INK2 }, t0 + 0.2 * i, 0.08); }
  t = INK_(line(650, 930, 940, 930), { w: 2.6, amp: 0.5 }, t, 0.15);
  return head(STEPS[STEPS.length - 1][0] - 24, STEPS[STEPS.length - 1][1] - 50, t, 0.8);
}
function clock(cx, cy, t0) {
  const c = ell(cx, cy, 40, 40, 0, TAU, 60);
  FILL(c, t0); let t = INK_(c, { closed: true, w: 3, amp: 0.6 }, t0, 0.18);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; INK_(line(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32, cx + Math.cos(a) * 37, cy + Math.sin(a) * 37), { w: 1.8, amp: 0.1, passes: 1 }, t, 0.02); }
  const a7 = -Math.PI / 2 + 7 / 12 * TAU;
  t = INK_(line(cx, cy, cx + Math.cos(a7) * 20, cy + Math.sin(a7) * 20), { w: 3.6, amp: 0.2 }, t, 0.08);
  t = INK_(line(cx, cy, cx, cy - 30), { w: 2.6, amp: 0.2 }, t, 0.08);
  dropShadow(c, 6, 7, t, 0.1, { w: 8 });
  return t;
}
function book(cx, cy, t0) {   // an open book (blank pages, a few lines)
  const L = [[cx, cy - 30], [cx - 70, cy - 40], [cx - 70, cy + 30], [cx, cy + 40]], R = L.map(([x, y]) => [2 * cx - x, y]);
  let t = t0;
  for (const p of [L, R]) { FILL(p, t); t = INK_(p, { closed: true, w: 3, amp: 0.6 }, t, 0.16); }
  MRK([L], { col: GRY, w: 12, ang: 0.8 }, t, 0.1);
  for (let i = 0; i < 3; i++) { INK_(line(cx - 58, cy - 20 + i * 18, cx - 12, cy - 14 + i * 18), { w: 1.6, amp: 0.2, passes: 1, col: INK2 }, t, 0.05); INK_(line(cx + 12, cy - 14 + i * 18, cx + 58, cy - 20 + i * 18), { w: 1.6, amp: 0.2, passes: 1, col: INK2 }, t + 0.05, 0.05); }
  return t + 0.15;
}
function flag(x, y, t0) {   // a finish-line flag on a pole
  let t = INK_(line(x, y + 50, x, y - 60), { w: 3.4, amp: 0.4 }, t0, 0.14);
  const f = [[x, y - 60], [x + 76, y - 56], [x + 72, y - 14], [x, y - 18]];
  FILL(f, t); t = INK_(f, { closed: true, w: 3, amp: 0.6 }, t, 0.16);
  const cells = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2 === 0) { const a = x + i * 19, b = y - 59 + j * 21; cells.push([[a, b], [a + 19, b], [a + 19, b + 21], [a, b + 21]]); }
  MRK(cells, { col: INKM(0.75), w: 9, edge: false }, t, 0.15);
  return t + 0.15;
}

function buildPage() {
  // P1 hook: dumbbell → JAN full → FEB half empty → same goal → where's the difference?
  dumbbell(205, 470, 0.15);
  TXT('get fit', 205, 560, 30, { f: 'PH', align: 'center', col: INK2 }, T(0.9));
  sheet(330, 380, 190, 190, 'JAN', T(0.5));
  [[370, 445], [425, 445], [480, 445], [370, 505], [425, 505], [480, 505]].forEach(([x, y], i) => head(x, y, T(1.0) + i * 0.12));
  sheet(590, 380, 190, 190, 'FEB', T(1.95));
  [[630, 445], [740, 505]].forEach(([x, y], i) => head(x, y, T(2.4) + i * 0.15));
  TXT('half empty', 685, 610, 28, { f: 'PH', align: 'center', col: INK2 }, T(3.0));
  TXT('same', 905, 450, 40, { f: 'KB', align: 'center' }, T(3.8));
  TXT('goal', 905, 498, 40, { f: 'KB', align: 'center' }, T(4.4));
  TXT("So where's the difference?", 560, 676, 40, { f: 'KB', align: 'center' }, T(6.0), 1.0);

  // P2 title + GOAL vs SYSTEM (the yellow stairs are the one thing that matters)
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(7.3), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(8.4));
  box(110, 730, 860, 300, T(10.0), 0.45);
  TXT('winners & losers: same goals', 540, 786, 38, { f: 'KB', align: 'center' }, T(11.1), 1.6);
  target(290, 880, T(12.9));
  TXT('GOAL', 290, 990, 40, { f: 'KB', align: 'center' }, T(13.3));
  TXT('vs', 540, 900, 36, { f: 'PH', align: 'center', col: INK2 }, T(14.2));
  stairs(T(14.3));
  TXT('SYSTEM', 790, 990, 40, { f: 'KB', align: 'center' }, T(15.0));
  TXT('= the daily method', 790, 1018, 24, { f: 'PH', align: 'center', col: INK2 }, T(16.6));
  TXT('where you want to go', 290, 1018, 24, { f: 'PH', align: 'center', col: INK2 }, T(17.4));

  // P3 board exams: same goal, different routine
  TXT('BOARD EXAMS', 540, 1092, 40, { f: 'KB', align: 'center' }, T(20.15), 0.7);
  [170, 230, 290, 350, 410].forEach((x, i) => head(x, 1150, T(20.9) + i * 0.12));
  TXT('everyone wants 95%', 290, 1226, 28, { f: 'PH', align: 'center', col: INK2 }, T(21.8));
  INK_(line(510, 1120, 510, 1230), { w: 2, amp: 0.6, col: INK2, dash: [10, 8] }, T(23.6), 0.2);
  head(580, 1150, T(23.85));
  clock(680, 1160, T(24.6));
  book(850, 1165, T(26.25));
  TXT('7 PM · 1 chapter daily', 765, 1240, 28, { f: 'PH', align: 'center' }, T(26.8));
  TXT('same goal, different routine', 540, 1282, 30, { f: 'KB', align: 'center' }, T(28.0), 1.0);
  swash(640, 752, 1292, T(29.5), 0.3);

  // P4 the catch: a goal has a finish line, a system doesn't
  flag(170, 1362, T(30.65));
  TXT('goal hit → stop', 340, 1360, 30, { f: 'PH', align: 'center' }, T(32.5), 0.8);
  fatArrow(560, 1354, 960, T(37.65), { d: 0.35, h: 22, hh: 26, hl: 30 });
  TXT('system: no finish line', 790, 1320, 26, { f: 'PH', align: 'center', col: INK2 }, T(37.9));

  // P5 today's one thing
  box(150, 1388, 780, 160, T(40.6), 0.45);
  const cb = rrect(190, 1412, 52, 52, 8);
  FILL(cb, T(42.4)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(42.4), 0.2);
  TXT('TODAY: under 1 goal,', 266, 1452, 40, { f: 'KB' }, T(42.45), 1.0);
  TXT('write 1 daily step: 20-min walk', 266, 1496, 30, { f: 'PH' }, T(45.05), 1.4);
  MST([[197, 1435], [215, 1459], [253, 1401]], { col: YEL, w: 16, amp: 0.8 }, T(48.2), 0.3);
  INK_([[197, 1435], [215, 1459], [253, 1401]], { w: 4, amp: 0.6 }, T(48.25), 0.25);
  sparks(225, 1437, 44, 60, [-2.6, -2.0, -1.4], T(48.55));

  // P6 the closing loop on the system + the question
  loop(790, 868, 165, 78, T(49.5), 0.9);
  sparks(930, 790, 40, 62, [-1.9, -1.3, -0.7], T(50.4));
  TXT('Comment: goal or system?', 266, 1536, 30, { f: 'PH', col: INK2 }, T(52.6), 1.2);
}
