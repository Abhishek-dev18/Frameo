// One Page · Atomic Habits (James Clear) · EP 12/20 — "The tribe effect: what your group does feels normal".
// Sketchnote page: at the hostel everyone ran at 6 am so you ran too; back home: alarm off, asleep → "what changed: you,
// or the people around you?" → title ribbon → we copy the habits of our group, from three kinds of people: the close /
// the many / the powerful (Clear's three groups) → yellow = GROUP NORMAL = YOUR NORMAL (the one thing that matters) →
// our THEY / YOU table: friends at the gym, office samosas at 5 pm; the book's Polgar story (Laszlo made chess normal at
// home, daughter Judit a grandmaster at 15) → why: Christakis & Fowler (Framingham, 12,067 people, 32 years): a close
// friend became obese → ~57% higher odds → the catch: it works both ways, wrong group = wrong normal → today: find one
// group where your habit is already normal → pull-back poster, loop on the group-normal line. No quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 12/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 64.7;
const CUE = { title: T(8.891), box: T(12.057), exam: T(22.726), link: T(40.115), catch: T(43.655), act: T(47.106), tick: T(53.766), pull: T(55.766), follow: T(57.0), end: T(58.074) };

const CAM = [
  [0.0, 300, 470, 2.0], [T(3.4), 305, 474, 2.0],                     // P1 the hostel: everyone runs at 6
  [T(3.665), 770, 470, 2.0], [T(5.7), 772, 472, 2.0],                //    home: alarm off, asleep
  [T(5.89), 540, 600, 1.3], [T(8.7), 540, 604, 1.32],                //    what changed?
  [T(8.891), 540, 380, 1.35, 'whip'], [T(11.9), 540, 384, 1.37],     // P2 whip up to the title ribbon
  [T(12.057), 540, 945, 1.15], [T(22.5), 540, 950, 1.17],            //    the three groups + the group's normal
  [T(22.726), 540, 1225, 1.2], [T(34.3), 540, 1230, 1.22],           // P3 THEY / YOU table + Polgar
  [T(34.546), 540, 1440, 1.2], [T(46.9), 540, 1445, 1.22],           // P4 the study + the catch
  [T(47.106), 540, 1580, 1.25], [T(55.5), 540, 1582, 1.27],          // P5 the action box
  [T(55.766), 540, 1050, 0.88], [DUR, 540, 1050, 0.88]];             // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'At the hostel, everyone went for a run at 6 am,');
sub(2.442, 'so you started going too.');
sub(3.665, 'Back home: alarm off,');
sub(5.2, 'back to sleep.');
sub(5.89, 'What changed?');
sub(6.698, 'You - or the people around you?');
sub(8.891, 'James Clear,');
sub(9.948, 'in his book Atomic Habits, says:');
sub(12.057, 'we copy the habits of our group.');
sub(14.436, 'From three kinds of people:');
sub(15.753, 'the close,');
sub(16.689, 'the many,');
sub(17.756, 'and the ones we look up to.');
sub(19.627, "What's normal in the group");
sub(21.231, 'feels normal to us.');
sub(22.726, 'Friends go to the gym?');
sub(23.6, 'So do you.');
sub(24.5, 'Everyone at the office eats samosas at 5?');
sub(26.9, 'So do you.');
sub(27.69, 'In the book,');
sub(28.242, 'Laszlo Polgar made chess normal at home,');
sub(31.522, 'and his daughter Judit');
sub(32.759, 'became a grandmaster at 15.');
sub(34.546, 'In a big study,');
sub(35.715, '12,000 people were followed for 32 years.');
sub(38.319, 'When a close friend became obese,');
sub(40.115, 'your own odds rose by about 57%.');
sub(43.655, 'The catch: it works the other way too.');
sub(45.293, 'Wrong group,');
sub(46.188, 'wrong normal.');
sub(47.106, 'So today,');
sub(48.004, 'find one group');
sub(49.377, 'where the habit you want is already normal.');
sub(51.956, 'A running club,');
sub(52.924, 'a reading group,');
sub(53.766, 'or just one friend who does it every day.');
sub(55.766, 'Want to change a habit?');
sub(56.979, 'First, change your group.');
sub(58.074, 'Comment below:');
sub(59.21, 'your next habit -');
sub(60.574, 'alone,');
sub(61.373, 'or with a group?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(62.228) + 1.6; });

// ---------- drawings ----------
function runner(cx, cy, s, t0, ph) {   // a stick runner mid-stride (geometric, pen only)
  const hd = ell(cx + 6 * s, cy - 78 * s, 15 * s, 15 * s, 0, TAU, 30);
  FILL(hd, t0);
  let t = INK_(hd, { closed: true, w: 3, amp: 0.4 }, t0, 0.07);
  t = INK_([[cx + 3 * s, cy - 62 * s], [cx - 4 * s, cy - 10 * s]], { w: 3.4, amp: 0.3, passes: 1 }, t, 0.05);
  const a = ph ? 1 : -1;
  t = INK_([[cx + 26 * s * a, cy - 30 * s], [cx + 2 * s, cy - 48 * s], [cx - 22 * s * a, cy - 36 * s]], { w: 3, amp: 0.3, passes: 1 }, t, 0.06);
  t = INK_([[cx + 22 * s, cy + 22 * s], [cx + 14 * s, cy + 2 * s], [cx - 4 * s, cy - 10 * s], [cx - 18 * s, cy + 14 * s], [cx - 36 * s, cy + 24 * s]], { w: 3, amp: 0.3, passes: 1 }, t, 0.08);
  return t;
}
function hostel(cx, cy, t0) {   // three runners on a track line, a small 6 AM sun
  let t = t0;
  [[-110, 0.9, 1], [0, 1.0, 0], [110, 0.9, 1]].forEach(([dx, s, ph], i) => { t = runner(cx + dx, cy + 20, s, t0 + i * 0.35, ph); });
  INK_(line(cx - 190, cy + 50, cx + 190, cy + 52), { w: 2.6, amp: 0.8, passes: 1, col: INK2 }, t, 0.12);
  for (const dx of [-160, -60, 40, 140]) MST(line(cx + dx, cy + 62, cx + dx + 30, cy + 62), { col: GRY2, w: 6 }, t + 0.1, 0.05);
  const sun = ell(cx + 150, cy - 120, 24, 24, 0, TAU, 40);
  FILL(sun, t0 + 0.5); MRK([sun], { col: GRY, w: 12 }, t0 + 0.6, 0.1); INK_(sun, { closed: true, w: 2.6, amp: 0.4 }, t0 + 0.5, 0.08);
  TXT('6 AM', cx + 150, cy - 70, 24, { f: 'PH', align: 'center', col: INK2 }, t0 + 0.7, 0.3);
  TXT('HOSTEL', cx, cy + 150, 46, { f: 'KB', align: 'center' }, T(0.9), 0.4);
  return TXT('everyone runs - you too', cx, cy + 192, 28, { f: 'PH', align: 'center', col: INK2 }, T(2.44), 0.7);
}
function home(cx, cy, t0) {   // a bed with a sleeper under a blanket, an alarm clock switched off, zzz
  const frame = [[cx - 170, cy - 60], [cx - 170, cy + 60], [cx - 170, cy + 20], [cx + 170, cy + 20], [cx + 170, cy + 60], [cx + 170, cy - 10]];
  let t = INK_(frame, { w: 3.4, amp: 0.5 }, t0, 0.16);
  const blanket = [[cx - 90, cy + 18], [cx - 92, cy - 22], [cx - 40, cy - 36], [cx + 60, cy - 30], [cx + 150, cy - 24], [cx + 152, cy + 18]];
  FILL(blanket, t); MRK([blanket], { col: GRY, w: 12 }, t + 0.1, 0.12);
  t = INK_(blanket, { closed: true, w: 3, amp: 0.6 }, t, 0.14);
  const hd = ell(cx - 122, cy - 20, 22, 20, 0, TAU, 36);
  FILL(hd, t); t = INK_(hd, { closed: true, w: 3, amp: 0.4 }, t, 0.07);
  const pil = rrect(cx - 160, cy - 6, 70, 24, 10); t = INK_(pil, { closed: true, w: 2.4, amp: 0.4 }, t, 0.06);
  TXT('z', cx - 80, cy - 70, 30, { f: 'KB', col: INK2 }, t, 0.1);
  TXT('z', cx - 58, cy - 100, 38, { f: 'KB', col: INK2 }, t + 0.15, 0.1);
  TXT('Z', cx - 28, cy - 136, 46, { f: 'KB', col: INK2 }, t + 0.3, 0.1);
  const clk = ell(cx + 110, cy - 120, 30, 30, 0, TAU, 40);
  FILL(clk, t0 + 0.2); INK_(clk, { closed: true, w: 3, amp: 0.4 }, t0 + 0.2, 0.08);
  INK_([[cx + 110, cy - 138], [cx + 110, cy - 120], [cx + 124, cy - 112]], { w: 2.6, amp: 0.2, passes: 1 }, t0 + 0.3, 0.05);
  INK_(line(cx + 70, cy - 160, cx + 150, cy - 80), { w: 3.4, amp: 0.4, passes: 1 }, T(4.4), 0.1);
  TXT('HOME', cx, cy + 150, 46, { f: 'KB', align: 'center' }, T(3.67), 0.4);
  return TXT('alarm off... asleep', cx, cy + 192, 28, { f: 'PH', align: 'center', col: INK2 }, T(4.6), 0.7);
}
function row(left, right, y, tL, tR) {   // one THEY -> YOU line
  TXT(left, 290, y, 30, { f: 'PH', align: 'center', col: INK2 }, tL, 0.5);
  inkArrow([[450, y - 10], [510, y - 12], [570, y - 10]], { w: 3, amp: 0.3, head: 11 }, tR - 0.15, 0.15);
  return TXT(right, 760, y, 30, { f: 'PH', align: 'center' }, tR, 0.5);
}
function bar(x0, y, len, label, val, yellow, t0) {   // one horizontal bar of the study chart
  TXT(label, x0 - 16, y + 10, 26, { f: 'PH', align: 'right', col: INK2 }, t0, 0.5);
  const b = rrect(x0, y - 14, len, 30, 6);
  FILL(b, t0 + 0.3);
  if (yellow) MST([[x0 + 4, y + 1], [x0 + len - 4, y + 1]], { col: YEL, w: 26, amp: 0.6 }, t0 + 0.35, 0.5);
  else MRK([b], { col: GRY, w: 12 }, t0 + 0.35, 0.4);
  INK_(b, { closed: true, w: 2.8, amp: 0.4 }, t0 + 0.3, 0.3);
  return TXT(val, x0 + len + 14, y + 12, yellow ? 36 : 28, { f: yellow ? 'KB' : 'PH', col: yellow ? INK : INK2 }, t0 + 0.8, 0.4);
}

function buildPage() {
  // P1 hook: the hostel runs, home sleeps
  hostel(300, 450, 0.1);
  home(770, 470, T(3.67));
  TXT('what changed?', 540, 772, 48, { f: 'KB', align: 'center' }, T(5.89), 0.6);
  TXT('you - or the people around you?', 540, 816, 30, { f: 'PH', align: 'center', col: INK2 }, T(6.7), 1.2);

  // P2 title + the three groups; yellow on GROUP NORMAL = YOUR NORMAL
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(8.891), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(10.0));
  box(120, 850, 840, 250, T(11.9), 0.45);
  TXT('we copy the habits of our group', 540, 902, 32, { f: 'PH', align: 'center', col: INK2 }, T(12.06), 1.4);
  TXT('3 kinds of people:', 540, 946, 26, { f: 'PH', align: 'center', col: INK2 }, T(14.44), 0.8);
  TXT('CLOSE', 270, 996, 40, { f: 'KB', align: 'center' }, T(15.75), 0.4);
  TXT('MANY', 540, 996, 40, { f: 'KB', align: 'center' }, T(16.69), 0.4);
  TXT('POWERFUL', 810, 996, 40, { f: 'KB', align: 'center' }, T(17.76), 0.5);
  swash(222, 858, 1056, T(21.23), 0.4);
  TXT('GROUP NORMAL = YOUR NORMAL', 540, 1062, 44, { f: 'KB', align: 'center' }, T(19.63), 1.0);

  // P3 the THEY / YOU table + the Polgar story in the book
  TXT('THEY', 290, 1150, 38, { f: 'KB', align: 'center', col: INK2 }, T(22.73), 0.4);
  TXT('YOU', 760, 1150, 38, { f: 'KB', align: 'center' }, T(23.4), 0.4);
  INK_([[150, 1166], [540, 1169], [930, 1165]], { w: 2.4, amp: 0.6, passes: 1 }, T(23.0), 0.25);
  row('friends: gym', 'gym too', 1206, T(22.9), T(23.6));
  row('office: 5 pm samosa', 'samosa too', 1248, T(24.5), T(26.9));
  TXT('in the book: Laszlo Polgar made chess normal at home', 540, 1294, 26, { f: 'PH', align: 'center', col: INK2 }, T(28.24), 2.4);
  TXT('daughter Judit: grandmaster at 15', 540, 1334, 34, { f: 'KB', align: 'center' }, T(31.52), 1.4);

  // P4 the study + the catch
  TXT('study: 12,067 people followed for 32 years', 540, 1378, 26, { f: 'PH', align: 'center', col: INK2 }, T(34.55), 2.4);
  bar(380, 1414, 300, 'friend stayed', 'base', false, T(38.32));
  bar(380, 1452, 471, 'friend became obese', '+57%', true, T(40.12));
  TXT('CATCH: it works both ways', 540, 1506, 34, { f: 'KB', align: 'center' }, T(43.66), 1.2);
  TXT('wrong group -> wrong normal', 540, 1542, 26, { f: 'PH', align: 'center', col: INK2 }, T(45.29), 1.0);

  // P5 today's move
  box(150, 1572, 780, 112, T(47.106), 0.45);
  const cb = rrect(188, 1590, 50, 50, 8);
  FILL(cb, T(47.5)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(47.5), 0.2);
  TXT('TODAY: find 1 group', 260, 1624, 34, { f: 'KB' }, T(48.0), 1.2);
  TXT('where your habit is normal', 260, 1664, 28, { f: 'PH' }, T(49.38), 1.4);
  MST([[195, 1612], [213, 1636], [251, 1578]], { col: YEL, w: 16, amp: 0.8 }, T(53.77), 0.3);
  INK_([[195, 1612], [213, 1636], [251, 1578]], { w: 4, amp: 0.6 }, T(53.82), 0.25);
  sparks(223, 1614, 44, 60, [-2.6, -2.0, -1.4], T(54.05));

  // P6 the closing loop on the group-normal line
  loop(540, 1048, 350, 44, T(56.0), 0.9);
  TXT('alone or group?', 660, 1664, 26, { f: 'PH', col: INK2 }, T(58.07), 1.0);
}
