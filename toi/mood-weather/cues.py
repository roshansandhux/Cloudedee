# cues.py - sounds and music for "What If Your MOOD Controlled the WEATHER?" -> cues.json
import json
TJ=json.load(open('timings.json')); L={l['id']:l for l in TJ['lines']}; D=TJ['duration']
def S(i,o=0): # 'a05' or 'a05:1' = start of a phrase
    a,_,k=i.partition(':'); return round(L[a]['w'][int(k or 0)]+o,2)
def E(i,o=0): return round(L[i]['end']+o,2)
C=[]
def smp(t,n,g=.6,pan=0,st=0,ln=None,fd=.06): C.append(dict(t=round(t,2),fx='smp',g=g,pan=pan,args=[n,st,ln,fd]))
def fx(t,n,g=.5,*a): C.append(dict(t=round(t,2),fx=n,g=g,pan=0,args=list(a)))
def grow(t,g=.35,d=.5): fx(t,'riser',g,d)
def shrink(t,g=.35,d=.6): fx(t,'vacuum',g,d); smp(t+d+.05,'impactSoft_heavy_000',g*1.6)
def steps(t,n,gap,kind='concrete',g=.4):
    for i in range(n): smp(t+i*gap,f'footstep_{kind}_00{i%3}',g,(-1)**i*.15)
BOOM='boom-hit-medium'; BIG='boom-hit-strong'
# happy
smp(.3,'bird-1',.35,0,0,2.4,.6); fx(.42,'pop',.5); smp(S('a02:6'),'rain-1',.45,0,0,.6,.15); smp(S('a02:7'),'thunder-1',.75,0,0,1.0,.4)
# cookie
smp(S('a03:3',.62),'eat-4',.8,0,0,.7,.15); smp(E('a04',.02),'crickets-1',.3,0,0,.45,.12); fx(S('a05',.05),'pop',.6); smp(S('a05:3'),'rain-1',.4,0,0,1.1,.3); smp(S('a06',-.05),'thunder-1',.6,0,0,1.5,.3); 
smp(S('a07'),BIG,1.1); smp(S('a07',.02),'thunder-1',.9,0,0,2.2,.8); smp(S('a07:1'),'whoosh-medium-soft',.8)
smp(S('a08:4',.05),'whoosh-medium-soft',.5); smp(S('a08:5'),'impactSoft_heavy_000',.8); fx(S('a08:5'),'squeak',.45)
# frozen
smp(S('a09'),'clock_tick-3',.35,0,0,2.6,.4); smp(S('a09:5'),BOOM,.45); smp(S('a10'),'paper-1',.5,0,0,.6,.2); smp(S('a11',.1),'ice-2',.8,0,0,1.0,.3); smp(S('a11:2'),'wind-4',.6,0,1,3.4,.8); smp(S('a11:5'),'impactPlank_medium_004',.7); smp(S('a12'),'crowd-1',.3,0,0,2.4,.6)
# needed
smp(S('a13'),'crowd-1',.35,0,2,2.0,.5); fx(S('a14:1'),'squeak',.5); smp(S('a14:6'),'clock_tick-3',.4,0,0,1.2,.3)
smp(S('a15:10'),'thunder-1',.22,0,0,1.6,.6); smp(S('a16:5'),'crickets-1',.22,0,0,1.6,.4); fx(S('a16:8',.35),'drip',.6)
smp(S('a17',-.1),'rain-1',.75,0,0,3.4,.4); smp(S('a17',1.4),'thunder-1',.5,0,0,2.0,.8)
# grandma
smp(S('a18',-.45),'rain-1',.22,0,0,5.0,1.0); smp(S('a18',-.16),'158-knock',1.0); smp(S('a18:3',-.12),'doorOpen_2',.8); smp(S('a18:3'),'rain-1',.45,0,3,2.0,.5); fx(S('a18:5',.05),'drip',.5); smp(S('a19:6',.35),'foley-fabric-touch',.55); smp(S('a20:5'),'bird-1',.4,.3,0,2.4,.8); smp(S('a20:5'),'rain-1',.2,0,0,2.6,.9)
# half
smp(E('a21',.02),'crickets-1',.3,0,0,.4,.1); smp(E('a22',.25),'thunder-1',.55,0,0,1.8,.4); smp(S('a23:2',-.05),BIG,1.0); smp(S('a23:2'),'rain-1',.45,0,0,2.4,.5)
for i in range(3): smp(S('a23:2',.36+i*.75),'thunder-1',.45,0,.0,1.0,.4)
C=sorted([c for c in C if c['g']>0],key=lambda c:c['t'])
A=[[0,0,.5],[1,2,.35],[1.5,1,.3],[2.5,3,.4],[3,2,.3]]; SOFT=[[0,0,.4],[1,1,.25],[2,2,.3],[3,3,.25]]; BS=[[0,0,.35],[2,0,.25]]; SN=[[1,'s'],[3,'s']]; FULL=[[0,'k'],[1,'s'],[2,'k'],[3,'s']]; SLOW=[[0,0,.35],[2,2,.25]]
G,Am,F,Em,C_=[55,59,62,67],[57,60,64,69],[53,57,60,65],[55,59,64,67],[55,60,64,67]; DARK=[[57,60,64,69],[53,57,60,65],[53,57,62,65],[56,59,64,68]]; WARM=[F,G,Am,G]
m=[]
def mu(a,b,bpm,ch,**k): m.append(dict(start=round(a,2),end=round(b,2),bpm=bpm,chords=ch,**k))
mu(0,S('a03:3')-.1,116,[C_,F,Am,G],arp=A,bass=BS,drums=SN); mu(S('a05',-.45),S('a07')-.05,128,DARK,arp=A,bass=BS); mu(S('a07:1'),E('a08',.05),124,[C_,G,Am,F],arp=A,bass=BS,drums=FULL)
mu(S('a09'),S('a10')-.1,84,DARK,pad=.4,arp=SLOW); mu(S('a11:2'),S('a15')-.2,124,[C_,Am,F,G],arp=A,bass=BS,drums=FULL); mu(S('a15'),E('a17',.3),66,[Am,F,Am,Em],pad=.55,lead='piano',arp=SLOW)
mu(S('a18:3'),S('a20:5')-.1,72,[F,C_,Am,G],pad=.6,lead='piano',arp=SOFT); mu(S('a20:5'),E('a20',.7),76,[F,G,C_,C_],pad=.75,lead='piano',arp=SOFT,bass=BS); mu(S('a23:2'),D,138,DARK,arp=A,bass=BS,drums=FULL)
json.dump(dict(duration=D,voice='vo.wav',room=.0009,sfx_level=.3,music_level=.2,music_fade_in=.3,music_fade_out=.8,sfx=C,music=m),open('cues.json','w'),indent=1); print(len(C),'sounds',len(m),'music parts', round(len(C)/D*60,1),'a minute')
bad=[(x['start'],x['end']) for x in m if x['end']<=x['start']]; assert not bad,bad
