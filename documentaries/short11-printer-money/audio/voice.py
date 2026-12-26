# free offline narrator (Kokoro af_heart), x1.05, + timing.json and vox.wav
import sys,json,subprocess,os,numpy as np,soundfile as sf,scipy.signal as ss
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/..')
from lines import LINES
from kokoro_onnx import Kokoro
D=H+'/../../../StickStory-Pack/01-assets/tts/'; out=sys.argv[1]; os.makedirs(out,exist_ok=True)
k=Kokoro(D+'kokoro-v1.0.int8.onnx',D+'voices-v1.0.bin'); SR=48000; buf=[np.zeros(int(.06*SR))]; t=.06; T=[]
for i,g,tx in LINES:
    a,sr=k.create(tx.replace(' | ',' '),voice='af_heart',speed=1.0,lang='en-us'); a=np.trim_zeros(np.where(abs(a)<.004,0,a))
    sf.write(f'{out}/r.wav',ss.resample_poly(a,2,1),SR); subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{out}/r.wav','-af','atempo=1.05',f'{out}/f.wav'],check=True)
    a,_=sf.read(f'{out}/f.wav'); d=len(a)/SR
    ch=tx.split(' | '); w=[len(c)+2 for c in ch]; s=t; caps=[]
    for c,x in zip(ch,w): e=s+d*x/sum(w); caps.append([round(s,3),round(e,3),c]); s=e
    T.append(dict(id=i,start=round(t,3),end=round(t+d,3),caps=caps)); buf+=[a,np.zeros(int(g*SR))]; t+=d+g
v=np.concatenate(buf); sf.write(f'{out}/vox.wav',np.stack([v,v],1),SR); json.dump(dict(dur=len(v)/SR,lines=T),open(H+'/../timing.json','w'),indent=0)
for x in T: print(x['id'],x['start'],x['end'])
print(len(v)/SR)
