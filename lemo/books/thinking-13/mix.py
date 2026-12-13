# One Page · Thinking, Fast and Slow · EP 13 — sound (chalkboard style §7): voice first; chalk foley synthesised per
# stroke from the page's `chalk` events (band-passed grit, accent chalk softer and duller), a felt pass for the one wipe,
# very low room tone; sparse plucked nylon + marimba + pizzicato bass in D, ducked ~17 dB under the voice.
# usage: python3 mix.py   (reads events.json and ../../../content/books/thinking-13/voice.wav, writes mix.wav)
import json, os, subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR, EV = ev['dur'], ev['ev']
N = int(DUR * SR)
rng = np.random.default_rng(7)
tt = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def add(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= len(buf) or i < 0: return
    x = x[: len(buf) - i]
    buf[i:i + len(x), 0] += x * g * np.sqrt((1 - pan) / 2) * 1.414
    buf[i:i + len(x), 1] += x * g * np.sqrt((1 + pan) / 2) * 1.414

def onepole(x, a):            # simple low-pass, a in (0,1): higher = darker
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc = acc * a + x[i] * (1 - a); y[i] = acc
    return y

def bandnoise(n, lo_a, hi_a):  # crude band-pass: low-pass minus a darker low-pass
    w = rng.standard_normal(n)
    return onepole(w, lo_a) - onepole(w, hi_a)

# ── pre-baked chalk grit (one long band-passed noise, sliced per stroke for speed)
GRIT = bandnoise(SR * 4, .35, .93); GRIT /= np.abs(GRIT).max()
GRIT_DULL = onepole(GRIT, .7); GRIT_DULL /= np.abs(GRIT_DULL).max()

def chalk(d, ln, dull):
    n = max(int(d * SR), 400); src = GRIT_DULL if dull else GRIT
    o = rng.integers(0, len(src) - n - 1); x = src[o:o + n].copy()
    t = np.arange(n) / SR
    am = 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * (18 + rng.random() * 14) * t + rng.random() * 6))  # skipping over the grain
    env = np.minimum(1, t / .006) * np.minimum(1, (n / SR - t) / .02)
    tap = np.zeros(n); k = min(n, int(.012 * SR)); tap[:k] = rng.standard_normal(k) * np.exp(-np.arange(k) / (.002 * SR))
    lvl = min(1.0, .35 + ln / 400)
    return (x * am * env + tap * .6) * lvl

def pluck(m, d=2.2, v=.5, bright=.5):          # Karplus–Strong nylon string
    f = hz(m); L = int(SR / f); n = int(d * SR)
    buf = rng.uniform(-1, 1, L); buf = onepole(buf, 1 - bright); y = np.empty(n)
    for i in range(n):
        y[i] = buf[i % L]; j = (i + 1) % L; buf[i % L] = .996 * .5 * (buf[i % L] + buf[j])
    return y * v

def marimba(m, d=.9, v=.4):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 30)
    return y * np.minimum(1, t / .002) * v

def pizz(m, d=.8, v=.5):
    t = tt(d); f = hz(m)
    y = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 5)
    return y * np.minimum(1, t / .004) * v

sfx = np.zeros((N, 2)); mus = np.zeros((N, 2))
# chalk
for e in EV:
    if e['type'] == 'chalk':
        dull = e.get('color') == 'yellow'
        add(sfx, chalk(e['d'], e['len'], dull), e['t'], .16 if dull else .2, rng.uniform(-.3, .3))
    if e['type'] == 'wipe':                       # felt pass: dark noise swell
        n = int(e['d'] * SR); x = onepole(rng.standard_normal(n), .9); t = np.arange(n) / n
        add(sfx, x / np.abs(x).max() * np.sin(np.pi * t) ** .7 * (1 + .3 * np.sin(2 * np.pi * 3 * t)), e['t'], .35)
# room tone
room = onepole(rng.standard_normal(N), .985); room /= np.abs(room).max(); sfx[:, 0] += room * .012; sfx[:, 1] += room * .012

# music: D major-ish, two notes a second, changes on each board; quiet, mostly between lines
prog = [(0, [50, 57, 62, 66]), (8.024, [55, 59, 62, 67]), (23.415, [52, 57, 61, 64]), (30.939, [47, 54, 59, 62]),
        (45.219, [55, 59, 62, 66]), (53.762, [50, 57, 62, 66])]
for k, (t0, ch) in enumerate(prog):
    t1 = prog[k + 1][0] if k + 1 < len(prog) else DUR - 1.5
    add(mus, pizz(ch[0] - 12, 1.2, .5), t0, .8)
    add(mus, pluck(ch[2] + 12, 2.5, .5, .55), t0 + .02, .5, -.2)
    t = t0 + .5; i = 0
    while t < t1 - .2:
        add(mus, marimba(ch[(i * 2 + 1) % 4] + 12, .8, .25), t, .55, .25 if i % 2 else -.25)
        if i % 4 == 2: add(mus, pizz(ch[0] - 12, .8, .35), t, .7)
        t += .5; i += 1
# the twenty-farmer tally and the wipe each get a plucked note; the closing chord at the end
add(mus, pluck(74, 2.0, .45, .6), 16.7, .6, .2)
add(mus, pluck(69, 2.5, .45, .5), 34.6, .6, -.1)
for j, m in enumerate([62, 66, 69, 74]): add(mus, pluck(m, 3.5, .4, .5), 59.4 + j * .09, .6, -.3 + j * .2)

# voice
vpath = os.path.join(HERE, '../../../content/books/thinking-13/voice.wav')
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', vpath, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
v = np.frombuffer(raw, np.float32).astype(np.float64)
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
# duck: music env down ~17 dB while the voice is speaking (smoothed RMS)
win = int(.05 * SR); rms = np.sqrt(np.convolve(voice ** 2, np.ones(win) / win, 'same'))
speaking = (rms > .01).astype(float)
sm = onepole(np.repeat(speaking[::480], 480)[:N], .9993)
duck = 1 - (1 - 10 ** (-17 / 20)) * np.clip(sm * 1.4, 0, 1)
mus *= duck[:, None]
mus *= .32
out = mus + sfx * .7
out[:, 0] += voice; out[:, 1] += voice
fade = int(1.0 * SR); out[-fade:] *= np.linspace(1, 0, fade)[:, None]
out *= .89 / max(1e-6, np.abs(out).max())
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2')
import wave
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('mix.wav', DUR)
