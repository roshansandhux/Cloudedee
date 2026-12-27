# cues.py - sounds and music for the long film, tied to the spoken lines -> cues.json
import json
L={l['id']:l for l in json.load(open('timings.json'))['lines']}; D=json.load(open('timings.json'))['duration']
S=lambda i,o=0:round(L[i]['start']-.07+o,2); E=lambda i,o=0:round(L[i]['end']+o,2)
C=[]
def smp(t,n,g=.6,pan=0,st=0,ln=None,fd=.06): C.append(dict(t=round(t,2),fx='smp',g=g,pan=pan,args=[n,st,ln,fd]))
def fx(t,n,g=.5,*a): C.append(dict(t=round(t,2),fx=n,g=g,pan=0,args=list(a)))
def w(i,word): # time of a spoken word
    l=L[i]; x=l['text'].split(); k=[j for j,s in enumerate(x) if word in s.lower()][0]; q=l['w'][k]; return q if isinstance(q,(int,float)) else q[0]
# a
smp(0,'traffic-3',.28,0,0,4,1.2); smp(11.51+.55,'impactMetal_light_000',.5)
fx(S('a04')+2.3,'squeak',.35); smp(S('a05',2.9),'boom-hit-medium',.7); smp(S('a07',.6),'footstep_concrete_000',.8,-.3); smp(S('a07',1.8),'impactSoft_heavy_000',.8,.3); smp(S('a07',2.4),'car_horn-1',.3,.3,0,.9,.2)
smp(S('a08',.5),'wind-4',.3,0,1,2.6,.8); smp(S('a10',1.15),'boom-hit-strong',.9); smp(S('a10',1.5),'car_horn-1',.3,-.3,0,1.2,.3)
smp(S('a15',.3),'173-keys',.45); smp(S('a18'),'bell-3',.35,0,0,1.5,.4); smp(S('a19',.47),'impactPlank_medium_004',.85); smp(S('a20',.3),'paper-1',.5,0,0,1.6,.3); smp(S('a22',3.2),'porcelain-1',.3)
# b
smp(S('b01',.3),'crowd-1',.0) if False else None
smp(E('b02',.1),'paper-2',.55); fx(S('b04'),'squeak',.45); smp(L['b06']['start']+.4,'impactMetal_light_000',.55); fx(S('b07',1),'tock',.3); fx(S('b11',.25),'tock',.7); smp(S('b13'),'crickets-1',.22,0,0,8.5,1); smp(S('b13',3.0),'glass_001',.35); 
for i in range(4): smp(E('b14',.7+i*.55),'eat-4',.5,0,0,.4,.1)
# c
smp(S('c01'),'crowd-1',.18,0,0,4.5,1.2); smp(E('c05',.75),'impactPlank_medium_004',.7); smp(E('c08',.75),'boom-hit-medium',.8); smp(S('c11',5.0),'whoosh-medium-soft',.4); smp(S('c12'),'applause-1',.25,0,0,2.6,.8); smp(E('c12',.75),'impactPlank_medium_004',.95)
smp(E('c14',.55),'boom-hit-medium',.8); smp(S('c15',.6),'crickets-2',.3,0,0,1.5,.4); smp(S('c16',.8),'footstep_concrete_001',.8); smp(S('c17',.4),'bicycle_bell-1',.3); smp(E('c18',.25),'boom-hit-strong',.95); smp(E('c18',.35),'031-glass-break',.35,.2); smp(S('c22',2.6),'bird-1',.45,0,0,1.2,.3)
fx(E('c24',.6),'riser',.5,3.2); smp(E('c24',4.2),'wind-4',.4,0,1,4.5,1.4)
# d
smp(S('d01',1),'whoosh-medium-soft',.5); smp(S('d06',.4),'bird-1',.4,0,0,1.6,.4); smp(S('d09',5.4),'applause-1',.25,0,0,1.6,.6); fx(S('d10',1.4),'riser',.4,1.4); fx(S('d13',.6),'riser',.4,.8); smp(S('d13',1.45),'whoosh-medium-soft',.5); smp(E('d17',.35),'clang-4',.4); 
# e
smp(S('e01',.35),'impactMetal_light_003',.9); smp(S('e01',1.95),'boom-hit-medium',.9); smp(S('e02',1.4),'creak2',.5,0,0,1.6,.4); 
for i in range(5): smp(S('e03',.35+i*.95),'impactSoft_heavy_000',.8,(-1)**i*.25)
smp(S('e04',.38),'impactMetal_light_003',.8,-.2); smp(E('e04',-1.1),'impactMetal_light_000',.8,.2); smp(E('e05',.1),'boom-hit-strong',1.0); smp(S('e07',.5),'173-keys',.0) if False else None
smp(S('e08',-.35),'doorOpen_2',.35); smp(S('e12',2.2),'heartbeat-1',.45,0,0,3.2,.6); smp(S('e16',.3),'breath-3',.6,0,0,1.6,.3); 
for i,o in (('e18',0),('e19',L['e19']['end']-L['e19']['start']-.4),('e20',L['e20']['end']-L['e20']['start']-.4)): fx(S(i,o+.1),'vacuum',.4,.7); smp(S(i,o+.85),'impactSoft_heavy_000',.8)
smp(E('e21',-.5),'163-paper-tear',.6); smp(S('e22',.45),'props-splash',.6); smp(S('e23',1.4),'creak2',.4,0,0,1.0,.3); smp(E('e23',-1.4),'car_start-1',.0) if False else None
smp(S('e24',.3),'applause-1',.25,0,0,2.2,.8); fx(S('e27',.2),'vacuum',.4,1.1); smp(S('e27',1.35),'impactSoft_heavy_000',.9); smp(S('e30',.8),'hiss-1',.0) if False else None
# f
for i in ('f02','f03','f04'): fx(E(i,0),'vacuum',.35,.5)
smp(S('f05',.5),'wind-4',.3,0,1,5.5,1.5)
for i in range(4): smp(S('f05',1.6+i*1.1),'impactSoft_heavy_000',.45,(-1)**i*.4)
smp(S('f06',1),'bird-1',.45,.3,0,1.8,.5)
for i in range(6): smp(L['f08']['start']-.07+.75+(i+1)*.62-.04,'impactMetal_light_000',.55)
fx(S('f11',.35),'tock',.7); smp(E('f13',-.6),'paper-1',.5,0,0,.6,.2); fx(S('f14',.7),'vacuum',.35,.6); smp(S('f15'),'crickets-1',.2,0,0,6,1.2); smp(S('f15',2.9),'160-water-pour',.3,0,0,.7,.3); smp(E('f18',.5),'heartbeat-1',.4,0,0,1.9,.4); smp(E('f20',1.0),'crickets-1',.28,0,0,4,1.5)
C=sorted([c for c in C if c['g']>0],key=lambda c:c['t'])
A=[[0,0,.5],[1,2,.35],[1.5,1,.3],[2.5,3,.4],[3,2,.3]]; SOFT=[[0,0,.4],[1,1,.25],[2,2,.3],[3,3,.25]]; BS=[[0,0,.35],[2,0,.25]]; SN=[[1,'s'],[3,'s']]
G,Am,F,Em,C_=[55,59,62,67],[57,60,64,69],[53,57,60,65],[55,59,64,67],[55,60,64,67]; DARK=[[57,60,64,69],[53,57,60,65],[53,57,62,65],[56,59,64,68]]; WARM=[F,G,Am,G]
m=[]
def mu(a,b,bpm,ch,**k): m.append(dict(start=round(a,2),end=round(b,2),bpm=bpm,chords=ch,**k))
mu(0,E('a22',.3),112,[C_,Am,F,G],arp=A,bass=BS,drums=SN)
mu(S('b01'),S('b08')-.1,96,[C_,F,C_,G],arp=SOFT,pad=.35)
mu(S('b10'),S('b13')-.1,104,[C_,F,Am,G],arp=A,bass=BS)
mu(S('b13'),S('c01')-.1,84,[Am,Em,F,G],pad=.4,arp=[[0,0,.35],[2,2,.25]])
mu(S('c01'),S('c10')-.1,100,[Am,F,Am,G],arp=A,bass=BS)
mu(S('c10'),S('c18')-.1,120,[C_,G,Am,F],arp=A,bass=BS,drums=[[0,'k'],[1,'s'],[2,'k'],[3,'s']])
mu(S('c20'),E('c24',.5),80,[Am,F,Am,Em],pad=.5,arp=[[0,0,.35],[2,1,.25]])
mu(S('d01',1),S('d08')-.1,76,[Am,F,C_,G],pad=.6,lead='piano',arp=[[0,0,.4],[2,2,.3]])
mu(S('d08'),S('d11')-.1,108,[C_,F,G,C_],arp=A,bass=BS,drums=SN)
mu(S('d11'),E('d17',.2),72,WARM,pad=.6,lead='piano',arp=[[0,0,.35],[2,2,.25]])
mu(S('e01'),E('e05',.1),124,DARK,arp=A,bass=[[0,0,.4],[1.5,0,.25],[2.5,0,.3]],drums=[[0,'k'],[1,'s'],[2,'k'],[3,'s']])
mu(S('e06',1),S('e08')-.1,88,WARM,pad=.4,arp=SOFT)
mu(S('e09'),S('e12')-.1,112,DARK,arp=A,bass=BS,drums=SN)
mu(S('e13'),S('e22')-.1,92,[Am,F,C_,G],pad=.45,arp=SOFT)
mu(S('e22'),S('e25')-.1,116,[C_,G,Am,F],arp=A,bass=BS,drums=[[0,'k'],[1,'s'],[2,'k'],[3,'s']])
mu(S('e25'),S('e28')-.1,80,WARM,pad=.5,lead='piano',arp=SOFT)
mu(S('e29'),E('e30',1),96,[Am,Em,F,G],arp=A)
mu(S('f01'),S('f05')-.1,100,[C_,Am,F,G],arp=A,bass=BS)
mu(S('f05'),S('f07')-.1,76,[F,C_,G,Am],pad=.65,lead='piano',arp=SOFT)
mu(S('f07'),S('f09')-.1,104,[C_,F,C_,G],arp=A,bass=BS,drums=SN)
mu(S('f09'),S('f15')-.1,80,WARM,pad=.5,lead='piano',arp=SOFT)
mu(S('f15'),S('f18')-.1,92,[C_,Am,F,G],arp=SOFT,pad=.3)
mu(E('f20',0),D,96,[C_,F,G,C_],arp=A,pad=.4,bass=BS)
json.dump(dict(duration=D,voice='vo.wav',room=.0009,sfx_level=.3,music_level=.2,music_fade_in=5,music_fade_out=5,sfx=C,music=m),open('cues.json','w'),indent=1); print(len(C),'sounds',len(m),'music parts', round(len(C)/D*60,1),'a minute', [round(c['t'],1) for c in C if c['t']<20])
