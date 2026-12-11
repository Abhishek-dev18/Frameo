// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 11/30 — Availability: what comes to mind feels common.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (a plane crash on the news makes you scared to fly, yet
// you ride a bike without a thought, though India loses 1.68 lakh+ lives on roads a year (MoRTH 2022) — why fear the
// plane?); board B names the book and the idea (availability: what is easy to recall feels common; news, fear and fresh
// things are easiest), then a desi example (who does more housework? both say "me"; couples' shares added up to more
// than 100%, Ross & Sicoly 1979); board C writes what people think ("the more examples I recall, the surer I am"), wipes
// it in one pass, writes what is true (Schwarz et al. 1991: people asked for 12 assertive moments rated themselves LESS
// assertive than people asked for 6 — ease wins, not count), the try-today and the callback. Accent chalk (yellow)
// tracks "what comes to mind easily" only. Times follow the Sarvam voice cues (content/books/thinking-11/cues.txt).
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
  const C = { p1: 0.06, scared: 2.152, bike: 4.354, india: 6.779, why: 10.847,
    p2: 12.229, book: 13.553, avail: 15.655, easy: 17.233, news: 20.691,
    p3: 23.858, both: 26.404, own: 28.684, study: 30.564, total: 32.835,
    p4: 35.103, but: 39.06, six: 40.129, twelve: 43.066, less: 44.481, hard: 46.886, ease: 50.361,
    p5: 52.405, when: 53.067, ask: 55.541, really: 58.074, check: 60.485,
    p6: 61.759, cmt: 63.94, ab: 64.842, end: 67.521 };
  const DUR = 69.0;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — plane on the news vs the road
  const XA = 140;
  say('On the news:', XA, 220, 48, C.p1 + .05, { lspeed: 170 });
  say('PLANE CRASH', XA, 340, 64, C.p1 + .9, { lspeed: 120, color: 'yellow' });
  // a small chalk plane, top right
  const PX = 860, PY = 170;
  line([[PX - 110, PY + 20], [PX + 90, PY - 20], [PX + 120, PY - 26]], C.p1 + 1.6, .3, { w: 6, color: 'yellow' });
  line([[PX - 20, PY + 2], [PX + 10, PY + 70], [PX + 35, PY - 4]], C.p1 + 1.9, .25, { w: 5, color: 'yellow' });
  line([[PX - 10, PY - 2], [PX + 30, PY - 60], [PX + 50, PY - 10]], C.p1 + 2.1, .25, { w: 5, color: 'yellow' });
  line([[PX - 110, PY + 20], [PX - 120, PY - 20], [PX - 85, PY + 12]], C.p1 + 2.3, .2, { w: 5, color: 'yellow' });
  say('Next day: scared to fly', XA, 470, 46, C.scared, { lspeed: 170 });
  say('Same week: bike,', XA, 600, 52, C.bike, { lspeed: 170 });
  say('no fear at all', XA, 680, 52, C.bike + 1.0, { lspeed: 170 });
  say('India road deaths (2022):', XA, 800, 40, C.india, { lspeed: 200 });
  const rd = say('1,68,000+ a year', XA, 885, 58, C.india + 1.6, { lspeed: 150 });
  under(XA - 6, rd.x + 6, 908, rd.end + .03, .3);
  say('So why fear', XA, 1050, 66, C.why - .05, { lspeed: 260 });
  const wp = say('the plane?', XA, 1150, 66, C.why + .5, { lspeed: 260 });
  under(XA - 6, wp.x + 6, 1175, wp.end + .03, .3);

  // ── board B (x 1170…2130): the book, the idea, the housework example
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 120 });
  const bk = say('Thinking, Fast and Slow', XB, 300, 42, C.book, { lspeed: 140 });
  under(XB - 6, bk.x + 6, 320, bk.end + .03, .3);
  say('AVAILABILITY', XB, 440, 64, C.avail, { lspeed: 120, color: 'yellow' });
  say('Easy to recall', XB, 545, 44, C.easy, { lspeed: 180, color: 'yellow' });
  say('= feels common.', XB, 615, 44, C.easy + 1.2, { lspeed: 180 });
  say('News, fear, fresh = easiest', XB, 700, 34, C.news, { lspeed: 210 });
  line([[1200, 750], [2100, 746]], C.p3, .3, { w: 3 });
  say('Who does more housework?', XB, 830, 36, C.p3 + .1, { lspeed: 200 });
  say('Husband: "ME"', XB, 915, 44, C.both, { lspeed: 180 });
  say('Wife: "ME"', XB, 985, 44, C.both + 1.0, { lspeed: 180 });
  say('Your own work', XB, 1075, 40, C.own, { lspeed: 200, color: 'yellow' });
  say('comes to mind first.', XB, 1135, 40, C.own + .9, { lspeed: 200 });
  say('Study: shares added up', XB, 1225, 38, C.study, { lspeed: 200 });
  const ov = say('to MORE than 100%', XB, 1300, 46, C.total, { lspeed: 180 });
  under(XB - 6, ov.x + 6, 1322, ov.end + .03, .3);

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('More examples I recall', XC, 330, 44, C.p4 + .9, { lspeed: 200 }, 'W');
  say('= the surer I am.', XC, 420, 50, C.p4 + 2.2, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 440], [3230, 470]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('Recall times you were', XC, 290, 36, C.six, { lspeed: 200 });
  say('assertive: 6, or 12?', XC, 360, 36, C.six + 1.3, { lspeed: 200 });
  say('12 group felt LESS sure', XC, 450, 40, C.less, { lspeed: 190 });
  say('(12 was hard to recall)', XC, 520, 34, C.hard, { lspeed: 200 });
  say('Ease wins, not count.', XC, 615, 46, C.ease - .2, { lspeed: 220, color: 'yellow' });
  const tt = say('TRY TODAY', XC, 765, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 787, tt.end + .03, .3);
  say('"It\'s happening everywhere!"', XC, 860, 32, C.when, { lspeed: 210 });
  say('Ask: really common,', XC, 950, 42, C.ask, { lspeed: 200, color: 'yellow' });
  say('or just seen lately?', XC, 1020, 42, C.really, { lspeed: 200, color: 'yellow' });
  say('Then check the real number.', XC, 1100, 34, C.check, { lspeed: 220 });
  say('Easy to recall', XC, 1220, 46, C.p6 + .05, { lspeed: 260 });
  say('is not common.', XC, 1300, 46, C.p6 + 1.0, { lspeed: 240, color: 'yellow' });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [11.7, 550, cyB, 1, 0], [12.3, 1650, cyB, 1, 0],
    [34.6, 1650, cyB, 1, 0], [35.25, 2750, cyB, 1, 0],
    [63.8, 2750, cyB, 1, 0], [65.6, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.bike - .04, 'You see a plane crash on the news, and the next day you’re scared to fly.');
  sub(C.bike, C.india - .04, 'But the same week, you ride a bike without a worry.');
  sub(C.india, C.why - .04, 'Yet India loses over 1.5 lakh lives on its roads every year.');
  sub(C.why, C.p2 - .04, 'So why fear the plane?');
  sub(C.p2, C.easy - .04, 'Daniel Kahneman’s book, Thinking, Fast and Slow, calls this availability.');
  sub(C.easy, C.news - .04, 'Whatever example comes to mind fast, the mind treats as common.');
  sub(C.news, C.p3 - .04, 'News, fears and fresh events come to mind fastest.');
  sub(C.p3, C.both - .04, 'Ask at home: who does more of the housework?');
  sub(C.both, C.own - .04, 'The husband says “me”, the wife says “me”.');
  sub(C.own, C.study - .04, 'Because your own work comes to mind more.');
  sub(C.study, C.p4 - .04, 'In one study, couples’ shares added up to more than 100%.');
  sub(C.p4, C.but - .04, 'People think: the more examples I recall, the surer it is.');
  sub(C.but, C.twelve - .04, 'But in one study, some people were asked for 6 times they were confident,');
  sub(C.twelve, C.hard - .04, 'others for 12. The 12 group rated themselves less confident.');
  sub(C.hard, C.ease - .04, 'Because recalling 12 was hard.');
  sub(C.ease, C.p5 - .04, 'Not the count — the ease wins.');
  sub(C.p5, C.ask - .04, 'So try this today. When it feels like “this is happening everywhere”,');
  sub(C.ask, C.check - .04, 'ask one question: is it really common, or did I just see it lately?');
  sub(C.check, C.p6 - .04, 'Then check the real number.');
  sub(C.p6, C.cmt - .04, 'Easy to recall doesn’t mean common.');
  sub(C.cmt, C.end + .8, 'Comment: what scares you more, a plane or the road?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 11/30', FOLLOW0: C.p6 };
}
