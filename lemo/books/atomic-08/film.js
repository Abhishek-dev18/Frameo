// One Page · Atomic Habits (James Clear) · EP 08/20 — "Habit stacking: after the old habit, the new one".
// Sketchnote page: you never forget the morning chai, but you forget 2 pages of reading every day, why? → title
// ribbon → the formula card AFTER [old habit] / I WILL [new habit], the yellow = the AFTER hook (the one thing that
// matters: tie the new to the old) → our example: after I finish my chai, I read 2 pages; after brushing, 1 min stretch;
// the old habit becomes the cue, like train carriages, one behind the other → credit: Clear credits the idea to
// BJ Fogg's Tiny Habits; the catch: the cue must come as often as the new habit, and be exact ("after I put the plate
// down", not "after lunch") → today: one sure habit + one tiny new one → pull-back poster, loop on AFTER.
// Our own words and examples; no quote from the book.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 08/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 63.0;
const CUE = { title: T(6.239), box: T(11.33), exam: T(19.692), link: T(25.904), catch: T(37.185), act: T(45.733), tick: T(51.194), pull: T(54.227), follow: T(56.059), end: T(60.433) };

const CAM = [
  [0.0, 300, 470, 2.0], [T(2.2), 305, 472, 2.0],                     // P1 close on the chai cup
  [T(2.6), 760, 465, 2.0], [T(4.9), 762, 468, 2.0],                  //    the book, forgotten again
  [T(5.3), 540, 545, 1.3], [T(6.0), 540, 548, 1.32],                 //    why?
  [T(6.239), 540, 285, 1.55, 'whip'], [T(10.9), 540, 290, 1.57],     // P2 whip up to the title ribbon
  [T(11.4), 540, 800, 1.6], [T(15.6), 540, 805, 1.62],               //    habit stacking
  [T(16.0), 540, 945, 1.3], [T(19.4), 540, 950, 1.32],               //    the formula card
  [T(19.8), 540, 965, 1.24], [T(25.6), 540, 970, 1.26],              // P3 filled in
  [T(26.0), 540, 1160, 1.3], [T(31.0), 540, 1165, 1.32],             //    the train
  [T(31.5), 540, 1365, 1.3], [T(45.4), 540, 1370, 1.32],             // P4 credit + the catch
  [T(45.9), 540, 1535, 1.25], [T(53.9), 540, 1537, 1.27],            // P5 the action box
  [T(54.6), 540, 1003, 0.93], [DUR, 540, 1003, 0.93]];               // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Your morning chai -');
sub(1.223, 'you never forget it.');
sub(2.538, 'But reading 2 pages?');
sub(3.838, 'You forget every day.');
sub(5.275, 'Why?');
sub(6.239, 'James Clear, in his book Atomic Habits,');
sub(8.917, 'gives a way:');
sub(10.252, 'habit stacking.');
sub(11.329, 'Meaning:');
sub(11.918, 'tie a new habit');
sub(13.193, 'behind an old habit');
sub(14.384, "you never miss.");
sub(16.081, 'Formula:');
sub(16.803, 'after the old habit,');
sub(18.212, 'I will do the new habit.');
sub(19.692, 'Like:');
sub(20.472, 'after I finish my chai, I read 2 pages.');
sub(23.492, 'After brushing, 1 minute of stretching.');
sub(25.904, 'The old habit');
sub(26.927, 'becomes the cue for the new one.');
sub(28.759, 'Like train carriages,');
sub(30.129, 'one behind the other.');
sub(31.381, 'Clear himself credits this idea');
sub(32.254, "to BJ Fogg's");
sub(34.478, 'Tiny Habits program.');
sub(37.185, "Here's the catch:");
sub(38.287, 'the cue must come as often');
sub(40.179, 'as the new habit.');
sub(41.552, 'And the cue must be exact:');
sub(42.88, 'not "after lunch",');
sub(44.075, 'but "after I put my plate down".');
sub(45.733, 'So today,');
sub(46.672, 'pick one habit you never miss,');
sub(48.547, 'and tie one tiny new habit behind it.');
sub(51.194, 'Write one line:');
sub(52.347, 'after this,');
sub(53.209, 'I will do that.');
sub(54.227, "Don't leave a new habit alone -");
sub(56.059, 'hook it behind an old one.');
sub(57.493, 'Comment below: your new habit -');
sub(59.477, 'after chai,');
sub(60.433, 'or after brushing?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(61.18) + 1.3; });

// ---------- drawings ----------
function cup(cx, cy, t0) {   // a cutting-chai glass with steam
  const g = [[cx - 70, cy - 70], [cx + 70, cy - 70], [cx + 52, cy + 90], [cx - 52, cy + 90]];
  FILL(g, t0); dropShadow(g, 7, 8, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(g, { closed: true, w: 3, amp: 0.7 }, t0, 0.22);
  MRK([[[cx - 64, cy - 20], [cx + 64, cy - 20], [cx + 52, cy + 90], [cx - 52, cy + 90]]], { col: GRY2, w: 12 }, t, 0.15);
  t = INK_(line(cx - 64, cy - 20, cx + 64, cy - 20), { w: 2.4, amp: 0.4, passes: 1 }, t, 0.08);
  for (const dx of [-30, 0, 30]) t = INK_(bez([cx + dx, cy - 85], [cx + dx - 14, cy - 110], [cx + dx + 14, cy - 125], [cx + dx, cy - 150], 20), { w: 2.2, amp: 0.3, passes: 1, col: INK2 }, t, 0.07);
  TXT('chai', cx, cy + 140, 34, { f: 'KB', align: 'center' }, t, 0.3);
  return TXT('never missed', cx, cy + 178, 26, { f: 'PH', align: 'center', col: INK2 }, t + 0.3, 0.4);
}
function openBook(cx, cy, t0) {   // an open book (blank, no cover) with a question mark
  const L = [[cx - 150, cy - 60], [cx, cy - 40], [cx, cy + 80], [cx - 150, cy + 60]];
  const R = [[cx, cy - 40], [cx + 150, cy - 60], [cx + 150, cy + 60], [cx, cy + 80]];
  FILL(L, t0); FILL(R, t0); dropShadow(L, 6, 7, t0 + 0.2, 0.1, { w: 9 }); dropShadow(R, 6, 7, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(L, { closed: true, w: 3, amp: 0.6 }, t0, 0.18);
  t = INK_(R, { closed: true, w: 3, amp: 0.6 }, t, 0.18);
  for (const dy of [-10, 15, 40]) {
    t = INK_(line(cx - 125, cy + dy - 18, cx - 25, cy + dy - 6), { w: 1.8, amp: 0.3, passes: 1, col: INK2 }, t, 0.04);
    t = INK_(line(cx + 25, cy + dy - 6, cx + 125, cy + dy - 18), { w: 1.8, amp: 0.3, passes: 1, col: INK2 }, t, 0.04);
  }
  TXT('2 pages', cx, cy + 140, 34, { f: 'KB', align: 'center' }, t, 0.3);
  return TXT('forgotten daily', cx, cy + 178, 26, { f: 'PH', align: 'center', col: INK2 }, t + 0.3, 0.4);
}
function slot(label, y, t0) {   // one line of the formula: LABEL [ empty slot ]
  TXT(label, 180, y + 14, 42, { f: 'KB' }, t0, 0.3);
  const r = rrect(400, y - 32, 500, 66, 10);
  return INK_(r, { closed: true, w: 2.6, amp: 0.7, passes: 1 }, t0 + 0.2, 0.25);
}
function carriage(x, y, w, label, t0, fill) {   // a train carriage with two wheels
  const r = rrect(x, y, w, 80, 10);
  FILL(r, t0);
  if (fill) MRK([r], { col: fill, w: 14 }, t0, 0.25);
  let t = INK_(r, { closed: true, w: 3, amp: 0.6 }, t0, 0.2);
  for (const dx of [40, w - 40]) { const c = ell(x + dx, y + 92, 15, 15, 0, TAU, 30); FILL(c, t); t = INK_(c, { closed: true, w: 2.8, amp: 0.3, passes: 1 }, t, 0.06); }
  return TXT(label, x + w / 2, y + 52, 32, { f: 'KB', align: 'center' }, t, 0.35);
}

function buildPage() {
  // P1 hook: chai never missed, the book forgotten
  cup(300, 450, 0.1);
  openBook(760, 450, T(2.5));
  TXT('Why?', 540, 700, 46, { f: 'KB', align: 'center' }, T(5.27), 0.4);

  // P2 title + the formula card; yellow on the AFTER hook
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(6.239), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(7.4));
  box(110, 735, 860, 380, T(10.1), 0.45);
  TXT('HABIT STACKING', 540, 805, 54, { f: 'KB', align: 'center' }, T(10.25), 0.9);
  INK_([[300, 823], [540, 827], [780, 821]], { w: 3, amp: 0.8 }, T(11.2), 0.25);
  TXT('tie a new habit behind an old one', 540, 865, 30, { f: 'PH', align: 'center', col: INK2 }, T(11.92), 1.4);
  MST([[175, 920], [265, 916], [350, 921]], { col: YEL, w: 54, amp: 0.8 }, T(16.6), 0.3);
  slot('AFTER', 920, T(16.8));
  slot('I WILL', 1010, T(18.2));
  // the coupling between the two slots
  INK_(ell(650, 963, 14, 22, 0, TAU, 30), { closed: true, w: 3, amp: 0.3, passes: 1 }, T(18.9), 0.12);
  MST([[650, 950], [650, 978]], { col: YELD, w: 8, amp: 0.3 }, T(19.0), 0.12);

  // P3 the example: slots filled, brushing line, the train
  TXT('I finish my chai', 650, 934, 36, { f: 'PH', align: 'center' }, T(20.47), 0.8);
  TXT('read 2 pages', 650, 1024, 36, { f: 'PH', align: 'center' }, T(21.9), 0.7);
  TXT('after brushing -> 1 min stretch', 540, 1086, 30, { f: 'PH', align: 'center', col: INK2 }, T(23.49), 1.2);
  TXT('old habit = cue for the new one', 540, 1160, 38, { f: 'KB', align: 'center' }, T(25.9), 1.4);
  carriage(170, 1190, 260, 'old: chai', T(28.76), GRY2);
  INK_(line(430, 1235, 470, 1235), { w: 4, amp: 0.2, passes: 1 }, T(29.3), 0.08);
  carriage(470, 1190, 300, 'new: 2 pages', T(29.4), YEL);
  inkArrow([[790, 1230], [840, 1230], [880, 1230]], { w: 3, amp: 0.3, head: 12 }, T(30.13), 0.2);

  // P4 the credit + the catch
  TXT("Clear credits the idea to BJ Fogg's Tiny Habits", 540, 1336, 26, { f: 'PH', align: 'center', col: INK2 }, T(31.38), 1.6);
  TXT('CATCH: cue as often as the habit', 540, 1388, 36, { f: 'KB', align: 'center' }, T(37.19), 1.2);
  TXT('"after lunch"', 250, 1436, 28, { f: 'PH', align: 'center' }, T(42.88), 0.5);
  INK_([[170, 1428], [250, 1425], [330, 1430]], { w: 3, amp: 0.6 }, T(43.5), 0.2);
  inkArrow([[355, 1430], [385, 1430], [410, 1430]], { w: 3, amp: 0.3, head: 10 }, T(44.0), 0.15);
  TXT('"after I put the plate down"', 660, 1436, 28, { f: 'PH', align: 'center' }, T(44.08), 0.9);

  // P5 today's one line
  box(150, 1470, 780, 130, T(45.73), 0.45);
  const cb = rrect(190, 1490, 52, 52, 8);
  FILL(cb, T(46.2)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(46.2), 0.2);
  TXT('TODAY: 1 sure habit + 1 tiny new', 266, 1528, 34, { f: 'KB' }, T(46.67), 1.4);
  TXT('After __, I will __', 266, 1574, 30, { f: 'PH' }, T(51.19), 0.9);
  MST([[197, 1513], [215, 1537], [253, 1479]], { col: YEL, w: 16, amp: 0.8 }, T(52.35), 0.3);
  INK_([[197, 1513], [215, 1537], [253, 1479]], { w: 4, amp: 0.6 }, T(52.4), 0.25);
  sparks(225, 1515, 44, 60, [-2.6, -2.0, -1.4], T(52.7));

  // P6 the closing loop on the AFTER hook
  loop(265, 928, 118, 46, T(54.8), 0.9);
  sparks(380, 870, 30, 52, [-1.9, -1.3, -0.7], T(55.7));
  TXT('chai or brush?', 690, 1574, 26, { f: 'PH', col: INK2 }, T(57.5), 1.0);
}
