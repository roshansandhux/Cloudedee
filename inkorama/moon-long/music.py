"""music.py : one score for the whole film, a tune per chapter, from public/music (all made by scripts/generate-audio.mjs). -> out/score.wav"""
import os,json,numpy as np,soundfile as sf
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__));M=H+'/../../public/music/';SR=48000
vo=json.load(open(H+'/vo.json'));L={l['id']:l for l in vo['lines']};end=vo['dur']
# (starts at line, tune)
plan=[('a1','curious'),('b1','muzak'),('c1','silly'),('d1','tension'),('d15','curious'),('e1','theme'),('f1','silly'),('g1','muzak'),('h1','chiptune'),('i1','tender'),('j1','tension'),('j15','tender'),('j20','victory'),('k1','tender'),('k10','curious')]
y=np.zeros((int(end*SR)+SR,2));X=.8
for i,(l,n) in enumerate(plan):
    a=0 if i==0 else L[l]['start']-.4;b=L[plan[i+1][0]]['start']-.4+X if i+1<len(plan) else end
    w,s=sf.read(M+n+'.wav',always_2d=True);w=np.repeat(w,2,1) if w.shape[1]==1 else w;w=resample_poly(w,SR,s) if s!=SR else w
    w=w*(.1/np.sqrt((w**2).mean()));k=int((b-a)*SR);w=np.tile(w,(k//len(w)+1,1))[:k];f=int(X*SR);r=np.linspace(0,1,f)[:,None]
    if i:w[:f]*=r
    w[-f:]*=r[::-1];o=int(a*SR);y[o:o+k]+=w[:len(y)-o]
m=min(len(y),int(end*SR));sf.write(H+'/out/score.wav',y[:m],SR);print('score',m/SR,'s')
