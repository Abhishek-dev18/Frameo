// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 12/30 — The Linda problem: more detail feels more likely.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (Linda, 31, sharp, protested for justice in college — which
// is more likely: (A) bank teller, or (B) bank teller + active feminist?); board B names the book and the idea (most pick
// B, but every B is also an A — a ring inside a ring; adding detail never raises the chance, it lowers it), then a desi
// example (India wins vs India wins + Kohli scores 100: more fun, less likely); board C writes what people think ("more
// detail = more true"), wipes it in one pass, writes what is true (each detail is one more condition; Tversky & Kahneman
// 1983: 85% of undergraduates picked B, and 85% of Stanford decision-science doctoral students too), the try-today (think
// "out of 100 people, how many?") and the callback. Accent chalk (yellow) tracks the extra detail only. Times follow the
// Sarvam voice cues (content/books/thinking-12/cues.txt).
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
  const ring = (cx, cy, r, t, d, o = {}) => { const p = []; for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + i / 12 * Math.PI * 2 + .05; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return line(p, t, d, o); };

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, sharp: 0.872, college: 2.181, which: 5.205, optA: 7.128, optB: 8.67, fem: 10.443,
    p2: 12.355, most: 15.197, inside: 16.674, every: 19.575, detail: 20.703, less: 22.683,
    p3: 25.059, india: 26.124, fun: 30.075, low: 31.791,
    p4: 33.021, true1: 35.324, but: 36.529, cond: 38.193, study: 39.355, stan: 42.645, same: 44.467,
    p5: 46.387, story: 47.635, think: 49.74, hundred: 50.457, counts: 52.031,
    p6: 54.872, cmt: 55.978, first: 56.815, ab: 59.619, end: 60.58 };
  const DUR = 62.0;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — meet Linda, pick A or B
  const XA = 140;
  say('Meet Linda, 31', XA, 230, 64, C.p1 + .05, { lspeed: 140 });
  say('Sharp, outspoken.', XA, 340, 46, C.sharp + .05, { lspeed: 170 });
  say('In college: protests', XA, 440, 46, C.college, { lspeed: 180 });
  say('for social justice.', XA, 515, 46, C.college + 1.3, { lspeed: 180 });
  const wm = say('Which is MORE likely?', XA, 660, 52, C.which, { lspeed: 200 });
  under(XA - 6, wm.x + 6, 684, wm.end + .03, .3);
  say('(A) Bank teller', XA, 820, 56, C.optA, { lspeed: 170 });
  say('(B) Bank teller', XA, 960, 56, C.optB, { lspeed: 170 });
  say('+ active feminist', XA + 40, 1045, 56, C.fem, { lspeed: 190, color: 'yellow' });
  say('A or B?', XA, 1200, 72, C.fem + 1.0, { lspeed: 160 });

  // ── board B (x 1170…2130): the book, the ring-in-a-ring, the cricket example
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 140 });
  const bk = say('Thinking, Fast and Slow', XB, 300, 42, C.p2 + .9, { lspeed: 150 });
  under(XB - 6, bk.x + 6, 320, bk.end + .03, .3);
  say('THE LINDA PROBLEM', XB, 410, 46, C.p2 + 1.9, { lspeed: 150 });
  say('Most people pick (B).', XB, 500, 40, C.most, { lspeed: 190 });
  // ring in a ring: all bank tellers (A) hold the feminist bank tellers (B)
  ring(1440, 740, 165, C.inside, .6, { w: 6 });
  say('(A)', 1405, 650, 40, C.inside + .6, { lspeed: 120 });
  ring(1460, 800, 68, C.inside + 1.0, .45, { w: 6, color: 'yellow' });
  say('(B)', 1428, 818, 38, C.inside + 1.45, { lspeed: 120, color: 'yellow' });
  say('(B) sits inside (A).', 1650, 690, 32, C.inside + .3, { lspeed: 180 });
  say('Every B is an A.', 1650, 750, 32, C.every, { lspeed: 200 });
  say('More detail', 1650, 860, 38, C.detail, { lspeed: 200, color: 'yellow' });
  const lc = say('= LESS chance', 1650, 930, 38, C.less - .3, { lspeed: 200 });
  under(1644, lc.x + 6, 952, lc.end + .03, .3);
  line([[1200, 985], [2100, 981]], C.p3, .3, { w: 3 });
  say('Cricket:', XB, 1050, 40, C.p3 + .05, { lspeed: 180 });
  say('(A) India wins', XB, 1120, 44, C.india, { lspeed: 180 });
  say('(B) India wins', XB, 1190, 44, C.india + 1.6, { lspeed: 180 });
  say('+ Kohli hits 100', XB + 40, 1255, 44, C.india + 2.6, { lspeed: 190, color: 'yellow' });
  say('(B): more fun, less likely.', XB, 1325, 34, C.fun, { lspeed: 190 });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('More detail', XC, 330, 56, C.p4 + .9, { lspeed: 200 }, 'W');
  say('= more true.', XC, 430, 56, C.true1, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 440], [3230, 470]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('Each detail = one more', XC, 290, 40, C.cond, { lspeed: 200, color: 'yellow' });
  say('condition to come true.', XC, 355, 40, C.cond + .9, { lspeed: 200 });
  say('Original study (1983):', XC, 455, 36, C.study, { lspeed: 200 });
  const st = say('85% picked (B)', XC, 545, 58, C.study + 1.0, { lspeed: 160 });
  under(XC - 6, st.x + 6, 568, st.end + .03, .3);
  say('Stanford decision-science', XC, 645, 34, C.stan, { lspeed: 200 });
  say('PhD students: 85% too', XC, 705, 38, C.same - .3, { lspeed: 200 });
  const tt = say('TRY TODAY', XC, 840, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 862, tt.end + .03, .3);
  say('Story feels too perfect?', XC, 935, 36, C.story, { lspeed: 210 });
  say('Ask: out of 100 people,', XC, 1020, 42, C.think, { lspeed: 210 });
  const hm = say('how many?', XC, 1100, 56, C.hundred + .3, { lspeed: 180 });
  under(XC - 6, hm.x + 6, 1122, hm.end + .03, .3);
  say('Counting cuts the mistake.', XC, 1185, 34, C.counts, { lspeed: 210 });
  say('More detail,', XC, 1275, 48, C.p6 + .05, { lspeed: 240, color: 'yellow' });
  say('less chance.', XC, 1350, 48, C.p6 + .7, { lspeed: 240 });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [11.75, 550, cyB, 1, 0], [12.4, 1650, cyB, 1, 0],
    [32.5, 1650, cyB, 1, 0], [33.15, 2750, cyB, 1, 0],
    [56.6, 2750, cyB, 1, 0], [58.4, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.college - .04, 'Linda, 31, very sharp.');
  sub(C.college, C.which - .04, 'In college she joined protests for justice.');
  sub(C.which, C.optA - .04, 'Now tell me, which is more likely?');
  sub(C.optA, C.optB - .04, 'Linda works at a bank?');
  sub(C.optB, C.p2 - .04, 'Or Linda works at a bank and is active in the feminist movement?');
  sub(C.p2, C.most - .04, 'This is the Linda problem, from Daniel Kahneman’s Thinking, Fast and Slow.');
  sub(C.most, C.inside - .04, 'Most people pick the second one.');
  sub(C.inside, C.detail - .04, 'But someone at a bank who is also an activist is still at a bank.');
  sub(C.detail, C.p3 - .04, 'Adding detail doesn’t raise the chance. It lowers it.');
  sub(C.p3, C.india - .04, 'Think cricket.');
  sub(C.india, C.fun - .04, 'India wins the match, or India wins and Kohli scores a century?');
  sub(C.fun, C.p4 - .04, 'The second story is more fun, but its chance is lower.');
  sub(C.p4, C.but - .04, 'People think: the more detail, the truer it is.');
  sub(C.but, C.study - .04, 'But the truth is, every detail is one more condition.');
  sub(C.study, C.stan - .04, 'In the original study, 85% of students picked the second.');
  sub(C.stan, C.p5 - .04, 'Among Stanford decision-science PhD students, just as many.');
  sub(C.p5, C.story - .04, 'So try this today.');
  sub(C.story, C.think - .04, 'When a story feels too perfect,');
  sub(C.think, C.counts - .04, 'think: out of 100 people, how many?');
  sub(C.counts, C.p6 - .04, 'In many studies, thinking this way cut the mistake a lot.');
  sub(C.p6, C.cmt - .04, 'More detail, less chance.');
  sub(C.cmt, C.end + .8, 'Comment: which did you pick first, A or B?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 12/30', FOLLOW0: C.p6 };
}
