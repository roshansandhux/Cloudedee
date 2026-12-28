"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
L=[l.rstrip('\n').split(' | ',2) for l in open('script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=.5,a02=.35,a03=.3,a09=.35,a11=.4,a12=.3,a13=1.0,b01=.3,b02=.3,m01=.6,b05=.35,b06=.35,b07=.8,b08=.25,b09=.6,b10=.35,b11=.35,b12=.3,b13=.3,b15=1.0,c01=.35,c04=.6,m02=.35,m04=.7,c05=.9,c06=.3,c07=1.0,c08=.6,c09=.9,c10=.35,c12=.4,c13=1.3,
 d01=.35,d02=.25,d03=.7,d04=.6,d06=.8,d07=.4,d08=.4,d09=1.0,d10=.4,d11=.6,d13=1.0,d14=.6,d15=.6,d16=.6,d17=.8,d18=.7,d19=1.4,e01=.35,e02=.7,e03=.4,e04=.6,e05=.6,e07=.5,e08=.6,e09=1.0,e10=.6,e11=.6,e12=1.0,e13=.5,e14=.45,e15=1.3,
 f01=.4,f03=.8,f04=.9,f05=.5,f06=.35,f07=.5,f08=.8,f09=.6,f10=.6,f11=.35,f14=.6,f15=.3,f16=.35,f17=.4,f19=.8,f20=.6,f21=1.0,f22=1.6,g01=.3,g02=.25,g03=.25,g04=.8,m05=.35,m09=.9,g05=.5,g06=.35,g07=1.6,g08=1.2,g09=.9,g10=.9,g11=.7,g12=.9,g13=1.4,g14=1.8,g15=.6,g16=.9,g17=.8,g18=1.7,
 h01=.6,h02=.7,h03=.8,h04=1.3,m10=.6,m11=.8,m12=.7,m13=.8,m14=1.1,m15=.9,m16=1.7,h05=.35,h06=.7,h07=.7,h08=1.0,h09=1.6,h10=1.1,h11=.6,h12=.6,h13=1.1,m17=.6,m18=.6,m19=.5,m20=.35,m21=1.1,h14=.5,m22=.4,m23=1.0,m24=.8,h15=1.0,h16=.8,h17=.5,h18=.8,h19=1.7,
 i01=.9,i02=1.0,i03=.8,i04=.9,i05=.9,i06=1.1,i07=.4,i08=.7,i09=2.2,j01=1.0,j02=.5,j03=.35,j04=.8,j05=.7,j06=.5,j07=1.0,j08=.4,j09=.7,m25=.35,m26=.9,m27=1.0,j10=.8,j11=.9,j12=2.0,
 k01=.8,k02=1.1,k03=1.2,k04=.9,k05=.9,k06=.7,k07=1.0,k08=1.2,k09=.8,k10=1.6,k11=1.1,k12=.7,k13=.8,k14=.9,k15=.9,k16=.7,k17=.4,k18=.4,k19=1.0,k20=.4,k21=.35,k22=1.1,k23=.9,m28=.6,m29=.6,m30=.7,m31=1.0,m32=.4,m33=1.2,k24=.6,k25=1.2,k26=1.5,k27=1.0,k28=2.6,
 l01=.35,l02=1.0,l03=.8,l04=1.1,l05=.5,l06=.6,l07=.7,l08=1.4,l09=.9,l10=.8,l11=.5,l12=.5,l13=.6,l14=.7,l15=.5,l16=.4,l17=1.0,l18=3.5)
SP={'N':1.0,'nana':1.0}; SLOW=set('d14 d18 f22 g08 g09 g12 g14 g15 g18 h01 h04 h09 m10 i01 i07 j12 k03 k08 k11 k13 k16 k20 k24 k26 l03 l07 m32'.split())   # quiet narrator lines stay slower
LOUD=dict(g13=-18,g10=-16.5,m15=-18,d19=-18,h03=-17.5,k10=-18,k27=-17.5,m28=-17.5,m30=-17.5,g12=-17,g14=-17,h09=-17,k26=-17,h08=-17,i02=-17,a01=-15.5,g17=-19)   # g17 is far away
def one(l):
    i,w,t=l; f=f'voice/{i}.mp3'; tp=.97 if i in SLOW else SP.get(w,1.0); fl=f'highpass=f=70,atempo={tp}'+(',lowpass=f=2600,aecho=.8:.5:110:.35' if i=='g17' else ',highpass=f=260,lowpass=f=3400,aecho=.9:.6:38:.35' if i in('b12','d08','l14','l16') else '')   # voices inside the mailbox
    m=sp.run(['ffmpeg','-hide_banner','-i',f,'-af',fl+',apad=pad_dur=3,loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(json.loads(m[m.rindex('{'):])['input_i'])
    y=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-af',fl+',aresample=48000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)*10**((LOUD.get(i,-16)-I)/20); y=np.where(abs(y)>.8,np.sign(y)*(.8+.2*np.tanh((abs(y)-.8)/.2)),y)
    e=np.array([np.sqrt((y[a:a+h]**2).mean()) for a in range(0,len(y)-h,h)]); on=e>max(.004,np.percentile(e,95)*.035); q=np.where(on)[0]; a,b=max(0,q[0]-3),min(len(e),q[-1]+8); mx=.8 if i in SLOW else .5; P=[]; st=a; s=None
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
    T.append(dict(id=i,who=w,text=' '.join(x for x,_,_ in W),words=ws,start=ws[0][1],end=ws[-1][2])); g=np.zeros(int(GAP.get(i,.4)*1.2*SR)); out+=[y,g]; n+=len(y)+len(g)
    if not -45<I<-8 or d<.35: print('look at',i,I,d)
v=np.concatenate(out); sf.write('vo.wav',v,SR); sp.run(['ffmpeg','-y','-v','error','-i','vo.wav','-b:a','128k','voice.mp3'],check=True); f=SR//30
q=np.array([np.sqrt(np.mean(v[i:i+f]**2)) for i in range(0,len(v),f)]); q=np.clip(q/(np.percentile(q,92)+1e-6),0,1)**.8
json.dump(dict(voice=round(len(v)/SR,3),lines=T,env=[round(float(x),2) for x in q]),open('timings.json','w'),ensure_ascii=False,indent=0)
bad=[(l['id'],w) for l in T for w in l['words'] if w[2]<=w[1]]; print(len(v)/SR,'s',len(T),'lines; words with no length:',bad[:9])
for k in 'abcdefghijkl': z=[l for l in T if l['id'][0]==k]; print(k,round(z[0]['start'],1),end=' ')
