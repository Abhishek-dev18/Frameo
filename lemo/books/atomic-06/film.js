// One Page · Atomic Habits (James Clear) · EP 06/20 — "Make it obvious: the Habits Scorecard".
// Sketchnote page: phone or water, what did you do first this morning? most people can't remember → title ribbon →
// Law 1 "make it obvious" + the scorecard card (+ good, - bad, = neutral) → four morning rows marked, the yellow
// thread = the marks column (noticing is the one thing that matters) → why: Japanese rail staff point and call
// (1994 RTRI study, ~85% fewer mistakes); the catch: don't change yet, just notice → tonight: list 10 morning
// habits and mark them → pull-back poster, loop on the marks. Our own words and example; no quote from the book.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 06/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 66.4;
const CUE = { title: T(8.72), box: T(14.05), exam: T(21.49), arrow: T(18.0), catch: T(46.3), act: T(50.37), tick: T(54.3), pull: T(57.83), follow: T(59.83), end: T(62.5) };

const CAM = [
  [0.0, 300, 470, 2.1], [T(1.8), 310, 472, 2.05],                    // P1 close on the phone
  [T(2.9), 760, 476, 2.0], [T(3.6), 765, 478, 2.0],                  //    or the glass of water?
  [T(4.2), 540, 540, 1.3], [T(8.3), 540, 545, 1.32],                 //    can't see it, can't change it
  [T(8.72), 540, 285, 1.55, 'whip'], [T(11.3), 540, 290, 1.57],      // P2 whip up to the title ribbon
  [T(11.8), 540, 800, 1.6], [T(13.8), 540, 805, 1.62],               //    Law 1: make it obvious
  [T(14.3), 540, 940, 1.15], [T(21.0), 540, 945, 1.17],               //    the scorecard card
  [T(21.4), 540, 950, 1.17], [T(32.0), 540, 955, 1.2],               // P3 the morning rows
  [T(32.5), 540, 1290, 1.18], [T(49.8), 540, 1295, 1.2],             // P4 point and call + the catch
  [T(50.5), 540, 1460, 1.15], [T(57.4), 540, 1462, 1.18],             // P5 the action box
  [T(58.6), 540, 962, 1.0], [DUR, 540, 962, 1.0]];                   // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'What did you do first this morning?');
sub(2.062, 'Check your phone,');
sub(2.914, 'or drink water?');
sub(3.776, "Most people don't even remember.");
sub(5.727, "And if you can't see it,");
sub(6.563, 'how will you change it?');
sub(8.719, 'James Clear,');
sub(9.802, 'in his book Atomic Habits,');
sub(11.557, 'gives the first rule:');
sub(12.719, 'make it obvious.');
sub(14.045, 'And a simple tool for it: the Habits Scorecard.');
sub(16.502, 'Write down your habits through the day,');
sub(18.008, 'and mark each one: plus, minus or equal.');
sub(21.486, 'Like: hit snooze - minus.');
sub(23.485, 'Got up, drank water -');
sub(24.468, 'plus.');
sub(25.705, 'Scrolled your phone in bed - minus.');
sub(28.519, 'Made chai - equal.');
sub(30.09, 'Just write what really happens.');
sub(32.305, 'Why does this work?');
sub(33.642, 'In Japan, railway staff');
sub(35.085, 'point at the signal and say it out loud.');
sub(37.587, 'In one study,');
sub(40.186, 'that cut mistakes by about 85%.');
sub(41.713, 'The scorecard does the same:');
sub(43.485, 'it brings your autopilot into view.');
sub(45.351, "Here's the catch:");
sub(46.297, "don't change anything yet.");
sub(47.899, 'Just watch,');
sub(48.876, 'without judging yourself.');
sub(50.372, 'So tonight, list the first 10 habits of your morning.');
sub(53.512, 'And mark each one:');
sub(54.289, 'plus, minus or equal.');
sub(57.83, 'What you can see,');
sub(58.855, 'you can change.');
sub(59.831, 'Comment below:');
sub(60.721, "what's the first habit of your morning?");
sub(63.183, 'Phone,');
sub(63.844, 'or water?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(64.43) + 1.4; });

// ---------- drawings ----------
function phone(cx, cy, t0, s = 1) {   // a phone with a lit screen
  const b = rrect(cx - 62 * s, cy - 110 * s, 124 * s, 220 * s, 18 * s);
  FILL(b, t0); dropShadow(b, 7, 8, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(b, { closed: true, w: 3, amp: 0.7 }, t0, 0.22);
  const sc = rrect(cx - 50 * s, cy - 92 * s, 100 * s, 172 * s, 6 * s);
  MRK([sc], { col: GRY, w: 12 }, t, 0.12);
  t = INK_(sc, { closed: true, w: 2, amp: 0.4, passes: 1 }, t, 0.12);
  for (let i = 0; i < 3; i++) t = INK_(line(cx - 34 * s, cy + (-60 + i * 30) * s, cx + (20 - i * 12) * s, cy + (-60 + i * 30) * s), { w: 2, amp: 0.3, passes: 1, col: INK2 }, t, 0.05);
  return INK_(line(cx - 14 * s, cy + 96 * s, cx + 14 * s, cy + 96 * s), { w: 3, amp: 0.2, passes: 1 }, t, 0.04);
}
function tumbler(cx, cy, t0, s = 1) {   // a steel glass of water
  const g = [[cx - 52 * s, cy - 95 * s], [cx + 52 * s, cy - 95 * s], [cx + 40 * s, cy + 100 * s], [cx - 40 * s, cy + 100 * s]];
  FILL(g, t0); dropShadow(g, 7, 8, t0 + 0.2, 0.1, { w: 9 });
  MRK([[[cx - 48 * s, cy - 40 * s], [cx + 48 * s, cy - 40 * s], [cx + 40 * s, cy + 100 * s], [cx - 40 * s, cy + 100 * s]]], { col: GRY2, w: 12 }, t0 + 0.12, 0.14);
  let t = INK_(g, { closed: true, w: 3, amp: 0.6 }, t0, 0.22);
  t = INK_(ell(cx, cy - 95 * s, 52 * s, 9 * s, 0, TAU, 40), { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t, 0.1);
  t = INK_([[cx - 48 * s, cy - 40 * s], [cx - 16 * s, cy - 34 * s], [cx + 16 * s, cy - 44 * s], [cx + 48 * s, cy - 40 * s]], { w: 2.2, amp: 0.3, passes: 1, col: INK2 }, t, 0.08);
  return INK_(line(cx + 28 * s, cy - 70 * s, cx + 22 * s, cy + 70 * s), { w: 2, amp: 0.2, passes: 1, col: INK2 }, t, 0.06);   // shine
}
function signal(cx, cy, t0) {   // a rail signal on a pole, one lamp lit grey
  let t = INK_(line(cx, cy + 20, cx, cy + 120), { w: 3.6, amp: 0.3 }, t0, 0.12);
  t = INK_(line(cx - 36, cy + 120, cx + 36, cy + 120), { w: 3.2, amp: 0.3 }, t, 0.06);
  const h = rrect(cx - 34, cy - 100, 68, 124, 16);
  FILL(h, t); dropShadow(h, 6, 7, t + 0.15, 0.08, { w: 9 });
  t = INK_(h, { closed: true, w: 3, amp: 0.6 }, t, 0.18);
  const a = ell(cx, cy - 64, 20, 20, 0, TAU, 40), b = ell(cx, cy - 12, 20, 20, 0, TAU, 40);
  MRK([a], { col: GRYD, w: 14 }, t, 0.1);
  t = INK_(a, { closed: true, w: 2.6, amp: 0.3, passes: 1 }, t, 0.1);
  return INK_(b, { closed: true, w: 2.6, amp: 0.3, passes: 1 }, t, 0.1);
}
function row(label, mark, y, t0, tm) {   // one line of the scorecard: habit … mark in a circle
  INK_(ell(172, y - 11, 5, 5, 0, TAU, 16), { closed: true, w: 4, amp: 0.1, passes: 1 }, t0, 0.05);
  TXT(label, 200, y, 34, { f: 'PH' }, t0 + 0.05, 0.6);
  INK_(line(520, y - 4, 700, y - 4), { w: 1.6, amp: 0.2, passes: 1, col: INK2 }, t0 + 0.5, 0.2);   // leader line
  TXT(mark, 760, y + 8, 50, { f: 'KB', align: 'center' }, tm, 0.25);
  INK_(ell(760, y - 8, 34, 30, 0, TAU, 40), { closed: true, w: 2.6, amp: 0.6, passes: 1 }, tm + 0.25, 0.25);
}

function buildPage() {
  // P1 hook: phone or water, first thing this morning?
  phone(300, 470, 0.15);
  TXT('phone?', 300, 630, 34, { f: 'KB', align: 'center' }, T(2.06), 0.4);
  TXT('or', 540, 482, 40, { f: 'PH', align: 'center', col: INK2 }, T(2.7), 0.2);
  tumbler(780, 470, T(2.9));
  TXT('water?', 780, 630, 34, { f: 'KB', align: 'center' }, T(3.2), 0.4);
  TXT("Can't see it? Can't change it.", 540, 698, 40, { f: 'KB', align: 'center' }, T(5.8), 1.6);

  // P2 title + Law 1 + the scorecard card
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.72), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(9.8));
  box(110, 735, 860, 430, T(11.6), 0.45);
  TXT('LAW 1: MAKE IT OBVIOUS', 540, 800, 48, { f: 'KB', align: 'center' }, T(12.72), 0.9);
  INK_([[250, 818], [540, 822], [830, 816]], { w: 3, amp: 0.8 }, T(13.6), 0.25);
  TXT('the Habits Scorecard:', 540, 862, 32, { f: 'PH', align: 'center' }, T(15.0), 0.8);
  TXT('+ good    - bad    = neutral', 540, 900, 28, { f: 'PH', align: 'center', col: INK2 }, T(18.3), 0.9);

  // P3 four morning rows; the yellow thread runs down the marks column
  row('hit snooze', '-', 960, T(21.5), T(23.0));
  row('drank water', '+', 1020, T(23.5), T(24.5));
  row('phone in bed', '-', 1080, T(25.7), T(27.6));
  row('made chai', '=', 1140, T(28.5), T(29.3));
  MST([[760, 925], [758, 1040], [761, 1170]], { col: YEL, w: 70, amp: 0.8 }, T(30.1), 0.5);
  TXT('just write what really happens', 540, 1205, 26, { f: 'PH', align: 'center', col: INK2 }, T(30.4), 1.0);

  // P4 point and call; the catch
  signal(190, 1320, T(33.6));
  inkArrow([[330, 1300], [290, 1290], [248, 1268]], { w: 3, amp: 0.3, head: 12 }, T(35.2), 0.25);
  TXT('Japan rail: point + call', 350, 1265, 34, { f: 'KB' }, T(35.1), 1.0);
  TXT('1994 study: ~85% fewer mistakes', 350, 1310, 28, { f: 'PH' }, T(40.2), 1.0);
  TXT('scorecard = autopilot, made visible', 350, 1350, 26, { f: 'PH', col: INK2 }, T(41.8), 1.2);
  TXT("CATCH: don't change yet. Just watch.", 540, 1408, 34, { f: 'KB', align: 'center' }, T(46.3), 1.2);

  // P5 tonight's one thing
  box(150, 1440, 780, 140, T(50.37), 0.45);
  const cb = rrect(190, 1462, 52, 52, 8);
  FILL(cb, T(51.0)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(51.0), 0.2);
  TXT('TONIGHT: 10 morning habits', 266, 1502, 38, { f: 'KB' }, T(51.2), 1.6);
  TXT('mark each one: + - =', 266, 1546, 28, { f: 'PH' }, T(53.6), 1.0);
  MST([[197, 1485], [215, 1509], [253, 1451]], { col: YEL, w: 16, amp: 0.8 }, T(54.3), 0.3);
  INK_([[197, 1485], [215, 1509], [253, 1451]], { w: 4, amp: 0.6 }, T(54.35), 0.25);
  sparks(225, 1487, 44, 60, [-2.6, -2.0, -1.4], T(54.65));

  // P6 the closing loop on the marks + the question
  loop(760, 1048, 70, 150, T(58.4), 0.9);
  sparks(820, 900, 30, 52, [-1.9, -1.3, -0.7], T(59.3));
  TXT('Comment: your first habit?', 600, 1546, 28, { f: 'PH', col: INK2 }, T(60.7), 1.2);
}
