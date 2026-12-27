"""23 voice clips (7 voices) -> vo.wav with pauses, timings.json (line, word times) and env.json (mouths)."""
import json,subprocess as sp,numpy as np,soundfile as sf
SR=48000; J=json.load(open('words.json'))
SC={'a06':1.9,'b13':.8,'c08':.7,'d10':.8,'e14':.8,'f10':1.1,'g08':.9,'h12':.6,'i08':.9,'j12':1.3,'k09':.9,'l09':2.4} # end of a chapter
QUIET={'h05':.45,'h06':.4,'h07':.6,'h08':.55,'h04':.3,'j03':.45,'j04':.5,'j05':.35,'j06':.6,'j07':.5,'j08':.8,'j09':.7,'j10':.35,'j11':.5,'f05':.35,'f09':.6,'g04':.35,'g05':.45,'i06':.45,'k02':.4,'k04':.5,'l06':.4,'l07':.35,'b12':.4,'a02':.4,'e05':.25,'e12':.3,'e13':.4,'h09':.2,'b03':.45,'b05':.45,'d07':.55,'l02':.35,'l03':.6,'i01':.4,'i02':.35,'j01':.35,'j02':.5}
FAST={}; SLOW=set('g08 i01 i06 i08 j01 j03 j04 j05 j06 j07 j08 j09 j10 j11 j12 h05 h06 h07 h08 f08 f10 k02 b11 b12 b13 e12 g04'.split())
for i,q in J.items(): FAST[i]=(1.09 if i in SLOW or i in('i02','i03') else 1.14) if q['who'] in('N','narrator') else 1.04
GAP={i:SC.get(i,QUIET.get(i,.26 if q['who'] in('N','narrator') else .22)) for i,q in J.items()}
LOUD={'i01':-18,'g08':-17.5,'l03':-17.5,'b07':-14.5,'b08':-15,'l09':-14.5,'l08':-15,'h10':-14.5,'j09':-18,'h06':-18,'h08':-18,'f10':-18,'i08':-18,'h12':-17,'j11':-17.5,'e02':-17}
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
    W[0][1]=round(pos/SR+.03,3); L.append(dict(id=i,who=q['who'],start=W[0][1],end=round((pos+len(y))/SR-.06,3),text=q['text'],w=[x[1] for x in W],we=[x[2] for x in W])); env[i]=(pos,y)
    g=np.zeros(int(GAP[i]*SR),'float32'); seg+=[y,g]; pos+=len(y)+len(g)
v=np.concatenate(seg); D=np.ceil(len(v)/SR*30)/30; v=np.concatenate([v,np.zeros(int(round(D*SR))-len(v),'float32')]); sf.write('vo.wav',v,SR); n=SR/30; N=int(D*30)+2; E=np.zeros(N)
for i,(p,y) in env.items():
    u=np.zeros(len(v),'float32'); u[p:p+len(y)]=y; e=np.array([np.sqrt((u[int(a*n):int((a+1)*n)]**2).mean()) if int(a*n)<len(u) else 0 for a in range(N)]); E+=np.minimum(1,(e/np.percentile(e[e>.004],85))**.8)
json.dump(dict(duration=round(float(D),4),lines=L),open('timings.json','w'),indent=0,ensure_ascii=False); json.dump([round(float(x),3) for x in np.minimum(E,1)],open('env.json','w'))
print(D); [print(l['id'],l['who'],l['start'],l['end'],[f"{k}:{a}" for k,a in enumerate(l['w'])]) for l in L]
