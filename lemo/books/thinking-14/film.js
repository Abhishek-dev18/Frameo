// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 14/30 — Regression to the mean: extremes drift back.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (200 runs last match, everyone praises; next match only
// 12 — "nazar lag gayi?", the evil eye?); board B names the book and the idea (every result = skill + luck; on a great day
// luck helped too; next time luck is normal, so the result drifts back toward the average — a chalk dot plot with a
// yellow average line, one high dot, the next dot back near the line), then a desi example (low marks → papa scolds →
// next test better → "scolding works!"?); board C writes what people think ("scolding fixes, praise spoils"), wipes it in
// one pass, writes what is true (after a very bad result the next one is usually better anyway; an Israeli Air Force
// instructor believed the same, Kahneman showed it was just the return to average), the try-today (don't judge one day,
// look at the average of the last 5) and the callback. Accent chalk (yellow) tracks the average only.
// Times follow the Sarvam voice cues (content/books/thinking-14/cues.txt).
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
  const dot = (x, y, t, r = 11, color = 'white') => {
    const pts = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2.1; pts.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
    line(pts, t, .14, { w: 7, color });
  };

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, next: 2.622, said: 4.397, nazar: 5.148, really: 6.117,
    p2: 6.705, book: 8.284, rtm: 9.929, skill: 12.25, luck: 14.703, good: 15.783, with: 16.907, nxt: 17.631, back: 18.828,
    p3: 20.969, scold: 22.985, up: 23.893, papa: 25.614, dekha: 26.404, works: 26.895,
    p4: 28.092, but: 31.509, iaf: 35.608, kah: 38.862,
    p5: 42.442, dont: 43.684, avg5: 47.229,
    p6: 49.042, b: 50.053, cmt: 51.119, q: 52.932, nl: 53.92, end: 54.75 };
  const DUR = 56.5;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — 200 runs, then 12
  const XA = 140;
  say('Last match:', XA, 250, 56, C.p1 + .05, { lspeed: 140 });
  say('200 runs!', XA, 380, 96, C.p1 + .7, { lspeed: 120 });
  say('Everyone: Wow!', XA, 480, 48, C.p1 + 1.7, { lspeed: 200 });
  // two bars: 200 vs 12
  line([[XA + 20, 1000], [XA + 20, 600], [XA + 200, 600], [XA + 200, 1000]], C.p1 + 1.2, .5, { w: 6 });
  line([[XA, 1000], [XA + 760, 1000]], C.p1 + .9, .25, { w: 5 });
  say('Next match:', XA + 330, 720, 48, C.next, { lspeed: 180 });
  say('12 runs', XA + 330, 820, 64, C.next + .8, { lspeed: 180 });
  line([[XA + 400, 1000], [XA + 400, 975], [XA + 580, 975], [XA + 580, 1000]], C.next + 1.5, .25, { w: 6 });
  say('200', XA + 50, 1070, 44, C.next + 1.7, { lspeed: 200 });
  say('12', XA + 450, 1070, 44, C.next + 1.9, { lspeed: 200 });
  say('Evil eye?', XA, 1230, 84, C.nazar, { lspeed: 150 });
  say('Really?', XA, 1350, 60, C.really, { lspeed: 200 });

  // ── board B (x 1170…2130): the book, the idea, the dot plot, the scolding example
  const XB = 1230;
  say('Daniel Kahneman', XB, 200, 50, C.p2 + .05, { lspeed: 140 });
  const bk = say('Thinking, Fast and Slow', XB, 275, 40, C.book, { lspeed: 150 });
  under(XB - 6, bk.x + 6, 295, bk.end + .03, .3);
  say('REGRESSION TO THE MEAN', XB, 375, 32, C.rtm, { lspeed: 150 });
  say('Result = skill + luck', XB, 455, 46, C.skill, { lspeed: 160 });
  // dot plot: axis, yellow average line, ordinary dots, one high dot, the next back near the line
  line([[XB + 10, 520], [XB + 10, 820], [2080, 820]], C.skill + 1.3, .4, { w: 4 });
  for (let k = 0; k < 9; k++) line([[XB + 40 + k * 92, 730], [XB + 90 + k * 92, 730]], C.skill + 1.7 + k * .06, .06, { w: 5, color: 'yellow' });
  say('average', 1940, 715, 30, C.luck, { lspeed: 200, color: 'yellow' });
  const ys = [712, 752, 704, 745];
  ys.forEach((y, k) => dot(XB + 70 + k * 95, y, C.luck + .2 + k * .2, 12));
  dot(XB + 450, 555, C.good, 15);
  say('great day:', XB + 490, 560, 30, C.good + .25, { lspeed: 220 });
  say('skill + good luck', XB + 490, 606, 30, C.with, { lspeed: 220 });
  dot(XB + 545, 738, C.nxt + .3, 15, 'yellow');
  say('next: back near average', XB + 30, 880, 38, C.back, { lspeed: 210, color: 'yellow' });
  line([[1200, 935], [2100, 931]], C.p3, .3, { w: 3 });
  say('Test 1: low marks', XB, 1010, 44, C.p3 + .05, { lspeed: 180 });
  say('Papa scolds.', XB, 1085, 44, C.scold, { lspeed: 200 });
  say('Test 2: marks go up', XB, 1160, 44, C.up, { lspeed: 200 });
  const sw = say('"See? Scolding works!"', XB, 1270, 46, C.dekha, { lspeed: 220 });
  under(XB - 6, sw.x + 6, 1292, sw.end + .03, .3);
  say('Or...?', XB, 1375, 46, C.works + .6, { lspeed: 200, color: 'yellow' });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('Scolding fixes,', XC, 330, 56, C.p4 + 1.0, { lspeed: 200 }, 'W');
  say('praise spoils.', XC, 420, 56, C.p4 + 2.0, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 300], [2290, 320], [2280, 430], [3230, 460]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('After a very bad result,', XC, 285, 42, C.but + 1.5, { lspeed: 230 });
  say('the next one is usually', XC, 355, 42, C.but + 2.3, { lspeed: 230 });
  say('better anyway.', XC, 425, 42, C.but + 3.0, { lspeed: 230 });
  say('An Israeli Air Force', XC, 525, 36, C.iaf, { lspeed: 210 });
  say('instructor believed it too.', XC, 585, 36, C.iaf + 1.2, { lspeed: 210 });
  say('Kahneman: it is just', XC, 670, 42, C.kah, { lspeed: 210 });
  const rt = say('the return to average.', XC, 740, 42, C.kah + 1.3, { lspeed: 210, color: 'yellow' });
  under(XC - 6, rt.x + 6, 762, rt.end + .03, .3, 'yellow');
  const tt = say('TRY TODAY', XC, 880, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 902, tt.end + .03, .3);
  say('Don\'t judge by one', XC, 980, 40, C.dont, { lspeed: 210 });
  say('very good or very bad day.', XC, 1045, 36, C.dont + 1.3, { lspeed: 230 });
  const a5 = say('Look at the average', XC, 1140, 44, C.avg5, { lspeed: 210, color: 'yellow' });
  say('of the last 5.', XC, 1210, 44, C.avg5 + .9, { lspeed: 210, color: 'yellow' });
  say('Not the evil eye.', XC, 1310, 44, C.p6 + .05, { lspeed: 240 });
  say('Just the average.', XC, 1375, 44, C.p6 + .6, { lspeed: 240, color: 'yellow' });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [6.5, 550, cyB, 1, 0], [7.15, 1650, cyB, 1, 0],
    [27.9, 1650, cyB, 1, 0], [28.55, 2750, cyB, 1, 0],
    [50.3, 2750, cyB, 1, 0], [52.1, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.next - .04, 'Last match, 200 runs. The whole group praised you.');
  sub(C.next, C.said - .04, 'Next match, just 12 runs.');
  sub(C.said, C.p2 - .04, 'Everyone said: it’s the evil eye. Really?');
  sub(C.p2, C.skill - .04, 'Daniel Kahneman’s Thinking, Fast and Slow calls this regression to the mean.');
  sub(C.skill, C.good - .04, 'Every result has skill in it, and luck too.');
  sub(C.good, C.nxt - .04, 'On a great day, luck was on your side as well.');
  sub(C.nxt, C.p3 - .04, 'Next time luck is normal, so the result drifts back toward the average.');
  sub(C.p3, C.up - .04, 'A kid gets low marks in a test, and papa scolds him.');
  sub(C.up, C.papa - .04, 'In the next test, the marks go up.');
  sub(C.papa, C.p4 - .04, 'Papa says: see, scolding works.');
  sub(C.p4, C.but - .04, 'People think scolding fixes things and praise spoils them.');
  sub(C.but, C.iaf - .04, 'But the truth is, after a very bad result, the next one is usually better anyway.');
  sub(C.iaf, C.kah - .04, 'An Israeli Air Force instructor believed this too.');
  sub(C.kah, C.p5 - .04, 'Kahneman explained: it’s just the return to average.');
  sub(C.p5, C.dont - .04, 'So try this today.');
  sub(C.dont, C.avg5 - .04, 'Don’t decide based on one very good or very bad day.');
  sub(C.avg5, C.p6 - .04, 'Look at the average of the last five times.');
  sub(C.p6, C.cmt - .04, 'Not the evil eye, just the average.');
  sub(C.cmt, C.end + .8, 'Comment: what do you think, evil eye or luck?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 14/30', FOLLOW0: C.p6 };
}
