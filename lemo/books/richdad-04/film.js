// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 04/12 · "Is your home an asset?" — Kiyosaki's controversial view
// (the home you live in takes money out every month, so by his cash-flow definition it is not an asset), a flat-on-EMI
// example with the RBI Household Finance Committee figure (~77% of Indian household wealth in real estate, 2017), then
// the other side (rent is a cost too, equity builds, low living cost after the loan, security). Our own story, shots and
// words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-04/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 12.37 26.15 41.25 55.59 61.74, end 67.69.
const SUBS = [
  { t0: 0.66, t1: 2.87, text: 'Every elder at home gives one advice:' },
  { t0: 2.87, t1: 6.01, text: "Son, buy your own house. It's your biggest asset." },
  { t0: 6.01, t1: 9.5, text: 'But Rich Dad Poor Dad says the house you live in' },
  { t0: 9.5, t1: 10.7, text: 'is not an asset.' },
  { t0: 10.7, t1: 12.37, text: "So what's the truth?" },
  { t0: 12.37, t1: 14.75, text: "Remember Robert Kiyosaki's definition?" },
  { t0: 14.75, t1: 17.69, text: 'An asset puts money in your pocket; a liability takes it out.' },
  { t0: 17.69, t1: 21.27, text: 'In his view, the home you live in yourself' },
  { t0: 21.27, t1: 23.25, text: 'takes money out every month:' },
  { t0: 23.25, t1: 26.15, text: 'EMI, maintenance, property tax.' },
  { t0: 26.15, t1: 28.79, text: 'Picture a flat on a 20-year loan.' },
  { t0: 28.79, t1: 31.95, text: 'EMI goes out every month. Not one rupee of rent comes in.' },
  { t0: 31.95, t1: 33.76, text: 'And an RBI report says' },
  { t0: 33.76, t1: 38.19, text: 'about 77% of Indian household wealth is in land and houses.' },
  { t0: 38.19, t1: 41.25, text: "Kiyosaki's point: don't bet everything on one house." },
  { t0: 41.25, t1: 42.62, text: 'But hear the other side too.' },
  { t0: 42.62, t1: 45.07, text: 'You have to live somewhere. Rent is a cost too.' },
  { t0: 45.07, t1: 48.11, text: 'With EMIs, the house slowly becomes yours,' },
  { t0: 48.11, t1: 51.45, text: 'and once the loan ends, living costs drop a lot.' },
  { t0: 51.45, t1: 52.86, text: 'A home also gives security.' },
  { t0: 52.86, t1: 55.59, text: "So a house isn't bad. Just don't make it your only investment." },
  { t0: 55.59, t1: 56.66, text: 'Try this today.' },
  { t0: 56.66, t1: 57.73, text: 'Write two lines:' },
  { t0: 57.73, t1: 59.66, text: 'what your home costs you each month,' },
  { t0: 59.66, t1: 61.74, text: 'and what renting would cost.' },
  { t0: 61.74, t1: 63.76, text: 'A home is a dream, and also a sum.' },
  { t0: 63.76, t1: 65.85, text: 'Comment: what would you choose?' },
  { t0: 65.85, t1: 69.6, text: 'Your own house, or rent + invest?' },
];
const SC = [0, 12.37, 26.15, 41.25, 55.59, 61.74, 69.6];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const elder = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: '#8E9440', coatD: '#6E7330', tie: K.coral, pants: '#4A3F38', seed: 250 }, o));
// a 1950s toon house: white walls, coral roof, mustard door, blue window, chimney; sits on ground line y
function house(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, rect(110, -470, 50, 110), { fill: K.coralD, line: 4, seed: 871 });
  shape(c, rect(-190, -300, 380, 300), { fill: K.white, line: 4.5, seed: 872, shade: [{ pts: rect(110, -300, 80, 300), color: K.paperD, alpha: .8 }] });
  shape(c, [[-230, -290], [0, -480], [230, -290]], { fill: K.coral, line: 4.5, seed: 873, shade: [{ pts: [[0, -480], [230, -290], [60, -290]], color: K.coralD, alpha: .5 }] });
  shape(c, rect(-40, -170, 90, 170), { fill: K.mustard, line: 4, seed: 874 });
  shape(c, ellipse(30, -85, 7, 7, 10), { fill: K.ink, line: 0, seed: 875 });
  shape(c, rect(-160, -230, 90, 80), { fill: K.blue, line: 4, seed: 876 });
  shape(c, rect(85, -230, 80, 80), { fill: K.blue, line: 4, seed: 877 });
  ink(c, [[-115, -230], [-115, -150]], 3, { seed: 878 });
  c.restore();
}
// an apartment block: oat slab with a grid of blue windows; sits on ground line y
function flat(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, rect(-140, -560, 280, 560), { fill: K.white, line: 4.5, seed: 881, shade: [{ pts: rect(70, -560, 70, 560), color: K.paperD, alpha: .85 }] });
  shape(c, rect(-160, -585, 320, 30), { fill: K.blueD, line: 4, seed: 882 });
  for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++)
    shape(c, rect(-100 + q * 120, -520 + r * 115, 80, 70), { fill: r === 2 && q === 0 ? K.mustardL : K.blue, line: 3.5, seed: 883 + r * 2 + q });
  shape(c, rect(-35, -90, 70, 90), { fill: K.mustard, line: 4, seed: 895 });
  c.restore();
}
function flow(c, t, t0, t1, a, b, n = 3, lift = 140) {
  if (t < t0 || t > t1) return;
  for (let i = 0; i < n; i++) { const u = ((t - t0) * .9 + i / n) % 1; coin(c, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * lift, 22); }
}

// S1 hook: the family elder's advice — "your biggest asset!" — and the book's opposite claim
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'Every elder says:', ['BUY A HOUSE!'], { y: 300, px: 90, plate: K.white });
  house(c, 770, 1440, .85);
  elder(c, 230, 1440, .82, { blink: blink(t, .4), look: [.5, -.3], smile: 1,
    armF: raise(t, 2.9, { a1: -.4, a2: -.8 }, REST_F), handF: 'open' });
  card(c, 2.87, t, '"Your biggest asset!"', 540, 560, { w: 580, px: 46 });
  tag(c, 6.01, t, 'Rich Dad Poor Dad says:', 540, 700, { align: 'center', px: 34 });
  card(c, 9.5, t, 'The home you live in: NOT an asset', 540, 840, { w: 800, px: 42, fill: K.coralL });
  medallion(c, 10.7, t, '?', 905, 975, 62, K.teal);
}
// S2 the idea, labelled as Kiyosaki's view: by the cash-flow definition, the home you live in takes money out
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 12.45, t, "Kiyosaki's view:", ['CASH FLOW'], { y: 300, px: 92 });
  card(c, 14.75, t, 'ASSET: money INTO your pocket', 540, 540, { w: 800, px: 42, fill: K.tealL });
  card(c, 16.0, t, 'LIABILITY: money OUT of it', 540, 690, { w: 800, px: 42, fill: K.coralL });
  tag(c, 23.25, t, 'EMI', 110, 850, { px: 34 });
  tag(c, 23.85, t, 'Maintenance', 300, 850, { px: 34 });
  tag(c, 24.6, t, 'Property tax', 640, 850, { px: 34 });
  house(c, 300, 1440, .62);
  flow(c, t, 21.27, 25.9, [420, 1200], [700, 1020], 3, 120);
  richDad(c, 820, 1440, .66, { blink: blink(t, 1), look: [-.5, -.2], mouth: 0, armF: raise(t, 17.7, { a1: -.5, a2: -.9 }, REST_F), handF: 'open' });
}
// S3 example: a flat on a 20-year EMI (money out, no rent in), then the RBI household-wealth figure
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 26.2, t, 'Picture this:', ['20-YEAR LOAN'], { y: 290, px: 88, plate: K.white });
  flat(c, 850, 1440, .75);
  you(c, 170, 1440, .62, { blink: blink(t, .7), look: [.5, -.2], smile: t > 28.8 ? -1 : 1, brow: t > 28.8 ? -1 : 0 });
  if (t < 31.95) {
    flow(c, t, 28.79, 31.9, [300, 1130], [760, 1080], 3, 120);
    card(c, 28.79, t, 'EMI OUT: every month', 540, 560, { w: 620, px: 44, fill: K.coralL });
    card(c, 30.32, t, 'Rent IN: ₹0', 540, 720, { w: 440, px: 44, fill: K.tealL });
  } else {
    tag(c, 31.95, t, 'RBI household finance report, 2017', 540, 450, { align: 'center', px: 30 });
    medallion(c, 33.76, t, '~77%', 540, 640, 100, K.ink);
    card(c, 34.3, t, 'of Indian household wealth: land & houses', 540, 830, { w: 860, px: 40 });
    card(c, 38.19, t, "Kiyosaki: don't bet it all on one house", 580, 950, { w: 620, px: 38, fill: K.mustardL });
  }
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 41.3, t, 'But hear', ['THE OTHER SIDE'], { y: 300, px: 86, plate: K.mustardL });
  tag(c, 42.62, t, 'Rent is a cost too', 540, 480, { align: 'center', px: 34 });
  tag(c, 45.07, t, 'EMIs slowly make it yours', 540, 570, { align: 'center', px: 34 });
  tag(c, 48.11, t, 'Loan over → low living cost', 540, 660, { align: 'center', px: 34 });
  tag(c, 51.45, t, 'Security for the family', 540, 750, { align: 'center', px: 34 });
  card(c, 52.86, t, 'Own it, just not as your ONLY investment', 540, 860, { w: 820, px: 38, fill: K.tealL });
  house(c, 790, 1440, .7);
  poorDad(c, 260, 1440, .7, { blink: blink(t), look: [.4, -.2], mouth: 0, armF: raise(t, 45.1, { a1: -.5, a2: -1.0 }, REST_F), handF: 'open',
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
}
// S5 one thing to try today: two lines, own vs rent
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 55.65, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 56.66, t, 'Write two lines', 540, 560, { w: 520, px: 46 });
  const u = seg(t, 57.0, 57.4);
  if (u > 0) {
    c.save(); const sc = back(u); c.translate(640, 830); c.scale(sc, sc); c.translate(-640, -830);
    plane(c, move(rect(360, 680, 580, 300), 8, 9), 'rgba(43,36,32,.28)');
    shape(c, rect(360, 680, 580, 300), { fill: K.white, line: 4, seed: 851 });
    [['Home: ₹', 57.73], ['Rent: ₹', 59.66]].forEach(([s, t0], i) => {
      const y = 790 + i * 110;
      if (t > t0) { ptext(c, s, 400, y, { font: `600 42px ${SANS}`, fill: i ? K.tealD : K.coralD, id: 'l' + i });
        ink(c, [[570, y + 6], [lerp(570, 720, eo(seg(t, t0 + .2, t0 + .8))), y + 6]], 4, { seed: 852 + i });
        if (t > t0 + .8) ptext(c, '/ month', 740, y, { font: `500 36px ${SANS}`, fill: K.ink, id: 'm' + i }); }
    });
    c.restore();
  }
  you(c, 190, 1440, .72, { blink: blink(t, .7), look: [.5, -.2], smile: 1, armF: raise(t, 57.8, { a1: -.3, a2: -.6 }, REST_F), handF: 'grip' });
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 61.8, t, 'A home is', ['A DREAM', 'AND A SUM'], { y: 290, px: 84 });
  poorDad(c, 270, 1440, .9, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 65.85, t, 'A · Own house', 280, 630, { w: 420, px: 42, fill: K.mustardL });
  card(c, 66.4, t, 'B · Rent + invest', 800, 630, { w: 420, px: 42, fill: K.tealL });
  tag(c, 67.0, t, 'Comment below', 540, 750, { align: 'center', px: 32 });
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
[[2.87], [9.5], [14.75], [16.0], [28.79], [30.32], [34.3], [38.19], [52.86], [56.66], [65.85], [66.4]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[6.01], [23.25], [23.85], [24.6], [31.95], [42.62], [45.07], [48.11], [51.45], [67.0]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[10.7], [33.76], [55.65]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: 21.4, type: 'coin' }, { t: 28.9, type: 'coin' }, { t: 14.75, type: 'idea' }, { t: 57.0, type: 'slide' }, { t: 67.9, type: 'end' });
const FILM = { ep: 4, dur: 69.6, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 61.74, money: true, draw };
