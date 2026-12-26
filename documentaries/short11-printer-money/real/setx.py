# realistic set: blue studio backdrop, desk, office printer, laptop, papers.  1 unit = 10 cm, desk top at z=0
import bpy,bmesh,math,os,sys,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
from mathutils import Vector as V,Matrix,Euler
import mats; from mats import lin,plain,plastic,tex,glow,N,cloth
from human import Human
S=os.environ['S11']; TX=S+'/tex/'; pi=math.pi; sc=bpy.context.scene; col=sc.collection; HH=[]
cl=lambda x:max(0,min(1,x))
def ez(t,a,b): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
def out(t,a,d=.3): x=cl((t-a)/d); return 1-(1-x)**3
def pop(t,a,d=.3):
    x=cl((t-a)/d); return 0 if x<=0 else 1+2.2*(x-1)**3+1.2*(x-1)**2
mix=lambda a,b,x:V(a)*(1-x)+V(b)*x
def ob(data,m=None,p=None,loc=(0,0,0),rot=(0,0,0),sm=False):
    o=bpy.data.objects.new('o',data); col.objects.link(o); o.location=loc; o.rotation_euler=rot
    if m: data.materials.append(m)
    if p: o.parent=p
    if sm:
        for f in data.polygons: f.use_smooth=True
    return o
emp=lambda p=None,loc=(0,0,0),rot=(0,0,0):ob(None,None,p,loc,rot)
def box(sz,m,p=None,loc=(0,0,0),rot=(0,0,0),r=.04,seg=4):
    me=bpy.data.meshes.new('b'); b=bmesh.new(); bmesh.ops.create_cube(b,size=1); b.to_mesh(me); b.free()
    for v in me.vertices: v.co=[a*q for a,q in zip(v.co,sz)]
    o=ob(me,m,p,loc,rot,True)
    if r: k=o.modifiers.new('b','BEVEL'); k.width=min(r,min(sz)*.49); k.segments=seg; k=o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def cyl(r1,r2,h,m,p=None,loc=(0,0,0),rot=(0,0,0)):
    me=bpy.data.meshes.new('c'); b=bmesh.new(); bmesh.ops.create_cone(b,cap_ends=True,segments=40,radius1=r1,radius2=r2,depth=h); b.to_mesh(me); b.free(); return ob(me,m,p,loc,rot,True)
def torus(R,r,m,p=None,loc=(0,0,0),rot=(0,0,0),A=48,B=12):
    vs=[((R+r*math.cos(2*pi*j/B))*math.cos(2*pi*i/A),(R+r*math.cos(2*pi*j/B))*math.sin(2*pi*i/A),r*math.sin(2*pi*j/B)) for i in range(A) for j in range(B)]; me=bpy.data.meshes.new('t'); me.from_pydata(vs,[],[(i*B+j,((i+1)%A)*B+j,((i+1)%A)*B+(j+1)%B,i*B+(j+1)%B) for i in range(A) for j in range(B)]); return ob(me,m,p,loc,rot,True)
def pic(w,h,m,p=None,loc=(0,0,0),rot=(0,0,0),bend=0,n=20,ax='y',flip=False):
    """sheet in XY with the picture on top; bend lifts the edges"""
    vs=[];fs=[];uv=[]
    for j in range(n+1):
        for i in range(n+1): u,v=i/n,j/n; k=(v if ax=='y' else u)-.5; vs.append(((u-.5)*w,(v-.5)*h,bend*(2*k)**2*h)); uv.append((1-u if flip else u,v))
    for j in range(n):
        for i in range(n): a=j*(n+1)+i; fs.append((a,a+1,a+n+2,a+n+1))
    me=bpy.data.meshes.new('p'); me.from_pydata(vs,[],fs); l=me.uv_layers.new()
    for q in me.loops: l.data[q.index].uv=uv[q.vertex_index]
    return ob(me,m,p,loc,rot,True)
def rod(m,r=.02,p=None): return cyl(r,r,1,m,p)
def span(o,a,b): a,b=V(a),V(b); d=b-a; o.location=(a+b)/2; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.scale=(1,1,max(d.length,1e-3))
def show(o,on):
    o.hide_render=not on
    for c in o.children: show(c,on)
def light(l,to,s,e,c='#ffffff',sy=None,p=None):
    d=bpy.data.lights.new('l','AREA'); d.size=s; d.energy=e; d.color=lin(c)[:3]
    if sy: d.shape='RECTANGLE'; d.size_y=sy
    o=ob(d,None,p,l); o.rotation_euler=(V(to)-V(l)).to_track_quat('-Z','Y').to_euler(); return o
W={}
def world(top='#22b1e6',mid='#c9f0fb',amb=.62,ac='#dbeef7'):
    """backdrop = radial blue glow (camera only); soft ambient light for everything else"""
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; t=w.node_tree; n=t.nodes; L=t.links; o=n.get('World Output') or n.new('ShaderNodeOutputWorld'); b=n.get('Background') or n.new('ShaderNodeBackground'); b2=n.new('ShaderNodeBackground'); mx=n.new('ShaderNodeMixShader'); lp=n.new('ShaderNodeLightPath'); tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); g=n.new('ShaderNodeTexGradient'); g.gradient_type='SPHERICAL'; r=n.new('ShaderNodeValToRGB')
    mp.vector_type='TEXTURE'; mp.inputs['Location'].default_value=(.5,.56,0); mp.inputs['Scale'].default_value=(1.05,.62,1); L.new(tc.outputs['Window'],mp.inputs[0]); L.new(mp.outputs[0],g.inputs[0]); L.new(g.outputs[0],r.inputs[0]); r.color_ramp.elements[0].color=lin(top); r.color_ramp.elements[0].position=.12; r.color_ramp.elements[1].color=lin(mid); r.color_ramp.elements[1].position=.95; r.color_ramp.interpolation='EASE'
    L.new(r.outputs[0],b2.inputs[0]); b.inputs[0].default_value=lin(ac); b.inputs[1].default_value=amb; b2.inputs[1].default_value=1.; L.new(lp.outputs[0],mx.inputs[0]); L.new(b.outputs[0],mx.inputs[1]); L.new(b2.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o.inputs[0]); W.update(amb=b.inputs[1],cam=b2.inputs[1])
CAM=None
def studio(k=1.,floor=True,desk=True,**w):
    global CAM
    world(**w); c=bpy.data.cameras.new('c'); c.sensor_fit='VERTICAL'; c.clip_start=.02; CAM=ob(c); sc.camera=CAM
    L=[light((-9,-10,13),(0,0,1),6,1500*k,'#fff3e4'),light((9,5,11),(0,0,1.5),4,1300*k,'#cfeaff'),light((4,-12,5),(0,0,2),5,260*k,'#ffffff')]
    if desk: box((17,9,.5),N_desk(),None,(0,.8,-.25),r=.08); [box((.5,.5,7.8),plain('#8d979c',.4,.3),None,(x,y,-4.4)) for x in (-7.8,7.8) for y in (-3,4.6)]
    if floor:
        m=N('tile'); ch=m.n('TexChecker'); ch.inputs['Scale'].default_value=1; tc=m.n('TexCoord'); mp=m.n('Mapping'); mp.inputs['Scale'].default_value=(.33,.33,.33); m.l(tc.outputs['Object'],mp.inputs[0]); m.l(mp.outputs[0],ch.inputs[0]); ch.inputs[1].default_value=lin('#dfe6e8'); ch.inputs[2].default_value=lin('#7f98a5'); m.l(ch.outputs[0],m.b.inputs['Base Color']); m.set(Roughness=.28)
        me=bpy.data.meshes.new('f'); me.from_pydata([(-60,-60,.001),(60,-60,.001),(60,34,.001),(-60,34,.001)],[],[(0,1,2,3)]); ob(me,m.m,None,(0,0,-8.3))
    return L
def N_desk():
    m=N('desk'); m.l(m.mixc(m.rng(m.noise(1.3,5),.3,.7),lin('#c3cbcf'),lin('#aeb8bd')),m.b.inputs['Base Color']); m.set(Roughness=.38); return m.m
def cam(loc,to,fov=40,roll=0,dof=None,fs=2.8):
    CAM.location=loc; q=(V(to)-V(loc)).to_track_quat('-Z','Y'); CAM.rotation_euler=(q.to_matrix()@Matrix.Rotation(math.radians(roll),3,'Z')).to_euler(); d=CAM.data; d.angle=math.radians(fov); d.dof.use_dof=dof is not None
    if dof is not None: d.dof.focus_distance=(V(dof)-V(loc)).length if hasattr(dof,'__len__') else dof; d.dof.aperture_fstop=fs/3.2
class Printer:
    def __init__(s,loc=(0,0,0),rot=0):
        s.r=r=emp(None,loc,(0,0,rot)); wh=plastic('#e6e8e8',.38); dk=plastic('#24282c',.42); md=plastic('#3a4046',.4); bk=plain('#07090a',.7)
        # body = shell with a real slot in front
        box((5.2,.12,.92),wh,r,(0,-1.94,1.13),r=.05); box((5.2,.12,1.5),wh,r,(0,1.94,.84),r=.05)
        for x in (-1,1): box((.12,3.96,1.5),wh,r,(x*2.6,0,.84),r=.05); box((.95,.12,.62),dk,r,(x*2.12,-1.95,.38),r=.04)
        box((5.3,4.0,.3),dk,r,(0,0,.12),r=.08); box((3.3,3.2,.04),bk,r,(0,-.3,.30),r=0); box((3.3,.1,.6),bk,r,(0,.9,.5),r=0); box((3.36,.16,.05),md,r,(0,-1.96,.69),r=.02)
        box((5.34,4.06,.16),dk,r,(0,0,1.66),r=.06); box((5.0,3.7,.03),wh,r,(0,0,1.745),r=.01); box((4.5,3.15,.03),plain('#0a1418',.04,coat=1),r,(0,-.05,1.765),r=.005); box((4.62,.18,.035),md,r,(0,-1.72,1.77),r=.01); box((4.46,.05,.05),plain('#9fb0b6',.25,.8),r,(0,1.2,1.77),r=.01)
        for x in (-1.6,1.6): cyl(.1,.1,.5,md,r,(x,1.98,1.78),(0,pi/2,0))
        s.lid=emp(r,(0,1.95,1.80)); box((5.3,4.0,.24),dk,s.lid,(0,-1.96,.14),r=.09,seg=6); box((4.6,3.25,.03),plain('#f4f6f6',.7),s.lid,(0,-2.0,.005),r=.02); box((1.2,.08,.05),md,s.lid,(0,-3.96,.1),r=.02)
        s.tray=t=emp(r,(0,-1.9,.24)); box((2.9,2.0,.07),dk,t,(0,-.95,0),r=.03); [box((.05,1.7,.05),md,t,(x,-.95,.05),r=.02) for x in (-1.2,-.4,.4,1.2)]
        # control panel
        s.p=p=emp(r,(1.62,-2.06,1.2),(-.30,0,0)); box((1.75,.18,1.02),dk,p,r=.09,seg=6); box((1.62,.06,.9),plastic('#30363b',.3,.05),p,(0,-.08,0),r=.05); s.sc={}
        box((1.02,.03,.66),bk,p,(-.2,-.105,.03),r=.02)
        for n in ('ready','nope','stop','eye','blink','hello','scan','print'): s.sc[n]=pic(.94,.5875,tex(TX+f'lcd_{n}.png',.2,.85),p,(-.2,-.125,.03),(pi/2,0,0),n=1)
        for k in range(3): cyl(.085,.08,.05,md,p,(.55,-.12,.24-k*.24),(pi/2,0,0)); torus(.03,.008,plain('#cfd8dc',.5),p,(.55,-.15,.24-k*.24),(pi/2,0,0),24,8)
        s.led=cyl(.014,.014,.03,glow('#38ff9c',2),p,(-.2,-.115,-.38),(pi/2,0,0)); s.say('ready')
    def say(s,k): [setattr(o,'hide_render',n!=k) for n,o in s.sc.items()]
    def scr(s): return s.p.matrix_world@V((-.2,-.13,.03))
PM={}
def paper(img,p=None,loc=(0,0,0),rot=(0,0,0),w=2.1,h=None,bend=0,**k):
    if img not in PM: PM[img]=tex(TX+img+'.png',.55)
    return pic(w,h or w*4/3,PM[img],p,loc,rot,bend,**k)
def note(p=None,loc=(0,0,0),rot=(0,0,0),w=1.56,**k): return paper('rnote',p,loc,rot,w,w*.43,**k)
def laptop(loc=(0,0,0),rot=0):
    r=emp(None,loc,(0,0,rot)); al=plastic('#b9c0c5',.3,.03); al.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.75; kb=plastic('#15181b',.45); box((3.4,2.35,.13),al,r,(0,0,.09),r=.06)
    for j in range(5):
        for i in range(13): box((.205,.2,.03),kb,r,(-1.44+i*.24,.82-j*.24,.165),r=.02,seg=2)
    box((1.25,.75,.01),plastic('#a4acb1',.25,.02),r,(0,-.72,.158),r=.003); h=emp(r,(0,1.16,.16)); box((3.4,.09,2.25),al,h,(0,0,1.12),r=.05); box((3.3,.02,2.13),plain('#050607',.15,coat=1),h,(0,-.045,1.13),r=.01)
    return r,h
def person(loc,rot=0,**k): 
    h=Human(mats.humanm(img=TX+'shirt.png'),col,**k); h.root=Matrix.Translation(loc)@Matrix.Rotation(rot,4,'Z'); HH.append(h); return h
def hold(h,q,obj,off=(0,0,0)):
    c,f,n=h.hand(q); obj.location=c+V(off); return c
PINCH=dict(curl=((.75,.8,.35),(.85,.8,.4),(1.0,.9,.5),(1.1,1.0,.6)),spread=.03,thumb=(.55,.35,.25)); FLAT=dict(curl=(.08,.05,.06,.1),spread=.07,thumb=(.1,.15,.1)); POINT=dict(curl=((.12,.1,.05),(1.3,1.5,.9),(1.4,1.5,.9),(1.45,1.5,.9)),spread=0,thumb=(.7,.5,.5)); RELAX=dict(curl=(.3,.38,.45,.55),spread=.04,thumb=(.25,.25,.2))
