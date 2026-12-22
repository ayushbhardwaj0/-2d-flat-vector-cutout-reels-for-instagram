"""Split a WAV into voice and background. Run inside a work folder holding k.onnx and NAME.wav (44.1 kHz stereo): python3 separate.py NAME [seconds] [threads] -> NAME_vox.wav, NAME_bg.wav
k.onnx = https://huggingface.co/seanghay/uvr_models/resolve/main/Kim_Vocal_2.onnx . About 1.3 s of work per second of audio on one core. pip install onnxruntime"""
import sys,time,numpy as np,onnxruntime as ort; from scipy.io import wavfile
v=sys.argv[1]; lim=float(sys.argv[2]) if len(sys.argv)>2 else None; th=int(sys.argv[3]) if len(sys.argv)>3 else 1
N=7680;H=1024;F=3072;D=256;C=H*(D-1);tr=N//2;G=C-2*tr;w=np.hanning(N+1)[:-1].astype(np.float32)
o=ort.SessionOptions();o.intra_op_num_threads=th;S=ort.InferenceSession('k.onnx',o,providers=['CPUExecutionProvider']);nm=S.get_inputs()[0].name
sr,x=wavfile.read(v+'.wav');x=x.T.astype(np.float32)/32768
if lim:x=x[:,:int(lim*sr)]
L=x.shape[1];pad=G-L%G;X=np.concatenate([np.zeros((2,tr),np.float32),x,np.zeros((2,pad+tr),np.float32)],1);out=[];t0=time.time()
idx=np.arange(N)[None]+H*np.arange(D)[:,None];nrm=np.zeros(C+N);
for i in range(D):nrm[i*H:i*H+N]+=w**2
for i in range(0,L+pad,G):
    m=X[:,i:i+C];p=np.pad(m,((0,0),(tr,tr)),mode='reflect');s=np.fft.rfft(p[:,idx]*w,axis=-1)[:,:,:F].transpose(0,2,1)
    q=np.stack([s[0].real,s[0].imag,s[1].real,s[1].imag])[None].astype(np.float32);r=S.run(None,{nm:q})[0][0]
    z=np.zeros((2,D,N//2+1),complex);z[0,:,:F]=(r[0]+1j*r[1]).T;z[1,:,:F]=(r[2]+1j*r[3]).T
    fr=np.fft.irfft(z,N,axis=-1)*w;y=np.zeros((2,C+N))
    for k in range(D):y[:,k*H:k*H+N]+=fr[:,k]
    y=(y/np.maximum(nrm,1e-8))[:,tr:tr+C];out.append(y[:,tr:tr+G])
V=np.concatenate(out,1)[:,:L]*1.009;B=x-V
for n,a in(('vox',V),('bg',B)):wavfile.write(f'{v}_{n}.wav',sr,(np.clip(a,-1,1).T*32767).astype(np.int16))
print(v,L/sr,'s audio in',round(time.time()-t0,1))
