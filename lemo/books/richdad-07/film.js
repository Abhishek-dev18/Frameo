// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 07/12 · "Taxes & companies: it's the order" —
// salary-day hook (tax is cut before the money reaches you; is it the same for a business owner?); Kiyosaki's view:
// the difference is the order (employee: earn → tax → spend; company owner, by his account: earn → spend on the
// business → tax on the profit left); freelancer example (laptop + software = work cost, family holiday = not);
// the other side (his book is about US rules, India's tax rules differ, only genuine business costs count, personal
// costs on the company are wrong, a business brings accounts, compliance and risk); action: list your income streams
// and learn how each is taxed from a CA or the official income-tax site. Concept only, not financial/tax advice.
// Our own story, shots and words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-07/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 6.29 21.18 29.75 44.93 54.7, end 61.02.
const SUBS = [
  { t0: 0.66, t1: 4.23, text: 'Salary came in, but tax was cut before it reached you.' },
  { t0: 4.23, t1: 6.29, text: 'Does the same happen to a business owner?' },
  { t0: 6.29, t1: 9.2, text: 'In Rich Dad Poor Dad, Robert Kiyosaki says' },
  { t0: 9.2, t1: 10.51, text: 'the difference is the order.' },
  { t0: 10.51, t1: 14.73, text: "An employee earns, pays tax, then spends what's left." },
  { t0: 14.73, t1: 17.34, text: 'By his account, a company owner earns first,' },
  { t0: 17.34, t1: 19.1, text: 'pays the business expenses,' },
  { t0: 19.1, t1: 21.18, text: 'then pays tax on the profit left.' },
  { t0: 21.18, t1: 23.14, text: "Say you're a freelance designer." },
  { t0: 23.14, t1: 25.36, text: 'The laptop and software are for work,' },
  { t0: 25.36, t1: 26.89, text: "so they're a business expense." },
  { t0: 26.89, t1: 28.31, text: 'But a family holiday?' },
  { t0: 28.31, t1: 29.75, text: "That's not a business expense." },
  { t0: 29.75, t1: 31.71, text: "But this is Kiyosaki's view," },
  { t0: 31.71, t1: 34.02, text: 'and his book is based on US rules.' },
  { t0: 34.02, t1: 35.82, text: "India's tax rules are different." },
  { t0: 35.82, t1: 38.61, text: 'Here only genuine business expenses count;' },
  { t0: 38.61, t1: 40.95, text: 'putting personal costs on the company is wrong.' },
  { t0: 40.95, t1: 44.93, text: 'And a business brings accounts, compliance and risk.' },
  { t0: 44.93, t1: 46.0, text: 'Try this today.' },
  { t0: 46.0, t1: 47.7, text: 'Write down your income streams:' },
  { t0: 47.7, t1: 49.72, text: 'salary, freelance, interest.' },
  { t0: 49.72, t1: 54.7, text: 'Learn how each is taxed, from a CA or the official income tax site.' },
  { t0: 54.7, t1: 56.09, text: 'Not dodging tax:' },
  { t0: 56.09, t1: 57.98, text: 'understanding tax is the real lesson.' },
  { t0: 57.98, t1: 62.6, text: 'Comment: is your income only salary, or side income too?' },
];
const SC = [0, 6.29, 21.18, 29.75, 44.93, 54.7, 62.6];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const beat = t => (t * 112 / 60) % 1;
function marrow(c, t, t0, a, b, o = {}) { const u = eo(seg(t, t0, t0 + .4)); if (u > 0) arrow(c, a, b, Object.assign({ u, bob: beat(t), bend: .15, head: 26, w: 6 }, o)); }
function flow(c, t, t0, t1, a, b, n = 3, lift = 60, r = 18) {
  if (t < t0 || t > t1) return;
  for (let i = 0; i < n; i++) { const u = ((t - t0) * .8 + i / n) % 1; coin(c, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * lift, r); }
}
// a numbered step card: medallion number + label card (the order lists in S2)
function step(c, t0, t, n, str, x, y, fill) {
  card(c, t0, t, str, x + 30, y, { w: 330, px: 38, fill });
  medallion(c, t0 + .05, t, String(n), x - 165, y, 34, K.ink);
}
// a flat 1950s laptop on a desk block (S3)
function laptop(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  plane(c, move(rect(-150, -30, 300, 30), 7, 8), 'rgba(43,36,32,.28)');
  shape(c, rrect(-120, -200, 240, 165, 12), { fill: K.ink, line: 4, seed: 951 });
  shape(c, rrect(-102, -184, 204, 132, 6), { fill: K.tealL, line: 0, seed: 952 });
  shape(c, rect(-150, -30, 300, 30), { fill: K.mustardL, line: 4, seed: 953 });
  sparkle(c, 60, -150, 14, { fill: K.white });
  c.restore();
}
// a suitcase with a stripe (the family holiday, S3)
function suitcase(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  plane(c, move(rrect(-110, -170, 220, 170, 16), 7, 8), 'rgba(43,36,32,.28)');
  shape(c, rrect(-45, -205, 90, 45, 14), { fill: 'none', line: 5, seed: 961 });
  shape(c, rrect(-110, -170, 220, 170, 16), { fill: K.coralL, line: 4, seed: 962, shade: [{ pts: rect(-110, -100, 220, 30), color: K.mustard, alpha: .9 }] });
  c.restore();
}

// S1 hook: salary day, tax cut first; same for a business owner?
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'Salary day', ['TAX CUT', 'FIRST?'], { y: 290, px: 88, plate: K.white });
  card(c, 1.0, t, 'Salary credited', 540, 580, { w: 520, px: 42, fill: K.tealL });
  card(c, 2.4, t, '− Tax (cut at source)', 540, 700, { w: 560, px: 40, fill: K.coralL });
  card(c, 4.23, t, 'Business owner: same?', 500, 820, { w: 580, px: 40, fill: K.mustardL });
  medallion(c, 4.6, t, '?', 925, 820, 54, K.teal);
  flow(c, t, 1.2, 4.2, [880, 1150], [330, 1180], 3, 90, 20);
  you(c, 260, 1440, .7, { blink: blink(t, .4), look: [.5, -.3], smile: t > 2.4 ? -1 : 1, brow: t > 2.4 ? -1 : 0 });
  richDad(c, 830, 1440, .62, { blink: blink(t, 1.2), look: [-.4, -.2] });
}
// S2 Kiyosaki's view: it's the order (employee vs company owner)
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 6.35, t, "Kiyosaki's view:", ["IT'S THE ORDER"], { y: 280, px: 80 });
  tag(c, 10.51, t, 'EMPLOYEE', 290, 520, { align: 'center', px: 32 });
  step(c, 11.0, t, 1, 'Earn', 290, 630, K.white);
  step(c, 11.9, t, 2, 'Tax', 290, 750, K.coralL);
  step(c, 13.0, t, 3, 'Spend', 290, 870, K.white);
  tag(c, 14.73, t, 'COMPANY OWNER', 790, 520, { align: 'center', px: 32 });
  step(c, 15.6, t, 1, 'Earn', 790, 630, K.white);
  step(c, 17.34, t, 2, 'Spend', 790, 750, K.tealL);
  step(c, 19.1, t, 3, 'Tax', 790, 870, K.coralL);
  poorDad(c, 200, 1440, .55, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 880, 1440, .55, { blink: blink(t, 1), look: [-.4, -.2], armF: raise(t, 17.34, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S3 the freelancer example: laptop = work cost, holiday = not
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 21.23, t, 'Say you freelance:', ['WORK COST', 'OR NOT?'], { y: 280, px: 80, plate: K.white });
  laptop(c, 290, 820, .9 * back(seg(t, 23.14, 23.45)));
  card(c, 25.36, t, 'Business expense', 290, 900, { w: 400, px: 36, fill: K.tealL });
  suitcase(c, 790, 820, .9 * back(seg(t, 26.89, 27.2)));
  card(c, 28.31, t, 'Business expense', 790, 900, { w: 400, px: 36, fill: K.white });
  strike(c, 28.6, t, 610, 905, 970);
  if (t > 28.9) ptext(c, 'NOT', 790, 990, { font: `600 40px ${SANS}`, fill: K.coralD, align: 'center', alpha: eo(seg(t, 28.9, 29.2)), id: 'not' });
  you(c, 540, 1440, .66, { blink: blink(t, .7), look: [t < 26.9 ? -.5 : .5, -.3], smile: 1, armF: raise(t, 23.2, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S4 the other side + India's rules differ (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 29.8, t, "That's his view.", ['THE OTHER SIDE'], { y: 290, px: 86, plate: K.mustardL });
  tag(c, 31.71, t, 'His book: US tax rules', 540, 490, { align: 'center', px: 34 });
  card(c, 34.02, t, "INDIA'S TAX RULES DIFFER", 540, 610, { w: 820, px: 44, fill: K.tealL });
  tag(c, 35.82, t, 'Only genuine business costs count', 540, 740, { align: 'center', px: 32 });
  tag(c, 38.61, t, 'Personal costs on the company: wrong', 540, 840, { align: 'center', px: 32 });
  tag(c, 40.95, t, 'Accounts · compliance · risk', 540, 940, { align: 'center', px: 32 });
  poorDad(c, 270, 1440, .72, { blink: blink(t), look: [.4, -.2], armF: raise(t, 34.0, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open',
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  you(c, 800, 1440, .66, { blink: blink(t, .5), look: [-.4, -.2], smile: 1 });
}
// S5 one thing to try today: list income streams, learn how each is taxed
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 45.0, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 46.0, t, 'List your income streams', 540, 540, { w: 680, px: 42 });
  tag(c, 47.7, t, 'Salary', 200, 670, { px: 34 });
  tag(c, 48.3, t, 'Freelance', 420, 670, { px: 34 });
  tag(c, 48.9, t, 'Interest', 710, 670, { px: 34 });
  card(c, 49.72, t, 'How is each taxed?', 540, 800, { w: 560, px: 40, fill: K.tealL });
  card(c, 51.2, t, 'Ask a CA · incometax.gov.in', 540, 920, { w: 640, px: 36, fill: K.white });
  you(c, 540, 1440, .6, { blink: blink(t, .7), look: [0, -.4], smile: 1, armF: raise(t, 47.7, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' });
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 54.75, t, "Don't dodge tax,", ['UNDERSTAND IT'], { y: 290, px: 84 });
  poorDad(c, 270, 1440, .9, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 58.6, t, 'A · Only salary', 290, 560, { w: 440, px: 38, fill: K.mustardL });
  card(c, 59.8, t, 'B · Side income too', 790, 560, { w: 460, px: 36, fill: K.tealL });
  tag(c, 60.4, t, 'Comment below', 540, 680, { align: 'center', px: 32 });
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
[[1.0], [2.4], [4.23], [11.0], [11.9], [13.0], [15.6], [17.34], [19.1], [25.36], [28.31], [34.02], [46.0], [49.72], [51.2], [58.6], [59.8]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[10.51], [14.73], [31.71], [35.82], [38.61], [40.95], [47.7], [48.3], [48.9], [60.4]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[4.6], [45.0]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: 1.3, type: 'coin' }, { t: 6.4, type: 'idea' }, { t: 23.14, type: 'slide' }, { t: 26.89, type: 'slide' }, { t: 28.6, type: 'strike' }, { t: 61.2, type: 'end' });
const FILM = { ep: 7, dur: 62.6, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 54.7, money: true, draw };
