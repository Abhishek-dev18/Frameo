// One Page · Atomic Habits (James Clear) · EP 16/20 — "The two-minute rule: shrink the start".
// Sketchnote page: December, a wall calendar with the January goal "50 books this year", books read: 0 → was the goal
// too big, or the start too heavy? → title ribbon → Clear's two-minute rule: a new habit should take under two minutes
// to start; "the whole book" struck → yellow = 2-MIN START (the one thing that matters), "just one page" → our BIG HABIT /
// 2-MIN VERSION table: run → tie your laces, study → open your notes, yoga → roll out the mat; small, but daily →
// a reader of Clear: gym every day but only 5 minutes, weeks later stayed longer, years later ~45 kg (100+ lb) lost;
// show up first, then improve; catch: 2 minutes is the door, not the goal → today: write your 2-min version and do it →
// pull-back poster, loop on 2-MIN START. No quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 16/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 58.3;
const CUE = { title: T(8.496), box: T(12.767), table: T(18.475), link: T(37.563), catch: T(39.869), act: T(43.04), tick: T(48.4), pull: T(49.39), follow: T(50.3), end: T(51.189) };

const CAM = [
  [0.0, 300, 520, 2.0], [T(4.3), 305, 525, 2.0],                     // P1 the calendar with the January goal
  [T(4.499), 772, 470, 2.0], [T(6.0), 774, 472, 2.0],                //    books read: 0
  [T(6.147), 540, 640, 1.3], [T(8.3), 540, 646, 1.32],               //    goal too big, or start too heavy?
  [T(8.496), 540, 380, 1.35, 'whip'], [T(12.55), 540, 384, 1.37],    // P2 whip up to the title ribbon
  [T(12.767), 540, 985, 1.18], [T(18.25), 540, 990, 1.2],            //    the two-minute rule
  [T(18.475), 540, 1215, 1.2], [T(27.85), 540, 1220, 1.22],          // P3 BIG HABIT / 2-MIN VERSION table
  [T(28.098), 540, 1440, 1.28], [T(42.8), 540, 1446, 1.3],           // P4 five minutes at the gym + the catch
  [T(43.04), 540, 1580, 1.25], [T(49.2), 540, 1582, 1.27],           // P5 the action box
  [T(49.39), 540, 1050, 0.88], [DUR, 540, 1050, 0.88]];              // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, "It's December.");
sub(1.159, 'In January the goal was: 50 books this year.');
sub(4.499, 'How many did you read?');
sub(5.423, 'Zero.');
sub(6.147, 'Was the goal too big,');
sub(7.278, 'or the start too heavy?');
sub(8.496, 'James Clear, in his book Atomic Habits,');
sub(11.313, 'gives us the two-minute rule.');
sub(12.767, 'When you start a new habit,');
sub(14.155, 'it should take less than two minutes.');
sub(16.26, 'Not the whole book -');
sub(17.23, 'just one page.');
sub(18.475, 'Like: planning to run every day?');
sub(20.562, 'Just tie your shoelaces.');
sub(22.316, 'Studying?');
sub(22.958, 'Just open your notes.');
sub(24.113, 'Yoga?');
sub(24.782, 'Just roll out the mat.');
sub(25.988, 'It looks small,');
sub(27.072, 'but it happens every day.');
sub(28.098, 'One of Clear\'s readers did exactly this:');
sub(30.232, 'went to the gym every day,');
sub(31.389, 'but for only five minutes.');
sub(32.8, 'A few weeks later he started staying longer,');
sub(34.63, 'and over a few years');
sub(35.826, 'he lost about 45 kilos.');
sub(37.563, 'First learn to show up,');
sub(38.811, 'then get better.');
sub(39.869, 'The catch:');
sub(40.638, "two minutes isn't the goal,");
sub(42.021, "it's just the door.");
sub(43.04, 'So today,');
sub(43.914, 'write the two-minute version of one big habit.');
sub(46.84, 'And today itself,');
sub(48.027, 'do those two minutes.');
sub(49.39, 'Show up first,');
sub(50.27, 'then grow.');
sub(51.189, "Comment below: what's your two-minute version -");
sub(53.724, 'one page,');
sub(54.466, 'or your shoelaces?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(55.81) + 1.2; });

// ---------- drawings ----------
function calendar(cx, cy, t0) {   // a wall calendar on a nail, a sticky note with the January goal
  INK_(ell(cx, cy - 196, 6, 6, 0, TAU, 14), { closed: true, w: 2.6, amp: 0.2, passes: 1 }, t0, 0.05);    // the nail
  INK_([[cx - 60, cy - 150], [cx, cy - 194], [cx + 60, cy - 150]], { w: 2.2, amp: 0.3, passes: 1, col: INK2 }, t0 + 0.05, 0.1);
  const b = rrect(cx - 130, cy - 150, 260, 300, 8);
  FILL(b, t0 + 0.1); dropShadow(b, 8, 9, t0 + 0.3);
  INK_(b, { closed: true, w: 3.6, amp: 0.6 }, t0 + 0.1, 0.18);
  const band = rrect(cx - 130, cy - 150, 260, 64, 8);
  MRK([band], { col: GRY2, w: 14 }, t0 + 0.3, 0.15);
  TXT('DEC', cx, cy - 104, 44, { f: 'KB', align: 'center' }, t0 + 0.4, 0.3);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {   // little day boxes, all empty
    const x = cx - 108 + c * 38, y = cy - 66 + r * 40;
    INK_(rrect(x, y, 28, 28, 3), { closed: true, w: 1.6, amp: 0.2, passes: 1, col: INK2 }, t0 + 0.6 + (r * 6 + c) * 0.012, 0.03);
  }
  // the sticky note from January, half covering the corner
  const n = rrect(cx + 40, cy + 70, 150, 110, 4);
  FILL(n, T(1.3)); dropShadow(n, 5, 6, T(1.45), 0.1);
  MRK([n], { col: GRY, w: 12 }, T(1.35), 0.12);
  INK_(n, { closed: true, w: 2.8, amp: 0.4 }, T(1.3), 0.12);
  TXT('GOAL 2026', cx + 115, cy + 112, 26, { f: 'KB', align: 'center' }, T(1.6), 0.4);
  return TXT('50 books!', cx + 115, cy + 152, 28, { f: 'PH', align: 'center' }, T(3.0), 0.5);
}
function counter(cx, cy) {   // books read: 0
  TXT('BOOKS READ', cx, cy - 40, 40, { f: 'KB', align: 'center' }, T(4.5), 0.4);
  TXT('this year', cx, cy + 4, 30, { f: 'PH', align: 'center', col: INK2 }, T(4.9), 0.35);
  return TXT('0', cx, cy + 120, 96, { f: 'KB', align: 'center' }, T(5.43), 0.3);
}
function dumbbell(cx, cy, t0) {   // a small dumbbell with a 5 MIN timer tag
  INK_([[cx - 70, cy], [cx + 70, cy + 1]], { w: 4, amp: 0.3, passes: 1 }, t0, 0.1);
  for (const s of [-1, 1]) {
    const p = rrect(cx + s * 70 - 16, cy - 34, 32, 68, 6);
    FILL(p, t0 + 0.1); MRK([p], { col: GRY2, w: 12 }, t0 + 0.15, 0.08);
    INK_(p, { closed: true, w: 3, amp: 0.4 }, t0 + 0.1, 0.1);
  }
  return t0 + 0.4;
}

function buildPage() {
  // P1 hook: December calendar, January goal, books read: 0
  calendar(300, 540, 0.1);
  counter(772, 440);
  TXT('goal too big?', 540, 790, 46, { f: 'KB', align: 'center' }, T(6.15), 0.7);
  TXT('or the start too heavy?', 540, 834, 30, { f: 'PH', align: 'center', col: INK2 }, T(7.28), 0.8);

  // P2 title + the two-minute rule; yellow on 2-MIN START
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.496), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(9.5));
  box(120, 880, 840, 232, T(11.3), 0.45);
  TXT('TWO-MINUTE RULE', 540, 942, 52, { f: 'KB', align: 'center' }, T(11.4), 1.2);
  TXT('a new habit should take under 2 minutes to start', 540, 988, 26, { f: 'PH', align: 'center', col: INK2 }, T(12.8), 3.0);
  TXT('the whole book', 300, 1052, 32, { f: 'PH', align: 'center', col: INK2 }, T(16.3), 0.7);
  INK_([[205, 1042], [300, 1039], [396, 1043]], { w: 3.4, amp: 0.4, passes: 1 }, T(17.0), 0.2);   // struck out
  swash(620, 870, 1048, T(17.3), 0.35);
  TXT('2-MIN START', 745, 1056, 44, { f: 'KB', align: 'center' }, T(17.25), 0.6);
  TXT('just one page', 745, 1094, 26, { f: 'PH', align: 'center' }, T(17.86), 0.5);
  inkArrow([[425, 1048], [480, 1044], [535, 1047]], { w: 3, amp: 0.3, head: 11 }, T(17.1), 0.15);

  // P3 the BIG HABIT / 2-MIN VERSION table
  TXT('BIG HABIT', 300, 1160, 38, { f: 'KB', align: 'center', col: INK2 }, T(18.5), 0.4);
  TXT('2-MIN VERSION', 780, 1160, 38, { f: 'KB', align: 'center' }, T(20.4), 0.4);
  INK_([[150, 1176], [540, 1179], [930, 1175]], { w: 2.4, amp: 0.6, passes: 1 }, T(18.7), 0.25);
  INK_([[540, 1186], [541, 1240], [540, 1292]], { w: 2, amp: 0.4, passes: 1, col: INK2 }, T(18.8), 0.15);
  TXT('run every day', 300, 1214, 26, { f: 'PH', align: 'center', col: INK2 }, T(18.9), 0.8);
  bullet(612, 1206, T(20.6)); TXT('tie your laces', 790, 1214, 26, { f: 'PH', align: 'center' }, T(20.6), 0.9);
  TXT('study', 300, 1250, 26, { f: 'PH', align: 'center', col: INK2 }, T(22.32), 0.4);
  bullet(612, 1242, T(22.96)); TXT('open your notes', 790, 1250, 26, { f: 'PH', align: 'center' }, T(22.96), 0.8);
  TXT('yoga', 300, 1286, 26, { f: 'PH', align: 'center', col: INK2 }, T(24.11), 0.4);
  bullet(612, 1278, T(24.78)); TXT('roll out the mat', 790, 1286, 26, { f: 'PH', align: 'center' }, T(24.78), 0.8);
  TXT('small, but daily', 540, 1330, 30, { f: 'KB', align: 'center' }, T(26.0), 0.9);

  // P4 five minutes at the gym, show up first + the catch
  TXT("one of Clear's readers: gym, only 5 minutes", 540, 1374, 26, { f: 'PH', align: 'center', col: INK2 }, T(28.2), 2.6);
  dumbbell(300, 1420, T(30.3));
  TXT('5 MIN', 300, 1480, 30, { f: 'KB', align: 'center' }, T(31.4), 0.5);
  TXT('weeks: stays longer', 740, 1412, 26, { f: 'PH', align: 'center', col: INK2 }, T(32.8), 1.0);
  TXT('years: ~45 kg lost', 740, 1452, 30, { f: 'KB', align: 'center' }, T(35.83), 0.9);
  TXT('SHOW UP FIRST, THEN IMPROVE', 540, 1522, 34, { f: 'KB', align: 'center' }, T(37.56), 1.2);
  TXT('CATCH: 2 minutes is the door, not the goal', 540, 1556, 24, { f: 'PH', align: 'center' }, T(39.9), 1.8);

  // P5 today's move
  box(150, 1576, 780, 112, T(43.04), 0.45);
  const cb = rrect(188, 1594, 50, 50, 8);
  FILL(cb, T(43.4)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(43.4), 0.2);
  TXT('TODAY: write your 2-min version', 260, 1628, 34, { f: 'KB' }, T(43.9), 2.6);
  TXT('...and do those 2 minutes now', 260, 1668, 28, { f: 'PH' }, T(46.85), 1.6);
  MST([[195, 1616], [213, 1640], [251, 1582]], { col: YEL, w: 16, amp: 0.8 }, T(48.4), 0.3);
  INK_([[195, 1616], [213, 1640], [251, 1582]], { w: 4, amp: 0.6 }, T(48.45), 0.25);
  sparks(223, 1618, 44, 60, [-2.6, -2.0, -1.4], T(48.7));

  // P6 the closing loop on 2-MIN START
  loop(745, 1062, 150, 46, T(49.9), 0.9);
  TXT('one page or laces?', 700, 1668, 26, { f: 'PH', col: INK2 }, T(53.8), 1.0);
}
