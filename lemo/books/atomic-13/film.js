// One Page · Atomic Habits (James Clear) · EP 13/20 — "Have to → get to: same task, new frame".
// Sketchnote page: a 6 am alarm rings and you groan "ugh, I HAVE TO go to the gym" → same gym, same you: can one word
// change the mood? → title ribbon → Clear (Law 2, make it attractive): change how you see the habit, "I have to" →
// "I get to"; yellow = I GET TO (the one thing that matters), a burden → a chance → our HAVE TO / GET TO table: gym →
// a chance to get strong, saving → buying future freedom; same task, different feeling → why: Brooks 2014 (karaoke):
// said "I am excited" ~80% vs "I am anxious" ~53% (bars) → the catch: it's not lying to yourself, a wrong task stays
// wrong → today: rewrite one "have to" as "get to", then do it → pull-back poster, loop on I GET TO. No quote.
const HEADER = 'ONE PAGE · ATOMIC HABITS · EP 13/20';
const V = 0.5;                        // voice offset in the mix
const T = s => s + V;
const DUR = 63.6;
const CUE = { title: T(9.697), box: T(12.796), table: T(20.568), link: T(35.085), catch: T(43.041), act: T(48.123), tick: T(53.148), pull: T(54.364), follow: T(55.5), end: T(57.009) };

const CAM = [
  [0.0, 300, 480, 2.0], [T(1.4), 305, 482, 2.0],                     // P1 the alarm rings
  [T(1.509), 720, 470, 1.9], [T(4.6), 722, 472, 1.9],                //    "I HAVE TO go to the gym"
  [T(4.731), 540, 620, 1.3], [T(9.5), 540, 626, 1.32],               //    same gym, same you; one word?
  [T(9.697), 540, 380, 1.35, 'whip'], [T(12.6), 540, 384, 1.37],     // P2 whip up to the title ribbon
  [T(12.796), 540, 960, 1.18], [T(20.3), 540, 966, 1.2],             //    have to → get to
  [T(20.568), 540, 1225, 1.2], [T(30.6), 540, 1230, 1.22],           // P3 HAVE TO / GET TO table
  [T(30.858), 540, 1440, 1.2], [T(47.9), 540, 1445, 1.22],           // P4 the study + the catch
  [T(48.123), 540, 1580, 1.25], [T(54.1), 540, 1582, 1.27],          // P5 the action box
  [T(54.364), 540, 1050, 0.88], [DUR, 540, 1050, 0.88]];             // P6 pull back: the page as a poster

const SUBS = [];
function sub(c0, en) { SUBS.push({ c0: T(c0), en }); }
sub(0.06, 'The morning alarm rings,');
sub(1.509, 'and out it comes:');
sub(2.867, '"Ugh,');
sub(3.596, 'I have to go to the gym."');
sub(4.731, 'Same gym,');
sub(5.52, 'same you.');
sub(6.28, 'If you change just one word,');
sub(8.115, 'can it change your mood?');
sub(9.697, 'James Clear,');
sub(10.615, 'in his book Atomic Habits, says:');
sub(12.796, 'to make a habit attractive,');
sub(14.747, 'change how you see it.');
sub(16.471, 'Instead of "I have to", say "I get to".');
sub(18.903, 'Not a burden -');
sub(19.873, 'a chance.');
sub(20.568, '"I have to go to the gym"');
sub(21.825, 'becomes');
sub(22.83, '"I get a chance to get strong."');
sub(24.811, '"I have to save money" becomes');
sub(26.783, '"I\'m buying my future freedom."');
sub(29.124, 'Same task, different feeling.');
sub(30.858, 'Research points the same way.');
sub(33.077, 'In a 2014 study, before singing karaoke,');
sub(35.085, 'people who said "I am excited"');
sub(39.138, 'scored 80% on average,');
sub(40.435, 'and those who said "I am anxious": 53%.');
sub(43.041, "The catch: this isn't lying to yourself.");
sub(45.699, "A wrong task doesn't turn right with a new word.");
sub(48.123, 'So today, pick one "have to" task from your list,');
sub(51.569, 'and rewrite it as "get to".');
sub(53.148, 'Then do that same task.');
sub(54.364, 'Same task -');
sub(55.876, 'just "have to" becomes "get to".');
sub(57.009, 'Comment below:');
sub(57.862, 'what\'s at the top of your "have to" list -');
sub(60.387, 'gym, or studies?');
SUBS.forEach((s, i) => { s.c1 = i + 1 < SUBS.length ? SUBS[i + 1].c0 : T(61.295) + 1.6; });

// ---------- drawings ----------
function alarm(cx, cy, t0) {   // a twin-bell alarm clock ringing at 6:00, shake lines
  const face = ell(cx, cy, 70, 70, 0, TAU, 60);
  FILL(face, t0);
  let t = INK_(face, { closed: true, w: 3.6, amp: 0.5 }, t0, 0.14);
  for (const s of [-1, 1]) {
    const bell = ell(cx + s * 52, cy - 66, 26, 20, 0, TAU, 36);
    FILL(bell, t); MRK([bell], { col: GRY, w: 12 }, t + 0.05, 0.1);
    t = INK_(bell, { closed: true, w: 3, amp: 0.4 }, t, 0.07);
    INK_(line(cx + s * 44, cy + 62, cx + s * 58, cy + 88), { w: 3.4, amp: 0.3, passes: 1 }, t, 0.05);
  }
  INK_([[cx, cy - 44], [cx, cy], [cx + 2, cy + 46]], { w: 3.4, amp: 0.2, passes: 1 }, t, 0.06);   // 6:00
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; INK_(line(cx + Math.cos(a) * 56, cy + Math.sin(a) * 56, cx + Math.cos(a) * 62, cy + Math.sin(a) * 62), { w: 2.4, amp: 0.1, passes: 1, col: INK2 }, t + 0.1 + k * 0.01, 0.02); }
  for (const s of [-1, 1]) for (const r of [100, 124]) INK_(ell(cx, cy - 20, r, r, s > 0 ? -1.0 : Math.PI + 0.4, s > 0 ? -0.4 : Math.PI + 1.0, 14), { w: 2.6, amp: 0.5, passes: 1, col: INK2 }, T(0.6) + r * 0.002, 0.08);
  TXT('6:00 AM', cx, cy + 150, 46, { f: 'KB', align: 'center' }, T(0.3), 0.4);
  return TXT('ring ring...', cx, cy + 192, 28, { f: 'PH', align: 'center', col: INK2 }, T(0.9), 0.5);
}
function bubble(cx, cy, t0) {   // a groan speech bubble: UGH... I HAVE TO go to the gym
  const b = rrect(cx - 185, cy - 110, 370, 200, 40);
  FILL(b, t0);
  let t = INK_(b, { closed: true, w: 3.2, amp: 0.7 }, t0, 0.18);
  INK_([[cx - 120, cy + 88], [cx - 190, cy + 150], [cx - 70, cy + 90]], { w: 3.2, amp: 0.5, passes: 1 }, t, 0.08);
  TXT('ugh...', cx, cy - 40, 40, { f: 'KB', align: 'center', col: INK2 }, T(2.87), 0.4);
  TXT('I HAVE TO', cx, cy + 18, 50, { f: 'KB', align: 'center' }, T(3.6), 0.5);
  TXT('go to the gym', cx, cy + 62, 30, { f: 'PH', align: 'center', col: INK2 }, T(4.0), 0.5);
  TXT('same gym, same you', cx, cy + 200, 28, { f: 'PH', align: 'center', col: INK2 }, T(4.73), 0.9);
  return t;
}
function row(left, right, y, tL, tR) {   // one HAVE TO -> GET TO line
  TXT(left, 290, y, 30, { f: 'PH', align: 'center', col: INK2 }, tL, 0.6);
  inkArrow([[460, y - 10], [520, y - 12], [580, y - 10]], { w: 3, amp: 0.3, head: 11 }, tR - 0.15, 0.15);
  return TXT(right, 780, y, 30, { f: 'PH', align: 'center' }, tR, 0.7);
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
  // P1 hook: the alarm, the groan, one word?
  alarm(300, 470, 0.1);
  bubble(735, 450, T(1.51));
  TXT('change 1 word?', 540, 772, 48, { f: 'KB', align: 'center' }, T(6.28), 0.7);
  TXT('can it change the mood?', 540, 816, 30, { f: 'PH', align: 'center', col: INK2 }, T(8.12), 0.9);

  // P2 title + have to → get to; yellow on I GET TO
  ribbon(540, 205, 600, 82, 'ATOMIC HABITS', 54, T(9.697), { d: 0.45 });
  TXT('by James Clear', 540, 290, 30, { f: 'PH', align: 'center', col: INK2 }, T(10.6));
  box(120, 860, 840, 240, T(12.6), 0.45);
  TXT('make it attractive: change how you see it', 540, 910, 30, { f: 'PH', align: 'center', col: INK2 }, T(12.8), 1.6);
  TXT('I HAVE TO', 330, 1000, 52, { f: 'KB', align: 'center', col: INK2 }, T(16.47), 0.5);
  INK_([[200, 990], [330, 984], [462, 978]], { w: 4.4, amp: 0.6, passes: 1 }, T(17.6), 0.18);   // struck through
  inkArrow([[490, 986], [540, 982], [590, 986]], { w: 3.4, amp: 0.3, head: 13 }, T(17.8), 0.15);
  swash(632, 912, 990, T(18.0), 0.35);
  TXT('I GET TO', 772, 1000, 56, { f: 'KB', align: 'center' }, T(17.9), 0.5);
  TXT('a burden  ->  a chance', 540, 1066, 32, { f: 'PH', align: 'center' }, T(18.9), 1.2);

  // P3 the HAVE TO / GET TO table
  TXT('HAVE TO', 290, 1150, 38, { f: 'KB', align: 'center', col: INK2 }, T(20.57), 0.4);
  TXT('GET TO', 780, 1150, 38, { f: 'KB', align: 'center' }, T(21.4), 0.4);
  INK_([[150, 1166], [540, 1169], [930, 1165]], { w: 2.4, amp: 0.6, passes: 1 }, T(20.9), 0.25);
  row('go to the gym', 'a chance to get strong', 1206, T(20.7), T(22.83));
  row('save money', 'buy future freedom', 1250, T(24.81), T(26.78));
  TXT('same task, different feeling', 540, 1304, 36, { f: 'KB', align: 'center' }, T(29.12), 1.2);

  // P4 the study + the catch
  TXT('study (Brooks, 2014): before karaoke, people said...', 540, 1360, 26, { f: 'PH', align: 'center', col: INK2 }, T(33.08), 2.2);
  bar(380, 1400, 312, '"I am anxious"', '53%', false, T(40.44));
  bar(380, 1440, 471, '"I am excited"', '80%', true, T(35.6));
  TXT('CATCH: not lying to yourself', 540, 1500, 34, { f: 'KB', align: 'center' }, T(43.04), 1.2);
  TXT('a wrong task stays wrong', 540, 1538, 26, { f: 'PH', align: 'center', col: INK2 }, T(45.7), 1.0);

  // P5 today's move
  box(150, 1572, 780, 112, T(48.123), 0.45);
  const cb = rrect(188, 1590, 50, 50, 8);
  FILL(cb, T(48.5)); INK_(cb, { closed: true, w: 3.2, amp: 0.8 }, T(48.5), 0.2);
  TXT('TODAY: 1 "have to" -> "get to"', 260, 1624, 34, { f: 'KB' }, T(48.9), 1.4);
  TXT('then do the same task', 260, 1664, 28, { f: 'PH' }, T(53.15), 0.9);
  MST([[195, 1612], [213, 1636], [251, 1578]], { col: YEL, w: 16, amp: 0.8 }, T(53.6), 0.3);
  INK_([[195, 1612], [213, 1636], [251, 1578]], { w: 4, amp: 0.6 }, T(53.65), 0.25);
  sparks(223, 1614, 44, 60, [-2.6, -2.0, -1.4], T(53.9));

  // P6 the closing loop on I GET TO
  loop(772, 992, 170, 52, T(54.8), 0.9);
  TXT('gym or study?', 690, 1664, 26, { f: 'PH', col: INK2 }, T(57.86), 1.0);
}
