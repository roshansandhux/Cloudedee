"""voice/ID.mp3 -> voice.wav : trims, evens the loudness, sets the pauses between lines. Then: python3 scripts/timing.py projects/shadow-full projects/shadow-full/voice.wav"""
import re,os,subprocess as sp,json,numpy as np,soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__))); SR=48000
L=[[x.strip() for x in l.split('|')] for l in open('script.md') if re.match(r'\w+ \|',l)]
GAP=dict(a01=.35,a02=.3,a03=1.0,b01=.3,b02=.3,b03=.25,b04=.45,b05=.3,b06=.95,b07=.35,b08=.8,c01=.35,c02=.75,c03=.6,c06=.6,c07=.9,d01=.35,d02=.25,d03=.4,d04=.7,d05=.35,d06=.7,d07=1.4,e01=.6,e02=.6,e03=.5,e04=.8,e06=.5,e07=.5,e08=.7,e09=1.1,e10=1.1,f01=1.0,f02=.9,f03=.6,f04=.45,f05=.35,f06=1.0,g01=.4,g02=.9,g03=.8,g04=1.0,g05=.9,g06=.9,g07=1.0,h01=.25,h02=.35,h03=.7,h04=.8,h05=.6,h06=1.6,i01=.5,i02=1.0,i03=1.3,i04=.7,i05=1.0,t01=.7,t02=.8,t03=.9,t04=.45,t05=.5,t06=.9,t07=1.1,t08=1.4,w01=.4,w02=.4,w03=.35,w04=.6,w05=.8,w06=.35,w07=1.0,x01=.4,x02=.7,x03=.5,x04=1.0,s01=.5,s02=.35,s03=.6,s04=.4,s05=.7,s06=.8,s07=.9,s08=.8,s09=.8,s10=1.0,s11=.8,s12=1.2,n01=.8,n02=1.0,n03=1.1,n04=1.6,j01=.8,j02=.5,j03=.45,j04=.7,j05=.9,j06=.7,j07=.45,j08=1.3,j09=.8,j10=.7,j11=1.2,k01=.4,k02=3.4)
SP={'N':1.09,'hero':1.0,'nana':1.03,'pick':1.0,'teach':1.02,'man':1.02,'cop':1.0}; SLOW={'t08':1.03,'w05':1.03,'w06':1.03,'s12':1.03,'n01':1.03,'j05':1.03,'n03':1.0,'j10':1.05,'g03':1.02,'g04':1.02,'g07':1.0,'f01':1.04,'f02':1.04,'h04':1.04,'h06':1.03,'i03':1.04,'i04':1.05,'d07':1.03,'e10':1.04}
LOUD={'w06':-17,'s12':-17,'n01':-17.5,'n02':-17.5,'n03':-17,'n04':-17.5,'t08':-17,'j11':-17,'g05':-18,'g06':-17.5,'g07':-17.5,'g04':-17.5,'g03':-17.5,'f01':-17.5,'d07':-17,'a02':-15.5}
out=[np.zeros(int(.2*SR))]
for i,w,t in L:
    f=f'voice/{i}.mp3'; m=sp.run(['ffmpeg','-hide_banner','-i',f,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(json.loads(m[m.rindex('{'):])['input_i'])
    y=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-af',f'highpass=f=70,atempo={SLOW.get(i,SP[w])},aresample=48000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)*10**((LOUD.get(i,-16)-I)/20); y=np.where(abs(y)>.8,np.sign(y)*(.8+.2*np.tanh((abs(y)-.8)/.2)),y)
    h=480; e=np.array([np.sqrt((y[a:a+h]**2).mean()) for a in range(0,len(y)-h,h)]); on=e>max(.004,np.percentile(e,95)*.035); q=np.where(on)[0]; a,b=max(0,q[0]-3),min(len(e),q[-1]+10); mx=.75 if i in SLOW else .5; keep=[]; s=None; P=[]; st=a   # long silences inside a line get shorter
    for x in range(a,b+1):
        if x<b and not on[x]: s=x if s is None else s
        elif s is not None:
            if (x-s)*.01>mx and x<b: P.append((st,s+int(mx*50))); st=x-int(mx*50)
            s=None
    P.append((st,b)); z=[]
    for a_,b_ in P: c=y[a_*h:b_*h].copy(); n=min(360,len(c)//4); c[:n]*=np.linspace(0,1,n); c[-n:]*=np.linspace(1,0,n); z.append(c)
    out+=[np.concatenate(z),np.zeros(int(GAP.get(i,.4)*SR))]
v=np.concatenate(out); sf.write('voice.wav',v,SR); print(len(v)/SR,'s')
