// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 04/30 — Priming: one word nudges what comes to mind.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the hook (the prime word EAT in yellow, then S O _ P: soup or
// soap?) with a chalk soup bowl and soap bar; board B names the idea, the book, EAT → SOUP / WASH → SOAP, and a desi
// example (cricket talk + "bat" = a cricket bat, not the flying kind); board C writes what people think ("one word can
// secretly steer what you do", e.g. the old-age-words slow-walk study), wipes it in one pass, writes what is true (the
// slow-walk study was not replicated, Doyen et al. 2012; Kahneman later said he trusted small studies too much; words
// nudge thoughts, behaviour claims are weak), then the try-today and the callback. Accent chalk (yellow) tracks the
// prime word / the nudge only. Times follow the Sarvam voice cues (content/books/thinking-04/cues.txt).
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
  const arc = (cx, cy, rx, ry, a0, a1, t, d, o = {}) => {
    const p = []; for (let i = 0; i <= 24; i++) { const a = a0 + (a1 - a0) * i / 24; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return line(p, t, d, o);
  };
  const arrow = (x0, x1, y, t) => { line([[x0, y], [x1, y - 3]], t, .2, { w: 5 }); line([[x1 - 22, y - 18], [x1, y - 3], [x1 - 20, y + 14]], t + .2, .15, { w: 5 }); };
  const cross = (cx, cy, r, t) => { line([[cx - r, cy - r], [cx + r, cy + r]], t, .18, { w: 7 }); line([[cx + r, cy - r], [cx - r, cy + r]], t + .22, .18, { w: 7 }); };
  const tick = (cx, cy, r, t) => line([[cx - r, cy], [cx - r * .35, cy + r * .7], [cx + r, cy - r]], t, .3, { w: 7 });

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, eat: 1.48, now: 2.16, so: 2.96, blank: 4.00, P: 4.68, which: 5.75, soup: 6.42, soap: 7.20, dec: 8.0, how: 10.15,
    p2: 10.72, dk: 11.97, tfs: 14.03, one: 16.17, wakes: 16.93, eat2: 20.08, soup2: 20.88, wash: 21.52, soap2: 22.44,
    p3: 23.00, says: 25.74, bat: 26.72, mind: 27.37, didnt: 29.77, path: 30.86,
    p4: 32.28, old: 33.60, slow: 35.60, but: 37.21, labs: 38.31, dk2: 39.93, small: 40.89, words: 42.57, beh: 45.13, weak: 45.67,
    p5: 49.60, before: 51.32, pause: 53.15, look: 54.21, saw: 54.85, ask: 56.55, mine: 57.30, its: 58.70,
    p6: 59.81, cmt: 61.60, first: 62.78, sp: 64.93, end: 65.89 };
  const DUR = 68.4;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the hook
  const XA = 140;
  say('One word:', XA, 230, 64, C.p1 + .1, { lspeed: 120 });
  const eat = say('EAT', 330, 470, 170, C.eat, { color: 'yellow', lspeed: 140 });
  say('S O', XA + 40, 780, 150, C.so, { lspeed: 120 });
  line([[520, 785], [690, 781]], C.blank + .1, .35, { w: 7 });
  say('P', 740, 780, 150, C.P, { lspeed: 120 });
  say('SOUP or SOAP?', XA, 950, 72, C.which, { lspeed: 150 });
  // a soup bowl with steam (left) and a soap bar with bubbles (right)
  arc(330, 1060, 130, 90, 0, Math.PI, C.soup, .45, { w: 6 });
  line([[195, 1060], [465, 1060]], C.soup + .45, .2, { w: 6 });
  line([[290, 1035], [275, 1005], [298, 975], [283, 945]], C.soup + .65, .25, { w: 4 });
  line([[355, 1035], [340, 1005], [363, 975], [348, 945]], C.soup + .8, .25, { w: 4 });
  line([[640, 1150], [630, 1080], [660, 1060], [880, 1060], [900, 1085], [890, 1150], [640, 1150]], C.soap + .1, .5, { w: 6 });
  arc(700, 1030, 18, 18, 0, Math.PI * 2.05, C.soap + .6, .2, { w: 4 });
  arc(760, 1000, 12, 12, 0, Math.PI * 2.05, C.soap + .75, .15, { w: 4 });
  say('Already decided?', XA, 1290, 56, C.dec, { lspeed: 140 });
  const how = say('How?', XA, 1395, 84, C.how - .1, { lspeed: 160 });
  under(XA - 8, how.x + 8, 1415, how.end + .03, .25);

  // ── board B (x 1170…2130): the idea, the book, the pairs, the cricket example
  const XB = 1230;
  const pr = say('PRIMING', XB, 240, 110, C.p2 + .05, { lspeed: 120 });
  under(XB - 6, pr.x + 6, 268, pr.end + .03, .3);
  say('Daniel Kahneman', XB, 360, 52, C.dk, { lspeed: 120 });
  const k2 = say('Thinking, Fast and Slow', XB, 440, 42, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 460, k2.end + .03, .3);
  say('One word quietly wakes', XB, 555, 44, C.one, { lspeed: 150 });
  say('up related ideas.', XB, 630, 44, C.wakes + .3, { lspeed: 150 });
  say('EAT', XB, 760, 64, C.eat2, { color: 'yellow', lspeed: 140 });
  arrow(1440, 1600, 735, C.eat2 + .45);
  say('SOUP', 1650, 760, 64, C.soup2, { lspeed: 140 });
  say('WASH', XB, 870, 64, C.wash, { color: 'yellow', lspeed: 140 });
  arrow(1490, 1600, 845, C.wash + .5);
  say('SOAP', 1650, 870, 64, C.soap2, { lspeed: 140 });
  say('Cricket talk:', XB, 990, 48, C.p3 + .2, { lspeed: 140 });
  say('bat', 1740, 990, 56, C.bat, { color: 'yellow', lspeed: 140 });
  // a small chalk cricket bat (bottom-left) → "not the flying kind"
  const tb = (x, y) => [1300 + (x - 230) * .55, 1240 + (y - 1020) * .55];
  line([[230, 1020], [300, 950]].map(p => tb(...p)), C.mind, .2, { w: 8 });
  line([[300, 950], [330, 900], [620, 700], [665, 712], [690, 750], [400, 960], [345, 985], [300, 950]].map(p => tb(...p)), C.mind + .2, .55, { w: 6 });
  say('cricket bat,', 1640, 1150, 42, C.mind + .5, { lspeed: 150 });
  say('not the flying kind', 1640, 1215, 32, C.mind + 1.2, { lspeed: 170 });
  say('The path was already made.', XB, 1330, 34, C.didnt + .3, { lspeed: 150 });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .1, { lspeed: 140 }, 'W');
  say('One word can', XC, 350, 68, C.p4 + .9, { lspeed: 130 }, 'W');
  say('secretly steer', XC, 470, 68, C.old - .1, { lspeed: 140 }, 'W');
  say('what you do.', XC, 590, 68, C.old + 1.0, { lspeed: 140 }, 'W');
  say('old-age words = slower walk', XC, 690, 30, C.slow, { color: 'yellow', lspeed: 170 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .85, w: 230,
    path: catmull([[2280, 170], [3220, 200], [3230, 330], [2290, 360], [2280, 480], [3230, 500], [3220, 620], [2300, 640], [2290, 700], [3230, 710]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 210, 44, C.but + .9, { lspeed: 140 });
  say('Slow-walk study:', XC, 310, 56, C.labs, { lspeed: 150 });
  const nr = say('not replicated', XC, 390, 56, C.labs + .8, { lspeed: 150 });
  cross(nr.x + 50, 370, 28, C.labs + 1.6);
  say('(Doyen et al., 2012)', XC, 445, 30, C.dk2 - .3, { lspeed: 170 });
  say('Kahneman later said he', XC, 530, 36, C.dk2, { lspeed: 160 });
  say('trusted small studies', XC, 595, 36, C.small, { lspeed: 160 });
  say('too much (2017).', XC, 660, 36, C.small + 1.1, { lspeed: 160 });
  say('Words nudge THOUGHTS', XC, 750, 42, C.words, { lspeed: 150 });
  say('Behaviour claims: weak.', XC, 815, 38, C.weak, { lspeed: 150 });
  const tt = say('TRY TODAY', XC, 920, 58, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 942, tt.end + .03, .3);
  say('Before a big decision,', XC, 1005, 38, C.before, { lspeed: 150 });
  say('pause one second:', XC, 1065, 38, C.pause, { lspeed: 150 });
  say('what did I just see?', XC, 1125, 38, C.saw, { lspeed: 150 });
  say('My choice, or the nudge?', XC, 1190, 36, C.ask, { color: 'yellow', lspeed: 150 });
  say('A word nudges a thought,', XC, 1265, 36, C.p6 + .05, { lspeed: 160 });
  say('not your feet.', XC, 1330, 42, C.p6 + 1.1, { lspeed: 160 });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [10.35, 550, cyB, 1, 0], [10.95, 1650, cyB, 1, 0],
    [31.85, 1650, cyB, 1, 0], [32.55, 2750, cyB, 1, 0],
    [62.0, 2750, cyB, 1, 0], [64.0, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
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
  sub(C.p1, C.now - .04, 'I’ll say one word: eat.');
  sub(C.now, C.which - .04, 'Now tell me: S, O, a blank, then P.');
  sub(C.which, C.dec - .04, 'What word is it? Soup, or soap?');
  sub(C.dec, C.how - .04, 'Your answer was probably decided already.');
  sub(C.how, C.p2 - .04, 'How?');
  sub(C.p2, C.dk - .04, 'This is called priming.');
  sub(C.dk, C.one - .04, 'The idea is in Daniel Kahneman’s book Thinking, Fast and Slow.');
  sub(C.one, C.eat2 - .04, 'One word quietly wakes up the ideas linked to it.');
  sub(C.eat2, C.wash - .04, 'Hear eat, think soup.');
  sub(C.wash, C.p3 - .04, 'Hear wash, think soap.');
  sub(C.p3, C.bat + .6, 'Friends are talking cricket and someone says “bat”.');
  sub(C.bat + .64, C.didnt - .04, 'You picture a cricket bat, not the flying kind.');
  sub(C.didnt, C.p4 - .04, 'You didn’t choose it. The path was ready.');
  sub(C.p4, C.slow - .04, 'The book also has a study: after reading old-age words,');
  sub(C.slow, C.but - .04, 'students walked more slowly.');
  sub(C.but, C.dk2 - .04, 'But later, other labs couldn’t repeat that result.');
  sub(C.dk2, C.words - .04, 'Kahneman himself admitted he trusted small studies too much.');
  sub(C.words, C.beh - .04, 'Words do shape our thoughts,');
  sub(C.beh, C.p5 - .04, 'but the claim about behaviour is weak.');
  sub(C.p5, C.before - .04, 'So try this today.');
  sub(C.before, C.look - .04, 'Before a big decision, pause for a second.');
  sub(C.look, C.ask - .04, 'Look at what you just saw or heard.');
  sub(C.ask, C.p6 - .04, 'Then ask: is this my choice, or its nudge?');
  sub(C.p6, C.cmt - .04, 'A word nudges thoughts, not your feet.');
  sub(C.cmt, C.end + .8, 'Comment: what came to mind first, soup or soap?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 04/30', FOLLOW0: C.p6 };
}
