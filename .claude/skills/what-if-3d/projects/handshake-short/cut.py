"""Cuts lines out of the long film (../handshake/vo.wav) for the one-minute Short: vo.wav, voice.mp3, timings.json. No new voices needed; the last line comes from ../sleep-short/voice/cta.mp3."""
import json, subprocess as sp, numpy as np, soundfile as sf
SR = 48000; L = {l['id']: l for l in json.load(open('../handshake/timings.json'))['lines']}; vo, r = sf.read('../handshake/vo.wav'); assert r == SR
# new id, line, from, to (seconds in the long film, inside silences; None = whole line), pause after
CUT = [('s01', 'a01', None, 6.70, .1), ('s02', 'a04', 12.06, 14.06, .1), ('s03', 'a07', None, None, .1), ('s04', 'a12', 43.60, 45.5, .1), ('s05', 'a15', None, None, .15),
       ('s06', 'b17', 99.2, 102.93, .08), ('s07', 'b17', 104.15, 105.24, .08), ('s08', 'b17', 109.33, 111.56, .12), ('s09', 'c01', 133.0, 136.35, .55), ('s10', 'c03', None, None, .12), ('s11', 'c15', 182.55, 184.88, .12),
       ('s12', 'd02', None, None, .12), ('s13', 'd11', 246.64, 249.0, .6), ('s14', 'e15', None, None, .12), ('s15', 'h02', None, None, .12), ('s16', 'h09', 493.46, 496.52, .15), ('s17', 'i10', None, None, .3), ('s18', 'l17', None, None, .22), ('s19', 'l19', None, None, .15), ('s20', 'l20', None, None, .3)]
out = [np.zeros(int(.12 * SR))]; t = .12; lines = []
def add(id, who, W, a, y, gap):
    global t
    n = int(.008 * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); q = [[w[0], round(w[1] - a + t, 3), round(w[2] - a + t, 3)] for w in W]
    q = [[w[0], w[1], min(w[2], round(t + len(y) / SR - .02, 3))] for w in q]
    lines.append(dict(id=id, who=who, text=' '.join(w[0] for w in W), words=q, start=q[0][1], end=q[-1][2])); out.extend([y, np.zeros(int(gap * SR))]); t += len(y) / SR + int(gap * SR) / SR
for id, src, a, b, gap in CUT:
    l = L[src]; W = l['words']; a = a or max(0, W[0][1] - .08); b = b or W[-1][2] + .14; W = [w for w in W if a - .06 <= w[1] < b - .05]; add(id, l['who'], W, a, vo[int(a * SR):int(b * SR)], gap)
y = np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', '../sleep-short/voice/cta.mp3', '-af', 'highpass=f=70,loudnorm=I=-15.5:TP=-1.5,aresample=48000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').astype(float)
C = [('Want', .08, .16), ('to', .2, .24), ('see', .32, .4), ('what', .44, .48), ('happens', .56, .88), ('next?', .96, 1.44), ('More', 1.6, 1.76), ('full', 1.84, 2), ('videos', 2.08, 2.4), ('are', 2.44, 2.48), ('coming', 2.56, 2.8), ('soon.', 2.88, 3.32), ('Subscribe', 3.52, 4), ('now!', 4.08, 4.8)]
add('z01', 'N', C, .02, y[int(.02 * SR):], .7)
o = np.concatenate(out); sf.write('vo.wav', o, SR, subtype='PCM_24'); h = SR // 30; e = np.array([np.sqrt((o[i:i + h] ** 2).mean()) for i in range(0, len(o) - h, h)]); e = np.clip(e / np.percentile(e[e > .01], 90), 0, 1)
json.dump(dict(voice=round(len(o) / SR, 3), lines=lines, env=[round(float(x), 2) for x in e]), open('timings.json', 'w')); sp.run('ffmpeg -v error -y -i vo.wav -b:a 160k voice.mp3', shell=True)
for l in lines: print(l['id'], l['who'], l['start'], l['end'], l['text'])
print(len(o) / SR)
