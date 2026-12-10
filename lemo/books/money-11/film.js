// One Page · The Psychology of Money (Morgan Housel) · EP 11/20 — "Reasonable > rational"
// Idea (book ch. 11 "Reasonable > Rational"): don't aim to be coldly rational on paper; aim to be reasonable — a plan you
// can actually live with and stick to. Book's example: Harry Markowitz (Nobel for portfolio theory) split his own
// retirement contributions 50/50 between bonds and stocks to minimise future regret (his late-1997 interview, Money, Jan 1998).
// Desi hook (ours): the spreadsheet says "all in stocks", you kept some in FD and sleep well — are you wrong?
// Catch (ours): reasonable isn't an excuse — everything under the mattress is fear, not comfort.
// Action (ours): the "sleep test" — if markets fall hard, would you stay with this plan? If not, adjust it.
// Plates: Blue = careful / safety, Pink = you / risk, Yellow = the book's idea (rolls in at part 2). No direct book quote.
// No portrait of Markowitz — a Nobel medal + formula card stand in. Full three-plate overprint only in the callback.
// Voice: content/books/money-11/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 68.4;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'The spreadsheet says: put all your money in stocks,'], [3.11, 'highest return.'], [4.36, 'But you kept some in an FD too,'],
  [6.77, 'and you sleep peacefully at night.'], [8.66, 'So are you wrong?'],
  [9.67, 'Morgan Housel’s book,'], [11.22, 'The Psychology of Money,'], [12.63, 'says:'], [13.44, 'don’t try to be perfectly rational.'],
  [15.85, 'Be reasonable.'], [16.94, 'Meaning:'], [17.38, 'a plan'], [18.43, 'that may not be perfect on paper,'], [20.18, 'but one you can live with.'],
  [21.93, 'Here’s an example.'], [22.92, 'Harry Markowitz,'], [24.19, 'who won a Nobel Prize for the maths of portfolios.'],
  [27.12, 'For his own retirement savings, he didn’t use his formula.'], [30.57, 'Half in bonds, half in stocks.'], [32.51, 'Why?'], [33.09, 'Less regret later.'],
  [34.57, 'Why does this work?'], [36.15, 'A plan that feels right to you'], [37.91, 'is the one you stick with in bad times.'],
  [40.13, 'And sticking with it is what lets compounding run.'], [42.79, 'But the catch: reasonable doesn’t mean an excuse.'],
  [45.76, 'Keeping everything under the mattress'], [47.66, 'isn’t comfort —'], [48.81, 'it’s fear.'],
  [49.45, 'Try this today: give your plan'], [51.51, 'a sleep test.'], [52.63, 'Imagine the market falls badly —'], [54.35, 'would you stay with this plan?'],
  [56.46, 'If not, change the plan a little.'],
  [58.38, 'Better than a perfect plan you quit halfway'], [61.85, 'is a plan you can keep.'], [63.19, 'Tell me in the comments:'], [64.11, 'are you team spreadsheet, or team sleep?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };

function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function dashRect(x, y, w, h, c, lw = 6) { g.setLineDash([22, 16]); g.beginPath(); g.roundRect(x, y, w, h, 18); g.lineWidth = lw; g.strokeStyle = inkA(c); g.stroke(); g.setLineDash([]); }
function moon(x, y, r, c, bg = P.paper) { circle(x, y, r, c); circle(x + r * .45, y - r * .25, r * .85, bg); }
function zzz(x, y, t, c) { for (let i = 0; i < 3; i++) { const k = ((twos(t) * .6 + i / 3) % 1); text('z', x + i * 34 + k * 20, y - i * 44 - k * 30, 40 + i * 10, c, { w: 900 }); } }
// a generic spreadsheet card (grid + header)
function sheet(x, y, w, h, c, rows, cols) {
  rrect(x, y, w, h, 18, P.paper); rect(x, y, w, 70, c);
  for (let i = 1; i < rows; i++) rect(x, y + 70 + i * (h - 70) / rows, w, 3, P.blueT);
  for (let j = 1; j < cols; j++) rect(x + j * w / cols, y + 70, 3, h - 70, P.blueT);
}
// a bed with a sleeper (paper halo)
function bed(x, y, s, sleep) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rrect(-260, -40, 520, 90, 18, P.blueM); rect(-270, -150, 30, 240, P.blue); rect(240, -90, 30, 180, P.blue);
  ellipse(-170, -60, 70, 34, 0, P.paper);                  // pillow
  circle(-160, -92, 46, P.skin); rect(-206, -132, 92, 30, P.blue);   // head + hair
  rrect(-120, -90, 360, 70, 30, P.pinkM);                   // blanket
  if (sleep) { line([[-180, -92], [-160, -88]], 5, P.blue); line([[-150, -88], [-132, -92]], 5, P.blue); }
  g.restore();
}
function pie(x, y, r, k) {
  const a = -Math.PI / 2;
  g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, a, a + Math.PI * k); g.closePath(); fill(P.blue);
  g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, a + Math.PI, a + Math.PI + Math.PI * k); g.closePath(); fill(P.pink);
  rect(x - 4, y - r, 8, 2 * r, P.paper);
}
function medal(x, y, r) { poly([[x - 50, y - r - 120], [x - 10, y - r + 10], [x + 10, y - r + 10], [x + 50, y - r - 120], [x + 15, y - r - 120], [x, y - r - 60], [x - 15, y - r - 120]], P.pinkM); circle(x, y, r, P.yellow); over(() => ring(x, y, r * .78, r * .08, P.blueM)); text('NOBEL', x, y + 14, r * .36, P.blue, { w: 900, track: 2 }); }
function mattress(x, y, w, h) { rrect(x - w / 2, y - h / 2, w, h, 30, P.blueM); for (let i = 1; i < 6; i++) circle(x - w / 2 + i * w / 6, y, 8, P.paper); }

// ---------- S1 · hook: spreadsheet says all-in stocks; you kept some FD and sleep well — wrong? ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  if (t < T(6.77)) {
    sheet(110, 300, 860, 620, P.blue, 5, 3);
    text('THE SPREADSHEET', 540, 350, 40, P.paper, { w: 800, track: 4 });
    text('STOCKS', 170, 460, 44, P.blue, { w: 900, track: 2, align: 'left' });
    const k = eio((t - T(0.8)) / 1.2);
    rrect(170, 500, 740 * k + 20, 70, 35, P.pink);
    if (t > T(1.6)) text('100%', 230 + 740 * k - 160, 550, 44, P.paper, { w: 900, track: 2, align: 'left' });
    text('FD', 170, 660, 44, P.blue, { w: 900, track: 2, align: 'left' });
    rrect(170, 700, 40, 70, 35, P.blueM); text('0%', 240, 750, 40, P.blue, { w: 900, align: 'left' });
    if (t > T(3.11)) at(540, 860, pop(T(3.11)), () => stamp('MAX RETURN!', 0, 0, 46, P.pink, -.03));
    if (t > T(4.36)) {
      // "you" (Pink) walks in and moves a few notes to FD
      layer(() => person(820, 1460, 1.05, P.pink, { arm: 1.1, flip: true, bob: Math.sin(twos(t) * 6) * 3 }));
      const kk = eio((t - T(4.6)) / 1.0);
      for (let i = 0; i < 3; i++) note(700 - 330 * kk + i * 30, 1080 - 330 * Math.sin(Math.PI * kk) * 0 - i * 12 + 0 * kk, 170, 78, (i - 1) * .12, P.blueM);
      at(330, 1180, pop(T(5.4)), () => { rrect(-170, -90, 340, 180, 24, P.blue); text('SOME IN FD', 0, 16, 40, P.paper, { w: 900, track: 2 }); });
    }
    return;
  }
  // night: you sleep peacefully
  rect(0, 200, W, 1300, P.blue);
  rect(0, 1150, W, 350, P.blueM);
  moon(820, 420, 90, P.yellow, P.blue);
  for (let i = 0; i < 7; i++) circle(120 + i * 140, 300 + (i % 3) * 90, 6, P.paper);
  layer(() => bed(W / 2, 1060, 1.2, true));
  zzz(640, 880, t, P.paper);
  if (t > T(7.6) && t < T(8.66)) at(W / 2, 600, pop(T(7.6)), () => stamp('PEACEFUL SLEEP', 0, 0, 50, P.pink, .03));
  if (t > T(8.66)) { rect(0, 500, W, 260, P.paper); at(W / 2, 600, pop(T(8.66)), () => title('ARE YOU', 0, 0, 92, P.blue, P.pink, 6, { w: 900 })); at(W / 2, 710, pop(T(8.9)), () => title('WRONG?', 0, 0, 92, P.blue, P.pink, 6, { w: 900 })); }
}
// ---------- S2 · the idea: Yellow rolls in — don't be perfectly rational, be reasonable ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(13.44)) {
    const k = eo((t - T(9.7)) / .6);
    g.save(); g.translate(W / 2, 820 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 380, 40, P.blue, { w: 800, track: 4 });
    return;
  }
  // two cards: RATIONAL (perfect on paper) vs REASONABLE (you can live with it)
  at(290, 620, pop(T(13.44)), () => {
    rrect(-220, -230, 440, 460, 24, P.paper);
    sheet(-180, -190, 360, 260, P.blue, 4, 3);
    text('RATIONAL', 0, 150, 52, P.blue, { w: 900, track: 2 });
    text('PERFECT ON PAPER', 0, 200, 26, P.violet, { w: 800, track: 1 });
  });
  if (t > T(14.4)) at(290, 940, pop(T(14.4)), () => cross(0, 0, 1.2, P.pink));
  if (t > T(15.85)) {
    at(790, 620, pop(T(15.85)), () => {
      rrect(-220, -230, 440, 460, 24, P.yellow);
      layer(() => person(0, 60, .75, P.pink, { smile: true, arm: .6 }));
      text('REASONABLE', 0, 150, 50, P.blue, { w: 900, track: 2 });
      text('YOU CAN LIVE WITH IT', 0, 200, 26, P.violet, { w: 800, track: 1 });
    });
    at(790, 940, pop(T(16.3)), () => check(0, 0, 1.4, P.blue));
  }
  if (t > T(17.38)) {
    rrect(90, 1060, 900, 380, 26, P.paper);
    at(W / 2, 1140, pop(T(17.38)), () => title('A PLAN THAT IS…', 0, 0, 56, P.blue, P.pink, 4, { w: 900 }));
    if (t > T(18.43)) at(W / 2, 1250, pop(T(18.43)), () => { text('ON PAPER:', -200, 0, 40, P.violet, { w: 800, track: 2 }); text('NOT PERFECT', 170, 0, 44, P.pink, { w: 900, track: 2 }); });
    if (t > T(20.18)) at(W / 2, 1350, pop(T(20.18)), () => { text('IN LIFE:', -200, 0, 40, P.violet, { w: 800, track: 2 }); text('LIVABLE', 170, 0, 48, P.blue, { w: 900, track: 2 }); });
  }
}
// ---------- S3 · the book's example: a Nobel winner in portfolio maths went 50/50 for less regret ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(30.57)) {
    text('EXAMPLE', W / 2, 320, 48, P.blue, { w: 800, track: 6 });
    if (t > T(22.92)) at(W / 2, 430, pop(T(22.92)), () => title('HARRY MARKOWITZ', 0, 0, 72, P.blue, P.pink, 5, { w: 900 }));
    if (t > T(24.19)) {
      at(300, 760, pop(T(24.19)), () => medal(0, 0, 130));
      at(740, 720, pop(T(25.2)), () => {
        rrect(-220, -170, 440, 340, 22, P.blueT);
        text('PORTFOLIO', 0, -110, 34, P.blue, { w: 900, track: 3 });
        text('MATHS', 0, -66, 34, P.blue, { w: 900, track: 3 });
        // a generic risk/return curve
        const pts = []; for (let i = 0; i <= 20; i++) { const x = -170 + i * 17; pts.push([x, 130 - 170 * Math.sqrt(i / 20)]); }
        line(pts, 9, P.blue); for (let i = 0; i < 6; i++) circle(-150 + i * 60, 110 - (i * 37) % 120, 9, P.pink);
      });
    }
    if (t > T(27.12)) {
      rrect(90, 1010, 900, 400, 26, P.pinkT);
      at(W / 2, 1100, pop(T(27.12)), () => text('HIS OWN RETIREMENT SAVINGS', 0, 0, 40, P.violet, { w: 900, track: 2 }));
      at(W / 2, 1260, pop(T(28.2)), () => { rrect(-260, -80, 520, 140, 20, P.paper); text('HIS FORMULA', 0, 16, 52, P.blue, { w: 900, track: 2 }); });
      if (t > T(29.0)) at(W / 2 + 230, 1350, pop(T(29.0)), () => stamp('NOT USED', 0, 0, 44, P.pink, -.08));
    }
    return;
  }
  rect(0, 200, W, 1300, P.blueT);
  text('HIS SPLIT', W / 2, 330, 56, P.blue, { w: 900, track: 4 });
  pie(W / 2, 720, 300, eio((t - T(30.57)) / 1.0));
  if (t > T(30.9)) { at(250, 1110, pop(T(30.9)), () => { rrect(-150, -60, 300, 120, 60, P.blue); text('BONDS 50%', 0, 14, 36, P.paper, { w: 900, track: 1 }); }); }
  if (t > T(31.6)) { at(830, 1110, pop(T(31.6)), () => { rrect(-160, -60, 320, 120, 60, P.pink); text('STOCKS 50%', 0, 14, 36, P.paper, { w: 900, track: 1 }); }); }
  if (t > T(32.51)) at(W / 2, 1270, pop(T(32.51)), () => text('WHY?', 0, 0, 60, P.violet, { w: 900, track: 4 }));
  if (t > T(33.09)) at(W / 2, 1400, pop(T(33.09)), () => stamp('LESS REGRET LATER', 0, 0, 50, P.pink, -.03));
}
// ---------- S4 · why it works (you stick with it → compounding) + the catch (mattress = fear) ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(42.79)) {
    text('WHY IT WORKS', W / 2, 320, 60, P.blue, { w: 900, track: 4 });
    // a market line with a deep dip; "you" holds on through it
    rrect(90, 400, 900, 560, 26, P.blueT);
    const pts = [], n = 40, k = clamp((t - T(36.15)) / 3.6);
    for (let i = 0; i <= n * k; i++) { const x = i / n; pts.push([130 + x * 820, 820 - 260 * x + 220 * Math.exp(-Math.pow((x - .45) / .1, 2)) - 20 * Math.sin(i * 1.3)]); }
    if (pts.length > 1) line(pts, 12, P.blue);
    if (t > T(37.91)) at(500, 640, pop(T(37.91)), () => text('BAD TIMES', 0, 0, 36, P.pink, { w: 900, track: 2 }));
    if (t > T(36.15)) { const p = pts[pts.length - 1] || [130, 820]; layer(() => person(p[0], p[1] - 10, .55, P.pink, { arm: 1.3, smile: t > T(39.5) })); }
    if (t > T(40.13)) {
      at(W / 2, 1100, pop(T(40.13)), () => title('STAYING =', 0, 0, 70, P.blue, P.pink, 5, { w: 900 }));
      at(W / 2, 1230, pop(T(40.9)), () => { rrect(-330, -75, 660, 130, 65, P.yellow); text('COMPOUNDING', 0, 22, 62, P.blue, { w: 900, track: 3 }); });
    }
    return;
  }
  text('THE CATCH', W / 2, 320, 64, P.pink, { w: 900, track: 4 });
  at(W / 2, 470, pop(T(43.6)), () => title('REASONABLE ≠ EXCUSE', 0, 0, 62, P.blue, P.pink, 5, { w: 900 }));
  if (t > T(45.76)) {
    const k = eo((t - T(45.76)) / .6);
    for (let i = 0; i < 5; i++) note(300 + i * 120, 880 - 6 * i, 180, 80, (i - 2) * .14, P.blueM);
    at(W / 2, 830 - 40 * k, 1, () => mattress(0, 0, 760, 150));
    at(W / 2, 1000, pop(T(46.2)), () => text('EVERYTHING UNDER THE MATTRESS', 0, 0, 36, P.violet, { w: 900, track: 1 }));
  }
  if (t > T(47.66)) at(320, 1200, pop(T(47.66)), () => { text('COMFORT', 0, 0, 56, P.blue, { w: 900, track: 2 }); cross(0, -20, 2.4, P.pink); });
  if (t > T(48.81)) at(780, 1200, pop(T(48.81)), () => stamp('FEAR', 0, -20, 80, P.pink, .05));
}
// ---------- S5 · try today: the SLEEP TEST ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 600, 18, P.paper);
  for (let y = 520; y < 1010; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 560, P.pinkM);
  typeOn('THE SLEEP TEST', 240, 560, T(50.2), 64, P.pink, .5, { align: 'left', w: 900 });
  typeOn('IF THE MARKET FALLS HARD…', 240, 690, T(52.63), 46, P.blue, .8, { align: 'left', w: 900 });
  typeOn('WILL I STAY WITH IT?', 240, 800, T(54.35), 50, P.violet, .6, { align: 'left', w: 900 });
  typeOn('NO? ADJUST THE PLAN.', 240, 930, T(56.46), 50, P.blue, .6, { align: 'left', w: 900 });
  if (t > T(51.51)) { moon(870, 530, 50, P.blue); }
  if (t > T(52.63)) {
    // a small falling chart + a dial that eases toward "calm"
    at(300, 1260, pop(T(52.63)), () => { rrect(-170, -130, 340, 260, 22, P.blue); const ps = []; for (let i = 0; i <= 10; i++) ps.push([-130 + i * 26, -60 + i * 12 + (i % 2) * 18]); line(ps, 10, P.paper); text('MARKET', 0, 100, 28, P.paper, { w: 900, track: 2 }); });
  }
  if (t > T(54.35)) {
    at(780, 1270, pop(T(54.35)), () => {
      g.beginPath(); g.arc(0, 40, 160, Math.PI, 0); g.lineWidth = 40; g.strokeStyle = inkA(P.pinkT); g.stroke();
      const a = Math.PI + Math.PI * (t < T(56.46) ? .2 + .05 * Math.sin(twos(t) * 9) : .2 + .6 * eio((t - T(56.46)) / 1.0));
      line([[0, 40], [Math.cos(a) * 140, 40 + Math.sin(a) * 140]], 12, P.blue); circle(0, 40, 18, P.blue);
      text('WORRY', -130, 100, 24, P.pink, { w: 900 }); text('CALM', 130, 100, 24, P.blue, { w: 900 });
    });
  }
}
// ---------- S6 · callback: A PLAN YOU KEEP > A PERFECT PLAN YOU QUIT (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  rrect(90, 290, 900, 640, 30, P.yellow);
  at(W / 2, 410, pop(T(58.38)), () => over(() => text('PERFECT PLAN', 0, 0, 76, P.blue, { w: 900, track: 3 })));
  if (t > T(59.6)) at(W / 2, 510, pop(T(59.6)), () => over(() => text('YOU QUIT', 0, 0, 66, P.blue, { w: 900, track: 3 })));
  if (t > T(60.6)) at(W / 2, 470, pop(T(60.6)), () => line([[-340, 0], [340, -10]], 14, P.pink));
  const k = eio((t - T(61.85)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(61.85)) {
    over(() => text('A PLAN', W / 2, 700, 104, P.pink, { w: 900, track: 4 }));
    over(() => text('YOU KEEP.', W / 2, 840, 104, P.pink, { w: 900, track: 4 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('A PLAN', W / 2, 700, 104, P.blueM, { w: 900, track: 4 }); text('YOU KEEP.', W / 2, 840, 104, P.blueM, { w: 900, track: 4 }); g.restore(); });
  }
  if (t > T(63.19)) at(W / 2, 1060, pop(T(63.19)), () => text('WHICH TEAM ARE YOU?', 0, 0, 48, P.violet, { w: 900, track: 2 }));
  [['SPREADSHEET', W / 2 - 250, P.blue, T(64.6)], ['SLEEP', W / 2 + 270, P.pink, T(65.6)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1330, pop(t0, .3), () => { rrect(-215, -60, 430, 120, 60, c); text(s, 0, 16, 44, P.paper, { w: 900, track: 2 }); }); });
  if (t > T(65.6)) title('or', W / 2 + 13, 1348, 46, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(9.67), draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > T(6.77) && t < T(8.6)) ? 14 * eo((t - T(6.77)) / 1.8) : 0 },
  { t0: T(9.67), t1: T(21.93), draw: s2, sweep: t => [1e5, -200 + ((t - T(9.67)) / .7) * 1500, 1e5] },
  { t0: T(21.93), t1: T(34.57), draw: s3 },
  { t0: T(34.57), t1: T(49.45), draw: s4 },
  { t0: T(49.45), t1: T(58.38), draw: s5, sweep: t => [1e5, -200 + ((t - T(49.45)) / .7) * 1500, 1e5] },
  { t0: T(58.38), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(3.11), T(8.66), T(15.85), T(24.19), T(29.0), T(30.57), T(33.09), T(40.13), T(43.6), T(48.81), T(51.51), T(56.46), T(61.85), T(64.6), T(65.6)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(9.67), type: 'plate' }, { t: T(9.95), type: 'roller' }, { t: T(49.45), type: 'roller' },
  ...[0.8, 4.36, 5.4, 8.9, 13.44, 14.4, 16.3, 17.38, 18.43, 20.18, 22.92, 25.2, 27.12, 28.2, 30.9, 31.6, 32.51, 37.91, 40.9, 46.2, 47.66, 52.63, 54.35, 63.19, 59.6].map(v => ({ t: T(v), type: 'pop' })),
  ...[51.6, 51.8, 52.0, 52.7, 53.0, 53.3, 54.4, 54.7, 56.5, 56.8].map(v => ({ t: T(v), type: 'tick' })),
  ...[3.11, 7.6, 8.66, 15.85, 24.19, 29.0, 33.09, 40.13, 43.6, 48.81, 60.6].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(37.4), type: 'fall' }, { t: T(56.9), type: 'snap' },
  { t: T(61.85), type: 'meet' },
  ...[0, 6.77, 9.67, 13.44, 21.93, 30.57, 34.57, 42.79, 49.45, 58.38].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 66.9, type: 'end' },
];
window.FILM = { dur: DUR, ep: 11, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(58.38), vo: VO };
})();
