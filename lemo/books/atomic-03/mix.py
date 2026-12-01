# One Page · Atomic Habits EP03 — sound: pen foley from the strokes (fineliner scratch, choppier lettering, soft marker
# "fsh"), a small synthesized marimba / kalimba figure per block (a steady stepping figure that climbs with the system stairs),
# glockenspiel on the title, the yellow arrow and the tick, a vibraphone closing chord; no drums, no pads. Sarvam voice on top (offset 0.5 s), music ducked under it, 1.2 s fade.
# usage: python3 mix.py   (reads events.json and ../../../content/books/atomic-03/voice.wav, writes mix.wav)
import json, subprocess, os, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR, EV = ev['dur'], ev['ev']
N = int(DUR * SR)
VO = 0.5
rng = np.random.default_rng(7)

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
    y = np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 8)
    return y * np.exp(-t * 3.2) * np.minimum(1, t / .001) * v * .22
def marimba(m, d=.6, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t * 9) + .3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 40)
    return y * np.minimum(1, t / .002) * v * .4
def vib(m, d=3.0, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) * (1 + .2 * np.sin(2 * np.pi * 5 * t))
    return y * np.exp(-t * 1.0) * np.minimum(1, t / .01) * v * .2
def bp(x, lo, hi):   # crude band-pass via FFT
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def scratch(d, lo, hi, chop=0.0):
    t = tt(max(d, .04)); n = bp(rng.standard_normal(len(t)), lo, hi)
    grain = 1 + .5 * np.sin(2 * np.pi * rng.uniform(20, 35) * t)
    if chop: grain *= (np.sin(2 * np.pi * chop * t) > -.2)
    a = np.minimum(1, t / .015) * np.minimum(1, (t[-1] - t + 1e-3) / .03)
    return n * grain * a * .06

music = np.zeros((N, 2)); fx = np.zeros((N, 2))
# the plucked figure: one short phrase per block, the key brightening as the 1% curve climbs
BLOCKS = [(1.0, [62, 64, 69, 71]), (7.8, [64, 67, 71, 74]), (10.5, [60, 62, 64, 67]), (14.8, [60, 64, 67, 69]),
          (20.6, [57, 60, 64, 67]), (31.1, [57, 60, 62, 64]), (38.2, [60, 64, 67, 72]), (41.1, [62, 66, 69, 73]), (49.6, [67, 71, 74, 78])]
ends = [b[0] for b in BLOCKS[1:]] + [DUR - 2.5]
for (t0, sc), t1 in zip(BLOCKS, ends):
    k = 0; t = t0
    while t < t1 - .4:
        m = sc[[0, 2, 1, 3, 2, 1][k % 6]]
        add(music, marimba(m, .7, .5 if k % 3 == 0 else .35), t, 1, -.25 if k % 2 else .25)
        if k % 4 == 3: add(music, kalimba(m + 12, 1.0, .3), t + .25, 1, .4)
        t += .5; k += 1
for e in EV:
    ty, t, d, pan = e['type'], e['t'], e.get('d', .1), e.get('pan', 0) * .6
    if ty == 'pen': add(fx, scratch(d, 2400, 6500), t, 1, pan)
    elif ty == 'write': add(fx, scratch(d, 2400, 6500, chop=9), t, .8, pan)
    elif ty == 'marker': add(fx, scratch(d, 700, 3200) * .8, t, 1, pan)
    elif ty == 'cue':
        n = e['name']
        if n == 'title': add(fx, glock(86, 1.2, .5), t + .4, 1)
        elif n in ('box', 'exam', 'catch', 'act'): add(fx, bp(rng.standard_normal(int(.5 * SR)), 300, 3000) * np.sin(np.linspace(0, np.pi, int(.5 * SR))) * .05, t - .2, 1)
        elif n == 'tick':
            for i, m in enumerate([79, 83, 86]): add(fx, glock(m, 1.2, .45), t + .1 + i * .07, 1, -.3)
        elif n == 'pull':
            for j, m in enumerate([55, 62, 67, 71, 74]): add(music, vib(m, 4.0, .5), t + .4 + j * .05, 1, (j - 2) * .2)
        elif n == 'end':
            for j, m in enumerate([55, 62, 66, 71]): add(music, vib(m, 3.0, .4), t + j * .05, 1, (j - 1.5) * .2)
        elif n == 'arrow':
            for i, m in enumerate([72, 76, 79, 84]): add(fx, glock(m, 1.3, .4), t + .1 + i * .09, 1, .3)   # the system keeps going

vw = os.path.join(HERE, '..', '..', '..', 'content', 'books', 'atomic-03', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', '0', '-i', vw, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
voice = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
voice = voice / (np.abs(voice).max() + 1e-9) * .8
Vv = np.zeros(N); i0 = int(VO * SR); Vv[i0:i0 + len(voice)] = voice[: N - i0]
win = int(.05 * SR); env = np.sqrt(np.convolve(Vv ** 2, np.ones(win) / win, mode='same'))
on = (env > .02).astype(float)
k = int(.3 * SR); on = np.clip(np.convolve(on, np.ones(k) / k, mode='same') * 1.5, 0, 1)
music *= (1 - .7 * on)[:, None]
fx *= (1 - .5 * on)[:, None]
fx = np.tanh(fx * 3) / 3   # soft ceiling on many pens at once
out = music * .5 + fx * .5 + np.stack([Vv, Vv], 1) * .9
fade = np.ones(N); nf = int(1.2 * SR); fade[-nf:] = np.linspace(1, 0, nf)
out *= fade[:, None]
out /= max(1e-9, np.abs(out).max()) / .89
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
print('mix.wav', DUR, 's')
