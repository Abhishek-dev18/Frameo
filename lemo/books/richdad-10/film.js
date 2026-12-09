// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 10/12 · "Obstacles: fear, cynicism, laziness, bad habits, ego" —
// every-year hook ("this year I'll learn about money", year ends, start = zero: is it money stopping you, or your own
// mind?); Kiyosaki's view: most people aren't held back by money but by inner obstacles, and he lists five: fear,
// cynicism, laziness, bad habits, arrogance (ego); each one as a desi inner voice ("what if it sinks?", "it's all a
// scam" so never read, "too busy", others first / myself later, "I know it all"); the other side: fear also protects,
// many new businesses fail, a company of his own filed for bankruptcy (2012); don't be a cynic, but asking questions is
// right; action: write the one obstacle that stops you most and one small step next to it (e.g. read 10 minutes).
// Concept only, not financial advice. Our own story, shots and words; the book's text is never shown; no quote.
// Built on kit-richdad. Voice: content/books/richdad-10/voice.wav, starts at 0.6 s.
// Part starts (film time): 0.66 9.30 20.96 32.08 41.92 50.15, voice end 55.62.
const SUBS = [
  { t0: 0.66, t1: 3.75, text: "Every year you think: this year I'll learn about money." },
  { t0: 3.75, t1: 4.81, text: 'Then the year ends,' },
  { t0: 4.81, t1: 6.02, text: 'and you start from zero.' },
  { t0: 6.02, t1: 7.18, text: 'What stops you?' },
  { t0: 7.18, t1: 9.30, text: 'Money, or your own mind?' },
  { t0: 9.30, t1: 12.01, text: 'In Rich Dad Poor Dad, Robert Kiyosaki says' },
  { t0: 12.01, t1: 15.59, text: "most people aren't stopped by money, but by obstacles inside." },
  { t0: 15.59, t1: 16.99, text: 'He lists five:' },
  { t0: 16.99, t1: 20.96, text: 'fear, cynicism, laziness, bad habits and ego.' },
  { t0: 20.96, t1: 22.90, text: 'Fear: "What if I lose it?"' },
  { t0: 22.90, t1: 25.80, text: 'Cynicism: "It\'s all a scam", so you never read up.' },
  { t0: 25.80, t1: 27.73, text: 'Laziness: "I\'m too busy."' },
  { t0: 27.73, t1: 30.43, text: 'Bad habit: everyone else first, yourself later.' },
  { t0: 30.43, t1: 32.08, text: 'And ego: "I know it all."' },
  { t0: 32.08, t1: 33.40, text: "But that's his view." },
  { t0: 33.40, t1: 35.10, text: 'Fear sometimes protects you too.' },
  { t0: 35.10, t1: 36.99, text: 'New businesses often fail,' },
  { t0: 36.99, t1: 39.34, text: 'and a company of his own once went bankrupt.' },
  { t0: 39.34, t1: 41.92, text: "Don't be a cynic, but asking questions is right." },
  { t0: 41.92, t1: 43.05, text: 'Try this today.' },
  { t0: 43.05, t1: 46.59, text: 'Write down the one obstacle that stops you most,' },
  { t0: 46.59, t1: 48.70, text: 'and next to it, one small step,' },
  { t0: 48.70, t1: 50.15, text: 'like reading for 10 minutes.' },
  { t0: 50.15, t1: 52.64, text: 'Obstacles are less outside, more inside.' },
  { t0: 52.64, t1: 58.6, text: 'Comment: what stops you more, fear or laziness?' },
];
const SC = [0, 9.30, 20.96, 32.08, 41.92, 50.15, 59.0];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const holdBook = { armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } };
// a flat 1950s wall calendar whose year page flips (S1)
function calendar(c, x, y, t) {
  const u = back(seg(t, 0.9, 1.25)); if (u <= 0) return;
  c.save(); c.translate(x, y); c.scale(u, u);
  plane(c, move(rect(-150, -120, 300, 260), 8, 9), 'rgba(43,36,32,.28)');
  shape(c, rect(-150, -120, 300, 260), { fill: K.white, line: 4, seed: 1301 });
  shape(c, rect(-150, -120, 300, 70), { fill: K.coral, line: 4, seed: 1302 });
  ptext(c, t < 3.75 ? 'JAN' : 'DEC', 0, -68, { font: '40px Slab', fill: K.white, align: 'center' });
  ptext(c, 'Learn money!', 0, 60, { font: '600 36px Jost', fill: K.ink, align: 'center' });
  c.restore();
}
// S1 hook: every year the same plan; what stops you?
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'Every year:', ['WHAT', 'STOPS YOU?'], { y: 290, px: 88, plate: K.white });
  calendar(c, 540, 700, t);
  strike(c, 3.75, t, 410, 760, 670);
  tag(c, 4.81, t, 'Start: 0', 540, 880, { align: 'center', px: 32 });
  card(c, 7.18, t, 'Money?', 260, 990, { w: 300, px: 42, fill: K.coralL });
  card(c, 7.86, t, 'Your mind?', 820, 990, { w: 340, px: 42, fill: K.tealL });
  medallion(c, 6.02, t, '?', 540, 990, 52, K.teal);
  you(c, 540, 1440, .55, { blink: blink(t, .4), look: [Math.sin(t * 1.3) * .5, -.2], smile: 0, brow: t > 6 ? -1 : 0 });
}
// S2 Kiyosaki's view: five inner obstacles
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 9.35, t, "Kiyosaki's view:", ['5 INNER', 'OBSTACLES'], { y: 270, px: 86 });
  card(c, 12.01, t, 'Not the money...', 540, 560, { w: 520, px: 40, fill: K.coralL });
  card(c, 13.92, t, '...what\'s inside you', 540, 670, { w: 600, px: 40, fill: K.tealL });
  tag(c, 16.99, t, 'Fear', 240, 790, { align: 'center', px: 32 });
  tag(c, 17.57, t, 'Cynicism', 540, 790, { align: 'center', px: 32 });
  tag(c, 18.47, t, 'Laziness', 840, 790, { align: 'center', px: 32 });
  tag(c, 19.22, t, 'Bad habits', 380, 880, { align: 'center', px: 32 });
  tag(c, 20.15, t, 'Ego', 720, 880, { align: 'center', px: 32 });
  poorDad(c, 200, 1440, .55, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 880, 1440, .55, { blink: blink(t, 1), look: [-.4, -.2], armF: raise(t, 16.9, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S3 the five as inner voices, one numbered row each
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 21.0, t, 'The inner voice', ['IN HIS VIEW'], { y: 260, px: 76, plate: K.white });
  const R = [[20.96, 'FEAR', '"What if I lose it?"'], [22.90, 'CYNICISM', '"It\'s all a scam."'], [25.80, 'LAZINESS', '"Too busy."'],
             [27.73, 'BAD HABIT', 'Others first, me later'], [30.43, 'EGO', '"I know it all."']];
  R.forEach(([t0, k, s], i) => {
    const y = 470 + i * 140;
    medallion(c, t0, t, String(i + 1), 150, y, 46, K.ink);
    card(c, t0 + .1, t, k + ' · ' + s, 600, y, { w: 780, px: 34, fill: i === 4 ? K.tealL : K.white });
  });
  you(c, 540, 1440, .5, { blink: blink(t, .3), look: [0, -.4], brow: -1 });
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 32.15, t, "That's his view.", ['THE OTHER SIDE'], { y: 290, px: 86, plate: K.mustardL });
  tag(c, 33.40, t, 'Fear can protect you too', 540, 500, { align: 'center', px: 30 });
  tag(c, 35.10, t, 'Many new businesses fail', 540, 600, { align: 'center', px: 30 });
  tag(c, 36.99, t, 'A company of his filed for bankruptcy (2012)', 540, 700, { align: 'center', px: 28 });
  card(c, 39.34, t, "Don't be a cynic,", 540, 830, { w: 560, px: 40, fill: K.white });
  card(c, 40.38, t, 'DO ASK QUESTIONS', 540, 945, { w: 660, px: 46, fill: K.tealL });
  poorDad(c, 270, 1440, .62, Object.assign({ blink: blink(t), look: [.4, -.2], armF: raise(t, 33.3, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open' }, holdBook));
  you(c, 800, 1440, .6, { blink: blink(t, .5), look: [-.4, -.2], smile: t > 40.4 ? 1 : 0 });
}
// S5 one thing to try today
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 42.0, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 43.05, t, 'My biggest obstacle: ______', 540, 560, { w: 760, px: 38 });
  card(c, 46.59, t, 'One small step: ______', 540, 690, { w: 760, px: 38, fill: K.tealL });
  tag(c, 48.70, t, 'e.g. read for 10 minutes', 540, 810, { align: 'center', px: 32 });
  you(c, 540, 1440, .6, Object.assign({ blink: blink(t, .7), look: [0, -.4], smile: 1, armF: raise(t, 43.1, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' }, holdBook));
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 50.2, t, 'Less outside,', ['MORE INSIDE'], { y: 290, px: 86 });
  poorDad(c, 270, 1440, .9, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 52.64, t, 'A · Fear', 290, 560, { w: 380, px: 42, fill: K.mustardL });
  card(c, 53.6, t, 'B · Laziness', 790, 560, { w: 400, px: 42, fill: K.tealL });
  tag(c, 54.6, t, 'Comment below', 540, 680, { align: 'center', px: 32 });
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
[[7.18], [7.86], [12.01], [13.92], [21.06], [23.0], [25.9], [27.83], [30.53], [39.34], [40.38], [43.05], [46.59], [52.64], [53.6]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[16.99], [17.57], [18.47], [19.22], [20.15], [33.40], [35.10], [36.99], [48.70], [54.6]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[6.02], [20.96], [22.90], [25.80], [27.73], [30.43], [42.0]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: 3.75, type: 'strike' }, { t: 4.81, type: 'tag', k: 11 }, { t: 9.5, type: 'idea' }, { t: 57.6, type: 'end' });
const FILM = { ep: 10, dur: 59.0, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 50.15, money: true, draw };
