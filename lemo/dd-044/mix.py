# Debug Diaries #044 — score + foley + voice (numpy). Pixel-rpg sound palette: original chiptune (25 % pulse lead
# arpeggio, 4-bit triangle bass, LFSR-ish noise hats) with SNES-style echo; the arrangement drops to minor and loses the
# lead during the break (40.7–67.5 s), returns in major with the full band at the fix. Foley: text blips, select blips,
# encounter swirl, menu error buzz, item-get jingle, save ticks, door grind, purge shimmer, level-up fanfare.
# Voice on top, bed ~15 dB under and ducked.
import json, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
N = int(DUR * SR); bed = np.zeros(N); fx = np.zeros(N); rng = np.random.default_rng(44)
def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i < 0 or i >= N: return
    j = min(N, i + len(sig)); buf[i:j] += gain * sig[:j - i]
tt = lambda d: np.arange(int(d * SR)) / SR
def pulse(f, d, duty=.25, dec=.25):
    x = tt(d); ph = (x * f) % 1; return np.where(ph < duty, 1.0, -1.0) * np.exp(-x / dec) * np.minimum(1, (d - x) / .01)
def tri(f, d):
    x = tt(d); ph = (x * f) % 1; v = 4 * np.abs(ph - .5) - 1; return np.round(v * 7) / 7 * np.minimum(1, (d - x) / .01)
def nz(d, dec): x = tt(d); return np.sign(rng.standard_normal(len(x))) * np.exp(-x / dec)
def sweep(f0, f1, d, duty=.5):
    x = tt(d); ph = np.cumsum(np.linspace(f0, f1, len(x))) / SR % 1; return np.where(ph < duty, 1.0, -1.0) * np.exp(-x / (d * .6))
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
b = 60 / 120
MAJ = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
MIN = [[57, 60, 64], [53, 57, 60], [52, 55, 59], [57, 60, 64]]
k = 0
while k * b / 4 < DUR:
    t = k * b / 4; bar = int(t / (4 * b)); minor = 40.7 <= t < 67.5
    prog = MIN if minor else MAJ; ch = prog[bar % 4]; step = k % 16
    if t > DUR - 2.5: break
    if step % 4 == 0: add(bed, tri(mid(ch[0] - 24), b * .9), t, .5)
    if not minor or t > 64: add(bed, pulse(mid(ch[step % 3] + 12), b / 4 * .9, .25, .08), t, .16)
    elif step % 2 == 0: add(bed, pulse(mid(ch[(step // 2) % 3] + 12), b / 4 * .9, .125, .05), t, .1)
    if step % 2 == 1 and t > 8: add(bed, nz(.03, .01), t, .08)
    if step in (4, 12) and (t < 40.7 or t > 67.5): add(bed, nz(.08, .03), t, .14)
    k += 1
# echo (SNES-style taps, low-passed)
out = bed.copy()
for d_, g in ((.19, .35), (.31, .22), (.37, .14)):
    s = int(d_ * SR); tap = np.zeros(N); tap[s:] = bed[:-s]; tap = np.convolve(tap, np.ones(8) / 8, 'same'); out += g * tap
bed = out
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'blip':
        for q in range(4): add(fx, pulse(1200 + 80 * (q % 2), .02, .5, .01), t + q * .05, .12)
    elif ty == 'select': add(fx, pulse(1568, .05, .5, .03), t, .3); add(fx, pulse(2093, .07, .5, .04), t + .05, .3)
    elif ty == 'swirl': add(fx, sweep(200, 1600, .5), t, .3); add(fx, nz(.4, .15), t + .1, .12)
    elif ty == 'cut': add(fx, sweep(900, 300, .18), t - .1, .18)
    elif ty == 'battle': add(fx, nz(.35, .1), t, .35); add(fx, sweep(120, 60, .4), t, .4)
    elif ty == 'fail': add(fx, pulse(98 if not e.get('soft') else 147, .35, .5, .2), t, .35)
    elif ty == 'buzz': add(fx, pulse(110, .25, .5, 1), t, .3); add(fx, pulse(104, .25, .5, 1), t, .3)
    elif ty == 'tick': add(fx, pulse(2637, .03, .5, .02), t, .2)
    elif ty == 'step':
        for q in range(6): add(fx, nz(.04, .012), t + q * .25, .15)
    elif ty in ('ok', 'item'):
        for q, m in enumerate((72, 76, 79, 84) if ty == 'item' else (76, 81)): add(fx, pulse(mid(m), .12, .5, .1), t + q * .08, .2)
    elif ty == 'save':
        for q in range(5): add(fx, pulse(1760, .03, .5, .02), t + q * .1, .18)
    elif ty == 'shield': add(fx, tri(mid(84), .6) * np.exp(-tt(.6) / .25), t, .4); add(fx, tri(mid(91), .6) * np.exp(-tt(.6) / .25), t + .1, .3)
    elif ty == 'door': add(fx, nz(.6, .3) * .5, t, .3); add(fx, sweep(80, 50, .6), t, .3)
    elif ty == 'purge':
        for q in range(10): add(fx, tri(mid(72 + q * 2), .1), t + q * .06, .2)
    elif ty == 'levelup':
        for q, m in enumerate((72, 76, 79, 84, 79, 84)): add(fx, pulse(mid(m), .14 if q < 5 else .5, .5, .3), t + q * .1, .22)
vo = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', '044', 'voice.wav')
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
