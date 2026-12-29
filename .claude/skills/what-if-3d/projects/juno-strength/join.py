"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
L=[l.rstrip('\n').split(' | ',2) for l in open('script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=.5,a02=.5,a03=.7,a04=.6,a05=.5,a06=.6,a07=.6,a08=.7,a09=.7,a10=.6,a11=.7,a12=.4,a13=.8,a14=1.5,b01=.4,b02=1.0,b03=.5,b04=.5,b05=.6,b06=.6,b07=1.6,
 c01=.6,c02=.6,c03=.6,c04=.6,c05=.7,c06=.9,c07=1.1,c08=.5,c09=.6,c10=.8,c11=.6,c12=1.1,c13=.5,c14=1.6,d01=.7,d02=1.1,d03=.6,d04=.5,d05=.4,d06=.9,d07=.5,d08=.7,d09=.7,d10=.7,d11=.8,d12=1.7,
 e01=.6,e02=.6,e03=.6,e04=.5,e05=.8,e06=.7,e07=.5,e08=.7,e09=1.5,f01=.5,f02=.6,f03=.7,f04=.6,f05=.8,f06=1.0,f07=.5,f08=.6,f09=1.6,g01=.6,g02=.7,g03=.6,g04=.6,g05=1.1,g06=1.1,g07=.5,g08=.5,g09=.4,g10=.5,g11=.5,g12=1.0,g13=.9,g14=1.7,
 h01=.9,h02=.8,h03=1.2,h04=1.3,h05=1.7,i01=1.0,i02=.6,i03=.6,i04=.5,i05=1.0,i06=.6,i07=.8,i08=.7,i09=1.0,i10=.6,i11=.5,i12=.4,i13=1.1,i14=.9,i15=1.1,i16=1.4,i17=.8,i18=.7,i19=.8,i20=1.4,
 j01=.8,j02=1.1,j03=.7,j04=.7,j05=.7,j06=.6,j07=1.0,j08=.6,j09=.8,j10=1.1,j11=.6,j12=.6,j13=.8,j14=.7,j15=1.6,k01=.7,k02=.5,k03=.8,k04=.6,k05=.5,k06=.6,k07=.6,k08=.5,k09=.7,k10=.6,k11=.9,k12=.6,k13=.7,k14=.6,k15=.6,k16=1.7,
 l01=1.1,l02=.8,l03=.6,l04=.7,l05=.9,l06=1.1,l07=2.0,m01=.5,m02=.5,m03=.5,m04=.6,m05=.9,m06=.6,m07=.6,m08=1.0,m09=.8,m10=.9,m11=.8,m12=.8,m13=1.0,m14=.8,m15=.8,m16=2.0,
 n01=.6,n02=.7,n03=.8,n04=1.0,n05=.8,n06=.7,n07=.9,n08=1.0,n09=1.5,n10=1.1,n11=1.2,n12=1.9,o01=.8,o02=.7,o03=.7,o04=.7,o05=.7,o06=.6,o07=.5,o08=.9,o09=.7,o10=.7,o11=.5,o12=.6,o13=2.0,
 p01=.6,p02=.6,p03=.4,p04=.8,p05=.8,p06=.7,p07=.6,p08=1.0,p09=1.0,p10=.8,p11=.7,p12=.8,p13=1.0,p14=2.4)
SP=dict(N=1.05,juno=1.02); SLOW=set('d12 i15 i16 l05 l06 l07 m14 m16 n03 n04 n08 n09 n10 n11 n12 o01 o05 o06 o09 p14'.split())
LOUD=dict(a12=-18,c06=-18,c07=-17,g13=-17,i16=-17,l06=-18.5,m16=-18.5,n05=-18,n07=-18,n10=-17,n12=-17,o06=-17.5,p08=-21,p13=-17.5,p14=-17,i03=-19); PHONE=('k07','k09','i11','i13','n02')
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
for k in 'abcdefghijklmnop': z=[l for l in T if l['id'][0]==k]; print(k,round(z[0]['start'],1),end=' ')
