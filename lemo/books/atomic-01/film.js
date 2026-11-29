// One Page · Atomic Habits (James Clear) · EP 01/20 — "1% better every day" (1.01^365 ≈ 37.8, 0.99^365 ≈ 0.03).
// Sketchnote page: gym hook → title ribbon → compounding chart (yellow = the 1% curve) → 2 pages a day → the down
// curve and the catch → today's 2-minute habit → pull-back poster. Our own words; one short attributed quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 01/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 56.8;
const CUE = { title: T(7.84), chart: T(11.2), pages: T(18.82), down: T(28.33), act: T(39.48), tick: T(45.65), pull: T(46.83), follow: T(50.7), end: T(54.2) };

const CAM = [
  [0.0, 215, 455, 2.5], [T(2.9), 250, 470, 2.25],                 // P1 close on the dumbbell
  [T(3.6), 560, 470, 1.75], [T(6.3), 580, 475, 1.7],              //    pan with the arrow to the mirror
  [T(6.9), 530, 480, 1.36], [T(7.6), 530, 480, 1.35],              //    the whole hook block
  [T(8.1), 540, 230, 1.55, 'whip'], [T(10.2), 540, 235, 1.6],      // P2 whip up to the title ribbon
  [T(11.1), 540, 850, 1.24], [T(18.4), 540, 855, 1.27],            //    the chart, slow push while the curve grows
  [T(19.2), 540, 1210, 1.3], [T(27.9), 540, 1215, 1.34],           // P3 pan down to the pages sum
  [T(28.8), 540, 850, 1.24], [T(39.1), 540, 855, 1.28],            // P4 back up to the chart: the down curve
  [T(40.0), 540, 1448, 1.3], [T(46.5), 540, 1450, 1.36],           // P5 the action box
  [T(49.0), 540, 940, 1.0], [DUR, 540, 940, 1.0]];                 // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Day one at the gym.');
sub(1.215, 'You think: a fit body in one month.');
sub(3.41, '3 weeks later, the mirror looks the same. You quit.');
sub(6.52, 'Sound familiar?');
sub(7.84, "James Clear's Atomic Habits shows a simple math.");
sub(11.22, 'Get just 1% better every day,');
sub(12.89, 'and by the end of the year,');
sub(15.28, "you're about 37 times better.");
sub(18.82, 'Imagine reading just 2 pages a day.');
sub(21.32, 'In one day, it feels like nothing.');
sub(23.27, 'But in a year: 700+ pages.');
sub(26.56, "That's two or three whole books.");
sub(28.33, 'The opposite is true too.');
sub(29.65, '1% worse every day,');
sub(31.19, "and by year's end, you're close to zero.");
sub(34.38, 'The catch: at the start, both paths look the same.');
sub(37.74, 'The difference shows up with time.');
sub(39.48, 'So today, do just one thing.');
sub(41.48, 'Pick a tiny habit that takes 2 minutes,');
sub(44.70, 'and start it today.');
sub(46.83, '1% feels small,');
sub(48.29, "but over a year, it's everything.");
sub(50.70, "Comment below: what's your 1%?");
sub(53.27, 'Reading, or a walk?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(54.23) + 1.2; });

// ---------- drawings ----------
function dumbbell(cx, cy, s, t0) {
  INK_(line(cx - 70 * s, cy, cx + 70 * s, cy), { w: 4, amp: 0.8 }, t0, 0.3);
  let t = t0 + 0.3;
  for (const sd of [-1, 1]) {
    for (const [dx, w, h] of [[52, 22, 92], [80, 18, 66]]) {
      const p = rrect(cx + sd * dx * s - w * s / 2, cy - h * s / 2, w * s, h * s, 6 * s);
      FILL(p, t); MRK([p], { col: GRY2, w: 10 }, t + 0.18, 0.14);
      t = INK_(p, { closed: true, w: 3, amp: 0.8 }, t, 0.2);
    }
  }
  dropShadow(rrect(cx - 92 * s, cy - 46 * s, 184 * s, 92 * s, 10), 6, 7, t, 0.12, { w: 8 });
  return t + 0.1;
}
function mirror(cx, cy, t0) {
  const fr = ell(cx, cy, 62, 82, 0, TAU, 80);
  FILL(fr, t0);
  let t = INK_(fr, { closed: true, w: 3.4, amp: 1.2 }, t0, 0.4);
  MRK([fr, ell(cx - 10, cy - 8, 60, 80, 0, TAU, 80)], { col: GRY, w: 12, ang: 0.8 }, t, 0.2);
  t = INK_([[cx - 40, cy + 125], [cx, cy + 82], [cx + 40, cy + 125]], { w: 3, amp: 0.8 }, t, 0.22);
  // the same tired figure in the glass
  t = INK_(ell(cx, cy - 34, 14, 14, 0, TAU, 30), { closed: true, w: 2.6, amp: 0.5 }, t, 0.15);
  t = INK_([[cx, cy - 20], [cx, cy + 28]], { w: 2.6, amp: 0.5 }, t, 0.1);
  t = INK_([[cx - 22, cy + 8], [cx, cy - 6], [cx + 22, cy + 8]], { w: 2.6, amp: 0.5 }, t, 0.12);
  t = INK_([[cx - 16, cy + 58], [cx, cy + 28], [cx + 16, cy + 58]], { w: 2.6, amp: 0.5 }, t, 0.12);
  return INK_(bez([cx - 6, cy - 28], [cx - 2, cy - 31], [cx + 2, cy - 31], [cx + 6, cy - 28]), { w: 2, amp: 0.2, passes: 1 }, t, 0.06);
}
function openBook(cx, cy, t0) {
  const L = [[cx, cy - 34], [cx - 78, cy - 50], [cx - 82, cy + 34], [cx, cy + 48]], R = [[cx, cy - 34], [cx + 78, cy - 50], [cx + 82, cy + 34], [cx, cy + 48]];
  let t = t0;
  for (const p of [L, R]) { FILL(p, t); t = INK_(p, { closed: true, w: 3, amp: 0.9 }, t, 0.22); }
  dropShadow(L.concat(R.slice(1).reverse()), 7, 8, t, 0.12, { w: 9 });
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const y = cy - 22 + i * 20; t = INK_(line(cx + sd * 14, y + 2, cx + sd * 62, y - 6), { w: 2, amp: 0.4, passes: 1, col: INK2 }, t, 0.05); }
  return t;
}
function bookStack(cx, cy, t0) {
  let t = t0;
  [[-8, 40, 150], [10, 0, 136], [-2, -40, 144]].forEach(([dx, dy, w]) => {
    const p = rrect(cx + dx - w / 2, cy + dy - 17, w, 34, 5);
    FILL(p, t); MRK([p], { col: GRY, w: 12 }, t + 0.14, 0.12);
    t = INK_(p, { closed: true, w: 3, amp: 0.8 }, t, 0.18);
    INK_(line(cx + dx - w / 2 + 18, cy + dy - 17, cx + dx - w / 2 + 18, cy + dy + 17), { w: 2, amp: 0.3, passes: 1 }, t - 0.05, 0.05);
  });
  dropShadow(rrect(cx - 82, cy - 57, 164, 114, 6), 7, 8, t, 0.12, { w: 9 });
  return t;
}
// chart geometry: origin (200, 1010), 365 days → 660 px; values sketched (start level 40 px, 37.8 → 250 px)
const OX = 200, OY = 1010, XW = 640;
const upY = d => OY - (40 + (Math.pow(1.01, d) - 1) / 36.78 * 210), dnY = d => OY - 40 * Math.pow(0.99, d) - 1;
const curve = f => { const p = []; for (let d = 0; d <= 365; d += 5) p.push([OX + d / 365 * XW, f(d)]); return p; };

let P37 = null;
function buildPage() {
  // P1 hook: day one at the gym → three weeks → the mirror
  dumbbell(205, 455, 1.05, 0.15);
  TXT('DAY 1', 205, 572, 40, { f: 'KB', align: 'center' }, T(1.25));
  TXT('"fit in a month!"', 205, 612, 28, { f: 'PH', align: 'center', col: INK2 }, T(1.9));
  inkArrow([[318, 470], [380, 452], [450, 466]], { w: 3, amp: 0.9 }, T(3.45), 0.35);
  TXT('3 weeks', 385, 430, 26, { f: 'PH', align: 'center', col: INK2 }, T(3.7));
  mirror(570, 440, T(3.95));
  TXT('DAY 21', 570, 600, 40, { f: 'KB', align: 'center' }, T(5.0));
  TXT('no change. quit.', 570, 636, 26, { f: 'PH', align: 'center', col: INK2 }, T(5.5));
  TXT('Sound', 825, 450, 44, { f: 'KB', align: 'center' }, T(6.55));
  TXT('familiar?', 825, 502, 44, { f: 'KB', align: 'center' }, T(6.9));

  // P2 title + the 1% curve
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(7.9), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(8.95));
  box(120, 660, 840, 400, T(10.2), 0.45);
  TXT('"Habits are the compound interest of self-improvement."', 540, 715, 25, { f: 'PH', align: 'center', col: INK2 }, T(10.5), 1.2);
  TXT('- James Clear, Atomic Habits', 540, 748, 22, { f: 'PH', align: 'center', col: INK2 }, T(11.6), 0.6);
  INK_([[OX, OY], [OX + XW + 50, OY]], { w: 3, amp: 0.7 }, T(11.2), 0.3);
  arrowHead(OX + XW + 50, OY, 0, 12, {}, T(11.5));
  TXT('1 year', OX + XW + 30, OY + 34, 24, { f: 'PH', align: 'center', col: INK2 }, T(11.6));
  TXT('day 1', OX, OY + 34, 24, { f: 'PH', align: 'center', col: INK2 }, T(11.7));
  const up = curve(upY);
  MST(up, { col: YEL, w: 18, amp: 1 }, T(11.6), 4.1);
  INK_(up, { w: 3.4, amp: 0.8 }, T(11.5), 4.1);
  TXT('+1% a day', 395, 935, 26, { f: 'PH', align: 'center' }, T(12.0));
  const r1 = runTxt([['1.01', 'KB', 42], ['365', 'PH', 24, 1], [' ≈ 37.8', 'KB', 42]], 700, 800, { align: 'right' }, T(15.3));
  P37 = r1.spans[2];
  swash(P37[0] + 30, P37[1], 812, T(16.7), 0.35);

  // P3 two pages a day
  TXT('1 day = nothing', 230, 1125, 26, { f: 'PH', align: 'center', col: INK2 }, T(21.4));
  openBook(230, 1200, T(18.9));
  TXT('2 pages / day', 230, 1295, 30, { f: 'PH', align: 'center' }, T(19.9));
  TXT('× 365', 410, 1165, 28, { f: 'PH', align: 'center', col: INK2 }, T(23.1));
  fatArrow(345, 1205, 480, T(23.3));
  TXT('730+', 600, 1228, 70, { f: 'KB', align: 'center' }, T(23.9), 0.7);
  TXT('pages', 600, 1278, 30, { f: 'PH', align: 'center' }, T(24.7));
  swash(532, 668, 1240, T(25.4), 0.3);
  inkArrow([[690, 1205], [745, 1205]], { w: 3, amp: 0.6 }, T(26.6), 0.15);
  bookStack(860, 1195, T(26.75));
  TXT('≈ 2-3 books', 860, 1295, 30, { f: 'PH', align: 'center' }, T(27.3));

  // P4 the down curve and the catch
  INK_(curve(dnY), { w: 3, amp: 0.7, col: INK2, dash: [14, 9] }, T(29.7), 2.8);
  TXT('-1% a day', 420, 990, 26, { f: 'PH', align: 'center', col: INK2 }, T(30.3));
  runTxt([['0.99', 'KB', 34], ['365', 'PH', 20, 1], [' ≈ 0.03', 'KB', 34]], 830, 990, { align: 'right', col: INK2 }, T(32.6));
  TXT('same at the start', 300, 900, 26, { f: 'PH', align: 'center' }, T(34.5));
  inkArrow([[260, 912], [236, 950]], { w: 2.6, amp: 0.5, head: 11 }, T(35.6), 0.15);
  INK_([[872, 790], [872, 990]], { w: 3, amp: 0.5 }, T(37.8), 0.25);
  arrowHead(872, 790, -Math.PI / 2, 11, {}, T(38.05));
  arrowHead(872, 990, Math.PI / 2, 11, {}, T(38.1));
  TXT('the gap = time', 836, 935, 26, { f: 'PH', align: 'right' }, T(38.0));

  // P5 today's one thing
  box(150, 1365, 780, 165, T(39.55), 0.45);
  const cb = rrect(205, 1395, 52, 52, 8);
  FILL(cb, T(41.4)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(41.4), 0.2);
  TXT('TODAY: one 2-minute habit', 285, 1436, 42, { f: 'KB' }, T(41.7), 1.4);
  MST([[212, 1418], [230, 1442], [268, 1384]], { col: YEL, w: 16, amp: 0.8 }, T(45.65), 0.3);
  INK_([[212, 1418], [230, 1442], [268, 1384]], { w: 4, amp: 0.6 }, T(45.7), 0.25);
  sparks(240, 1420, 44, 60, [-2.6, -2.0, -1.4], T(46.0));

  // P6 the closing loop on 37.8 + the question
  loop((P37[0] + P37[1]) / 2 + 12, 787, (P37[1] - P37[0]) / 2 + 6, 36, T(47.3), 0.9);
  TXT('Comment: reading or a walk?', 285, 1497, 32, { f: 'PH', col: INK2 }, T(50.8), 1.2);
}
