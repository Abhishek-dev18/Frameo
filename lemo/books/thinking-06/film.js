// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 06/30 — WYSIATI: what you see is all there is.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (new neighbours, an aunty's speech bubble "So rude! Never
// says namaste.", a chalk door B-204, "you never spoke to him / opinion: made", How?); board B names the book and the
// idea (WYSIATI; the fast brain turns what it sees into a story and never asks what is missing), then the example's
// missing pieces (night shift? headphones?); board C writes what people think ("more information, more sure"), wipes it
// in one pass, writes what is true (confidence comes from a neat story, not proof; 1996 Brenner, Koehler & Tversky:
// one side only felt more sure than both sides), then the try-today and the callback. Accent chalk (yellow) tracks
// "what is missing" only. Times follow the Sarvam voice cues (content/books/thinking-06/cues.txt).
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

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, aunty: 1.69, rude: 2.79, nam: 3.75, you: 5.08, how: 7.68,
    p2: 8.285, tfs: 9.75, name: 11.23, wys: 12.21, fast: 14.29, story: 15.68, nask: 16.66, miss: 18.26,
    p3: 20.46, maybe: 21.82, head: 23.67, notseen: 25.10, nostory: 26.79,
    p4: 28.32, but: 31.83, neat: 32.82, notev: 35.02, y96: 35.95, one: 38.39, more: 39.57,
    p5: 42.28, before: 43.50, ask: 45.52, dk: 46.48, write: 48.02,
    p6: 49.68, cmt: 52.15, fi: 53.07, yn: 55.17, end: 55.76 };
  const DUR = 58.5;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — new neighbours, one aunty's verdict
  const XA = 140;
  say('New neighbours', XA, 210, 60, C.p1 + .1, { lspeed: 140 });
  rrect(130, 300, 600, 650, 40, C.aunty, .7, { w: 6 });                 // aunty's speech bubble
  line([[190, 650], [170, 720], [260, 650]], C.aunty + .6, .15, { w: 6 });
  say('Aunty:', 170, 370, 34, C.aunty + .5, { lspeed: 160 });
  say('So rude!', 170, 460, 52, C.rude, { lspeed: 160 });
  say('Never says', 170, 540, 38, C.nam, { lspeed: 170 });
  say('namaste.', 170, 610, 38, C.nam + .6, { lspeed: 170 });
  rrect(680, 320, 930, 820, 10, C.p1 + 1.0, .6, { w: 6 });              // the neighbour's door
  rrect(715, 360, 895, 560, 6, C.p1 + 1.5, .3, { w: 4 });
  say('B-204', 730, 430, 30, C.p1 + 1.7, { lspeed: 200 });
  line([[880, 640], [892, 652], [880, 664], [868, 652], [880, 640]], C.p1 + 1.9, .15, { w: 6 });
  say('You never spoke to him.', XA, 920, 40, C.you, { lspeed: 160 });
  say('Opinion: made.', XA, 1000, 40, C.you + 1.4, { lspeed: 160 });
  const why = say('How?', XA, 1250, 110, C.how, { lspeed: 180 });
  under(XA - 8, why.x + 10, 1275, why.end + .03, .25);

  // ── board B (x 1170…2130): the book, the idea, and what was missing
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 120 });
  const k2 = say('Thinking, Fast and Slow', XB, 300, 42, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 320, k2.end + .03, .3);
  say('WYSIATI', XB, 450, 84, C.name, { lspeed: 120 });
  say('What you see is all there is', XB, 528, 36, C.wys, { lspeed: 150 });
  say('Fast brain:', XB, 630, 44, C.fast, { lspeed: 150 });
  say('what it sees', XB, 710, 40, C.fast + .7, { lspeed: 170 });
  line([[1665, 696], [1745, 696]], C.story, .15, { w: 6 });
  line([[1723, 680], [1747, 696], [1723, 712]], C.story + .15, .1, { w: 6 });
  say('a story', 1775, 710, 40, C.story + .3, { lspeed: 170 });
  say('Never asks:', XB, 810, 44, C.nask, { lspeed: 150 });
  say('What is missing?', XB, 905, 60, C.miss, { color: 'yellow', lspeed: 150 });
  line([[1200, 975], [2100, 970]], C.p3, .3, { w: 3 });
  say('Seen:', XB, 1060, 42, C.p3 + .2, { lspeed: 170 });
  say('no namaste', 1565, 1060, 42, C.p3 + .7, { lspeed: 170 });
  say('Missing:', XB, 1140, 42, C.maybe, { color: 'yellow', lspeed: 170 });
  say('night shift?', 1565, 1140, 42, C.maybe + .5, { color: 'yellow', lspeed: 170 });
  say('headphones?', 1565, 1215, 42, C.head + .2, { color: 'yellow', lspeed: 170 });
  say('Not seen = not in the story.', XB, 1320, 36, C.notseen + .1, { lspeed: 160 });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('More information,', XC, 350, 52, C.p4 + .7, { lspeed: 200 }, 'W');
  say('more sure.', XC, 460, 52, C.p4 + 1.8, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 450], [3230, 480]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('Confidence comes from', XC, 300, 40, C.neat, { lspeed: 170 });
  const ns = say('a NEAT STORY,', XC, 390, 56, C.neat + 1.0, { lspeed: 170 });
  under(XC + 60, ns.x - 20, 412, ns.end + .03, .3);
  say('not from proof.', XC, 475, 44, C.notev, { lspeed: 170 });
  say('1996 study:', XC, 590, 40, C.y96 + .2, { lspeed: 160 });
  say('one side only', XC, 660, 40, C.one, { lspeed: 160 });
  say('felt MORE sure', XC, 730, 40, C.more, { lspeed: 160 });
  say('than both sides.', XC, 800, 40, C.more + 1.0, { lspeed: 160 });
  say('(Brenner, Koehler and Tversky)', XC, 853, 26, C.more + 1.9, { lspeed: 200 });
  const tt = say('TRY TODAY', XC, 960, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 982, tt.end + .03, .3);
  say('Before you judge someone,', XC, 1045, 36, C.before, { lspeed: 160 });
  say('ask yourself:', XC, 1110, 36, C.ask, { lspeed: 160 });
  say('What do I not know?', XC, 1190, 46, C.dk, { color: 'yellow', lspeed: 160 });
  say('Write one missing fact.', XC, 1260, 36, C.write, { lspeed: 160 });
  say('What you saw is not everything.', XC, 1335, 30, C.p6 + .05, { lspeed: 180 });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [7.95, 550, cyB, 1, 0], [8.55, 1650, cyB, 1, 0],
    [27.9, 1650, cyB, 1, 0], [28.55, 2750, cyB, 1, 0],
    [52.3, 2750, cyB, 1, 0], [54.3, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.aunty - .04, 'New neighbours moved into the society.');
  sub(C.aunty, C.nam - .04, 'One aunty said: he’s so rude,');
  sub(C.nam, C.you - .04, 'he never says namaste.');
  sub(C.you, C.how - .04, 'You never even spoke to him, yet you made up your mind.');
  sub(C.how, C.p2 - .04, 'How?');
  sub(C.p2, C.name - .04, 'Daniel Kahneman’s book, Thinking, Fast and Slow,');
  sub(C.name, C.fast - .04, 'has a name for it: what you see is all there is.');
  sub(C.fast, C.nask - .04, 'The fast brain builds a story from whatever is in front of it.');
  sub(C.nask, C.p3 - .04, 'And it never asks: what is missing?');
  sub(C.p3, C.maybe - .04, 'Look at the neighbour again.');
  sub(C.maybe, C.head - .04, 'Maybe he works night shifts.');
  sub(C.head, C.notseen - .04, 'Or maybe he had headphones on.');
  sub(C.notseen, C.p4 - .04, 'But you didn’t see those things, so they never made it into the story.');
  sub(C.p4, C.but - .04, 'People think: more information is what makes you sure.');
  sub(C.but, C.y96 - .04, 'But the truth is, confidence comes from how neat the story is, not from proof.');
  sub(C.y96, C.one - .04, 'In a 1996 study,');
  sub(C.one, C.p5 - .04, 'people who heard only one side were more confident than people who heard both.');
  sub(C.p5, C.before - .04, 'So try this today.');
  sub(C.before, C.dk - .04, 'Before forming an opinion about someone, ask yourself:');
  sub(C.dk, C.write - .04, 'What don’t I know?');
  sub(C.write, C.p6 - .04, 'And write down one missing fact.');
  sub(C.p6, C.cmt - .04, 'What you saw is not everything.');
  sub(C.cmt, C.end + .8, 'Comment: do you judge on first impressions, yes or no?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 06/30', FOLLOW0: C.p6 };
}
