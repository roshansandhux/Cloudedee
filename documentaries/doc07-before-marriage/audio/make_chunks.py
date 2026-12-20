import json,sys,math
sys.path.insert(0,'../script'); from lines import LINES, CHAPTERS
MOOD={'k':'intimate, mysterious','a':'warm, curious','b':'storytelling, warm','c':'warm, curious','d':'curious, thoughtful','e':'tender, storytelling','f':'warm, tender','g':'storytelling','h':'serious, cinematic','i':'serious, thoughtful','j':'curious, investigative','l':'serious, cinematic','m':'thoughtful','n':'warm, reflective','o':'thoughtful, curious','p':'warm, reflective'}
chs=[];cur=[]
for l in LINES:
    if l[0] in CHAPTERS and cur: chs.append(cur);cur=[]
    cur.append(l)
chs.append(cur)
groups=[]
for c in chs:
    k=math.ceil(len(c)/10); n=math.ceil(len(c)/k)
    groups+=[c[i:i+n] for i in range(0,len(c),n)]
out=[dict(ids=[l[0] for l in g],text=f"[{MOOD[g[0][0][0]]}] "+" [long pause] ".join(l[2] for l in g)) for g in groups]
json.dump(out,open('chunks.json','w'),indent=1)
print(len(out),sum(len(o['text']) for o in out))
