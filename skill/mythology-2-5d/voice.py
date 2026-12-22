"""DEMO narration only (free Piper voice). For real reels use the user's own MP3. usage: python3 voice.py pratham"""
import json
import subprocess,os,sys,wave
from piper import PiperVoice,SynthesisConfig
ST=json.load(open('web/story.json')); L=ST['lines']; TT=ST['total']
dur=lambda f:float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
V=PiperVoice.load(f'voice/{sys.argv[1]}.onnx'); N=sys.argv[1]
AF='silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-17:TP=-2,aresample=44100'
for i,(a,b,t) in enumerate(L):
    for ls in (1.0,.92,.85,.78,.72,.66):
        with wave.open('voice/r.wav','wb') as w: V.synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=ls,noise_scale=.6,noise_w_scale=.7))
        w=f'voice/{N}_{i}.wav'; subprocess.run(['ffmpeg','-y','-v','error','-i','voice/r.wav','-af',AF,w],check=True); d=dur(w)
        if d<=b-a+.05: break
    print(i,ls,round(d,2),'window',round(b-a,2))
inp=sum([['-i',f'voice/{N}_{i}.wav'] for i in range(len(L))],[]); f=';'.join(f'[{i}]adelay={int(x[0]*1000)}[a{i}]' for i,x in enumerate(L))+';'+''.join(f'[a{i}]' for i in range(len(L)))+f'amix={len(L)}:normalize=0,highpass=f=75,equalizer=f=130:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,apad=whole_dur='+str(TT)+'[o]'
subprocess.run(['ffmpeg','-y','-v','error',*inp,'-filter_complex',f,'-map','[o]','-t',str(TT),f'voice/voice_{N}.wav'],check=True)
