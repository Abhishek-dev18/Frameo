# Debug Diaries #039 — score + foley + voice (numpy). Circuit-board sound palette: a drone tuned to mains hum (G1 ≈ 49 Hz)
# with its fifth, soft 16th ticks at 100 BPM that drop out before the verdict, relay clicks on plots and pad events,
# a filtered noise burst on each cut, FM bells on the fix and the echo. Voice on top, bed ~15 dB under it.
import json, os, subprocess, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR = ev['dur']
EV = ev['ev']
N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(39)
def env(a, d, n): x = np.ones(n); ka = int(a * SR); kd = int(d * SR); x[:ka] = np.linspace(0, 1, max(ka, 1))[:ka]; x[-kd:] *= np.linspace(1, 0, max(kd, 1))[:kd] if kd else 1; return x
bed = np.zeros(N)
# drone: G1 + D2 + G2, slow swell, dips during the verdict silence
dr = 0.5 * np.sin(2*np.pi*49*t) + 0.3 * np.sin(2*np.pi*73.4*t) + 0.18 * np.sin(2*np.pi*98*t) + 0.08 * np.sin(2*np.pi*147*t)
gate = np.clip(t / 2, 0, 1) * np.clip((DUR - t) / 1.5, 0, 1)
bed += 0.10 * dr * gate * (0.8 + 0.2 * np.sin(2*np.pi*0.1*t))
# tremolo pad (alternating = live traffic) until the fix, then a steady tone (direct = healthy)
pad = 0.06 * (np.sin(2*np.pi*196*t) + 0.6*np.sin(2*np.pi*293.7*t))
trem = np.where(t < 67.19, 0.5 + 0.5*np.sin(2*np.pi*4*t), 1.0)
bed += pad * trem * gate * np.clip((t - 19.4) / 1.5, 0, 1)
# 16th ticks
b16 = 60 / 100 / 4
def add(sig, at, g=1.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if 0 <= i < N: bed[i:j] += g * sig[:j - i]
tick = np.sin(2*np.pi*3200*np.arange(int(0.02*SR))/SR) * np.exp(-np.arange(int(0.02*SR))/SR/0.004)
k = 0
while k * b16 < DUR - 1:
    tt = k * b16
    quiet = (47.4 <= tt < 50.9) or (2.74 <= tt < 3.8) or (38.4 <= tt < 39.4)
    if not quiet and tt > 0.3: add(tick, tt, 0.05 if k % 4 else 0.09)
    k += 1
def click():
    n = int(0.03*SR); x = rng.standard_normal(n) * np.exp(-np.arange(n)/SR/0.003)
    y = np.zeros(n + int(0.012*SR)); y[:n] += x; y[int(0.012*SR):] += 0.7 * x; return y
def burst(d=0.9):
    n = int(d*SR); x = rng.standard_normal(n); x = np.convolve(x, np.ones(30)/30, 'same'); return x * np.exp(-np.arange(n)/SR/0.22)
def bell(f, d=2.4):
    n = int(d*SR); tt = np.arange(n)/SR; m = np.sin(2*np.pi*f*1.4*tt) * 2.2 * np.exp(-tt/0.6)
    return np.sin(2*np.pi*f*tt + m) * np.exp(-tt/0.9)
for e in EV:
    ty, at = e['type'], e['t']
    if ty == 'plot': add(click(), at, 0.18)
    elif ty == 'cut': add(burst(), at, 0.55); add(np.sin(2*np.pi*55*np.arange(int(.5*SR))/SR)*np.exp(-np.arange(int(.5*SR))/SR/.15), at, 0.5)
    elif ty == 'off': add(click(), at, 0.35)
    elif ty == 'drop': add(np.sin(2*np.pi*110*np.arange(int(.4*SR))/SR)*np.exp(-np.arange(int(.4*SR))/SR/.1), at, 0.4)
    elif ty == 'arrive': add(click(), at, 0.3); add(bell(880, 1.0), at, 0.06)
    elif ty == 'connect': add(bell(587.3, 1.4), at, 0.12)
    elif ty == 'whip': n = int(.35*SR); add(rng.standard_normal(n)*np.sin(np.linspace(0, np.pi, n))*0.5, at - 0.1, 0.25)
    elif ty in ('promote', 'clue'): add(bell(587.3, 1.6), at, 0.16)
    elif ty == 'verdict': add(bell(392, 2.6), at, 0.2)
    elif ty in ('fix', 'gate', 'echo'): add(bell(784, 2.2), at, 0.16); add(bell(1174.7, 2.0), at + 0.12, 0.08)
# voice
vo = os.path.join(HERE, '..', '..', 'content', 'debug-diaries', '039', 'voice.wav')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
v = v / (np.max(np.abs(v)) + 1e-9) * 0.9
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
# duck: envelope of the voice
k = int(0.05*SR); en = np.sqrt(np.convolve(voice**2, np.ones(k)/k, 'same'))
duck = 1 - 0.6 * np.clip(en / 0.08, 0, 1)
duck = np.convolve(duck, np.ones(int(.12*SR))/int(.12*SR), 'same')
rv = np.sqrt(np.mean(voice[voice != 0]**2)); rb = np.sqrt(np.mean(bed**2)) + 1e-9
bed *= (rv / rb) * 10**(-15/20) * 1.6
mix = voice + bed * duck
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
st = np.stack([mix, mix], 1)
import wave
with wave.open(os.path.join(HERE, 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix.wav', DUR)
