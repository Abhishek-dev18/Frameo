# One Page · The Alchemist EP03 — sound for the watercolor look: original gentle score (felt piano + kalimba arpeggio +
# soft string pad, D major I–vi–IV–V at 70 BPM, sparse in the hook, warmer from the title, resolves at the end),
# foley from the page: paper brush rustles for every painting-in, pencil scratch for notes, page flips at the wipes,
# desert wind at the oasis, two distant hawk cries, soft paw steps for the cat, light rain for Dadi's forecast, message
# chimes on the phone, soft thumps, ticks; Sarvam voice
# on top, music ducked ~4 dB under speech, short soft reverb, 1 s fade. usage: python3 mix.py (reads events.json + voice.wav)
import json, os, wave, subprocess
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__)); SR=48000
ev=json.load(open(os.path.join(HERE,'events.json'))); DUR,EV=ev['dur'],ev['ev']; N=int(DUR*SR); VO=0.5
rng=np.random.default_rng(11)
hz=lambda m:440*2**((m-69)/12)
def tt(d): return np.arange(int(d*SR))/SR
def piano(m,d,v=.2):
    t=tt(d); f=hz(m); y=sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*(1.6+k*1.3)) for k,a in ((1,1),(2,.35),(3,.12),(4,.05)))
    return y*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.05)*v
def kal(m,d=1.2,v=.12):
    t=tt(d); f=hz(m); y=np.sin(2*np.pi*f*t)*np.exp(-t*4)+.3*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*14)
    return y*np.minimum(1,t/.003)*v
def pad(ms,d,v=.05):
    t=tt(d); y=sum(np.sin(2*np.pi*hz(m)*t+np.sin(2*np.pi*.2*t)*.4) for m in ms)/len(ms)
    return y*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2)*v
def noise(d): return rng.standard_normal(int(d*SR))
def bp(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X[(f<lo)|(f>hi)]=0; return np.fft.irfft(X,len(x))
mus=np.zeros((N,2)); fx=np.zeros((N,2))
def put(buf,x,t,g=1.,pan=0.):
    i=int(t*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; buf[i:i+len(x),0]+=x*g*(1-pan)**.5; buf[i:i+len(x),1]+=x*g*(1+pan)**.5
shots=[0]+sorted(e['t'] for e in EV if e['type']=='page')+[DUR]
B=60/70; CH=[(62,[50,57,62,66]),(59,[47,54,59,62]),(55,[43,50,55,59]),(57,[45,52,57,61])]  # D Bm G A
bar=0; t=0.3
while t<DUR-1.5:
    si=max(i for i in range(len(shots)-1) if shots[i]<=t)
    root,ch=CH[bar%4]; dens=1 if si in (0,4) else 2
    put(mus,piano(ch[0],B*4,.2),t,1,-.2)
    for k,m in enumerate(ch[1:]): put(mus,piano(m+12,B*3,.08),t+k*.03,1,.15)
    put(mus,pad([m+12 for m in ch[1:]],B*4+.6,.05),t)
    for k in range(8 if dens==2 else 4):
        st=B/2 if dens==2 else B
        m=ch[[1,2,3,2,1,3,2,3][k]]+24
        put(mus,kal(m),t+k*st,1,.35*(-1)**k)
    t+=B*4; bar+=1
put(mus,piano(62-12,4,.25),DUR-4.2); put(mus,piano(74,4,.1),DUR-4.2,1,.3)
for e in EV:
    t,ty,k=e['t'],e['type'],e.get('k',0)
    if ty=='brush':
        d=max(.3,k); x=bp(noise(d),1800,6000)*np.sin(np.linspace(0,np.pi,int(d*SR)))*(.6+.4*np.sin(2*np.pi*7*tt(d)))
        put(fx,x*.18,t,1,np.sin(t))
    elif ty=='pencil':
        d=max(.3,k); x=bp(noise(d),3000,9000)*(.5+.5*(np.sin(2*np.pi*9*tt(d))>0))*np.minimum(1,(d-tt(d))/.1)
        put(fx,x*.08,t,1,.2)
    elif ty=='page': x=bp(noise(.6),600,5000)*np.exp(-tt(.6)*6)*np.minimum(1,tt(.6)/.08); put(fx,x*.4,t)
    elif ty=='wind':
        d=k; x=bp(noise(d),200,900)*(.6+.4*np.sin(2*np.pi*.15*tt(d)))*np.minimum(1,tt(d)/2)*np.minimum(1,(d-tt(d))/2); put(fx,x*.25,t)
    elif ty=='thump': x=np.sin(2*np.pi*70*tt(.4))*np.exp(-tt(.4)*12); put(fx,x*.6,t)
    elif ty=='glass': put(fx,kal(96+[0,3,7,5,10,2,8,12][k%8],.6,.25),t,1,(k-4)*.1)
    elif ty=='tick': x=bp(noise(.2),1500,5000)*np.exp(-tt(.2)*20); put(fx,x*.35,t); put(fx,kal(86+k*4,.5,.15),t+.05)
    elif ty=='chime': [put(fx,kal(m,1.5,.16),t+i*.12,1,.3*(-1)**i) for i,m in enumerate([86,90,93,98][:3+(k>0)])]
    elif ty=='whoosh': d=k; x=bp(noise(d),300,2500)*np.sin(np.linspace(0,np.pi,int(d*SR)))**2; put(fx,x*.18,t)
    elif ty=='mist': d=k; x=bp(noise(d),150,700)*np.sin(np.linspace(0,np.pi,int(d*SR))); put(fx,x*.18,t)
    elif ty=='sheep': x=np.sin(2*np.pi*(380+30*np.sin(2*np.pi*18*tt(.5)))*tt(.5))*np.exp(-tt(.5)*4)*np.minimum(1,tt(.5)/.05); put(fx,bp(x,300,2500)*.08,t,1,-.4)
    elif ty=='click': x=bp(noise(.12),1200,4500)*np.exp(-tt(.12)*45); put(fx,x*(.5 if k<9 else .9),t,1,(k-3)*.08)
    elif ty=='fall':
        d=max(.5,k); f=np.linspace(hz(74),hz(62),int(d*SR)); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt(d)*1.5); put(fx,x*.12,t)
    elif ty=='hawk':
        d=.9; f=np.linspace(hz(91+k%2),hz(84),int(d*SR)); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt(d)*3)*np.minimum(1,tt(d)/.04)
        put(fx,bp(x+.3*noise(d)*np.exp(-tt(d)*6),900,5000)*.05,t,1,(-.4,.4,0)[k%3])
    elif ty=='rain':
        d=k; x=bp(noise(d),2500,8000)*np.minimum(1,tt(d)/.8)*np.minimum(1,(d-tt(d))/.8)
        for j in range(int(d*14)): i=int(rng.uniform(0,d)*SR); x[i:i+200]+=bp(noise(200/SR),2000,6000)*1.5 if i+200<len(x) else 0
        put(fx,x*.12,t)
    elif ty=='steps':
        for j in range(int(k*3)): x=bp(noise(.08),200,1500)*np.exp(-tt(.08)*50); put(fx,x*.25,t+j/3,1,-.5+j/(k*3))
    elif ty=='hum': [put(fx,piano(m,.7,.06),t+i*.35) for i,m in enumerate([74,76,78,81])]
# soft reverb on music
def rev(x):
    out=x.copy()
    for d,g in ((.031,.35),(.047,.3),(.071,.25),(.113,.2),(.167,.15)):
        i=int(d*SR); out[i:]+=x[:-i]*g
    return out
mus=rev(rev(mus)*.6)
tmp=os.path.join(HERE,'_v.wav'); src=os.path.join(HERE,'../../../content/books/alchemist-03/voice.wav')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-ar',str(SR),'-ac','1',tmp],check=True)
with wave.open(tmp) as w: v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
os.remove(tmp); vo=np.zeros(N); i0=int(VO*SR); vo[i0:i0+len(v)]=v[:N-i0]
e=np.abs(vo); k=int(.3*SR); e=np.convolve(e,np.ones(k)/k,'same'); duck=1-0.37*np.clip(e/(e.max()*.25+1e-9),0,1)
mus*=duck[:,None]; mus/=max(1e-9,np.abs(mus).max()); mus*=.24
fx/=max(1e-9,np.abs(fx).max()); fx*=.2*duck[:,None]**.5
out=mus+fx+vo[:,None]*.9
fi=int(.3*SR); out[:fi]*=np.linspace(0,1,fi)[:,None]
fo=int(1.0*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=max(1,np.abs(out).max()/.95)
with wave.open(os.path.join(HERE,'mix.wav'),'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes())
print('mix.wav',DUR)
