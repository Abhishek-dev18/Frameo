// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 05/12 · "Three cash-flow patterns: poor, middle class, rich" —
// salary-rises-but-account-empty hook; Kiyosaki's three diagrams in our own drawing (poor: salary → expenses; middle
// class: salary → liabilities like EMIs and credit cards → expenses; rich: assets → income → more assets); a raise
// spent on a phone EMI and a car loan; the other side (a diagram is simple, life isn't; assets carry risk; for most
// people salary is how the first asset gets bought); action: sort last month's spending into three boxes.
// Our own story, shots and words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-05/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 8.22 28.18 41.0 52.74 60.63, end 68.43.
const SUBS = [
  { t0: 0.66, t1: 2.53, text: 'First salary: ₹20,000.' },
  { t0: 2.53, t1: 4.36, text: 'Then a promotion: ₹40,000.' },
  { t0: 4.36, t1: 7.34, text: 'But by month-end, the account is empty again.' },
  { t0: 7.34, t1: 8.22, text: 'How does that happen?' },
  { t0: 8.22, t1: 10.74, text: 'In Rich Dad Poor Dad, Robert Kiyosaki' },
  { t0: 10.74, t1: 12.96, text: 'shows three cash-flow patterns.' },
  { t0: 12.96, t1: 16.19, text: 'Poor: salary comes in, goes straight to expenses.' },
  { t0: 16.19, t1: 19.15, text: 'Middle class: salary goes first to liabilities' },
  { t0: 19.15, t1: 21.64, text: 'like EMIs and credit cards, then to expenses.' },
  { t0: 21.64, t1: 25.14, text: 'Rich: income comes from assets,' },
  { t0: 25.14, t1: 28.18, text: 'and savings buy more assets.' },
  { t0: 28.18, t1: 29.93, text: 'Imagine: your salary goes up,' },
  { t0: 29.93, t1: 32.94, text: 'so a new phone on EMI, a bigger car on loan.' },
  { t0: 32.94, t1: 35.47, text: 'Income went up, but the money flows out again.' },
  { t0: 35.47, t1: 39.22, text: "Kiyosaki's point: more than how much you earn," },
  { t0: 39.22, t1: 41.0, text: 'what matters is which way the money flows.' },
  { t0: 41.0, t1: 42.84, text: "But this is Kiyosaki's view." },
  { t0: 42.84, t1: 44.08, text: 'Hear the other side too.' },
  { t0: 44.08, t1: 46.21, text: "The diagram is simple; life isn't." },
  { t0: 46.21, t1: 48.84, text: 'Assets carry risk too. No guarantee.' },
  { t0: 48.84, t1: 52.74, text: 'And for most people, salary is how they buy their first asset.' },
  { t0: 52.74, t1: 54.16, text: 'Try this today.' },
  { t0: 54.16, t1: 55.79, text: "Look at last month's spending" },
  { t0: 55.79, t1: 57.58, text: 'and split it into three boxes:' },
  { t0: 57.58, t1: 60.63, text: 'expenses, EMIs, and money that comes back.' },
  { t0: 60.63, t1: 63.22, text: 'Earning is one thing; where money flows is another.' },
  { t0: 63.22, t1: 65.0, text: 'Comment and tell me:' },
  { t0: 65.0, t1: 66.9, text: 'where does most of your salary go?' },
  { t0: 66.9, t1: 70.2, text: 'EMIs, or investments?' },
];
const SC = [0, 8.22, 28.18, 41.0, 52.74, 60.63, 70.2];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const beat = t => (t * 112 / 60) % 1;
// a manual arrow that draws on from t0
function marrow(c, t, t0, a, b, o = {}) { const u = eo(seg(t, t0, t0 + .4)); if (u > 0) arrow(c, a, b, Object.assign({ u, bob: beat(t), bend: .15, head: 26, w: 6 }, o)); }
function flow(c, t, t0, t1, a, b, n = 3, lift = 60, r = 18) {
  if (t < t0 || t > t1) return;
  for (let i = 0; i < n; i++) { const u = ((t - t0) * .8 + i / n) % 1; coin(c, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * lift, r); }
}
// a 1950s toon car (coral body, blue windows); sits on ground line y
function car(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, [[-210, -50], [-200, -130], [-90, -140], [-40, -220], [110, -220], [160, -140], [215, -125], [220, -50]], { fill: K.coral, line: 4.5, seed: 891, shade: [{ pts: rect(-210, -90, 430, 40), color: K.coralD, alpha: .5 }] });
  shape(c, [[-70, -145], [-30, -205], [30, -205], [30, -145]], { fill: K.blue, line: 3.5, seed: 892 });
  shape(c, [[50, -145], [50, -205], [100, -205], [140, -145]], { fill: K.blue, line: 3.5, seed: 893 });
  [-120, 130].forEach((q, i) => { shape(c, ellipse(q, -45, 48, 48, 30), { fill: K.ink, line: 0, seed: 894 + i }); shape(c, ellipse(q, -45, 20, 20, 20), { fill: K.paperD, line: 3, seed: 896 + i }); });
  c.restore();
}
// a phone on a little stand
function phone(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, rrect(-55, -110, 110, 200, 18), { fill: K.ink, line: 4, seed: 901 });
  shape(c, rrect(-42, -92, 84, 150, 8), { fill: K.tealL, line: 0, seed: 902 });
  c.restore();
}
// a labelled sorting box (open crate) for S5
function crate(c, t0, t, x, y, label, col) {
  const u = seg(t, t0, t0 + .3); if (u <= 0) return;
  c.save(); const sc = back(u); c.translate(x, y); c.scale(sc, sc); c.translate(-x, -y);
  plane(c, move(rect(x - 135, y - 110, 270, 220), 8, 9), 'rgba(43,36,32,.28)');
  shape(c, rect(x - 135, y - 110, 270, 220), { fill: col, line: 4.5, seed: 911 + Math.round(x), shade: [{ pts: rect(x - 135, y - 110, 270, 40), color: K.ink, alpha: .18 }] });
  const f = fit(c, label, `600 {px}px ${SANS}`, 36, 230, 2);
  f.lines.forEach((l, i) => ptext(c, l, x, y + 10 + (i - (f.lines.length - 1) / 2) * f.px * 1.15 + f.px * .35, { font: f.font, fill: K.ink, align: 'center', id: 'cr' + label + i }));
  c.restore();
}

// S1 hook: salary doubles, but the account is empty again at month-end
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'First salary:', ['₹20,000'], { y: 300, px: 92, plate: K.white });
  card(c, 2.53, t, 'Promotion: ₹40,000!', 540, 600, { w: 620, px: 46, fill: K.tealL });
  card(c, 4.36, t, 'Month-end balance: ₹0', 540, 760, { w: 700, px: 44, fill: K.coralL });
  medallion(c, 7.34, t, '?', 900, 900, 62, K.teal);
  flow(c, t, 4.4, 8.2, [400, 1200], [1150, 1080], 3, 120, 22);
  you(c, 260, 1440, .8, { blink: blink(t, .4), look: [.5, -.3], smile: t > 4.36 ? -1 : 1, brow: t > 4.36 ? -1 : 0,
    armF: raise(t, 2.6, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S2 the idea, Kiyosaki's three cash-flow patterns drawn as manual flow rows
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 8.3, t, "Kiyosaki's view:", ['3 CASH FLOWS'], { y: 290, px: 90 });
  // poor
  tag(c, 12.96, t, 'POOR', 540, 470, { align: 'center', px: 32 });
  card(c, 13.6, t, 'Salary', 300, 570, { w: 280, px: 38, fill: K.white });
  marrow(c, t, 14.4, [450, 570], [600, 570]);
  card(c, 14.72, t, 'Expenses', 780, 570, { w: 300, px: 38, fill: K.coralL });
  // middle class
  tag(c, 16.19, t, 'MIDDLE CLASS', 540, 690, { align: 'center', px: 32 });
  card(c, 16.6, t, 'Salary', 170, 790, { w: 240, px: 36, fill: K.white });
  marrow(c, t, 17.1, [295, 790], [370, 790]);
  card(c, 17.4, t, 'EMI · Cards', 535, 790, { w: 300, px: 36, fill: K.mustardL });
  marrow(c, t, 19.6, [690, 790], [765, 790]);
  card(c, 19.9, t, 'Expenses', 910, 790, { w: 260, px: 36, fill: K.coralL });
  // rich
  tag(c, 21.64, t, 'RICH', 540, 910, { align: 'center', px: 32 });
  card(c, 22.3, t, 'Assets', 300, 1010, { w: 280, px: 38, fill: K.tealL });
  marrow(c, t, 23.0, [450, 990], [600, 990]);
  card(c, 23.3, t, 'Income', 780, 1010, { w: 300, px: 38, fill: K.white });
  marrow(c, t, 25.2, [760, 1080], [330, 1080], { bend: -.25, fill: K.teal });
  if (t > 25.6) ptext(c, 'buys more assets', 540, 1185, { font: `600 32px ${SANS}`, fill: K.tealD, align: 'center', id: 'more' });
  poorDad(c, 110, 1440, .5, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 940, 1440, .5, { blink: blink(t, 1), look: [-.4, -.2], armF: raise(t, 22.3, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S3 example: the raise goes into a phone EMI and a car loan
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 28.25, t, 'Salary goes up...', ['SO DOES THE EMI'], { y: 290, px: 82, plate: K.white });
  if (t < 35.47) {
    tag(c, 29.93, t, 'New phone on EMI', 120, 520, { px: 36 });
    tag(c, 31.3, t, 'Bigger car on loan', 420, 620, { px: 36 });
    card(c, 32.94, t, 'Income UP, money OUT again', 540, 780, { w: 760, px: 42, fill: K.coralL });
  } else {
    tag(c, 35.47, t, "Kiyosaki's point", 540, 500, { align: 'center', px: 34 });
    card(c, 36.0, t, 'How much you earn', 540, 620, { w: 560, px: 42 });
    strike(c, 37.3, t, 290, 625, 790);
    marrow(c, t, 38.6, [540, 690], [540, 780], { bend: 0 });
    card(c, 39.22, t, 'Which way it FLOWS', 540, 860, { w: 620, px: 46, fill: K.tealL });
  }
  you(c, 160, 1440, .62, { blink: blink(t, .7), look: [.5, -.2], smile: t > 32.9 ? -1 : 1, brow: t > 32.9 ? -1 : 0 });
  if (t > 29.93) phone(c, 420, 1330, .7);
  if (t > 31.3) car(c, 800, 1440, .85);
  flow(c, t, 32.94, 35.4, [300, 1150], [1120, 1050], 3, 100, 22);
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 41.05, t, "That's his view.", ['THE OTHER SIDE'], { y: 300, px: 86, plate: K.mustardL });
  tag(c, 44.08, t, "Diagram simple, life isn't", 540, 500, { align: 'center', px: 34 });
  tag(c, 46.21, t, 'Assets carry risk too', 540, 600, { align: 'center', px: 34 });
  tag(c, 47.69, t, 'No guarantee', 540, 700, { align: 'center', px: 34 });
  card(c, 48.84, t, 'For most people, salary buys the first asset', 540, 830, { w: 820, px: 38, fill: K.tealL });
  poorDad(c, 270, 1440, .72, { blink: blink(t), look: [.4, -.2], mouth: 0, armF: raise(t, 44.1, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open',
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  you(c, 800, 1440, .66, { blink: blink(t, .5), look: [-.4, -.2], smile: 1 });
}
// S5 one thing to try today: sort last month's spending into three boxes
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 52.8, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 54.16, t, "Sort last month's spending", 540, 560, { w: 720, px: 44 });
  crate(c, 57.58, t, 200, 800, 'Expenses', K.coralL);
  crate(c, 58.34, t, 540, 800, 'EMIs', K.mustardL);
  crate(c, 59.1, t, 880, 800, 'Money that comes back', K.tealL);
  you(c, 540, 1440, .62, { blink: blink(t, .7), look: [0, -.4], smile: 1, armF: raise(t, 57.6, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' });
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 60.7, t, 'Earning is one thing,', ['WHERE IT FLOWS', 'IS ANOTHER'], { y: 280, px: 80 });
  poorDad(c, 270, 1440, .9, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 66.9, t, 'A · EMIs', 280, 640, { w: 420, px: 42, fill: K.mustardL });
  card(c, 67.4, t, 'B · Investments', 800, 640, { w: 420, px: 42, fill: K.tealL });
  tag(c, 68.0, t, 'Comment below', 540, 760, { align: 'center', px: 32 });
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
[[2.53], [4.36], [13.6], [14.72], [16.6], [17.4], [19.9], [22.3], [23.3], [32.94], [36.0], [39.22], [48.84], [54.16], [57.58], [58.34], [59.1], [66.9], [67.4]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[12.96], [16.19], [21.64], [29.93], [31.3], [35.47], [44.08], [46.21], [47.69], [68.0]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[7.34], [52.8]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: 4.5, type: 'coin' }, { t: 33.0, type: 'coin' }, { t: 8.3, type: 'idea' }, { t: 37.3, type: 'strike' }, { t: 68.6, type: 'end' });
const FILM = { ep: 5, dur: 70.2, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 60.63, money: true, draw };
