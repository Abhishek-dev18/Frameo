// One Page · Rich Dad Poor Dad (Robert Kiyosaki) · EP 03/12 · "Financial literacy: asset vs liability" — Kiyosaki's
// cash-flow definition (money into your pocket vs out of it), a rent-vs-EMI example, then the other side (the accounting
// definition, useful spending). Our own story, shots and words; the book's text is never shown. Built on kit-richdad.
// Voice: content/books/richdad-03/voice.wav, starts at 0.6 s. Part starts (film time): 0.66 9.41 20.34 36.84 50.13 57.06, end 64.66.
const SUBS = [
  { t0: 0.66, t1: 2.7, text: 'Sharma ji bought a new car on EMI.' },
  { t0: 2.7, t1: 5.67, text: 'Everyone said: great asset!' },
  { t0: 5.67, t1: 7.43, text: 'But every month: EMI, petrol, insurance.' },
  { t0: 7.43, t1: 9.41, text: 'So is it an asset, or a liability?' },
  { t0: 9.41, t1: 13.47, text: "Kiyosaki's second lesson in Rich Dad Poor Dad:" },
  { t0: 13.47, t1: 14.84, text: 'financial literacy.' },
  { t0: 14.84, t1: 15.73, text: 'His simple definition:' },
  { t0: 15.73, t1: 17.54, text: 'An asset puts money in your pocket.' },
  { t0: 17.54, t1: 20.34, text: 'A liability takes money out of it.' },
  { t0: 20.34, t1: 23.4, text: 'Say, a small shop you rent out.' },
  { t0: 23.4, t1: 25.75, text: 'Rent comes in every month: asset.' },
  { t0: 25.75, t1: 28.72, text: 'A new bike on EMI: money goes out. Liability.' },
  { t0: 28.72, t1: 33.05, text: 'In his view, the rich buy assets,' },
  { t0: 33.05, t1: 36.84, text: 'others buy liabilities they think are assets.' },
  { t0: 36.84, t1: 38.24, text: 'But hear the other side too.' },
  { t0: 38.24, t1: 40.07, text: 'Accounting defines it differently.' },
  { t0: 40.07, t1: 42.75, text: 'There, the bike is an asset too: it has value.' },
  { t0: 42.75, t1: 47.08, text: "If it gets you to work and earning, it's not wasted money." },
  { t0: 47.08, t1: 50.13, text: "Kiyosaki's definition is a lens, not the whole truth." },
  { t0: 50.13, t1: 51.28, text: 'Try this today.' },
  { t0: 51.28, t1: 54.77, text: 'Write down your three biggest things.' },
  { t0: 54.77, t1: 57.06, text: 'Next to each: brings money in, or takes it out?' },
  { t0: 57.06, t1: 60.71, text: 'Earning is one thing. Turning it into cash flow is another.' },
  { t0: 60.71, t1: 67.0, text: 'Comment: your biggest thing, asset or liability?' },
];
const SC = [0, 9.41, 20.34, 36.84, 50.13, 57.06, 67.0];   // scene starts (= voice parts) and film end
const blink = (t, ph = 0) => ((t + ph) % 3.7) < .12 ? 1 : 0;
const raise = (t, t0, up, rest) => { const u = ss(seg(t, t0 - .2, t0 + .1)); return { a1: lerp(rest.a1, up.a1, u), a2: lerp(rest.a2, up.a2, u) }; };
const REST_F = { a1: 1.42, a2: 1.5 };
const you = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: K.teal, coatD: K.tealD, tie: K.mustard, pants: '#4A3F38', seed: 210 }, o));
const sharma = (c, x, y, s, o = {}) => person(c, Object.assign({ x, y, s, coat: '#8E9440', coatD: '#6E7330', tie: K.coral, pants: '#4A3F38', seed: 230 }, o));
const wheel = (c, x, y, r, seed) => { shape(c, ellipse(x, y, r, r, 30), { fill: K.ink, line: 0, seed }); shape(c, ellipse(x, y, r * .45, r * .45, 20), { fill: K.paperD, line: 3, seed: seed + 1 }); };
// a toon family car (plum, rounded 1950s body), sitting on ground line y
function car(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, rrect(-120, -230, 230, 110, 40), { fill: K.plum, line: 4.5, seed: 801 });
  shape(c, rrect(-95, -210, 85, 70, 14), { fill: K.blue, line: 3.5, seed: 802 });
  shape(c, rrect(5, -210, 85, 70, 14), { fill: K.blue, line: 3.5, seed: 803 });
  shape(c, rrect(-220, -140, 440, 100, 40), { fill: K.plum, line: 4.5, seed: 804, shade: [{ pts: rect(-220, -80, 440, 40), color: K.ink, alpha: .25 }] });
  shape(c, ellipse(195, -110, 16, 16, 16), { fill: K.mustardL, line: 3, seed: 805 });
  wheel(c, -130, -40, 44, 806); wheel(c, 130, -40, 44, 808);
  c.restore();
}
// a toon motorbike, standing on ground line y
function bike(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  wheel(c, -110, -55, 55, 811); wheel(c, 110, -55, 55, 813);
  ink(c, [[-110, -55], [-40, -130], [60, -130], [110, -55]], 9, { seed: 815 });
  shape(c, rrect(-60, -175, 130, 60, 26), { fill: K.plum, line: 4, seed: 816 });
  shape(c, rrect(-115, -170, 70, 26, 12), { fill: K.ink, line: 0, seed: 817 });
  ink(c, [[70, -150], [100, -215], [130, -215]], 7, { seed: 818 });
  c.restore();
}
// a small rented shop with a striped awning
function shop(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, rect(-150, -300, 300, 300), { fill: K.white, line: 4.5, seed: 821, shade: [{ pts: rect(80, -300, 70, 300), color: K.paperD, alpha: .8 }] });
  for (let i = 0; i < 6; i++) shape(c, [[-170 + i * 57, -330], [-113 + i * 57, -330], [-113 + i * 57, -270], [-170 + i * 57, -270]], { fill: i % 2 ? K.white : K.coral, line: 3.5, seed: 822 + i });
  shape(c, rect(-110, -230, 100, 230), { fill: K.mustardL, line: 4, seed: 830 });
  shape(c, rect(20, -230, 100, 110), { fill: K.blue, line: 4, seed: 831 });
  shape(c, rrect(-90, -390, 180, 56, 10), { fill: K.mustard, line: 4, seed: 832 });
  ptext(c, 'SHOP', 0, -350, { font: `30px ${SLAB}`, fill: K.ink, align: 'center', id: 'shop' });
  c.restore();
}
// coins streaming along an arc from a to b while t is in [t0,t1]
function flow(c, t, t0, t1, a, b, n = 3, lift = 140) {
  if (t < t0 || t > t1) return;
  for (let i = 0; i < n; i++) { const u = ((t - t0) * .9 + i / n) % 1; coin(c, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * lift, 22); }
}

// S1 hook: Sharma ji's new car; everyone calls it an asset, then the monthly costs leave it
function s1(c, t) {
  room(c, K.blue, K.blueD);
  titleBlock(c, .7, t, 'New car!', ['GREAT ASSET?'], { y: 300, px: 86, plate: K.white });
  car(c, 680, 1440, .95);
  sharma(c, 220, 1440, .85, { blink: blink(t, .4), look: [.5, -.3], smile: t > 5.9 ? -1 : 1, brow: t > 5.9 ? -1 : 0,
    armF: raise(t, 1.0, { a1: -.4, a2: -.8 }, REST_F), handF: 'open' });
  card(c, 2.7, t, '"Great asset!"', 540, 560, { w: 460, px: 44 });
  tag(c, 5.67, t, 'EMI', 120, 700, { px: 34 });
  tag(c, 6.2, t, 'Petrol', 330, 700, { px: 34 });
  tag(c, 6.75, t, 'Insurance', 580, 700, { px: 34 });
  flow(c, t, 5.7, 8.6, [700, 1200], [1000, 1000], 3, 160);
  medallion(c, 7.43, t, '?', 880, 880, 80, K.teal);
}
// S2 the idea (stated as Kiyosaki's view): the cash-flow definition
function s2(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 9.5, t, "Kiyosaki's view:", ['LESSON 2'], { y: 300, px: 92 });
  tag(c, 13.47, t, 'Financial literacy', 540, 480, { align: 'center', px: 34 });
  card(c, 15.73, t, 'ASSET: money INTO your pocket', 540, 620, { w: 800, px: 44, fill: K.tealL });
  card(c, 17.54, t, 'LIABILITY: money OUT of your pocket', 540, 790, { w: 800, px: 44, fill: K.coralL });
  if (t > 15.73) [[110, 560], [970, 680]].forEach(([x, y], i) => sparkle(c, x, y, 22, { fill: K.white, rot: twos(t) * 2 + i }));
  richDad(c, 780, 1440, .68, { blink: blink(t, 1), look: [-.4, -.2], mouth: 0, armF: raise(t, 15.73, { a1: -.5, a2: -.9 }, REST_F), handF: 'open',
    prop: t > 15.73 ? { hand: 'F', draw: (c, x, y) => coin(c, x + 8, y - 56 - Math.sin(twos(t) * 5) * 8, 32) } : null });
  poorDad(c, 300, 1440, .68, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 16, .9) } });
}
// S3 example: rent from a shop flows in (asset); the bike EMI flows out (liability)
function s3(c, t) {
  room(c, K.pink, '#D98F82');
  titleBlock(c, 20.4, t, 'For example:', ['RENT vs EMI'], { y: 290, px: 88, plate: K.white });
  shop(c, 210, 1440, .85);
  bike(c, 870, 1440, .9);
  you(c, 540, 1440, .62, { blink: blink(t, .7), look: [t < 25.75 ? -.5 : .5, -.2], smile: 1 });
  flow(c, t, 23.4, 28.6, [300, 1180], [490, 1120], 3, 120);
  flow(c, t, 25.75, 28.6, [600, 1120], [860, 1180], 3, 120);
  card(c, 23.4, t, 'Rent IN: asset', 220, 960, { w: 360, px: 38, fill: K.tealL });
  card(c, 25.75, t, 'EMI OUT: liability', 860, 960, { w: 380, px: 38, fill: K.coralL });
  card(c, 28.72, t, 'Rich: buy assets', 540, 520, { w: 600, px: 44 });
  card(c, 33.05, t, 'Others: liabilities they think are assets', 540, 700, { w: 820, px: 40, fill: K.mustardL });
}
// S4 the other side (side wipe in from the right, per the kit grammar)
function s4(c, t) {
  room(c, K.oat, K.paperD);
  titleBlock(c, 36.9, t, 'But hear', ['THE OTHER SIDE'], { y: 300, px: 86, plate: K.mustardL });
  tag(c, 38.24, t, 'Accounting: a different definition', 540, 520, { align: 'center', px: 32 });
  tag(c, 40.07, t, 'There, a bike is an asset (it has value)', 540, 620, { align: 'center', px: 32 });
  tag(c, 42.75, t, 'Bike → work → salary: not wasted', 540, 720, { align: 'center', px: 32 });
  card(c, 47.08, t, 'A lens, not the whole truth', 540, 825, { w: 640, px: 40, fill: K.tealL });
  bike(c, 760, 1440, .95);
  poorDad(c, 300, 1440, .76, { blink: blink(t), look: [.4, -.2], mouth: 0, armF: t < 46.6 ? raise(t, 40.07, { a1: -.5, a2: -1.0 }, REST_F) : raise(t, 47.0, REST_F, { a1: -.5, a2: -1.0 }), handF: 'open',
    armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
}
// S5 one thing to try today: a three-line list, IN or OUT
function s5(c, t) {
  room(c, K.olive, '#A7AE5B');
  medallion(c, 50.2, t, 'TODAY', 540, 330, 110, K.ink);
  card(c, 51.28, t, 'Your 3 biggest things', 540, 560, { w: 600, px: 46 });
  const u = seg(t, 51.6, 52.0);
  if (u > 0) {
    c.save(); const sc = back(u); c.translate(640, 860); c.scale(sc, sc); c.translate(-640, -860);
    plane(c, move(rect(370, 670, 540, 380), 8, 9), 'rgba(43,36,32,.28)');
    shape(c, rect(370, 670, 540, 380), { fill: K.white, line: 4, seed: 851 });
    for (let i = 0; i < 3; i++) {
      const y = 760 + i * 110;
      ptext(c, (i + 1) + '.', 400, y + 12, { font: `600 40px ${SANS}`, fill: K.ink, id: 'n' + i });
      if (t > 52.2 + i * .5) ink(c, [[450, y + 16], [lerp(450, 650, eo(seg(t, 52.2 + i * .5, 52.6 + i * .5))), y + 16]], 4, { seed: 852 + i });
      if (t > 54.9 + i * .4) { const inn = i !== 1; shape(c, rrect(690, y - 24, 190, 56, 28), { fill: inn ? K.tealL : K.coralL, line: 3.5, seed: 860 + i });
        ptext(c, inn ? 'IN?' : 'OUT?', 785, y + 14, { font: `600 34px ${SANS}`, fill: K.ink, align: 'center', id: 'io' + i }); }
    }
    c.restore();
  }
  you(c, 190, 1440, .72, { blink: blink(t, .7), look: [.5, -.2], smile: 1, armF: raise(t, 52.2, { a1: -.3, a2: -.6 }, REST_F), handF: 'grip' });
}
// S6 callback + A-or-B question; held still at the end
function s6(c, t) {
  split(c, K.blue, K.olive, 1);
  titleBlock(c, 57.1, t, 'Your call.', ['EARN IT, THEN', 'MAKE IT FLOW'], { y: 290, px: 80 });
  poorDad(c, 270, 1440, .9, { blink: blink(t), look: [.4, -.2], armB: { a1: 1.9, a2: .4 }, handB: 'grip', prop: { hand: 'B', draw: (c, x, y) => book(c, x + 8, y - 18, 1) } });
  richDad(c, 810, 1440, .9, { blink: blink(t, 1), look: [-.4, -.2] });
  card(c, 63.4, t, 'A · Asset', 280, 680, { w: 400, px: 44, fill: K.tealL });
  card(c, 63.9, t, 'B · Liability', 800, 680, { w: 400, px: 44, fill: K.coralL });
  tag(c, 64.5, t, 'Comment below', 540, 830, { align: 'center', px: 32 });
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
[[2.7], [15.73], [17.54], [23.4], [25.75], [28.72], [33.05], [47.08], [51.28], [63.4], [63.9]].forEach(([t]) => EV.push({ t, type: 'pop' }));
[[5.67], [6.2], [6.75], [13.47], [38.24], [40.07], [42.75], [54.9], [55.3], [55.7], [64.5]].forEach(([t], k) => EV.push({ t, type: 'tag', k }));
[[7.43], [50.2]].forEach(([t]) => EV.push({ t, type: 'stamp' }));
EV.push({ t: 5.8, type: 'coin' }, { t: 23.5, type: 'coin' }, { t: 25.85, type: 'coin' }, { t: 15.73, type: 'idea' }, { t: 51.6, type: 'slide' }, { t: 65.2, type: 'end' });
const FILM = { ep: 3, dur: 67.0, ev: EV.sort((a, b) => a.t - b.t), subs: SUBS, followAt: 57.06, money: true, draw };
