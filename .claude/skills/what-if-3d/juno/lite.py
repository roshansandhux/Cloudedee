"""Light 3D: the place is drawn once, then only the people per picture (with their shadows, cut to their part of the frame).
lite.py OUTDIR SET "name:pose:face:x:y:turn[:height],..." [samples] [width] [full]   -> bg.npy, people.npz (colour, alpha, box), joined.npy; 'full' also draws everything at once to compare"""
import sys, os, time, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sets3d; from sets3d import *
from bpy_extras.object_utils import world_to_camera_view as wcv
def setup(nm, spp, W):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    pos, look, lens = getattr(sets3d, nm)(); place = [o for o in bpy.data.objects if o.type not in ('LIGHT', 'CAMERA', 'EMPTY')]
    cam = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cam)); S.camera = c; c.location = pos; c.rotation_euler = (Vector(look) - c.location).to_track_quat('-Z', 'Y').to_euler(); cam.lens = lens; cam.clip_end = 900; cam.dof.use_dof = True; cam.dof.focus_distance = (Vector(look) - c.location).length * .92; cam.dof.aperture_fstop = 2.8
    S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.render.use_persistent_data = True; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('THREADS', 1)); S.view_settings.view_transform = 'Raw'
    S.render.resolution_x, S.render.resolution_y = W, W * 9 // 16; S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.render.image_settings.color_mode = 'RGBA'; return place
def shoot(path):
    t = time.time(); S.render.filepath = path; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(path); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w * h * 4, 'f4'); im.pixels.foreach_get(a); bpy.data.images.remove(im); os.remove(path); return a.reshape(h, w, 4)[::-1].copy(), time.time() - t
def only_people(place, on):   # the place turns into a shadow catcher: it hides what is behind it and keeps the shadows, but is not drawn
    for o in place: o.is_shadow_catcher = on
    S.render.film_transparent = on
def box_of(objs, pad=.05):   # part of the frame that holds the people and their shadows
    bpy.context.view_layer.update(); P = [wcv(S, S.camera, o.matrix_world @ Vector(b)) for o in objs if o.type == 'MESH' for b in o.bound_box]; x0, x1, y0, y1 = min(p.x for p in P), max(p.x for p in P), min(p.y for p in P), max(p.y for p in P); return max(0, x0 - pad), min(1, x1 + pad * 2.4), max(0, y0 - pad * 1.6), min(1, y1 + pad)
def crop(b): r = S.render; r.use_border = b is not None; r.use_crop_to_border = b is not None; b and (setattr(r, 'border_min_x', b[0]), setattr(r, 'border_max_x', b[1]), setattr(r, 'border_min_y', b[2]), setattr(r, 'border_max_y', b[3]))
def join(bg, fg, b): H, W = bg.shape[:2]; h, w = fg.shape[:2]; x, y = round(b[0] * W), H - round(b[3] * H); y = max(0, min(H - h, y)); x = max(0, min(W - w, x)); o = bg[..., :3].copy(); o[y:y + h, x:x + w] = fg[..., :3] + o[y:y + h, x:x + w] * (1 - fg[..., 3:]); return o
if __name__ == '__main__':
    D, nm, who = sys.argv[1:4]; spp = int(sys.argv[4]) if len(sys.argv) > 4 else 14; W = int(sys.argv[5]) if len(sys.argv) > 5 else 960; os.makedirs(D, exist_ok=True); place = setup(nm, spp, W); before = set(bpy.data.objects); bg, t = shoot(D + '/bg.exr'); print('place', round(t), flush=True); np.save(D + '/bg.npy', bg[..., :3])
    for q in filter(None, who.split(',')): n, p, e, x, y, a, z = (q.split(':') + ['0'])[:7]; person(n, p, e, math.radians(float(a)), (float(x), float(y), float(z)))
    ppl = [o for o in bpy.data.objects if o not in before]; b = box_of(ppl); only_people(place, True); crop(b); fg, t = shoot(D + '/fg.exr'); print('people', round(t), 'box', [round(v, 2) for v in b], flush=True); fg, t = shoot(D + '/fg.exr'); print('people again', round(t), flush=True); np.save(D + '/joined.npy', join(bg, fg, b)); np.savez_compressed(D + '/people.npz', c=fg.astype('f2'), b=b)
    if 'full' in sys.argv: only_people(place, False); crop(None); f, t = shoot(D + '/full.exr'); print('all at once', round(t), flush=True); np.save(D + '/full.npy', f[..., :3])
