"""Pictures of Juno: sheet.py OUT.png MODE [samples] [scale]. MODE: views, faces, or a pose name."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from juno import *; import time
out, mode = sys.argv[1:3]; spp = int(sys.argv[3]) if len(sys.argv) > 3 else 32; sc = float(sys.argv[4]) if len(sys.argv) > 4 else 1; LEG = float(os.environ.get('LEG', .085))
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
t0 = time.time()
def light(loc, size, power, col, tgt=(0, 0, .6)): d = bpy.data.lights.new('l', 'AREA'); d.size = size; d.energy = power; d.color = col; o = link(bpy.data.objects.new('l', d)); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.80, .74, .71, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .30
m = solid('floor', '#cdc0ba', .9); a = np.linspace(0, np.pi / 2, 24); pr = [(-9, 0)] + [(2 + 1.5 * math.sin(x), 1.5 - 1.5 * math.cos(x)) for x in a] + [(3.5, 9)]; P = np.array([[(x, y, z) for y, z in pr] for x in (-9, 9)]); obj('back', P.reshape(-1, 3), grid(P, 2, len(pr)), m)
cam = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cam)); S.camera = c; H = 1.085 + LEG
if mode == 'views':
    for i, a in enumerate((0, 40, 90, 180)): build('pockets', 'smug', LEG, math.radians(a), (-1.02 + .68 * i, 0, 0))
    W, HH, cam.ortho_scale, z = 1680, 800, 2.75, H / 2 - .0
elif mode == 'cast':
    from cast3d import person
    who = (os.environ.get('WHO') or 'kid:hands:happy,leo:onehand:smug,juno:pockets:smug,mum:hands:happy,dad:talk:happy,grandma:hands:calm,champ:hands:smug,smith:onehand:doubt').split(','); x = 0; X = []
    for q in who: n, p_, e_ = q.split(':'); g_ = {'champ': .40, 'kid': .20, 'baby': .16}.get(n, .28); x += g_; X.append(x); x += g_
    for q, a in zip(who, X): n, p_, e_ = q.split(':'); person(n, p_, e_, math.radians(float(os.environ.get('TURN', 6)) * (1 if a < x / 2 else -1)), (a - x / 2, 0, 0))
    W, HH, cam.ortho_scale, z = int(1000 * x / 1.62), 1000, x if x > 1.62 else 1.62, .76
elif mode == 'poses':
    for i, (n, e, a) in enumerate((('onehand', 'smug', 12), ('hands', 'calm', -20), ('talk', 'happy', 15), ('wave', 'happy', -10), ('walk', 'smug', 50), ('lift', 'worry', 0))): build(n, e, LEG, math.radians(a), (-1.75 + .70 * i, 0, 0))
    W, HH, cam.ortho_scale, z = 1680, 560, 4.25, H / 2 + .02
elif mode == 'faces':
    for i, n in enumerate(FACES):
        r = build('pockets', n, LEG, 0, (-1.35 + .45 * i, 0, 0))
    W, HH, cam.ortho_scale, z = 1680, 300, 3.15, .93 + LEG
else:
    build(mode, sys.argv[5] if len(sys.argv) > 5 else 'happy', LEG, math.radians(float(sys.argv[6]) if len(sys.argv) > 6 else 25)); W, HH, cam.ortho_scale, z = 700, 1000, H * 1.18, H / 2
cam.type = 'ORTHO'; c.location = (0, -6, z + .35); c.rotation_euler = (Vector((0, 0, z)) - c.location).to_track_quat('-Z', 'Y').to_euler()
light((-2.6, -3.2, 3.4), 1.7, 185, (1, .95, .9)); light((2.8, -2.2, 1.9), 2.5, 48, (.88, .92, 1)); light((1.2, 2.6, 2.8), 1.6, 110, (1, .93, .85))
S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('THREADS', 3)); S.view_settings.view_transform = 'Standard'; S.view_settings.look = 'None'
S.render.resolution_x, S.render.resolution_y = int(W * sc), int(HH * sc); S.render.filepath = out; t1 = time.time(); bpy.ops.render.render(write_still=True); print(f'JUNO built {t1 - t0:.0f} s, drawn {time.time() - t1:.0f} s')
