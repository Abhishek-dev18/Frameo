// One Page · The Psychology of Money (Morgan Housel) · EP 09/20 — "Wealth is what you don't see"
// Idea (book ch. 9): rich = current income you can see (cars, phones, parties); wealth = income NOT spent — the car not
// bought, the upgrade skipped, money quietly saved. We can't see other people's wealth, only their spending, so we learn
// to spend by watching others, not to save. One attributed quote: the chapter title "Wealth is what you don't see."
// Desi hook (ours): neighbour with a new SUV, new phone, weekend parties vs chacha with an old scooter — who is wealthier?
// Action (ours): skip one show-off purchase this month, move that money to a separate account.
// Plates: Blue = the careful world / chacha / savings, Pink = you / spending, Yellow = the book's idea (rolls in at part 2).
// Full three-plate overprint only in the callback (SEEN = SPENDING / UNSEEN = WEALTH).
// Voice: content/books/money-09/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 67.0;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'The neighbour: new SUV, new phone, a party every weekend.'], [3.91, 'Everyone says: so rich!'], [5.81, 'And your chacha?'],
  [6.94, 'An old scooter,'], [7.9, 'simple clothes.'], [8.92, 'So who is really wealthier?'],
  [10.81, 'Morgan Housel’s book,'], [12.31, 'The Psychology of Money,'], [13.99, 'says:'], [14.75, 'rich and wealthy'], [16.12, 'are different things.'],
  [17.08, 'Rich means'], [18.01, 'today’s income —'], [19.35, 'the kind you can see.'], [19.89, 'Wealth means'], [20.82, 'money that was never spent.'],
  [22.7, 'In Housel’s words:'], [24.0, '“Wealth is what you don’t see.”'],
  [25.69, 'Wealth is the car'], [27.24, 'you didn’t buy.'], [28.54, 'The phone upgrade you skipped.'], [30.82, 'The money'], [31.66, 'sitting quietly in the bank.'],
  [33.51, 'An SUV on EMI is easy to see,'], [35.34, 'but the wealth behind it'], [36.84, 'may be zero.'],
  [37.9, 'The catch:'], [39.1, 'we can’t see other people’s wealth,'], [40.97, 'only their spending.'], [42.4, 'So we learn to spend by watching,'], [44.63, 'not to save.'],
  [45.56, 'And if you show off'], [46.63, 'everything you earn,'], [47.78, 'wealth never gets built.'],
  [49.06, 'Try this today:'], [50.43, 'this month, skip one show-off expense,'], [53.57, 'and put that money in a separate account.'], [55.9, 'That’s your invisible wealth.'],
  [57.59, 'What you see'], [58.64, 'is spending.'], [59.57, 'What you don’t see'], [60.58, 'is wealth.'], [61.39, 'Tell me in the comments:'], [62.24, 'looks rich, or quietly wealthy?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };

// a generic SUV (side view, boxy, no make, no badge)
function suv(x, y, s, body, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s);
  g.beginPath(); g.moveTo(-300, 40); g.lineTo(-300, -60); g.lineTo(-250, -90); g.lineTo(-170, -96); g.lineTo(-120, -200); g.lineTo(190, -200);
  g.lineTo(240, -100); g.lineTo(300, -86); g.lineTo(306, 40); g.closePath(); fill(body);
  rect(-104, -184, 130, 80, P.paper); rect(44, -184, 130, 80, P.paper);
  rect(-120, -222, 300, 14, o.rack || P.blue);
  rect(-280, -50, 560, 10, P.paper); rrect(276, -70, 26, 18, 6, P.paper);
  for (const wx of [-180, 190]) { circle(wx, 40, 66, P.paper); circle(wx, 40, 56, P.blue); circle(wx, 40, 22, P.paper); }
  g.restore();
}
// an old scooter (generic)
function scooter(x, y, s, body) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-170, 20); g.quadraticCurveTo(-190, -90, -90, -100); g.lineTo(40, -100); g.lineTo(60, 20); g.closePath(); fill(body);
  rrect(-150, -130, 150, 34, 16, P.blue);                               // seat
  line([[60, 20], [120, -180]], 22, body); line([[90, -180], [160, -180]], 14, P.blue);   // stem + handle
  rrect(80, -90, 70, 110, 20, body);                                    // leg shield
  for (const wx of [-120, 120]) { circle(wx, 40, 48, P.paper); circle(wx, 40, 40, P.blue); circle(wx, 40, 14, P.paper); }
  g.restore();
}
function phone(x, y, s, c) { g.save(); g.translate(x, y); g.scale(s, s); rrect(-50, -90, 100, 180, 16, c); rect(-40, -74, 80, 136, P.paper); circle(0, 76, 7, P.paper); g.restore(); }
function bag(x, y, s, c) { g.save(); g.translate(x, y); g.scale(s, s); ring(0, -70, 30, 9, c); poly([[-60, -60], [60, -60], [70, 70], [-70, 70]], c); g.restore(); }
function eye(x, y, s, c, shut) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (shut) { line([[-60, 0], [-30, 16], [30, 16], [60, 0]], 9, c); for (const dx of [-36, 0, 36]) line([[dx, 16], [dx * 1.2, 34]], 7, c); }
  else { g.beginPath(); g.moveTo(-64, 0); g.quadraticCurveTo(0, -60, 64, 0); g.quadraticCurveTo(0, 60, -64, 0); g.closePath(); fill(c); circle(0, 0, 26, P.paper); circle(0, 0, 13, c); }
  g.restore();
}
function dashRect(x, y, w, h, c, lw = 6) { g.setLineDash([22, 16]); g.beginPath(); g.roundRect(x, y, w, h, 18); g.lineWidth = lw; g.strokeStyle = inkA(c); g.stroke(); g.setLineDash([]); }
function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function sparkle(x, y, r, c) { poly([[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], c); }
// a bank / savings box (generic): body + slot; fill 0..1 shows coins inside
function vault(x, y, w, h, c, fillK) {
  rrect(x - w / 2, y - h / 2, w, h, 24, c); rrect(x - w / 2 + 18, y - h / 2 + 18, w - 36, h - 36, 14, P.paper);
  const fh = (h - 60) * clamp(fillK); if (fh > 0) rect(x - w / 2 + 30, y + h / 2 - 30 - fh, w - 60, fh, P.yelT);
  const n = Math.floor(clamp(fillK) * 6); for (let i = 0; i < n; i++) coin(x - w / 2 + 70 + (i % 3) * ((w - 140) / 2), y + h / 2 - 70 - Math.floor(i / 3) * 70, 30);
  rect(x - 60, y - h / 2 - 6, 120, 14, P.paper);
}

// ---------- S1 · hook: the neighbour looks rich; chacha with an old scooter (Blue + Pink) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 640, P.pinkT); rect(0, 840, W, 660, P.blueT); rect(0, 836, W, 8, P.paper);
  text('NEIGHBOUR', 70, 290, 40, P.pink, { w: 800, track: 4, align: 'left' });
  layer(() => person(170, 800, .78, P.pink, { arm: 1.3, smile: true, bob: twos(t) > 1 ? Math.sin(twos(t) * 6) * 4 : 0 }));
  if (t > T(0.6)) at(560, 760, pop(T(0.6)), () => layer(() => suv(0, 0, .72, P.pink)));
  if (t > T(1.6)) at(250, 560, pop(T(1.6)), () => phone(0, 0, .55, P.violet));
  if (t > T(2.5)) { at(880, 330, pop(T(2.5)), () => stamp('PARTY!', 0, 0, 40, P.violet, .06)); for (let i = 0; i < 4; i++) sparkle(420 + i * 150, 380 + (i % 2) * 50, 18 + 5 * Math.sin(twos(t) * 8 + i), P.pink); }
  if (t > T(3.91)) [[470, 470], [800, 520]].forEach(([x, y], i) => at(x, y, pop(T(3.91) + i * .2), () => bubble(0, 0, 260, 80, 'SO RICH!', P.pink, 40, i ? 1 : -1)));
  if (t > T(5.81)) {
    text('CHACHA', 70, 930, 40, P.blue, { w: 800, track: 4, align: 'left' });
    layer(() => person(850, 1440, .78, P.blue, { moustache: true, glasses: true, flip: true }));
    if (t > T(6.94)) at(380, 1370, pop(T(6.94)), () => layer(() => scooter(0, 0, 1.0, P.blueM)));
    if (t > T(7.9)) at(380, 1060, pop(T(7.9)), () => text('OLD · SIMPLE', 0, 0, 46, P.blue, { w: 800, track: 3 }));
  }
  if (t > T(8.92)) { rect(0, 760, W, 170, P.paper); at(W / 2, 870, pop(T(8.92)), () => title('WHO’S WEALTHIER?', 0, 0, 80, P.blue, P.pink, 6, { w: 900 })); }
}
// ---------- S2 · the idea: Yellow arrives with the book — rich vs wealthy ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(14.75)) {
    const k = eo((t - T(10.85)) / .6);
    g.save(); g.translate(W / 2, 800 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 360, 40, P.blue, { w: 800, track: 4 });
    return;
  }
  // two columns: RICH (seen) vs WEALTHY (unseen)
  rect(W / 2 - 4, 330, 8, 820, P.paper);
  at(270, 340, pop(T(14.75)), () => title('RICH', 0, 0, 84, P.blue, P.pink, 6, { w: 900 }));
  at(810, 340, pop(T(15.2)), () => title('WEALTHY', 0, 0, 84, P.pink, P.blue, 6, { w: 900 }));
  if (t > T(16.12)) at(W / 2, 450, pop(T(16.12)), () => stamp('NOT THE SAME', 0, 0, 38, P.violet, -.02));
  if (t > T(17.08)) {
    at(270, 660, pop(T(17.08)), () => eye(0, 0, 1.3, P.pink));
    if (t > T(18.01)) at(270, 860, pop(T(18.01)), () => { text('INCOME', 0, 0, 52, P.pink, { w: 900, track: 2 }); text('TODAY', 0, 60, 52, P.pink, { w: 900, track: 2 }); });
    if (t > T(19.35)) at(270, 1050, pop(T(19.35)), () => text('YOU SEE IT', 0, 0, 40, P.blue, { w: 800, track: 3 }));
  }
  if (t > T(19.89)) {
    at(810, 660, pop(T(19.89)), () => { dashRect(-130, -110, 260, 220, P.blue); eye(0, 0, 1.3, P.blue, true); });
    if (t > T(20.82)) at(810, 860, pop(T(20.82)), () => { text('MONEY', 0, 0, 52, P.blue, { w: 900, track: 2 }); text('NOT SPENT', 0, 60, 52, P.blue, { w: 900, track: 2 }); });
    if (t > T(21.6)) at(810, 1050, pop(T(21.6)), () => text('HIDDEN', 0, 0, 40, P.pink, { w: 800, track: 3 }));
  }
  if (t > T(22.7)) {
    rrect(70, 1180, 940, 270, 26, P.paper);
    text('MORGAN HOUSEL:', W / 2, 1250, 36, P.violet, { w: 800, track: 3 });
    if (t > T(24.0)) at(W / 2, 1350, pop(T(24.0)), () => title('“WEALTH IS WHAT', 0, 0, 58, P.blue, P.pink, 5, { w: 900 }));
    if (t > T(24.4)) at(W / 2, 1420, pop(T(24.4)), () => title('YOU DON’T SEE.”', 0, 0, 58, P.blue, P.pink, 5, { w: 900 }));
  }
}
// ---------- S3 · examples: the car not bought, the upgrade skipped, money in the bank — vs the SUV on EMI ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(33.51)) {
    text('WEALTH LOOKS LIKE…', W / 2, 300, 48, P.blue, { w: 800, track: 3 });
    // row 1: the car you didn't buy (a ghost tint, dashed frame)
    at(W / 2, 560, pop(T(25.69)), () => { dashRect(-430, -200, 860, 320, P.blue); suv(0, 40, .62, P.blueT, { rack: P.blueT }); });
    if (t > T(27.24)) at(W / 2 + 250, 420, pop(T(27.24)), () => stamp('NOT BOUGHT', 0, 0, 40, P.pink, .05));
    // row 2: the phone upgrade skipped
    if (t > T(28.54)) at(300, 960, pop(T(28.54)), () => { phone(-80, 0, .9, P.blueT); text('→', 20, 20, 70, P.blue, { w: 900 }); phone(140, 0, .9, P.pinkT); });
    if (t > T(29.6)) at(300, 1150, pop(T(29.6)), () => { text('UPGRADE', 0, 0, 40, P.blue, { w: 800, track: 2 }); text('SKIPPED', 0, 50, 40, P.pink, { w: 800, track: 2 }); });
    // row 3: money quietly in the bank
    if (t > T(30.82)) at(780, 980, pop(T(30.82)), () => vault(0, 0, 340, 300, P.blue, (tNow - T(30.82)) / 2.4));
    if (t > T(31.66)) at(780, 1200, pop(T(31.66)), () => text('QUIETLY SAVED', 0, 0, 40, P.blue, { w: 800, track: 2 }));
    if (t > T(32.4)) [[300, 1360], [780, 1360]].forEach(([x, y], i) => at(x, y, pop(T(32.4) + i * .2), () => text('YOU CAN’T SEE IT', 0, 0, 34, P.violet, { w: 800, track: 2 })));
  } else {
    rect(0, 1150, W, 350, P.blueT);
    text('EASY TO SEE', W / 2, 330, 52, P.pink, { w: 800, track: 4 });
    layer(() => suv(W / 2, 1000, 1.25, P.pink));
    for (let i = 0; i < 3; i++) sparkle(330 + i * 220, 650 - (i % 2) * 40, 24 + 6 * Math.sin(twos(t) * 9 + i), P.pink);
    at(820, 520, pop(T(33.9)), () => stamp('EMI × 60', 0, 0, 44, P.violet, .05));
    if (t > T(35.34)) at(W / 2, 1300, pop(T(35.34)), () => text('WEALTH BEHIND IT:', 0, 0, 48, P.blue, { w: 800, track: 2 }));
    if (t > T(36.84)) at(W / 2, 1420, pop(T(36.84)), () => title('ZERO?', 0, 0, 92, P.blue, P.pink, 6, { w: 900 }));
  }
}
// ---------- S4 · the catch: we only see spending, so we learn to spend ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1240, W, 260, P.pinkT);
  text('THE CATCH', W / 2, 320, 64, P.pink, { w: 900, track: 4 });
  // what we see of someone else: spending (visible) vs saving (a closed box)
  if (t > T(39.1)) {
    at(290, 560, pop(T(39.1)), () => { eye(0, 0, 1.0, P.pink); });
    at(790, 560, pop(T(39.4)), () => { dashRect(-170, -110, 340, 220, P.blue); text('?', 0, 30, 110, P.blue, { w: 900 }); });
    if (t > T(40.97)) at(290, 760, pop(T(40.97)), () => { bag(-80, 0, .9, P.pink); bag(70, 10, .75, P.violet); });
    if (t > T(40.97)) at(290, 920, pop(T(41.3)), () => { text('SPENDING', 0, 0, 46, P.pink, { w: 900, track: 2 }); check(150 + 30, -16, 1, P.blue); });
    if (t > T(39.6)) at(790, 920, pop(T(39.6)), () => { text('SAVING', 0, 0, 46, P.blue, { w: 900, track: 2 }); cross(140, -16, 1, P.pink); });
  }
  if (t > T(42.4) && t < T(45.56)) {
    at(W / 2, 1110, pop(T(42.4)), () => stamp('WE COPY THE SPENDING', 0, 0, 44, P.violet, -.02));
    if (t > T(44.63)) at(W / 2, 1370, pop(T(44.63)), () => text('NOT THE SAVING', 0, 0, 52, P.blue, { w: 900, track: 3 }));
  }
  if (t > T(45.56)) {
    // income bar drains into show-off spending; wealth stays empty
    rect(0, 1040, W, 460, P.paper);
    text('EARNED', 150, 1110, 34, P.blue, { w: 800, track: 2, align: 'left' });
    const k = clamp((t - T(46.63)) / 1.0);
    rrect(150, 1130, 780, 70, 35, P.blueT); rrect(150, 1130, 780 * (1 - k), 70, 35, P.blue);
    if (t > T(46.63)) at(750, 1300, pop(T(46.63)), () => text('ALL SHOWN OFF', 0, 0, 40, P.pink, { w: 900, track: 2 }));
    if (t > T(47.78)) { at(330, 1300, pop(T(47.78)), () => { dashRect(-160, -50, 320, 100, P.blue, 5); text('WEALTH 0', 0, 16, 42, P.blue, { w: 900, track: 2 }); }); }
    if (t > T(48.1)) at(W / 2, 1440, pop(T(48.1)), () => stamp('NOTHING BUILT', 0, 0, 40, P.pink, .02));
  }
}
// ---------- S5 · try today: skip one show-off buy, move the money to a separate account ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 520, 18, P.paper);
  for (let y = 520; y < 940; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 480, P.pinkM);
  typeOn('THIS MONTH:', 240, 560, T(50.43), 56, P.blue, .4, { align: 'left', w: 900 });
  typeOn('SKIP 1 SHOW-OFF BUY', 240, 680, T(51.0), 56, P.pink, .8, { align: 'left', w: 900 });
  if (t > T(52.4)) at(905, 660, pop(T(52.4)), () => check(0, 0, 1.1, P.blue));
  typeOn('→ SEPARATE ACCOUNT', 240, 840, T(53.57), 56, P.blue, .8, { align: 'left', w: 900 });
  // the skipped bag → coin drops into a separate box
  if (t > T(53.57)) {
    at(260, 1200, 1, () => { bag(0, 0, 1.0, P.pinkT); cross(0, 0, 1.6, P.pink); });
    const k = clamp((t - T(54.2)) / .9), cx = 300 + 420 * eio(k), cy = 1120 - 180 * Math.sin(Math.PI * k);
    vault(760, 1240, 320, 280, P.blue, clamp((t - T(55.0)) / 1.2));
    if (k < 1) coin(cx, cy, 40);
  }
  if (t > T(55.9)) at(W / 2, 1440, pop(T(55.9)), () => title('INVISIBLE WEALTH', 0, 0, 64, P.blue, P.pink, 5, { w: 900 }));
}
// ---------- S6 · callback: SEEN = SPENDING, UNSEEN = WEALTH (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  rrect(90, 290, 900, 620, 30, P.yellow);
  if (t > T(57.59)) at(W / 2, 400, pop(T(57.59)), () => { eye(-330, -18, .7, P.pink); over(() => text('YOU SEE', 40, 0, 84, P.blue, { w: 900, track: 3 })); });
  if (t > T(58.64)) at(W / 2, 520, pop(T(58.64)), () => over(() => text('= SPENDING', 0, 0, 84, P.pink, { w: 900, track: 3 })));
  if (t > T(59.57)) at(W / 2, 680, pop(T(59.57)), () => { eye(-380, -18, .7, P.blue, true); over(() => text('YOU DON’T', 40, 0, 84, P.blue, { w: 900, track: 3 })); });
  const k = eio((t - T(60.58)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(60.58)) {
    over(() => text('= WEALTH', W / 2, 820, 104, P.pink, { w: 900, track: 4 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('= WEALTH', W / 2, 820, 104, P.blueM, { w: 900, track: 4 }); g.restore(); });
  }
  if (t > T(61.39)) at(W / 2, 1040, pop(T(61.39)), () => text('WHICH ONE ARE YOU?', 0, 0, 48, P.violet, { w: 900, track: 2 }));
  [['LOOKS RICH', W / 2 - 250, P.pink, T(62.24)], ['WEALTHY', W / 2 + 255, P.blue, T(63.4)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1330, pop(t0, .3), () => { rrect(-215, -60, 430, 120, 60, c); text(s, 0, 16, 46, P.paper, { w: 900, track: 2 }); }); });
  if (t > T(63.4)) title('or', W / 2 + 3, 1348, 46, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(10.81), draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > T(5.81) && t < T(8.9)) ? 14 * eo((t - T(5.81)) / 2.5) : 0 },
  { t0: T(10.81), t1: T(25.69), draw: s2, sweep: t => [1e5, -200 + ((t - T(10.81)) / .7) * 1500, 1e5] },
  { t0: T(25.69), t1: T(37.9), draw: s3 },
  { t0: T(37.9), t1: T(49.06), draw: s4 },
  { t0: T(49.06), t1: T(57.59), draw: s5, sweep: t => [1e5, -200 + ((t - T(49.06)) / .7) * 1500, 1e5] },
  { t0: T(57.59), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(0.6), T(3.91), T(8.92), T(14.75), T(16.12), T(24.0), T(27.24), T(33.9), T(36.84), T(42.4), T(47.78), T(52.4), T(55.9), T(60.58), T(62.24), T(63.4)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(10.81), type: 'plate' }, { t: T(11.1), type: 'roller' }, { t: T(49.06), type: 'roller' },
  ...[0.6, 1.6, 3.91, 4.11, 5.81, 6.94, 7.9, 15.2, 17.08, 18.01, 19.35, 19.89, 20.82, 21.6, 24.4, 25.69, 28.54, 29.6, 30.82, 31.66, 32.4, 32.6, 35.34, 39.1, 39.4, 39.6, 40.97, 41.3, 44.63, 46.63, 61.39].map(v => ({ t: T(v), type: 'pop' })),
  ...[50.5, 50.8, 51.1, 51.4, 51.7, 53.6, 53.9, 54.2].map(v => ({ t: T(v), type: 'tick' })),
  ...[2.5, 8.92, 14.75, 16.12, 24.0, 27.24, 33.9, 36.84, 42.4, 47.78, 48.1, 49.2, 52.4, 55.9].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(46.63), type: 'fall' }, { t: T(55.1), type: 'snap' },
  { t: T(60.58), type: 'meet' },
  ...[0, 10.81, 25.69, 33.51, 37.9, 45.56, 49.06, 57.59].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 65.9, type: 'end' },
];
window.FILM = { dur: DUR, ep: 9, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(57.59), vo: VO };
})();
