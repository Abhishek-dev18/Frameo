# One Page · Ikigai EP10 — sound: guqin-like plucks (Karplus-Strong) in a pentatonic mode on painted strokes, glassy harmonics, soft drum taps for the radio-taiso count,
# a low breathy drone under each shot, brush air, a literal silence before the dry "numbers not solid" stroke, wooden thump for the seal.
# Sarvam voice on top, music ducked ~8 dB under speech, 1 s fade out. usage: python3 mix.py (reads events.json + voice.wav)
import json, os, wave, subprocess
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__)); SR=48000
ev=json.load(open(os.path.join(HERE,'events.json'))); DUR,EV=ev['dur'],ev['ev']; N=int(DUR*SR); VO=0.5
rng=np.random.default_rng(3)
def hz(m): return 440*2**((m-69)/12)
SCALE=[50,53,55,57,60,62,65,67]          # D minor pentatonic-ish (shang mode feel)
def ks(m,d=3.0,v=.5,bright=.5):
    f=hz(m); n=int(d*SR); p=int(SR/f); buf=rng.uniform(-1,1,p); out=np.zeros(n); dec=.996+.0035*(1-bright)
    for i in range(n):
        out[i]=buf[i%p]; buf[i%p]=dec*.5*(buf[i%p]+buf[(i+1)%p])
    t=np.arange(n)/SR; return out*np.exp(-t*.9)*v
def harm(m,d=2.5,v=.25):
    t=np.arange(int(d*SR))/SR; f=hz(m+12); return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))*np.exp(-t*2.2)*np.minimum(1,t/.004)*v
def noise_band(d,lo,hi,v):
    n=int(d*SR); x=rng.normal(0,1,n); X=np.fft.rfft(x); fr=np.fft.rfftfreq(n,1/SR); X[(fr<lo)|(fr>hi)]=0; y=np.fft.irfft(X,n); return y/np.abs(y).max()*v
def env(n,a,r):
    e=np.ones(n); ia=int(a*SR); ir=int(r*SR); e[:ia]=np.linspace(0,1,ia); e[-ir:]*=np.linspace(1,0,ir); return e
def drone(m,d,v=.06):
    t=np.arange(int(d*SR))/SR; f=hz(m); y=np.sin(2*np.pi*f*t+.3*np.sin(2*np.pi*4.5*t))+.25*np.sin(2*np.pi*2*f*t)
    y=y*.8+noise_band(d,f*.8,f*3,.25); return y*env(len(y),1.2,1.5)*v
mus=np.zeros((N,2))
def add(x,t,g=1.0,pan=0.0):
    i=int(t*SR)
    if i>=N or i<0: return
    x=x[:N-i]; mus[i:i+len(x),0]+=x*g*(1-pan)**.5; mus[i:i+len(x),1]+=x*g*(1+pan)**.5
shots=sorted([e['t'] for e in EV if e['type']=='shot'])+[DUR]
roots=[38,41,43,38,45,36,38]
add(drone(38,shots[0]+.5,.05),0)
for i in range(len(shots)-1): add(drone(roots[i%len(roots)],shots[i+1]-shots[i]+1.2,.05),shots[i])
sil=[]
for e in EV:
    t,ty=e['t'],e['type']; k=e.get('k',0)
    if ty=='pluck': add(ks(SCALE[k%8]+12,3,.42),t,1,(k-2)*.15); add(ks(SCALE[k%8],2.5,.2),t+.03)
    elif ty=='harm': add(harm(SCALE[(k+3)%8]+12),t,1,(k-1.5)*.2)
    elif ty=='brush': x=noise_band(.7,1500,5000,.12); add(x*env(len(x),.2,.4),t)
    elif ty=='drop' or ty=='drip': x=harm(86,.5,.18); add(x,t); add(noise_band(.15,100,400,.15)*env(int(.15*SR),.005,.1),t+.02)
    elif ty=='swell': add(drone(57,3.5,.04),t)
    elif ty=='slash': x=noise_band(.45,800,7000,.5); add(x*env(len(x),.01,.35),t); add(ks(38,4,.6,.2),t+.1); add(ks(26,4,.5,.1),t+.1)
    elif ty=='drum': tt=np.arange(int(1.2*SR))/SR; add(np.sin(2*np.pi*(55+40*np.exp(-tt*20))*tt)*np.exp(-tt*4)*.4,t)
    elif ty=='seal': tt=np.arange(int(.6*SR))/SR; add(np.sin(2*np.pi*140*tt)*np.exp(-tt*18)*.5+noise_band(.6,2000,6000,.08)*np.exp(-tt*10),t); add(harm(74,3,.15),t+.05)
    elif ty=='silence': sil.append((t,t+e['d']))
for a,b in sil:  # literal silence: whole music bus to zero, short fades
    ia,ib=int(a*SR),int(b*SR); f=int(.06*SR)
    mus[ia:ib]*=0; mus[ia-f:ia]*=np.linspace(1,0,f)[:,None]
# voice
tmp=os.path.join(HERE,'_v.wav'); src=os.path.join(HERE,'../../../content/books/ikigai-10/voice.wav')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-ar',str(SR),'-ac','1',tmp],check=True)
with wave.open(tmp) as w: v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
os.remove(tmp); vo=np.zeros(N); i0=int(VO*SR); vo[i0:i0+len(v)]=v[:N-i0]
# duck: envelope follower on voice
e=np.abs(vo); k=int(.25*SR); e=np.convolve(e,np.ones(k)/k,'same'); duck=1-0.6*np.clip(e/ (e.max()*.25+1e-9),0,1)
mus*=duck[:,None]; mus/=max(1e-9,np.abs(mus).max()); mus*=.32
out=mus+vo[:,None]*.9
fo=int(1.0*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=max(1,np.abs(out).max()/.95)
with wave.open(os.path.join(HERE,'mix.wav'),'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes())
print('mix.wav',DUR)
