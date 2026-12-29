"""Scene 1: Juno brings the whole rack with twelve bicycles. scene01.py OUT.png [samples] [width]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from places import *; import time
out = sys.argv[1]; spp = int(sys.argv[2]) if len(sys.argv) > 2 else 12; W = int(sys.argv[3]) if len(sys.argv) > 3 else 800
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
t0 = time.time(); [bpy.data.fonts.load(p) for p in os.environ.get('FONT', '').split(':') if p]
box((0, 1.05, -.05), (24, 2.3, .10), pbr('paving', 'tiles', '#b7a99a', '#cdbfae', 2.2, .5, .75), bev=0); box((0, -.13, -.055), (24, .10, .12), pbr('kerb', 'plaster', '#9a9188', '#b9b0a4', 2), bev=.015); box((0, -3.2, -.16), (24, 6.04, .10), pbr('road', 'asphalt', '#3e3e47', '#5b5a62', 1, .8, .7), bev=0)
[box((x, -1.9, -.108), (.75, .07, .006), solid('paintline', '#e9e2d2', .8), bev=0) for x in np.arange(-9, 9, 1.4)]
shop(-6.6, 2.7, 4.2, pbr('b1', 'brick', '#a9583f', '#c4704f', 1, .8), '#2f5f63', 'BAKERY', aw='#e2574c'); shop(-3.9, 3.2, 3.6, pbr('b2', 'plaster', '#dfb27a', '#efcb98', 1, .4), '#7a3d62', 'LOCKS & KEYS', aw=None, col2='#f3b10e'); shop(-.7, 2.6, 4.9, pbr('b3', 'brick', '#7f4a55', '#99606a', 1, .8), '#33415c', 'BOOKS', aw='#3f9a6b'); shop(1.9, 3.0, 4.0, pbr('b4', 'plaster', '#7fa79b', '#a3c2b4', 1, .4), '#8a4a2c', 'FLOWERS', aw='#e58aa0'); shop(4.9, 3.0, 4.6, pbr('b1', 'brick', '#a9583f', '#c4704f', 1, .8), '#2f5f63', 'TOYS', aw='#f3b10e')
k = V(-2.3, 2.02, 2.25); gold = solid('gold', '#e0a83a', .25, 1); a = np.linspace(0, 2 * np.pi, 40, endpoint=False); tube('keyring', k + np.stack([.13 * np.cos(a), 0 * a, .13 * np.sin(a)], 1), .034, gold, None, 14, True); tube('keybar', [k + V(.15, 0, 0), k + V(.4, 0, 0), k + V(.62, 0, 0)], .032, gold); [box(k + V(x, 0, -.08), (.06, .05, .14), gold) for x in (.46, .57)]
sg = V(-3.42, 1.62, 1.16); box(sg, (.62, .05, .36), solid('sb', '#33203a', .5), bev=.03); text('KEYS', sg + V(0, -.035, 0), .20, gold); tube('arm', [sg + V(0, .62, .26), sg + V(0, .3, .26), sg + V(0, -.02, .26)], .014, solid('iron', '#2b3a42', .4, .6)); [tube('chain', [sg + V(s, 0, .17), sg + V(s, 0, .21), sg + V(s * .5, 0, .26)], .006, gold) for s in (-.2, .2)]
tree(3.0, .35, 1.9, 1); tree(-5.2, .35, 1.8, 2); lamp_post(-4.2, .15); lamp_post(4.6, .15)
rng = np.random.default_rng(2)
for x in (2.6, 3.0, 3.4):
    ball('pot', (x, 1.75, .11), V(.13, .13, .13), pbr('clay', 'plaster', '#b5603c', '#cf7c50', 3)); [ball('bloom', (x + rng.normal(0, .07), 1.72 + rng.normal(0, .05), .30 + rng.uniform(0, .10)), .035, solid('bl' + c, c, .6), seg_=12) for c in ('#e2574c', '#f3b10e', '#e58aa0', '#f7efe0') for _ in range(4)]; [ball('green', (x + rng.normal(0, .06), 1.75, .25), .06, solid('green', '#557f35', .7), seg_=12) for _ in range(5)]
LX, LY = -.35, -.95; ST = dict(POSES['lift']); ST['leg'] = [((0, -.07), (0, -.14, 0, -.12)), ((0, .02), (0, .13, .015, .40))]
T = -.50; J = person('juno', ST, 'smug', T, (LX, LY, -.11), (0, 0, .10)); r = rack(); r.scale = (1, 1, 1); r.rotation_euler = (math.radians(-3), math.radians(4), T); r.location = (LX - .24 * math.sin(T) * -1 * -1 * 0, LY, .985)
person('leo', 'talk', 'shock', -.35, (1.30, -.50, -.11), (0, 0, -.25)); person('smith', 'onehand', 'shock', .55, (-2.25, .95, 0), (0, 0, .2))
sd = V(-.75, -.72, .62); sd /= np.linalg.norm(sd); l = bpy.data.lights.new('sun', 'SUN'); l.energy = 4.6; l.color = (1, .82, .62); l.angle = .025; o = link(bpy.data.objects.new('sun', l)); o.rotation_euler = Vector(sd).to_track_quat('Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = lin('#a9c4dc'); bg.inputs[1].default_value = .75
cam = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cam)); S.camera = c; c.location = (.72, -4.85, .55); c.rotation_euler = (Vector((-.14, -.6, .90)) - c.location).to_track_quat('-Z', 'Y').to_euler(); cam.lens = 38; cam.dof.use_dof = True; cam.dof.focus_distance = 3.6; cam.dof.aperture_fstop = 2.8
S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 6; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('THREADS', 3)); S.view_settings.view_transform = 'Raw'
HH = W * 9 // 16; S.render.resolution_x, S.render.resolution_y = W, HH; S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.render.filepath = out[:-4] + '.exr'
if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.environ['BLEND']), compress=True)
t1 = time.time(); bpy.ops.render.render(write_still=True); im = bpy.data.images.load(out[:-4] + '.exr'); im.colorspace_settings.name = 'Non-Color'; a = np.empty(W * HH * 4, 'f4'); im.pixels.foreach_get(a); np.save(out[:-4] + '.npy', a.reshape(HH, W, 4)[::-1, :, :3]); print(f'SCENE built {t1 - t0:.0f} s, drawn {time.time() - t1:.0f} s')
