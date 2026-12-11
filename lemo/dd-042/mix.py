# Debug Diaries #042 — score + foley + voice (numpy). Halftone Dossier sound palette: synth pop-print kit (kick, snare,
# clap, hat), square-ish 8th bass, triangle pad, marimba-like pluck (fundamental + ~4x partial); foley from window.EV:
# glyph pops, paper slides, typewriter ticks, shutter, stamp = pitch-drop boom + click, bells on the 10 % steps.
# Music empties before the verdict stamps (EV 'silence'). Voice on top, bed ~15 dB under it and ducked.
import json, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR = ev['dur']; EV = ev['ev']
N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(42)
bed = np.zeros(N); fx = np.zeros(N)
def add(buf, sig, at, g=1.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if 0 <= i < N: buf[i:j] += g * sig[:j - i]
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(n, a=0.002, d=0.2):
    tt = np.arange(n) / SR; return (1 - np.exp(-tt / a)) * np.exp(-tt / d)
def marimba(f, d=0.9):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2*np.pi*f*tt) * np.exp(-tt/0.35) + 0.4*np.sin(2*np.pi*f*4.0*tt)*np.exp(-tt/0.05)) * (1 - np.exp(-tt/0.002))
def kick():
    n = int(0.3*SR); tt = np.arange(n)/SR; f = 45 + 110*np.exp(-tt*30); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt/0.12)
def snare():
    n = int(0.2*SR); tt = np.arange(n)/SR; return (0.6*rng.standard_normal(n) + 0.5*np.sin(2*np.pi*190*tt)) * np.exp(-tt/0.05)
def hat():
    n = int(0.05*SR); x = rng.standard_normal(n); x = np.diff(np.concatenate([[0], x])); return x * np.exp(-np.arange(n)/SR/0.012) * 0.5
def sq(f, d):
    n = int(d*SR); tt = np.arange(n)/SR; s = np.sign(np.sin(2*np.pi*f*tt)) * 0.5 + 0.5*np.sin(2*np.pi*f*tt)
    k = np.ones(24)/24; s = np.convolve(s, k, 'same'); return s * env(n, 0.003, d*0.6)
def tri(f, d):
    n = int(d*SR); tt = np.arange(n)/SR; s = 2/np.pi*np.arcsin(np.sin(2*np.pi*f*tt)); a = np.minimum(1, tt/0.3) * np.minimum(1, (d-tt)/0.4); return s * np.clip(a, 0, 1)
# --- moods over time ---
moods = sorted([(e['t'], e['v']) for e in EV if e['type'] == 'mood'])
def mood_at(x):
    m = 'night'
    for a, v in moods:
        if x >= a: m = v
    return m
sil = [(e['t'], e['t'] + e.get('d', 0.6)) for e in EV if e['type'] == 'silence']
BPM = 100; b8 = 60 / BPM / 2
PROG = {'night': [50, 50, 53, 48], 'calm': [50, 55, 57, 53], 'tense': [50, 51, 50, 46], 'bright': [50, 55, 57, 62]}
MEL = {'calm': [74, 77, 81, 79, 77, 74, 72, 74], 'tense': [74, 75, 74, 70, 74, 75, 77, 75], 'bright': [74, 78, 81, 86, 81, 78, 76, 81], 'night': [74, 0, 0, 77, 0, 0, 72, 0]}
step = 0; x = 0.0
while x < DUR - 0.5:
    m = mood_at(x)
    muted = any(a - 0.05 <= x < b for a, b in sil)
    if not muted:
        bar = (step // 8) % 4; root = PROG[m][bar]; s8 = step % 8
        if m != 'night':
            if s8 in (0, 4): add(bed, kick(), x, 0.55)
            if s8 in (2, 6) and m != 'calm' or (m == 'calm' and s8 == 4): add(bed, snare(), x, 0.22)
            add(bed, hat(), x, 0.18 if s8 % 2 else 0.1)
            add(bed, sq(mid(root - 12), b8 * 0.9), x, 0.16)
        else:
            if s8 == 0: add(bed, sq(mid(root - 12), b8 * 6), x, 0.12)
        nm = MEL[m][s8]
        if nm and (s8 % 2 == 0 or m == 'bright'): add(bed, marimba(mid(nm)), x, 0.16)
        if s8 == 0: add(bed, tri(mid(root), b8 * 8), x, 0.06)
    step += 1; x += b8
# --- foley ---
def pop():
    n = int(0.07*SR); tt = np.arange(n)/SR; f = 900*np.exp(-tt*25) + 300; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt/0.02)
def slide():
    n = int(0.35*SR); x = rng.standard_normal(n); x = np.convolve(x, np.ones(30)/30, 'same'); return x * np.sin(np.linspace(0, np.pi, n)) * 2.2
def whoosh():
    n = int(0.45*SR); x = rng.standard_normal(n); out = np.zeros(n); a = 0.0
    for i in range(0, n, 480):
        k = int(4 + 60 * (1 - i / n)); seg = np.convolve(x[i:i+480], np.ones(k)/k, 'same'); out[i:i+480] = seg
    return out * np.sin(np.linspace(0, np.pi, n)) ** 2 * 3
def stampfx():
    n = int(0.6*SR); tt = np.arange(n)/SR; f = 140*np.exp(-tt*6) + 38
    boom = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt/0.22)
    click = rng.standard_normal(n) * np.exp(-tt/0.006)
    crackle = (rng.random(n) < 0.004) * rng.standard_normal(n) * np.exp(-tt/0.15) * 3
    return boom * 1.3 + click * 0.6 + crackle
def shutter():
    s = np.zeros(int(0.15*SR)); c = rng.standard_normal(int(0.008*SR)) * np.exp(-np.arange(int(0.008*SR))/SR/0.002)
    s[:len(c)] += c; s[int(0.07*SR):int(0.07*SR)+len(c)] += c * 0.7; return s * 1.2
def typ():
    n = int(0.03*SR); return rng.standard_normal(n) * np.exp(-np.arange(n)/SR/0.004) * 0.7
def plop(k):
    n = int(0.12*SR); tt = np.arange(n)/SR; f = (320 + 25*(k % 5)) * np.exp(-tt*8); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt/0.04)
def bellfx(f):
    n = int(1.4*SR); tt = np.arange(n)/SR; m = np.sin(2*np.pi*f*3.5*tt) * 1.4 * np.exp(-tt/0.4); return np.sin(2*np.pi*f*tt + m) * np.exp(-tt/0.7)
for e in EV:
    ty, at = e['type'], e['t']
    if ty == 'pop': add(fx, pop(), at, 0.35)
    elif ty == 'tick': add(fx, pop(), at, 0.08)
    elif ty == 'slide' or ty == 'paper': add(fx, slide(), at, 0.35)
    elif ty == 'whoosh': add(fx, whoosh(), at, 0.35)
    elif ty == 'cut': add(fx, slide(), at, 0.3)
    elif ty == 'stamp': add(fx, stampfx(), at + 0.07, 0.75)
    elif ty == 'shutter': add(fx, shutter(), at, 0.5)
    elif ty == 'type': add(fx, typ(), at, 0.4)
    elif ty == 'plop': add(fx, plop(int(at * 10)), at, 0.25)
    elif ty == 'bell': add(fx, bellfx(mid(74 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 24][e.get('n', 0) % 10])), at, 0.14)
    elif ty == 'ding': add(fx, bellfx(mid(86)), at, 0.2)
# --- voice ---
vp = os.path.join(ROOT, 'content', 'debug-diaries', '042', 'voice.wav')
tmp = os.path.join(HERE, '_voice48.wav')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', vp, '-ac', '1', '-ar', str(SR), tmp], check=True)
with wave.open(tmp) as w: v = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
os.remove(tmp)
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
voice *= 0.5 / (np.sqrt(np.mean(voice[voice != 0] ** 2)) * 3.2 + 1e-9)  # ~ -16 dBFS rms speech
# duck bed under voice (envelope follower)
a = np.abs(voice); k = int(0.25 * SR); envv = np.convolve(a, np.ones(k)/k, 'same'); envv /= envv.max() + 1e-9
duck = 1 - 0.55 * np.clip(envv * 4, 0, 1)
bed_rms = np.sqrt(np.mean(bed ** 2)) + 1e-9; v_rms = np.sqrt(np.mean(voice[np.abs(voice) > 0.01] ** 2)) + 1e-9
bed *= (v_rms * 10 ** (-15 / 20)) / bed_rms * 1.4
mix = voice + bed * duck + fx * 0.32
fade = np.minimum(1, (DUR - t) / 0.6); mix *= np.clip(fade, 0, 1)
mix = np.tanh(mix * 1.1) / 1.1
mix /= max(1e-9, np.abs(mix).max()) / 0.95
out = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
st = np.repeat(out[:, None], 2, axis=1)
with wave.open(os.path.join(HERE, 'mix.wav'), 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print('mix.wav', DUR, 's')
