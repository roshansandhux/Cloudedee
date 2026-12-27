"""Six voice parts -> one vo.wav with room after each line, plus timings.json (line ids) and env.json (mouths)."""
import json,numpy as np,soundfile as sf,subprocess as sp,re
N=dict(a=[2,4,2,2,1,1,1,2,1,3,2,2,2,1,2,2,2,2,1,1,3,2],b=[1,1,4,1,2,1,2,1,3,2,1,2,3,2],c=[2]+[1]*8+[2,3,3,1,2,1,3,2,1,1,2,2,3,2,1],d=[2,3,2,3,2,2,1,4,4,2,1,2,1,2,2,4,1],e=[2,3,2,2,2,3,2,1,2,4,3,2,3,2,1,1,1,1,2,2,3,2,3,1,1,5,1,1,2,2],f=[3,3,2,2,3,1,1,1,2,2,2,2,3,1,4,2,3,1,3,1])
ADD=dict(a03=.6,a04=.6,a05=3.6,a06=.5,a07=.7,a09=.4,a10=1.0,a12=.5,a13=.5,a15=.4,a17=.6,a19=1.0,a20=.5,a21=.4,a22=2.4,
b02=.5,b04=.7,b05=.3,b06=.7,b08=.5,b09=.7,b10=.9,b11=.6,b13=.6,b14=2.8,
c02=.7,c04=.7,c05=1.3,c06=.4,c08=1.3,c09=.5,c11=1.1,c12=1.3,c13=.4,c14=1.4,c15=.7,c16=1.0,c17=1.6,c18=1.8,c19=.9,c20=1.0,c21=.5,c22=.7,c23=.8,c24=5.5,
d01=.8,d02=1.2,d03=.5,d04=.4,d06=1.0,d07=.4,d08=.5,d09=.6,d10=.7,d12=.6,d13=1.6,d14=.7,d15=.9,d16=1.2,d17=3.0,
e01=.6,e02=.6,e03=2.2,e04=.9,e05=1.9,e06=.6,e07=.4,e08=.7,e09=.6,e10=.5,e11=.5,e12=2.2,e13=.7,e14=.8,e15=.3,e16=1.2,e17=.6,e18=1.2,e19=.9,e20=1.0,e21=1.0,e22=.9,e23=2.0,e24=1.0,e25=.3,e26=.9,e27=1.6,e28=1.6,e29=1.0,e30=2.0,
f01=.5,f02=.7,f03=.7,f04=.7,f05=2.4,f06=1.8,f07=.8,f08=1.6,f09=.6,f10=.8,f11=.6,f12=1.0,f13=.6,f14=1.6,f15=.7,f16=.8,f17=.8,f18=2.0,f19=1.8,f20=5.0)
SR=48000; script={l[:3]:l[4:].strip() for l in open('script.txt') if l[:1]!='#'}; lead=.5; seg=[np.zeros(int(lead*SR),'float32')]; pos=len(seg[0]); out=[]; sub=[]; fr=int(.01*SR)
for part,cnt in N.items():
    y,_=sf.read(f'voice/{part}/vo.wav',dtype='float32'); P=[q for q in json.load(open(f'voice/{part}/timings.json'))['phrases'] if q['heard']!='[static]']; assert sum(cnt)==len(P),(part,sum(cnt),len(P)); i=0; prev=0
    for n,k in enumerate(cnt):
        L=P[i:i+k]; i+=k; id=f'{part}{n+1:02d}'; a=L[0]['start']; b=L[-1]['end']; nx=P[i]['start'] if i<len(P) else len(y)/SR
        lo,hi=int((b+.03)*SR),int((nx-.03)*SR); w=int(.02*SR); cut=min(range(lo,max(lo+1,hi-w),w//2),key=lambda q:float((y[q:q+w]**2).sum())) if hi-lo>2*w else (lo+hi)//2
        q=y[prev:cut].copy(); q[:fr]*=np.linspace(0,1,fr); q[-fr:]*=np.linspace(1,0,fr); off=pos/SR-prev/SR
        out.append(dict(id=id,start=round(a+off,3),end=round(b+off,3),text=script[id])); sub.append([dict(s=round(z['start']+off,3),e=round(z['end']+off,3)) for z in L]); seg.append(q); z=np.zeros(int(ADD.get(id,.25)*SR),'float32'); seg.append(z); pos+=len(q)+len(z); prev=cut
v=np.concatenate(seg); D=np.ceil(len(v)/SR*30)/30; v=np.concatenate([v,np.zeros(int(round(D*SR))-len(v),'float32')]); sf.write('vo.wav',v,SR)
for o,s in zip(out,sub): o['w']=[z['s'] for z in s]; o['we']=[z['e'] for z in s]
json.dump(dict(duration=round(float(D),4),lines=out),open('timings.json','w'),indent=0,ensure_ascii=False); n=SR/30; e=np.array([np.sqrt((v[int(i*n):int((i+1)*n)]**2).mean()) if int(i*n)<len(v) else 0 for i in range(int(D*30)+2)]); json.dump([round(float(min(1,(q/np.percentile(e[e>.004],80))**.8)),3) for q in e],open('env.json','w')); print(D,len(out)); print(' '.join(f"{o['id']}={o['start']:.1f}" for o in out))
