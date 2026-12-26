# every shot: builds its little world, then anim(t) poses it for the absolute video time t (seconds)
from lib import *
from rings import RINGS
T={l['id']:l for l in json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../timing.json'))['lines']}
st=lambda i:T[i]['start']; cp=lambda i,k:T[i]['caps'][k][0]
def A():   # things fly out of the printer
    stage(); P=Printer(); ps=[paper(n,P.b,(0,0,0),w=2.2,bend=.05) for n in ('cat','pizza','home')]
    def f(t):
        P.look(0,.2,t=t); b=0
        for i,p in enumerate(ps):
            a=.02+i*.5; x=cl((t-a)/.85); y=ez(t,a,a+.3); g=max(0,(t-a-.24))
            p.location=(0+(-1,1,-.2)[i]*g*2.2,-1.0-1.7*y-g*4.6,.5+g*3.6-g*g*1.6); p.rotation_euler=(.05+g*1.2,g*(.7,-.7,.2)[i],g*(-.5,.5,.1)[i]); p.hide_render=t<a or x>=1.2
            b+=math.sin(cl((t-a)/.3)*pi)*.07
        P.squash(b); cam((3.2-t*1.6,-10.2+t*.8,4.6-t*.6),(0,-.6,1.2-t*.05),46,2-t*2)
    return f
def B():   # except money
    stage('#ff5a4d'); P=Printer(); p=paper('doc',P.b,(0,0,0)); p.hide_render=True; t0=st('p02')
    def f(t):
        u=t-t0; k=u>.32; P.say('no' if k else 'eyes'); P.look(0,0,.9,mad=out(t,t0-.05,.2))
        s=math.sin(u*60)*.05*math.exp(-max(0,u-.32)*5) if k else 0; P.b.location.x=s; P.squash(.1*math.sin(cl((u-.32)/.25)*pi) if k else 0)
        z=out(t,t0-.08,.5); cam((1.6-1.2*z-u*.5,-9.5+4.0*z+u*.75,2.6-.8*z),(s,-1.5,1.35-.1*z),44,-4+4*z+u*2)
    return f
def C():   # Finn tries it, the lid throws the note back
    stage(); P=Printer((.75,0,0)); F=Finn((-2.55,.1,0),.75,1.0); n=note(None,w=1.9); t0=st('p03')
    def f(t):
        u=t-t0; put=ez(u,-.15,.5); fling=u-1.38
        lid=1.25-1.25*ez(u,.62,.92); 
        if fling>0: lid=1.35*out(fling,0,.16)
        P.lid.rotation_euler=(-lid,0,0); no=u>1.1; P.say('no' if no else 'eyes'); P.look(0,1,t=t); P.squash(.09*math.sin(cl((u-.88)/.2)*pi)+.13*math.sin(cl((fling+.12)/.25)*pi))
        start=V((-1.2,-.9,3.2)); end=V((.35,-.1,2.02)); q=mix(start,end,put)
        if fling<=0: n.location=q; n.rotation_euler=(.5*(1-put),.2*(1-put),.1)
        else: g=min(fling,.62); n.location=(.35-g*1.2,-.1-g*2.2,2.1+g*9-g*g*7.5); n.rotation_euler=(g*9,g*3,.1+g*4)
        n.hide_render=lid<.12 and fling<=0
        def loc_(q): d=V(q)-V((-2.55,.1,0)); return V((d.x*math.cos(.75)+d.y*math.sin(.75),-d.x*math.sin(.75)+d.y*math.cos(.75),d.z))
        r=ez(u,.45,.65); f_=out(fling,0,.2) if fling>0 else 0; hd=mix(loc_(q+V((-.75,-.1,.05))),(1.05,-.7,2.2),r); F.arm(1,mix(hd,(1.45,-.2,3.7),f_),.25); F.arm(-1,mix((-.95,-.5,1.5),(-1.45,-.2,3.7),f_))
        if fling>0: F.face('oh',.2,1,1.1,1.6); F.head(-.3*f_,0,.1)
        else: F.face('smile',.6,-.8,1,.3,t); F.head(.16,0,.15+.05*math.sin(u*5))
        F.r.location.z=.35*math.sin(cl(fling/.35)*pi)
        cam((2.4-u*.9,-13.4+u*.6,6.2-u*.7),(-.2,.2,2.35+.3*out(fling,0,.3)),48,-3+u*2)
    return f
def D():   # how does it know?
    stage('#38b6ff'); P=Printer((1.85,.9,0),-.3); F=Finn((-1.15,0,0),.25); n=note(F.h,(0,-.25,2.0),(0,0,0),1.7,bend=-.12); t0=st('p04')
    def f(t):
        u=t-t0; F.face('oh' if u<.45 else 'worry',.9,.1,1,.8,t); F.head(0,.12*math.sin(u*4),.42); n.location.z=1.95+.08*abs(math.sin(u*7)); n.rotation_euler=(.05,.08*math.sin(u*7),.1)
        F.arm(1,(1.12,-.35,4.0+.08*math.sin(u*22)),.45); F.arm(-1,(-.75,-.55,1.4),.5); P.look(-1,.55,t=t+.5); P.b.location.z=.05*abs(math.sin(u*6))
        cam((-.2+u*.6,-12.2+u*1.0,3.6),(.36,0,2.6),46,2-u*2)
    return f
def E():   # fly down onto the note, rings light up
    stage('#1f9d8b',key=700); n=note(None,(0,0,.05),w=9); rs=[]
    from rings import CLUSTERS
    g=mat('#ff9d00',.35,.35); w=9; h=w*.43
    for ci,(ox,oy,a,s) in enumerate(CLUSTERS):
        for i,(x,y) in enumerate(RINGS):
            c,q=math.cos(a),math.sin(a); X=(ox+(x*c-y*q)*s-.5)*w; Y=(.5-oy)*h-(x*q+y*c)*s*w; o=torus(.085,.024,g,None,(X,Y,.06)); rs.append((o,ci,i))
    t0=st('p06')
    def f(t):
        u=t-st('p05')+.18
        for o,ci,i in rs: s=pop(t,t0+.12+ci*.16+i*.05,.3); o.scale=(max(s,.001),)*3; o.location.z=.07+.035*(1+math.sin(t*5+i)); o.hide_render=s<=0
        a=ez(u,0,1.5); b=ez(t,t0-.1,t0+1.9); c=mix((.8,-7.5,7.6),(-2.55,-3.0,2.2),a); to=mix((0,0,0),(-2.6,.05,0),a); c=mix(c,(-1.2,-3.0,2.9),b); to=mix(to,(-2.2,-.05,0),b)
        cam(c,to,46,12*(1-a)-10*b)
    return f
def Fs():  # five rings, one shape, "this is money"
    stage('#4b3bd6',wl=.55,key=700); P=Printer((0,2.6,0)); g=mat('#ffae00',.3,.5); t0=st('p07'); sz=17
    rs=[torus(.24,.07,g) for _ in RINGS]; ln=[rod(.028,mat('#fff3c4',.4,2.2)) for _ in range(5)]; sg=text('MONEY!',.98,mat('#35e07c',.4,.7),ex=.08); fr=[]
    def f(t):
        u=t-t0; pts=[]; sp=.32*math.sin(u*1.5)
        for i,(x,y) in enumerate(RINGS):
            a=.02+i*.16; s=pop(u,a,.35); X,Z=x*sz,-y*sz; c,q=math.cos(sp),math.sin(sp); p=V((X*c,-1.2+X*q,3.75+Z+.05*math.sin(t*4+i)))
            k=ez(t,cp('p07',3)+.1,cp('p07',3)+.45); p=p.lerp(V((0,.98,1.3)),k); rs[i].location=p; rs[i].scale=(max(.001,s*(1-.93*k)),)*3; rs[i].rotation_euler=(pi/2,0,sp); pts.append(p)
        for i,o in enumerate(ln):
            z=ez(t,cp('p07',1)+i*.13,cp('p07',1)+.25+i*.13); o.hide_render=z<=0 or k>.02; a,b=pts[i],pts[(i+1)%5]; d_=(b-a).normalized()*.29; a=a+d_; b=b-d_; span(o,a,a.lerp(b,max(z,.01)))
        m=pop(t,cp('p07',3)+.42,.35); sg.scale=(max(m,.001),)*3; sg.location=(0,-.2,4.1); sg.rotation_euler=(pi/2,0,.12*math.sin(t*3))
        P.look(sp*1.6,1,t=t+.3,big=1+.18*ez(t,cp('p07',3)+.3,cp('p07',3)+.5)); P.squash(.08*math.sin(cl((t-cp('p07',3)-.38)/.3)*pi))
        cam((-1.6+u*.85,-10+u*.5,3.0+.2*u),(0,.4,2.75),44,-3+u*1.8)
    return f
def G():   # laptop refuses
    stage('#ff8fb1'); r=emp(); box((5,3.4,.2),mat('#cfd4de',.3,metal=.6),r,(0,0,.12),r=.1); 
    for j in range(4):
        for i in range(11): box((.34,.34,.06),mat(DK,.5),r,(-2.0+i*.4,.9-j*.42,.24),r=.05,seg=2)
    box((1.5,.9,.02),mat('#aeb5c4',.4),r,(0,-1.1,.225),r=.01)
    h=emp(r,(0,1.62,.24)); box((5,.16,3.3),mat('#23242e',.3),h,(0,0,1.65),r=.08); sheet(4.6,2.875,mat('#ffffff',.5,1.0,img='app'),h,(0,-.09,1.66),(pi/2,0,0)); pu=sheet(3.7,1.727,mat('#ffffff',.5,.9,img='popup'),h,(0,-.5,1.6),(pi/2,0,0)); t0=st('p08')
    def f(t):
        u=t-t0; s=pop(t,cp('p08',2)-.02,.35); pu.scale=(max(.001,s),)*3; pu.hide_render=s<=0; pu.rotation_euler=(pi/2,.05*math.sin(max(0,t-cp('p08',2))*26)*math.exp(-max(0,t-cp('p08',2))*4),0)
        o=ez(u,-.1,.4); h.rotation_euler=(1.45*(1-o)-.2*o,0,0); r.rotation_euler=(0,0,.35-u*.2); r.location.z=.1*math.sin(cl((t-cp('p08',2))/.2)*pi)
        zz=ez(t,cp('p08',2)+.25,cp('p08',2)+1.5); cam((1.4-u*.5,-12.2+u*.8+2.6*zz,5.2-u*.5-.9*zz),(0,.4,1.8+.3*zz),46,3-u*2)
    return f
def bb():  # the black box
    r=emp(); r2=emp(r); box((2.6,2.6,2.2),mat('#15151d',.18,coat=1),r2,(0,0,1.15),r=.16,seg=6); q=text('?',1.6,mat('#a96bff',.4,1.1),r2,(0,-1.33,1.15),ex=.04)
    l=emp(r2,(0,1.3,2.28)); box((2.72,2.72,.26),mat('#262633',.2,coat=1),l,(0,-1.3,.1),r=.1); return r,r2,q,l
def H():   # second secret system
    stage('#6a4cf0',wl=.5,key=650); r,r2,q,l=bb(); P=Printer((-2.55,1.9,0),.45); P.r.scale=(.6,)*3; L=emp(None,(2.4,1.9,0),(0,0,-.45)); box((2.3,1.5,.12),mat('#cfd4de',.3,metal=.6),L,(0,0,.08),r=.05); s=box((2.3,.1,1.5),mat('#23242e',.3),L,(0,.75,.85),(-.15,0,0),r=.05); box((2.1,.02,1.3),mat('#7fb8ff',.5,1.2),L,(0,.69,.85),(-.15,0,0),r=0)
    for q in (-1,1): tube([(q*2.35,.95,.1),(q*2.1,.2,.09),(q*2.0,-.9,.09),(q*1.55,-1.0,.3),(q*1.2,-.6,.6)],.09,mat('#ffc42e',.4),r)
    t0=st('p09')
    def f(t):
        u=t-t0; d=u-.1; z=5*(1-cl(d/.3)**2); r.location.z=z; q_=.2*math.sin(cl((d-.3)/.3)*pi); r.scale=(1+q_*.5,1+q_*.5,1-q_); r2.rotation_euler=(0,0,.12*math.sin(u*2)); P.look(1,.2 if z<.1 else 1,t=t,big=1+q_)
        cam((-2.2+u*1.3,-11.4+u*.6,5.0-u*.3),(0,.5,1.85),48,-3+u*2)
    return f
def I():   # they install it, nobody knows what's inside
    stage('#6a4cf0',wl=.5,key=650); r,r2,q,l=bb(); F=Finn((-2.5,.7,0),.75,.98); G_=text('?',1.25,mat('#ffc42e',.4,.6),r,(0,0,2),ex=.12); hb=[]; t0=st('p10'); t2=cp('p10',2); S_=emp(None,(2.5,.8,0),(0,0,-.65))
    # a generic engineer
    [(cone(.2,.2,1.0,mat('#39405a',.8),S_,(x,0,.55)),ball(.27,mat('#23242e',.4),S_,(x,-.12,.16),(1,1.45,.65))) for x in (-.26,.26)]; sk=mat('#c98c62',.5); su=mat('#e9edf5',.7); cone(.62,.5,1.9,su,S_,(0,0,1.7)); ball(.5,su,S_,(0,0,2.62),(1.05,.85,.5)); H_=emp(S_,(0,0,2.8)); ball(.72,sk,H_,(0,0,.7),(1,.93,1.05)); ball(.75,mat('#2b2333',.6),H_,(0,.14,.9),(1.02,.92,.9))
    for a in (-.26,.26): ball(.15,mat('#ffffff',.3),H_,(a,-.6,.8),(1,.5,1.2)); ball(.075,mat('#1b1b22',.2),H_,(a,-.68,.8)); torus(.22,.025,mat('#23242e',.4),H_,(a,-.7,.8),(pi/2,0,0)); tube([(a-.14,-.68,1.14),(a,-.72,1.2),(a+.14,-.68,1.14)],.035,mat('#2b2333',.6),H_)
    ball(.1,mat('#2b2333',.5),H_,(0,-.68,.36),(1,.4,.7)); ar=[]
    for a in (-1,1): ar.append((a,rod(.15,su,S_),rod(.15,su,S_),ball(.16,su,S_),ball(.17,sk,S_)))
    def f(t):
        u=t-t0; o=out(t,t2-.1,.35); l.rotation_euler=(-1.75*o,0,0); G_.scale=(max(.001,pop(t,t2+.05,.4)),)*3; G_.hide_render=t<t2; G_.location=(0,0,1.9+1.75*out(t,t2+.05,.5)+.08*math.sin(t*5)); G_.rotation_euler=(pi/2,0,t*2.2)
        F.face('worry' if t>t2 else 'oh',.9,.7 if t>t2 else -.3,1,.9,t); F.head(-.12*o+.12,.06*math.sin(t*4),.25); sh=ez(t,cp('p10',3)-.1,cp('p10',3)+.25)
        F.arm(1,mix((1.0,-1.0,2.35),(1.35,-.5,2.55),sh)); F.arm(-1,mix((-.8,-.6,1.7),(-1.25,-.5,2.5),sh)); F.t.location.z=1.35+.06*sh
        H_.rotation_euler=(.1-.2*o,.1*math.sin(t*3)+.18*sh,-.3+.25*math.sin(t*9)*sh)
        for a,x,y,j,h in ar:
            hd=mix((a*.8,-.6,1.5),(a*1.25,-.55,2.35),sh); A_=V((a*.5,0,2.5)); m=(A_+hd)/2+V((a*.3,.05,-.25)); span(x,A_,m); span(y,m,hd); j.location=m; h.location=hd
        cam((1.6-u*.8,-14.4+u*.5,5.0),(-.12,.4,2.6),48,2-u*.9)
    return f
def J():   # creepy turn
    a,b=stage('#5a2bb0',wl=.22,key=330,rim=900,rc='#c58bff'); P=Printer(); t0=st('p11')
    def f(t):
        u=t-t0; P.look(-1+2*ez(u,.35,.6),0,.55+.45*ez(u,.75,.85),mad=.55); P.b.rotation_euler=(0,0,.35-.35*ez(u,.3,1.0)); cam((.5-u*.4,-9.4+u*2.3,2.0),(0,-1,1.5),42,-5+u*4)
    return f
def K():   # the printer signs the page
    stage('#7a3ff2',wl=.45,key=600); P=Printer((0,1.6,0)); p=paper('doc',None,w=2.5); t0=st('p12'); t1=cp('p12',2); ye=mat('#ffd400',.4,.8)
    pts=[]; 
    for i in range(90): x=i/89; pts.append(V((-.75+1.5*x+.12*math.sin(x*34),-3.55+.20*math.sin(x*27)*(1-.5*x),.0)))
    seg=[]
    for i in range(89): o=rod(.03,ye); seg.append(o)
    arm=(rod(.13,mat(TE,.35)),rod(.11,mat(WH,.35)),ball(.2,mat(DK,.3)),ball(.2,mat(DK,.3))); pen=emp(); cone(.1,.1,.95,mat(RD,.3,coat=1),pen,(0,0,.72)); cone(.0,.1,.25,ye,pen,(0,0,.13)); pen.rotation_euler=(-.35,.45,0)
    def f(t):
        u=t-t0; y=ez(u,.0,.6); p.location=(0,-.5-1.9*y,.36-.1*y); p.rotation_euler=(.04,0,0); z=lambda q:.33+(q.y+2.4)*.04
        x=cl((t-t1-.12)/1.1); k=int(x*89)
        for i,o in enumerate(seg):
            a,b=pts[i].copy(),pts[i+1].copy(); a.z=b.z=.33; a.z+= (a.y+2.4)*.04; b.z+=(b.y+2.4)*.04; o.hide_render=i>=k; span(o,a,b)
        tip=pts[min(k,89)].copy(); tip.z=.36; s=out(t,t1-.45,.45); tip=mix((2.4,-.4,2.2),tip,s); 
        if x>=1: tip+=V((0,0,1.0))*out(t,t1+1.25,.3)
        pen.location=tip; B_=V((2.05,.9,1.4)); h=tip+V((.42,.32,.95)); e=(B_+h)/2+V((.75,0,.95)); span(arm[0],B_,e); span(arm[1],e,h); arm[2].location=e; arm[3].location=h
        for o in arm+tuple(pen.children): o.hide_render=t<t1-.45
        P.look(.5*math.sin(u*3),-1,t=t+.2,mad=.4); P.squash(.05*math.sin(cl(u/.3)*pi)); c=ez(u,.9,2.2); cam(mix((-3.2,-9.6,5.6),(-1.2,-9.0,6.2),c),mix((.25,0,1.2),(.3,-1.7,.75),c),46,-4+u*2.6)
    return f
def L():   # the yellow dots under blue light
    a,b=stage('#0d1440',wl=.22,key=110,rim=60,kc='#7f9bff',rc='#7f9bff'); sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.25,.4,1,1); p=paper('doc',None,(0,0,.02),w=9); t0=st('p13'); import random; R=random.Random(12)
    dm=mat('#ffe600',.4,3.2); ds=[]; 
    # 15 x 8 grid, some spots empty = the code
    for i in range(15):
        for j in range(8):
            if R.random()<.52 or i in(0,14) and j%2==0: ds.append((cone(.05,.05,.03,dm,None,(-1.9+i*.27,-2.75+j*.27+.0,.05)),i,j))
    lens=emp(); torus(1.35,.13,mat('#c9ccd8',.2,metal=.9),lens); ha=rod(.15,mat(DK,.3),lens); span(ha,(1.0,-1.0,0),(2.6,-2.7,.25)); 
    l=bpy.data.lights.new('s','SPOT'); l.energy=900; l.color=(.12,.3,1); l.spot_size=.8; l.spot_blend=.5; sp=ob('s',l); l2=bpy.data.lights.new('f','AREA'); l2.energy=60; l2.size=6; l2.color=(.4,.5,1); ob('f',l2,None,None,(0,-4,7))
    def tag(a,b,w,loc,cc):
        e=emp(None,loc); plate(w,1.05,.12,mat('#ffffff',.4,.55),e,r=.2); text(a,.27,mat('#6b7090',.6),e,(0,-.075,.27),ex=.005); text(b,.42,mat(cc,.5),e,(0,-.075,-.17),ex=.005); return e
    T1=tag('PRINTER No.','48-1207-93',3.0,(-.35,-.6,1.75),'#7a3ff2'); T2=tag('PRINTED','3:14 PM',2.4,(.3,-.75,2.95),'#e8372c')
    def f(t):
        u=t-t0; s=ez(u,-.2,.9); L_=mix((1.9,-3.6,1.0),(0,-1.85,1.0),s)+V((.12*math.sin(t*2),.08*math.cos(t*2.3),0)); m=ez(u,1.5,2.2); L_=mix(L_,(1.2,-3.4,1.0),m); lens.location=L_; lens.rotation_euler=(.12,.05,0); sp.location=L_+V((0,-.4,5)); sp.rotation_euler=(-.08*1,0,0)
        for o,i,j in ds:
            q=V((o.location.x,o.location.y,0)); d=(q-V((L_.x,L_.y,0))).length; near=max(cl((1.7-d)/.5),ez(u,.95+i*.03,1.25+i*.03)); o.scale=(max(.001,near*(1+.18*math.sin(t*7+i+j))),)*2+(1,)
        for g,k in ((T1,cp('p13',3)-.12),(T2,cp('p13',4)-.02)): x=pop(t,k,.36); g.scale=(max(.001,x),)*3; show(g,x>0); g.rotation_euler=(-.35,.03*math.sin(t*3),.05*math.sin(t*2))
        a=ez(u,1.4,2.6); c=mix((1.0-u*.5,-7.2+u*.8,4.6-u*.6),(.5-.12*u,-10.4+u*.5,5.0),a); cam(c,mix((0,-1.85,0),(0,-1.2,1.0),a),44,6-u*2.4)
    return f
def N():   # it remembers you
    stage('#ffb01f'); P=Printer((-.75,1.2,0),0); F=Finn((.4,-1.6,0),.9,.78); n=note(None,w=1.1); t0=st('p14'); t1=st('p15')
    def f(t):
        u=t-t0; w=cl(u/2.5); x=.95+1.25*w; F.r.location=(x,-1.7,.10*abs(math.sin(u*6.5))); F.r.rotation_euler=(0,.05*math.sin(u*6.5),.9 if t<t1+.25 else .9-1.2*ez(t,t1+.25,t1+.5)); late=t>t1+.4
        F.face('oh' if late else 'worry',-1 if late else -.6,.2,1.1 if late else .9,1.4 if late else .6,t); F.head(.0,.0,-.35 if not late else -.55)
        F.arm(1,(.75,-.75,2.0)); F.arm(-1,(-.55,-.85,2.05)); n.location=(x+.0,-2.45,1.75+F.r.location.z); n.rotation_euler=(pi/2-.2,0,.2)
        P.look(.2+.8*w,-.1,1 if not .0<t-t1-.55<.1 else .1,mad=.5*ez(t,t1,t1+.3)); P.b.rotation_euler=(0,0,.38*w); q=out(t,t1+.35,.5)
        cam(mix((-2.2+u*.3,-12.8,4.4),(-.3,-11.8,3.9),ez(t,t1,t1+1.2)),mix((.2,0,2.0),(.72,0,1.95),ez(t,t1,t1+1.2)),46,-2+u*.8)
    return f
b=lambda i:st(i)-.07
CUT=[('A',0,A),('B',b('p02'),B),('C',b('p03'),C),('D',b('p04'),D),('E',b('p05'),E),('F',b('p07'),Fs),('G',b('p08'),G),('H',b('p09'),H),('I',b('p10'),I),('J',b('p11'),J),('K',b('p12'),K),('L',b('p13'),L),('N',b('p14'),N)]
