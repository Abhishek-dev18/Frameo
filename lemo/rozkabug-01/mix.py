# Roz Ka Bug 01 — sound: light pitched sounds that follow the hands (kalimba pops and clasps, glockenspiel for the
# money passing nodes, marimba ticks for the 15 s countdown, a low soft hit for the timeout), soft vibraphone chords per
# shot, and the Sarvam voice on top with the music ducked under each line.
# usage: python3 mix.py   (reads events.json and ../../content/debug-diaries/rozkabug-01/voice.wav, writes mix.wav)
import json, subprocess, os, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR, EV = ev['dur'], ev['ev']
N = int(DUR * SR)
VO = 0.6
rng = np.random.default_rng(5)

def tt(d): return np.arange(int(d * SR)) / SR
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def add(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= len(buf) or i < 0: return
    x = x[: len(buf) - i]
    buf[i:i + len(x), 0] += x * g * (1 - pan) ** .5
    buf[i:i + len(x), 1] += x * g * (1 + pan) ** .5

def kalimba(m, d=1.2, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t * 5) + .35 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 25)
    return y * np.minimum(1, t / .002) * v * .35
def glock(m, d=1.4, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 8) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 14)
    return y * np.exp(-t * 3.2) * np.minimum(1, t / .001) * v * .22
def marimba(m, d=.5, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t * 14) + .3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 40)
    return y * np.minimum(1, t / .002) * v * .4
def vib(m, d=3.0, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) * (1 + .2 * np.sin(2 * np.pi * 5 * t)) + .15 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 5)
    return y * np.exp(-t * 1.1) * np.minimum(1, t / .01) * v * .2
def pad(ms, d, v=.12):
    t = tt(d); y = np.zeros_like(t)
    for m in ms:
        f = hz(m); y += np.sin(2 * np.pi * f * t + .3) + .3 * np.sin(2 * np.pi * f * 2.003 * t)
    a = np.minimum(1, t / 1.2) * np.minimum(1, (d - t) / 1.5)
    return y * a * v / len(ms)
def lp(n, a):
    y = np.zeros_like(n); s = 0.0
    for i in range(len(n)): s += a * (n[i] - s); y[i] = s
    return y
def noise(d, a=.1, decay=20):
    t = tt(d); return lp(rng.standard_normal(len(t)), a) * np.exp(-t * decay)
def thump(f=60, d=.5): t = tt(d); return np.sin(2 * np.pi * f * t * (1 - .35 * t)) * np.exp(-t * 9) * .7
def tap(): t = tt(.08); return lp(rng.standard_normal(len(t)), .3) * np.exp(-t * 70) * .5
def sweep(d):
    t = tt(d); n = rng.standard_normal(len(t)); y = np.zeros_like(n); s = 0.0
    for i in range(len(n)):
        a = .02 + .25 * (i / len(n)); s += a * (n[i] - s); y[i] = s
    return y * np.sin(np.pi * t / d) * .5

music = np.zeros((N, 2)); fx = np.zeros((N, 2))
# a quiet harmonic bed per shot (D major-ish, warm): street, chain, timeout (darker), fix (brighter), ending
BED = [(0.0, 15.3, [50, 57, 62, 66]), (15.3, 29.4, [55, 59, 62, 67]), (29.4, 49.1, [52, 55, 59, 62]),
       (49.1, 69.4, [50, 54, 57, 62]), (69.4, DUR, [55, 59, 62, 66])]
for t0, t1, ch in BED:
    add(music, pad(ch, t1 - t0 + 1.2), t0, 1)
    k = 0; t = t0 + .2
    while t < t1 - .5:                          # a soft vibraphone figure every 2 s
        add(music, vib(ch[(k % 3) + 1] + 12, 2.4, .45 if k % 4 == 0 else .3), t, 1, (-.3 if k % 2 else .3)); t += 2.0; k += 1

POP = [74, 76, 79, 81, 83]
pi = 0
for e in EV:
    ty, t, pan = e['type'], e['t'], e.get('pan', 0) * .7
    if ty == 'line': add(fx, sweep(e['d']), t, .25)
    elif ty == 'pop': add(fx, kalimba(POP[pi % 5], 1.0, .55), t, 1, pan); pi += 1
    elif ty == 'reach': add(fx, noise(.25, .05, 10) * .3, t, .5, pan)
    elif ty == 'clasp': add(fx, tap(), t, .9, pan); add(fx, kalimba(79 + 2 * e['k'], 1.2, .5), t, 1, pan)
    elif ty == 'pulse': add(fx, sweep(e['d'] + .2), t, .35)
    elif ty == 'node': add(fx, glock(86 + 2 * e['k'], 1.2, .5), t, 1)
    elif ty == 'debit': add(fx, glock(81, 1.5, .6), t, 1); add(fx, glock(76, 1.5, .5), t + .12, 1)
    elif ty == 'pending':
        for i in range(3): add(fx, marimba(81, .3, .35), t + i * .16, 1, -.2 + .2 * i)
    elif ty == 'shrug': add(fx, kalimba(69, .8, .4), t, 1, .5); add(fx, kalimba(67, .8, .35), t + .18, 1, .5)
    elif ty == 'drop': add(fx, noise(.5, .06, 7) * .3, t - .3, .4, pan); add(fx, tap(), t, .8, pan)
    elif ty == 'whoosh': add(fx, sweep(e['d']), t, .35)
    elif ty == 'reply': add(fx, kalimba(86, 1.0, .45), t, 1, .5)
    elif ty == 'tick': add(fx, marimba(84 if e['k'] > 0 else 72, .3, .3), t, 1)
    elif ty == 'timeout': add(fx, thump(55, .7), t, 1); add(fx, vib(58, 2.0, .5), t, 1)
    elif ty == 'ping': add(fx, glock(88 + 3 * e['k'], .8, .4), t + .4, 1, -.2)
    elif ty == 'swarm': add(fx, glock(91 + (e['k'] * 5) % 12, .5, .18), t, 1, pan)
    elif ty == 'overload': add(fx, thump(48, .9), t, .9); add(fx, noise(.6, .2, 8) * .25, t, 1)
    elif ty == 'card': add(fx, tap(), t, .6); add(fx, kalimba(81, .6, .3), t, 1)
    elif ty == 'tickok': add(fx, glock(88, .8, .4), t, 1, -.3)
    elif ty == 'miss': add(fx, marimba(62, .5, .5), t, 1, .3)
    elif ty == 'refund':
        for i, m in enumerate([74, 78, 81, 86]): add(fx, glock(m, 1.4, .45), t + i * .07, 1, -.4)
    elif ty == 'big': add(fx, thump(70, .4), t, .5); add(fx, vib(74, 2, .4), t, 1)
    elif ty == 'coin': add(fx, glock(93, .6, .3), t, 1); add(fx, glock(98, .6, .25), t + .08, 1)
    elif ty == 'double': add(fx, marimba(64, .5, .55), t, 1); add(fx, marimba(64, .5, .55), t + .18, 1)
    elif ty == 'chord':
        for j, m in enumerate([62, 66, 69, 74]): add(music, vib(m, 3.0, .4), t + j * .04, 1, (j - 1.5) * .2)
    elif ty == 'opt': add(fx, kalimba(79, .8, .4), t, 1)
    elif ty == 'turn':
        for j in range(3): add(fx, tap(), t + .06 * (j + 1), .4, .1 * j)
    elif ty == 'end':
        for j, m in enumerate([55, 62, 66, 71, 74]): add(music, vib(m, 3.5, .45), t + j * .05, 1, (j - 2) * .2)

# voice (tightened Sarvam parts, starts at VO)
vw = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', 'rozkabug-01', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', '0', '-i', vw, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
voice = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
voice = voice / (np.abs(voice).max() + 1e-9) * .8
Vv = np.zeros(N); i0 = int(VO * SR); Vv[i0:i0 + len(voice)] = voice[: N - i0]
win = int(.05 * SR); env = np.sqrt(np.convolve(Vv ** 2, np.ones(win) / win, mode='same'))
on = (env > .02).astype(float)
k = int(.3 * SR); on = np.clip(np.convolve(on, np.ones(k) / k, mode='same') * 1.5, 0, 1)
music *= (1 - .75 * on)[:, None]
fx *= (1 - .35 * on)[:, None]
out = music * .55 + fx * .55 + np.stack([Vv, Vv], 1) * .9
fade = np.ones(N); nf = int(1.2 * SR); fade[-nf:] = np.linspace(1, 0, nf)
out *= fade[:, None]
out /= max(1e-9, np.abs(out).max()) / .89
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
print('mix.wav', DUR, 's')
