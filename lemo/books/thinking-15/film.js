// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 15/30 — Taming intuitive predictions.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (a relative: "reads fluently at 4 → future topper!" — one
// fact, the whole future?); board B names the book and the idea (a strong impression makes the fast brain give an equally
// extreme prediction; early reading and later marks share only a weak link — dashed chalk link), then a desi example
// (one brilliant interview → "a star!"; one interview is not a year of work); board C writes what people think ("strong
// impression = big prediction"), wipes it in one pass, writes what's true (start at the average, move only as far as the
// evidence is strong — a chalk number line AVERAGE → GUT with a yellow arrow stopping in between; Kahneman & Tversky's
// fix), the try-today (three questions: average? gut? how strong is the link? → stop in between) and the callback.
// Accent chalk (yellow) tracks the prediction only. Times follow the Sarvam voice cues (content/books/thinking-15/cues.txt).
import { Stroke, catmull } from './js/chalk.js';
import { writeLatin } from './js/hand.js';

export function build(W, H) {
  const S = [], EV = [], SUBS = [];
  const add = (arr, layer = 'B') => { arr.forEach(s => { s.layer = layer; S.push(s); }); return arr; };
  const say = (txt, x, by, cap, t, o = {}, layer = 'B') => {
    const s = writeLatin(txt, x, by, cap, t, { lspeed: 70, ...o }); add(s, layer); s.x = s.x ?? x; return s;
  };
  const line = (pts, t, d, o = {}, layer = 'B') => { const s = new Stroke(catmull(pts, 10), { kind: 'write', w: o.w ?? 5.5, color: o.color || 'white', taper: .3, land: .6, skip: .12, endSpecks: true }); s.t0 = t; s.t1 = t + d; add([s], layer); return s; };
  const under = (x0, x1, y, t, d = .3, color = 'white') => line([[x0, y + 3], [(x0 + x1) / 2, y - 2], [x1, y - 6]], t, d, { color });
  const arrow = (x0, y0, x1, y1, t, d = .35, color = 'white', w = 6) => {
    line([[x0, y0], [x1, y1]], t, d, { color, w });
    const a = Math.atan2(y1 - y0, x1 - x0), L = 30;
    line([[x1 - L * Math.cos(a - .5), y1 - L * Math.sin(a - .5)], [x1, y1], [x1 - L * Math.cos(a + .5), y1 - L * Math.sin(a + .5)]], t + d, .15, { color, w });
  };

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, topper: 3.812, one: 5.123,
    p2: 7.63, book: 9.272, ex: 10.852, fast: 12.352, extreme: 15.08, but: 17.396, marks: 18.565, weak: 19.9,
    p3: 21.215, mgr: 23.61, star: 24.527, one3: 25.946,
    p4: 28.528, truth: 31.97, avg: 33.048, move: 34.646, kt: 37.676,
    p5: 41.094, ask: 42.517, q1: 44.503, q2: 45.603, q3: 46.668, stop: 49.277,
    p6: 50.336, soft: 51.669, cmt: 52.659, q: 53.548, end: 54.878 };
  const DUR = 56.6;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — reads at 4 → future topper?
  const XA = 140;
  say('Age 4:', XA, 250, 56, C.p1 + .05, { lspeed: 140 });
  say('Reads fluently!', XA, 370, 62, C.p1 + .6, { lspeed: 160 });
  say('Relatives:', XA, 490, 48, C.p1 + 2.2, { lspeed: 200 });
  say('Future topper!', XA, 610, 66, C.topper, { lspeed: 150 });
  // a small open book → long arrow → a big star
  line([[200, 900], [300, 870], [400, 900], [400, 990], [300, 960], [200, 990], [200, 900]], C.topper + 1.0, .35, { w: 5 });
  line([[300, 870], [300, 960]], C.topper + 1.35, .1, { w: 4 });
  arrow(450, 930, 700, 930, C.one - .2, .3);
  const st = []; for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 55 : 130; st.push([840 + r * Math.cos(a), 935 + r * Math.sin(a)]); }
  line(st, C.one + .2, .5, { w: 6 });
  say('One fact,', XA, 1200, 80, C.one + .2, { lspeed: 200 });
  say('the whole future?', XA, 1320, 60, C.one + .9, { lspeed: 280 });

  // ── board B (x 1170…2130): the book, the idea, the weak link, the interview example
  const XB = 1230;
  say('Daniel Kahneman', XB, 200, 50, C.p2 + .05, { lspeed: 140 });
  const bk = say('Thinking, Fast and Slow', XB, 275, 40, C.book, { lspeed: 150 });
  under(XB - 6, bk.x + 6, 295, bk.end + .03, .3);
  say('INTUITIVE PREDICTIONS', XB, 375, 32, C.ex, { lspeed: 150 });
  say('Strong impression', XB, 465, 46, C.fast, { lspeed: 150 });
  say('= extreme prediction', XB, 540, 46, C.extreme, { lspeed: 160, color: 'yellow' });
  say('reads early', XB, 690, 36, C.but, { lspeed: 200 });
  for (let k = 0; k < 5; k++) line([[1575 + k * 42, 678], [1600 + k * 42, 678]], C.marks - .1 + k * .08, .07, { w: 4 });
  say('later marks', 1800, 690, 32, C.marks, { lspeed: 200 });
  say('weak link', 1560, 770, 36, C.weak, { lspeed: 200 });
  line([[1200, 840], [2100, 836]], C.p3 - .1, .3, { w: 3 });
  say('Interview: great answers', XB, 930, 40, C.p3 + .05, { lspeed: 200 });
  say('Manager: "A star!"', XB, 1010, 44, C.star, { lspeed: 200 });
  say('1 good interview', XB, 1120, 50, C.one3, { lspeed: 200 });
  say('is not 1 year of work.', XB, 1200, 44, C.one3 + 1.1, { lspeed: 220, color: 'yellow' });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('Strong impression', XC, 330, 50, C.p4 + 1.0, { lspeed: 200 }, 'W');
  say('= big prediction.', XC, 420, 50, C.p4 + 2.0, { lspeed: 200 }, 'W');
  const wipe = { t0: C.truth - .05, t1: C.truth + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 300], [2290, 320], [2280, 430], [3230, 460]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.truth + .85, { lspeed: 200 });
  say('Start at the average,', XC, 285, 42, C.avg, { lspeed: 220 });
  say('move only as far as', XC, 355, 42, C.move, { lspeed: 220 });
  say('the evidence is strong.', XC, 425, 42, C.move + 1.3, { lspeed: 230 });
  // number line: average … gut, the yellow prediction stops in between
  line([[2360, 540], [3170, 540]], C.move + .2, .35, { w: 5 });
  line([[2370, 515], [2370, 565]], C.move + .55, .1, { w: 6 });
  line([[3160, 515], [3160, 565]], C.move + .65, .1, { w: 6 });
  say('average', 2330, 615, 32, C.move + .8, { lspeed: 220 });
  say('gut', 3110, 615, 32, C.move + 1.2, { lspeed: 220 });
  arrow(2370, 505, 2760, 505, C.move + 2.0, .5, 'yellow', 7);
  say('Kahneman & Tversky:', XC, 720, 38, C.kt, { lspeed: 210 });
  say('a fix for gut predictions.', XC, 780, 38, C.kt + 1.2, { lspeed: 230 });
  const tt = say('TRY TODAY', XC, 900, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 922, tt.end + .03, .3);
  say('1. Average?', XC, 1000, 44, C.q1, { lspeed: 220 });
  say('2. Gut says?', XC, 1070, 44, C.q2, { lspeed: 220 });
  say('3. How strong is the link?', XC, 1140, 40, C.q3, { lspeed: 230 });
  say('Then stop in between.', XC, 1215, 42, C.stop - .3, { lspeed: 230, color: 'yellow' });
  say('Strong impression,', XC, 1310, 44, C.p6 + .05, { lspeed: 240 });
  say('soft prediction.', XC, 1375, 44, C.soft, { lspeed: 240, color: 'yellow' });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [7.5, 550, cyB, 1, 0], [8.15, 1650, cyB, 1, 0],
    [28.3, 1650, cyB, 1, 0], [28.95, 2750, cyB, 1, 0],
    [52.5, 2750, cyB, 1, 0], [54.2, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
  ];
  const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const camAt = t => {
    let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
    const a = keys[i], b = keys[i + 1], u = eio(Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0] || 1))));
    const s = 1 / ((1 / a[3]) + ((1 / b[3]) - (1 / a[3])) * u);
    return { cx: a[1] + (b[1] - a[1]) * u, cy: a[2] + (b[2] - a[2]) * u, s, shot: i };
  };

  // ── subtitles (English, one per phrase group)
  const sub = (t0, t1, en) => { SUBS.push({ t0, t1, en }); EV.push({ t: t0, type: 'sub', t1, en }); };
  sub(C.p1, C.topper - .04, 'A relative says: this kid was reading fluently at just four.');
  sub(C.topper, C.one - .04, 'Sure to be a topper!');
  sub(C.one, C.p2 - .04, 'How did one fact reveal the whole future?');
  sub(C.p2, C.fast - .04, 'Daniel Kahneman’s Thinking, Fast and Slow has an example just like this.');
  sub(C.fast, C.but - .04, 'The stronger the impression, the more extreme the fast brain’s prediction.');
  sub(C.but, C.p3 - .04, 'But early reading and later marks have only a weak link.');
  sub(C.p3, C.mgr - .04, 'In an interview, a candidate gave brilliant answers.');
  sub(C.mgr, C.one3 - .04, 'The manager said: this one will be a star!');
  sub(C.one3, C.p4 - .04, 'But one good interview doesn’t show a whole year of work.');
  sub(C.p4, C.truth - .04, 'People think: the stronger the impression, the bigger the prediction.');
  sub(C.truth, C.kt - .04, 'The truth: start from the average, then move only as far as the evidence is solid.');
  sub(C.kt, C.p5 - .04, 'Kahneman and Tversky gave this very fix.');
  sub(C.p5, C.q1 - .04, 'So try this today: before a big prediction about someone, ask three questions.');
  sub(C.q1, C.q3 - .04, 'What’s the average? What does your gut say?');
  sub(C.q3, C.p6 - .04, 'And how strong is the link? Then stop somewhere in between.');
  sub(C.p6, C.cmt - .04, 'Strong impression, soft prediction.');
  sub(C.cmt, C.end + .8, 'Comment: gut feeling or the average?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 15/30', FOLLOW0: C.p6 };
}
