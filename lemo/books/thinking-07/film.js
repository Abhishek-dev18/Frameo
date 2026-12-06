// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 07/30 — The halo effect.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (an interview: smart look ✓, fluent English ✓, a yellow
// halo appears over the candidate, "good at work too!", work questions asked: 0); board B names the book and the idea
// (one good thing → everything looks good), then the old word-order test the book retells (Asch 1946: Alan and Ben,
// the same six traits in opposite order; most people prefer Alan); board C writes what people think ("I judge each
// quality separately"), wipes it in one pass, writes what is true (the first thing colours the rest; Kahneman caught it
// in his own exam grading and switched to one question at a time across all copies), then the try-today and the
// callback. Accent chalk (yellow) tracks the halo / the first impression only. Times follow the Sarvam voice cues
// (content/books/thinking-07/cues.txt).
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
  const ell = (cx, cy, rx, ry, t, d, o = {}) => { const p = []; for (let i = 0; i <= 14; i++) { const a = -Math.PI / 2 + i / 14 * Math.PI * 2 * 1.02; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return line(p, t, d, o); };
  const tick = (x, y, t) => line([[x, y - 18], [x + 16, y], [x + 50, y - 46]], t, .18, { w: 6 });

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, smart: 1.583, eng: 2.655, guess: 3.731, good: 4.755, asked: 5.902,
    p2: 7.965, tfs: 9.546, halo: 11.131, one: 12.744, all: 14.102,
    p3: 17.217, alan: 18.798, aw: 19.476, aw2: 21.151, ben: 22.773, bw: 23.475, most: 25.703, order: 27.867,
    p4: 29.198, sep: 30.323, but: 32.884, first: 33.795, kah: 36.189, marks: 38.809, pull: 40.286, fix: 42.218, all2: 44.816,
    p5: 46.844, score: 48.02, total: 51.641,
    p6: 52.59, shine: 53.575, cmt: 54.83, ab: 56.767, end: 57.728 };
  const DUR = 59.0;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — an interview, two ticks, a halo
  const XA = 140;
  say('Interview', XA, 210, 64, C.p1 + .1, { lspeed: 140 });
  rrect(120, 290, 715, 640, 30, C.p1 + .5, .6, { w: 6 });                // the candidate's card
  say('Candidate', 170, 370, 36, C.p1 + .9, { lspeed: 180 });
  line([[160, 400], [680, 396]], C.p1 + 1.2, .2, { w: 3 });
  say('Smart look', 170, 480, 38, C.smart, { lspeed: 170 });
  tick(640, 480, C.smart + .7);
  say('Fluent English', 170, 580, 38, C.eng, { lspeed: 170 });
  tick(640, 580, C.eng + .8);
  ell(870, 430, 62, 62, C.p1 + 1.3, .4, { w: 6 });                       // the candidate: a chalk figure
  line([[870, 492], [870, 700]], C.p1 + 1.7, .2, { w: 6 });
  line([[770, 580], [870, 540], [970, 580]], C.p1 + 1.85, .2, { w: 6 });
  line([[870, 700], [800, 830]], C.p1 + 2.0, .15, { w: 6 });
  line([[870, 700], [940, 830]], C.p1 + 2.1, .15, { w: 6 });
  ell(870, 338, 80, 20, C.good, .5, { color: 'yellow', w: 7 });          // the halo
  say('Your guess:', XA, 760, 40, C.guess, { lspeed: 170 });
  say('Good at work too!', XA, 850, 50, C.good + .2, { lspeed: 170, color: 'yellow' });
  say('Work questions asked:', XA, 990, 44, C.asked, { lspeed: 170 });
  const zero = say('0', XA + 20, 1250, 160, C.asked + 1.0, { lspeed: 160 });
  ell(XA + 95, 1172, 105, 118, zero.end + .05, .35, { w: 5 });

  // ── board B (x 1170…2130): the book, the idea, and the Alan / Ben test
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 120 });
  const k2 = say('Thinking, Fast and Slow', XB, 300, 42, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 320, k2.end + .03, .3);
  say('HALO EFFECT', XB, 440, 70, C.halo, { lspeed: 110 });
  say('One good thing', XB, 545, 44, C.one, { lspeed: 160 });
  say('= everything', XB, 615, 44, C.all, { lspeed: 160 });
  say('looks good.', XB, 685, 44, C.all + .9, { lspeed: 160 });
  ell(1980, 590, 50, 50, C.one + .2, .35, { w: 6 });                      // small figure with a halo
  line([[1980, 640], [1980, 700]], C.one + .55, .12, { w: 6 });
  ell(1980, 515, 66, 16, C.all, .45, { color: 'yellow', w: 7 });
  line([[1200, 740], [2100, 736]], C.p3, .3, { w: 3 });
  say('An old test (Asch, 1946)', XB, 815, 36, C.p3 + .2, { lspeed: 160 });
  const XB2 = 1700;
  const al = say('ALAN', XB, 900, 50, C.alan, { lspeed: 160 });
  under(XB - 4, al.x + 4, 918, al.end + .02, .2);
  const be = say('BEN', XB2, 900, 50, C.ben, { lspeed: 160 });
  under(XB2 - 4, be.x + 4, 918, be.end + .02, .2);
  const traits = ['intelligent', 'industrious', 'impulsive', 'critical', 'stubborn', 'envious'];
  traits.forEach((w, i) => say(w, XB, 980 + i * 56, 34, C.aw + i * .33, { lspeed: 220, color: i === 0 ? 'yellow' : 'white' }));
  traits.slice().reverse().forEach((w, i) => say(w, XB2, 980 + i * 56, 34, C.bw + i * .3, { lspeed: 220, color: i === 0 ? 'yellow' : 'white' }));
  say('Most people prefer Alan.', XB, 1315, 38, C.most, { lspeed: 160 });
  say('Only the order changed.', XB, 1380, 34, C.order - .1, { lspeed: 260 });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('I judge each quality', XC, 340, 48, C.sep, { lspeed: 200 }, 'W');
  say('separately.', XC, 440, 48, C.sep + 1.3, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 450], [3230, 480]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('The FIRST thing', XC, 300, 54, C.first + .1, { lspeed: 170, color: 'yellow' });
  say('colours everything else.', XC, 380, 40, C.first + 1.2, { lspeed: 170 });
  say('Kahneman, grading exams:', XC, 495, 38, C.kah, { lspeed: 170 });
  say('Answer 1 marks', XC, 565, 40, C.marks, { lspeed: 170 });
  say('pulled Answer 2 marks.', XC, 635, 40, C.pull, { lspeed: 170 });
  say('His fix: one question', XC, 735, 40, C.fix, { lspeed: 170 });
  say('at a time, across all copies.', XC, 800, 34, C.all2, { lspeed: 180 });
  const tt = say('TRY TODAY', XC, 910, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 932, tt.end + .03, .3);
  say('Score each quality', XC, 1000, 40, C.score, { lspeed: 170 });
  say('separately:', XC, 1065, 40, C.score + 1.1, { lspeed: 170 });
  say('Work ?/10', XC, 1140, 32, C.score + 1.9, { lspeed: 200 });
  say('Talk ?/10', 2620, 1140, 32, C.score + 2.4, { lspeed: 200 });
  say('Habits ?/10', 2900, 1140, 32, C.score + 2.9, { lspeed: 200 });
  say('Then look at the total.', XC, 1220, 38, C.total, { lspeed: 180 });
  say('One shine is not the whole person.', XC, 1310, 30, C.p6 + .05, { lspeed: 200, color: 'yellow' });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [7.6, 550, cyB, 1, 0], [8.2, 1650, cyB, 1, 0],
    [28.8, 1650, cyB, 1, 0], [29.45, 2750, cyB, 1, 0],
    [54.7, 2750, cyB, 1, 0], [56.6, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.smart - .04, 'A young man walks into an interview.');
  sub(C.smart, C.guess - .04, 'He looks smart, and his English is fluent.');
  sub(C.guess, C.asked - .04, 'You decide he’ll be great at the job too.');
  sub(C.asked, C.p2 - .04, 'But did you ask even one question about the work?');
  sub(C.p2, C.halo - .04, 'Daniel Kahneman’s book, Thinking, Fast and Slow,');
  sub(C.halo, C.one - .04, 'calls this the halo effect.');
  sub(C.one, C.p3 - .04, 'See one good thing, and the fast brain assumes everything else is good too.');
  sub(C.p3, C.alan - .04, 'The book describes an old test.');
  sub(C.alan, C.ben - .04, 'Alan: intelligent, hard-working… then stubborn and envious.');
  sub(C.ben, C.most - .04, 'Ben: the same six words, in reverse order.');
  sub(C.most, C.order - .04, 'Most people like Alan more.');
  sub(C.order, C.p4 - .04, 'Only the order had changed.');
  sub(C.p4, C.but - .04, 'People think they judge each quality separately.');
  sub(C.but, C.kah - .04, 'But the truth is, the first thing colours everything else.');
  sub(C.kah, C.marks - .04, 'Kahneman caught this himself while grading exams:');
  sub(C.marks, C.fix - .04, 'the marks on the first answer swayed the marks on the second.');
  sub(C.fix, C.p5 - .04, 'So he began grading one question at a time, across all the copies.');
  sub(C.p5, C.score - .04, 'So try this today.');
  sub(C.score, C.total - .04, 'Next time you judge someone, score each quality on its own,');
  sub(C.total, C.p6 - .04, 'then look at the total.');
  sub(C.p6, C.cmt - .04, 'One shine is not the whole person.');
  sub(C.cmt, C.end + .8, 'Comment: first impression, or second look?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 07/30', FOLLOW0: C.p6 };
}
