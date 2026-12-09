// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 10/30 — Anchoring: the first number decides.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (shopkeeper says the kurta is Rs 2000, you bargain to
// Rs 1200 and feel happy — why did 1200 feel cheap?); board B names the book and the idea (anchoring: the first number
// you hear, the mind stays stuck near it), then a desi example (a sale tag, MRP Rs 4999 crossed out, now Rs 1999: the
// crossed-out price is an anchor); board C writes what people think ("random numbers never affect me"), wipes it in one
// pass, writes what is true (Tversky & Kahneman 1974 wheel stopping at 10 or 65: UN countries in Africa guessed about
// 25% vs 45%; German judges who rolled loaded dice gave longer sentences after the bigger number, Englich et al. 2006),
// the try-today (write your own number first) and the callback. Accent chalk (yellow) tracks the anchor number only.
// Times follow the Sarvam voice cues (content/books/thinking-10/cues.txt).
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
  const C = { p1: 0.06, kurta: 1.127, paid: 2.882, happy: 4.884, why: 5.792,
    p2: 7.284, book: 8.88, anch: 10.387, first: 11.743, rest: 14.835,
    p3: 17.433, mrp: 18.842, cut: 20.675, now: 22.276, isanch: 23.682, cheap: 25.647,
    p4: 27.836, but: 30.971, wheel: 32.05, ask: 35.725, un: 36.58, ten: 39.185, sixty: 41.32, judges: 42.853, longer: 45.07,
    p5: 47.08, buy: 48.361, write: 51.233, hear: 52.61,
    p6: 53.706, final: 54.634, cmt: 55.917, ab: 56.853, end: 60.17 };
  const DUR = 61.6;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — Rs 2000 bargained to Rs 1200
  const XA = 140;
  say('Shopkeeper:', XA, 220, 48, C.p1 + .05, { lspeed: 170 });
  const k = say('KURTA = Rs 2000', XA, 370, 56, C.kurta, { lspeed: 120, color: 'yellow' });
  line([[XA - 10, 350], [k.x + 10, 343]], C.paid, .35, { w: 7 });
  say('You paid Rs 1200', XA, 530, 54, C.paid + .4, { lspeed: 140 });
  say('"Great deal!"', XA, 660, 56, C.happy, { lspeed: 170 });
  ring(860, 630, 62, C.happy + .5, .45, { w: 5 });
  line([[838, 612], [839, 622]], C.happy + 1.0, .08, { w: 7 });
  line([[880, 612], [881, 622]], C.happy + 1.1, .08, { w: 7 });
  line([[828, 648], [860, 668], [893, 646]], C.happy + 1.2, .2, { w: 5 });
  say('Why did 1200', XA, 860, 64, C.why - .1, { lspeed: 260 });
  const fc = say('feel cheap?', XA, 960, 64, C.why + .5, { lspeed: 260 });
  under(XA - 6, fc.x + 6, 985, fc.end + .03, .3);

  // ── board B (x 1170…2130): the book, the idea, the sale tag
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 120 });
  const bk = say('Thinking, Fast and Slow', XB, 300, 42, C.book, { lspeed: 140 });
  under(XB - 6, bk.x + 6, 320, bk.end + .03, .3);
  say('ANCHORING', XB, 450, 66, C.anch, { lspeed: 120, color: 'yellow' });
  // a chalk anchor icon
  const AX = 2045, AY = 345;
  ring(AX, AY, 18, C.anch + .6, .2, { w: 5, color: 'yellow' });
  line([[AX, AY + 18], [AX, AY + 120]], C.anch + .8, .2, { w: 6, color: 'yellow' });
  line([[AX - 40, AY + 48], [AX + 40, AY + 48]], C.anch + 1.0, .15, { w: 6, color: 'yellow' });
  line([[AX - 62, AY + 80], [AX - 48, AY + 112], [AX, AY + 124], [AX + 48, AY + 112], [AX + 62, AY + 80]], C.anch + 1.15, .3, { w: 6, color: 'yellow' });
  say('The first number you hear:', XB, 555, 36, C.first, { lspeed: 200 });
  say('the mind stays STUCK near it.', XB, 620, 33, C.first + 1.5, { lspeed: 200 });
  say('Other guesses move only a little.', XB, 690, 30, C.rest, { lspeed: 220 });
  line([[1200, 745], [2100, 741]], C.p3, .3, { w: 3 });
  say('Sale tag:', XB, 830, 44, C.p3 + .1, { lspeed: 200 });
  line([[1300, 875], [2060, 875], [2060, 1175], [1300, 1175], [1235, 1025], [1300, 875]], C.p3 + .6, .7, { w: 6 });
  ring(1310, 1025, 16, C.p3 + 1.3, .15, { w: 4 });
  const mrp = say('MRP Rs 4999', XB + 140, 990, 54, C.mrp, { lspeed: 140, color: 'yellow' });
  line([[XB + 130, 972], [mrp.x + 10, 965]], C.cut, .3, { w: 7 });
  say('NOW Rs 1999', XB + 140, 1125, 60, C.now, { lspeed: 140 });
  say('The crossed-out price', XB, 1270, 40, C.isanch, { lspeed: 200 });
  say('= an ANCHOR', XB, 1345, 44, C.isanch + 1.2, { lspeed: 200, color: 'yellow' });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('Random numbers', XC, 340, 52, C.p4 + .9, { lspeed: 200 }, 'W');
  say('never affect me.', XC, 440, 52, C.p4 + 1.9, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 450], [3230, 480]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('A wheel stops at 10 or 65.', XC, 290, 34, C.wheel + .1, { lspeed: 200 });
  say('% of UN countries in Africa?', XC, 365, 32, C.ask, { lspeed: 210 });
  say('Wheel 10: guess about 25%', XC, 450, 36, C.ten, { lspeed: 200, color: 'yellow' });
  say('Wheel 65: guess about 45%', XC, 525, 36, C.sixty, { lspeed: 200, color: 'yellow' });
  say('German judges rolled dice:', XC, 620, 34, C.judges, { lspeed: 210 });
  say('bigger number, longer sentence', XC, 685, 30, C.longer, { lspeed: 210 });
  const tt = say('TRY TODAY', XC, 830, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 852, tt.end + .03, .3);
  say('Before you buy or talk salary:', XC, 925, 32, C.buy, { lspeed: 200 });
  say('Write YOUR number first.', XC, 1005, 40, C.write, { lspeed: 180, color: 'yellow' });
  say('Then hear theirs.', XC, 1080, 42, C.hear, { lspeed: 200 });
  say('First number is not', XC, 1210, 44, C.p6 + .05, { lspeed: 260 });
  say('the final call.', XC, 1290, 44, C.final, { lspeed: 220, color: 'yellow' });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [6.75, 550, cyB, 1, 0], [7.35, 1650, cyB, 1, 0],
    [27.2, 1650, cyB, 1, 0], [27.85, 2750, cyB, 1, 0],
    [55.8, 2750, cyB, 1, 0], [57.6, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.paid - .04, 'The shopkeeper says this kurta costs Rs 2,000.');
  sub(C.paid, C.why - .04, 'You bargain it down to Rs 1,200 and feel happy.');
  sub(C.why, C.p2 - .04, 'But why did 1,200 feel cheap?');
  sub(C.p2, C.first - .04, 'Daniel Kahneman’s book, Thinking, Fast and Slow, calls this anchoring.');
  sub(C.first, C.rest - .04, 'The first number you hear, your mind gets stuck near it.');
  sub(C.rest, C.p3 - .04, 'Every other guess moves only a little away from it.');
  sub(C.p3, C.cut - .04, 'Look at a sale tag: Rs 4,999,');
  sub(C.cut, C.isanch - .04, 'crossed out, and below it Rs 1,999.');
  sub(C.isanch, C.p4 - .04, 'That crossed-out number is an anchor too, so the real price feels cheap.');
  sub(C.p4, C.but - .04, 'People think a random number doesn’t affect them.');
  sub(C.but, C.ask - .04, 'But in one experiment, a wheel stopped at 10 or 65.');
  sub(C.ask, C.ten - .04, 'Then people were asked: what percent of UN countries are in Africa?');
  sub(C.ten, C.judges - .04, 'The 10 group guessed about 25%, the 65 group 45%.');
  sub(C.judges, C.p5 - .04, 'In Germany, judges rolled dice, and a bigger number meant a longer sentence.');
  sub(C.p5, C.buy - .04, 'So try this today.');
  sub(C.buy, C.hear - .04, 'Before you buy something or talk salary, write your own number first.');
  sub(C.hear, C.p6 - .04, 'Then hear theirs.');
  sub(C.p6, C.cmt - .04, 'The first number isn’t the final decision.');
  sub(C.cmt, C.end + .8, 'Comment: when you bargain, who says the first price, you or the shopkeeper?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 10/30', FOLLOW0: C.p6 };
}
