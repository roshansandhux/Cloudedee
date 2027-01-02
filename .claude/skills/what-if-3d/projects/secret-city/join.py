"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
import os,sys
SHORT=len(sys.argv)>1 and sys.argv[1]=='short'; OUT='./' if SHORT else ''
L=[l.rstrip('\n').split(' | ',2) for l in open(OUT+'script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=.3,a02=.22,a03=.45,a04=.12,a05=.5,a06=.3,a07=.32,a08=.3,a09=.25,a10=.42,a11=5.2); DEF=.14
SP=dict(N=1.17,juno=1.08,dad=1.06,mum=1.05,station=1.04)
SLOW=set()
LOUD=dict(a05=-17); PHONE=('a05',)
def one(l):
    i,w,t=l; f=f'voice/{i}.mp3'; tp=1.1 if i in SLOW else SP.get(w,1.0); fl=f'highpass=f=70,atempo={tp}'+(',highpass=f=330,lowpass=f=3300' if i in PHONE else '')   # on the phone
    m=sp.run(['ffmpeg','-hide_banner','-i',f,'-af',fl+',apad=pad_dur=3,loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(json.loads(m[m.rindex('{'):])['input_i'])
    y=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-af',fl+',aresample=48000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)*10**((LOUD.get(i,-16)-I)/20); y=np.where(abs(y)>.8,np.sign(y)*(.8+.2*np.tanh((abs(y)-.8)/.2)),y)
    e=np.array([np.sqrt((y[a:a+h]**2).mean()) for a in range(0,len(y)-h,h)]); on=e>max(.004,np.percentile(e,95)*.035); q=np.where(on)[0]; a,b=max(0,q[0]-3),min(len(e),q[-1]+8); mx=.45 if i in SLOW else .2; P=[]; st=a; s=None
    for x in range(a,b+1):
        if x<b and not on[x]: s=x if s is None else s
        elif s is not None:
            if (x-s)*.01>mx and x<b: P.append((st,s+int(mx*50))); st=x-int(mx*50)
            s=None
    P.append((st,b)); z=[]
    for a_,b_ in P: c=y[a_*h:b_*h].copy(); n=min(360,len(c)//4); c[:n]*=np.linspace(0,1,n); c[-n:]*=np.linspace(1,0,n); z.append(c)
    def mp(v):
        v=v/tp*100; o=0
        for a_,b_ in P:
            if v<b_: return (o+max(0,v-a_))/100
            o+=b_-a_
        return o/100
    return np.concatenate(z),[[x,mp(a),mp(b)] for x,a,b in C[i]],I
with ThreadPoolExecutor(4) as ex: R=list(ex.map(one,L))
out=[np.zeros(int(.2*SR))]; n=len(out[0]); T=[]
for (i,w,t),(y,W,I) in zip(L,R):
    o=n/SR; d=len(y)/SR; ws=[[x,round(o+a,3),round(o+(W[k+1][1] if k+1<len(W) else max(a+.15,min(d,b+.03))),3)] for k,(x,a,b) in enumerate(W)]
    T.append(dict(id=i,who=w,text=' '.join(x for x,_,_ in W),words=ws,start=ws[0][1],end=ws[-1][2])); g=np.zeros(int(GAP.get(i,DEF)*SR)); out+=[y,g]; n+=len(y)+len(g)
    if not -45<I<-8 or d<.35: print('look at',i,I,d)
v=np.concatenate(out); sf.write(OUT+'vo.wav',v,SR); sp.run(['ffmpeg','-y','-v','error','-i',OUT+'vo.wav','-b:a','128k',OUT+'voice.mp3'],check=True); f=SR//30
q=np.array([np.sqrt(np.mean(v[i:i+f]**2)) for i in range(0,len(v),f)]); q=np.clip(q/(np.percentile(q,92)+1e-6),0,1)**.8
json.dump(dict(voice=round(len(v)/SR,3),lines=T,env=[round(float(x),2) for x in q]),open(OUT+'timings.json','w'),ensure_ascii=False,indent=0)
bad=[(l['id'],w) for l in T for w in l['words'] if w[2]<=w[1]]; print(len(v)/SR,'s',len(T),'lines; words with no length:',bad[:9])
for k in 'abcdefghijkl':
    z=[l for l in T if l['id'][0]==k]
    if not z: continue
    print(k,round(z[0]['start'],1),end=' ')
