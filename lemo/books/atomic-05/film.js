// One Page · Atomic Habits (James Clear) · EP 05/20 — "The habit loop: cue → craving → response → reward".
// Sketchnote page: a phone goes "ting", one second becomes 20 minutes of scrolling → title ribbon → the habit loop
// drawn as four nodes on a ring, the yellow thread = the loop itself (the one thing that matters) → the 4 pm chai
// example annotates each node (heavy eyes / feel fresh / make chai / 5-min break) → the catch: you want the feeling,
// not the chai; the reward teaches the brain, next time the cue alone is enough → today: write one habit's 4 steps,
// ask "what did I really want?" → pull-back poster, loop on the cue. Our own words and example; no quote from the book.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 05/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 64.0;
const CUE = { title: T(9.48), box: T(12.28), arrow: T(17.38), exam: T(20.36), catch: T(32.48), act: T(43.58), tick: T(48.3), pull: T(51.92), follow: T(55.98), end: T(60.0) };

const CAM = [
  [0.0, 250, 470, 2.2], [T(1.4), 258, 474, 2.15],                  // P1 close on the phone, "ting"
  [T(3.9), 560, 520, 1.24], [T(9.0), 560, 528, 1.22],               //    20 minutes later, the question
  [T(9.48), 540, 290, 1.55, 'whip'], [T(12.0), 540, 295, 1.57],      // P2 whip up to the title ribbon
  [T(12.5), 540, 955, 1.18], [T(20.0), 540, 958, 1.2],              //    the habit loop, slow push
  [T(20.4), 540, 960, 1.2], [T(32.0), 540, 965, 1.24],              // P3 the chai example on the loop
  [T(32.6), 540, 1120, 1.2], [T(43.1), 540, 1125, 1.22],            // P4 the catch, under the loop
  [T(43.7), 540, 1440, 1.3], [T(51.5), 540, 1442, 1.34],            // P5 the action box
  [T(52.8), 540, 962, 1.0], [DUR, 540, 962, 1.0]];                  // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Your phone goes "ting".');
sub(1.582, 'You pick it up - just for a second.');
sub(3.937, '20 minutes later,');
sub(5.024, "you're still scrolling.");
sub(6.597, 'Who decided that?');
sub(7.837, 'You - or a loop?');
sub(9.479, 'James Clear,');
sub(10.54, 'in his book Atomic Habits,');
sub(12.279, 'breaks every habit into 4 steps:');
sub(14.377, 'cue,');
sub(15.565, 'craving,');
sub(16.529, 'response and reward.');
sub(17.379, "It's a loop");
sub(18.779, 'that goes round and round.');
sub(20.361, 'Say it is');
sub(21.208, '4 pm at the office and your eyes feel heavy.');
sub(23.866, "That's the cue.");
sub(24.753, 'You feel like');
sub(25.928, 'getting a little fresh.');
sub(26.813, "That's the craving.");
sub(27.667, 'You make chai -');
sub(28.904, "that's the response.");
sub(30.097, 'And a 5-minute break -');
sub(31.518, "that's the reward.");
sub(32.481, "Here's the catch:");
sub(33.424, "you don't want the chai.");
sub(34.958, 'You want the feeling the chai gives you.');
sub(36.95, 'And the reward teaches your brain: remember this loop.');
sub(40.6, 'Next time,');
sub(41.47, 'the cue alone will be enough.');
sub(43.581, 'So today,');
sub(44.491, 'pick one habit');
sub(45.704, 'and write down its 4 steps.');
sub(47.172, 'Then ask yourself:');
sub(48.224, 'what did I really want?');
sub(49.388, 'The chai,');
sub(50.422, 'or just a break?');
sub(51.918, 'Every habit is a loop,');
sub(53.645, 'and every loop can be understood.');
sub(55.976, 'Comment below:');
sub(56.899, "what's your strongest cue?");
sub(58.716, 'The phone\'s "ting", or evening chai?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(60.47) + 1.4; });

// ---------- drawings ----------
function phone(cx, cy, t0, s = 1) {   // a phone with a few feed cards on its screen
  const b = rrect(cx - 62 * s, cy - 110 * s, 124 * s, 220 * s, 18 * s);
  FILL(b, t0); dropShadow(b, 7, 8, t0 + 0.2, 0.1, { w: 9 });
  let t = INK_(b, { closed: true, w: 3, amp: 0.7 }, t0, 0.22);
  const sc = rrect(cx - 50 * s, cy - 92 * s, 100 * s, 172 * s, 6 * s);
  MRK([sc], { col: GRY, w: 12 }, t, 0.12);
  t = INK_(sc, { closed: true, w: 2, amp: 0.4, passes: 1 }, t, 0.12);
  for (let i = 0; i < 3; i++) { const c = rrect(cx - 40 * s, cy + (-80 + i * 54) * s, 80 * s, 40 * s, 5 * s); MRK([c], { col: GRY2, w: 10 }, t + 0.05, 0.06); t = INK_(c, { closed: true, w: 1.8, amp: 0.3, passes: 1 }, t, 0.07); }
  return INK_(line(cx - 14 * s, cy + 96 * s, cx + 14 * s, cy + 96 * s), { w: 3, amp: 0.2, passes: 1 }, t, 0.04);
}
function buzz(cx, cy, t0) {   // ink vibration marks, no colour
  let t = t0;
  for (const sd of [-1, 1]) for (const k of [0, 1]) {
    const x = cx + sd * (86 + k * 20);
    t = INK_([[x, cy - 26 + k * 4], [x + sd * 6, cy - 8], [x - sd * 4, cy + 8], [x + sd * 4, cy + 24 - k * 4]], { w: 2.6, amp: 0.3, passes: 1 }, t, 0.05);
  }
  return t;
}
function clock(cx, cy, r, t0) {
  const c = ell(cx, cy, r, r, 0, TAU, 60);
  FILL(c, t0); MRK([c], { col: GRY, w: 12 }, t0 + 0.15, 0.1);
  let t = INK_(c, { closed: true, w: 3, amp: 0.6 }, t0, 0.2);
  for (let i = 0; i < 12; i += 3) { const a = i / 12 * TAU; t = INK_(line(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78, cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92), { w: 2.4, amp: 0.1, passes: 1 }, t, 0.03); }
  t = INK_(line(cx, cy, cx, cy - r * 0.62), { w: 3.4, amp: 0.2 }, t, 0.06);
  t = INK_(line(cx, cy, cx + r * 0.42, cy + r * 0.28), { w: 3.4, amp: 0.2 }, t, 0.06);
  // the 20-minute sweep
  return MRK([[[cx, cy], ...ell(cx, cy, r * 0.7, r * 0.7, -Math.PI / 2, -Math.PI / 2 + TAU / 3, 20)]], { col: GRY2, w: 10 }, t, 0.25);
}
function cup(cx, cy, t0, s = 1) {   // a cutting-chai glass with steam
  const g = [[cx - 30 * s, cy - 36 * s], [cx + 30 * s, cy - 36 * s], [cx + 22 * s, cy + 36 * s], [cx - 22 * s, cy + 36 * s]];
  FILL(g, t0); MRK([[[cx - 27 * s, cy - 12 * s], [cx + 27 * s, cy - 12 * s], [cx + 22 * s, cy + 36 * s], [cx - 22 * s, cy + 36 * s]]], { col: GRYD, w: 11 }, t0 + 0.12, 0.12);
  let t = INK_(g, { closed: true, w: 3, amp: 0.5 }, t0, 0.18);
  for (const dx of [-12, 8]) t = INK_([[cx + dx * s, cy - 46 * s], [cx + (dx + 7) * s, cy - 60 * s], [cx + dx * s, cy - 74 * s], [cx + (dx + 6) * s, cy - 88 * s]], { w: 2, amp: 0.3, passes: 1, col: INK2 }, t, 0.08);
  return t;
}
function node(label, cx, cy, size, t0) {   // a step of the loop: a paper tag with a word
  ctx.save(); ctx.font = `${size}px KB`; const w = ctx.measureText(label).width + 40; ctx.restore();
  const p = rrect(cx - w / 2, cy - size * 0.82, w, size * 1.36, 14);
  FILL(p, t0); dropShadow(p, 6, 7, t0 + 0.18, 0.08, { w: 9 });
  const t = INK_(p, { closed: true, w: 3, amp: 0.7 }, t0, 0.18);
  return TXT(label, cx, cy + size * 0.18, size, { f: 'KB', align: 'center' }, t, 0.35);
}
// the ring the four steps sit on
const LX = 540, LY = 965, LRX = 262, LRY = 132;
function ringArc(a0, a1, t0, d) {   // one yellow leg of the loop with an ink arrow on top
  const P = ell(LX, LY, LRX, LRY, a0, a1, 26);
  MST(P, { col: YEL, w: 16, amp: 0.8 }, t0, d);
  return inkArrow(P, { w: 3, amp: 0.3, head: 13 }, t0 + 0.05, d);
}

function buildPage() {
  // P1 hook: a phone goes ting → 20 minutes later still scrolling → you or a loop?
  phone(250, 470, 0.15);
  buzz(250, 420, T(0.3));
  TXT('"ting"', 250, 640, 34, { f: 'KB', align: 'center' }, T(0.5), 0.4);
  clock(610, 470, 74, T(3.95));
  TXT('20 min later', 610, 590, 30, { f: 'KB', align: 'center' }, T(4.2), 0.6);
  phone(850, 470, T(5.0), 0.8);
  inkArrow([[930, 420], [935, 470], [930, 520]], { w: 3, amp: 0.3, head: 12 }, T(5.6), 0.2);
  TXT('still scrolling', 850, 600, 26, { f: 'PH', align: 'center', col: INK2 }, T(5.4), 0.6);
  TXT('Who decided? You, or a loop?', 540, 690, 40, { f: 'KB', align: 'center' }, T(6.6), 1.4);

  // P2 title + the habit loop: four steps on a ring, the yellow ring = the loop
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(9.48), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(10.6));
  box(90, 712, 900, 493, T(12.28), 0.45);
  TXT('every habit = 4 steps', 540, 760, 30, { f: 'PH', align: 'center', col: INK2 }, T(12.8), 0.8);
  const QA = 0.42;                 // angular gap left around each tag
  ringArc(-Math.PI / 2 + QA, -QA * 0.9, T(17.38), 0.3);
  ringArc(QA * 0.9, Math.PI / 2 - QA, T(17.7), 0.3);
  ringArc(Math.PI / 2 + QA, Math.PI - QA * 0.9, T(18.0), 0.3);
  ringArc(Math.PI + QA * 0.9, 1.5 * Math.PI - QA, T(18.3), 0.3);
  node('CUE', LX, LY - LRY, 40, T(14.4));
  node('CRAVING', LX + LRX, LY, 36, T(15.6));
  node('RESPONSE', LX, LY + LRY, 36, T(16.55));
  node('REWARD', LX - LRX, LY, 36, T(17.0));
  TXT('round and round', LX, LY + 62, 24, { f: 'PH', align: 'center', col: INK2 }, T(18.8), 0.6);

  // P3 the 4 pm chai example on each node
  cup(LX, LY - 12, T(20.4), 0.8);
  TXT('4 pm, heavy eyes', LX, LY - LRY + 52, 24, { f: 'PH', align: 'center', col: INK2 }, T(22.6), 0.7);
  TXT('feel fresh', LX + LRX, LY + 48, 24, { f: 'PH', align: 'center', col: INK2 }, T(25.9), 0.5);
  TXT('make chai', LX, LY + LRY + 52, 24, { f: 'PH', align: 'center', col: INK2 }, T(27.7), 0.5);
  TXT('5-min break', LX - LRX, LY + 48, 24, { f: 'PH', align: 'center', col: INK2 }, T(30.1), 0.6);

  // P4 the catch: the feeling, not the chai; the reward teaches the brain
  TXT('you want: not the chai,', 330, 1268, 30, { f: 'PH', align: 'center' }, T(33.4), 1.0);
  INK_(line(372, 1258, 452, 1256), { w: 3.4, amp: 0.4 }, T(34.6), 0.15);   // strike "chai"
  TXT('the FEELING', 760, 1272, 42, { f: 'KB', align: 'center' }, T(35.0), 0.7);
  swash(650, 870, 1284, T(35.8), 0.3);
  TXT('reward teaches the brain: remember this loop', 540, 1330, 26, { f: 'PH', align: 'center', col: INK2 }, T(37.0), 1.4);
  TXT('next time, the cue alone starts it', 540, 1372, 30, { f: 'KB', align: 'center' }, T(41.5), 1.0);

  // P5 today's one thing
  box(150, 1405, 780, 156, T(43.58), 0.45);
  const cb = rrect(190, 1425, 52, 52, 8);
  FILL(cb, T(44.3)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(44.3), 0.2);
  TXT("TODAY: 1 habit, its 4 steps", 266, 1465, 38, { f: 'KB' }, T(44.5), 1.6);
  TXT('then ask: what did I really want?', 266, 1507, 28, { f: 'PH' }, T(47.2), 1.4);
  MST([[197, 1448], [215, 1472], [253, 1414]], { col: YEL, w: 16, amp: 0.8 }, T(48.3), 0.3);
  INK_([[197, 1448], [215, 1472], [253, 1414]], { w: 4, amp: 0.6 }, T(48.35), 0.25);
  sparks(225, 1450, 44, 60, [-2.6, -2.0, -1.4], T(48.65));

  // P6 the closing loop on the cue + the question
  loop(LX, LY - LRY, 118, 50, T(52.4), 0.9);
  sparks(LX + 112, LY - LRY - 42, 30, 52, [-1.9, -1.3, -0.7], T(53.3));
  TXT('Comment: your strongest cue?', 266, 1545, 28, { f: 'PH', col: INK2 }, T(57.0), 1.2);
}
