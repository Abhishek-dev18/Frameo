// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 08/12 · "The rich invent money: seeing opportunities" —
// falling-market hook (everyone sells in fear, one man buys the same thing: crazy, or does he see something?);
// Kiyosaki's lesson 5 (title only): in his view opportunities are spotted by the mind, not the eyes, and that mind is
// built from financial knowledge (accounting, investing, markets, law); his own story, by his account: in a slump he
// bought a house for about $20,000 and sold it for $60,000 on instalments, about five hours of work; the other side
// (his own story, critics question the details, not every slump is a chance, cheap can get cheaper, deals need cash,
// knowledge and nerve); action: pick one thing you don't understand (e.g. a company's balance sheet), read 20 minutes.
// Concept only, not financial advice. Our own story, shots and words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-08/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 7.96 22.15 32.68 44.88 51.96, end 57.76.
const SUBS = [
  { t0: 0.66, t1: 3.0, text: 'The market fell; everyone is selling in fear.' },
  { t0: 3.0, t1: 5.07, text: 'But one man is buying the very same thing.' },
  { t0: 5.07, t1: 7.96, text: "Is he crazy, or does he see something you don't?" },
  { t0: 7.96, t1: 11.72, text: "In Rich Dad Poor Dad, Robert Kiyosaki's fifth lesson is" },
  { t0: 11.72, t1: 13.3, text: '"The Rich Invent Money."' },
  { t0: 13.3, t1: 16.62, text: 'In his view, you spot a chance with your mind, not your eyes.' },
  { t0: 16.62, t1: 19.22, text: 'And that mind is built by financial knowledge:' },
  { t0: 19.22, t1: 22.15, text: 'accounting, investing, markets and law.' },
  { t0: 22.15, t1: 23.75, text: 'He tells his own story.' },
  { t0: 23.75, t1: 27.52, text: 'In a slump, he bought a house for about $20,000' },
  { t0: 27.52, t1: 30.48, text: 'and sold it for $60,000, on instalments.' },
  { t0: 30.48, t1: 32.68, text: 'By his account: five hours of work.' },
  { t0: 32.68, t1: 37.19, text: "But it's his own story, and many critics question the details." },
  { t0: 37.19, t1: 38.77, text: 'Not every slump is a chance;' },
  { t0: 38.77, t1: 40.88, text: 'something cheap can get cheaper.' },
  { t0: 40.88, t1: 44.88, text: 'A deal like that needs cash, knowledge and the nerve to take risk.' },
  { t0: 44.88, t1: 46.07, text: 'Try this today.' },
  { t0: 46.07, t1: 48.5, text: "Pick one thing you don't understand," },
  { t0: 48.5, t1: 50.36, text: "like a company's balance sheet," },
  { t0: 50.36, t1: 51.96, text: 'and read about it for 20 minutes.' },
  { t0: 51.96, t1: 54.67, text: 'You only see the chances you understand.' },
  { t0: 54.67, t1: 59.2, text: 'Comment: in a falling market, do you fear, or learn?' },
];
const SC = [0, 7.96, 22.15, 32.68, 44.88, 51.96, 59.2];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const beat = t => (t * 112 / 60) % 1;
function flow(c, t, t0, t1, a, b, n = 3, lift = 60, r = 18) {
  if (t < t0 || t > t1) return;
  for (let i = 0; i < n; i++) { const u = ((t - t0) * .8 + i / n) % 1; coin(c, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * lift, r); }
}
// a falling price line drawn on a paper board (S1)
function fallChart(c, t, t0, x, y) {
  const u = eo(seg(t, t0, t0 + 1.6)); if (u <= 0) return;
  c.save(); c.translate(x, y);
  plane(c, move(rrect(-260, -150, 520, 300, 18), 8, 9), 'rgba(43,36,32,.28)');
  shape(c, rrect(-260, -150, 520, 300, 18), { fill: K.white, line: 4, seed: 971 });
  const pts = [[-220, -100], [-150, -60], [-90, -85], [-20, 0], [50, -20], [120, 60], [210, 110]];
  const n = Math.max(2, Math.ceil(pts.length * u));
  const P = pts.slice(0, n); const last = P[P.length - 1];
  ink(c, P, 9, { color: K.coralD, seed: 972, taper: false });
  if (u >= 1) arrow(c, [130, 70], [215, 118], { u: 1, head: 30, w: 7, bend: 0, color: K.coralD });
  else coin(c, last[0], last[1], 10);
  c.restore();
}
// a flat 1950s house with a SOLD-style hanging board (S3)
function house(c, x, y, k = 1, label = '') {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.scale(k, k);
  plane(c, move(rect(-150, -200, 300, 200), 8, 9), 'rgba(43,36,32,.28)');
  shape(c, rect(-150, -200, 300, 200), { fill: K.mustardL, line: 4, seed: 981 });
  shape(c, [[-180, -195], [0, -330], [180, -195]], { fill: K.coral, line: 4, seed: 982 });
  shape(c, rect(-40, -120, 80, 120), { fill: K.teal, line: 4, seed: 983 });
  shape(c, rect(-125, -160, 60, 55), { fill: K.white, line: 4, seed: 984 });
  shape(c, rect(65, -160, 60, 55), { fill: K.white, line: 4, seed: 985 });
  c.restore();
}
// eyes vs mind: two small icons (S2)
function eyeIcon(c, x, y) {
  shape(c, ellipse(x, y, 54, 30), { fill: K.white, line: 4, seed: 991 });
  shape(c, ellipse(x, y, 18, 18), { fill: K.ink, line: 0, seed: 992 });
}

// S1 hook: market falls, everyone sells, one man buys
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'Market fell:', ['SELL OR', 'BUY?'], { y: 290, px: 88, plate: K.white });
  fallChart(c, t, .9, 540, 720);
  card(c, 1.69, t, 'Everyone: SELL!', 330, 950, { w: 420, px: 40, fill: K.coralL });
  card(c, 3.0, t, 'One man: BUY', 770, 950, { w: 380, px: 40, fill: K.tealL });
  medallion(c, 5.07, t, '?', 540, 1090, 56, K.teal);
  you(c, 250, 1440, .66, { blink: blink(t, .4), look: [.5, -.3], smile: t > 1.7 ? -1 : 0, brow: t > 1.7 ? -1 : 0 });
  richDad(c, 830, 1440, .62, { blink: blink(t, 1.2), look: [-.4, -.2], armF: raise(t, 3.1, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S2 lesson 5: the mind spots the chance; four areas of financial knowledge
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 8.0, t, 'Lesson 5:', ['THE RICH', 'INVENT MONEY'], { y: 270, px: 78 });
  if (t > 13.3) eyeIcon(c, 175, 590);
  card(c, 13.3, t, 'Eyes see a problem', 590, 590, { w: 600, px: 38, fill: K.coralL });
  medallion(c, 14.9, t, 'MIND', 175, 720, 62, K.teal);
  card(c, 14.9, t, 'Mind sees a chance', 590, 720, { w: 600, px: 38, fill: K.tealL });
  tag(c, 19.22, t, 'Accounting', 300, 860, { align: 'center', px: 32 });
  tag(c, 20.01, t, 'Investing', 780, 860, { align: 'center', px: 32 });
  tag(c, 20.88, t, 'Markets', 300, 960, { align: 'center', px: 32 });
  tag(c, 21.3, t, 'Law', 780, 960, { align: 'center', px: 32 });
  poorDad(c, 200, 1440, .55, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 880, 1440, .55, { blink: blink(t, 1), look: [-.4, -.2], armF: raise(t, 14.9, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S3 his story, by his account: bought ~$20k in a slump, sold $60k on instalments
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 22.2, t, 'His story:', ['5 HOURS?'], { y: 280, px: 88, plate: K.white });
  house(c, 540, 800, .95 * back(seg(t, 22.6, 22.95)));
  card(c, 23.75, t, 'Bought ~$20,000', 290, 900, { w: 420, px: 36, fill: K.white });
  card(c, 27.52, t, 'Sold $60,000', 790, 900, { w: 380, px: 36, fill: K.tealL });
  tag(c, 28.6, t, 'on instalments', 790, 990, { align: 'center', px: 30 });
  tag(c, 30.48, t, 'BY HIS ACCOUNT', 290, 990, { align: 'center', px: 32 });
  flow(c, t, 27.8, 32.6, [200, 1300], [700, 1300], 3, 80, 18);
  richDad(c, 860, 1440, .5, { blink: blink(t, .3), look: [-.4, -.3], armF: raise(t, 27.6, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 32.75, t, "That's his view.", ['THE OTHER SIDE'], { y: 290, px: 86, plate: K.mustardL });
  tag(c, 34.55, t, 'His own story · critics question details', 540, 490, { align: 'center', px: 30 });
  card(c, 37.19, t, 'NOT EVERY SLUMP IS A CHANCE', 540, 610, { w: 860, px: 42, fill: K.tealL });
  tag(c, 38.77, t, 'Cheap can get cheaper', 540, 740, { align: 'center', px: 32 });
  tag(c, 40.88, t, 'Needs cash · knowledge · nerve', 540, 840, { align: 'center', px: 32 });
  poorDad(c, 270, 1440, .72, { blink: blink(t), look: [.4, -.2], armF: raise(t, 37.2, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open',
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  you(c, 800, 1440, .66, { blink: blink(t, .5), look: [-.4, -.2], smile: 0 });
}
// S5 one thing to try today
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 45.0, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 46.07, t, "Pick one thing you don't get", 540, 540, { w: 720, px: 40 });
  tag(c, 48.5, t, 'e.g. a balance sheet', 540, 670, { align: 'center', px: 34 });
  card(c, 50.36, t, 'Read 20 minutes', 540, 800, { w: 520, px: 42, fill: K.tealL });
  you(c, 540, 1440, .6, { blink: blink(t, .7), look: [0, -.4], smile: 1, armB: { a1: 1.9, a2: .4 }, handB: 'grip',
    prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) }, armF: raise(t, 46.1, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' });
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 52.0, t, 'You see the chances', ['YOU UNDERSTAND'], { y: 290, px: 80 });
  poorDad(c, 270, 1440, .9, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 55.6, t, 'A · I fear', 290, 560, { w: 400, px: 40, fill: K.mustardL });
  card(c, 56.6, t, 'B · I learn', 790, 560, { w: 400, px: 40, fill: K.tealL });
  tag(c, 57.3, t, 'Comment below', 540, 680, { align: 'center', px: 32 });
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
[[1.69], [3.0], [13.3], [14.9], [23.75], [27.52], [37.19], [46.07], [50.36], [55.6], [56.6]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[19.22], [20.01], [20.88], [21.3], [28.6], [30.48], [34.55], [38.77], [40.88], [48.5], [57.3]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[5.07], [14.95], [45.0]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: .9, type: 'strike' }, { t: 8.1, type: 'idea' }, { t: 22.6, type: 'slide' }, { t: 27.8, type: 'coin' }, { t: 58.0, type: 'end' });
const FILM = { ep: 8, dur: 59.2, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 51.96, money: true, draw };
