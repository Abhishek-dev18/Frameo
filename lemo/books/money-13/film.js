// One Page · The Psychology of Money (Morgan Housel) · EP 13/20 — "Room for error: leave a gap in every plan"
// Idea (book ch. 13 "Room for Error"): plans meet a world that doesn't follow them; room for error is the gap between
// what could happen and what you need to happen to be OK. The book brings in Benjamin Graham's "margin of safety"
// (estimate 100 → act as if 70). Book's survival maths: 95% safe each year → only ~36% over 20 years (0.95^20 ≈ 0.358).
// Hook (ours): Google Maps says 30 min, you leave exactly 30 min before, one jam → 15 min late. Plan wrong, or no room?
// Example (ours): the wedding halwai — order for 200 guests, cooks for 250, because running short is what people remember.
// Catch (ours): the gap feels boring (money sitting, low return) but it's what keeps you in the game.
// Action (ours): plan the month with a bit more spending and a bit less income; check for a single point of failure.
// Callback (ours): a perfect plan isn't needed, room in the plan is. Full three-plate overprint only there. No quote.
// Plates: Blue = careful / old world, Pink = you / risk, Yellow = the book's idea (rolls in at part 2).
// Voice: content/books/money-13/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 64.2;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'Google Maps says: office, 30 minutes.'], [3.0, 'You left exactly 30 minutes before.'], [4.74, 'One traffic jam,'],
  [5.6, 'and 15 minutes late.'], [6.86, 'Was the plan wrong?'], [7.81, 'Or did it just have no room?'],
  [9.14, 'Morgan Housel’s book, The Psychology of Money,'], [12.21, 'calls it: room for error.'],
  [14.38, 'The gap between what could happen'], [16.94, 'and what you need.'],
  [18.83, 'The book brings in Benjamin Graham’s idea:'], [20.8, 'margin of safety.'], [22.02, 'Your estimate is 100?'], [23.24, 'Then make the plan at 70.'],
  [24.79, 'Look at the wedding halwai.'], [26.17, 'The order is for 200 guests, but he cooks for 250.'], [28.77, 'Because if food runs short, everyone remembers that day.'],
  [31.57, 'The catch:'], [32.53, 'the gap feels boring.'], [33.85, 'Money just sitting,'], [34.73, 'low return.'],
  [35.6, 'But that gap keeps you in the game.'], [37.84, 'The book’s maths:'], [38.87, '95% safe every year,'],
  [40.91, 'and your chance of surviving 20 years'], [43.09, 'is only 36%.'],
  [44.51, 'Try this today:'], [45.63, 'make your monthly plan'], [47.58, 'assuming a bit more spending,'], [49.19, 'a bit less income.'],
  [49.86, 'And check:'], [50.88, 'does everything rest on one salary, one bet?'], [52.88, 'That’s your weak point.'],
  [54.21, 'A perfect plan isn’t necessary.'], [56.1, 'Room in the plan is.'], [57.32, 'Tell me in the comments:'],
  [58.29, 'do you leave at the exact time,'], [59.25, 'or 15 minutes early?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };

function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function pill(s, x, y, size, bg, fg, padX = 34) { const w = measure(s, size, 900, 1) + padX * 2; rrect(x - w / 2, y - size * 1.1, w, size * 2.2, size * 1.1, bg); text(s, x, y + size * .36, size, fg, { w: 900, track: 1 }); }
// a generic phone with a map pin route (no real app UI)
function phone(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rrect(-170, -320, 340, 640, 40, P.blue); rrect(-150, -280, 300, 540, 16, P.paper);
  g.setLineDash([16, 12]); line([[-90, 200], [-60, 60], [40, 20], [70, -120], [80, -190]], 9, P.pinkM); g.setLineDash([]);
  circle(-90, 200, 16, P.blue);
  g.beginPath(); g.arc(80, -220, 34, Math.PI * .8, Math.PI * 2.2); g.lineTo(80, -170); g.closePath(); fill(P.pink); circle(80, -220, 13, P.paper);
  g.restore();
}
function clock(x, y, r, hA, mA, c = P.blue) {
  circle(x, y, r + 14, c); circle(x, y, r, P.paper);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; rect(x + Math.cos(a) * r * .82 - 4, y + Math.sin(a) * r * .82 - 4, 8, 8, c); }
  line([[x, y], [x + Math.cos(hA) * r * .5, y + Math.sin(hA) * r * .5]], 14, c);
  line([[x, y], [x + Math.cos(mA) * r * .78, y + Math.sin(mA) * r * .78]], 9, P.pink);
  circle(x, y, 12, c);
}
function car(x, y, s, c) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rrect(-110, -50, 220, 70, 20, c); poly([[-70, -50], [-45, -95], [50, -95], [75, -50]], c);
  rect(-45, -86, 40, 32, P.paper); rect(8, -86, 40, 32, P.paper);
  circle(-60, 22, 24, P.blue); circle(60, 22, 24, P.blue); circle(-60, 22, 9, P.paper); circle(60, 22, 9, P.paper);
  g.restore();
}
// a big kadhai on a stove
function kadhai(x, y, s, fillC) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 5; i++) poly([[-150 + i * 75, 150], [-122 + i * 75, 70 - (i % 2) * 30], [-94 + i * 75, 150]], i % 2 ? P.red : P.yellow);
  rect(-200, 150, 400, 40, P.blue);
  g.beginPath(); g.ellipse(0, 0, 260, 120, 0, 0, Math.PI); g.closePath(); fill(P.blue);
  ellipse(0, 0, 260, 44, 0, fillC);
  ring(-290, 10, 34, 14, P.blue); ring(290, 10, 34, 14, P.blue);
  g.restore();
}
function steam(x, y, t) { for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j < 8; j++) pts.push([x - 80 + i * 80 + 16 * Math.sin(j * .9 + twos(t) * 4 + i), y - j * 26]); line(pts, 8, P.blueM); } }

// ---------- S1 · hook: Maps says 30 min, one jam → 15 min late ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  if (t < T(4.74)) {
    at(330, 760, pop(T(0.1)), () => phone(0, 0, 1.15));
    if (t > T(0.9)) at(760, 520, pop(T(0.9)), () => { rrect(-210, -110, 420, 220, 24, P.paper); text('OFFICE', 0, -26, 46, P.blue, { w: 900, track: 4 }); text('30 MIN', 0, 66, 82, P.pink, { w: 900, track: 2 }); });
    if (t > T(3.0)) {
      at(760, 1000, pop(T(3.0)), () => clock(0, 0, 150, -Math.PI / 2 + 0.5, -Math.PI / 2 + Math.PI));
      at(760, 1260, pop(T(3.4)), () => pill('LEFT: EXACTLY 30 MIN', 0, 0, 36, P.blue, P.paper));
    }
    return;
  }
  if (t < T(6.86)) {
    // traffic jam
    rect(0, 900, W, 420, P.blueM);
    for (let i = 0; i < 4; i++) rect(60 + i * 270, 1100, 140, 14, P.paper);
    const jig = Math.sin(twos(t) * 9) * 3;
    [[170, 1010, P.pinkM], [440, 1030, P.violet], [710, 1010, P.blue], [970, 1030, P.pinkM]].forEach(([x, y, c], i) => layer(() => car(x, y + (i % 2 ? jig : -jig), 1.05, c)));
    at(W / 2, 520, pop(T(4.8)), () => title('ONE JAM', 0, 0, 110, P.blue, P.pink, 7, { w: 900 }));
    if (t > T(5.6)) at(W / 2, 1300, pop(T(5.6)), () => stamp('+15 MIN LATE', 0, 0, 70, P.pink, -.05));
    return;
  }
  // the question: wrong plan, or no room?
  at(W / 2, 560, pop(T(6.9)), () => { rrect(-400, -100, 800, 200, 30, P.paper); text('WRONG PLAN?', 0, 30, 84, P.blue, { w: 900, track: 2 }); });
  if (t > T(7.81)) {
    at(W / 2, 900, pop(T(7.81)), () => title('OR NO ROOM', 0, 0, 104, P.blue, P.pink, 7, { w: 900 }));
    at(W / 2, 1040, pop(T(8.1)), () => title('IN THE PLAN?', 0, 0, 92, P.blue, P.pink, 7, { w: 900 }));
    over(() => { const k = eo((t - T(8.2)) / .5); rect(W / 2 - 300 * k, 1150, 600 * k, 22, P.yellow); });
  }
}
// ---------- S2 · the idea (Yellow rolls in): room for error + Graham's margin of safety ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(14.38)) {
    const k = eo((t - T(9.14)) / .6);
    g.save(); g.translate(W / 2, 760 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 360, 40, P.blue, { w: 800, track: 4 });
    if (t > T(13.21)) at(W / 2, 1270, pop(T(13.21)), () => stamp('ROOM FOR ERROR', 0, 0, 70, P.blue, -.03));
    return;
  }
  if (t < T(18.83)) {
    // two bars: what could happen vs what you need; the gap is yellow
    text('ROOM FOR ERROR', W / 2, 340, 64, P.blue, { w: 900, track: 3 });
    const k1 = eo((t - T(14.4)) / .7), k2 = eo((t - T(16.94)) / .6);
    const base = 1250, x1 = 330, x2 = 750, h1 = 760, h2 = 380;
    rect(120, base, 840, 8, P.blue);
    rect(x1 - 110, base - h1 * k1, 220, h1 * k1, P.blue);
    text('WHAT COULD', x1, base + 70, 38, P.blue, { w: 900, track: 2 }); text('HAPPEN', x1, base + 116, 38, P.blue, { w: 900, track: 2 });
    if (t > T(16.94)) {
      rect(x2 - 110, base - h2 * k2, 220, h2 * k2, P.pink);
      text('WHAT YOU', x2, base + 70, 38, P.pink, { w: 900, track: 2 }); text('NEED', x2, base + 116, 38, P.pink, { w: 900, track: 2 });
    }
    if (t > T(17.6)) {
      const k3 = eo((t - T(17.6)) / .6);
      over(() => rect(x2 - 110, base - h2 - (h1 - h2) * k3, 220, (h1 - h2) * k3, P.yellow));
      g.setLineDash([14, 12]); line([[x1 + 110, base - h1], [x2 + 130, base - h1]], 6, P.blue); g.setLineDash([]);
      at(x2, base - h2 - (h1 - h2) / 2, pop(T(18.1)), () => text('THE GAP', 0, 16, 50, P.blue, { w: 900, track: 3 }));
    }
    return;
  }
  // Graham: margin of safety, estimate 100 → plan at 70
  text('BENJAMIN GRAHAM’S IDEA', W / 2, 340, 46, P.blue, { w: 900, track: 3 });
  if (t > T(19.3)) at(W / 2, 520, pop(T(19.3)), () => title('MARGIN OF SAFETY', 0, 0, 86, P.blue, P.pink, 6, { w: 900 }));
  if (t > T(22.02)) at(300, 900, pop(T(22.02)), () => { rrect(-200, -170, 400, 340, 26, P.paper); text('ESTIMATE', 0, -80, 40, P.blue, { w: 900, track: 3 }); text('100', 0, 90, 150, P.blue, { w: 900 }); });
  if (t > T(23.24)) {
    line([[530, 900], [600, 900]], 14, P.violet); poly([[596, 870], [640, 900], [596, 930]], P.violet);
    at(800, 900, pop(T(23.24)), () => { rrect(-200, -170, 400, 340, 26, P.pink); text('PLAN AT', 0, -80, 40, P.paper, { w: 900, track: 3 }); text('70', 0, 90, 150, P.paper, { w: 900 }); });
    if (t > T(23.8)) at(W / 2, 1250, pop(T(23.8)), () => { rrect(-380, -70, 760, 140, 70, P.yellow); text('30 = ROOM FOR ERROR', 0, 18, 48, P.blue, { w: 900, track: 2 }); });
  }
}
// ---------- S3 · desi example: the wedding halwai cooks for 250 ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  rect(0, 1240, W, 240, P.blueM);
  layer(() => person(190, 1290, 1.1, P.blue, { moustache: true, arm: 1.6, hair: P.blueM, bob: Math.sin(twos(t) * 5) * 3 }));
  steam(640, 840, t);
  layer(() => kadhai(640, 1040, 1.0, t > T(26.9) ? P.red : P.yelT));
  at(300, 470, pop(T(24.9)), () => { g.rotate(-.05); rrect(-200, -120, 400, 240, 14, P.paper); text('ORDER', 0, -36, 42, P.blue, { w: 900, track: 4 }); text('200', 0, 76, 110, P.blue, { w: 900 }); });
  if (t > T(26.9)) at(780, 470, pop(T(26.9)), () => { g.rotate(.05); rrect(-200, -120, 400, 240, 14, P.pink); text('COOKS', 0, -36, 42, P.paper, { w: 900, track: 4 }); text('250', 0, 76, 110, P.paper, { w: 900 }); });
  if (t > T(27.8)) at(780, 660, pop(T(27.8)), () => pill('+50 SPARE', 0, 0, 40, P.yellow, P.blue));
  if (t > T(28.77)) at(W / 2, 1390, pop(T(28.77)), () => stamp('SHORT = REMEMBERED', 0, 0, 52, P.violet, -.03));
}
// ---------- S4 · the catch: boring gap, but it keeps you in the game + 95%/yr → 36% over 20 years ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(37.84)) {
    text('THE CATCH', W / 2, 330, 64, P.pink, { w: 900, track: 4 });
    if (t > T(31.9)) at(W / 2, 470, pop(T(31.9)), () => title('THE GAP = BORING', 0, 0, 74, P.blue, P.pink, 5, { w: 900 }));
    if (t > T(33.85)) {
      // a jar of coins just sitting
      at(320, 820, pop(T(33.85)), () => { rrect(-150, -180, 300, 340, 40, P.blueT); rect(-110, -210, 220, 40, P.blue); for (let i = 0; i < 6; i++) coin(-60 + (i % 3) * 60, 110 - Math.floor(i / 3) * 60, 32); });
      if (t > T(34.73)) at(740, 800, pop(T(34.73)), () => { pill('LOW RETURN', 0, 0, 44, P.blueM, P.blue); text('zzz', 120, -100, 60, P.blue, { w: 800 }); });
    }
    if (t > T(35.6)) at(W / 2, 1220, pop(T(35.6)), () => { rrect(-430, -110, 860, 220, 30, P.yellow); text('BUT IT KEEPS YOU', 0, -14, 54, P.blue, { w: 900, track: 2 }); text('IN THE GAME', 0, 64, 64, P.pink, { w: 900, track: 2 }); });
    return;
  }
  // the book's survival maths
  text('THE BOOK’S MATHS', W / 2, 330, 52, P.blue, { w: 900, track: 4 });
  if (t > T(38.87)) at(W / 2, 470, pop(T(38.87)), () => pill('95% SAFE EVERY YEAR', 0, 0, 46, P.blue, P.paper));
  const base = 1240, x0 = 150, bw = 30, gap = 8;
  rect(120, base, 840, 6, P.blue);
  const n = Math.floor(clamp((t - T(39.6)) / 3.0) * 20);
  for (let i = 0; i < n; i++) { const h = 560 * Math.pow(0.95, i + 1); rect(x0 + i * (bw + gap), base - h, bw, h, i === 19 ? P.pink : P.blueM); }
  text('YEAR 1', x0 + 20, base + 56, 32, P.blue, { w: 800 });
  if (n >= 20) text('YEAR 20', x0 + 19 * (bw + gap) + 10, base + 56, 32, P.pink, { w: 800 });
  if (t > T(43.09)) at(760, 760, pop(T(43.09)), () => { rrect(-170, -110, 340, 220, 26, P.pink); text('36%', 0, 34, 110, P.paper, { w: 900 }); });
}
// ---------- S5 · try today: plan with more spending, less income; find the single point of failure ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  if (t < T(49.86)) {
    rrect(130, 430, 820, 640, 18, P.paper);
    for (let y = 540; y < 1050; y += 80) rect(160, y, 760, 4, P.blueT);
    text('MY MONTH', 190, 510, 46, P.blue, { w: 900, track: 3, align: 'left' });
    if (t > T(45.8)) text('SPENDING', 190, 680, 56, P.blue, { w: 900, align: 'left' }); if (t > T(46.3)) text('INCOME', 190, 900, 56, P.blue, { w: 900, align: 'left' });
    if (t > T(47.58)) { text('', 190, 680, 56, P.blue, { w: 900, align: 'left' }); at(800, 660, pop(T(47.8)), () => { poly([[-40, 20], [40, 20], [0, -50]], P.pink); text('A BIT MORE', 0, 70, 30, P.pink, { w: 900 }); }); }
    if (t > T(49.19)) { text('', 190, 900, 56, P.blue, { w: 900, align: 'left' }); at(800, 880, pop(T(49.19)), () => { poly([[-40, -40], [40, -40], [0, 30]], P.blue); text('A BIT LESS', 0, 80, 30, P.blue, { w: 900 }); }); }
    return;
  }
  // a table resting on one leg = single point of failure
  const wob = Math.sin(twos(t) * 6) * .04;
  at(W / 2, 900, pop(T(50.0)), () => {
    g.save(); g.rotate(wob);
    rect(-340, -40, 680, 50, P.blue);
    rect(-30, 10, 60, 340, P.pink);
    text('EVERYTHING', 0, -80, 50, P.blue, { w: 900, track: 2 });
    g.restore();
    rect(-120, 350, 240, 20, P.blue);
  });
  if (t > T(50.88)) at(W / 2, 520, pop(T(50.88)), () => pill('ONE SALARY · ONE BET', 0, 0, 44, P.pink, P.paper));
  if (t > T(52.88)) at(W / 2, 1360, pop(T(52.88)), () => stamp('WEAK POINT', 0, 0, 64, P.violet, -.04));
}
// ---------- S6 · callback: PERFECT PLAN ✗ / ROOM IN THE PLAN ✓ (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  at(W / 2, 430, pop(T(54.3)), () => { text('PERFECT PLAN?', 0, 0, 72, P.blue, { w: 900, track: 2 }); });
  if (t > T(55.2)) at(W / 2, 540, pop(T(55.2)), () => { pill('NOT NEEDED', 0, 0, 44, P.blueM, P.blue); });
  const k = eio((t - T(56.1)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(56.1)) {
    over(() => text('ROOM IN', W / 2, 800, 120, P.pink, { w: 900, track: 3 }));
    over(() => text('THE PLAN', W / 2, 930, 120, P.pink, { w: 900, track: 3 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('ROOM IN', W / 2, 800, 120, P.blueM, { w: 900, track: 3 }); text('THE PLAN', W / 2, 930, 120, P.blueM, { w: 900, track: 3 }); g.restore(); });
    over(() => rect(140, 965, 800, 30, P.yellow));
    if (t > T(56.8)) at(W / 2, 1070, pop(T(56.8)), () => { text('NEEDED', -30, 0, 52, P.violet, { w: 900, track: 3 }); check(140, -18, 1, P.violet); });
  }
  [['EXACT TIME', W / 2 - 250, P.blue, T(58.29)], ['15 MIN EARLY', W / 2 + 240, P.pink, T(59.25)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1300, pop(t0, .3), () => pill(s, 0, 0, 38, c, P.paper)); });
  if (t > T(59.25)) title('or', W / 2 - 4, 1316, 44, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(9.14), draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > T(7.81) && t < T(8.9)) ? 14 * eo((t - T(7.81)) / 1.1) : 0 },
  { t0: T(9.14), t1: T(24.79), draw: s2, sweep: t => [1e5, -200 + ((t - T(9.14)) / .7) * 1500, 1e5] },
  { t0: T(24.79), t1: T(31.57), draw: s3 },
  { t0: T(31.57), t1: T(44.51), draw: s4 },
  { t0: T(44.51), t1: T(54.21), draw: s5, sweep: t => [1e5, -200 + ((t - T(44.51)) / .7) * 1500, 1e5] },
  { t0: T(54.21), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(4.8), T(5.6), T(7.81), T(13.21), T(20.8), T(23.8), T(26.9), T(28.77), T(35.6), T(43.09), T(52.88), T(56.1), T(59.25)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(9.14), type: 'plate' }, { t: T(9.42), type: 'roller' }, { t: T(44.51), type: 'roller' },
  ...[0.1, 0.9, 3.0, 3.4, 6.9, 8.1, 14.4, 16.94, 18.1, 22.02, 23.24, 24.9, 27.8, 32.53, 33.85, 34.73, 38.87, 47.8, 49.19, 50.0, 50.88, 54.3, 55.2, 58.29].map(v => ({ t: T(v), type: 'pop' })),
  ...[39.6, 40.2, 40.8, 41.4, 42.0, 42.6].map(v => ({ t: T(v), type: 'tick' })),
  ...[4.8, 5.6, 7.81, 13.21, 20.8, 23.8, 26.9, 28.77, 35.6, 43.09, 52.88, 59.25].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(56.1), type: 'meet' },
  ...[0, 4.74, 6.86, 9.14, 14.38, 18.83, 24.79, 31.57, 37.84, 44.51, 49.86, 54.21].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 63.3, type: 'end' },
];
window.FILM = { dur: DUR, ep: 13, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(54.21), vo: VO };
})();
