// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 08/30 — Substitution: the hard question gets swapped.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (someone asks "Happy with life?", you answer in 1 second;
// two boxes: the asked question "your whole life?" vs the one you answered "today's mood?" in yellow); board B names the
// book and the idea (hard question → easy question → its answer), then two everyday swaps (buy this share? → do I like
// the company?; good leader? → looks confident?); board C writes what people think ("I answer the question I was
// asked"), wipes it in one pass, writes what is true (the brain often answers an easier one without noticing), the
// students study (Strack, Martin & Schwarz 1988: happiness first → no link; dates first → strong link), the try-today
// and the callback. Accent chalk (yellow) tracks the swapped-in easy question only. Times follow the Sarvam voice cues
// (content/books/thinking-08/cues.txt).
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
  const arrowD = (x, y0, y1, t, o = {}) => { line([[x, y0], [x + 2, y1]], t, .2, o); line([[x - 22, y1 - 26], [x + 2, y1], [x + 24, y1 - 26]], t + .2, .12, o); };
  const arrowR = (x0, x1, y, t, o = {}) => { line([[x0, y], [x1, y - 2]], t, .2, o); line([[x1 - 26, y - 22], [x1, y - 2], [x1 - 26, y + 20]], t + .2, .12, o); };
  const cross = (x, y, t) => { line([[x - 26, y - 26], [x + 26, y + 26]], t, .12, { w: 6 }); line([[x + 26, y - 26], [x - 26, y + 26]], t + .13, .12, { w: 6 }); };

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, happy: 0.941, sec: 1.983, whole: 3.728, mood: 6.109,
    p2: 7.734, tfs: 9.287, sub: 10.798, hard: 12.477, swap: 13.72, ans: 17.607,
    p3: 19.238, hardq: 21.563, brain: 22.719, comp: 24.008, lead: 25.474, conf: 27.283,
    p4: 29.71, asked: 30.768, but: 33.181, easier: 34.193, notice: 36.935, ger: 38.33, hq: 40.533, dq: 41.535,
    hf: 43.541, nol: 44.777, df: 45.955, link: 47.196,
    p5: 49.248, line: 50.573, real: 52.939, mine: 54.772,
    p6: 56.341, swapd: 57.916, cmt: 59.885, ab: 61.789, end: 63.154 };
  const DUR = 64.4;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — one question, answered in a second, but which question?
  const XA = 140;
  say('Someone asks:', XA, 210, 50, C.p1 + .05, { lspeed: 170 });
  rrect(120, 270, 990, 430, 30, C.happy - .2, .6, { w: 6 });
  say('Happy with life?', XA + 40, 380, 50, C.happy, { lspeed: 120 });
  const one = say('You answer in 1 second.', XA, 540, 38, C.sec, { lspeed: 180 });
  under(XA - 6, one.x + 6, 560, one.end + .03, .25);
  say('Did you think about...', XA, 680, 38, C.whole - .1, { lspeed: 200 });
  rrect(120, 730, 990, 880, 26, C.whole + .5, .5, { w: 5 });
  say('your WHOLE life?', XA + 40, 830, 46, C.whole + .7, { lspeed: 150 });
  say('...or just', XA, 990, 42, C.mood - .1, { lspeed: 200 });
  rrect(120, 1040, 990, 1190, 26, C.mood + .25, .45, { w: 6, color: 'yellow' });
  say("TODAY'S MOOD?", XA + 40, 1140, 52, C.mood + .35, { lspeed: 150, color: 'yellow' });

  // ── board B (x 1170…2130): the book, the idea, and two everyday swaps
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 120 });
  const k2 = say('Thinking, Fast and Slow', XB, 300, 42, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 320, k2.end + .03, .3);
  say('SUBSTITUTION', XB, 440, 62, C.sub, { lspeed: 110 });
  say('Hard question', XB, 545, 44, C.hard, { lspeed: 170 });
  say('swapped for', XB, 615, 40, C.swap + .2, { lspeed: 170 });
  say('an EASY one', XB, 690, 50, C.swap + 1.4, { lspeed: 160, color: 'yellow' });
  say('... and that gets answered.', XB, 765, 34, C.ans, { lspeed: 200 });
  line([[1200, 815], [2100, 811]], C.p3, .3, { w: 3 });
  say('HARD:', XB, 900, 30, C.p3 + .1, { lspeed: 200 });
  say('Buy this share?', XB + 175, 900, 34, C.p3 + .4, { lspeed: 170 });
  arrowD(XB + 60, 925, 985, C.brain, { w: 5 });
  say('EASY:', XB, 1045, 30, C.brain + .4, { lspeed: 200, color: 'yellow' });
  say('Do I like the company?', XB + 175, 1045, 34, C.comp, { lspeed: 180, color: 'yellow' });
  say('HARD:', XB, 1160, 30, C.lead, { lspeed: 200 });
  say('Good leader?', XB + 175, 1160, 34, C.lead + .3, { lspeed: 170 });
  arrowD(XB + 60, 1185, 1245, C.conf - .3, { w: 5 });
  say('EASY:', XB, 1305, 30, C.conf, { lspeed: 200, color: 'yellow' });
  say('Looks confident?', XB + 175, 1305, 34, C.conf + .4, { lspeed: 170, color: 'yellow' });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('I answer the question', XC, 340, 50, C.asked, { lspeed: 200 }, 'W');
  say('I was asked.', XC, 440, 50, C.asked + 1.2, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 450], [3230, 480]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('Often the brain answers', XC, 290, 42, C.easier, { lspeed: 180 });
  say('an EASIER question', XC, 365, 52, C.easier + 1.1, { lspeed: 160, color: 'yellow' });
  say("and we don't notice.", XC, 440, 42, C.notice, { lspeed: 180 });
  say('Students in Germany (1988):', XC, 545, 36, C.ger, { lspeed: 200 });
  say('Q1 Happy?  Q2 Dates last month?', XC, 610, 28, C.hq, { lspeed: 220 });
  say('Happy first:', XC, 700, 40, C.hf, { lspeed: 200 });
  say('no link', XC + 470, 700, 40, C.nol, { lspeed: 200 });
  cross(XC + 780, 688, C.nol + .6);
  say('Dates first:', XC, 780, 40, C.df, { lspeed: 200 });
  say('strong link', XC + 470, 780, 40, C.link, { lspeed: 200, color: 'yellow' });
  say('(Strack, Martin & Schwarz)', XC, 840, 28, C.link + 1.0, { lspeed: 260 });
  const tt = say('TRY TODAY', XC, 925, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 947, tt.end + .03, .3);
  say('Big decision? Write:', XC, 1010, 40, C.line, { lspeed: 180 });
  say('Real question: ______', XC, 1080, 38, C.real, { lspeed: 200 });
  say("I'm answering: ______", XC, 1145, 38, C.mine, { lspeed: 200, color: 'yellow' });
  say('The answer feels right.', XC, 1225, 34, C.p6 + .05, { lspeed: 220 });
  say('Was the question swapped?', XC, 1280, 34, C.swapd, { lspeed: 220, color: 'yellow' });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [7.45, 550, cyB, 1, 0], [8.1, 1650, cyB, 1, 0],
    [29.4, 1650, cyB, 1, 0], [30.05, 2750, cyB, 1, 0],
    [59.7, 2750, cyB, 1, 0], [61.6, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.sec - .04, 'Someone asks: are you happy with life?');
  sub(C.sec, C.whole - .04, 'You answer in a second.');
  sub(C.whole, C.p2 - .04, 'But did you really think about your whole life, or just check today’s mood?');
  sub(C.p2, C.sub - .04, 'Daniel Kahneman’s book, Thinking, Fast and Slow,');
  sub(C.sub, C.hard - .04, 'calls this substitution.');
  sub(C.hard, C.ans - .04, 'When a question is hard, the fast brain quietly swaps it for an easy one,');
  sub(C.ans, C.p3 - .04, 'and answers that instead.');
  sub(C.p3, C.brain - .04, 'Like: should I buy this share? That’s a hard question.');
  sub(C.brain, C.lead - .04, 'The brain asks: do I like this company?');
  sub(C.lead, C.conf - .04, 'Or: will this leader do a good job?');
  sub(C.conf, C.p4 - .04, 'The brain asks: does he look confident?');
  sub(C.p4, C.but - .04, 'People think they answer the question they were asked.');
  sub(C.but, C.ger - .04, 'But often the brain answers an easier one, and we don’t even notice.');
  sub(C.ger, C.hf - .04, 'Students in Germany were asked: how happy are you, and how many dates last month?');
  sub(C.hf, C.df - .04, 'Happiness asked first: no connection.');
  sub(C.df, C.p5 - .04, 'Dates asked first: the two answers moved together.');
  sub(C.p5, C.line - .04, 'So try this today.');
  sub(C.line, C.p6 - .04, 'Before a big decision, write one line: what is the real question, and which one am I answering?');
  sub(C.p6, C.cmt - .04, 'The answer can feel right, even when the question was swapped.');
  sub(C.cmt, C.end + .8, 'Comment: answer at once, or check the question first?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 08/30', FOLLOW0: C.p6 };
}
