# Builds cues.json (SFX) from paras.json, using the same timing rules as kit.tsx (T, W).
import json, sys
P = json.load(open(sys.argv[1])); out = sys.argv[2]
T = lambda i, fr=0: P[i]['t'] + (P[i]['t2'] - P[i]['t']) * fr
def W(i, w):
    p = P[i]; k = p['text'].lower().find(w.lower()); return p['t'] if k < 0 else p['t'] + (p['t2'] - p['t']) * k / len(p['text'])
END = P[-1]['t2'] + 1.6; L = 0.25
cues = [{"t": 0.0, "name": "roomtone", "gain": -34, "loop": True}]; ticks = []
add = lambda t, n, g, pan=None: cues.append({"t": round(max(0, t), 3), "name": n, "gain": g, **({"pan": pan} if pan is not None else {})})
# shot transitions (same table as Video.tsx)
rows = [(4, "zoom"), (6, "whip"), (12, "whip"), (20, "whip"), (24, "cut"), (25, "zoom"), (37, "whip"), (44, "zoom"), (54, "cut"), (64, "whip"), (65, "whip"), (70, "zoom"), (81, "whip"), (87, "whip"), (94, "whip"), (102, "zoom"), (107, "whip")]
for i, tr in rows:
    t = T(i) - L
    if tr == "whip": add(t - 0.2, "whip", -14)
    elif tr == "zoom": add(t - 0.35, "riser", -22); add(t, "whoosh", -17)
    else: add(t, "click", -22)
# tags / labels: a soft pop on most paragraph starts
for i in range(len(P)):
    if i not in [r[0] for r in rows]: add(T(i) + 0.15, "pop", -25)
# key beats
fl = W(1, "four"); fz = W(1, "gone") - 0.1
for e in [(fl, "boom", -12), (fl, "error", -18), (fl + 0.1, "thud", -16), (fz, "freeze", -15), (fz + 0.05, "marker", -19),
          (W(2, "hack") + 0.3, "marker", -21), (W(2, "war") + 0.3, "marker", -21), (W(2, "bankruptcy") + 0.3, "marker", -21), (W(3, "sell"), "thud", -14), (W(3, "sell"), "boom", -14),
          (W(4, "was"), "boom", -11), (W(4, "was"), "sparkle", -21), (T(8), "powerup", -21), (W(9, "five"), "boom", -14), (W(9, "five"), "sparkle", -20), (T(10), "sparkle", -20), (W(11, "bill") - 0.3, "womp", -20),
          (T(12), "thud", -17), (W(12, "chips"), "marker", -22), (W(12, "cooling"), "marker", -22), (W(12, "power"), "marker", -22), (W(14, "seven"), "riser", -23), (W(16, "minus"), "error", -18), (W(16, "minus"), "thud", -16),
          (T(18), "boom", -14), (W(21, "twenty"), "pop", -20), (T(22) + 0.2, "swoosh_up", -20), (T(22) + 1.1, "error", -20), (W(23, "nine"), "thud", -16), (T(24) + 0.3, "womp", -19),
          (T(27), "pop", -19), (W(27, "ballot"), "boom", -15), (T(29), "beam", -19), (T(29), "sparkle", -21), (W(31, "ohio"), "beam", -21), (W(31, "georgia"), "beam", -21), (T(35) + 0.9, "beam", -19),
          (W(37, "fell"), "womp", -18), (T(38), "boing", -18), (W(40, "fell"), "womp", -20), (W(42, "lousy"), "boing", -17), (T(43) + 0.2, "whoosh", -22),
          (T(44) + 0.6, "boom", -12), (W(45, "selling"), "thud", -14), (W(45, "selling"), "error", -18), (W(46, "nvidia"), "thud", -15), (W(47, "amd"), "thud", -15), (W(48, "index"), "thud", -15),
          (W(50, "choose"), "whoosh", -21), (T(51) + 0.2, "boom", -11), (T(52), "riser", -22), (W(52, "count"), "pop", -20),
          (T(54) + 0.1, "freeze", -16), (W(55, "borrowed"), "boom", -14), (T(57), "powerup", -20), (W(59, "fall"), "thud", -15), (W(59, "half"), "error", -18), (W(60, "lender"), "boing", -17),
          (W(60, "margin call"), "boom", -14), (T(62), "whoosh", -19), (T(63), "pop", -19), (W(64, "trips"), "boing", -16), (W(64, "trips") + 0.5, "thud", -14),
          (W(67, "ten"), "thud", -15), (W(68, "bear"), "whoosh", -16), (W(68, "bear") + 0.3, "boom", -16), (T(69) + 0.3, "womp", -18),
          (W(71, "announced"), "thud", -15), (T(73), "pop", -20), (T(74) + 0.5, "rumble" if False else "boom", -20), (W(76, "bring"), "powerup", -18), (W(77, "independent"), "thud", -16),
          (T(78) + 0.2, "swoosh_up", -16), (W(78, "thirty"), "boom", -12), (W(78, "thirty"), "sparkle", -19), (T(80) + 0.2, "whip", -16),
          (W(84, "nasdaq"), "pop", -20), (T(85) + 0.2, "boom", -16), (W(88, "good"), "sparkle", -21), (T(89) + 1.0, "pop", -19), (T(91) + 0.3, "riser", -23), (T(93), "pop", -19),
          (T(94), "sparkle", -20), (T(96) + 0.3, "marker", -21), (T(98) + 0.2, "marker", -21), (T(100) + 0.2, "whoosh", -21), (W(100, "ninety"), "womp", -19), (T(101) + 0.3, "sparkle", -21),
          (T(103), "beam", -20), (T(104), "beam", -20), (T(105), "beam", -20), (T(106), "beam", -20), (W(108, "pull"), "whoosh", -19), (W(108, "pull") + 0.5, "thud", -16),
          (T(110) + 0.8, "boom", -13), (T(111) + 0.1, "pop", -18), (T(111) + 1.6, "click", -16), (T(111) + 1.65, "sparkle", -19)]:
    add(*e)
for i, n in [(99, 5)]:
    for j in range(n): add(T(99) + 0.8 + j * 0.35, "pop", -19)
for j in range(6): add(W(60, "lender") + j * 0.5, "tick", -24)
ticks += [{"t": round(W(1, "about"), 3), "t2": round(W(1, "about") + 1.6, 3), "n": 20, "gain": -25}, {"t": round(W(14, "seven"), 3), "t2": round(W(14, "seven") + 0.8, 3), "n": 12, "gain": -25},
          {"t": round(W(19, "three hundred"), 3), "t2": round(W(19, "three hundred") + 0.8, 3), "n": 12, "gain": -25}, {"t": round(T(52), 3), "t2": round(T(52) + 1, 3), "n": 14, "gain": -24}]
cues.sort(key=lambda c: c["t"])
json.dump({"duration": round(END, 2), "cues": cues, "ticks": ticks}, open(out, "w"), indent=0)
print(len(cues), "cues, duration", round(END, 1))
