"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
import os,sys
SHORT=len(sys.argv)>1 and sys.argv[1]=='short'; OUT='../grandpa-short/' if SHORT else ''
L=[l.rstrip('\n').split(' | ',2) for l in open(OUT+'script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=0.3,a02=0.4,a03=0.25,a04=0.2,a05=0.1,a06=0.25,a07=0.3,a08=0.2,a09=0.15,a10=0.15,a11=0.08,a12=0.12,a13=0.2,a14=0.15,a15=0.35,a16=0.2,a17=0.15,a18=0.2,a19=0.25,a20=0.7,b01=0.25,b02=0.2,b03=0.12,b04=0.35,b05=0.35,b06=0.25,b07=0.15,b08=0.45,b09=0.1,b10=0.1,b11=0.45,b12=0.2,b13=0.2,b14=0.15,b15=0.15,b16=0.15,b17=0.45,b18=0.35,b19=0.2,b20=0.8,c01=0.2,c02=0.15,c03=0.2,c04=0.15,c05=0.35,c06=0.25,c07=0.35,c08=0.25,c09=0.15,c10=0.15,c11=0.12,c12=0.35,c13=0.5,c14=0.2,c15=0.15,c16=0.3,c17=0.15,c18=0.12,c19=0.25,c20=0.12,c21=0.7,d01=0.2,d02=0.55,d03=0.45,d04=0.15,d05=0.1,d06=0.35,d07=0.15,d08=0.15,d09=0.35,d10=0.35,d11=0.3,d12=0.2,d13=0.25,d14=0.2,d15=0.2,d16=0.15,d17=0.2,d18=0.75,e01=0.1,e02=0.45,e03=0.2,e04=0.2,e05=0.2,e06=0.2,e07=0.25,e08=0.45,e09=0.5,e10=0.1,e11=0.1,e12=0.4,e13=0.8,f01=0.35,f02=0.45,f03=0.45,f04=0.35,f05=0.45,f06=0.45,f07=0.5,f08=1.1,g01=0.3,g02=0.35,g03=0.25,g04=0.3,g05=0.45,g06=0.3,g07=0.25,g08=0.12,g09=0.05,g10=0.25,g11=0.25,g12=0.3,g13=0.4,g14=0.2,g15=0.15,g16=0.2,g17=0.15,g18=0.2,g19=0.25,g20=0.3,g21=0.35,g22=0.3,g23=0.3,g24=0.8,h01=0.2,h02=0.35,h03=0.15,h04=0.2,h05=0.3,h06=0.25,h07=0.3,h08=0.25,h09=0.15,h10=0.25,h11=0.35,h12=0.25,h13=0.7,i01=0.45,i02=0.3,i03=0.1,i04=0.08,i05=0.3,i06=0.1,i07=0.15,i08=0.25,i09=0.25,i10=0.12,i11=0.12,i12=0.4,j01=0.08,j02=0.1,j03=0.3,j04=0.25,j05=0.2,j06=0.25,j07=0.6,j08=1.0,k01=0.35,k02=0.5,k03=0.5,k04=0.6,k05=0.5,k06=0.6,k07=0.4,k08=0.45,k09=0.25,k10=0.35,k11=1.3,l01=0.25,l02=0.3,l03=0.35,l04=0.3,l05=0.35,l06=0.3,l07=0.45,l08=0.5,l09=0.35,l10=0.35,l11=0.2,l12=0.9,l13=0.45,l14=3.2); DEF=.14
SP=dict(N=1.31,juno=1.16,copy=1.16,leo=1.18,math=1.14,dad=1.14,mum=1.12,principal=1.1,lily=1.08,kid=1.08,neighbor=1.08,leomum=1.1,art=1.12,hero=1.08); GAP={k:(v*.82 if .12<v<1 else v) for k,v in GAP.items()}
SLOW=set('f01 f02 f03 f04 f05 f06 f07 f08 g01 g03 k01 k02 k03 k04 k05 k06 k07 k08 k11 l05 l07 l08 l09 l11'.split())
LOUD=dict(a08=-18,a09=-18,a10=-18,k05=-18,k06=-18,f04=-17,a12=-15,b10=-15,i04=-15); PHONE=()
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
