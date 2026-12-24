"""python3 lips.py voice.mp3   -> web/lip.json: a string with one 0/1 per video frame (30 fps), 1 = mouth open, taken from the loudness of the real voice.
In web/story.js: const LIP=await(await fetch('lip.json')).json(); const lp=(T,open='open',closed='closed')=>LIP[Math.round(T*30)]=='1'?open:closed;   (T = whole-video seconds)"""
import json,subprocess,sys,numpy as np
a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar','16200','-f','f32le','-']),np.float32)
h=540;n=len(a)//h;r=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1));r=np.convolve(r,[.25,.5,.25],'same')
loc=np.array([np.percentile(r[max(0,i-20):i+20],75) for i in range(n)]);o=((r>.022)&(r>loc*.72)).astype(int)
for i in range(1,n-1):
    if o[i-1]==o[i+1]!=o[i]:o[i]=o[i-1]
k=0
for i in range(n):          # long vowels: the lips still close for one frame now and then
    k=k+1 if o[i] else 0
    if k>=6:o[i]=0;k=0
json.dump(''.join(map(str,o)),open('web/lip.json','w'));print(n,'frames, open',round(float(o.mean()),2))
