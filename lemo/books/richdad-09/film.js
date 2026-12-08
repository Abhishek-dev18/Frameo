// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 09/12 · "Work to learn, not just to earn" —
// first-job hook (two offers: more salary vs less salary but lots to learn — which one?); Kiyosaki's lesson 6 (title
// only): in his view pick a job for what you'll learn, not only what you'll earn, and learn a little about a lot (sales,
// communication, managing money, systems and people); his own story, by his account: left a well-paid ship job, joined
// the Marines for less pay and learned to lead, then skipped flying for airlines and joined Xerox to learn sales; his
// point to a writer: "best-selling", not "best-writing" (the one short attributed phrase); the other side (with bills or
// an EMI a lower salary is a real risk, in many fields deep specialists earn more, e.g. doctors; learn AND earn);
// action: write one skill you're learning now and one you should learn (sales, public speaking).
// Concept only, not financial advice. Our own story, shots and words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-09/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 7.81 23.82 38.42 50.92 59.05, end 65.71.
const SUBS = [
  { t0: 0.66, t1: 2.36, text: 'Two offers for your first job.' },
  { t0: 2.36, t1: 3.76, text: 'One pays more.' },
  { t0: 3.76, t1: 6.75, text: "The other pays less, but you'll learn a lot there." },
  { t0: 6.75, t1: 7.81, text: 'Which one will you pick?' },
  { t0: 7.81, t1: 11.19, text: "In Rich Dad Poor Dad, Robert Kiyosaki's sixth lesson is" },
  { t0: 11.19, t1: 12.21, text: '"Work to Learn."' },
  { t0: 12.21, t1: 15.53, text: "In his view, pick a job for what you'll learn, not just what you'll earn." },
  { t0: 15.53, t1: 17.54, text: 'And learn a little about a lot:' },
  { t0: 17.54, t1: 23.82, text: 'sales, communication, money, systems and managing people.' },
  { t0: 23.82, t1: 24.85, text: 'His own story, by his account:' },
  { t0: 24.85, t1: 29.43, text: 'he left a well-paid job on a ship and joined the Marines;' },
  { t0: 29.43, t1: 32.04, text: 'less pay, but he learned to lead people.' },
  { t0: 32.04, t1: 34.93, text: 'Then, instead of flying, he joined Xerox to learn sales.' },
  { t0: 34.93, t1: 38.42, text: 'His point: a book is best-selling, not best-writing.' },
  { t0: 38.42, t1: 39.96, text: "But this isn't easy for everyone." },
  { t0: 39.96, t1: 44.18, text: 'With household bills or an EMI, a lower salary is a risk.' },
  { t0: 44.18, t1: 48.1, text: 'And in many fields a deep specialist earns more, like a doctor.' },
  { t0: 48.1, t1: 50.92, text: 'The right path: learn AND earn.' },
  { t0: 50.92, t1: 52.14, text: 'Try this today.' },
  { t0: 52.14, t1: 54.77, text: "Write one skill you're learning right now," },
  { t0: 54.77, t1: 56.64, text: 'and one you should learn,' },
  { t0: 56.64, t1: 59.05, text: 'like sales or speaking in public.' },
  { t0: 59.05, t1: 60.92, text: 'A salary runs out every month;' },
  { t0: 60.92, t1: 62.2, text: 'a skill stays with you.' },
  { t0: 62.2, t1: 67.2, text: 'Comment: will you pick a job by the salary, or by the learning?' },
];
const SC = [0, 7.81, 23.82, 38.42, 50.92, 59.05, 67.2];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const holdBook = { armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } };
// a flat 1950s office door with a letter plate (S1)
function door(c, x, y, k, col, colD, label, seed) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.scale(k, k);
  plane(c, move(rect(-110, -330, 220, 330), 8, 9), 'rgba(43,36,32,.28)');
  shape(c, rect(-110, -330, 220, 330), { fill: col, line: 4, seed });
  shape(c, rect(-80, -300, 160, 120), { fill: K.white, line: 4, seed: seed + 1 });
  shape(c, ellipse(70, -150, 12, 12), { fill: K.mustard, line: 3, seed: seed + 2 });
  ptext(c, label, 0, -240, { font: '64px Slab', fill: colD, align: 'center' });
  c.restore();
}
// a stepped path of three blocks, each a skill he picked up (S3)
function steps(c, t) {
  const B = [[230, 1240, 'SHIP', K.white, 24.85], [540, 1140, 'MARINES', K.mustardL, 28.15], [850, 1040, 'XEROX', K.tealL, 32.04]];
  B.forEach(([x, y, s, col, t0], i) => {
    const u = back(seg(t, t0, t0 + .35)); if (u <= 0) return;
    c.save(); c.translate(x, y + 1440 - y); c.scale(1, u);
    const h = 1440 - y;
    plane(c, move(rect(-140, -h, 280, h), 8, 9), 'rgba(43,36,32,.28)');
    shape(c, rect(-140, -h, 280, h), { fill: col, line: 4, seed: 1101 + i });
    ptext(c, s, 0, -h + 56, { font: '40px Slab', fill: K.ink, align: 'center' });
    c.restore();
  });
}

// S1 hook: two job offers, which door?
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'First job:', ['SALARY OR', 'SKILLS?'], { y: 290, px: 88, plate: K.white });
  door(c, 300, 1180, back(seg(t, 2.36, 2.7)), K.coral, K.coralD, 'A', 1201);
  door(c, 780, 1180, back(seg(t, 3.76, 4.1)), K.teal, K.tealD, 'B', 1211);
  card(c, 2.36, t, 'More pay', 300, 640, { w: 340, px: 40, fill: K.coralL });
  card(c, 3.76, t, 'Less pay', 780, 600, { w: 340, px: 38, fill: K.white });
  tag(c, 5.12, t, 'learn a lot', 780, 700, { align: 'center', px: 32 });
  medallion(c, 6.75, t, '?', 540, 900, 60, K.teal);
  you(c, 540, 1440, .6, { blink: blink(t, .4), look: [Math.sin(t * 1.3) * .5, -.2], smile: 0, brow: t > 6.7 ? -1 : 0 });
}
// S2 lesson 6: work to learn; a little about a lot
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 7.85, t, 'Lesson 6:', ['WORK TO', 'LEARN'], { y: 270, px: 86 });
  card(c, 12.21, t, 'Pick a job for the learning', 540, 560, { w: 760, px: 40, fill: K.tealL });
  card(c, 14.27, t, 'not only the pay', 540, 670, { w: 460, px: 36, fill: K.coralL });
  tag(c, 15.53, t, 'A little about a lot:', 540, 780, { align: 'center', px: 32 });
  tag(c, 17.54, t, 'Sales', 300, 870, { align: 'center', px: 32 });
  tag(c, 18.6, t, 'Communication', 760, 870, { align: 'center', px: 32 });
  tag(c, 19.61, t, 'Money', 230, 960, { align: 'center', px: 32 });
  tag(c, 20.3, t, 'Systems', 540, 960, { align: 'center', px: 32 });
  tag(c, 21.12, t, 'People', 840, 960, { align: 'center', px: 32 });
  poorDad(c, 200, 1440, .55, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 880, 1440, .55, { blink: blink(t, 1), look: [-.4, -.2], armF: raise(t, 12.2, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S3 his story, by his account: ship job → Marines (lead) → Xerox (sales); best-selling, not best-writing
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 23.9, t, 'His story,', ['BY HIS ACCOUNT'], { y: 280, px: 80, plate: K.white });
  steps(c, t);
  tag(c, 24.85, t, 'good pay', 230, 1365, { align: 'center', px: 28 });
  tag(c, 29.43, t, 'learned to lead', 540, 1265, { align: 'center', px: 28 });
  tag(c, 33.11, t, 'learned sales', 850, 1165, { align: 'center', px: 28 });
  card(c, 34.93, t, 'Best-SELLING,', 540, 520, { w: 560, px: 46, fill: K.tealL });
  card(c, 35.9, t, 'not best-WRITING', 540, 630, { w: 560, px: 40, fill: K.white });
  tag(c, 36.6, t, '— his point', 540, 730, { align: 'center', px: 28 });
  const at = t < 25.2 ? [230, 1440] : t < 28.5 ? [230, 1240] : t < 32.4 ? [540, 1140] : [850, 1040];
  richDad(c, at[0], at[1], .42, { blink: blink(t, .3), look: [-.4, -.3], armF: raise(t, 34.9, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 38.5, t, "That's his view.", ['THE OTHER SIDE'], { y: 290, px: 86, plate: K.mustardL });
  tag(c, 39.96, t, 'Bills or an EMI? Low pay = real risk', 540, 500, { align: 'center', px: 30 });
  tag(c, 44.18, t, 'Deep specialists often earn more', 540, 600, { align: 'center', px: 30 });
  tag(c, 46.9, t, 'e.g. doctors', 540, 690, { align: 'center', px: 28 });
  card(c, 48.1, t, 'LEARN AND EARN', 540, 830, { w: 700, px: 50, fill: K.tealL });
  poorDad(c, 270, 1440, .72, Object.assign({ blink: blink(t), look: [.4, -.2], armF: raise(t, 39.9, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open' }, holdBook));
  you(c, 800, 1440, .66, { blink: blink(t, .5), look: [-.4, -.2], smile: t > 48.2 ? 1 : 0 });
}
// S5 one thing to try today
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 51.0, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 52.14, t, "Learning now: ______", 540, 540, { w: 680, px: 40 });
  card(c, 54.77, t, 'Should learn: ______', 540, 670, { w: 680, px: 40, fill: K.tealL });
  tag(c, 56.64, t, 'e.g. sales · public speaking', 540, 790, { align: 'center', px: 32 });
  you(c, 540, 1440, .6, Object.assign({ blink: blink(t, .7), look: [0, -.4], smile: 1, armF: raise(t, 52.2, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' }, holdBook));
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 59.1, t, 'Salary runs out,', ['SKILL STAYS'], { y: 290, px: 86 });
  poorDad(c, 270, 1440, .9, Object.assign({ blink: blink(t), look: [.4, -.2] }, holdBook));
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 62.2, t, 'A · By salary', 290, 560, { w: 420, px: 40, fill: K.mustardL });
  card(c, 63.4, t, 'B · By learning', 790, 560, { w: 420, px: 40, fill: K.tealL });
  tag(c, 64.3, t, 'Comment below', 540, 680, { align: 'center', px: 32 });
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
[[2.36], [3.76], [12.21], [14.27], [34.93], [35.9], [48.1], [52.14], [54.77], [62.2], [63.4]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[5.12], [15.53], [17.54], [18.6], [19.61], [20.3], [21.12], [24.85], [29.43], [33.11], [36.6], [39.96], [44.18], [46.9], [56.64], [64.3]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[6.75], [51.0]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: 8.0, type: 'idea' }, { t: 24.85, type: 'slide' }, { t: 28.15, type: 'slide' }, { t: 32.04, type: 'slide' }, { t: 65.8, type: 'end' });
const FILM = { ep: 9, dur: 67.2, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 59.05, money: true, draw };
