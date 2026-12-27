# cues.py - sounds and music for "What If Your MOOD Controlled the WEATHER?" (full film) -> cues.json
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
RAIN='rain-1'; TH='thunder-1'; WH='whoosh-medium-soft'; THUD='impactSoft_heavy_000'
def rain(t,g,ln,f=1.0): # the recording is short, so a long rain is laid in overlapping pieces
    while ln>0: smp(t,RAIN,g,0,0,min(ln,4.6),min(f,ln*.4)); t+=3.8; ln-=3.8
def knock(t,g=1.0): smp(t,'158-knock',g)
# a: happy, sad, angry
smp(.3,'bird-1',.35,0,0,2.4,.6); fx(.42,'pop',.5); smp(S('a02:6',-.3),RAIN,.45,0,0,.7,.15); smp(S('a02:7'),TH,.7,0,0,1.2,.4)
smp(S('a03:3'),WH,.45); smp(S('a03:9'),'wind-4',.25,0,1,2,.6); smp(S('a04:6'),'impactWood_heavy_000',.8); smp(S('a04:7'),TH,.95,0,0,2.0,.7); smp(S('a05:12'),RAIN,.5,0,0,2.4,.7); fx(S('a06:6'),'tink',.5); smp(E('a06',.35),BIG,.7)
# b: the cookie
smp(S('b01'),'bird-1',.2,0,0,2,.6); smp(S('b02:1'),'eat-4',.8,0,0,.7,.15); smp(E('b03',.02),'crickets-1',.3,0,0,.45,.12); fx(S('b06',.05),'pop',.5); smp(S('b06:2'),RAIN,.35,0,0,1.1,.3); smp(S('b07',-.05),TH,.6,0,0,1.5,.3); smp(S('b08'),BIG,1.0); smp(S('b08',.02),TH,.8,0,0,2.0,.8)
smp(S('b09:5'),THUD,.8); smp(S('b11'),'breath-3',.4); fx(S('b11:7',-.1),'vacuum',.3,.7); smp(S('b13:3'),'clock_tick-3',.25,0,0,1.2,.3)
# c: testing it
smp(S('c02:1'),'bird-1',.35,0,0,.9,.3); smp(S('c02:3'),'crickets-1',.3,0,0,1.3,.3); smp(S('c03:5'),'wind-4',.3,0,1,2.6,.7); fx(S('c03:15'),'horn',.25); fx(S('c04:2'),'gasp',.5); smp(S('c04:3'),'ice-2',.8,0,0,1.6,.5); smp(S('c04:3',.1),'impactMetal_light_000',.6); smp(S('c04:3',.4),'impactMetal_light_003',.5)
smp(S('c06',.3),'heartbeat-1',.3,0,0,2,.5); fx(S('c06:7'),'shimmer',.45); smp(S('c08',-.1),'laugh-2',.18,0,0,1.4,.4)
# d: snow day
smp(S('d01'),'clock_tick-3',.35,0,0,2.6,.4); smp(S('d01:5'),BOOM,.4); smp(S('d02'),'paper-1',.5,0,0,.6,.2); smp(S('d03',.1),'ice-2',.8,0,0,1.0,.3); smp(S('d03:2'),'wind-4',.5,0,1,2.6,.8); smp(S('d03:5'),'impactPlank_medium_004',.7); smp(S('d04:4'),'bicycle_bell-1',.25); smp(S('d04:12'),'paper-2',.4,0,0,.6,.2); smp(S('d05'),'crowd-1',.22,0,0,2.2,.6)
smp(E('d07',.02),'crickets-1',.3,0,0,.5,.12); smp(S('d08'),BOOM,.6); smp(S('d08:6'),'laugh-2',.4,0,0,1.8,.5); smp(S('d09:4'),'frying_sizzle-2',.4,0,0,2.4,.8); smp(S('d09:10'),'props-splash',.4); smp(S('d09:16'),'props-drip',.45); smp(S('d10:2'),'props-splash',.8)
# e: the weatherman and the crowd
smp(S('e01:4'),'081-camera-shutter',.4); smp(S('e02:8'),BOOM,.5); smp(S('e03:8'),'click-mouse-medium',.4); smp(S('e04',-.1),'mechanical-switch-heavy',.5); smp(S('e06'),'applause-1',.35,0,0,2.4,.8); smp(S('e07:6'),'crowd-1',.3,0,0,2.2,.6); knock(S('e08',-.35),.6); fx(S('e09',-.05),'pop',.4)
smp(S('e10'),'wind-4',.3,0,1,1.2,.4); smp(S('e10:8'),RAIN,.35,0,0,1.6,.4); smp(S('e13:4'),'dog-1',.4,0,0,.8,.2); smp(S('e14'),RAIN,.45,0,0,3.0,.8); smp(S('e14:5'),'crowd-1',.25,0,2,1.6,.6)
# f: the mayor
smp(S('f01',.2),'car_start-1',.25,0,0,1.2,.4); smp(S('f01:5'),'impactMetal_light_000',.4); smp(S('f01:6'),WH,.4); fx(S('f01:13'),'squeak',.3); smp(S('f02:3'),'paper-4',.45,0,0,.6,.2); smp(S('f03:8'),'crowd-1',.28,0,0,1.6,.4); fx(S('f03:10',.25),'squeak',.4); smp(S('f03:20',-.35),'crickets-1',.22,0,0,.7,.2); fx(S('f04'),'paper',.4)
for q in('f04:2','f04:5','f04:7'): fx(S(q,.2),'stamp',.55)
smp(S('f05:1'),BOOM,.7); smp(S('f06:1'),TH,.35,0,0,1.2,.4); fx(S('f07:5'),'bell',.3,392); smp(S('f08'),THUD,1.0); smp(S('f08:10'),'impactMetal_light_003',.4); smp(S('f10',.2),'crickets-1',.14,0,0,1.8,.6)
# g: the smile and the ocean
fx(S('g01:2'),'cloth',.35,.5); fx(S('g01:6'),'pop',.35); fx(S('g01:8'),'pop',.35); fx(S('g01:10'),'pop',.35); smp(S('g01:13'),'crowd-1',.15,0,0,1.6,.5); smp(S('g02:4'),'creak2',.35,0,0,.9,.3); fx(S('g02:7'),'tink',.5); fx(S('g03:1'),'shimmer',.35); smp(S('g03:12',.3),'ice-2',.4,0,0,.9,.3)
smp(S('g04:6'),'160-water-pour',.35,0,0,1.4,.5); fx(S('g05:1',.5),'drip',.7); smp(S('g05:4'),'props-splash',.35); smp(S('g05:8'),'160-water-pour',.45,0,0,2.4,.7); smp(S('g05:16'),BOOM,.5); smp(S('g06:4'),'162-water-pour',.2,0,0,.7,.2); smp(S('g07:2'),'162-water-pour',.4,0,0,1.4,.4)
# h: the parade breaks
smp(S('h01'),'crowd-1',.25,0,0,4.6,1.0); smp(S('h01:3'),BOOM,.45); smp(S('h01:3',.35),BOOM,.4); smp(S('h02:7',.3),'applause-1',.4,0,0,1.2,.5); smp(S('h03:6',.2),'heartbeat-1',.35,0,0,2.6,.6); fx(S('h04:6'),'cloth',.4,.4); fx(S('h08:1'),'drip',.7); fx(S('h08:4',.35),'tock',.6)
smp(S('h10'),'heartbeat-2',.4,0,0,.9,.2); smp(S('h10:3'),BIG,1.1); smp(S('h10:3',.02),'031-glass-break',.6); smp(S('h10:3',.1),TH,.9,0,0,2.4,1.0); rain(S('h11'),.42,7.2); smp(S('h11:1'),'wind-4',.45,0,1,3.4,1.0); smp(S('h11:3'),'ice-2',.55,0,0,1.4,.5); smp(S('h11:11'),'impactWood_heavy_000',.9); smp(S('h11:14'),WH,.6)
# i: three days of rain
rain(S('i01',-.1),.5,8.5); smp(S('i01',1.5),TH,.45,0,0,1.8,.8)
for q in('i02','i02:2','i02:4'): smp(S(q),BOOM,.4)
smp(S('i02:7'),'mechanical-switch-heavy',.6); smp(S('i02:7',.42),'mechanical-switch-heavy',.6); smp(S('i02:11'),'foley-fabric-touch',.6); smp(S('i03'),'crowd-1',.32,0,1,2.2,.6); rain(S('i03',-.1),.25,7.4); fx(S('i04',.1),'squeak',.3); smp(S('i06:13'),TH,.6,0,0,1.8,.7); rain(S('i06:6'),.3,3.2); smp(S('i07:4',-.9),'props-splash',.5); smp(S('i08'),RAIN,.16,0,0,4.2,1.2)
# j: grandma
rain(S('j01',-.4),.2,5.0); knock(S('j01',.3)); smp(S('j01:3',-.12),'doorOpen_2',.8); fx(S('j01:5',.05),'drip',.5); smp(S('j02:7'),'props-splash',.6); rain(S('j02'),.3,3.4); smp(S('j04:6',.35),'foley-fabric-touch',.5); fx(S('j06:4',.7),'switch',.5); smp(S('j06:17',-.1),RAIN,.25,0,0,1.6,.6); fx(S('j07:15',-.2),'cloth',.35,.4); smp(S('j07:15'),RAIN,.25,0,0,1.8,.6)
rain(S('j08'),.36,5.6,1.4); fx(S('j09:2',.4),'drip',.45); smp(S('j12:5'),'bird-1',.4,.3,0,2.4,.8)
# k: the parade in the rain
smp(S('k01:3',-.3),'162-water-pour',.35,0,0,1.0,.4); fx(S('k01:4'),'vacuum',.25,.8); smp(S('k01:11'),WH,.5); smp(S('k01:11',.5),'impactWood_heavy_000',.9); smp(S('k05'),'162-water-pour',.3,0,0,1.4,.4); smp(S('k05:3',-.3),'clock_tick-3',.35,0,0,1.2,.3); smp(S('k06'),'applause-1',.35,0,0,3.0,1.0); rain(S('k06'),.25,5.0); smp(S('k06:7'),'crowd-1',.25,0,0,2.6,.8); smp(S('k06:5',.3),'props-splash',.45); fx(S('k07:10'),'pop',.5)
smp(S('k08:4'),RAIN,.25,0,0,4.0,1.2); knock(S('k08:15',.0),1.0)
# l: half a cookie
smp(S('l01'),'bird-1',.25,.2,0,2.2,.7); smp(S('l01:6'),'impactMetal_light_003',.4); smp(E('l02',.02),'crickets-1',.28,0,0,.4,.1); smp(S('l04:4',-.05),BIG,1.0); smp(S('l04:4'),TH,1.0,0,0,2.2,.9); smp(S('l07',.1),TH,.3,0,0,1.6,.6); smp(S('l07:9'),'creak2',.3,0,0,1.0,.3); fx(S('l08:3'),'roar',.5); smp(S('l08:3',.1),TH,.6,0,0,1.4,.5)
smp(S('l09'),'footstep_wood_000',.5); smp(S('l09',.3),'footstep_wood_001',.5); smp(S('l09',.6),'footstep_wood_002',.5); smp(E('l09',.75),BIG,1.1); smp(E('l09',.78),TH,.8,0,0,1.6,.8); smp(E('l09',.9),WH,.6)
C=sorted([c for c in C if c['g']>.3 or c['fx']=='smp' and c['args'][0] in(RAIN,'crickets-1','bird-1')],key=lambda c:c['t']) # faint decorative sounds are dropped to keep it calm
A=[[0,0,.5],[1,2,.35],[1.5,1,.3],[2.5,3,.4],[3,2,.3]]; SOFT=[[0,0,.4],[1,1,.25],[2,2,.3],[3,3,.25]]; BS=[[0,0,.35],[2,0,.25]]; SN=[[1,'s'],[3,'s']]; FULL=[[0,'k'],[1,'s'],[2,'k'],[3,'s']]; SLOW=[[0,0,.35],[2,2,.25]]
G,Am,F,Em,C_=[55,59,62,67],[57,60,64,69],[53,57,60,65],[55,59,64,67],[55,60,64,67]; DARK=[[57,60,64,69],[53,57,60,65],[53,57,62,65],[56,59,64,68]]; WARM=[F,G,Am,G]
m=[]
def mu(a,b,bpm,ch,**k): m.append(dict(start=round(a,2),end=round(b,2),bpm=bpm,chords=ch,**k))
J=dict(arp=A,bass=BS,drums=SN); JF=dict(arp=A,bass=BS,drums=FULL)
mu(0,S('a04:7')-.1,116,[C_,F,Am,G],**J); mu(S('a05'),E('a06',.2),92,DARK,pad=.35,arp=SLOW,bass=BS)
mu(S('b01'),S('b04')-.1,96,[F,C_,G,C_],arp=SOFT,bass=BS); mu(S('b06',-.4),S('b08')-.05,128,DARK,arp=A,bass=BS); mu(S('b08:1'),E('b09',.05),124,[C_,G,Am,F],**JF); mu(S('b10',-.1),E('b13',.4),74,[F,C_,Am,G],pad=.5,lead='piano',arp=SOFT)
mu(S('c01'),S('c04:3')-.15,122,[C_,Am,F,G],**JF); mu(S('c05'),S('c06')-.1,122,[C_,G,Am,F],**J); mu(S('c06'),E('c08',.4),88,[F,Am,G,C_],pad=.4,arp=SOFT,bass=BS)
mu(S('d01'),S('d02')-.1,84,DARK,pad=.4,arp=SLOW); mu(S('d03:2'),S('d07')-.1,124,[C_,Am,F,G],**JF); mu(S('d08',.1),S('d10')-.1,132,DARK,arp=A,bass=BS); mu(S('d10:2',-.1),E('d10',.7),110,[C_,F,G,C_],**J)
mu(S('e01'),S('e03')-.1,92,DARK,pad=.35,arp=SLOW,bass=BS); mu(S('e03'),S('e05')-.1,126,[Am,F,C_,G],**J); mu(S('e06'),S('e11')-.15,128,[C_,G,Am,F],**JF); mu(S('e11'),S('e13')-.1,66,[Am,F,Am,Em],pad=.5,lead='piano'); mu(S('e14'),E('e14',.6),120,[C_,F,G,C_],**J)
mu(S('f01'),S('f05')-.15,112,[C_,G,F,G],**JF); mu(S('f05:1',.3),S('f07')-.1,96,DARK,pad=.45,arp=SLOW); mu(S('f07'),S('f09')-.1,84,DARK,arp=SOFT,bass=BS); mu(S('f09'),E('f10',1.0),66,[F,Am,F,Em],pad=.55,lead='piano',arp=SLOW)
mu(S('g01'),S('g04')-.1,104,[C_,Am,F,G],arp=A,bass=BS); mu(S('g04'),S('g06')-.15,70,DARK,pad=.6,arp=SLOW,bass=BS); mu(S('g07'),E('g08',.6),76,[Am,F,Am,Em],pad=.45,arp=SOFT)
mu(S('h01'),S('h03:6')-.1,126,[C_,F,G,C_],**JF); mu(S('h04'),S('h08')-.1,60,[Am,F,C_,Em],pad=.55,lead='piano',arp=SLOW); mu(S('h11'),E('h12',.4),138,DARK,**JF)
mu(S('i02'),E('i08',.6),72,[Am,F,Am,Em],pad=.5,arp=SLOW,bass=BS); mu(S('j01:3'),S('j06')-.1,66,[F,Am,G,C_],pad=.55,lead='piano',arp=SLOW); mu(S('j06'),S('j08')-.1,70,[F,C_,Am,G],pad=.65,lead='piano',arp=SOFT); mu(S('j08'),S('j09:2')-.1,70,[Am,F,C_,G],pad=.75,lead='piano',arp=SOFT,bass=BS)
mu(S('j10'),S('j12:5')-.1,72,[F,C_,G,C_],pad=.5,lead='piano',arp=SOFT); mu(S('j12:5'),E('j12',1.1),76,[F,G,C_,C_],pad=.75,lead='piano',arp=SOFT,bass=BS)
mu(S('k01'),S('k01:11')-.1,112,[C_,F,G,C_],**J); mu(S('k02'),S('k05')-.1,68,[F,Am,G,C_],pad=.5,lead='piano',arp=SLOW); mu(S('k06'),E('k07',.1),126,[C_,G,Am,F],**JF); mu(S('k08'),E('k09',.8),78,[F,C_,Am,G],pad=.55,lead='piano',arp=SOFT,bass=BS)
mu(S('l01'),E('l02',.0),100,[C_,F,G,C_],arp=SOFT,bass=BS); mu(S('l04:4',.3),S('l07:3')-.05,120,DARK,arp=A,bass=BS); mu(S('l07:3',.1),S('l08:3')-.1,80,DARK,pad=.45,arp=SLOW); mu(S('l08:3'),D,138,DARK,**JF)
json.dump(dict(duration=D,voice='vo.wav',room=.0009,sfx_level=.3,music_level=.2,music_fade_in=.3,music_fade_out=.8,sfx=C,music=m),open('cues.json','w'),indent=1); print(len(C),'sounds',len(m),'music parts', round(len(C)/D*60,1),'a minute')
bad=[(x['start'],x['end']) for x in m if x['end']<=x['start']]; assert not bad,bad
