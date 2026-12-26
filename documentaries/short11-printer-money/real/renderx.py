# usage: renderx.py <outdir> <scale%> <samples> <threads> <shot> [step | f<offsets>]   frames that exist are skipped
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import setx; from setx import *; import shotsx
o_,pc,sm,th,wh=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]; q=sys.argv[6] if len(sys.argv)>6 else '1'; C=shotsx.CUT
N_=round(json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../timing.json'))['dur']*30); i=[c[0] for c in C].index(wh); a=round(C[i][1]*30); b=round(C[i+1][1]*30) if i+1<len(C) else N_; os.makedirs(o_,exist_ok=True)
fr=[a+int(x) for x in q[1:].split(',')] if q[0]=='f' else range(a,b,int(q)); fn=C[i][2](); s=setx.sc; r=s.render; r.engine='CYCLES'; c=s.cycles; c.samples=sm; c.use_adaptive_sampling=False; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_prefilter='FAST'; c.max_bounces=4; c.diffuse_bounces=2; c.glossy_bounces=2; c.transparent_max_bounces=4; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=3; c.seed=3; c.use_light_tree=False
r.resolution_x=1080; r.resolution_y=1920; r.resolution_percentage=pc; r.use_persistent_data=True; r.threads_mode='FIXED'; r.threads=th; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - High Contrast'; s.view_settings.exposure=.55; r.image_settings.file_format='JPEG'; r.image_settings.quality=95
import time
for f in fr:
    p=f'{o_}/{f:05d}.jpg'
    if os.path.exists(p): continue
    t=time.time(); fn(f/30); bpy.context.view_layer.update(); r.filepath=p[:-4]+'.tmp.jpg'; bpy.ops.render.render(write_still=True); os.replace(p[:-4]+'.tmp.jpg',p); print('FR',wh,f,round(time.time()-t,1),flush=True)
print('SHOT',wh,a,b,'ok')
