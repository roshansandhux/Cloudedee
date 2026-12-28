"""Cuts the best lines of the long film (../sleep-powers/vo.wav) + the new last line into one minute: vo.wav, voice.mp3, timings.json. No new voices needed."""
import json, subprocess as sp, numpy as np, soundfile as sf
SR = 48000; T = json.load(open('../sleep-powers/timings.json')); L = {l['id']: l for l in T['lines']}; vo, r = sf.read('../sleep-powers/vo.wav'); assert r == SR
# new id, line, first word, last word (counted from 0, None = to the end), pause after
CUT = [('a01','a01',0,None,.28),('a02','a02',0,25,.12),('a2b','a02',37,None,.22),('a03','a03',0,None,.2),('a09','a09',0,None,.25),('b02','b02',0,None,.2),('b03','b03',0,None,.12),('b04','b04',0,None,.25),
       ('c01','c01',0,None,.22),('h01','h01',30,None,.25),('j11','j11',10,19,.18),('j12','j12',0,None,.3),('m10','m10',19,None,.4)]
out = [np.zeros(int(.12 * SR))]; t = .12; lines = []
def add(id, who, words, a, b, y, gap):
    global t
    n = int(.008 * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); lines.append(dict(id=id, who=who, text=' '.join(w[0] for w in words), words=[[w[0], round(w[1] - a + t, 3), round(w[2] - a + t, 3)] for w in words], start=round(words[0][1] - a + t, 3), end=round(words[-1][2] - a + t, 3)))
    out.append(y); out.append(np.zeros(int(gap * SR))); t += len(y) / SR + int(gap * SR) / SR
for id, src, i, j, gap in CUT:
    l = L[src]; W = l['words'][i:None if j is None else j + 1]; ws = l['words']; k = i + len(W); a = W[0][1] - (.06 if i == 0 else .03); b = W[-1][2] + (.12 if k == len(ws) else min(.1, max(.02, (ws[k][1] - W[-1][2]) * .6))); add(id, l['who'], W, a, b, vo[int(a * SR):int(b * SR)], gap)
y = np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', 'voice/cta.mp3', '-af', 'highpass=f=70,loudnorm=I=-15.5:TP=-1.5,aresample=48000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').astype(float)
C = [('Want', .08, .16), ('to', .2, .24), ('see', .32, .4), ('what', .44, .48), ('happens', .56, .88), ('next?', .96, 1.44), ('More', 1.6, 1.76), ('full', 1.84, 2), ('videos', 2.08, 2.4), ('are', 2.44, 2.48), ('coming', 2.56, 2.8), ('soon.', 2.88, 3.32), ('Subscribe', 3.52, 4), ('now!', 4.08, 4.8)]
add('z01', 'N', C, .02, len(y) / SR, y[int(.02 * SR):], 1.0)
o = np.concatenate(out); sf.write('vo.wav', o, SR, subtype='PCM_24'); h = SR // 30; e = np.array([np.sqrt((o[i:i + h] ** 2).mean()) for i in range(0, len(o) - h, h)]); e = np.clip(e / np.percentile(e[e > .01], 90), 0, 1)
json.dump(dict(voice=round(len(o) / SR, 3), lines=lines, env=[round(float(x), 2) for x in e]), open('timings.json', 'w')); sp.run('ffmpeg -v error -y -i vo.wav -b:a 160k voice.mp3', shell=True)
for l in lines: print(l['id'], l['who'], l['start'], l['end'], l['text'])
print(len(o) / SR)
