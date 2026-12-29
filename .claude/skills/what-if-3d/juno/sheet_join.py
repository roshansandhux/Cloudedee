"""Joins the three check pictures to one character sheet: sheet_join.py VIEWS FACES POSES OUT"""
import sys, cv2, numpy as np
a, b, c = [cv2.imread(p) for p in sys.argv[1:4]]; W = a.shape[1]; bg = lambda h: np.full((h, W, 3), (214, 222, 232), 'u1'); INK = (79, 40, 37)
def row(img, names, h=70):
    s = bg(h); n = len(names)
    for i, t in enumerate(names): (w, _), _ = cv2.getTextSize(t, cv2.FONT_HERSHEY_DUPLEX, 1.15, 2); cv2.putText(s, t, (int((i + .5) * W / n - w / 2), 46), cv2.FONT_HERSHEY_DUPLEX, 1.15, INK, 2, cv2.LINE_AA)
    return [img, s]
t = bg(110); cv2.putText(t, 'JUNO', (40, 80), cv2.FONT_HERSHEY_DUPLEX, 2.2, INK, 5, cv2.LINE_AA)
cv2.imwrite(sys.argv[4], np.vstack([t] + row(a, ['front', 'three quarter', 'side', 'back']) + row(b, ['calm', 'smug', 'happy', 'doubt', 'worry', 'shock', 'angry']) + row(c, ['one hand out', 'both hands out', 'talking', 'waving', 'walking', 'lifting'])))
