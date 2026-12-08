// One Page · Atomic Habits (James Clear) · EP 10/20 — "Break a bad habit: take the cue out of sight".
// Sketchnote page: "no phone tonight" - yet the phone is charging right by the pillow, and the clock reads 2 am →
// "willpower?" → title ribbon → Clear's flipped rule: good habit's cue in front, bad habit's cue OUT OF SIGHT (yellow =
// the one thing that matters); disciplined-looking people avoid temptation more than they fight it → our examples
// in a CUE / REMOVE IT table: charge the phone in another room, don't bring chips home, Instagram off the home screen →
// the study in the book: ~20% of US soldiers in Vietnam hooked on heroin, back home only ~5% re-addicted within a year
// (Lee Robins) → the catch: removing the cue doesn't erase the habit, the cue comes back and the craving can too →
// today: one bad habit, its cue out of sight, tonight → pull-back poster, loop on OUT OF SIGHT. Our own words; no quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 10/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 65.0;
const CUE = { title: T(8.394), box: T(11.571), exam: T(23.562), link: T(41.466), catch: T(43.051), act: T(50.245), tick: T(54.312), pull: T(55.48), follow: T(57.191), end: T(58.422) };

const CAM = [
  [0.0, 300, 440, 2.0], [T(5.2), 305, 448, 2.0],                     // P1 the promise, the phone on charge by the pillow
  [T(5.44), 760, 470, 2.0], [T(6.8), 762, 472, 2.0],                 //    the clock: 2 am
  [T(7.0), 540, 600, 1.3], [T(8.2), 540, 602, 1.32],                 //    willpower?
  [T(8.394), 540, 285, 1.55, 'whip'], [T(11.4), 540, 290, 1.57],     // P2 whip up to the title ribbon
  [T(11.6), 540, 960, 1.28], [T(23.3), 540, 965, 1.3],               //    the flipped rule
  [T(23.56), 540, 1195, 1.35], [T(31.7), 540, 1200, 1.37],           // P3 the CUE / REMOVE IT table
  [T(31.92), 540, 1375, 1.3], [T(50.0), 540, 1380, 1.32],            // P4 the study + the catch
  [T(50.25), 540, 1540, 1.25], [T(55.3), 540, 1542, 1.27],           // P5 the action box
  [T(55.48), 540, 1003, 0.93], [DUR, 540, 1003, 0.93]];              // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Every night: "no phone today."');
sub(2.687, 'And the phone?');
sub(3.569, 'By the pillow, on charge.');
sub(5.44, 'Then it is 2 am.');
sub(6.979, 'Is willpower the problem?');
sub(8.394, 'James Clear, in his book Atomic Habits,');
sub(11.571, 'gives a flipped rule.');
sub(12.758, "A good habit's cue -");
sub(14.083, 'keep it in front of you.');
sub(15.042, "A bad habit's cue -");
sub(16.165, 'take it out of sight.');
sub(17.243, 'In his view, people who look disciplined');
sub(20.226, 'fight temptation less -');
sub(21.987, 'they stay away from it more.');
sub(23.562, 'Like: at night,');
sub(25.457, 'charge your phone in another room.');
sub(27.004, 'Want fewer chips?');
sub(28.255, "Don't bring them home.");
sub(29.499, 'And Instagram?');
sub(30.565, 'Take it off your home screen.');
sub(31.922, 'The book has a Vietnam War study.');
sub(34.107, 'About 20% of American soldiers');
sub(36.805, 'had got hooked on heroin.');
sub(38.294, 'They came home,');
sub(39.17, 'the surroundings changed,');
sub(40.134, 'and within a year,');
sub(41.466, 'only 5% got hooked again.');
sub(43.051, "Here's the catch:");
sub(44.125, "removing the cue doesn't erase the habit.");
sub(46.173, 'If the cue comes back,');
sub(47.261, 'the craving can return too.');
sub(48.89, 'So keep it away.');
sub(50.245, 'So tonight,');
sub(51.558, 'pick one bad habit,');
sub(53.256, 'and its cue -');
sub(54.312, 'take it out of sight.');
sub(55.48, 'Fighting with willpower is hard,');
sub(57.191, 'staying away is easy.');
sub(58.422, 'Comment below:');
sub(59.6, 'at night, is your phone');
sub(60.9, 'by the bed, or in another room?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(62.335) + 1.6; });

// ---------- drawings ----------
function chargingPhone(cx, cy, t0) {   // a phone lying by a pillow corner, cable snaking down to a plug
  const pl = rrect(cx - 190, cy + 10, 150, 90, 34);
  FILL(pl, t0); let t = INK_(pl, { closed: true, w: 2.8, amp: 0.9 }, t0, 0.16);
  MRK([pl], { col: GRY, w: 12 }, t, 0.1);
  const ph = rrect(cx - 30, cy - 70, 76, 140, 12);
  FILL(ph, t); dropShadow(ph, 5, 6, t, 0.08, { w: 8 });
  t = INK_(ph, { closed: true, w: 3, amp: 0.4 }, t, 0.14);
  MRK([rrect(cx - 22, cy - 56, 60, 110, 6)], { col: GRY2, w: 12 }, t, 0.12);
  t = INK_(line(cx - 2, cy - 63, cx + 18, cy - 63), { w: 3, amp: 0.1, passes: 1 }, t, 0.04);
  // lightning bolt on screen = charging
  t = INK_([[cx + 14, cy - 26], [cx - 2, cy + 4], [cx + 12, cy + 4], [cx - 2, cy + 34]], { w: 3, amp: 0.2, passes: 1 }, t, 0.1);
  t = INK_(bez([cx + 8, cy + 70], [cx + 10, cy + 120], [cx + 90, cy + 100], [cx + 100, cy + 150], 24), { w: 2.6, amp: 0.3, passes: 1, col: INK2 }, t, 0.12);
  const plug = rrect(cx + 84, cy + 150, 34, 40, 5); FILL(plug, t);
  t = INK_(plug, { closed: true, w: 2.6, amp: 0.3, passes: 1 }, t, 0.06);
  TXT('on charge', cx, cy + 236, 36, { f: 'KB', align: 'center' }, t, 0.3);
  return TXT('right by the pillow', cx, cy + 272, 26, { f: 'PH', align: 'center', col: INK2 }, t + 0.3, 0.5);
}
function clock(cx, cy, t0) {   // a wall clock showing 2:00
  const c = ell(cx, cy, 96, 96, 0, TAU, 80);
  FILL(c, t0); dropShadow(c, 6, 7, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(c, { closed: true, w: 3.2, amp: 0.6 }, t0, 0.22);
  for (let k = 0; k < 12; k++) {
    const a = k / 12 * TAU, r0 = k % 3 ? 82 : 74;
    t = INK_(line(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0, cx + Math.sin(a) * 88, cy - Math.cos(a) * 88), { w: 2.4, amp: 0.1, passes: 1 }, t, 0.02);
  }
  const ah = 2 / 12 * TAU;
  t = INK_(line(cx, cy, cx + Math.sin(ah) * 48, cy - Math.cos(ah) * 48), { w: 5, amp: 0.2, passes: 1 }, t, 0.08);
  t = INK_(line(cx, cy, cx, cy - 72), { w: 3.4, amp: 0.2, passes: 1 }, t, 0.08);
  MRK([ell(cx, cy, 6, 6, 0, TAU, 16)], { col: INKM(0.85), w: 6 }, t, 0.04);
  return TXT('2:00 am', cx, cy + 160, 40, { f: 'KB', align: 'center' }, t, 0.4);
}
function eye(cx, cy, t0, shut) {   // an eye; shut = a closed lid with lashes
  if (shut) {
    let t = INK_(bez([cx - 46, cy - 4], [cx - 20, cy + 22], [cx + 20, cy + 22], [cx + 46, cy - 4], 20), { w: 3, amp: 0.3, passes: 1 }, t0, 0.14);
    for (const dx of [-26, 0, 26]) t = INK_(line(cx + dx, cy + 14, cx + dx * 1.2, cy + 28), { w: 2.4, amp: 0.1, passes: 1 }, t, 0.03);
    return t;
  }
  const top = bez([cx - 46, cy], [cx - 22, cy - 30], [cx + 22, cy - 30], [cx + 46, cy], 20);
  const bot = bez([cx + 46, cy], [cx + 22, cy + 30], [cx - 22, cy + 30], [cx - 46, cy], 20);
  let t = INK_(top.concat(bot.slice(1)), { closed: true, w: 3, amp: 0.4 }, t0, 0.16);
  t = INK_(ell(cx, cy, 14, 14, 0, TAU, 30), { closed: true, w: 2.6, amp: 0.3, passes: 1 }, t, 0.06);
  MRK([ell(cx, cy, 6, 6, 0, TAU, 16)], { col: INKM(0.85), w: 6 }, t, 0.04);
  return t;
}
function row(left, right, y, tL, tR) {   // one CUE -> REMOVE IT line
  TXT(left, 300, y, 30, { f: 'PH', align: 'center', col: INK2 }, tL, 0.6);
  inkArrow([[470, y - 10], [530, y - 12], [592, y - 10]], { w: 3, amp: 0.3, head: 11 }, tR - 0.15, 0.15);
  return TXT(right, 770, y, 30, { f: 'PH', align: 'center' }, tR, 0.6);
}

function buildPage() {
  // P1 hook: the promise, the phone on charge, 2 am
  TXT('"no phone tonight!"', 300, 345, 34, { f: 'PH', align: 'center', col: INK2 }, 0.1, 1.2);
  chargingPhone(300, 470, T(2.7));
  clock(760, 450, T(5.44));
  TXT('willpower?', 540, 790, 48, { f: 'KB', align: 'center' }, T(6.98), 0.6);

  // P2 title + the flipped rule; yellow on OUT OF SIGHT
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.394), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(9.6));
  box(110, 840, 860, 250, T(11.4), 0.45);
  TXT('the rule, flipped', 540, 890, 30, { f: 'PH', align: 'center', col: INK2 }, T(11.57), 0.8);
  TXT('good cue:', 170, 955, 36, { f: 'PH', col: INK2 }, T(12.76), 0.5);
  eye(380, 944, T(13.3));
  TXT('IN FRONT', 450, 960, 46, { f: 'KB' }, T(14.08), 0.6);
  TXT('bad cue:', 170, 1025, 36, { f: 'PH', col: INK2 }, T(15.04), 0.5);
  eye(380, 1012, T(15.6), true);
  swash(442, 756, 1024, T(16.2), 0.3);
  TXT('OUT OF SIGHT', 450, 1030, 46, { f: 'KB' }, T(16.17), 0.8);
  TXT('disciplined = stay away, not fight', 540, 1072, 28, { f: 'PH', align: 'center', col: INK2 }, T(18.0), 1.6);

  // P3 the CUE / REMOVE IT table
  TXT('THE CUE', 300, 1140, 38, { f: 'KB', align: 'center', col: INK2 }, T(23.56), 0.4);
  TXT('REMOVE IT', 770, 1140, 38, { f: 'KB', align: 'center' }, T(24.1), 0.5);
  INK_([[160, 1158], [540, 1161], [920, 1157]], { w: 2.4, amp: 0.6, passes: 1 }, T(24.7), 0.25);
  row('phone by the bed', 'charge it in another room', 1200, T(23.9), T(25.46));
  row('chips at home', "don't bring them home", 1243, T(27.0), T(28.26));
  row('Instagram on home screen', 'off the home screen', 1286, T(29.5), T(30.57));

  // P4 the study + the catch
  TXT('in the book: US soldiers in Vietnam, ~20% hooked on heroin', 540, 1330, 26, { f: 'PH', align: 'center', col: INK2 }, T(31.92), 2.6);
  TXT('back home: only 5% hooked again in 1 yr', 540, 1376, 38, { f: 'KB', align: 'center' }, T(41.47), 1.3);
  TXT('CATCH: the habit is not erased', 540, 1422, 36, { f: 'KB', align: 'center' }, T(43.05), 1.2);
  TXT('cue comes back -> craving can too', 540, 1460, 28, { f: 'PH', align: 'center', col: INK2 }, T(46.17), 1.6);

  // P5 today's move
  box(150, 1484, 780, 128, T(50.245), 0.45);
  const cb = rrect(190, 1502, 52, 52, 8);
  FILL(cb, T(50.7)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(50.7), 0.2);
  TXT('TONIGHT: 1 bad habit, cue gone', 266, 1540, 34, { f: 'KB' }, T(51.56), 1.6);
  TXT('out of sight, out of reach', 266, 1586, 30, { f: 'PH' }, T(53.26), 0.9);
  MST([[197, 1525], [215, 1549], [253, 1491]], { col: YEL, w: 16, amp: 0.8 }, T(54.31), 0.3);
  INK_([[197, 1525], [215, 1549], [253, 1491]], { w: 4, amp: 0.6 }, T(54.36), 0.25);
  sparks(225, 1527, 44, 60, [-2.6, -2.0, -1.4], T(54.6));

  // P6 the closing loop on OUT OF SIGHT
  loop(600, 1015, 186, 34, T(55.7), 0.9);
  TXT('bed or other room?', 680, 1586, 26, { f: 'PH', col: INK2 }, T(58.42), 1.0);
}
