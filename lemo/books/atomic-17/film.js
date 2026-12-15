// One Page · Atomic Habits (James Clear) · EP 17/20 — "Commitment devices & automation: decide once".
// Sketchnote page: salary day, a phone with SALARY CREDITED and a sticky "this month I'll save!", month end: saved Rs 0
// → is it the money, or the daily decision? → title ribbon → Clear's commitment device: a choice today that stops
// later-you; "fight daily" struck → yellow = DECIDE ONCE (the one thing that matters) → Victor Hugo locked away his
// clothes, only a shawl left, so he stayed in and wrote (padlock) → our ONE-TIME LOCK / WORKS EVERY DAY table: SIP
// auto-debit on salary day, router timer WiFi off at 11 pm, delete the game app → Clear's one-time actions: decide once,
// benefit daily; his social-media passwords reset every Monday, back on the weekend; catch: not so tight you have to
// break it → today: put one lock on one habit → pull-back poster, loop on DECIDE ONCE. No quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 17/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 59.4;
const CUE = { title: T(8.708), box: T(13.254), hugo: T(16.71), table: T(23.684), link: T(34.64), catch: T(41.889), act: T(44.714), tick: T(50.608), pull: T(51.097), follow: T(52.0), end: T(53.517) };

const CAM = [
  [0.0, 300, 520, 2.0], [T(3.4), 305, 525, 2.0],                     // P1 salary day on the phone
  [T(3.63), 772, 470, 2.0], [T(6.3), 774, 472, 2.0],                 //    month end: saved Rs 0
  [T(6.524), 540, 640, 1.3], [T(8.5), 540, 646, 1.32],               //    money, or the daily decision?
  [T(8.708), 540, 380, 1.35, 'whip'], [T(13.05), 540, 384, 1.37],    // P2 whip up to the title ribbon
  [T(13.254), 540, 985, 1.18], [T(16.5), 540, 990, 1.2],             //    commitment device box
  [T(16.71), 540, 1150, 1.25], [T(23.46), 540, 1154, 1.27],          //    Victor Hugo and the padlock
  [T(23.684), 540, 1310, 1.2], [T(32.2), 540, 1315, 1.22],           // P3 ONE-TIME LOCK / WORKS EVERY DAY table
  [T(32.44), 540, 1460, 1.28], [T(44.5), 540, 1466, 1.3],            // P4 one-time actions + passwords + the catch
  [T(44.714), 540, 1580, 1.25], [T(50.9), 540, 1582, 1.27],          // P5 the action box
  [T(51.097), 540, 1050, 0.88], [DUR, 540, 1050, 0.88]];             // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'Every month, the moment salary comes, the same promise:');
sub(2.281, "this time I'll really save.");
sub(3.63, 'And at month end, the account?');
sub(5.44, 'Almost zero.');
sub(6.524, 'Is the problem the money,');
sub(7.571, 'or the decision you make every day?');
sub(8.708, 'James Clear,');
sub(9.798, 'in his book Atomic Habits,');
sub(12.144, 'talks about the commitment device.');
sub(13.254, 'Make one decision today');
sub(14.967, 'that stops the later you.');
sub(16.71, 'To write his book, Victor Hugo had his clothes locked away -');
sub(19.89, 'only a shawl was left.');
sub(21.272, "He couldn't go out,");
sub(22.77, 'so he kept writing.');
sub(23.684, 'Like: a SIP auto-debit on salary day -');
sub(26.325, 'saving happens on its own.');
sub(27.613, 'A timer on the router:');
sub(28.643, 'WiFi off at 11 pm.');
sub(30.421, 'The game app? Delete it, once.');
sub(32.44, 'Clear calls these one-time actions:');
sub(34.64, 'decide once,');
sub(35.794, 'benefit every day.');
sub(36.746, 'He himself had his social media passwords changed every Monday,');
sub(39.883, 'and got the new ones on the weekend.');
sub(41.889, 'The catch:');
sub(42.422, "don't make the lock so tight you end up breaking it.");
sub(44.714, 'So today, put one lock on one habit.');
sub(47.891, 'Set up an auto-debit,');
sub(49.223, 'or delete one app.');
sub(50.608, 'Right now.');
sub(51.097, "Don't fight it every day -");
sub(52.206, 'decide once.');
sub(53.517, "Comment below: what's your lock -");
sub(55.586, 'auto-debit, or a WiFi timer?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(57.169) + 1.2; });

// ---------- drawings ----------
function phone(cx, cy, t0) {   // a phone with the bank SMS + the January-style promise on a sticky note
  const b = rrect(cx - 110, cy - 190, 220, 380, 28);
  FILL(b, t0); dropShadow(b, 8, 9, t0 + 0.2);
  INK_(b, { closed: true, w: 3.6, amp: 0.6 }, t0, 0.2);
  INK_([[cx - 26, cy - 168], [cx + 26, cy - 168]], { w: 3, amp: 0.2, passes: 1 }, t0 + 0.2, 0.05);   // speaker slit
  const msg = rrect(cx - 88, cy - 130, 176, 120, 12);
  MRK([msg], { col: GRY, w: 12 }, t0 + 0.3, 0.12);
  INK_(msg, { closed: true, w: 2.4, amp: 0.4 }, t0 + 0.3, 0.12);
  TXT('SALARY', cx, cy - 86, 36, { f: 'KB', align: 'center' }, t0 + 0.45, 0.35);
  TXT('credited +', cx, cy - 44, 28, { f: 'PH', align: 'center', col: INK2 }, t0 + 0.8, 0.35);
  // the sticky note: the promise
  const n = rrect(cx + 20, cy + 40, 170, 110, 4);
  FILL(n, T(2.3)); dropShadow(n, 5, 6, T(2.45), 0.1);
  MRK([n], { col: GRY, w: 12 }, T(2.35), 0.12);
  INK_(n, { closed: true, w: 2.8, amp: 0.4 }, T(2.3), 0.12);
  TXT('this month', cx + 105, cy + 84, 26, { f: 'PH', align: 'center' }, T(2.5), 0.4);
  return TXT("I'll save!", cx + 105, cy + 124, 30, { f: 'KB', align: 'center' }, T(2.9), 0.5);
}
function counter(cx, cy) {   // month end: saved Rs 0
  TXT('MONTH END', cx, cy - 40, 40, { f: 'KB', align: 'center' }, T(3.65), 0.4);
  TXT('saved', cx, cy + 4, 30, { f: 'PH', align: 'center', col: INK2 }, T(4.4), 0.35);
  return TXT('Rs 0', cx, cy + 120, 90, { f: 'KB', align: 'center' }, T(5.45), 0.35);
}
function padlock(cx, cy, t0) {   // a small padlock: shackle + body + keyhole
  INK_(ell(cx, cy - 22, 22, 26, Math.PI, TAU, 30), { w: 4, amp: 0.3, passes: 1 }, t0, 0.15);
  INK_([[cx - 22, cy - 22], [cx - 22, cy - 6]], { w: 4, amp: 0.2, passes: 1 }, t0 + 0.12, 0.04);
  INK_([[cx + 22, cy - 22], [cx + 22, cy - 6]], { w: 4, amp: 0.2, passes: 1 }, t0 + 0.12, 0.04);
  const b = rrect(cx - 34, cy - 8, 68, 56, 8);
  FILL(b, t0 + 0.15); MRK([b], { col: GRY2, w: 12 }, t0 + 0.2, 0.1);
  INK_(b, { closed: true, w: 3.4, amp: 0.4 }, t0 + 0.15, 0.12);
  INK_(ell(cx, cy + 14, 6, 6, 0, TAU, 14), { closed: true, w: 2.6, amp: 0.2, passes: 1 }, t0 + 0.3, 0.05);
  INK_([[cx, cy + 20], [cx, cy + 34]], { w: 3, amp: 0.2, passes: 1 }, t0 + 0.34, 0.04);
  return t0 + 0.4;
}

function buildPage() {
  // P1 hook: salary day on the phone, the promise, month end: Rs 0
  phone(300, 520, 0.1);
  counter(772, 440);
  TXT('the money?', 540, 790, 46, { f: 'KB', align: 'center' }, T(6.55), 0.7);
  TXT('or the decision you make every day?', 540, 834, 30, { f: 'PH', align: 'center', col: INK2 }, T(7.6), 0.9);

  // P2 title + the commitment device; yellow on DECIDE ONCE
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.708), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(9.8));
  box(120, 880, 840, 232, T(12.1), 0.45);
  TXT('COMMITMENT DEVICE', 540, 942, 50, { f: 'KB', align: 'center' }, T(12.2), 1.2);
  TXT('one choice today that stops the later you', 540, 988, 26, { f: 'PH', align: 'center', col: INK2 }, T(13.3), 2.4);
  TXT('fight daily', 300, 1052, 32, { f: 'PH', align: 'center', col: INK2 }, T(14.97), 0.6);
  INK_([[225, 1042], [300, 1039], [376, 1043]], { w: 3.4, amp: 0.4, passes: 1 }, T(15.6), 0.2);   // struck out
  inkArrow([[425, 1048], [480, 1044], [535, 1047]], { w: 3, amp: 0.3, head: 11 }, T(15.8), 0.15);
  swash(610, 880, 1048, T(15.95), 0.35);
  TXT('DECIDE ONCE', 745, 1056, 44, { f: 'KB', align: 'center' }, T(15.95), 0.6);
  TXT('then let it run', 745, 1094, 26, { f: 'PH', align: 'center' }, T(16.4), 0.4);

  // P2b Victor Hugo: clothes locked away, only a shawl
  padlock(190, 1178, T(16.75));
  TXT('Victor Hugo locked away his clothes', 260, 1162, 30, { f: 'KB' }, T(16.9), 2.6);
  TXT('only a shawl left  →  stayed in, kept writing', 260, 1202, 26, { f: 'PH', col: INK2 }, T(19.9), 2.8);

  // P3 the ONE-TIME LOCK / WORKS EVERY DAY table
  TXT('ONE-TIME LOCK', 300, 1260, 36, { f: 'KB', align: 'center', col: INK2 }, T(23.7), 0.4);
  TXT('WORKS EVERY DAY', 780, 1260, 36, { f: 'KB', align: 'center' }, T(24.2), 0.4);
  INK_([[150, 1276], [540, 1279], [930, 1275]], { w: 2.4, amp: 0.6, passes: 1 }, T(23.9), 0.25);
  INK_([[540, 1286], [541, 1340], [540, 1392]], { w: 2, amp: 0.4, passes: 1, col: INK2 }, T(24.0), 0.15);
  TXT('SIP auto-debit', 300, 1314, 26, { f: 'PH', align: 'center', col: INK2 }, T(24.3), 0.8);
  bullet(612, 1306, T(26.33)); TXT('saving on autopilot', 790, 1314, 26, { f: 'PH', align: 'center' }, T(26.33), 0.9);
  TXT('router timer', 300, 1350, 26, { f: 'PH', align: 'center', col: INK2 }, T(27.62), 0.6);
  bullet(612, 1342, T(28.65)); TXT('WiFi off at 11 pm', 790, 1350, 26, { f: 'PH', align: 'center' }, T(28.65), 0.9);
  TXT('delete the game', 300, 1386, 26, { f: 'PH', align: 'center', col: INK2 }, T(30.42), 0.6);
  bullet(612, 1378, T(31.1)); TXT('no late-night rounds', 790, 1386, 26, { f: 'PH', align: 'center' }, T(31.1), 0.9);

  // P4 one-time actions, Clear's passwords, the catch
  TXT('ONE-TIME ACTIONS: decide once, benefit daily', 540, 1430, 30, { f: 'KB', align: 'center' }, T(32.5), 2.4);
  TXT("Clear: passwords reset every Monday  →  back on the weekend", 540, 1468, 24, { f: 'PH', align: 'center', col: INK2 }, T(36.8), 3.0);
  TXT("CATCH: don't make the lock so tight you break it", 540, 1514, 26, { f: 'PH', align: 'center' }, T(41.9), 1.9);

  // P5 today's move
  box(150, 1576, 780, 112, T(44.714), 0.45);
  const cb = rrect(188, 1594, 50, 50, 8);
  FILL(cb, T(45.0)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(45.0), 0.2);
  TXT('TODAY: one lock on one habit', 260, 1628, 34, { f: 'KB' }, T(45.3), 2.4);
  TXT('auto-debit, or delete one app', 260, 1668, 28, { f: 'PH' }, T(47.9), 1.6);
  MST([[195, 1616], [213, 1640], [251, 1582]], { col: YEL, w: 16, amp: 0.8 }, T(50.608), 0.3);
  INK_([[195, 1616], [213, 1640], [251, 1582]], { w: 4, amp: 0.6 }, T(50.65), 0.25);
  sparks(223, 1618, 44, 60, [-2.6, -2.0, -1.4], T(50.9));

  // P6 the closing loop on DECIDE ONCE
  loop(745, 1062, 160, 46, T(51.6), 0.9);
  TXT('auto-debit or timer?', 690, 1668, 26, { f: 'PH', col: INK2 }, T(53.6), 1.0);
}
