"""Name the sounds in an audio file: python3 listen.py FILE window_s hop_s [threads]. Left of || = AudioSet labels, right = closest texts of prompts.json.
Run in a work folder holding prompts.json, ast/{config.json,m.onnx} (onnx-community/ast-finetuned-audioset-10-10-0.4593-ONNX, onnx/model_quantized.onnx) and clap/{tokenizer.json,a.onnx,t.onnx} (Xenova/clap-htsat-unfused, onnx/audio_model.onnx, onnx/text_model_quantized.onnx), from huggingface.co. pip install onnxruntime tokenizers kaldi-native-fbank"""
import sys,json,subprocess,numpy as np,onnxruntime as ort,kaldi_native_fbank as kf
f=sys.argv[1]; win=float(sys.argv[2]); hop=float(sys.argv[3]); o=ort.SessionOptions(); o.intra_op_num_threads=int(sys.argv[4]) if len(sys.argv)>4 else 1
R=lambda sr:np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-']),np.float32)
id2=json.load(open('ast/config.json'))['id2label']; S=ort.InferenceSession('ast/m.onnx',o)
x=R(16000)
def ast(y):
    op=kf.FbankOptions(); op.frame_opts.dither=0; op.frame_opts.window_type='hanning'; op.mel_opts.num_bins=128; op.frame_opts.samp_freq=16000; op.use_energy=False
    b=kf.OnlineFbank(op); y=y-y.mean(); y=y/(np.abs(y).max()+1e-6)*.5; b.accept_waveform(16000,(y).tolist()); b.input_finished(); F=np.array([b.get_frame(i) for i in range(b.num_frames_ready)])[:1024]
    F=np.pad(F,((0,1024-len(F)),(0,0))); F=(F+4.2677393)/(4.5689974*2); r=S.run(None,{S.get_inputs()[0].name:F[None].astype(np.float32)})[0][0]; return 1/(1+np.exp(-r))
from tokenizers import Tokenizer
P=json.load(open('prompts.json')); tk=Tokenizer.from_file('clap/tokenizer.json'); T=ort.InferenceSession('clap/t.onnx',o); te=[]
for p in P:
    e=tk.encode('This is a sound of '+p); d={'input_ids':np.array([e.ids]),'attention_mask':np.array([e.attention_mask])}; v=T.run(None,{i.name:d[i.name] for i in T.get_inputs()})[0][0]; te.append(v/np.linalg.norm(v))
te=np.array(te); A=ort.InferenceSession('clap/a.onnx',o); z=R(48000)
def slaney(sr=48000,n=1024,m=64,lo=50,hi=14000):
    h2m=lambda f:np.where(f<1000,f*3/200,15+np.log(np.maximum(f,1e-9)/1000)*27/np.log(6.4)); m2h=lambda q:np.where(q<15,q*200/3,1000*np.exp(np.log(6.4)/27*(q-15)))
    e=m2h(np.linspace(h2m(np.float64(lo)),h2m(np.float64(hi)),m+2)); F=np.linspace(0,sr/2,n//2+1)[:,None]; return np.maximum(0,np.minimum((F-e[:-2])/(e[1:-1]-e[:-2]),(e[2:]-F)/(e[2:]-e[1:-1])))*2/(e[2:]-e[:-2])
MB=slaney(); W=np.hanning(1025)[:-1]
def clap(y):
    n=480000; y=np.tile(y,max(1,n//len(y))); y=np.pad(y,(0,max(0,n-len(y))))[:n]; y=np.pad(y,512,mode='reflect'); i=np.arange(1024)[None]+480*np.arange(1001)[:,None]; S2=np.abs(np.fft.rfft(y[i]*W))**2@MB
    d={'input_features':(10*np.log10(np.maximum(S2,1e-10)))[None,None].astype(np.float32),'is_longer':np.array([[False]])}; a=A.run(None,{i.name:d[i.name] for i in A.get_inputs()})[0][0]; return a/np.linalg.norm(a)
t=0
while t<len(x)/16000-win/2:
    p=ast(x[int(t*16000):int((t+win)*16000)]); top=p.argsort()[::-1][:6]
    a=clap(z[int(t*48000):int((t+win)*48000)]); s=te@a; c=s.argsort()[::-1][:4]
    print(f'{t:5.0f}',', '.join(f'{id2[str(i)]} {p[i]:.2f}' for i in top if p[i]>.04),'||',', '.join(f'{P[i]} {s[i]:.2f}' for i in c),flush=True); t+=hop
