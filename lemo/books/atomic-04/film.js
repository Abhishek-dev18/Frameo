// One Page · Atomic Habits (James Clear) · EP 04/20 — "Identity-based habits: 'I am a reader' vs 'I have to read a book'".
// Sketchnote page: a plate of laddoos at a wedding, two friends say no in two ways ("on a diet" vs "I don't eat
// sweets") → title ribbon → three rings (results / habits / identity), the yellow core = the one thing that matters →
// goal "I have to finish this book" vs identity "I am a reader" → every action is a vote (yellow tally), the catch:
// "weak at maths" collects votes too → today: write "I am a ___" + cast one small vote → pull-back poster, loop on the
// identity core. Our own words and our own example; no quote from the book.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 04/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 64.1;
const CUE = { title: T(8.85), box: T(12.45), exam: T(21.75), catch: T(36.2), arrow: T(32.6), act: T(43.44), tick: T(48.2), pull: T(53.74), follow: T(56.74), end: T(59.6) };

const CAM = [
  [0.0, 240, 480, 2.2], [T(1.2), 250, 482, 2.15],                 // P1 close on the laddoo plate
  [T(2.0), 560, 510, 1.24], [T(8.4), 560, 522, 1.22],              //    the two friends, the question
  [T(8.85), 540, 290, 1.55, 'whip'], [T(12.1), 540, 295, 1.57],     // P2 whip up to the title ribbon
  [T(12.6), 540, 875, 1.25], [T(21.3), 540, 880, 1.29],            //    the three rings, slow push
  [T(21.75), 540, 1190, 1.3], [T(30.6), 540, 1192, 1.33],          // P3 goal vs identity
  [T(31.05), 540, 1335, 1.4], [T(43.0), 540, 1337, 1.42],          // P4 votes + the catch
  [T(43.44), 540, 1466, 1.3], [T(53.3), 540, 1468, 1.35],          // P5 the action box
  [T(54.6), 540, 962, 1.0], [DUR, 540, 962, 1.0]];                 // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Two friends at a wedding.');
sub(1.352, 'Both are offered sweets.');
sub(2.915, "One says: 'No thanks, I'm on a diet.'");
sub(5.071, "The other says: 'I don't eat sweets.'");
sub(7.103, 'A month later, whose habit is still alive?');
sub(8.854, 'James Clear, in his book Atomic Habits, says:');
sub(12.449, 'most people start with the result - what they want.');
sub(15.793, 'But real change starts with identity:');
sub(19.427, 'what you believe about yourself.');
sub(21.746, "'I have to finish this book' - that's a goal.");
sub(25.123, "But 'I am a reader' - that's an identity.");
sub(27.642, 'A reader reads 2 pages a day,');
sub(29.448, "because that's what readers do.");
sub(31.053, 'Why does it work?');
sub(32.585, 'Every small action is a vote');
sub(33.81, 'for the person you want to become.');
sub(36.218, "But there's a catch.");
sub(37.694, "'I'm weak at maths' is an identity too,");
sub(41.289, 'and it wins a vote every day.');
sub(43.438, 'So today, write one line:');
sub(45.348, "'I am a ____.'");
sub(47.562, 'Then cast one small vote for it:');
sub(50.001, '2 pages, 10 push-ups,');
sub(52.137, 'or 5 minutes of practice.');
sub(53.739, 'A goal says what to get;');
sub(55.59, 'an identity says who to become.');
sub(56.743, 'Comment below:');
sub(57.683, "'I'm trying' or 'I am' - which one are you?");
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(61.62) + 1.4; });

// ---------- drawings ----------
function laddooPlate(cx, cy, t0) {   // a steel plate with five round sweets
  const pl = ell(cx, cy + 34, 110, 30, 0, TAU, 80);
  FILL(pl, t0); let t = INK_(pl, { closed: true, w: 3, amp: 0.8 }, t0, 0.2);
  t = INK_(ell(cx, cy + 34, 86, 20, 0, TAU, 70), { closed: true, w: 1.8, amp: 0.4, passes: 1, col: INK2 }, t, 0.1);
  dropShadow(pl, 7, 8, t, 0.1, { w: 9 });
  for (const [dx, dy] of [[-50, 20], [0, 22], [50, 20], [-25, -14], [25, -14]]) {
    const c = ell(cx + dx, cy + dy, 25, 25, 0, TAU, 40);
    FILL(c, t); MRK([c], { col: GRYD, w: 11, ang: 0.8 }, t + 0.08, 0.1);
    t = INK_(c, { closed: true, w: 3, amp: 0.5 }, t, 0.12);
    INK_(ell(cx + dx - 8, cy + dy - 9, 5, 3, 0, TAU, 12), { closed: true, w: 1.6, amp: 0.1, passes: 1 }, t, 0.03);
  }
  return t;
}
function head(cx, cy, t0, s = 1) {   // a tiny person: round head + shoulders
  const h = ell(cx, cy, 12 * s, 12 * s, 0, TAU, 30), sh = ell(cx, cy + 34 * s, 22 * s, 16 * s, Math.PI, TAU, 30);
  FILL(h, t0);
  const t = INK_(h, { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t0, 0.06);
  return INK_(sh, { w: 2.4, amp: 0.3, passes: 1 }, t, 0.06);
}
function bubble(x, y, w, h, tx, ty, t0) {   // speech bubble with a tail to (tx, ty)
  const p = rrect(x, y, w, h, 22);
  FILL(p, t0); let t = INK_(p, { closed: true, w: 2.8, amp: 0.7 }, t0, 0.2);
  const bx = x + w / 2;
  FILL([[bx - 16, y + h - 2], [tx, ty], [bx + 12, y + h - 2]], t);
  return INK_([[bx - 16, y + h], [tx, ty], [bx + 12, y + h]], { w: 2.6, amp: 0.4 }, t, 0.1);
}
function book(cx, cy, t0, s = 1) {   // an open book (blank pages, a few lines)
  const L = [[cx, cy - 30 * s], [cx - 70 * s, cy - 40 * s], [cx - 70 * s, cy + 30 * s], [cx, cy + 40 * s]], R = L.map(([x, y]) => [2 * cx - x, y]);
  let t = t0;
  for (const p of [L, R]) { FILL(p, t); t = INK_(p, { closed: true, w: 3, amp: 0.6 }, t, 0.16); }
  MRK([L], { col: GRY, w: 12, ang: 0.8 }, t, 0.1);
  for (let i = 0; i < 3; i++) { INK_(line(cx - 58 * s, cy + (-20 + i * 18) * s, cx - 12 * s, cy + (-14 + i * 18) * s), { w: 1.6, amp: 0.2, passes: 1, col: INK2 }, t, 0.05); INK_(line(cx + 12 * s, cy + (-14 + i * 18) * s, cx + 58 * s, cy + (-20 + i * 18) * s), { w: 1.6, amp: 0.2, passes: 1, col: INK2 }, t + 0.05, 0.05); }
  return t + 0.15;
}
function rings(cx, cy, t0) {   // three layers: results (outer), habits (middle), identity (core)
  let t = t0;
  for (const [r, m] of [[130, GRY], [88, GRY2], [50, null]]) {
    const c = ell(cx, cy, r, r, 0, TAU, 90);
    FILL(c, t); if (m) MRK([c], { col: m, w: 12 }, t + 0.1, 0.14);
    t = INK_(c, { closed: true, w: 3, amp: 0.8 }, t, 0.2);
  }
  TXT('results', cx, cy - 100, 26, { f: 'PH', align: 'center', col: INK2 }, t);
  TXT('habits', cx, cy - 58, 26, { f: 'PH', align: 'center', col: INK2 }, t + 0.3);
  return t + 0.5;
}
function ballot(cx, cy, t0) {   // a ballot box with a slip going in
  const b = rrect(cx - 42, cy - 22, 84, 56, 6);
  FILL(b, t0); MRK([b], { col: GRY2, w: 12 }, t0 + 0.15, 0.12);
  let t = INK_(b, { closed: true, w: 3, amp: 0.6 }, t0, 0.18);
  t = INK_(line(cx - 20, cy - 10, cx + 20, cy - 10), { w: 4, amp: 0.2 }, t, 0.06);
  const s = [[cx - 12, cy - 12], [cx - 14, cy - 44], [cx + 14, cy - 46], [cx + 12, cy - 12]];
  FILL(s, t); t = INK_(s, { closed: true, w: 2.4, amp: 0.4 }, t, 0.12);
  return INK_([[cx - 6, cy - 32], [cx, cy - 24], [cx + 8, cy - 38]], { w: 2.4, amp: 0.3 }, t, 0.06);
}
function tally(x0, y0, t0, n = 5, col = YEL, gap = 0.22) {   // 4 strokes + a slash
  let t = t0;
  for (let i = 0; i < Math.min(n, 4); i++) {
    const p = line(x0 + i * 18, y0, x0 + i * 18 + 2, y0 + 46);
    if (col) MST(p, { col, w: 12, amp: 0.6 }, t + 0.03, 0.08);
    INK_(p, { w: 3, amp: 0.4 }, t, 0.07); t += gap;
  }
  if (n > 4) { const p = line(x0 - 10, y0 + 36, x0 + 66, y0 + 8); if (col) MST(p, { col, w: 12, amp: 0.6 }, t + 0.03, 0.08); INK_(p, { w: 3, amp: 0.4 }, t, 0.1); t += gap; }
  return t;
}

function buildPage() {
  // P1 hook: laddoos at a wedding → two friends, two ways to say no → whose habit lasts?
  laddooPlate(240, 470, 0.15);
  TXT('wedding sweets', 240, 568, 28, { f: 'PH', align: 'center', col: INK2 }, T(1.4));
  head(520, 520, T(1.5), 1.3); head(815, 520, T(1.7), 1.3);
  bubble(400, 372, 240, 66, 505, 492, T(2.95));
  TXT("I'm on a diet...", 520, 414, 28, { f: 'PH', align: 'center' }, T(3.4), 0.8);
  bubble(670, 372, 290, 66, 800, 492, T(5.1));
  TXT("I don't eat sweets.", 815, 414, 30, { f: 'KB', align: 'center' }, T(5.5), 0.9);
  TXT('trying', 520, 600, 26, { f: 'PH', align: 'center', col: INK2 }, T(4.5));
  TXT('who I am', 815, 600, 26, { f: 'PH', align: 'center', col: INK2 }, T(6.4));
  TXT('A month later, whose habit lasts?', 560, 676, 40, { f: 'KB', align: 'center' }, T(7.15), 1.1);

  // P2 title + three rings, the yellow identity core is the one thing that matters
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.85), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(9.9));
  box(110, 720, 860, 320, T(12.45), 0.45);
  rings(720, 880, T(12.9));
  TXT('most people', 305, 800, 30, { f: 'PH', align: 'center', col: INK2 }, T(13.0));
  TXT('start: RESULT', 305, 842, 36, { f: 'KB', align: 'center' }, T(13.9), 0.7);
  inkArrow([[440, 830], [540, 790], [612, 790]], { w: 3, amp: 0.3, head: 13 }, T(14.9), 0.25);
  const core = ell(720, 880, 50, 50, 0, TAU, 60);
  MRK([core], { col: YEL, w: 16 }, T(16.6), 0.35);
  TXT('identity', 720, 888, 25, { f: 'KB', align: 'center' }, T(16.9), 0.5);
  TXT('real change', 305, 920, 30, { f: 'PH', align: 'center', col: INK2 }, T(15.9));
  TXT('starts: IDENTITY', 305, 962, 36, { f: 'KB', align: 'center' }, T(16.7), 0.8);
  inkArrow([[470, 950], [570, 930], [664, 900]], { w: 3, amp: 0.3, head: 13 }, T(17.6), 0.25);
  TXT('= what you believe about you', 305, 1002, 24, { f: 'PH', align: 'center', col: INK2 }, T(19.5));
  swash(705, 925, 432, T(17.2), 0.3);   // the identity answer in P1 gets its yellow

  // P3 goal vs identity
  book(330, 1140, T(21.8), 0.8);
  TXT("'I have to finish this book'", 330, 1212, 26, { f: 'PH', align: 'center' }, T(22.3), 1.2);
  TXT('= a goal', 330, 1246, 26, { f: 'PH', align: 'center', col: INK2 }, T(24.6));
  INK_(line(545, 1100, 545, 1250), { w: 2, amp: 0.6, col: INK2, dash: [10, 8] }, T(24.9), 0.2);
  head(760, 1130, T(25.15), 1.2);
  TXT("'I am a reader'", 760, 1212, 36, { f: 'KB', align: 'center' }, T(25.3), 0.9);
  swash(650, 870, 1222, T(26.3), 0.3);
  TXT('= an identity', 760, 1246, 26, { f: 'PH', align: 'center', col: INK2 }, T(26.2));
  TXT('reads 2 pages a day - because readers read', 540, 1284, 28, { f: 'PH', align: 'center' }, T(27.7), 1.6);

  // P4 every action is a vote; the catch: the wrong identity collects votes too
  ballot(170, 1330, T(31.1));
  TXT('every action = 1 vote', 240, 1344, 34, { f: 'KB' }, T(32.6), 1.0);
  tally(650, 1306, T(33.8));
  tally(760, 1306, T(34.9), 3);
  TXT("catch: 'I'm weak at maths' collects votes too", 540, 1380, 26, { f: 'PH', align: 'center', col: INK2 }, T(37.7), 1.4);

  // P5 today's one thing
  box(150, 1400, 780, 156, T(43.44), 0.45);
  const cb = rrect(190, 1420, 52, 52, 8);
  FILL(cb, T(44.4)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(44.4), 0.2);
  TXT("TODAY: write 'I am a ___'", 266, 1460, 38, { f: 'KB' }, T(44.45), 1.6);
  TXT('+ 1 small vote: 2 pages / 10 push-ups', 266, 1502, 28, { f: 'PH' }, T(48.4), 1.6);
  MST([[197, 1443], [215, 1467], [253, 1409]], { col: YEL, w: 16, amp: 0.8 }, T(48.2), 0.3);
  INK_([[197, 1443], [215, 1467], [253, 1409]], { w: 4, amp: 0.6 }, T(48.25), 0.25);
  sparks(225, 1445, 44, 60, [-2.6, -2.0, -1.4], T(48.55));

  // P6 the closing loop on the identity core + the question
  loop(720, 884, 70, 66, T(55.2), 0.9);
  sparks(800, 810, 40, 62, [-1.9, -1.3, -0.7], T(56.1));
  TXT("Comment: 'trying' or 'I am'?", 266, 1540, 28, { f: 'PH', col: INK2 }, T(57.8), 1.2);
}
