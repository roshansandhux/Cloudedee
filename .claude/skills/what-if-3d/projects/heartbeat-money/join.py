"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
import os,sys
SHORT=len(sys.argv)>1 and sys.argv[1]=='short'; OUT='../heartbeat-short/' if SHORT else ''
L=[l.rstrip('\n').split(' | ',2) for l in open(OUT+'script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a03=.25,a06=.1,a07=.1,a09=.7,b08=.35,b15=.6,c04=.45,c10=.4,c15=.7,d06=.4,d07=.25,d09=.7,e04=.35,e13=.4,e17=.8,f06=.35,f07=.45,f09=.35,f10=.7,g01=.35,g05=.3,g13=.5,g16=.7,h03=.12,h04=.4,h06=.4,h08=.8,h09=.35,h10=.6,h11=.7,
 i04=.3,i05=.1,i06=.1,i07=.45,i08=.6,i09=.35,i10=.8,j05=.45,j06=.5,j08=.4,j09=.6,j11=.7,j12=.9,j13=1.3,k01=.2,k03=.45,k04=.45,k06=.08,k07=.08,k08=.4,k09=.25,k10=.2,k11=.6,k12=.9,k13=.5,k14=.4,k15=.5,k16=.6,k17=1.1,l03=.5,l04=.5,l05=.6,l06=.4,l07=.4,l08=.3,l09=.5,l10=.4,l11=.6,l12=1.2,m02=.3,m03=.5,m04=.4,m05=.35,m06=1.6,
 s01=.12,s02=.08,s03=.18,s04=.15,s05=.12,s06=.3,s07=.12,s08=.2,s09=.35,s10=.15,s11=.25,s12=.2,s13=2.0); DEF=.18
SP=dict(N=1.13,juno=1.06,leo=1.08,sales=1.06,mum=1.05,principal=1.05,manager=1.08,host=1.08,reporter=1.08)
SLOW=set('h07 h08 h09 h10 j09 j11 j12 j13 k03 k04 k12 k14 k15 k16 k17 l02 l03 l04 l05 l07 l08 l09 l10'.split())
LOUD=dict(e02=-18,e03=-18,k12=-17,l12=-17,m05=-18,k14=-17); PHONE=('b02','b04','b06','j08','j11')
if SHORT: SP=dict(N=1.16,juno=1.1,leo=1.12,teacher=1.08,grandma=1.05); SLOW=set()
def one(l):
    i,w,t=l; f=f'voice/{i}.mp3'; tp=1.0 if i in SLOW else SP.get(w,1.0); fl=f'highpass=f=70,atempo={tp}'+(',highpass=f=330,lowpass=f=3300' if i in PHONE else '')   # on the phone
    m=sp.run(['ffmpeg','-hide_banner','-i',f,'-af',fl+',apad=pad_dur=3,loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(json.loads(m[m.rindex('{'):])['input_i'])
    y=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-af',fl+',aresample=48000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)*10**((LOUD.get(i,-16)-I)/20); y=np.where(abs(y)>.8,np.sign(y)*(.8+.2*np.tanh((abs(y)-.8)/.2)),y)
    e=np.array([np.sqrt((y[a:a+h]**2).mean()) for a in range(0,len(y)-h,h)]); on=e>max(.004,np.percentile(e,95)*.035); q=np.where(on)[0]; a,b=max(0,q[0]-3),min(len(e),q[-1]+8); mx=.6 if i in SLOW else (.2 if SHORT else .28); P=[]; st=a; s=None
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
for k in 'abcdefghijklmnops':
    z=[l for l in T if l['id'][0]==k]
    if not z: continue
    print(k,round(z[0]['start'],1),end=' ')
