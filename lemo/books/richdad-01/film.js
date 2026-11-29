// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 01/12 · "Do papa, do soch" — two dads, two money mindsets.
// Our own story, shots and words; the book's text is never shown. Built on kit-richdad (index.html).
// Voice: content/books/richdad-01/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 9.11 22.68 33.19 48.22 55.54, end 60.76.
const SUBS = [
  { t0: 0.66, t1: 2.5, text: 'Imagine you had two dads.' },
  { t0: 2.5, t1: 5.36, text: 'One says: study hard, get a safe job.' },
  { t0: 5.36, t1: 8.06, text: 'The other: make money work for you.' },
  { t0: 8.06, t1: 9.11, text: 'Whose advice would you follow?' },
  { t0: 9.11, t1: 12.53, text: "That's Robert Kiyosaki's book, Rich Dad Poor Dad." },
  { t0: 12.53, t1: 15.32, text: 'Poor Dad: his own father, highly educated,' },
  { t0: 15.32, t1: 17.66, text: 'a senior officer in the education department.' },
  { t0: 17.66, t1: 20.35, text: "Rich Dad: his best friend's father." },
  { t0: 20.35, t1: 22.68, text: 'Less schooling, but he built his own businesses.' },
  { t0: 22.68, t1: 24.12, text: 'It happens in our homes too.' },
  { t0: 24.12, t1: 27.46, text: "One uncle says: a government job, a pension, that's it." },
  { t0: 27.46, t1: 30.3, text: 'Another says: build something of your own, alongside the salary.' },
  { t0: 30.3, t1: 33.19, text: 'Both mean well. They just think differently.' },
  { t0: 33.19, t1: 38.35, text: "Kiyosaki's view: saying 'I can't afford it' shuts the mind." },
  { t0: 38.35, t1: 41.42, text: "Asking 'How can I afford it?' gets it working." },
  { t0: 41.42, t1: 42.86, text: 'But hear the other side too.' },
  { t0: 42.86, t1: 46.0, text: 'Critics say Rich Dad may be just a story,' },
  { t0: 46.0, t1: 48.22, text: 'and education still has real value.' },
  { t0: 48.22, t1: 49.35, text: 'Try this today.' },
  { t0: 49.35, t1: 50.47, text: "When you think 'this isn't for me'," },
  { t0: 50.47, t1: 53.76, text: 'turn it into a question: how could this work?' },
  { t0: 53.76, t1: 55.54, text: 'And keep the best of both dads.' },
  { t0: 55.54, t1: 58.45, text: 'Two dads, two mindsets. The choice is yours.' },
  { t0: 58.45, t1: 63.0, text: 'Comment: a safe job or your own work?' },
];
const SC = [0, 9.11, 22.68, 33.19, 48.22, 55.54, 63.0];   // scene starts (= voice parts) and film end
const talk = (t, spans) => { for (const [a, b] of spans) if (t > a && t < b) return .25 + .75 * hash(Math.floor(t * 12), 3); return 0; };
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 }, REST_B = { a1: 1.72, a2: 1.64 };

// S1 hook: two dads on two colour blocks, two pieces of advice
function s1(c, t) {
  split(c, K.blue, K.olive, ss(seg(t, 0, .6)));
  titleBlock(c, .3, t, 'Two dads,', ['TWO KINDS OF ADVICE'], { y: 300, px: 74 });
  poorDad(c, 270, 1440, 1.1, { armF: raise(t, 2.5, { a1: -1.2, a2: -1.5 }, REST_F), handF: 'point', mouth: talk(t, [[2.5, 4.6]]), blink: blink(t), look: [.3, -.3], brow: t > 2.5 ? 1 : 0,
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 10, y - 20, 1.1) } });
  richDad(c, 810, 1440, 1.1, { armF: raise(t, 5.36, { a1: -.7, a2: -1.1 }, REST_F), handF: 'open', mouth: talk(t, [[5.36, 7.4]]), blink: blink(t, 1.3), look: [-.3, -.3],
    prop: t > 5.2 ? { hand: 'F', draw: (c, x, y) => coin(c, x + 10, y - 70 - Math.sin(twos(t) * 5) * 8, 40, 0) } : null });
  card(c, 2.5, t, 'Study hard. Get a safe job.', 280, 560, { w: 440 });
  card(c, 5.36, t, 'Make money work for you.', 800, 560, { w: 440 });
  medallion(c, 8.06, t, '?', 540, 1000, 80, K.teal);
}
// S2 the book and who the two dads were (facts from public sources; no book text)
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 9.3, t, 'The book:', ['RICH DAD POOR DAD'], { y: 300, px: 80 });
  tag(c, 10.4, t, 'Robert Kiyosaki · 1997', 540, 470, { align: 'center', px: 32 });
  const col = (x, label, t0, items, colr) => {
    const u = seg(t, t0, t0 + .3); if (u <= 0) return;
    text(c, label, x, 590, { font: `52px ${SLAB}`, fill: K.ink, plate: colr, align: 'center' }); noteText(label, label, x - 160, 550, x + 160, 600);
    items.forEach(([s, ti], i) => tag(c, ti, t, s, x, 670 + i * 84, { align: 'center', px: 30 }));
  };
  col(270, 'POOR DAD', 12.53, [['His own father', 13.0], ['Highly educated', 14.9], ['Education official', 15.9]], K.mustardL);
  col(810, 'RICH DAD', 17.66, [["Best friend's father", 18.2], ['Less schooling', 20.4], ['Built businesses', 21.4]], K.coralL);
  if (t > 12.3) poorDad(c, 270, 1440, .78, { blink: blink(t), look: [.3, 0], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 16, .9) },
    armF: raise(t, 15.4, { a1: -.9, a2: -1.6 }, REST_F), handF: 'point' });
  if (t > 17.4) richDad(c, 810, 1440, .78, { blink: blink(t, 1), look: [-.3, 0], armF: raise(t, 21.4, { a1: -.5, a2: -.9 }, REST_F), handF: 'open',
    prop: t > 21.3 ? { hand: 'F', draw: (c, x, y) => coin(c, x + 8, y - 56, 32) } : null });
}
// S3 the desi version: two uncles at the chai table
function s3(c, t) {
  room(c, K.pink, '#D98F82', 1460);
  titleBlock(c, 22.9, t, 'At home too,', ['SAME LOVE, TWO VIEWS'], { y: 300, px: 72, plate: K.white });
  person(c, { x: 250, y: 1460, s: .95, coat: K.blue, coatD: K.blueD, tie: K.coral, pants: '#4A3F38', seed: 110, mouth: talk(t, [[24.12, 27.2]]), blink: blink(t, .5), look: [.4, -.2],
    armF: t < 30.3 ? raise(t, 24.12, { a1: -.6, a2: -1.3 }, REST_F) : REST_F, handF: 'point' });
  person(c, { x: 830, y: 1460, s: .95, coat: K.olive, coatD: '#A7AE5B', bow: K.teal, bald: true, pants: '#3B4766', seed: 140, mouth: talk(t, [[27.46, 30.1]]), blink: blink(t, 2), look: [-.4, -.2],
    armF: t < 30.3 ? raise(t, 27.46, { a1: -.9, a2: -.6 }, REST_F) : REST_F, handF: 'open' });
  // kidney table with two chai cups
  shape(c, kidney(540, 1380, 230), { fill: K.mustard, line: 4.5, seed: 160, shade: [{ pts: kidney(560, 1410, 220), color: K.mustardD, alpha: .45 }] });
  [430, 640].forEach((x, i) => { shape(c, rrect(x - 26, 1290, 52, 58, 10), { fill: K.white, line: 3.5, seed: 170 + i }); ink(c, spline([[x - 8, 1270], [x, 1250], [x - 6, 1228], [x + 4, 1210]], false, 6), 3, { seed: 180 + i, alpha: .6 }); });
  if (t < 30.3) { card(c, 24.12, t, 'Sarkari naukri. Pension. Bas.', 290, 580, { w: 460 }); card(c, 27.46, t, 'Build something of your own too.', 790, 580, { w: 460 }); }
  if (t > 30.3) { const u = back(seg(t, 30.3, 30.6)); [250, 830].forEach((x, i) => { c.save(); c.translate(x, 730); c.scale(u, u); shape(c, spline([[0, 40], [-46, 0], [-36, -34], [0, -20], [36, -34], [46, 0]], true, 8), { fill: K.coral, line: 4, seed: 190 + i }); c.restore(); }); }
  tag(c, 30.5, t, 'Both mean well · different mindsets', 540, 580, { align: 'center', px: 32 });
}
// S4 Kiyosaki's view (stated as his) and the other side
function s4(c, t) {
  if (t < 41.42 + .45) {
    room(c, K.blue, K.blueD);
    titleBlock(c, 33.4, t, "Kiyosaki's view:", ['ASK, DON\'T SHUT'], { y: 300, px: 82, plate: K.white });
    const lit = t > 38.35;
    if (lit) rays(c, 540, 900, 30, 700, K.white, { rot: twos(t) * .1, alpha: .35 });
    card(c, 34.0, t, '"I can\'t afford it."', 540, 600, { w: 560, px: 46 });
    strike(c, 37.9, t, 330, 606, 750);
    card(c, 38.35, t, '"How can I afford it?"', 540, 820, { w: 600, px: 50, fill: K.tealL });
    if (lit) for (let i = 0; i < 4; i++) sparkle(c, 540 + Math.cos(i * 1.7 + 1) * 340, 820 + Math.sin(i * 2.3) * 120, 22, { fill: K.white, rot: twos(t) * 2 + i });
    person(c, { x: 540, y: 1440, s: .82, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210, blink: blink(t, .7), look: [0, -1], brow: lit ? 1 : -.5, smile: lit ? 1 : -1,
      armF: raise(t, 38.35, { a1: -1.3, a2: -1.6 }, REST_F), handF: lit ? 'point' : 'open', armB: { a1: 1.8, a2: 1.6 } });
  }
  if (t > 41.42) {   // colour-block wipe from the right: the other side
    const u = eio(seg(t, 41.42, 41.87)); c.save(); c.beginPath(); c.rect(W * (1 - u), 0, W, H); c.clip();
    room(c, K.oat, K.paperD);
    titleBlock(c, 41.5, t, 'But hear', ['THE OTHER SIDE'], { y: 300, px: 86, plate: K.mustardL });
    tag(c, 42.86, t, 'Critics doubt Rich Dad was real', 540, 560, { align: 'center', px: 32 });
    tag(c, 46.0, t, 'Education still has real value', 540, 660, { align: 'center', px: 32 });
    poorDad(c, 540, 1440, .95, { blink: blink(t), look: [0, -.2], mouth: 0, armF: raise(t, 46.0, { a1: -.4, a2: -.9 }, REST_F), handF: 'open',
      prop: { hand: 'F', draw: (c, x, y) => t > 45.9 ? book(c, x + 10, y - 60, 1.3, K.teal) : null }, armB: { a1: 1.9, a2: .4 }, handB: 'grip' });
    c.restore();
  }
}
// S5 one thing to try today
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 48.3, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 49.35, t, '"This isn\'t for me."', 540, 580, { w: 560, px: 46 });
  strike(c, 50.3, t, 330, 586, 750);
  if (t > 50.47) arrow(c, [540, 650], [540, 760], { u: eo(seg(t, 50.47, 50.9)), bend: .15, fill: K.teal, bob: (t * 2) % 1 });
  card(c, 50.9, t, 'How could this work?', 540, 850, { w: 560, px: 48, fill: K.tealL });
  if (t > 53.6) {
    poorDad(c, 300, 1440, .6, { blink: blink(t), look: [.4, 0], armF: { a1: .1, a2: -.3 }, handF: 'open', prop: { hand: 'F', draw: (c, x, y) => book(c, x + 6, y - 50, .9) } });
    richDad(c, 780, 1440, .6, { blink: blink(t, 1), look: [-.4, 0], armF: { a1: .1, a2: -.3 }, handF: 'open', prop: { hand: 'F', draw: (c, x, y) => coin(c, x + 6, y - 48, 30) } });
    text(c, '+', 540, 1260, { font: `120px ${SLAB}`, fill: K.ink, plate: K.white, align: 'center', alpha: seg(t, 53.8, 54.1) });
  }
  tag(c, 53.76, t, 'Keep the best of both', 540, 960, { align: 'center', px: 34 });
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 55.6, t, 'Your choice.', ['TWO DADS,', 'TWO MINDSETS'], { y: 290, px: 84 });
  poorDad(c, 270, 1440, .95, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .95, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 58.45, t, 'A · Safe job', 280, 640, { w: 400, px: 44 });
  card(c, 58.85, t, 'B · Own work', 800, 640, { w: 400, px: 44 });
  tag(c, 59.6, t, 'Comment below', 540, 790, { align: 'center', px: 32 });
}
const SCENES = [s1, s2, s3, s4, s5, s6];
function draw(c, t) {
  let i = 0; while (i < 5 && t >= SC[i + 1]) i++;
  const w = seg(t, SC[i], SC[i] + .45);
  if (i > 0 && w < 1) {             // bottom-up colour-block wipe between scenes
    SCENES[i - 1](c, Math.min(t, SC[i] - .01));
    c.save(); c.beginPath(); c.rect(0, H * (1 - eio(w)), W, H); c.clip(); SCENES[i](c, t); c.restore();
  } else SCENES[i](c, t);
}
const EV = [];
SC.slice(0, 6).forEach((t, i) => { EV.push({ t, type: 'wipe', d: .45 }); EV.push({ t: t + .05, type: 'chord', k: i }); });
[[2.5], [5.36], [12.53], [17.66], [24.12], [27.46], [34.0], [49.35], [50.9], [58.45], [58.85]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[13.0], [14.9], [15.9], [18.2], [20.4], [21.4], [10.4], [42.86], [46.0], [53.76], [59.6]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[8.06], [48.3]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
[[37.9], [50.3]].forEach(([t]) => EV.push({ t, type: 'strike' }));
EV.push({ t: 30.5, type: 'heart' }, { t: 38.35, type: 'idea' }, { t: 5.36, type: 'coin' }, { t: 21.4, type: 'coin' }, { t: 50.47, type: 'slide' }, { t: 60.9, type: 'end' });
const FILM = { ep: 1, dur: 63.0, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 55.54, money: true, draw };
