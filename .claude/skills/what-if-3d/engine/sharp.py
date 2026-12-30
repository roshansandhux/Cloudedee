"""sharp.py PROJECT : for every finished place a crisp picture of double size (NAME.hi.jpg), used by film.js in close-ups so that enlarged backgrounds are not soft. Only new or changed ones are made."""
import sys, os, glob, cv2, numpy as np
from concurrent.futures import ProcessPoolExecutor
cv2.setNumThreads(1); D = sys.argv[1].rstrip('/') + '/out/plates/'
def one(f):
    o = f[:-4] + '.hi.jpg'
    if os.path.exists(o) and os.path.getmtime(o) > os.path.getmtime(f): return
    p = cv2.imread(f); b = cv2.resize(p, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4).astype('f4'); d = b - cv2.GaussianBlur(b, (0, 0), 2.2); d = np.sign(d) * np.maximum(np.abs(d) - 1.2, 0)
    k = np.ones((5, 5)); cv2.imwrite(o, np.clip(b + 1.5 * d, cv2.erode(b, k), cv2.dilate(b, k)).clip(0, 255).astype('u1'), [cv2.IMWRITE_JPEG_QUALITY, 95]); return os.path.basename(o)
if __name__ == '__main__':
    with ProcessPoolExecutor(2) as e: print(len([x for x in e.map(one, glob.glob(D + '*.png')) if x]), 'crisp pictures made')
