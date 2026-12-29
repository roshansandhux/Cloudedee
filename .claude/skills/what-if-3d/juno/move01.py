"""Moving test of scene 1: Juno walks with twelve bicycles. move01.py OUTDIR FRAMES [samples] [width]; FRAMES = 0,20,40 or 0-95:2 (every 2nd from 0)"""
import sys, os; H_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H_); D, fr_, spp, W = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 8, int(sys.argv[4]) if len(sys.argv) > 4 else 640
FR = [int(x) for x in fr_.split(',')] if '-' not in fr_ else list(range(int(fr_.split('-')[0]), int(fr_.split('-')[1].split(':')[0]) + 1, int(fr_.split(':')[1]) if ':' in fr_ else 1))
FR = [f for f in FR if not os.path.exists(f'{D}/f{f:04d}.npy')]
src = open(H_ + '/scene01.py').read().split('LX, LY =')[0].replace('out = sys.argv[1]; spp = int(sys.argv[2]) if len(sys.argv) > 2 else 12; W = int(sys.argv[3]) if len(sys.argv) > 3 else 800', ''); assert 'argv' not in src.split('\n', 1)[1]; exec(src)
N = 24; ST = .13; T = .42; dirv = V(math.sin(T), -math.cos(T), 0); LEG = .085; ease = lambda x: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, x)))
def foot(u):   # u 0..1: first half on the ground going back, second half swinging forward
    u %= 1
    if u < .5: k = u / .5; return -ST + 2 * ST * k, 0, -.28 * max(0, 1 - k / .22) + .62 * max(0, (k - .72) / .28) ** 1.4, -.012
    k = (u - .5) / .5; return ST - 2 * ST * (k * k * (3 - 2 * k)), .075 * math.sin(math.pi * k) ** 1.1, .62 * (1 - ease(k * 1.5)) - .28 * ease((k - .55) / .45), -.05 * math.sin(math.pi * k) - .012
def walkpose(k):
    q = dict(POSES['lift']); L = []
    for off in (0, .5): fy, fz, fp, ky = foot(k / N + off); fz = max(fz, .055 * max(0, fp) / .62 * 1.0); L.append(((0, ky), (0, fy, fz, fp)))
    q['leg'] = L; return q, LEG - .016 * abs(math.cos(2 * math.pi * k / N))
mover = link(bpy.data.objects.new('mover', None)); cyc = {}
def kids(o): return [o] + [x for c in o.children for x in kids(c)]
for k in sorted({f % N for f in FR}): p, U = walkpose(k); a = 2 * math.pi * k / N; r = build(p, 'smug', U, T, (0, 0, 0), (.02 * math.cos(2 * a), 0, .05 * math.sin(a) - .15)); r.parent = mover; cyc[k] = kids(r)
rk = rack(); rk.parent = mover; leo = person('leo', 'talk', 'shock', -.55, (1.30, -1.10, -.11)); lh = next(o for o in leo.children if o.name.startswith('head')); sm_ = person('smith', 'onehand', 'shock', .1, (-2.55, .95, 0)); sh_ = next(o for o in sm_.children if o.name.startswith('head'))
sd = V(-.50, -.88, .40); sd /= np.linalg.norm(sd); l = bpy.data.lights.new('sun', 'SUN'); l.energy = 4.6; l.color = (1, .82, .62); l.angle = .025; o = link(bpy.data.objects.new('sun', l)); o.rotation_euler = Vector(sd).to_track_quat('Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = lin('#a9c4dc'); bg.inputs[1].default_value = .75
cam = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cam)); S.camera = c; cam.lens = 37; fl = bpy.data.lights.new('fill', 'AREA'); fl.size = 1.6; fl.energy = 30; fl.color = (1, .90, .78); fo = link(bpy.data.objects.new('fill', fl)); cam.dof.use_dof = True; cam.dof.aperture_fstop = 2.8
S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.render.use_persistent_data = True; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('THREADS', 1)); S.view_settings.view_transform = 'Raw'; HH = W * 9 // 16; S.render.resolution_x, S.render.resolution_y = W, HH; S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'
print('built', round(time.time() - t0), flush=True)
for f in FR:
    k = f % N; t = f / 24; pos = V(-1.0, -.75, -.11) + dirv * (4 * ST * f / N); mover.location = pos; U = walkpose(k)[1]
    for q, os_ in cyc.items():
        for o in os_: o.hide_render = q != k
    a = 2 * math.pi * f / N; rk.location = (0, 0, 1.095 + U - LEG); rk.rotation_euler = (math.radians(-3 + 1.2 * math.cos(2 * a)), math.radians(2.4 * math.sin(a)), T + .015 * math.sin(a))
    for hd, base, turn in ((lh, leo.location, -.55), (sh_, sm_.location, .1)): dx, dy = pos[0] - base[0], pos[1] - base[1]; yaw = math.atan2(dx, -dy) - turn; yaw = (yaw + math.pi) % (2 * math.pi) - math.pi; hd.rotation_euler = (0, 0, max(-.75, min(.75, yaw * .7)))
    e = f / 95; c.location = (.9 + .45 * e, -5.2 - 1.0 * e, .42 + .25 * e); look = Vector((pos[0] * .55 + .42, pos[1], .84)); fo.location = (pos[0] - .5, pos[1] - 2.0, .75); fo.rotation_euler = (Vector((pos[0], pos[1], .85)) - fo.location).to_track_quat('-Z', 'Y').to_euler(); c.rotation_euler = (look - c.location).to_track_quat('-Z', 'Y').to_euler(); cam.dof.focus_distance = (look - c.location).length
    p = f'{D}/f{f:04d}'; S.render.filepath = p + '.exr'; t1 = time.time(); bpy.ops.render.render(write_still=True); im = bpy.data.images.load(p + '.exr'); im.colorspace_settings.name = 'Non-Color'; A = np.empty(W * HH * 4, 'f4'); im.pixels.foreach_get(A); bpy.data.images.remove(im); np.save(p + '.tmp.npy', A.reshape(HH, W, 4)[::-1, :, :3]); os.rename(p + '.tmp.npy', p + '.npy'); os.remove(p + '.exr'); print('F', f, round(time.time() - t1), flush=True)
