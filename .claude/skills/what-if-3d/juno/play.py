"""Puts the layers of puppet.py together: play.py LAYERS TIMELINE.json OUT.mp4 [fps]. Runs with the normal python3 (needs cv2).
TIMELINE: {"dur":4,"cam":[[t,x,y,zoom],...],"people":{"j":{"face":[[0,"smug"]],"yaw":[[0,0]],"pose":[[0,"onehand"],[0.3,"onehand>talk:6"]],"talk":[[0.3,1.7]],"blink":[1.2]}},"order":["s","j"]}"""
import sys, os, json, math, subprocess, numpy as np, cv2
cv2.setNumThreads(1); D, TL, OUT = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]; FPS = int(sys.argv[4]) if len(sys.argv) > 4 else 30; bg = np.load(D + '/bg.npy').astype('f4'); H, W = bg.shape[:2]; L = {}
def lay(n):
    if n not in L: z = np.load(f'{D}/{n}.npz'); L[n] = {k: z[k].astype('f4') for k in z.files}
    return L[n]
def soft(z):   # the shadow picture fades out at its edges, so its border never shows
    if 'f' not in z:
        c = z['c']; h, w = c.shape[:2]; r = lambda n: np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / (n * .16), 0, 1); a, b = r(h), r(w); b = b * b * (3 - 2 * b); a = a * a * (3 - 2 * a); z['at'][1] + 2 * h >= H - 4 and a.__setitem__(slice(h // 2, None), 1); z['c'] = cv2.GaussianBlur(c, (0, 0), 1.2) * (a[:, None] * b[None])[..., None].astype('f4'); z['f'] = 1
    return z
def put(o, c, M):   # M = 2x3 matrix from layer pixels to the picture
    h, w = c.shape[:2]; q = np.array([[0, 0, 1], [w, 0, 1], [0, h, 1], [w, h, 1]], 'f4') @ M.T; x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [W, H])
    if x1 <= x0 or y1 <= y0: return
    N = M.copy(); N[:, 2] -= (x0, y0); f = cv2.warpAffine(c, N, (int(x1 - x0), int(y1 - y0)), flags=cv2.INTER_LINEAR); r = o[y0:y1, x0:x1]; r *= 1 - f[..., 3:]; r += f[..., :3]
at = lambda L_, t: [x for x in L_ if x[0] <= t + 1e-6][-1]
def smooth(K, t):
    if t <= K[0][0]: return np.array(K[0][1:], 'f4')
    for a, b in zip(K, K[1:]):
        if t < b[0]: k = (t - a[0]) / (b[0] - a[0]); k = k * k * (3 - 2 * k); return np.array(a[1:], 'f4') * (1 - k) + np.array(b[1:], 'f4') * k
    return np.array(K[-1][1:], 'f4')
def mouth(q, t):
    if 'env' in q: v = np.interp(t, np.arange(len(q['env'])) / 60, q['env']); return 0 if v < .12 else 1 if v < .35 else 2 if v < .68 else 3
    for a, b in q.get('talk', []):
        if a <= t < b: u = t * 12; i = int(u); r = np.random.default_rng(i * 7 + 3).random(); return [1, 2, 3, 2, 1, 0][int(r * 6)]
    return 0
def frame(t):
    o = bg.copy(); S_ = []
    for pid in TL['order']:
        q = TL['people'][pid]; t0, ps = at(q['pose'], t)[:2]
        if '>' in ps: ab, n = ps.split(':'); a, b = ab.split('>'); i = int((t - t0) * 24); n = int(n); ps = b if i + 1 >= n else f'{a}-{b}-{i + 1}'
        S_.append((pid, q, ps)); s = soft(lay(f'shadow_{pid}_{ps}')); put(o, s['c'], np.array([[2, 0, s['at'][0]], [0, 2, s['at'][1]]], 'f4'))
    for pid, q, ps in S_:
        B = lay(f'body_{pid}_{ps}'); fx, fy = B['feet']; ph = sum(map(ord, pid)); br = math.sin(t * 2.1 + ph); talk = any(a <= t < b for a, b in q.get('talk', [])); sy = 1 + .0045 * br; sw = .006 * math.sin(t * 1.3 + ph)
        A = np.array([[1, -sw, fx + sw * fy - fx], [0, sy, fy - sy * fy]], 'f4')   # breathing and a small shift of weight round the feet
        M = A.copy(); M[:, 2] += A[:, :2] @ B['at']; put(o, B['c'], M)
        e, yaw = at(q['face'], t)[1], at(q.get('yaw', [[0, 0]]), t)[1]; bl = any(b <= t < b + .13 for b in q.get('blink', [])); m = mouth(q, t); h = lay(f'head_{pid}_{e}_{yaw}_{"b" if bl and not m else m}'); nx, ny = A[:, :2] @ B['neck'] + A[:, 2]; an = (.030 * math.sin(t * 5.3 + ph) + .018 * math.sin(t * 8.1)) * talk + .012 * math.sin(t * 1.7 + ph); dy = (-2.2 * abs(math.sin(t * 6.1 + ph)) * talk) * W / 1280
        c, s = math.cos(an), math.sin(an); R = np.array([[c, -s], [s, c]], 'f4'); py = ny + .10 * (fy - ny); T = np.array([nx, py]) - R @ np.array([B['neck'][0], B['neck'][1] + .10 * (fy - ny)]) + [0, dy]; M = np.concatenate([R, T[:, None]], 1).astype('f4'); M[:, 2] += R @ h['at']; put(o, h['c'], M)
    x, y, z = smooth(TL['cam'], t); w, h = W / z, H / z; x0, y0 = np.clip(x * W - w / 2, 0, W - w), np.clip(y * H - h / 2, 0, H - h); return cv2.warpAffine(o, np.array([[z, 0, -x0 * z], [0, z, -y0 * z]], 'f4'), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def grade(a, i):   # same look as grade.py
    a = np.clip(a, 0, 40); b = cv2.resize(np.maximum(a - .9, 0), (W // 4, H // 4), interpolation=cv2.INTER_AREA); g = sum(cv2.GaussianBlur(b, (0, 0), W / 4 * s) * w for s, w in ((.004, .35), (.015, .25), (.05, .18))); a = (a + np.minimum(cv2.resize(g, (W, H)), 1.2)) * .82; a = np.clip((a * (2.51 * a + .03)) / (a * (2.43 * a + .59) + .14), 0, 1) ** (1 / 2.2); l = (a @ np.array([.2126, .7152, .0722], 'f4'))[..., None]
    a = a + np.clip(1 - l * 2.2, 0, 1) * np.array([-.012, .008, .022], 'f4') + np.clip(l * 1.7 - .7, 0, 1) * np.array([.022, .006, -.028], 'f4'); a = np.clip(a, 0, 1); a = a + .10 * (a * a * (3 - 2 * a) - a); a = a * VG + np.roll(GR, (i * 97 % H, i * 193 % W), (0, 1)); b = round(H * 34 / 1080); a[:b] = 0; a[-b:] = 0; return (np.clip(a, 0, 1) * 255 + .5).astype('u1')
x, y = np.meshgrid(np.linspace(-1, 1, W), np.linspace(-1, 1, H)); VG = (1 - .24 * np.clip(x * x * .6 + y * y * .55 - .12, 0, 1))[..., None].astype('f4'); GR = np.random.default_rng(1).normal(0, .005, (H, W, 1)).astype('f4')
if __name__ == '__main__':
    n = round(TL['dur'] * FPS); ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
    for i in range(n): ff.stdin.write(grade(frame(i / FPS), i).tobytes())
    ff.stdin.close(); sys.exit(ff.wait())
