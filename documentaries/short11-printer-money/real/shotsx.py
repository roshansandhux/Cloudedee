from setx import *
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/../blender'); from rings import RINGS,CLUSTERS
import random
T={l['id']:l for l in json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../timing.json'))['lines']}
st=lambda i:T[i]['start']; cp=lambda i,k:T[i]['caps'][k][0]; FACEUP=(0,0,0)
def slide(p,y,z=.36):  # sheet coming out of the slot, sagging onto the tray
    p.location=(0,-1.0-y,z); p.rotation_euler=(.03,0,0)
def A():   # three prints shoot out
    studio(); P=Printer(); ps=[paper(n,P.r,w=2.15,bend=.012) for n in ('cat','pizza','home')]; P.say('print')
    def f(t):
        for i,p in enumerate(ps):
            a=.02+i*.5; y=out(t,a,.42)*2.55; slide(p,y,.40+i*.05); p.rotation_euler.z=(-.05,.06,-.02)[i]*ez(t,a+.1,a+.45); p.location.x=(-.05,.06,0)[i]; p.hide_render=t<a
        u=t/1.9; cam((-3.2+u*2.2,-9.6+u*1.6,5.2-u*.5),(.1,-2.3+.1*u,.55),36,-5+u*4,(0,-3,.4),2.2)
    return f
def B():   # the screen says no
    studio(); P=Printer(); t0=st('p02')
    def f(t):
        u=t-t0; P.say('nope' if u>.27 else 'ready'); k=math.sin(u*70)*.02*math.exp(-max(0,u-.27)*6)*(u>.27); P.r.location.x=k; z=out(t,t0-.08,.55); cam((.7+.4*z,-8.2+2.2*z+u*.3,3.4-.9*z),(1.2+.1*z+k,-2.1,1.15),32,5-3*z,(1.45,-2.15,1.2),2.4)
    return f
def C():   # point of view: hand lays the banknote on the glass, lid shuts, screen refuses
    studio(); P=Printer(); H=person((-.35,-4.9,-.15),pi,nohead=True); n=note(w=1.56,bend=.01); t0=st('p03'); PY=V((.1,-.35,1.80))
    def f(t):
        u=t-t0; H.reset(); H.look(pitch=.6); H.root=Matrix.Translation((-.35,-4.95,-.35))@Matrix.Rotation(pi,4,'Z')
        if u<1.12:
            q=ez(u,-.15,.38); r=ez(u,.42,.66); w=mix((1.7,-3.2,3.35),(1.05,-1.45,2.72),q)+V((0,0,.30*math.sin(math.pi*min(1,max(0,q)))-.30*ez(u,.24,.42))); w=mix(w,(2.6,-3.2,2.9),r)
            H.arm('R',w,(1,-.3,-.7),(-.62,.72,-.30),(-.35,-.15,-1)); H.fingers('R',**PINCH)
            lid=1.22*(1-ez(u,.5,.90)); P.lid.rotation_euler=(-lid,0,0); e=P.r.matrix_world@P.lid.location+V((0,-3.95*math.cos(lid),3.95*math.sin(lid)+.1))
            H.arm('L',e+V((-1.55,-1.15,.50)),(-1,-.2,-.6),(.25,.95,-.1),(0,.25,-1)); H.fingers('L',**FLAT)
            H.solve(); c,fd,nn=H.hand('R'); g=mix(c+V((-.45,.32,-.02)),PY,ez(u,.24,.42)); g.z=max(g.z,2.12-.32*ez(u,.27,.42)); n.location=g if u<.42 else PY; n.rotation_euler=mix((.05,.03,.40),(0,0,.12),ez(u,.05,.40)); n.hide_render=lid<.05; P.say('scan' if u>.95 else 'ready')
            cam((-.75+u*.35,-5.0+u*.35,7.6-u*.5),(.25,-1.0+u*.2,1.5),50,-7+u*5,(.1,-.6,1.8),2.6)
        else:
            v=u-1.12; H.arm('R',(2.9,-3.6,2.2),(1,-.3,-.7),(-.5,.8,.1),(0,0,-1)); H.arm('L',(-3.2,-3.4,2.2),(-1,-.3,-.7),(.4,.8,.1),(0,0,-1)); P.lid.rotation_euler=(0,0,0); n.hide_render=True; P.say('nope' if v>.06 else 'scan'); z=out(v,.0,.5); cam((.6+.4*z,-7.6+1.4*z+v*.3,3.2-.6*z),(1.25,-2.1,1.15),33,-5+4*z,(1.45,-2.15,1.2),2.4)
        H.apply()
    return f
def D():   # so how does it know?  he studies the note
    studio(); P=Printer((-2.6,1.2,0),-.25); H=person((.5,2.6,-.6)); n=note(w=1.56); t0=st('p04')
    def f(t):
        u=t-t0; H.reset(); H.look(-.18+.1*math.sin(u*2),.10+.05*u,.10,-.05,.05); H.face('think',1,browUpR=1.0); H.eyes(.1,.16)
        H.arm('R',(-1.0,-1.0,5.35+.04*math.sin(u*5)),(-1,.2,-1),(.55,-.35,.75),(.9,-.2,-.5)); H.fingers('R',**PINCH); H.arm('L',(1.95,-.75,5.35+.04*math.sin(u*5+1)),(1,.2,-1),(-.55,-.35,.75),(-.9,-.2,-.5)); H.fingers('L',**PINCH); H.solve()
        a,_,_=H.hand('R'); b,_,_=H.hand('L'); d=(b-a); n.location=(a+b)/2+V((0,0,.10)); n.rotation_euler=(1.15,-math.atan2(d.z,d.x),0); H.apply()
        cam((-1.4+u*.5,-9.4+u*.7,6.9),(.45,0,6.25),36,3-u*2,(.4,.2,6.9),2.4)
    return f
def rings(p,w,m,R=.0092*1.56,r=.0022*1.56,cs=range(len(CLUSTERS))):
    h=w*.43; o=[]
    for ci in cs:
        ox,oy,a,s=CLUSTERS[ci]
        for i,(x,y) in enumerate(RINGS): c,q=math.cos(a),math.sin(a); o.append((torus(R*w/1.56,r*w/1.56,m,p,((ox+(x*c-y*q)*s-.5)*w,(.5-oy)*h-(x*q+y*c)*s*w,.004)),ci,i))
    return o
def E():   # macro flight over the note
    studio(.8); n=note(None,(0,0,.02),(0,0,.0),w=7.8,bend=.004); G=glow('#ffa010',2.2); rs=rings(n,7.8,G,.0092*1.56,.0026*1.56); H=person((-1.2,-6.2,-2.2),pi,hair=False); t0=st('p06')
    def f(t):
        u=t-st('p05')+.18; H.root=Matrix.Translation((0,-7.5,-60)); H.apply()
        for o,ci,i in rs: s=pop(t,t0+.12+ci*.14+i*.04,.3); o.scale=(max(s,.001),)*3; o.hide_render=s<=0
        a=ez(u,0,1.6); b=ez(t,t0-.1,t0+1.9); c=mix((1.9,-5.2,2.6),(-1.4,-2.5,1.35),a); to=mix((.6,0,0),(-2.15,.0,0),a); c=mix(c,(-1.2,-2.0,1.9),b); to=mix(to,(-1.95,-.12,0),b); cam(c,to,38,10*(1-a)-8*b,to,1.1)
    return f
def F():   # seen from inside the scanner, through the glass
    L=studio(.0,False,False,amb=.10,top='#02080c',mid='#0a2632'); bk=plastic('#101417',.5); w=5.2; n=note(None,(0,0,3.0),(pi,0,0),w=w); box((14,9,.1),plain('#c9d3d6',.8),None,(0,0,3.12),r=0)
    for y in (-3.6,3.6): box((14,.5,2.6),bk,None,(0,y,1.6)); box((14,.12,.12),plain('#8fa1a8',.25,.9),None,(0,y*.8,1.6),r=.03)
    for x in (-6.4,6.4): box((.5,8,2.6),bk,None,(x,0,1.6))
    for k in range(14): box((.12,6.9,.05),plain('#20282c',.4,.4),None,(-6+k*.9,0,.35),r=.01)
    br=emp(); box((.55,6.6,.34),plastic('#2b3338',.35),br,(0,0,2.25)); lb=box((.10,6.2,.05),glow('#d8f6ff',14),br,(.16,0,2.44),r=.02); la=light((.16,0,2.5),(.16,0,3),.25,130,'#dff6ff',6.2,br); fl=light((0,-1,.4),(0,0,3),4,75,'#bfe6ff')
    G=glow('#ffa010',2.6); rs=rings(n,w,G,.0092*1.56,.0028*1.56,cs=(0,1,2)); ln=[rod(glow('#ffd880',2.2),.012) for _ in range(5)]; gr=glow('#ff1622',2.4); fr=[rod(gr,.014) for _ in range(4)]; t0=st('p07'); w_=lambda o:n.matrix_world@o.location
    def f(t):
        u=t-t0; x=-4.6+9.2*ez(u,-.25,1.35) if u<1.5 else 4.6-9.4*ez(u,1.7,3.4); br.location.x=x
        for o,ci,i in rs: s=pop(t,(t0+.02+i*.16) if ci==0 else cp('p07',2)+.1+ci*.1+i*.03,.3); o.scale=(max(s,.001),)*3; o.hide_render=s<=0; o.location.z=.03
        bpy.context.view_layer.update(); P0=[w_(o) for o,ci,i in rs if ci==0]
        for i,o in enumerate(ln):
            z=ez(t,cp('p07',1)+i*.13,cp('p07',1)+.25+i*.13); o.hide_render=z<=0; a,b=P0[i],P0[(i+1)%5]; d=(b-a).normalized()*.085; span(o,a+d,(a+d).lerp(b-d,max(z,.01)))
        c=sum(P0,V())/5; k=pop(t,cp('p07',3)-.05,.3); q=.50+.8*(1-min(k,1)); K=[c+V((x*q,y*q,-.05)) for x,y in ((-1,-1),(1,-1),(1,1),(-1,1))]
        for i,o in enumerate(fr): o.hide_render=k<=0; span(o,K[i],K[(i+1)%4])
        a=ez(u,.0,1.5); z=ez(t,cp('p07',3)-.2,cp('p07',3)+.5); lo=mix((1.9,-2.2,.55),(-.7,-1.1,.9),a); lo=mix(lo,(-.9,-.8,1.35),z); to=mix((-.3,.1,3),c,.35+.65*a); cam(lo,to,46-6*z,-14+10*a,c,1.6)
    return f
def G():   # laptop refuses to open the picture
    studio(); r,h=laptop((0,.2,0)); h.rotation_euler=(-.28,0,0); pic(3.14,1.96,tex(TX+'app.png',.3,.95),h,(0,-.06,1.14),(pi/2,0,0),n=1); pu=pic(2.3,1.075,tex(TX+'popup.png',.3,1.05),h,(0,-.09,1.15),(pi/2,0,0),n=1); H=person((-.05,-5.0,-2.6),pi,nohead=True); t0=st('p08')
    def f(t):
        u=t-t0; tp=cp('p08',2)-.02; s=pop(t,tp,.3); pu.scale=(max(.001,s),)*3; pu.hide_render=s<=0; pu.location.x=.05*math.sin(max(0,t-tp)*40)*math.exp(-max(0,t-tp)*6)
        H.reset(); k=ez(t,tp+.05,tp+.3); H.look(-.1,.32-.1*k,.08*k,0,.10); 
        for q,x in (('R',1),('L',-1)): H.arm(q,(.88*x-.05,-1.95-.1*k,.78+.75*k*(q=='R')),(x,-.2,-.5),(-.25*x,.95,-.12+.6*k*(q=='R')),(0,.1,-1)); H.fingers(q,curl=[.35+.18*math.sin(t*19+i*2+x)*(1-k) for i in range(4)],spread=.05,thumb=(.2,.2,.1))
        H.apply(); cam((.55-u*.2,-5.0+u*.35,5.7-u*.3),(.0,.35,1.15),40,3-u*2,(0,1.2,1.4),1.5)
    return f
def case(loc=(0,0,0),rot=0):
    r=emp(None,loc,(0,0,rot)); m=plastic('#14161a',.36,.25); e=plain('#59626a',.3,.9); box((2.7,2.0,1.35),m,r,(0,0,.70),r=.07); 
    for x in (-1.33,1.33):
        for y in (-.98,.98): box((.18,.18,1.4),e,r,(x,y,.70),r=.03)
    c=bpy.data.curves.new('t','FONT'); c.body='?'; c.font=bpy.data.fonts.load(S+'/m800.ttf',check_existing=True); c.size=1.15; c.extrude=.02; c.align_x='CENTER'; c.align_y='CENTER'; ob(c,glow('#35c8f5',1.6),r,(0,-1.02,.68),(pi/2,0,0)); l=emp(r,(0,1.0,1.40)); box((2.74,2.04,.18),m,l,(0,-1.0,.08),r=.06); [box((.3,.06,.3),e,l,(x,-2.04,-.02),r=.02) for x in (-.8,.8)]
    return r,l
def Hh():  # the second, secret system drops onto the desk
    studio(); P=Printer((-3.0,1.4,0),.35); r,l=case((.6,-.6,0),-.25); lp,h=laptop((3.6,1.5,0),-.45); h.rotation_euler=(-.25,0,0); pic(3.14,1.96,tex(TX+'app.png',.3,.8),h,(0,-.06,1.14),(pi/2,0,0),n=1); t0=st('p09')
    def f(t):
        u=t-t0-.1; z=6*(1-cl(u/.3)**2); q=math.exp(-max(0,u-.3)*9)*math.sin(max(0,u-.3)*45); r.location.z=z+abs(q)*.12*(u>.3); r.rotation_euler=(.10*(1-cl(u/.3)),.12*(1-cl(u/.3))+.02*q,-.25); k=.05*q*(u>.3); cam((-1.4+u*.5,-11.0+u*.7,4.6-u*.2),(.45,-.2+k,1.15+k),38,-4+u*3,(.6,-1.6,.8),2)
    return f
def I():   # he opens it: nobody told him how it works
    studio(.85); r,l=case((0,-1.2,0),.0); H=person((0,3.0,-.55)); gl=light((0,-1.2,1.0),(0,-.4,6),1.2,0,'#8ee9ff'); pn=box((2.4,1.7,.05),glow('#35c8f5',1.1),r,(0,0,1.36),r=0); t0=st('p10'); t2=cp('p10',2)
    c=bpy.data.curves.new('t','FONT'); c.body='?'; c.font=bpy.data.fonts.load(S+'/m800.ttf',check_existing=True); c.size=1.2; c.extrude=.09; c.bevel_depth=.02; c.align_x='CENTER'; c.align_y='CENTER'; Q=ob(c,glow('#35c8f5',1.7)); 
    def f(t):
        u=t-t0; o=out(t,t2-.3,.4); l.rotation_euler=(-1.9*o,0,0); gl.data.energy=170*o; pn.hide_render=o<.02; sh=ez(t,cp('p10',3)-.1,cp('p10',3)+.2); s=pop(t,t2+.0,.35); Q.scale=(max(s,.001),)*3; Q.hide_render=s<=0; Q.location=(0,-1.9,1.6+3.0*out(t,t2,.5)+.05*math.sin(t*4)); Q.rotation_euler=(pi/2,0,.9*math.sin(t*2.2))
        H.reset(); H.look(.12*math.sin(t*2)*(1-sh)+.0,.42-.52*sh,.14*sh,0,.16-.12*sh); H.face('worry' if sh>.5 else 'shock' if t>t2+.1 else 'focus',.9); H.eyes(0,.3*(1-sh))
        for q,x in (('R',-1),('L',1)):
            a=mix((x*1.55,.15,1.75),(x*1.75,.75,2.6),o); b=mix(a,(x*2.35,-.1,4.1),sh); H.arm(q,b,(x,.3,-1),mix((-x*.35,-.95,-.1),(x*.75,-.55,.35),sh),mix((0,.1,-1),(0,-.35,1),sh) if sh>.5 or sh<.02 else (x*.2,-1,mix((0,0,-1),(0,0,1),sh).z)); H.fingers(q,**(FLAT if sh>.4 else RELAX))
        H.apply(); cam((1.7-u*.5,-14.6+u*.6,6.0),(0,.2,3.95),42,2-u*1.2,(0,2.2,6.6) if t>t2 or 1 else None,2.2)
    return f
def J():   # lights out, the printer wakes up
    L=studio(.10,amb=.05,top='#04121b',mid='#0f4058'); L[1].data.energy=520; P=Printer(); t0=st('p11'); s=light((1.45,-3.0,1.4),(1.45,-6,1.0),.7,14,'#7ff0ff')
    def f(t):
        u=t-t0; P.say('blink' if u<.36 or .80<u<.88 else 'eye'); s.data.energy=16 if u>.36 else 2; cam((-1.6+u*1.7,-7.8+u*2.1,2.6-u*.3),(1.15+.2*u,-2,1.15),34,-6+u*4,(1.45,-2.1,1.2),1.8)
    return f
def K():   # a page slides out, then the camera dives to the paper: tiny yellow dots
    studio(.8); P=Printer(); P.say('print'); p=paper('doc',None,w=2.1,bend=.006); ds=dots(p,2.1,.0185,.92,'#ffc400'); t0=st('p12'); t1=cp('p12',2)
    def f(t):
        u=t-t0; y=out(t,t0-.05,.8)*2.55; p.location=(0,-1.0-y,.42); p.rotation_euler=(.03,0,.02*ez(u,.1,.8))
        for k,(o,i,j) in enumerate(ds): s=pop(t,t1+.10+i*.06+j*.012,.22); o.scale=(max(.001,s),)*3; o.hide_render=s<=0
        z=ez(t,t1-.75,t1+.45); lo=mix((-2.6+u*.3,-9.2,5.0),(-.75+.12*u,-6.2,2.35),z); to=mix((.2,-2.9,.7),(-.02,-4.22,.36),z); cam(lo,to,38,-5+7*z,to,2.4)
    return f
def dots(p,w,r,e=2.2,cl='#ffd800'):
    h=w*4/3; R=random.Random(12); m=glow(cl,e); o=[]
    for i in range(15):
        for j in range(8):
            if R.random()<.52 or i in (0,14) and j%2==0: o.append((cyl(r,r,.003,m,p,((-.36+i*.0514)*w,(-.40+j*.036)*h,.012+.0)),i,j))
    return o
def tag(a,b,w,cc):
    e=emp(); box((w,.06,.62),plain('#f2f7fa',.3,emit=.35),e,r=.06); f=bpy.data.fonts.load(S+'/m800.ttf',check_existing=True)
    for s_,sz,z,c_ in ((a,.15,.165,'#5a6b78'),(b,.27,-.09,cc)): c=bpy.data.curves.new('t','FONT'); c.body=s_; c.font=f; c.size=sz; c.align_x='CENTER'; c.align_y='CENTER'; ob(c,plain(c_,.6),e,(0,-.045,z),(pi/2,0,0))
    return e
def L():   # blue light + magnifying glass: the dots appear
    LL=studio(.05,amb=.10,top='#020617',mid='#0b1f52',ac='#5f86ff'); p=paper('doc',None,(0,0,.02),w=5.2); ds=dots(p,5.2,.030,2.2); t0=st('p13')
    ln=emp(); torus(.95,.055,plain('#c5ccd2',.18,.95),ln,A=72); hd=cyl(.10,.12,1,plastic('#1b1e22',.35),ln); span(hd,(.95,-.30,0),(3.4,-1.05,.2)); gm=N('lens'); gm.set(Base_Color=(1,1,1,1),Alpha=.10,Roughness=.02,Specular_IOR_Level=.8); cyl(.93,.93,.05,gm.m,ln)
    s=bpy.data.lights.new('s','SPOT'); s.energy=2600; s.color=(.16,.30,1); s.spot_size=1.0; s.spot_blend=.6; sp=ob(s); T1=tag('PRINTER No.','48-1207-93',2.0,'#1f63d6'); T2=tag('PRINTED','3:14 PM',1.6,'#d3262f')
    def f(t):
        u=t-t0; a=ez(u,-.2,.9); q=mix((1.7,-3.4,.9),(-.1,-1.95,.85),a)+V((.07*math.sin(t*2),.05*math.cos(t*2.3),0)); m=ez(u,1.5,2.2); q=mix(q,(.75,-2.9,.85),m); ln.location=q; ln.rotation_euler=(.10,.05,0); sp.location=q+V((-.5,-.6,6)); sp.rotation_euler=(-.1,-.08,0)
        bpy.context.view_layer.update()
        for o,i,j in ds: w=p.matrix_world@o.location; d=(V((w.x,w.y,0))-V((q.x,q.y,0))).length; k=max(cl((1.25-d)/.35),ez(u,.95+i*.03,1.25+i*.03)); o.scale=(max(.001,k),)*2+(1,); o.hide_render=k<=.01
        for g_,k,l in ((T1,cp('p13',3)-.12,(-.62,-.75,1.05)),(T2,cp('p13',4)-.02,(.42,-.45,1.80))): x=pop(t,k,.34); g_.scale=(max(.001,x),)*3; show(g_,x>0); g_.location=l; g_.rotation_euler=(-.45,.02*math.sin(t*3),.05*math.sin(t*2))
        a=ez(u,1.4,2.5); c=mix((.9-u*.35,-5.6+u*.5,3.9-u*.35),(.4-.1*u,-8.4+u*.3,4.9),a); to=mix((.1,-1.75,0),(.05,-1.15,.75),a); cam(c,to,38,6-u*2.2,mix((0,-1.9,0),(0,-1.2,.3),a),1.8)
    return f
def Nn():  # it remembers you
    studio(); P=Printer((0,0,0)); H=person((.35,3.55,-.35)); n=note(w=1.56); t0=st('p14'); t1=st('p15'); P.say('stop')
    def f(t):
        u=t-t0; H.reset()
        if t<t1-.05:
            H.look(-.15,.38,.05*math.sin(u*3),0,.12); H.face('worry',.9); H.eyes(0,.2); H.arm('R',(-1.1,.55,4.25+.05*math.sin(u*4)),(-1,.2,-1),(.5,-.6,.6),(.8,-.3,-.5)); H.fingers('R',**PINCH); H.arm('L',(2.0,.9,2.35),(1,.4,-1),(-.3,-.95,-.1),(0,.1,-1)); H.fingers('L',**RELAX); H.solve(); c,_,_=H.hand('R'); n.location=c+V((.55,-.05,.05)); n.rotation_euler=(1.25,.1,.1); P.say('stop'); cam((-2.0+u*.55,-13.2+u*.6,6.0-u*.2),(.25,.2,3.9),42,-3+u*2,(1.0,-1.5,1.3) if u<.6 else (0,1.5,5.5),3)
        else:
            H.root=Matrix.Translation((.75,3.7,-2.5)); v=t-t1; n.hide_render=True; w=ez(t,cp('p15',1)-.05,cp('p15',1)+.25); P.say('eye' if t<cp('p15',1)-.02 else 'hello'); H.look(.12,.55-.16*w,.10,0,.42-.2*w); H.face('shock' if w>.3 else 'focus',1); H.eyes(.12,.35); H.arm('R',(-1.9,1.5,2.1),(-1,.4,-1),(.3,-.95,-.1),(0,.1,-1)); H.arm('L',(2.35,1.5,2.1),(1,.4,-1),(-.3,-.95,-.1),(0,.1,-1)); H.fingers('R',**FLAT); H.fingers('L',**FLAT); H.root=Matrix.Translation((.75,3.7,-2.5)); cam((.9+v*.10,-8.6+v*.6,3.0),(1.05,-1.2,2.75),44,1.5-v*1.2,(1.42,-2.1,1.2),4.5)
        H.apply()
    return f
CUT=[('A',0,A),('B',1.9,B),('C',2.87,C),('D',5.1,D),('E',6.2,E),('F',9.57,F),('G',13.0,G),('H',15.63,Hh),('I',17.47,I),('J',21.23,J),('K',22.57,K),('L',25.77,L),('N',30.7,Nn)]
