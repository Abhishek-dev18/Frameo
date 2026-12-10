# Debug Diaries #041 — score + foley + voice (numpy). Blob Simulation sound palette: warm mallets only (marimba-like
# and kalimba-like synthesis, bowed vibraphone pad, woodblock, soft shaker); no drums, no piano-and-strings pad.
# Foley from the simulation (window.EV): felt steps for the hero, pitched pops for new messages (pitch by position),
# a two-note "nom" when a message reaches the database, a falling sigh per drop, a soft poof per removed server,
# bells on the fix. Voice on top, bed ~15 dB under it and ducked.
import json, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR = ev['dur']; EV = ev['ev']
N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(41)
bed = np.zeros(N); fx = np.zeros(N)
def add(buf, sig, at, g=1.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if 0 <= i < N: buf[i:j] += g * sig[:j - i]
def marimba(f, d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2*np.pi*f*tt) * np.exp(-tt/0.45) + 0.35*np.sin(2*np.pi*f*3.93*tt) * np.exp(-tt/0.08) + 0.1*np.sin(2*np.pi*f*9.2*tt)*np.exp(-tt/0.02)) * (1 - np.exp(-tt/0.002))
def kalimba(f, d=1.6):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2*np.pi*f*tt) * np.exp(-tt/0.7) + 0.25*np.sin(2*np.pi*f*5.4*tt)*np.exp(-tt/0.05)) * (1 - np.exp(-tt/0.001))
def bell(f, d=2.6):
    n = int(d*SR); tt = np.arange(n)/SR; m = np.sin(2*np.pi*f*3.5*tt) * 1.6 * np.exp(-tt/0.5)
    return np.sin(2*np.pi*f*tt + m) * np.exp(-tt/1.1)
def felt():
    n = int(0.06*SR); x = rng.standard_normal(n); x = np.convolve(x, np.ones(60)/60, 'same'); return x * np.exp(-np.arange(n)/SR/0.012) * 3
def woodblock(f=900):
    n = int(0.12*SR); tt = np.arange(n)/SR; return np.sin(2*np.pi*f*tt) * np.exp(-tt/0.025)
def sigh():
    n = int(0.45*SR); tt = np.arange(n)/SR; f = 520 * np.exp(-tt*2.2); ph = 2*np.pi*np.cumsum(f)/SR
    return np.sin(ph) * np.sin(np.pi*tt/tt[-1]) * 0.6
def poof():
    n = int(0.5*SR); x = rng.standard_normal(n); x = np.convolve(x, np.ones(80)/80, 'same'); return x * np.sin(np.linspace(0, np.pi, n))**2 * 4
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
# --- bed: slow marimba ostinato in D major pentatonic, 84 BPM; minor colour while broken; bright after the fix ---
BPM = 84; b8 = 60 / BPM / 2
calm = [62, 69, 66, 69, 64, 69, 66, 71]
tense = [62, 69, 65, 69, 64, 68, 65, 70]
bright = [62, 69, 66, 71, 74, 71, 69, 66]
fix_t = next(e['t'] for e in EV if e['type'] == 'fix')
surge_t = 30.0
k = 0
while k * b8 < DUR - 1.0:
    tt = k * b8
    pat = bright if tt >= fix_t else tense if tt >= surge_t else calm
    note = pat[k % 8]
    g = 0.22 if k % 2 == 0 else 0.14
    if 44.3 <= tt < 44.7: g = 0  # breath before the twist
    add(bed, marimba(mid(note - 12 if k % 4 == 0 else note)), tt, g)
    k += 1
# bowed-vibraphone pad (root + fifth), swells in
pad = 0.05 * (np.sin(2*np.pi*mid(50)*t) + 0.6*np.sin(2*np.pi*mid(57)*t)) * (0.7 + 0.3*np.sin(2*np.pi*0.2*t))
bed += pad * np.clip(t / 3, 0, 1) * np.clip((DUR - t) / 2, 0, 1)
# shaker 16ths only while the crowd surges (30–62 s)
sh = np.zeros(N); b16 = b8 / 2; k = 0
while k * b16 < DUR:
    tt = k * b16
    if 31 <= tt < fix_t:
        n = int(0.05*SR); x = rng.standard_normal(n) * np.exp(-np.arange(n)/SR/0.01); x = np.diff(np.concatenate([[0], x]))
        add(sh, x, tt, 0.05 if k % 2 else 0.08)
    k += 1
bed += sh
bed *= np.clip((DUR - t) / 1.5, 0, 1)
# --- foley ---
nd = 0
for e in EV:
    ty, at = e['type'], e['t']
    v = e.get('v', 0.5)
    if ty == 'step': add(fx, felt(), at, 0.25)
    elif ty == 'pop': add(fx, kalimba(mid(74 + int(v * 7))), at, 0.10)
    elif ty == 'nom': add(fx, marimba(mid(79)), at, 0.07); add(fx, marimba(mid(83)), at + 0.09, 0.06)
    elif ty == 'drop':
        nd += 1
        if nd % 2 == 0: add(fx, sigh(), at, 0.10)
    elif ty == 'poof': add(fx, poof(), at, 0.18); add(fx, marimba(mid(45)), at, 0.3)
    elif ty == 'cut': add(fx, woodblock(700), at, 0.25)
    elif ty == 'station': add(fx, kalimba(mid(81)), at, 0.2)
    elif ty == 'stuck': add(fx, sigh(), at, 0.25)
    elif ty == 'deliver': add(fx, marimba(mid(74)), at, 0.25); add(fx, marimba(mid(78)), at + 0.12, 0.22); add(fx, marimba(mid(81)), at + 0.24, 0.2)
    elif ty == 'rollback': add(fx, woodblock(600), at, 0.25); add(fx, woodblock(500), at + 0.1, 0.2)
    elif ty == 'stamp': add(fx, woodblock(300), at, 0.5); add(fx, marimba(mid(46)), at, 0.4)
    elif ty in ('fix', 'fix2'): add(fx, bell(mid(86)), at, 0.18); add(fx, bell(mid(93)), at + 0.15, 0.1)
    elif ty == 'verdict': add(fx, bell(mid(74), 3.0), at, 0.16)
    elif ty == 'end': add(fx, kalimba(mid(86)), at, 0.2); add(fx, kalimba(mid(90)), at + 0.15, 0.16)
bed = bed + fx * 1.0
# --- voice ---
vo = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', '041', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
v = v / (np.max(np.abs(v)) + 1e-9) * 0.9
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
k = int(0.05*SR); en = np.sqrt(np.convolve(voice**2, np.ones(k)/k, 'same'))
duck = 1 - 0.55 * np.clip(en / 0.08, 0, 1)
duck = np.convolve(duck, np.ones(int(.12*SR))/int(.12*SR), 'same')
rv = np.sqrt(np.mean(voice[np.abs(voice) > 1e-4]**2)); rb = np.sqrt(np.mean(bed**2)) + 1e-9
bed *= (rv / rb) * 10**(-15/20) * 1.6
mix = voice + bed * duck
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
st = np.stack([mix, mix], 1)
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix.wav', DUR)
