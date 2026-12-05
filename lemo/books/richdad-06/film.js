// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 06/12 · "Mind your own business: profession vs business" —
// ten-years-at-the-office hook (the company and the boss grew, what did you build?); Kiyosaki's lesson: your profession
// (salary) and your business (your asset column, things that earn without you) are different; his advice: keep the job,
// buy assets first, luxuries last (want a new phone? first build something that pays its EMI); the other side (a job
// isn't weak, salary and skill are the base of saving, a side business takes risk and time); action: one page, two
// columns, my job / my business, write one thing to start this year.
// Our own story, shots and words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-06/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 6.84 20.95 31.08 41.23 50.3, end 58.88.
const SUBS = [
  { t0: 0.66, t1: 2.54, text: 'Ten years of hard work at the office.' },
  { t0: 2.54, t1: 3.97, text: "The company's profit grew," },
  { t0: 3.97, t1: 5.42, text: "the boss's business grew." },
  { t0: 5.42, t1: 6.84, text: 'But what did YOU build?' },
  { t0: 6.84, t1: 10.04, text: 'In Rich Dad Poor Dad, Robert Kiyosaki says:' },
  { t0: 10.04, t1: 11.71, text: 'mind your own business.' },
  { t0: 11.71, t1: 15.09, text: 'Meaning: your profession and your business are different.' },
  { t0: 15.09, t1: 16.72, text: 'Salary comes from your profession.' },
  { t0: 16.72, t1: 18.69, text: 'Your business is your asset column:' },
  { t0: 18.69, t1: 20.95, text: 'things that earn even without you.' },
  { t0: 20.95, t1: 22.06, text: 'His advice:' },
  { t0: 22.06, t1: 23.3, text: "don't quit your job," },
  { t0: 23.3, t1: 25.41, text: 'but from savings, build assets first.' },
  { t0: 25.41, t1: 26.63, text: 'Luxury comes last.' },
  { t0: 26.63, t1: 27.82, text: 'Want a new phone?' },
  { t0: 27.82, t1: 31.08, text: 'First build something that pays its EMI for you.' },
  { t0: 31.08, t1: 32.92, text: "But this is Kiyosaki's view." },
  { t0: 32.92, t1: 34.21, text: 'Hear the other side too.' },
  { t0: 34.21, t1: 35.99, text: "A job isn't a weak thing:" },
  { t0: 35.99, t1: 38.42, text: 'salary and skill are the base of saving.' },
  { t0: 38.42, t1: 41.23, text: 'A side business carries risk, and takes time.' },
  { t0: 41.23, t1: 42.83, text: 'Try this today.' },
  { t0: 42.83, t1: 45.62, text: 'On one page, two columns: my job, my business.' },
  { t0: 45.62, t1: 48.65, text: "Under 'my business', write one thing" },
  { t0: 48.65, t1: 50.3, text: 'you could start this year.' },
  { t0: 50.3, t1: 51.84, text: 'A profession gives you money;' },
  { t0: 51.84, t1: 53.45, text: 'a business grows it.' },
  { t0: 53.45, t1: 54.41, text: 'Comment and tell me:' },
  { t0: 54.41, t1: 56.11, text: 'what will your first asset be?' },
  { t0: 56.11, t1: 57.59, text: 'Side income from a skill,' },
  { t0: 57.59, t1: 60.7, text: 'or investing your savings?' },
];
const SC = [0, 6.84, 20.95, 31.08, 41.23, 50.3, 60.7];   // scene starts (= voice parts) and film end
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
function phone(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, rrect(-55, -110, 110, 200, 18), { fill: K.ink, line: 4, seed: 901 });
  shape(c, rrect(-42, -92, 84, 150, 8), { fill: K.tealL, line: 0, seed: 902 });
  c.restore();
}
// a tall office block with lit windows (the company that grows)
function office(c, x, y, k = 1, grow = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  const h = 380 + 100 * grow;
  plane(c, move(rect(-120, -h, 240, h), 9, 10), 'rgba(43,36,32,.28)');
  shape(c, rect(-120, -h, 240, h), { fill: K.mustardL, line: 4.5, seed: 931, shade: [{ pts: rect(40, -h, 80, h), color: K.mustard, alpha: .55 }] });
  for (let r = 0; r < Math.floor(h / 90) - 1; r++) for (let q = 0; q < 3; q++)
    shape(c, rect(-95 + q * 70, -h + 40 + r * 90, 44, 50), { fill: K.blue, line: 3, seed: 940 + r * 3 + q });
  c.restore();
}
// a column box with a header label (S5 page)
function column(c, t0, t, x, y, w, h, label, col) {
  const u = seg(t, t0, t0 + .3); if (u <= 0) return;
  c.save(); const sc = back(u); c.translate(x, y); c.scale(sc, sc); c.translate(-x, -y);
  plane(c, move(rect(x - w / 2, y, w, h), 8, 9), 'rgba(43,36,32,.28)');
  shape(c, rect(x - w / 2, y, w, h), { fill: K.white, line: 4.5, seed: 961 + Math.round(x) });
  shape(c, rect(x - w / 2, y, w, 80), { fill: col, line: 4.5, seed: 971 + Math.round(x) });
  ptext(c, label, x, y + 54, { font: `600 38px ${SANS}`, fill: K.ink, align: 'center', id: 'col' + label });
  c.restore();
}

// S1 hook: the company grows, the boss grows; what did you build?
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, '10 years at the office', ['WHAT DID', 'YOU BUILD?'], { y: 290, px: 84, plate: K.white });
  card(c, 2.54, t, "Company's profit: UP", 540, 600, { w: 600, px: 42, fill: K.mustardL });
  card(c, 3.97, t, "Boss's business: UP", 540, 740, { w: 600, px: 42, fill: K.coralL });
  medallion(c, 5.42, t, '?', 880, 860, 62, K.teal);
  office(c, 820, 1440, .9, ss(seg(t, 2.5, 5.4)));
  flow(c, t, 1.2, 6.8, [330, 1200], [760, 1060], 3, 110, 20);
  you(c, 260, 1440, .8, { blink: blink(t, .4), look: [.5, -.3], smile: t > 5.42 ? -1 : 1, brow: t > 5.42 ? -1 : 0 });
}
// S2 the idea: profession vs business (the asset column)
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 6.9, t, "Kiyosaki's lesson:", ['MIND YOUR', 'OWN BUSINESS'], { y: 280, px: 80 });
  tag(c, 12.39, t, 'PROFESSION', 290, 560, { align: 'center', px: 32 });
  tag(c, 13.2, t, 'BUSINESS', 790, 560, { align: 'center', px: 32 });
  card(c, 15.09, t, 'Salary', 290, 680, { w: 340, px: 40, fill: K.white });
  card(c, 16.72, t, 'Asset column', 790, 680, { w: 380, px: 40, fill: K.tealL });
  card(c, 18.69, t, 'Earns even without you', 790, 830, { w: 420, px: 34, fill: K.white });
  marrow(c, t, 18.5, [790, 730], [790, 785], { bend: 0 });
  poorDad(c, 200, 1440, .55, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 880, 1440, .55, { blink: blink(t, 1), look: [-.4, -.2], armF: raise(t, 16.72, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
  flow(c, t, 18.69, 20.9, [700, 1000], [880, 1150], 2, 60, 18);
}
// S3 his advice: keep the job, assets first, luxury last; the phone example
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 21.0, t, 'His advice:', ['ASSETS FIRST'], { y: 290, px: 86, plate: K.white });
  if (t < 26.63) {
    tag(c, 22.06, t, 'Keep your job', 540, 500, { align: 'center', px: 36 });
    tag(c, 23.3, t, 'Savings → assets first', 540, 600, { align: 'center', px: 36 });
    tag(c, 25.41, t, 'Luxury last', 540, 700, { align: 'center', px: 36 });
  } else {
    card(c, 26.63, t, 'Want a new phone?', 540, 540, { w: 600, px: 44, fill: K.white });
    marrow(c, t, 27.5, [540, 610], [540, 700], { bend: 0 });
    card(c, 27.82, t, 'First build something that pays its EMI', 540, 800, { w: 820, px: 40, fill: K.tealL });
  }
  you(c, 200, 1440, .66, { blink: blink(t, .7), look: [.5, -.2], smile: 1, armF: raise(t, 26.7, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
  if (t > 26.63) phone(c, 760, 1300, .8 * back(seg(t, 26.63, 26.95)));
  flow(c, t, 28.4, 31.0, [520, 1250], [730, 1180], 3, 80, 18);
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 31.13, t, "That's his view.", ['THE OTHER SIDE'], { y: 300, px: 86, plate: K.mustardL });
  tag(c, 34.21, t, "A job isn't weak", 540, 500, { align: 'center', px: 34 });
  card(c, 35.99, t, 'Salary + skill = the base of saving', 540, 630, { w: 800, px: 38, fill: K.tealL });
  tag(c, 38.42, t, 'Side business: risk', 540, 770, { align: 'center', px: 34 });
  tag(c, 39.6, t, '...and it takes time', 540, 870, { align: 'center', px: 34 });
  poorDad(c, 270, 1440, .72, { blink: blink(t), look: [.4, -.2], armF: raise(t, 34.2, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open',
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  you(c, 800, 1440, .66, { blink: blink(t, .5), look: [-.4, -.2], smile: 1 });
}
// S5 one thing to try today: one page, two columns
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 41.3, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 42.83, t, 'One page, two columns', 540, 540, { w: 640, px: 44 });
  column(c, 43.6, t, 300, 640, 380, 380, 'My job', K.mustardL);
  column(c, 44.51, t, 780, 640, 380, 380, 'My business', K.tealL);
  if (t > 45.62) ptext(c, 'Salary', 300, 790, { font: `500 36px ${SANS}`, fill: K.ink, align: 'center', alpha: eo(seg(t, 45.62, 46)), id: 'sal' });
  if (t > 46.64) { ptext(c, '1 thing to start', 780, 780, { font: `600 34px ${SANS}`, fill: K.tealD, align: 'center', alpha: eo(seg(t, 46.64, 47)), id: 'one' });
    ptext(c, 'this year', 780, 830, { font: `600 34px ${SANS}`, fill: K.tealD, align: 'center', alpha: eo(seg(t, 48.65, 49)), id: 'yr' }); }
  if (t > 47.2) sparkle(c, 935, 700, 18 + 4 * Math.sin(t * 6), { fill: K.teal });
  you(c, 540, 1440, .6, { blink: blink(t, .7), look: [0, -.4], smile: 1, armF: raise(t, 46.6, { a1: -.3, a2: -.6 }, REST_F), handF: 'open' });
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 50.35, t, 'Profession pays you,', ['BUSINESS', 'GROWS IT'], { y: 280, px: 84 });
  poorDad(c, 270, 1440, .9, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 56.11, t, 'A · Skill side income', 290, 640, { w: 470, px: 36, fill: K.mustardL });
  card(c, 57.59, t, 'B · Invest savings', 800, 640, { w: 440, px: 36, fill: K.tealL });
  tag(c, 58.2, t, 'Comment below', 540, 760, { align: 'center', px: 32 });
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
[[2.54], [3.97], [15.09], [16.72], [18.69], [26.63], [27.82], [35.99], [42.83], [43.6], [44.51], [56.11], [57.59]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[12.39], [13.2], [22.06], [23.3], [25.41], [34.21], [38.42], [39.6], [58.2]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[5.42], [41.3]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: 1.3, type: 'coin' }, { t: 28.5, type: 'coin' }, { t: 6.9, type: 'idea' }, { t: 59.0, type: 'end' });
const FILM = { ep: 6, dur: 60.7, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 50.3, money: true, draw };
