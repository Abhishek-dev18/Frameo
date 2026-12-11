// One Page · The Psychology of Money (Morgan Housel) · EP 12/20 — "History is not a map: surprises keep coming"
// Idea (book ch. 12 "Surprise!"): history shows how people behave (fear, greed), not what happens next; the biggest
// events (Great Depression, WWII) had no precedent. Book's example: after 9/11 the Fed cut rates → cheap credit →
// a bubble → the 2008 crisis — one surprise sets up the next. The book quotes Stanford's Scott Sagan:
// "Things that have never happened before happen all the time." (the reel's one short attributed quote).
// Desi hook (ours): January 2020 — whose money plan said "the whole country stays at home"? Nobody's.
// Example (ours): dadi says the rain always comes in June — mostly true, but the one year it didn't decided the farmer's year.
// Catch (ours): history isn't useless — fear, greed, hurry never change; it just can't name the next event.
// Action (ours): add one line to your plan — "what if the never-before happens?" — and keep a little money aside you don't touch.
// Callback (ours): history is a rear-view mirror, not a GPS. Full three-plate overprint only there.
// Plates: Blue = careful / old world, Pink = you / risk, Yellow = the book's idea (rolls in at part 2). No towers drawn for 9/11.
// Voice: content/books/money-12/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 70.6;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'In January 2020,'], [1.89, 'whose money plan said:'], [3.54, '“the whole country will stay at home”?'],
  [5.36, 'Nobody’s.'], [6.18, 'Yet that’s exactly what happened.'], [7.23, 'So can old data'], [8.61, 'tell you the future?'],
  [10.46, 'Morgan Housel’s book, The Psychology of Money, says:'], [13.76, 'history is not a map.'],
  [15.75, 'It shows how people behave —'], [18.29, 'not what will happen next.'],
  [19.91, 'The book’s example:'], [21.01, 'after 9/11, interest rates fell,'], [23.16, 'cheap loans,'], [24.18, 'then a bubble,'],
  [24.99, 'and the 2008 crisis.'], [26.81, 'One surprise'], [27.95, 'brings the next one.'],
  [29.35, 'Like Dadi says:'], [30.64, 'the rain always comes in June.'], [32.62, 'And mostly, it does.'],
  [33.85, 'But the year it didn’t,'], [35.20, 'the farmer’s whole year'], [36.66, 'was decided by that one thing.'],
  [38.20, 'The book quotes Stanford’s Scott Sagan:'], [41.40, '“Things that have never happened before'], [42.96, 'happen all the time.”'],
  [44.18, 'But here’s the catch:'], [45.35, 'history isn’t useless.'], [46.66, 'Fear, greed, hurry —'], [48.50, 'these never change.'],
  [49.79, 'It just can’t tell you the next event.'],
  [52.03, 'Try this today: add one line to your plan:'], [54.93, '“What if something happens'], [56.30, 'that has never happened before?”'],
  [57.90, 'And for that,'], [58.97, 'keep a little money aside'], [60.44, 'that you don’t touch.'],
  [62.16, 'History is a rear-view mirror,'], [64.08, 'not a GPS. Tell me in the comments:'], [65.10, 'do you go by old data,'],
  [66.08, 'or keep room for surprises?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };

function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function dashRect(x, y, w, h, c, lw = 6) { g.setLineDash([22, 16]); g.beginPath(); g.roundRect(x, y, w, h, 18); g.lineWidth = lw; g.strokeStyle = inkA(c); g.stroke(); g.setLineDash([]); }
function arrowDown(x, y, len, c) { line([[x, y], [x, y + len]], 10, c); poly([[x - 22, y + len - 6], [x + 22, y + len - 6], [x, y + len + 22]], c); }
// a tear-off wall calendar page
function calendar(x, y, w, h, month, year, c) {
  rrect(x - w / 2, y - h / 2, w, h, 16, P.paper); rect(x - w / 2, y - h / 2, w, h * .34, c);
  for (let i = 0; i < 4; i++) circle(x - w * .3 + i * w * .2, y - h / 2 + 10, 12, P.blue);
  text(month, x, y - h / 2 + h * .25, h * .17, P.paper, { w: 900, track: 4 });
  text(year, x, y + h * .28, h * .32, c, { w: 900, track: 2 });
}
// a little house with a closed door and a lit window
function house(x, y, s, c, face) {
  g.save(); g.translate(x, y); g.scale(s, s);
  poly([[-110, -120], [0, -210], [110, -120]], P.pink); rect(-95, -120, 190, 160, c);
  rect(-30, -40, 60, 80, P.blue); rrect(30, -100, 52, 46, 6, P.yellow);
  if (face) circle(56, -78, 12, P.skin);
  g.restore();
}
function cloud(x, y, s, c) { circle(x - 50 * s, y, 44 * s, c); circle(x + 10 * s, y - 24 * s, 56 * s, c); circle(x + 66 * s, y + 4 * s, 40 * s, c); rect(x - 60 * s, y, 140 * s, 40 * s, c); }
function sun(x, y, r, t) { circle(x, y, r, P.yellow); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + twos(t) * .3; line([[x + Math.cos(a) * (r + 18), y + Math.sin(a) * (r + 18)], [x + Math.cos(a) * (r + 60), y + Math.sin(a) * (r + 60)]], 12, P.red); } }
function chainBox(x, y, w, s, c, tc = P.paper) { rrect(x - w / 2, y - 52, w, 104, 52, c); text(s, x, y + 16, 44, tc, { w: 900, track: 2 }); }
// a car rear-view mirror (generic)
function mirror(x, y, w, h) { rect(x - 10, y - h / 2 - 90, 20, 100, P.blue); rrect(x - w / 2 - 18, y - h / 2 - 18, w + 36, h + 36, h / 2 + 18, P.blue); rrect(x - w / 2, y - h / 2, w, h, h / 2, P.blueT); }
function pin(x, y, s, c) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.arc(0, -70, 50, Math.PI * .8, Math.PI * 2.2); g.lineTo(0, 0); g.closePath(); fill(c); circle(0, -70, 20, P.paper); g.restore(); }

// ---------- S1 · hook: January 2020 — whose money plan said "whole country at home"? ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  if (t < T(6.18)) {
    at(250, 430, pop(T(0.1)), () => calendar(0, 0, 300, 270, 'JANUARY', '2020', P.blue));
    if (t > T(1.89)) {
      at(730, 830, pop(T(1.89)), () => {
        rrect(-280, -380, 560, 760, 18, P.paper); rect(-280, -380, 560, 90, P.pink);
        text('MY MONEY PLAN', 0, -320, 44, P.paper, { w: 900, track: 3 });
        [['SALARY', -200], ['EMI', -90], ['TRIP IN MAY', 20]].forEach(([s, yy], i) => { text(s, -220, yy, 44, P.blue, { w: 800, align: 'left' }); check(210, yy - 14, .9, P.blue); });
        dashRect(-250, 110, 500, 110, P.pinkM, 5);
        text('?', 0, 190, 70, P.pinkM, { w: 900 });
      });
    }
    if (t > T(3.54)) at(540, 1330, pop(T(3.54)), () => { rrect(-430, -90, 860, 180, 24, P.blue); text('“WHOLE COUNTRY', 0, -12, 50, P.paper, { w: 900, track: 2 }); text('STAYS AT HOME”', 0, 56, 50, P.paper, { w: 900, track: 2 }); });
    if (t > T(5.36)) at(700, 1000, pop(T(5.36)), () => stamp('NOBODY’S', 0, 0, 80, P.pink, -.08));
    return;
  }
  if (t < T(7.23)) {
    // the lockdown happened: a street of houses, everyone at the window
    rect(0, 1150, W, 330, P.blueM);
    for (let i = 0; i < 4; i++) layer(() => house(160 + i * 253, 1160, 1.05, i % 2 ? P.blueM : P.blue, true));
    at(W / 2, 560, pop(T(6.18)), () => title('IT HAPPENED.', 0, 0, 100, P.blue, P.pink, 6, { w: 900 }));
    return;
  }
  // old data → the future is a question mark
  rrect(90, 330, 900, 640, 26, P.paper);
  text('OLD DATA', 300, 420, 40, P.blue, { w: 900, track: 3 });
  const pts = []; for (let i = 0; i <= 24; i++) pts.push([130 + i * 18, 860 - i * 11 + 34 * Math.sin(i * 1.1)]);
  line(pts, 12, P.blue);
  g.setLineDash([18, 16]); line([[562, 596], [950, 420]], 8, P.pinkM); g.setLineDash([]);
  rect(560, 360, 6, 580, P.blueT);
  text('FUTURE', 780, 420, 40, P.pink, { w: 900, track: 3 });
  at(800, 700, pop(T(7.6)), () => text('?', 0, 60, 220, P.pink, { w: 900 }));
  if (t > T(8.61)) { at(W / 2, 1140, pop(T(8.61)), () => title('CAN IT PREDICT', 0, 0, 80, P.blue, P.pink, 6, { w: 900 })); at(W / 2, 1260, pop(T(8.9)), () => title('THE FUTURE?', 0, 0, 92, P.blue, P.pink, 6, { w: 900 })); }
}
// ---------- S2 · the idea (Yellow rolls in): history is not a map + the book's 9/11 chain ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(13.76)) {
    const k = eo((t - T(10.46)) / .6);
    g.save(); g.translate(W / 2, 820 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 380, 40, P.blue, { w: 800, track: 4 });
    return;
  }
  if (t < T(19.91)) {
    // a folded map card with a cross: HISTORY ≠ MAP
    at(W / 2, 560, pop(T(13.76)), () => {
      g.save(); g.rotate(-.04);
      poly([[-300, -200], [-100, -160], [100, -200], [300, -160], [300, 200], [100, 160], [-100, 200], [-300, 160]], P.blueT);
      rect(-102, -160, 4, 360, P.blueM); rect(98, -200, 4, 360, P.blueM);
      g.setLineDash([16, 14]); line([[-240, 120], [-120, 20], [0, 60], [120, -60], [230, -100]], 8, P.blue); g.setLineDash([]);
      circle(230, -100, 18, P.pink);
      g.restore();
      cross(0, 0, 4.2, P.pink);
    });
    at(W / 2, 880, pop(T(14.3)), () => title('HISTORY ≠ MAP', 0, 0, 92, P.blue, P.pink, 6, { w: 900 }));
    if (t > T(15.75)) at(W / 2, 1100, pop(T(15.75)), () => { rrect(-430, -70, 860, 140, 70, P.blue); text('SHOWS: HOW PEOPLE BEHAVE', 0, 16, 42, P.paper, { w: 900, track: 1 }); });
    if (t > T(18.29)) at(W / 2, 1290, pop(T(18.29)), () => { rrect(-430, -70, 860, 140, 70, P.paper); text('NOT: WHAT COMES NEXT', 0, 16, 44, P.pink, { w: 900, track: 1 }); cross(360, 0, .9, P.pink); });
    return;
  }
  // the book's example: one surprise sets up the next
  text('THE BOOK’S EXAMPLE', W / 2, 310, 44, P.blue, { w: 900, track: 4 });
  const steps = [['9/11 · 2001', T(20.1), P.blue], ['RATES CUT', T(21.9), P.blueM], ['CHEAP LOANS', T(23.16), P.pinkM], ['BUBBLE', T(24.18), P.pink], ['2008 CRISIS', T(24.99), P.violet]];
  steps.forEach(([s, t0, c], i) => {
    if (t < t0) return;
    const y = 430 + i * 196;
    at(W / 2, y, pop(t0), () => chainBox(0, 0, 560, s, c, c === P.blueM || c === P.pinkM ? P.blue : P.paper));
    if (i > 0) arrowDown(W / 2, y - 140, 50, P.blue);
  });
  if (t > T(24.18) && t < T(24.99)) { const r = 90 + 40 * eo((t - T(24.18)) / .7); over(() => ring(860, 1018, r, 10, P.pinkM)); }
  if (t > T(26.81)) at(W / 2, 1420, pop(T(26.81)), () => stamp('1 SURPRISE → THE NEXT', 0, 0, 46, P.pink, -.03));
}
// ---------- S3 · desi example: "rain always comes in June" — the one year it didn't ----------
function s3(t, lt) {
  tNow = t;
  if (t < T(33.85)) {
    rect(0, 200, W, 1300, P.blueT);
    rect(0, 1250, W, 230, P.green);
    layer(() => person(250, 1300, 1.1, P.blue, { glasses: true, smile: true, arm: .9, hair: P.blueM, bob: Math.sin(twos(t) * 5) * 3 }));
    at(640, 560, pop(T(29.6)), () => bubble(0, 0, 680, 210, 1, P.blue, 52, -1));
    if (t > T(29.6)) { text('RAIN ALWAYS', 640, 530, 56, P.blue, { w: 900, track: 2 }); text('COMES IN JUNE', 640, 600, 56, P.blue, { w: 900, track: 2 }); }
    if (t > T(30.64)) {
      at(780, 900, pop(T(30.64)), () => calendar(0, 0, 300, 260, 'JUNE', 'RAIN', P.blue));
      for (let i = 0; i < 10; i++) { const yy = ((twos(t) * 500 + i * 97) % 300); line([[560 + i * 45, 1000 + yy], [550 + i * 45, 1030 + yy]], 6, P.blue); }
    }
    if (t > T(32.62)) at(780, 1150, pop(T(32.62)), () => { rrect(-230, -60, 460, 120, 60, P.blue); text('MOST YEARS', -40, 16, 40, P.paper, { w: 900, track: 2 }); check(160, 0, .8, P.yellow); });
    return;
  }
  // the dry year
  rect(0, 200, W, 1300, P.yelT);
  rect(0, 1150, W, 330, P.red);
  for (let i = 0; i < 7; i++) line([[80 + i * 150, 1180], [120 + i * 150, 1260], [90 + i * 150, 1330], [140 + i * 150, 1420]], 8, P.pink);
  sun(780, 520, 120, t);
  at(300, 470, pop(T(33.85)), () => { calendar(0, 0, 300, 260, 'JUNE', '0 mm', P.pink); });
  layer(() => person(220, 1200, 1.05, P.pink, { mouth: 'o', arm: 2.4, armR: 2.4, bob: 0 }));
  if (t > T(35.20)) at(650, 830, pop(T(35.20)), () => title('ONE YEAR', 0, 0, 96, P.blue, P.pink, 6, { w: 900 }));
  if (t > T(36.66)) at(650, 960, pop(T(36.66)), () => stamp('DECIDED IT ALL', 0, 0, 56, P.pink, -.04));
}
// ---------- S4 · the quote + the catch: behaviour repeats, events don't ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(44.18)) {
    rrect(90, 330, 900, 900, 30, P.blueT);
    text('“', 200, 560, 260, P.pink, { w: 900 });
    at(W / 2, 450, pop(T(38.4)), () => text('QUOTED IN THE BOOK', 0, 0, 36, P.blue, { w: 800, track: 4 }));
    typeOn('THINGS THAT HAVE', 160, 660, T(41.40), 72, P.blue, .5, { align: 'left', w: 900 });
    typeOn('NEVER HAPPENED', 160, 760, T(41.9), 72, P.pink, .5, { align: 'left', w: 900 });
    typeOn('BEFORE HAPPEN', 160, 860, T(42.96), 72, P.blue, .45, { align: 'left', w: 900 });
    typeOn('ALL THE TIME.”', 160, 960, T(43.4), 72, P.blue, .45, { align: 'left', w: 900 });
    if (t > T(38.9)) at(W / 2, 1140, pop(T(38.9)), () => text('— SCOTT SAGAN, STANFORD', 0, 0, 40, P.violet, { w: 800, track: 2 }));
    return;
  }
  text('THE CATCH', W / 2, 320, 64, P.pink, { w: 900, track: 4 });
  at(W / 2, 460, pop(T(45.35)), () => title('HISTORY ≠ USELESS', 0, 0, 70, P.blue, P.pink, 5, { w: 900 }));
  [['FEAR', 250, T(46.66), P.blue], ['GREED', 540, T(47.2), P.pink], ['HURRY', 830, T(47.7), P.violet]].forEach(([s, x, t0, c]) => { if (t > t0) at(x, 680, pop(t0), () => stamp(s, 0, 0, 46, c, (x - 540) / 3000)); });
  if (t > T(48.50)) at(W / 2, 830, pop(T(48.50)), () => { rrect(-330, -60, 660, 120, 60, P.yellow); text('NEVER CHANGE', -40, 18, 50, P.blue, { w: 900, track: 3 }); check(250, 0, .9, P.blue); });
  if (t > T(49.79)) {
    at(W / 2, 1180, pop(T(49.79)), () => {
      rrect(-330, -190, 660, 330, 26, P.pinkT);
      text('THE NEXT EVENT', 0, -110, 44, P.violet, { w: 900, track: 2 });
      text('?', 0, 90, 200, P.pink, { w: 900 });
    });
    if (t > T(50.6)) at(W / 2 + 250, 1330, pop(T(50.6)), () => stamp('CAN’T TELL', 0, 0, 40, P.blue, -.08));
  }
}
// ---------- S5 · try today: one "never-before" line in the plan + money you don't touch ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 560, 18, P.paper);
  for (let y = 520; y < 970; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 520, P.pinkM);
  text('MY PLAN', 240, 510, 44, P.blue, { w: 900, track: 3, align: 'left' });
  text('+ SALARY  + EMI  + GOALS', 240, 590, 38, P.blueM, { w: 800, track: 1, align: 'left' });
  typeOn('+ WHAT IF THE', 240, 720, T(54.93), 58, P.pink, .5, { align: 'left', w: 900 });
  typeOn('NEVER-BEFORE', 240, 800, T(55.6), 58, P.pink, .5, { align: 'left', w: 900 });
  typeOn('HAPPENS?', 240, 880, T(56.30), 58, P.pink, .4, { align: 'left', w: 900 });
  if (t > T(57.90)) {
    // an envelope set aside; notes slide in; DON'T TOUCH tag
    at(540, 1240, pop(T(57.90)), () => {
      const k = eio((tNow - T(58.97)) / 1.0);
      for (let i = 0; i < 3; i++) note(-40 + i * 30, -150 + 120 * k - i * 10, 200, 90, (i - 1) * .1, P.blueM);
      rrect(-220, -110, 440, 230, 16, P.blue); poly([[-220, -110], [0, 20], [220, -110]], P.violet);
      text('SET ASIDE', 0, 90, 34, P.paper, { w: 900, track: 3 });
    });
    if (t > T(60.44)) at(800, 1140, pop(T(60.44)), () => stamp('DON’T TOUCH', 0, 0, 40, P.pink, .1));
  }
}
// ---------- S6 · callback: REAR-VIEW MIRROR, NOT A GPS (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  // mirror showing the road behind (history)
  at(W / 2, 470, pop(T(62.2)), () => {
    mirror(0, 0, 640, 260);
    g.save(); g.beginPath(); g.roundRect(-320, -130, 640, 260, 130); g.clip();
    poly([[-60, 130], [60, 130], [14, -60], [-14, -60]], P.yelT);
    for (let i = 0; i < 4; i++) rect(-4, 110 - i * 50, 8, 26 - i * 5, P.blue);
    text('HISTORY', 0, -76, 40, P.blue, { w: 900, track: 4 });
    g.restore();
  });
  const k = eio((t - T(62.6)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(62.6)) {
    over(() => text('REAR-VIEW MIRROR,', W / 2, 800, 82, P.pink, { w: 900, track: 2 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('REAR-VIEW MIRROR,', W / 2, 800, 82, P.blueM, { w: 900, track: 2 }); g.restore(); });
    over(() => rect(120, 830, 840, 26, P.yellow));
  }
  if (t > T(64.08)) {
    at(W / 2 - 120, 990, pop(T(64.08)), () => { title('NOT A GPS', 0, 0, 90, P.blue, P.pink, 6, { w: 900 }); });
    at(W / 2 + 320, 1000, pop(T(64.4)), () => { pin(0, 20, 1, P.blue); cross(0, -40, 1.8, P.pink); });
  }
  [['OLD DATA', W / 2 - 250, P.blue, T(65.10)], ['ROOM FOR SURPRISE', W / 2 + 230, P.pink, T(66.08)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1300, pop(t0, .3), () => { const w = measure(s, 36, 900, 1) + 60; rrect(-w / 2, -55, w, 110, 55, c); text(s, 0, 14, 36, P.paper, { w: 900, track: 1 }); }); });
  if (t > T(66.08)) title('or', W / 2 - 50, 1316, 44, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(10.46), draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > T(7.23) && t < T(8.5)) ? 14 * eo((t - T(7.23)) / 1.3) : 0 },
  { t0: T(10.46), t1: T(29.35), draw: s2, sweep: t => [1e5, -200 + ((t - T(10.46)) / .7) * 1500, 1e5] },
  { t0: T(29.35), t1: T(38.20), draw: s3 },
  { t0: T(38.20), t1: T(52.03), draw: s4 },
  { t0: T(52.03), t1: T(62.16), draw: s5, sweep: t => [1e5, -200 + ((t - T(52.03)) / .7) * 1500, 1e5] },
  { t0: T(62.16), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(5.36), T(6.18), T(8.61), T(14.3), T(24.99), T(26.81), T(33.85), T(36.66), T(41.40), T(45.35), T(48.50), T(50.6), T(60.44), T(62.6), T(64.08), T(66.08)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(10.46), type: 'plate' }, { t: T(10.74), type: 'roller' }, { t: T(52.03), type: 'roller' },
  ...[0.1, 1.89, 3.54, 7.6, 13.76, 15.75, 18.29, 20.1, 21.9, 23.16, 24.18, 29.6, 30.64, 32.62, 35.20, 38.4, 38.9, 46.66, 47.2, 47.7, 49.79, 57.90, 62.2, 64.4, 65.10].map(v => ({ t: T(v), type: 'pop' })),
  ...[41.4, 41.6, 41.9, 42.1, 42.96, 43.2, 43.4, 43.6, 54.93, 55.2, 55.6, 55.9, 56.3, 56.5].map(v => ({ t: T(v), type: 'tick' })),
  ...[5.36, 6.18, 8.61, 14.3, 24.99, 26.81, 36.66, 45.35, 48.50, 50.6, 60.44, 64.08].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(24.99), type: 'fall' }, { t: T(58.97), type: 'snap' },
  { t: T(62.6), type: 'meet' },
  ...[0, 6.18, 7.23, 10.46, 13.76, 19.91, 29.35, 33.85, 38.20, 44.18, 52.03, 62.16].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 69.7, type: 'end' },
];
window.FILM = { dur: DUR, ep: 12, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(62.16), vo: VO };
})();
