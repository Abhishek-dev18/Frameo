// One Page · The Psychology of Money (Morgan Housel) · EP 04/20 — "Compounding's real hero: time"
// Idea: (book ch. 4 "Confounding Compounding") Buffett's skill is investing, his secret is time. When the book was written,
// $81.5B of his $84.5B net worth came after his 65th birthday; he began seriously at 10 and kept going past 90. The book's
// estimate: start at 30, stop at 60 → about $11.9 million. Our own doubling toy (1,2,4,8,16: the last decade adds more than
// the first three). Action: for any good habit, ask "how long can I stick with it?" instead of "what's the most I can get?".
// Plates: Blue = the careful world / years, Pink = you + "how much more", Yellow = the book's idea (time). Yellow rolls in at
// part 2; full three-plate overprint only in the callback (TIME as the hero).
// Voice: content/books/money-04/voice.wav starts at VO; cue times = tighten.py phrase starts + VO.
(function () {
const VO = 0.5;
const DUR = 68.4;
const SUBS = [
  [0.56, 'Warren Buffett —'], [1.63, 'one of the world’s most famous investors.'], [4.19, 'But think:'], [4.94, 'when was most of his wealth made?'], [7.22, 'When he was young,'], [8.08, 'or after age 65?'],
  [9.65, 'Morgan Housel’s book,'], [11.19, 'The Psychology of Money, says:'], [12.71, 'when the book was written,'], [14.34, 'of his $84.5 billion,'], [16.93, '$81.5 billion'], [18.92, 'came after 65.'],
  [20.16, 'Housel puts it like this:'], [21.07, '“His skill is investing,'], [22.61, 'but his secret is time.”'],
  [24.10, 'Try a small game.'], [25.73, 'Take an amount'], [26.83, 'that doubles every 10 years.'], [29.15, '1'], [29.88, '2'], [30.60, '4'], [31.35, '8'], [31.98, '16'],
  [32.62, 'Over 40 years,'], [33.89, 'the last 10 years added'], [35.67, 'more than the first 30 combined.'],
  [37.24, 'The catch:'], [38.28, 'compounding feels boring at the start.'], [40.83, 'Buffett started at 10'], [42.99, 'and kept going past 90.'],
  [44.98, 'The book’s estimate:'], [46.33, 'start at 30,'], [47.71, 'stop at 60,'], [48.90, 'and his wealth would be only about $12 million.'],
  [51.61, 'Try this today.'], [52.72, 'For any good habit, change the question.'], [54.83, 'Not “what’s the most I can get?”'], [56.83, 'But:'], [57.56, '“how long can I stick with it?”'],
  [59.55, 'Compounding’s real hero'], [61.68, 'isn’t the return —'], [62.34, 'it’s time.'], [63.37, 'Tell me in the comments:'], [64.87, 'what’s harder for you —'], [66.08, 'starting early, or staying put?'],
];
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
// an age ruler: ticks every 10 years from 0..100 between x0..x1 at y
function ruler(x0, x1, y, c = P.blue, from = 0, to = 100) {
  rect(x0, y - 4, x1 - x0, 8, c);
  for (let a = from; a <= to; a += 10) { const x = x0 + (x1 - x0) * (a - from) / (to - from); rect(x - 3, y - 22, 6, 44, c); text(String(a), x, y + 64, 34, c, { w: 700 }); }
}
const ax = (a, x0 = 90, x1 = 990) => x0 + (x1 - x0) * a / 100;
function hourglass(x, y, s, k) {   // k = sand fallen 0..1
  g.save(); g.translate(x, y); g.scale(s, s);
  rect(-110, -190, 220, 22, P.blue); rect(-110, 168, 220, 22, P.blue);
  poly([[-90, -168], [90, -168], [10, -8], [-10, -8]], P.blueT); poly([[-10, 8], [10, 8], [90, 168], [-90, 168]], P.blueT);
  const top = 1 - k; if (top > .02) poly([[-80 * top, -8 - 150 * top], [80 * top, -8 - 150 * top], [8, -12], [-8, -12]], P.yellow);
  poly([[-90, 168], [90, 168], [90 * (1 - k * .5), 168 - 130 * k], [-90 * (1 - k * .5), 168 - 130 * k]], P.yellow);
  if (k > 0 && k < 1) rect(-4, -10, 8, 176, P.yellow);
  g.restore();
}

// ---------- S1 · hook: young or after 65? (Blue + Pink only) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT); rect(0, 1180, W, 320, P.blueT);
  const tt = twos(t);
  text('THE FAMOUS INVESTOR', W / 2, 330, 50, P.blue, { w: 900, track: 3 });
  // a generic elder investor (not a likeness): Blue suit, glasses, reading a paper
  layer(() => person(W / 2, 1000, 1.05, P.blue, { hair: P.pinkM, glasses: true, bob: 2 * Math.sin(tt * 3), armR: 2.2, smile: t > 0.56 && t < 4.19 }));
  if (t > 1.63 && t < 4.94) at(W / 2 + 250, 560, pop(1.63), () => stamp('LEGEND', 0, 0, 48, P.pink, .06));
  // the age ruler with "when?" marker
  ruler(90, 990, 1290, P.blue);
  if (t > 4.94) { const k = eo((t - 4.94) / .4); at(W / 2, 500, k, () => title('WHEN?', 0, 0, 150, P.blue, P.pink, 9, { w: 900 })); }
  if (t > 7.22) { rect(ax(15), 1200, ax(35) - ax(15), 40, P.pinkM); at(ax(25), 1140, pop(7.22), () => stamp('YOUNG?', 0, 0, 44, P.pink, -.04)); }
  if (t > 8.08) { rect(ax(65), 1200, ax(95) - ax(65), 40, P.blueM); at(ax(80), 1140, pop(8.08), () => stamp('AFTER 65?', 0, 0, 44, P.blue, .04)); }
}
// ---------- S2 · the idea: Yellow arrives with the book ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - 9.65) / .6);
  g.save(); g.translate(W / 2, 780 + (1 - k) * 80);   // a generic closed book block (not the real cover)
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  text('CHAPTER IDEA: COMPOUNDING', W / 2, 1300, 42, P.blue, { w: 800, track: 2 });
}
// ---------- S2b · the bar: almost all of it came after 65 ----------
function s2b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1330, W, 170, P.blueT);
  text('NET WORTH, AS THE BOOK WAS WRITTEN', W / 2, 320, 38, P.blue, { w: 800, track: 2 });
  const H0 = 740, base = 1330, x = W / 2 - 150, w = 300;
  const kb = eo((t - 14.34) / .9);
  if (t > 14.34) {
    rect(x, base - H0 * kb, w, H0 * kb, P.blueM);
    at(W / 2, 400 + 30, pop(14.34), () => title('$84.5B', 0, 60, 96, P.blue, P.pink, 6, { w: 900 }));
  }
  if (t > 16.93) {   // the yellow portion rolls up: $81.5B of $84.5B
    const ky = eo((t - 16.93) / 1.4), hy = H0 * (81.5 / 84.5) * ky, hb = H0 * (3 / 84.5);
    rect(x, base - hb - hy, w, hy, P.yellow);
    rect(x + w + 30, base - hb - hy, 10, hy, P.pink);
    if (t > 18.92) at(x + w + 190, base - hb - H0 * .45, pop(18.92), () => stamp('AFTER 65', 0, 0, 40, P.pink, -.05));
    if (t > 17.2) at(x + w + 190, base - hb - H0 * .45 - 110, pop(17.2), () => text('$81.5B', 0, 0, 60, P.blue, { w: 900 }));
    at(x - 150, base - 20, pop(16.93), () => text('$3B', 0, 0, 44, P.blue, { w: 800 }));
    if (t > 17.5) text('BEFORE 65 →', x - 150, base - 70, 26, P.blue, { w: 700 });
  }
}
// ---------- S2c · the one quote (held, hushed) ----------
function s2c(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  rrect(90, 400, 900, 900, 24, P.paper);
  text('“', 190, 620, 260, P.pinkM, { w: 900 });
  text('MORGAN HOUSEL', W / 2, 540, 52, P.blue, { w: 900, track: 3 });
  text('on Buffett, in the book', W / 2, 600, 32, P.blue, { w: 500 });
  const L = [['His skill is', 21.07], ['investing,', 21.6], ['but his secret', 22.61], ['is', 23.2]];
  L.forEach(([s, t0], i) => { const n = Math.floor(clamp((t - t0) / .45) * s.length); if (n > 0) text(s.slice(0, n), W / 2, 760 + i * 82, 64, P.blue, { w: 700 }); });
  if (t > 23.35) at(W / 2, 1160, eo((t - 23.35) / .25), () => { rrect(-210, -90, 420, 140, 20, P.yellow); text('TIME.', 0, 22, 104, P.pink, { w: 900, track: 4 }); });
  else if (t > 20.2) hourglass(W / 2, 1150, .55, clamp((t - 20.2) / 3));
}
// ---------- S3 · the doubling game ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1330, W, 170, P.blueT);
  stamp('A SMALL GAME', W / 2, 320, 46, P.pink, -.03);
  if (t > 26.83) text('×2 EVERY 10 YEARS', W / 2, 440, 54, P.blue, { w: 900, track: 2 });
  const vals = [1, 2, 4, 8, 16], ts = [29.15, 29.88, 30.60, 31.35, 31.98], base = 1320, u = 46;
  vals.forEach((v, i) => {
    const x = 150 + i * 195, k = t > ts[i] ? eo((t - ts[i]) / .35) : 0;
    text(i * 10 + ' YRS', x, base + 70, 30, P.blue, { w: 700 });
    if (k <= 0) return;
    const h = v * u * k;
    rect(x - 65, base - h, 130, h, i === 4 && t > 33.89 ? P.yellow : P.blueM);
    at(x, base - h - 30, pop(ts[i]), () => text(String(v), 0, 0, 64, P.blue, { w: 900 }));
  });
  if (t > 32.62) at(W / 2 - 220, 640, pop(32.62), () => stamp('40 YEARS', 0, 0, 42, P.blue, -.03));
  if (t > 33.89) {   // last decade = +8 (pink bracket), first three decades = +7
    const x = 150 + 4 * 195, k = eo((t - 33.89) / .5);
    over(() => rect(x - 65, base - 16 * u, 130, 8 * u * k, P.pinkM));
    at(x - 170, 640, pop(33.89), () => stamp('+8', 0, 0, 60, P.pink, .05));
  }
  if (t > 35.67) {
    at(500, 1010, pop(35.67), () => stamp('FIRST 30 YRS: +7', 0, 0, 40, P.blue, -.03));
  }
}
// ---------- S4 · the catch: boring at the start ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  text('THE CATCH', W / 2, 330, 56, P.pink, { w: 900, track: 4 });
  // axes + an exponential curve drawn slowly: flat for a long time
  const x0 = 140, y0 = 1300, wA = 800, hA = 760;
  rect(x0, y0, wA, 8, P.blue); rect(x0 - 8, y0 - hA, 8, hA + 8, P.blue);
  text('YEARS →', x0 + wA - 80, y0 + 60, 32, P.blue, { w: 700 });
  const k = clamp((t - 37.4) / 3.2), pts = [];
  for (let i = 0; i <= 60 * k; i++) { const u = i / 60; pts.push([x0 + wA * u, y0 - hA * (Math.pow(2, u * 6) - 1) / 63]); }
  if (pts.length > 1) line(pts, 14, P.pink);
  if (t > 38.28) at(x0 + 260, y0 - 140, pop(38.28), () => stamp('ZZZ… BORING', 0, 0, 40, P.blue, -.04));
}
// ---------- S4b · the age ruler: 10 → 90+, versus 30 → 60 ----------
function s4b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.yelT);
  const tt = twos(t);
  text('YEARS OF COMPOUNDING', W / 2, 320, 48, P.blue, { w: 900, track: 2 });
  ruler(90, 990, 1300, P.blue);
  // Buffett's real run: 10 → past 90 (Yellow = time)
  const kr = clamp((t - 40.83) / 2.4), a1 = 10 + 82 * eio(kr);
  rect(ax(10), 1060, ax(a1) - ax(10), 70, P.yellow);
  text('10 → 90+', W / 2, 1040 - 10, 44, P.blue, { w: 900 });
  layer(() => person(ax(a1), 1060, .5, P.blue, { hair: P.pinkM, glasses: t > 42.99, bob: t < 43.2 ? -8 * Math.abs(Math.sin(tt * 8)) : 0, arm: t < 43.2 ? .8 * Math.sin(tt * 8) : 0, smile: true }));
  if (t > 44.98) {
    at(W / 2, 500, pop(44.98), () => stamp('THE BOOK’S ESTIMATE', 0, 0, 40, P.pink, -.02));
    const ks = clamp((t - 46.33) / 1.6), a2 = 30 + 30 * eio(ks);
    if (t > 46.33) rect(ax(30), 1170, ax(a2) - ax(30), 50, P.pink);
    if (t > 47.71) text('30 → 60', ax(60) + 150, 1212, 44, P.pink, { w: 900 });
  }
  if (t > 48.9) {   // the result: a tiny coin vs the real heap
    const k = eo((t - 48.9) / .5);
    at(300, 700, k, () => { coin(0, 0, 40); text('≈ $12M', 0, 110, 56, P.pink, { w: 900 }); });
    at(680, 680, k, () => { for (let i = 0; i < 9; i++) coin(((i % 3) - 1) * 90, (Math.floor(i / 3) - 1) * 90, 44); text('$84.5B', 0, 230, 56, P.blue, { w: 900 }); });
    if (t > 49.6) text('vs', 470, 720, 60, P.violet, { w: 900 });
  }
}
// ---------- S5 · try today: change the question ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 990, 18, P.paper);
  for (let y = 520; y < 1400; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 950, P.pinkM);
  const write = (s, x, y, t0, sz = 50, c = P.blue, d = .6) => { const n = Math.floor(clamp((t - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, { w: 800, align: 'left' }); };
  write('ANY GOOD HABIT:', 240, 600, 52.72);
  write('MOST I CAN GET?', 240, 800, 54.83, 58, P.pink);
  if (t > 55.9) line([[230, 782], [230 + 540 * eo((t - 55.9) / .35), 782]], 12, P.blue);
  write('HOW LONG CAN', 240, 1010, 57.56, 66, P.blue, .5);
  write('I STICK WITH IT?', 240, 1100, 57.9, 66, P.blue, .6);
  if (t > 58.6) at(860, 1230, pop(58.6), () => { rrect(-60, -60, 120, 120, 14, P.blue); line([[-30, 0], [-6, 26], [36, -30]], 16, P.yellow); });
}
// ---------- S6 · callback: TIME is the hero (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  text('COMPOUNDING’S REAL HERO', W / 2, 330, 54, P.violet, { w: 900, track: 2 });
  if (t > 61.68) { at(W / 2, 470, pop(61.68), () => { text('RETURN', 0, 0, 64, P.blue, { w: 800, track: 3 }); line([[-150, -20], [150, -20]], 10, P.pink); }); }
  const k = eio((t - 62.34) / 1.0);
  if (t > 62.0) {   // three plates meet into one hourglass + TIME: Yellow solid, Pink + Blue tints overprinted, off register
    const sp = 20 + 200 * (1 - k);
    hourglass(W / 2, 740, 1.0, clamp((t - 62.34) / 5));
    over(() => { g.save(); g.translate(-sp, -sp * .4); text('TIME', W / 2, 1110, 170, P.pinkM, { w: 900, track: 6 }); g.restore(); });
    over(() => { g.save(); g.translate(sp * .7, sp * .6); text('TIME', W / 2, 1110, 170, P.blueT, { w: 900, track: 6 }); g.restore(); });
    over(() => text('TIME', W / 2, 1110, 170, P.yellow, { w: 900, track: 6 }));
  }
  if (t > 64.87) {
    [['START EARLY', W / 2 - 235, P.blue, 66.08], ['STAY PUT', W / 2 + 255, P.pink, 66.9]].forEach(([s, x, c, t0]) => at(x, 1330, pop(t0, .3), () => { rrect(-205, -60, 410, 120, 60, c); text(s, 0, 18, 46, P.paper, { w: 900, track: 2 }); }));
    if (t > 66.9) title('or', W / 2 + 10, 1348, 48, P.blue, P.pink, 4, { w: 900 });
  }
}

const SHOTS = [
  { t0: 0, t1: 9.4, draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > 5.0 && t < 7.2) ? 14 * eo((t - 5.0) / 1.2) : 0 },
  { t0: 9.4, t1: 14.1, draw: s2, sweep: t => [1e5, -200 + ((t - 9.4) / .7) * 1500, 1e5] },
  { t0: 14.1, t1: 20.0, draw: s2b },
  { t0: 20.0, t1: 23.95, draw: s2c, off: [[0, 0], [2, -2], [-3, 2]], drift: t => (t > 21 && t < 23.3) ? 16 * eo((t - 21) / 2.2) : 0 },
  { t0: 23.95, t1: 37.1, draw: s3 },
  { t0: 37.1, t1: 40.7, draw: s4 },
  { t0: 40.7, t1: 51.45, draw: s4b },
  { t0: 51.45, t1: 59.4, draw: s5 },
  { t0: 59.4, t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [1.63, 4.94, 7.22, 8.08, 10.2, 14.34, 16.93, 18.92, 23.35, 29.15, 29.88, 30.6, 31.35, 31.98, 33.89, 35.67, 38.28, 44.98, 48.9, 58.6, 62.6, 66.08, 66.9];
const EV = [
  { t: 0.0, type: 'plate' }, { t: 9.4, type: 'plate' }, { t: 10.0, type: 'roller' },
  ...[1.63, 7.22, 8.08, 14.34, 17.2, 18.92, 32.62, 44.98, 66.08, 66.9].map(t => ({ t, type: 'pop' })),
  ...[29.15, 29.88, 30.6, 31.35, 31.98].map(t => ({ t, type: 'pop' })),
  ...[21.1, 21.4, 21.7, 22.0, 22.6, 22.9, 23.2].map(t => ({ t, type: 'tick' })),
  ...[41.0, 41.4, 41.8, 42.2, 42.6, 43.0].map(t => ({ t, type: 'tick' })),
  { t: 4.94, type: 'stamp' }, { t: 16.93, type: 'roller' }, { t: 20.2, type: 'hush' }, { t: 23.35, type: 'stamp' },
  { t: 33.89, type: 'stamp' }, { t: 35.67, type: 'stamp' }, { t: 38.28, type: 'fall' }, { t: 48.9, type: 'snap' }, { t: 55.9, type: 'roller' }, { t: 58.6, type: 'stamp' },
  { t: 62.34, type: 'meet' },
  ...[0, 9.4, 14.1, 20.0, 23.95, 37.1, 40.7, 51.45, 59.4].map(t => ({ t, type: 'cut' })),
  { t: 66.4, type: 'end' },
];
window.FILM = { dur: DUR, ep: 4, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: 59.55, vo: VO };
})();
