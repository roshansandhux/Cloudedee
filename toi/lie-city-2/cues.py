# cues.py - sounds and music for the 18-minute film, tied to the spoken lines -> cues.json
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
# a
smp(S('a02'),'bird-1',.2,0,0,2.5,.6); smp(E('a03',.45),'glass_001',.5); smp(S('a04',.5),'impactMetal_light_000',.7); fx(S('a05:1'),'squeak',.35); fx(S('a07',.1),'pop',.5); smp(S('a10',.2),'clock_tick-3',.3,0,0,1.0,.3); fx(S('a11',.9),'squeak',.35)
# b
smp(S('b01'),'traffic-3',.22,0,0,4.5,1.2); grow(S('b01:1')); fx(S('b02',.2),'cloth',.4,.4); smp(E('b03',.1),'impactPlank_medium_004',.7); smp(S('b06',.4),'footstep_concrete_000',.8,-.3); smp(S('b06',1.2),'car_horn-1',.3,.3,0,.9,.2); smp(S('b08'),'electric-1',.0); smp(S('b09'),'rain-1',.35,0,0,2.0,.4)
smp(S('b10',.6),'wind-4',.3,0,1,2.2,.8); smp(S('b11',.2),BOOM,.7); smp(S('b12',2.2),'applause-1',.2,0,0,2,.8); grow(S('b12',4.0),.4,1.0); smp(E('b13',.5),'crickets-1',.2,0,0,1.0,.3); fx(E('b14',.15),'tock',.7)
# c
smp(S('c01'),'crowd-1',.16,0,0,4.0,1.2); smp(E('c03',.35),'clock_tick-3',.3,0,0,.9,.2); smp(S('c06',.1),'crickets-2',.3,0,0,1.0,.4); steps(S('c07'),4,.48,g=.3); smp(S('c07:1',.2),'frying_sizzle-2',.2,0,0,1.4,.4); smp(S('c09',.55),'props-splash',.6); smp(E('c10',-.3),'porcelain-1',.45); smp(S('c11',.4),'doorbell-1',.25,0,0,1.0,.3); fx(S('c13',.5),'pop',.4); fx(E('c14',-.2),'pop',.45)
# d
smp(S('d01'),'bird-1',.2,0,0,2,.6); smp(S('d01:2',.35),'bookClose',.5); smp(E('d01',-.7),'165-pencil-write',.6)
for i in('d02','d03'): smp(E(i,-.6),'166-pencil-write',.5)
smp(S('d04',1.8),'creak2',.4,0,0,1.0,.3); grow(E('d05',-.3),.35,.4); fx(S('d06',.9),'cloth',.3,.4); smp(S('d09'),'crickets-1',.14,0,0,7,1.5)
# e
smp(S('e02',.9),'173-keys',.45); smp(S('e02:1',.8),'173-keys',.6); smp(S('e03',.2),'bicycle_bell-1',.3); smp(S('e03',.9),'173-keys',.5); smp(S('e04',.4),'160-water-pour',.25,0,0,.8,.3); smp(E('e05',.2),'props-drip',.4)
smp(S('e06'),'crowd-1',.3,0,0,7.0,1.0); smp(E('e08',.15),'crowd-1',.25,0,2,2.6,.8); smp(E('e09',.1),'applause-1',.25,0,0,1.2,.5); smp(S('e11',.45),BIG,.9); smp(S('e11',.6),'impactMining_002',.6); smp(S('e12'),'wind-4',.25,0,1,3.5,1); smp(S('e12:1',.6),'impactWood_light_000',.5); smp(S('e13',1.4),'paper-1',.5,0,0,1.0,.3); smp(S('e13:2',.2),'paper-2',.5); smp(S('e15',1.6),'163-paper-tear',.3); smp(S('e16:1',.5),'footstep_wood_000',.4)
# f
fx(S('f01',.2),'claps',.3); smp(S('f02',.6),'paper-1',.45,0,0,1.2,.3); smp(S('f03'),'163-paper-tear',.5); fx(S('f03:3',.3),'squeak',.45); smp(S('f04:1',.6),'clock_tick-3',.3,0,0,1.2,.3); grow(S('f05',.6),.3,.5); smp(S('f06',.9),'impactMetal_light_003',.8); smp(S('f10',.5),'heartbeat-1',.4,0,0,2.6,.5); fx(S('f12',.05),'pop',.55); smp(S('f13'),'crickets-1',.2,0,0,2.7,.6); smp(S('f14:1',1),'creak2',.3,0,0,1.2,.4); fx(E('f14',.0),'tink',.6)
# g
steps(S('g01',.4),5,.26,'concrete',.4); smp(S('g03',.8),'169-zipper',.0); smp(S('g03:1',.2),'props-drip',.3); fx(S('g03:2',.2),'cloth',.45,.5); smp(E('g04',.1),'crickets-2',.25,0,0,.4,.15); smp(S('g06',.3),'clock_tick-3',.3,0,0,2,.4); smp(S('g07',.4),'heartbeat-1',.4,0,0,2.0,.4); grow(S('g09',.05),.45,.7); fx(S('g09:1',.2),'cloth',.4,.4); smp(S('g12:1'),'wind-4',.2,0,1,1.8,.6); steps(S('g13',.6),3,.5,'grass',.35)
# h
grow(E('h03',.1),.4,.6); smp(S('h05',.2),'impactSoft_heavy_000',.6); smp(E('h05',.1),'whoosh-medium-soft',.5); smp(S('h06',.1),'applause-1',.35,0,0,2.4,.8); smp(S('h07',.2),'crickets-1',.2,0,0,1.6,.5); smp(E('h08',.05),'dog-1',.0); grow(E('h08',.0),.35,.4); smp(S('h10',.3),'165-pencil-write',.5); smp(S('h10:1',.6),'166-pencil-write',.5); grow(E('h11',.05),.4,.6)
smp(S('h13'),'wind-4',.25,0,1,6.0,1.5); smp(S('h13:1',.3),'bird-1',.45,.3,0,1.6,.4); smp(S('h13:2',.4),'props-splash',.35); smp(S('h14',.2),'hiss-1',.25,0,0,2.2,.7)
for i in range(6): smp(S('h14',1.7+i*.22),'081-camera-shutter',.3,(-1)**i*.4)
smp(S('h17',.05),BIG,1.0); smp(S('h17',.1),'031-glass-break',.45); smp(S('h18:2',.2),'car_horn-1',.2,.3,0,.8,.3); smp(S('h20',1.0),'173-keys',.5)
# i
steps(S('i01',.3),3,1.1,'grass',.5); smp(S('i01',.5),BOOM,.35); smp(S('i02',.4),'impactSoft_heavy_000',.8); smp(S('i02',.8),'creak2',.35,0,0,1.2,.4); smp(S('i03'),'clock_tick-3',.22,0,0,2.6,.5); smp(S('i05:1',.1),'rain-1',.4,0,0,2.6,.8); smp(S('i08',.1),'heartbeat-1',.5,0,0,2.4,.4)
fx(S('i10',-.2),'riser',.5,3.6); smp(S('i10',.6),'wind-4',.4,0,1,5.2,1.6); smp(S('i11',.4),'whoosh-medium-soft',.5); smp(S('i11:1',.5),'whoosh-medium-soft',.4); smp(S('i12'),'wind-4',.12,0,2,3,1)
# j
smp(S('j01',1),'wind-4',.12,0,1,4,1.5); fx(S('j04',.1),'gasp',.5); smp(S('j06',.8),'foley-fabric-touch',.5); smp(S('j08',.6),'bird-1',.4,0,0,1.4,.4); smp(S('j09',.7),'bird-1',.3,.2,0,1.2,.4); smp(S('j12:1',.4),'chop_food-1',.4,0,0,.5,.1); smp(S('j12:1',.9),'applause-1',.22,0,0,1.6,.6); smp(S('j16',.5),'wind-4',.15,0,1,3,1); smp(E('j18',-.1),'impactMining_002',.8); smp(E('j18',.0),'creak2',.5,0,0,.7,.2)
# k
smp(S('k01',.2),'whoosh-medium-soft',.4); smp(S('k01:1',.0),BIG,.8); smp(S('k01:1',.5),'props-splash',.4); smp(S('k02'),'creak2',.45,0,0,1.6,.4); smp(S('k02:2',.1),'creak2',.4,0,0,.9,.3); smp(S('k03',1.5),'gasp-1',.3)
for i in range(4): smp(S('k04',.1+i*.72),BOOM,.7,(-1)**i*.25)
for q in('k05','k05:1'): smp(S(q,.35),BOOM,.7); smp(S(q,.4),'props-splash',.6)
smp(S('k06',.55),BIG,.7); smp(S('k06',.6),'props-splash',.9); fx(S('k06:2'),'vacuum',.4,1.5); smp(S('k07',-.1),'impactSoft_heavy_000',1.0); smp(S('k07',.3),'heartbeat-1',.4,0,0,2,.5); smp(S('k09',1.0),'foley-fabric-touch',.5); fx(S('k09',1.5),'squeak',.3); fx(S('k10:1'),'squeak',.35); smp(E('k11',.1),'crickets-2',.2,0,0,.4,.1); smp(S('k14:3'),'laugh-2',.15,.2,0,1.2,.4)
smp(S('k15',.2),'creak2',.6,0,0,1.6,.3); smp(S('k15',.5),'impactMining_002',.6); smp(S('k16',.2),'wind-4',.2,0,1,2,.6); smp(S('k18'),'wind-4',.3,0,1,4.6,1.2); shrink(S('k22',.2),.45,1.2); smp(S('k23'),'whoosh-medium-soft',.5); shrink(S('k24:2',-.1),.35,.9); shrink(S('k25:1',-.7),.3,.4); smp(S('k25:1',.3),'bird-1',.25,0,0,1,.3); smp(S('k26:3',.15),'163-paper-tear',.45)
smp(S('k27:1',.6),'creak2',.6,0,0,1.6,.3); smp(S('k27:1',2.2),'impactPlank_medium_004',.8); smp(E('k29',.1),'bird-1',.2,0,0,.8,.3)
# l
smp(S('l01:2'),'160-water-pour',.35,0,0,1.0,.3); fx(S('l02',.1),'drip',.4); smp(S('l02:1'),'160-water-pour',.4,0,0,1.6,.4); smp(S('l05',.2),'creak2',.35,0,0,1.4,.4)
for q in('l08','l10'): grow(S(q),.5,.6); smp(S(q,.15),'props-splash',.6)
grow(S('l12:1',-.2),.5,1.0); smp(S('l13',.5),BIG,.7); smp(S('l14'),'bell-3',.4,.3,0,2.4,.8)
# m
smp(S('m01'),'wind-4',.22,0,1,5,1.5); smp(S('m01:4',.7),'bell-3',.35,0,0,.8,.2); fx(S('m03',.1),'vacuum',.5,1.6); smp(S('m03:1'),'gasp-1',.5); smp(S('m03:1',.1),'whoosh-medium-soft',.5); smp(S('m04'),'impactSoft_heavy_000',1.0); smp(S('m04:1',.35),'whoosh-medium-soft',.5); fx(S('m04:1',.35),'pop',.4); smp(S('m05'),'heartbeat-1',.45,0,0,1.8,.4); smp(S('m06:1'),'frying_sizzle-2',.16,0,0,1.3,.4); smp(S('m07',1.6),'porcelain-1',.4); smp(S('m09:1',.3),'dog-1',.3,-.2,0,.8,.3); fx(S('m11',.3),'vacuum',.2,2.6)
fx(S('m12:3'),'horn',.3); smp(S('m15',1.3),'whoosh-medium-soft',.35); smp(S('m16',.9),'whoosh-medium-soft',.35); smp(E('m17',-.5),'151-door-close',.45); smp(S('m19',.2),'whoosh-medium-soft',.3); smp(S('m22:1'),'heartbeat-1',.35,0,0,2.2,.6); smp(S('m25',1.7),'impactSoft_heavy_000',.7); smp(S('m25',1.9),'hiss-1',.35,0,0,.9,.4); smp(S('m26',-.6),'doorOpen_2',.45); smp(S('m26',.2),'crowd-1',.22,0,0,3.4,1); steps(S('m27'),3,.4,g=.35); smp(E('m30',.2),'crickets-2',.3,0,0,1.0,.4)
# n
smp(S('n01'),'crickets-1',.12,0,0,8,1.5); steps(S('n01:2'),2,.5,'grass',.4); shrink(S('n02:2',-.1),.35,.7); shrink(S('n03',2.6),.3,.4); shrink(S('n03',4.3),.3,.4); smp(S('n04',-.3),'click-mouse-medium',.4); fx(S('n05:1',.6),'vacuum',.35,1.2); fx(S('n05:2',.1),'shimmer',.35)
for i,o in enumerate((.6,1.2,1.7,2.4,2.9)): fx(S('n06',o-.5),'vacuum',.18,.5)
fx(S('n08',-.1),'shimmer',.4); smp(S('n08',.6),'bird-1',.3,.3,0,1.6,.5); smp(S('n09',.1),'props-drip',.4); smp(S('n09:3',.4),'impactSoft_heavy_000',.5)
for o in(.3,.9,1.5): smp(S('n12',o),'impactMetal_light_003',.6)
smp(S('n12:1',.45),'impactWood_heavy_000',.8); fx(S('n13:1',.05),'pop',.5); fx(S('n14:1',.8),'vacuum',.3,.35)
# o
smp(S('o01:1',.25),'bookClose',.45); smp(S('o02',-.1),'165-pencil-write',.6); smp(S('o03:1'),'clock_tick-3',.25,0,0,2.0,.5); fx(S('o04:1',.3),'cloth',.3,.4); fx(S('o07',.55),'vacuum',.35,.4); steps(S('o09',.1),2,.4,'wood',.35); smp(S('o12',.4),'paper-2',.35); smp(S('o13',.5),'impactMetal_light_003',.75); smp(S('o14:1',.1),'laugh-2',.0); steps(S('o16:1'),3,.6,'wood',.25); fx(S('o24',.5),'vacuum',.16,.5); fx(S('o24',1.5),'vacuum',.16,.5); fx(S('o24',2.5),'vacuum',.16,.5); smp(S('o26'),'crickets-1',.16,0,0,3.5,1.2)
# p
smp(S('p01'),'dishes-2',.3,0,0,1.4,.4); fx(S('p01:3',.4),'drip',.5); smp(S('p03:2',.2),'footstep_concrete_000',.35); smp(S('p03:2',.75),'footstep_concrete_001',.35); smp(S('p05'),'clock_tick-3',.35,0,0,3.6,.4); fx(E('p06',.1),'tink',.35); smp(S('p08',.6),'creak2',.35,0,0,.9,.3); smp(S('p08:1',.4),'creak2',.4,0,0,1.0,.3)
for i in range(4): smp(S('p09',.3+i*.75),'eat-4',.45,(-1)**i*.2,0,.45,.12)
smp(S('p10',.6),'166-pencil-write',.4); smp(S('p10:1',.2),'165-pencil-write',.5); fx(E('p10',-.2),'tink',.4); smp(S('p11:1',.0),'doorOpen_2',.55); steps(S('p11:2'),4,.22,'wood',.3); smp(S('p13',.6),'dog-1',.0); smp(S('p13:1',.3),'163-paper-tear',.6); smp(S('p13:1',.7),'eat-4',.5,0,0,.6,.2); steps(S('p13:2'),4,.22,'wood',.28); smp(S('p14',.1),'crowd-1',.08,0,0,2,.6); steps(S('p14',.1),4,.5,'wood',.35); fx(S('p15:2',.1),'squeak',.0); fx(E('p16',.35),'tink',.5)
C=sorted([c for c in C if c['g']>0],key=lambda c:c['t'])
A=[[0,0,.5],[1,2,.35],[1.5,1,.3],[2.5,3,.4],[3,2,.3]]; SOFT=[[0,0,.4],[1,1,.25],[2,2,.3],[3,3,.25]]; BS=[[0,0,.35],[2,0,.25]]; SN=[[1,'s'],[3,'s']]; FULL=[[0,'k'],[1,'s'],[2,'k'],[3,'s']]; SLOW=[[0,0,.35],[2,2,.25]]
G,Am,F,Em,C_=[55,59,62,67],[57,60,64,69],[53,57,60,65],[55,59,64,67],[55,60,64,67]; DARK=[[57,60,64,69],[53,57,60,65],[53,57,62,65],[56,59,64,68]]; WARM=[F,G,Am,G]
m=[]
def mu(a,b,bpm,ch,**k): m.append(dict(start=round(a,2),end=round(b,2),bpm=bpm,chords=ch,**k))
mu(0,S('a08')-.2,108,[C_,Am,F,G],arp=A,bass=BS); mu(S('a08'),E('a11',.6),84,[C_,F,Am,G],arp=SOFT,pad=.35)
mu(S('b01'),S('b10')-.2,116,[C_,F,Am,G],arp=A,bass=BS,drums=SN); mu(S('b10'),S('b13')-.2,88,[Am,Em,F,G],pad=.4,arp=SOFT); mu(S('b13'),E('b14',.8),104,[C_,F,C_,G],arp=SOFT)
mu(S('c01'),S('c05')-.2,104,[C_,G,Am,F],arp=A,bass=BS); mu(S('c07'),E('c10',.4),76,WARM,pad=.5,lead='piano',arp=SOFT); mu(S('c11'),E('c14',.6),104,[C_,F,G,C_],arp=A,bass=BS)
mu(S('d01'),S('d06')-.2,96,[C_,F,C_,G],arp=SOFT,pad=.3,bass=BS); mu(S('d06'),E('d10',1),72,[F,C_,Am,G],pad=.6,lead='piano',arp=SLOW)
mu(S('e01'),S('e06')-.2,112,[C_,Am,F,G],arp=A,bass=BS,drums=SN); mu(S('e08:1'),S('e13')-.2,120,[C_,G,Am,F],arp=A,bass=BS,drums=FULL); mu(S('e13'),S('e16')-.2,84,[Am,F,C_,G],pad=.4,arp=SOFT); mu(S('e16'),E('e17',.8),96,[C_,F,Am,G],arp=SOFT)
mu(S('f01'),S('f06')-.1,112,[C_,F,G,C_],arp=A,bass=BS); mu(S('f08'),S('f11')-.2,76,[Am,F,C_,G],pad=.5,arp=SLOW); mu(S('f14'),E('f14',.4),80,[F,C_,G,Am],pad=.6,lead='piano',arp=SOFT)
mu(S('g01'),S('g04')-.2,104,[C_,Am,F,G],arp=A,bass=BS); mu(S('g06'),S('g08')-.2,72,[Am,Em,F,Em],pad=.5,arp=SLOW); mu(S('g10'),E('g13',1),72,[Am,F,C_,Em],pad=.55,lead='piano',arp=SLOW)
mu(S('h01'),S('h06:1')-.2,124,[C_,G,Am,F],arp=A,bass=BS,drums=FULL); mu(S('h08'),S('h16:1')-.2,120,[C_,Am,F,G],arp=A,bass=BS,drums=FULL); mu(S('h18'),E('h21',.4),88,[Am,F,C_,G],arp=SOFT,pad=.3)
mu(S('i01'),S('i09')-.2,68,[Am,F,Am,Em],pad=.6,lead='piano',arp=SLOW); mu(S('i10',1),E('i12',1.4),66,[F,Am,Em,F],pad=.6)
mu(S('j01'),S('j04')-.1,72,[F,C_,G,Am],pad=.65,lead='piano',arp=SOFT); mu(S('j05'),S('j12')-.2,96,[C_,Am,F,G],arp=SOFT,bass=BS); mu(S('j12'),S('j18:1')-.1,70,[Am,F,C_,G],pad=.55,lead='piano',arp=SLOW)
mu(S('k01:1'),S('k07')-.4,132,DARK,arp=A,bass=[[0,0,.4],[1.5,0,.25],[2.5,0,.3]],drums=FULL); mu(S('k08'),S('k12')-.2,80,[C_,F,Am,G],pad=.4,arp=SOFT); mu(S('k13'),S('k19')-.2,112,DARK,arp=A,bass=BS,drums=SN); mu(S('k21'),S('k27')-.2,88,[Am,F,C_,G],pad=.5,arp=SOFT,bass=BS); mu(S('k27'),E('k29',.5),104,[F,G,C_,C_],arp=A,bass=BS,pad=.3)
mu(S('l01'),S('l06')-.2,108,DARK,arp=A,bass=BS,drums=SN); mu(S('l07'),E('l14',.6),124,[C_,Am,F,G],arp=A,bass=BS,drums=FULL)
mu(S('m01'),S('m03')-.1,76,DARK,pad=.5,arp=SLOW); mu(S('m06'),S('m12')-.2,72,WARM,pad=.6,lead='piano',arp=SOFT); mu(S('m12'),S('m15')-.2,96,[C_,F,C_,G],arp=SOFT,bass=BS); mu(S('m15'),S('m20')-.2,72,[F,C_,Am,G],pad=.6,lead='piano',arp=SLOW); mu(S('m21'),S('m23')-.2,66,[Am,F,Am,Em],pad=.4); mu(S('m24'),S('m27:1')-.1,80,[F,G,C_,C_],pad=.55,lead='piano',arp=SOFT); mu(S('m27:1'),E('m28',.1),92,[C_,F,C_,G],arp=SOFT)
mu(S('n01'),S('n05')-.2,80,[Am,F,C_,G],pad=.5,arp=SOFT); mu(S('n05'),S('n09')-.2,84,[F,G,C_,Am],pad=.65,lead='piano',arp=SOFT,bass=BS); mu(S('n09'),S('n12')-.2,92,[C_,F,Am,G],arp=SOFT,pad=.3); mu(S('n12'),E('n14',.5),108,[C_,F,G,C_],arp=A,bass=BS)
mu(S('o01'),S('o04')-.2,88,[C_,F,C_,G],arp=SOFT); mu(S('o05'),S('o12')-.2,70,WARM,pad=.5,lead='piano',arp=SLOW); mu(S('o14'),S('o15')-.2,96,[C_,F,G,C_],arp=SOFT); mu(S('o16'),S('o23')-.1,62,[Am,F,C_,Em],pad=.6,lead='piano',arp=SLOW); mu(S('o24'),E('o26',1.2),70,[F,C_,G,C_],pad=.7,lead='piano',arp=SOFT)
mu(S('p01'),S('p03')-.2,96,[C_,F,C_,G],arp=SOFT,bass=BS); mu(S('p07'),E('p09',.6),112,[C_,Am,F,G],arp=A,bass=BS); mu(S('p10'),S('p11:1')-.2,104,[C_,F,Am,G],arp=SOFT); mu(E('p13',.3),S('p15')-.2,92,[Am,Em,F,G],arp=SOFT); mu(E('p16',.1),D,112,[C_,F,G,C_],arp=A,bass=BS,drums=SN)
json.dump(dict(duration=D,voice='vo.wav',room=.0009,sfx_level=.3,music_level=.2,music_fade_in=5,music_fade_out=2.5,sfx=C,music=m),open('cues.json','w'),indent=1); print(len(C),'sounds',len(m),'music parts', round(len(C)/D*60,1),'a minute')
bad=[(x['start'],x['end']) for x in m if x['end']<=x['start']]; assert not bad,bad
