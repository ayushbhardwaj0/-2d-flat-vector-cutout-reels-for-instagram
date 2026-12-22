"""Background score that changes with every scene: sampled orchestra + sitar + drums (free FluidR3 soundfont through fluidsynth).
web/story.json "music" = [mood, start, end, level 0..1]; "quiet" = [start, end, level] windows where everything drops (before/after a big line).
Moods: hook drive battle danger doom fear sacred build tender victory. Writes out/music.wav"""
import json, os, subprocess, numpy as np, mido, random
from scipy.io import wavfile
ST=json.load(open('web/story.json')); T=ST['total']; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
STR,TRE,CHO,HRN,CEL,TAI,TIM,SIT,FLU,BEL,PIZ,BRS,PAD,BAS=[0,1,2,3,4,5,6,7,8,10,11,12,13,14]          # midi channels (9 is the drum kit)
PRG={STR:48,TRE:44,CHO:52,HRN:60,CEL:42,TAI:116,TIM:47,SIT:104,FLU:73,BEL:14,PIZ:45,BRS:61,PAD:89,BAS:43}; PANS={STR:50,TRE:78,CHO:64,HRN:44,CEL:80,SIT:84,FLU:48,PIZ:40}
D=62   # Sa = D4. scale used in dark moods: D Eb F# G A Bb C (Bhairav / Phrygian colour)
def score(mood,L):
    """list of (channel,note,start,length,velocity) for L seconds"""
    N=[]; r=random.Random(5); n=lambda c,p,t,d,v: N.append((c,p,t,min(d,L-t),int(max(1,min(127,v))))) if 0<=t<L-.03 else None
    ch=lambda c,ps,t,d,v:[n(c,p,t,d,v) for p in ps]; up=lambda t:t/L
    def pulse(step,v,pat='x'):
        i=0
        while i*step<L: 
            if pat[i%len(pat)]!='.': n(TAI,38 if pat[i%len(pat)]=='X' else 45,i*step,.5,v*(1.15 if pat[i%len(pat)]=='X' else .8)+r.randint(-4,4))
            i+=1
    def osti(ps,step,v0,v1,c=STR):
        i=0
        while i*step<L: n(c,ps[i%len(ps)],i*step,step*.62,v0+(v1-v0)*up(i*step)+(12 if i%4==0 else 0)); i+=1
    def prog(chords,step,c,v0,v1):
        i=0
        while i*step<L: ch(c,chords[i%len(chords)],i*step,step*1.03,v0+(v1-v0)*up(i*step)); i+=1
    if mood=='hook':
        ch(STR,[38,50,57],0,L,84); ch(CHO,[62,65,69],0,L,78); ch(HRN,[50,57],.0,L*.5,80); ch(HRN,[51,58],L*.5,L*.5,88); pulse(.536,78,'X.xx'); n(TIM,38,0,2,96)
    elif mood=='drive':
        osti([50,50,57,50,58,57,55,57],.134*1,64,84); prog([[38,45],[38,46],[43,50],[39,46]],1.072,CEL,76,88); prog([[50,57,62],[50,58,62],[55,58,62],[51,58,63]],1.072,HRN,56,76); pulse(.134,72,'X..x..x.X..x..xx')
    elif mood=='battle':
        osti([62,62,69,62,70,69,67,69],.134,78,98); osti([38,38,45,38],.268,90,100,CEL); prog([[50,57,62],[51,58,63],[53,60,65],[54,57,62]],.8,BRS,72,92); prog([[62,65,69],[63,67,70]],1.6,CHO,72,90); pulse(.134,92,'X.xxX.x.X.xxXxxx')
    elif mood=='danger':
        ch(BAS,[26,38],0,L,100); ch(BRS,[38,39],0,L*.45,84); ch(BRS,[38,44],L*.45,L*.55,92); ch(TRE,[62,63],0,L,70); ch(CHO,[50,56],.4,L,74); [n(TAI,33,t,1.5,112) for t in np.arange(0,L,1.07)]; [n(TIM,38,t+.13,1,70) for t in np.arange(0,L,1.07)]
    elif mood=='doom':
        ch(BAS,[26,38],0,L,96); prog([[62,65,70],[63,66,72]],L/2,TRE,68,96); prog([[50,57,62],[51,58,63]],L/2,STR,72,92); prog([[62,65],[63,66]],L/2,CHO,68,88); pulse(.268,84,'Xxx.')
    elif mood=='fear':
        n(BAS,38,0,L,64); [n(TAI,31,t,1.2,92) for t in np.arange(.1,L,1.07)]; [n(TAI,31,t+.24,1,64) for t in np.arange(.1,L,1.07)]; i=0
        for p,d in ((69,.9),(70,.55),(69,.5),(65,.9)): n(CEL,p-12,i,d*1.05,74); i+=d
        ch(TRE,[74],0,L,38)
    elif mood=='sacred':
        n(PAD,50,0,L,60); n(PAD,57,0,L,54); [n(SIT,p,i*.36,1.8,66+8*(i%4==0)) for i,p in enumerate((50,62,57,62,50,66,67,69,66,63,62,57)) if i*.36<L]; ch(CHO,[50,57],.1,L,46); [n(BEL,p,t,2.5,60) for p,t in ((74,0),(69,1.43))]
    elif mood=='build':
        osti([50,57,62,57],.179,54,104); prog([[38,45]],L,CEL,72,72); prog([[50,57],[51,58],[53,60],[56,62]],L/4,HRN,50,104); prog([[62,65],[63,67],[65,69],[66,72]],L/4,CHO,48,100); [n(TIM,38,t,.3,44+70*up(t)) for t in np.arange(L*.4,L,.09)]; pulse(.536,82,'X.x.')
    elif mood=='tender':
        prog([[50,57,65],[46,53,62],[48,55,64],[45,52,61]],L/4,STR,56,64); prog([[62,65],[62,65],[60,64],[61,64]],L/4,PAD,50,56); t=.25
        for p,d in ((81,.7),(79,.35),(77,.7),(76,.35),(74,1.0),(77,.4),(76,.4),(73,.5),(74,1.2)): n(FLU,p,t,d*1.05,68); t+=d
        [n(SIT,p,i*.55,1.6,50) for i,p in enumerate((50,57,62,65,46,58,62,57,48,55)) if i*.55<L]
    elif mood=='victory':
        b=1.072; prog([[50,57,62,66],[55,59,62,67],[57,61,64,69],[50,57,62,66]],b,STR,92,100); prog([[62,66,69],[62,67,71],[61,64,69],[62,66,74]],b,CHO,92,100); prog([[50,57],[55,62],[57,64],[50,62]],b,BRS,78,88); ch(BAS,[26,38],0,L,92); pulse(.134,94,'X..xX.x.X..xX.xx'); osti([62,66,69,66],.134,56,68)
        for i,(p,d) in enumerate(((74,.54),(78,.54),(79,.54),(81,1.1),(78,.5),(76,.5),(74,1.4))): n(SIT,p,sum(q for _,q in ((74,.54),(78,.54),(79,.54),(81,1.1),(78,.5),(76,.5),(74,1.4))[:i]),d,88)
        [n(BEL,p,t,3,72) for p,t in ((74,0),(78,b*2),(74,b*3))]; n(TIM,38,0,2,110)
    else: raise SystemExit('unknown mood '+mood)
    return N
def render(notes,L,tag):
    f=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000)); ev=[]
    for c,p in PRG.items(): tr.append(mido.Message('program_change',channel=c,program=p)); tr.append(mido.Message('control_change',channel=c,control=10,value=PANS.get(c,64))); tr.append(mido.Message('control_change',channel=c,control=91,value=62))
    for c,p,t,d,v in notes: ev+=[(t,1,mido.Message('note_on',channel=c,note=int(p),velocity=v)),(t+max(.04,d),0,mido.Message('note_off',channel=c,note=int(p)))]
    ev.sort(key=lambda e:(e[0],e[1])); k=0
    for t,_,m in ev: q=int(t*960); tr.append(m.copy(time=max(0,q-k))); k=max(k,q)
    tr.append(mido.MetaMessage('end_of_track',time=1400)); b=f'out/_m{tag}'; f.save(b+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-g','0.6','-R','1','-C','0','-o','synth.reverb.room-size=0.75','-o','synth.reverb.level=0.5','-o','synth.polyphony=512','-r',str(SR),'-T','wav','-F',b+'.wav',SF,b+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    return wavfile.read(b+'.wav')[1].astype(float)/32768
def quiet(x):
    """apply the story's quiet windows"""
    e=np.ones(len(x)); t=np.arange(len(x))/SR
    for a,b,l in ST.get('quiet',[]): e=np.minimum(e,1-(1-l)*np.clip((t-a)/.09,0,1)*np.clip((b-t)/.03,0,1))
    return x*e[:,None]
if __name__=='__main__':
    os.makedirs('out',exist_ok=True); M=np.zeros((int(T*SR),2))
    for i,(mood,a,b,lv) in enumerate(ST['music']):
        L=b-a; x=render(score(mood,L),L,i); n=min(len(x),int((L+1.1)*SR)); x=x[:n]; k=np.ones(n); c=int(L*SR); k[c:]=np.linspace(1,0,n-c)**2; body=x[:c]
        x=x*k[:,None]/(np.sqrt((body**2).mean())+1e-9)*.16*lv; s=int(a*SR); x=x[:len(M)-s]; M[s:s+len(x)]+=x
    M=np.tanh(quiet(M)*1.05); M*=np.minimum(1,(T-np.arange(len(M))/SR)/.6)[:,None]; wavfile.write('out/music.wav',SR,(M*32000).astype(np.int16))
