// One Page · The Psychology of Money (Morgan Housel) · EP 14/20 — "You'll change: keep long plans flexible"
// Idea (book ch. 14 "You'll Change"): long-term plans are hard because the person who made them keeps changing.
// Psychologists call it the "end of history illusion" (Quoidbach, Gilbert & Wilson, Science 2013, 19,000+ adults):
// we admit we changed a lot in the past but expect to change little from now on.
// Book's examples: lots of little kids want to drive a tractor, then their dreams change; only 27% of US college
// graduates work in a job related to their major (NY Fed, cited in the book).
// Catch (book): compounding needs you to stick around for decades, yet you keep changing → avoid the extreme ends
// of planning (book: balance), and be willing to change your mind (sunk costs). Concept only, not advice.
// Hook (ours): childhood dream job — pilot? cricketer? and today? Action (ours): next to one big plan write
// "if my thinking changes in 5 years, does this still work?". Callback (ours): you'll change, let the plan change too.
// Full three-plate overprint only in the callback. No quote.
// Plates: Blue = careful / old world, Pink = you / risk, Yellow = the book's idea (rolls in at part 2).
// Voice: content/books/money-14/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 66.8;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'What was your dream job in school?'], [2.28, 'Pilot?'], [2.94, 'Cricketer?'], [3.67, 'And today?'],
  [4.77, 'Think:'], [5.32, 'the plan you’re making today,'], [7.21, 'will you still want it 20 years from now?'],
  [9.91, 'Morgan Housel’s book,'], [11.69, 'The Psychology of Money,'], [13.22, 'says:'], [13.99, 'you will change.'],
  [15.07, 'Psychologists call it:'], [17.03, 'the end of history illusion.'], [18.72, 'We believe we changed a lot before,'],
  [20.98, 'but won’t change from here on.'], [22.62, 'A study by Daniel Gilbert’s team,'], [24.1, 'on 19,000 people,'], [25.56, 'shows exactly this.'],
  [26.56, 'The book’s example:'], [27.77, 'lots of little kids want to drive a tractor.'], [30.41, 'Then they grow up,'],
  [32.74, 'and the dreams change.'], [33.78, 'In the US, only 27% of graduates have a job'], [35.82, 'linked to their degree.'],
  [37.13, 'The catch:'], [38.09, 'long-term compounding needs you to stay put.'], [40.89, 'But you yourself keep changing.'],
  [42.36, 'So Housel says:'], [44.78, 'avoid the extremes.'], [46.82, 'Don’t save it all, don’t blow it all.'], [47.95, 'A middle path survives change.'],
  [49.31, 'Try this today: next to one big plan, write:'], [52.48, 'if my thinking changes in 5 years,'], [54.7, 'will this plan still work?'],
  [56.45, 'And don’t be shy about changing old decisions.'],
  [58.65, 'You’ll change, so let the plan change too.'], [61.01, 'Tell me in the comments: your childhood dream job,'], [63.41, 'pilot or cricketer?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }

function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function pill(s, x, y, size, bg, fg, padX = 34) { const w = measure(s, size, 900, 1) + padX * 2; rrect(x - w / 2, y - size * 1.1, w, size * 2.2, size * 1.1, bg); text(s, x, y + size * .36, size, fg, { w: 900, track: 1 }); }
// generic paper plane
function plane(x, y, s, c) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-90, 20], [100, -40], [-30, 50]], c); poly([[-30, 50], [100, -40], [-10, 90]], P.blueM); g.restore(); }
// cricket bat + ball
function bat(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.5); rrect(-26, -120, 52, 170, 14, P.yelT); rect(-9, -190, 18, 76, P.blue); g.restore(); circle(x + 70 * s, y + 40 * s, 18 * s, P.pink); }
// a simple toy tractor (generic)
function tractor(x, y, s, c) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rect(-120, -90, 150, 80, c); rect(-40, -170, 90, 90, c); rect(-26, -156, 60, 56, P.paper); rect(30, -130, 12, 60, P.blue);
  circle(-90, 0, 52, P.blue); circle(-90, 0, 20, P.paper); circle(60, 14, 36, P.blue); circle(60, 14, 13, P.paper);
  g.restore();
}
function thought(x, y, w, h) { rrect(x - w / 2, y - h / 2, w, h, 50, P.paper); circle(x - w / 4, y + h / 2 + 30, 18, P.paper); circle(x - w / 4 - 30, y + h / 2 + 70, 11, P.paper); }

// ---------- S1 · hook: childhood dream job, and today? will today's plan survive 20 years? ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT);
  if (t < T(4.77)) {
    const grown = t > T(3.67);
    layer(() => person(W / 2, 1420, grown ? 1.25 : .85, grown ? P.pink : P.pinkM, { hair: P.blue, mouth: grown ? null : 'o', smile: !grown, bob: Math.sin(twos(t) * 5) * 3 }));
    if (!grown) {
      at(W / 2, 520, pop(T(0.1)), () => title('DREAM JOB?', 0, 0, 100, P.blue, P.pink, 7, { w: 900 }));
      if (t > T(2.28)) at(280, 820, pop(T(2.28)), () => { thought(0, 0, 340, 230); plane(0, -10, .9, P.blue); text('PILOT?', 0, 90, 40, P.blue, { w: 900, track: 2 }); });
      if (t > T(2.94)) at(800, 820, pop(T(2.94)), () => { thought(0, 0, 340, 230); bat(-30, -10, .6); text('CRICKETER?', 0, 90, 40, P.pink, { w: 900, track: 2 }); });
    } else {
      at(W / 2, 520, pop(T(3.7)), () => title('AND TODAY?', 0, 0, 110, P.blue, P.pink, 7, { w: 900 }));
      at(280, 780, 1, () => { pill('PILOT', 0, 0, 36, P.blueM, P.blue); });
      at(800, 780, 1, () => pill('CRICKETER', 0, 0, 36, P.blueM, P.blue));
      if (t > T(4.1)) { cross(280, 780, 1.6, P.pink); cross(800, 780, 1.6, P.pink); }
    }
    return;
  }
  // today's plan → 20 years later, same?
  at(310, 760, pop(T(5.32)), () => { g.rotate(-.04); rrect(-210, -230, 420, 460, 18, P.paper); text('MY PLAN', 0, -150, 46, P.blue, { w: 900, track: 3 }); for (let i = 0; i < 4; i++) rect(-150, -70 + i * 70, 300 - (i % 2) * 70, 14, P.blueM); text('TODAY', 0, 200, 34, P.pink, { w: 900, track: 4 }); });
  if (t > T(7.21)) {
    line([[540, 760], [620, 760]], 14, P.violet); poly([[616, 728], [660, 760], [616, 792]], P.violet);
    at(830, 760, pop(T(7.21)), () => { rrect(-160, -160, 320, 320, 30, P.blue); text('20', 0, 30, 140, P.paper, { w: 900 }); text('YEARS LATER', 0, 110, 30, P.paper, { w: 800, track: 2 }); });
    if (t > T(8.3)) at(W / 2, 1230, pop(T(8.3)), () => title('STILL THE SAME?', 0, 0, 92, P.blue, P.pink, 7, { w: 900 }));
    over(() => { const k = eo((t - T(8.6)) / .5); rect(W / 2 - 330 * k, 1290, 660 * k, 22, P.yellow); });
  }
}
// ---------- S2 · the idea (Yellow rolls in): you will change; end of history illusion; 19,000 people ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(15.07)) {
    const k = eo((t - T(9.91)) / .6);
    g.save(); g.translate(W / 2, 760 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 360, 40, P.blue, { w: 800, track: 4 });
    if (t > T(13.99)) at(W / 2, 1270, pop(T(13.99)), () => stamp('YOU WILL CHANGE', 0, 0, 70, P.blue, -.03));
    return;
  }
  if (t < T(22.62)) {
    text('PSYCHOLOGISTS CALL IT', W / 2, 340, 40, P.blue, { w: 800, track: 3 });
    if (t > T(17.03)) { at(W / 2, 470, pop(T(17.03)), () => title('END OF HISTORY', 0, 0, 92, P.blue, P.pink, 6, { w: 900 })); at(W / 2, 580, pop(T(17.3)), () => title('ILLUSION', 0, 0, 92, P.blue, P.pink, 6, { w: 900 })); }
    // timeline: past (long solid, pink) | NOW | future (short, dashed blue)
    const y = 960, nx = 600;
    if (t > T(18.72)) {
      const k1 = eo((t - T(18.72)) / .9);
      rect(120, y - 12, (nx - 120) * k1, 24, P.pink);
      text('PAST', 240, y - 50, 40, P.pink, { w: 900, track: 3 });
      at(330, y + 110, pop(T(19.4)), () => pill('CHANGED A LOT', 0, 0, 34, P.pink, P.paper));
    }
    circle(nx, y, 30, P.blue); text('NOW', nx, y - 56, 40, P.blue, { w: 900, track: 3 });
    if (t > T(20.98)) {
      const k2 = eo((t - T(20.98)) / .6);
      g.setLineDash([18, 14]); line([[nx + 40, y], [nx + 40 + 120 * k2, y]], 14, P.blue); g.setLineDash([]);
      text('FUTURE', 850, y - 50, 40, P.blue, { w: 900, track: 3 });
      at(820, y + 110, pop(T(21.3)), () => pill('“WON’T CHANGE”', 0, 0, 34, P.blueM, P.blue));
      if (t > T(21.8)) at(880, y + 2, pop(T(21.8)), () => text('?', 0, 30, 110, P.pink, { w: 900 }));
    }
    return;
  }
  // the study
  text('THE STUDY', W / 2, 360, 52, P.blue, { w: 900, track: 4 });
  at(W / 2, 560, pop(T(22.7)), () => pill('DANIEL GILBERT’S TEAM · 2013', 0, 0, 38, P.blue, P.paper));
  // a crowd of small dots-people
  const n = Math.floor(clamp((t - T(23.0)) / 1.8) * 60);
  for (let i = 0; i < n; i++) { const cx = 190 + (i % 12) * 64, cy = 760 + Math.floor(i / 12) * 80; circle(cx, cy - 20, 14, P.skin); rrect(cx - 16, cy - 4, 32, 36, 12, i % 3 ? P.blueM : P.pinkM); }
  if (t > T(24.1)) at(W / 2, 1230, pop(T(24.1)), () => { rrect(-330, -110, 660, 220, 30, P.pink); text('19,000', 0, 10, 110, P.paper, { w: 900 }); text('PEOPLE', 0, 80, 40, P.paper, { w: 800, track: 4 }); });
}
// ---------- S3 · book's example: the tractor kid grows up; only 27% work in their degree's field ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  if (t < T(33.78)) {
    rect(0, 1240, W, 240, P.yelT);
    text('THE BOOK’S EXAMPLE', W / 2, 340, 46, P.blue, { w: 900, track: 3 });
    const big = t > T(30.41);
    layer(() => person(big ? 760 : 700, 1300, big ? 1.2 : .7, P.pink, { hair: P.blue, smile: true, bob: Math.sin(twos(t) * 6) * 3 }));
    if (t > T(27.77)) at(300, 1180, pop(T(27.77)), () => tractor(0, 0, big ? .8 : 1.1, big ? P.blueM : P.yellow));
    if (!big && t > T(28.2)) at(700, 640, pop(T(28.2)), () => { thought(0, 0, 360, 200); text('TRACTOR!', 0, 16, 54, P.pink, { w: 900, track: 2 }); });
    if (big) {
      at(W / 2, 560, pop(T(30.5)), () => title('THEN THEY GROW UP', 0, 0, 72, P.blue, P.pink, 5, { w: 900 }));
      if (t > T(32.74)) at(760, 760, pop(T(32.74)), () => { thought(0, 0, 400, 180); text('NEW DREAMS', 0, 16, 50, P.blue, { w: 900, track: 2 }); });
    }
    return;
  }
  // 27 of 100 graduates
  text('US GRADUATES', W / 2, 340, 52, P.blue, { w: 900, track: 4 });
  text('JOB LINKED TO THEIR DEGREE', W / 2, 410, 36, P.blue, { w: 800, track: 2 });
  const n = Math.floor(clamp((t - T(33.9)) / 1.6) * 100);
  for (let i = 0; i < n; i++) { const cx = 210 + (i % 10) * 74, cy = 520 + Math.floor(i / 10) * 70; rrect(cx - 24, cy - 24, 48, 48, 12, i < 27 ? P.pink : P.blueM); }
  if (t > T(35.82)) at(W / 2, 1320, pop(T(35.82)), () => { rrect(-220, -100, 440, 200, 28, P.yellow); text('ONLY 27%', 0, 26, 78, P.pink, { w: 900 }); });
}
// ---------- S4 · the catch: compounding needs you to stay, you keep changing → avoid extremes ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(42.36)) {
    text('THE CATCH', W / 2, 330, 64, P.pink, { w: 900, track: 4 });
    if (t > T(38.09)) {
      // compounding curve needs a long time line
      const k = eo((t - T(38.1)) / 1.4), pts = [];
      for (let i = 0; i <= 40 * k; i++) { const x = i / 40; pts.push([160 + x * 760, 1000 - 420 * (Math.pow(2.6, x * 3) - 1) / (Math.pow(2.6, 3) - 1)]); }
      rect(150, 1000, 780, 8, P.blue);
      if (pts.length > 1) line(pts, 12, P.blue);
      text('COMPOUNDING', 330, 560, 44, P.blue, { w: 900, track: 2 });
      at(W / 2, 1090, pop(T(39.0)), () => pill('NEEDS: YOU STAY PUT', 0, 0, 40, P.blue, P.paper));
    }
    if (t > T(40.89)) {
      at(W / 2, 1300, pop(T(40.89)), () => { rrect(-420, -90, 840, 180, 30, P.pink); text('BUT YOU KEEP CHANGING', 0, 18, 52, P.paper, { w: 900, track: 1 }); });
    }
    return;
  }
  // a scale: SAVE IT ALL ✗ | middle ✓ | BLOW IT ALL ✗
  text('HOUSEL: AVOID THE EXTREMES', W / 2, 340, 48, P.blue, { w: 900, track: 2 });
  const tilt = t < T(47.95) ? Math.sin(twos(t) * 4) * .07 : .0;
  g.save(); g.translate(W / 2, 820); g.rotate(tilt);
  rect(-420, -10, 840, 20, P.blue);
  if (t > T(44.9)) {
    at(-320, -10, pop(T(44.9)), () => { rrect(-110, -150, 220, 140, 20, P.blueM); for (let i = 0; i < 4; i++) coin(-60 + i * 40, -110 + (i % 2) * 30, 28); });
    at(320, -10, pop(T(45.4)), () => { rrect(-110, -150, 220, 140, 20, P.pinkM); note(-40, -95, 120, 60, -.2, P.pinkM); note(30, -70, 120, 60, .25, P.pink); });
  }
  g.restore();
  poly([[W / 2 - 60, 960], [W / 2 + 60, 960], [W / 2, 830]], P.blue);
  if (t > T(46.82)) { at(220, 1060, pop(T(46.82)), () => { text('SAVE IT ALL', 0, 0, 38, P.blue, { w: 900, track: 2 }); cross(0, 70, 1.2, P.pink); }); }
  if (t > T(47.3)) { at(860, 1060, pop(T(47.3)), () => { text('BLOW IT ALL', 0, 0, 38, P.pink, { w: 900, track: 2 }); cross(0, 70, 1.2, P.pink); }); }
  if (t > T(47.95)) at(W / 2, 1310, pop(T(47.95)), () => { rrect(-400, -100, 800, 200, 30, P.yellow); text('MIDDLE PATH', 0, -6, 64, P.blue, { w: 900, track: 2 }); text('SURVIVES CHANGE', 0, 62, 40, P.pink, { w: 900, track: 3 }); });
}
// ---------- S5 · try today: the "if I change" line next to one big plan ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(120, 430, 840, 700, 18, P.paper);
  for (let y = 560; y < 1100; y += 80) rect(150, y, 780, 4, P.blueT);
  text('MY BIG PLAN', 180, 520, 48, P.blue, { w: 900, track: 3, align: 'left' });
  if (t > T(50.4)) text('→', 180, 640, 52, P.pink, { w: 900, align: 'left' });
  const typeOn = (s, x, y, t0, sz, c, d) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, { w: 800, align: 'left' }); };
  typeOn('IF MY THINKING', 250, 640, T(52.48), 50, P.pink, .8);
  typeOn('CHANGES IN 5 YEARS,', 250, 720, T(53.2), 50, P.pink, .9);
  typeOn('STILL WORKS?', 250, 820, T(54.7), 56, P.blue, .7);
  if (t > T(55.6)) { at(830, 960, pop(T(55.6)), () => { rrect(-90, -60, 180, 120, 20, P.yellow); text('Y / N', 0, 18, 44, P.blue, { w: 900 }); }); }
  if (t > T(56.45)) at(W / 2, 1300, pop(T(56.45)), () => stamp('OK TO CHANGE YOUR MIND', 0, 0, 52, P.violet, -.03));
}
// ---------- S6 · callback: YOU'LL CHANGE / LET THE PLAN CHANGE (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  at(W / 2, 450, pop(T(58.7)), () => title('YOU’LL CHANGE', 0, 0, 96, P.blue, P.pink, 7, { w: 900 }));
  const k = eio((t - T(59.6)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(59.6)) {
    over(() => text('LET THE PLAN', W / 2, 760, 110, P.pink, { w: 900, track: 2 }));
    over(() => text('CHANGE TOO', W / 2, 890, 110, P.pink, { w: 900, track: 2 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('LET THE PLAN', W / 2, 760, 110, P.blueM, { w: 900, track: 2 }); text('CHANGE TOO', W / 2, 890, 110, P.blueM, { w: 900, track: 2 }); g.restore(); });
    over(() => rect(140, 925, 800, 30, P.yellow));
  }
  if (t > T(61.01)) text('CHILDHOOD DREAM JOB?', W / 2, 1100, 44, P.blue, { w: 900, track: 2 });
  [['PILOT', W / 2 - 230, P.blue, T(63.41)], ['CRICKETER', W / 2 + 220, P.pink, T(63.9)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1300, pop(t0, .3), () => pill(s, 0, 0, 40, c, P.paper)); });
  if (t > T(63.9)) title('or', W / 2 - 14, 1314, 44, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(9.91), draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > T(8.3) && t < T(9.5)) ? 14 * eo((t - T(8.3)) / 1.2) : 0 },
  { t0: T(9.91), t1: T(26.56), draw: s2, sweep: t => [1e5, -200 + ((t - T(9.91)) / .7) * 1500, 1e5] },
  { t0: T(26.56), t1: T(37.13), draw: s3 },
  { t0: T(37.13), t1: T(49.31), draw: s4 },
  { t0: T(49.31), t1: T(58.65), draw: s5, sweep: t => [1e5, -200 + ((t - T(49.31)) / .7) * 1500, 1e5] },
  { t0: T(58.65), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(3.7), T(8.3), T(13.99), T(17.03), T(24.1), T(30.5), T(35.82), T(40.89), T(47.95), T(56.45), T(59.6), T(63.9)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(9.91), type: 'plate' }, { t: T(10.2), type: 'roller' }, { t: T(49.31), type: 'roller' },
  ...[0.1, 2.28, 2.94, 5.32, 7.21, 17.3, 19.4, 21.3, 22.7, 27.77, 28.2, 32.74, 39.0, 44.9, 45.4, 46.82, 47.3, 55.6, 58.7, 63.41].map(v => ({ t: T(v), type: 'pop' })),
  ...[23.0, 23.6, 24.2, 33.9, 34.4, 34.9, 52.5, 53.2, 54.7].map(v => ({ t: T(v), type: 'tick' })),
  ...[3.7, 8.3, 13.99, 17.03, 24.1, 30.5, 35.82, 40.89, 47.95, 56.45, 63.9].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(59.6), type: 'meet' },
  ...[0, 4.77, 9.91, 15.07, 22.62, 26.56, 33.78, 37.13, 42.36, 49.31, 58.65].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 65.9, type: 'end' },
];
window.FILM = { dur: DUR, ep: 14, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(58.65), vo: VO };
})();
