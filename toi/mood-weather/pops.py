# pops.py: finds single odd frames (frame i unlike both neighbours, which match each other) and mostly blank frames, 4 ranges at once
import subprocess as sp,numpy as np,sys
from concurrent.futures import ThreadPoolExecutor as TP
D=float(sys.argv[2]); n=4
def go(k):
    a=D*k/n; r=sp.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(D/n+.1),'-i',sys.argv[1],'-vf','scale=96:54','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    f=np.frombuffer(r,np.uint8).reshape(-1,54,96,3).astype(np.float32); d1=np.abs(f[1:]-f[:-1]).mean((1,2,3)); d2=np.abs(f[2:]-f[:-2]).mean((1,2,3)); o=[]
    for i in range(1,len(f)-1):
        if min(d1[i-1],d1[i])>5 and d2[i-1]<.55*min(d1[i-1],d1[i]): o.append(('pop',round(a+i/30,2),round(float(min(d1[i-1],d1[i])),1)))
    cut=np.where(d1>14)[0]
    for x,y in zip(cut,cut[1:]):
        if 1<y-x<9: o.append(('short shot',round(a+(x+1)/30,2),int(y-x)))
    for i in range(0,len(f),5):
        if f[i].std((0,1)).max()<9: o.append(('blank',round(a+i/30,2)))
    return o
with TP(n) as p:
    for o in p.map(go,range(n)): print(*o,sep='\n')
