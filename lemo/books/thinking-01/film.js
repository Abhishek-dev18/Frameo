// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 01/30 — System 1 vs System 2 (fast brain, slow brain).
// Chalkboard (Lemo-Opuscar). Our own lesson: board A asks two sums (instant vs slow), board B names the two systems,
// board C writes what people think ("I decide everything carefully"), wipes it in one pass, writes what is true.
// Accent chalk (yellow) tracks System 1 only: the instant "4", SYSTEM 1, "fast". Times follow the Sarvam voice cues
// (content/books/thinking-01/cues.txt).
import { Stroke, catmull } from './js/chalk.js';
import { writeLatin, latinWidth } from './js/hand.js';

export function build(W, H) {
  const S = [], EV = [], SUBS = [];
  const add = (arr, layer = 'B') => { arr.forEach(s => { s.layer = layer; S.push(s); }); return arr; };
  // single-line chalk text; tokens × and ≠ are drawn as strokes (the font has neither)
  const say = (txt, x, by, cap, t, o = {}, layer = 'B') => {
    const out = []; let X = x, T = t;
    for (const part of txt.split(/([×≠])/)) {
      if (!part) continue;
      if (part === '×' || part === '≠') {
        const k = cap * .5, cx = X + cap * .45, cy = by - cap * .45, mk = (p, d) => { const s = new Stroke(p, { kind: 'write', w: cap * .068, color: o.color || 'white', taper: .15, land: .6, skip: .14, endSpecks: true, specks: .5 }); s.t0 = T; s.t1 = T + d; T += d + .02; out.push(s); };
        if (part === '×') { mk([[cx - k * .6, cy - k * .6], [cx + k * .6, cy + k * .6]], .12); mk([[cx + k * .6, cy - k * .6], [cx - k * .6, cy + k * .6]], .12); }
        else { mk([[cx - k * .7, cy - k * .25], [cx + k * .7, cy - k * .3]], .1); mk([[cx - k * .7, cy + k * .3], [cx + k * .7, cy + k * .25]], .1); mk([[cx + k * .4, cy - k * .8], [cx - k * .4, cy + k * .8]], .1); }
        X += cap * .95; continue;
      }
      const s = writeLatin(part, X, by, cap, T, { lspeed: 70, ...o }); out.push(...s); T = s.end; X = s.x;
    }
    out.end = T; out.x = X; add(out, layer); return out;
  };
  const under = (x0, x1, y, t, d = .3, color = 'white') => { const s = new Stroke(catmull([[x0, y + 3], [(x0 + x1) / 2, y - 2], [x1, y - 6]], 10), { kind: 'write', w: 5.5, color, taper: .3, land: .6, skip: .12, endSpecks: true }); s.t0 = t; s.t1 = t + d; add([s]); return s; };

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, ans: 1.16, now: 2.40, mul: 3.10, stuck: 4.23, one: 4.99, two: 6.02, why: 7.80,
    p2: 8.60, tfs: 10.05, sys: 11.57, s1: 13.32, fast: 14.85, auto: 15.73, noeff: 16.58, s2: 17.48, slow: 18.15, eff: 19.00,
    p3: 19.92, s1b: 22.61, plans: 23.57, emi: 25.39, s2b: 26.35,
    p4: 27.31, but: 30.25, most: 31.92, yes: 34.33, err: 37.43,
    p5: 39.38, before: 40.97, ask: 43.42, fos: 44.98,
    p6: 45.71, notr: 47.11, cmt: 48.49, gut: 49.51, end: 51.83 };
  const DUR = 54.6;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): two sums
  const XA = 140;
  const a1 = say('2 + 2 =', XA, 330, 100, .15, { lspeed: 90 });
  say('4', a1.x + 24, 330, 100, C.ans + .05, { color: 'yellow', lspeed: 140 });
  const a2 = say('19 × 23 =', XA, 600, 88, C.now + .1, { lspeed: 80 });
  say('...?', a2.x + 12, 600, 70, C.stuck, { lspeed: 30 });
  say('1 brain,', XA, 880, 92, C.one, { lspeed: 80 });
  const sp = say('2 speeds', XA, 1030, 92, C.two, { lspeed: 80 });
  under(XA - 10, sp.x + 10, 1060, sp.end + .05, .35);
  say('Why?', XA, 1260, 110, C.why - .05, { lspeed: 110 });

  // ── board B (x 1170…2130): the two systems
  const XB = 1230;
  const k1 = say('Daniel Kahneman', XB, 190, 56, C.p2 + .15, { lspeed: 110 });
  const k2 = say('Thinking, Fast and Slow', XB, 285, 42, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 305, k2.end + .03, .3);
  say('SYSTEM 1', XB, 480, 92, C.s1, { color: 'yellow', lspeed: 100 });
  say('fast, automatic,', XB, 580, 54, C.fast, { lspeed: 120 });
  say('no effort', XB, 670, 54, C.noeff, { lspeed: 110 });
  say('e.g. dodging traffic', XB, 770, 44, C.p3 + .3, { lspeed: 110 });
  say('SYSTEM 2', XB, 960, 92, C.s2, { lspeed: 110 });
  say('slow, focused,', XB, 1060, 54, C.slow, { lspeed: 120 });
  say('takes effort', XB, 1150, 54, C.eff, { lspeed: 120 });
  say('e.g. comparing EMIs', XB, 1250, 44, C.plans + .2, { lspeed: 110 });

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .2, { lspeed: 140 }, 'W');
  say('I decide', XC, 340, 80, C.p4 + .9, { lspeed: 110 }, 'W');
  say('everything', XC, 450, 80, C.p4 + 1.6, { lspeed: 120 }, 'W');
  say('carefully.', XC, 560, 80, C.p4 + 2.3, { lspeed: 120 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .85, w: 230,
    path: catmull([[2280, 170], [3220, 200], [3230, 330], [2290, 360], [2280, 480], [3230, 500], [3220, 600], [2300, 620]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 210, 48, C.but + 1.0, { lspeed: 140 });
  say('SYSTEM 1', XC, 350, 92, C.most + .1, { color: 'yellow', lspeed: 110 });
  say('runs most of it.', XC, 450, 58, C.most + .9, { lspeed: 130 });
  say('System 2 often', XC, 570, 58, C.yes + .1, { lspeed: 130 });
  say('just says yes.', XC, 660, 58, C.yes + 1.2, { lspeed: 130 });
  const mk = say('mistakes start here', XC, 770, 44, C.err + .05, { lspeed: 150 });
  under(XC - 6, mk.x + 6, 792, mk.end + .03, .3);
  // the action
  const tt = say('TRY TODAY', XC, 930, 64, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 955, tt.end + .03, .3);
  say('Before a big decision,', XC, 1040, 44, C.before, { lspeed: 140 });
  const q1 = say('ask: ', XC, 1140, 58, C.ask, { lspeed: 140 });
  const q2 = say('fast', q1.x, 1140, 58, q1.end + .05, { color: 'yellow', lspeed: 140 });
  say(' or slow?', q2.x, 1140, 58, q2.end + .05, { lspeed: 140 });
  // callback
  const c1 = say('Fast', XC, 1300, 52, C.p6 + .1, { color: 'yellow', lspeed: 120 });
  say(' ≠ always right', c1.x, 1300, 52, c1.end + .05, { lspeed: 130 });

  // ── camera: section A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [8.15, 550, cyB, 1, 0], [8.85, 1650, cyB, 1, 0],
    [26.85, 1650, cyB, 1, 0], [27.55, 2750, cyB, 1, 0],
    [48.4, 2750, cyB, 1, 0], [50.4, 1650, 900, .3, 0], [DUR, 1650, 900, .3, 0],
  ];
  const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const camAt = t => {
    let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
    const a = keys[i], b = keys[i + 1], u = eio(Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0] || 1))));
    const s = 1 / ((1 / a[3]) + ((1 / b[3]) - (1 / a[3])) * u);                // zoom linear in view width
    return { cx: a[1] + (b[1] - a[1]) * u, cy: a[2] + (b[2] - a[2]) * u, s, shot: i };
  };

  // ── subtitles (English, one per phrase group)
  const sub = (t0, t1, en) => { SUBS.push({ t0, t1, en }); EV.push({ t: t0, type: 'sub', t1, en }); };
  sub(C.p1, C.now - .05, '2 + 2? The answer came instantly.');
  sub(C.now, C.one - .04, 'Now: 19 × 23? Stuck?');
  sub(C.one, C.why - .04, 'One brain, two very different speeds.');
  sub(C.why, C.p2 - .04, 'Why?');
  sub(C.p2, C.s1 - .04, 'Daniel Kahneman’s book Thinking, Fast and Slow explains it with two systems.');
  sub(C.s1, C.s2 - .04, 'System 1: fast, automatic, effortless.');
  sub(C.s2, C.p3 - .04, 'System 2: slow, focused, takes effort.');
  sub(C.p3, C.plans - .04, 'You spot a gap in traffic and the scooter turns on its own: System 1.');
  sub(C.plans, C.p4 - .04, 'Comparing two phone plans, adding up an EMI: System 2.');
  sub(C.p4, C.but - .04, 'We feel every decision we make is a careful one.');
  sub(C.but, C.yes - .04, 'But Kahneman says System 1 does most of the work,');
  sub(C.yes, C.err - .04, 'and System 2 often just goes along with it.');
  sub(C.err, C.p5 - .04, 'That’s where mistakes begin.');
  sub(C.p5, C.ask - .04, 'So try this today: before any big decision,');
  sub(C.ask, C.p6 - .04, 'ask yourself: is this the fast brain talking, or the slow one?');
  sub(C.p6, C.cmt - .04, 'The fast brain is quick, but not always right.');
  sub(C.cmt, C.end + .5, 'Comment: do you go by gut, or by calculation?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 01/30', FOLLOW0: C.p6 };
}
