"""Cut the voice clips into lines (word times come from the speech model) and lay them out: vo.wav + vo.json.
Usage: python3 build_vo.py   (run from anywhere)"""
import sys,os,json,re,subprocess,difflib,numpy as np
H=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(H)
sys.path.insert(0,os.path.join(P,'../../.claude/skills/inkorama-animation/scripts'))
import timing as T
SR=24000
CL={'n1':[0,1,2,4,5,6],'n2':[7,10,11,12],'n3':[16,17,19,20],'n4':[21,22,23,25,26],'n5':[28,29,30,31,34,35],'you':[3,8,14,18,24,27,33],'glo':[9,32],'law':[13,15]}
GAP={3:.18,4:.75,6:.25,9:.3,11:.35,12:.55,15:.35,20:.35,24:.3,25:.4,27:.9,28:.35,29:.25,30:.7,31:.25,33:.6,34:.3} # silence after a line, seconds
S=json.load(open(P+'/script.json'));L=S['lines'];n=lambda s:re.sub(r'\W','',s.lower());cut={}
for c,ids in CL.items():
    mp=f'{H}/{c}.mp3';w=f'/tmp/_{c}'
    for r in (16000,SR): subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',mp,'-ac','1','-ar',str(r),f'{w}{r}.wav'],check=True)
    W=T.listen(w+'16000.wav');x,_=T.sf.read(f'{w}{SR}.wav');print(c,' '.join(q[0] for q in W))
    J=[(i,q) for i in ids for q in L[i]['text'].split()];m={}
    for a,b,k in difflib.SequenceMatcher(None,[n(q) for _,q in J],[n(q[0]) for q in W],autojunk=False).get_matching_blocks():
        for q in range(k): m[a+q]=b+q
    ks=sorted(m);st=np.interp(range(len(J)+1),[-1]+ks+[len(J)],[0]+[W[m[k]][1] for k in ks]+[len(x)/SR])
    h=SR//200;e=np.sqrt(np.convolve(x**2,np.ones(h*5)/(h*5),'same'))[::h];e/=np.percentile(e,95)
    # a boundary sits in the quietest 40 ms shortly before the first word of the next line
    j=0;B=[0];first=[]
    for i in ids: first.append(j);j+=len(L[i]['text'].split())
    for f in first[1:]:
        a=max(int((st[f-1]+.12)*200),int((st[f]-.75)*200));b=int((st[f]+.03)*200)+1;B.append((a+int(np.argmin(np.convolve(e[a:b],np.ones(8)/8,'same'))))/200)
    B.append(len(x)/SR)
    for k,i in enumerate(ids):
        a,b=B[k],B[k+1];q=np.where(e[int(a*200):int(b*200)]>.035)[0];s=max(a,a+q[0]/200-.02);z=min(b,a+q[-1]/200+.06)
        y=x[int(s*SR):int(z*SR)].copy();f=int(.008*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
        v=y[np.abs(y)>.02*np.abs(y).max()];y*=.11/np.sqrt(np.mean(v**2));nw=len(L[i]['text'].split());t=[max(0,float(st[first[k]+d]-s)) for d in range(nw)];t[0]=0;cut[i]=(y,t)
t=.05;out=[];A=[]
for i,l in enumerate(L):
    y,w=cut[i];d=len(y)/SR;A.append((t,y));ws=l['text'].split()
    out.append(dict(i=i,who=l['who'],text=l['text'],start=round(t,3),end=round(t+d,3),words=[[q,round(t+w[k],3),round(t+(w[k+1] if k+1<len(ws) else d),3)] for k,q in enumerate(ws)],env=T.env(y,SR)));t+=d+GAP.get(i,.12)
dur=out[-1]['end']+1.3;v=np.zeros(int(dur*SR)+SR)
for s,y in A: o=int(s*SR);v[o:o+len(y)]+=y
T.sf.write(P+'/vo.wav',np.clip(v[:int(dur*SR)],-1,1),SR);json.dump(dict(dur=round(dur,3),lines=out),open(P+'/vo.json','w'),ensure_ascii=False,indent=0)
for l in out: print(l['i'],l['who'],l['start'],l['end'],l['text'])
print('dur',dur,'peak',np.abs(v).max())
