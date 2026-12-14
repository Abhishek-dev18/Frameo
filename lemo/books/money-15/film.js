// One Page · The Psychology of Money (Morgan Housel) · EP 15/20 — "Nothing's free: a market fall is a fee, not a fine"
// Idea (book ch. 15 "Nothing's Free"): every good thing has a price, and the price of market returns is volatility,
// fear, doubt and regret. Housel: treat it as a fee (the admission price for something worth it), not a fine
// (punishment for a mistake). Book uses a theme-park ticket (Disneyland) and a car you pay for, buy used, or steal.
// Book's data: Morningstar, Aug 2010 – Dec 2011, only 9 of 112 tactical-allocation funds had better risk-adjusted
// returns than a simple balanced index fund — trying to dodge the fee usually costs more. Concept only, not advice.
// Hook (ours): SIP running, market falls 20%, app all red, "did I make a mistake? is this punishment?".
// Desi example (ours): the big ride at a mela, the ticket buys the stomach-drop too. Action (ours): write calmly
// how big a fall you'll stay through. Callback (ours): not a challan, a ticket. Full overprint only in the callback. No quote.
// Plates: Blue = careful / old world, Pink = you / risk, Yellow = the book's idea (rolls in at part 2).
// Voice: content/books/money-15/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 58.4;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'My SIP was running,'], [1.385, 'then the market fell 20%.'], [3.089, 'I opened the app:'], [3.816, 'all red.'],
  [4.643, 'The thought:'], [5.681, 'did I make a mistake?'], [6.993, 'Is this a punishment?'],
  [8.152, 'Morgan Housel’s book,'], [9.741, 'The Psychology of Money,'], [11.099, 'says:'], [11.868, 'nothing is free.'],
  [13.165, 'A market fall is not a fine,'], [14.9, 'it’s a fee.'], [15.57, 'A fine = punishment for a mistake.'],
  [17.375, 'A fee = a ticket to something worth it.'],
  [19.555, 'Picture the big ride at a mela.'], [20.925, 'You buy the ticket,'], [21.621, 'and the stomach-drop comes with it.'],
  [24.323, 'Don’t want the drop? Then no ride either.'], [26.258, 'The book makes the same point with a Disneyland ticket.'],
  [29.026, 'The catch:'], [30.177, 'people try to skip the fee.'], [31.846, 'Get out before the fall,'], [33.226, 'then come back in.'],
  [34.172, 'The book cites a study: of 112 such funds,'], [37.813, 'only 9 beat a simple balanced fund, adjusted for risk.'],
  [42.03, 'Try this today:'], [43.153, 'with a calm mind, write down'], [44.756, 'how big a fall you’ll stay through.'],
  [46.963, 'The fee pays off only if you stay for the whole ride.'],
  [50.385, 'A market fall isn’t a challan, it’s a ticket.'], [51.892, 'Tell me in the comments:'], [52.557, 'for you, a market fall: fee or fine?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function pill(s, x, y, size, bg, fg, padX = 34) { const w = measure(s, size, 900, 1) + padX * 2; rrect(x - w / 2, y - size * 1.1, w, size * 2.2, size * 1.1, bg); text(s, x, y + size * .36, size, fg, { w: 900, track: 1 }); }
// a generic admission ticket (notched ends, perforation)
function ticket(x, y, s, c, label, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rrect(-200, -100, 400, 200, 16, c); circle(-200, 0, 34, P.paper); circle(200, 0, 34, P.paper);
  for (let i = -80; i <= 80; i += 32) rect(110, i - 6, 8, 14, P.paper);
  text(label, -40, 20, 60, P.blue, { w: 900, track: 3 }); text('ADMIT ONE', -40, 70, 24, P.blue, { w: 700, track: 3 });
  g.restore();
}
// a generic penalty slip (challan): lined paper with a big stamp
function slip(x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rrect(-170, -210, 340, 420, 12, P.blueT);
  text('FINE', 0, -130, 64, P.blue, { w: 900, track: 4 });
  for (let i = 0; i < 4; i++) rect(-120, -60 + i * 52, 240 - (i % 2) * 60, 12, P.blueM);
  g.restore();
}
// market chart that falls (phone screen)
function chartPts(k, x0, y0, w, h) {
  const pts = [], n = 40;
  for (let i = 0; i <= n * k; i++) {
    const x = i / n; let v = x < .62 ? .25 + .55 * x + .05 * Math.sin(x * 26) : .25 + .55 * .62 - 1.0 * (x - .62) + .03 * Math.sin(x * 40);
    pts.push([x0 + x * w, y0 + h - v * h]);
  }
  return pts;
}

// ---------- S1 · hook: SIP running, market −20%, app all red, "my mistake? punishment?" ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  // phone
  const red = t > T(3.816);
  rrect(250, 260, 580, 880, 60, P.blue); rrect(280, 330, 520, 740, 24, red ? P.red : P.paper);
  text('MY SIP', 540, 420, 44, red ? P.paper : P.blue, { w: 900, track: 4 });
  const k = clamp((t - T(0.3)) / 2.4);
  const pts = chartPts(k, 320, 500, 440, 380);
  if (pts.length > 1) line(pts, 14, red ? P.paper : P.blue);
  if (t > T(1.385)) at(540, 980, pop(T(1.9)), () => text('−20%', 0, 30, 110, red ? P.paper : P.pink, { w: 900 }));
  if (t > T(3.816) && t < T(6.993)) at(540, 1210, pop(T(3.816)), () => stamp('ALL RED', 0, 0, 60, P.pink, -.04));
  if (t > T(4.643)) {
    layer(() => person(860, 1480, .95, P.pink, { hair: P.blue, mouth: 'o', bob: Math.sin(twos(t) * 6) * 3 }));
    if (t > T(5.681) && t < T(6.993)) at(300, 1340, pop(T(5.681)), () => bubble(0, 0, 420, 130, 'MY MISTAKE?', P.blue, 44, 1));
  }
  if (t > T(6.993)) at(400, 1290, pop(T(6.993)), () => title('PUNISHMENT?', 0, 0, 80, P.blue, P.pink, 7, { w: 900 }));
}
// ---------- S2 · the idea (Yellow rolls in): nothing's free; a fall is a fee, not a fine ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(13.165)) {
    const k = eo((t - T(8.152)) / .6);
    g.save(); g.translate(W / 2, 760 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 360, 40, P.blue, { w: 800, track: 4 });
    if (t > T(11.868)) at(W / 2, 1270, pop(T(11.868)), () => stamp('NOTHING’S FREE', 0, 0, 76, P.blue, -.03));
    return;
  }
  text('A MARKET FALL IS…', W / 2, 350, 54, P.blue, { w: 900, track: 3 });
  at(290, 740, pop(T(13.3)), () => slip(0, 0, 1, -.05));
  if (t > T(14.9)) {
    cross(290, 740, 3.2, P.pink);
    at(780, 740, pop(T(14.9)), () => ticket(0, 0, .9, P.yellow, 'FEE', .06));
    if (t > T(15.2)) { ring(780, 740, 230, 12, P.pink); }
  }
  if (t > T(15.57)) at(290, 1080, pop(T(15.57)), () => { text('FINE =', 0, 0, 42, P.blue, { w: 900, track: 2 }); text('PUNISHMENT', 0, 56, 36, P.blue, { w: 700, track: 2 }); text('FOR A MISTAKE', 0, 100, 36, P.blue, { w: 700, track: 2 }); });
  if (t > T(17.375)) at(780, 1080, pop(T(17.375)), () => { text('FEE =', 0, 0, 42, P.pink, { w: 900, track: 2 }); text('A TICKET TO', 0, 56, 36, P.pink, { w: 700, track: 2 }); text('SOMETHING GOOD', 0, 100, 36, P.pink, { w: 700, track: 2 }); });
  if (t > T(17.9)) at(W / 2, 1330, pop(T(17.9)), () => stamp('FEE, NOT A FINE', 0, 0, 64, P.blue, -.02));
}
// ---------- S3 · desi example: the mela ride — the ticket buys the drop too; book: theme-park ticket ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT);
  rect(0, 1260, W, 220, P.blueM);
  text('THE MELA RIDE', W / 2, 340, 56, P.blue, { w: 900, track: 4 });
  // coaster track that rises with dips (same shape family as a market chart)
  const tr = x => 1120 - 520 * x - 150 * Math.max(0, Math.sin(x * 9.4 - 1.2)) * (x > .25 ? 1 : 0) + 90 * Math.sin(x * 9.4 - 1.2);
  const pts = []; for (let i = 0; i <= 60; i++) { const x = i / 60; pts.push([80 + x * 920, tr(x)]); }
  for (let i = 0; i <= 60; i += 6) { const [px, py] = pts[i]; rect(px - 5, py, 10, 1260 - py, P.blueM); }
  line(pts, 16, P.blue);
  // cart rides along from 21.0; on twos
  const ct = twos(t), u = clamp((ct - T(20.9)) / 7.5) * .92 + .04;
  const cx = 80 + u * 920, cy = tr(u) - 34;
  rrect(cx - 52, cy - 34, 104, 60, 16, P.pink); circle(cx - 18, cy - 46, 16, P.skin); circle(cx + 20, cy - 46, 16, P.skin);
  if (t < T(24.323)) at(250, 560, pop(T(20.925)), () => ticket(0, 0, .7, P.yellow, 'RIDE', -.08));
  if (t > T(21.621) && t < T(24.323)) at(780, 600, pop(T(21.621)), () => stamp('DROP!', 0, 0, 80, P.pink, .06));
  if (t > T(24.323) && t < T(26.258)) at(W / 2, 620, pop(T(24.323)), () => { rrect(-330, -130, 660, 290, 30, P.paper); title('NO DROP?', 0, -20, 96, P.blue, P.pink, 7, { w: 900 }); text('NO RIDE.', 0, 100, 72, P.blue, { w: 900, track: 3 }); });
  if (t > T(26.258)) at(W / 2, 600, pop(T(26.258)), () => { rrect(-430, -110, 860, 220, 30, P.yellow); text('THE BOOK’S VERSION:', 0, -20, 40, P.blue, { w: 800, track: 3 }); text('A DISNEYLAND TICKET', 0, 50, 56, P.pink, { w: 900, track: 1 }); });
}
// ---------- S4 · catch: people try to dodge the fee — 9 of 112 funds did better ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(34.172)) {
    text('THE CATCH', W / 2, 330, 64, P.pink, { w: 900, track: 4 });
    if (t > T(30.177)) at(W / 2, 460, pop(T(30.177)), () => title('SKIP THE FEE?', 0, 0, 84, P.blue, P.pink, 6, { w: 900 }));
    // chart with a fall; OUT before it, IN after
    const pts = []; for (let i = 0; i <= 50; i++) { const x = i / 50; const v = x < .45 ? .3 + .5 * x : x < .6 ? .525 - 2.2 * (x - .45) : .195 + .9 * (x - .6); pts.push([140 + x * 800, 1180 - v * 520]); }
    rect(130, 1180, 820, 8, P.blue); line(pts, 12, P.blue);
    if (t > T(31.846)) { at(440, 760, pop(T(31.846)), () => { pill('OUT ↑', 0, 0, 40, P.pink, P.paper); }); }
    if (t > T(33.226)) { at(700, 1060, pop(T(33.226)), () => { pill('IN ↓', 0, 0, 40, P.blue, P.paper); }); }
    if (t > T(32.4)) at(W / 2, 1330, pop(T(32.4)), () => text('GUESS THE FALL… TWICE', 0, 0, 46, P.violet, { w: 900, track: 2 }));
    return;
  }
  text('THE BOOK CITES A STUDY', W / 2, 330, 46, P.blue, { w: 900, track: 3 });
  at(W / 2, 430, pop(T(34.3)), () => pill('MORNINGSTAR · 2010–11', 0, 0, 34, P.blue, P.paper));
  // 112 tiles, 14 × 8
  const n = Math.floor(clamp((t - T(34.6)) / 2.2) * 112);
  const good = new Set([5, 18, 30, 41, 57, 66, 79, 92, 104]);
  for (let i = 0; i < n; i++) { const cx = 150 + (i % 14) * 56, cy = 540 + Math.floor(i / 14) * 62; rrect(cx - 22, cy - 22, 44, 44, 10, (t > T(37.813) && good.has(i)) ? P.pink : P.blueM); }
  if (t > T(36.2)) at(W / 2, 1100, pop(T(36.2)), () => text('112 “DODGE THE FALL” FUNDS', 0, 0, 40, P.blue, { w: 900, track: 2 }));
  if (t > T(37.813)) at(W / 2, 1300, pop(T(37.813)), () => { rrect(-430, -110, 860, 220, 30, P.yellow); text('ONLY 9 DID BETTER', 0, 0, 66, P.pink, { w: 900 }); text('THAN A SIMPLE BALANCED FUND', 0, 62, 32, P.blue, { w: 800, track: 2 }); });
}
// ---------- S5 · try today: write your drop limit ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(120, 430, 840, 640, 18, P.paper);
  for (let y = 560; y < 1040; y += 80) rect(150, y, 780, 4, P.blueT);
  text('MY DROP LIMIT', 180, 520, 48, P.blue, { w: 900, track: 3, align: 'left' });
  const typeOn = (s, x, y, t0, sz, c, d) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, { w: 800, align: 'left' }); };
  if (t > T(43.153)) text('→', 180, 650, 52, P.pink, { w: 900, align: 'left' });
  typeOn('IF IT FALLS', 250, 650, T(44.756), 54, P.pink, .6);
  typeOn('___ %,', 250, 740, T(45.4), 54, P.pink, .5);
  typeOn('I STAY ON THE RIDE.', 250, 840, T(45.9), 54, P.blue, .8);
  if (t > T(43.4)) at(800, 980, pop(T(43.4)), () => pill('CALM MIND', 0, 0, 32, P.blueM, P.blue));
  if (t > T(46.963)) at(W / 2, 1300, pop(T(46.963)), () => { rrect(-430, -100, 860, 200, 30, P.blue); text('THE FEE PAYS OFF', 0, -6, 56, P.paper, { w: 900, track: 2 }); text('ONLY IF YOU STAY', 0, 58, 40, P.yellow, { w: 900, track: 3 }); });
}
// ---------- S6 · callback: NOT A CHALLAN / IT'S A TICKET (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  at(W / 2, 450, pop(T(50.4)), () => { title('NOT A CHALLAN', 0, 0, 92, P.blue, P.pink, 7, { w: 900 }); line([[-400, -30], [400, -30]], 14, P.pink); });
  const k = eio((t - T(51.0)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(51.0)) {
    over(() => text('IT’S A', W / 2, 740, 110, P.pink, { w: 900, track: 2 }));
    over(() => text('TICKET', W / 2, 880, 150, P.pink, { w: 900, track: 4 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('IT’S A', W / 2, 740, 110, P.blueM, { w: 900, track: 2 }); text('TICKET', W / 2, 880, 150, P.blueM, { w: 900, track: 4 }); g.restore(); });
    over(() => rect(180, 915, 720, 30, P.yellow));
  }
  if (t > T(51.892)) text('A MARKET FALL IS…', W / 2, 1100, 44, P.blue, { w: 900, track: 2 });
  [['FEE', W / 2 - 200, P.pink, T(53.6)], ['FINE', W / 2 + 200, P.blue, T(54.6)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1300, pop(t0, .3), () => pill(s, 0, 0, 52, c, P.paper)); });
  if (t > T(54.6)) title('or', W / 2 - 14, 1318, 48, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(8.152), draw: s1, gate: () => [1, 0, 1], drift: t => (t > T(6.99) && t < T(7.9)) ? 14 * eo((t - T(6.99)) / .9) : 0 },
  { t0: T(8.152), t1: T(19.555), draw: s2, sweep: t => [1e5, -200 + ((t - T(8.152)) / .7) * 1500, 1e5] },
  { t0: T(19.555), t1: T(29.026), draw: s3 },
  { t0: T(29.026), t1: T(42.03), draw: s4 },
  { t0: T(42.03), t1: T(50.385), draw: s5, sweep: t => [1e5, -200 + ((t - T(42.03)) / .7) * 1500, 1e5] },
  { t0: T(50.385), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(1.9), T(3.816), T(6.993), T(11.868), T(14.9), T(17.9), T(21.621), T(24.323), T(30.177), T(37.813), T(46.963), T(51.0), T(54.6)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(8.152), type: 'plate' }, { t: T(8.45), type: 'roller' }, { t: T(42.03), type: 'roller' },
  ...[1.9, 5.681, 13.3, 15.57, 17.375, 20.925, 26.258, 31.846, 33.226, 34.3, 36.2, 43.4, 50.4, 53.6].map(v => ({ t: T(v), type: 'pop' })),
  ...[34.8, 35.4, 36.0, 44.8, 45.4, 45.9, 46.4].map(v => ({ t: T(v), type: 'tick' })),
  ...[3.816, 6.993, 11.868, 14.9, 17.9, 21.621, 24.323, 30.177, 37.813, 46.963, 54.6].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(22.3), type: 'fall' },
  { t: T(51.0), type: 'meet' },
  ...[0, 4.643, 8.152, 13.165, 19.555, 29.026, 34.172, 42.03, 50.385].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 57.4, type: 'end' },
];
window.FILM = { dur: DUR, ep: 15, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(50.385), vo: VO };
})();
