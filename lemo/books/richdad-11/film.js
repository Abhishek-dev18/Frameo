// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 11/12 · "How to get started: a reason, pay yourself first,
// luxuries from assets" — Monday hook ("from Monday I'll start", then next Monday; lots of money videos watched, first
// step still zero: where do you start?); Kiyosaki gives ten steps to get started, three picked out: find a reason
// bigger than yourself, pay yourself first, buy luxuries only with what assets earn; desi example: salary day, first
// 2,000 set aside for future you, then expenses, the new phone when an asset's income covers it, not on EMI; the other
// side: his version says pay bills last so the pressure makes you earn more, critics call it risky, in India a late
// EMI or card bill means a penalty and a hit to the CIBIL score, so pay yourself first AND pay bills on time; action:
// set a small automatic saving for salary day, even 500; callback: a start doesn't need to be big, just first.
// Concept only, not financial advice. Our own story, shots and words; the book's text is never shown; no quote.
// Built on kit-richdad. Voice: content/books/richdad-11/voice.wav, starts at 0.6 s.
// Part starts (film time): 0.66 9.43 20.76 31.15 46.42 52.88, voice end 59.35.
const SUBS = [
  { t0: 0.66, t1: 3.04, text: 'You think: "I\'ll start from Monday."' },
  { t0: 3.04, t1: 4.14, text: 'Then the next Monday.' },
  { t0: 4.14, t1: 6.42, text: "You've watched lots of money videos," },
  { t0: 6.42, t1: 8.38, text: 'but the first step? Not yet.' },
  { t0: 8.38, t1: 9.43, text: 'Where do you start?' },
  { t0: 9.43, t1: 13.52, text: 'In Rich Dad Poor Dad, Robert Kiyosaki gives ten steps to get started.' },
  { t0: 13.52, t1: 14.78, text: 'Three of the most useful:' },
  { t0: 14.78, t1: 16.06, text: 'find a big reason,' },
  { t0: 16.06, t1: 17.40, text: 'pay yourself first,' },
  { t0: 17.40, t1: 20.76, text: "and pay for luxuries only with what assets earn." },
  { t0: 20.76, t1: 22.08, text: 'Say your salary comes in.' },
  { t0: 22.08, t1: 24.67, text: 'First, 2,000 goes aside for your future.' },
  { t0: 24.67, t1: 25.80, text: 'Then the other expenses.' },
  { t0: 25.80, t1: 27.52, text: 'And the new phone? Later,' },
  { t0: 27.52, t1: 30.22, text: "when an asset's income can cover it," },
  { t0: 30.22, t1: 31.15, text: 'not on EMI.' },
  { t0: 31.15, t1: 32.54, text: "But that's his view." },
  { t0: 32.54, t1: 37.27, text: 'He says pay bills last, so the pressure pushes you to earn more.' },
  { t0: 37.27, t1: 39.23, text: 'Critics call that risky.' },
  { t0: 39.23, t1: 41.92, text: 'In India, if an EMI or card bill is late,' },
  { t0: 41.92, t1: 43.66, text: "it's a penalty and a hit to your CIBIL score." },
  { t0: 43.66, t1: 46.42, text: 'Pay yourself first, but pay bills on time too.' },
  { t0: 46.42, t1: 47.50, text: 'Try this today.' },
  { t0: 47.50, t1: 51.46, text: 'Set a small automatic saving for salary day,' },
  { t0: 51.46, t1: 52.88, text: 'even if it\'s just 500 rupees.' },
  { t0: 52.88, t1: 55.13, text: "A start doesn't need to be big, just first." },
  { t0: 55.13, t1: 57.39, text: "Comment: what's harder for you," },
  { t0: 57.39, t1: 62.2, text: 'finding your reason, or paying yourself first?' },
];
const SC = [0, 9.43, 20.76, 31.15, 46.42, 52.88, 62.4];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const holdBook = { armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } };
const holdCoin = { armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => coin(c, x + 8, y - 22, 28) } };
// a flat 1950s desk calendar: MONDAY, then NEXT MONDAY (S1)
function calendar(c, x, y, t) {
  const u = back(seg(t, 0.9, 1.25)); if (u <= 0) return;
  c.save(); c.translate(x, y); c.scale(u, u);
  plane(c, move(rect(-170, -120, 340, 240), 8, 9), 'rgba(43,36,32,.28)');
  shape(c, rect(-170, -120, 340, 240), { fill: K.white, line: 4, seed: 1311 });
  shape(c, rect(-170, -120, 340, 70), { fill: K.coral, line: 4, seed: 1312 });
  ptext(c, t < 3.04 ? 'MONDAY' : 'NEXT MONDAY', 0, -68, { font: '36px Slab', fill: K.white, align: 'center' });
  ptext(c, 'Start money!', 0, 50, { font: '600 36px Jost', fill: K.ink, align: 'center' });
  c.restore();
}
// S1 hook: always next Monday; where do I start?
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'Every Monday:', ['WHERE DO', 'I START?'], { y: 290, px: 88, plate: K.white });
  calendar(c, 540, 700, t);
  strike(c, 3.04, t, 400, 750, 680);
  tag(c, 4.14, t, 'Money videos: lots', 540, 880, { align: 'center', px: 32 });
  tag(c, 6.42, t, 'First step: 0', 540, 975, { align: 'center', px: 32 });
  medallion(c, 8.38, t, '?', 880, 930, 52, K.teal);
  you(c, 540, 1440, .55, { blink: blink(t, .4), look: [Math.sin(t * 1.3) * .5, -.2], smile: 0, brow: t > 6.4 ? -1 : 0 });
}
// S2 Kiyosaki's view: ten steps, three picked out
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 9.48, t, "Kiyosaki's view:", ['10 STEPS', 'TO START'], { y: 270, px: 86 });
  card(c, 13.52, t, 'Three that stand out', 540, 560, { w: 560, px: 40, fill: K.mustardL });
  const R = [[14.78, 'Find a big reason'], [16.06, 'Pay yourself first'], [17.40, 'Luxuries from what assets earn']];
  R.forEach(([t0, s], i) => {
    const y = 700 + i * 135;
    medallion(c, t0, t, String(i + 1), 150, y, 46, i === 1 ? K.teal : K.ink);
    card(c, t0 + .1, t, s, 600, y, { w: 760, px: 36, fill: i === 1 ? K.tealL : K.white });
  });
  poorDad(c, 200, 1440, .55, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 880, 1440, .55, { blink: blink(t, 1), look: [-.4, -.2], armF: raise(t, 14.7, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S3 salary day: future you first, then expenses; the phone waits for an asset's income
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 20.8, t, 'Salary day', ['WHO GETS PAID', 'FIRST?'], { y: 260, px: 76, plate: K.white });
  card(c, 22.08, t, '1st · ₹2,000 → future you', 540, 610, { w: 760, px: 40, fill: K.tealL });
  if (t > 24.67) arrow(c, [540, 680], [540, 735], { u: eo(seg(t, 24.67, 25.0)), bend: .15, fill: K.teal, bob: (t * 2) % 1 });
  card(c, 24.67, t, '2nd · the other expenses', 540, 800, { w: 680, px: 38 });
  card(c, 25.80, t, 'New phone?', 300, 940, { w: 360, px: 40, fill: K.coralL });
  tag(c, 27.52, t, "When an asset's income pays", 540, 1050, { align: 'center', px: 32 });
  tag(c, 30.22, t, 'On EMI', 780, 940, { align: 'center', px: 32 });
  strike(c, 30.5, t, 690, 945, 880);
  you(c, 540, 1440, .5, Object.assign({ blink: blink(t, .7), look: [0, -.4], smile: t > 22.1 ? 1 : 0 }, holdCoin));
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 31.2, t, "That's his view.", ['THE OTHER SIDE'], { y: 290, px: 86, plate: K.mustardL });
  card(c, 32.54, t, 'His version: bills last, the pressure makes you earn more', 540, 500, { w: 860, px: 34, fill: K.white });
  tag(c, 37.27, t, 'Critics: risky', 540, 625, { align: 'center', px: 32 });
  tag(c, 39.23, t, 'India: late EMI / card bill', 540, 710, { align: 'center', px: 30 });
  tag(c, 41.92, t, '= penalty + CIBIL score hit', 540, 795, { align: 'center', px: 30 });
  card(c, 43.66, t, 'Pay yourself first,', 540, 905, { w: 560, px: 40, fill: K.white });
  card(c, 45.11, t, 'AND PAY BILLS ON TIME', 540, 1010, { w: 720, px: 44, fill: K.tealL });
  poorDad(c, 200, 1440, .5, Object.assign({ blink: blink(t), look: [.4, -.2], armF: raise(t, 37.2, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open' }, holdBook));
  you(c, 880, 1440, .5, { blink: blink(t, .5), look: [-.4, -.2], smile: t > 45.2 ? 1 : 0 });
}
// S5 one thing to try today
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 46.5, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 47.50, t, 'Salary day: auto-save ₹____', 540, 570, { w: 760, px: 40, fill: K.tealL });
  tag(c, 51.46, t, 'even ₹500 is a start', 540, 700, { align: 'center', px: 32 });
  for (let i = 0; i < 3; i++) if (t > 49.1 + i * .35) coin(c, 420 + i * 120, 830 - Math.max(0, 1 - (t - 49.1 - i * .35) * 3) * 60, 34);
  you(c, 540, 1440, .6, Object.assign({ blink: blink(t, .7), look: [0, -.4], smile: 1, armF: raise(t, 47.6, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' }, holdCoin));
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 52.93, t, 'Not big,', ['JUST FIRST'], { y: 290, px: 86 });
  poorDad(c, 270, 1440, .9, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 55.13, t, 'A · Finding my reason', 290, 570, { w: 440, px: 36, fill: K.mustardL });
  card(c, 56.2, t, 'B · Paying myself first', 790, 570, { w: 440, px: 36, fill: K.tealL });
  tag(c, 57.4, t, 'Comment below', 540, 710, { align: 'center', px: 32 });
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
[[13.52], [14.88], [16.16], [17.50], [22.08], [24.67], [25.80], [32.54], [43.66], [45.11], [47.50], [55.13], [56.2]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[4.14], [6.42], [27.52], [30.22], [37.27], [39.23], [41.92], [51.46], [57.4]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[8.38], [14.78], [16.06], [17.40], [46.5]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
[[49.1], [49.45], [49.8]].forEach(([t]) => EV.push({ t, type: 'coin' }));
EV.push({ t: 3.04, type: 'strike' }, { t: 30.5, type: 'strike' }, { t: 9.6, type: 'idea' }, { t: 61.0, type: 'end' });
const FILM = { ep: 11, dur: 62.4, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 52.88, money: true, draw };
