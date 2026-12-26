# usage: render.py <outdir> <scale%> <samples> <threads> <shot or all> [step | f<frame>,<frame>]   (skips frames that exist)
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import lib; from lib import *; import shots
out_,pc,sm,th,wh=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]; st_=sys.argv[6] if len(sys.argv)>6 else '1'
DUR=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../timing.json'))['dur']; N=round(DUR*30); os.makedirs(out_,exist_ok=True)
i=[c[0] for c in shots.CUT].index(wh); a=round(shots.CUT[i][1]*30); b=round(shots.CUT[i+1][1]*30) if i+1<len(shots.CUT) else N
fr=[a+int(x) if x[0]!='-' else b+int(x) for x in st_[1:].split(',')] if st_[0]=='f' else range(a,b,int(st_))
fn=shots.CUT[i][2](); s=lib.sc; s.render.engine='CYCLES'; c=s.cycles; c.samples=sm; c.use_adaptive_sampling=False; c.use_light_tree=False; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_prefilter='FAST'
c.max_bounces=4; c.diffuse_bounces=2; c.glossy_bounces=2; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=4; c.seed=3
s.render.resolution_x=1080; s.render.resolution_y=1920; s.render.resolution_percentage=pc; s.render.use_persistent_data=True; s.render.threads_mode='FIXED'; s.render.threads=th
s.view_settings.view_transform='Standard'; s.view_settings.look='None'; s.render.image_settings.file_format='JPEG'; s.render.image_settings.quality=95
for f in fr:
    p=f'{out_}/{f:05d}.jpg'
    if os.path.exists(p): continue
    fn(f/30); bpy.context.view_layer.update(); s.render.filepath=p[:-4]+'.tmp.jpg'; bpy.ops.render.render(write_still=True); os.replace(p[:-4]+'.tmp.jpg',p)
print('SHOT',wh,a,b,'ok')
