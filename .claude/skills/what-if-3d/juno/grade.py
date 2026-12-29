"""Film finish: grade.py IN.npy OUT.png. Glow, film curve, teal shadows and golden light, soft corners, fine grain."""
import sys, numpy as np, cv2
a = np.load(sys.argv[1]).astype('f4'); H, W = a.shape[:2]; a = np.clip(a, 0, 40)
g = sum(cv2.GaussianBlur(np.maximum(a - .9, 0), (0, 0), W * s) * w for s, w in ((.004, .35), (.015, .25), (.05, .18))); a = a + np.minimum(g, 1.2)
yy = np.linspace(0, 1, H)[:, None, None]; a = a * .82
f = lambda x: np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1); a = f(a) ** (1 / 2.2); l = a @ np.array([.2126, .7152, .0722], 'f4'); l = l[..., None]
sh, hi = np.clip(1 - l * 2.2, 0, 1), np.clip(l * 1.7 - .7, 0, 1); a = a + sh * np.array([-.012, .008, .022]) + hi * np.array([.022, .006, -.028]); a = l + (a - l) * 1.0; a = np.clip(a, 0, 1); a = a + .10 * (a * a * (3 - 2 * a) - a)
x, y = np.meshgrid(np.linspace(-1, 1, W), np.linspace(-1, 1, H)); a = a * (1 - .24 * np.clip(x * x * .6 + y * y * .55 - .12, 0, 1))[..., None]; a = a + np.random.default_rng(1).normal(0, .008, (H, W, 1)) * (1 - .5 * l); b = round(H * 34 / 1080); a[:b] = 0; a[-b:] = 0
cv2.imwrite(sys.argv[2], (np.clip(a, 0, 1)[..., ::-1] * 255 + .5).astype('u1'))
