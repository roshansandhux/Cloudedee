"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
import os,sys
SHORT=len(sys.argv)>1 and sys.argv[1]=='short'; OUT='../grandpa-short/' if SHORT else ''
L=[l.rstrip('\n').split(' | ',2) for l in open(OUT+'script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=.35,a05=.3,a06=.08,a07=.04,a08=.06,a10=.1,a12=.35,a13=.8,b03=.12,b06=.12,b07=.3,b08=.3,b10=.35,b11=.35,b12=.3,b14=.35,b15=.12,b17=.1,b19=.3,b20=.8,c03=.1,c04=.35,c05=.2,c07=.15,c08=.2,c10=.25,c12=.12,c13=.45,c14=.2,c15=.3,c16=.2,c17=.4,c18=.1,c19=.08,c20=.25,c21=.35,c22=.7,
 d02=.3,d03=.25,d05=.12,d06=.5,d07=.25,d08=.12,d09=.6,d12=.35,d13=.3,d15=.3,d16=.7,e02=.2,e04=.15,e05=.1,e07=.1,e08=.25,e09=.12,e10=.6,e12=.12,e13=.4,e14=.06,e15=.2,e16=.8,f01=.15,f02=.25,f03=.2,f04=.25,f05=.6,f06=.3,f07=.15,f08=.2,f09=.7,f10=.2,f11=.45,f12=.8,g01=.12,g03=.25,g04=.2,g05=.2,g06=.15,g07=.6,g09=.15,g10=.15,g11=.25,g12=.35,g13=.7,g14=.2,g15=.12,g17=.08,g19=.12,g20=.45,g21=.6,g23=.3,g24=.8,
 h02=.1,h03=.1,h04=.08,h05=.12,h06=.15,h07=.2,h09=.15,h10=.25,h11=.3,h13=.2,h15=.12,h16=.35,h17=.4,h18=.6,h19=.5,h20=.8,i02=.25,i03=.25,i04=.45,i05=.7,i06=.12,i08=.45,i09=.4,i10=.3,i11=.9,j01=.4,j02=.3,j03=.25,j04=.4,j05=.35,j06=.45,j07=.45,j08=.45,j09=.35,j10=.5,j11=.35,j12=.8,j13=.7,j14=.5,j15=.35,j16=.7,
 k01=.45,k02=.5,k03=.25,k04=.35,k05=.4,k06=.5,k07=.3,k08=.45,k09=.4,k10=.4,k11=.5,k12=.5,k13=.3,k14=.25,k15=.5,k16=.5,k17=.4,k18=.4,k19=1.1,l01=.35,l02=.2,l03=.35,l04=.35,l05=.5,l06=.35,l07=.3,l08=.25,l09=.35,l10=.2,l11=.4,l12=.35,l13=1.2,
 s01=.1,s02=.12,s03=.1,s04=.15,s05=.08,s06=.2,s07=.2,s08=.12,s09=.25,s10=.15,s11=.25,s12=.3,s13=3.4); DEF=.16; GAP={k:v*(1 if SHORT else .85) for k,v in GAP.items()}
SP=dict(N=1.22,juno=1.12,leo=1.14,grandpa=1.14,grandma=1.05,cashier=1.12,recep=1.12,sales=1.08,garbage=1.05,shelter=1.08,teacher=1.08,host=1.1,martin=1.05,boy=1.05)
SLOW=set('h18 i03 i05 i09 j02 j04 j06 j07 j08 j09 j10 j11 j12 j13 j16 k02 k06 k07 k08 k09 k10 k11 k12 k13 k14 k15 k18 k19 l04 l05'.split())
LOUD=dict(a03=-18,a11=-18,e16=-17,l02=-17,k12=-17,c09=-18,c10=-18,g13=-17,j03=-18,k10=-17); PHONE=('c03','d15','g15','g17','g19','g21','i03')
if SHORT: SP=dict(N=1.18,juno=1.12,leo=1.15,grandpa=1.12,grandma=1.05); SLOW=set()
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
