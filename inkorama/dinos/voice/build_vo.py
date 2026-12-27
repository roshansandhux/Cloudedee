"""Cut the voice clips into lines, lay them out: vo.wav + vo.json. Lines whose clip is missing get estimated timing (silent)."""
import sys,os,json,re,subprocess,difflib,numpy as np
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(H)
sys.path.insert(0,H);sys.path.insert(0,os.path.join(P,'../../.claude/skills/inkorama-animation/scripts'))
import timing as T
SR=24000;TMP=os.environ.get('TMPDIR','/tmp')
S=json.load(open(P+'/script.json'));L=S['lines'];n=lambda s:re.sub(r'\W','',s.lower());cut={}
def ids(who,secs): return [i for i,l in enumerate(L) if l['who']==who and l['id'][0] in secs]
CL={**{'n'+s:ids('narrator',s) for s in 'abcdefghijk'},'y1':ids('you','abcde'),'y2':ids('you','fghijk'),'glo':ids('gloria','abcdefghijk'),'pym':ids('pym','abcdefghijk'),'fos':ids('fossett','abcdefghijk')}
def clip(c):
    I=CL[c];mp=f'{H}/{c}.mp3';out={}
    if not os.path.exists(mp): return c,None,out
    w=f'{TMP}/_{c}'
    for r in (16000,SR): subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',mp,'-ac','1','-ar',str(r),f'{w}{r}.wav'],check=True)
    cache=f'{H}/{c}.words.json'
    W=json.load(open(cache)) if os.path.exists(cache) else T.listen(w+'16000.wav');json.dump([[q[0],float(q[1]),float(q[2])] for q in W],open(cache,'w'))
    x,_=T.sf.read(f'{w}{SR}.wav');J=[(i,q) for i in I for q in L[i]['text'].split()];m={}
    for a,b,k in difflib.SequenceMatcher(None,[n(q) for _,q in J],[n(q[0]) for q in W],autojunk=False).get_matching_blocks():
        for q in range(k): m[a+q]=b+q
    ks=sorted(m);st=np.interp(range(len(J)+1),[-1]+ks+[len(J)],[0]+[W[m[k]][1] for k in ks]+[len(x)/SR])
    h=SR//200;e=np.sqrt(np.convolve(x**2,np.ones(h*5)/(h*5),'same'))[::h];e/=np.percentile(e,95)
    j=0;B=[0];first=[]
    for i in I: first.append(j);j+=len(L[i]['text'].split())
    for f in first[1:]:
        a=max(int((st[f-1]+.12)*200),int((st[f]-.9)*200));b=max(a+20,int((st[f]+.03)*200)+1);B.append((a+int(np.argmin(np.convolve(e[a:b],np.ones(8)/8,'same'))))/200)
    B.append(len(x)/SR)
    for k,i in enumerate(I):
        a,b=B[k],B[k+1];q=np.where(e[int(a*200):int(b*200)]>.035)[0];s=max(a,a+q[0]/200-.02);z=min(b,a+q[-1]/200+.06)
        y=x[int(s*SR):int(z*SR)].copy();f=int(.008*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
        v=y[np.abs(y)>.02*np.abs(y).max()];y*=.11/np.sqrt(np.mean(v**2));nw=len(L[i]['text'].split());t=[min(len(y)/SR-.02,max(0,float(st[first[k]+d]-s))) for d in range(nw)];t[0]=0;out[i]=(y,t)
    miss=[q for k,(_,q) in enumerate(J) if k not in m]
    return c,(' '.join(q[0] for q in W),miss),out
with ThreadPoolExecutor(3) as X: R=list(X.map(clip,CL))
for c,inf,o in R:
    cut.update(o);print(c,'MISSING (estimated)' if inf is None else f'unmatched script words: {inf[1]}');
    if inf and '-v' in sys.argv: print('   ',inf[0])
t=.05;out=[];A=[]
for i,l in enumerate(L):
    ws=l['text'].split()
    if i in cut: y,w=cut[i]
    else: # estimated: ~14.5 letters a second plus a breath at full stops
        q=[len(z)/15+.05+(.32 if z[-1] in '.?!' else .12 if z[-1]==',' else 0) for z in ws];w=list(np.cumsum([0]+q[:-1]));y=np.zeros(int((sum(q)-.25)*SR))
    d=len(y)/SR;A.append((t,y));out.append(dict(i=i,id=l['id'],who=l['who'],text=l['text'],start=round(t,3),end=round(t+d,3),words=[[q,round(t+w[k],3),round(t+(w[k+1] if k+1<len(ws) else d),3)] for k,q in enumerate(ws)],env=T.env(y,SR)));t+=d+l['gap']
dur=out[-1]['end']+3.4;v=np.zeros(int(dur*SR)+SR)
for s,y in A: o=int(s*SR);v[o:o+len(y)]+=y
import creature
at={l['id']:l for l in out}
for i,off,name,g in creature.PLAN:
    y=creature.make(name,SR)*g;o=int((at[i]['end' if off>=0 else 'start']+abs(off))*SR);y=y[:max(0,len(v)-o)];v[o:o+len(y)]+=y
T.sf.write(P+'/vo.wav',np.clip(v[:int(dur*SR)],-1,1),SR);json.dump(dict(dur=round(dur,3),lines=out),open(P+'/vo.json','w'),ensure_ascii=False,indent=0)
print('dur',round(dur,2),'peak',np.abs(v).max().round(3));open(P+'/times.txt','w').write('\n'.join(f"{l['id']} {l['start']} {l['end']} {l['who']}: {l['text']}" for l in out))
