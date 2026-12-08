// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 09/30 — The law of small numbers.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (restaurant rated 5.0 on only 5 reviews vs 4.3 on 2000
// reviews, where will you go?); board B names the book and the idea (the fast brain never asks HOW MANY?, small group →
// extreme result), then a desi example (new batsman, 2 matches, 2 fifties, "next superstar!", 4 coin tosses: all the
// same 1 time in 8); board C writes what people think ("best result = best thing"), wipes it in one pass, writes what
// is true (small groups land at the top AND the bottom; US schools: best ones mostly small, Gates Foundation put about
// $1.7 billion into small schools, the worst ones were mostly small too), the try-today and the callback. Accent chalk
// (yellow) tracks the sample size ("how many?") only. Times follow the Sarvam voice cues
// (content/books/thinking-09/cues.txt).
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
  const rrect = (x0, y0, x1, y1, r, t, d, o = {}) => line([[x0 + r, y0], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [x0 + r, y1], [x0, y1 - r], [x0, y0 + r], [x0 + r, y0 + 1]], t, d, o);
  const ring = (cx, cy, r, t, d, o = {}) => { const p = []; for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + i / 12 * Math.PI * 2 + .05; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return line(p, t, d, o); };

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, five: 1.395, only: 2.601, other: 4.134, k2: 5.945, where: 7.108,
    p2: 8.111, law: 11.14, fast: 13.192, grp: 16.819, extreme: 17.939,
    p3: 19.551, bat: 20.38, star: 23.482, luck: 25.435, coin: 27.818, one8: 29.406,
    p4: 32.054, best: 33.311, thing: 34.869, but: 36.408, small: 37.466, bottom: 39.548, us: 40.57, gates: 42.959,
    bill: 45.89, worst: 47.819,
    p5: 51.032, rating: 52.357, ask: 54.313,
    p6: 56.931, trick: 57.842, cmt: 58.683, ab: 61.698, end: 63.687 };
  const DUR = 65.0;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — 5.0 on 5 reviews vs 4.3 on 2000
  const XA = 140;
  say('New restaurant:', XA, 210, 48, C.p1 + .05, { lspeed: 170 });
  rrect(120, 260, 990, 490, 30, C.p1 + .9, .6, { w: 6 });
  say('RATING 5.0', XA + 40, 380, 72, C.five, { lspeed: 120 });
  say('only 5 reviews', XA + 40, 455, 44, C.only + .2, { lspeed: 160, color: 'yellow' });
  say('The other one:', XA, 600, 44, C.other, { lspeed: 200 });
  rrect(120, 650, 990, 880, 30, C.other + .5, .5, { w: 6 });
  say('RATING 4.3', XA + 40, 770, 72, C.other + .7, { lspeed: 120 });
  say('2000 reviews', XA + 40, 845, 44, C.k2, { lspeed: 160, color: 'yellow' });
  const wh = say('Where will you go?', XA, 1020, 56, C.where - .35, { lspeed: 280 });
  under(XA - 6, wh.x + 6, 1045, wh.end + .03, .3);

  // ── board B (x 1170…2130): the book, the idea, the batsman and the coins
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 120 });
  const k2 = say('Thinking, Fast and Slow', XB, 300, 42, C.p2 + 1.3, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 320, k2.end + .03, .3);
  say('LAW OF SMALL NUMBERS', XB, 430, 40, C.law, { lspeed: 120 });
  say('The fast brain never asks:', XB, 530, 36, C.fast, { lspeed: 200 });
  say('HOW MANY?', XB, 625, 68, C.fast + 1.6, { lspeed: 120, color: 'yellow' });
  const sg = say('Small group =', XB, 720, 32, C.grp, { lspeed: 200 });
  say('EXTREME result', sg.x + 28, 720, 32, C.extreme, { lspeed: 200 });
  line([[1200, 780], [2100, 776]], C.p3, .3, { w: 3 });
  say('New batsman:', XB, 870, 40, C.p3 + .1, { lspeed: 200 });
  say('2 matches, 2 fifties', XB, 945, 44, C.bat + .3, { lspeed: 160 });
  say('"Next superstar!"', XB, 1025, 44, C.star, { lspeed: 160 });
  say('only 2 matches = luck', XB, 1100, 40, C.luck + .3, { lspeed: 170, color: 'yellow' });
  for (let i = 0; i < 4; i++) {
    const cx = XB + 70 + i * 150;
    ring(cx, 1200, 52, C.coin + .2 + i * .25, .25, { w: 5 });
    say('H', cx - 16, 1218, 40, C.coin + .45 + i * .25, { lspeed: 200 });
  }
  const ts = say('4 tosses, all same:', XB, 1320, 36, C.one8 - .1, { lspeed: 220 });
  say('1 in 8', ts.x + 30, 1320, 44, C.one8 + .9, { lspeed: 160, color: 'yellow' });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('Best result =', XC, 340, 60, C.best, { lspeed: 180 }, 'W');
  say('best thing.', XC, 440, 60, C.thing, { lspeed: 180 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 450], [3230, 480]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('Small groups land at', XC, 290, 42, C.small, { lspeed: 180 });
  say('the TOP and the BOTTOM', XC, 365, 38, C.bottom - .4, { lspeed: 170, color: 'yellow' });
  say('US schools:', XC, 470, 38, C.us, { lspeed: 200 });
  say('best ones mostly small', XC, 535, 38, C.us + .9, { lspeed: 200 });
  say('Gates Foundation: ~$1.7 billion', XC, 610, 32, C.gates, { lspeed: 220 });
  say('into small schools', XC, 665, 32, C.bill - .6, { lspeed: 220 });
  say('Worst ones: also small!', XC, 755, 42, C.worst, { lspeed: 180, color: 'yellow' });
  const tt = say('TRY TODAY', XC, 900, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 922, tt.end + .03, .3);
  say('Rating, review, result?', XC, 1000, 40, C.rating, { lspeed: 180 });
  say('First ask: HOW MANY?', XC, 1080, 46, C.ask, { lspeed: 170, color: 'yellow' });
  const sn = say('Small number,', XC, 1200, 44, C.p6 + .05, { lspeed: 220 });
  say('big trick.', sn.x + 30, 1200, 44, C.trick, { lspeed: 220, color: 'yellow' });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [7.85, 550, cyB, 1, 0], [8.5, 1650, cyB, 1, 0],
    [31.75, 1650, cyB, 1, 0], [32.4, 2750, cyB, 1, 0],
    [58.6, 2750, cyB, 1, 0], [60.5, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.other - .04, 'A new restaurant is rated 5.0, but on just 5 reviews.');
  sub(C.other, C.where - .04, 'Another is rated 4.3, with 2,000 reviews.');
  sub(C.where, C.p2 - .04, 'Where will you go?');
  sub(C.p2, C.fast - .04, 'Daniel Kahneman’s book, Thinking, Fast and Slow, calls this the law of small numbers.');
  sub(C.fast, C.grp - .04, 'The fast brain doesn’t check how many people a result is based on.');
  sub(C.grp, C.p3 - .04, 'Small group, extreme result.');
  sub(C.p3, C.star - .04, 'Like a new batsman with two fifties in his first two matches.');
  sub(C.star, C.luck - .04, 'Everyone says: the next superstar!');
  sub(C.luck, C.coin - .04, 'But in two matches, luck plays a huge role.');
  sub(C.coin, C.p4 - .04, 'Toss a coin four times, and about one time in eight they all come out the same.');
  sub(C.p4, C.but - .04, 'People think the best result means the best thing.');
  sub(C.but, C.us - .04, 'But small groups end up at the top, and at the bottom too.');
  sub(C.us, C.gates - .04, 'In America, the best schools turned out to be mostly small,');
  sub(C.gates, C.worst - .04, 'so the Gates Foundation put about $1.7 billion into small schools.');
  sub(C.worst, C.p5 - .04, 'But the worst schools were mostly small too.');
  sub(C.p5, C.rating - .04, 'So try this today.');
  sub(C.rating, C.p6 - .04, 'When you see a rating, review or result, first ask: how many people is this based on?');
  sub(C.p6, C.cmt - .04, 'Small number, big trick.');
  sub(C.cmt, C.end + .8, 'Comment: 5.0 with 5 reviews, or 4.3 with 2,000?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 09/30', FOLLOW0: C.p6 };
}
