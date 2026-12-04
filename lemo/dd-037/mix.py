# Debug Diaries #037 — score + foley + voice (numpy). Transit-map sound palette: tuned percussion (marimba / glock /
# vibes) ostinato that gains one voice per line drawn, a two-note station chime motif at the turns, felt-tip glide
# under every pen tip, a pluck per stop, descending whistle + low hit for the falling interchange, ratchet ticks for the
# counter, near-silence before verdicts, end thins to a pad + chime. Voice on top, bed ~15 dB under it and ducked.
import json, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
N = int(DUR * SR); bed = np.zeros(N); fx = np.zeros(N); rng = np.random.default_rng(37)
def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i < 0 or i >= N: return
    j = min(N, i + len(sig)); buf[i:j] += gain * sig[:j - i]
tt = lambda d: np.arange(int(d * SR)) / SR
def sine(f, d, dec): x = tt(d); return np.sin(2*np.pi*f*x) * np.exp(-x/dec)
def noise(d, dec): return rng.standard_normal(int(d*SR)) * np.exp(-tt(d)/dec)
def marimba(f, d=.6): x = tt(d); return (np.sin(2*np.pi*f*x) + .3*np.sin(2*np.pi*f*4*x)*np.exp(-x/.03)) * np.exp(-x/.2)
def glock(f, d=1.0): x = tt(d); return (np.sin(2*np.pi*f*x) + .4*np.sin(2*np.pi*f*2.76*x)*np.exp(-x/.15)) * np.exp(-x/.45)
def vibe(f, d=1.6): x = tt(d); return np.sin(2*np.pi*f*x) * (1 + .3*np.sin(2*np.pi*5*x)) * np.exp(-x/.7)
def pad(f, d): x = tt(d); env = np.minimum(1, x/.8) * np.minimum(1, (d - x)/.8); return (np.sin(2*np.pi*f*x) + .5*np.sin(2*np.pi*f*1.5*x)) * env
chime = lambda: np.concatenate([glock(1046.5, .45)[:int(.32*SR)], glock(784, 1.2)])
sil = [e['t'] for e in EV if e['type'] == 'silence']
quiet = lambda t: any(s <= t < s + .9 for s in sil) or t > DUR - 4.0
voices = 0; vt = sorted([(e['t'], e.get('v', 0)) for e in EV if e['type'] == 'line'])
fails = [e['t'] for e in EV if e['type'] == 'fail' and not e.get('soft')]
b = 60/96; prog = [[220, 277.2, 329.6], [196, 246.9, 293.7], [174.6, 220, 261.6], [196, 246.9, 329.6]]
k = 0
while k * b / 2 < DUR:
    t = k * b / 2; bar = int(t / (4*b)); ch = prog[bar % 4]; step = k % 8
    nv = 1 + sum(1 for a, v in vt if a <= t)
    minor = 33.5 < t < 64.0
    if not quiet(t) and t > .3:
        if step in (0, 3, 6): add(bed, marimba(ch[step % 3] * (0.5 if step == 0 else 1)), t, .35)
        if nv >= 2 and step in (2, 5): add(bed, marimba(ch[(step+1) % 3] * 2), t, .18)
        if nv >= 3 and step == 4 and not minor: add(bed, glock(ch[2] * 2), t, .12)
        if nv >= 4 and step in (1, 7): add(bed, noise(.03, .01), t, .12)
        if minor and step == 0: add(bed, sine(55, .9, .4), t, .35)
    k += 1
add(bed, pad(220, 5.0), DUR - 5.0, .25); add(bed, pad(329.6, 5.0), DUR - 5.0, .15)
glide = lambda d: np.convolve(rng.standard_normal(int(d*SR)), np.ones(40)/40, 'same') * np.minimum(1, np.minimum(tt(d)/.1, (d - tt(d))/.1)) * 2.2
for e in EV:
    ty, t = e['type'], e['t']
    if ty == 'glide': add(fx, glide(e.get('d', 1)), t, .12 if e.get('soft') else .2)
    elif ty == 'pop': add(fx, marimba(1318.5 if e.get('good') else 987.8, .4), t, .35)
    elif ty == 'chime': add(fx, chime(), t, .3)
    elif ty == 'whistle': x = tt(.45); add(fx, np.sin(2*np.pi*np.cumsum(np.linspace(1800, 500, len(x)))/SR) * np.exp(-x/.3), t, .12)
    elif ty == 'fall': add(fx, sine(60, .6, .18), t, .9); add(fx, noise(.15, .03), t, .25)
    elif ty == 'ratchet':
        for q in range(4 if e.get('soft') else 9): add(fx, noise(.012, .003), t + q * .045, .45)
    elif ty == 'fail': add(fx, sine(110 if e.get('soft') else 73, .5, .14), t, .55 if e.get('soft') else .8); add(fx, vibe(233.1, .8), t, .12)
    elif ty == 'stamp': add(fx, sine(80, .25, .05), t, .7); add(fx, noise(.08, .02), t, .35)
    elif ty == 'strike': n = int(.25*SR); add(fx, rng.standard_normal(n) * np.linspace(1, 0, n), t, .2)
    elif ty == 'tick': add(fx, sine(2200, .05, .012), t, .3)
    elif ty == 'drain': x = tt(1.2); add(fx, np.sin(2*np.pi*np.cumsum(np.linspace(600, 120, len(x)))/SR) * np.exp(-x/.5), t, .18)
    elif ty == 'go': add(fx, glock(1318.5, 1.2), t, .25); add(fx, glock(1568, 1.2), t + .12, .2)
    elif ty == 'whoosh': n = int(.5*SR); add(fx, rng.standard_normal(n) * np.sin(np.linspace(0, np.pi, n)) * .4, t - .2, .3)
vo = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', '037', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64); v = v / (np.abs(v).max() + 1e-9) * .9
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
w = int(.05*SR); en = np.sqrt(np.convolve(voice**2, np.ones(w)/w, 'same')); duck = 1 - .55 * np.clip(en/.08, 0, 1); duck = np.convolve(duck, np.ones(int(.12*SR))/int(.12*SR), 'same')
rv = np.sqrt(np.mean(voice[voice != 0]**2)); rb = np.sqrt(np.mean(bed**2)) + 1e-9; rf = np.sqrt(np.mean(fx**2)) + 1e-9
bed *= (rv/rb) * 10**(-16/20); fx *= (rv/rf) * 10**(-14/20)
fade = np.clip((DUR - np.arange(N)/SR) / 1.5, 0, 1)
mix = voice + (bed + fx) * duck * fade
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
mix /= max(1.0, np.abs(mix).max() / .9)
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.stack([mix, mix], 1) * 32767).astype(np.int16).tobytes())
print('mix.wav', DUR)
