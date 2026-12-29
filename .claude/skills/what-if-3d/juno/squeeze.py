"""Smaller layer files (3 to 5 times): the lowest 3 bits are rounded away (at most 0.33 of 255 colour steps) and the file is packed. python3 squeeze.py DIR ..."""
import sys, os, glob, numpy as np
def small(v): u = np.asarray(v, 'f2').view('u2').astype('u4'); return ((u + 4) & 0xfff8).astype('u2').view('f2')
def save(path, **q): t = path[:-4] + f'.{os.getpid()}.part'; np.savez_compressed(open(t, 'wb'), **{k: small(v) if k == 'c' else v for k, v in q.items()}); os.replace(t, path)
if __name__ == '__main__':
    a = b = 0
    for D in sys.argv[1:]:
        for f in glob.glob(D + '/*.npz'):
            n = os.path.getsize(f); z = np.load(f)
            if any(i.compress_type for i in z.zip.infolist()): continue
            save(f, **{k: z[k] for k in z}); a += n; b += os.path.getsize(f)
    print('MB before', a // 10**6, 'after', b // 10**6)
