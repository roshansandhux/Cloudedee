"""fly.py PROJECT NAME ... [--draft] : shots where the camera really travels through the set (drone, crane, orbit, tracking, dolly).
Plate: {set, opts, sun, fly:{cams:[{pos,look,lens}, ...], ease:1|0|'in'|'out', frames (film.js fills it in)}} . The path goes smoothly through all cams.
Blender paints only a few pictures on the path ("keys", chosen by itself). Every film frame (60 a second) is built from the exact 3D shape of the set plus the keys, so near and far things slide past each other as in a real move.
-> out/plates/NAME/00000.jpg ... , NAME.json (one camera per frame), with occlude also NAME/00000.dep (distance in cm, 16 bit, a third of the size)"""
import sys, os, json, math, hashlib, ctypes, subprocess, tempfile, time
_n = [a for a in sys.argv[2:] if not a.startswith('--')]; H0 = os.path.dirname(os.path.abspath(__file__)); _av = sys.argv; sys.argv = [_av[0], _av[1], '__none__'] + (['--draft'] if '--draft' in _av else [])
exec(compile(open(H0 + '/plates.py').read(), H0 + '/plates.py', 'exec'))   # same sets, light and colours as the still plates
sys.argv = _av; import mathutils
so = os.path.join(tempfile.gettempdir(), 'whatif_fly_' + hashlib.md5(open(H0 + '/fly.c').read().encode()).hexdigest()[:10] + '.so')
if not os.path.exists(so): t = f'{so}.{os.getpid()}'; subprocess.run(['gcc', '-O3', '-ffast-math', '-march=native', '-fopenmp', '-shared', '-fPIC', '-o', t, H0 + '/fly.c', '-lm'], check=True); os.replace(t, so)
os.environ.setdefault('OMP_NUM_THREADS', os.environ.get('THREADS', '2')); X = ctypes.CDLL(so); X.warp.restype = ctypes.c_double; FP = np.ctypeslib.ndpointer
X.raster.argtypes = [FP('f4'), ctypes.c_long, FP('f8'), ctypes.c_double, ctypes.c_int, ctypes.c_int, FP('f4')]; X.slope.argtypes = [FP('f4'), ctypes.c_int, ctypes.c_int, FP('f4')]
X.warp.argtypes = [FP('f4'), ctypes.c_int, ctypes.c_int, ctypes.c_int, FP('f8'), ctypes.c_int, FP('f8'), FP('f4'), FP('f4'), ctypes.c_void_p, ctypes.c_int, ctypes.c_int, FP('f8'), ctypes.c_void_p, ctypes.c_int]
FW, FH = (640, 360) if draft else (1920, 1080); MAXK = 6
def tris():
    dg = bpy.context.evaluated_depsgraph_get(); out = []; seen = {}
    for i in dg.object_instances:
        o = i.object
        if o.type not in ('MESH', 'CURVE', 'FONT', 'SURFACE'): continue
        k = o.data.name if o.type == 'MESH' and not o.modifiers else None
        if k and k in seen: v = seen[k]
        else:
            me = o.to_mesh(); me.calc_loop_triangles(); co = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); ix = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', ix); v = co.reshape(-1, 3)[ix]; o.to_mesh_clear()
            if k: seen[k] = v
        M = np.array(i.matrix_world, 'f4'); out.append(v @ M[:3, :3].T + M[:3, 3])
    return np.ascontiguousarray(np.concatenate(out).reshape(-1, 9), 'f4')
def path(q, N):
    C = q['cams']; n = len(C); get = lambda i, k: np.array(C[max(0, min(n - 1, i))][k] if k != 'lens' else [C[max(0, min(n - 1, i))].get('lens', 35)], float); r = []; E = q.get('ease', 1)
    d = [0]; [d.append(d[-1] + max(.05, np.linalg.norm(get(i + 1, 'pos') - get(i, 'pos')) + .5 * np.linalg.norm(get(i + 1, 'look') - get(i, 'look')))) for i in range(n - 1)]; d = [x / d[-1] for x in d]   # even speed between the points
    for f in range(N):
        t = f / max(1, N - 1); e = {0: t, 1: .82 * (t * t * (3 - 2 * t)) + .18 * t, 'in': .15 * t + .85 * t * t, 'out': 1 - (.15 * (1 - t) + .85 * (1 - t) ** 2)}[E]; i = max(0, min(n - 2, sum(x <= e for x in d) - 1)); u = (e - d[i]) / (d[i + 1] - d[i]); k = {}
        for a in ('pos', 'look', 'lens'):
            p1, p2 = get(i, a), get(i + 1, a); h = d[i + 1] - d[i]; m1 = (p2 - get(i - 1, a)) / (d[i + 1] - d[i - 1]) * h if i > 0 else (p2 - p1); m2 = (get(i + 2, a) - p1) / (d[i + 2] - d[i]) * h if i + 2 < n else (p2 - p1); v = (2 * u**3 - 3 * u**2 + 1) * p1 + (u**3 - 2 * u**2 + u) * m1 + (3 * u**2 - 2 * u**3) * p2 + (u**3 - u**2) * m2; k[a] = v.tolist() if a != 'lens' else float(v[0])
        r.append(k)
    return r
def matrix(c, k): c.data.dof.use_dof = False; a = aim(c, k); return np.array(a['m'], float), a['f']
flat = lambda m, f, w: np.append(m.ravel(), f * w / W)
src2 = src + open(H0 + '/fly.py').read() + open(H0 + '/fly.c').read()
def make(n, p):
    q = p['fly']; N = q['frames']; h = hashlib.md5((json.dumps(p, sort_keys=True) + src2 + str(draft)).encode()).hexdigest(); J = f'{D}/{n}.json'; F = f'{D}/{n}'; t0 = time.time()
    if os.path.exists(J) and json.load(open(J)).get('hash') == h and os.path.exists(f'{F}/{N-1:05d}.jpg'): print(n, 'kept', flush=True); return
    s, c, sun = setup(p); T = tris(); P_ = path(q, N); C = [matrix(c, k) for k in P_]; w4, h4 = FW // 3, FH // 3; os.makedirs(F, exist_ok=True); [os.remove(f'{F}/{x}') for x in os.listdir(F) if x[0] != 'k']
    def ras(i, w, hh): d = np.empty((hh, w), 'f4'); X.raster(T, len(T), np.ascontiguousarray(C[i][0].ravel()), C[i][1] * w / W, w, hh, d); return d
    def sl(d): g = np.empty_like(d); X.slope(d, d.shape[1], d.shape[0], g); return g
    # choose the keys: start with both ends, add the worst covered moment until nearly everything is covered
    probe = sorted(set(np.linspace(0, N - 1, 17).astype(int).tolist())); dq = {i: ras(i, w4, h4) for i in probe}; gq = {i: sl(dq[i]) for i in probe}; keys = [0, N - 1] if N > 1 else [0]; lim = q.get('hole', .015)
    while len(keys) < q.get('keys', MAXK):
        kc = np.concatenate([flat(*C[k], w4) for k in keys]); kd = np.stack([dq[k] for k in keys]); kg = np.stack([gq[k] for k in keys]); b = [(X.warp(dq[i], w4, h4, 1, flat(*C[i], w4), len(keys), kc, kd, kg, None, w4, h4, np.ones(len(keys)), None, 2), i) for i in probe if i not in keys]; m = max(b) if b else (0, 0)
        if m[0] < lim and len(keys) >= 2 and not (sum(x for x, _ in b) / len(b) > lim * .6): break
        keys = sorted(keys + [m[1]])
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = FW, FH, 100; pics = []; sig = hashlib.md5((json.dumps({k: v for k, v in p.items() if k not in ('fly', 'occlude')}, sort_keys=True) + src + str(draft)).encode()).hexdigest()[:8]
    for k in keys:
        f = f'{F}/k{sig}_' + hashlib.md5(json.dumps([[round(x, 4) for x in P_[k][a]] for a in ('pos', 'look')] + [round(P_[k]['lens'], 3)]).encode()).hexdigest()[:10] + '.png'
        if not os.path.exists(f): matrix(c, P_[k]); s.render.filepath = f; bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(f); a = np.empty(FW * FH * 4, 'f4'); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_get(a); pics.append((a.reshape(FH, FW, 4)[::-1, :, :3] * 255 + .5).astype('u1')); bpy.data.images.remove(im)
    t1 = time.time(); kp = np.ascontiguousarray(np.stack(pics)); kd = np.stack([ras(k, FW, FH) for k in keys]); kg = np.stack([sl(d) for d in kd]); kc = np.concatenate([flat(*C[k], FW) for k in keys]); out = np.empty((FH, FW, 3), 'u1'); worst = 0; SS = 1 if draft else 2
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{FH}', '-r', '60', '-i', '-', '-c:v', 'mjpeg', '-q:v', '2', '-pix_fmt', 'yuvj444p', '-start_number', '0', f'{F}/%05d.jpg'], stdin=subprocess.PIPE)
    for i in range(N):
        d = ras(i, FW * SS, FH * SS); g = [k for k in keys if k <= i]; b = [k for k in keys if k >= i]; pri = np.full(len(keys), 2e-4)   # far keys only fill holes
        a_, b_ = keys.index(g[-1]), keys.index(b[0]); u = 0 if a_ == b_ else (i - keys[a_]) / (keys[b_] - keys[a_]); u = u * u * (3 - 2 * u); pri[a_] = max(1 - u, .002); pri[b_] = max(u, .002) if a_ != b_ else 1
        worst = max(worst, X.warp(d, FW, FH, SS, flat(*C[i], FW), len(keys), kc, kd, kg, kp.ctypes.data, FW, FH, pri, out.ctypes.data, 1)); ff.stdin.write(out.tobytes())
        if p.get('occlude'): e = d[SS::3 * SS, SS::3 * SS]; np.where(e > 0, np.minimum(65000, 100 / np.maximum(e, 1e-4)), 65535).astype('u2').tofile(f'{F}/{i:05d}.dep')
    ff.stdin.close(); ff.wait(); json.dump(dict(hash=h, sun=sun, w=W, h=HH, cams=[dict(m=C[i][0].tolist(), f=C[i][1]) for i in range(N)], fly=True, keys=keys), open(J, 'w')); print(n, 'done', f'{N} frames, {len(keys)} keys {keys}, holes {worst*100:.2f}%, {len(T)//1000}k triangles, keys {t1-t0:.0f} s, frames {time.time()-t1:.0f} s', flush=True)
for n in _n: make(n, L[n])
