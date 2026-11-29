// One Page · The Psychology of Money (Morgan Housel) · EP 01/20 — "No one's crazy"
// Idea: everyone's money behaviour comes from what their own life showed them (book ch. 1; Malmendier & Nagel's
// "Depression Babies" study: people who lived through poor stock returns took less stock-market risk later).
// Structure: two inks in dialogue — Blue = Papa's careful world, Pink = your world; Yellow (the book's idea) rolls in at part 2;
// the two inks finally overlap (violet) in the callback.
// Voice: content/books/money-01/voice.wav starts at VO; cue times = tighten.py phrase starts + VO.
(function () {
const VO = 0.5;
const DUR = 52.8;
const SUBS = [
  [0.56, 'Why does Papa always pick an FD?'], [2.48, 'And you think that’s so old-fashioned.'], [4.30, 'But be honest —'], [5.45, 'who’s the crazy one?'],
  [6.32, 'Morgan Housel’s book, The Psychology of Money —'], [9.13, 'its first idea: no one’s crazy.'], [11.63, 'We each think about money'], [14.25, 'the way our own life taught us.'],
  [16.30, 'Grew up watching money run short at home?'], [18.63, 'Then safety matters most.'], [20.57, 'Only ever seen markets go up?'], [23.04, 'Then risk feels small.'], [24.70, 'Both are right, for their own lives.'],
  [26.33, 'Research says the same.'], [27.93, 'People who saw markets fall when young'], [30.88, 'took less risk for years after.'], [33.34, 'The catch:'], [34.34, 'your experience is'], [36.01, 'a tiny slice of the world.'],
  [38.78, 'Try this today.'], [40.01, 'Ask an elder at home:'], [41.52, 'what’s your biggest fear about money?'], [43.84, 'And where did that fear come from?'],
  [45.16, 'No one’s crazy.'], [46.29, 'Everyone just has a different story.'], [47.77, 'Tell me in the comments:'], [48.77, 'saver or spender?'],
];

// ---------- S1 · hook: two worlds (Blue + Pink only) ----------
function s1(t, lt) {
  rect(0, 200, W / 2, 1300, P.blueT); rect(W / 2, 200, W / 2, 1300, P.pinkT);
  rect(0, 1240, W, 260, P.blueM); over(() => rect(W / 2, 1240, W / 2, 260, P.pinkM));
  const tt = twos(t);
  // Papa's FD: a solid blue locker box
  rrect(120, 1000, 190, 240, 14, P.blue); ring(215, 1110, 34, 10, P.paper); text('FD', 215, 1210, 46, P.paper, { w: 800 });
  layer(() => person(380, 1250, 1.25, P.blue, { hair: P.blue, moustache: true, glasses: true, bob: 3 * Math.sin(tt * 2.2), armR: .9 }));
  // you + phone (pink, blue screen overprint → violet)
  layer(() => {
    person(760, 1250, 1.25, P.pink, { hair: P.violet, flip: true, bob: 3 * Math.sin(tt * 2.2 + 1), arm: .3, armR: 1.2, smile: lt > 2 });
    rrect(842, 1005, 66, 112, 12, P.pink); over(() => rrect(850, 1015, 50, 86, 6, P.blue));
  });
  if (t > .9) { const k = back((t - .9) / .35); g.save(); g.translate(330, 640); g.scale(k, k); bubble(0, 0, 220, 110, 'FD.', P.blue, 54, -1); g.restore(); }
  if (t > 2.7) { const k = back((t - 2.7) / .35); g.save(); g.translate(760, 600); g.scale(k, k); bubble(0, 0, 300, 110, 'SO OLD!', P.pink, 50, 1); g.restore(); }
  if (t > 5.4) { const k = back((t - 5.4) / .3); g.save(); g.translate(W / 2, 420); g.scale(k, k); title('?', 0, 120, 340, P.blue, P.pink, 12, { w: 900 }); g.restore(); }
}
// ---------- S2 · the idea: Yellow arrives ----------
function s2(t, lt) {
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - 6.5) / .6);
  // a generic closed book block (not the real cover): pink board, blue spine, paper pages
  g.save(); g.translate(W / 2, 760 + (1 - k) * 80);
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  if (t > 9.6) { const kk = eo((t - 9.6) / .3); g.save(); g.globalAlpha = 1; g.beginPath(); g.rect(0, 0, 90 + kk * W, H); g.clip();
    rrect(60, 1170, 960, 190, 16, P.paper); title('NO ONE’S CRAZY', W / 2 - 4, 1295, 92, P.blue, P.pink, 8, { w: 900 }); g.restore(); }
}
function s2b(t, lt) {
  rect(0, 200, W, 1300, P.yelT);
  // a big head in profile (blue), memories printed inside it as yellow-on-blue (→ green) shapes
  g.save(); g.translate(500, 860);
  g.beginPath(); g.moveTo(-260, 380); g.lineTo(-250, 120); g.bezierCurveTo(-330, -160, -170, -390, 60, -390); g.bezierCurveTo(260, -390, 330, -220, 300, -60);
  g.lineTo(370, 60); g.lineTo(300, 90); g.lineTo(310, 190); g.bezierCurveTo(300, 250, 230, 250, 160, 240); g.lineTo(150, 380); g.closePath(); fill(P.blue);
  const mem = [[-60, -190, 0], [140, -120, .8], [10, 20, 1.6], [-140, 120, 2.4]];
  mem.forEach(([x, y, d], i) => { const kk = back((lt - .3 - d * .7) / .35); if (kk <= 0) return; g.save(); g.translate(x, y); g.scale(kk, kk);
    over(() => {
      if (i === 0) { circle(0, 0, 70, P.yellow); }                                            // a coin
      if (i === 1) { poly([[-70, 10], [0, -60], [70, 10]], P.yellow); rect(-50, 10, 100, 70, P.yellow); }  // a home
      if (i === 2) { line([[-80, 50], [-20, -10], [20, 20], [80, -60]], 22, P.yellow); }      // a market line
      if (i === 3) { rrect(-70, -40, 140, 80, 10, P.yellow); }                                // a note
    }); g.restore(); });
  g.restore();
  text('YOUR LIFE  =  YOUR MONEY MAP', W / 2, 1400, 46, P.blue, { w: 800, track: 2 });
}
// ---------- S3 · two lives ----------
function s3(t, lt) {
  // top: money ran short at home (blue)
  rect(0, 210, W, 620, P.blueT);
  const tt = twos(t);
  g.save(); g.translate(0, 0);
  ellipse(300, 330, 180, 70, 0, P.blue); ellipse(420, 300, 140, 80, 0, P.blue);    // rain cloud
  for (let i = 0; i < 7; i++) { const y = 400 + ((tt * 240 + i * 53) % 150); line([[200 + i * 45, y], [190 + i * 45, y + 34]], 8, P.blueM); }
  poly([[160, 640], [300, 520], [440, 640]], P.blue); rect(190, 640, 220, 170, P.blue); rect(270, 700, 60, 110, P.paper);   // home
  layer(() => person(600, 810, .95, P.blue, { hair: P.blue, mouth: lt < 2.3 ? 'o' : null }));
  if (t > 18.7) { const k = back((t - 18.7) / .35); g.save(); g.translate(880, 560); g.scale(k, k);
    g.beginPath(); g.moveTo(0, -110); g.lineTo(90, -70); g.quadraticCurveTo(90, 60, 0, 120); g.quadraticCurveTo(-90, 60, -90, -70); g.closePath(); fill(P.blue);
    over(() => { g.beginPath(); g.moveTo(0, -110); g.lineTo(90, -70); g.quadraticCurveTo(90, 60, 0, 120); g.quadraticCurveTo(-90, 60, -90, -70); g.closePath(); fill(P.yellow); });
    g.restore(); text('SAFETY FIRST', 880, 745, 36, P.blue, { w: 800, track: 2 }); }
  g.restore();
  // bottom: markets only went up (pink)
  rect(0, 860, W, 620, P.pinkT);
  const prog = eo((t - 20.6) / 2.0), pts = [];
  for (let i = 0; i <= 40 * prog; i++) { const x = 90 + i * 20, y = 1400 - i * 9 - 26 * Math.sin(i * .7); pts.push([x, y]); }
  if (pts.length > 1) { line(pts, 22, P.pink); const L = pts[pts.length - 1]; layer(() => person(L[0] - 10, L[1] - 6, .55, P.pink, { hair: P.violet, smile: true })); }
  if (t > 23.1) { const sz = 110 * (1 - .6 * eo((t - 23.1) / 1.2)); text('RISK', 300, 1060, sz, P.pink, { w: 900 }); if (t > 23.8) text('feels small', 300, 1120, 36, P.pink, { w: 700 }); }
  if (t > 24.8) { [[960, 300, P.blue], [960, 1290, P.pink]].forEach(([x, y, c], i) => { const k = back((t - 24.8 - i * .2) / .3); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); circle(0, 0, 66, P.yellow); over(() => line([[-30, 0], [-8, 24], [32, -24]], 16, c)); g.restore(); }); }
}
// ---------- S4 · research + the catch ----------
function s4(t, lt) {
  rect(0, 200, W, 1300, P.yelT);
  text('STUDY: MALMENDIER & NAGEL', W / 2, 300, 40, P.blue, { w: 800, track: 2 });
  // a falling market line (blue), then years of low risk (small pink bars)
  const p = eo((t - 27.9) / 1.6), pts = [];
  for (let i = 0; i <= 30 * p; i++) pts.push([110 + i * 14, 470 + i * i * .5 + 14 * Math.sin(i * 1.3)]);
  rect(100, 880, 880, 6, P.blue);
  if (pts.length > 1) line(pts, 18, P.blue);
  text('MARKET FALLS', 290, 960, 34, P.blue, { w: 700, track: 2 });
  if (t > 30.9) { for (let i = 0; i < 8; i++) { const k = eo((t - 30.9 - i * .12) / .3); if (k <= 0) continue; rrect(560 + i * 52, 880 - 70 * k, 34, 70 * k, 4, P.pink); }
    text('YEARS OF LOW RISK', 750, 960, 34, P.pink, { w: 700, track: 2 }); }
  layer(() => person(300, 1420, .9, P.blue, { hair: P.blue, mouth: 'o' }));
  layer(() => person(780, 1420, .9, P.blue, { hair: P.blue, glasses: true }));
}
function s4b(t, lt) {
  // halftone scale: the world is a field of lives; one pink dot is "you". Camera pulls back.
  const z = 3.2 - 2.2 * eio((t - 34.0) / 2.8);
  rect(0, 200, W, 1300, P.paper);
  g.save(); g.beginPath(); g.rect(0, 200, W, 1300); g.clip();
  g.translate(W / 2, 850); g.scale(z, z);
  circle(0, 0, 400, P.blueT);
  for (let y = -380; y <= 380; y += 38) for (let x = -380; x <= 380; x += 38) { if (x * x + y * y > 370 * 370) continue; circle(x, y, 11, P.blue); }
  circle(38, 0, 15, P.pink);
  g.restore();
  if (t > 34.5) { const r = 36 + 10 * Math.sin(t * 5); const zx = W / 2 + 38 * z, zy = 850; ring(zx, zy, r * Math.min(1, z / 1.2) + 10, 6, P.pink); const ly = zy - 110 - 20 * z; rrect(zx - 80, ly - 46, 160, 62, 12, P.pink); text('YOU', zx, ly, 40, P.paper, { w: 900, track: 2 }); }
  if (t > 36.1) text('EVERYONE ELSE', W / 2, 1390, 46, P.blue, { w: 800, track: 3 });
}
// ---------- S5 · try today ----------
function s5(t, lt) {
  rect(0, 200, W, 1300, P.yelT);
  rect(0, 1160, W, 340, P.blueM);
  const tt = twos(t);
  stamp('TRY TODAY', W / 2, 330, 52, P.pink, -.03);
  // chai table
  rrect(300, 1080, 480, 40, 10, P.blue); rect(340, 1120, 24, 200, P.blue); rect(716, 1120, 24, 200, P.blue);
  [[450, 1040], [630, 1040]].forEach(([x, y]) => { rrect(x - 26, y - 40, 52, 50, 8, P.pink); over(() => rect(x - 20, y - 34, 40, 12, P.yellow)); });
  layer(() => person(220, 1330, 1.0, P.blue, { hair: P.blue, moustache: true, glasses: true, bob: 2 * Math.sin(tt * 2), mouth: t > 43.9 ? 'o' : null }));
  layer(() => person(860, 1330, 1.0, P.pink, { hair: P.violet, flip: true, bob: 2 * Math.sin(tt * 2 + 1), armR: .6 }));
  if (t > 41.5) { const k = back((t - 41.5) / .35); g.save(); g.translate(700, 620); g.scale(k, k); bubble(0, 0, 520, 150, 'Biggest money fear?', P.pink, 44, 1); g.restore(); }
  if (t > 43.9) { const k = back((t - 43.9) / .35); g.save(); g.translate(330, 830); g.scale(k, k);
    rrect(-170, -70, 340, 140, 28, P.blue); poly([[-60, 70], [-90, 120], [-20, 70]], P.blue); rrect(-160, -60, 320, 120, 24, P.paper);
    text('since 19…', 0, 14, 44, P.blue, { w: 700 }); g.restore(); }
}
// ---------- S6 · callback: the two inks meet ----------
function s6(t, lt) {
  const k = eio((t - 45.2) / 1.2), dx = 300 - 120 * k;
  rect(0, 200, W, 1300, P.paper);
  circle(W / 2 - dx, 760, 330, P.blueT);
  over(() => circle(W / 2 + dx, 760, 330, P.pinkT));
  layer(() => person(W / 2 - dx - 60, 960, .95, P.blue, { hair: P.blue, moustache: true, glasses: true, smile: true }));
  layer(() => person(W / 2 + dx + 60, 960, .95, P.pink, { hair: P.violet, flip: true, smile: true }));
  if (t > 46.3) text('DIFFERENT STORIES', W / 2, 330, 52, P.violet, { w: 900, track: 2 });
  if (t > 47.8) {
    [['SAVER', W / 2 - 250, P.blue], ['SPENDER', W / 2 + 250, P.pink]].forEach(([s, x, c], i) => { const kk = back((t - 47.9 - i * 1.15) / .3); if (kk <= 0) return;
      g.save(); g.translate(x, 1240); g.scale(kk, kk); rrect(-170, -60, 340, 120, 60, c); text(s, 0, 18, 50, P.paper, { w: 900, track: 2 }); g.restore(); });
    if (t > 48.4) title('or', W / 2, 1258, 52, P.blue, P.pink, 4, { w: 900 });
  }
}

const SHOTS = [
  { t0: 0, t1: 6.25, draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > 4.3 && t < 5.4) ? 14 * eo((t - 4.3) / 1) : 0 },
  { t0: 6.25, t1: 11.55, draw: s2, sweep: t => [1e5, -200 + ((t - 6.25) / .7) * 1500, 1e5] },
  { t0: 11.55, t1: 16.2, draw: s2b },
  { t0: 16.2, t1: 26.25, draw: s3 },
  { t0: 26.25, t1: 33.25, draw: s4 },
  { t0: 33.25, t1: 38.7, draw: s4b, off: [[0, 0], [2, -2], [-4, 3]] },
  { t0: 38.7, t1: 45.1, draw: s5 },
  { t0: 45.1, t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [5.45, 9.65, 18.7, 24.8, 25.0, 33.3, 41.5, 47.9, 49.05];
const EV = [
  { t: 0.0, type: 'plate' }, { t: 6.25, type: 'plate' }, { t: 9.6, type: 'roller' },
  ...[0.9, 2.7, 5.4, 18.7, 24.8, 25.0, 41.5, 43.9, 47.9, 49.05].map(t => ({ t, type: 'pop' })),
  ...[11.85, 12.55, 13.25, 13.95].map(t => ({ t, type: 'tick' })),
  { t: 27.9, type: 'fall' }, { t: 33.3, type: 'hush' }, { t: 36.8, type: 'snap' }, { t: 38.8, type: 'stamp' }, { t: 45.2, type: 'meet' },
  ...[0, 6.25, 11.55, 16.2, 26.25, 33.25, 38.7, 45.1].map(t => ({ t, type: 'cut' })),
  { t: 49.9, type: 'end' },
];
window.FILM = { dur: DUR, ep: 1, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: 45.16, vo: VO };
})();
