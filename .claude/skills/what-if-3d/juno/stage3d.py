"""Draws the layers of a Juno film. BLENDER_PYTHON stage3d.py PROJECT ID[,ID...] [draft]   (setups come from PROJECT/setups.py: SETUPS = {id: dict})
A setup = one camera position in one place, drawn once with its depth, plus every person and prop on it as separate layers. film3d.py puts them together.
setup: set='keyshop' | function, args={}, cam=(pos, look, lens) or None, dress=function that adds things, spp, actors=[...]
actor (person): id, name, loc, turn (degrees), poses=['hands','hands>talk:6','walk:12'], faces, yaws=[0], hold=[(prop, 'L'|'R'|None, offset)], free=1 (not hidden by the place: for people who move), scale
actor (prop):   id, prop='key', loc, steps=n (prop function gets k = 0..1), free"""
import sys, os, json, math, importlib; H_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H_); P_ = os.path.abspath(sys.argv[1]); sys.path.insert(0, P_)
import squeeze
import lite, sets3d, props3d, poses3d; from lite import *; import juno; from juno import build
from cast3d import PEOPLE
from juno import FACES, POSES, head, LOOK, HZ
DRAFT = 'draft' in sys.argv; W = 640 if DRAFT else 1920; H = W * 9 // 16; SPB, SPP = (10, 6) if DRAFT else (12, 8)
[bpy.data.fonts.load(p) for p in ['/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'] if os.path.exists(p)]
MO = [None, (.030, .011, 0), (.042, .021, 1), (.046, .034, 1)]
def face_of(e, m):
    if m == 0: return e   # open faces (happy, shock, angry) stay open when nobody speaks
    n = f'{e}_{m}'
    if n not in FACES:
        q = {k: v for k, v in FACES[e].items() if k not in ('mouth', 'open', 'tick', 'teeth')}; cx = .012 if e in ('smug', 'doubt', 'calm') else 0
        w, h, t = MO[m]; z = -.117; q.update(open=[(cx - w, z + h * .35), (cx, z + h * .55), (cx + w, z + h * .35), (cx + w * .72, z - h * .55), (cx, z - h * 1.05), (cx - w * .72, z - h * .55)], teeth=t)
        FACES[n] = q
    return n
def mix(a, b, k):
    if a is None or b is None or isinstance(a, str) or isinstance(b, str): return a if k < .5 else b
    if isinstance(a, (list, tuple)): return tuple(mix(x, y, k) for x, y in zip(a, b))
    return a + (b - a) * k
_crop = lite.crop
def crop(b):   # never a picture that is too small to draw
    if b is not None: b = (min(b[0], .985), max(b[1], min(b[0], .985) + .015), min(b[2], .97), max(b[3], min(b[2], .97) + .03))
    _crop(b)
ease = lambda x: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, x)))
def foot(u, ST=.13):
    u %= 1
    if u < .5: k = u / .5; return -ST + 2 * ST * k, 0, -.28 * max(0, 1 - k / .22) + .62 * max(0, (k - .72) / .28) ** 1.4, -.012
    k = (u - .5) / .5; return ST - 2 * ST * (k * k * (3 - 2 * k)), .075 * math.sin(math.pi * k) ** 1.1, .62 * (1 - ease(k * 1.5)) - .28 * ease((k - .55) / .45), -.05 * math.sin(math.pi * k) - .012
def step_pose(base, k, n):   # one picture of a walk; the arms swing unless they carry something
    q = dict(POSES[base] if base in POSES else POSES['walk']); L = []; s = math.sin(2 * math.pi * k / n)
    for off in (0, .5): fy, fz, fp, ky = foot(k / n + off); fz = max(fz, .055 * max(0, fp) / .62); L.append(((0, ky), (0, fy, fz, fp)))
    q['leg'] = L
    if base == 'stroll': q['arm'] = [((-.128, .008, .588), (-.182, .015 + sg * .07, .480), (-.170 + .01 * sg, -.055 + sg * .11, .400 + .02 * abs(s))) for sg in (s, -s)]; q['hand'] = ['rest', 'rest']
    return q, -.016 * abs(math.cos(2 * math.pi * k / n))
def poses(p):   # 'talk' | 'hands>talk:6' | 'stroll*12' (walk cycle) | 'lift*12'
    if '*' in p: b, n = p.split('*'); n = int(n); return [(f'{b}+{k}', *step_pose(b, k, n)) for k in range(n)]
    if '>' not in p: return [(p, POSES[p], 0)]
    ab, n = p.split(':'); a, b = ab.split('>'); n = int(n); A, B = POSES[a], POSES[b]; z = [((0, 0), (0, 0, 0, 0))] * 2; return [(f'{a}-{b}-{i}', {k: mix(A.get(k, z), B.get(k, z), i / n * i / n * (3 - 2 * i / n)) for k in set(A) | set(B)}, 0) for i in range(1, n)]
def kids(o): return [o] + [x for c in o.children for x in kids(c)]
def hands_of(r):   # centre of each hand in the person's own space, left of the picture first
    bpy.context.view_layer.update(); inv = r.matrix_world.inverted(); C = [sum((inv @ o.matrix_world @ v.co for v in o.data.vertices), Vector()) / len(o.data.vertices) for o in kids(r) if o.name.startswith('hand')]; return sorted(C, key=lambda c: c.x)
def dress(r, A, U):
    if A.get('gloves'):   # worn garden gloves: only the colour of the hands changes (1 = yellow, or a colour)
        gc = A['gloves'] if isinstance(A['gloves'], str) else '#f3c21a'
        for o in kids(r):
            if o.name.startswith('hand'): o.data.materials.clear(); o.data.materials.append(cloth('wornglove' + gc, gc, kind='twill', scale=1.2, bump=.6))
    for h in A.get('hold', []):
        fn, side, off = (list(h) + [(0, 0, 0)])[:3]; g = link(bpy.data.objects.new('hold', None)); g.parent = r; C = hands_of(r); c = Vector((0, 0, U)) if side is None else C[0 if side == 'L' else -1]; g.location = c + Vector(off); (fn if callable(fn) else getattr(props3d, fn))(g, 0)
NEED = json.load(open(P_ + '/layers/need.json')) if os.path.exists(P_ + '/layers/need.json') else {}
def build_setup(sid, Q):
    D = f'{P_}/layers/{"d_" if DRAFT else ""}{sid}'; os.makedirs(D, exist_ok=True); tm = {}; NQ = NEED.get(sid); todo = lambda n: (NQ is None or n in NQ) and not os.path.exists(f'{D}/{n}.npz'); note = lambda k, t: tm.__setitem__(k, round(tm.get(k, 0) + t, 1))
    if os.path.exists(D + '/sharp') and ((NQ is not None and os.path.exists(D + '/bg.npz') and not any(todo(n) for n in NQ)) or (NQ is None and os.path.exists(D + '/ok'))): print(sid, 'kept', flush=True); return
    fn = Q['set']; raw = getattr(sets3d, fn) if isinstance(fn, str) else fn; res = {}
    def make():
        r = raw(**Q.get('args', {})); Q.get('dress') and Q['dress'](); res['c'] = Q.get('cam') or r; return res['c']
    sets3d.CUR = make; place = setup('CUR', SPB, W); cam = S.camera.data; cam.dof.aperture_fstop = Q.get('f', 2.4); S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .03; cam.dof.use_dof = False   # owner's rule: no blur
    if Q.get('focus'): cam.dof.focus_distance = Q['focus']
    bpy.context.view_layer.update(); mw = S.camera.matrix_world; fpx = cam.lens / 36 * W; json.dump(dict(pos=list(mw.translation), rot=[list(r[:3]) for r in mw][:3], f=fpx, W=W, H=H, actors={a['id']: dict(loc=a['loc'], who=a.get('name'), steps=a.get('steps', 0), prop=a.get('prop'), size=PEOPLE[a['name']].get('size', 1) if a.get('name') else 1) for a in Q['actors']}), open(D + '/setup.json', 'w'))
    tmp = D + '/t.exr'
    if not os.path.exists(D + '/bg.npz') or not os.path.exists(D + '/sharp'):
        a, t = shoot(tmp); note('place', t); cam.dof.use_dof = False; m = bpy.data.materials.new('depth'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); cd, em, ou = nt.nodes.new('ShaderNodeCameraData'), nt.nodes.new('ShaderNodeEmission'), nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(cd.outputs['View Z Depth'], em.inputs['Strength']); nt.links.new(em.outputs[0], ou.inputs[0]); vl = bpy.context.view_layer; vl.material_override = m; S.cycles.use_denoising = False; sp = S.cycles.samples; S.cycles.samples = 1; S.render.film_transparent = True; z, t = shoot(tmp); note('depth', t); vl.material_override = None; S.cycles.use_denoising = True; S.cycles.samples = sp; S.render.film_transparent = False
        d = np.where(z[..., 3] > .5, z[..., 0], 60.); squeeze.save(D + '/bg.tmp.npz', c=a[..., :3].astype('f2'), z=np.clip(d, .05, 60).astype('f2')); os.rename(D + '/bg.tmp.npz', D + '/bg.npz'); open(D + '/sharp', 'w').write('ok')
    S.cycles.samples = SPP
    def save(n, fg, b, **kw): a = fg[..., 3]; ys, xs = np.where(a > .003); x0, y0 = round(b[0] * W), max(0, min(H - fg.shape[0], H - round(b[3] * H))); y1, y2, x1, x2 = (ys.min(), ys.max() + 1, xs.min(), xs.max() + 1) if len(ys) else (0, 1, 0, 1); squeeze.save(f'{D}/{n}.tmp.npz', c=fg[y1:y2, x1:x2].astype('f2'), at=(x0 + x1, y0 + y1), **kw); os.rename(f'{D}/{n}.tmp.npz', f'{D}/{n}.npz')
    def hold(on): [setattr(o, 'is_holdout', on) for o in place]
    def hide(on): [setattr(o, 'visible_camera', not on) for o in place]
    px = lambda v: (lambda q: (q.x * W, (1 - q.y) * H))(wcv(S, S.camera, Vector(v)))
    def shadow(n, al):
        for o in al: o.visible_camera = False
        only_people(place, True); b = box_of(al, .06)
        if b[1] - b[0] > .004 and b[3] - b[2] > .004: crop(b); S.render.resolution_x, S.render.resolution_y = W // 2, H // 2; S.cycles.samples = 5; fg, t = shoot(tmp); S.cycles.samples = SPP; note('shadow', t)
        else: fg = np.zeros((2, 2, 4), 'f4')
        S.render.resolution_x, S.render.resolution_y = W, H; [setattr(o, 'is_shadow_catcher', False) for o in place]; squeeze.save(f'{D}/{n}.npz', c=fg.astype('f2'), at=(round(b[0] * W), H - round(b[3] * H)))
    for A in Q['actors']:
        pid, loc, free = A['id'], A['loc'], A.get('free'); S.render.film_transparent = True; on = hide if free else hold; ns = A.get('noshadow')
        if A.get('prop'):
            for k in range(A.get('steps', 1)):
                n = f'k{k}'
                if not todo(f'body_{pid}_{n}'): continue
                r = link(bpy.data.objects.new('prop', None)); r.location = loc; r.rotation_euler = (0, 0, math.radians(A.get('turn', 0))); r.scale = (A.get('scale', 1),) * 3; getattr(props3d, A['prop'])(r, k / max(1, A.get('steps', 1) - 1)); al = kids(r); on(True); b = box_of(al, .02); crop(b); fg, t = shoot(tmp); note('prop', t); save(f'body_{pid}_{n}', fg, b, feet=px(r.location), neck=px(r.location)); on(False)
                ns or shadow(f'shadow_{pid}_{n}', al); [bpy.data.objects.remove(o) for o in al]
            continue
        tr = math.radians(A.get('turn', 0)); lk = dict(LOOK); q = dict(PEOPLE[A['name']]); U0 = q.pop('leg', .085); lk.update(q)
        for p in A['poses']:
            for n, q_, dU in poses(p):
                if not todo(f'body_{pid}_{n}') and (ns or not todo(f'shadow_{pid}_{n}')): continue
                r = person(A['name'], q_, A['faces'][0], tr, loc) if not dU else build(q_, A['faces'][0], U0 + dU, tr, loc, look=q); dress(r, A, U0 + dU); bpy.context.view_layer.update(); al = kids(r); hd = next(o for o in al if o.name.startswith('head')); hk = kids(hd); b = box_of(al, .02); bigon = [o for o in hk if o.type == 'MESH']
                for o in bigon: o.visible_camera = False
                on(True); crop(b); fg, t = shoot(tmp); note('body', t); save(f'body_{pid}_{n}', fg, b, neck=px(hd.matrix_world.translation), feet=px(r.matrix_world.translation)); on(False)
                ns or shadow(f'shadow_{pid}_{n}', al); [bpy.data.objects.remove(o) for o in al]
        on(True); full = A.get('full_yaws', [A.get('yaws', [0])[0]] if len(A.get('yaws', [0])) > 3 else A.get('yaws', [0]))
        for e in A['faces']:
            for yaw in A.get('yaws', [0]):
                for m, bl in ((0, 0), (1, 0), (2, 0), (3, 0), (0, 1)):
                    if (m or bl) and yaw not in full: continue
                    n = f'head_{pid}_{e}_{yaw}_{"b" if bl else m}'
                    if not todo(n): continue
                    root = link(bpy.data.objects.new('r', None)); root.rotation_euler = (0, 0, tr); root.location = loc; root.scale = (lk['size'],) * 3; g = link(bpy.data.objects.new('head', None)); g.parent = root; g.location = (0, 0, HZ + U0); g.rotation_euler = (math.radians(A.get('pitch', 0)), 0, math.radians(yaw)); head(g, face_of(e, m), lk, blink=bl); al = kids(root); b = box_of(al, .008); base = f'{D}/head_{pid}_{e}_{yaw}_0.npz'
                    if (m or bl) and os.path.exists(base):   # only the mouth or the eyes change: draw that part and put it into the quiet face
                        bpy.context.view_layer.update(); X, Z = ((-.165, .165), (-.100, .100)) if bl else ((-.100, .100), (-.205, -.055)); pr = [wcv(S, S.camera, g.matrix_world @ Vector((x, -math.sqrt(max(1e-4, .172 ** 2 - x * x * .9 - z * z * .9)) if abs(x) < .16 else -.02, z))) for x in np.linspace(*X, 9) for z in np.linspace(*Z, 7)]; b2 = (max(b[0], min(p.x for p in pr)), min(b[1], max(p.x for p in pr)), max(b[2], min(p.y for p in pr)), min(b[3], max(p.y for p in pr))); crop(b2); fg, t = shoot(tmp); note('part', t)
                        q0 = np.load(base); c = q0['c'].astype('f4'); ax, ay = q0['at']; x0, y0 = round(b2[0] * W) - ax, max(0, min(H - fg.shape[0], H - round(b2[3] * H))) - ay; h_, w_ = fg.shape[:2]; u0, v0, u1, v1 = max(0, x0), max(0, y0), min(c.shape[1], x0 + w_), min(c.shape[0], y0 + h_); k = max(2, W // 240)
                        yy, xx = np.mgrid[0:h_, 0:w_]; mk = np.clip(np.minimum(np.minimum(xx, w_ - 1 - xx), np.minimum(yy, h_ - 1 - yy)) / k, 0, 1)[..., None]; part = np.s_[v0 - y0:v1 - y0, u0 - x0:u1 - x0]
                        if v1 > v0 and u1 > u0: c[v0:v1, u0:u1] = c[v0:v1, u0:u1] * (1 - mk[part]) + fg[part] * mk[part]   # nothing to do when the head is outside the picture
                        squeeze.save(f'{D}/{n}.tmp.npz', c=c.astype('f2'), at=q0['at']); os.rename(f'{D}/{n}.tmp.npz', f'{D}/{n}.npz'); [bpy.data.objects.remove(o) for o in al]; continue
                    crop(b); fg, t = shoot(tmp); note('head', t); save(n, fg, b); [bpy.data.objects.remove(o) for o in al]
        on(False)
    crop(None); S.render.film_transparent = False; open(D + '/ok', 'w').write('ok'); print(sid, 'done', tm, flush=True)
if __name__ == '__main__':
    import glob; ALL = {}; [ALL.update(importlib.import_module(os.path.basename(f)[:-3]).SETUPS) for f in sorted(glob.glob(P_ + '/setups*.py'))]
    if sys.argv[2] == 'list':
        json.dump({k: [dict({x: a[x] for x in ('id', 'name', 'prop', 'steps', 'faces', 'yaws', 'full_yaws', 'noshadow') if x in a}, frames=[n for p in a.get('poses', []) for n, *_ in poses(p)]) for a in q['actors']] for k, q in ALL.items()}, open(P_ + '/layers/setups.json', 'w')); sys.exit()
    for sid in sys.argv[2].split(','):
        try: build_setup(sid, ALL[sid])
        except Exception: import traceback; print('ERROR', sid, traceback.format_exc()[-900:], flush=True)
