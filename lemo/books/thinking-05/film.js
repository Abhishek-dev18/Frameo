// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 05/30 — Cognitive ease: familiar feels true.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (a chalk phone with a family-group forward, "new Rs 2000
// note has a GPS chip!", first time = haha, fifth time = maybe true?, with five yellow tally marks); board B names the
// idea and the book (easy for the brain: familiar, clear, simple → the fast brain says "sounds right!"), then how a
// thing gets familiar: repetition (four chat bubbles), and the RBI saying there is no chip; board C writes what people
// think ("heard it so often, it must be true"), wipes it in one pass, writes what is true (familiar ≠ true; 1977
// Hasher et al. repeated statements felt more true; 2015 Fazio et al. even when people knew the answer), then the
// try-today and the callback. Accent chalk (yellow) tracks repetition only. Times follow the Sarvam voice cues
// (content/books/thinking-05/cues.txt).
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
  const tick = (cx, cy, r, t) => line([[cx - r, cy], [cx - r * .35, cy + r * .7], [cx + r, cy - r]], t, .3, { w: 7 });

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, note: 2.02, first: 4.52, laugh: 5.46, fifth: 6.28, feel: 8.21, why: 9.9,
    p2: 10.69, dk: 12.42, tfs: 14.03, easy: 16.06, fam: 17.37, fast: 19.49, yes: 21.23,
    p3: 25.48, rep: 27.35, chip: 28.53, rbi: 30.40, nochip: 31.93,
    p4: 33.73, but: 36.54, y77: 38.73, felt: 40.68, y15: 43.43, even: 45.42, knew: 47.09,
    p5: 49.06, before: 50.25, ask: 51.85, proof: 52.80, often: 54.40, check: 56.33,
    p6: 58.04, cmt: 59.76, fwd: 60.76, yn: 63.02, end: 63.48 };
  const DUR = 66.0;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook — a forward in the family group
  const XA = 140;
  say('Family group:', XA, 210, 60, C.p1 + .1, { lspeed: 140 });
  rrect(220, 270, 930, 1020, 50, C.p1 + .6, .9, { w: 6 });              // the phone
  line([[515, 305], [635, 305]], C.p1 + 1.5, .15, { w: 5 });
  rrect(265, 350, 885, 620, 26, C.p1 + 1.4, .55, { w: 5 });             // the chat bubble
  line([[290, 620], [280, 665], [330, 620]], C.p1 + 1.9, .15, { w: 5 });
  say('Forward:', 295, 420, 32, C.p1 + 1.8, { lspeed: 160 });
  say('New Rs 2000 note', 295, 500, 34, C.note, { lspeed: 160 });
  say('has a GPS chip!', 295, 575, 34, C.note + 1.1, { color: 'yellow', lspeed: 160 });
  say('1st time: haha', 290, 750, 40, C.first, { lspeed: 160 });
  const f5 = say('5th time:', 290, 850, 40, C.fifth, { lspeed: 160 });
  for (let i = 0; i < 4; i++) line([[680 + i * 30, 812], [676 + i * 30, 858]], C.fifth + .7 + i * .12, .1, { w: 6, color: 'yellow' });
  line([[666, 852], [786, 814]], C.fifth + 1.25, .15, { w: 6, color: 'yellow' });
  say('maybe true?', 290, 940, 40, C.feel, { lspeed: 160 });
  const why = say('Why?', XA, 1250, 110, C.why, { lspeed: 180 });
  under(XA - 8, why.x + 10, 1275, why.end + .03, .25);

  // ── board B (x 1170…2130): the idea, the book, and repetition
  const XB = 1230;
  const ce = say('COGNITIVE EASE', XB, 240, 64, C.p2 + .05, { lspeed: 130 });
  under(XB - 6, ce.x + 6, 266, ce.end + .03, .3);
  say('Daniel Kahneman', XB, 350, 52, C.dk, { lspeed: 120 });
  const k2 = say('Thinking, Fast and Slow', XB, 430, 42, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 450, k2.end + .03, .3);
  say('Easy for the brain:', XB, 550, 48, C.easy, { lspeed: 150 });
  say('familiar, clear, simple', XB, 640, 42, C.fam, { lspeed: 160 });
  say('Fast brain says:', XB, 760, 48, C.fast, { lspeed: 150 });
  say('Sounds right!', XB, 860, 68, C.yes, { lspeed: 140 });
  say('How does it get familiar?', XB, 965, 36, C.p3 + .1, { lspeed: 170 });
  say('REPETITION', XB, 1095, 64, C.rep, { color: 'yellow', lspeed: 150 });
  for (let i = 0; i < 4; i++) {
    const x = 1240 + i * 220, t = C.chip + i * .35;
    rrect(x, 1130, x + 180, 1200, 18, t, .3, { w: 4, color: 'yellow' });
    line([[x + 25, 1155], [x + 150, 1153]], t + .3, .1, { w: 4 });
    line([[x + 25, 1178], [x + 110, 1176]], t + .4, .1, { w: 4 });
  }
  const rb = say('RBI: no chip in the note.', XB, 1300, 36, C.rbi + .1, { lspeed: 150 });
  tick(rb.x + 50, 1282, 22, C.nochip + .6);

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .05, { lspeed: 180 }, 'W');
  say('Heard it so often,', XC, 350, 52, C.p4 + .6, { lspeed: 200 }, 'W');
  say('it must be true.', XC, 460, 52, C.p4 + 1.6, { lspeed: 200 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .8, w: 230,
    path: catmull([[2280, 170], [3220, 190], [3230, 320], [2290, 340], [2280, 450], [3230, 480]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 200, 44, C.but + .85, { lspeed: 200 });
  say('FAMILIAR', XC, 330, 64, C.but + 1.2, { lspeed: 180 });
  line([[2855, 292], [2910, 292]], C.y77 - .5, .1, { w: 7 });
  line([[2855, 316], [2910, 316]], C.y77 - .38, .1, { w: 7 });
  line([[2898, 268], [2866, 340]], C.y77 - .25, .12, { w: 7 });
  say('TRUE', 2945, 330, 64, C.y77 - .1, { lspeed: 180 });
  say('1977: repeated lines', XC, 445, 40, C.y77 + .4, { lspeed: 160 });
  say('felt more true.', XC, 515, 40, C.felt, { lspeed: 160 });
  say('(Hasher et al.)', XC, 568, 28, C.felt + 1.3, { lspeed: 180 });
  say('2015: even people who', XC, 660, 40, C.y15, { lspeed: 160 });
  say('knew the answer', XC, 730, 40, C.even, { lspeed: 160 });
  say('fell for it.', XC, 800, 40, C.knew, { lspeed: 160 });
  say('(Fazio et al.)', XC, 853, 28, C.knew + .9, { lspeed: 180 });
  const tt = say('TRY TODAY', XC, 960, 56, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 982, tt.end + .03, .3);
  say('Before you forward, ask:', XC, 1040, 36, C.before, { lspeed: 160 });
  say('Did I see proof,', XC, 1112, 40, C.proof, { lspeed: 160 });
  say('or just see it often?', XC, 1184, 40, C.often, { color: 'yellow', lspeed: 160 });
  say('Check one trusted source.', XC, 1256, 34, C.check, { lspeed: 160 });
  say('Hearing it often is not proof.', XC, 1330, 30, C.p6 + .05, { lspeed: 180 });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [10.3, 550, cyB, 1, 0], [10.9, 1650, cyB, 1, 0],
    [33.2, 1650, cyB, 1, 0], [33.85, 2750, cyB, 1, 0],
    [60.3, 2750, cyB, 1, 0], [62.3, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.note - .04, 'A forward lands in the family WhatsApp group:');
  sub(C.note, C.first - .04, 'the new Rs 2000 note has a GPS chip.');
  sub(C.first, C.fifth - .04, 'The first time you read it, you laugh.');
  sub(C.fifth, C.why - .04, 'The fifth time, in another group, it starts to feel a bit true.');
  sub(C.why, C.p2 - .04, 'Why?');
  sub(C.p2, C.dk - .04, 'This is called cognitive ease.');
  sub(C.dk, C.easy - .04, 'The idea is in Daniel Kahneman’s book Thinking, Fast and Slow.');
  sub(C.easy, C.fast - .04, 'When something feels easy to the brain: familiar, clear, simple,');
  sub(C.fast, C.p3 - .04, 'the fast brain says: yes, sounds right.');
  sub(C.p3, C.rep - .04, 'And how does something become familiar?');
  sub(C.rep, C.chip - .04, 'By hearing it again and again.');
  sub(C.chip, C.rbi - .04, 'The chip story went round every group.');
  sub(C.rbi, C.p4 - .04, 'But the RBI said clearly: there’s no chip in the note.');
  sub(C.p4, C.but - .04, 'People think: heard it so often, it must be true.');
  sub(C.but, C.y77 - .04, 'But familiar and true are different things.');
  sub(C.y77, C.y15 - .04, 'In a 1977 study, repeated statements felt more true to people.');
  sub(C.y15, C.p5 - .04, 'And in a 2015 study, it happened even when people knew the right answer.');
  sub(C.p5, C.before - .04, 'So try this today.');
  sub(C.before, C.proof - .04, 'Before you forward anything, ask yourself:');
  sub(C.proof, C.check - .04, 'Did I see proof, or did I just see it often?');
  sub(C.check, C.p6 - .04, 'Then check one trusted source.');
  sub(C.p6, C.cmt - .04, 'Hearing it often is not proof.');
  sub(C.cmt, C.end + .8, 'Comment: do you check before you forward, yes or no?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 05/30', FOLLOW0: C.p6 };
}
