// One Page · Atomic Habits (James Clear) · EP 15/20 — "Reduce friction: the law of least effort".
// Sketchnote page: a new guitar zipped in its cover on top of the almirah, played this month: 0 → don't love music, or
// is it just far away? → title ribbon → Clear's law of least effort: between two paths we usually take the one with
// less effort, so win with ease, not motivation; yellow = LESS FRICTION (the one thing that matters) → our GOOD / BAD
// table: guitar on a stand by the sofa, gym clothes ready by the door; bad habit the other way: phone in another room,
// more friction → the book's Oswald Nuckols (alias, Natchez, Mississippi) resets each room: remote back, cushions
// straight, not just cleaning up but getting ready for next time → catch: easy start, not a small goal → tonight: get
// one thing ready for tomorrow (book on the pillow, shoes at the door) → pull-back poster, loop on LESS FRICTION. No quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 15/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 66.6;
const CUE = { title: T(8.902), box: T(11.655), table: T(21.821), link: T(37.102), catch: T(45.212), act: T(50.146), tick: T(56.8), pull: T(57.798), follow: T(58.9), end: T(59.952) };

const CAM = [
  [0.0, 300, 500, 2.0], [T(3.5), 305, 505, 2.0],                     // P1 the guitar on the almirah
  [T(3.665), 772, 500, 2.0], [T(5.9), 774, 502, 2.0],                //    played this month: 0
  [T(6.026), 540, 620, 1.3], [T(8.7), 540, 626, 1.32],               //    no love for music, or just far away?
  [T(8.902), 540, 380, 1.35, 'whip'], [T(11.45), 540, 384, 1.37],    // P2 whip up to the title ribbon
  [T(11.655), 540, 985, 1.18], [T(21.6), 540, 990, 1.2],             //    law of least effort
  [T(21.821), 540, 1210, 1.2], [T(32.25), 540, 1215, 1.22],          // P3 GOOD / BAD habit table
  [T(32.453), 540, 1415, 1.48], [T(49.95), 540, 1425, 1.5],          // P4 reset the room + the catch
  [T(50.146), 540, 1580, 1.25], [T(57.6), 540, 1582, 1.27],          // P5 the action box
  [T(57.798), 540, 1050, 0.88], [DUR, 540, 1050, 0.88]];             // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'You bought a new guitar,');
sub(1.425, 'zipped it in its cover and put it on top of the cupboard.');
sub(3.665, 'How many times did you play it this month?');
sub(5.386, 'Zero.');
sub(6.026, "You don't love music?");
sub(7.233, 'Or is the guitar just a little too far away?');
sub(8.902, 'James Clear,');
sub(9.818, 'in his book Atomic Habits,');
sub(11.655, 'calls this the law of least effort.');
sub(13.922, 'Between two paths, we usually choose');
sub(16.259, 'the one that takes less effort.');
sub(17.624, "So don't win a habit with motivation - make it easy:");
sub(20.708, 'reduce friction.');
sub(21.821, 'Like:');
sub(22.479, 'take the guitar out of its cover,');
sub(24.186, 'put it on a stand next to the sofa.');
sub(25.766, 'Gym clothes ready by the door the night before.');
sub(28.368, 'And for a bad habit, the opposite:');
sub(30.069, 'phone in another room -');
sub(31.528, 'add friction.');
sub(32.453, 'The book mentions a man,');
sub(34.463, 'Oswald Nuckols from Mississippi.');
sub(37.102, 'He resets every room:');
sub(39.014, 'after TV, the remote goes back,');
sub(41.137, 'cushions straightened.');
sub(42.079, 'Not just cleaning up after a task,');
sub(43.786, 'getting ready for the next one.');
sub(45.212, 'The catch:');
sub(46.283, "easy doesn't mean a small goal -");
sub(48.322, 'just an easy start.');
sub(50.146, 'So tonight, for one habit tomorrow, get one thing ready in advance.');
sub(54.241, 'Like');
sub(54.839, 'a book on your pillow,');
sub(56.134, 'or shoes by the door.');
sub(57.798, 'Less effort,');
sub(58.85, 'clear path.');
sub(59.952, 'Comment below: what stops you -');
sub(62.149, 'laziness, or things kept far away?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(63.885) + 1.2; });

// ---------- drawings ----------
function almirah(cx, cy, t0) {   // a steel almirah with a guitar zipped in its cover lying on top
  const b = rrect(cx - 120, cy - 150, 240, 330, 8);
  FILL(b, t0); dropShadow(b, 8, 9, t0 + 0.2);
  INK_(b, { closed: true, w: 3.6, amp: 0.6 }, t0, 0.18);
  INK_([[cx, cy - 150], [cx + 1, cy + 15], [cx, cy + 180]], { w: 2.6, amp: 0.4, passes: 1 }, t0 + 0.2, 0.1);
  for (const s of [-1, 1]) INK_(rrect(cx + s * 16 - 4, cy - 10, 8, 34, 3), { closed: true, w: 2.4, amp: 0.2, passes: 1 }, t0 + 0.3, 0.05);
  for (const s of [-1, 1]) INK_([[cx + s * 96, cy + 180], [cx + s * 98, cy + 198]], { w: 3, amp: 0.2, passes: 1 }, t0 + 0.35, 0.04);
  // the guitar in its cover, lying flat on top
  const gy = cy - 186;
  const body = ell(cx - 50, gy, 64, 34, 0, TAU, 40), neck = rrect(cx + 4, gy - 11, 130, 22, 8), head = rrect(cx + 128, gy - 16, 34, 32, 8);
  for (const p of [neck, head, body]) FILL(p, T(1.5));
  MRK([body], { col: GRY2, w: 14 }, T(1.6), 0.2); MRK([neck], { col: GRY2, w: 10 }, T(1.75), 0.12); MRK([head], { col: GRY2, w: 10 }, T(1.85), 0.08);
  INK_(body, { closed: true, w: 3.2, amp: 0.5 }, T(1.5), 0.18);
  INK_(neck, { closed: true, w: 3, amp: 0.4 }, T(1.66), 0.1);
  INK_(head, { closed: true, w: 3, amp: 0.4 }, T(1.78), 0.07);
  INK_([[cx - 112, gy + 2], [cx - 40, gy + 6], [cx + 150, gy + 1]], { w: 1.8, amp: 0.3, passes: 1, dash: [6, 6] }, T(2.0), 0.15);   // the zip
  return TXT('cover on', cx + 225, gy + 8, 26, { f: 'PH', align: 'center', col: INK2 }, T(2.3), 0.4);
}
function counter(cx, cy) {   // played this month: 0
  TXT('PLAYED', cx, cy - 40, 40, { f: 'KB', align: 'center' }, T(3.7), 0.35);
  TXT('this month', cx, cy + 4, 30, { f: 'PH', align: 'center', col: INK2 }, T(4.2), 0.4);
  return TXT('0', cx, cy + 120, 96, { f: 'KB', align: 'center' }, T(5.4), 0.3);
}
function remote(cx, cy, t0) {   // a TV remote back on its stand
  const st = rrect(cx - 50, cy + 44, 100, 18, 4);
  FILL(st, t0); MRK([st], { col: GRY, w: 10 }, t0 + 0.05, 0.06); INK_(st, { closed: true, w: 2.6, amp: 0.3, passes: 1 }, t0, 0.06);
  const r = rrect(cx - 18, cy - 40, 36, 84, 10);
  FILL(r, t0 + 0.1); MRK([r], { col: GRY2, w: 10 }, t0 + 0.15, 0.08); INK_(r, { closed: true, w: 2.8, amp: 0.3 }, t0 + 0.1, 0.08);
  for (let k = 0; k < 3; k++) INK_(ell(cx, cy - 22 + k * 20, 5, 5, 0, TAU, 12), { closed: true, w: 2, amp: 0.1, passes: 1 }, t0 + 0.25 + k * 0.04, 0.03);
  return t0 + 0.4;
}
function cushion(cx, cy, t0) {   // a plumped, straight cushion
  const c = rrect(cx - 62, cy - 34, 124, 72, 26);
  FILL(c, t0); dropShadow(c, 6, 7, t0 + 0.12, 0.1);
  MRK([c], { col: GRY, w: 12 }, t0 + 0.1, 0.1);
  INK_(c, { closed: true, w: 3, amp: 0.5 }, t0, 0.12);
  return INK_([[cx - 40, cy + 2], [cx, cy - 4], [cx + 40, cy + 2]], { w: 1.8, amp: 0.3, passes: 1, col: INK2 }, t0 + 0.15, 0.08);
}

function buildPage() {
  // P1 hook: the guitar zipped up on the almirah, played this month: 0
  almirah(300, 520, 0.1);
  counter(772, 420);
  TXT("don't love music?", 540, 772, 46, { f: 'KB', align: 'center' }, T(6.03), 0.7);
  TXT('or is it just too far away?', 540, 816, 30, { f: 'PH', align: 'center', col: INK2 }, T(7.23), 0.9);

  // P2 title + the law of least effort; yellow on LESS FRICTION
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.902), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(9.9));
  box(120, 860, 840, 250, T(11.4), 0.45);
  TXT('LAW OF LEAST EFFORT', 540, 925, 50, { f: 'KB', align: 'center' }, T(11.66), 1.6);
  TXT('two paths? we pick the one that takes less effort', 540, 972, 26, { f: 'PH', align: 'center', col: INK2 }, T(13.92), 2.6);
  TXT('more motivation', 300, 1036, 32, { f: 'PH', align: 'center', col: INK2 }, T(17.7), 0.8);
  INK_([[200, 1026], [300, 1023], [402, 1027]], { w: 3.4, amp: 0.4, passes: 1 }, T(18.9), 0.2);   // struck out
  swash(615, 905, 1032, T(20.75), 0.35);
  TXT('LESS FRICTION', 760, 1040, 50, { f: 'KB', align: 'center' }, T(20.71), 0.7);
  TXT('make it easy', 760, 1086, 26, { f: 'PH', align: 'center' }, T(21.2), 0.5);
  inkArrow([[430, 1032], [480, 1028], [540, 1031]], { w: 3, amp: 0.3, head: 11 }, T(20.4), 0.15);

  // P3 the GOOD / BAD table
  TXT('GOOD HABIT', 290, 1150, 38, { f: 'KB', align: 'center' }, T(21.9), 0.4);
  TXT('BAD HABIT', 780, 1150, 38, { f: 'KB', align: 'center', col: INK2 }, T(28.4), 0.4);
  INK_([[150, 1166], [540, 1169], [930, 1165]], { w: 2.4, amp: 0.6, passes: 1 }, T(22.1), 0.25);
  INK_([[540, 1176], [541, 1225], [540, 1272]], { w: 2, amp: 0.4, passes: 1, col: INK2 }, T(22.2), 0.15);
  bullet(132, 1200, T(22.5)); TXT('guitar on a stand by the sofa', 300, 1208, 26, { f: 'PH', align: 'center' }, T(22.5), 1.6);
  bullet(132, 1244, T(25.8)); TXT('gym clothes ready by the door', 300, 1252, 26, { f: 'PH', align: 'center' }, T(25.8), 1.6);
  TXT('phone in another room', 780, 1208, 26, { f: 'PH', align: 'center', col: INK2 }, T(30.07), 1.0);
  TXT('= more friction', 780, 1252, 28, { f: 'KB', align: 'center', col: INK2 }, T(31.53), 0.6);

  // P4 reset the room + the catch
  TXT('in the book: Oswald Nuckols, Mississippi', 540, 1306, 26, { f: 'PH', align: 'center', col: INK2 }, T(32.6), 2.4);
  TXT('RESET THE ROOM', 540, 1356, 42, { f: 'KB', align: 'center' }, T(37.1), 0.8);
  remote(300, 1420, T(39.05));
  TXT('remote back', 300, 1508, 24, { f: 'PH', align: 'center', col: INK2 }, T(39.6), 0.6);
  cushion(780, 1424, T(41.15));
  TXT('cushions straight', 780, 1508, 24, { f: 'PH', align: 'center', col: INK2 }, T(41.5), 0.6);
  TXT('not just clean up', 540, 1420, 26, { f: 'PH', align: 'center', col: INK2 }, T(42.1), 0.9);
  TXT('ready for next time', 540, 1462, 30, { f: 'KB', align: 'center' }, T(43.8), 0.9);
  TXT('CATCH: an easy start, not a small goal', 540, 1550, 26, { f: 'PH', align: 'center' }, T(45.25), 1.8);

  // P5 tonight's move
  box(150, 1572, 780, 112, T(50.146), 0.45);
  const cb = rrect(188, 1590, 50, 50, 8);
  FILL(cb, T(50.5)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(50.5), 0.2);
  TXT('TONIGHT: ready 1 thing for tomorrow', 260, 1624, 34, { f: 'KB' }, T(50.7), 2.6);
  TXT('book on pillow · shoes at door', 260, 1664, 28, { f: 'PH' }, T(54.3), 2.0);
  MST([[195, 1612], [213, 1636], [251, 1578]], { col: YEL, w: 16, amp: 0.8 }, T(56.8), 0.3);
  INK_([[195, 1612], [213, 1636], [251, 1578]], { w: 4, amp: 0.6 }, T(56.85), 0.25);
  sparks(223, 1614, 44, 60, [-2.6, -2.0, -1.4], T(57.1));

  // P6 the closing loop on LESS FRICTION
  loop(760, 1046, 170, 46, T(58.3), 0.9);
  TXT('lazy or far away?', 680, 1664, 26, { f: 'PH', col: INK2 }, T(62.15), 1.0);
}
