import sys,os,time; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
from human import *; import mats; from mats import lin
sc=bpy.context.scene; col=sc.collection; t=time.time(); H=Human(mats.humanm(img=os.environ['S11']+'/tex/shirt.png'),col); print('built',time.time()-t)
q=sys.argv[1]
if q=='bill': H.look(-.35,.0); H.face('neutral',browUpL=.3); H.apply()
elif q!='rest':
    H.look(.25,.05,body=.1); H.face('think'); H.arm('L',(1.6,-3.2,3.0),(1,.6,-1),(-.3,-.6,.8),(-1,0,0)); H.fingers('L',(.3,.45,.6,.75),.08,(.2,.3,.3)); H.arm('R',(-2.4,-2.6,1.2),(-1,.5,-1),(.2,-1,.1),(0,0,-1)); H.fingers('R',(0,1.4,1.5,1.5),0,(.5,.6,.6)); H.apply(); print('pose',time.time()-t)
c=bpy.data.cameras.new('c'); C=bpy.data.objects.new('c',c); col.objects.link(C); sc.camera=C
lo,to,f={'rest':((0,-34,3),(0,0,1),40),'pose':((2,-19,6.6),(0,0,5.4),36),'face':((1.8,-8.5,7.8),(.05,-.4,7.65),24),'bill':((-3.2,-13,8.2),(0,-.1,7.95),21),'hand':((3.2,-10,4.6),(.9,-3,3.3),30)}[q]
C.location=lo; C.rotation_euler=(V(to)-V(lo)).to_track_quat('-Z','Y').to_euler(); c.angle=math.radians(f); c.sensor_fit='VERTICAL'
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=lin('#7fd3f2'); w.node_tree.nodes['Background'].inputs[1].default_value=.8
def area(l,to,s,e,cc=(1,1,1)): d=bpy.data.lights.new('l','AREA'); d.size=s; d.energy=e; d.color=cc; o=bpy.data.objects.new('l',d); col.objects.link(o); o.location=l; o.rotation_euler=(V(to)-V(l)).to_track_quat('-Z','Y').to_euler()
area((-9,-12,16),(0,0,4),7,2600,(1,.96,.9)); area((10,6,12),(0,0,5),4,1800,(.75,.9,1))
r=sc.render; r.engine='CYCLES'; k=sc.cycles; k.samples=int(sys.argv[3]) if len(sys.argv)>3 else 20; k.use_adaptive_sampling=False; k.use_denoising=True; k.max_bounces=4; r.resolution_x=540; r.resolution_y=960; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; r.filepath=sys.argv[2]; r.image_settings.file_format='JPEG'
t=time.time(); bpy.ops.render.render(write_still=True); print('render',time.time()-t)
