// One Page · The Psychology of Money (Morgan Housel) · EP 05/20 — "Getting wealthy vs staying wealthy"
// Idea: (book ch. 5) making money and keeping money are two different skills. Making it takes risk and optimism;
// keeping it takes humility and a little fear. Desi example: a Test batter must stay at the crease; get out and there's
// no next four — drop out of the game and compounding stops. Book's story: trader Jesse Livermore made a fortune
// (billions in today's money) shorting the 1929 crash, then bigger bets + debt, bankrupt by 1934. Catch: don't turn timid —
// optimistic about the long run, careful about knock-out risks (Housel's "barbell"). Action: name the one thing that could
// knock you out of the game and write one small step to shrink it.
// Plates: Blue = the careful world (keeping), Pink = you / risk (making), Yellow = the book's idea (time, money).
// Yellow rolls in at part 2; full three-plate overprint only in the callback (STAY IN THE GAME).
// Voice: content/books/money-05/voice.wav starts at VO; all times below are film time (= voice phrase start + VO).
(function () {
const VO = 0.5;
const DUR = 69.6;
const V = [   // [voice time, subtitle]
  [0.06, 'A friend saw the market going up'], [2.02, 'and bought shares with a loan.'], [3.73, 'Year one:'], [4.78, 'money doubled.'],
  [5.64, 'Next year the market fell.'], [7.19, 'All gone.'], [8.13, 'Making money'], [9.18, 'and keeping money —'], [10.67, 'are they the same skill?'],
  [11.87, 'Morgan Housel’s book,'], [13.28, 'The Psychology of Money,'], [14.73, 'says:'], [15.43, 'no.'], [15.93, 'They are two different skills.'],
  [17.40, 'Making money takes risk'], [19.00, 'and optimism.'], [19.98, 'Keeping it takes'], [21.59, 'the opposite:'], [22.22, 'humility'], [23.14, 'and a little fear.'],
  [24.08, 'Think of cricket.'], [25.06, 'In a Test match,'], [26.22, 'first you have to stay at the crease.'], [27.81, 'Get out,'], [28.64, 'and there’s no next four.'],
  [29.79, 'Same with money:'], [30.79, 'drop out of the game,'], [32.04, 'and compounding stops right there.'],
  [33.99, 'The book tells the story'], [34.67, 'of trader Jesse Livermore.'], [36.66, 'In the 1929 crash,'], [38.71, 'in today’s money,'], [40.07, 'he made billions.'],
  [41.33, 'Then bigger bets,'], [42.38, 'and debt.'], [43.47, 'By 1934,'], [44.94, 'bankrupt.'],
  [45.93, 'The catch:'], [46.61, 'don’t turn timid.'], [48.09, 'Stay optimistic about the long run,'], [50.13, 'just avoid the risks that knock you out.'],
  [52.72, 'Ask yourself today:'], [53.96, 'what one thing could knock me out of the game?'], [56.72, 'A big loan?'], [57.58, 'Or zero savings?'],
  [58.74, 'One small step to shrink it —'], [61.25, 'write it down.'],
  [61.80, 'Stay in the game first —'], [63.11, 'the wins come later.'], [64.42, 'Tell me in the comments:'], [65.43, 'which are you —'], [66.22, 'the earner,'], [67.10, 'or the keeper?'],
];
const SUBS = V.map(([t, s]) => [+(t + VO).toFixed(2), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };
function shield(x, y, s, c = P.blue, inner = P.yellow) {
  g.save(); g.translate(x, y); g.scale(s, s);
  poly([[-70, -80], [70, -80], [70, 0], [0, 90], [-70, 0]], c);
  poly([[-40, -52], [40, -52], [40, -4], [0, 50], [-40, -4]], inner);
  g.restore();
}
function sun(x, y, r, k = 1) {
  circle(x, y, r, P.yellow);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + tNow * .3; line([[x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25], [x + Math.cos(a) * r * (1.25 + .4 * k), y + Math.sin(a) * r * (1.25 + .4 * k)]], 10, P.yellow); }
}

// ---------- S1 · hook: loan, doubled, gone (Blue + Pink only) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT); rect(0, 1240, W, 260, P.blueT);
  const tt = twos(t), crashed = t > 6.14;
  layer(() => person(220, 1440, .78, P.pink, { hair: P.blue, bob: 2 * Math.sin(tt * 3), armR: t > 2.52 && t < 6.1 ? 2.4 : .3, smile: t > 4.2 && t < 6.1, mouth: t > 7.69 ? 'o' : undefined }));
  if (t < 8.63) {
    const x0 = 420, y0 = 1120, wA = 560, hA = 640;
    rect(x0, y0, wA, 8, P.blue); rect(x0 - 8, y0 - hA, 8, hA + 8, P.blue);
    text('MARKET', x0 + 90, y0 - hA - 24, 34, P.blue, { w: 800, track: 3 });
    const k1 = clamp((t - .56) / 4.4), pts = [];
    for (let i = 0; i <= 40 * k1; i++) { const u = i / 40 * .7; pts.push([x0 + wA * u, y0 - hA * (.18 + .72 * Math.pow(u / .7, 1.6) + .03 * Math.sin(u * 40))]); }
    if (crashed) { const k2 = eo((t - 6.14) / .5); const top = pts[pts.length - 1]; pts.push([top[0] + wA * .25 * k2, top[1] + (y0 - 30 - top[1]) * k2]); }
    if (pts.length > 1) line(pts, 14, P.pink);
    if (t > 2.52) at(330, 1010, pop(2.52), () => stamp('LOAN', 0, 0, 44, P.blue, -.06));
    if (t > 4.23 && !crashed) at(x0 + wA * .55, 380, pop(4.23), () => stamp('YEAR 1', 0, 0, 40, P.blue, .03));
    if (t > 5.28 && !crashed) at(x0 + wA * .55, 520, pop(5.28), () => title('×2', 0, 0, 120, P.blue, P.pink, 7, { w: 900 }));
    if (t > 6.14) at(x0 + wA * .5, 340, pop(6.14), () => stamp('YEAR 2: CRASH', 0, 0, 40, P.blue, -.03));
    if (t > 7.69) at(x0 + wA * .5, 680, pop(7.69, .3), () => title('ALL GONE', 0, 0, 110, P.blue, P.pink, 8, { w: 900 }));
  } else {
    // making vs keeping: two cards, the question
    at(640, 470, pop(8.63), () => { rrect(-300, -80, 600, 160, 20, P.pink); text('MAKING MONEY', 0, 18, 56, P.paper, { w: 900, track: 2 }); });
    if (t > 9.68) at(640, 690, pop(9.68), () => { rrect(-300, -80, 600, 160, 20, P.blue); text('KEEPING MONEY', 0, 18, 56, P.paper, { w: 900, track: 2 }); });
    if (t > 9.68) title('=', 640, 600, 80, P.blue, P.pink, 4, { w: 900 });
    if (t > 11.17) at(640, 960, pop(11.17), () => { title('SAME', 0, 0, 120, P.blue, P.pink, 8, { w: 900 }); title('SKILL?', 0, 130, 120, P.blue, P.pink, 8, { w: 900 }); });
  }
}
// ---------- S2 · the idea: Yellow arrives with the book ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - 12.37) / .6);
  g.save(); g.translate(W / 2, 780 + (1 - k) * 80);   // a generic closed book block (not the real cover)
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  text('CHAPTER IDEA: STAYING WEALTHY', W / 2, 1300, 40, P.blue, { w: 800, track: 2 });
  if (t > 15.93) at(W / 2 + 230, 1060, pop(15.93, .25), () => stamp('NO.', 0, 0, 90, P.blue, -.08));
}
// ---------- S2b · two different skills ----------
function s2b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  text('TWO DIFFERENT SKILLS', W / 2, 300, 56, P.violet, { w: 900, track: 2 });
  text('“Getting money is one thing.', W / 2, 390, 38, P.blue, { w: 600 });
  text('Keeping it is another.”  — Morgan Housel', W / 2, 442, 38, P.blue, { w: 600 });
  // left: MAKE IT (pink, risk-taking)
  const kl = eo((t - 16.43) / .4);
  if (kl > 0) {
    g.save(); g.translate(0, (1 - kl) * 60);
    rrect(70, 520, 450, 920, 22, P.pinkT);
    stamp('MAKE IT', 295, 610, 46, P.pink, -.02);
    // a rising arrow (risk + optimism)
    line([[150, 900], [240, 820], [310, 860], [430, 720]], 18, P.pink); poly([[400, 700], [460, 700], [445, 760]], P.pink);
    if (t > 17.9) at(295, 1080, pop(17.9), () => text('RISK', 0, 0, 64, P.pink, { w: 900, track: 3 }));
    if (t > 19.5) at(295, 1200, pop(19.5), () => text('+ OPTIMISM', 0, 0, 52, P.pink, { w: 900, track: 1 }));
    g.restore();
  }
  // right: KEEP IT (blue, careful)
  const kr = eo((t - 20.48) / .4);
  if (kr > 0) {
    g.save(); g.translate(0, (1 - kr) * 60);
    rrect(560, 520, 450, 920, 22, P.blueT);
    stamp('KEEP IT', 785, 610, 46, P.blue, .02);
    shield(785, 810, 1.05, P.blue, P.yellow);
    if (t > 22.09) text('THE OPPOSITE:', 785, 990, 36, P.blue, { w: 700, track: 2 });
    if (t > 22.72) at(785, 1080, pop(22.72), () => text('HUMILITY', 0, 0, 58, P.blue, { w: 900, track: 2 }));
    if (t > 23.64) at(785, 1200, pop(23.64), () => text('+ A LITTLE FEAR', 0, 0, 44, P.blue, { w: 900 }));
    g.restore();
  }
}
// ---------- S3 · cricket: stay at the crease ----------
function stumps(x, y, fly) {
  for (let i = 0; i < 3; i++) {
    g.save(); g.translate(x + (i - 1) * 34 + fly * (i - 1) * 120, y - fly * (180 - 60 * i)); g.rotate(fly * (i - 1) * 1.2);
    rect(-8, -230, 16, 230, P.blue); g.restore();
  }
  g.save(); g.translate(x - fly * 80, y - 236 - fly * 320); g.rotate(fly * 3); rect(-50, -10, 44, 12, P.yellow); rect(6, -10, 44, 12, P.yellow); g.restore();
}
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT); rect(0, 1240, W, 260, P.green);
  rect(80, 1236, 920, 10, P.paper);   // the crease
  const tt = twos(t), out = t > 28.31;
  text('TEST MATCH', W / 2, 330, 56, P.blue, { w: 900, track: 4 });
  const fly = out ? eo((t - 28.31) / .5) : 0;
  stumps(820, 1240, fly);
  // the batter (you, pink), bat = blue+yellow (green) blade
  layer(() => {
    person(560, 1240, .86, P.pink, { hair: P.blue, bob: out ? 0 : 3 * Math.sin(tt * 4), armR: .6, mouth: out ? 'o' : undefined });
    g.save(); g.translate(560 + 70, 1240 - 150); g.rotate(out ? -.9 : .35 + .05 * Math.sin(tt * 4)); rect(-10, 0, 20, 70, P.blue); rrect(-22, 66, 44, 170, 10, P.green); g.restore();
  });
  if (t > 26.72 && !out) at(W / 2, 480, pop(26.72), () => stamp('STAY AT THE CREASE', 0, 0, 44, P.blue, -.02));
  if (out) at(W / 2, 520, pop(28.31, .25), () => title('OUT!', 0, 0, 150, P.blue, P.pink, 9, { w: 900 }));
  if (t > 29.14) at(260, 760, pop(29.14), () => { ring(0, 0, 90, 14, P.blue); text('4', 0, 40, 120, P.blue, { w: 900 }); line([[-90, 90], [90, -90]], 16, P.pink); text('NO NEXT FOUR', 0, 150, 34, P.pink, { w: 900, track: 1 }); });
}
// ---------- S3b · out of the game = compounding stops ----------
function s3b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1330, W, 170, P.blueT);
  text('SAME WITH MONEY', W / 2, 320, 56, P.violet, { w: 900, track: 3 });
  const x0 = 140, y0 = 1260, wA = 800, hA = 720, curve = u => y0 - hA * (Math.pow(2, u * 6) - 1) / 63;
  rect(x0, y0, wA, 8, P.blue); rect(x0 - 8, y0 - hA, 8, hA + 8, P.blue);
  text('YEARS →', x0 + wA - 80, y0 + 56, 32, P.blue, { w: 700 });
  const uStop = .62, k = clamp((t - 30.4) / 1.0), pts = [];
  for (let i = 0; i <= 40 * k; i++) { const u = i / 40 * uStop; pts.push([x0 + wA * u, curve(u)]); }
  if (t > 32.54) {   // the ghost of what compounding would have done
    const kg = clamp((t - 32.54) / 1.0);
    for (let i = 0; i < 18 * kg; i++) { const u = uStop + (1 - uStop) * i / 18; circle(x0 + wA * u, curve(u), 7, P.blueM); }
  }
  if (pts.length > 1) line(pts, 14, P.pink);
  if (t > 31.29) {
    const ex = x0 + wA * uStop, ey = curve(uStop);
    at(ex, ey, pop(31.29, .25), () => { line([[-34, -34], [34, 34]], 16, P.pink); line([[-34, 34], [34, -34]], 16, P.pink); });
    at(ex - 60, ey - 130, pop(31.29), () => stamp('OUT OF THE GAME', 0, 0, 36, P.pink, -.04));
  }
  if (t > 32.54) at(W / 2 + 120, 520, pop(32.54), () => stamp('COMPOUNDING STOPS', 0, 0, 42, P.blue, .02));
}
// ---------- S4 · the book's story: a trader in 1929 ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1400, W, 100, P.blueT);
  const tt = twos(t), bust = t > 45.44, kb = bust ? eo((t - 45.44) / .7) : 0;
  text('A TRADER IN THE BOOK', W / 2, 300, 46, P.blue, { w: 900, track: 3 });
  if (t > 35.17) at(W / 2, 380, pop(35.17), () => text('JESSE LIVERMORE', 0, 0, 58, P.pink, { w: 900, track: 2 }));
  // generic 1920s trader (not a likeness): blue suit, a flat hat
  layer(() => {
    person(210, 1400, .78, P.blue, { hair: P.blue, moustache: true, bob: bust ? 0 : 2 * Math.sin(tt * 3), armR: t > 40.57 && !bust ? 2.4 : .3, smile: t > 40.57 && !bust, mouth: bust ? 'o' : undefined });
    rect(210 - 62, 1400 - .78 * 372, 124, 22, P.blue); rect(210 - 40, 1400 - .78 * 410, 80, 34, P.blue);
  });
  if (t > 37.16 && t < 40.57) {   // the 1929 crash chart: the market falls, he wins (he bet on the fall)
    const k = clamp((t - 37.16) / 1.4), pts = [];
    for (let i = 0; i <= 30 * k; i++) { const u = i / 30; pts.push([460 + 480 * u, 640 + 420 * u * u + 18 * Math.sin(u * 30)]); }
    rect(450, 600, 6, 500, P.blue); rect(450, 1100, 500, 6, P.blue);
    if (pts.length > 1) line(pts, 12, P.blue);
    at(700, 560, pop(37.16), () => stamp('1929 CRASH', 0, 0, 44, P.blue, -.03));
    if (t > 39.21) at(700, 1180, pop(39.21), () => text('HE BET ON THE FALL', 0, 0, 36, P.pink, { w: 900, track: 1 }));
  }
  if (t > 40.57) {   // the heap of coins + "billions"
    const kc = eo((t - 40.57) / .6);
    g.save(); g.beginPath(); g.rect(0, 200, W, 1250); g.clip();
    const rows = [[6, 1360], [5, 1290], [4, 1220], [3, 1150]];
    rows.forEach(([n, y], r) => { for (let i = 0; i < n; i++) { const x = 640 - (n - 1) * 36 + i * 72; const drop = kb * (200 + 90 * ((i * 7 + r * 3) % 5)); if (r * .25 < kc) { g.save(); g.globalAlpha = 1; coin(x + kb * (i - n / 2) * 40, y + drop, 34); g.restore(); } } });
    g.restore();
    if (!bust) at(640, 960, pop(40.57), () => { title('BILLIONS', 0, 0, 96, P.blue, P.pink, 6, { w: 900 }); text('in today’s money', 0, 56, 34, P.blue, { w: 600 }); });
  }
  if (t > 41.83) {   // bigger bets: a tower of blocks that grows and leans; debt in pink at its base
    const kt = clamp((t - 41.83) / 1.0), n = Math.floor(1 + 6 * kt), lean = bust ? 1.3 * kb : (t > 43.97 ? .12 * Math.sin((t - 43.97) * 9) * clamp((t - 43.97)) : 0);
    g.save(); g.translate(930, 1395); g.rotate(lean);
    for (let i = 0; i < n; i++) rect(-45, -i * 46 - 44, 90, 40, i < 2 && t > 42.88 ? P.pink : P.blueM);
    g.restore();
    if (t < 43.97) at(640, 560, pop(41.83), () => stamp('BIGGER BETS', 0, 0, 40, P.blue, .04));
    if (t > 42.88 && !bust) at(930, 1060, pop(42.88), () => text('+ DEBT', 0, 0, 40, P.pink, { w: 900 }));
  }
  if (t > 43.97) at(640, 560, pop(43.97, .3), () => stamp('1934', 0, 0, 60, P.blue, -.04));
  if (bust) at(640, 860, pop(45.44, .25), () => title('BANKRUPT', 0, 0, 110, P.blue, P.pink, 8, { w: 900 }));
}
// ---------- S4b · the catch: the barbell (optimistic + careful) ----------
function s4b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  text('THE CATCH', W / 2, 320, 60, P.pink, { w: 900, track: 4 });
  if (t > 47.11) at(W / 2, 450, pop(47.11), () => stamp('DON’T TURN TIMID', 0, 0, 44, P.blue, -.02));
  const kb = eo((t - 48.4) / .5);
  if (kb > 0) {
    g.save(); g.translate(W / 2, 880); g.scale(kb, 1);
    rrect(-400, -14, 800, 28, 14, P.blue); g.restore();
    // left plate: optimism (sun)
    rrect(150, 760, 90, 240, 16, P.yellow); rrect(120, 800, 30, 160, 10, P.yellow);
    if (t > 48.59) { at(260, 640, pop(48.59), () => sun(0, 0, 54)); at(270, 1110, pop(48.59), () => { text('LONG RUN:', 0, 0, 40, P.blue, { w: 800, track: 2 }); text('OPTIMISTIC', 0, 60, 54, P.pink, { w: 900 }); }); }
    // right plate: careful (shield)
    rrect(840, 760, 90, 240, 16, P.blue); rrect(930, 800, 30, 160, 10, P.blue);
    if (t > 50.63) { at(820, 640, pop(50.63), () => shield(0, 0, .8, P.blue, P.yellow)); at(810, 1110, pop(50.63), () => { text('KNOCK-OUT', 0, 0, 40, P.blue, { w: 800, track: 2 }); text('RISKS: AVOID', 0, 60, 54, P.blue, { w: 900 }); }); }
  }
}
// ---------- S5 · try today: name the knock-out risk ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 990, 18, P.paper);
  for (let y = 520; y < 1400; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 950, P.pinkM);
  typeOn('WHAT ONE THING COULD', 240, 600, 54.46, 50, P.blue, .7, { align: 'left' });
  typeOn('KNOCK ME OUT?', 240, 670, 55.2, 50, P.blue, .5, { align: 'left' });
  const box = (y, s, t0) => { if (t < t0) return; rect(240, y - 44, 50, 50, P.blue); rect(248, y - 36, 34, 34, P.paper); typeOn(s, 320, y, t0, 56, P.pink, .4, { align: 'left' }); };
  box(810, 'BIG LOAN?', 57.22);
  box(920, 'ZERO SAVINGS?', 58.08);
  if (t > 59.24) { typeOn('ONE SMALL STEP', 240, 1100, 59.24, 60, P.blue, .6, { align: 'left', w: 900 }); typeOn('TO SHRINK IT →', 240, 1180, 59.9, 60, P.blue, .6, { align: 'left', w: 900 }); }
  if (t > 61.75) at(860, 1300, pop(61.75), () => { rrect(-60, -60, 120, 120, 14, P.blue); line([[-30, 0], [-6, 26], [36, -30]], 16, P.yellow); });
}
// ---------- S6 · callback: STAY IN THE GAME (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  const k = eio((t - 62.3) / 1.0), sp = 20 + 200 * (1 - k);
  const big = (s, y) => {
    over(() => text(s, W / 2, y, 128, P.blue, { w: 900, track: 3 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text(s, W / 2, y, 128, P.pinkM, { w: 900, track: 3 }); g.restore(); });
  };
  rrect(100, 400, 880, 430, 30, P.yellow);
  big('STAY IN', 590); big('THE GAME', 760);
  if (t > 63.61) at(W / 2, 960, pop(63.61), () => text('THE WINS COME LATER', 0, 0, 50, P.violet, { w: 900, track: 2 }));
  if (t > 64.92) at(W / 2, 1100, pop(64.92), () => text('WHICH ARE YOU?', 0, 0, 44, P.blue, { w: 800, track: 3 }));
  [['EARNER', W / 2 - 235, P.pink, 66.72], ['KEEPER', W / 2 + 255, P.blue, 67.6]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1330, pop(t0, .3), () => { rrect(-190, -60, 380, 120, 60, c); text(s, 0, 18, 50, P.paper, { w: 900, track: 3 }); }); });
  if (t > 67.6) title('or', W / 2 + 10, 1348, 48, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: 12.2, draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > 8.7 && t < 11.1) ? 14 * eo((t - 8.7) / 1.4) : 0 },
  { t0: 12.2, t1: 16.3, draw: s2, sweep: t => [1e5, -200 + ((t - 12.2) / .7) * 1500, 1e5] },
  { t0: 16.3, t1: 24.4, draw: s2b },
  { t0: 24.4, t1: 30.1, draw: s3 },
  { t0: 30.1, t1: 34.3, draw: s3b },
  { t0: 34.3, t1: 46.25, draw: s4 },
  { t0: 46.25, t1: 53.05, draw: s4b, sweep: t => [1e5, -200 + ((t - 46.25) / .7) * 1500, 1e5] },
  { t0: 53.05, t1: 62.1, draw: s5 },
  { t0: 62.1, t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [2.52, 5.28, 6.14, 7.69, 11.17, 12.9, 15.93, 17.9, 22.72, 28.31, 31.29, 32.54, 37.16, 40.57, 43.97, 45.44, 47.11, 50.63, 61.75, 62.6, 66.72, 67.6];
const EV = [
  { t: 0.0, type: 'plate' }, { t: 12.2, type: 'plate' }, { t: 12.8, type: 'roller' }, { t: 46.25, type: 'roller' },
  ...[2.52, 4.23, 5.28, 8.63, 9.68, 17.9, 19.5, 22.72, 23.64, 29.14, 35.17, 39.21, 40.57, 42.88, 48.59, 50.63, 57.22, 58.08, 63.61, 64.92, 66.72, 67.6].map(t => ({ t, type: 'pop' })),
  ...[55.0, 55.3, 55.6, 59.4, 59.7, 60.0, 60.3].map(t => ({ t, type: 'tick' })),
  { t: 6.14, type: 'fall' }, { t: 7.69, type: 'stamp' }, { t: 11.17, type: 'stamp' }, { t: 15.93, type: 'stamp' }, { t: 16.43, type: 'roller' }, { t: 20.48, type: 'roller' },
  { t: 26.72, type: 'stamp' }, { t: 28.31, type: 'snap' }, { t: 28.4, type: 'fall' }, { t: 31.29, type: 'stamp' }, { t: 32.54, type: 'stamp' },
  { t: 37.16, type: 'stamp' }, { t: 43.97, type: 'stamp' }, { t: 45.44, type: 'fall' }, { t: 45.5, type: 'snap' }, { t: 47.11, type: 'stamp' }, { t: 61.75, type: 'stamp' },
  { t: 62.3, type: 'meet' },
  ...[0, 12.2, 16.3, 24.4, 30.1, 34.3, 46.25, 53.05, 62.1].map(t => ({ t, type: 'cut' })),
  { t: 68.0, type: 'end' },
];
window.FILM = { dur: DUR, ep: 5, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: 62.3, vo: VO };
})();
