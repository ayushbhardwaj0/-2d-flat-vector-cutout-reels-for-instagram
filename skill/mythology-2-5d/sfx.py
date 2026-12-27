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
def cry(d=3,f0=440,first=.0):
    """small child crying: 'waaa' bursts with a rising-falling pitch, moving mouth, a rasp at the top and a gasp in between"""
    s=sample('baby_cry',d,a=.02,b=.4)
    if s is not None: return s
    y=np.zeros(int((d+.8)*SR)); b=first; r=np.random.default_rng(11)
    while b<d-.35:
        L=min(r.uniform(.72,1.15),d-b); t=tt(L); u=t/L; f=f0*r.uniform(.94,1.08)*(.80+.34*np.sin(np.pi*np.minimum(1,u*1.12)**.6)-.13*u)*(1+.012*np.sin(2*np.pi*6.3*t+r.uniform(0,6))+.006*slow(len(t),38,-1,1)); ph=np.cumsum(f)/SR
        o=np.minimum(1,t/.16)*np.minimum(1,(L-t)/.22); F=((560+620*o,190,1.),(1250+560*o,230,.75),(3150+250*o,380,.42),(4300,500,.16)); x=np.zeros(len(t))
        for k in range(1,17): q=f*k; x+=np.sin(2*np.pi*k*ph)*sum(a*np.exp(-.5*((q-c)/w)**2) for c,w,a in F)/k**.25
        rasp=np.clip(np.sin(np.pi*u),0,1)**4; x*=1+.45*rasp*np.sin(np.pi*ph)*r.uniform(.3,1); x+=.10*bp(ns(len(t)),1500,5200)*(.3+rasp)
        add(y,x*np.minimum(1,t/.05)*np.minimum(1,(L-t)/.12)*(.75+.25*np.sin(np.pi*u)),b,r.uniform(.8,1)); b+=L
        g2=tt(.17); add(y,bp(ns(len(g2)),900,3600)*np.sin(np.pi*g2/.17)**2,b+.03,.22); b+=r.uniform(.22,.34)
    return verb(y,.9,.22)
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
# ---- transition and action sounds: one per kind, so no two cuts sound alike -----
def sweep(d,path,q=.45):
    """noise whose pitch follows path=[(time 0..1, Hz)...]"""
    n=int(d*SR); u=np.arange(n)/n; f=np.interp(u,[a for a,_ in path],[np.log2(b) for _,b in path]); y=np.zeros(n); w=ns(n)
    for c in np.arange(6.2,13.2,.5): y+=bp(w,2**(c-.3),2**(c+.3))*np.exp(-((f-c)/q)**2)*2**(-(c-6)*.22)
    return y
def whoosh(d=.55): u=tt(d)/d; return verb(sweep(d,[(0,250),(.55,2600),(1,400)])*np.sin(np.pi*u**.8)**2,.6,.25)
def suck(d=.7): u=tt(d)/d; return sweep(d,[(0,180),(1,5200)])*u**3*np.minimum(1,(1-u)*30)
def rip(d=.7): t=tt(d); z=np.sign(np.sin(2*np.pi*(95+40*np.sin(t*37))*t))*slow(len(t),60,0,1)**2; return verb((bp(z,900,7000)+.7*bp(ns(len(t)),1500,9000)*slow(len(t),45,0,1)**3)*np.exp(-t*4.5),.8,.4)
def twang(f=150): t=tt(1.1); fr=f*(1+.5*np.exp(-t*30)); ph=np.cumsum(fr)/SR; return verb(sum(np.sin(2*np.pi*ph*k*(1+.0006*k*k))*np.exp(-t*(3+1.6*k))/k**.7 for k in range(1,14))+.8*ns(len(t))*np.exp(-t*160),.7,.3)
def shatter(d=1.4):
    y=np.zeros(int((d+.6)*SR)); add(y,bp(ns(int(.25*SR)),1800,9000)*np.exp(-np.arange(int(.25*SR))/SR*22),0,1.2)
    for _ in range(38): t=tt(.35); f=g.uniform(1900,7600); add(y,(np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.47*t))*np.exp(-t*g.uniform(14,34)),g.beta(1,3.2)*d,g.uniform(.05,.3))
    return verb(y,1.2,.35)
def gallop(d=2.,bpm=135):
    y=np.zeros(int((d+.4)*SR)); b=60/bpm; k=0.
    while k<d:
        for o,v in((0,.7),(.17*b*2,.8),(.33*b*2,1.)): t=tt(.13); add(y,(np.sin(2*np.pi*(150*np.exp(-t*22)+70)*t)+.35*bp(ns(len(t)),600,2600))*np.exp(-t*34),k+o,v*g.uniform(.85,1))
        k+=b*2
    return y
def swing(d=.38): u=tt(d)/d; return sweep(d,[(0,700),(.6,5200),(1,1500)],.35)*np.sin(np.pi*u)**3
def clang(f=620): t=tt(1.5); return verb(sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*k)*a for r,k,a in((1,5,1),(2.32,6,.8),(3.86,8,.7),(5.27,11,.6),(7.9,16,.5)))+ns(len(t))*np.exp(-t*110),1,.35)
def nibble(d=1.5):
    y=np.zeros(int((d+.1)*SR)); k=0.
    while k<d: n=int(g.uniform(.008,.022)*SR); add(y,bp(np.r_[ns(n)*np.exp(-np.arange(n)/n*4),np.zeros(400)],900,6500),k,g.uniform(.3,1)); k+=g.uniform(.03,.13)
    return y
def trans(k='portal'):
    """the sound of a picture transition (web/trans.js). Put it .1 s before the shot starts"""
    y=np.zeros(int(2.6*SR)); a=lambda x,t,v:add(y,x/np.abs(x).max(),t,v)
    if k=='portal': a(suck(.3),0,.6); a(fire(1.),.22,.8); a(boom(1.2,80,38),.26,.6)
    elif k=='swirl': a(sweep(.9,[(0,300),(.25,1800),(.45,500),(.7,2400),(1,300)])*np.sin(np.pi*tt(.9)/.9),0,1)
    elif k=='tear': a(rip(.8),0,.9); a(boom(1.1,70,36),.14,.5)
    elif k=='smoke': a(sweep(1.2,[(0,120),(.5,620),(1,140)],.8)*np.sin(np.pi*tt(1.2)/1.2)**2,0,1)
    elif k=='eye': a(boom(1.2,120,46),0,.8); a(suck(.45),0,.45); a(fire(.8),.12,.4)
    elif k=='flower': a(shimmer(1.4),.05,.7); a(whoosh(.7),0,.35)
    elif k=='cloth': a(sweep(.75,[(0,500),(.5,1500),(1,380)],.9)*np.sin(np.pi*tt(.75)/.75)**2*(.6+.4*slow(int(.75*SR),24)),0,1)
    elif k=='warp': a(suck(.38),0,.9); a(whoosh(.5),.22,.8); a(boom(1.,85,38),.36,.6)
    elif k=='rings': a(bell(2.,660),.08,.7); a(bell(1.6,990),.2,.3); a(whoosh(.6),0,.25)
    elif k=='burn': a(fire(1.3),0,1); a(boom(1.2,75,34),.1,.5)
    return y
LOW={'boom','dhol','heartbeat','rumble','thunder','storm'}   # deep sounds get upper harmonics so phone speakers play them
def phone(x): x=x/np.abs(x).max(); h=bp(np.tanh(7*lp(x,400)),170,1100); return x*.8+.5*h/np.abs(h).max()
WIDE={'wind','ocean','fire','storm','rumble','thunder','tanpura','manjira','ghungroo','shimmer','crack'}; PAN={'damru':.25,'ghungroo':-.3,'manjira':.35,'laugh':.15}
if __name__=='__main__':
    for n,t,v,*a in ST['sfx']:
        x=globals()[n](*a); x=phone(x) if n in LOW else x; x=x/np.abs(x).max()*v; i=int(t*SR); x=x[:len(M)-i]; p=PAN.get(n,0); L=x; R=x
        if n in WIDE: k=int(.013*SR); R=np.r_[np.zeros(k),x[:-k]]*.95
        M[i:i+len(x),0]+=L*(1-max(0,p)); M[i:i+len(x),1]+=R*(1+min(0,p))
    M*=np.minimum(1,(T-np.arange(len(M))/SR)/.5)[:,None]; M=np.tanh(M*1.1)/1.1; os.makedirs('out',exist_ok=True); wavfile.write('out/sfx.wav',SR,(np.clip(M,-1,1)*32000).astype(np.int16))
