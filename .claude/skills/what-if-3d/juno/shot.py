"""One picture of a set: shot.py OUT.png SET "name:pose:face:x:y:turn[:height],..." [samples] [width]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sets3d; from sets3d import *; import time
out, nm, who = sys.argv[1:4]; spp = int(sys.argv[4]) if len(sys.argv) > 4 else 8; W = int(sys.argv[5]) if len(sys.argv) > 5 else 720
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
t0 = time.time(); [bpy.data.fonts.load(p) for p in ['/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'] if os.path.exists(p)]; pos, look, lens = getattr(sets3d, nm)()
for q in filter(None, who.split(',')): n, p, e, x, y, a, z = (q.split(':') + ['0'])[:7]; person(n, p, e, math.radians(float(a)), (float(x), float(y), float(z)))
cam = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cam)); S.camera = c; c.location = pos; c.rotation_euler = (Vector(look) - c.location).to_track_quat('-Z', 'Y').to_euler(); cam.lens = lens; cam.clip_end = 900; cam.dof.use_dof = True; cam.dof.focus_distance = (Vector(look) - c.location).length * .92; cam.dof.aperture_fstop = 2.8
S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 6; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('THREADS', 2)); S.view_settings.view_transform = 'Raw'
HH = W * 9 // 16; S.render.resolution_x, S.render.resolution_y = W, HH; S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.render.filepath = out[:-4] + '.exr'
t1 = time.time(); bpy.ops.render.render(write_still=True); im = bpy.data.images.load(out[:-4] + '.exr'); im.colorspace_settings.name = 'Non-Color'; a = np.empty(W * HH * 4, 'f4'); im.pixels.foreach_get(a); np.save(out[:-4] + '.npy', a.reshape(HH, W, 4)[::-1, :, :3]); print(f'SHOT {nm} built {t1 - t0:.0f} s, drawn {time.time() - t1:.0f} s')
