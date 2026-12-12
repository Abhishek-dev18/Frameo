// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 12/12 · "The criticism, and is it still useful? · recap" —
// series finale. Hook: twelve reels, one book: is it really useful, or just a good story? The book: self-published in
// 1997, 32 million+ copies; critics: vague, some advice risky, and for years it wasn't clear who the real rich dad was.
// Desi example: an uncle who says "I made crores from property, you should too": sounds great, but how, what's the
// risk? Big ideas, few steps. Still useful: it got people thinking about money (asset vs liability, pay yourself
// first, keep learning — the series recap); catch: one of his own companies went bankrupt (2012), so no blind faith.
// Action: pick one idea from the series (sort last month's spending into assets / liabilities), check the rest with a
// trusted source. Callback: treat the book as an alarm clock, not a map; A-or-B: useful or overrated?
// Concept only, not financial advice. Our own story, shots and words; the book's text is never shown; no quote.
// Built on kit-richdad. Voice: content/books/richdad-12/voice.wav, starts at 0.6 s.
// Part starts (film time): 0.66 8.46 23.04 32.25 46.97 57.01, voice end 63.33.
const SUBS = [
  { t0: 0.66, t1: 2.63, text: '12 reels, one book.' },
  { t0: 2.63, t1: 5.29, text: 'Now the last, most important question:' },
  { t0: 5.29, t1: 6.80, text: 'is this book really useful,' },
  { t0: 6.80, t1: 8.46, text: 'or just a good story?' },
  { t0: 8.46, t1: 12.84, text: 'Robert Kiyosaki self-published Rich Dad Poor Dad in 1997,' },
  { t0: 12.84, t1: 15.22, text: 'and it has sold over 32 million copies.' },
  { t0: 15.22, t1: 17.69, text: "But critics say it's vague," },
  { t0: 17.69, t1: 19.21, text: 'some advice is risky,' },
  { t0: 19.21, t1: 23.04, text: "and for years it wasn't even clear who the real rich dad was." },
  { t0: 23.04, t1: 26.52, text: 'Like an uncle saying, "I made crores from property,' },
  { t0: 26.52, t1: 27.43, text: 'you should too."' },
  { t0: 27.43, t1: 28.19, text: 'Sounds great.' },
  { t0: 28.19, t1: 30.29, text: "But how? What's the risk?" },
  { t0: 30.29, t1: 32.25, text: 'The book is a bit like that: big ideas, few steps.' },
  { t0: 32.25, t1: 34.65, text: 'Still, it helped a lot of people,' },
  { t0: 34.65, t1: 37.05, text: 'because it got them thinking about money.' },
  { t0: 37.05, t1: 39.04, text: 'Asset vs liability,' },
  { t0: 39.04, t1: 40.57, text: 'paying yourself first,' },
  { t0: 40.57, t1: 41.72, text: 'and to keep learning.' },
  { t0: 41.72, t1: 44.99, text: 'Just remember, one of his own companies went bankrupt.' },
  { t0: 44.99, t1: 46.97, text: 'So think for yourself. No blind faith.' },
  { t0: 46.97, t1: 48.30, text: 'Try this today.' },
  { t0: 48.30, t1: 50.48, text: 'Pick one idea from this series,' },
  { t0: 50.48, t1: 54.00, text: "like sorting last month's spending into assets and liabilities," },
  { t0: 54.00, t1: 57.01, text: 'and check the rest with a trusted source.' },
  { t0: 57.01, t1: 59.68, text: 'Treat this book as an alarm clock, not a map.' },
  { t0: 59.68, t1: 61.72, text: 'Comment: for you,' },
  { t0: 61.72, t1: 65.3, text: 'is this book useful or overrated?' },
];
const SC = [0, 8.46, 23.04, 32.25, 46.97, 57.01, 65.5];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const uncle = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.olive, coatD: '#9AA052', tie: K.plum, pants: '#3E3530', seed: 233 }, o));
const holdBook = { armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } };
// twelve episode tiles filling in, 6 x 2 (S1)
function tiles(c, t) {
  for (let i = 0; i < 12; i++) {
    const t0 = .9 + i * .12, u = back(seg(t, t0, t0 + .25)); if (u <= 0) continue;
    const x = 165 + (i % 6) * 150, y = 640 + Math.floor(i / 6) * 150;
    c.save(); c.translate(x, y); c.scale(u, u);
    plane(c, move(rrect(-55, -55, 110, 110, 18), 6, 7), 'rgba(43,36,32,.28)');
    shape(c, rrect(-55, -55, 110, 110, 18), { fill: i === 11 ? K.teal : K.white, line: 4, seed: 1400 + i });
    ptext(c, String(i + 1), 0, 18, { font: '52px Slab', fill: i === 11 ? K.white : K.ink, align: 'center', id: 'tile' + i });
    c.restore();
  }
}
// a flat 1950s alarm clock; rings (shakes) from t0 (S6)
function alarm(c, x, y, r, t0, t) {
  const u = back(seg(t, t0, t0 + .3)); if (u <= 0) return;
  const ring = t > t0 + .4 && t < t0 + 2.4;
  c.save(); c.translate(x, y); c.scale(u, u); c.rotate(ring ? Math.sin(t * 45) * .06 : 0);
  shape(c, ellipse(-r * .62, -r * .86, r * .34, r * .34, 20), { fill: K.coral, line: 4, seed: 1501 });
  shape(c, ellipse(r * .62, -r * .86, r * .34, r * .34, 20), { fill: K.coral, line: 4, seed: 1502 });
  ink(c, [[-r * .55, r * .8], [-r * .8, r * 1.15]], 6, { seed: 1503 });
  ink(c, [[r * .55, r * .8], [r * .8, r * 1.15]], 6, { seed: 1504 });
  plane(c, move(ellipse(0, 0, r, r, 36), 7, 8), 'rgba(43,36,32,.28)');
  shape(c, ellipse(0, 0, r, r, 36), { fill: K.white, line: 5, seed: 1505 });
  ink(c, [[0, 0], [0, -r * .62]], 6, { seed: 1506 });
  ink(c, [[0, 0], [r * .42, r * .1]], 6, { seed: 1507 });
  if (ring) for (let k = 0; k < 3; k++) { const a = -2.4 + k * .35; ink(c, [[Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25], [Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5]], 5, { seed: 1510 + k }); ink(c, [[-Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25], [-Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5]], 5, { seed: 1520 + k }); }
  c.restore();
}
// S1 hook: twelve reels, one book; useful or just a story?
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'The last episode:', ['USEFUL', 'OR A STORY?'], { y: 290, px: 88, plate: K.white });
  tiles(c, t);
  card(c, 5.29, t, 'Really useful?', 300, 990, { w: 420, px: 38, fill: K.tealL });
  card(c, 6.80, t, 'Just a good story?', 780, 990, { w: 440, px: 38, fill: K.mustardL });
  you(c, 540, 1440, .5, { blink: blink(t, .4), look: [Math.sin(t * 1.3) * .5, -.3], smile: 0, brow: t > 5.3 ? -1 : 0 });
}
// S2 the book, and what critics say
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 8.5, t, 'The book:', ['1997 · 32M+ COPIES'], { y: 270, px: 80 });
  tag(c, 9.2, t, 'Self-published, 1997', 540, 440, { align: 'center', px: 32 });
  tag(c, 12.84, t, '32 million+ copies sold', 540, 525, { align: 'center', px: 32 });
  card(c, 15.22, t, 'Critics say:', 540, 650, { w: 420, px: 40, fill: K.coralL });
  tag(c, 15.6, t, 'Vague', 540, 770, { align: 'center', px: 34 });
  tag(c, 17.69, t, 'Some advice: risky', 540, 860, { align: 'center', px: 34 });
  card(c, 19.21, t, 'Who was the real rich dad? Unclear for years', 540, 1000, { w: 820, px: 36, fill: K.white });
  poorDad(c, 200, 1440, .5, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 880, 1440, .5, { blink: blink(t, 1), look: [-.4, -.2], brow: t > 19.2 ? -1 : 0 });
  medallion(c, 19.6, t, '?', 1000, 1190, 40, K.teal);
}
// S3 desi example: the property uncle — big talk, few steps
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 23.1, t, 'Sounds familiar?', ['BIG TALK,', 'FEW STEPS'], { y: 260, px: 82, plate: K.white });
  card(c, 23.3, t, '"I made crores from property!"', 330, 620, { w: 560, px: 36, fill: K.white, tail: [260, 760] });
  card(c, 26.52, t, '"You should too!"', 330, 790, { w: 400, px: 36, fill: K.white, tail: [250, 880] });
  card(c, 28.19, t, 'How? What\'s the risk?', 760, 980, { w: 460, px: 36, fill: K.tealL, tail: [800, 1100] });
  tag(c, 30.29, t, 'Big ideas: lots', 540, 1120, { align: 'center', px: 30 });
  tag(c, 31.0, t, 'Step-by-step: few', 540, 1200, { align: 'center', px: 30 });
  uncle(c, 250, 1440, .55, { blink: blink(t, .3), look: [.4, -.1], smile: 1, armF: t < 28.1 ? raise(t, 23.3, { a1: -.6, a2: -.9 }, REST_F) : REST_F, handF: t < 28.1 ? 'open' : undefined, talk: t > 23.2 && t < 27.4 });
  you(c, 830, 1440, .5, { blink: blink(t, .9), look: [-.4, -.2], brow: t > 28.2 ? -1 : 0 });
}
// S4 what still holds up (series recap) + the catch (side wipe in from the right)
function s4(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, 32.3, t, 'Still, it helped:', ['WHAT HOLDS UP'], { y: 270, px: 84, plate: K.white });
  tag(c, 34.65, t, 'It got people thinking about money', 540, 430, { align: 'center', px: 30 });
  const R = [[37.05, 'Asset vs liability'], [39.04, 'Pay yourself first'], [40.57, 'Keep learning']];
  R.forEach(([t0, s], i) => {
    const y = 560 + i * 120;
    medallion(c, t0, t, String(i + 1), 170, y, 42, i === 0 ? K.teal : K.ink);
    card(c, t0 + .1, t, s, 590, y, { w: 680, px: 36, fill: i === 0 ? K.tealL : K.white });
  });
  card(c, 41.72, t, 'But: one of his companies went bankrupt (2012)', 540, 935, { w: 860, px: 34, fill: K.coralL });
  card(c, 44.99, t, 'THINK. NO BLIND FAITH.', 540, 1075, { w: 700, px: 42, fill: K.tealL });
  poorDad(c, 180, 1440, .48, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  you(c, 900, 1440, .48, { blink: blink(t, .5), look: [-.4, -.2], smile: t > 45 ? 1 : 0 });
}
// S5 one thing to try today
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 47.05, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 48.30, t, 'Pick 1 idea from the series', 540, 560, { w: 720, px: 40, fill: K.white });
  tag(c, 50.48, t, "Last month's spending:", 540, 680, { align: 'center', px: 32 });
  card(c, 51.3, t, 'ASSET', 330, 810, { w: 340, px: 42, fill: K.tealL });
  card(c, 52.1, t, 'LIABILITY', 750, 810, { w: 340, px: 42, fill: K.coralL });
  tag(c, 54.0, t, 'The rest: check a trusted source', 540, 960, { align: 'center', px: 32 });
  you(c, 540, 1440, .58, { blink: blink(t, .7), look: [0, -.4], smile: 1, armF: raise(t, 48.4, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' });
}
// S6 callback + A-or-B; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 57.06, t, 'Not a map,', ['AN ALARM CLOCK'], { y: 290, px: 84 });
  alarm(c, 540, 820, 95, 57.6, t);
  poorDad(c, 230, 1440, .85, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 850, 1440, .85, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 59.68, t, 'A · Useful', 290, 540, { w: 400, px: 38, fill: K.tealL });
  card(c, 60.4, t, 'B · Overrated', 790, 540, { w: 400, px: 38, fill: K.mustardL });
  tag(c, 61.72, t, 'Comment below', 540, 1010, { align: 'center', px: 32 });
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
[[5.29], [6.80], [15.22], [19.21], [23.3], [26.52], [28.19], [37.15], [39.14], [40.67], [41.72], [44.99], [48.30], [51.3], [52.1], [59.68], [60.4]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[9.2], [12.84], [15.6], [17.69], [30.29], [31.0], [34.65], [50.48], [54.0], [61.72]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[19.6], [37.05], [39.04], [40.57], [47.05]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
for (let i = 0; i < 12; i++) EV.push({ t: .9 + i * .12, type: 'tick', k: i });
EV.push({ t: 58.0, type: 'ring' }, { t: 61.0, type: 'idea' }, { t: 64.0, type: 'end' });
const FILM = { ep: 12, dur: 65.5, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 57.01, money: true, draw };
