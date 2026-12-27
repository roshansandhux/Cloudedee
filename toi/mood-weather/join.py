"""23 voice clips (7 voices) -> vo.wav with pauses, timings.json (line, word times) and env.json (mouths)."""
import json,subprocess as sp,numpy as np,soundfile as sf
SR=48000; J=json.load(open('words.json'))
GAP=dict(a01=.12,a02=.22,a03=.16,a04=.22,a05=.15,a06=.03,a07=.18,a08=.25,a09=.08,a10=.2,a11=.22,a12=.2,a13=.08,a14=.35,a15=.25,a16=.3,a17=.4,a18=.18,a19=.35,a20=.65,a21=.3,a22=.3,a23=2.0)
FAST={'a15':1.1,'a16':1.08,'a17':1.05,'a19':1.08,'a20':1.08,'a22':1.05,'a21':1.1,'a10':1.05,'a04':1.05,'a06':1.05,'a23':1.0}; SLOW={'a15','a16','a17','a20','a19','a21'}
LOUD={'a17':-19,'a15':-17.5,'a22':-18,'a06':-14.5,'a07':-15,'a23':-15}
seg=[np.zeros(int(.25*SR),'float32')]; pos=len(seg[0]); L=[]; env={}
for i,q in J.items():
    k=FAST.get(i,1.16); f=f'voice/{i}.mp3'
    r=sp.run(f'ffmpeg -v error -i {f} -af "highpass=f=70,atempo={k},aresample=48000" -ac 1 -f f32le -',shell=True,capture_output=True,check=True).stdout; y=np.frombuffer(r,'float32').copy()
    m=sp.run(f'ffmpeg -hide_banner -i {f} -af loudnorm=print_format=json -f null -',shell=True,capture_output=True,text=True).stderr; I=float(json.loads(m[m.rindex('{'):])['input_i']); 
    if I<-60: raise SystemExit(i+' silent')
    y*=10**((LOUD.get(i,-16)-I)/20); y=np.tanh(y*1.02)/1.02 if abs(y).max()>.95 else y
    w=int(.01*SR); e=np.array([np.sqrt((y[a:a+w]**2).mean()) for a in range(0,len(y)-w,w)]); on=np.where(e>max(.004,np.percentile(e,95)*.04))[0]; a=max(0,int(on[0]*w-.03*SR)); b=min(len(y),int(on[-1]*w+.09*SR)); y=y[a:b]
    on2=e[a//w:b//w]>max(.004,np.percentile(e,95)*.04); keep=.32 if i in SLOW else .14; cuts=[]; st=None # shorten long silences inside the line
    for x,v_ in enumerate(on2):
        if not v_: st=x if st is None else st
        elif st is not None:
            if (x-st)*.01>keep+.06: c=(st+x)//2; h=int(((x-st)*.01-keep)*50); cuts.append(((c-h)*w,(c+h)*w))
            st=None
    raw=y; P=[]; p0=0; f=int(.006*SR)
    for c0,c1 in cuts: q_=raw[p0:c0].copy(); q_[-f:]*=np.linspace(1,0,f); P.append(q_); p0=c1
    P.append(raw[p0:].copy()); y=np.concatenate(P); fix=lambda t_: t_-sum(min(max(t_-(c0+a)/SR,0),(c1-c0)/SR) for c0,c1 in cuts); n=int(.012*SR); y[:n]*=np.linspace(0,1,n); y[-n*3:]*=np.linspace(1,0,n*3)
    off=pos/SR-a/SR; W=[[t,round(fix(s/k)+off,3),round(fix(z/k)+off,3)] for t,s,z in q['words']]
    L.append(dict(id=i,who=q['who'],start=round(max(pos/SR,min(W[0][1],pos/SR+.6)),3),end=round((pos+len(y))/SR-.06,3),text=q['text'],w=[x[1] for x in W],we=[x[2] for x in W])); env[i]=(pos,y)
    g=np.zeros(int(GAP[i]*SR),'float32'); seg+=[y,g]; pos+=len(y)+len(g)
v=np.concatenate(seg); D=np.ceil(len(v)/SR*30)/30; v=np.concatenate([v,np.zeros(int(round(D*SR))-len(v),'float32')]); sf.write('vo.wav',v,SR); n=SR/30; N=int(D*30)+2; E=np.zeros(N)
for i,(p,y) in env.items():
    u=np.zeros(len(v),'float32'); u[p:p+len(y)]=y; e=np.array([np.sqrt((u[int(a*n):int((a+1)*n)]**2).mean()) if int(a*n)<len(u) else 0 for a in range(N)]); E+=np.minimum(1,(e/np.percentile(e[e>.004],85))**.8)
json.dump(dict(duration=round(float(D),4),lines=L),open('timings.json','w'),indent=0,ensure_ascii=False); json.dump([round(float(x),3) for x in np.minimum(E,1)],open('env.json','w'))
print(D); [print(l['id'],l['who'],l['start'],l['end'],[f"{k}:{a}" for k,a in enumerate(l['w'])]) for l in L]
