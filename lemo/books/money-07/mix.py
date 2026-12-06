# One Page · Psychology of Money · EP06 — sound: dry lo-fi band layered like plates (Rhodes-ish chords = Blue,
# soft bass = Pink, shaker/rim = Yellow from part 2), riso machine foley (paper feed "shhk" + drum "ka-chunk") on plate
# arrivals and stamps, ticks for the the alarm calls and the notepad, a fall on the spending treadmill, Sarvam voice on top, music ducked.
# usage: python3 mix.py   (reads events.json and ../../../content/books/money-07/voice.wav, writes mix.wav)
import json, subprocess, os, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR, EV = ev['dur'], ev['ev']
N = int(DUR * SR)
VO = 0.5
rng = np.random.default_rng(11)
BPM = 84; BEAT = 60 / BPM; BAR = BEAT * 4

def tt(d): return np.arange(int(d * SR)) / SR
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def add(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= len(buf) or i < 0: return
    x = x[: len(buf) - i]
    buf[i:i + len(x), 0] += x * g * (1 - pan) ** .5
    buf[i:i + len(x), 1] += x * g * (1 + pan) ** .5
def onepole(x, a):
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y

def rhodes(m, d, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t + 1.2 * np.sin(2 * np.pi * f * t) * np.exp(-t * 3)) * np.exp(-t * 1.4)
    y += .25 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 4)
    trem = 1 + .12 * np.sin(2 * np.pi * 4.5 * t)
    return y * trem * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .15) * v * .18
def bass(m, d, v=.5):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 6)
    return np.tanh(y * 1.3) * np.exp(-t * 2.2) * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .05) * v * .35
NOISE = rng.standard_normal(int(.3 * SR))
SHK = onepole(NOISE[: int(.09 * SR)] - onepole(NOISE[: int(.09 * SR)], .2), .9)
def shaker(v=.3): t = tt(.09); return SHK * np.exp(-t * 45) * v * .5
def rim(v=.4): t = tt(.06); return (np.sin(2 * np.pi * 1700 * t) * .6 + NOISE[: len(t)] * .4) * np.exp(-t * 90) * v * .4
def kachunk():
    t = tt(.35); thump = np.sin(2 * np.pi * 70 * t * (1 - .4 * t)) * np.exp(-t * 16)
    clk = onepole(rng.standard_normal(len(t)), .5) * np.exp(-t * 60) * .6
    return (thump + clk) * .6
def shhk(d=.45):
    t = tt(d); n = onepole(rng.standard_normal(len(t)), .35)
    return n * np.sin(np.pi * t / d) ** 2 * .25
def tick(m=88): t = tt(.25); return np.sin(2 * np.pi * hz(m) * t) * np.exp(-t * 22) * .18
def pop(m=81): t = tt(.4); return (np.sin(2 * np.pi * hz(m) * t) + .3 * np.sin(2 * np.pi * hz(m) * 3 * t) * np.exp(-t * 20)) * np.exp(-t * 9) * .2

music = np.zeros((N, 2)); fx = np.zeros((N, 2))
# progression (D major-ish, warm): Dmaj9 – Bm7 – Gmaj7 – A7sus, one chord per bar
CH = [([50, 57, 61, 64, 66], 38), ([47, 54, 57, 62, 66], 35), ([43, 54, 59, 62, 66], 31), ([45, 55, 59, 62, 64], 33)]
HUSH = (-1, -1)   # no hushed bar this episode
bar = 0; t = 0.15
while t < DUR - 1.0:
    notes, broot = CH[bar % 4]
    if not (HUSH[0] <= t < HUSH[1]):
        for j, m in enumerate(notes[1:]): add(music, rhodes(m + 12, BAR * .95, .5), t + j * .015, 1, (j - 1.5) * .25)
        if t >= 10.55:                                                   # Pink plate instrument: bass
            add(music, bass(broot, BEAT * 1.6, .6), t); add(music, bass(broot + 7, BEAT * .9, .45), t + BEAT * 2.5)
        if t >= 10.55:                                                   # Yellow plate: shaker + rim
            for k in range(8): add(music, shaker(.35 if k % 2 == 0 else .22), t + k * BEAT / 2, 1, .3)
            add(music, rim(.4), t + BEAT, 1, -.2); add(music, rim(.4), t + BEAT * 3, 1, -.2)
    else:
        add(music, rhodes(notes[2] + 12, BAR * 1.2, .25), t, 1)
    t += BAR; bar += 1

for e in EV:
    ty, t = e['type'], e['t']
    if ty == 'plate': add(fx, shhk(), max(0, t - .05), .8); add(fx, kachunk(), t + .35, .9)
    elif ty == 'roller': add(fx, shhk(.35), t, .7)
    elif ty == 'stamp': add(fx, kachunk(), t, .9)
    elif ty == 'pop': add(fx, pop(79 + (int(t * 7) % 5) * 2), t, 1, (int(t * 3) % 3 - 1) * .3)
    elif ty == 'tick': add(fx, tick(86 + int(t) % 3 * 3), t, 1, .2)
    elif ty == 'fall':
        for k in range(6): add(fx, pop(81 - k * 3), t + k * .22, .7, -.2)
    elif ty == 'hush': add(fx, shhk(.8), t, .3)
    elif ty == 'snap': add(fx, kachunk(), t, .6)
    elif ty == 'meet':
        for j, m in enumerate([62, 66, 69, 73]): add(music, rhodes(m + 12, 2.5, .45), t + j * .05, 1, (j - 1.5) * .3)
    elif ty == 'flip':
        for k in range(6): add(fx, tick(93 - (k % 2) * 5), t + k * .14, .6, (k % 2 - .5) * .4)
    elif ty == 'cut': add(fx, shhk(.25), t, .25)
    elif ty == 'end':
        for j, m in enumerate([50, 57, 62, 66, 69, 76]): add(music, rhodes(m + 12 if m < 60 else m, 3.0, .45), t + j * .06, 1, (j - 2.5) * .2)

vw = os.path.join(HERE, '..', '..', '..', 'content', 'books', 'money-07', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', '0', '-i', vw, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
voice = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
voice = voice / (np.abs(voice).max() + 1e-9) * .8
Vv = np.zeros(N); i0 = int(VO * SR); Vv[i0:i0 + len(voice)] = voice[: N - i0]
win = int(.05 * SR); env = np.sqrt(np.convolve(Vv ** 2, np.ones(win) / win, mode='same'))
on = (env > .02).astype(float)
k = int(.3 * SR); on = np.clip(np.convolve(on, np.ones(k) / k, mode='same') * 1.5, 0, 1)
music *= (1 - .6 * on)[:, None]          # ≈ −8 dB under the voice
fx *= (1 - .3 * on)[:, None]
out = music * .5 + fx * .6 + np.stack([Vv, Vv], 1) * .9
fade = np.ones(N); nf = int(1.0 * SR); fade[-nf:] = np.linspace(1, 0, nf)
out *= fade[:, None]
out /= max(1e-9, np.abs(out).max()) / .89
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
print('mix.wav', DUR, 's')
