// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 02/12 · "The rich don't work for money" — the rat race of fear & greed,
// told as Kiyosaki's view, then the other side. Our own story, shots and words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-02/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 9.97 19.43 32.04 42.96 48.66, end 55.28.
const SUBS = [
  { t0: 0.66, t1: 3.36, text: "Salary comes in. By month-end, it's gone." },
  { t0: 3.36, t1: 7.61, text: 'You get a raise: a new phone, a bigger EMI.' },
  { t0: 7.61, t1: 9.97, text: 'You earn so much. Why does nothing stay?' },
  { t0: 9.97, t1: 13.5, text: "Robert Kiyosaki's first lesson in Rich Dad Poor Dad." },
  { t0: 13.5, t1: 16.86, text: "In his view, the rich don't work for money." },
  { t0: 16.86, t1: 19.43, text: 'They want money to work for them.' },
  { t0: 19.43, t1: 21.55, text: 'Kiyosaki calls it the rat race.' },
  { t0: 21.55, t1: 23.7, text: 'Fear says: what about the bills?' },
  { t0: 23.7, t1: 24.52, text: 'So, more work.' },
  { t0: 24.52, t1: 26.9, text: 'Greed says: I want this too.' },
  { t0: 26.9, t1: 27.97, text: 'So, more spending.' },
  { t0: 27.97, t1: 30.57, text: 'Pay goes up, and so do the expenses,' },
  { t0: 30.57, t1: 32.04, text: 'and the wheel keeps turning.' },
  { t0: 32.04, t1: 33.6, text: 'But hear the other side too.' },
  { t0: 33.6, t1: 36.4, text: "Critics say a job isn't a bad thing." },
  { t0: 36.4, t1: 39.91, text: 'A steady salary is how most people start saving and investing.' },
  { t0: 39.91, t1: 42.96, text: "And business isn't for everyone. The risk is big." },
  { t0: 42.96, t1: 44.05, text: 'Try this today.' },
  { t0: 44.05, t1: 47.01, text: 'Next raise or bonus? Before you spend more,' },
  { t0: 47.01, t1: 48.66, text: 'set a part of it aside.' },
  { t0: 48.66, t1: 51.92, text: 'Chase money, or let money run for you?' },
  { t0: 51.92, t1: 58.5, text: 'Comment: got a raise? New phone or savings?' },
];
const SC = [0, 9.97, 19.43, 32.04, 42.96, 48.66, 58.5];   // scene starts (= voice parts) and film end
const talk = (t, spans) => { for (const [a, b] of spans) if (t > a && t < b) return .25 + .75 * hash(Math.floor(t * 12), 3); return 0; };
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 }, REST_B = { a1: 1.72, a2: 1.64 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
// a salary envelope (paper slab with a flap)
function envelope(c, x, y, k = 1) {
  shape(c, xform(rrect(-60, -38, 120, 76, 6), x, y, -.08, k), { fill: K.white, line: 4, seed: 311 });
  ink(c, xform([[-58, -34], [0, 6], [58, -34]], x, y, -.08, k), 3.5, { seed: 312 });
}
// a glass savings jar
function jar(c, x, y, fillU, t) {
  shape(c, rrect(x - 90, y - 220, 180, 220, 30), { fill: K.white, line: 4.5, seed: 321, shade: [{ pts: rect(x + 40, y - 210, 30, 200), color: K.blue, alpha: .5 }] });
  shape(c, rrect(x - 70, y - 250, 140, 36, 10), { fill: K.mustardD, line: 4, seed: 322 });
  const n = Math.floor(fillU * 6);
  for (let i = 0; i < n; i++) coin(c, x - 40 + (i % 3) * 40, y - 40 - Math.floor(i / 3) * 52, 24);
}

// S1 hook: payday, then month-end; the raise goes to a new phone and a bigger EMI
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .3, t, 'Payday...', ['WHERE DID IT GO?'], { y: 300, px: 84, plate: K.white });
  const out = seg(t, 1.9, 3.3);
  you(c, 540, 1440, 1.0, { mouth: 0, blink: blink(t, .4), look: [0, -.5], brow: t > 2 ? -1 : 0, smile: t > 2.4 ? -1 : 1,
    armF: raise(t, .8, { a1: -.6, a2: -1.0 }, REST_F), handF: 'grip',
    prop: { hand: 'F', draw: (c, x, y) => envelope(c, x + 20, y - 40, 1.1) } });
  // coins fly out of the envelope and away
  if (out > 0 && out < 1) for (let i = 0; i < 5; i++) { const u = clamp(out * 1.6 - i * .15); if (u > 0 && u < 1) coin(c, 760 + u * (180 + i * 40), 760 - Math.sin(u * Math.PI) * 220 - i * 30, 30, 0); }
  card(c, .9, t, 'Day 1: salary!', 280, 560, { w: 400, px: 40 });
  card(c, 2.0, t, 'Day 30: empty', 800, 560, { w: 400, px: 40, fill: K.coralL });
  tag(c, 4.32, t, 'Raise!', 210, 690, { px: 34 });
  tag(c, 5.39, t, 'New phone', 420, 690, { px: 34 });
  tag(c, 6.56, t, 'Bigger EMI', 700, 690, { px: 34 });
  medallion(c, 7.61, t, '?', 860, 960, 80, K.teal);
}
// S2 the idea (stated as Kiyosaki's view)
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 10.1, t, "Kiyosaki's view:", ['LESSON 1'], { y: 300, px: 92 });
  tag(c, 10.6, t, 'Rich Dad Poor Dad · 1997', 540, 480, { align: 'center', px: 32 });
  card(c, 13.5, t, 'Work for money', 540, 580, { w: 520, px: 48 });
  strike(c, 16.4, t, 350, 586, 730);
  if (t > 16.6) arrow(c, [540, 640], [540, 720], { u: eo(seg(t, 16.6, 17.0)), bend: .15, fill: K.teal, bob: (t * 2) % 1 });
  card(c, 16.86, t, 'Make money work for you', 540, 790, { w: 640, px: 48, fill: K.tealL });
  const lit = t > 16.86;
  if (lit) [[190, 730], [900, 860], [200, 870], [890, 720]].forEach(([x, y], i) => sparkle(c, x, y, 22, { fill: K.white, rot: twos(t) * 2 + i }));
  richDad(c, 780, 1440, .68, { blink: blink(t, 1), look: [-.4, -.2], mouth: 0, armF: raise(t, 16.86, { a1: -.5, a2: -.9 }, REST_F), handF: 'open',
    prop: lit ? { hand: 'F', draw: (c, x, y) => coin(c, x + 8, y - 56 - Math.sin(twos(t) * 5) * 8, 32) } : null });
  poorDad(c, 300, 1440, .68, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 16, .9) } });
}
// S3 the rat race: a turning loop of fear -> more work -> greed -> more spending
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 19.5, t, 'Kiyosaki calls it', ['THE RAT RACE'], { y: 290, px: 88, plate: K.white });
  const cx = 540, cy = 900, R = 290, spin = twos(t) * .35;
  if (t > 20.2) ink(c, ellipse(cx, cy, R, R, 60, 0, TAU * eo(seg(t, 20.2, 21.2))), 5, { seed: 331, breaks: .15 });
  const node = (k) => [cx + Math.cos(-Math.PI / 2 + k * Math.PI / 2) * R, cy + Math.sin(-Math.PI / 2 + k * Math.PI / 2) * R];
  const N = [['Fear: the bills!', 21.55, K.white], ['More work', 23.7, K.mustardL], ['Greed: want this', 24.52, K.white], ['More spending', 26.9, K.coralL]];
  // arrows run round the ring between the nodes
  for (let k = 0; k < 4; k++) {
    const t0 = N[(k + 1) % 4][1] - .25; if (k === 3 && t < 27.97) continue;
    const a0 = -Math.PI / 2 + k * Math.PI / 2 + .42, a1 = a0 + Math.PI / 2 - .84;
    const from = [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R], to = [cx + Math.cos(a1) * R, cy + Math.sin(a1) * R];
    if (t > (k === 3 ? 27.97 : t0)) arrow(c, from, to, { u: eo(seg(t, k === 3 ? 27.97 : t0, (k === 3 ? 27.97 : t0) + .4)), bend: -.2, fill: K.coral, head: 30, bob: (t * 1.5 + k * .25) % 1, seed: 340 + k });
  }
  // the turning wheel in the middle
  if (t > 19.6) {
    const u = back(seg(t, 19.6, 19.9));
    c.save(); c.translate(cx, cy); c.scale(u, u); c.rotate(t > 27.97 ? spin * 3 : 0);
    shape(c, ellipse(0, 0, 120, 120, 40), { fill: K.mustard, line: 4.5, seed: 351, shade: [{ pts: ellipse(30, 30, 100, 100, 30), color: K.mustardD, alpha: .4 }] });
    for (let i = 0; i < 6; i++) ink(c, [[0, 0], [Math.cos(i * TAU / 6) * 112, Math.sin(i * TAU / 6) * 112]], 5, { seed: 352 + i });
    shape(c, ellipse(0, 0, 26, 26, 20), { fill: K.ink, line: 0 });
    c.restore();
  }
  N.forEach(([s, t0, col], k) => { const [x, y] = node(k); card(c, t0, t, s, Math.min(Math.max(x, 200), 880), y, { w: k % 2 ? 320 : 380, px: 36, fill: col }); });
  tag(c, 27.97, t, 'Pay ↑', 290, 1330, { px: 36 });
  tag(c, 28.9, t, 'Expenses ↑', 560, 1330, { px: 36 });
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 32.1, t, 'But hear', ['THE OTHER SIDE'], { y: 300, px: 86, plate: K.mustardL });
  tag(c, 33.6, t, "A job isn't a bad thing", 540, 540, { align: 'center', px: 34 });
  tag(c, 36.4, t, 'Steady pay starts saving & investing', 540, 650, { align: 'center', px: 32 });
  tag(c, 39.91, t, 'Business: not for everyone, high risk', 540, 760, { align: 'center', px: 32 });
  poorDad(c, 330, 1440, .9, { blink: blink(t), look: [.3, -.2], mouth: 0, armF: raise(t, 36.4, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open',
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  if (t > 36.4) jar(c, 760, 1440, seg(t, 36.6, 39.6), t);
}
// S5 one thing to try today
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 43.0, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 44.05, t, 'Next raise or bonus?', 540, 580, { w: 600, px: 46 });
  if (t > 45.3) arrow(c, [540, 650], [540, 760], { u: eo(seg(t, 45.3, 45.7)), bend: .15, fill: K.teal, bob: (t * 2) % 1 });
  card(c, 47.01, t, 'Set a part aside first', 540, 850, { w: 600, px: 48, fill: K.tealL });
  you(c, 320, 1440, .82, { blink: blink(t, .7), look: [.5, -.2], smile: 1, armF: raise(t, 46.9, { a1: -.2, a2: -.5 }, REST_F), handF: 'open',
    prop: t > 46.9 && t < 47.6 ? { hand: 'F', draw: (c, x, y) => coin(c, x + 20, y - 30, 26) } : null });
  if (t > 47.3) { const u = eo(seg(t, 47.3, 47.9)); if (u < 1) coin(c, lerp(430, 760, u), lerp(1150, 1240, u) - Math.sin(u * Math.PI) * 160, 26); }
  jar(c, 760, 1440, t > 47.9 ? 1 : 3 / 6 + .01, t);
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 48.7, t, 'Your call.', ['CHASE MONEY,', 'OR PUT IT TO WORK?'], { y: 290, px: 80 });
  poorDad(c, 270, 1440, .9, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 53.94, t, 'A · New phone', 280, 680, { w: 420, px: 44 });
  card(c, 54.34, t, 'B · Savings', 800, 680, { w: 400, px: 44, fill: K.tealL });
  tag(c, 55.1, t, 'Comment below', 540, 830, { align: 'center', px: 32 });
}
const SCENES = [s1, s2, s3, s4, s5, s6];
function draw(c, t) {
  let i = 0; while (i < 5 && t >= SC[i + 1]) i++;
  const w = seg(t, SC[i], SC[i] + .45);
  if (i > 0 && w < 1) {
    SCENES[i - 1](c, Math.min(t, SC[i] - .01));
    c.save(); c.beginPath();
    if (i === 3) c.rect(W * (1 - eio(w)), 0, W, H);   // side wipe: the other side
    else c.rect(0, H * (1 - eio(w)), W, H);           // bottom-up colour-block wipe
    c.clip(); SCENES[i](c, t); c.restore();
  } else SCENES[i](c, t);
}
const EV = [];
SC.slice(0, 6).forEach((t, i) => { EV.push({ t, type: 'wipe', d: .45 }); EV.push({ t: t + .05, type: 'chord', k: i }); });
[[.9], [2.0], [13.5], [16.86], [21.55], [23.7], [24.52], [26.9], [44.05], [47.01], [53.94], [54.34]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[4.32], [5.39], [6.56], [10.6], [27.97], [28.9], [33.6], [36.4], [39.91], [55.1]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[7.61], [19.6], [43.0]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
[[16.4]].forEach(([t]) => EV.push({ t, type: 'strike' }));
EV.push({ t: 1.9, type: 'coin' }, { t: 16.86, type: 'idea' }, { t: 47.3, type: 'coin' }, { t: 47.85, type: 'coin' }, { t: 16.6, type: 'slide' }, { t: 45.3, type: 'slide' }, { t: 56.4, type: 'end' });
const FILM = { ep: 2, dur: 58.5, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 48.66, money: true, draw };
