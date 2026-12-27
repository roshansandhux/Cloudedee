# patch.py t1 t2 ... : re-renders only the shots at these times and splices them into out/picture.mp4 (cuts at keyframes, rest is copied bit for bit)
import sys,json,subprocess as sp,os,bisect
from concurrent.futures import ThreadPoolExecutor as TP
sh=lambda *a: sp.run([str(x) for x in a],check=True,capture_output=True,text=True).stdout
pic='out/picture.mp4'; S=json.loads(sh('node','-e',"const s=require('./story.js');console.log(JSON.stringify([s.DUR,s.SHOTS.map(x=>x[0])]))")); N=round(S[0]*30); st=[round(x*30) for x in S[1]]+[N]
kf=sorted(round(float(l.split(',')[0])*30) for l in sh('ffprobe','-v','error','-select_streams','v','-show_entries','packet=pts_time,flags','-of','csv=p=0',pic).split('\n') if ',K' in l)+[N]
R=[]
for t in map(float,sys.argv[1:]):
    i=bisect.bisect_right(st,t*30)-1; a,b=st[i]-2,st[i+1]+2; R.append([max(k for k in kf if k<=max(a,0)),min(k for k in kf if k>=min(b,N))])
R.sort(); M=[]
for r in R:
    if M and r[0]<=M[-1][1]: M[-1][1]=max(M[-1][1],r[1])
    else: M.append(r)
print('frames to redo',M,sum(b-a for a,b in M))
cuts=sorted({x for r in M for x in r}-{0,N}); os.makedirs('out/seg',exist_ok=True); [os.remove('out/seg/'+f) for f in os.listdir('out/seg')]
sh('ffmpeg','-v','error','-y','-i',pic,'-c','copy','-f','segment','-segment_frames',','.join(map(str,cuts)),'-reset_timestamps','1','out/seg/s%03d.mp4')
ed=[0]+cuts+[N]; jobs=[]
for i,(a,b) in enumerate(zip(ed,ed[1:])):
    f=f'out/seg/s{i:03d}.mp4'; n=int(sh('ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',f)); assert n==b-a,(i,a,b,n)
    if any(x<=a and b<=y for x,y in M): jobs.append((a,b,os.path.abspath(f)))
P=os.getcwd()
with TP(4) as p: list(p.map(lambda j: sh('node','../../.claude/skills/toi-style/engine/render.js',P,'part',*j),jobs))
open('out/seg/l.txt','w').write(''.join(f"file 's{i:03d}.mp4'\n" for i in range(len(ed)-1)))
sh('ffmpeg','-v','error','-y','-f','concat','-i','out/seg/l.txt','-c','copy','out/picture.new.mp4')
n=int(sh('ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0','out/picture.new.mp4')); assert n==N,(n,N); os.replace('out/picture.new.mp4',pic); print('spliced',n)
