import json,soundfile as sf,numpy as np,sys
SP=sys.argv[1]; T=json.load(open(SP+'/timings.json')); L={l['id']:l for l in T['lines']}; v,r=sf.read(SP+'/vo.wav'); out=[]; lines=[]; env=[]; t=0
def add(ids,w0=None,w1=None,pre=.15,post=.35):
    global t
    a=L[ids[0]]['words'][w0 or 0][1]-pre; b=(L[ids[-1]]['words'][w1][2] if w1 is not None else L[ids[-1]]['end'])+post; x=v[int(a*r):int(b*r)].copy(); n=int(.03*r); x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n); out.append(x)
    for i in ids:
        W=[[q,round(s-a+t,3),round(e-a+t,3)] for q,s,e in L[i]['words'] if a<=s<b]; lines.append(dict(id=i,who=L[i]['who'],text=' '.join(q[0] for q in W),words=W,start=W[0][1],end=W[-1][2]))
    t+=len(x)/r
w=[x[0] for x in L['a02']['words']]; add(['a02','a03'],w.index('You,'),None,.25,.3); add(['b11'],None,None,.5,.3); add(['b02','b03','b04'],None,None,.4,.4); w=[x[0] for x in L['m02']['words']]; add(['m02'],None,None,.25,.8)
y=np.concatenate(out); sf.write('vo.wav',y,r); f=r//30; q=np.array([np.sqrt(np.mean(y[i:i+f]**2)) for i in range(0,len(y),f)]); q=np.clip(q/np.percentile(q,92),0,1)**.8; json.dump(dict(voice=len(y)/r,lines=lines,env=[round(float(z),2) for z in q]),open('timings.json','w')); print(len(y)/r,[(l['id'],round(l['start'],2),round(l['end'],2)) for l in lines])
