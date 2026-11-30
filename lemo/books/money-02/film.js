// One Page · The Psychology of Money (Morgan Housel) · EP 02/20 — "Luck & risk"
// Idea: luck and risk are two sides of one coin — every result is partly shaped by forces outside your control
// (book ch. 2 "Luck & Risk": Bill Gates's school had a computer in 1968; his equally bright friend Kent Evans died in a
// mountaineering accident before finishing school). Judge outcomes (yours and others') with that in mind.
// Plates: Blue = effort / the careful world, Pink = you + risk, Yellow = the book's idea (luck, the coin). Yellow rolls in at
// part 2; the three plates fully overprint only in the callback (effort + luck + risk = the result).
// Voice: content/books/money-02/voice.wav starts at VO; cue times = tighten.py phrase starts + VO.
(function () {
const VO = 0.5;
const DUR = 64.4;
const SUBS = [
  [0.56, 'Two friends put money on the same idea.'], [3.56, 'One’s money doubles — “genius!”'], [6.46, 'The other’s sinks — “fool!”'], [9.27, 'But was the difference really brains?'],
  [11.18, 'Morgan Housel’s book, The Psychology of Money, says:'], [14.91, 'luck and risk are two sides of one coin.'], [18.19, 'Every result is partly made of things'], [21.39, 'that are out of your control.'],
  [23.06, 'Picture two friends:'], [24.84, 'same college, same hard work.'], [26.89, 'One gets hired in a boom year,'], [28.93, 'the other in a year of layoffs.'], [30.95, 'One thinks, “I’m smart.”'], [32.83, 'The other, “I’m useless.”'],
  [34.70, 'The book tells Bill Gates’s story.'], [37.50, 'In 1968, his school was one of the few with a computer.'], [41.68, 'That was luck.'], [42.85, 'His equally bright friend, Kent Evans,'], [45.67, 'died in a mountain accident at 17.'], [48.37, 'That was risk.'],
  [49.40, 'Try this today.'], [50.53, 'Write down one win and one loss,'], [52.38, 'and what in each was in your control, and what wasn’t.'],
  [55.93, 'No pride in a win, no shame in a loss.'], [58.22, 'Tell me in the comments:'], [60.46, 'your biggest win — effort or luck?'],
];
const pop = (t0, d = .35) => back((tNow - t0) / d);
let tNow = 0;
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
function cap(x, y, s) { poly([[x - 78 * s, y], [x, y - 30 * s], [x + 78 * s, y], [x, y + 30 * s]], P.blue); rect(x - 4 * s, y, 8 * s, 50 * s, P.blue); circle(x, y + 52 * s, 10 * s, P.blue); }
function stack(x, base, n, k = 1) { for (let i = 0; i < n; i++) { const y = base - i * 30 * k; ellipse(x, y, 62, 20, 0, P.blueM); over(() => ellipse(x, y - 4, 58, 16, 0, P.blueT)); } }

// ---------- S1 · hook: same bet, two results (Blue + Pink only) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W / 2, 1300, P.blueT); rect(W / 2, 200, W / 2, 1300, P.pinkT);
  rect(0, 1260, W, 240, P.blueM); over(() => rect(W / 2, 1260, W / 2, 240, P.pinkM));
  const tt = twos(t);
  // the shared idea: one jar in the middle both drop money into
  rrect(440, 1040, 200, 220, 30, P.blue); rrect(460, 1010, 160, 40, 10, P.blue); rect(470, 1080, 140, 14, P.paper);
  text('IDEA', 540, 1190, 40, P.paper, { w: 900, track: 2 });
  // left result: a stack that grows; right: a stack that sinks
  const up = eo((t - 3.6) / 1.2), dn = eo((t - 6.5) / 1.2);
  stack(190, 1250, Math.round(3 + 5 * up)); stack(890, 1250 + 110 * dn, Math.max(1, Math.round(3 - 2 * dn)));
  layer(() => person(310, 1300, 1.05, P.blue, { hair: P.blue, bob: 3 * Math.sin(tt * 2.2), armR: t < 2.5 ? 1.2 : .2, smile: t > 3.6 }));
  layer(() => person(770, 1300, 1.05, P.pink, { hair: P.violet, flip: true, glasses: true, bob: 3 * Math.sin(tt * 2.2 + 1), armR: t < 2.5 ? 1.2 : .2, mouth: t > 6.5 ? 'o' : null }));
  at(270, 560, pop(3.6), () => bubble(0, 0, 330, 110, 'GENIUS!', P.blue, 54, 1));
  at(800, 560, pop(6.5), () => bubble(0, 0, 300, 110, 'FOOL!', P.pink, 54, -1));
  at(W / 2, 400, pop(9.3, .3), () => title('?', 0, 90, 300, P.blue, P.pink, 12, { w: 900 }));
}
// ---------- S2 · the idea: Yellow arrives ----------
function s2(t, lt) {
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - 11.2) / .6);
  g.save(); g.translate(W / 2, 800 + (1 - k) * 80);   // a generic closed book block (not the real cover)
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  text('CHAPTER IDEA: LUCK & RISK', W / 2, 1330, 42, P.blue, { w: 800, track: 2 });
}
function s2b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  title('LUCK & RISK', W / 2, 360, 112, P.blue, P.pink, 8, { w: 900 });
  // the coin spins, then settles showing both faces in turn; scaleX = cos(phase)
  const ph = Math.min(lt, 2.6) * TAU * .55 + (lt > 2.6 ? 0 : 0), sx = Math.cos(ph), luck = sx >= 0;
  g.save(); g.translate(W / 2, 800 - 60 * Math.abs(Math.sin(ph * .5)) * (lt < 2.6 ? 1 : 0)); g.scale(Math.max(.04, Math.abs(sx)), 1);
  if (luck) { circle(0, 0, 270, P.yellow); over(() => ring(0, 0, 220, 26, P.blueM)); text('LUCK', 0, 34, 104, P.blue, { w: 900 }); }
  else { circle(0, 0, 270, P.red); ring(0, 0, 220, 26, P.paper); text('RISK', 0, 34, 104, P.paper, { w: 900 }); }
  g.restore();
  ellipse(W / 2, 1150, 230 * Math.max(.3, Math.abs(sx)), 24, 0, P.blueM);
  if (lt > 1.2) text('TWO SIDES · ONE COIN', W / 2, 1300, 48, P.blue, { w: 800, track: 3 });
}
function s2c(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  const cx = W / 2, cy = 800, r = 330, a = eo((t - 18.4) / 1.4) * TAU * .58;
  circle(cx, cy, r + 10, P.paper); circle(cx, cy, r, P.yellow);
  g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.max(.01, a)); g.closePath(); fill(P.blue);
  text('YOUR RESULT', cx, 400, 50, P.blue, { w: 900, track: 3 });
  if (t > 19.4) { text('EFFORT', cx + 150, cy + 40, 48, P.paper, { w: 900, track: 2 }); }
  if (t > 20.0) { text('LUCK', cx - 160, cy - 40, 50, P.blue, { w: 900, track: 2 }); text('+ RISK', cx - 160, cy + 20, 50, P.pink, { w: 900, track: 2 }); }
  at(cx, 1320, pop(21.4), () => stamp('OUT OF YOUR CONTROL', 0, 0, 46, P.pink, -.03));
}
// ---------- S3 · two friends, same start ----------
function s3(t, lt) {
  rect(0, 200, W, 1300, P.yelT); rect(0, 1300, W, 200, P.blueM);
  const tt = twos(t);
  // a college gate: a blue arch
  g.beginPath(); g.moveTo(140, 1300); g.lineTo(140, 640); g.arc(W / 2, 640, 400, Math.PI, 0); g.lineTo(940, 1300); g.lineTo(820, 1300); g.lineTo(820, 680);
  g.arc(W / 2, 680, 280, 0, Math.PI, true); g.lineTo(260, 1300); g.closePath(); fill(P.blue);
  if (t > 24.9) text('SAME COLLEGE', W / 2, 346, 40, P.paper, { w: 900, track: 3 });
  [[400, P.pink, P.blue, false], [680, P.pink, P.violet, true]].forEach(([x, c, h, gl], i) => {
    layer(() => { person(x, 1300, .95, c, { hair: h, glasses: gl, flip: i === 1, bob: 2 * Math.sin(tt * 3 + i), smile: true }); cap(x, 1300 - 300 * .95 - 62 * .95, .95); });
  });
  if (t > 25.9) at(W / 2, 1400, eo((t - 25.9) / .3), () => stamp('SAME HARD WORK', 0, 0, 42, P.pink, .02));
}
function s3b(t, lt) {
  tNow = t;
  // top: a boom year (yellow), bottom: a year of layoffs (pink)
  rect(0, 200, W, 640, P.yelT); rect(0, 850, W, 650, P.pinkT);
  const kA = eo((t - 27.0) / 1.0), kB = eo((t - 29.0) / 1.0);
  for (let i = 0; i < 5; i++) { const h = (50 + i * 40) * kA; rrect(520 + i * 92, 820 - h, 64, h, 6, P.green); }
  for (let i = 0; i < 5; i++) { const h = (210 - i * 40) * kB; rrect(520 + i * 92, 1460 - h, 64, h, 6, P.blue); }
  text('BOOM YEAR', 250, 300, 40, P.blue, { w: 900, track: 3 });
  text('LAYOFFS YEAR', 270, 940, 40, P.blue, { w: 900, track: 3 });
  layer(() => person(230, 830, .82, P.pink, { hair: P.blue, smile: t > 27.1 }));
  layer(() => person(230, 1480, .82, P.pink, { hair: P.violet, glasses: true, mouth: t > 29.1 ? 'o' : null }));
  at(780, 330, pop(26.95), () => stamp('HIRED', 0, 0, 46, P.green, -.05));
  at(780, 980, pop(29.0), () => stamp('NO OPENINGS', 0, 0, 38, P.pink, .04));
  at(700, 520, pop(31.0), () => bubble(0, 0, 360, 96, 'I’M SMART', P.blue, 46, -1));
  at(700, 1160, pop(32.9), () => bubble(0, 0, 400, 96, 'I’M USELESS', P.pink, 46, -1));
}
// ---------- S4 · the book's story: 1968 (luck) ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1200, W, 300, P.blueT);
  const tt = twos(t);
  if (t > 37.5) at(W / 2, 470, eo((t - 37.5) / .3), () => title('1968', 0, 0, 200, P.blue, P.pink, 10, { w: 900 }));
  else text('THE BOOK’S STORY', W / 2, 420, 54, P.blue, { w: 900, track: 3 });
  // a row of small schools — only one has a lit (yellow) window
  for (let i = 0; i < 6; i++) {
    const x = 125 + i * 166, y = 780, lit = i === 2 && t > 38.6, s = lit ? 1 + .12 * eo((t - 38.6) / .3) : 1;
    g.save(); g.translate(x, y); g.scale(s, s);
    poly([[-66, -60], [0, -110], [66, -60]], P.blue); rect(-60, -60, 120, 120, P.blue);
    rect(-40, -36, 30, 30, lit ? P.paper : P.blueM); rect(10, -36, 30, 30, lit ? P.paper : P.blueM); rect(-14, 14, 28, 46, P.paper);
    if (lit) over(() => { rect(-40, -36, 30, 30, P.yellow); rect(10, -36, 30, 30, P.yellow); });
    g.restore();
  }
  // the terminal: a teletype-ish box with a screen; the screen prints Yellow once it's "on"
  rrect(330, 940, 420, 260, 18, P.blue); rrect(370, 970, 340, 170, 10, P.paper);
  if (t > 39.0) { over(() => rrect(370, 970, 340, 170, 10, P.yelT)); const n = Math.min(8, Math.floor((tt - 39.0) * 6)); text('> HELLO_'.slice(0, n), 400, 1070, 44, P.blue, { w: 700, align: 'left' }); }
  rect(300, 1200, 480, 26, P.blue);
  at(W / 2, 1360, pop(41.7), () => stamp('LUCK', 0, 0, 64, P.green, -.04));
}
// ---------- S4b · his friend: risk (a hushed, held moment) ----------
function s4b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.pinkT);
  circle(800, 470, 60, P.paper); ring(800, 470, 82 + 4 * Math.sin(t * 2), 6, P.paper);
  poly([[-40, 1500], [430, 640], [600, 900], [700, 780], [1120, 1500]], P.blue);
  poly([[430, 640], [500, 770], [455, 745], [410, 790], [375, 740]], P.paper);
  poly([[700, 780], [745, 855], [700, 840], [665, 870]], P.paper);
  if (t > 42.9) { text('KENT EVANS', 300, 360, 64, P.blue, { w: 900, track: 2 }); text('equally bright', 300, 420, 38, P.blue, { w: 600 }); }
  if (t > 45.7) text('17', 300, 560, 120, P.pink, { w: 900 });
  at(W / 2, 1330, pop(48.4), () => stamp('RISK', 0, 0, 64, P.pink, .04));
}
// ---------- S5 · try today ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 980, 18, P.paper);
  for (let y = 520; y < 1400; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(330, 450, 6, 940, P.pinkM);
  const c1 = 520, c2 = 790;
  text('MINE', c1, 580, 44, P.blue, { w: 900, track: 2 }); text('NOT MINE', c2, 580, 44, P.blue, { w: 900, track: 2 });
  const rows = [['WIN', 800, 50.6], ['LOSS', 1120, 51.6]];
  rows.forEach(([s, y, t0]) => { if (t > t0) text(s, 225, y + 16, 48, P.pink, { w: 900, track: 1 }); });
  const scr = (x, y, t0) => { const k = eo((t - t0) / .6); if (k <= 0) return; const pts = []; for (let i = 0; i <= 24 * k; i++) pts.push([x - 100 + i * 8.5, y + 10 * Math.sin(i * 1.4) + (i % 6 === 0 ? -6 : 0)]); if (pts.length > 1) line(pts, 7, P.blue); };
  scr(c1, 780, 52.5); scr(c1, 830, 52.9); scr(c2, 780, 53.4); scr(c2, 830, 53.8);
  scr(c1, 1100, 54.3); scr(c1, 1150, 54.7); scr(c2, 1100, 55.0); scr(c2, 1150, 55.3);
}
// ---------- S6 · callback: the three plates meet ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  const k = eio((t - 56.0) / 1.3), sp = 1 + 1.3 * (1 - k);
  const B = [W / 2, 860 - 200 * sp], Y = [W / 2 - 170 * sp, 860 + 100 * sp], R = [W / 2 + 170 * sp, 860 + 100 * sp];
  circle(B[0], B[1], 230, P.blue); over(() => circle(Y[0], Y[1], 230, P.yellow)); over(() => circle(R[0], R[1], 230, P.pink));
  text('EFFORT', B[0], B[1] - 70, 46, P.paper, { w: 900, track: 2 });
  text('LUCK', Y[0] - 70, Y[1] + 90, 46, P.blue, { w: 900, track: 2 });
  text('RISK', R[0] + 70, R[1] + 90, 46, P.paper, { w: 900, track: 2 });
  if (k > .9) text('YOU', W / 2, 830, 40, P.paper, { w: 900, track: 3 });
  text('NO PRIDE · NO SHAME', W / 2, 300, 54, P.violet, { w: 900, track: 2 });
  if (t > 58.3) {
    [['EFFORT', W / 2 - 250, P.blue, 58.3], ['LUCK', W / 2 + 250, P.green, 60.5]].forEach(([s, x, c, t0]) => at(x, 1330, pop(t0, .3), () => { rrect(-170, -60, 340, 120, 60, c); text(s, 0, 18, 50, P.paper, { w: 900, track: 2 }); }));
    if (t > 60.5) title('or', W / 2, 1348, 52, P.blue, P.pink, 4, { w: 900 });
  }
}

const SHOTS = [
  { t0: 0, t1: 11.1, draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > 8.0 && t < 9.3) ? 14 * eo((t - 8.0) / 1) : 0 },
  { t0: 11.1, t1: 14.8, draw: s2, sweep: t => [1e5, -200 + ((t - 11.1) / .7) * 1500, 1e5] },
  { t0: 14.8, t1: 18.1, draw: s2b },
  { t0: 18.1, t1: 23.0, draw: s2c },
  { t0: 23.0, t1: 26.8, draw: s3 },
  { t0: 26.8, t1: 34.6, draw: s3b },
  { t0: 34.6, t1: 42.8, draw: s4 },
  { t0: 42.8, t1: 49.3, draw: s4b, off: [[0, 0], [2, -2], [-3, 2]], drift: t => (t > 45.6 && t < 48.37) ? 18 * eo((t - 45.6) / 2) : 0 },
  { t0: 49.3, t1: 55.8, draw: s5 },
  { t0: 55.8, t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [3.6, 6.5, 9.3, 11.75, 21.4, 26.95, 29.0, 37.5, 41.7, 48.4, 57.3, 58.3, 60.5];
const EV = [
  { t: 0.0, type: 'plate' }, { t: 11.1, type: 'plate' }, { t: 11.75, type: 'roller' },
  ...[3.6, 6.5, 9.3, 26.95, 29.0, 31.0, 32.9, 38.6, 58.3, 60.5].map(t => ({ t, type: 'pop' })),
  { t: 14.8, type: 'flip' }, { t: 15.7, type: 'flip' }, { t: 16.6, type: 'flip' },
  ...[39.2, 39.4, 39.55, 39.75, 39.9, 40.1, 40.25].map(t => ({ t, type: 'tick' })),
  { t: 6.5, type: 'fall' }, { t: 21.4, type: 'stamp' }, { t: 41.7, type: 'stamp' }, { t: 45.6, type: 'hush' }, { t: 48.4, type: 'stamp' }, { t: 49.4, type: 'stamp' }, { t: 56.0, type: 'meet' },
  ...[0, 11.1, 14.8, 18.1, 23.0, 26.8, 34.6, 42.8, 49.3, 55.8].map(t => ({ t, type: 'cut' })),
  { t: 62.2, type: 'end' },
];
window.FILM = { dur: DUR, ep: 2, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: 55.93, vo: VO };
})();
