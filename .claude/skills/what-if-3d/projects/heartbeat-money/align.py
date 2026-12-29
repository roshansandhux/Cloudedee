"""Word times for a recording that came without them: matches the punctuation of the text to the pauses in the sound. align.py test | align.py SESSION WHO (adds it to packs.json)"""
import json,re,sys,subprocess as sp,numpy as np
def env(s):
    y=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f'voice/packs/{s}.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,'f4')
    return np.array([np.sqrt((y[a:a+160]**2).mean()) for a in range(0,len(y)-160,160)])
def wt(w): return len(re.sub(r'[^A-Za-z]','',w))+1.6
def align(prompt,e):
    toks=prompt.split(); say=[]; tag=0
    for w in toks:
        if w[0]=='[': tag=1
        say.append(not tag)
        if w[-1]==']': tag=0
    idx=[i for i,s in enumerate(say) if s]; words=[toks[i] for i in idx]
    P=[]; cur=[]
    for k,w in enumerate(words):
        cur.append(k)
        if w[-1] in '.,?!:' or k==len(words)-1: P.append(cur); cur=[]
    on=e>max(.003,np.percentile(e,95)*.06); q=np.where(on)[0]; a0,b0=q[0],q[-1]+1; G=[]; s=None
    for x in range(a0,b0):
        if not on[x]: s=x if s is None else s
        elif s is not None:
            if x-s>=5: G.append((s,x))
            s=None
    B=[(a0,a0)]+G+[(b0,b0)]; n=len(B); cs=np.concatenate([[0],np.cumsum(on)])
    W=[sum(wt(words[k]) for k in p) for p in P]; rate=on[a0:b0].sum()/sum(W); gl=lambda j:min(60,B[j][1]-B[j][0])
    INF=1e18; D=np.full((len(P)+1,n),INF); K=np.zeros((len(P)+1,n),int); D[0,0]=0
    for p in range(1,len(P)+1):
        end=words[P[p-1][-1]][-1]; rew=(1.0 if end in '.?!' else .45)
        for j in range(1,n):
            if (p==len(P))!=(j==n-1): continue
            for i in range(max(0,j-9),j):
                if D[p-1,i]>=INF: continue
                d=cs[B[j][0]]-cs[B[i][1]]; m=W[p-1]*rate; inner=sum(max(0,gl(t)-8) for t in range(i+1,j))
                c=D[p-1,i]+((d-m)/(6+.22*m))**2-(rew*gl(j)*.12 if j<n-1 else 0)+inner*.1
                if c<D[p,j]: D[p,j]=c; K[p,j]=i
    j=n-1; seg=[]
    for p in range(len(P),0,-1): i=K[p,j]; seg.append((B[i][1],B[j][0])); j=i
    seg=seg[::-1]; T=[None]*len(toks)
    for p,(a,b) in zip(P,seg):
        act=np.where(on[a:b])[0]+a; c=0; tot=sum(wt(words[k]) for k in p)
        for k in p:
            u=act[min(len(act)-1,int(c/tot*len(act)))]; c+=wt(words[k]); v=act[min(len(act)-1,int(c/tot*len(act))-1)]+1; T[idx[k]]=dict(text=words[k],type='word',start=round(u/100,3),end=round(v/100,3))
    for i in range(len(toks)-1,-1,-1):
        if T[i] is None:
            t=T[i+1]['start']-.02; T[i]=dict(text=toks[i],type='word',start=round(t-.02,3),end=round(t,3))
    return T
if __name__=='__main__':
    K=json.load(open('packs.json'))
    if sys.argv[1]=='test':
        for p in K:
            if p['who']!='N' or len(p['words'] or [])<60: continue
            T=align(p['prompt'],env(p['session'])); d=[abs(a['start']-b['start']) for a,b in zip(T,p['words']) if '[' not in a['text'] and ']' not in a['text']]
            print(p['session'],len(d),'median',round(float(np.median(d)),3),'p95',round(float(np.percentile(d,95)),2),'max',round(max(d),2))
    else:
        s,who=sys.argv[1:3]; order=[l.split()[1] for l in open('packs.tsv')]; t=open(sys.argv[3]).read(); e=env(s)
        K=[k for k in K if k['session']!=s]+[dict(session=s,who=who,prompt=t,dur=len(e)/100,words=align(t,e),voice='Hugo - Punchy French Creator')]; K.sort(key=lambda k:order.index(k['session'])); json.dump(K,open('packs.json','w'),ensure_ascii=False); print(len(K),'packs')
