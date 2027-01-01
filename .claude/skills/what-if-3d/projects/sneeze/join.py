"""voice/*.mp3 -> vo.wav, voice.mp3, timings.json. Cuts the five recordings into lines and puts them into the order of the story. The voices are final: never make them again."""
import json, subprocess as sp, numpy as np, soundfile as sf
SR = 48000; W = json.load(open('voice/words.json')); DUR = {}
# id, recording, from, to, pause after, speed, loudness. y = taking breath, z = the sneeze (the voice of the boy or of Grandma)
L = [l.split() for l in '''
h01 n1 0.03 3.45 .1 1.1
a01 n1 3.56 4.74 .02 1.12
z01 pip 0.36 0.90 .1 1 -20
a02 n1 4.76 6.0 .08 1.1
a03 n1 6.10 7.05 .2 1.08
b01 n1 7.22 8.42 .02 1.12
z02 pip 4.02 4.92 .12 1.06 -18
b02 n1 8.43 9.6 .1 1.1
b03 n1 9.68 11.15 .16 1.1
c01 n1 11.38 12.70 .02 1.12
y03 pip 1.85 2.35 0 1.1 -21
z03 pip 4.02 4.92 .14 1 -17
c02 n1 12.72 14.45 .06 1.1
c03 n1 14.56 15.64 .2 1.08
d01 n1 15.82 16.60 0 1.08
y04 pip 2.78 3.27 0 1 -20
z04 pip 8.53 9.62 .14 1.1 -16
d02 n1 16.60 18.36 .1 1.1
d03 n1 18.40 19.66 .22 1.06
e01 n2 0.03 2.95 .04 1.12
e02 n2 3.02 4.34 .05 1.08
y05 pip 6.9 8.42 0 1.25 -19
e03 n2 4.40 5.38 0 1.1
z05 pip 8.53 9.62 .16 1 -15
e04 n2 5.38 7.40 .1 1.1
e05 n2 7.55 9.34 .16 1.08
f01 n2 9.44 10.98 .02 1.12
f02 n2 10.98 12.20 .1 1.08
f03 n2 12.20 13.30 .22 1.0
f04 n2 13.31 14.34 0 1.1
z06 pip 8.53 9.62 .18 .94 -15
f05 n2 14.38 16.36 .5 1.08
g01 n3 0.06 1.42 .1 1.02
g02 n3 1.46 2.68 .3 1.0
g03 n3 2.72 3.71 .1 1.02
g04 n3 3.71 4.95 .05 1.05
y07 pip 1.85 2.42 0 1 -20
g05 n3 5.36 6.42 0 1.1
z07 pip 8.53 9.62 .2 .9 -14.5
g06 n3 6.42 7.54 .12 1.05
g07 n3 7.64 8.58 .04 1.08
g08 n3 8.58 9.46 .06 1.08
g09 n3 9.46 11.24 .24 1.05
g10 n3 11.42 13.16 .24 1.05
g11 n3 13.20 14.04 .1 .98
y08 pip 7.1 8.42 0 1.15 -19
g12 n3 14.08 15.24 0 1.05
z08 pip 8.53 9.62 .3 .86 -14
i01 n3 15.40 17.80 .18 1.06
i02 n3 17.84 20.1 .12 1.06
n09 nana 0 1.55 .18 1 -17
i03 n3 20.14 21.14 .1 1.0
i04 n3 21.10 22.72 .02 1.05
q09 nana 2.9 5.42 1.9 1.25 -16
'''.strip().split('\n')]
RAW = {k: np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', f'voice/{k}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').astype(float) for k in W}
def tempo(y, v, low=1.0):
    if v == 1 and low == 1: return y
    f = f'atempo={v}' if low == 1 else f'asetrate={int(SR * low)},aresample={SR},atempo={v / low:.4f}'
    return np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f, '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True, check=True).stdout, 'f4').astype(float)
LOW = dict(z04=.97, z05=.94, z06=.91, z07=.88, z08=.84)   # every sneeze is a little deeper
def rms(y): h = 480; e = np.array([np.sqrt((y[i:i + h] ** 2).mean()) for i in range(0, len(y) - h, h)]); return np.sqrt((e[e > e.max() * .12] ** 2).mean())
plain = lambda s: ''.join(c for c in s.lower() if c.isalnum())
out = [np.zeros(int(.12 * SR))]; n = len(out[0]); T = []; G = {k: rms(v) for k, v in RAW.items()}
for r in L:
    i, k, a, b, gap, v = r[0], r[1], float(r[2]), float(r[3]), float(r[4]), float(r[5]) * (1.08 if r[1][0] == 'n' and r[1] != 'nana' else 1); y = RAW[k][int(a * SR):int(b * SR)].copy(); m = min(240, len(y) // 6); y[:m] *= np.linspace(0, 1, m); y[-m * 3:] *= np.linspace(1, 0, m * 3)
    y = tempo(y, v, LOW.get(i, 1)); s = (b - a) * SR / len(y); g = 10 ** ((float(r[6]) if len(r) > 6 else -17) / 20) / (rms(y) if len(r) > 6 else G[k]); y *= g; y = np.where(abs(y) > .7, np.sign(y) * (.7 + .28 * np.tanh((abs(y) - .7) / .28)), y); o = n / SR
    if i[0] in 'yzq': ws = [['achoo' if i[0] == 'z' else 'aah', round(o, 3), round(o + len(y) / SR, 3)]]
    else:
        br = 0; ws = []
        for w, p, q in W[k]:
            tag = br or w.startswith('['); br = tag and not w.endswith(']')
            if tag or p < a - .06 or p > b - .05: continue
            ws.append([w, round(o + max(0, p - a) / s, 3), round(o + min(q - a, b - a) / s, 3)])
    T.append(dict(id=i, who='juno' if k == 'pip' else 'grandma' if k == 'nana' else 'N', text=' '.join(w[0] for w in ws), words=ws, start=ws[0][1], end=round(o + len(y) / SR, 3))); z = np.zeros(int(gap * SR)); out += [y, z]; n += len(y) + len(z)
v = np.concatenate(out); sf.write('vo.wav', v, SR); sp.run(['ffmpeg', '-y', '-v', 'error', '-i', 'vo.wav', '-b:a', '160k', 'voice.mp3'], check=True); f = SR // 30
q = np.array([np.sqrt(np.mean(v[i:i + f] ** 2)) for i in range(0, len(v), f)]); q = np.clip(q / (np.percentile(q, 92) + 1e-6), 0, 1) ** .8
json.dump(dict(voice=round(len(v) / SR, 3), lines=T, env=[round(float(x), 2) for x in q]), open('timings.json', 'w'), indent=0)
print(len(v) / SR, 's'); [print(l['id'], l['start'], l['end'], ' '.join(f"{plain(w)}@{a}" for w, a, b in l['words'])) for l in T]
