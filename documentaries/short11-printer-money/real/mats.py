import bpy,math
def lin(h):
    r=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in r)+(1,)
class N:
    """tiny node helper"""
    def __init__(s,name): s.m=bpy.data.materials.new(name); s.m.use_nodes=True; s.t=s.m.node_tree; s.b=s.t.nodes.get('Principled BSDF') or s.t.nodes.new('ShaderNodeBsdfPrincipled')
    def n(s,k,**p):
        o=s.t.nodes.new('ShaderNode'+k)
        for a,b in p.items(): setattr(o,a,b)
        return o
    def l(s,a,b): s.t.links.new(a,b)
    def set(s,**k):
        for a,b in k.items(): s.b.inputs[a.replace('_',' ')].default_value=b
        return s
    def noise(s,sc,det=3,rough=.55,co='Object'):
        c=s.n('TexCoord'); o=s.n('TexNoise'); o.inputs['Scale'].default_value=sc; o.inputs['Detail'].default_value=det; o.inputs['Roughness'].default_value=rough; s.l(c.outputs[co],o.inputs['Vector']); return o.outputs[0]
    def mixc(s,f,a,b,mode='MIX'):
        o=s.n('Mix',data_type='RGBA',blend_type=mode); 
        for i,x in ((0,f),(6,a),(7,b)):
            if hasattr(x,'links') or hasattr(x,'is_output'): s.l(x,o.inputs[i])
            else: o.inputs[i].default_value=x
        return o.outputs[2]
    def rng(s,x,a,b,c=0,d=1):
        o=s.n('MapRange'); s.l(x,o.inputs[0]); 
        for i,q in enumerate((a,b,c,d)): o.inputs[i+1].default_value=q
        return o.outputs[0]
    def bump(s,h,st,dist=.02):
        o=s.n('Bump'); o.inputs['Strength'].default_value=st; o.inputs['Distance'].default_value=dist; s.l(h,o.inputs['Height']); s.l(o.outputs[0],s.b.inputs['Normal']); return o
def skin(base='#e0a077'):
    k=N('skin'); a=k.n('Attribute',attribute_name='paint'); sp=k.n('SeparateColor'); k.l(a.outputs['Color'],sp.inputs[0]); r,g,b=sp.outputs[:3]
    c=k.mixc(k.rng(k.noise(2.2,4),.35,.7,0,.35),lin(base),lin('#c07f5c')); c=k.mixc(k.rng(k.noise(26,3),.45,.75,0,.22),c,lin('#9e5b40')); c=k.mixc(k.rng(r,0,1,0,.6),c,lin('#b8493f'))
    f=k.n('Math',operation='MULTIPLY'); k.l(b,f.inputs[0]); k.l(k.rng(k.noise(60,2),.42,.6,.05,.22),f.inputs[1]); c=k.mixc(f.outputs[0],c,lin('#6a4a3e')); c=k.mixc(k.rng(g,0,1,0,.55),c,lin('#4a3022')); k.l(c,k.b.inputs['Base Color'])
    k.set(Roughness=.47,Subsurface_Weight=.22,Subsurface_Radius=(1,.35,.18),Subsurface_Scale=.10,Specular_IOR_Level=.42); k.l(k.rng(k.noise(12,4),.3,.7,.38,.56),k.b.inputs['Roughness'])
    c1=k.n('TexVoronoi'); c1.inputs['Scale'].default_value=48; co=k.n('TexCoord'); k.l(co.outputs['Object'],c1.inputs['Vector']); h=k.n('Math',operation='ADD'); k.l(c1.outputs[0],h.inputs[0]); k.l(k.noise(18,5),h.inputs[1]); k.bump(h.outputs[0],.10,.006); return k.m
def cloth(c='#2f8f4e',sc=140,fold=1,img=None):
    k=N('cloth'); k.l(k.mixc(k.rng(k.noise(3,4),.3,.7,0,.35),lin(c),tuple(x*.62 for x in lin(c)[:3])+(1,)),k.b.inputs['Base Color']); k.set(Roughness=.92,Specular_IOR_Level=.2)
    h=k.n('Math',operation='MULTIPLY_ADD'); k.l(k.noise(1.6,3,.5),h.inputs[0]); h.inputs[1].default_value=9*fold; k.l(k.noise(sc,2),h.inputs[2]); k.bump(h.outputs[0],.35,.035)
    if img:
        t=k.n('TexImage',extension='CLIP'); t.image=bpy.data.images.load(img); k.l(k.mixc(t.outputs['Alpha'],k.b.inputs['Base Color'].links[0].from_socket,lin('#f3f1e8')),k.b.inputs['Base Color'])
    return k.m
def hairm(c='#3b2416'):
    k=N('hair'); k.l(k.mixc(k.rng(k.noise(5,2),.3,.7,0,.6),lin(c),lin('#6b4426')),k.b.inputs['Base Color']); k.set(Roughness=.62,Specular_IOR_Level=.28); return k.m
def plain(c,rough=.4,metal=0,coat=0,emit=0,**kw):
    k=N('plain'); k.set(Base_Color=lin(c),Roughness=rough,Metallic=metal,Coat_Weight=coat,Coat_Roughness=.08,**kw)
    if emit: k.set(Emission_Color=lin(c),Emission_Strength=emit)
    return k.m
def eyem():
    """sclera, iris and pupil from the object's own direction (-Y = front)"""
    k=N('eye'); co=k.n('TexCoord'); nr=k.n('VectorMath',operation='NORMALIZE'); k.l(co.outputs['Object'],nr.inputs[0]); s=k.n('SeparateXYZ'); k.l(nr.outputs[0],s.inputs[0]); y=k.n('Math',operation='MULTIPLY'); k.l(s.outputs[1],y.inputs[0]); y.inputs[1].default_value=-1; ac=k.n('Math',operation='ARCCOSINE'); k.l(y.outputs[0],ac.inputs[0]); a=ac.outputs[0]
    iris=k.mixc(k.rng(a,.16,.44),lin('#7a4a22'),lin('#3a2010')); w=k.mixc(k.rng(a,.7,1.5),lin('#ece6e0'),lin('#d8a79b')); c=k.mixc(k.rng(a,.44,.49),iris,w); c=k.mixc(k.rng(a,.17,.20),lin('#050404'),c); k.l(c,k.b.inputs['Base Color']); k.set(Roughness=.25,Coat_Weight=1,Coat_Roughness=.02); return k.m
def humanm(shirt='#2b7a4a',img=None): return dict(skin=skin(),shirt=cloth(shirt,img=img),jeans=cloth('#34435c',90,.6),eye=eyem(),teeth=plain('#e6ddcf',.3,coat=.5),tongue=plain('#a34a4a',.4),hair=hairm(),brow=hairm('#5e3f2a'))
def tex(path,rough=.6,emit=0,coat=0,bump=0):
    k=N('tex'); t=k.n('TexImage'); t.image=bpy.data.images.load(path,check_existing=True); k.l(t.outputs[0],k.b.inputs['Base Color']); k.set(Roughness=rough,Coat_Weight=coat,Coat_Roughness=.05,Specular_IOR_Level=.3)
    if emit: k.l(t.outputs[0],k.b.inputs['Emission Color']); k.set(Emission_Strength=emit,Base_Color=(0,0,0,1)); k.t.links.remove(k.b.inputs['Base Color'].links[0])
    return k.m
def plastic(c,rough=.42,grain=.12):
    k=N('plastic'); k.set(Base_Color=lin(c),Specular_IOR_Level=.45); k.l(k.rng(k.noise(5,4),.3,.7,rough-.05,rough+.07),k.b.inputs['Roughness']); k.bump(k.noise(160,1),grain,.004); return k.m
def glow(c,e): 
    k=N('glow'); k.set(Base_Color=(0,0,0,1),Emission_Color=lin(c),Emission_Strength=e,Roughness=1); return k.m
