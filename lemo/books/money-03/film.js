// One Page · The Psychology of Money (Morgan Housel) · EP 03/20 — "Enough"
// Idea: the hardest money skill is getting the goalpost to stop moving — knowing when you have enough
// (book ch. 3 "Never Enough": Rajat Gupta, ex-head of McKinsey, risked everything for more and was convicted of insider
// trading, 2 years in prison (sentenced Oct 2012); social comparison has no ceiling; Joseph Heller's "enough" line, which the
// book retells from Kurt Vonnegut's poem). Action: write your "enough" + three things you'd never risk.
// Plates: Blue = the careful world, Pink = you + wanting more, Yellow = the book's idea ("enough"). Yellow rolls in at
// part 2; full three-plate overprint only in the callback (the planted ENOUGH flag).
// Voice: content/books/money-03/voice.wav starts at VO; cue times = tighten.py phrase starts + VO.
(function () {
const VO = 0.5;
const DUR = 56.0;
const SUBS = [
  [0.56, 'At my first job I thought:'], [2.03, '“Get 50,000 and life is set.”'], [3.99, 'I got it.'], [4.63, 'Now it feels like I need 1 lakh.'], [6.31, 'Why does the goalpost keep moving?'],
  [8.88, 'Morgan Housel’s book,'], [10.35, 'The Psychology of Money, says:'], [12.14, 'the hardest money skill is'], [14.08, 'stopping the goalpost —'], [15.45, 'knowing when you have enough.'],
  [17.98, 'The book tells Rajat Gupta’s story.'], [19.97, 'He headed McKinsey,'], [21.42, 'earned crores.'], [22.34, 'Still, wanting more,'], [23.74, 'he got caught in insider trading'], [25.24, 'and got two years in prison.'],
  [26.84, 'The catch: comparison has no ceiling.'], [29.57, 'Someone will always be ahead.'], [30.97, 'Joseph Heller said of a billionaire:'], [33.30, '“I’ve got something he can never have:'], [36.26, 'enough.”'],
  [36.88, 'Try this today.'], [37.70, 'Write one line: what is enough for me?'], [39.52, 'And three things you won’t risk'], [42.07, 'for any amount of money —'], [44.40, 'like family, health and respect.'],
  [47.58, 'Enough isn’t less. It’s just enough.'], [49.61, 'Tell me in the comments:'], [51.99, 'is your goalpost fixed, or does it move every year?'],
];
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
// a goalpost: two posts + crossbar, label on a flag
function goal(x, base, c, label, lc = P.paper, s = 1) {
  g.save(); g.translate(x, base); g.scale(s, s);
  rect(-120, -420, 22, 420, c); rect(98, -420, 22, 420, c); rect(-120, -420, 240, 22, c);
  if (label) { rrect(-130, -540, 260, 96, 14, c); text(label, 0, -474, 54, lc, { w: 900, track: 1 }); }
  g.restore();
}
function stack(x, base, n, w = 70) { for (let i = 0; i < n; i++) { const y = base - i * 28; ellipse(x, y, w, 20, 0, P.yellow); over(() => ellipse(x, y, w * .8, 12, 0, P.blueT)); } }

// ---------- S1 · hook: the goalpost moves (Blue + Pink only) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT); rect(0, 1240, W, 260, P.blueM);
  for (let x = 40; x < W; x += 120) rect(x, 1300, 60, 8, P.paper);   // track lines
  const tt = twos(t);
  const gx = t < 4.63 ? 820 : 820 + 520 * eio((t - 4.63) / .7);
  const gx2 = t < 4.63 ? 1500 : 1500 - 560 * eio((t - 4.63) / .7) + (t > 6.3 ? 380 * eio((t - 6.3) / 1.6) : 0);
  goal(gx, 1240, P.blue, '50K');
  goal(gx2, 1240, P.violet, '1 LAKH');
  const run = eo((t - 2.0) / 1.9), px = 170 + 420 * run + (t > 4.8 ? 120 * eo((t - 4.8) / 2) : 0);
  layer(() => person(px, 1250, .95, P.pink, { hair: P.blue, bob: (t > 2 && t < 4) ? -14 * Math.abs(Math.sin(tt * 9)) : 2 * Math.sin(tt * 3), arm: t > 2 && t < 4 ? .9 * Math.sin(tt * 9) : 0, armR: t > 3.99 && t < 4.63 ? 2.6 : .2, smile: t < 4.63, mouth: t > 4.8 ? 'o' : null }));
  at(W / 2, 420, eo((t - .56) / .3), () => stamp('FIRST JOB', 0, 0, 52, P.blue, -.03));
  at(px + 40, 700, t < 4.63 ? pop(3.99) : 0, () => bubble(0, 0, 320, 104, 'LIFE SET!', P.blue, 50, -1));
  if (t > 6.31) at(W / 2, 640, eo((t - 6.31) / .3), () => title('WHY?', 0, 0, 170, P.blue, P.pink, 10, { w: 900 }));
}
// ---------- S2 · the idea: Yellow arrives ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - 8.9) / .6);
  g.save(); g.translate(W / 2, 760 + (1 - k) * 80);   // a generic closed book block (not the real cover)
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  if (t > 12.14) at(W / 2, 1300, pop(12.14), () => stamp('THE HARDEST MONEY SKILL', 0, 0, 44, P.blue, -.02));
  else text('CHAPTER IDEA: NEVER ENOUGH', W / 2, 1300, 42, P.blue, { w: 800, track: 2 });
}
function s2b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1240, W, 260, P.blueT);
  title('STOP THE', W / 2, 360, 104, P.blue, P.pink, 8, { w: 900 });
  title('GOALPOST', W / 2, 480, 120, P.blue, P.pink, 8, { w: 900 });
  // the goalpost tries to slide, then a yellow peg pins it
  const pinned = t > 15.45, wob = pinned ? 0 : 26 * Math.sin(lt * 9);
  goal(W / 2 + wob, 1240, P.blue, null);
  if (pinned) {
    const k = eo((t - 15.45) / .35);
    g.save(); g.translate(W / 2, 1240 - 70 * (1 - k)); poly([[-40, -40], [40, -40], [0, 60]], P.yellow); rect(-14, -260, 28, 220, P.yellow);
    rrect(-200, -420, 400, 140, 16, P.yellow); text('ENOUGH', 0, -322, 86, P.blue, { w: 900, track: 3 }); g.restore();
  }
  if (!pinned) { line([[W / 2 - 220, 1080], [W / 2 - 160, 1080]], 10, P.pink); line([[W / 2 + 160, 1080], [W / 2 + 220, 1080]], 10, P.pink); }
}
// ---------- S3 · the book's story: more, more, then the bars ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT); rect(0, 1320, W, 180, P.blueM);
  text('THE BOOK’S STORY', W / 2, 330, 46, P.blue, { w: 900, track: 3 });
  if (t > 18.3) text('RAJAT GUPTA', W / 2, 420, 72, P.blue, { w: 900, track: 2 });
  if (t > 19.97) at(W / 2, 520, pop(19.97), () => stamp('EX-HEAD OF McKINSEY', 0, 0, 38, P.blue, -.02));
  // a tower of coins grows (crores), then a pink hand reaches for more
  const n = t < 21.42 ? 3 : Math.min(18, 3 + Math.floor((t - 21.42) * 12));
  stack(W / 2, 1300, n, 90);
  if (t > 21.42) at(830, 1180, pop(21.42), () => stamp('CRORES', 0, 0, 44, P.green, .05));
  if (t > 22.34) {
    const k = eo((t - 22.34) / .8), top = 1300 - n * 28;
    rect(W / 2 + 150, top - 60 + 200 * (1 - k), 60, 400, P.pink); circle(W / 2 + 180, top - 70 + 200 * (1 - k), 50, P.pink);
    at(260, 760, pop(22.4), () => bubble(0, 0, 260, 100, 'MORE!', P.pink, 52, 1));
  }
  if (t > 23.74) at(W / 2, 640, pop(23.74), () => stamp('INSIDER TRADING', 0, 0, 50, P.pink, .03));
  // the bars come down
  if (t > 25.24) {
    const k = eo((t - 25.24) / .25), yb = 200 + 1120 * k;
    for (let x = 90; x < W; x += 150) rect(x, 200, 34, yb - 200, P.blue);
    rect(0, yb - 40, W, 40, P.blue);
    at(W / 2, 950, pop(25.6), () => stamp('2 YEARS IN PRISON', 0, 0, 52, P.red, -.03));
  }
}
// ---------- S4 · no ceiling: an endless staircase of comparison ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  const tt = twos(t), pan = 50 * eio((t - 27.0) / 3.5);
  g.save(); g.translate(-pan, 0);
  for (let i = 0; i < 7; i++) {
    const x = 150 + i * 175, h = 120 + i * 140, top = 1480 - h;
    rect(x - 80, top, 160, h, i === 0 ? P.pinkM : P.blueM);
    layer(() => person(x, top, .55, i === 0 ? P.pink : P.blue, { hair: P.violet, glasses: i % 3 === 1, bob: 2 * Math.sin(tt * 3 + i), armR: i > 0 ? .1 : 2.4, smile: i > 0 }));
  }
  g.restore();
  text('ALWAYS SOMEONE AHEAD', W / 2, 330, 56, P.blue, { w: 900, track: 2 });
  if (t > 26.9) at(W / 2, 480, pop(26.9), () => stamp('NO CEILING', 0, 0, 60, P.pink, -.04));
  for (let i = 0; i < 3; i++) if (t > 29.6 + i * .25) line([[700 + i * 60, 520], [740 + i * 60, 480], [780 + i * 60, 520]], 10, P.pink);
}
// ---------- S4b · Heller's line (hushed, held) ----------
function s4b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT);
  rrect(90, 420, 900, 840, 24, P.paper);
  text('“', 190, 640, 260, P.pinkM, { w: 900 });
  text('JOSEPH HELLER', W / 2, 560, 56, P.blue, { w: 900, track: 3 });
  text('on a billionaire, as told by Kurt Vonnegut', W / 2, 620, 32, P.blue, { w: 500 });
  if (t > 33.3) {
    const k = clamp((t - 33.3) / 2.2);
    const L = ['I’ve got something', 'he can never have:'];
    L.forEach((s, i) => { const n = Math.floor(clamp(k * 2 - i) * s.length); text(s.slice(0, n), W / 2, 780 + i * 80, 60, P.blue, { w: 700 }); });
  }
  if (t > 36.26) at(W / 2, 1100, eo((t - 36.26) / .25), () => { rrect(-260, -90, 520, 140, 20, P.yellow); text('ENOUGH.', 0, 18, 100, P.blue, { w: 900, track: 4 }); });
  else if (t > 30.97) at(W / 2, 1100, 1, () => text('_ _ _ _ _ _', 0, 18, 80, P.blueM, { w: 700 }));
}
// ---------- S5 · try today ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 990, 18, P.paper);
  for (let y = 520; y < 1400; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 950, P.pinkM);
  const write = (s, x, y, t0, sz = 50, c = P.blue) => { const n = Math.floor(clamp((t - t0) / .5) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, { w: 800, align: 'left' }); };
  write('MY ENOUGH =', 240, 620, 37.7);
  if (t > 38.6) line([[580, 630], [580 + 340 * eo((t - 38.6) / .7), 630]], 8, P.pink);
  write('NEVER RISK:', 240, 830, 39.52, 50, P.pink);
  [['FAMILY', 44.40], ['HEALTH', 45.21], ['RESPECT', 45.98]].forEach(([s, t0], i) => {
    const y = 960 + i * 140;
    rrect(250, y - 50, 64, 64, 8, P.blue); rrect(258, y - 42, 48, 48, 6, P.paper);
    if (t > t0) { line([[262, y - 20], [280, y], [318, y - 58]], 12, P.pink); write(s, 350, y, t0, 56); }
  });
}
// ---------- S6 · callback: the ENOUGH flag (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  const k = eio((t - 47.6) / 1.0);
  // three plates meet into one flag: Yellow solid + Pink and Blue tints overprinted, slightly off register (the payoff)
  const sp = 22 + 200 * (1 - k), F = [[W / 2 - 148, 480], [W / 2 + 330, 600], [W / 2 - 148, 720]];
  const fl = (dx, dy, c) => { g.save(); g.translate(dx, dy); poly(F, c); g.restore(); };
  rect(W / 2 - 160 - 12, 470, 24, 720, P.blue);
  fl(0, 0, P.yellow);
  over(() => fl(-sp, -sp * .4, P.pinkM));
  over(() => fl(sp * .7, sp * .6, P.blueT));
  text('ENOUGH', W / 2 + 40, 622, 64, P.blue, { w: 900, track: 3 });
  ellipse(W / 2 - 160, 1190, 120, 22, 0, P.blueM);
  text('ENOUGH ISN’T LESS', W / 2, 340, 64, P.violet, { w: 900, track: 2 });
  if (t > 49.6) {
    [['FIXED', W / 2 - 230, P.blue, 51.99], ['MOVING', W / 2 + 230, P.pink, 52.84]].forEach(([s, x, c, t0]) => at(x, 1330, pop(t0, .3), () => { rrect(-180, -60, 360, 120, 60, c); text(s, 0, 18, 52, P.paper, { w: 900, track: 2 }); }));
    if (t > 52.84) title('or', W / 2, 1348, 52, P.blue, P.pink, 4, { w: 900 });
  }
}

const SHOTS = [
  { t0: 0, t1: 8.8, draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > 6.4 && t < 8.6) ? 14 * eo((t - 6.4) / 1.2) : 0 },
  { t0: 8.8, t1: 14.0, draw: s2, sweep: t => [1e5, -200 + ((t - 8.8) / .7) * 1500, 1e5] },
  { t0: 14.0, t1: 17.9, draw: s2b },
  { t0: 17.9, t1: 26.75, draw: s3 },
  { t0: 26.75, t1: 30.9, draw: s4 },
  { t0: 30.9, t1: 36.8, draw: s4b, off: [[0, 0], [2, -2], [-3, 2]], drift: t => (t > 33.3 && t < 36.2) ? 16 * eo((t - 33.3) / 2.5) : 0 },
  { t0: 36.8, t1: 47.5, draw: s5 },
  { t0: 47.5, t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [3.99, 4.63, 6.31, 9.45, 12.14, 15.45, 19.97, 21.42, 23.74, 25.3, 26.9, 36.26, 48.6, 51.99, 52.84];
const EV = [
  { t: 0.0, type: 'plate' }, { t: 8.8, type: 'plate' }, { t: 9.45, type: 'roller' },
  ...[3.99, 6.31, 12.14, 19.97, 21.42, 22.4, 26.9, 51.99, 52.84].map(t => ({ t, type: 'pop' })),
  ...[2.1, 2.4, 2.7, 3.0, 3.3, 3.6].map(t => ({ t, type: 'tick' })),
  ...[33.5, 33.8, 34.1, 34.4, 34.7, 35.0, 35.3].map(t => ({ t, type: 'tick' })),
  { t: 4.63, type: 'fall' }, { t: 15.45, type: 'stamp' }, { t: 23.74, type: 'stamp' }, { t: 25.24, type: 'stamp' }, { t: 25.6, type: 'snap' },
  { t: 33.2, type: 'hush' }, { t: 36.26, type: 'stamp' }, { t: 36.9, type: 'stamp' },
  ...[44.4, 45.21, 45.98].map(t => ({ t, type: 'pop' })),
  { t: 47.6, type: 'meet' },
  ...[0, 8.8, 14.0, 17.9, 26.75, 30.9, 36.8, 47.5].map(t => ({ t, type: 'cut' })),
  { t: 54.0, type: 'end' },
];
window.FILM = { dur: DUR, ep: 3, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: 47.58, vo: VO };
})();
