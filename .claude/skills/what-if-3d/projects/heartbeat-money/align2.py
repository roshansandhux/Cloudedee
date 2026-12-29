"""Word times for recordings that came without them: a robot voice (espeak-ng) says the same phrases, then both sounds are matched (dynamic time warping). align2.py test | align2.py fill"""
import json,re,sys,os,ctypes,tempfile,subprocess as sp,numpy as np
from align import wt
SR=16000; H=160; TMP=os.environ.get('TMPDIR','/tmp')
C='''void dtw(const float*a,const float*b,int n,int m,int d,int*path){float*D=malloc(sizeof(float)*(size_t)(n+1)*(m+1));char*K=malloc((size_t)(n+1)*(m+1));for(long i=0;i<(long)(n+1)*(m+1);i++)D[i]=1e18;D[0]=0;
for(int i=1;i<=n;i++)for(int j=1;j<=m;j++){float s=0;for(int k=0;k<d;k++){float q=a[(i-1)*d+k]-b[(j-1)*d+k];s+=q*q;}s=sqrtf(s);float p=D[(long)(i-1)*(m+1)+j-1]+s,u=D[(long)(i-1)*(m+1)+j]+s*1.05f+.02f,l=D[(long)i*(m+1)+j-1]+s*1.05f+.02f;char c=0;if(u<p){p=u;c=1;}if(l<p){p=l;c=2;}D[(long)i*(m+1)+j]=p;K[(long)i*(m+1)+j]=c;}
int i=n,j=m;while(i>0&&j>0){path[j-1]=i-1;char c=K[(long)i*(m+1)+j];if(c==0){i--;j--;}else if(c==1)i--;else j--;}free(D);free(K);}'''
so=f'{TMP}/dtw.so'
if not os.path.exists(so): open(f'{TMP}/dtw.c','w').write('#include <stdlib.h>\n#include <math.h>\n'+C); sp.run(['gcc','-O3','-ffast-math','-shared','-fPIC','-o',so,f'{TMP}/dtw.c','-lm'],check=True)
lib=ctypes.CDLL(so)
def load(cmd,inp=None): return np.frombuffer(sp.run(cmd,input=inp,capture_output=True,check=True).stdout,'f4')
mel=lambda f:2595*np.log10(1+f/700); FB=None
def feat(y):
    global FB
    N=512
    if FB is None:
        c=700*(10**(np.linspace(mel(90),mel(7000),30)/2595)-1); f=np.fft.rfftfreq(N,1/SR); FB=np.array([np.clip(np.minimum((f-a)/(b-a),(d-f)/(d-b)),0,None) for a,b,d in zip(c,c[1:],c[2:])]).T
    y=np.pad(y,(200,N)); F=np.stack([y[i:i+400]*np.hanning(400) for i in range(0,len(y)-N,H)]); E=np.log(np.abs(np.fft.rfft(F,N))**2@FB+1e-5); k=np.arange(28); M=np.array([np.cos(np.pi/28*(k+.5)*n) for n in range(13)]).T; z=E@M; z=(z-z.mean(0))/(z.std(0)+1e-6); z[:,0]*=1.6; d=np.gradient(z,axis=0,edge_order=1)*2; return np.concatenate([z,d],1).astype('f4')
def align(prompt,f):
    y=load(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']); y=y/np.abs(y).max(); toks=prompt.split(); say=[]; tag=0
    for w in toks:
        if w[0]=='[': tag=1
        say.append(not tag)
        if w[-1]==']': tag=0
    idx=[i for i,s in enumerate(say) if s]; P=[[]]
    for k in idx:
        P[-1].append(k)
        if toks[k][-1] in '.,?!:': P.append([])
    P=[p for p in P if p]; z=[]; at=[]; n=0
    for p in P:
        t=' '.join(toks[k] for k in p); w=load(['bash','-c',f'espeak-ng -v en-gb -s 185 --stdout | ffmpeg -v error -i - -ac 1 -ar {SR} -f f32le -'],t.lower().encode()); on=np.where(np.abs(w)>.01)[0]; w=w[on[0]:on[-1]+1]; w=w/np.abs(w).max(); g=np.zeros(int(SR*(.10 if toks[p[-1]][-1]==',' else .22)),'f4'); at.append((n,n+len(w))); z+=[w,g]; n+=len(w)+len(g)
    r=np.concatenate(z); r=r+np.random.default_rng(0).normal(0,1e-3,len(r)).astype('f4'); A,B=feat(y),feat(r); path=np.zeros(len(B),'i4'); lib.dtw(A.ctypes.data_as(ctypes.c_void_p),B.ctypes.data_as(ctypes.c_void_p),len(A),len(B),A.shape[1],path.ctypes.data_as(ctypes.c_void_p)); T=[None]*len(toks); m=lambda s:float(path[min(len(path)-1,int(s/H))])/100
    e=np.array([np.sqrt((y[a:a+H]**2).mean()) for a in range(0,len(y)-H,H)]); on=e>max(.004,np.percentile(e,95)*.06)
    for p,(a,b) in zip(P,at):
        tot=sum(wt(toks[k]) for k in p); c=0
        for k in p: u=m(a+(b-a)*c/tot); c+=wt(toks[k]); v=m(a+(b-a)*c/tot-H); T[k]=dict(text=toks[k],type='word',start=round(u,3),end=round(max(u+.05,v),3))
        s=int(T[p[0]]['start']*100)   # the first word of a phrase starts where the sound starts
        if s<len(on) and not on[s]:
            while s<len(on)-1 and not on[s]: s+=1
            if s/100<T[p[0]]['end']+.5: T[p[0]]['start']=s/100; T[p[0]]['end']=max(T[p[0]]['end'],s/100+.05)
    for i in range(len(toks)-1,-1,-1):
        if T[i] is None: t=T[i+1]['start']-.02; T[i]=dict(text=toks[i],type='word',start=round(max(0,t-.02),3),end=round(max(0,t),3))
    return T
if __name__=='__main__':
    K=json.load(open('packs.json'))
    if sys.argv[1]=='test':
        for p in K:
            if not p['words'] or len(p['words'])<60: continue
            T=align(p['prompt'],f"voice/packs/{p['session']}.mp3"); d=[(abs(a['start']-b['start']),b['text'],b['start']) for a,b in zip(T,p['words']) if '[' not in a['text'] and ']' not in a['text']]; x=[q[0] for q in d]; print(p['who'],p['session'],'median',round(float(np.median(x)),3),'p95',round(float(np.percentile(x,95)),2),'worst',[(round(a,2),b,c) for a,b,c in sorted(d)[::-1][:3]])
    else:
        for p in K:
            if not p['words']: p['words']=align(p['prompt'],f"voice/packs/{p['session']}.mp3"); p['aligned']=1; print(p['session'],len(p['words']))
        json.dump(K,open('packs.json','w'),ensure_ascii=False)
