// One Page · The Psychology of Money (Morgan Housel) · EP 10/20 — "Save money, even without a reason"
// Idea (book ch. 10 "Save Money"): building wealth depends more on your savings rate than on income or returns; you don't
// need a specific goal to save — savings are a hedge against surprises and buy options and time. Past a certain income,
// extra spending is mostly ego. One attributed quote: "You don't need a reason to save." (Housel).
// Desi hook (ours): mummy's notes under the atta dabba, "bas aise hi" — and one day that dabba saved the day.
// Action (ours): open a separate account named "JUST BECAUSE", a small fixed amount on payday, no goal.
// Plates: Blue = the careful world / mummy / savings, Pink = you / surprises / ego, Yellow = the book's idea (rolls in at part 2).
// Full three-plate overprint only in the callback (NO REASON / BEST PLAN).
// Voice: content/books/money-10/voice.wav starts at VO; T(v) converts voice time to film time.
(function () {
const VO = 0.5;
const DUR = 70.0;
const T = v => +(v + VO).toFixed(2);
const V = [   // [voice time, subtitle]
  [0.06, 'Every home has one box.'], [1.96, 'In the kitchen,'], [2.77, 'mummy’s — a few notes under the flour tin.'],
  [5.48, 'Someone asked: what’s it for?'], [7.06, 'Mummy said:'], [7.84, 'just like that.'], [8.71, 'Then one day'], [9.56, 'a sudden need came up,'],
  [10.86, 'and that same box saved the day.'], [12.30, 'So do you need a reason to save?'],
  [14.32, 'Morgan Housel’s book,'], [15.76, 'The Psychology of Money,'], [17.21, 'says:'], [17.99, 'to build wealth, more than income or returns,'],
  [20.82, 'your savings rate matters.'], [22.53, 'And saving needs no specific goal.'], [25.43, 'In Housel’s words:'], [26.65, '“You don’t need a reason to save.”'],
  [28.44, 'We think: we’ll save for a house,'], [30.53, 'we’ll save for a car.'], [31.78, 'But life doesn’t follow a script.'],
  [33.47, 'A job can go, someone can fall ill,'], [35.62, 'or a great chance can show up.'], [37.08, 'What you’ve already saved gives you time,'], [39.89, 'and a choice.'],
  [40.79, 'The catch:'], [41.89, 'market returns aren’t in your hands.'], [44.09, 'But how much you save'], [45.50, 'is largely in your hands.'],
  [47.53, 'And past a point, extra spending isn’t need —'], [50.05, 'it’s ego.'], [50.90, 'Smaller ego,'], [51.92, 'bigger savings.'],
  [52.91, 'Try this today: open a separate account,'], [55.30, 'name it'], [56.06, '“Just because”.'], [56.95, 'Every month,'], [57.78, 'as soon as salary comes,'],
  [59.02, 'put in a small fixed amount —'], [60.96, 'no goal needed.'],
  [62.01, 'Mummy’s box, with no reason, was the smartest plan.'], [65.31, 'Tell me in the comments:'], [66.27, 'you save for a goal, or just because?'],
];
const SUBS = V.map(([t, s]) => [T(t), s]);
let tNow = 0;
const pop = (t0, d = .35) => back((tNow - t0) / d);
function at(x, y, k, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const typeOn = (s, x, y, t0, sz, c, d = .5, o = {}) => { const n = Math.floor(clamp((tNow - t0) / d) * s.length); if (n > 0) text(s.slice(0, n), x, y, sz, c, Object.assign({ w: 800 }, o)); };

// a steel kitchen tin (generic): body tint + solid lid + band
function tin(x, y, w, h, c, lid, lab) {
  rrect(x - w / 2, y - h, w, h, 14, c); rrect(x - w / 2 - 10, y - h - 26, w + 20, 34, 12, lid);
  rect(x - w / 2, y - h * .55, w, 10, P.paper);
  if (lab) text(lab, x, y - h * .25, Math.min(34, w * .22), lid, { w: 800, track: 2 });
}
function dashRect(x, y, w, h, c, lw = 6) { g.setLineDash([22, 16]); g.beginPath(); g.roundRect(x, y, w, h, 18); g.lineWidth = lw; g.strokeStyle = inkA(c); g.stroke(); g.setLineDash([]); }
function check(x, y, s, c) { line([[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 30 * s, y - 26 * s]], 12 * s, c); }
function cross(x, y, s, c) { line([[x - 26 * s, y - 26 * s], [x + 26 * s, y + 26 * s]], 12 * s, c); line([[x + 26 * s, y - 26 * s], [x - 26 * s, y + 26 * s]], 12 * s, c); }
function sparkle(x, y, r, c) { poly([[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], c); }
function vault(x, y, w, h, c, fillK) {
  rrect(x - w / 2, y - h / 2, w, h, 24, c); rrect(x - w / 2 + 18, y - h / 2 + 18, w - 36, h - 36, 14, P.paper);
  const fh = (h - 60) * clamp(fillK); if (fh > 0) rect(x - w / 2 + 30, y + h / 2 - 30 - fh, w - 60, fh, P.yelT);
  const n = Math.floor(clamp(fillK) * 6); for (let i = 0; i < n; i++) coin(x - w / 2 + 70 + (i % 3) * ((w - 140) / 2), y + h / 2 - 70 - Math.floor(i / 3) * 70, 30);
  rect(x - 60, y - h / 2 - 6, 120, 14, P.paper);
}
function house(x, y, s, c) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-70, -40], [0, -100], [70, -40]], c); rect(-55, -40, 110, 80, c); rect(-14, 0, 28, 40, P.paper); g.restore(); }
function car(x, y, s, c) { g.save(); g.translate(x, y); g.scale(s, s); rrect(-90, -30, 180, 50, 16, c); poly([[-50, -30], [-30, -70], [40, -70], [60, -30]], c); rect(-30, -60, 30, 26, P.paper); rect(10, -60, 30, 26, P.paper); for (const wx of [-50, 50]) { circle(wx, 22, 22, P.paper); circle(wx, 22, 16, c); } g.restore(); }
function balloon(x, y, r, c, lab) { line([[x, y + r], [x + 10, y + r + 90]], 5, c); ellipse(x, y, r * .9, r, 0, c); poly([[x - 12, y + r + 6], [x + 12, y + r + 6], [x, y + r - 8]], c); if (lab) text(lab, x, y + r * .15, r * .42, P.paper, { w: 900, track: 2 }); }

// ---------- S1 · hook: mummy's tin, "just like that", one day it saves the day (Blue + Pink) ----------
function s1(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.blueT);
  rect(0, 1010, W, 30, P.blueM); rect(0, 1040, W, 460, P.paper);   // kitchen shelf
  text('MUMMY’S KITCHEN', 70, 300, 40, P.blue, { w: 800, track: 4, align: 'left' });
  // three tins on the shelf
  tin(250, 1010, 170, 240, P.blueM, P.blue, 'DAL'); tin(780, 1010, 170, 200, P.blueM, P.blue, 'CHAI');
  const lift = t > T(2.77) && t < T(8.71) ? 60 * eo((t - T(2.77)) / .5) : 0;
  g.save(); g.translate(0, -lift); tin(515, 1010, 220, 300, P.blueM, P.blue, 'ATTA'); g.restore();
  if (t > T(2.77)) { for (let i = 0; i < 3; i++) note(515 + (i - 1) * 50, 995 - i * 8, 190, 86, (i - 1) * .12, P.blueM); if (t < T(5.48)) at(300, 1250, pop(T(3.2)), () => text('A FEW NOTES', 0, 0, 52, P.blue, { w: 900, track: 2 })); }
  if (t > T(0.6)) layer(() => person(800, 1475, 1.15, P.blue, { arm: t > T(7.06) ? 1.2 : 0, smile: t > T(7.84), flip: true, bob: twos(t) > 1 ? Math.sin(twos(t) * 5) * 3 : 0 }));
  if (t > T(5.48) && t < T(8.71)) at(320, 560, pop(T(5.48)), () => bubble(0, 0, 400, 90, 'WHAT’S IT FOR?', P.pink, 42, 1));
  if (t > T(7.84) && t < T(8.71)) at(760, 660, pop(T(7.84)), () => bubble(0, 0, 420, 90, 'JUST LIKE THAT', P.blue, 42, 1));
  if (t > T(8.71) && t < T(12.30)) {
    at(W / 2, 520, pop(T(8.71)), () => stamp('ONE DAY…', 0, 0, 52, P.blue, -.03));
    if (t > T(9.56)) at(W / 2, 680, pop(T(9.56)), () => stamp('SUDDEN NEED!', 0, 0, 56, P.pink, .03));
    if (t > T(10.86)) { at(515, 880, pop(T(10.86)), () => { for (let i = 0; i < 4; i++) sparkle(-150 + i * 100, -40 + (i % 2) * 40, 18 + 5 * Math.sin(twos(t) * 8 + i), P.pink); }); at(300, 1250, pop(T(11.2)), () => text('SAVED THE DAY', 0, 0, 52, P.blue, { w: 900, track: 2 })); }
  }
  if (t > T(12.30)) { rect(0, 420, W, 330, P.paper); at(W / 2, 540, pop(T(12.30)), () => title('NEED A REASON', 0, 0, 84, P.blue, P.pink, 6, { w: 900 })); at(W / 2, 660, pop(T(12.6)), () => title('TO SAVE?', 0, 0, 84, P.blue, P.pink, 6, { w: 900 })); }
}
// ---------- S2 · the idea: Yellow rolls in — savings rate > income & returns; no goal needed ----------
function s2(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  if (t < T(17.99)) {
    const k = eo((t - T(14.36)) / .6);
    g.save(); g.translate(W / 2, 820 + (1 - k) * 80);   // a generic closed book block (not the real cover)
    rrect(-230, -300, 460, 600, 18, P.pink); rect(-230, -300, 70, 600, P.violet); rect(196, -290, 20, 580, P.paper);
    text('THE', 0, -150, 48, P.paper, { w: 800, track: 4 }); text('PSYCHOLOGY', 0, -86, 50, P.paper, { w: 900 }); text('OF MONEY', 0, -26, 50, P.paper, { w: 900 });
    text('MORGAN HOUSEL', 0, 210, 28, P.paper, { w: 700, track: 3 });
    g.restore();
    text('CHAPTER IDEA', W / 2, 380, 40, P.blue, { w: 800, track: 4 });
    return;
  }
  text('WHAT BUILDS WEALTH?', W / 2, 330, 50, P.blue, { w: 900, track: 3 });
  // three bars: income, returns (smaller), savings rate (biggest, yellow-solid highlight)
  const rows = [['INCOME', .45, P.blueM, T(17.99)], ['RETURNS', .45, P.pinkM, T(18.9)], ['SAVINGS RATE', 1, P.blue, T(20.82)]];
  rows.forEach(([s, v, c, t0], i) => {
    if (t < t0) return;
    const y = 430 + i * 160, k = eio((t - t0) / .7);
    text(s, 100, y, 44, i === 2 ? P.blue : P.violet, { w: 900, track: 2, align: 'left' });
    rrect(100, y + 24, 880, 60, 30, P.paper); rrect(100, y + 24, Math.max(60, 880 * v * k), 60, 30, c);
  });
  if (t > T(21.4)) at(860, 735, pop(T(21.4)), () => stamp('MATTERS MOST', 0, 0, 34, P.pink, -.05));
  if (t > T(22.53)) at(W / 2, 960, pop(T(22.53)), () => { dashRect(-330, -70, 660, 140, P.blue); text('GOAL?', -190, 20, 56, P.blue, { w: 900, track: 2 }); text('NOT NEEDED', 120, 20, 48, P.pink, { w: 900, track: 2 }); });
  if (t > T(25.43)) {
    rrect(70, 1130, 940, 320, 26, P.paper);
    text('MORGAN HOUSEL:', W / 2, 1200, 36, P.violet, { w: 800, track: 3 });
    if (t > T(26.65)) at(W / 2, 1300, pop(T(26.65)), () => title('“YOU DON’T NEED', 0, 0, 62, P.blue, P.pink, 5, { w: 900 }));
    if (t > T(27.1)) at(W / 2, 1390, pop(T(27.1)), () => title('A REASON TO SAVE.”', 0, 0, 62, P.blue, P.pink, 5, { w: 900 }));
  }
}
// ---------- S3 · life doesn't follow a script: plans vs surprises; savings = time + choice ----------
function s3(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  if (t < T(37.08)) {
    text('THE PLAN', W / 2, 310, 48, P.blue, { w: 800, track: 4 });
    rrect(140, 350, 800, 300, 24, P.blueT);
    at(330, 520, pop(T(28.44)), () => { house(0, 20, 1.1, P.blue); text('HOUSE', 0, 110, 36, P.blue, { w: 900, track: 2 }); });
    if (t > T(30.53)) at(750, 520, pop(T(30.53)), () => { car(0, 20, 1.1, P.blue); text('CAR', 0, 110, 36, P.blue, { w: 900, track: 2 }); });
    if (t > T(31.78)) at(W / 2, 720, pop(T(31.78)), () => stamp('LIFE ≠ SCRIPT', 0, 0, 52, P.pink, -.04));
    [['JOB LOST', T(33.47), 230], ['SOMEONE ILL', T(34.4), 540], ['BIG CHANCE', T(35.62), 850]].forEach(([s, t0, x], i) => {
      if (t > t0) at(x, 1000 + (i % 2) * 70, pop(t0), () => { rrect(-145, -110, 290, 220, 20, i === 2 ? P.yelT : P.pinkT); text(i === 2 ? '★' : '!', 0, -10, 90, i === 2 ? P.blue : P.pink, { w: 900 }); text(s, 0, 70, 32, P.violet, { w: 900, track: 1 }); });
    });
    if (t > T(33.47)) text('SURPRISES', W / 2, 1300, 46, P.pink, { w: 900, track: 5 });
  } else {
    rect(0, 200, W, 1300, P.blueT);
    text('ALREADY SAVED', W / 2, 330, 56, P.blue, { w: 900, track: 4 });
    vault(W / 2, 700, 460, 420, P.blue, .3 + (tNow - T(37.08)) / 2.2);
    if (t > T(38.3)) at(330, 1100, pop(T(38.3)), () => { rrect(-180, -80, 360, 160, 80, P.pink); text('TIME', 0, 20, 60, P.paper, { w: 900, track: 3 }); });
    if (t > T(39.89)) { title('+', W / 2 + 3, 1120, 70, P.blue, P.pink, 4, { w: 900 }); at(750, 1100, pop(T(39.89)), () => { rrect(-180, -80, 360, 160, 80, P.violet); text('CHOICE', 0, 20, 60, P.paper, { w: 900, track: 3 }); }); }
  }
}
// ---------- S4 · the catch: returns aren't yours, savings are; spending past a point = ego ----------
function s4(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper);
  text('THE CATCH', W / 2, 320, 64, P.pink, { w: 900, track: 4 });
  if (t < T(47.53)) {
    // left: market returns — a wobbly line, out of your hands
    if (t > T(41.89)) {
      at(290, 640, pop(T(41.89)), () => {
        rrect(-200, -170, 400, 340, 24, P.pinkT);
        const pts = []; for (let i = 0; i <= 20; i++) pts.push([-170 + i * 17, 40 - 70 * Math.sin(i * .9 + twos(tNow) * 3) * (i % 3 ? 1 : .4) + i * -3]);
        line(pts, 10, P.pink);
      });
      at(290, 900, pop(T(42.4)), () => { text('RETURNS', 0, 0, 46, P.pink, { w: 900, track: 2 }); text('NOT IN YOUR HANDS', 0, 54, 30, P.violet, { w: 800, track: 1 }); });
    }
    if (t > T(44.09)) {
      at(790, 640, pop(T(44.09)), () => { rrect(-200, -170, 400, 340, 24, P.blueT); vault(0, 10, 260, 240, P.blue, (tNow - T(44.4)) / 2); });
      at(790, 900, pop(T(45.5)), () => { text('SAVINGS', 0, 0, 46, P.blue, { w: 900, track: 2 }); text('LARGELY YOURS', 0, 54, 30, P.violet, { w: 800, track: 1 }); });
      if (t > T(45.9)) at(790, 1080, pop(T(45.9)), () => check(0, 0, 1.6, P.blue));
      if (t > T(43.0)) at(290, 1080, pop(T(43.0)), () => cross(0, 0, 1.4, P.pink));
    }
    return;
  }
  // past a point: spending = ego; ego balloon shrinks while savings fill up
  text('PAST A POINT, EXTRA SPENDING =', W / 2, 450, 40, P.blue, { w: 800, track: 1 });
  const sh = t > T(50.9) ? 1 - .55 * eio((t - T(50.9)) / .9) : 1;
  if (t > T(50.05)) at(330, 820, pop(T(50.05)), () => balloon(0, 0, 220 * sh, P.pink, 'EGO'));
  if (t > T(47.9)) at(330, 820, 1, () => { if (t < T(50.05)) text('NEED?', 0, 0, 60, P.blue, { w: 900, track: 2 }); });
  if (t > T(49.0) && t < T(50.05)) at(330, 900, pop(T(49.0)), () => cross(0, 0, 1.4, P.pink));
  if (t > T(50.9)) at(780, 830, 1, () => vault(0, 0, 300, 300 + 140 * eio((t - T(51.92)) / .8), P.blue, (t - T(51.5)) / 1));
  if (t > T(50.9)) at(330, 1240, pop(T(50.9)), () => text('SMALLER EGO', 0, 0, 46, P.pink, { w: 900, track: 2 }));
  if (t > T(51.92)) at(780, 1240, pop(T(51.92)), () => text('BIGGER SAVINGS', 0, 0, 46, P.blue, { w: 900, track: 2 }));
}
// ---------- S5 · try today: a separate account named "JUST BECAUSE", small fixed amount on payday ----------
function s5(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.yelT);
  stamp('TRY TODAY', W / 2, 320, 52, P.pink, -.03);
  rrect(110, 430, 860, 560, 18, P.paper);
  for (let y = 520; y < 980; y += 70) rect(140, y, 800, 4, P.blueT);
  rect(200, 450, 6, 520, P.pinkM);
  typeOn('NEW ACCOUNT:', 240, 560, T(53.6), 54, P.blue, .4, { align: 'left', w: 900 });
  typeOn('“JUST BECAUSE”', 240, 680, T(56.06), 62, P.pink, .6, { align: 'left', w: 900 });
  typeOn('PAYDAY → SMALL FIXED SUM', 240, 820, T(57.78), 48, P.blue, .9, { align: 'left', w: 900 });
  typeOn('NO GOAL NEEDED', 240, 940, T(60.96), 48, P.violet, .5, { align: 'left', w: 900 });
  if (t > T(61.5)) at(880, 925, pop(T(61.5)), () => check(0, 0, 1.0, P.blue));
  if (t > T(56.95)) {
    // a calendar month → coin drops into the box each payday
    at(270, 1250, pop(T(56.95)), () => { rrect(-130, -110, 260, 220, 18, P.blue); rect(-110, -60, 220, 150, P.paper); text('1st', 0, 40, 64, P.blue, { w: 900 }); text('EVERY MONTH', 0, -76, 24, P.paper, { w: 800, track: 2 }); });
    vault(780, 1250, 320, 260, P.blue, clamp((t - T(59.4)) / 1.6));
    const k = clamp((t - T(59.02)) / .8), cx = 330 + 400 * eio(k), cy = 1150 - 180 * Math.sin(Math.PI * k);
    if (k > 0 && k < 1) coin(cx, cy, 40);
  }
}
// ---------- S6 · callback: MUMMY'S TIN / NO REASON / BEST PLAN (full overprint) ----------
function s6(t, lt) {
  tNow = t;
  rect(0, 200, W, 1300, P.paper); rect(0, 1180, W, 320, P.blueT);
  rrect(90, 290, 900, 640, 30, P.yellow);
  at(W / 2, 420, pop(T(62.01)), () => { over(() => text('MUMMY’S TIN', 0, 0, 84, P.blue, { w: 900, track: 3 })); });
  if (t > T(62.9)) at(W / 2, 560, pop(T(62.9)), () => over(() => text('NO REASON.', 0, 0, 84, P.pink, { w: 900, track: 3 })));
  const k = eio((t - T(64.0)) / .8), sp = 20 + 180 * (1 - k);
  if (t > T(64.0)) {
    over(() => text('BEST PLAN.', W / 2, 760, 112, P.pink, { w: 900, track: 4 }));
    over(() => { g.save(); g.translate(-sp * .5 - 6, -sp * .3 - 4); text('BEST PLAN.', W / 2, 760, 112, P.blueM, { w: 900, track: 4 }); g.restore(); });
  }
  if (t > T(64.0)) at(W / 2, 880, pop(T(64.3)), () => { for (let i = 0; i < 3; i++) coin(-90 + i * 90, 0, 30); });
  if (t > T(65.31)) at(W / 2, 1060, pop(T(65.31)), () => text('WHY DO YOU SAVE?', 0, 0, 48, P.violet, { w: 900, track: 2 }));
  [['FOR A GOAL', W / 2 - 250, P.pink, T(66.6)], ['JUST BECAUSE', W / 2 + 255, P.blue, T(67.6)]].forEach(([s, x, c, t0]) => { if (t > t0) at(x, 1330, pop(t0, .3), () => { rrect(-225, -60, 450, 120, 60, c); text(s, 0, 16, 44, P.paper, { w: 900, track: 2 }); }); });
  if (t > T(67.6)) title('or', W / 2 + 3, 1348, 46, P.blue, P.pink, 4, { w: 900 });
}

const SHOTS = [
  { t0: 0, t1: T(14.32), draw: s1, gate: () => [1, 0, 1], sweep: t => [1e5, 1e5, -200 + (t / .7) * 1500], drift: t => (t > T(2.77) && t < T(5.4)) ? 14 * eo((t - T(2.77)) / 2.5) : 0 },
  { t0: T(14.32), t1: T(28.44), draw: s2, sweep: t => [1e5, -200 + ((t - T(14.32)) / .7) * 1500, 1e5] },
  { t0: T(28.44), t1: T(40.79), draw: s3 },
  { t0: T(40.79), t1: T(52.91), draw: s4 },
  { t0: T(52.91), t1: T(62.01), draw: s5, sweep: t => [1e5, -200 + ((t - T(52.91)) / .7) * 1500, 1e5] },
  { t0: T(62.01), t1: DUR + 1, draw: s6, off: [[0, 0], [4, -3], [-4, 3]] },
];
const KICKS = [T(2.77), T(9.56), T(12.30), T(20.82), T(26.65), T(31.78), T(37.08), T(41.89), T(50.05), T(51.92), T(56.06), T(61.5), T(64.0), T(66.6), T(67.6)].map(x => +x.toFixed(2));
const EV = [
  { t: 0.0, type: 'plate' }, { t: T(14.32), type: 'plate' }, { t: T(14.6), type: 'roller' }, { t: T(52.91), type: 'roller' },
  ...[0.6, 2.77, 5.48, 7.84, 10.86, 11.2, 12.6, 17.99, 18.9, 22.53, 25.43, 27.1, 28.44, 30.53, 33.47, 34.4, 35.62, 38.3, 39.89, 42.4, 44.09, 45.5, 45.9, 43.0, 50.9, 65.31, 64.3].map(v => ({ t: T(v), type: 'pop' })),
  ...[53.6, 53.8, 54.0, 56.1, 56.3, 56.5, 57.8, 58.1, 58.4, 61.0, 61.2].map(v => ({ t: T(v), type: 'tick' })),
  ...[8.71, 9.56, 12.30, 20.82, 21.4, 26.65, 31.78, 37.08, 41.89, 50.05, 51.92, 61.5].map(v => ({ t: T(v), type: 'stamp' })),
  { t: T(50.9), type: 'fall' }, { t: T(59.8), type: 'snap' },
  { t: T(64.0), type: 'meet' },
  ...[0, 14.32, 28.44, 37.08, 40.79, 47.53, 52.91, 62.01].map(v => ({ t: v === 0 ? 0 : T(v), type: 'cut' })),
  { t: 68.9, type: 'end' },
];
window.FILM = { dur: DUR, ep: 10, total: 20, subs: SUBS, shots: SHOTS, kicks: KICKS, ev: EV, follow: T(62.01), vo: VO };
})();
