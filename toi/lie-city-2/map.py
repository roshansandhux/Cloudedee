"""Which recorded phrases belong to which script line (best word match, in order). Writes phrases.json."""
import json,re,difflib
W=lambda s:re.findall(r"[a-z0-9']+",s.lower().replace('’',"'"))
S={}
for l in open('script.txt'):
    if l.strip(): S.setdefault(l[0],[]).append((l[:3],l[4:].strip()))
out={}
def lev(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1): q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
for k,L in S.items():
    P=[q for q in json.load(open(f'voice/{k}/timings.json'))['phrases'] if not re.fullmatch(r'\[.*\]|',q['heard'].strip())]
    n,m=len(P),len(L); INF=1e9; D=[[INF]*(n+1) for _ in range(m+1)]; B=[[0]*(n+1) for _ in range(m+1)]; D[0][0]=0
    for i in range(1,m+1):
        w=W(L[i-1][1])
        for j in range(i,n+1):
            for a in range(max(i-1,j-14),j):
                if D[i-1][a]>=INF: continue
                c=D[i-1][a]+lev(W(' '.join(q['heard'] for q in P[a:j])),w)
                if c<D[i][j]: D[i][j]=c;B[i][j]=a
    j=n;cnt=[]
    for i in range(m,0,-1): a=B[i][j]; cnt.append((a,j)); j=a
    cnt=cnt[::-1]; out[k]=[b-a for a,b in cnt]; print('##',k,n,'cost',D[m][n])
    for (a,b),(id,tx) in zip(cnt,L):
        h=' | '.join(q['heard'] for q in P[a:b]); e=lev(W(h),W(tx))
        gap=P[b]['start']-P[b-1]['end'] if b<n else 9
        if e>max(1,.25*len(W(tx))) : print('  ?',id,tx,'<<',h)
json.dump(out,open('phrases.json','w'))
