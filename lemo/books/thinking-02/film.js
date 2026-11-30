// One Page · Thinking, Fast and Slow (Daniel Kahneman) · EP 02/30 — Mental effort: the brain gets tired too.
// Chalkboard (Lemo-Opuscar). Our own lesson: board A, the car goes silent when the driver overtakes a truck;
// board B, effort is real and limited, two chalk eyes (easy = small pupil, hard = wide yellow pupil; Kahneman & Beatty
// 1966 pupil studies), the phone-call / TV example; board C writes what people think ("thinking is free, only the body
// gets tired"), wipes it in one pass, writes what is true (attention has a budget; least effort). Accent chalk (yellow)
// tracks mental effort only. Times follow the Sarvam voice cues (content/books/thinking-02/cues.txt).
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
  // a chalk eye: almond outline, iris ring, pupil filled with a few tight rings
  const eye = (cx, cy, pr, t, pcol) => {
    line([[cx - 170, cy], [cx - 90, cy - 70], [cx, cy - 88], [cx + 90, cy - 70], [cx + 170, cy]], t, .35, { w: 6 });
    line([[cx - 170, cy], [cx - 90, cy + 70], [cx, cy + 88], [cx + 90, cy + 70], [cx + 170, cy]], t + .38, .35, { w: 6 });
    ring(cx, cy, 72, 72, t + .78, .35, { w: 5 });
    for (let k = 0; k < 4; k++) ring(cx, cy, pr * (1 - k * .24), pr * (1 - k * .24), t + 1.15 + k * .12, .2, { w: pr * .16, color: pcol });
  };

  // ── cues (seconds), from the voice
  const C = { p1: 0.06, drv: 2.14, ovt: 3.29, quiet: 4.51, why: 6.0,
    p2: 8.91, tfs: 10.43, eff: 12.66, lim: 15.12, lab: 16.42, hard: 18.30, pup: 20.09,
    p3: 22.23, tv: 24.48, two: 26.59,
    p4: 28.56, free: 30.67, body: 32.38, but: 33.92, bud: 35.53, fill: 38.32, least: 39.89,
    p5: 41.81, task: 42.97, one: 45.23, nophone: 46.47,
    p6: 47.57, spend: 48.84, cmt: 50.49, ask: 53.13, end: 53.66 };
  const DUR = 56.2;
  EV.push({ t: 0, type: 'vo', id: 'voice' });

  // ── board A (x 70…1030): the car goes quiet
  const XA = 140;
  say('In the car:', XA, 230, 56, C.p1 + .1, { lspeed: 110 });
  say('chat chat chat', XA, 370, 64, C.p1 + .9, { lspeed: 90 });
  say('Driver has to', XA, 560, 64, C.drv, { lspeed: 120 });
  say('overtake a truck', XA, 660, 58, C.ovt, { lspeed: 120 });
  const q = say('Silence.', XA, 900, 110, C.quiet, { lspeed: 100 });
  under(XA - 10, q.x + 10, 930, q.end + .05, .35);
  say('Why?', XA, 1180, 110, C.why, { lspeed: 110 });

  // ── board B (x 1170…2130): effort is real, and limited
  const XB = 1230;
  say('Daniel Kahneman', XB, 190, 56, C.p2 + .15, { lspeed: 110 });
  const k2 = say('Thinking, Fast and Slow', XB, 285, 42, C.tfs, { lspeed: 140 });
  under(XB - 6, k2.x + 6, 305, k2.end + .03, .3);
  say('MENTAL EFFORT', XB, 460, 60, C.eff, { color: 'yellow', lspeed: 110 });
  say('is real, and limited', XB, 555, 52, C.lim, { lspeed: 130 });
  eye(1440, 720, 26, C.lab, 'white');
  eye(1880, 720, 58, C.hard + .2, 'yellow');
  say('easy', 1390, 870, 44, C.lab + 1.5, { lspeed: 110 });
  say('hard', 1830, 870, 44, C.pup - .3, { color: 'yellow', lspeed: 110 });
  say('effort widens pupils', XB, 970, 44, C.pup, { lspeed: 150 });
  say('(Kahneman & Beatty, 1966)', XB, 1035, 32, C.pup + 1.0, { lspeed: 160 });
  say('Important call?', XB, 1140, 52, C.p3 + .2, { lspeed: 120 });
  say('TV goes off.', XB, 1220, 52, C.tv, { lspeed: 120 });
  const tw = say('2 hard tasks at once: no', XB, 1300, 38, C.two, { lspeed: 140 });
  under(XB - 6, tw.x + 6, 1322, tw.end + .03, .3);

  // ── board C (x 2270…3230): what people think → one wipe → what is true
  const XC = 2330;
  say('What we think:', XC, 210, 48, C.p4 + .2, { lspeed: 140 }, 'W');
  say('Thinking is free.', XC, 340, 54, C.free, { lspeed: 120 }, 'W');
  say('Only the body', XC, 450, 72, C.body, { lspeed: 120 }, 'W');
  say('gets tired.', XC, 560, 72, C.body + .8, { lspeed: 120 }, 'W');
  const wipe = { t0: C.but - .05, t1: C.but + .85, w: 230,
    path: catmull([[2280, 170], [3220, 200], [3230, 330], [2290, 360], [2280, 480], [3230, 500], [3220, 600], [2300, 620]], 14) };
  EV.push({ t: wipe.t0, type: 'wipe', d: wipe.t1 - wipe.t0 });
  say('What is true:', XC, 210, 48, C.but + 1.0, { lspeed: 140 });
  say('ATTENTION', XC, 350, 92, C.bud, { color: 'yellow', lspeed: 110 });
  say('has a budget.', XC, 450, 64, C.bud + .9, { lspeed: 130 });
  say('One hard task', XC, 570, 58, C.fill, { lspeed: 130 });
  say('fills it up.', XC, 660, 58, C.fill + .8, { lspeed: 130 });
  const lz = say('brain picks the easy road', XC, 770, 38, C.least, { lspeed: 150 });
  under(XC - 6, lz.x + 6, 792, lz.end + .03, .3);
  const tt = say('TRY TODAY', XC, 930, 64, C.p5 + .1, { lspeed: 120 });
  under(XC - 6, tt.x + 6, 955, tt.end + .03, .3);
  say('Your hardest thinking task:', XC, 1040, 34, C.task, { lspeed: 150 });
  say('one at a time,', XC, 1135, 58, C.one, { lspeed: 140 });
  say('phone away.', XC, 1225, 58, C.nophone, { lspeed: 140 });
  const c1 = say('Spend focus', XC, 1320, 46, C.spend, { color: 'yellow', lspeed: 140 });
  say(' wisely.', c1.x, 1320, 46, c1.end + .05, { color: 'yellow', lspeed: 140 });

  // ── camera: A → B → C, then pull back to the whole wall (the classroom)
  const cyB = 760;
  const keys = [
    [0, 550, cyB, 1, 0], [8.45, 550, cyB, 1, 0], [9.15, 1650, cyB, 1, 0],
    [28.1, 1650, cyB, 1, 0], [28.8, 2750, cyB, 1, 0],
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
  sub(C.p1, C.drv - .04, 'Friends in the car, chatting non-stop.');
  sub(C.drv, C.quiet - .04, 'Then the driver has to overtake a truck on a narrow road,');
  sub(C.quiet, C.why - .04, 'and suddenly, everyone goes quiet.');
  sub(C.why, C.p2 - .04, 'Why does that happen?');
  sub(C.p2, C.eff - .04, 'Daniel Kahneman’s book Thinking, Fast and Slow says');
  sub(C.eff, C.lab - .04, 'System 2’s effort is real, and it’s limited.');
  sub(C.lab, C.pup - .04, 'In his lab experiments, during hard mental work,');
  sub(C.pup, C.p3 - .04, 'even the pupils of the eyes got wider.');
  sub(C.p3, C.two - .04, 'Like when an important call comes, you turn the TV down.');
  sub(C.two, C.p4 - .04, 'Two hard tasks at once just don’t happen.');
  sub(C.p4, C.but - .04, 'We feel thinking is free, and only the body gets tired.');
  sub(C.but, C.fill - .04, 'But Kahneman says attention has a budget.');
  sub(C.fill, C.least - .04, 'One hard task fills it up,');
  sub(C.least, C.p5 - .04, 'and the brain always looks for the path of least effort.');
  sub(C.p5, C.one - .04, 'So try this today: your hardest thinking task of the day,');
  sub(C.one, C.p6 - .04, 'one at a time, without your phone.');
  sub(C.p6, C.cmt - .04, 'The brain gets tired too. Spend it wisely.');
  sub(C.cmt, C.end + .8, 'Comment: when do you focus best, morning or night?');

  for (const s of S) EV.push({ t: +s.t0.toFixed(3), type: 'chalk', d: +(s.t1 - s.t0).toFixed(3), len: +s.len.toFixed(1), color: s.color });
  return { S, DUR, camAt, wipe, SUBS, EV, TX: [], HEADER: 'ONE PAGE · THINKING, FAST AND SLOW · EP 02/30', FOLLOW0: C.p6 };
}
