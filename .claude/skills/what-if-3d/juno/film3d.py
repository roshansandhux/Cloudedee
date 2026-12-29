"""Puts the layers of stage3d.py together as a film. python3 film3d.py PROJECT video [N] [draft] | still OUT.jpg t1,t2,... [draft] | list
PROJECT/shots.py: CUTS = [cut('a01', 's01', cam=[[t, right, forward, up, zoom, x, y], ...], j=dict(pose=[[t, name]], face=.., yaw=.., path=[[t, x, y, z]]), ...)]
Times: 'a01' = start of the line, 'a01>' = its end, 'a01@word' (#2 = second one), +/- seconds. Mouths follow vo.wav by themselves: the speaker of a line moves his mouth in every cut that shows him."""
import sys, os, re, json, math, subprocess, numpy as np, cv2, soundfile as sf
cv2.setNumThreads(1); P = os.path.abspath(sys.argv[1]); DRAFT = 'draft' in sys.argv; sys.path[:0] = [P, os.path.dirname(os.path.abspath(__file__))]; FPS = 30 if DRAFT else 60
TM = json.load(open(P + '/timings.json')); LN = {l['id']: l for l in TM['lines']}; END = TM['voice']; norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def w(t):
    if not isinstance(t, str): return float(t)
    m = re.match(r'^([a-z]\d\d)(?:@([a-z0-9]+)(?:#(\d+))?)?(>)?([+-][\d.]+)?$', t); assert m, 'time? ' + t; l = LN[m[1]]; o = float(m[5] or 0)
    if m[2]: q = [x for x in l['words'] if norm(x[0]) == m[2]]; assert len(q) >= int(m[3] or 1), 'no word ' + t; return q[int(m[3] or 1) - 1][2 if m[4] else 1] + o
    return l['end' if m[4] else 'start'] + o
_v = {}
def env(who, t):   # loudness of a speaker's voice now, 0..1
    if not _v:
        y, sr = sf.read(P + '/vo.wav', dtype='float32'); n = sr // 60; k = len(y) // n; e = np.sqrt((y[:k * n].reshape(k, n) ** 2).mean(1)); e = np.convolve(e, [.25, .5, .25], 'same'); _v['e'] = e; _v['l'] = [(l['who'], l['start'], l['end'], max(1e-4, np.percentile(e[int(l['start'] * 60):int(l['end'] * 60) + 1], 92))) for l in TM['lines']]
    for s, a, b, p in _v['l']:
        if s == who and a - .02 <= t < b: i = int(t * 60 / 4.5) * 4.5; return min(1., float(_v['e'][min(len(_v['e']) - 1, int(i)):int(i) + 5].mean()) / p)
    return None
class Layers:
    def __init__(s, sid):
        s.D = f'{P}/layers/{"d_" if DRAFT else ""}{sid}'; s.J = json.load(open(s.D + '/setup.json')); z = np.load(s.D + '/bg.npz'); s.bg = z['c'].astype('f4'); iz = 1 / z['z'].astype('f4'); W_ = iz.shape[1]; q = max(1, W_ // 480); m = cv2.resize(iz, (iz.shape[1] // q, iz.shape[0] // q), interpolation=cv2.INTER_AREA); m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (23, 23))); s.z = 1 / cv2.resize(cv2.GaussianBlur(m, (0, 0), 17), (W_, iz.shape[0]), interpolation=cv2.INTER_LINEAR); s.L = {}; s.R = np.array(s.J['rot'], 'f8'); s.C = np.array(s.J['pos'], 'f8'); s.names = set(os.listdir(s.D))
        raw = z['z'].astype('f4'); hh, ww = raw.shape; yy, xx = np.mgrid[0:hh, 0:ww].astype('f4'); f_ = s.J['f']; r = np.array(s.J['rot'], 'f4')[2]; hi = s.J['pos'][2] + raw * (r[0] * (xx - ww / 2) / f_ - r[1] * (yy - hh / 2) / f_ - r[2]); s.ground = cv2.GaussianBlur((hi < .06).astype('f4'), (0, 0), max(.6, ww / 1600))
    def has(s, n): return n + '.npz' in s.names
    def __call__(s, n):
        if n not in s.L: z = np.load(f'{s.D}/{n}.npz'); s.L[n] = {k: z[k].astype('f4') for k in z.files}
        return s.L[n]
    def eye(s, p): q = s.R.T @ (np.array(p, 'f8') - s.C); return np.array([q[0], -q[1], -q[2]])   # right, down, forward
CACHE = {}   # the depth is softened, so thin things bend a little and never tear
def layers(sid):
    if sid not in CACHE:
        while len(CACHE) > 2: CACHE.pop(next(iter(CACHE)))
        CACHE[sid] = Layers(sid)
    return CACHE[sid]
def soft(z, H):
    if 'f' not in z:
        c = z['c']; h, w_ = c.shape[:2]; r = lambda n: np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / max(1, n * .16), 0, 1); a, b = r(h), r(w_); b = b * b * (3 - 2 * b); a = a * a * (3 - 2 * a); z['at'][1] + 2 * h >= H - 4 and a.__setitem__(slice(h // 2, None), 1); z['c'] = cv2.GaussianBlur(c, (0, 0), 1.2) * (a[:, None] * b[None])[..., None].astype('f4'); z['f'] = 1
    return z
def put(o, c, M, op=1.):
    H, W = o.shape[:2]; h, w_ = c.shape[:2]; q = np.array([[0, 0, 1], [w_, 0, 1], [0, h, 1], [w_, h, 1]], 'f8') @ M.T; x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [W, H])
    if x1 <= x0 or y1 <= y0: return
    N = np.array(M, 'f8'); N[:, 2] -= (x0, y0); f = cv2.warpAffine(c, N, (int(x1 - x0), int(y1 - y0)), flags=cv2.INTER_LINEAR); f = f if op == 1 else f * op; r = o[y0:y1, x0:x1]; r *= 1 - f[..., 3:]; r += f[..., :3]
at = lambda K, t: [x for x in K if x[0] <= t + 1e-6][-1] if K[0][0] <= t + 1e-6 else K[0]
def smooth(K, t, lin=False):
    if t <= K[0][0]: return np.array(K[0][1:], 'f8')
    for a, b in zip(K, K[1:]):
        if t < b[0]: k = (t - a[0]) / (b[0] - a[0]); k = k if lin else k * k * (3 - 2 * k); return np.array(a[1:], 'f8') * (1 - k) + np.array(b[1:], 'f8') * k
    return np.array(K[-1][1:], 'f8')
def cut(at_, setup_, cam=None, **kw):
    q = dict(at=at_, s=setup_, cam=cam or [[0, 0, 0, 0, 1.05, .5, .5]], who={}); [q['who'].__setitem__(k, v) if isinstance(v, dict) else q.__setitem__(k, v) for k, v in kw.items()]; return q
def frame(C, t):   # t = film time
    G = layers(C['s']); H, W = G.bg.shape[:2]; f = G.J['f']; T = t - C['t0']; u = lambda K: [[w(k[0]) - C['t0'] if isinstance(k[0], str) else k[0]] + list(k[1:]) for k in K]
    if 'K' not in C: C['K'] = {i: {k: (u(v) if isinstance(v, list) and k in ('pose', 'face', 'yaw', 'path', 'blink_', 'step', 'show') else v) for k, v in q.items()} for i, q in C['who'].items()}; C['cam_'] = [(k + [1.05, .5, .5][len(k) - 4:]) if len(k) < 7 else k for k in u(C['cam'])]
    dr, df, du, zm, cx, cy = smooth(C['cam_'], T, C.get('lin')); hh = C.get('hand', 1.) * .004; dr += hh * math.sin(t * 1.1) + hh * .5 * math.sin(t * 2.3 + 1); du += hh * .7 * math.sin(t * 1.37 + 2); d = np.array([dr, -du, df]); mid = np.array([W / 2, H / 2])
    proj = lambda e: mid + f * e[:2] / e[2]; bg = G.bg.copy(); acts = []
    for i in C.get('order', list(G.J['actors'])):
        A = G.J['actors'][i]; q = C['K'].get(i, {}); 
        if q.get('hide') or (q.get('show') and not at(q['show'], T)[1]): continue
        e0 = G.eye(A['loc']); p1 = smooth(q['path'], T, q.get('lin', True)) if q.get('path') else np.array(A['loc'], 'f8'); e1 = G.eye(p1) - d; e1[2] = max(.15, e1[2])
        if A['prop']: n = A['steps']; k = (smooth(q['step'], T, True)[0] if q.get('step') else 0) * (n - 1); ps = f'k{int(round(k))}'
        else:
            t0, ps = at(q.get('pose') or [[0, None]], T)[:2]
            if ps is None: ps = next(n[len(f'body_{i}_'):-4] for n in sorted(G.names) if n.startswith(f'body_{i}_'))
            if '>' in ps: ab, n = ps.split(':'); a, b = ab.split('>'); n = int(n); s_ = int((T - t0) * 30); ps = b if s_ + 1 >= n else f'{a}-{b}-{s_ + 1}'
            if '*' in ps: b, n = ps.split('*'); n = int(n); ps = f'{b}+{int((T - t0) * n * q.get("pace", 1.1)) % n}'
        acts.append((e1[2], i, A, q, ps, e0, e1))
        if G.has(f'shadow_{i}_{ps}'):   # shadows lie in the place, so they move with it
            s = soft(G(f'shadow_{i}_{ps}'), H); e2 = G.eye(p1); k = e0[2] / e2[2]; sh = proj(e2) - proj(e0) * k; M_ = np.array([[2 * k, 0, s['at'][0] * k + sh[0]], [0, 2 * k, s['at'][1] * k + sh[1]]])
            if q.get('path') and A['who'] and hasattr(G, 'ground'):   # somebody who walks: his shadow stays on the ground, it never climbs along on things he has passed
                if 'g' not in s: h_, w2 = s['c'].shape[:2]; gx, gy = (np.arange(w2) * 2 + int(s['at'][0])).clip(0, W - 1), (np.arange(h_) * 2 + int(s['at'][1])).clip(0, H - 1); g = G.ground[np.ix_(gy, gx)]; a = s['c'] * g[..., None]; n = cv2.GaussianBlur(cv2.erode(g, np.ones((max(3, W // 200),) * 2)), (0, 0), W / 55); s['g'] = (a * np.clip((n - .50) / .45, 0, 1)[..., None]).astype('f4')
                keep = bg.copy(); put(bg, s['g'], M_); bg[:] = keep + (bg - keep) * G.ground[..., None]
            else: put(bg, s['c'], M_)
    # the camera really moves: every point of the place slides by its own depth
    if 'gx' not in frame.__dict__ or frame.gx.shape != (H, W): frame.gx, frame.gy = np.meshgrid(np.arange(W, dtype='f4'), np.arange(H, dtype='f4'))
    if abs(d).max() > 1e-5:
        sx, sy = frame.gx[::2, ::2], frame.gy[::2, ::2]; X, Y = sx, sy
        for _ in range(5): Z = np.maximum(cv2.remap(G.z, X, Y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE), .2); k = (Z - d[2]) / Z; X = (mid[0] + (sx - mid[0]) * k + f * d[0] / Z).astype('f4'); Y = (mid[1] + (sy - mid[1]) * k + f * d[1] / Z).astype('f4')
        o = cv2.remap(bg, cv2.resize(X, (W, H)), cv2.resize(Y, (W, H)), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    else: o = bg
    for _, i, A, q, ps, e0, e1 in sorted(acts, key=lambda a: -a[0] - (a[3].get('top', 0) and -99)):
        k = e0[2] / e1[2]; p0, p1 = proj(e0), proj(e1); B = G(f'body_{i}_{ps}'); ph = sum(map(ord, i + (A['who'] or ''))); op = 1.
        if A['prop']: put(o, B['c'], np.array([[k, 0, p1[0] + (B['at'][0] - p0[0]) * k], [0, k, p1[1] + (B['at'][1] - p0[1]) * k]])); continue
        who = q.get('voice', A['who']); v = None if q.get('mute') else env(who, t); live = v is not None; v = v or 0.; m = q.get('mouth') if q.get('mouth') is not None else (0 if v < .16 else 1 if v < .42 else 2 if v < .80 else 3); talk = min(1, v * 1.5); br = math.sin(t * 2.1 + ph); sy = 1 + .0045 * br; sw = .006 * math.sin(t * 1.3 + ph) + q.get('lean', 0); shake = q.get('shake', 0) * math.sin(t * 47)
        fx, fy = B['feet']; Q = np.array([[k, -sw * k, 0], [0, sy * k, 0]]); Q[:, 2] = p1 - Q[:, :2] @ [fx, fy] + [shake * W / 1280, 0]
        M = Q.copy(); M[:, 2] += Q[:, :2] @ B['at']; put(o, B['c'], M)
        e = at(q.get('face') or [[0, None]], T)[1] or next(n for n in sorted(G.names) if n.startswith(f'head_{i}_')).split('_')[2]; ys = sorted({int(n.split('_')[3]) for n in G.names if n.startswith(f'head_{i}_{e}_')}); yk = q.get('yaw') or [[0, min(ys, key=abs)]]; a = [x for x in yk if x[0] <= T + 1e-6] or [yk[0]]; y1 = a[-1][1]; y0 = a[-2][1] if len(a) > 1 else y1; kk = min(1, (T - a[-1][0]) / .22); kk = kk * kk * (3 - 2 * kk); yaw = min(ys, key=lambda x: abs(x - (y0 + (y1 - y0) * kk))); m = 1 if live and m == 0 and e in ('happy', 'shock', 'angry') else m
        bt = (t + ph * .37) % 3.1; bl = bt < .12 and not q.get('noblink')
        n = f'head_{i}_{e}_{yaw}_{"b" if bl and not m else m}'; n = n if G.has(n) else f'head_{i}_{e}_{yaw}_0'; h = G(n)
        nx, ny = Q[:, :2] @ B['neck'] + Q[:, 2]; hy = h['at'][1] + h['c'].shape[0] / 2; an = (.030 * math.sin(t * 5.3 + ph) + .018 * math.sin(t * 8.1)) * talk + .012 * math.sin(t * 1.7 + ph) + q.get('tilt', 0); hs = h['c'].shape[0] * k; dy = -.012 * hs * abs(math.sin(t * 6.1 + ph)) * talk
        if q.get('nod'): dy += .03 * hs * max(0, math.sin((T - w(q['nod']) + (C['t0'] if isinstance(q['nod'], str) else 0)) * 9)) if 0 < T - (w(q['nod']) - C['t0'] if isinstance(q['nod'], str) else q['nod']) < .7 else 0
        c, s = math.cos(an) * k, math.sin(an) * k; R = np.array([[c, -s], [s, c]]); piv = np.array([B['neck'][0], B['neck'][1] + .42 * h['c'].shape[0]]); tp = Q[:, :2] @ piv + Q[:, 2]; TT = tp - R @ piv + [0, dy]; M = np.concatenate([R, TT[:, None]], 1); M[:, 2] += R @ h['at']; put(o, h['c'], M)
    if C.get('dust', 1):   # dust in the light
        r = np.random.default_rng(5); n = 46; X = r.random((n, 5))
        for a in X: z = .5 + 2.2 * a[2]; x = ((a[0] + t * .008 * (a[3] - .3) - dr / z * .5) % 1) * W; y = ((a[1] - t * .006 * (a[4] + .3) + du / z * .5) % 1) * H; rr = max(1.2, W / 1920 * (1.4 + 7 * abs(z - 1.4) ** 1.5)); br = .10 * C.get('dust', 1) * (.5 + .5 * math.sin(t * .9 + a[3] * 9)) / (1 + rr * .22); x0, x1, y0_, y1_ = int(max(0, x - rr - 1)), int(min(W, x + rr + 2)), int(max(0, y - rr - 1)), int(min(H, y + rr + 2)); x1 > x0 and y1_ > y0_ and np.add(o[y0_:y1_, x0:x1], (np.clip(rr - np.hypot(frame.gx[y0_:y1_, x0:x1] - x, frame.gy[y0_:y1_, x0:x1] - y), 0, 1) * br)[..., None] * np.array([1.3, 1.05, .75], 'f4'), out=o[y0_:y1_, x0:x1], casting='unsafe')
    sh = C.get('bump'); bx = by = 0
    if sh:
        for s_ in sh: a = t - w(s_); 0 <= a < .5 and (by := by + .010 * math.exp(-a * 9) * math.sin(a * 60))
    w_, h_ = W / zm, H / zm; x0, y0 = np.clip(cx * W - w_ / 2 + bx * W, 0, W - w_), np.clip(cy * H - h_ / 2 + by * H, 0, H - h_); wh = C.get('whip', 0); a = T / .13; M = np.array([[zm, 0, -x0 * zm], [0, zm, -y0 * zm]], 'f8')
    if wh and a < 1: M[0, 2] += wh * W * .16 * (1 - a) ** 2
    o = cv2.warpAffine(o, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    if wh and a < 1: b = int(W * .10 * (1 - a) ** 1.3) | 1; o = cv2.blur(o, (b, 1)) if b > 2 else o
    return o * C.get('light', 1.)
_g = {}
def grade(a, i):
    H, W = a.shape[:2]
    if (H, W) not in _g: x, y = np.meshgrid(np.linspace(-1, 1, W), np.linspace(-1, 1, H)); _g[H, W] = (1 - .24 * np.clip(x * x * .6 + y * y * .55 - .12, 0, 1))[..., None].astype('f4'), np.random.default_rng(1).normal(0, .005, (H, W, 1)).astype('f4'), np.array([(lambda x: (np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1)) ** (1 / 2.2))(np.linspace(0, 16, 32768) ** 1)], 'f4')[0]
    VG, GR, LUT = _g[H, W]; a = np.clip(a, 0, 40); b = cv2.resize(np.maximum(cv2.resize(a, (W // 4, H // 4), interpolation=cv2.INTER_AREA) - .8, 0), (W // 8, H // 8), interpolation=cv2.INTER_AREA); g = sum(cv2.GaussianBlur(b, (0, 0), W / 8 * s) * k for s, k in ((.004, .35), (.015, .25), (.05, .18))); a = (a + np.minimum(cv2.resize(g, (W, H)), 1.2)) * .82
    a = np.clip((a * (2.51 * a + .03)) / (a * (2.43 * a + .59) + .14), 0, 1); cv2.pow(a, 1 / 2.2, a); l = (a @ np.array([.2126, .7152, .0722], 'f4'))[..., None]; a = a + np.clip(1 - l * 2.2, 0, 1) * np.array([-.012, .008, .022], 'f4') + np.clip(l * 1.7 - .7, 0, 1) * np.array([.022, .006, -.028], 'f4'); a = np.clip(a, 0, 1); a = a + .10 * (a * a * (3 - 2 * a) - a); a = a * VG + np.roll(GR, (i * 97 % H, i * 193 % W), (0, 1)); b = round(H * 34 / 1080); a[:b] = 0; a[-b:] = 0; return (np.clip(a, 0, 1) * 255 + .5).astype('u1')
def timeline(CUTS):
    for i, c in enumerate(CUTS): c['t0'] = w(c['at']) if i else 0.
    for a, b in zip(CUTS, CUTS[1:] + [None]): a['t1'] = b['t0'] if b else END; assert a['t1'] > a['t0'], ('order', a['at'])
    return CUTS
def text_over(im, C, t):   # old=1: a home video from years ago
    if not C.get('old'): return im
    H, W = im.shape[:2]; a = im.astype('f4'); l = a @ np.array([.3, .59, .11], 'f4'); a = a * .62 + l[..., None] * .38; a = a * np.array([1.05, .99, .84], 'f4') + np.array([10, 7, 2], 'f4'); y = int((t * .23 % 1.3) * H); a[max(0, y):max(0, y + H // 40)] *= 1.05; a[::max(2, H // 270)] *= .965; a[:, :, 0] = np.roll(a[:, :, 0], max(1, W // 960), 1)
    b = round(H * 34 / 1080); a[:b] = 0; a[-b:] = 0; im = np.clip(a, 0, 255).astype('u1').copy(); k = H / 1080; cv2.circle(im, (int(110 * k), int(120 * k)), int(17 * k), (235, 60, 45), -1, cv2.LINE_AA) if t % 1 < .6 else 0; cv2.putText(im, 'PLAY', (int(145 * k), int(137 * k)), cv2.FONT_HERSHEY_DUPLEX, 1.5 * k, (250, 245, 230), max(1, round(3 * k)), cv2.LINE_AA)
    return im
if __name__ == '__main__':
    import shots; CUTS = timeline(shots.CUTS); END_ = min(END, w(shots.STOP)) if getattr(shots, 'STOP', None) else END; CUTS = [c for c in CUTS if c['t0'] < END_ - .02]; CUTS[-1]['t1'] = END_; cmd = sys.argv[2]
    if cmd == 'list': [print(f"{c['t0']:7.2f} {c['t1'] - c['t0']:5.2f}  {c['s']:6} {c['at']}") for c in CUTS]; print(len(CUTS), 'cuts, mean', round(END_ / len(CUTS), 2))
    elif cmd == 'still':
        ts = [c['t0'] + (c['t1'] - c['t0']) * .6 for c in CUTS] if sys.argv[4] == 'all' else [w(x) if x[0].isalpha() else float(x) for x in sys.argv[4].split(',')]; I = []
        for t in ts:
            c = [c for c in CUTS if c['t0'] <= t][-1]
            try: im = text_over(grade(frame(c, t), 1), c, t); im = cv2.resize(im, (640, 360), interpolation=cv2.INTER_AREA) if len(ts) > 1 else im
            except (FileNotFoundError, ValueError, StopIteration) as e: im = np.zeros((360, 640, 3), 'u1'); print('missing', c['s'], str(e)[-60:])
            im = im.copy(); len(ts) > 1 and cv2.putText(im, f"{c['s']} {t:.2f}", (8, 30), 0, .6, (255, 255, 0), 2); I.append(im)
        n = min(4, len(I)); I += [np.zeros_like(I[0])] * (-len(I) % n); cv2.imwrite(sys.argv[3], np.concatenate([np.concatenate(I[k:k + n], 1) for k in range(0, len(I), n)])[..., ::-1], [1, 88])
    else:   # video part k of n: every cut is its own file, finished ones are kept
        k, n = map(int, sys.argv[3].split('/')); O = f'{P}/out/{"draft" if DRAFT else "cuts"}'; os.makedirs(O, exist_ok=True); order = sorted(range(len(CUTS)), key=lambda i: CUTS[i]['t0'] - CUTS[i]['t1']); 
        for j in [i for x, i in enumerate(order) if x % n == k]:
            c = CUTS[j]; f0, f1 = round(c['t0'] * FPS), round(c['t1'] * FPS); fn = f'{O}/{j:04d}.mp4'
            if os.path.exists(fn): continue
            G = layers(c['s']); H, W = G.bg.shape[:2]; ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast' if DRAFT else 'fast', '-threads', '1', '-pix_fmt', 'yuv420p', '-f', 'mp4', fn + '.tmp'], stdin=subprocess.PIPE)
            for i in range(f0, f1): ff.stdin.write(text_over(grade(frame(c, i / FPS), i), c, i / FPS).tobytes())
            ff.stdin.close(); assert ff.wait() == 0; os.rename(fn + '.tmp', fn); print(j, c['s'], f1 - f0, flush=True)
