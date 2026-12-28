"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
L=[l.rstrip('\n').split(' | ',2) for l in open('script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=1.0,a02=.7,a03=.6,a05=.9,a06=.5,a09=.7,a10=.7,a11=.9,a12=1.2,a13=.9,a14=1.6,b01=.8,b02=.9,b03=.6,b04=.7,b06=.6,b08=1.0,b11=.7,b13=1.0,b14=.9,b17=.5,b18=1.1,b19=.6,b20=1.6,
 c01=.8,c03=.9,c04=.7,c05=1.6,d01=1.0,d02=.8,d04=.7,d06=.5,d08=.9,d09=1.0,d10=1.0,d11=.7,d14=.7,d15=.8,d16=.9,d17=.8,d18=1.0,d19=1.1,d20=1.0,d21=1.6,e01=1.0,e02=.7,e03=.8,e04=.9,e05=1.0,e06=1.6,
 f01=.5,f02=.7,f03=.8,f04=.6,f05=.9,f06=.7,f08=.7,f09=1.0,f10=.8,f11=1.2,f12=1.1,f13=1.6,g01=1.4,g02=1.1,g03=.5,g04=1.3,g05=1.4,g06=.6,g07=1.0,g08=.9,g09=.7,g10=1.1,g11=1.7,
 h01=.9,h02=.8,h03=.9,h05=.7,h07=.7,h08=.5,h09=1.0,h10=1.7,i01=.7,i03=.5,i05=1.0,i06=.8,i07=1.0,i08=.7,i09=1.0,i10=.6,i12=.8,i14=1.2,i15=1.3,j01=.8,j02=.8,j05=1.0,j07=.8,j08=.5,j09=.8,j10=1.0,j11=.7,j13=.4,j14=1.8,
 k02=.7,k04=.8,k05=1.0,k06=.6,k07=1.1,k08=.8,k09=.7,k10=.8,k12=1.0,k13=.6,k14=.8,k15=1.0,k16=.8,k17=.7,k18=1.7,l01=.8,l02=1.0,l03=1.1,l04=.9,l05=.8,l06=1.4,l07=.9,l08=1.1,l09=1.0,l10=1.3,l11=.6,l12=1.8,
 m01=1.4,m02=.7,m04=.8,m05=.8,m06=.9,m07=1.0,m08=.7,m09=.7,m10=1.3,m11=.6,m12=.8,m13=1.0,m14=1.8,n01=.9,n02=1.0,n03=.9,n04=.9,n05=.8,n06=.8,n07=.8,n08=.7,n10=.8,n12=.9,n13=1.1,n14=1.2,n15=.7,n16=1.2,n17=1.8,
 o01=.5,o02=.9,o03=.7,o04=.7,o05=.8,o06=.6,o07=.4,o08=1.1,o09=.8,o10=1.0,o11=.6,o13=.4,o14=1.1,o15=.8,o16=.7,o17=2.0,p01=.8,p02=1.1,p03=.9,p04=.9,p05=1.3,p06=.9,p07=1.1,p08=.7,p09=1.1,p10=1.8,p11=1.5,p12=2.4,
 q01=.7,q02=.8,q03=.8,q04=.7,q05=.9,q06=.7,q07=1.5,q08=.7,q09=.6,q10=.8,q11=.7,q12=.7,q13=1.3,q14=1.2,q15=.9,q16=2.2)
SP=dict(N=1.075,nana=1.05,finn=1.04,mum=1.04,hero=1.02,dad=1.04,pickett=1.03,teacher=1.03); SLOW=set('a01 g02 i07 l01 l05 l06 l08 l10 m10 m14 n01 n05 n14 n17 o08 p02 p04 p05 p07 p10 p11 p12 q14'.split())
LOUD=dict(a01=-15.5,l06=-17,l08=-17.5,l10=-17.5,n08=-18,n06=-17.5,n04=-17,p11=-17.5,p12=-17,p03=-17,d05=-18,m13=-17,g01=-16.5); PHONE=()
def one(l):
    i,w,t=l; f=f'voice/{i}.mp3'; tp=.97 if i in SLOW else SP.get(w,1.0); fl=f'highpass=f=70,atempo={tp}'+(',highpass=f=330,lowpass=f=3300' if i in PHONE else '')   # on the phone
    m=sp.run(['ffmpeg','-hide_banner','-i',f,'-af',fl+',apad=pad_dur=3,loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(json.loads(m[m.rindex('{'):])['input_i'])
    y=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-af',fl+',aresample=48000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)*10**((LOUD.get(i,-16)-I)/20); y=np.where(abs(y)>.8,np.sign(y)*(.8+.2*np.tanh((abs(y)-.8)/.2)),y)
    e=np.array([np.sqrt((y[a:a+h]**2).mean()) for a in range(0,len(y)-h,h)]); on=e>max(.004,np.percentile(e,95)*.035); q=np.where(on)[0]; a,b=max(0,q[0]-3),min(len(e),q[-1]+8); mx=.8 if i in SLOW else .42; P=[]; st=a; s=None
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
    T.append(dict(id=i,who=w,text=' '.join(x for x,_,_ in W),words=ws,start=ws[0][1],end=ws[-1][2])); g=np.zeros(int(GAP.get(i,.4)*.7*SR)); out+=[y,g]; n+=len(y)+len(g)
    if not -45<I<-8 or d<.35: print('look at',i,I,d)
v=np.concatenate(out); sf.write('vo.wav',v,SR); sp.run(['ffmpeg','-y','-v','error','-i','vo.wav','-b:a','128k','voice.mp3'],check=True); f=SR//30
q=np.array([np.sqrt(np.mean(v[i:i+f]**2)) for i in range(0,len(v),f)]); q=np.clip(q/(np.percentile(q,92)+1e-6),0,1)**.8
json.dump(dict(voice=round(len(v)/SR,3),lines=T,env=[round(float(x),2) for x in q]),open('timings.json','w'),ensure_ascii=False,indent=0)
bad=[(l['id'],w) for l in T for w in l['words'] if w[2]<=w[1]]; print(len(v)/SR,'s',len(T),'lines; words with no length:',bad[:9])
for k in 'abcdefghijklmnopq': z=[l for l in T if l['id'][0]==k]; print(k,round(z[0]['start'],1),end=' ')
