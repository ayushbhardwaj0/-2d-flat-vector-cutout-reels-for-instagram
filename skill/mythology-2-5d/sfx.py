"""Sound design: every scene gets its own ambience, instruments and hits. All made by code; a real recording is used instead when sounds/<name>.wav exists.
web/story.json "sfx" = [name, start, peak volume 0..1, ...args]. Writes out/sfx.wav"""
import numpy as np, json, os, subprocess
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
ST=json.load(open('web/story.json')); SR=44100; T=ST['total']; M=np.zeros((int(SR*T),2)); g=np.random.default_rng(3)
bp=lambda x,a,b,o=2: sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
lp=lambda x,a: sosfilt(butter(2,a,fs=SR,output='sos'),x)
tt=lambda d:np.arange(int(d*SR))/SR
ns=lambda n:g.standard_normal(n)
def verb(x,d=1.6,m=.35):
    n=int(d*SR); w=fftconvolve(x,lp(ns(n)*np.exp(-np.arange(n)/SR*4/d),5000)); y=np.zeros(len(w)); y[:len(x)]=x; return y+m*w/np.abs(w).max()*np.abs(x).max()
def fade(x,a=.4,b=.6):
    n=len(x); k=np.minimum(1,np.arange(n)/(a*SR+1))*np.minimum(1,(n-np.arange(n))/(b*SR+1)); return x*k
def slow(n,rate,lo=0.,hi=1.):
    """smooth random curve lo..hi, about `rate` changes per second"""
    k=max(4,int(n/SR*rate)+3); return np.interp(np.arange(n),np.linspace(0,n,k),g.uniform(lo,hi,k))
def add(y,x,t,v=1.):
    i=max(0,int(t*SR)); x=x[:max(0,len(y)-i)]; y[i:i+len(x)]+=x*v
def sample(name,d=None,rate=1.,a=.02,b=.4):
    """real recording sounds/<name>.wav, looped or cut to d seconds; None if missing"""
    f=f'sounds/{name}.wav'
    if not os.path.exists(f): return None
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-af',f'asetrate={int(48000*rate)},aresample={SR}','-ac','1','-f','f32le','-']) if rate!=1 else subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).astype(float)
    if name.startswith('thunder'):  # drop the lead-in so the crack lands on its time
        e=np.sqrt(np.convolve(x**2,np.ones(882)/882,'same')); x=x[max(0,int((e>.4*e.max()).argmax())-441):]
    if d:
        while len(x)<d*SR: 
            c=min(len(x)//3,SR); r=np.linspace(0,1,c); x=np.r_[x[:-c],x[-c:]*(1-r)+x[:c]*r,x[c:]]
        x=x[:int(d*SR)]
    return fade(x,a,b)
# ---- weather, places -------------------------------------------------------
def wind(d=4):
    s=sample('wind',d,a=.5,b=.8)
    if s is not None: return s
    n=int(d*SR); x=ns(n); return fade(sum(bp(x,f,f*1.35,1)*slow(n,1.1,0,1)**2*(420/f)**.35 for f in(240,330,450,620,850))+.25*lp(x,200),.5,.8)
def thunder(d=4.5,near=1.):
    s=sample('thunder_clap' if near>.6 else 'thunder_roll',a=.002,b=1.)
    if s is not None: return s[:int(d*SR)]
    n=int(d*SR); t=tt(d); y=np.zeros(n)
    for _ in range(int(26*near)): m=int(g.uniform(.01,.05)*SR); add(y,bp(ns(m),500,7000)*np.exp(-np.arange(m)/m*5),g.beta(1.2,5)*.5,g.uniform(.3,1)*near)
    r=np.zeros(n)
    for k in range(16): m=int(g.uniform(.35,1.1)*SR); q=np.arange(m)/m; add(r,lp(ns(m),g.uniform(90,330))*np.sin(np.pi*q**.45)**2,g.beta(1.1,2.2)*d*.75,g.uniform(.4,1.2))
    r=r/np.abs(r).max()*np.exp(-t*.75); return fade(verb(np.tanh(2.2*(r+.55*y/(np.abs(y).max()+1e-9))),2.2,.35),.002,1.)
def storm(d=4): return sample('thunder_storm',d,a=.05,b=1.) if os.path.exists('sounds/thunder_storm.wav') else thunder(d,.8)
def rumble(d=3):
    s=sample('tremor',d,a=.2,b=.6)
    if s is not None: return s
    n=int(d*SR); return fade(np.tanh(3*lp(ns(n),75)*slow(n,7,.4,1.2)*4)+.3*lp(ns(n),260)*slow(n,9),.3,.6)
def ocean(d=3):
    s=sample('waves',d,a=.15,b=.6)
    if s is not None: return s
    n=int(d*SR); x=ns(n); e=slow(n,.9,.25,1); return fade(lp(x,520)*2*e+bp(x,900,6000)*.5*e**3,.2,.6)
def fire(d=3):
    s=sample('fire',d,a=.2,b=.5)
    if s is not None: return s
    n=int(d*SR); y=lp(ns(n),420)*slow(n,8,.3,1)*1.2
    for _ in range(int(d*26)): m=int(g.uniform(.002,.012)*SR); add(y,bp(ns(m),900,9000)*np.exp(-np.arange(m)/m*5),g.uniform(0,d-.05),g.uniform(.3,2.2)*1.4)
    return fade(y,.2,.5)
def heartbeat(d=3,bpm=92):
    y=np.zeros(int(d*SR)); t=tt(.28); th=lambda f:np.sin(2*np.pi*(f*t+9*(1-np.exp(-t*30))/30*6))*np.exp(-t*17)
    b=0
    while b<d-.5: add(y,th(56),b); add(y,th(70),b+.19,.7); b+=60/bpm
    return np.tanh(2.4*y)
# ---- hits, voices ----------------------------------------------------------
def boom(d=2.2,f0=95,f1=34): t=tt(d); f=f1+(f0-f1)*np.exp(-t*7); return verb(np.tanh(1.8*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.6))+.35*lp(ns(len(t)),500)*np.exp(-t*9))
def water(d=3): t=tt(d); n=ns(len(t)); return (bp(n,90,700)*1.4+bp(n,900,5000)*.35)*np.minimum(1,t*3)*np.exp(-np.maximum(0,t-.7)*1.5)
def crack(d=1.5):
    x=np.zeros(int(d*SR))
    for _ in range(46): m=int(g.uniform(.004,.03)*SR); add(x,ns(m)*np.exp(-np.arange(m)/m*5),g.beta(1.3,3)*d*.8,g.uniform(.3,1))
    return verb(bp(x,200,5200),.9,.5)
def roar(d=2.0):
    t=tt(d); f=74+26*np.sin(np.pi*np.minimum(1,t/1.3))+7*np.sin(t*41)+5*np.sin(t*67); ph=np.cumsum(f)/SR; s=sum(np.sin(2*np.pi*ph*k)/k**.6 for k in range(1,22)); s=np.tanh(s*(1+.5*ns(len(t)))); return verb((bp(s,120,900)+.5*bp(s,900,2400)+.4*bp(ns(len(t)),200,1800))*np.minimum(1,t*9)*np.exp(-np.maximum(0,t-1.05)*4))
def laugh(n=6,f0=128,rate=4.6):
    """deep asura laugh: three voices, each 'ha' = breath + glottal pulses through vowel formants"""
    d=n/rate+.7; y=np.zeros(int(d*SR))
    for v,(det,dl,vol) in enumerate(((1,0,1),(.84,.035,.8),(1.19,.07,.45))):
        for i in range(n):
            L=.17 if i<n-1 else .42; t=tt(L); f=f0*det*(1.18-.36*i/n)*(1+.10*np.exp(-t*22)-.22*t/L); ph=np.cumsum(f)/SR
            src=sum(np.sin(2*np.pi*k*ph)/k**.9 for k in range(1,26))*(1+.25*np.sin(np.pi*2*ph*.5)); br=ns(len(t))*np.exp(-t*34)*3.0
            x=src*np.minimum(1,t/.035)+br; o=sum(bp(x,q*(1-w),q*(1+w),1)*a for q,w,a in((720,.10,1.),(1180,.08,.75),(2500,.07,.32),(3400,.07,.16)))
            add(y,o*np.minimum(1,t/.008)*np.minimum(1,(L-t)/.06),dl+i/rate,vol*(1-.05*i))
    return verb(np.tanh(y/np.abs(y).max()*1.8),1.5,.4)
def gulp(n=2):
    y=np.zeros(int((n*.42+.3)*SR)); t=tt(.16)
    for i in range(n): f=210+420*(t/.16)**2; add(y,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.16)**2+.12*lp(ns(len(t)),900)*np.sin(np.pi*t/.16),i*.42)
    return verb(y,.4,.2)
def shimmer(d=2.2):
    y=np.zeros(int(d*SR))
    for i in range(16): t=tt(1.2); f=587.3*2**(([0,2,4,7,9][i%5]+12*(i//5))/12); add(y,np.sin(2*np.pi*f*t)*np.exp(-t*4.5),i*.055,.5+.5*i/16)
    return verb(y,2,.5)
def page(d=.7): t=tt(d); return bp(ns(len(t)),1500,8000)*slow(len(t),26,0,1)**2*np.sin(np.pi*t/d)
# ---- Indian instruments (Sa = D) --------------------------------------------
def tanpura(d=6,sa=146.83):
    """Pa Sa Sa SA, each pluck with the slow jawari sweep up through its harmonics"""
    y=np.zeros(int(d*SR)); st=.78; i=0
    while i*st<d:
        f=[sa*.75,sa,sa*1.002,sa/2][i%4]; t=tt(min(5.,d-i*st)); s=np.zeros(len(t))
        for k in range(1,34):
            if f*k>9000: break
            c=4+15*np.exp(-t*1.1); s+=np.sin(2*np.pi*f*k*t*(1+.00004*k*k)+k)*(np.exp(-((k-c)/4.5)**2)*.55+.5/k)*np.exp(-t*(.55+.03*k))
        add(y,s*np.minimum(1,t/.012),i*st+g.uniform(-.015,.015),[.9,1,.95,1.1][i%4]); i+=1
    return fade(verb(y,1.8,.25),.5,.9)
def bell(d=3.5,f=880): t=tt(d); return verb(sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in((.5,.5,1.),(1,1,1.6),(1.004,.6,1.5),(2.01,.5,2.3),(2.98,.3,3.2),(4.2,.16,4.4))),2,.4)
def ghanta(d=3,n=2): 
    y=np.zeros(int((d+n*.5)*SR)); [add(y,bell(d,560)[:int(d*SR)],i*.5,1-.15*i) for i in range(n)]; return fade(y,.001,.5)
def conch(d=3.6):
    t=tt(d); f=293*(1-.16*np.exp(-t*5))*(1+.004*np.sin(t*31)); ph=np.cumsum(f)/SR; s=sum(np.sin(2*np.pi*ph*k)*a for k,a in((1,1),(2,.55),(3,.38),(4,.16),(5,.1)))+.05*bp(ns(len(t)),400,2500); return verb(s*np.minimum(1,t*4)*np.minimum(1,(d-t)*1.8),2.4,.5)
def membrane(f,d,dec,bend=.25,noise=.5,modes=((1,1),(1.59,.55),(2.14,.35),(2.65,.22),(3.16,.12))):
    t=tt(d); p=np.cumsum(f*(1+bend*np.exp(-t*38)))/SR; return sum(a*np.sin(2*np.pi*p*r)*np.exp(-t*dec*(.6+.4*r)) for r,a in modes)+noise*bp(ns(len(t)),900,6500)*np.exp(-t*130)
def damru(d=2,rate=11,accel=.35):
    """two-headed hand drum: fast alternating beads, two pitches, slight swing"""
    y=np.zeros(int((d+.4)*SR)); b=0; i=0
    while b<d: 
        k=b/d; add(y,membrane(395 if i%2 else 318,.22,17,.12,.9),b+g.uniform(-.004,.004),(.7+.3*(i%4==0))*(.6+.4*np.sin(np.pi*min(1,k*1.2+.12)))); b+=(1/rate)*(1.12 if i%2 else .88)*(1-accel*k); i+=1
    return verb(y,1.1,.28)
def dhol(d=4,bpm=112,style=0):
    """16-step dhol loop. B bass, T treble, X both, . rest"""
    P=['X.TTB.T.X.TTB.TT','X.T.X.TTX.T.B.TT','X...B...X...B.TT'][int(style)]; s=60/bpm/4; y=np.zeros(int((d+.6)*SR)); i=0
    lo=lambda:np.tanh(1.7*membrane(78,.55,7,.75,.25,((1,1),(1.6,.4),(2.2,.2)))); hi=lambda:membrane(330,.2,24,.08,1.1)
    while i*s<d-.02:
        c=P[i%16]; a=.85+.15*(i%8==0)
        if c in'BX': add(y,lo(),i*s,a)
        if c in'TX': add(y,hi(),i*s+g.uniform(0,.005),.5*a)
        i+=1
    return verb(y,.9,.2)
def manjira(d=4,bpm=112,every=4):
    """small brass cymbals: open 'chan' then damped 'chik'"""
    s=60/bpm/4*every; y=np.zeros(int((d+1.2)*SR)); i=0
    while i*s<d-.02:
        L=1.1 if i%2==0 else .12; t=tt(L); add(y,sum(a*np.sin(2*np.pi*f*t+f)*np.exp(-t*k) for f,a,k in((2130,.7,3.2),(2142,.7,3.),(3480,.6,4.5),(5230,.5,6),(5262,.4,6),(7900,.3,9)))*np.minimum(1,(L-t)/.02)+.3*bp(ns(len(t)),4000,12000)*np.exp(-t*90),i*s,1 if i%2==0 else .6); i+=1
    return verb(y,.8,.15)
def ghungroo(d=2,bpm=112,step=2):
    """ankle bells: a burst of tiny jingles on each foot step"""
    s=60/bpm/4*step; y=np.zeros(int((d+.5)*SR)); i=0
    while i*s<d-.02:
        for _ in range(15): f=g.uniform(3400,8200); t=tt(.16); add(y,(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.47*t))*np.exp(-t*g.uniform(28,60)),max(0,i*s+abs(g.normal(0,.022))),g.uniform(.25,1)*(1 if i%2==0 else .6))
        i+=1
    return verb(y,.6,.12)
LOW={'boom','dhol','heartbeat','rumble','thunder','storm'}   # deep sounds get upper harmonics so phone speakers play them
def phone(x): x=x/np.abs(x).max(); h=bp(np.tanh(7*lp(x,400)),170,1100); return x*.8+.5*h/np.abs(h).max()
WIDE={'wind','ocean','fire','storm','rumble','thunder','tanpura','manjira','ghungroo','shimmer','crack'}; PAN={'damru':.25,'ghungroo':-.3,'manjira':.35,'laugh':.15}
if __name__=='__main__':
    for n,t,v,*a in ST['sfx']:
        x=globals()[n](*a); x=phone(x) if n in LOW else x; x=x/np.abs(x).max()*v; i=int(t*SR); x=x[:len(M)-i]; p=PAN.get(n,0); L=x; R=x
        if n in WIDE: k=int(.013*SR); R=np.r_[np.zeros(k),x[:-k]]*.95
        M[i:i+len(x),0]+=L*(1-max(0,p)); M[i:i+len(x),1]+=R*(1+min(0,p))
    M*=np.minimum(1,(T-np.arange(len(M))/SR)/.5)[:,None]; M=np.tanh(M*1.1)/1.1; os.makedirs('out',exist_ok=True); wavfile.write('out/sfx.wav',SR,(np.clip(M,-1,1)*32000).astype(np.int16))
