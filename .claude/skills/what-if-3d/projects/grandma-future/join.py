"""voice/ID.mp3 + clips.json -> vo.wav, voice.mp3, timings.json: trims, evens the loudness, sets the pauses. Word times come from the voice maker, so nothing is guessed."""
import re,json,subprocess as sp,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
SR=48000; h=480
L=[l.rstrip('\n').split(' | ',2) for l in open('script.md') if ' | ' in l and l[0]!='#']; C=json.load(open('clips.json'))
# pause after a line. Chapter ends and feelings get room, quick jokes do not.
GAP=dict(a01=1.0,a02=.6,a03=.35,a04=.4,a05=.35,a06=.9,a07=.35,a08=.8,a09=.7,a10=.8,a11=1.5,b01=.3,b02=.35,b03=.8,b04=.3,b05=.7,b06=.6,b07=.5,b08=.5,b09=1.4,b10=.4,b11=.3,b12=.9,b13=.4,b14=.7,b15=.6,b16=.45,b17=1.5,
 c01=.4,c02=.7,c03=.75,c04=1.0,c05=.3,c06=.45,c07=.5,c08=.4,c09=1.1,c10=.6,c11=1.5,d01=.5,d02=.5,d03=1.0,d04=.3,d05=.8,d06=1.0,d07=.15,d08=.6,d09=.5,d10=.5,d11=.6,d12=1.2,d13=.5,d14=.8,d15=1.3,d16=1.4,
 e01=.4,e02=.4,e03=.5,e04=.4,e05=.8,e06=.6,e07=.7,e08=.3,e09=1.2,e10=.5,e11=1.5,f01=.8,f02=1.2,f03=.6,f04=.7,f05=1.0,f06=.6,f07=.6,f08=.5,f09=1.0,f10=.6,f11=.4,f12=.6,f13=2.0,f14=.8,f15=1.4,f16=1.6,
 g01=.8,g02=1.1,g03=.8,g04=.9,g05=.5,g06=.35,g07=.5,g08=.8,g09=.7,g10=.4,g11=.4,g12=.6,g13=.4,g14=.6,g15=1.6,h01=.6,h02=.35,h03=1.0,h04=.35,h05=.35,h06=.4,h07=1.0,h08=1.1,h09=1.8,
 i01=.7,i02=1.1,i03=.9,i04=.8,i05=.7,i06=.8,i07=1.0,i08=.9,i09=1.1,i10=.9,i11=1.6,i12=.7,i13=.5,i14=.3,i15=1.6,j01=.8,j02=.5,j03=.4,j04=.4,j05=.9,j06=.5,j07=.4,j08=.8,j09=.7,j10=.4,j11=.6,j12=.4,j13=.7,j14=.6,j15=.4,j16=.3,j17=.9,j18=1.0,j19=.8,j20=.4,j21=.35,j22=.45,j23=.6,j24=.4,j25=1.8,
 k01=.9,k02=.8,k03=.9,k04=.8,k05=1.4,k06=1.0,k07=1.4,k08=.9,k09=1.0,k10=.8,k11=1.8,l01=.4,l02=.5,l03=.4,l04=.6,l05=.6,l06=1.0,l07=.7,l08=2.6)
SP={'N':1.06,'nana':1.05,'finn':1.03}; SLOW=set('c03 f15 f16 h09 i01 i04 i05 i07 i09 i10 i11 i12 k01 k03 k05 k06 k07 k09 k10 k11 l07'.split())
LOUD=dict(c03=-18,k07=-18,i07=-17.5,i10=-17,i11=-17,k10=-17,k11=-17,b16=-17.5,e04=-17.5,e02=-17,a01=-15.5)
PHONE=('l02','l04','l06')
def one(l):
    i,w,t=l; f=f'voice/{i}.mp3'; tp=.97 if i in SLOW else SP.get(w,1.0); fl=f'highpass=f=70,atempo={tp}'+(',highpass=f=330,lowpass=f=3300' if i in PHONE else '')   # on the phone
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
    T.append(dict(id=i,who=w,text=' '.join(x for x,_,_ in W),words=ws,start=ws[0][1],end=ws[-1][2])); g=np.zeros(int(GAP.get(i,.4)*1.1*SR)); out+=[y,g]; n+=len(y)+len(g)
    if not -45<I<-8 or d<.35: print('look at',i,I,d)
v=np.concatenate(out); sf.write('vo.wav',v,SR); sp.run(['ffmpeg','-y','-v','error','-i','vo.wav','-b:a','128k','voice.mp3'],check=True); f=SR//30
q=np.array([np.sqrt(np.mean(v[i:i+f]**2)) for i in range(0,len(v),f)]); q=np.clip(q/(np.percentile(q,92)+1e-6),0,1)**.8
json.dump(dict(voice=round(len(v)/SR,3),lines=T,env=[round(float(x),2) for x in q]),open('timings.json','w'),ensure_ascii=False,indent=0)
bad=[(l['id'],w) for l in T for w in l['words'] if w[2]<=w[1]]; print(len(v)/SR,'s',len(T),'lines; words with no length:',bad[:9])
for k in 'abcdefghijkl': z=[l for l in T if l['id'][0]==k]; print(k,round(z[0]['start'],1),end=' ')
