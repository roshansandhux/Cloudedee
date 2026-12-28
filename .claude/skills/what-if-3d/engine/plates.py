"""plates.py PROJECT [name ...] [--draft] : renders the 3D pictures ("plates") listed in PROJECT/out/plates.json (written by film.js). Unchanged ones are kept.
Plate: {set, cam:{pos,look,lens}, sun:{az,el,power,color}, opts, live:{from,to,frames}} -> out/plates/NAME.png + NAME.json (camera matrix) [+ NAME.depth for shots with occlude].
live = the camera really travels: one picture per film frame, NAME/0000.png ..."""
import sys, os, json, math, hashlib, importlib.util
P = os.path.abspath(sys.argv[1]); draft = '--draft' in sys.argv; want = [a for a in sys.argv[2:] if not a.startswith('--')]; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
import bpy, numpy as np; from mathutils import Vector as V; import sets as S, look as LK
W, HH = (1296, 2304) if os.environ.get('TALL') else (2304, 1296); src = open(H + '/sets.py').read() + open(H + '/plates.py').read()
if os.path.exists(P + '/sets.py'): q = importlib.util.spec_from_file_location('own', P + '/sets.py'); own = importlib.util.module_from_spec(q); q.loader.exec_module(own); S.SETS.update(own.SETS); S.INDOOR |= getattr(own, 'INDOOR', set()); src += open(P + '/sets.py').read()
def srcof(p):   # only the code this plate uses, so a change to one set does not redo the pictures of the others
    f = P + '/sets.py'; base = open(H + '/sets.py').read() + open(H + '/plates.py').read() + (open(H + '/look.py').read() if p.get('look') else '')
    if not os.path.exists(f): return base
    import re; T = open(f).read(); T = T[:T.index('\nSETS =')] if '\nSETS =' in T else T; B = re.split(r'\n(?=def )', T); N = {re.match(r'def (\w+)', b)[1]: b for b in B[1:]}; seen, todo = {}, [p['set']]
    if p['set'] not in N: return base + T
    while todo:
        n = todo.pop()
        if n in seen: continue
        seen[n] = N[n]; todo += [m for m in set(re.findall(r'\w+', N[n])) if m in N and m not in seen]
    return base + B[0] + ''.join(seen[k] for k in sorted(seen))
D = P + '/out/plates'; os.makedirs(D, exist_ok=True); L = json.load(open(P + '/out/plates.json'))
def setup(p):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; (LK.on if p.get('look') else LK.off)(); K = S.Kit(p.get('seed', 3)); S.SETS[p['set']](K, p.get('opts', {})); ind = p['set'] in S.INDOOR
    if not ind and not p.get('bare'): K.hills(); K.clouds()
    q = p.get('sun', {}); az, el = math.radians(q.get('az', -50)), math.radians(q.get('el', 32)); d = V((-math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), -math.sin(el)))   # az: where the sun stands, 0 = far behind the set, 180 = behind the camera, 90 = right
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = q.get('power', 7 if ind else 3.6); l.angle = math.radians(q.get('soft', 1.2)); l.color = S.lin(q.get('color', '#ffd9a0'))[:3]; o = K.link(bpy.data.objects.new('sun', l)); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    w = bpy.data.worlds.new('w'); s.world = w; T = w.node_tree; N = T.nodes; bg = next(n for n in N if n.type == 'BACKGROUND'); tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); cr = N.new('ShaderNodeValToRGB'); sky = p.get('sky', ['skyLow', '#9fd3cf', 'skyTop'])
    cr.color_ramp.elements[0].position = .0; cr.color_ramp.elements[0].color = S.lin(sky[0]); cr.color_ramp.elements[1].position = .55; cr.color_ramp.elements[1].color = S.lin(sky[2]); e = cr.color_ramp.elements.new(.2); e.color = S.lin(sky[1]); T.links.new(tc.outputs['Generated'], sp.inputs[0]); T.links.new(sp.outputs['Z'], cr.inputs[0]); T.links.new(cr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = p.get('ambient', .95 if ind else .6)
    if ind: a = bpy.data.lights.new('fill', 'AREA'); a.energy = p.get('fill', 90); a.size = 5; a.color = S.lin('#ffe6cc')[:3]; o = K.link(bpy.data.objects.new('fill', a)); o.location = (0, -2.6, 2.7); o.rotation_euler = (math.radians(50), 0, 0)
    c = K.link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); s.camera = c; c.data.sensor_width = 36; c.data.clip_end = 400
    r = s.render; r.engine = 'CYCLES'; y = s.cycles; y.device = 'CPU'; y.samples = p.get('samples', 14) if not draft else 8; y.use_adaptive_sampling = True; y.adaptive_threshold = .06; y.use_denoising = True; y.max_bounces = 4; y.diffuse_bounces = 2; y.glossy_bounces = 2; r.use_persistent_data = True; r.resolution_x, r.resolution_y = W, HH; r.resolution_percentage = 25 if draft else 100
    s.view_settings.view_transform = 'AgX'; k = [i for i in ('AgX - Punchy', 'Punchy') if i in s.view_settings.bl_rna.properties['look'].enum_items]; s.view_settings.look = k[0] if k else 'None'; s.view_settings.exposure = p.get('exposure', .4 if ind else .35); r.image_settings.file_format = 'PNG'; r.threads_mode = 'FIXED'; r.threads = int(os.environ.get('THREADS', max(1, (os.cpu_count() or 4) // 2)))
    if p.get('look'):   # soft key light, glass and water, haze
        y.max_bounces = 8; y.diffuse_bounces = 3; y.glossy_bounces = 3; y.transmission_bounces = 8; y.caustics_refractive = False; y.volume_bounces = 0; y.volume_step_rate = 4; y.sample_clamp_indirect = 3; y.adaptive_threshold = .04
        if p.get('samples') is None: y.samples = 8 if draft else 22
        for b in p.get('box', []): K.softbox(**b)
        if p.get('fog'): K.fog(**(p['fog'] if isinstance(p['fog'], dict) else dict(dens=p['fog'])))
    return s, c, [round(v, 5) for v in d]
def aim(c, k):
    c.location = k['pos']; c.data.lens = k.get('lens', 35); c.rotation_euler = (V(k['look']) - V(k['pos'])).to_track_quat('-Z', 'Y').to_euler(); f = k.get('focus')
    if f: c.data.dof.use_dof = True; c.data.dof.focus_distance = f; c.data.dof.aperture_fstop = k.get('fstop', 1.4)
    c.data.sensor_fit = 'HORIZONTAL'; bpy.context.view_layer.update(); m = c.matrix_world.inverted(); g = c.data.lens / 36 * W; return dict(m=[list(map(float, r)) for r in m][:3], f=g)
H0 = H; import ctypes, subprocess, tempfile
so = os.path.join(tempfile.gettempdir(), 'whatif_fly_' + hashlib.md5(open(H0 + '/fly.c').read().encode()).hexdigest()[:10] + '.so')
if not os.path.exists(so): t = f'{so}.{os.getpid()}'; subprocess.run(['gcc', '-O3', '-ffast-math', '-march=native', '-fopenmp', '-shared', '-fPIC', '-o', t, H0 + '/fly.c', '-lm'], check=True); os.replace(t, so)
os.environ.setdefault('OMP_NUM_THREADS', os.environ.get('THREADS', '2')); X = ctypes.CDLL(so); X.warp.restype = ctypes.c_double; FP = np.ctypeslib.ndpointer
X.raster.argtypes = [FP('f4'), ctypes.c_long, FP('f8'), ctypes.c_double, ctypes.c_int, ctypes.c_int, FP('f4')]
def tris():
    dg = bpy.context.evaluated_depsgraph_get(); out = []; seen = {}
    for i in dg.object_instances:
        o = i.object
        if o.type not in ('MESH', 'CURVE', 'FONT', 'SURFACE') or o.get('nodepth'): continue
        k = o.data.name if o.type == 'MESH' and not o.modifiers else None
        if k and k in seen: v = seen[k]
        else:
            me = o.to_mesh(); me.calc_loop_triangles(); co = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); ix = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', ix); v = co.reshape(-1, 3)[ix]; o.to_mesh_clear()
            if k: seen[k] = v
        M = np.array(i.matrix_world, 'f4'); out.append(v @ M[:3, :3].T + M[:3, 3])
    return np.ascontiguousarray(np.concatenate(out).reshape(-1, 9), 'f4')
def depth(s, c, path):   # distance of the set behind every 3rd pixel: hides characters behind furniture
    w, h = W // 3, HH // 3; T = tris(); m = c.matrix_world.inverted(); M = np.ascontiguousarray(np.array([list(r) for r in m][:3], 'f8').ravel()); d = np.empty((h, w), 'f4'); X.raster(T, len(T), M, c.data.lens / 36 * w, w, h, d)
    np.where(d > 0, 1 / np.maximum(d, 1e-6), 1e4).astype('f4').tofile(path)
mix = lambda a, b, e: {k: ([x + (y - x) * e for x, y in zip(a[k], b[k])] if isinstance(a[k], list) else a[k] + (b[k] - a[k]) * e) for k in a}
for n, p in L.items():
    if want and n not in want or p.get('fly'): continue   # fly plates: see fly.py
    h = hashlib.md5((json.dumps(p, sort_keys=True) + srcof(p) + str(draft)).encode()).hexdigest(); J = f'{D}/{n}.json'
    full = all(os.path.exists(f'{D}/{n}/{i:04d}.png') for i in range(p['live']['frames'])) if p.get('live') else os.path.exists(f'{D}/{n}.png')   # a live shot counts only when every picture is there
    if full and os.path.exists(J) and json.load(open(J)).get('hash') == h: print(n, 'kept'); continue
    s, c, sun = setup(p); cams = []
    if p.get('live'):
        q = p['live']; N = q['frames']; os.makedirs(f'{D}/{n}', exist_ok=True); hf = f'{D}/{n}/hash'; part = [int(x) for x in os.environ.get('PART', '0/1').split('/')]
        if not os.path.exists(hf) or open(hf).read() != h: [os.remove(f'{D}/{n}/{x}') for x in os.listdir(f'{D}/{n}') if x.endswith('.png')]; open(hf, 'w').write(h)
        s.render.resolution_percentage = 21 if draft else 84   # 1935 px wide: live shots need no spare room
        for i in range(N):
            e = i / max(1, N - 1); e = e * e * (3 - 2 * e) if q.get('ease', 1) else e; cams.append(aim(c, mix(q['from'], q['to'], e))); f = f'{D}/{n}/{i:04d}.png'
            if i % part[1] == part[0] and not os.path.exists(f): s.render.filepath = f; bpy.ops.render.render(write_still=True)
    else:
        cams = [aim(c, p['cam'])]; s.render.filepath = f'{D}/{n}.png'; bpy.ops.render.render(write_still=True)
        if p.get('occlude'): depth(s, c, f'{D}/{n}.depth')
    json.dump(dict(hash=h, sun=sun, w=W, h=HH, cams=cams, live=bool(p.get('live'))), open(J, 'w')); print(n, 'done', flush=True)
