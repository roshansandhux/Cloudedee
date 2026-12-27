"""Voice take -> vo.wav with a little extra room after chosen phrases, plus timings.json and env.json on the new clock."""
import json,numpy as np,soundfile as sf,subprocess as sp
ADD={'p7':.35,'p10':.45,'p16':.25,'p23':1.5,'p29':.3,'p33':.5,'p39':1.3,'p42':.2}; TAIL=3.0
sp.run('ffmpeg -y -v error -i voice.mp3 -ac 1 -ar 48000 _raw.wav',shell=True,check=True); y,sr=sf.read('_raw.wav',dtype='float32')
P=json.load(open('raw_timings.json'))['phrases']; P=[p for p in P if p['heard']!='[static]']; out=[];cur=0;sh=0;pos=0
for i,p in enumerate(P):
    p=dict(p); end=p['end']; p['start']=round(p['start']+sh,3); p['end']=round(p['end']+sh,3); out.append(p)
    if p['id'] in ADD:
        nx=P[i+1]['start']; w=int(.02*sr); a=int((end+.04)*sr); b=int((nx-.04)*sr); k=min(range(a,max(a+1,b-w),w//2),key=lambda q:float((y[q:q+w]**2).sum())); cur=cur or []; cur.append(k); sh+=ADD[p['id']]; 
seg=[];pos=0;f=int(.01*sr)
for k,(i,s) in zip(cur,ADD.items()):
    q=y[pos:k].copy(); q[-f:]*=np.linspace(1,0,f); 
    if pos: q[:f]*=np.linspace(0,1,f)
    seg+=[q,np.zeros(int(s*sr),dtype='float32')]; pos=k
q=y[pos:].copy(); q[:f]*=np.linspace(0,1,f); seg.append(q); v=np.concatenate(seg); D=round(np.ceil((len(v)/sr+TAIL)*30)/30,4); v=np.concatenate([v,np.zeros(int(D*sr)-len(v),dtype='float32')]); sf.write('vo.wav',v,sr)
json.dump(dict(duration=D,phrases=out),open('timings.json','w'),indent=1); n=sr/30; e=np.array([np.sqrt((v[int(i*n):int((i+1)*n)]**2).mean()) if int(i*n)<len(v) else 0 for i in range(int(D*30)+2)]); json.dump([round(float(min(1,(q/np.percentile(e[e>.004],80))**.8)),3) for q in e],open('env.json','w')); print(D,len(out))
