// One Page · Atomic Habits (James Clear) · EP 09/20 — "Environment design: what's in sight becomes the habit".
// Sketchnote page: the gym bag shut in the cupboard, the phone right by the pillow - and then "no motivation"? → title
// ribbon → Clear: motivation is overrated, what sits in front of your eyes becomes the habit, environment often beats
// willpower (yellow = IN SIGHT, the one thing that matters) → our examples in a HIDDEN / IN SIGHT table: guitar from
// the corner onto a stand, a water bottle on the desk, fruit on the table instead of hidden in the fridge → the
// study in the book: a hospital cafeteria put water by every counter, told no one, water sales up ~26% in 3 months
// (Thorndike et al., Massachusetts General Hospital) → the catch: one space, one use (a bed for work + food + reels
// confuses the brain) → today: put one habit's thing in sight, tonight → pull-back poster, loop on IN SIGHT.
// Our own words and examples; one attributed quote (Clear's chapter-title phrase "motivation is overrated").
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 09/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 65.6;
const CUE = { title: T(6.326), box: T(10.012), exam: T(18.227), link: T(38.253), catch: T(42.435), act: T(49.831), tick: T(53.874), pull: T(56.597), follow: T(58.2), end: T(60.378) };

const CAM = [
  [0.0, 300, 470, 2.0], [T(1.9), 305, 472, 2.0],                     // P1 the cupboard, bag shut inside
  [T(2.3), 760, 470, 2.0], [T(4.6), 762, 472, 2.0],                  //    the phone by the pillow
  [T(5.0), 540, 560, 1.3], [T(6.0), 540, 562, 1.32],                 //    no motivation?
  [T(6.326), 540, 285, 1.55, 'whip'], [T(9.6), 540, 290, 1.57],      // P2 whip up to the title ribbon
  [T(10.0), 540, 900, 1.28], [T(17.8), 540, 905, 1.3],               //    in sight = the habit
  [T(18.2), 540, 1180, 1.35], [T(30.7), 540, 1185, 1.37],            // P3 the HIDDEN / IN SIGHT table
  [T(31.0), 540, 1365, 1.3], [T(49.4), 540, 1370, 1.32],             // P4 the study + the catch
  [T(49.8), 540, 1540, 1.25], [T(56.2), 540, 1542, 1.27],            // P5 the action box
  [T(56.6), 540, 1003, 0.93], [DUR, 540, 1003, 0.93]];               // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Gym bag -');
sub(1.132, 'shut in the cupboard.');
sub(2.166, 'And your phone -');
sub(3.042, 'right by the pillow.');
sub(4.073, 'Then you say,');
sub(5.099, '"I have no motivation"?');
sub(6.326, 'James Clear,');
sub(7.539, 'in his book Atomic Habits,');
sub(10.012, 'says: motivation is overrated.');
sub(11.675, "What's in front of your eyes");
sub(13.918, 'becomes the habit.');
sub(15.27, 'Your environment');
sub(16.038, 'often matters more than willpower.');
sub(18.227, 'Like: learning guitar?');
sub(19.936, "Don't keep it in its cover,");
sub(21.046, 'in a corner.');
sub(22.191, 'Put it mid-room,');
sub(23.248, 'on a stand.');
sub(24.384, 'Want to drink more water?');
sub(25.626, 'A bottle');
sub(26.286, 'on your desk,');
sub(26.955, 'in front of your eyes.');
sub(27.944, 'And fruit -');
sub(28.945, 'not hidden in the fridge,');
sub(30.413, 'on the table.');
sub(31.081, 'The book has a hospital cafeteria study.');
sub(34.0, 'They just put water bottles');
sub(35.514, 'next to every counter.');
sub(36.936, 'Told no one anything.');
sub(38.253, 'In 3 months,');
sub(39.175, 'water sales went up');
sub(40.349, 'about 26%.');
sub(42.435, "Here's the catch:");
sub(43.331, 'one space,');
sub(44.126, 'one use.');
sub(44.891, 'If your bed is for work,');
sub(46.018, 'food and reels,');
sub(47.423, 'your brain never knows what it is for.');
sub(49.831, 'So today,');
sub(51.198, 'for the one habit you want,');
sub(52.81, 'put its thing');
sub(53.874, 'right in front of your eyes.');
sub(55.276, 'Tonight itself.');
sub(56.597, 'Motivation comes and goes -');
sub(58.2, 'the room stays.');
sub(59.392, 'Comment below:');
sub(60.378, 'in front of your eyes -');
sub(61.6, 'your phone, or a book?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(62.874) + 1.4; });

// ---------- drawings ----------
function cupboard(cx, cy, t0) {   // a steel almirah, doors shut, a bag strap caught in the gap
  const b = rrect(cx - 110, cy - 150, 220, 300, 10);
  FILL(b, t0); dropShadow(b, 7, 8, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(b, { closed: true, w: 3, amp: 0.7 }, t0, 0.22);
  MRK([[[cx - 104, cy - 144], [cx + 104, cy - 144], [cx + 104, cy + 144], [cx - 104, cy + 144]]], { col: GRY, w: 14 }, t, 0.15);
  t = INK_(line(cx, cy - 150, cx, cy + 150), { w: 2.6, amp: 0.4, passes: 1 }, t, 0.08);
  for (const dx of [-16, 16]) t = INK_(line(cx + dx, cy - 20, cx + dx, cy + 20), { w: 4, amp: 0.2, passes: 1 }, t, 0.04);
  const lk = rrect(cx - 14, cy + 30, 28, 26, 4); FILL(lk, t); t = INK_(lk, { closed: true, w: 2.6, amp: 0.3, passes: 1 }, t, 0.06);
  t = INK_(ell(cx, cy + 30, 9, 12, Math.PI, TAU, 16), { w: 2.4, amp: 0.2, passes: 1 }, t, 0.05);
  t = INK_(bez([cx + 2, cy + 90], [cx + 30, cy + 110], [cx + 20, cy + 150], [cx + 46, cy + 168], 20), { w: 3, amp: 0.3, passes: 1, col: INK2 }, t, 0.08);
  TXT('gym bag', cx, cy + 210, 36, { f: 'KB', align: 'center' }, t, 0.3);
  return TXT('shut inside', cx, cy + 248, 26, { f: 'PH', align: 'center', col: INK2 }, t + 0.3, 0.4);
}
function pillowPhone(cx, cy, t0) {   // a pillow with a phone lying right next to it
  const p = rrect(cx - 170, cy - 40, 230, 120, 40);
  FILL(p, t0); dropShadow(p, 6, 7, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(p, { closed: true, w: 3, amp: 0.9 }, t0, 0.2);
  t = INK_(bez([cx - 120, cy - 5], [cx - 90, cy + 20], [cx - 60, cy + 10], [cx - 40, cy + 30], 16), { w: 1.8, amp: 0.3, passes: 1, col: INK2 }, t, 0.05);
  const ph = rrect(cx + 85, cy - 50, 72, 136, 12);
  FILL(ph, t); dropShadow(ph, 5, 6, t, 0.08, { w: 8 });
  t = INK_(ph, { closed: true, w: 3, amp: 0.4 }, t, 0.14);
  const sc = rrect(cx + 93, cy - 36, 56, 106, 6);
  MRK([sc], { col: GRY2, w: 12 }, t, 0.12);
  t = INK_(line(cx + 112, cy - 43, cx + 130, cy - 43), { w: 3, amp: 0.1, passes: 1 }, t, 0.04);
  TXT('phone', cx, cy + 160, 36, { f: 'KB', align: 'center' }, t, 0.3);
  return TXT('right by the pillow', cx, cy + 198, 26, { f: 'PH', align: 'center', col: INK2 }, t + 0.3, 0.5);
}
function eye(cx, cy, t0) {   // an open eye; the iris gets the yellow
  const top = bez([cx - 70, cy], [cx - 35, cy - 46], [cx + 35, cy - 46], [cx + 70, cy], 24);
  const bot = bez([cx + 70, cy], [cx + 35, cy + 46], [cx - 35, cy + 46], [cx - 70, cy], 24);
  let t = INK_(top.concat(bot.slice(1)), { closed: true, w: 3, amp: 0.4 }, t0, 0.2);
  const ir = ell(cx, cy, 22, 22, 0, TAU, 40);
  MRK([ir], { col: YEL, w: 10 }, t, 0.12);
  t = INK_(ir, { closed: true, w: 2.8, amp: 0.3, passes: 1 }, t, 0.08);
  MRK([ell(cx, cy, 8, 8, 0, TAU, 20)], { col: INKM(0.85), w: 6 }, t, 0.05);
  return t + 0.05;
}
function row(left, right, y, tL, tR) {   // one HIDDEN -> IN SIGHT line
  TXT(left, 300, y, 30, { f: 'PH', align: 'center', col: INK2 }, tL, 0.6);
  inkArrow([[470, y - 10], [530, y - 12], [592, y - 10]], { w: 3, amp: 0.3, head: 11 }, tR - 0.15, 0.15);
  return TXT(right, 770, y, 30, { f: 'PH', align: 'center' }, tR, 0.6);
}

function buildPage() {
  // P1 hook: bag shut away, phone by the pillow
  cupboard(300, 430, 0.1);
  pillowPhone(760, 460, T(2.2));
  TXT('no motivation?', 540, 760, 46, { f: 'KB', align: 'center' }, T(5.1), 0.5);

  // P2 title + the idea; yellow on IN SIGHT
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(6.326), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(7.5));
  box(110, 830, 860, 245, T(9.8), 0.45);
  TXT('"motivation is overrated" - James Clear', 540, 885, 30, { f: 'PH', align: 'center', col: INK2 }, T(10.01), 1.5);
  eye(230, 960, T(11.7));
  swash(330, 512, 970, T(12.3), 0.3);
  TXT('in sight', 330, 975, 50, { f: 'KB' }, T(12.2), 0.7);
  TXT('= the habit', 540, 975, 50, { f: 'KB' }, T(13.92), 0.8);
  TXT('environment > willpower', 540, 1045, 34, { f: 'PH', align: 'center' }, T(16.04), 1.3);

  // P3 the HIDDEN / IN SIGHT table
  TXT('HIDDEN', 300, 1120, 40, { f: 'KB', align: 'center', col: INK2 }, T(18.23), 0.4);
  swash(680, 860, 1116, T(18.7), 0.3);
  TXT('IN SIGHT', 770, 1120, 40, { f: 'KB', align: 'center' }, T(18.7), 0.5);
  INK_([[160, 1140], [540, 1143], [920, 1139]], { w: 2.4, amp: 0.6, passes: 1 }, T(19.3), 0.25);
  row('guitar in a corner', 'guitar on a stand', 1185, T(19.94), T(22.19));
  row('water far away', 'bottle on the desk', 1230, T(24.38), T(25.63));
  row('fruit in the fridge', 'fruit on the table', 1275, T(27.94), T(28.95));

  // P4 the study + the catch
  TXT('in the book: a hospital cafeteria put water by every counter', 540, 1322, 26, { f: 'PH', align: 'center', col: INK2 }, T(31.08), 2.6);
  TXT('water sales +26% in 3 months', 540, 1370, 40, { f: 'KB', align: 'center' }, T(38.25), 1.3);
  TXT('CATCH: one space, one use', 540, 1418, 36, { f: 'KB', align: 'center' }, T(42.44), 1.2);
  TXT('bed = work + food + reels -> brain confused', 540, 1456, 28, { f: 'PH', align: 'center', col: INK2 }, T(44.89), 1.6);

  // P5 today's move
  box(150, 1480, 780, 130, T(49.83), 0.45);
  const cb = rrect(190, 1500, 52, 52, 8);
  FILL(cb, T(50.3)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(50.3), 0.2);
  TXT('TODAY: 1 habit, its thing in sight', 266, 1538, 34, { f: 'KB' }, T(51.2), 1.6);
  TXT('put it out tonight', 266, 1584, 30, { f: 'PH' }, T(55.28), 0.8);
  MST([[197, 1523], [215, 1547], [253, 1489]], { col: YEL, w: 16, amp: 0.8 }, T(53.9), 0.3);
  INK_([[197, 1523], [215, 1547], [253, 1489]], { w: 4, amp: 0.6 }, T(53.95), 0.25);
  sparks(225, 1525, 44, 60, [-2.6, -2.0, -1.4], T(54.2));

  // P6 the closing loop on IN SIGHT
  loop(422, 962, 120, 46, T(56.8), 0.9);
  TXT('phone or book?', 680, 1584, 26, { f: 'PH', col: INK2 }, T(59.4), 1.0);
}
