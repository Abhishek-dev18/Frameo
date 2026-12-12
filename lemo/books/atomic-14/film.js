// One Page · Atomic Habits (James Clear) · EP 14/20 — "Repetitions > planning: motion vs action".
// Sketchnote page: three days of making the perfect workout plan + diet chart, gym visits: 0 → plan big, work zero: is
// planning sometimes an excuse? → title ribbon → Clear separates MOTION (planning, research, thinking) from ACTION (the
// work that gives a result); yellow = ACTION (the one thing that matters); only action brings results → our MOTION /
// ACTION table: saving 10 recipe videos → cooking one dal tonight, finding the best course → writing a first small
// program → the book's story: Jerry Uelsmann's photo class at the University of Florida, one group graded on how many
// photos, the other on one perfect photo; the best photos came from the quantity group, every photo was practice →
// the catch: planning isn't useless, just don't let the plan replace the work → today: one tiny rep, not perfect, rep #1
// → pull-back poster, loop on ACTION. No quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 14/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 70.5;
const CUE = { title: T(8.962), box: T(13.048), table: T(21.362), link: T(45.991), catch: T(50.753), act: T(54.991), tick: T(62.391), pull: T(63.276), follow: T(64.4), end: T(65.354) };

const CAM = [
  [0.0, 300, 480, 2.0], [T(3.9), 305, 484, 2.0],                     // P1 the notebook full of plans
  [T(4.046), 770, 500, 2.0], [T(5.4), 772, 502, 2.0],                //    gym visits: 0
  [T(5.564), 540, 620, 1.3], [T(8.8), 540, 626, 1.32],               //    plan big, work zero; an excuse?
  [T(8.962), 540, 380, 1.35, 'whip'], [T(12.85), 540, 384, 1.37],    // P2 whip up to the title ribbon
  [T(13.048), 540, 975, 1.18], [T(21.15), 540, 980, 1.2],            //    motion vs action
  [T(21.362), 540, 1215, 1.2], [T(31.95), 540, 1220, 1.22],          // P3 MOTION / ACTION table
  [T(32.15), 540, 1435, 1.2], [T(54.8), 540, 1440, 1.22],            // P4 the photo class + the catch
  [T(54.991), 540, 1580, 1.25], [T(63.1), 540, 1582, 1.27],          // P5 the action box
  [T(63.276), 540, 1050, 0.88], [DUR, 540, 1050, 0.88]];             // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, "For 3 days you've been hunting the best workout plan and diet chart.");
sub(4.046, 'Been to the gym?');
sub(4.773, 'Zero times.');
sub(5.564, 'Big plan,');
sub(6.396, 'zero work.');
sub(7.204, 'Is planning sometimes just an excuse?');
sub(8.962, 'James Clear,');
sub(10.031, 'in his book Atomic Habits, separates two things:');
sub(13.048, 'motion and action.');
sub(14.277, 'Motion means planning,');
sub(15.483, 'research,');
sub(16.183, 'thinking.');
sub(16.915, 'Action means the work');
sub(18.419, 'that gives a result.');
sub(19.642, 'Results come only from action.');
sub(21.362, 'Like: saving 10 recipe videos is motion.');
sub(24.973, 'Cooking one dal yourself tonight');
sub(27.264, 'is action.');
sub(28.084, 'Finding a course: motion. Writing your first small program: action.');
sub(32.15, "There's a story in the book.");
sub(33.494, 'At the University of Florida,');
sub(35.122, 'photography teacher Jerry Uelsmann');
sub(37.4, 'split his class into two groups.');
sub(38.955, 'One was graded on how many photos they took.');
sub(42.322, 'The other, only on one perfect photo.');
sub(45.105, 'In the end, the best photos');
sub(47.283, 'came from the quantity group.');
sub(48.628, 'Every photo was practice.');
sub(50.753, 'The catch:');
sub(51.765, "planning isn't useless -");
sub(52.871, "just don't let the plan replace the work.");
sub(54.991, 'So today,');
sub(55.86, "for the habit you're planning,");
sub(57.937, 'do one tiny rep right now.');
sub(60.031, 'Not perfect - just once.');
sub(61.684, 'And count:');
sub(62.391, 'rep number 1.');
sub(63.276, 'Less plan,');
sub(64.314, 'more reps.');
sub(65.354, 'Comment below:');
sub(66.5, 'are you more of a planner, or a doer?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(68.816) + 1.2; });

// ---------- drawings ----------
function notebook(cx, cy, t0) {   // a spiral notebook full of plans, nothing ticked
  const p = rrect(cx - 120, cy - 150, 240, 300, 14);
  FILL(p, t0); dropShadow(p, 8, 9, t0 + 0.2);
  let t = INK_(p, { closed: true, w: 3.6, amp: 0.6 }, t0, 0.16);
  for (let k = 0; k < 6; k++) INK_(ell(cx - 84 + k * 34, cy - 150, 9, 14, Math.PI * 0.9, Math.PI * 2.1, 16), { w: 2.6, amp: 0.2, passes: 1 }, t + k * 0.02, 0.03);
  TXT('MY PLAN', cx, cy - 92, 40, { f: 'KB', align: 'center' }, T(0.2), 0.4);
  const rows = ['workout plan', 'diet chart', 'best video', 'more ideas...'];
  rows.forEach((s, i) => {
    const y = cy - 40 + i * 48, cb = rrect(cx - 100, y - 14, 24, 24, 4);
    FILL(cb, T(0.7 + i * 0.6)); INK_(cb, { closed: true, w: 2.4, amp: 0.4, passes: 1 }, T(0.7 + i * 0.6), 0.06);
    TXT(s, cx - 64, y + 8, 26, { f: 'PH', col: INK2 }, T(0.75 + i * 0.6), 0.4);
  });
  return TXT('day 3 of planning', cx, cy + 196, 28, { f: 'PH', align: 'center', col: INK2 }, T(2.6), 0.6);
}
function dumbbell(cx, cy, t0) {   // a dumbbell and the gym-visit counter: 0
  const bar = rrect(cx - 90, cy - 8, 180, 16, 6);
  FILL(bar, t0); INK_(bar, { closed: true, w: 3, amp: 0.3 }, t0, 0.08);
  for (const s of [-1, 1]) for (const [dx, h] of [[70, 90], [100, 70]]) {
    const w = rrect(cx + s * dx - 14, cy - h / 2, 28, h, 6);
    FILL(w, t0 + 0.1); MRK([w], { col: GRY, w: 12 }, t0 + 0.15, 0.1);
    INK_(w, { closed: true, w: 3, amp: 0.4 }, t0 + 0.1, 0.07);
  }
  TXT('GYM VISITS', cx, cy + 100, 36, { f: 'KB', align: 'center' }, T(4.1), 0.4);
  return TXT('0', cx, cy + 190, 84, { f: 'KB', align: 'center' }, T(4.8), 0.3);
}
function row(left, right, y, tL, tR) {   // one MOTION -> ACTION line
  TXT(left, 290, y, 28, { f: 'PH', align: 'center', col: INK2 }, tL, 0.6);
  inkArrow([[470, y - 10], [520, y - 12], [570, y - 10]], { w: 3, amp: 0.3, head: 11 }, tR - 0.15, 0.15);
  return TXT(right, 780, y, 28, { f: 'PH', align: 'center' }, tR, 0.7);
}
function frame(x, y, w, h, t0, grey) {   // one little photo print: a mountain and a sun
  const p = rrect(x, y, w, h, 3);
  FILL(p, t0);
  if (grey) MRK([p], { col: GRY, w: 10 }, t0 + 0.05, 0.08);
  INK_(p, { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t0, 0.06);
  INK_([[x + 4, y + h - 4], [x + w * 0.35, y + h * 0.4], [x + w * 0.55, y + h * 0.7], [x + w * 0.75, y + h * 0.35], [x + w - 4, y + h - 4]], { w: 1.8, amp: 0.2, passes: 1, col: INK2 }, t0 + 0.05, 0.06);
  return INK_(ell(x + w * 0.22, y + h * 0.28, w * 0.07, w * 0.07, 0, TAU, 14), { w: 1.6, amp: 0.1, passes: 1, col: INK2 }, t0 + 0.1, 0.03);
}

function buildPage() {
  // P1 hook: a notebook full of plans, gym visits 0
  notebook(300, 470, 0.1);
  dumbbell(772, 420, T(4.05));
  TXT('big plan, zero work', 540, 772, 48, { f: 'KB', align: 'center' }, T(5.56), 0.8);
  TXT('is planning an excuse?', 540, 816, 30, { f: 'PH', align: 'center', col: INK2 }, T(7.2), 0.9);

  // P2 title + motion vs action; yellow on ACTION
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.962), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(10.0));
  box(120, 860, 840, 240, T(12.8), 0.45);
  TXT('two things that look alike', 540, 910, 30, { f: 'PH', align: 'center', col: INK2 }, T(11.5), 1.2);
  TXT('MOTION', 330, 990, 52, { f: 'KB', align: 'center', col: INK2 }, T(13.05), 0.5);
  TXT('vs', 540, 986, 30, { f: 'PH', align: 'center', col: INK2 }, T(13.6), 0.2);
  swash(660, 885, 980, T(13.9), 0.35);
  TXT('ACTION', 772, 990, 56, { f: 'KB', align: 'center' }, T(13.75), 0.5);
  TXT('planning · research · thinking', 330, 1036, 24, { f: 'PH', align: 'center', col: INK2 }, T(14.28), 2.4);
  TXT('the work that gives a result', 772, 1036, 24, { f: 'PH', align: 'center' }, T(16.92), 1.5);
  TXT('only action brings results', 540, 1080, 30, { f: 'KB', align: 'center' }, T(19.64), 1.2);

  // P3 the MOTION / ACTION table
  TXT('MOTION', 290, 1150, 38, { f: 'KB', align: 'center', col: INK2 }, T(21.4), 0.4);
  TXT('ACTION', 780, 1150, 38, { f: 'KB', align: 'center' }, T(22.0), 0.4);
  INK_([[150, 1166], [540, 1169], [930, 1165]], { w: 2.4, amp: 0.6, passes: 1 }, T(21.7), 0.25);
  row('save 10 recipe videos', 'cook 1 dal tonight', 1208, T(22.2), T(24.97));
  row('find the best course', 'write 1 small program', 1254, T(28.1), T(30.0));
  INK_([[730, 1222], [780, 1218], [835, 1222]], { w: 2.4, amp: 0.5, passes: 1 }, T(27.3), 0.15);   // "is action" underline

  // P4 the photo class: quantity vs quality
  TXT("Jerry Uelsmann's photo class · Univ. of Florida", 540, 1312, 26, { f: 'PH', align: 'center', col: INK2 }, T(33.5), 2.2);
  TXT('QUANTITY', 300, 1356, 34, { f: 'KB', align: 'center' }, T(38.96), 0.4);
  for (let k = 0; k < 8; k++) frame(170 + (k % 4) * 66, 1372 + Math.floor(k / 4) * 44, 56, 38, T(39.5 + k * 0.28), false);
  TXT('graded: how many', 300, 1484, 24, { f: 'PH', align: 'center', col: INK2 }, T(40.9), 0.6);
  TXT('QUALITY', 780, 1356, 34, { f: 'KB', align: 'center', col: INK2 }, T(42.32), 0.4);
  frame(735, 1380, 90, 64, T(43.6), true);
  TXT('graded: 1 perfect photo', 780, 1484, 24, { f: 'PH', align: 'center', col: INK2 }, T(44.0), 0.6);
  TXT('best photos', 540, 1414, 26, { f: 'PH', align: 'center' }, T(45.99), 0.5);
  inkArrow([[540, 1428], [510, 1440], [470, 1436]], { w: 3, amp: 0.3, head: 11 }, T(46.5), 0.15);
  swash(210, 390, 1362, T(47.3), 0.35);
  sparks(300, 1410, 150, 172, [-2.9, -0.2, 2.9, 0.2], T(47.6));
  TXT('every photo = practice', 300, 1514, 26, { f: 'KB', align: 'center' }, T(48.63), 0.8);
  TXT("CATCH: plan, sure - but don't let it replace the work", 540, 1550, 26, { f: 'PH', align: 'center' }, T(50.75), 2.0);

  // P5 today's move
  box(150, 1572, 780, 112, T(54.991), 0.45);
  const cb = rrect(188, 1590, 50, 50, 8);
  FILL(cb, T(55.4)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(55.4), 0.2);
  TXT('TODAY: 1 tiny rep, right now', 260, 1624, 34, { f: 'KB' }, T(55.86), 1.6);
  TXT('not perfect, just once · rep #1', 260, 1664, 28, { f: 'PH' }, T(60.03), 1.0);
  MST([[195, 1612], [213, 1636], [251, 1578]], { col: YEL, w: 16, amp: 0.8 }, T(62.4), 0.3);
  INK_([[195, 1612], [213, 1636], [251, 1578]], { w: 4, amp: 0.6 }, T(62.45), 0.25);
  sparks(223, 1614, 44, 60, [-2.6, -2.0, -1.4], T(62.7));

  // P6 the closing loop on ACTION
  loop(772, 976, 140, 40, T(63.7), 0.9);
  TXT('planner or doer?', 690, 1664, 26, { f: 'PH', col: INK2 }, T(66.5), 1.0);
}
