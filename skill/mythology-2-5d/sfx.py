"""few, story-moment-only sound effects, all synthesised"""
import numpy as np, json
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
ST=json.load(open('web/story.json')); SR=44100; T=ST['total']; M=np.zeros((int(SR*T),2)); g=np.random.default_rng(3)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,a): return sosfilt(butter(2,a,fs=SR,output='sos'),x)
def put(x,t,v=1,pan=0):
    x=x/np.abs(x).max()*v; n=int(t*SR); x=x[:len(M)-n]; M[n:n+len(x),0]+=x*(1-max(0,pan)); M[n:n+len(x),1]+=x*(1+min(0,pan))
def verb(x,d=1.6,m=.35):
    n=int(d*SR); ir=g.standard_normal(n)*np.exp(-np.arange(n)/SR*4/d); L=len(x)+n; w=np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(lp(ir,5000),L),L); y=np.zeros(L); y[:len(x)]=x; return y+m*w/np.abs(w).max()*np.abs(x).max()
tt=lambda d:np.arange(int(d*SR))/SR
def boom(d=2.2,f0=95,f1=34): t=tt(d); f=f1+(f0-f1)*np.exp(-t*7); return verb(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.6)+.35*lp(g.standard_normal(len(t)),500)*np.exp(-t*9))
def water(d=3): t=tt(d); n=g.standard_normal(len(t)); return (bp(n,90,700)*1.4+bp(n,900,5000)*.35)*np.minimum(1,t*3)*np.exp(-np.maximum(0,t-.7)*1.5)
def roar(d=2.0):
    t=tt(d); f=74+26*np.sin(np.pi*np.minimum(1,t/1.3))+7*np.sin(t*41)+5*np.sin(t*67); ph=np.cumsum(f)/SR; s=sum(np.sin(2*np.pi*ph*k)/k**.6 for k in range(1,22)); s=np.tanh(s*(1+.8*g.standard_normal(len(t))*.6)); return verb((bp(s,120,900)+.5*bp(s,900,2400)+.4*bp(g.standard_normal(len(t)),200,1800))*np.minimum(1,t*9)*np.exp(-np.maximum(0,t-1.05)*4))
def crack(d=1.5):
    x=np.zeros(int(d*SR)); 
    for _ in range(46): i=int(g.beta(1.3,3)*d*.8*SR); n=int(g.uniform(.004,.03)*SR); x[i:i+n]+=(g.standard_normal(n)*np.exp(-np.arange(n)/n*5)*g.uniform(.3,1))[:len(x)-i]
    return verb(bp(x,200,5200),.9,.5)
def bell(d=3.5,f=880): t=tt(d); return verb(sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in((1,1,1.6),(2.01,.5,2.3),(2.98,.3,3.2),(4.2,.16,4.4))),2,.4)
def conch(d=3.6):
    t=tt(d); f=293*(1-.16*np.exp(-t*5))*(1+.004*np.sin(t*31)); ph=np.cumsum(f)/SR; s=sum(np.sin(2*np.pi*ph*k)*a for k,a in((1,1),(2,.55),(3,.38),(4,.16),(5,.1)))+.05*bp(g.standard_normal(len(t)),400,2500); return verb(s*np.minimum(1,t*4)*np.minimum(1,(d-t)*1.8),2.4,.5)
for n,t,v,*a in ST['sfx']: put(globals()[n](*a),t,v)
M*=np.minimum(1,(T-np.arange(len(M))/SR)/.5)[:,None]; wavfile.write('out/sfx.wav',SR,(np.clip(M,-1,1)*32000).astype(np.int16))
