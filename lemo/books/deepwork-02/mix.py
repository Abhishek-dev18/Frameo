# One Page · Deep Work EP02 — sound: original 16-bit-style chiptune (pulse 12.5/25/50 % lead, 4-bit triangle bass,
# LFSR noise drums, SNES-like echo taps ~180/270/370 ms with low-pass), one motif in regional variations per shot
# (quest board = restless staccato, skill tree = bright arpeggio, race = driving, root/formula = calm, quest = major), synthesized foley
# (blips, pings, error buzz, hits, KO blink, fanfare, crystal shimmer, steps, chomps), Sarvam voice on top,
# music ducked under speech, 1 s fade. usage: python3 mix.py (reads events.json + voice.wav)
import json, os, wave, subprocess
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__)); SR=48000
ev=json.load(open(os.path.join(HERE,'events.json'))); DUR,EV=ev['dur'],ev['ev']; N=int(DUR*SR); VO=0.5
rng=np.random.default_rng(7)
hz=lambda m:440*2**((m-69)/12)
def tt(d): return np.arange(int(d*SR))/SR
def pulse(m,d,duty=.25,v=.2):
    t=tt(d); ph=(t*hz(m))%1; y=np.where(ph<duty,1.,-1.); e=np.minimum(1,t/.004)*np.exp(-t*3.0); return y*e*v
def tri(m,d,v=.25):
    t=tt(d); ph=(t*hz(m))%1; y=4*np.abs(ph-.5)-1; y=np.round(y*7.5)/7.5; return y*np.minimum(1,(d-t)/.01)*v
def lfsr(d,v=.2,dec=30):
    n=int(d*SR); r=1; out=np.zeros(n); step=max(1,SR//12000); val=1.
    for i in range(0,n,step):
        b=(r^(r>>1))&1; r=(r>>1)|(b<<14); val=1. if r&1 else -1.; out[i:i+step]=val
    return out*np.exp(-tt(d)[:n]*dec)*v
mus=np.zeros((N,2))
def add(x,t,g=1.,pan=0.):
    i=int(t*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; mus[i:i+len(x),0]+=x*g*(1-pan)**.5; mus[i:i+len(x),1]+=x*g*(1+pan)**.5
fx=np.zeros((N,2))
def addfx(x,t,g=1.,pan=0.):
    i=int(t*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; fx[i:i+len(x),0]+=x*g*(1-pan)**.5; fx[i:i+len(x),1]+=x*g*(1+pan)**.5
shots=[0]+sorted(e['t'] for e in EV if e['type']=='shot')+[DUR]
BPM=112; B=60/BPM
MOTIF=[0,4,7,9,7,4,2,4]   # original 8-note motif (scale degrees in semitones)
modes=[  # (root, lead offsets, duty, density)
 (57,[0,3,7,3,10,7,3,0],.125,1.0),  # quest board: restless minor staccato
 (60,[0,4,7,12,7,4,9,7],.25,.5),    # skill tree: bright, sparse, echo
 (62,[0,5,7,10,7,5,3,5],.5,1.0),    # race: driving
 (57,[0,7,12,7,3,7,5,0],.25,.5),    # root + formula: calm
 (62,[0,4,7,9,12,9,7,4],.25,1.0),   # quest: major, bright
 (60,[0,4,7,9,7,4,2,0],.25,.5)]     # ending: resolves on the tonic
for si in range(len(shots)-1):
    a,b=shots[si],shots[si+1]; root,lead,duty,dens=modes[min(si,5)]
    n=int((b-a)/(B/2))
    for k in range(n):
        t=a+k*B/2
        if dens<1 and k%2: continue
        m=root+lead[k%8]+12
        add(pulse(m,B/2*.9,duty,.11),t,1,.25)
        if k%2==0: add(tri(root-12+(0 if (k//8)%2==0 else 5),B*.95,.22),t)
        if si in (0,2,4):
            if k%4==0: add(lfsr(.12,.18,35),t)
            if k%2==1: add(lfsr(.05,.06,90),t,1,-.3)
        if k%8==0: add(pulse(root+lead[(k+2)%8],B*2,.5,.04),t,1,-.4)  # harmony pad
# SNES-like echo on music bus
out=mus.copy()
for d,g in ((.18,.38),(.27,.26),(.37,.18)):
    i=int(d*SR); e=np.zeros_like(mus); e[i:]=mus[:-i]*g
    k=24; e=np.apply_along_axis(lambda c:np.convolve(c,np.ones(k)/k,'same'),0,e); out+=e[:,::-1] if d==.27 else e
mus=out
for e in EV:
    t,ty,k=e['t'],e['type'],e.get('k',0)
    if ty=='blip': addfx(pulse(84+k*2,.06,.5,.18),t)
    elif ty=='tick': addfx(pulse(91,.04,.25,.15),t); addfx(pulse(96,.05,.25,.12),t+.05)
    elif ty=='ping': addfx(np.concatenate([pulse(88+k,.05,.125,.12),pulse(93+k,.08,.125,.12)]),t,1,(k-2)*.2)
    elif ty=='buzz': addfx(pulse(40,.35,.5,.18)*np.sign(np.sin(2*np.pi*30*tt(.35))),t)
    elif ty=='shake' or ty=='hit': x=lfsr(.25,.3,14); addfx(x,t); addfx(tri(36,.2,.3),t)
    elif ty=='hit2': addfx(lfsr(.15,.3,22),t); addfx(pulse(72,.08,.5,.12),t)
    elif ty=='ko': [addfx(pulse(79-i*3,.04,.5,.12),t+i*.083) for i in range(6)]
    elif ty=='fanfare': [addfx(pulse(m,.14 if i<3 else .5,.25,.14),t+i*.13) for i,m in enumerate([72,76,79,84])]
    elif ty=='levelup': [addfx(pulse(72+i*2,.07,.125,.12),t+i*.06) for i in range(8)]
    elif ty=='shimmer': [addfx(tri(84+[0,4,7,12][i%4],.12,.12),t+i*.07,1,.3*(-1)**i) for i in range(10)]
    elif ty=='title': addfx(tri(60,.6,.2),t); addfx(pulse(72,.6,.5,.06),t)
    elif ty=='tilt': x=lfsr(.8,.08,2)*np.linspace(0,1,int(.8*SR)); addfx(x,t)
    elif ty=='swirl': [addfx(pulse(60+i*2,.05,.5,.1),t+i*.04) for i in range(12)]
    elif ty=='appear': addfx(pulse(48,.3,.5,.14),t); addfx(lfsr(.3,.12,8),t)
    elif ty=='step': addfx(lfsr(.05,.12,60),t)
    elif ty=='down': [addfx(pulse(76-i*2,.06,.25,.1),t+i*.06) for i in range(5)]
    elif ty=='up': [addfx(pulse(70+i*2,.06,.25,.1),t+i*.06) for i in range(5)]
    elif ty=='chomp': addfx(pulse(52,.08,.5,.14),t); addfx(lfsr(.06,.1,50),t)
    elif ty=='open': addfx(pulse(79,.05,.25,.12),t); addfx(pulse(86,.07,.25,.12),t+.05)
    elif ty=='shot': addfx(lfsr(.25,.06,10),t)
# voice
tmp=os.path.join(HERE,'_v.wav'); src=os.path.join(HERE,'../../../content/books/deepwork-02/voice.wav')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-ar',str(SR),'-ac','1',tmp],check=True)
with wave.open(tmp) as w: v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
os.remove(tmp); vo=np.zeros(N); i0=int(VO*SR); vo[i0:i0+len(v)]=v[:N-i0]
e=np.abs(vo); k=int(.3*SR); e=np.convolve(e,np.ones(k)/k,'same'); duck=1-0.6*np.clip(e/(e.max()*.25+1e-9),0,1)
mus*=duck[:,None]; mus/=max(1e-9,np.abs(mus).max()); mus*=.26
fx/=max(1e-9,np.abs(fx).max()); fx*=.22*duck[:,None]**.5
out=mus+fx+vo[:,None]*.9
fi=int(.3*SR); out[:fi]*=np.linspace(0,1,fi)[:,None]
fo=int(1.0*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=max(1,np.abs(out).max()/.95)
with wave.open(os.path.join(HERE,'mix.wav'),'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes())
print('mix.wav',DUR)
