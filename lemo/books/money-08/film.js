// One Page · The Psychology of Money (Morgan Housel) · EP 08/20 — "The man in the car paradox"
// Idea (book ch. 8): when we see someone in an expensive car we rarely admire the driver — we imagine ourselves in
// the seat and how others would admire *us*. So nobody is watching the driver. What people really want is respect,
// and kindness and humility earn more of it than an expensive car. Book's story: in college Housel worked as a valet at
// a fancy hotel in Los Angeles, parked sports cars daily and never once thought the driver was cool.
// Desi hook (ours): a shiny new car stops next to you at a red light — you remember its colour and wheels, not the face.
// Action (ours): before an expensive purchase ask "for me, or to show others?". No quote this episode.
// Plates: Blue = the careful world / onlookers, Pink = you / the shiny car, Yellow = the book's idea (rolls in at part 2).
// Full three-plate overprint only in the callback (THEY SEE THE CAR, NOT YOU).
// Voice: content/books/money-08/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 68.0;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'At a red light,'], [2.15, 'a shiny new car stops next to you.'], [4.01, 'You look at the car —'], [5.35, 'its colour, its wheels.'],
  [7.55, 'But the driver’s face?'], [8.98, 'You don’t even remember.'], [9.93, 'So who do we really buy'], [11.52, 'expensive things for?'],
  [12.86, 'Morgan Housel’s book,'], [14.49, 'The Psychology of Money,'], [16.04, 'calls it'], [16.93, 'the man in the car paradox.'],
  [18.90, 'In college, Housel was a valet'], [21.0, 'at a fancy hotel in Los Angeles.'],
  [23.29, 'Every day he parked sports cars,'], [25.49, 'but never looked at a driver and thought,'], [27.85, '“this guy is cool.”'],
  [29.21, 'He thought:'], [30.36, '“If this car were mine,'], [31.86, 'people would think I’m cool.”'], [33.53, 'That’s the twist.'],
  [34.58, 'We all want to be the driver,'], [36.4, 'but nobody looks at the driver.'], [38.12, 'The one watching'], [39.09, 'is imagining himself in that seat.'],
  [41.43, 'The catch:'], [42.55, 'what we really want isn’t things —'], [44.07, 'it’s respect.'], [45.12, 'And respect'],
  [47.30, 'comes less from a costly car, more from kindness and humility.'], [49.57, 'Buying a car is fine,'], [50.64, 'just don’t expect it to buy respect.'],
  [52.84, 'Try this today:'], [54.57, 'before you buy something expensive,'], [56.70, 'ask yourself:'], [57.73, 'is this for me, or to show others?'],
  [60.30, 'People see your car,'], [61.91, 'not you.'], [62.72, 'Tell me in the comments:'], [63.75, 'a new car,'], [64.80, 'or that money as freedom?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };

// a generic car (side view, no make, no badge). body recipe; o.driver = clothes recipe for a tiny head in the window (null = empty seat)
function car(x, y, s, body, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s);
  g.beginPath(); g.moveTo(-300, 40); g.lineTo(-300, -30); g.quadraticCurveTo(-290, -70, -220, -78); g.lineTo(-130, -84);
  g.quadraticCurveTo(-70, -170, 20, -172); g.quadraticCurveTo(120, -170, 170, -90); g.lineTo(270, -76); g.quadraticCurveTo(310, -60, 306, 0); g.lineTo(306, 40); g.closePath(); fill(body);
  // windows (paper) + pillar
  g.beginPath(); g.moveTo(-110, -88); g.quadraticCurveTo(-60, -152, 14, -154); g.lineTo(14, -88); g.closePath(); fill(P.paper);
  g.beginPath(); g.moveTo(36, -88); g.lineTo(36, -154); g.quadraticCurveTo(110, -150, 148, -88); g.closePath(); fill(P.paper);
  if (o.driver) { circle(-30, -112, 26, P.skin); g.beginPath(); g.arc(-30, -116, 27, Math.PI, TAU); g.closePath(); fill(P.blue); rect(-58, -88, 56, 2, o.driver); }
  if (o.ghost) { circle(-30, -112, 26, P.blueT); }
  // shine stripe, door line, lights
  rect(-260, -40, 500, 10, P.paper); line([[24, -84], [24, 30]], 5, P.paper);
  rrect(278, -50, 26, 18, 6, P.paper);
  // wheels
  for (const wx of [-185, 185]) { circle(wx, 40, 66, P.paper); circle(wx, 40, 56, P.blue); circle(wx, 40, 22, P.paper); }
  g.restore();
}
// a traffic signal (generic): post + box with three lamps; lit = 0 red, 1 amber, 2 green
function signal(x, y, lit) {
  rect(x - 12, y, 24, 700, P.blue); rrect(x - 60, y - 230, 120, 260, 24, P.blue);
  [P.red, P.yellow, P.green].forEach((c, i) => circle(x, y - 180 + i * 80, 30, i === lit ? c : P.blueM));
}
function sparkle(x, y, r, c) { poly([[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], c); }
function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
// a thought bubble (paper, ink edge) with a trail of dots towards (tx, ty)
function thought(x, y, w, h, c, tx, ty) {
  for (let i = 1; i <= 2; i++) { const k = i / 3; circle(tx + (x - tx) * k * .8, ty + (y + h / 2 - ty) * k * .8, 8 + i * 5, c); }
  rrect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, h / 2, c); rrect(x - w / 2, y - h / 2, w, h, h / 2, P.paper);
}

// ---------- S1 · hook: red light, a shiny car, you remember the wheels not the face (Blue + Pink) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 900, P.blueT); rect(0, 1100, W, 400, P.blueM); for (let x = 40; x < W; x += 200) rect(x, 1290, 110, 14, P.paper);
  signal(150, 560, 0);
  const slide = eo((t - T(2.15)) / .9);
  if (t > T(2.15)) {
    const cx = 1500 - 900 * slide;
    layer(() => car(cx, 1140, 1.12, P.pink, { ghost: t > T(7.55) }));
    if (slide > .95) for (let i = 0; i < 3; i++) sparkle(cx - 220 + i * 210, 930 - (i % 2) * 40, 22 + 6 * Math.sin(twos(t) * 9 + i), P.paper);
  }
  // "you", small, on the footpath
  layer(() => person(130, 1440, .55, P.pink, { mouth: t > T(4.01) && t < T(7.55) ? 'o' : '', armR: .3 }));
  if (t > T(4.01)) at(330, 330, pop(T(4.01)), () => text('YOU NOTICE:', 0, 0, 44, P.blue, { w: 900, track: 3, align: 'left' }));
  if (t > T(5.35)) at(330, 410, pop(T(5.35)), () => { text('COLOUR', 0, 0, 52, P.pink, { w: 900, align: 'left', track: 2 }); check(290, -18, 1, P.blue); });
  if (t > T(5.8)) at(330, 490, pop(T(5.8)), () => { text('WHEELS', 0, 0, 52, P.pink, { w: 900, align: 'left', track: 2 }); check(290, -18, 1, P.blue); });
  if (t > T(7.55)) at(330, 570, pop(T(7.55)), () => { text('DRIVER', 0, 0, 52, P.blue, { w: 900, align: 'left', track: 2 }); text('?', 290, 0, 64, P.pink, { w: 900 }); });
  if (t > T(7.9)) at(560, 1010, pop(T(7.9)), () => text('?', 0, 0, 90, P.pink, { w: 900 }));
  if (t > T(9.93)) { rect(0, 1330, W, 170, P.paper); at(W / 2, 1440, pop(T(9.93)), () => title('WHO IS IT FOR?', 0, 0, 84, P.blue, P.pink, 6, { w: 900 })); }
}
// ---------- S2 · the idea: Yellow arrives with the book ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  const k = eo((t - T(12.9)) / .6);
  g.save(); g.translate(W / 2, 700 + (1 - k) * 80);   // a generic closed book block (not the real cover)
  rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
  text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
  text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
  g.restore();
  text('CHAPTER IDEA', W / 2, 1120, 40, P.blue, { w: 800, track: 4 });
  if (t > T(16.93)) at(W / 2, 1260, pop(T(16.93)), () => stamp('THE MAN IN THE CAR', 0, 0, 52, P.blue, -.02));
  if (t > T(17.6)) at(W / 2, 1390, pop(T(17.6)), () => title('PARADOX', 0, 0, 80, P.blue, P.pink, 6, { w: 900 }));
}
// ---------- S2b · the valet story: LA hotel, sports cars, never "the driver is cool" ----------
function s2b(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  // hotel awning + doors (generic)
  rect(80, 420, 520, 760, P.blueM); rect(130, 820, 170, 360, P.blue); rect(330, 820, 170, 360, P.blue);
  for (let i = 0; i < 6; i++) poly([[60 + i * 95, 760], [155 + i * 95, 760], [107 + i * 95, 820]], i % 2 ? P.pink : P.violet);
  rect(60, 700, 570, 60, P.violet); text('HOTEL', 345, 745, 40, P.paper, { w: 900, track: 8 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) rect(120 + c * 120, 460 + r * 80, 70, 50, P.yelT);
  text('IN COLLEGE · LOS ANGELES', W / 2, 300, 44, P.blue, { w: 900, track: 3 });
  if (t > T(19.5)) at(830, 400, pop(T(19.5)), () => stamp('VALET', 0, 0, 52, P.pink, .04));
  // young Housel the valet (Blue, cap) with a key
  layer(() => { person(800, 1300, .9, P.blue, { arm: 1.4 }); rect(745, 990, 110, 22, P.blue); });
  if (t > T(19.5)) { ring(712, 1110, 16, 6, P.yellow); line([[712, 1126], [712, 1160]], 7, P.yellow); }
  // sports cars roll past, one after another
  if (t > T(23.29) && t < T(29.21)) {
    const k = ((t - T(23.29)) / 1.6) % 1, n = Math.floor((t - T(23.29)) / 1.6);
    layer(() => car(1500 - 1900 * k, 1380, .7, n % 2 ? P.red : P.pink));
    at(260, 960, pop(T(23.29)), () => stamp('SPORTS CARS DAILY', 0, 0, 34, P.violet, -.03));
  }
  if (t > T(25.49)) {
    thought(780, 640, 380, 150, P.blue, 820, 920);
    typeOn('“THE DRIVER', 780, 625, T(26.0), 40, P.blue, .4, { w: 900 }); typeOn('IS COOL”', 780, 675, T(26.5), 40, P.blue, .3, { w: 900 });
    if (t > T(28.0)) at(780, 650, pop(T(28.0), .25), () => cross(0, 0, 3.2, P.pink));
    if (t > T(28.0)) at(780, 790, pop(T(28.3)), () => text('NEVER.', 0, 0, 44, P.pink, { w: 900, track: 4 }));
  }
}
// ---------- S3 · the twist: everyone imagines themselves in the seat; nobody watches the driver ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(34.58)) {
    // his thought: himself in the car, admired
    text('WHAT HE THOUGHT', W / 2, 296, 44, P.blue, { w: 900, track: 3 });
    thought(W / 2, 760, 900, 640, P.blue, 860, 1260);
    if (t > T(30.36)) at(W / 2, 640, pop(T(30.36)), () => car(0, 0, 1.05, P.pink, { driver: P.blue }));
    if (t > T(30.36)) at(W / 2, 400, pop(T(30.6)), () => text('IF IT WERE MINE…', 0, 0, 46, P.violet, { w: 900, track: 2 }));
    if (t > T(31.86)) [[260, 940], [540, 980], [820, 940]].forEach(([x, y], i) => at(x, y, pop(T(31.86) + i * .15), () => bubble(0, 0, 200, 76, 'COOL!', P.pink, 38, i === 2 ? 1 : -1)));
    layer(() => person(880, 1450, .55, P.blue, { arm: .8 }));
    if (t > T(33.53)) { rect(0, 1320, W, 180, P.paper); at(W / 2, 1420, pop(T(33.53)), () => title('THE TWIST', 0, 0, 84, P.blue, P.pink, 6, { w: 900 })); }
  } else {
    // the real picture: the driver is an empty outline; each watcher dreams of himself in the seat
    layer(() => car(W / 2, 560, 1.05, P.pink, { ghost: true }));
    text('DRIVER', W / 2 - 32, 330, 40, P.blue, { w: 900, track: 3 });
    line([[W / 2 - 32, 350], [W / 2 - 32, 400]], 6, P.blue);
    if (t > T(36.4)) at(870, 330, pop(T(36.4)), () => { rrect(-120, -48, 240, 96, 48, P.blue); text('0 LOOKS', 0, 14, 40, P.paper, { w: 900, track: 2 }); });
    const xs = [200, 540, 880];
    xs.forEach((x, i) => {
      layer(() => person(x, 1460, .62, [P.blue, P.violet, P.blue][i], { flip: i === 2, moustache: i === 1, glasses: i === 2, smile: t > T(39.09) }));
      // eye line goes to the car, not the driver
      if (t > T(35.0)) { g.setLineDash([14, 14]); line([[x, 1230], [W / 2 + (i - 1) * 160 + 40, 730]], 6, P.blue); g.setLineDash([]); }
      if (t > T(39.09)) at(x, 930, pop(T(39.09) + i * .18), () => { thought(0, 0, 280, 150, P.violet, 0, 160); car(0, 20, .36, P.pink, { driver: [P.blue, P.violet, P.blue][i] }); text('ME', 70, -36, 30, P.violet, { w: 900 }); });
    });
    if (t > T(38.12) && t < T(39.09)) at(W / 2, 880, pop(T(38.12)), () => stamp('THE ONE WATCHING…', 0, 0, 44, P.violet, -.02));
  }
}
// ---------- S4 · the catch: we want respect; kindness & humility outweigh a costly car ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1240, W, 260, P.pinkT);
  text('THE CATCH', W / 2, 320, 64, P.pink, { w: 900, track: 4 });
  if (t > T(42.55)) at(300, 450, pop(T(42.55)), () => { text('THINGS', 0, 0, 56, P.blue, { w: 900, track: 2 }); if (tNow > T(43.4)) cross(190, -18, 1.2, P.pink); });
  if (t > T(44.07)) at(760, 450, pop(T(44.07)), () => { text('RESPECT', 0, 0, 56, P.violet, { w: 900, track: 2 }); check(210, -18, 1.2, P.blue); });
  // a balance: left pan = costly car (light), right pan = kindness + humility (heavy)
  const tip = t > T(47.3) ? .16 * eio((t - T(47.3)) / 1.0) : 0;
  const cx = W / 2, cy = 700, arm = 360;
  poly([[cx - 90, 1230], [cx + 90, 1230], [cx, 720]], P.blue);
  const lx = cx - arm * Math.cos(tip), ly = cy - arm * Math.sin(tip), rx = cx + arm * Math.cos(tip), ry = cy + arm * Math.sin(tip);
  line([[lx, ly], [rx, ry]], 18, P.blue); circle(cx, cy, 20, P.blue);
  const pan = (x, y, fn) => { line([[x, y], [x - 130, y + 220]], 5, P.blue); line([[x, y], [x + 130, y + 220]], 5, P.blue); rrect(x - 160, y + 220, 320, 24, 12, P.blue); fn(x, y + 220); };
  pan(lx, ly, (x, y) => { if (t > T(45.12)) { car(x, y - 44, .45, P.pink); text('COSTLY CAR', x, y + 80, 36, P.pink, { w: 900, track: 2 }); } });
  pan(rx, ry, (x, y) => { if (t > T(47.3)) { at(x, y - 70, pop(T(47.3)), () => { circle(0, 0, 66, P.yellow); over(() => ring(0, 0, 66, 10, P.pinkM)); text('♥', 0, 24, 70, P.pink, { w: 900 }); }); text('KINDNESS +', x, y + 70, 34, P.blue, { w: 900, track: 2 }); text('HUMILITY', x, y + 110, 34, P.blue, { w: 900, track: 2 }); } });
  if (t > T(45.12)) at(cx, 600, pop(T(45.12)), () => text('RESPECT COMES FROM…', 0, 0, 40, P.violet, { w: 900, track: 2 }));
  if (t > T(49.57)) at(W / 2, 1340, pop(T(49.57)), () => { text('A CAR IS FINE', 0, 0, 46, P.blue, { w: 900, track: 2 }); check(230, -16, 1, P.blue); });
  if (t > T(50.64)) at(W / 2, 1430, pop(T(50.64)), () => stamp('RESPECT ISN’T FOR SALE', 0, 0, 42, P.pink, .02));
}
// ---------- S5 · try today: the one question before a big purchase ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 990, 18, P.paper);
  for (let y = 520; y < 1400; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 950, P.pinkM);
  typeOn('BEFORE I BUY', 240, 600, T(54.57), 56, P.blue, .5, { align: 'left', w: 900 });
  typeOn('SOMETHING COSTLY:', 240, 690, T(55.3), 56, P.blue, .6, { align: 'left', w: 900 });
  if (t > T(56.7)) typeOn('IS IT…', 240, 830, T(56.7), 64, P.violet, .3, { align: 'left', w: 900 });
  const box = (y, s, c, t0) => { if (t > t0) at(0, 0, 1, () => { rrect(250, y - 60, 80, 80, 10, P.blue); rrect(262, y - 48, 56, 56, 6, P.paper); typeOn(s, 370, y, t0, 64, c, .4, { align: 'left', w: 900 }); }); };
  box(1000, 'FOR ME?', P.blue, T(57.73)); box(1150, 'OR TO SHOW?', P.pink, T(58.9));
  if (t > T(59.6)) at(290, 980, pop(T(59.6)), () => check(0, 0, 1.3, P.pink));
}
// ---------- S6 · callback: THEY SEE THE CAR, NOT YOU (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  rrect(100, 300, 880, 560, 30, P.yellow);
  if (t > T(60.3)) at(W / 2, 450, pop(T(60.3)), () => { over(() => text('THEY SEE', 0, 0, 104, P.blue, { w: 900, track: 3 })); over(() => text('THE CAR', 0, 120, 104, P.blue, { w: 900, track: 3 })); });
  const k = eio((t - T(61.91)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(61.91)) {
    over(() => text('NOT YOU', W / 2, 790, 118, P.pink, { w: 900, track: 4 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('NOT YOU', W / 2, 790, 118, P.blueM, { w: 900, track: 4 }); g.restore(); });
  }
  if (t > T(62.72)) at(W / 2, 1010, pop(T(62.72)), () => text('WHICH DO YOU PICK?', 0, 0, 48, P.violet, { w: 900, track: 2 }));
  [['NEW CAR', W / 2 - 250, P.pink, T(63.75)], ['FREEDOM', W / 2 + 255, P.blue, T(64.8)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1330, pop(t0, .3), () => { rrect(-210, -60, 420, 120, 60, c); text(s, 0, 16, 48, P.paper, { w: 900, track: 2 }); }); });
  if (t > T(64.8)) title('or', W / 2 + 3, 1348, 46, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(12.86), draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > T(8.98) && t < T(9.9)) ? 14 * eo((t - T(8.98)) / .8) : 0 },
  { t0: T(12.86), t1: T(18.90), draw: s2, sweep: t => [1e5, -200 + ((t - T(12.86)) / .7) * 1500, 1e5] },
  { t0: T(18.90), t1: T(29.21), draw: s2b },
  { t0: T(29.21), t1: T(41.43), draw: s3, sweep: t => [1e5, -200 + ((t - T(29.21)) / .7) * 1500, 1e5] },
  { t0: T(41.43), t1: T(52.84), draw: s4 },
  { t0: T(52.84), t1: T(60.30), draw: s5 },
  { t0: T(60.30), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(2.15) + .8, T(7.9), T(9.93), T(16.93), T(19.5), T(28.0), T(33.53), T(36.4), T(44.07), T(47.3), T(50.64), T(59.6), T(61.91), T(63.75), T(64.8)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(12.86), type: 'plate' }, { t: T(13.2), type: 'roller' }, { t: T(29.21), type: 'roller' },
  ...[4.01, 5.35, 5.8, 7.55, 17.6, 23.29, 30.36, 31.86, 32.01, 32.16, 35.0, 39.09, 39.27, 39.45, 42.55, 45.12, 49.57, 56.7, 62.72].map(v => ({ t: T(v), type: 'pop' })),
  ...[26.0, 26.25, 26.5, 26.7, 54.6, 54.9, 55.3, 55.6, 55.9, 57.75, 58.0, 58.9, 59.15].map(v => ({ t: T(v), type: 'tick' })),
  ...[2.95, 7.9, 9.93, 16.93, 19.5, 28.0, 33.53, 36.4, 38.12, 44.07, 50.64, 52.9, 59.6].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(47.3), type: 'snap' },
  { t: T(61.91), type: 'meet' },
  ...[0, 12.86, 18.90, 29.21, 41.43, 52.84, 60.30].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 66.9, type: 'end' },
];
window.FILM = { dur: DUR, ep: 8, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(60.3), vo: VO };
})();
