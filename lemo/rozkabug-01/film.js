// Roz Ka Bug · 01 — "UPI payment Pending, paisa kat gaya" (Debug Diaries)
// Topic: why a UPI payment shows Pending after the money is debited: the reply times out,
// the app may only re-check status a few times, and reconciliation reverses it (RBI TAT: T+5 for merchant payments).
// Style: Lemo-Opuscar stick-figure explainer (engine helpers from index.html), portrait 1080x1920.
// Shots: S1 hook at the kirana shop · S2 the real bug (the reply is lost) · S3 four hands (app → bank → NPCI → bhaiya's bank)
//        · S4 15 s, timeout, Pending, status checks · S5 reconciliation, T+5, don't pay twice · S6 callback + dilemma, all turn to you.
(function () {
const VO = 0.6;                     // voice.wav starts here (cue times below = tighten.py phrase starts + VO)
const DUR = 83.0;
window.DUR = DUR;

// ---------- English subtitles (film seconds) ----------
const SUBS = [
  [0.66, 'Sent ₹500 to the kirana bhaiya.'],
  [3.32, 'Money got debited.'],
  [4.32, 'And the screen says: Pending.'],
  [6.52, 'Bhaiya says it hasn’t come.'],
  [8.27, 'So where did the money go?'],
  [9.37, 'Here’s the real bug.'],
  [10.99, 'The money didn’t go anywhere.'],
  [12.60, 'Only its reply got lost on the way.'],
  [15.77, 'Your money passes through four hands:'],
  [19.28, 'your app, your bank, NPCI, and bhaiya’s bank.'],
  [23.04, 'First your bank takes the money out. That’s the debit.'],
  [28.07, 'Then it sends it on.'],
  [29.45, 'Each bank gets just 15 seconds to reply.'],
  [33.90, 'A late reply means a timeout.'],
  [35.90, 'The app can’t tell if the money arrived.'],
  [38.13, 'So it shows: Pending.'],
  [40.44, 'Then the app checks the status,'],
  [42.02, 'but only after 90 seconds,'],
  [44.16, 'and at most 3 times in 2 hours.'],
  [46.10, 'Because a flood of these checks once took UPI down.'],
  [49.15, 'The fix is reconciliation.'],
  [50.96, 'Banks match their records.'],
  [53.19, 'If it never reached bhaiya, the money comes back.'],
  [55.50, 'A shop payment must come back within 5 days,'],
  [57.20, 'or the bank pays you ₹100 for every day of delay.'],
  [61.38, 'And don’t pay again in a hurry.'],
  [63.74, 'Every payment has its own ID. A second try is a new ID,'],
  [67.91, 'so the money gets cut twice.'],
  [69.46, 'So next time you see Pending,'],
  [72.45, 'the money isn’t lost.'],
  [73.86, 'Just its news is stuck.'],
  [75.36, 'Now the UPI app is yours.'],
  [77.10, 'On Pending: let users pay again, or ask them to wait?'],
  [80.33, 'Tell me in the comments.'],
].map(([t, s], i, a) => ({ t0: t - .1, t1: (i + 1 < a.length ? Math.min(a[i + 1][0] - .12, t + 6) : 82.6), s }));

// ---------- helpers (from the style's full.js) ----------
const TAU = Math.PI * 2;
const V = { add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]], mul: (a, k) => [a[0] * k, a[1] * k],
  len: a => Math.hypot(a[0], a[1]), norm: a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; } };
const eo = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
function idle(seed, t) {
  const p = rest(), ph = seed * 1.93 + .4;
  p.hx += .004 * Math.sin(t * 1.25 + ph); p.lean += .012 * Math.sin(t * 1.05 + ph * 1.3);
  p.hy += .004 * (.5 + .5 * Math.sin(t * 2.1 + ph)); p.la -= .03 * Math.sin(t * 1.5 + ph); p.ra += .03 * Math.sin(t * 1.5 + ph + .7);
  p.head += .05 * Math.sin(t * .7 + ph * 2.1);
  return p;
}
function elbowD(Sh, Hn, L1, L2, down) {
  let dx = Hn[0] - Sh[0], dy = Hn[1] - Sh[1], d = Math.hypot(dx, dy) || 1e-6;
  if (d >= L1 + L2) return [Sh[0] + dx * L1 / (L1 + L2), Sh[1] + dy * L1 / (L1 + L2)];
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  let nx = -dy / d, ny = dx / d; if (nx * down[0] + ny * down[1] < 0) { nx = -nx; ny = -ny; }
  return [Sh[0] + a * dx / d + nx * h, Sh[1] + a * dy / d + ny * h];
}
function wJ(e, T) {
  const sc = popS(T - e.appear); if (sc <= .01) return null;
  const S = e.S * sc, p = e.pose(T), j = joints({ x: 0, gy: 0, S }, p);
  const c = Math.cos(e.rot || 0), s = Math.sin(e.rot || 0), M = q => [e.x + c * q[0] - s * q[1], e.y + s * q[0] + c * q[1]];
  return { S, sc, p, Sh: M(j.Sh), aL: [M(j.aL[0]), M(j.aL[1])], aR: [M(j.aR[0]), M(j.aR[1])], head: M(j.Hd), down: [-s, c] };
}
function linkGeoW(L, T, A, B) {
  const c = L.c;
  let r = seg(T, c - .3, c); r = r < .3 ? -.10 * Math.sin(Math.PI * r / .3) : ss((r - .3) / .7);
  if (L.rel != null) r = Math.min(r, 1 - ss(seg(T, L.rel, L.rel + .32)));
  const joined = T >= c && (L.rel == null || T < L.rel);
  const down = V.norm(V.add(A.down, B.down)), S = (A.S + B.S) / 2;
  const tc = T - c, bounce = tc > 0 && joined ? .045 * Math.exp(-tc * 6) * Math.sin(tc * 21) : 0;
  const mid = V.mul(V.add(A.Sh, B.Sh), .5), Pc = V.add(mid, V.mul(down, ((L.sag ? L.sag(T) : .17) + bounce) * S));
  const hi = L2D(A.aR[1], Pc, r), hj = L2D(B.aL[1], Pc, r);
  const Ei = elbowD(A.Sh, hi, GEO.upper * A.S, GEO.fore * A.S, down), Ej = elbowD(B.Sh, hj, GEO.upper * B.S, GEO.fore * B.S, down);
  let Qi = ctrl(A.Sh, Ei, hi, FIGS.A.k), Qj = ctrl(B.Sh, Ej, hj, FIGS.A.k);
  const jw = joined ? ss(seg(T, c, c + .14)) : 0;
  if (jw > 0) {
    const d = V.norm(V.sub(Qj, Qi)), li = V.len(V.sub(Pc, Qi)), lj = V.len(V.sub(Qj, Pc));
    Qi = L2D(Qi, V.sub(Pc, V.mul(d, li)), jw); Qj = L2D(Qj, V.add(Pc, V.mul(d, lj)), jw);
  }
  return { Si: A.Sh, Qi, hi, Sj: B.Sh, Qj, hj, Pc, joined };
}
const engaged = (L, T) => T >= L.c - .3 && (L.rel == null || T < L.rel + .32);
function lwOf(e, J) { return Math.max(1.2, FIGS.A.w * (e.lws ?? clamp(Math.sqrt(J.S / 380), .6, 1.05)) * clamp(J.sc * 1.6)); }
function pathOf(G) { return quadPts(G.Si, G.Qi, G.hi).concat(quadPts(G.hj, G.Qj, G.Sj).slice(1)); }
function drawGroup(P, Ls, T, o = {}) {
  const J = P.map(e => (e.alpha ? e.alpha(T) : 1) > 0 ? wJ(e, T) : null), alpha = o.alpha ?? 1;
  if (alpha <= 0) return { J, G: [] };
  g.save(); g.globalAlpha = alpha;
  const G = [];
  for (const L of Ls) {
    const A = J[L.a], B = J[L.b];
    if (!A || !B || !engaged(L, T)) continue;
    const geo = linkGeoW(L, T, A, B); G.push([L, geo]);
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = P[L.a].col(T); g.lineWidth = lwOf(P[L.a], A);
    g.beginPath(); g.moveTo(geo.Si[0], geo.Si[1]); g.quadraticCurveTo(geo.Qi[0], geo.Qi[1], geo.hi[0], geo.hi[1]); g.stroke();
    g.strokeStyle = P[L.b].col(T); g.lineWidth = lwOf(P[L.b], B);
    g.beginPath(); g.moveTo(geo.hj[0], geo.hj[1]); g.quadraticCurveTo(geo.Qj[0], geo.Qj[1], geo.Sj[0], geo.Sj[1]); g.stroke();
  }
  for (const [L, geo] of G) {
    if (!geo.joined || !L.over) continue;
    const pts = pathOf(geo), len = polyLen(pts);
    for (const ov of L.over) {
      const f = seg(T, ov.t0, ov.t1); if (f <= 0) continue;
      const vis = 1 - seg(T, ov.f0 ?? 1e9, ov.f1 ?? 1e9 + 1); if (vis <= 0) continue;
      g.strokeStyle = mix(C.ink, C.sig, vis); g.lineWidth = lwOf(P[L.a], J[L.a]) + .6;
      strokePoly(ov.rev ? pts.slice().reverse() : pts, f * len);
    }
  }
  P.forEach((e, i) => {
    const j = J[i]; if (!j) return;
    let noL = false, noR = false;
    for (const L of Ls) { if (!engaged(L, T) || !J[L.a] || !J[L.b]) continue; if (L.a === i) noR = true; if (L.b === i) noL = true; }
    g.save(); g.globalAlpha = alpha * (e.alpha ? e.alpha(T) : 1); g.translate(e.x, e.y); g.rotate(e.rot || 0);
    figure({ x: 0, gy: 0, S: j.S, col: e.col(T), fill: e.fill(T), lwk: clamp(j.sc * 1.6), lws: e.lws, noL, noR }, j.p);
    g.restore();
  });
  g.restore();
  return { J, G };
}
function alongLink(geo, u) {
  const pts = pathOf(geo), len = polyLen(pts); let L = 0, target = clamp(u) * len;
  for (let i = 1; i < pts.length; i++) { const s = V.len(V.sub(pts[i], pts[i - 1]));
    if (L + s >= target) { const k = (target - L) / (s || 1); return L2D(pts[i - 1], pts[i], k); }
    L += s; }
  return pts[pts.length - 1];
}
function envelope(x, y, w, ang, grey, label, above = false) {
  const h = w * .68;
  g.save(); g.translate(x, y); g.rotate(ang);
  g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = w * .075;
  g.fillStyle = grey ? C.tint : C.paper; g.strokeStyle = grey ? C.mute : C.ink;
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * .08); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-w / 2 + w * .06, -h / 2 + h * .1); g.lineTo(0, h * .08); g.lineTo(w / 2 - w * .06, -h / 2 + h * .1); g.stroke();
  g.restore();
  if (label) text(label, x, above ? y - h / 2 - 14 : y + h / 2 + 30, { size: 22, w: 600, col: grey ? C.mute : C.ink, align: 'center', track: 2 });
}
let T_NOW = 0;
// screen text that slides up into place and leaves by fading
function hud(s, x, y, o, tin, tout = 1e9, dy = 16) {
  const a = eo(seg(T_NOW, tin, tin + .38)) * (1 - seg(T_NOW, tout, tout + .3));
  if (a <= 0) return;
  text(s, x, y + dy * (1 - eo(seg(T_NOW, tin, tin + .45))), { ...o, a });
}
function textW(s, size, w = 600, track = 0) { g.save(); g.font = `${w} ${size}px ${EN}`; g.letterSpacing = track + 'px'; const m = g.measureText(s).width; g.restore(); return m; }
function pill(s, cx, cy, a, solid = true, size = 30) {
  if (a <= 0) return;
  const w = textW(s, size, 600, 2) + 56, h = size * 2.1;
  g.save(); g.globalAlpha = a; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2);
  if (solid) { g.fillStyle = C.sig; g.fill(); } else { g.fillStyle = C.paper; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke(); }
  g.restore();
  text(s, cx, cy + size * .36, { size, w: 600, col: solid ? C.paper : C.ink, align: 'center', track: 2, a });
}
const M = 84;                                    // left margin

// ---------- people ----------
// 0 you (= your app), 1 your bank, 2 NPCI, 3 bhaiya's bank, 4 bhaiya (street only)
const GY1 = 1420, GY2 = 1380, S1_ = 460, S2_ = 440;
const XS = [170, 420, 670, 920];
const TX = [15.25, 16.05];                       // street → chain transition
const POP = [0.5, 19.98, 20.86, 22.02], BHAIYA_POP = 1.1;
const CL = [20.42, 21.30, 22.45];                // clasps: you–bank, bank–NPCI, NPCI–bhaiya's bank
const TIMEOUT = 34.72, RECLASP = 40.62;
const DEBIT = 23.52, SEND = 28.07, BACK = 53.3, END_TURN = 77.1;
const OVER = [46.1, 47.4];
const SHRUG = { la: -1.15, lb: -1.25, ra: 1.15, rb: 1.25 };
function target(i, t) {
  const p = idle(i * 3 + 1, t);
  const set = (q, u) => { for (const k in q) p[k] = lerp(p[k], q[k], u); };
  if (i === 0) {
    // holds the phone up (right arm) through the street shots
    const hold = ss(seg(t, 2.9, 3.4)) * (1 - ss(seg(t, 14.9, 15.4)));
    set({ ra: 1.05, rb: 1.35 }, hold);
    p.head += .16 * hold * (1 - bell(t, 8.0, 9.4));
    // "kahan?": a look across at bhaiya
    p.head -= .1 * bell(t, 8.0, 9.6);
    // Pending: shrug, looks from side to side
    set(SHRUG, bell(t, 35.8, 38.8));
    p.head += .16 * Math.sin((t - 35.8) * 4.5) * bell(t, 35.8, 38.8);
    // checks: three nods towards the bank
    for (const tc of [44.2, 44.8, 45.4]) { p.lean += .06 * bell(t, tc - .1, tc + .3); p.hy += .015 * bell(t, tc - .1, tc + .3); }
    // money back: a small hop
    const h = Math.sin(Math.PI * seg(t, BACK + .62, BACK + .9)); if (h > 0) { p.lfy = p.rfy = .05 * h; p.hy -= .05 * h; }
    p.hy += .03 * bell(t, BACK + .45, BACK + .64);
    // double pay: looks down, shoulders drop
    p.head += .3 * bell(t, 67.9, 69.6); p.hy += .02 * bell(t, 67.9, 69.6);
  }
  if (i === 4) {                                  // bhaiya: shrug + head shake "abhi aaya nahi"
    const u = bell(t, 6.4, 9.1); set(SHRUG, u);
    p.head += .14 * Math.sin((t - 6.4) * 9) * bell(t, 6.6, 8.4);
  }
  if (i === 1) {                                  // the bank: dips as it debits
    p.hy += .035 * bell(t, DEBIT - .15, DEBIT + .4); p.head += .1 * bell(t, DEBIT - .1, DEBIT + .5);
  }
  if (i === 3) { p.hy += .03 * bell(t, 31.1, 31.6); }                 // bhaiya's bank sends the reply
  if (i === 2) {                                  // NPCI swamped by checks
    const u = bell(t, OVER[0] + .2, 49.0);
    p.hy += .045 * u; p.lean -= .1 * u * (1 + .3 * Math.sin(t * 23)); p.head += .2 * u;
  }
  if (i >= 1 && i <= 3) {                         // the end: everyone turns to you
    const L = ss(seg(t, END_TURN + .06 * i, END_TURN + .5 + .06 * i));
    p.lean -= .1 * L; p.head -= .22 * L; p.hx -= .018 * L;
  }
  return p;
}
const SIM = simulate(5, target, -1.5, DUR + .5);
const chainX = (i, T) => i === 0 ? lerp(280, XS[0], eio(seg(T, TX[0], TX[1]))) : XS[i];
const youGY = T => lerp(GY1, GY2, eio(seg(T, TX[0], TX[1])));
const youS = T => lerp(S1_, S2_, eio(seg(T, TX[0], TX[1])));
const PEOPLE = [0, 1, 2, 3].map(i => {
  const e = { appear: POP[i], rot: 0, pose: T => SIM.at(T)[i] };
  Object.defineProperty(e, 'x', { get: () => chainX(i, T_NOW) });
  Object.defineProperty(e, 'y', { get: () => i === 0 ? youGY(T_NOW) : GY2 });
  Object.defineProperty(e, 'S', { get: () => i === 0 ? youS(T_NOW) : S2_ });
  if (i === 0) { e.col = () => C.sig; e.fill = () => C.sig; }
  else if (i === 2) { e.col = T => mix(C.ink, C.sig, ss(seg(T, 46.6, 47.0)) * (1 - ss(seg(T, 48.6, 49.2)))); e.fill = () => C.paper; }
  else { e.col = () => C.ink; e.fill = () => C.paper; }
  return e;
});
const BHAIYA = { x: 840, y: GY1, S: S1_, rot: 0, appear: BHAIYA_POP, pose: T => SIM.at(T)[4], col: () => C.ink, fill: () => C.paper,
  alpha: T => 1 - ss(seg(T, TX[0] - .1, TX[0] + .4)) };
const L1 = { a: 0, b: 1, c: CL[0], rel: TIMEOUT, sag: () => .17, over: [{ t0: 23.0, t1: DEBIT, f0: 29.3, f1: 29.9 }] };
const L2 = { a: 1, b: 2, c: CL[1], sag: () => .17, over: [{ t0: SEND, t1: SEND + .4, f0: 29.3, f1: 29.9 }] };
const L3 = { a: 2, b: 3, c: CL[2], sag: () => .17, over: [{ t0: SEND + .4, t1: SEND + .8, f0: 29.3, f1: 29.9 }] };
const L1b = { a: 0, b: 1, c: RECLASP, sag: () => .17, over: [{ t0: BACK, t1: BACK + .6, rev: true, f0: 60.5, f1: 61.2 }] };
const LINKS = [L1, L2, L3, L1b];

// ---------- world drawing ----------
function groundLine(T) {
  const tr = eio(seg(T, TX[0], TX[1]));
  const y = lerp(GY1, GY2, tr) + 40, x0 = lerp(110, 70, tr), x1Full = lerp(990, 1010, tr);
  const u = eio(seg(T, 0, .85));
  g.save(); g.lineCap = 'round'; g.strokeStyle = C.tint; g.lineWidth = LW;
  g.beginPath(); g.moveTo(x0, y); g.lineTo(lerp(x0, x1Full, u), y); g.stroke(); g.restore();
  // nodes between the people of the chain: grow at the clasp; red while money passes
  if (T > TX[0]) for (let k = 0; k < 3; k++) {
    const x = (XS[k] + XS[k + 1]) / 2, on = popS(T - CL[k], 20, .5); if (on <= 0) continue;
    const tp = k === 0 ? DEBIT - .25 : SEND + .2 + .4 * (k - 1);
    let red = ss(seg(T, tp - .02, tp + .08)) * (1 - ss(seg(T, 29.3, 29.9)));
    if (k === 0) red = Math.max(red, ss(seg(T, BACK + .25, BACK + .35)) * (1 - ss(seg(T, 60.5, 61.2))));
    g.beginPath(); g.arc(x, y, (8.5 + 4 * bell(T, tp - .02, tp + .3)) * on, 0, TAU); g.fillStyle = mix(C.tint, C.sig, red); g.fill();
  }
  // labels under the chain
  if (T > TX[0]) {
    const LAB = [['YOUR', 'APP'], ['YOUR', 'BANK'], ['NPCI', ''], ['BHAIYA’S', 'BANK']];
    LAB.forEach(([a, b], i) => {
      const t0 = Math.max(POP[i], TX[1]) + .2, k = eo(seg(T, t0, t0 + .4)); if (k <= 0) return;
      const yy = y + 62 + 12 * (1 - k);
      text(a, XS[i], yy, { size: 22, w: 600, col: i === 0 ? C.sig : C.mute, align: 'center', track: 3, a: k });
      if (b) text(b, XS[i], yy + 30, { size: 22, w: 600, col: i === 0 ? C.sig : C.mute, align: 'center', track: 3, a: k });
    });
  }
}
function street(T) {
  const a = 1 - ss(seg(T, TX[0] - .1, TX[0] + .4));
  if (a <= 0) return;
  // the shop counter in front of bhaiya
  const k = popS(T - 1.3, 14, .55);
  if (k > .01) {
    g.save(); g.globalAlpha = a; g.translate(840, GY1 + 40); g.scale(1, k);
    g.fillStyle = C.tint; g.strokeStyle = C.mute; g.lineWidth = 5; g.lineJoin = 'round';
    g.beginPath(); g.roundRect(-150, -150, 300, 150, 10); g.fill(); g.stroke();
    g.restore();
    text('KIRANA', 840, GY1 - 38, { size: 24, w: 600, col: C.mute, align: 'center', track: 5, a: a * ss(seg(T, 1.5, 1.9)) });
  }
}
// the big phone screen (S1–S2)
function phone(T) {
  const a = eo(seg(T, 4.25, 4.7)) * (1 - ss(seg(T, TX[0] - .2, TX[0] + .3)));
  if (a <= 0) return;
  const cx = 540, cy = 760 + 30 * (1 - a), w = 330, h = 500;
  g.save(); g.globalAlpha = a; g.lineJoin = 'round';
  g.fillStyle = C.paper; g.strokeStyle = C.ink; g.lineWidth = 7;
  g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, 46); g.fill(); g.stroke();
  g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 34, cy - h / 2 + 30); g.lineTo(cx + 34, cy - h / 2 + 30); g.stroke();
  g.restore();
  text('PAID TO', cx, cy - 150, { size: 20, w: 600, col: C.mute, align: 'center', track: 3, a });
  text('Kirana Store', cx, cy - 112, { size: 30, w: 500, col: C.ink, align: 'center', a });
  text('₹500', cx, cy + 4, { size: 104, w: 600, col: C.ink, align: 'center', track: -2, a });
  const pa = a * eo(seg(T, 5.7, 6.0));
  pill('PENDING', cx, cy + 112, pa, true, 28);
  for (let i = 0; i < 3; i++) { const b = .35 + .65 * (.5 + .5 * Math.sin(T * 6 - i * .9));
    g.save(); g.globalAlpha = pa * b; g.fillStyle = C.mute; g.beginPath(); g.arc(cx - 30 + 30 * i, cy + 190, 8, 0, TAU); g.fill(); g.restore(); }
}
// S2: the reply from bhaiya's side flies back towards the phone, and drops halfway
function lostReply(T) {
  if (T < 12.5 || T > TX[0] + .3) return;
  const a = 1 - ss(seg(T, TX[0] - .2, TX[0] + .3));
  const A = [800, 1090], B = [560, 1060], ctl = [680, 930];
  const u = eio(seg(T, 12.6, 13.5)), DROP = 13.4;
  g.save(); g.globalAlpha = a;
  if (T < DROP) { const p = qpt(A, ctl, B, Math.min(u, .55) * 1.0); envelope(p[0], p[1], 76, -.1, false); }
  else { const p0 = qpt(A, ctl, B, .55), v = clamp((T - DROP) / .55), y1 = GY1 + 40 - 26;
    const x = p0[0] + 26 * v, y = lerp(p0[1], y1, v * v), ang = .4 * v + .25 * Math.sin(v * 7) * (1 - v);
    envelope(x, y, 76, ang, T > DROP + .5, T > DROP + .6 ? 'REPLY' : null); }
  g.restore();
}
// S4: bhaiya's bank answers "OK"; the reply crawls back, the 15 s run out, the hand lets go, the reply drops
function replyChain(T, G) {
  if (T < 31.3 || T > 40.2) return;
  const geo = L => { const it = G.find(([x]) => x === L); return it ? it[1] : null; };
  const a = 1 - ss(seg(T, 39.6, 40.2));
  let pos = null, grey = false, ang = 0;
  if (T < 32.4) { const g3 = geo(L3); if (g3) pos = alongLink(g3, 1 - eio(seg(T, 31.4, 32.4))); }
  else if (T < 33.9) { const g2 = geo(L2); if (g2) pos = alongLink(g2, 1 - seg(T, 32.4, 33.9)); }
  else if (T < TIMEOUT) { const g1 = geo(L1); if (g1) pos = alongLink(g1, 1 - .5 * seg(T, 33.9, TIMEOUT)); }
  else {
    const x0 = (XS[0] + XS[1]) / 2, y0 = GY2 - S2_ * .5, y1 = GY2 + 40 - 26, v = clamp((T - TIMEOUT) / .5);
    pos = [x0 + 20 * v, lerp(y0, y1, v * v)]; ang = .4 * v + .25 * Math.sin(v * 7) * (1 - v); grey = T > TIMEOUT + .45;
  }
  if (pos) { g.save(); g.globalAlpha = a; envelope(pos[0], pos[1] - (T < TIMEOUT ? 34 : 0), 64, ang, grey, T < TIMEOUT && T > 31.5 ? 'OK' : (grey ? 'LATE' : null), T < TIMEOUT); g.restore(); }
}
// small "?" pings: status checks from your app to your bank, then the flood into NPCI
function pings(T, G) {
  const it = G.find(([x]) => x === L1b); const geo = it ? it[1] : null;
  [44.2, 44.8, 45.4].forEach(tc => {
    const u = seg(T, tc, tc + .45); if (u <= 0 || u >= 1 || !geo) return;
    const p = alongLink(geo, eio(u)); qmark(p[0], p[1] - 44, 1);
  });
  if (T > OVER[0] && T < OVER[1] + .6) {
    const tgt = [XS[2], GY2 - S2_ * .95], r = mulberry(7);
    for (let i = 0; i < 18; i++) {
      const side = i % 2 ? 1 : -1, sx = side < 0 ? -40 : 1120, sy = 980 + r() * 420, t0 = OVER[0] + r() * 1.1, u = seg(T, t0, t0 + .55);
      if (u <= 0 || u >= 1) continue;
      const k = eio(u); qmark(lerp(sx, tgt[0], k), lerp(sy, tgt[1], k) - 60 * Math.sin(Math.PI * k), 1 - .4 * k);
    }
  }
}
function qmark(x, y, a) {
  g.save(); g.globalAlpha = a; g.fillStyle = C.paper; g.strokeStyle = C.ink; g.lineWidth = 4;
  g.beginPath(); g.arc(x, y, 24, 0, TAU); g.fill(); g.stroke(); g.restore();
  text('?', x, y + 11, { size: 32, w: 600, col: C.ink, align: 'center', a });
}
// the Pending / ₹500 BACK pill above your head
function youPill(T, J) {
  const j = J[0]; if (!j) return;
  const top = j.head[1] - GEO.headR * j.S - 56;
  const a1 = eo(seg(T, 38.1, 38.45)) * (1 - ss(seg(T, BACK + .5, BACK + .7)));
  pill('PENDING', XS[0], top + 10 * (1 - a1), a1, true, 26);
  const a2 = eo(seg(T, BACK + .6, BACK + .95)) * (1 - ss(seg(T, 60.8, 61.2)));
  pill('₹500 BACK', XS[0] + 30, top + 10 * (1 - a2), a2, false, 26);
}

// ---------- screen text per shot ----------
const BIG = { size: 78, w: 600, track: -2 }, MID = { size: 40, w: 500, col: C.mute }, CAPS = { size: 22, w: 600, col: C.mute, track: 3 };
function header(T) {
  const a = eo(seg(T, .2, .6));
  text('ROZ KA BUG', M, 112, { ...CAPS, a });
  text('· 01', M + textW('ROZ KA BUG', 22, 600, 3) + 10, 112, { ...CAPS, col: C.sig, a });
  text('DEBUG DIARIES', 1080 - M, 112, { ...CAPS, align: 'right', a });
}
function hudS1(T) {
  hud('₹500 sent.', M, 250, BIG, .66, 8.05);
  hud('Money debited.', M, 344, { ...BIG, col: C.sig }, 3.32, 8.05);
  hud('“Abhi aaya nahi.”', 1080 - M, 905, { size: 34, w: 500, col: C.ink, align: 'right' }, 7.0, 9.3, 16);
  hud('So where did', M, 250, BIG, 8.27, 10.75);
  hud('the money go?', M, 344, { ...BIG, col: C.sig }, 8.4, 10.75);
}
function hudS2(T) {
  hud('THE REAL BUG', M, 210, CAPS, 9.4, TX[0] - .3);
  const B2 = { size: 68, w: 600, track: -2 };
  hud('The money didn’t', M, 282, B2, 10.99, TX[0] - .3);
  hud('go anywhere.', M, 362, B2, 11.1, TX[0] - .3);
  hud('Its reply got lost.', M, 442, { ...B2, col: C.sig }, 12.6, TX[0] - .3);
}
function hudS3(T) {
  const out = 29.2;
  hud('Your ₹500 passes', M, 250, BIG, 15.9, 22.85);
  hud('through 4 hands.', M, 344, BIG, 16.05, 22.85);
  hud('STEP 1 · YOUR BANK', M, 210, CAPS, 23.0, out);
  hud('Debit', M, 300, BIG, 23.1, out);
  hud('−₹500', M, 470, { size: 150, w: 600, col: C.sig, track: -4 }, DEBIT, out, 22);
  hud('from your account', M, 530, MID, DEBIT + .1, out);
  hud('then it’s sent on →', M, 640, { size: 40, w: 500, col: C.ink }, SEND, out);
}
function hudS4(T) {
  const out = 48.75;
  // the reply window
  hud('EVERY BANK MUST REPLY IN', M, 210, CAPS, 29.45, 39.9);
  const cd = T < 33.3 ? 15 : Math.max(0, Math.ceil(15 * (1 - seg(T, 33.3, TIMEOUT)) - 1e-6));
  const tcol = T >= TIMEOUT ? C.sig : C.ink;
  if (T < TIMEOUT) hud(cd + ' s', M - 6, 380, { size: 170, w: 600, col: tcol, track: -5 }, 29.55, 39.9, 22);
  else hud('Timeout', M - 4, 380, { size: 150, w: 600, col: C.sig, track: -4 }, TIMEOUT, 39.9, 0);
  hud('Did it arrive? The app can’t tell.', M, 470, { size: 40, w: 500, col: C.ink }, 35.9, 39.9);
  hud('So it shows Pending.', M, 524, { size: 40, w: 500, col: C.sig }, 38.13, 39.9);
  // status checks
  hud('THEN THE APP CHECKS', M, 210, CAPS, 40.44, out);
  hud('Status?', M, 300, BIG, 40.55, out);
  hud('1st check after', M, 390, MID, 42.02, out);
  hud('90 s', M + textW('1st check after ', 40, 500) + 4, 390, { size: 40, w: 600, col: C.ink }, 42.02, out);
  hud('max 3 checks in 2 hours', M, 444, MID, 44.16, out);
  [44.2, 44.8, 45.4].forEach((tc, i) => {
    const a = eo(seg(T, 44.16, 44.5)) * (1 - seg(T, out, out + .3)); if (a <= 0) return;
    const x = M + i * 70, y = 486, on = ss(seg(T, tc + .4, tc + .55));
    g.save(); g.globalAlpha = a; g.lineWidth = 4; g.strokeStyle = C.ink; g.fillStyle = mix(C.paper, C.ink, on);
    g.beginPath(); g.roundRect(x, y, 48, 48, 10); g.fill(); g.stroke(); g.restore();
    if (on > .5) text('✓', x + 24, y + 36, { size: 32, w: 600, col: C.paper, align: 'center', a });
  });
  hud('Too many checks once', M, 650, { size: 46, w: 600, col: C.ink, track: -1 }, 46.1, out);
  hud('took UPI down.', M, 706, { size: 46, w: 600, col: C.sig, track: -1 }, 46.25, out);
  hud('NPCI circular, 26 Apr 2025 · first check after 90 s, max 3', M, 756, { size: 20, w: 500, col: C.mute, track: .5 }, 46.4, out);
}
function ledger(T) {
  const tin = 50.96, out = 55.2, a = eo(seg(T, tin, tin + .45)) * (1 - seg(T, out, out + .3)); if (a <= 0) return;
  const cards = [{ x: M, title: 'YOUR BANK', row: '−₹500', note: 'debited', red: false }, { x: 562, title: 'BHAIYA’S BANK', row: '—', note: 'not received', red: true }];
  cards.forEach((c, i) => {
    const k = eo(seg(T, tin + i * .15, tin + i * .15 + .45)) * (1 - seg(T, out, out + .3)), y = 400 + 18 * (1 - k);
    g.save(); g.globalAlpha = k; g.lineWidth = 4; g.strokeStyle = C.ink; g.fillStyle = C.paper; g.lineJoin = 'round';
    g.beginPath(); g.roundRect(c.x, y, 434, 260, 22); g.fill(); g.stroke(); g.restore();
    text(c.title, c.x + 30, y + 52, { ...CAPS, a: k });
    text('ID 4821', c.x + 30, y + 118, { size: 30, w: 500, col: C.mute, a: k });
    text(c.row, c.x + 30, y + 190, { size: 64, w: 600, col: C.ink, track: -1, a: k });
    const nk = k * eo(seg(T, 52.0 + i * .3, 52.4 + i * .3));
    text((c.red ? '✗ ' : '✓ ') + c.note, c.x + 404, y + 118, { size: 26, w: 600, col: c.red ? C.sig : C.ink, align: 'right', a: nk });
  });
  // matching line between the two IDs
  const mu = eio(seg(T, 51.6, 52.1)) * a;
  if (mu > 0) { g.save(); g.globalAlpha = a; g.strokeStyle = C.mute; g.lineWidth = 3; g.setLineDash([2, 10]); g.lineCap = 'round';
    g.beginPath(); g.moveTo(M + 230, 570); g.lineTo(lerp(M + 230, 562 + 18, mu), 570); g.stroke(); g.restore(); }
}
function hudS5(T) {
  hud('THE FIX', M, 210, CAPS, 49.15, 55.2);
  hud('Reconciliation', M, 300, BIG, 49.25, 55.2);
  ledger(T);
  hud('+₹500 back to you', M, 760, { size: 46, w: 600, col: C.sig, track: -1 }, BACK + .6, 55.2);
  // RBI rule
  const out = 61.1;
  hud('SHOP PAYMENT STUCK? RBI RULE', M, 210, CAPS, 55.5, out);
  hud('5 days', M - 6, 400, { size: 170, w: 600, col: C.sig, track: -5 }, 55.6, out, 22);
  hud('to reverse it, at most.', M, 470, { size: 40, w: 500, col: C.ink }, 55.9, out);
  hud('Late? The bank pays you', M, 580, MID, 57.2, out);
  hud('₹100 a day.', M, 644, { size: 56, w: 600, col: C.ink, track: -1 }, 57.35, out);
  hud('RBI circular, 20 Sep 2019 · T+5 for merchant payments (T+1 to a person)', M, 700, { size: 20, w: 500, col: C.mute, track: .3 }, 57.6, out);
  // don't pay twice
  const out2 = 69.25;
  hud('Don’t pay', M, 300, BIG, 61.38, out2);
  hud('twice in a hurry.', M, 394, { ...BIG, col: C.sig }, 61.5, out2);
  const tags = [[63.74, 'ID 4821', 'PENDING', false], [65.2, 'ID 4822', 'NEW PAYMENT', true]];
  tags.forEach(([t0, id, st, red], i) => {
    const k = eo(seg(T, t0, t0 + .45)) * (1 - seg(T, out2, out2 + .3)); if (k <= 0) return;
    const x = M + i * 470, y = 470 + 18 * (1 - k);
    g.save(); g.globalAlpha = k; g.lineWidth = 4; g.strokeStyle = red ? C.sig : C.ink; g.fillStyle = C.paper; g.lineJoin = 'round';
    g.beginPath(); g.roundRect(x, y, 440, 190, 22); g.fill(); g.stroke(); g.restore();
    text(id, x + 28, y + 60, { size: 30, w: 500, col: C.mute, a: k });
    text('−₹500', x + 28, y + 140, { size: 64, w: 600, col: red ? C.sig : C.ink, track: -1, a: k });
    text(st, x + 412, y + 60, { size: 20, w: 600, col: red ? C.sig : C.mute, align: 'right', track: 2, a: k });
  });
  hud('= −₹1,000', M - 4, 800, { size: 110, w: 600, col: C.sig, track: -3 }, 67.91, out2, 22);
}
function hudS6(T) {
  hud('Pending?', M, 300, BIG, 69.46, 75.0);
  hud('The money isn’t lost.', M, 394, BIG, 72.45, 75.0);
  hud('Just its news is stuck.', M, 488, { ...BIG, col: C.sig }, 73.86, 75.0);
  hud('YOUR TURN', M, 210, CAPS, 75.36, 1e9);
  hud('Now the UPI', M, 300, BIG, 75.4, 1e9);
  hud('app is yours.', M, 394, BIG, 75.5, 1e9);
  const opt = [['A', 'Let them pay again'], ['B', 'Ask them to wait']];
  opt.forEach(([l, s], i) => {
    const t0 = 77.3 + i * .35, k = eo(seg(T, t0, t0 + .45)); if (k <= 0) return;
    const y = 470 + i * 130 + 18 * (1 - k);
    g.save(); g.globalAlpha = k; g.lineWidth = 4; g.strokeStyle = C.ink; g.fillStyle = C.paper;
    g.beginPath(); g.roundRect(M, y, 912, 104, 52); g.fill(); g.stroke();
    g.fillStyle = i ? C.ink : C.sig; g.beginPath(); g.arc(M + 52, y + 52, 34, 0, TAU); g.fill(); g.restore();
    text(l, M + 52, y + 66, { size: 38, w: 600, col: C.paper, align: 'center', a: k });
    text(s, M + 110, y + 66, { size: 40, w: 500, col: C.ink, a: k });
  });
  hud('Comment karo ↓', M, 800, { size: 40, w: 600, col: C.sig }, 80.33, 1e9);
}
// subtitles: bottom-left, a 4 px accent bar at the margin, no box; wrapped to two lines at most
function wrap(s, size, maxW) {
  const words = s.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (textW(t, size, 500) > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}
function drawSubs(T) {
  const s = SUBS.find(s => T >= s.t0 && T < s.t1); if (!s) return;
  const a = ss(seg(T, s.t0, s.t0 + .12)) * (1 - ss(seg(T, s.t1 - .12, s.t1)));
  const keep = TXT; TXT = null;
  const L = wrap(s.s, 38, 880), y0 = 1712 - (L.length - 1) * 50;
  g.save(); g.fillStyle = C.sig; g.globalAlpha = a; g.fillRect(M, y0 - 36, 5, 48 + (L.length - 1) * 50); g.restore();
  L.forEach((l, i) => text(l, M + 26, y0 + i * 50, { size: 38, w: 500, col: C.ink, a }));
  TXT = keep;
}

// ---------- render ----------
function render(T) {
  T_NOW = T;
  paper();
  // a very slow push inside each shot (the frame never jumps)
  const z = 1 + .012 * Math.sin(T * .09);
  g.save(); g.setTransform(z, 0, 0, z, 540 - 540 * z, 1100 - 1100 * z);
  groundLine(T);
  if (T < TX[0] + .5) drawGroup([BHAIYA], [], T);
  street(T);
  const { J, G } = drawGroup(PEOPLE, LINKS, T);
  // the street shot shows only you and bhaiya: the chain people pop up later
  if (T < TX[1] + .2) { const j = J[0]; if (j && T > 2.9 && T < 15.4) {           // the small phone in your hand
    const h = j.aR[1], a = ss(seg(T, 3.0, 3.3)) * (1 - ss(seg(T, 14.9, 15.3)));
    g.save(); g.globalAlpha = a; g.translate(h[0], h[1] - 18); g.rotate(.15); g.fillStyle = C.paper; g.strokeStyle = C.sig; g.lineWidth = 6;
    g.beginPath(); g.roundRect(-20, -34, 40, 68, 9); g.fill(); g.stroke(); g.restore(); } }
  phone(T); lostReply(T);
  replyChain(T, G); pings(T, G); youPill(T, J);
  g.restore();
  header(T);
  if (T < 10.9) hudS1(T);
  if (T >= 9.3 && T < TX[1]) hudS2(T);
  if (T >= 15.6 && T < 29.6) hudS3(T);
  if (T >= 29.4 && T < 49.1) hudS4(T);
  if (T >= 49.1 && T < 69.6) hudS5(T);
  if (T >= 69.4) hudS6(T);
  drawSubs(T);
}

// ---------- sound events (mix.py reads events.json) ----------
function events() {
  const E = [];
  E.push({ t: 0, type: 'line', d: .85 });
  E.push({ t: POP[0], type: 'pop', pan: -.6 }); E.push({ t: BHAIYA_POP, type: 'pop', pan: .55 });
  E.push({ t: 5.72, type: 'pending' });
  E.push({ t: 6.5, type: 'shrug', pan: .5 });
  E.push({ t: 13.4, type: 'drop', pan: .1 });
  E.push({ t: TX[0], type: 'whoosh', d: .8 });
  for (let i = 1; i < 4; i++) E.push({ t: POP[i], type: 'pop', pan: (XS[i] - 540) / 540 });
  CL.forEach((c, k) => { E.push({ t: c - .3, type: 'reach' }); E.push({ t: c, type: 'clasp', k, pan: ((XS[k] + XS[k + 1]) / 2 - 540) / 540 }); });
  E.push({ t: 23.0, type: 'pulse', d: .5 }); E.push({ t: DEBIT, type: 'debit' });
  E.push({ t: SEND, type: 'pulse', d: .8 }); E.push({ t: SEND + .2, type: 'node', k: 1 }); E.push({ t: SEND + .6, type: 'node', k: 2 });
  E.push({ t: 31.4, type: 'reply' });
  for (let s = 14; s >= 0; s--) E.push({ t: 33.3 + (TIMEOUT - 33.3) * (15 - s) / 15, type: 'tick', k: s });
  E.push({ t: TIMEOUT, type: 'timeout' }); E.push({ t: TIMEOUT + .5, type: 'drop', pan: -.3 });
  E.push({ t: 38.13, type: 'pending' });
  E.push({ t: RECLASP - .3, type: 'reach' }); E.push({ t: RECLASP, type: 'clasp', k: 0, pan: -.4 });
  [44.2, 44.8, 45.4].forEach((t, k) => E.push({ t, type: 'ping', k }));
  for (let i = 0; i < 18; i++) E.push({ t: OVER[0] + i * .065, type: 'swarm', k: i, pan: i % 2 ? .7 : -.7 });
  E.push({ t: 46.6, type: 'overload' });
  E.push({ t: 49.15, type: 'chord', k: 1 });
  E.push({ t: 50.96, type: 'card' }); E.push({ t: 51.11, type: 'card' }); E.push({ t: 52.0, type: 'tickok' }); E.push({ t: 52.3, type: 'miss' });
  E.push({ t: BACK, type: 'pulse', d: .6 }); E.push({ t: BACK + .62, type: 'refund' });
  E.push({ t: 55.6, type: 'big' }); E.push({ t: 57.35, type: 'coin' });
  E.push({ t: 61.38, type: 'chord', k: 2 });
  E.push({ t: 63.74, type: 'card' }); E.push({ t: 65.2, type: 'card' }); E.push({ t: 67.91, type: 'double' });
  E.push({ t: 69.46, type: 'chord', k: 3 });
  E.push({ t: 75.36, type: 'chord', k: 4 });
  E.push({ t: 77.3, type: 'opt' }); E.push({ t: 77.65, type: 'opt' });
  E.push({ t: END_TURN, type: 'turn' });
  E.push({ t: 80.33, type: 'end' });
  return E.sort((a, b) => a.t - b.t);
}

window.render = render;
window.EV = events();
window.SUBS = SUBS;
window.TEXTS = t => { TXT = []; window.render(t); const o = TXT; TXT = null; return o.filter(o => o.x1 > 0 && o.x0 < W && o.y1 > 0 && o.y0 < H); };
FONTS_READY.then(() => { window.render(0); window.READY = true; });
})();
