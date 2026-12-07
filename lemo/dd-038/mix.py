# Debug Diaries #038 — score + foley + voice (numpy). Assembly-line sound palette: a factory march at 120 BPM (reedy
# bassoon bass, clarinet-ish line, woodblock, bass drum on the press beats, glock when a station lights) that stops dead
# on the crash and goes near-silent before the clue and before the null pointer; machine foley from window.EV (chains,
# clank, stamp press, belt rollers, alarm bells, crash, button, footsteps of the restart herd). Voice on top, bed ~15 dB
# under it and ducked.
import json, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
N = int(DUR * SR); bed = np.zeros(N); fx = np.zeros(N); rng = np.random.default_rng(38)
def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i < 0 or i >= N: return
    j = min(N, i + len(sig)); buf[i:j] += gain * sig[:j - i]
def S(*a):
    n = max(len(x) for x in a); o = np.zeros(n)
    for x in a: o[:len(x)] += x
    return o
tt = lambda d: np.arange(int(d * SR)) / SR
def sine(f, d, dec): x = tt(d); return np.sin(2*np.pi*f*x) * np.exp(-x/dec)
def noise(d, dec, smooth=1):
    x = rng.standard_normal(int(d*SR))
    if smooth > 1: x = np.convolve(x, np.ones(smooth)/smooth, 'same')
    return x * np.exp(-tt(d)/dec)
def reed(f, d, bright=3):  # bassoon/clarinet-ish: odd harmonics, soft attack
    x = tt(d); s = sum(np.sin(2*np.pi*f*(2*k+1)*x) / (2*k+1)**1.3 for k in range(bright))
    env = np.minimum(1, x/.03) * np.exp(-x/(d*.8)); return s * env
kick = lambda: S(sine(52, .35, .1), sine(100, .05, .01) * .4)
wood = lambda: S(sine(1100, .06, .012), sine(1700, .04, .008) * .5)
glock = lambda f: S(sine(f, 1.0, .35), .4 * sine(f * 2.76, .6, .15))
crash_win = lambda t: (45.2 <= t < 46.1) or (46.88 <= t < 47.7)
silences = [e['t'] for e in EV if e['type'] == 'silence']
quiet = lambda t: any(s <= t < s + 0.8 for s in silences) or crash_win(t) or t > DUR - 1.4 or (62.4 <= t < 63.8)
b = 60/120; bass = [98, 98, 130.8, 110, 87.3, 87.3, 98, 73.4]; mel = [392, 440, 493.9, 587.3, 523.3, 493.9, 440, 392]
k = 0
while k * b / 2 < DUR:
    t = k * b / 2; beat = k // 2; step = k % 8; bar = beat // 4
    if not quiet(t) and t > 0.3:
        dark = (45.2 <= t < 63.8)   # minor, thinner while broken
        if k % 2 == 0: add(bed, reed(bass[beat % 8] * (0.944 if dark and beat % 4 == 2 else 1), .42), t, .5)
        if step in (2, 6): add(bed, wood(), t, .35)
        if step == 0: add(bed, kick(), t, .7)
        if t > 19.9 and not dark and k % 2 == 0 and (beat % 4) in (0, 1, 3): add(bed, reed(mel[(beat + bar) % 8], .38, 5), t, .16)
    k += 1
for e in EV:
    ty, t = e['type'], e['t']
    if ty == 'chain':
        for q in range(7): add(fx, S(noise(.04, .01, 2) * .5, sine(2600 + 300 * (q % 3), .05, .01) * .3), t + q * .05, .45)
    elif ty == 'clank': add(fx, S(sine(320, .4, .1), sine(843, .3, .06) * .5, noise(.05, .01) * .4), t, .5)
    elif ty == 'tick':
        for q in range(8): add(fx, sine(3000, .02, .004), t + q * .12, .25)
    elif ty == 'bell': add(fx, S(sine(1250, .7, .2), sine(1870, .5, .15) * .6), t, .25)
    elif ty == 'whoosh': n = int(.45*SR); add(fx, np.convolve(rng.standard_normal(n), np.ones(8)/8, 'same') * np.sin(np.linspace(0, np.pi, n)) * .4, t - .2, .35)
    elif ty == 'ratchet':
        for q in range(14): add(fx, noise(.012, .003), t + q * .07, .45)
    elif ty == 'pop': add(fx, S(sine(660, .12, .03), sine(990, .08, .02) * .4), t, .3)
    elif ty == 'belt':
        for q in range(30): add(fx, noise(.02, .005, 3), t + q * .15, .18)
    elif ty == 'ding': add(fx, glock(1318.5 if e.get('i', 0) % 2 == 0 else 1568), t, .22)
    elif ty == 'stamp': add(fx, S(kick() * .8, noise(.06, .015, 2) * .6), t, .7)
    elif ty == 'gate': add(fx, S(sine(180, .3, .1), noise(.15, .05, 6) * .3), t, .35)
    elif ty == 'pour': n = int(1.0*SR); add(fx, np.convolve(rng.standard_normal(n), np.ones(30)/30, 'same') * np.exp(-tt(1.0)/.5) * 2, t, .3)
    elif ty == 'press': add(fx, S(kick(), sine(240, .3, .08) * .5), t, .7)
    elif ty == 'blip': add(fx, sine(880 - 60 * e.get('i', 0), .12, .04), t, .3)
    elif ty == 'crash': add(fx, S(sine(60, .7, .25), noise(.5, .15, 4) * .7, sine(1250, .9, .3) * .3), t, .8)
    elif ty == 'restart': add(fx, S(*[sine(300 + 150 * q, .1, .04) * (q == 2) for q in range(3)], sine(400, .25, .08)), t, .3)
    elif ty == 'type':
        for q in range(14): add(fx, noise(.02, .004) * .5, t + q * .065, .3)
    elif ty == 'button': add(fx, S(sine(140, .2, .05), noise(.03, .008) * .6), t, .7)
    elif ty == 'herd':
        for q in range(70): add(fx, noise(.03, .008, 4), t + q * .075 + rng.random() * .03, .22 * (1 - q / 90))
    elif ty == 'tap': add(fx, sine(1500, .03, .006), t, .3)
    elif ty == 'err': add(fx, S(sine(220, .25, .08), sine(185, .25, .08)), t, .35)
vo = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', '038', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64); v = v / (np.abs(v).max() + 1e-9) * .9
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
w = int(.05*SR); en = np.sqrt(np.convolve(voice**2, np.ones(w)/w, 'same')); duck = 1 - .55 * np.clip(en/.08, 0, 1); duck = np.convolve(duck, np.ones(int(.12*SR))/int(.12*SR), 'same')
rv = np.sqrt(np.mean(voice[voice != 0]**2)); rb = np.sqrt(np.mean(bed**2)) + 1e-9; rf = np.sqrt(np.mean(fx**2)) + 1e-9
bed *= (rv/rb) * 10**(-15/20); fx *= (rv/rf) * 10**(-14/20)
fade = np.clip((DUR - np.arange(N)/SR) / 1.5, 0, 1)
mix = voice + (bed + fx) * duck * fade
mix /= max(1.0, np.abs(mix).max() / .95)
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.stack([mix, mix], 1) * 32767).astype(np.int16).tobytes())
print('mix.wav', DUR)
