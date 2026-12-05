// One Page · The Psychology of Money (Morgan Housel) · EP 06/20 — "Tails: a few events decide most of the result"
// Idea: (book ch. 6, "Tails, You Win") big results come from a few rare events — the tails. You can be wrong often
// and still win if the few wins are big. Desi hook (ours): a producer makes 10 films — 7 flop, 2 do OK, 1 blockbuster —
// and still ends in profit. Book's data: J.P. Morgan study of the Russell 3000, 1980–2014: ~40% of companies lost at
// least 70% of their value and never recovered; ~7% of companies produced effectively all of the index's gains.
// Catch: you can't know the blockbuster in advance, and tails sit in your behaviour too — a few scary moments, not the
// calm years, decide the result. Action: write one line today — "if the market falls 30%, I will …" — decided calmly now.
// Plates: Blue = the careful world, Pink = you / risk, Yellow = the book's idea (the tail, money).
// Yellow rolls in at part 2; full three-plate overprint only in the callback (CALM WHEN IT COUNTS).
// Voice: content/books/money-06/voice.wav starts at VO; all times below are film time (= voice phrase start + VO).
(function () {
const VO = 0.5;
const DUR = 62.8;
const V = [   // [voice time, subtitle]
  [0.06, 'A producer made ten films.'], [1.96, 'Seven flopped,'], [2.88, 'two did okay,'], [3.92, 'and one was a blockbuster.'],
  [5.15, 'The total?'], [5.95, 'A solid profit.'], [7.21, 'So to win, do you have to be right every time?'],
  [10.18, 'Morgan Housel’s book,'], [11.78, 'The Psychology of Money,'], [13.23, 'says:'], [13.93, 'no.'],
  [14.48, 'Big results'], [15.51, 'come from a few rare events.'], [17.39, 'The book calls them tails.'],
  [18.94, 'You can be wrong many times'], [20.78, 'and still win.'],
  [22.28, 'The book has some data.'], [23.50, 'From 1980 to 2014,'], [25.71, 'in a big US stock index,'], [27.61, 'about 40% of companies'], [29.30, 'lost most of their value.'],
  [30.94, 'And almost all of the index’s gains'], [32.60, 'came from just 7% of companies.'],
  [35.03, 'The catch:'], [36.09, 'you can’t know in advance'], [37.32, 'which one will be the blockbuster.'], [39.07, 'And tails live in your behaviour too.'],
  [41.16, 'As Housel sees it,'], [42.44, 'not the calm years,'], [43.82, 'but a few scary moments'], [45.11, 'decide your result.'],
  [46.85, 'Today, write one line:'], [48.65, 'if the market falls 30%,'], [50.37, 'what will I do?'], [51.59, 'Decide it now, with a calm mind.'],
  [53.65, 'You don’t need to be right every time —'], [55.42, 'just stay calm in the big moment.'], [57.10, 'Tell me in the comments:'],
  [58.12, 'do you want every small win,'], [59.77, 'or one big one?'],
];
const SUBS = V.map(([t, s]) => [+(t + VO).toFixed(2), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };
function star(x, y, r, c) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } poly(p, c); }
// a film card (generic clapperboard; no real film)
function film(x, y, s, state) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const base = state === 'hit' ? P.yellow : state === 'ok' ? P.blueM : state === 'flop' ? P.blueT : P.blueM;
  rrect(-70, -40, 140, 110, 10, base);
  // clapper stripes
  rect(-70, -66, 140, 26, P.blue); for (let i = 0; i < 4; i++) poly([[-62 + i * 36, -66], [-44 + i * 36, -66], [-56 + i * 36, -40], [-74 + i * 36, -40]].map(([a, b]) => [Math.max(-70, a), b]), P.paper);
  if (state === 'flop') { line([[-40, -10], [40, 50]], 12, P.pink); line([[40, -10], [-40, 50]], 12, P.pink); }
  if (state === 'ok') text('OK', 0, 34, 44, P.blue, { w: 900 });
  if (state === 'hit') star(0, 18, 38, P.pink);
  g.restore();
}

// ---------- S1 · hook: ten films, 7 flop, 2 ok, 1 hit — still profit (Blue + Pink, a yellow hit) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT);
  text('ONE PRODUCER · 10 FILMS', W / 2, 320, 52, P.blue, { w: 900, track: 3 });
  const state = i => i < 7 ? (t > 2.46 + i * .1 ? 'flop' : '') : i < 9 ? (t > 3.38 ? 'ok' : '') : (t > 4.42 ? 'hit' : '');
  for (let i = 0; i < 10; i++) {
    const c = i % 5, r = Math.floor(i / 5), x = 160 + c * 190, y = 540 + r * 250;
    const k = pop(.5 + i * .12, .3);
    const big = i === 9 && t > 4.42 ? 1 + .25 * pop(4.42) : 1;
    at(x, y, k * big, () => film(0, 0, 1.05, state(i)));
  }
  if (t > 2.46) at(250, 1000, pop(2.46), () => stamp('7 FLOP', 0, 0, 40, P.pink, -.04));
  if (t > 3.38) at(560, 1000, pop(3.38), () => stamp('2 OK', 0, 0, 40, P.blue, .03));
  if (t > 4.42) at(860, 1000, pop(4.42), () => stamp('1 HIT', 0, 0, 40, P.violet, -.03));
  if (t > 5.65) {
    // the money bar: small losses down (pink), one tall gain up (blue)
    const k = eo((t - 5.65) / .8), y0 = 1250;
    rect(120, y0, 840, 6, P.blue);
    for (let i = 0; i < 7; i++) rect(140 + i * 80, y0 + 6, 56, 70 * k, P.pinkM);
    for (let i = 0; i < 2; i++) rect(700 + i * 80, y0 - 40 * k, 56, 40 * k, P.blueM);
    rect(880, y0 - 160 * k, 60, 160 * k, P.blue);
    text('TOTAL?', 300, 1180, 46, P.blue, { w: 900, track: 2 });
  }
  if (t > 6.45) at(640, 1150, pop(6.45), () => stamp('PROFIT', 0, 0, 44, P.blue, .04));
  if (t > 7.71) at(W / 2, 1440, pop(7.71), () => title('RIGHT EVERY TIME?', 0, 0, 74, P.blue, P.pink, 6, { w: 900 }));
}
// ---------- S2 · the idea: Yellow arrives with the book ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - 10.68) / .6);
  g.save(); g.translate(W / 2, 780 + (1 - k) * 80);   // a generic closed book block (not the real cover)
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  text('CHAPTER IDEA: TAILS', W / 2, 1300, 44, P.blue, { w: 800, track: 3 });
  if (t > 14.43) at(W / 2 + 230, 1060, pop(14.43, .25), () => stamp('NO.', 0, 0, 90, P.blue, -.08));
}
// ---------- S2b · the tail: many small bars, one huge one ----------
function s2b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1300, W, 200, P.blueT);
  text('BIG RESULTS', W / 2, 310, 60, P.violet, { w: 900, track: 3 });
  if (t > 16.01) text('= A FEW RARE EVENTS', W / 2, 380, 44, P.blue, { w: 800, track: 2 });
  const x0 = 110, y0 = 1220, n = 16;
  rect(x0, y0, 860, 6, P.blue);
  const H = [40, 70, 30, 55, 25, 60, 35, 80, 20, 45, 65, 30, 50, 40, 90, 0];
  for (let i = 0; i < n - 1; i++) { const k = eo((t - 15.1 - i * .05) / .3); rect(x0 + 10 + i * 52, y0 - H[i] * k, 38, H[i] * k, P.blueM); }
  // the tail bar: grows huge in Yellow
  const kt = eo((t - 16.01) / .9), hT = 640 * kt;
  if (kt > 0) { rect(x0 + 10 + 15 * 52, y0 - hT, 46, hT, P.yellow); over(() => rect(x0 + 10 + 15 * 52, y0 - hT, 46, 26, P.pinkM)); }
  if (t > 17.89) at(700, 640, pop(17.89), () => { stamp('THE TAIL', 0, 0, 46, P.pink, -.03); line([[150, 10], [210, 40]], 10, P.pink); });
  // wrong often: x marks over the small bars; still win
  if (t > 19.44) for (let i = 0; i < 9; i++) if (t > 19.44 + i * .12) { const x = x0 + 29 + i * 52 * 1.5, y = 1100; line([[x - 18, y - 18], [x + 18, y + 18]], 9, P.pink); line([[x + 18, y - 18], [x - 18, y + 18]], 9, P.pink); }
  if (t > 19.44) at(330, 980, pop(19.44), () => text('WRONG OFTEN', 0, 0, 50, P.pink, { w: 900, track: 2 }));
  if (t > 21.28) at(W / 2, 1410, pop(21.28), () => title('STILL WIN', 0, 0, 90, P.blue, P.pink, 7, { w: 900 }));
}
// ---------- S3 · the book's data: 100 dots = the index ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  text('DATA FROM THE BOOK', W / 2, 300, 46, P.blue, { w: 900, track: 3 });
  if (t > 24.0) at(W / 2, 390, pop(24.0), () => stamp('1980 – 2014', 0, 0, 44, P.blue, -.02));
  if (t > 26.21) at(W / 2, 490, pop(26.21), () => text('A BIG US STOCK INDEX (RUSSELL 3000)', 0, 0, 34, P.violet, { w: 800, track: 1 }));
  const gx = 150, gy = 600, sp = 64;
  const lost = i => (i * 37) % 100 < 40, star7 = [3, 18, 34, 51, 66, 82, 97];
  for (let i = 0; i < 100; i++) {
    const c = i % 10, r = Math.floor(i / 10), x = gx + c * sp, y = gy + r * sp;
    const k = pop(26.21 + (c + r) * .03, .25); if (k <= 0) continue;
    let col = P.blueM;
    if (t > 28.11 && lost(i) && !star7.includes(i)) col = P.pinkT;
    if (t > 33.1 && star7.includes(i)) col = P.yellow;
    if (t > 31.44 && !star7.includes(i) && !(t > 28.11 && lost(i))) col = P.blueT;
    at(x, y, k * (t > 33.1 && star7.includes(i) ? 1 + .35 * pop(33.1) : 1), () => circle(0, 0, 24, col));
    if (t > 28.11 && lost(i) && !star7.includes(i)) line([[x - 14, y + 14], [x + 14, y - 14]], 6, P.pink);
  }
  if (t > 28.11) at(W / 2, 1290, pop(28.11), () => { text('~40% LOST 70%+', 0, 0, 52, P.pink, { w: 900, track: 1 }); text('and never recovered', 0, 50, 34, P.pink, { w: 600 }); });
  if (t > 33.1) at(925, 880, pop(33.1), () => { rrect(-120, -70, 240, 140, 20, P.yellow); title('7%', 0, 34, 96, P.blue, P.pink, 5, { w: 900 }); });
  if (t > 33.1) at(W / 2, 1440, pop(33.4), () => text('7% MADE NEARLY ALL THE GAINS', 0, 0, 44, P.blue, { w: 900, track: 2 }));
}
// ---------- S4 · catch: you can't pick the hit in advance ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  text('THE CATCH', W / 2, 320, 60, P.pink, { w: 900, track: 4 });
  if (t > 36.59) at(W / 2, 450, pop(36.59), () => stamp('CAN’T KNOW IN ADVANCE', 0, 0, 40, P.blue, -.02));
  for (let i = 0; i < 5; i++) {
    const x = 160 + i * 190, y = 760, k = pop(35.6 + i * .1, .3);
    const shuffle = t > 37.82 ? 18 * Math.sin((twos(t) + i) * 5) : 0;
    at(x, y + shuffle, k, () => { rrect(-75, -100, 150, 200, 14, P.blue); text('?', 0, 36, 110, P.paper, { w: 900 }); });
  }
  if (t > 37.82) at(W / 2, 980, pop(37.82), () => text('WHICH ONE IS THE HIT?', 0, 0, 48, P.blue, { w: 900, track: 2 }));
  if (t > 39.57) at(W / 2, 1200, pop(39.57), () => { rrect(-430, -70, 860, 140, 70, P.pink); text('TAILS IN YOUR BEHAVIOUR TOO', 0, 16, 44, P.paper, { w: 900, track: 1 }); });
}
// ---------- S4b · calm years vs a few scary moments ----------
function s4b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1320, W, 180, P.blueT);
  text('AS HOUSEL SEES IT', W / 2, 320, 48, P.blue, { w: 900, track: 3 });
  const x0 = 100, y0 = 860, w = 880, k = clamp((t - 41.4) / 1.6);
  const spikes = [.28, .63, .86];
  const pts = [];
  for (let i = 0; i <= 120 * k; i++) {
    const u = i / 120; let y = y0 + 8 * Math.sin(u * 50);
    if (t > 44.32) spikes.forEach(s => { const d = Math.abs(u - s); if (d < .025) y += 260 * (1 - d / .025) * eo((t - 44.32) / .5); });
    pts.push([x0 + w * u, y]);
  }
  if (pts.length > 1) line(pts, 12, P.blue);
  text('YEARS →', x0 + w - 80, y0 - 60, 32, P.blue, { w: 700 });
  if (t > 42.94) at(330, 700, pop(42.94), () => { text('CALM YEARS', 0, 0, 50, P.blue, { w: 900, track: 2 }); line([[-160, 30], [160, 30]], 8, P.pink); });
  if (t > 44.32) spikes.forEach((s, i) => at(x0 + w * s, y0 + 300, pop(44.32 + i * .12), () => circle(0, 0, 28, P.pink)));
  if (t > 44.32) at(W / 2, 1250, pop(44.32), () => stamp('A FEW SCARY MOMENTS', 0, 0, 36, P.pink, .03));
  if (t > 45.61) at(W / 2, 1420, pop(45.61), () => title('DECIDE YOUR RESULT', 0, 0, 70, P.blue, P.pink, 6, { w: 900 }));
}
// ---------- S5 · try today: one line, decided calmly ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 990, 18, P.paper);
  for (let y = 520; y < 1400; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 950, P.pinkM);
  typeOn('WRITE ONE LINE:', 240, 600, 47.35, 50, P.blue, .6, { align: 'left' });
  typeOn('IF THE MARKET', 240, 760, 49.15, 62, P.pink, .5, { align: 'left', w: 900 });
  typeOn('FALLS 30%,', 240, 840, 49.6, 62, P.pink, .4, { align: 'left', w: 900 });
  typeOn('I WILL: ____________', 240, 980, 50.87, 56, P.blue, .6, { align: 'left', w: 900 });
  if (t > 52.09) typeOn('DECIDE NOW. CALMLY.', 240, 1200, 52.09, 56, P.violet, .6, { align: 'left', w: 900 });
  if (t > 53.2) at(860, 1310, pop(53.2), () => { rrect(-60, -60, 120, 120, 14, P.blue); line([[-30, 0], [-6, 26], [36, -30]], 16, P.yellow); });
}
// ---------- S6 · callback: CALM WHEN IT COUNTS (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  if (t > 54.15) at(W / 2, 330, pop(54.15), () => text('NOT RIGHT EVERY TIME —', 0, 0, 46, P.blue, { w: 800, track: 2 }));
  const k = eio((t - 55.9) / 1.0), sp = 20 + 200 * (1 - k);
  const big = (s, y) => {
    over(() => text(s, W / 2, y, 128, P.blue, { w: 900, track: 3 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text(s, W / 2, y, 128, P.pinkM, { w: 900, track: 3 }); g.restore(); });
  };
  rrect(100, 400, 880, 430, 30, P.yellow);
  if (t > 55.9) { big('CALM WHEN', 590); big('IT COUNTS', 760); }
  if (t > 57.6) at(W / 2, 1000, pop(57.6), () => text('WHICH DO YOU WANT?', 0, 0, 48, P.violet, { w: 900, track: 2 }));
  [['SMALL WINS', W / 2 - 245, P.pink, 58.62], ['ONE BIG WIN', W / 2 + 255, P.blue, 60.27]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1330, pop(t0, .3), () => { rrect(-210, -60, 420, 120, 60, c); text(s, 0, 16, 44, P.paper, { w: 900, track: 2 }); }); });
  if (t > 60.27) title('or', W / 2 + 5, 1348, 48, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: 10.55, draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > 7.8 && t < 10.4) ? 14 * eo((t - 7.8) / 1.4) : 0 },
  { t0: 10.55, t1: 14.9, draw: s2, sweep: t => [1e5, -200 + ((t - 10.55) / .7) * 1500, 1e5] },
  { t0: 14.9, t1: 22.7, draw: s2b },
  { t0: 22.7, t1: 35.4, draw: s3 },
  { t0: 35.4, t1: 41.5, draw: s4, sweep: t => [1e5, -200 + ((t - 35.4) / .7) * 1500, 1e5] },
  { t0: 41.5, t1: 47.2, draw: s4b },
  { t0: 47.2, t1: 54.0, draw: s5 },
  { t0: 54.0, t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [2.46, 4.42, 6.45, 7.71, 14.43, 16.01, 17.89, 21.28, 24.0, 28.11, 33.1, 36.59, 39.57, 44.32, 45.61, 53.2, 55.9, 58.62, 60.27];
const EV = [
  { t: 0.0, type: 'plate' }, { t: 10.55, type: 'plate' }, { t: 11.1, type: 'roller' }, { t: 35.4, type: 'roller' },
  ...[3.38, 5.65, 16.01, 19.44, 26.21, 31.44, 37.82, 42.94, 49.15, 50.87, 54.15, 57.6, 58.62, 60.27].map(t => ({ t, type: 'pop' })),
  ...[2.46, 2.56, 2.66, 2.76, 2.86, 2.96, 3.06].map(t => ({ t, type: 'tick' })),
  ...[47.4, 47.7, 48.0, 52.2, 52.5, 52.8].map(t => ({ t, type: 'tick' })),
  { t: 4.42, type: 'stamp' }, { t: 6.45, type: 'stamp' }, { t: 7.71, type: 'stamp' }, { t: 14.43, type: 'stamp' }, { t: 17.89, type: 'stamp' }, { t: 21.28, type: 'stamp' },
  { t: 24.0, type: 'stamp' }, { t: 28.11, type: 'fall' }, { t: 33.1, type: 'stamp' }, { t: 36.59, type: 'stamp' }, { t: 39.57, type: 'stamp' },
  { t: 44.32, type: 'snap' }, { t: 45.61, type: 'stamp' }, { t: 53.2, type: 'stamp' },
  { t: 55.9, type: 'meet' },
  ...[0, 10.55, 14.9, 22.7, 35.4, 41.5, 47.2, 54.0].map(t => ({ t, type: 'cut' })),
  { t: 61.2, type: 'end' },
];
window.FILM = { dur: DUR, ep: 6, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: 54.15, vo: VO };
})();
