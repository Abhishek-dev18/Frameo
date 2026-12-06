// One Page · The Psychology of Money (Morgan Housel) · EP 07/20 — "The highest dividend: control over your time"
// Idea: (book ch. 7, "Freedom") money's greatest value isn't the things it buys, it's control over your own time.
// Desi hook (ours): two friends — one earns Rs 1.5 lakh but the boss calls at 11 pm; the other earns half but after
// 6 pm his time is his. Who is really rich? One attributed quote (9 words): "Controlling your time is the highest
// dividend money pays." Book's research: Angus Campbell (1981, The Sense of Well-Being in America) — a strong sense of
// controlling one's life is a more dependable predictor of well-being than objective conditions like income or education.
// Example (ours): savings = that control (say no to a bad job, take a month's break). Catch: if spending rises with
// every raise, more money doesn't free you. Action: if income stopped, how many months would savings last? Add one.
// Plates: Blue = the careful world (savings, free time), Pink = you / the busy, always-on world, Yellow = the book's
// idea (time, money). Yellow rolls in at part 2; full three-plate overprint only in the callback (MONEY BUYS TIME).
// Voice: content/books/money-07/voice.wav starts at VO; all times below are film time (= voice phrase start + VO).
(function () {
const VO = 0.5;
const DUR = 65.4;
const V = [   // [voice time, subtitle]
  [0.06, 'Two friends.'], [0.97, 'One earns Rs 1.5 lakh,'], [2.47, 'but the boss calls even at 11 pm.'],
  [4.81, 'The other earns half,'], [6.34, 'but after 6 pm, his time is his alone.'], [9.20, 'Who is really rich?'],
  [10.37, 'Morgan Housel’s book,'], [12.10, 'The Psychology of Money,'], [13.90, 'says: money’s biggest value'],
  [15.47, 'isn’t things —'], [16.35, 'it’s control over your own time.'], [18.00, 'In Housel’s words:'],
  [19.40, '“Controlling your time is the highest dividend money pays.”'],
  [22.50, 'The book shares some research.'], [24.42, 'In 1981,'], [25.80, 'psychologist Angus Campbell found'],
  [28.13, 'that a sense of control over your life'], [30.44, 'is a more dependable sign of happiness'], [32.47, 'than even salary or a degree.'],
  [34.30, 'Savings are that control.'], [36.41, 'With an emergency fund,'], [37.73, 'you can say no to a bad job,'], [40.46, 'or take a month’s break.'],
  [42.35, 'The catch:'], [43.04, 'if spending grows with every raise,'], [45.20, 'even more money won’t set you free.'],
  [47.32, 'Today, find one number:'], [49.32, 'if your income stopped,'], [50.85, 'how many months would your savings last?'],
  [53.00, 'That number'], [54.13, 'is your freedom.'], [55.21, 'Write a plan to add one month.'],
  [57.47, 'Money doesn’t just buy things —'], [59.05, 'it buys back your time.'], [60.74, 'Tell me in the comments:'],
  [61.75, 'more salary,'], [62.45, 'or more free time?'],
];
const SUBS = V.map(([t, s]) => [+(t + VO).toFixed(2), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };
// a wall clock (generic): face, two hands; h = hour 0–12
function clock(x, y, r, h, face, hand) {
  circle(x, y, r, face); ring(x, y, r, r * .1, hand);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; rect(x + Math.sin(a) * r * .78 - 3, y - Math.cos(a) * r * .78 - 3, 6, 6, hand); }
  const ah = h / 12 * TAU, am = (h % 1) * TAU;
  line([[x, y], [x + Math.sin(ah) * r * .48, y - Math.cos(ah) * r * .48]], r * .1, hand);
  line([[x, y], [x + Math.sin(am) * r * .72, y - Math.cos(am) * r * .72]], r * .06, hand);
  circle(x, y, r * .08, hand);
}
// a phone (generic slab) with ring waves
function phone(x, y, s, ringing) {
  g.save(); g.translate(x, y); g.rotate(ringing ? .12 * Math.sin(twos(tNow) * 40) : 0); g.scale(s, s);
  rrect(-38, -70, 76, 140, 14, P.violet); rrect(-28, -56, 56, 100, 6, P.paper); circle(0, 56, 6, P.paper);
  g.restore();
  if (ringing) for (let i = 0; i < 2; i++) { const r = 70 + i * 28 + 10 * Math.sin(twos(tNow) * 12); g.beginPath(); g.arc(x, y, r * s, -1.1, -.3); g.lineWidth = 8; g.strokeStyle = inkA(P.pink); g.stroke(); g.beginPath(); g.arc(x, y, r * s, Math.PI + .3, Math.PI + 1.1); g.stroke(); }
}
// a chai glass (generic cutting-chai glass)
function chai(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-34, -60], [34, -60], [26, 50], [-26, 50]], P.blueT); poly([[-30, -34], [30, -34], [26, 46], [-26, 46]], P.red); g.restore(); }
function arrowUp(x, y0, y1, w, c) { line([[x, y0], [x, y1 + 30]], w, c); poly([[x - w * 1.4, y1 + 40], [x + w * 1.4, y1 + 40], [x, y1 - 10]], c); }

// ---------- S1 · hook: two friends, the 11 pm call vs the free 6 pm (Blue + Pink) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W / 2, 1300, P.pinkT); rect(W / 2, 200, W / 2, 1300, P.blueT);
  rect(W / 2 - 4, 200, 8, 1300, P.paper);
  // friend A (pink, always on)
  if (t > 1.47) at(270, 330, pop(1.47), () => stamp('RS 1.5 LAKH', 0, 0, 40, P.pink, -.03));
  if (t > 2.97) clock(270, 560, 105, 11, P.paper, P.pink);
  if (t > 2.97) text('11 PM', 270, 720, 40, P.pink, { w: 900, track: 2 });
  layer(() => person(270, 1300, .95, P.pink, { mouth: t > 2.97 ? 'o' : '', arm: t > 2.97 ? 2.4 : 0, bob: t > 2.97 ? 3 * Math.sin(twos(t) * 30) : 0 }));
  if (t > 2.97) phone(380, 990, .9, t < 5.2);
  if (t > 3.6) at(140, 860, pop(3.6), () => bubble(0, 0, 200, 80, 'BOSS!', P.pink, 38, 1));
  // friend B (blue, free time)
  if (t > 5.31) at(810, 330, pop(5.31), () => stamp('HALF', 0, 0, 40, P.blue, .03));
  if (t > 6.84) clock(810, 560, 105, 6, P.paper, P.blue);
  if (t > 6.84) text('6 PM', 810, 720, 40, P.blue, { w: 900, track: 2 });
  layer(() => person(810, 1300, .95, P.blue, { smile: true, arm: t > 6.84 ? 2.2 : 0, moustache: true }));
  if (t > 6.84) chai(920, 990, .9);
  if (t > 7.6) at(950, 850, pop(7.6), () => bubble(0, 0, 190, 80, 'MY TIME', P.blue, 36, -1));
  if (t > 9.70) { rect(0, 1330, W, 170, P.paper); at(W / 2, 1440, pop(9.70), () => title('WHO’S REALLY RICH?', 0, 0, 76, P.blue, P.pink, 6, { w: 900 })); }
}
// ---------- S2 · the idea: Yellow arrives with the book ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - 11.0) / .6);
  g.save(); g.translate(W / 2, 760 + (1 - k) * 80);   // a generic closed book block (not the real cover)
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  text('CHAPTER IDEA: FREEDOM', W / 2, 1260, 44, P.blue, { w: 800, track: 3 });
  if (t > 14.4) at(W / 2, 1400, pop(14.4), () => stamp('MONEY’S BIGGEST VALUE?', 0, 0, 40, P.blue, -.02));
}
// ---------- S2b · not things — time. Then the one quote ----------
function s2b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < 18.95) {
    text('NOT THINGS', W / 2, 330, 64, P.pink, { w: 900, track: 3 });
    // generic things: a car block, a phone slab, a bag
    const thing = (i, x, fn) => at(x, 560, pop(15.97 + i * .12, .3), fn);
    thing(0, 230, () => { rrect(-120, -40, 240, 80, 20, P.blueM); rrect(-70, -90, 140, 60, 16, P.blueM); circle(-70, 44, 26, P.blue); circle(70, 44, 26, P.blue); });
    thing(1, 540, () => { rrect(-45, -80, 90, 160, 14, P.blueM); rrect(-33, -64, 66, 116, 6, P.paper); });
    thing(2, 840, () => { rrect(-90, -50, 180, 120, 16, P.blueM); ring(0, -56, 40, 14, P.blue); });
    if (t > 16.4) [230, 540, 840].forEach((x, i) => { if (t > 16.4 + i * .1) { line([[x - 110, 470], [x + 110, 650]], 14, P.pink); } });
    // time arrives in Yellow
    if (t > 16.85) {
      const kk = pop(16.85, .5);
      at(W / 2, 980, kk, () => { circle(0, 0, 190, P.yellow); over(() => ring(0, 0, 190, 18, P.blueM)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circle(Math.sin(a) * 150, -Math.cos(a) * 150, 9, P.blue); } line([[0, 0], [0, -110]], 18, P.blue); line([[0, 0], [80, 40]], 18, P.blue); circle(0, 0, 16, P.blue); });
      at(W / 2, 1320, pop(17.2), () => title('CONTROL OVER YOUR TIME', 0, 0, 64, P.blue, P.pink, 5, { w: 900 }));
    }
  } else {
    // the quote card
    rect(0, 200, W, 1300, P.yelT);
    const k = eo((t - 18.95) / .5);
    rrect(90, 420 + (1 - k) * 60, 900, 760, 26, P.paper);
    text('“', 180, 620, 220, P.pink, { w: 900, align: 'left' });
    text('IN HOUSEL’S WORDS', W / 2 + 60, 530, 36, P.blue, { w: 700, track: 4 });
    if (t > 19.9) {
      typeOn('Controlling your time', W / 2, 720, 19.9, 66, P.blue, .55);
      typeOn('is the highest dividend', W / 2, 810, 20.45, 66, P.blue, .55);
      typeOn('money pays.', W / 2, 900, 21.0, 66, P.blue, .4);
      if (t > 21.5) { over(() => rect(300, 830, 480, 26, P.yellow)); text('— MORGAN HOUSEL', W / 2, 1060, 38, P.pink, { w: 800, track: 3 }); }
    }
  }
}
// ---------- S3 · the research: control beats salary & degree ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  text('RESEARCH IN THE BOOK', W / 2, 300, 46, P.blue, { w: 900, track: 3 });
  if (t > 24.92) at(W / 2, 400, pop(24.92), () => stamp('1981', 0, 0, 52, P.blue, -.03));
  if (t > 26.3) at(W / 2, 520, pop(26.3), () => { text('ANGUS CAMPBELL', 0, 0, 52, P.violet, { w: 900, track: 2 }); text('psychologist · The Sense of Well-Being in America', 0, 48, 28, P.blue, { w: 600 }); });
  // three "predictor" ribbons — schematic, not data
  const rows = [['SALARY', P.blueM, 380, 29.4], ['DEGREE', P.blueM, 340, 29.6], ['SENSE OF CONTROL', P.yellow, 760, 31.44]];
  if (t > 28.63) {
    text('BEST SIGN OF HAPPINESS?', W / 2, 700, 40, P.pink, { w: 800, track: 2 });
    rows.forEach(([s, c, w, t0], i) => {
      const y = [830, 960, 1110][i]; const k = eo((t - t0) / .7);
      if (k <= 0) return;
      if (i === 2) { rrect(160, y - 50, w * k, 110, 16, c); text(s, 190, y + 20, 48, P.blue, { w: 900, align: 'left', track: 1 }); }
      else { rrect(160, y - 40, w * k, 84, 14, c); text(s, 190, y + 16, 40, P.paper, { w: 800, align: 'left', track: 2 }); }
    });
  }
  if (t > 31.44) at(870, 1110, pop(31.9), () => { rrect(-58, -58, 116, 116, 58, P.pink); text('#1', 0, 20, 56, P.paper, { w: 900 }); });
  if (t > 33.0) at(W / 2, 1300, pop(33.0), () => text('more dependable than salary or a degree', 0, 0, 36, P.blue, { w: 700 }));
  text('(illustration, not data)', W / 2, 1420, 26, P.blue, { w: 500 });
}
// ---------- S4 · savings = control: the jar, NO to a bad job, a month off ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  text('SAVINGS = CONTROL', W / 2, 320, 64, P.blue, { w: 900, track: 3 });
  // jar
  const fillK = eo((t - 37.0) / 1.4);
  g.save(); g.translate(280, 820);
  rrect(-150, -220, 300, 440, 40, P.paper);
  rect(-150 + 10, 210 - 380 * fillK, 280, 380 * fillK, P.yellow);
  for (let i = 0; i < 8 * fillK; i++) over(() => ring(-80 + (i % 3) * 80, 170 - Math.floor(i / 3) * 90, 30, 7, P.blueM));
  line([[-150, -220], [-150, 220], [150, 220], [150, -220]], 14, P.blue); rrect(-170, -260, 340, 46, 12, P.blue);
  g.restore();
  if (t > 36.91) at(280, 1110, pop(36.91), () => text('EMERGENCY FUND', 0, 0, 40, P.blue, { w: 900, track: 2 }));
  // say NO to a bad job
  if (t > 38.23) at(760, 620, pop(38.23), () => { rrect(-190, -110, 380, 220, 20, P.pink); text('BAD JOB', 0, -30, 44, P.paper, { w: 900, track: 2 }); text('stay till 11 pm', 0, 30, 32, P.paper, { w: 600 }); });
  if (t > 39.2) at(870, 760, pop(39.2, .25), () => stamp('NO', 0, 0, 72, P.blue, -.12));
  // a month's break (calendar)
  if (t > 40.96) at(760, 1040, pop(40.96), () => {
    rrect(-190, -130, 380, 260, 16, P.paper); rect(-190, -130, 380, 56, P.blue); text('1 MONTH OFF', 0, -88, 32, P.paper, { w: 800, track: 2 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) rect(-170 + c * 50, -50 + r * 44, 36, 30, P.yelT);
  });
  if (t > 41.4) at(W / 2, 1380, pop(41.4), () => title('FREEDOM TO CHOOSE', 0, 0, 72, P.blue, P.pink, 6, { w: 900 }));
}
// ---------- S4b · the catch: spending rises with every raise ----------
function s4b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1300, W, 200, P.pinkT);
  text('THE CATCH', W / 2, 320, 64, P.pink, { w: 900, track: 4 });
  const k = clamp((t - 43.54) / 2.0);
  // two staircases climbing together: income (blue) and spending (pink)
  for (let i = 0; i < 5; i++) {
    const kk = eo((k * 5 - i)); if (kk <= 0) continue;
    const x = 140 + i * 165, h = 120 + i * 120;
    rect(x, 1260 - h * kk, 70, h * kk, P.blue);
    over(() => rect(x + 60, 1260 - (h - 30) * kk, 70, (h - 30) * kk, P.pinkM));
  }
  rect(120, 1260, 860, 8, P.blue);
  if (t > 43.54) { text('RAISE', 220, 520, 44, P.blue, { w: 900, track: 2 }); text('SPENDING', 820, 520, 44, P.pink, { w: 900, track: 2 }); arrowUp(220, 680, 560, 14, P.blue); arrowUp(820, 680, 560, 14, P.pink); }
  if (t > 46.2) at(W / 2, 1400, pop(46.2), () => stamp('MORE MONEY ≠ FREE', 0, 0, 52, P.pink, .03));
}
// ---------- S5 · try today: your freedom number ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 990, 18, P.paper);
  for (let y = 520; y < 1400; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 950, P.pinkM);
  typeOn('IF MY INCOME STOPS,', 240, 600, 49.82, 54, P.blue, .6, { align: 'left', w: 900 });
  typeOn('MY SAVINGS LAST:', 240, 690, 51.35, 54, P.blue, .5, { align: 'left', w: 900 });
  if (t > 52.2) { typeOn('__ MONTHS', 240, 830, 52.2, 96, P.pink, .4, { align: 'left', w: 900 }); }
  if (t > 54.63) at(W / 2 + 30, 990, pop(54.63), () => stamp('= YOUR FREEDOM', 0, 0, 48, P.blue, -.02));
  if (t > 55.71) typeOn('PLAN: +1 MONTH', 240, 1220, 55.71, 64, P.violet, .6, { align: 'left', w: 900 });
  if (t > 56.9) at(860, 1320, pop(56.9), () => { rrect(-60, -60, 120, 120, 14, P.blue); line([[-30, 0], [-6, 26], [36, -30]], 16, P.yellow); });
}
// ---------- S6 · callback: MONEY BUYS BACK TIME (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  if (t > 57.97) at(W / 2, 330, pop(57.97), () => text('MONEY DOESN’T JUST BUY THINGS —', 0, 0, 40, P.blue, { w: 800, track: 2 }));
  const k = eio((t - 59.55) / 1.0), sp = 20 + 200 * (1 - k);
  const big = (s, y) => {
    over(() => text(s, W / 2, y, 124, P.blue, { w: 900, track: 3 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text(s, W / 2, y, 124, P.pinkM, { w: 900, track: 3 }); g.restore(); });
  };
  rrect(100, 400, 880, 430, 30, P.yellow);
  if (t > 59.55) { big('IT BUYS', 590); big('YOUR TIME', 760); }
  if (t > 61.24) at(W / 2, 1000, pop(61.24), () => text('WHICH DO YOU PICK?', 0, 0, 48, P.violet, { w: 900, track: 2 }));
  [['MORE SALARY', W / 2 - 250, P.pink, 62.25], ['MORE TIME', W / 2 + 255, P.blue, 62.95]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1330, pop(t0, .3), () => { rrect(-210, -60, 420, 120, 60, c); text(s, 0, 16, 44, P.paper, { w: 900, track: 2 }); }); });
  if (t > 62.95) title('or', W / 2 + 3, 1348, 46, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: 10.87, draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > 7.9 && t < 10.6) ? 14 * eo((t - 7.9) / 1.4) : 0 },
  { t0: 10.87, t1: 15.97, draw: s2, sweep: t => [1e5, -200 + ((t - 10.87) / .7) * 1500, 1e5] },
  { t0: 15.97, t1: 22.95, draw: s2b },
  { t0: 22.95, t1: 34.75, draw: s3 },
  { t0: 34.75, t1: 42.8, draw: s4, sweep: t => [1e5, -200 + ((t - 34.75) / .7) * 1500, 1e5] },
  { t0: 42.8, t1: 47.75, draw: s4b },
  { t0: 47.75, t1: 57.9, draw: s5 },
  { t0: 57.9, t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [1.47, 5.31, 9.70, 14.4, 16.85, 21.5, 24.92, 31.44, 39.2, 41.4, 46.2, 54.63, 56.9, 59.55, 62.25, 62.95];
const EV = [
  { t: 0.0, type: 'plate' }, { t: 10.87, type: 'plate' }, { t: 11.4, type: 'roller' }, { t: 34.75, type: 'roller' },
  ...[2.97, 3.6, 6.84, 7.6, 16.4, 18.95, 26.3, 28.63, 33.0, 36.91, 38.23, 40.96, 43.54, 51.35, 55.71, 57.97, 61.24].map(t => ({ t, type: 'pop' })),
  ...[3.1, 3.35, 3.6, 3.85, 4.1, 4.35].map(t => ({ t, type: 'tick' })),
  ...[19.95, 20.2, 20.5, 20.75, 21.05, 49.9, 50.2, 51.4, 51.7, 55.8, 56.1].map(t => ({ t, type: 'tick' })),
  { t: 1.47, type: 'stamp' }, { t: 5.31, type: 'stamp' }, { t: 9.70, type: 'stamp' }, { t: 14.4, type: 'stamp' }, { t: 24.92, type: 'stamp' },
  { t: 31.9, type: 'stamp' }, { t: 39.2, type: 'stamp' }, { t: 41.4, type: 'stamp' }, { t: 46.2, type: 'fall' }, { t: 54.63, type: 'stamp' }, { t: 56.9, type: 'stamp' },
  { t: 16.85, type: 'snap' }, { t: 31.44, type: 'snap' },
  { t: 59.55, type: 'meet' },
  ...[0, 10.87, 15.97, 22.95, 34.75, 42.8, 47.75, 57.9].map(t => ({ t, type: 'cut' })),
  { t: 64.2, type: 'end' },
];
window.FILM = { dur: DUR, ep: 7, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: 57.97, vo: VO };
})();
