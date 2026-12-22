"""Join out/sfx.wav and out/music.wav into out/bed.wav and hold it under the voice, moment by moment.
web/story.json: "lines" [start,end,text] = speech; "talk" [start,end] = windows where a CHARACTER speaks. The voice is about -19 dB (mix.sh sets it).
Ceilings in dB (short-time level): NARR while the narrator speaks, TALK while a character speaks, GAP between lines. Nothing is made louder."""
import json,os,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
from scipy.ndimage import gaussian_filter1d,uniform_filter1d,minimum_filter1d
E=lambda k,d:float(os.environ.get(k,d)); NARR,TALK,GAP=E('NARR',-32.5),E('TALK',-39),E('GAP',-19); H=100
rd=lambda f:wavfile.read(f)
sr,s=rd('out/sfx.wav'); _,m=rd('out/music.wav'); n=min(len(s),len(m)); s,m=s[:n]/32768,m[:n]/32768
m=m-.45*sosfilt(butter(1,[900,3200],'band',fs=sr,output='sos'),m,axis=0)   # leave room for the words
x=E('FX',1.2)*s+E('MUSIC',.38)*m; h=sr//H; k=n//h
p=(x[:k*h]**2).mean(1).reshape(k,h).mean(1); lv=10*np.log10(np.maximum(uniform_filter1d(p,20),p*.35)+1e-12); t=np.arange(k)/H
st=json.load(open('web/story.json')); c=np.full(k,GAP)
for a,b,*_ in st['lines']: c[(t>=a-.1)&(t<=b+.03)]=NARR
for a,b in st.get('talk',[]): c[(t>=a-.12)&(t<=b+.05)]=TALK
g=np.minimum(0,c-lv); g=gaussian_filter1d(minimum_filter1d(g,9),5)
y=x*(10**(np.interp(np.arange(n)/sr,t,g)/20))[:,None]; wavfile.write('out/bed.wav',sr,(np.clip(y,-1,1)*32767).astype(np.int16))
