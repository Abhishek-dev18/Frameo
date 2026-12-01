// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 03/30 — The lazy controller: the bat & ball puzzle.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the puzzle in rupees (bat + ball = Rs 110, bat Rs 100 more) with a
// chalk cricket bat and ball; board B, the fast answer "Rs 10?" in yellow, the book, the study (Frederick 2005: over half
// at Harvard, MIT, Princeton gave the fast answer), then the check (10 + 110 = 120, cross; 5 + 105 = 110, tick);
// board C writes what people think ("smart people don't fall for it"), wipes it in one pass, writes what is true
// (System 2 is lazy: System 1 answers fast, System 2 signs off without checking). Accent chalk (yellow) tracks System 1 /
// the fast answer only. Times follow the Sarvam voice cues (content/books/thinking-03/cues.txt).
import { Stroke, catmull } from './js/chalk.js';
import { writeLatin } from './js/hand.js';

export function build(W, H) {
  const S = [], EV = [], SUBS = [];
  const add = (arr, layer = 'B') => { arr.forEach(s => { s.layer = layer; S.push(s); }); return arr; };
  const say = (txt, x, by, cap, t, o = {}, layer = 'B') => {
    const s = writeLatin(txt, x, by, cap, t, { lspeed: 70, ...o }); add(s, layer); s.x = s.x ?? x; return s;
  };
  const line = (pts, t, d, o = {}) => { const s = new Stroke(catmull(pts, 10), { kind: 'write', w: o.w ?? 5.5, color: o.color || 'white', taper: .3, land: .6, skip: .12, endSpecks: true }); s.t0 = t; s.t1 = t + d; add([s]); return s; };
  const under = (x0, x1, y, t, d = .3, color = 'white') => line([[x0, y + 3], [(x0 + x1) / 2, y - 2], [x1, y - 6]], t, d, { color });
  const ring = (cx, cy, rx, ry, t, d, o = {}) => {
    const p = []; for (let i = 0; i <= 28; i++) { const a = -Math.PI / 2 + i / 28 * Math.PI * 2.04; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return line(p, t, d, o);
  };
  const cross = (cx, cy, r, t) => { line([[cx - r, cy - r], [cx + r, cy + r]], t, .18, { w: 7 }); line([[cx + r, cy - r], [cx - r, cy + r]], t + .22, .18, { w: 7 }); };
  const tick = (cx, cy, r, t) => line([[cx - r, cy], [cx - r * .35, cy + r * .7], [cx + r, cy - r]], t, .3, { w: 7 });

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, both: 1.31, r110: 2.38, bat: 3.42, more: 4.11, ball: 5.80, quick: 7.40,
    p2: 8.21, most: 8.97, dk: 11.12, tfs: 12.76, puz: 14.34, study: 15.60, ivy: 16.56, same: 20.66,
    p3: 21.81, b10: 22.85, b110: 23.82, tot: 25.05, right: 26.13, five: 27.20, b5: 28.03, b105: 29.06,
    p4: 30.61, but: 33.03, s2: 34.41, lazy: 35.32, s1: 36.15, sign: 38.16, ok: 39.91,
    p5: 41.14, when: 42.49, pause: 45.06, back: 46.22,
    p6: 47.52, notf: 48.50, cmt: 49.85, ask: 50.82, ten: 52.54, end: 53.70 };
  const DUR = 56.2;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the puzzle
  const XA = 140;
  say('bat + ball', XA, 250, 80, C.p1 + .1, { lspeed: 110 });
  say('= Rs 110', XA, 380, 80, C.r110, { lspeed: 110 });
  say('bat costs Rs 100', XA, 540, 52, C.bat, { lspeed: 130 });
  say('more than the ball', XA, 625, 48, C.more, { lspeed: 130 });
  // a chalk cricket bat (tilted) and a ball
  line([[230, 1020], [300, 950]], C.more + 1.0, .25, { w: 9 });                                    // handle
  line([[300, 950], [330, 900], [620, 700], [665, 712], [690, 750], [400, 960], [345, 985], [300, 950]], C.more + 1.25, .6, { w: 6 }); // blade
  ring(830, 930, 58, 58, C.ball - .3, .45, { w: 6 });
  line([[790, 895], [815, 930], [790, 968]], C.ball + .1, .2, { w: 3.5 });                        // seam
  say('ball = ?', XA, 1210, 120, C.ball + .3, { lspeed: 110 });
  const qk = say('Quick!', XA, 1360, 80, C.quick, { lspeed: 130 });
  under(XA - 8, qk.x + 8, 1385, qk.end + .03, .3);

  // ── board B (x 1170…2130): the fast answer, the book, the study, then the check
  const XB = 1230;
  const ten = say('Rs 10 ?', XB, 230, 110, C.p2 + .05, { color: 'yellow', lspeed: 140 });
  say('Daniel Kahneman', XB, 370, 56, C.dk, { lspeed: 120 });
  const k2 = say('Thinking, Fast and Slow', XB, 460, 44, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 482, k2.end + .03, .3);
  say('Harvard, MIT, Princeton:', XB, 600, 36, C.study, { lspeed: 150 });
  say('over half said Rs 10', XB, 685, 42, C.ivy + .3, { color: 'yellow', lspeed: 140 });
  say('(Frederick, 2005)', XB, 760, 32, C.ivy + 2.4, { lspeed: 160 });
  const ck = say('CHECK', XB, 900, 64, C.p3 + .05, { lspeed: 120 });
  under(XB - 6, ck.x + 6, 925, ck.end + .03, .3);
  say('ball 10 + bat 110', XB, 1030, 50, C.b10, { lspeed: 140 });
  say('= 120', XB, 1120, 60, C.tot, { lspeed: 130 });
  cross(1640, 1095, 34, C.tot + .7);
  say('ball 5 + bat 105', XB, 1220, 50, C.b5, { lspeed: 150 });
  say('= 110', XB, 1340, 60, C.b105 + .6, { lspeed: 130 });
  tick(1640, 1315, 36, C.b105 + 1.1);
  const ans = say('Rs 5', 1780, 1365, 80, C.five, { lspeed: 120 });
  ring((1780 + ans.x) / 2, 1335, (ans.x - 1780) / 2 + 45, 62, C.five + .9, .5);

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .2, { lspeed: 140 }, 'W');
  say('Smart people', XC, 360, 84, C.p4 + 1.0, { lspeed: 130 }, 'W');
  say("don't fall", XC, 480, 84, C.p4 + 1.7, { lspeed: 130 }, 'W');
  say('for this.', XC, 600, 84, C.p4 + 2.2, { lspeed: 140 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .85, w: 230,
    path: catmull([[2280, 170], [3220, 200], [3230, 330], [2290, 360], [2280, 480], [3230, 500], [3220, 620], [2300, 640]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 210, 48, C.but + 1.0, { lspeed: 140 });
  say('SYSTEM 2', XC, 350, 92, C.s2, { lspeed: 120 });
  say('is lazy.', XC, 460, 84, C.lazy, { lspeed: 120 });
  say('System 1 answers fast,', XC, 580, 40, C.s1, { color: 'yellow', lspeed: 150 });
  const sg = say('System 2 just signs it.', XC, 665, 40, C.sign, { lspeed: 150 });
  under(XC - 6, sg.x + 6, 685, sg.end + .03, .3);
  const tt = say('TRY TODAY', XC, 840, 64, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 865, tt.end + .03, .3);
  say('Answer feels too easy?', XC, 960, 40, C.when, { lspeed: 140 });
  say('Pause 10 seconds,', XC, 1060, 48, C.pause, { lspeed: 150 });
  say('check it backwards.', XC, 1150, 48, C.back, { lspeed: 150 });
  const c1 = say("First answer isn't", XC, 1290, 44, C.p6 + .05, { color: 'yellow', lspeed: 150 });
  say('the final answer.', XC, 1365, 44, C.notf + .1, { color: 'yellow', lspeed: 150 });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [7.85, 550, cyB, 1, 0], [8.4, 1650, cyB, 1, 0],
    [30.15, 1650, cyB, 1, 0], [30.85, 2750, cyB, 1, 0],
    [50.3, 2750, cyB, 1, 0], [52.3, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.bat - .04, 'A bat and a ball cost Rs 110 together.');
  sub(C.bat, C.ball - .04, 'The bat costs Rs 100 more than the ball.');
  sub(C.ball, C.p2 - .04, 'So how much is the ball? Answer fast.');
  sub(C.p2, C.dk - .04, 'Rs 10? That’s what pops into most heads.');
  sub(C.dk, C.study - .04, 'This puzzle is in Daniel Kahneman’s book Thinking, Fast and Slow.');
  sub(C.study, C.p3 - .04, 'In one study, over half the students at Harvard, MIT and Princeton gave that same answer.');
  sub(C.p3, C.tot - .04, 'Now check. If the ball is 10, the bat is 110,');
  sub(C.tot, C.right - .04, 'and the total is 120.');
  sub(C.right, C.b5 - .04, 'The right answer is Rs 5.');
  sub(C.b5, C.p4 - .04, 'Ball 5, bat 105.');
  sub(C.p4, C.but - .04, 'We feel smart people don’t make mistakes like this.');
  sub(C.but, C.s1 - .04, 'But Kahneman says System 2 is lazy.');
  sub(C.s1, C.sign - .04, 'System 1 answers instantly,');
  sub(C.sign, C.p5 - .04, 'and System 2 accepts it without checking.');
  sub(C.p5, C.pause - .04, 'So try this today: when an answer feels too quick and easy,');
  sub(C.pause, C.p6 - .04, 'pause for 10 seconds and check it backwards.');
  sub(C.p6, C.cmt - .04, 'Your first answer isn’t your final answer.');
  sub(C.cmt, C.end + .8, 'Comment: what did you say first, 10 or 5?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 03/30', FOLLOW0: C.p6 };
}
