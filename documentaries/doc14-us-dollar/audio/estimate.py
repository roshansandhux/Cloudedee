# Timing estimate without any audio (Hope's measured pace from doc13) so scenes can be built before the voice exists.
import sys,json; sys.path.insert(0,'../script'); from lines import LINES,CHAPTERS,CHAPTER_GAP
ref=json.load(open('../../doc13-only-humans/audio/timing.json'))['lines']; n=len(ref)
X=[len(l['text']) for l in ref]; Y=[l['end']-l['start'] for l in ref]; mx=sum(X)/n; my=sum(Y)/n
b=sum((x-mx)*(y-my) for x,y in zip(X,Y))/sum((x-mx)**2 for x in X); a=my-b*mx
t=1.2; S=[]; C=[]
for lid,scene,text,pause in LINES:
    if lid in CHAPTERS: k,ti=CHAPTERS[lid]; C.append(dict(n=k,title=ti,f0=round(t*30),f1=round((t+CHAPTER_GAP)*30))); t+=CHAPTER_GAP
    d=a+b*len(text); S.append(dict(id=lid,scene=scene,text=text,start=round(t,3),end=round(t+d,3),f0=round(t*30),f1=round((t+d)*30))); t+=d+pause+.22
t+=8; json.dump(dict(total=round(t,3),frames=round(t*30),chapters=C,lines=S),open('timing.json','w'),indent=1); print(round(t/60,2),'min',round(a,2),round(1/b,1),'chars/s')
