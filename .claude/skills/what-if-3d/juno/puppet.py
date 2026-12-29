"""Layers for the light 3D method: puppet.py SPEC.json OUTDIR. The place is drawn once; every person gets a shadow, bodies (one per step of a gesture) and heads (face x mouth x blink).
SPEC: {"set":"keyshop","W":1920,"spp":24,"people":[{"id":"j","name":"juno","loc":[0,0,0],"turn":10,"poses":["onehand","onehand>talk:6"],"faces":["smug"],"yaws":[0]}]}. play.py puts the layers together. Finished layers are kept."""
import sys, os, json, math, copy; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lite; from lite import *; import juno
from cast3d import PEOPLE
from juno import FACES, POSES, head, LOOK, HZ
SP, D = json.load(open(sys.argv[1])), sys.argv[2]; os.makedirs(D, exist_ok=True); W, spp = SP.get('W', 1280), SP.get('spp', 16); H = W * 9 // 16
MO = [None, (.030, .011, 0), (.042, .021, 1), (.046, .034, 1)]   # mouths: closed, small, middle, wide (half width, half height, teeth)
def face_of(e, m):   # the same face with another mouth
    if m == 0 and 'mouth' in FACES[e]: return e
    n = f'{e}_{m}'
    if n not in FACES:
        q = {k: v for k, v in FACES[e].items() if k not in ('mouth', 'open', 'tick', 'teeth')}; cx = .012 if e in ('smug', 'doubt', 'calm') else 0
        if m == 0: q['mouth'] = [(cx - .034, -.116), (cx, -.121 if e == 'happy' else -.117), (cx + .034, -.116)]
        else: w, h, t = MO[m]; z = -.117; q.update(open=[(cx - w, z + h * .35), (cx, z + h * .55), (cx + w, z + h * .35), (cx + w * .72, z - h * .55), (cx, z - h * 1.05), (cx - w * .72, z - h * .55)], teeth=t)
        FACES[n] = q
    return n
def mix(a, b, k):   # a pose between two poses
    if a is None or b is None or isinstance(a, str) or isinstance(b, str): return a if k < .5 else b
    if isinstance(a, (list, tuple)): return tuple(mix(x, y, k) for x, y in zip(a, b))
    return a + (b - a) * k
def poses(p):
    if '>' not in p: return [(p, p)]
    ab, n = p.split(':'); a, b = ab.split('>'); n = int(n); A, B = POSES[a], POSES[b]; return [(f'{a}-{b}-{i}', {k: mix(A[k], B[k], i / n * i / n * (3 - 2 * i / n)) for k in A if k in B}) for i in range(1, n)]
def kids(o): return [o] + [x for c in o.children for x in kids(c)]
def save(n, fg, b, **kw): a = fg[..., 3]; ys, xs = np.where(a > .003); x0, y0 = round(b[0] * W), max(0, min(H - fg.shape[0], H - round(b[3] * H))); y1, y2, x1, x2 = (ys.min(), ys.max() + 1, xs.min(), xs.max() + 1) if len(ys) else (0, 1, 0, 1); np.savez_compressed(f'{D}/{n}.tmp.npz', c=fg[y1:y2, x1:x2].astype('f2'), at=(x0 + x1, y0 + y1), **kw); os.rename(f'{D}/{n}.tmp.npz', f'{D}/{n}.npz')
def todo(n): return not os.path.exists(f'{D}/{n}.npz')
place = setup(SP['set'], spp, W); S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .04; tm = {}
if not os.path.exists(D + '/bg.npy'): a, t = shoot(D + '/t.exr'); np.save(D + '/bg.npy', a[..., :3]); tm['place'] = t
def hold(on): [setattr(o, 'is_holdout', on) for o in place]
def note(k, t): tm.setdefault(k, []).append(round(t, 1)) if k != 'place' else None
for P in SP['people']:
    pid, tr, loc = P['id'], math.radians(P.get('turn', 0)), P['loc']; pl = [x for p in P['poses'] for x in poses(p)]; S.render.film_transparent = True
    ppos = None
    for n, q in pl:
        if not todo(f'body_{pid}_{n}') and not todo(f'shadow_{pid}_{n}'): continue
        r = person(P['name'], q, P['faces'][0], tr, loc); bpy.context.view_layer.update(); al = kids(r); hd = next(o for o in al if o.name.startswith('head')); hk = kids(hd); b = box_of(al, .02)
        for o in hk: o.visible_camera = False
        hold(True); crop(b); fg, t = shoot(D + '/t.exr'); note('body', t); piv = wcv(S, S.camera, hd.matrix_world.translation); ft = wcv(S, S.camera, r.matrix_world.translation); save(f'body_{pid}_{n}', fg, b, neck=(piv.x * W, (1 - piv.y) * H), feet=(ft.x * W, (1 - ft.y) * H)); hold(False)
        if todo(f'shadow_{pid}_{n}'):   # shadows need no detail: half size, soft
            for o in al: o.visible_camera = False
            only_people(place, True); b = box_of(al, .06); crop(b); S.render.resolution_x, S.render.resolution_y = W // 2, H // 2; fg, t = shoot(D + '/t.exr'); note('shadow', t); S.render.resolution_x, S.render.resolution_y = W, H; [setattr(o, 'is_shadow_catcher', False) for o in place]
            np.savez_compressed(f'{D}/shadow_{pid}_{n}.npz', c=fg.astype('f2'), at=(round(b[0] * W), H - round(b[3] * H)))
        for o in al: bpy.data.objects.remove(o)
    hold(True); lk = dict(LOOK); q = dict(PEOPLE[P['name']]); U = q.pop('leg', .085); lk.update(q)
    for e in P['faces']:
        for yaw in P.get('yaws', [0]):
            for m, bl in ((0, 0), (1, 0), (2, 0), (3, 0), (0, 1)):
                n = f'head_{pid}_{e}_{yaw}_{"b" if bl else m}'
                if not todo(n): continue
                root = link(bpy.data.objects.new('r', None)); root.rotation_euler = (0, 0, tr); root.location = loc; root.scale = (lk['size'],) * 3; g = link(bpy.data.objects.new('head', None)); g.parent = root; g.location = (0, 0, HZ + U); g.rotation_euler = (0, 0, math.radians(yaw)); head(g, face_of(e, m), lk, blink=bl); al = kids(root); b = box_of(al, .008); crop(b); fg, t = shoot(D + '/t.exr'); note('head', t); save(n, fg, b)
                for o in al: bpy.data.objects.remove(o)
    hold(False)
print('LAYERS', tm)
