# Debug Diaries #046 — score + foley + voice (numpy). precise-mechanism sound palette: struck/plucked pitched percussion
# (marimba, glockenspiel, vibraphone-ish) over a light pizzicato bass at 100 bpm; tremolo strings only in the break
# (crash → fix); near-silences before the crash and before the filter lifts; foley from the mechanism: three-part metal
# ticks on the gear beat, a tooth-rate gear buzz following the speed curve, a metallic swish on the section cut, brass
# clacks when parts land, a route-chip rush for the flood. Voice on top, bed ~15 dB under and ducked.
import json, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
N = int(DUR * SR); bed = np.zeros(N); fx = np.zeros(N); rng = np.random.default_rng(46)
def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i < 0 or i >= N: return
    j = min(N, i + len(sig)); buf[i:j] += gain * sig[:j - i]
tt = lambda d: np.arange(int(d * SR)) / SR
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def marimba(f, d=.6):
    x = tt(d); return (np.sin(2 * np.pi * f * x) + .25 * np.sin(2 * np.pi * f * 4 * x) * np.exp(-x / .03)) * np.exp(-x / .18)
def glock(f, d=1.0):
    x = tt(d); return (np.sin(2 * np.pi * f * x) + .4 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x / .2)) * np.exp(-x / .5)
def pizz(f, d=.5):
    x = tt(d); return np.tanh(2 * np.sin(2 * np.pi * f * x)) * np.exp(-x / .12)
def noise(d, dec): x = tt(d); return rng.standard_normal(len(x)) * np.exp(-x / dec)
def lp(s, k=6): return np.convolve(s, np.ones(k) / k, 'same')
T = {'follow': 18.84, 'crash': 38.061, 'removed': 46.086, 'rollback': 64.176, 'restart': 65.607}
def speed(t):
    e = lambda a, b: np.clip((t - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((t - a) / (b - a), 0, 1))
    if t < T['follow']: return 0
    if t < T['crash']: return .22 * e(T['follow'], T['follow'] + .8)
    if t < T['restart']: return .22 * (1 - e(T['crash'], T['crash'] + .7))
    return .22 * e(T['restart'], T['restart'] + 1.4)
# --- score (100 bpm) ---
b = 60 / 100
MAJ = [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]]   # D  Bm  G  A
MIN = [[62, 65, 69], [58, 62, 65], [55, 58, 62], [57, 61, 64]]   # Dm Bb Gm A
k = 0
while k * b / 2 < DUR - 2:
    t = k * b / 2; bar = int(t / (4 * b)); brk = T['crash'] <= t < T['rollback']
    quiet = (37.3 <= t < 38.06) or (45.5 <= t < 46.1)
    ch = (MIN if brk else MAJ)[bar % 4]; step = k % 8
    if not quiet:
        if step % 2 == 0: add(bed, pizz(mid(ch[0] - 24)), t, .45)
        if not brk or step in (0, 3, 6):
            add(bed, marimba(mid(ch[[0, 1, 2, 1, 2, 0, 1, 2][step]] + 12)), t, .22 if t > 8 else .14)
        if step == 0 and t > T['restart']: add(bed, glock(mid(ch[2] + 24)), t, .12)
    k += 1
# tremolo strings in the break
x = tt(T['rollback'] - T['crash']); trem = np.zeros(len(x))
for m in (50, 57, 62):
    trem += np.sin(2 * np.pi * mid(m) * x + .3 * np.sin(2 * np.pi * 5 * x))
trem *= (.55 + .45 * np.sin(2 * np.pi * 9 * x)) * np.clip(x / 2, 0, 1) * np.clip((x[-1] - x) / 1.5, 0, 1)
add(bed, lp(trem, 10), T['crash'] + .4, .09)
# --- gear foley from the speed curve: buzz + ticks on the beat ---
ts = np.arange(N) / SR; sp = np.array([speed(v) for v in ts[::480]]); sp = np.interp(ts, ts[::480], sp)
ph = np.cumsum(sp * 24 * 4) / SR  # tooth rate
buzz = np.sign(np.sin(2 * np.pi * ph)) * (sp / .22) * .04
fx += lp(buzz, 30)
tick = np.concatenate([noise(.004, .001) * .6, np.zeros(int(.012 * SR)), noise(.004, .001), np.zeros(int(.01 * SR)), noise(.006, .002) * .7])
t = 0.0
while t < DUR:
    if speed(t) > .05: add(fx, tick, t, .25 * speed(t) / .22)
    t += b
NOTES = [69, 71, 74, 76, 74, 78, 81, 86, 81, 86]
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'fall':
        x = tt(.5); add(fx, np.sin(2 * np.pi * (300 - 380 * x) * x) * np.exp(-x / .2), t, .22); add(fx, noise(.03, .008), t + .45, .3)
    elif ty == 'pull': add(fx, lp(noise(.6, .25), 20), t, .3)
    elif ty == 'num': add(fx, glock(mid(81)), t, .18)
    elif ty == 'dye': add(fx, glock(mid(74)), t, .16); add(fx, glock(mid(78)), t + .12, .12)
    elif ty == 'note': add(fx, glock(mid(NOTES[e.get('n', 0) % len(NOTES)])), t, .16)
    elif ty == 'swish':
        x = tt(.45); add(fx, lp(noise(.45, .2)) * np.sin(2 * np.pi * 3000 * x) * .5, t, .25)
    elif ty == 'clack': add(fx, noise(.02, .005), t, .5); add(fx, marimba(mid(57), .3), t, .3)
    elif ty == 'tick': add(fx, tick, t, .5)
    elif ty == 'crash':
        add(fx, noise(.9, .3), t, .45); x = tt(1.2); add(fx, np.sin(2 * np.pi * 55 * x) * np.exp(-x / .5), t, .6)
    elif ty == 'strike': add(fx, lp(noise(.25, .08), 3), t, .3)
    elif ty == 'lift': x = tt(.6); add(fx, lp(noise(.6, .3), 40) * (1 - np.exp(-x / .1)), t, .35); add(fx, marimba(mid(62), .4), t + .5, .3)
    elif ty == 'flood':
        d = e.get('d', 15); x = tt(d); r = lp(rng.standard_normal(len(x)), 12) * np.clip(x / .8, 0, 1) * np.clip((d - x) / .6, 0, 1)
        clicks = np.zeros(len(x)); idx = rng.integers(0, len(x), int(d * 70)); clicks[idx] = rng.uniform(.3, 1, len(idx))
        add(fx, r * .5 + lp(clicks, 2) * .8, t, .22)
    elif ty == 'slide': add(fx, lp(noise(.25, .1), 8), t, .25)
    elif ty == 'land': add(fx, noise(.03, .01), t + .55, .5); add(fx, pizz(mid(38), .8), t + .55, .5)
vo = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', '046', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64); v = v / (np.abs(v).max() + 1e-9) * .9
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
w = int(.05 * SR); en = np.sqrt(np.convolve(voice ** 2, np.ones(w) / w, 'same')); duck = 1 - .55 * np.clip(en / .08, 0, 1)
duck = np.convolve(duck, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')
rv = np.sqrt(np.mean(voice[np.abs(voice) > 1e-4] ** 2)); rb = np.sqrt(np.mean(bed ** 2)) + 1e-9; rf = np.sqrt(np.mean(fx ** 2)) + 1e-9
bed *= (rv / rb) * 10 ** (-15 / 20); fx *= (rv / rf) * 10 ** (-13 / 20)
fade = np.clip((DUR - np.arange(N) / SR) / 1.5, 0, 1)
mix = voice + (bed + fx) * duck * fade
mix = np.tanh(mix * 1.1) / np.tanh(1.1); mix /= max(1.0, np.abs(mix).max() / .9)
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.stack([mix, mix], 1) * 32767).astype(np.int16).tobytes())
print('mix.wav', DUR)
