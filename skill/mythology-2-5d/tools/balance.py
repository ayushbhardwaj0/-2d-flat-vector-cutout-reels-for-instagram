"""After mix.sh: python3 tools/balance.py voice-file -> voice and background level for each line, and in the gaps."""
import json,sys,subprocess,numpy as np
sr=44100; r=lambda a:np.frombuffer(subprocess.run(['ffmpeg','-v','error']+a+['-ac','2','-ar',str(sr),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32).reshape(-1,2).mean(1)
v=r(['-i',sys.argv[1],'-af','loudnorm=I=-16:TP=-2:LRA=9,aresample=44100,aformat=channel_layouts=stereo']); b=r(['-i','out/bed.wav']); st=json.load(open('web/story.json')); d=lambda x:10*np.log10((x**2).mean()+1e-12); talk=st.get('talk',[]); m=np.ones(len(b),bool)
for a,c,t in st['lines']:
    i,j=int(a*sr),int(c*sr); m[i:j]=False; k='talk' if any(x<c and y>a for x,y in talk) else 'narr'; print(f"{a:6.2f} {k} voice {d(v[i:j]):.1f} background {d(b[i:j]):.1f} difference {d(v[i:j])-d(b[i:j]):.1f}  {t[:28]}")
print(f"gaps: background {d(b[m]):.1f}")
