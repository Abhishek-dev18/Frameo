# One Page · Rich Dad Poor Dad EP12 — sound: an original cool-jazz combo in the midcentury-toon palette (vibraphone
# chord per scene, pizzicato walking bass, brushes on the grid, a soft flute-like line), paper swishes for the
# colour-block wipes, rubber-stamp thumps for medallions, vibe/celesta pops for cards and tags, and the Sarvam voice
# on top with the music ducked ~8 dB under each line. usage: python3 mix.py (reads events.json and
# ../../../content/books/richdad-12/voice.wav, writes mix.wav)
import json, subprocess, os, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR, EV = ev['dur'], ev['ev']
N = int(DUR * SR)
VO = 0.6
BPM = 112; BEAT = 60 / BPM
rng = np.random.default_rng(7)

def tt(d): return np.arange(int(d * SR)) / SR
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def add(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= len(buf) or i < 0: return
    x = x[: len(buf) - i]
    buf[i:i + len(x), 0] += x * g * (1 - pan) ** .5
    buf[i:i + len(x), 1] += x * g * (1 + pan) ** .5
def lp(n, a):
    y = np.zeros_like(n); s = 0.0
    for i in range(len(n)): s += a * (n[i] - s); y[i] = s
    return y
def vib(m, d=2.5, v=.5):          # vibraphone: sine + motor tremolo + bar overtone
    t = tt(d); f = hz(m)
    y = (np.sin(2 * np.pi * f * t) + .2 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 6)) * (1 + .25 * np.sin(2 * np.pi * 5.5 * t))
    return y * np.exp(-t * 1.3) * np.minimum(1, t / .004) * v * .2
def celesta(m, d=1.0, v=.5):
    t = tt(d); f = hz(m)
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 3 * t) * np.exp(-t * 12)) * np.exp(-t * 4.5) * np.minimum(1, t / .001) * v * .2
def bass(m, d, v=.6):             # pizzicato upright: plucked decay with a little body
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 8) + .15 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 14)
    return y * np.exp(-t * 4) * np.minimum(1, t / .006) * v * .5
def brush(d=.25, v=.3):
    t = tt(d); n = rng.standard_normal(len(t))
    return (n - lp(n, .25)) * np.exp(-t * 18) * np.minimum(1, t / .02) * v * .25
def flute(m, d, v=.4):
    t = tt(d); f = hz(m)
    y = np.sin(2 * np.pi * f * t + .004 * np.sin(2 * np.pi * 5 * t) * f) + .12 * np.sin(2 * np.pi * 2 * f * t)
    y += lp(rng.standard_normal(len(t)), .2) * .08
    a = np.minimum(1, t / .08) * np.minimum(1, (d - t) / .15).clip(0)
    return y * a * v * .12
def swish(d=.45):
    t = tt(d); n = rng.standard_normal(len(t)); y = np.zeros_like(n); s = 0.0
    for i in range(len(n)): a = .03 + .3 * (i / len(n)); s += a * (n[i] - s); y[i] = s
    return y * np.sin(np.pi * t / d) * .45
def thump(f=70, d=.4): t = tt(d); return np.sin(2 * np.pi * f * t * (1 - .3 * t)) * np.exp(-t * 12) * .6

music = np.zeros((N, 2)); fx = np.zeros((N, 2))
# one chord per scene (ii-V-ish colours in F), each scene its own vibe chord; bass walks the chord on quarter notes
CH = [[53, 57, 60, 64], [50, 53, 57, 60], [55, 58, 62, 65], [48, 52, 55, 58], [53, 57, 60, 64], [46, 50, 53, 57]]
SC = [e['t'] for e in EV if e['type'] == 'wipe'] + [DUR]
END = DUR - 1.6
for i in range(6):
    t0, t1 = SC[i], min(SC[i + 1], END); ch = CH[i]
    add(music, vib(ch[1] + 12, 3, .5), t0); add(music, vib(ch[2] + 12, 3, .45), t0 + .03, 1, .3); add(music, vib(ch[3] + 12, 3, .4), t0 + .06, 1, -.3)
    k = 0; t = t0
    walk = [ch[0] - 12, ch[1] - 12, ch[2] - 12, ch[1] - 12 + 1]
    while t < t1 - .05:
        add(music, bass(walk[k % 4], BEAT * 1.2, .55), t, 1, -.1)
        add(music, brush(.22, .35 if k % 2 else .2), t, 1, .35)
        if k % 2 == 1: add(music, brush(.08, .18), t + BEAT * .66, 1, .35)   # swung ghost
        if k % 8 == 0: add(music, vib(ch[(k // 8) % 3 + 1] + 12, 2.2, .3), t + BEAT * .5, 1, .25)
        t += BEAT; k += 1
    # a short flute phrase at each scene start (calm, under the voice)
    for j, (dm, dl) in enumerate([(ch[3] + 12, .66), (ch[2] + 12, .66), (ch[1] + 12, 1.3)]):
        add(music, flute(dm, BEAT * dl * 2, .35), t0 + 1.2 + j * BEAT * .7, 1, -.25)

for e in EV:
    ty, t = e['type'], e['t']
    if ty == 'wipe': add(fx, swish(e.get('d', .45)), t - .1, .5)
    elif ty == 'pop': add(fx, celesta(84, .8, .5), t, 1, .2)
    elif ty == 'tag': add(fx, celesta(79 + [0, 2, 4, 7, 9][e['k'] % 5], .7, .4), t, 1, -.2)
    elif ty == 'stamp': add(fx, thump(65, .4), t, .9); add(fx, vib(77, 1.5, .4), t, 1)
    elif ty == 'strike': add(fx, swish(.25) * .6, t, .7, .3)
    elif ty == 'coin': add(fx, celesta(91, .6, .4), t, 1, .4); add(fx, celesta(96, .6, .35), t + .08, 1, .4)
    elif ty == 'idea':
        for j, m in enumerate([72, 76, 79, 84]): add(fx, vib(m, 1.8, .45), t + j * .06, 1, (j - 1.5) * .2)
    elif ty == 'heart': add(fx, celesta(81, .8, .4), t, 1, -.4); add(fx, celesta(84, .8, .4), t + .12, 1, .4)
    elif ty == 'slide': add(fx, swish(.4) * .5, t, .6)
    elif ty == 'tick': add(fx, celesta(84 + [0, 2, 4, 5, 7, 9][e['k'] % 6], .4, .25), t, 1, (e['k'] % 6 - 2.5) * .12)
    elif ty == 'ring':
        for j in range(16): add(fx, celesta(96 + (j % 2) * 3, .12, .3), t + j * .07, 1, .2 if j % 2 else -.2)
    elif ty == 'end':
        for j, m in enumerate([53, 60, 64, 67, 72]): add(music, vib(m, 3.5, .5), t + j * .05, 1, (j - 2) * .2)

vw = os.path.join(HERE, '..', '..', '..', 'content', 'books', 'richdad-12', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', '0', '-i', vw, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
voice = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
voice = voice / (np.abs(voice).max() + 1e-9) * .8
Vv = np.zeros(N); i0 = int(VO * SR); Vv[i0:i0 + len(voice)] = voice[: N - i0]
win = int(.05 * SR); env = np.sqrt(np.convolve(Vv ** 2, np.ones(win) / win, mode='same'))
on = (env > .02).astype(float)
k = int(.35 * SR); on = np.clip(np.convolve(on, np.ones(k) / k, mode='same') * 1.5, 0, 1)
music *= (1 - .6 * on)[:, None]           # ~8 dB duck under the voice
fx *= (1 - .3 * on)[:, None]
out = music * .5 + fx * .5 + np.stack([Vv, Vv], 1) * .9
fade = np.ones(N); nf = int(1.0 * SR); fade[-nf:] = np.linspace(1, 0, nf)
out *= fade[:, None]
out /= max(1e-9, np.abs(out).max()) / .89
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
print('mix.wav', DUR, 's')
