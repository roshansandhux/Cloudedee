"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
import os,sys
SHORT=len(sys.argv)>1 and sys.argv[1]=='short'; OUT='../grandpa-short/' if SHORT else ''
L=[l.rstrip('\n').split(' | ',2) for l in open(OUT+'script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=.12,a02=.06,a03=.15,a04=.25,a06=.15,a07=.2,a08=.15,a09=.35,a11=.25,a12=.35,a13=.12,a15=.6,b02=.12,b03=.15,b05=.08,b06=.06,b07=.06,b08=.08,b10=.25,b12=.3,b13=.12,b14=.3,b15=.2,b16=.3,b18=.3,b19=.7,
 c01=.3,c02=.95,c03=.35,c04=.25,c05=.45,c06=.2,c07=.15,c08=.2,c09=.15,c10=.35,c12=.25,c13=.25,c14=.45,c16=.7,d02=.25,d04=.25,d05=.1,d06=.12,d07=.2,d08=.35,d09=.15,d10=.45,d11=1.7,d12=.3,d13=.7,
 e02=.15,e03=.25,e04=.45,e06=.12,e07=.25,e08=.3,e09=.4,e11=.12,e13=.12,e14=.15,e15=.2,e16=.25,e18=.7,f02=.2,f03=.1,f04=.35,f05=.15,f06=.15,f07=.25,f08=.35,f09=.25,f10=.3,f11=.4,f12=.2,f13=.7,
 g01=.45,g02=.15,g03=.4,g04=.1,g05=.35,g06=.35,g07=.2,g08=.2,g10=.35,g11=.8,h01=.12,h02=.35,h04=.12,h05=.35,h06=.35,h07=.2,h08=.25,h09=.5,h10=.9,i01=.3,i02=.2,i03=.25,i04=.4,i05=.35,i06=.3,i07=.35,i08=.3,i09=.35,i10=.5,i11=.4,i12=.3,i13=.3,i14=.5,i15=.3,i16=.6,i17=.3,i18=.35,i19=.35,i20=.35,i21=.5,i22=.45,i23=.35,i24=.35,i25=1.0,
 j01=.2,j02=.25,j03=.25,j04=.25,j05=.3,j06=.3,j07=.45,j08=.2,j09=.2,j10=.25,j11=.45,j12=.3,j13=.6,j14=.8,k01=.25,k02=.2,k03=.25,k04=.3,k05=.35,k06=.3,k07=.3,k08=.3,k09=.35,k10=.7,k11=.35,k12=.5,k13=1.0,l01=.15,l02=.2,l03=.25,l04=.25,l05=.75,l06=.45,l07=.3,l08=.35,l09=.3,l10=.35,l11=.2,l12=.25,l13=.25,l14=.25,l15=.45,l16=.3,l17=.35,l18=.35,l19=.3,l20=.05,l21=.3,l22=.3,l23=.4,l24=3.2); DEF=.14
SP=dict(N=1.31,juno=1.16,leo=1.18,grandpa=1.06,grandma=1.1,math=1.14,dad=1.14,mum=1.12,music=1.14,host=1.1,champ=1.12,prof=1.1,coach=1.05,reporter=1.1,principal=1.1,chess=1.08,yodel=1.1); GAP={k:(v*.82 if v>.12 and k not in ('c02','d11','l05','l24','k10') else v) for k,v in GAP.items()}
SLOW=set('h10 i05 i07 i09 i10 i11 i12 i13 i14 i15 i16 i18 i19 i20 i21 i22 i23 i24 i25 k04 k06 k07 k13 l19 l23'.split())
LOUD=dict(f04=-18,g03=-18,g05=-17,l24=-17,k04=-17,e15=-15); PHONE=()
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
