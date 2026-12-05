// One Page · Atomic Habits (James Clear) · EP 07/20 — "Implementation intention: what, when, where".
// Sketchnote page: "from tomorrow: gym!" said ten times, and tomorrow never comes → title ribbon → the plan card
// I WILL [ ] / AT [ ] / IN [ ], the yellow thread = the time + place slots (the one thing that matters) → our
// example: not "from tomorrow I'll study" but study 20 min / 7 pm / study table, so at 7 the brain knows → why: UK
// exercise study (Milne, Orbell & Sheeran 2002) 91% vs 35-38%; the catch: a plan is not magic (big 2018 gym field
// study: plans alone added no visits) → today: one habit, one line → pull-back poster, loop on time + place.
// Our own words and example; no quote from the book.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 07/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 62.6;
const CUE = { title: T(5.42), box: T(10.2), exam: T(17.45), arrow: T(24.1), catch: T(38.1), act: T(47.88), tick: T(50.96), pull: T(53.13), follow: T(55.3), end: T(59.4) };

const CAM = [
  [0.0, 740, 462, 2.0], [T(1.1), 745, 465, 2.0],                     // P1 close on the speech bubble
  [T(1.6), 300, 470, 2.0], [T(3.1), 305, 472, 2.0],                  //    the calendar, said again and again
  [T(3.6), 540, 540, 1.3], [T(5.1), 540, 545, 1.32],                 //    tomorrow never comes
  [T(5.42), 540, 285, 1.55, 'whip'], [T(9.8), 540, 290, 1.57],       // P2 whip up to the title ribbon
  [T(10.3), 540, 790, 1.6], [T(12.2), 540, 795, 1.62],               //    implementation intention
  [T(12.7), 540, 930, 1.25], [T(17.2), 540, 935, 1.27],              //    the three slots
  [T(17.5), 540, 975, 1.22], [T(23.8), 540, 980, 1.24],              // P3 filled in
  [T(24.3), 540, 1080, 1.3], [T(27.1), 540, 1085, 1.32],             //    at 7 the brain knows
  [T(27.6), 540, 1335, 1.2], [T(47.4), 540, 1340, 1.22],             // P4 the study + the catch
  [T(48.0), 540, 1500, 1.2], [T(52.9), 540, 1502, 1.22],             // P5 the action box
  [T(53.6), 540, 1003, 0.93], [DUR, 540, 1003, 0.93]];                   // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, '"From tomorrow, I\'ll hit the gym."');
sub(1.331, 'How many times have you said this?');
sub(3.356, 'And that tomorrow');
sub(4.174, 'never comes.');
sub(4.986, 'Why?');
sub(5.421, 'James Clear, in his book Atomic Habits,');
sub(8.404, 'gives a simple answer:');
sub(10.204, 'implementation intention.');
sub(11.94, 'Meaning:');
sub(12.554, 'write three things clearly in your plan.');
sub(14.635, 'What I will do,');
sub(15.709, 'at what time,');
sub(16.553, 'and in which place.');
sub(17.445, 'Like:');
sub(18.151, 'not "I\'ll study from tomorrow".');
sub(19.2, 'Instead:');
sub(19.999, 'every evening at 7,');
sub(21.655, 'at my study table,');
sub(22.937, "I'll study for 20 minutes.");
sub(24.092, "Now the moment it's 7,");
sub(25.432, 'your brain knows');
sub(26.648, 'what to do.');
sub(27.442, 'The book describes a British study.');
sub(29.382, 'Of those who wrote a plan like this,');
sub(30.9, '91% exercised at least once a week.');
sub(34.908, 'The rest:');
sub(35.809, 'only 35 to 38%.');
sub(38.115, "Here's the catch:");
sub(39.288, 'a plan is not magic.');
sub(40.734, 'In a big gym study,');
sub(42.39, "making plans alone didn't add visits.");
sub(45.058, 'A plan shows the road -');
sub(46.55, 'you still have to walk it.');
sub(47.875, 'So today,');
sub(48.771, 'pick one habit');
sub(49.937, 'and write one line:');
sub(50.962, 'I will do this, at this time, in this place.');
sub(53.13, 'Not someday -');
sub(54.271, 'one time,');
sub(55.223, 'one place.');
sub(56.212, 'Comment below:');
sub(57.191, 'is your plan');
sub(58.218, 'for the morning,');
sub(59.127, 'or the evening?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(59.62) + 1.4; });

// ---------- drawings ----------
function calendar(cx, cy, t0) {   // a tear-off desk calendar: TOMORROW
  const b = rrect(cx - 110, cy - 105, 220, 215, 14);
  FILL(b, t0); dropShadow(b, 7, 8, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(b, { closed: true, w: 3, amp: 0.7 }, t0, 0.22);
  const band = [[cx - 110, cy - 105], [cx + 110, cy - 105], [cx + 110, cy - 50], [cx - 110, cy - 50]];
  MRK([band], { col: GRY2, w: 12 }, t, 0.12);
  t = INK_(line(cx - 110, cy - 50, cx + 110, cy - 50), { w: 2.6, amp: 0.4, passes: 1 }, t, 0.08);
  for (const dx of [-60, 0, 60]) t = INK_(ell(cx + dx, cy - 110, 8, 14, 0, TAU, 24), { closed: true, w: 2.4, amp: 0.2, passes: 1 }, t, 0.04);
  TXT('TOMORROW', cx, cy + 20, 36, { f: 'KB', align: 'center' }, t, 0.4);
  return TXT('(again)', cx, cy + 70, 26, { f: 'PH', align: 'center', col: INK2 }, t + 0.4, 0.3);
}
function bubble(cx, cy, t0) {   // a speech bubble with a tail to the left
  const e = ell(cx, cy, 200, 82, 0, TAU, 80);
  FILL(e, t0); dropShadow(e, 6, 7, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(e, { closed: true, w: 3, amp: 0.8 }, t0, 0.25);
  t = INK_([[cx - 150, cy + 52], [cx - 210, cy + 110], [cx - 105, cy + 70]], { w: 3, amp: 0.4, passes: 1 }, t, 0.1);
  TXT('From tomorrow:', cx, cy - 8, 32, { f: 'PH', align: 'center' }, t, 0.5);
  return TXT('GYM!', cx, cy + 40, 44, { f: 'KB', align: 'center' }, t + 0.5, 0.3);
}
function slot(label, y, t0) {   // one line of the plan: LABEL [ empty slot ]
  TXT(label, 180, y + 14, 42, { f: 'KB' }, t0, 0.3);
  const r = rrect(400, y - 32, 540, 66, 10);
  return INK_(r, { closed: true, w: 2.6, amp: 0.7, passes: 1 }, t0 + 0.2, 0.25);
}
function clock(cx, cy, t0) {   // a small wall clock at 7
  const c = ell(cx, cy, 40, 40, 0, TAU, 50);
  FILL(c, t0);
  let t = INK_(c, { closed: true, w: 3, amp: 0.4 }, t0, 0.18);
  t = INK_(line(cx, cy, cx - 12, cy + 24), { w: 3.2, amp: 0.2, passes: 1 }, t, 0.06);   // hour hand on 7
  return INK_(line(cx, cy, cx, cy - 30), { w: 2.4, amp: 0.2, passes: 1 }, t, 0.06);    // minute hand on 12
}

function buildPage() {
  // P1 hook: "from tomorrow: gym!" ... again
  bubble(740, 450, 0.1);
  calendar(300, 470, T(1.4));
  INK_([[540, 640], [580, 632]], { w: 2, amp: 0.2, passes: 1, col: INK2 }, T(2.6), 0.05);
  TXT('...and tomorrow never comes. Why?', 540, 668, 38, { f: 'KB', align: 'center' }, T(3.4), 1.6);

  // P2 title + the plan card with three slots; the yellow thread on time + place
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(5.42), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(6.6));
  box(110, 715, 860, 440, T(10.0), 0.45);
  TXT('IMPLEMENTATION INTENTION', 540, 785, 46, { f: 'KB', align: 'center' }, T(10.2), 1.0);
  INK_([[230, 803], [540, 807], [850, 801]], { w: 3, amp: 0.8 }, T(11.3), 0.25);
  TXT('write 3 things:', 540, 845, 30, { f: 'PH', align: 'center', col: INK2 }, T(12.6), 0.6);
  slot('I WILL', 895, T(14.64));
  slot('AT', 970, T(15.71));
  slot('IN', 1045, T(16.55));
  MST([[408, 970], [670, 966], [932, 971]], { col: YEL, w: 58, amp: 0.8 }, T(15.95), 0.35);
  MST([[408, 1045], [670, 1041], [932, 1046]], { col: YEL, w: 58, amp: 0.8 }, T(16.8), 0.35);

  // P3 the example: crossed-out wish, then the slots filled in
  TXT('not: "from tomorrow I\'ll study"', 540, 1118, 28, { f: 'PH', align: 'center', col: INK2 }, T(18.15), 0.9);
  INK_([[322, 1108], [540, 1105], [758, 1110]], { w: 3, amp: 0.6 }, T(19.2), 0.25);
  TXT('7 pm, every evening', 670, 984, 36, { f: 'PH', align: 'center' }, T(20.0), 0.8);
  TXT('my study table', 670, 1059, 36, { f: 'PH', align: 'center' }, T(21.66), 0.8);
  TXT('study 20 min', 670, 909, 36, { f: 'PH', align: 'center' }, T(22.94), 0.7);
  clock(250, 1205, T(24.1));
  inkArrow([[310, 1205], [360, 1207], [400, 1205]], { w: 3, amp: 0.3, head: 12 }, T(24.6), 0.2);
  TXT('7 pm = brain knows what to do', 420, 1217, 32, { f: 'KB' }, T(25.43), 1.2);

  // P4 the study bars + the catch
  TXT('UK study, 2002 (in the book): exercised weekly', 540, 1265, 28, { f: 'PH', align: 'center', col: INK2 }, T(27.44), 1.2);
  TXT('wrote a plan', 140, 1322, 30, { f: 'PH' }, T(29.4), 0.6);
  const b1 = [[330, 1296], [800, 1296], [800, 1334], [330, 1334]];
  MRK([b1], { col: YEL, w: 14 }, T(30.9), 0.4);
  INK_(b1, { closed: true, w: 2.6, amp: 0.5, passes: 1 }, T(30.9), 0.3);
  TXT('91%', 820, 1330, 40, { f: 'KB' }, T(31.4), 0.3);
  TXT('the rest', 140, 1378, 30, { f: 'PH' }, T(34.9), 0.4);
  const b2 = [[330, 1352], [522, 1352], [522, 1390], [330, 1390]];
  MRK([b2], { col: GRY2, w: 14 }, T(35.8), 0.3);
  INK_(b2, { closed: true, w: 2.6, amp: 0.5, passes: 1 }, T(35.8), 0.25);
  TXT('35-38%', 542, 1386, 36, { f: 'KB' }, T(36.0), 0.3);
  TXT('CATCH: a plan is not magic.', 540, 1432, 34, { f: 'KB', align: 'center' }, T(38.1), 1.0);
  TXT('big gym study (2018): plans alone, no extra visits', 540, 1466, 24, { f: 'PH', align: 'center', col: INK2 }, T(40.73), 1.4);

  // P5 today's one line
  box(150, 1490, 780, 130, T(47.88), 0.45);
  const cb = rrect(190, 1510, 52, 52, 8);
  FILL(cb, T(48.4)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(48.4), 0.2);
  TXT('TODAY: pick 1 habit', 266, 1548, 38, { f: 'KB' }, T(48.77), 1.0);
  TXT('I will __ at __ in __', 266, 1592, 30, { f: 'PH' }, T(49.94), 1.0);
  MST([[197, 1533], [215, 1557], [253, 1499]], { col: YEL, w: 16, amp: 0.8 }, T(50.96), 0.3);
  INK_([[197, 1533], [215, 1557], [253, 1499]], { w: 4, amp: 0.6 }, T(51.0), 0.25);
  sparks(225, 1535, 44, 60, [-2.6, -2.0, -1.4], T(51.3));

  // P6 the closing loop on time + place
  loop(670, 1008, 300, 82, T(53.6), 0.9);
  sparks(950, 950, 30, 52, [-1.9, -1.3, -0.7], T(54.5));
  TXT('morning or evening?', 640, 1548, 26, { f: 'PH', col: INK2 }, T(56.2), 1.0);
}
