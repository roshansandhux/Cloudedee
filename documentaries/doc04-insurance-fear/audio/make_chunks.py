import json,sys
sys.path.insert(0,'../script'); from lines import LINES, CHAPTERS
MOOD={'k':'curious, intimate','a':'warm','b':'warm, storytelling','c':'curious','d':'warm','e':'warm','f':'curious','g':'serious','h':'serious','i':'curious','j':'warm','m':'warm, reflective'}
chs=[];cur=[]
for l in LINES:
    if l[0] in CHAPTERS and cur: chs.append(cur);cur=[]
    cur.append(l)
chs.append(cur)
import math
groups=[]
for c in chs:
    k=math.ceil(len(c)/10); n=math.ceil(len(c)/k)
    groups+=[c[i:i+n] for i in range(0,len(c),n)]
out=[]
for g in groups:
    out.append(dict(ids=[l[0] for l in g],text=f"[{MOOD[g[0][0][0]]}] "+" [long pause] ".join(l[2] for l in g)))
json.dump(out,open('chunks.json','w'),indent=1)
print(len(out),[len(o['text']) for o in out], sum(len(o['text']) for o in out))
