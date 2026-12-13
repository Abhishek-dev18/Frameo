// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 13/30 — Ignoring base rates: the story beats the count.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (a shy, quiet man who keeps everything in order and is sharp
// on details — librarian or farmer?); board B names the book and the idea (the mind reads the description and forgets
// how many such people exist; the book: in the US there are more than 20 male farmers for each male librarian — a tally of
// 1 vs 20), then a desi example (suit + laptop on a train = "must be a CEO"? how many CEOs ride trains?); board C writes what
// people think ("a good description tells you who someone is"), wipes it in one pass, writes what is true (first the
// count, then the story; Kahneman & Tversky 1973: told the group was 70% engineers or 70% lawyers, guesses barely moved),
// the try-today (ask "how common is this?", start there, adjust a little) and the callback. Accent chalk (yellow) tracks
// the count / "how many?" only. Times follow the Sarvam voice cues (content/books/thinking-13/cues.txt).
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

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, order: 2.43, tell: 5.284, lib: 5.846, farm: 7.172,
    p2: 8.024, book: 9.604, steve: 11.324, mind: 12.728, us: 16.708, shy: 20.564,
    p3: 23.415, laga: 25.693, ceo: 26.266, many: 27.353, office: 29.098,
    p4: 30.939, but: 34.628, count: 35.678, study: 37.236, eng: 39.086, law: 41.362, same: 43.013,
    p5: 45.219, ask: 47.12, how: 49.311, start: 50.827, adjust: 52.107,
    p6: 53.762, cmt: 54.922, first: 55.884, lf: 58.061, end: 59.49 };
  const DUR = 61.5;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — a shy, tidy man: librarian or farmer?
  const XA = 140;
  say('A man.', XA, 240, 72, C.p1 + .05, { lspeed: 120 });
  say('Shy, quiet.', XA, 370, 52, C.p1 + .9, { lspeed: 170 });
  say('Keeps everything', XA, 470, 52, C.order, { lspeed: 180 });
  say('in order.', XA, 550, 52, C.order + 1.0, { lspeed: 180 });
  say('Sharp on details.', XA, 650, 52, C.order + 1.9, { lspeed: 190 });
  const wm = say('Which is he?', XA, 800, 56, C.tell, { lspeed: 220 });
  under(XA - 6, wm.x + 6, 824, wm.end + .03, .3);
  say('(A) Librarian', XA, 950, 64, C.lib, { lspeed: 170 });
  say('(B) Farmer', XA, 1080, 64, C.farm, { lspeed: 170 });
  say('A or B?', XA, 1250, 80, C.farm + .7, { lspeed: 140 });

  // ── board B (x 1170…2130): the book, the idea, the tally, the train example
  const XB = 1230;
  say('Daniel Kahneman', XB, 220, 52, C.p2 + .05, { lspeed: 140 });
  const bk = say('Thinking, Fast and Slow', XB, 300, 42, C.book, { lspeed: 150 });
  under(XB - 6, bk.x + 6, 320, bk.end + .03, .3);
  say('IGNORING BASE RATES', XB, 410, 46, C.steve, { lspeed: 150 });
  say('Brain reads the description.', XB, 495, 36, C.mind, { lspeed: 190 });
  say('Forgets: HOW MANY?', XB, 575, 50, C.mind + 1.8, { lspeed: 180, color: 'yellow' });
  // tally: in the US, 1 male librarian : 20+ male farmers
  say('In the US, for every', XB, 670, 36, C.us, { lspeed: 200 });
  say('1 male librarian', XB, 735, 36, C.us + 1.0, { lspeed: 200 });
  line([[XB + 20, 770], [XB + 20, 860]], C.us + 1.9, .18, { w: 6 });
  say('20+ male farmers', XB, 925, 36, C.us + 2.2, { lspeed: 200, color: 'yellow' });
  for (let g = 0; g < 4; g++) {
    const gx = XB + 20 + g * 205, t0 = C.us + 3.0 + g * .55;
    for (let k = 0; k < 4; k++) line([[gx + k * 32, 950], [gx + k * 32 + 2, 1030]], t0 + k * .08, .08, { w: 6, color: 'yellow' });
    line([[gx - 14, 1022], [gx + 112, 958]], t0 + .36, .12, { w: 6, color: 'yellow' });
  }
  say('Even shy farmers win on count.', XB, 1080, 32, C.shy, { lspeed: 230 });
  line([[1200, 1110], [2100, 1106]], C.p3, .3, { w: 3 });
  say('On a train:', XB, 1175, 40, C.p3 + .05, { lspeed: 180 });
  say('Suit + laptop = CEO?', XB, 1245, 44, C.laga, { lspeed: 190 });
  say('How many CEOs ride trains?', XB, 1320, 36, C.many, { lspeed: 200, color: 'yellow' });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('A good description', XC, 330, 52, C.p4 + .9, { lspeed: 200 }, 'W');
  say('tells who someone is.', XC, 420, 52, C.p4 + 2.1, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 300], [2290, 320], [2280, 430], [3230, 460]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('First the count,', XC, 295, 50, C.count, { lspeed: 200, color: 'yellow' });
  say('then the story.', XC, 370, 50, C.count + .8, { lspeed: 200 });
  say('Study (1973):', XC, 470, 36, C.study, { lspeed: 200 });
  say('Told: 70% engineers', XC, 545, 44, C.eng, { lspeed: 190 });
  say('or 70% lawyers', XC, 615, 44, C.law, { lspeed: 190 });
  const gm = say('Guesses barely moved.', XC, 700, 44, C.same, { lspeed: 200 });
  under(XC - 6, gm.x + 6, 722, gm.end + .03, .3);
  const tt = say('TRY TODAY', XC, 850, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 872, tt.end + .03, .3);
  say('Before you guess, ask:', XC, 945, 38, C.ask, { lspeed: 210 });
  const hm = say('How common is this?', XC, 1030, 44, C.how, { lspeed: 200, color: 'yellow' });
  under(XC - 6, hm.x + 6, 1052, hm.end + .03, .3, 'yellow');
  say('Start there,', XC, 1120, 36, C.start, { lspeed: 210 });
  say('then adjust a little.', XC, 1180, 36, C.adjust, { lspeed: 210 });
  say('First the count,', XC, 1280, 46, C.p6 + .05, { lspeed: 240, color: 'yellow' });
  say('then the story.', XC, 1350, 46, C.p6 + .6, { lspeed: 240 });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [7.85, 550, cyB, 1, 0], [8.5, 1650, cyB, 1, 0],
    [30.75, 1650, cyB, 1, 0], [31.4, 2750, cyB, 1, 0],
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
  sub(C.p1, C.order - .04, 'A man: shy, quiet,');
  sub(C.order, C.tell - .04, 'keeps everything in order, sharp on details.');
  sub(C.tell, C.farm - .04, 'Tell me, is he a librarian,');
  sub(C.farm, C.p2 - .04, 'or a farmer?');
  sub(C.p2, C.mind - .04, 'This is the Steve question from Daniel Kahneman’s Thinking, Fast and Slow.');
  sub(C.mind, C.us - .04, 'The mind reads the description and forgets how many such people exist.');
  sub(C.us, C.shy - .04, 'In the US, there are over 20 male farmers for every male librarian.');
  sub(C.shy, C.p3 - .04, 'So even shy farmers far outnumber librarians.');
  sub(C.p3, C.ceo - .04, 'On a train you see a man with a suit and laptop,');
  sub(C.ceo, C.many - .04, 'and think: surely a CEO.');
  sub(C.many, C.p4 - .04, 'But how many CEOs ride trains, and how many other office-goers?');
  sub(C.p4, C.but - .04, 'People think a good description tells you who someone is.');
  sub(C.but, C.study - .04, 'But the truth is: first the count, then the story.');
  sub(C.study, C.same - .04, 'In one study, people were told the group was 70% engineers, or 70% lawyers.');
  sub(C.same, C.p5 - .04, 'Their guesses still stayed about the same.');
  sub(C.p5, C.ask - .04, 'So try this today.');
  sub(C.ask, C.start - .04, 'Before guessing about someone, ask: how common are people like this?');
  sub(C.start, C.p6 - .04, 'Start there, then let the story move you only a little.');
  sub(C.p6, C.cmt - .04, 'First the count, then the story.');
  sub(C.cmt, C.end + .8, 'Comment: what did you think first, librarian or farmer?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 13/30', FOLLOW0: C.p6 };
}
