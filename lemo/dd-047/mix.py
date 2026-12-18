# Debug Diaries #047 "Five Empty Cells" — score + foley + voice (numpy). Spreadsheet sound palette: key clicks per typed character, a clack
# + thump on Enter, a tick per hop of the selected cell, a rising blip per painted cell, an error thud on #REF!, a ratchet
# on the reveal, a ding on wins; an office-pop bed (kit, electric bass, marimba) at 100 BPM that cuts to silence before
# the clue (unhide) and before the twist. Voice on top, bed ~15 dB under it and ducked.
import json, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
N = int(DUR * SR); bed = np.zeros(N); fx = np.zeros(N); rng = np.random.default_rng(47)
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
def noise(d, dec, smooth=1): x = rng.standard_normal(int(d*SR)); x = np.convolve(x, np.ones(smooth)/smooth, 'same') if smooth > 1 else x; return x * np.exp(-tt(d)/dec)
kick = lambda: S(sine(55, .35, .09), sine(110, .05, .01) * .4)
snare = lambda: S(noise(.2, .05, 3) * .6, sine(190, .12, .04) * .3)
hat = lambda: noise(.05, .012) * .25
def marimba(f, d=.5): x = tt(d); return (np.sin(2*np.pi*f*x) + .35*np.sin(2*np.pi*f*4*x)*np.exp(-x/.03)) * np.exp(-x/.18)
def bass(f, d=.4): x = tt(d); s = np.sign(np.sin(2*np.pi*f*x)) * .3 + np.sin(2*np.pi*f*x); return s * np.exp(-x/.25) * .5
silences = [e['t'] for e in EV if e['type'] == 'silence']
quiet = lambda t: any(s <= t < s + 0.9 for s in silences) or t > DUR - 1.2
b = 60/100; prog = [(110, [440, 523.3, 659.3]), (87.3, [349.2, 440, 523.3]), (130.8, [392, 523.3, 659.3]), (98, [392, 493.9, 587.3])]
k = 0
while k * b / 4 < DUR:
    t = k * b / 4; bar = int(t / (4*b)); root, ch = prog[bar % 4]; step = k % 16
    dense = 1 if t > 21.9 else 0
    if not quiet(t) and t > 0.4:
        if step in (0, 8) or (dense and step in (4, 12) and t > 66): add(bed, kick(), t, .8)
        if step in (4, 12): add(bed, snare(), t, .45)
        if step % 2 == 0: add(bed, hat(), t, .5)
        if step in (0, 6, 10): add(bed, bass(root), t, .55)
        if step in (0, 3, 6, 10, 13) and (dense or step in (0, 6)): add(bed, marimba(ch[(k // 3) % 3]), t, .22)
    k += 1
key = lambda: S(noise(.03, .004) * .5, sine(2400, .02, .004) * .2)
for e in EV:
    ty, t = e['type'], e['t']
    if ty == 'key': add(fx, key(), t, .35)
    elif ty == 'enter': add(fx, key(), t, .6); add(fx, sine(90, .2, .05), t, .5)
    elif ty == 'hop': add(fx, sine(1800, .04, .01), t, .3)
    elif ty == 'paint': add(fx, sine(600 + 900 * e.get('p', 0), .06, .02), t, .12)
    elif ty == 'paintbad': add(fx, sine(420 - 120 * e.get('p', 0), .06, .02), t, .1)
    elif ty == 'err': add(fx, sine(70, .4, .12), t, .7); add(fx, noise(.12, .03, 6), t, .3)
    elif ty == 'whoosh': n = int(.4*SR); add(fx, rng.standard_normal(n) * np.sin(np.linspace(0, np.pi, n)) * .3, t - .15, .3)
    elif ty == 'undo': n = int(.35*SR); add(fx, rng.standard_normal(n)[::-1] * np.linspace(0, 1, n) * .3, t - .3, .35)
    elif ty == 'unhide':
        for q in range(8): add(fx, noise(.015, .004), t + q * .06, .5)
    elif ty in ('ding', 'win'): add(fx, S(sine(1318.5, 1.2, .35), .5 * sine(1975.5, 1.0, .3)), t, .22)
    elif ty == 'pop': add(fx, sine(880, .1, .03), t, .25)
    elif ty == 'strike': n = int(.25*SR); add(fx, rng.standard_normal(n) * np.linspace(1, 0, n) * .3, t, .35)
vo = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', '047', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64); v = v / (np.abs(v).max() + 1e-9) * .9
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
w = int(.05*SR); en = np.sqrt(np.convolve(voice**2, np.ones(w)/w, 'same')); duck = 1 - .55 * np.clip(en/.08, 0, 1); duck = np.convolve(duck, np.ones(int(.12*SR))/int(.12*SR), 'same')
rv = np.sqrt(np.mean(voice[voice != 0]**2)); rb = np.sqrt(np.mean(bed**2)) + 1e-9; rf = np.sqrt(np.mean(fx**2)) + 1e-9
bed *= (rv/rb) * 10**(-16/20); fx *= (rv/rf) * 10**(-15/20)
fade = np.clip((DUR - np.arange(N)/SR) / 1.5, 0, 1)
mix = voice + (bed + fx) * duck * fade
mix /= max(1.0, np.abs(mix).max() / .95)
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.stack([mix, mix], 1) * 32767).astype(np.int16).tobytes())
print('mix.wav', DUR)
