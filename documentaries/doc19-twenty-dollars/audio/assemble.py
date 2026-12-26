# assemble.py <voice dir> <out dir> -> vox.wav + timing.json (line frames, mouth envelopes per speaker)
import sys,json,os,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../script'); from lines import L
V,O=sys.argv[1:3]; SR=48000; t=.25; buf=[np.zeros(int(t*SR))]; T=[]; C=[]; CH=None
def rms(a): r=np.sqrt((a**2).mean()); return a*(.085/max(r,1e-6))
for x in L:
    if len(x)==2:
        if x[0]!='#1': buf.append(np.zeros(int(2.3*SR))); C.append(dict(n=int(x[0][1:]),title=x[1],f0=round(t*30),f1=round((t+2.0)*30))); t+=2.3
        else: C.append(dict(n=1,title=x[1],f0=-1,f1=-1))
        continue
    a,_=sf.read(f'{V}/{x[0]}.wav'); a=a if a.ndim==1 else a.mean(1); i=np.where(np.abs(a)>.006)[0]; a=rms(a[max(0,i[0]-600):i[-1]+2400]); g=x[2]*.8+.14
    T.append(dict(id=x[0],who=x[1],f0=round(t*30),f1=round((t+len(a)/SR)*30))); buf+=[a,np.zeros(int(g*SR))]; t+=len(a)/SR+g
buf.append(np.zeros(int(6*SR))); v=np.concatenate(buf); v=np.clip(v,-.98,.98); N=int(len(v)/SR*30); os.makedirs(O,exist_ok=True)
e=np.array([np.sqrt((v[int(i*1600):int(i*1600)+1600]**2).mean()) for i in range(N)]); e=np.clip((e-.012)/.13,0,1); s=np.zeros(N); p=0
for i in range(N): p=e[i] if e[i]>p else p*.55+e[i]*.45; s[i]=p
m={'f':['0']*N,'d':['0']*N}
for l in T:
    for i in range(l['f0'],min(N,l['f1']+2)): m[l['who']][i]=str(int(min(9,s[i]*9.99)))
sf.write(O+'/vox.wav',np.stack([v,v],1),SR); json.dump(dict(frames=N,total=N/30,chapters=C,lines=T,mf=''.join(m['f']),md=''.join(m['d'])),open(H+'/timing.json','w'))
print(N,N/30/60,'min')
