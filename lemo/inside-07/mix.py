"""Sound for Sunday Inside EP 07 (capacitive touchscreen scale zoom): voice; D major at 90 bpm with a lead instrument per level
(vibraphone on you, marimba on the phone, nylon guitar on the grid, harp under the fingertip, glockenspiel on one crossing);
small-machine foley (sight-line blips, ring-lock bells, dive whooshes, scan blips per driven row, layer pops, field hum ticks).
Run with LIB=<lemo-opuscar root>."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB'); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh, thump
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'out', 'events.json'))); EV = D['ev']; DUR = float(D['dur']); N = int(DUR * SR) + SR
vo = np.zeros((N, 2), np.float32)
for e in EV:
    if e['type'] != 'vo': continue
    x, sr = sf.read(os.path.join(HERE, 'vo', e['id'] + '.wav'))
    if x.ndim > 1: x = x.mean(1)
    x = soxr.resample(x, sr, SR); x = hp(x, 80) / (np.abs(x).max() + 1e-9) * .7
    add(vo, compress(x, thr=.18, ratio=3.0, att=.003, rel=.12).astype(np.float32), e['t'], 1.0, 0)
vmask = lp((np.abs(vo.mean(1)) > 1e-3).astype(float), 3, 1) > .2
fx = np.zeros((N, 2), np.float32); ev = []
def blip(f, d=.06):
    n = int(d * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt * (1 + tt * 3)) * np.exp(-tt / .02) * .2).astype(np.float32)
DN = ['D6', 'E6', 'F#6', 'A6', 'B6', 'D7']
for e in EV:
    t = e['t']; ty = e['type']
    if ty == 'sight':
        for i in range(8): add(fx, blip(880 + i * 110), t + i * e['d'] / 8, 1.0, -.4 + i * .1)
    elif ty == 'lock':
        add(fx, lp(click(pitch=.8), 3000) * .2, t, 1.0, .3); ev.append((t + .02, 'glockenspiel', ['D6', 'F#6', 'A6', 'D7'][e['k']], 1.2, .55, .3, .6))
    elif ty == 'dive':
        add(fx, lp(whoosh(e['d'] + .3), 2600) * .18, t - .1, 1.0, 0); ev.append((t + e['d'], 'timpani', 'D2', 1.5, .5, 0, .7))
    elif ty == 'back': add(fx, lp(whoosh(e['d']), 3000) * .2, t, 1.0, 0)
    elif ty == 'route':
        n = int(e['d'] * 8)
        for i in range(n): add(fx, blip(1100 + (i % 3) * 90, .035) * .6, t + i * e['d'] / n, 1.0, -.4 + .8 * i / n)
    elif ty == 'pop': add(fx, lp(click(pitch=1.0), 3000) * .2, t, 1.0, -.2); ev.append((t + .02, 'vibraphone', 'A5', 1.0, .45, -.2, .6))
    elif ty == 'lens':
        for i in range(5): add(fx, blip(500 + i * 90, .05) * .7, t + i * .05, 1.0, .1)
    elif ty == 'digit': add(fx, lp(click(pitch=1.3), 4000) * .12, t, 1.0, -.2 + e['i'] * .08); ev.append((t, 'glockenspiel', DN[e['i']], .7, .32, .1, .5))
    elif ty == 'timer':
        for i in range(int(e['d'] * 4)): add(fx, lp(click(pitch=1.5), 4000) * .08, t + i * .25, 1.0, .2)
    elif ty == 'whiz': add(fx, lp(whoosh(e['d']), 2400) * .14, t, 1.0, -.3)
    elif ty == 'reveal':
        for p, dt in [('D6', 0), ('A6', .08)]: ev.append((t + dt, 'glockenspiel', p, 1.2, .5, .3, .6))
    elif ty == 'ok':
        for i, p in enumerate(['A5', 'D6']): ev.append((t + i * .1, 'marimba', p, .8, .45, .2, .6))
    elif ty == 'no':
        for i, p in enumerate(['C5', 'A4']): ev.append((t + i * .12, 'marimba', p, .8, .45, -.2, .6))
    elif ty == 'gate':
        for i in range(4): add(fx, blip(500 + i * 150, .05), t + i * .07, 1.0, -.2)
    elif ty == 'store': ev.append((t, 'vibraphone', 'F#5', 1.6, .45, .3, .6))
    elif ty == 'retry':
        for i, p in enumerate(['D5', 'F#5', 'A5', 'D5']): ev.append((t + i * .15, 'harp', p, 1.0, .4, .2, .6))
    elif ty == 'radio':
        for i in range(int(e['d'] / .6)): add(fx, blip(1400, .08) * .4, t + i * .6, 1.0, .3)
    elif ty == 'type':
        for i in range(int(e['d'] * 10)): add(fx, lp(click(pitch=1.6), 5000) * .06, t + i * .1, 1.0, .2)
    elif ty == 'box': add(fx, blip(900 + e['i'] * 60, .04) * .7, t, 1.0, -.3 + e['i'] * .06)
BEAT = 60 / 90
def bed(t0, t1, lead, notes, root):
    t = t0; i = 0
    while t < t1:
        ev.append((t, 'contrabass_pizz', root if i % 4 != 2 else root[:-1] + str(int(root[-1]) + 1), .6, .42, -.05, .8))
        if i % 2 == 0 or lead not in ('guitar_nylon', 'harp'): ev.append((t, lead, notes[i % len(notes)], .9, .36, .2, .55))
        t += BEAT; i += 1
dv = [e['t'] for e in EV if e['type'] == 'dive']; back = [e['t'] for e in EV if e['type'] == 'back'][0]
bed(0.2, dv[0], 'vibraphone', ['D5', 'A4', 'F#5', 'A4', 'E5', 'A4'], 'D2')
bed(dv[0] + 1.6, dv[1], 'marimba', ['D5', 'A4', 'F#5', 'A4', 'E5', 'A4'], 'G1')
bed(dv[1] + 1.6, dv[2], 'guitar_nylon', ['D4', 'A4', 'D5', 'A4', 'F#4', 'A4'], 'B1')
bed(dv[2] + 1.6, dv[3], 'harp', ['A4', 'D5', 'F#5', 'D5', 'B4', 'D5'], 'G1')
bed(dv[3] + 1.6, back, 'glockenspiel', ['A5', 'D6', 'F#6', 'D6'], 'D2')
for i, p in enumerate(['A5', 'F#5', 'D5', 'A4', 'F#4', 'D4', 'A3', 'D3']): ev.append((back + i * .25, 'harp', p, 1.5, .5, .3 - .08 * i, .6))
bed(back + 2.8, DUR - 1.0, 'vibraphone', ['D5', 'A4', 'F#5', 'A4', 'E5', 'A4'], 'D2')
ev.append((DUR - 1.6, 'vibraphone', 'D4', 3.0, .5, 0, .6))
S.seed(5)
mus = S.render(ev, dur=N / SR, master=False); mus = S.room(mus, size=.35, mix=.16)[:N].astype(np.float32); mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
mus = mus - .5 * np.stack([bp(mus[:, c], 300, 4000, 2) for c in range(2)], 1).astype(np.float32)
def rms(x, m): return np.sqrt(np.mean(x[m] ** 2)) + 1e-12
mus *= (rms(vo, vmask) / rms(mus, vmask)) * 10 ** (-11 / 20); fx *= (rms(vo, vmask) / rms(fx, vmask)) * 10 ** (-10 / 20)
mix = (vo + mus + fx)[:int(DUR * SR)]; tt = np.arange(len(mix)) / SR; mix *= np.clip((DUR - tt) / 1.5, 0, 1)[:, None]
mix = np.stack([limit(mix[:, c], .9) for c in range(2)], 1); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR); print('ok')
