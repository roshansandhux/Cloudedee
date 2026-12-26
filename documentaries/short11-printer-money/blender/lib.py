import bpy,math,sys,os,json
from mathutils import Vector as V,Matrix,Euler
S=os.environ['S11']; TEX=S+'/tex/'; pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection
def lin(h):
    r=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in r)+(1,)
M={}
def mat(c,rough=.45,emit=0,metal=0,img=None,alpha=1,coat=0,sss=0):
    k=(c,rough,emit,metal,img,alpha,coat,sss)
    if k in M: return M[k]
    m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree.nodes; b=n.get('Principled BSDF') or n.new('ShaderNodeBsdfPrincipled'); I=b.inputs
    I['Base Color'].default_value=lin(c); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['Coat Weight'].default_value=coat
    if emit: I['Emission Color'].default_value=lin(c); I['Emission Strength'].default_value=emit
    if sss: I['Subsurface Weight'].default_value=0; I['Subsurface Radius'].default_value=(.25,.1,.06); I['Subsurface Scale'].default_value=.3
    if alpha<1: I['Alpha'].default_value=alpha
    if img:
        t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(TEX+img+'.png',check_existing=True); m.node_tree.links.new(t.outputs[0],I['Base Color'])
        if emit: m.node_tree.links.new(t.outputs[0],I['Emission Color'])
    M[k]=m; return m
def ob(name,data,m=None,p=None,loc=(0,0,0),rot=(0,0,0),sc_=(1,1,1)):
    o=bpy.data.objects.new(name,data); col.objects.link(o); o.location=loc; o.rotation_euler=rot; o.scale=sc_ if hasattr(sc_,'__len__') else (sc_,)*3
    if m: data.materials.append(m)
    if p: o.parent=p
    return o
def emp(p=None,loc=(0,0,0),rot=(0,0,0)): return ob('e',None,None,p,loc,rot)
def smooth(o):
    for f in o.data.polygons: f.use_smooth=True
    return o
import bmesh
def prim(fn,**k):
    me=bpy.data.meshes.new('m'); b=bmesh.new(); fn(b,**k); b.to_mesh(me); b.free(); return me
def box(sz,m,p=None,loc=(0,0,0),rot=(0,0,0),r=.08,seg=4):
    me=prim(bmesh.ops.create_cube,size=1); 
    for v in me.vertices: v.co=(v.co.x*sz[0],v.co.y*sz[1],v.co.z*sz[2])
    o=ob('box',me,m,p,loc,rot)
    if r: b=o.modifiers.new('b','BEVEL'); b.width=min(r,min(sz)*.49); b.segments=seg; smooth(o); b.harden_normals=False
    return o
def ball(r,m,p=None,loc=(0,0,0),sc_=(1,1,1),rot=(0,0,0),u=40): return smooth(ob('ball',prim(bmesh.ops.create_uvsphere,u_segments=u,v_segments=u//2,radius=r),m,p,loc,rot,sc_))
def cone(r1,r2,h,m,p=None,loc=(0,0,0),rot=(0,0,0),sc_=(1,1,1)): return smooth(ob('cone',prim(bmesh.ops.create_cone,cap_ends=True,segments=36,radius1=r1,radius2=r2,depth=h),m,p,loc,rot,sc_))
def torus(R,r,m,p=None,loc=(0,0,0),rot=(0,0,0)):
    vs=[];fs=[];A,B=48,16
    for i in range(A):
        a=2*pi*i/A
        for j in range(B):
            b=2*pi*j/B; vs.append(((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b))); fs.append((i*B+j,((i+1)%A)*B+j,((i+1)%A)*B+(j+1)%B,i*B+(j+1)%B))
    me=bpy.data.meshes.new('t'); me.from_pydata(vs,[],fs); return smooth(ob('torus',me,m,p,loc,rot))
def sheet(w,h,m,p=None,loc=(0,0,0),rot=(0,0,0),bend=0,n=24):
    """picture card lying in XY, slightly thick; bend = curl along Y"""
    vs=[];fs=[];uv=[]
    for j in range(n+1):
        for i in range(n+1):
            u,v=i/n,j/n; vs.append(((u-.5)*w,(v-.5)*h,bend*((v-.5)*2)**2*h)); uv.append((u,v))
    for j in range(n):
        for i in range(n): a=j*(n+1)+i; fs.append((a,a+1,a+n+2,a+n+1))
    me=bpy.data.meshes.new('s'); me.from_pydata(vs,[],fs); l=me.uv_layers.new()
    for q in me.loops: l.data[q.index].uv=uv[q.vertex_index]
    return smooth(ob('sheet',me,m,p,loc,rot))
def plate(w,h,d,m,p=None,loc=(0,0,0),r=.1,slant=0):
    """rounded rectangle standing upright (faces -Y), thickness d; slant lowers one upper corner (angry eye)"""
    pts=[]
    for cx,cz,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,pi/2),(-w/2+r,-h/2+r,pi),(w/2-r,-h/2+r,1.5*pi)):
        for i in range(9): a=a0+i*pi/16; x,z=cx+r*math.cos(a),cz+r*math.sin(a); pts.append((x,z-(slant*(x/w+.5) if z>0 and slant>0 else -slant*(.5-x/w) if z>0 else 0)))
    n=len(pts); vs=[(x,-d/2,z) for x,z in pts]+[(x,d/2,z) for x,z in pts]; fs=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    me=bpy.data.meshes.new('pl'); me.from_pydata(vs,[],fs); return ob('plate',me,m,p,loc)
FONT=None
def text(s,size,m,p=None,loc=(0,0,0),rot=(pi/2,0,0),ex=.02,al='CENTER'):
    global FONT
    FONT=FONT or bpy.data.fonts.load(S+'/m800.ttf'); c=bpy.data.curves.new('t','FONT'); c.body=s; c.font=FONT; c.size=size; c.extrude=ex; c.align_x=al; c.align_y='CENTER'
    if ex>.01: c.bevel_depth=.006
    return ob('text',c,m,p,loc,rot)
def rod(r,m,p=None): return cone(r,r,1,m,p)
def span(o,a,b):
    a,b=V(a),V(b); d=b-a; o.location=(a+b)/2; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.scale=(1,1,max(d.length,1e-3))
def tube(pts,r,m,p=None):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=5; s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for b,q in zip(s.bezier_points,pts): b.co=q; b.handle_left_type=b.handle_right_type='AUTO'
    c.use_fill_caps=True; return ob('tube',c,m,p)
# ---------- easing
cl=lambda x:max(0,min(1,x))
def ez(t,a,b): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
def out(t,a,d=.3): x=cl((t-a)/d); return 1-(1-x)**3
def pop(t,a,d=.38):
    x=cl((t-a)/d); return 0 if x<=0 else 1+2.2*(x-1)**3+1.2*(x-1)**2
def mix(a,b,x): return V(a)*(1-x)+V(b)*x
def show(o,on):
    o.hide_render=not on
    for c in o.children: show(c,on)
# ---------- stage
CAM=None
def stage(bg='#ffb01f',floor=None,wl=.75,key=900,rim=500,kc='#fff4e2',rc='#ffffff'):
    global CAM
    c=bpy.data.cameras.new('c'); c.sensor_fit='VERTICAL'; CAM=ob('cam',c); sc.camera=CAM
    # cyclorama
    pr=[(-14,0),(6,0)]+[(6+7*math.sin(a),7-7*math.cos(a)) for a in [i*pi/2/12 for i in range(1,13)]]+[(13,40)]
    vs=[(x,y,z) for (y,z) in pr for x in (-40,40)]; fs=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pr)-1)]
    me=bpy.data.meshes.new('cyc'); me.from_pydata(vs,[],fs); smooth(ob('cyc',me,mat(bg,.75)))
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; n=w.node_tree.nodes; b=n.get('Background') or n.new('ShaderNodeBackground'); b.inputs[0].default_value=(1,.97,.93,1); b.inputs[1].default_value=wl
    def area(loc,to,size,e,cc):
        l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=e; l.color=lin(cc)[:3]; o=ob('l',l,None,None,loc); o.rotation_euler=(V(to)-V(loc)).to_track_quat('-Z','Y').to_euler(); return o
    return area((-6,-7,10),(0,0,1),6,key,kc),area((7,3,8),(0,0,1.5),3,rim,rc)
def cam(loc,to,fov=44,roll=0,dof=None,fs=2.8):
    CAM.location=loc; q=(V(to)-V(loc)).to_track_quat('-Z','Y'); CAM.rotation_euler=(q.to_matrix()@Matrix.Rotation(math.radians(roll),3,'Z')).to_euler(); CAM.data.angle=math.radians(fov)
    CAM.data.dof.use_dof=dof is not None
    if dof is not None: CAM.data.dof.focus_distance=dof; CAM.data.dof.aperture_fstop=fs
WH='#f6f3ec';TE='#12a8a0';DK='#23242e';CY='#7df3ff';RD='#ff3b45'
class Printer:
    def __init__(s,loc=(0,0,0),rot=0):
        s.r=r=emp(None,loc,(0,0,rot)); 
        s.b=b=emp(r)
        box((4.2,3.1,1.75),mat(WH,.35,coat=.4),b,(0,0,1.02),r=.28,seg=8)
        box((4.24,3.14,.12),mat(TE,.35),b,(0,0,.62),r=.05)
        for x in (-1.6,1.6):
            for y in (-1.1,1.1): cone(.2,.25,.2,mat(DK),b,(x,y,.1))
        box((3.75,2.7,.1),mat(DK,.3),b,(0,0,1.9),r=.05); box((3.35,2.3,.06),mat('#9fd6dd',.06,coat=1),b,(0,0,1.945),r=.01)
        s.lid=emp(b,(0,1.42,1.98)); box((4.1,2.95,.26),mat(TE,.32,coat=.4),s.lid,(0,-1.42,.13),r=.12,seg=6); box((3.4,2.35,.05),mat('#ffffff',.6),s.lid,(0,-1.42,-.02),r=.01)
        box((2.75,.3,.3),mat('#0b0b10',.6),b,(0,-1.47,.42),r=.05)          # mouth slot
        box((2.9,1.3,.08),mat('#0d8f88',.4),b,(0,-1.95,.2),(.12,0,0),r=.03)   # tray
        s.f=f=emp(b,(0,-1.56,1.27)); plate(2.7,.82,.16,mat('#101119',.12,coat=1),f,r=.2)
        s.eyes=[]; s.g=emp(f,(0,-.1,0))
        for x in (-.55,.55):
            e=emp(s.g,(x,0,0)); q=1 if x<0 else -1; w=plate(.54,.54,.03,mat(CY,.4,1.6),e,r=.14); l=plate(.6,.54,.03,mat(CY,.4,1.6),e,r=.1,slant=.3*q); k=plate(.24,.28,.035,mat('#06222a',.4),e,(0,-.02,0),r=.1); s.eyes.append((e,w,k,l))
        s.no=emp(f,(0,-.1,0)); text('NOPE',.62,mat(RD,.4,1.3),s.no,ex=.01); s.say('eyes')
    def say(s,k): show(s.no,k=='no'); show(s.g,k!='no'); [setattr(e[3],'hide_render',True) for e in s.eyes]
    def look(s,x=0,z=0,open_=1,mad=0,big=1,t=None):
        if t is not None and ((t+.9)%2.3)<.12: open_=.08
        for i,(e,w,k,l) in enumerate(s.eyes):
            e.scale=(big,1,big*max(.06,open_)); k.location.x=x*.13; k.location.z=z*.11; q=-1 if i else 1
            m_=mad>.3; w.hide_render=m_ or s.g.hide_render; l.hide_render=not m_ or s.g.hide_render
            if m_: k.location.z=min(k.location.z,0)-.08
    def squash(s,q): s.b.scale=(1+q*.5,1+q*.5,1-q)
SK='#f7bf96';HR='#7a4322'
class Finn:
    def __init__(s,loc=(0,0,0),rot=0,sc_=1):
        s.r=emp(None,loc,(0,0,rot)); s.r.scale=(sc_,)*3; r=s.r; sk=mat(SK,.5,sss=.12); hr=mat(HR,.5); gr=mat('#37b24d',.75)
        for x in (-.3,.3): cone(.25,.27,1.25,mat('#2f4b8f',.8),r,(x,0,.78)); ball(.3,mat('#f4f4f4',.5),r,(x,-.12,.18),(1,1.45,.65)); 
        s.t=t=emp(r,(0,0,1.35)); cone(.7,.44,1.35,gr,t,(0,0,.62),sc_=(1,.8,1)); ball(.7,gr,t,(0,0,-.03),(1,.8,.32)); ball(.46,gr,t,(0,0,1.26),(1.05,.85,.5)); cone(.2,.2,.3,sk,t,(0,0,1.5))
        for q in (-1,1): cone(.2,.05,.36,mat('#e03131',.5),t,(q*.2,-.42,1.36),(0,q*-pi/2,0))
        ball(.09,mat('#c92a2a',.5),t,(0,-.45,1.36))
        s.h=h=emp(t,(0,0,1.55)); ball(.98,sk,h,(0,0,.85),(1,.92,.97)); 
        for q in (-1,1): ball(.22,sk,h,(q*.98,.02,.78),(.55,.8,1))
        ball(.12,mat('#f0a47c',.5),h,(0,-.96,.68),(1,.9,.85)); s.E=[]
        for q in (-1,1):
            e=emp(h,(q*.36,-.78,.95)); ball(.25,mat('#ffffff',.25),e,sc_=(1,.5,1.2)); k=emp(e,(0,-.1,0)); ball(.13,mat('#4b2a14',.15,coat=1),k,sc_=(1,.42,1.15)); ball(.035,mat('#ffffff',.2,1.5),k,(-.045,-.055,.06)); b=tube([(-.2,0,0),(0,-.05,.06),(.2,0,0)],.05,hr,h); s.E.append((e,k,b,q))
            for i,(dx,dz) in enumerate(((0,0),(.12,.05),(.07,-.09))): ball(.028,mat('#d98a5c',.7),h,(q*(.48+dx),-.80+dx*.6,.60+dz))
        s.m=emp(h,(0,-.86,.38)); ball(.2,mat('#6b1f24',.5),s.m,sc_=(1,.35,1)); s.sm=tube([(-.26,.05,.06),(0,-.02,-.05),(.26,.05,.06)],.035,mat('#8a3b2a',.6),s.m)
        ball(1.0,hr,h,(0,.12,1.0),(1.03,.93,.95)); 
        for i,(x,y,z,rx,ry,l) in enumerate(((-.62,-.42,1.5,-.5,-.75,.75),(-.3,-.58,1.66,-.6,-.35,.85),(.06,-.62,1.72,-.62,.05,.95),(.42,-.52,1.62,-.5,.45,.85),(.72,-.32,1.42,-.3,.85,.7),(-.45,.05,1.85,.05,-.4,.8),(0,.0,1.95,-.1,0,.95),(.45,.1,1.83,.1,.42,.8),(-.8,.1,1.35,0,-1.1,.6),(.82,.15,1.3,0,1.1,.6),(0,.55,1.75,.6,0,.8))): cone(.34,.03,l,hr,h,(x,y,z),(rx,ry,0))
        s.a={}
        for q in (-1,1):
            s.a[q]=(rod(.17,gr,r),rod(.13,sk,r),ball(.17,gr,r),ball(.19,sk,r),ball(.08,sk,r))
        s.arm(-1,(-.95,-.3,1.2)); s.arm(1,(.95,-.3,1.2)); s.face()
    def arm(s,q,hand,bend=.35):
        u,f,j,h,th=s.a[q]; sh=V((q*.46,-.02,2.5)); H=V(hand); d=H-sh; m=(sh+H)/2+V((q*bend,.12,-bend*.6)); span(u,sh,m); span(f,m,H); j.location=m; h.location=H; th.location=H+V((-q*.12,-.1,.12))
    def face(s,mood='smile',x=0,z=0,op=1,br=0,t=None):
        if t is not None and (t%1.9)<.1: op=.08
        for e,k,b,q in s.E: e.scale=(1,1,op); k.location.x=x*.09; k.location.z=z*.1; b.location=(q*.36,-.86,1.36+br*.12); b.rotation_euler=(0,q*(.25 if mood=='worry' else -.1),0)
        s.sm.hide_render=mood!='smile'; o=s.m.children[0]; o.hide_render=mood=='smile'; o.scale=(1,.35,1.25) if mood=='oh' else (.75,.35,.32)
    def head(s,x=0,y=0,z=0): s.h.rotation_euler=(x,y,z)
def note(p=None,loc=(0,0,0),rot=(0,0,0),w=2.3,rings=True,bend=0): return sheet(w,w*.43,mat('#ffffff',.6,img='note' if rings else 'note0'),p,loc,rot,bend)
def paper(img,p=None,loc=(0,0,0),rot=(0,0,0),w=2.2,bend=0): return sheet(w,w*4/3,mat('#ffffff',.7,img=img),p,loc,rot,bend)
