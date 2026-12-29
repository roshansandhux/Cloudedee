"""Which layers do the cuts really use? python3 need.py PROJECT [draft] -> layers/need.json {setup: [names]}. draw.sh runs it, so nothing is drawn for nothing."""
import sys, os, json, glob, importlib, types, numpy as np
P = os.path.abspath(sys.argv[1]); os.environ.setdefault('STOP', 'p14>'); H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [P, H]
ST = json.load(open(P + '/layers/setups.json'))
import film3d; NEED = {}; MISS = set()
class Names:
    def __init__(s, n): s.n = n
    def __iter__(s): return iter(s.n)
class Fake:
    def __init__(s, sid):
        s.sid = sid; NEED.setdefault(sid, set()); N = set(); s.J = dict(f=40., W=64, H=36, actors={}); s.C = np.zeros(3); s.R = np.eye(3); s.bg = np.zeros((36, 64, 3), 'f4'); s.z = np.ones((36, 64), 'f4'); s.L = {}
        for a in ST[sid]:
            i = a['id']; s.J['actors'][i] = dict(loc=[0, 0, -2], who=a.get('name'), steps=a.get('steps', 1), prop=a.get('prop'), size=1)
            if a.get('prop'): N |= {f'body_{i}_k{k}' for k in range(a.get('steps', 1))}; continue
            N |= {f'body_{i}_{p}' for p in a['frames']}; ys = a.get('yaws', [0]); full = a.get('full_yaws', [ys[0]] if len(ys) > 3 else ys)
            N |= {f'head_{i}_{e}_{y}_{m}' for e in a['faces'] for y in ys for m in ('0', '1', '2', '3', 'b') if m == '0' or y in full}
        s.all = N; s.names = {n + '.npz' for n in N}
    def has(s, n): return n.startswith('shadow_') or n in s.all
    def __call__(s, n):
        n.startswith('shadow_') or n in s.all or MISS.add(f'{s.sid}: no {n}'); NEED[s.sid].add(n); return dict(c=np.zeros((2, 2, 4), 'f4'), at=np.zeros(2), feet=np.zeros(2), neck=np.zeros(2))
    def eye(s, p): return np.array([0, 0, 2.])
import shots; C = film3d.timeline(shots.CUTS); film3d.put = lambda *a: None; F = {}; film3d.layers = lambda sid: F.setdefault(sid, Fake(sid)); film3d.cv2.warpAffine = lambda o, *a, **k: o; film3d.cv2.blur = lambda o, b: o; bad = 0
class RM:
    gx = np.zeros((36, 64), 'f4')
film3d.frame.gx, film3d.frame.gy = np.meshgrid(np.arange(64, dtype='f4'), np.arange(36, dtype='f4')); film3d.cv2.remap = lambda a, *b, **k: a if a.ndim == 3 else np.ones((18, 32), 'f4')
for c in C:
    c['dust'] = 0
    if c['s'] not in ST: print('NO SETUP', c['s'], c['at']); bad = 1; continue
    if c is C[-1]: c['t1'] = min(c['t1'], c['t0'] + 6)
    for i in range(round(c['t0'] * 60), round(c['t1'] * 60), 1): film3d.frame(c, i / 60)
assert not MISS, 'missing:\n' + '\n'.join(sorted(MISS))
for s, a in ST.items():   # every spoken or blinking face also needs its quiet version (it is the base picture)
    if s in NEED: NEED[s] |= {n.rsplit('_', 1)[0] + '_0' for n in NEED[s] if n.startswith('head_')}; NEED[s] -= {n for n in NEED[s] if n.startswith('shadow_') and any(a['id'] == n.split('_')[1] and a.get('noshadow') for a in ST[s])}
json.dump({k: sorted(v) for k, v in NEED.items()}, open(P + '/layers/need.json', 'w')); print('positions', len(NEED), 'layers', sum(map(len, NEED.values())), 'instead of', sum(len(Fake(s).all) * 1 for s in NEED), 'not used:', ' '.join(s for s in ST if s not in NEED))
