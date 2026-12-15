// One Page · The Psychology of Money (Morgan Housel) · EP 16/20 — "You and I are playing different games"
// Idea (book ch. 16 "You & Me"): investors have different goals and time horizons, so a price that is sensible for
// one (a trader holding for days) can be crazy for another (someone holding for decades). Bubbles form when long-term
// people take cues from short-term players. Book's example: Cisco stock roughly tripled in 1999 (Housel, Collab Fund
// 2018); many buyers at those prices were short-term traders. Concept only, not advice. No quote.
// Hook (ours): office-group tip "buy this, everyone is, it rises daily" — which game was he buying for, which are you?
// Desi example (ours): T20 batter swings at every ball, Test batter leaves outside off; copy the other game → out.
// Action (ours): write "when do I need this money?" next to each investment; ask a tipper "how long will you hold?".
// Callback (ours): their game, their pitch — play yours. Full overprint only in the callback.
// Plates: Blue = careful / long game, Pink = you / quick game, Yellow = the book's idea (rolls in at part 2).
// Voice: content/books/money-16/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 67.0;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'Someone in the office group wrote:'], [1.9, '“Buy this share, everyone is. It rises daily.”'],
  [4.354, 'You bought it too.'], [5.283, 'But the question is:'], [6.4, 'which game was he buying for, and which are you?'],
  [8.953, 'Morgan Housel’s book,'], [10.447, 'The Psychology of Money, says:'], [12.409, 'not everyone in the market plays the same game.'],
  [14.7, 'Some buy for a few days,'], [16.556, 'some for 20 years.'], [17.928, 'A price that’s fine for one'],
  [18.864, 'can be far too costly for another.'],
  [22.012, 'Think cricket.'], [22.924, 'A T20 batter swings at every ball.'], [25.593, 'A Test batter'],
  [26.31, 'leaves the ball outside off stump.'], [28.494, 'Both are right, in their own game.'],
  [30.162, 'But if the Test batter copies T20,'], [32.651, 'out early.'],
  [33.555, 'The book’s example:'], [34.805, 'in 1999, Cisco’s share price tripled.'], [37.997, 'Housel’s view:'],
  [39.27, 'many driving that price were quick-selling traders.'], [42.896, 'Long-term people copied them and got stuck.'],
  [45.244, 'The catch:'], [46.377, 'they weren’t wrong.'], [47.753, 'Their game was just different.'],
  [49.197, 'Try this today: next to each investment, write'], [52.246, '“When will I need this money?”'],
  [53.98, 'And next time you get a tip, ask:'], [56.295, '“How long will you hold it?”'],
  [57.859, 'Their game, their pitch.'], [59.794, 'You play your own game.'], [61.202, 'Tell me in the comments:'],
  [62.241, 'with money, are you a T20 player or a Test player?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function pill(s, x, y, size, bg, fg, padX = 34) { const w = measure(s, size, 900, 1) + padX * 2; rrect(x - w / 2, y - size * 1.1, w, size * 2.2, size * 1.1, bg); text(s, x, y + size * .36, size, fg, { w: 900, track: 1 }); }
// stumps + bails
function stumps(x, y, s, c, fly = 0) {
  for (let i = -1; i <= 1; i++) { g.save(); g.translate(x + i * 26 * s, y); g.rotate(fly * i * .5); rect(-6 * s, -170 * s, 12 * s, 170 * s, c); g.restore(); }
  rect(x - 40 * s, y - 182 * s - fly * 120, 36 * s, 10 * s, c); rect(x + 4 * s, y - 182 * s - fly * 90, 36 * s, 10 * s, c);
}
// a batter: person + bat; swing angle a (rad)
function batter(x, y, s, col, a, o = {}) {
  layer(() => person(x, y, s, col, Object.assign({ hair: P.blue, arm: -.4, armR: .4 }, o)));
  g.save(); g.translate(x + 40 * s * (o.flip ? -1 : 1), y - 150 * s); g.rotate(a);
  rrect(-10 * s, 0, 20 * s, 40 * s, 6 * s, P.blue); rrect(-18 * s, 36 * s, 36 * s, 140 * s, 10 * s, P.yellow);
  g.restore();
}
// stopwatch and calendar icons
function watch(x, y, r, c, k = 0) { ring(x, y, r, r * .16, c); rect(x - r * .18, y - r * 1.35, r * .36, r * .3, c); line([[x, y], [x + Math.sin(k) * r * .7, y - Math.cos(k) * r * .7]], r * .12, c); }
function calendar(x, y, w, c, lab) { rrect(x - w / 2, y - w * .45, w, w * .9, 16, c); rect(x - w / 2 + 14, y - w * .2, w - 28, w * .6, P.paper); text(lab, x, y + w * .22, w * .3, c, { w: 900 }); }

// ---------- S1 · hook: office group tip; you bought too; whose game? ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  rrect(230, 250, 620, 900, 60, P.blue); rrect(262, 320, 556, 760, 24, P.paper);
  text('OFFICE GROUP', 540, 390, 40, P.blue, { w: 900, track: 4 });
  rect(262, 420, 556, 6, P.blueT);
  if (t > T(0.4)) at(520, 520, pop(T(0.4)), () => { rrect(-230, -60, 460, 120, 26, P.pinkT); text('BUY THIS SHARE!', 0, 14, 40, P.pink, { w: 900 }); });
  if (t > T(1.9)) at(520, 680, pop(T(1.9)), () => { rrect(-230, -60, 460, 120, 26, P.pinkT); text('EVERYONE IS!', 0, 14, 40, P.pink, { w: 900 }); });
  // little rising chart in the chat
  const k = clamp((t - T(2.4)) / 1.6);
  if (k > 0) { const pts = []; for (let i = 0; i <= 30 * k; i++) { const x = i / 30; pts.push([320 + x * 440, 1000 - (x * x * .9 + .05 * Math.sin(x * 20)) * 180]); } if (pts.length > 1) line(pts, 12, P.pink); }
  if (t > T(4.354)) {
    layer(() => person(880, 1480, .9, P.pink, { hair: P.blue, smile: 1, bob: Math.sin(twos(t) * 6) * 3 }));
    if (t < T(5.283)) at(820, 1180, pop(T(4.354)), () => stamp('BOUGHT ✓', 0, 0, 44, P.blue, .04));
  }
  if (t > T(6.4)) {
    at(330, 1250, pop(T(6.4)), () => pill('HIS GAME?', 0, 0, 44, P.blue, P.paper));
    at(470, 1400, pop(T(7.3)), () => title('YOURS?', 0, 0, 70, P.blue, P.pink, 6, { w: 900 }));
  }
}
// ---------- S2 · the idea (Yellow rolls in): not one game; days vs 20 years; same price ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(12.409)) {
    const k = eo((t - T(8.953)) / .6);
    g.save(); g.translate(W / 2, 760 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 360, 40, P.blue, { w: 800, track: 4 });
    return;
  }
  at(W / 2, 340, pop(T(12.409)), () => stamp('NOT ONE GAME', 0, 0, 66, P.blue, -.03));
  rect(W / 2 - 4, 470, 8, 660, P.blueM);
  // left lane: quick game (pink)
  if (t > T(14.7)) at(290, 600, pop(T(14.7)), () => watch(0, 0, 90, P.pink, twos(t) * 3));
  if (t > T(14.7)) { layer(() => person(290, 1000, .7, P.pink, { hair: P.blue })); at(290, 1080, pop(T(15.1)), () => text('FEW DAYS', 0, 0, 50, P.pink, { w: 900, track: 2 })); }
  // right lane: long game (blue)
  if (t > T(16.556)) at(790, 600, pop(T(16.556)), () => calendar(0, 0, 200, P.blue, '20Y'));
  if (t > T(16.556)) { layer(() => person(790, 1000, .7, P.blue, { hair: P.blue, glasses: 1 })); at(790, 1080, pop(T(16.9)), () => text('20 YEARS', 0, 0, 50, P.blue, { w: 900, track: 2 })); }
  if (t > T(17.928)) at(W / 2, 1200, pop(T(17.928)), () => { rrect(-170, -60, 340, 120, 60, P.yellow); text('SAME PRICE', 0, 16, 46, P.blue, { w: 900, track: 2 }); });
  if (t > T(18.4)) check(290, 1300, 2, P.pink);
  if (t > T(18.864)) { cross(790, 1300, 2, P.blue); at(790, 1390, pop(T(19.2)), () => text('TOO COSTLY', 0, 0, 34, P.blue, { w: 900, track: 2 })); }
  if (t > T(18.4)) at(290, 1390, pop(T(18.4)), () => text('FINE', 0, 0, 34, P.pink, { w: 900, track: 2 }));
}
// ---------- S3 · desi example: T20 vs Test ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT);
  rect(140, 480, 800, 1000, P.yelT); // pitch strip
  rect(0, 1300, W, 180, P.blueM);
  if (t < T(30.162)) {
    text('TWO GAMES', W / 2, 340, 60, P.blue, { w: 900, track: 4 });
    // T20 batter (pink), swings every ball
    if (t > T(22.924)) {
      const ph = (twos(t) * 2.2) % 1, a = -2.2 + 2.8 * Math.sin(ph * Math.PI);
      stumps(160, 1300, .8, P.blue);
      batter(300, 1300, .8, P.pink, a);
      at(300, 560, pop(T(22.924)), () => pill('T20', 0, 0, 50, P.pink, P.paper));
      at(300, 700, pop(T(23.4)), () => text('SWING EVERY BALL', 0, 0, 34, P.pink, { w: 900, track: 1 }));
    }
    // Test batter (blue), leaves outside off
    if (t > T(25.593)) {
      stumps(700, 1300, .8, P.blue);
      batter(840, 1300, .8, P.blue, -2.6, { glasses: 1 });
      at(800, 560, pop(T(25.593)), () => pill('TEST', 0, 0, 50, P.blue, P.paper));
      if (t > T(26.31)) {
        const bx = 1000 - clamp((t - T(26.4)) / 1.2) * 300; circle(bx, 1080 - Math.abs(Math.sin(bx / 70)) * 60, 16, P.red);
        at(800, 700, pop(T(26.31)), () => text('LEAVE IT', 0, 0, 40, P.blue, { w: 900, track: 2 }));
      }
    }
    if (t > T(28.494)) { at(300, 830, pop(T(28.494)), () => check(0, 0, 2, P.pink)); at(800, 830, pop(T(28.7)), () => check(0, 0, 2, P.blue)); }
    return;
  }
  // Test batter copies T20 → out
  text('COPY THE OTHER GAME?', W / 2, 340, 52, P.blue, { w: 900, track: 2 });
  const fly = t > T(32.651) ? eo((t - T(32.651)) / .4) : 0;
  const ph = (twos(t) * 2.2) % 1, a = -2.2 + 2.8 * Math.sin(ph * Math.PI);
  stumps(400, 1300, 1, P.blue, fly);
  batter(580, 1300, 1, P.blue, fly > 0 ? .6 : a, { glasses: 1, mouth: fly > 0 ? 'o' : undefined });
  at(780, 600, pop(T(30.4)), () => pill('TEST PLAYS T20?', 0, 0, 44, P.violet, P.paper));
  if (t > T(32.651)) at(W / 2, 800, pop(T(32.651)), () => title('OUT!', 0, 0, 160, P.blue, P.pink, 9, { w: 900 }));
}
// ---------- S4 · book's example: Cisco 1999 tripled; traders drove it; long-term copied; catch ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(45.244)) {
    text('THE BOOK’S EXAMPLE', W / 2, 330, 46, P.blue, { w: 900, track: 3 });
    at(330, 440, pop(T(34.805)), () => pill('CISCO · 1999', 0, 0, 40, P.blue, P.paper));
    // bars: Jan 1999 = 1, end 1999 = 3
    const k = eo((t - T(35.4)) / 1.4);
    rect(140, 1100, 800, 8, P.blue);
    if (t > T(35.0)) { rect(250, 1100 - 160, 200, 160, P.blueM); text('JAN', 350, 1150, 36, P.blue, { w: 800, track: 2 }); }
    if (k > 0) { rect(630, 1100 - 480 * k, 200, 480 * k, P.pink); text('DEC', 730, 1150, 36, P.blue, { w: 800, track: 2 }); }
    if (t > T(36.6)) at(730, 540, pop(T(36.6)), () => stamp('×3', 0, 0, 80, P.blue, .05));
    if (t > T(39.27)) {
      // quick traders (pink, with stopwatches) pushing the bar up
      [[640, 1.0], [880, .9]].forEach(([x, s], i) => { if (t > T(39.4 + i * .4)) { layer(() => person(x, 1480, .55 * s, P.pink, { hair: P.blue, arm: 1.2, bob: Math.sin(twos(t) * 7 + i) * 4 })); watch(x, 1480 - 190 * s, 22, P.pink, twos(t) * 4); } });
      at(760, 1230, pop(T(39.27)), () => pill('QUICK TRADERS', 0, 0, 36, P.pink, P.paper));
    }
    if (t > T(42.896)) {
      layer(() => person(230, 1480, .6, P.blue, { hair: P.blue, glasses: 1, mouth: 'o' }));
      at(320, 800, pop(T(42.896)), () => { rrect(-210, -60, 420, 120, 26, P.blue); text('COPIED', 0, 14, 44, P.paper, { w: 900, track: 2 }); });
      if (t > T(44.1)) at(320, 670, pop(T(44.1)), () => stamp('STUCK', 0, 0, 52, P.pink, -.05));
    }
    return;
  }
  rect(0, 200, W, 1300, P.yelT);
  text('THE CATCH', W / 2, 380, 64, P.pink, { w: 900, track: 4 });
  if (t > T(46.377)) at(W / 2, 640, pop(T(46.377)), () => { title('NOT WRONG', 0, 0, 100, P.blue, P.pink, 7, { w: 900 }); });
  if (t > T(47.753)) at(W / 2, 960, pop(T(47.753)), () => { rrect(-430, -120, 860, 240, 30, P.blue); text('JUST A', 0, -16, 54, P.yellow, { w: 900, track: 4 }); text('DIFFERENT GAME', 0, 66, 74, P.paper, { w: 900, track: 2 }); });
  if (t > T(47.753)) { watch(260, 1290, 60, P.pink, twos(t) * 3); text('VS', W / 2, 1320, 70, P.violet, { w: 900 }); calendar(820, 1290, 140, P.blue, '20Y'); }
}
// ---------- S5 · try today: "when do I need this money?" + "how long will you hold it?" ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 600, 18, P.paper);
  text('INVESTMENT', 160, 510, 36, P.blue, { w: 900, track: 2, align: 'left' });
  text('NEED IT WHEN?', 930, 510, 36, P.pink, { w: 900, track: 2, align: 'right' });
  rect(140, 540, 800, 6, P.blue);
  const rows = [['SIP', '20 YRS', 50.6], ['FD', '2 YRS', 51.4], ['GOLD', '10 YRS', 52.246]];
  rows.forEach(([a, b, v], i) => {
    if (t > T(v)) { const y = 640 + i * 120; text(a, 160, y, 52, P.blue, { w: 800, align: 'left' }); at(820, y - 16, pop(T(v + .2)), () => pill(b, 0, 0, 34, P.pink, P.paper)); rect(140, y + 40, 800, 4, P.blueT); }
  });
  if (t > T(53.98)) {
    layer(() => person(230, 1480, .75, P.pink, { hair: P.blue, arm: 1.3 }));
    at(620, 1180, pop(T(53.98)), () => { rrect(-300, -60, 600, 120, 26, P.pinkT); text('TIP: BUY THIS!', 0, 14, 44, P.pink, { w: 900 }); });
  }
  if (t > T(56.295)) at(620, 1340, pop(T(56.295)), () => bubble(0, 0, 640, 130, 'HOW LONG WILL YOU HOLD?', P.blue, 40, -1));
}
// ---------- S6 · callback: THEIR GAME / PLAY YOURS (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  at(W / 2, 450, pop(T(57.9)), () => title('THEIR GAME,', 0, 0, 92, P.blue, P.pink, 7, { w: 900 }));
  at(W / 2, 570, pop(T(58.6)), () => text('THEIR PITCH', 0, 0, 64, P.blue, { w: 900, track: 4 }));
  const k = eio((t - T(59.794)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(59.794)) {
    over(() => text('PLAY', W / 2, 800, 120, P.pink, { w: 900, track: 4 }));
    over(() => text('YOURS', W / 2, 950, 160, P.pink, { w: 900, track: 4 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('PLAY', W / 2, 800, 120, P.blueM, { w: 900, track: 4 }); text('YOURS', W / 2, 950, 160, P.blueM, { w: 900, track: 4 }); g.restore(); });
    over(() => rect(200, 985, 680, 30, P.yellow));
  }
  if (t > T(61.202)) text('WITH MONEY, YOU ARE…', W / 2, 1100, 44, P.blue, { w: 900, track: 2 });
  [['T20', W / 2 - 200, P.pink, T(62.9)], ['TEST', W / 2 + 200, P.blue, T(63.9)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1300, pop(t0, .3), () => pill(s, 0, 0, 52, c, P.paper)); });
  if (t > T(63.9)) title('or', W / 2 - 14, 1318, 48, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(8.953), draw: s1, gate: () => [1, 0, 1], drift: t => (t > T(6.4) && t < T(7.6)) ? 14 * eo((t - T(6.4)) / 1.2) : 0 },
  { t0: T(8.953), t1: T(22.012), draw: s2, sweep: t => [1e5, -200 + ((t - T(8.953)) / .7) * 1500, 1e5] },
  { t0: T(22.012), t1: T(33.555), draw: s3 },
  { t0: T(33.555), t1: T(49.197), draw: s4 },
  { t0: T(49.197), t1: T(57.859), draw: s5, sweep: t => [1e5, -200 + ((t - T(49.197)) / .7) * 1500, 1e5] },
  { t0: T(57.859), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(1.9), T(4.354), T(7.3), T(12.409), T(17.928), T(18.864), T(28.494), T(32.651), T(36.6), T(44.1), T(47.753), T(56.295), T(59.794), T(63.9)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(8.953), type: 'plate' }, { t: T(9.25), type: 'roller' }, { t: T(49.197), type: 'roller' },
  ...[0.4, 1.9, 6.4, 14.7, 16.556, 22.924, 25.593, 34.805, 39.27, 42.896, 46.377, 53.98, 57.9, 62.9].map(v => ({ t: T(v), type: 'pop' })),
  ...[35.4, 35.9, 36.3, 50.6, 51.4, 52.246].map(v => ({ t: T(v), type: 'tick' })),
  ...[4.354, 7.3, 12.409, 17.928, 18.864, 28.494, 36.6, 44.1, 47.753, 56.295, 63.9].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(32.651), type: 'fall' },
  { t: T(59.794), type: 'meet' },
  ...[0, 5.283, 8.953, 12.409, 22.012, 30.162, 33.555, 45.244, 49.197, 57.859].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 66.0, type: 'end' },
];
window.FILM = { dur: DUR, ep: 16, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(57.859), vo: VO };
})();
