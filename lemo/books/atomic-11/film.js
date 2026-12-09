// One Page · Atomic Habits (James Clear) · EP 11/20 — "Make it attractive: temptation bundling".
// Sketchnote page: the gym feels boring, the web series pulls "1 more episode" → "what if they were tied together?" →
// title ribbon → Law 2, make it attractive: TEMPTATION BUNDLING (yellow = the one thing that matters): NEED TO + WANT TO,
// the treat only while the task runs → our examples in a TASK / TREAT table: podcast only on the walk, web series only
// on the treadmill, the long call with mom only while washing dishes; the student in the book who wired his bike to his
// laptop (Netflix plays only while he pedals) → why: Katy Milkman's gym study (audiobooks kept only at the gym, ~51% more
// visits than the control group) → the catch: a break came, the routine broke, the effect faded; the bundle works only
// while the rule holds → today: 1 boring task + 1 treat, written down → pull-back poster, loop on the bundle. No quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 11/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 70.6;
const CUE = { title: T(8.974), box: T(13.431), exam: T(25.131), link: T(46.179), catch: T(47.934), act: T(54.018), tick: T(59.556), pull: T(61.062), follow: T(62.3), end: T(63.151) };

const CAM = [
  [0.0, 300, 470, 2.0], [T(1.4), 305, 474, 2.0],                     // P1 the gym: boring
  [T(1.546), 770, 470, 2.0], [T(4.7), 772, 472, 2.0],                //    the series: 1 more episode
  [T(4.902), 540, 600, 1.3], [T(8.8), 540, 604, 1.32],               //    tie them together?
  [T(8.974), 540, 285, 1.55, 'whip'], [T(13.2), 540, 290, 1.57],     // P2 whip up to the title ribbon
  [T(13.431), 540, 935, 1.15], [T(24.9), 540, 940, 1.17],            //    the bundle
  [T(25.131), 540, 1225, 1.2], [T(38.5), 540, 1230, 1.22],           // P3 the TASK / TREAT table + the bike hack
  [T(38.711), 540, 1440, 1.2], [T(53.8), 540, 1445, 1.22],           // P4 the study + the catch
  [T(54.018), 540, 1555, 1.25], [T(60.9), 540, 1557, 1.27],          // P5 the action box
  [T(61.062), 540, 1050, 0.88], [DUR, 540, 1050, 0.88]];             // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Going to the gym feels boring.');
sub(1.546, 'And a web series?');
sub(2.598, '"Just one more episode,');
sub(3.915, 'one more episode."');
sub(4.902, 'What if the boring task and the thing you love');
sub(6.9, 'were tied together?');
sub(8.974, 'James Clear, in his book Atomic Habits,');
sub(11.752, 'gives the second law of habits:');
sub(13.431, 'make it attractive.');
sub(14.934, 'One way to do it:');
sub(15.94, 'temptation bundling.');
sub(17.175, 'Tie what you need to do');
sub(18.75, 'to what you want to do.');
sub(20.314, 'The thing you love -');
sub(21.518, 'only while');
sub(22.597, 'the needed task is running.');
sub(25.131, 'Like: your favourite podcast,');
sub(27.004, 'only on a walk.');
sub(28.105, 'A web series,');
sub(28.87, 'only on the treadmill.');
sub(30.008, 'And a long call with mom?');
sub(31.412, 'Only while washing the dishes.');
sub(32.965, 'In the book, a student wired his bike to his laptop.');
sub(36.088, 'Netflix played only');
sub(37.543, 'while he pedalled.');
sub(38.711, "It's not just a trick.");
sub(40.036, "In a study by Katy Milkman,");
sub(41.897, 'people whose audiobooks were kept only at the gym');
sub(44.606, 'went to the gym');
sub(46.179, 'about 51% more than the other group.');
sub(47.934, 'The catch: a break came, the routine broke,');
sub(49.9, 'and the effect faded.');
sub(51.736, 'A bundle works only while the rule holds.');
sub(54.018, 'So today,');
sub(54.934, 'pick one boring task');
sub(56.12, 'and one thing you love.');
sub(57.752, 'Then write it down:');
sub(58.627, 'this treat -');
sub(59.556, 'only with that task.');
sub(61.062, 'Give the boring task a fun partner.');
sub(63.151, 'Comment below:');
sub(64.142, 'your bundle -');
sub(65.178, 'a podcast with a walk,');
sub(66.577, 'or a series with the treadmill?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(68.134) + 1.6; });

// ---------- drawings ----------
function dumbbell(cx, cy, t0) {   // a dumbbell lying on the floor, a few dust lines: nobody wants it
  let t = INK_(line(cx - 120, cy, cx + 120, cy), { w: 5, amp: 0.3, passes: 1 }, t0, 0.14);
  for (const sd of [-1, 1]) {
    const big = rrect(cx + sd * 110 - 22, cy - 62, 44, 124, 10);
    FILL(big, t); dropShadow(big, 5, 6, t, 0.08, { w: 8 });
    t = INK_(big, { closed: true, w: 3, amp: 0.5 }, t, 0.1);
    MRK([big], { col: GRY, w: 12 }, t, 0.08);
    const sm = rrect(cx + sd * 150 - 12, cy - 42, 24, 84, 8);
    FILL(sm, t); t = INK_(sm, { closed: true, w: 2.8, amp: 0.4 }, t, 0.08);
  }
  t = INK_(line(cx - 170, cy + 80, cx + 170, cy + 82), { w: 2.4, amp: 0.8, passes: 1, col: INK2 }, t, 0.1);
  TXT('GYM', cx, cy + 150, 46, { f: 'KB', align: 'center' }, t, 0.3);
  return TXT('so boring...', cx, cy + 192, 28, { f: 'PH', align: 'center', col: INK2 }, t + 0.35, 0.5);
}
function screen(cx, cy, t0) {   // a TV with a play button and the endless "1 more episode"
  const tv = rrect(cx - 140, cy - 90, 280, 175, 14);
  FILL(tv, t0); dropShadow(tv, 7, 8, t0 + 0.2, 0.1, { w: 10 });
  let t = INK_(tv, { closed: true, w: 3.2, amp: 0.6 }, t0, 0.2);
  MRK([rrect(cx - 124, cy - 76, 248, 147, 8)], { col: GRY2, w: 14 }, t, 0.14);
  t = INK_([[cx - 22, cy - 34], [cx + 34, cy - 2], [cx - 22, cy + 30]], { closed: true, w: 3.4, amp: 0.3 }, t, 0.1);
  t = INK_(line(cx, cy + 86, cx, cy + 112), { w: 3, amp: 0.2, passes: 1 }, t, 0.04);
  t = INK_(line(cx - 60, cy + 114, cx + 60, cy + 112), { w: 3, amp: 0.3, passes: 1 }, t, 0.06);
  TXT('1 more episode...', cx, cy + 170, 34, { f: 'KB', align: 'center' }, T(2.6), 0.6);
  return TXT('1 more episode...', cx + 14, cy + 212, 28, { f: 'PH', align: 'center', col: INK2 }, T(3.92), 0.6);
}
function row(left, right, y, tL, tR) {   // one TASK -> TREAT line
  TXT(left, 290, y, 30, { f: 'PH', align: 'center', col: INK2 }, tL, 0.5);
  inkArrow([[430, y - 10], [500, y - 12], [570, y - 10]], { w: 3, amp: 0.3, head: 11 }, tR - 0.15, 0.15);
  return TXT(right, 760, y, 30, { f: 'PH', align: 'center' }, tR, 0.6);
}
function bar(x0, y, len, label, val, yellow, t0) {   // one horizontal bar of the study chart
  TXT(label, x0 - 16, y + 10, 26, { f: 'PH', align: 'right', col: INK2 }, t0, 0.5);
  const b = rrect(x0, y - 14, len, 30, 6);
  FILL(b, t0 + 0.3);
  if (yellow) MST([[x0 + 4, y + 1], [x0 + len - 4, y + 1]], { col: YEL, w: 26, amp: 0.6 }, t0 + 0.35, 0.5);
  else MRK([b], { col: GRY, w: 12 }, t0 + 0.35, 0.4);
  INK_(b, { closed: true, w: 2.8, amp: 0.4 }, t0 + 0.3, 0.3);
  return TXT(val, x0 + len + 14, y + 12, yellow ? 36 : 28, { f: yellow ? 'KB' : 'PH', col: yellow ? INK : INK2 }, t0 + 0.8, 0.4);
}

function buildPage() {
  // P1 hook: the gym is boring, the series keeps pulling
  dumbbell(300, 470, 0.1);
  screen(770, 450, T(1.55));
  TXT('tie them together?', 540, 780, 48, { f: 'KB', align: 'center' }, T(6.9), 0.7);

  // P2 title + the bundle; yellow on TEMPTATION BUNDLING
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.974), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(10.2));
  box(120, 820, 840, 250, T(13.2), 0.45);
  TXT('law 2: make it attractive', 540, 872, 32, { f: 'PH', align: 'center', col: INK2 }, T(13.43), 0.9);
  swash(232, 848, 930, T(16.4), 0.4);
  TXT('TEMPTATION BUNDLING', 540, 936, 48, { f: 'KB', align: 'center' }, T(15.94), 0.9);
  TXT('NEED TO', 300, 1004, 42, { f: 'KB', align: 'center', col: INK2 }, T(17.18), 0.5);
  TXT('+', 540, 1006, 52, { f: 'KB', align: 'center' }, T(18.4), 0.2);
  TXT('WANT TO', 780, 1004, 42, { f: 'KB', align: 'center' }, T(18.75), 0.5);
  TXT('the treat only while the task runs', 540, 1048, 28, { f: 'PH', align: 'center', col: INK2 }, T(20.31), 2.2);

  // P3 the TASK / TREAT table + the bike hack in the book
  TXT('TASK', 290, 1120, 38, { f: 'KB', align: 'center', col: INK2 }, T(25.13), 0.4);
  TXT('TREAT', 760, 1120, 38, { f: 'KB', align: 'center' }, T(25.6), 0.4);
  INK_([[150, 1138], [540, 1141], [930, 1137]], { w: 2.4, amp: 0.6, passes: 1 }, T(26.1), 0.25);
  row('walk', 'favourite podcast', 1180, T(27.0), T(25.6));
  row('treadmill', 'web series', 1222, T(28.87), T(28.1));
  row('washing dishes', 'long call with mom', 1264, T(31.41), T(30.0));
  TXT('in the book: a student wired his bike to his laptop', 540, 1308, 26, { f: 'PH', align: 'center', col: INK2 }, T(32.97), 2.4);
  TXT('Netflix plays only while he pedals', 540, 1346, 32, { f: 'KB', align: 'center' }, T(36.09), 1.3);

  // P4 the study + the catch
  TXT("Katy Milkman's study: audiobooks kept only at the gym", 540, 1392, 26, { f: 'PH', align: 'center', col: INK2 }, T(40.04), 2.6);
  bar(360, 1426, 300, 'other group', 'base', false, T(44.6));
  bar(360, 1464, 453, 'bundle', '+51%', true, T(46.18));
  TXT('CATCH: a break came -> it faded', 540, 1518, 34, { f: 'KB', align: 'center' }, T(47.93), 1.4);
  TXT('the bundle works only while the rule holds', 540, 1552, 26, { f: 'PH', align: 'center', col: INK2 }, T(51.74), 1.6);

  // P5 today's move
  box(150, 1572, 780, 112, T(54.018), 0.45);
  const cb = rrect(188, 1590, 50, 50, 8);
  FILL(cb, T(54.4)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(54.4), 0.2);
  TXT('TODAY: 1 boring task + 1 treat', 260, 1624, 34, { f: 'KB' }, T(54.93), 1.6);
  TXT('treat only with that task', 260, 1664, 28, { f: 'PH' }, T(58.63), 0.9);
  MST([[195, 1612], [213, 1636], [251, 1578]], { col: YEL, w: 16, amp: 0.8 }, T(59.56), 0.3);
  INK_([[195, 1612], [213, 1636], [251, 1578]], { w: 4, amp: 0.6 }, T(59.61), 0.25);
  sparks(223, 1614, 44, 60, [-2.6, -2.0, -1.4], T(59.85));

  // P6 the closing loop on the bundle
  loop(540, 930, 330, 40, T(61.4), 0.9);
  TXT('walk or treadmill?', 640, 1664, 26, { f: 'PH', col: INK2 }, T(63.15), 1.0);
}
