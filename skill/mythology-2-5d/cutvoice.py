"""python3 cutvoice.py in.mp3 out.wav [--echo a-b,c-d] : shorten long pauses, slight speed-up, echo on ghost lines. Prints old->new times of every phrase."""
import subprocess,sys,numpy as np,json
from scipy.signal import resample_poly
SR=44100
def ff(a,d=None,o=()): return subprocess.run(['ffmpeg','-v','error',*a],input=d,stdout=subprocess.PIPE,check=True).stdout
x=np.frombuffer(ff(['-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
d_=subprocess.run(['ffmpeg','-hide_banner','-i',sys.argv[1],'-af','silencedetect=n=-38dB:d=0.16','-f','null','-'],stderr=subprocess.PIPE,text=True).stderr
import re; v=[float(q) for q in re.findall(r'silence_(?:start|end): ([0-9.]+)',d_)]; S=list(zip(v[::2],v[1::2])); END=len(x)/SR
if S and S[-1][1]>END-.05: END=S.pop()[0]
E=[0]+[b for a,b in S]; F=[a for a,b in S]+[END]
seg=list(zip(E,F)); MAXGAP=.25
EC=[tuple(map(float,q.split('-'))) for q in (sys.argv[sys.argv.index('--echo')+1].split(',') if '--echo' in sys.argv else [])]; ghost=lambda a:any(p-.1<=a<q for p,q in EC)
TEMPO=1.05; out=[];pos=0.;M=[]
def shape(d,g):
    f=[f'atempo={TEMPO}']
    if g: f=[f'asetrate={int(SR*.93)}',f'aresample={SR}',f'atempo={TEMPO/.93:.4f}','bass=g=2:f=160','aecho=0.9:0.75:70|140|230:0.26|0.17|0.10']
    return np.frombuffer(ff(['-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',','.join(f),'-f','f32le','-'],d.tobytes()),np.float32)
bus=np.zeros(len(x)+SR*2,np.float32)
for i,(a,b) in enumerate(seg):
    d=x[max(0,int((a-.05)*SR)):int((b+.09)*SR)].copy(); n=int(.012*SR); d[:n]*=np.linspace(0,1,n); d[-n:]*=np.linspace(1,0,n)
    y=shape(d,ghost(a)); s=int(pos*SR); bus[s:s+len(y)]+=y; st=pos+.05/TEMPO*(a>0); en=st+(b-a)/TEMPO; M.append((round(a,2),round(st,2),round(en,2)))
    g=(S[i][1]-S[i][0]) if i<len(S) else 0
    pos=en+min(g,MAXGAP)-.05/TEMPO
tot=M[-1][2]+.3; import scipy.io.wavfile as w
w.write(sys.argv[2],SR,(np.clip(bus[:int(tot*SR)],-1,1)*32767).astype(np.int16)); print('total',round(tot,2)); print(' '.join(f'{a}>{s}-{e}' for a,s,e in M)); import os; os.makedirs('voice',exist_ok=True); json.dump(M,open('voice/map.json','w'))
