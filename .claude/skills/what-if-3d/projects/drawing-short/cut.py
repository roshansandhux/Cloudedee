"""Cuts lines out of the long film (../drawing-real/vo.wav) for the one-minute Short: vo.wav, voice.mp3, timings.json. No new voices needed; the last line comes from ../sleep-short/voice/cta.mp3."""
import json, re, subprocess as sp, numpy as np, soundfile as sf
SR = 48000; L = {l['id']: l for l in json.load(open('../drawing-real/timings.json'))['lines']}; vo, r = sf.read('../drawing-real/vo.wav'); assert r == SR
# new id, line, first word, last word (numbers; None = whole line), pause after
CUT = [('s01', 'a01', '', 'pizza.', .1), ('s02', 'a01', 'And', '', .1), ('s03', 'a03', '', '', .1), ('s04', 'a10', 'Draw', '', .12), ('s05', 'a11', '', '', .05), ('s06', 'a12', '', '', .12), ('s07', 'a13', '', '', .1), ('s08', 'a14', '', '', .12),
       ('s09', 'd10', '', 'dragon.', .1), ('s10', 'd10', 'sneezes.-1', '', .12), ('s11', 'e05', 'draw-1', 'hundred.', .25), ('s12', 'e05', 'Then', 'Puppies!', .15), ('s13', 'f08', 'can#2', '', .2), ('s14', 'g01', 'draw-1', 'yourself.', .12), ('s15', 'g01', 'And', '', .15), ('s16', 'g02', '', '', .12),
       ('s17', 'g22', '', 'eighty-four!', .12), ('s18', 'h04', '', '', .12), ('s20', 'i03', '', 'street!', .12), ('s21', 'i11', '', '', .12), ('s22', 'j03', 'Then,', 'chewing.', .25), ('s23', 'j04', '', '', .3)]
def find(W, q, d):   # 'word#2' = second one, 'word-1' = the word before it
    if not q: return d
    m = re.match(r'(.+?)(?:#(\d))?(-1)?$', q); return [i for i, w in enumerate(W) if w[0] == m[1]][int(m[2] or 1) - 1] - bool(m[3])
def quiet(a, b):   # quietest point between two times
    i, j = int(a * SR), int(b * SR); y = np.convolve(vo[i:j] ** 2, np.ones(480) / 480, 'same'); return (i + int(np.argmin(y))) / SR
out = [np.zeros(int(.12 * SR))]; t = .12; lines = []
def add(id, who, W, a, y, gap):
    global t
    n = int(.008 * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); q = [[w[0], round(max(t, w[1] - a + t), 3), round(min(w[2] - a + t, t + len(y) / SR - .02), 3)] for w in W]
    lines.append(dict(id=id, who=who, text=' '.join(w[0] for w in W), words=q, start=q[0][1], end=q[-1][2])); out.extend([y, np.zeros(int(gap * SR))]); t += len(y) / SR + int(gap * SR) / SR
for id, src, i, j, gap in CUT:
    l = L[src]; W = l['words']; i, j = find(W, i, 0), find(W, j, len(W) - 1); a = quiet(max(0, W[0][1] - .2), W[0][1] + .01) if i == 0 else quiet(W[i][1] - .12, W[i][1] + .05); b = W[-1][2] + .14 if j == len(W) - 1 else quiet(W[j][2] - .12, W[j][2] + .08)
    e = lambda x: 20 * np.log10(1e-6 + np.sqrt((vo[max(0, int((x - .005) * SR)):int((x + .005) * SR)] ** 2).mean())); print(id, l['who'], ' '.join(w[0] for w in W[i:j + 1]), '| edges %.0f %.0f dB' % (e(a), e(b))); add(id, l['who'], W[i:j + 1], a, vo[int(a * SR):int(b * SR)], gap)
y = np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', '../sleep-short/voice/cta.mp3', '-af', 'highpass=f=70,loudnorm=I=-15.5:TP=-1.5,aresample=48000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').astype(float)
C = [('Want', .08, .16), ('to', .2, .24), ('see', .32, .4), ('what', .44, .48), ('happens', .56, .88), ('next?', .96, 1.44), ('More', 1.6, 1.76), ('full', 1.84, 2), ('videos', 2.08, 2.4), ('are', 2.44, 2.48), ('coming', 2.56, 2.8), ('soon.', 2.88, 3.32), ('Subscribe', 3.52, 4), ('now!', 4.08, 4.8)]
add('z01', 'N', C, .02, y[int(.02 * SR):], .7)
o = np.concatenate(out); sf.write('vo.wav', o, SR, subtype='PCM_24'); h = SR // 30; e = np.array([np.sqrt((o[i:i + h] ** 2).mean()) for i in range(0, len(o) - h, h)]); e = np.clip(e / np.percentile(e[e > .01], 90), 0, 1)
json.dump(dict(voice=round(len(o) / SR, 3), lines=lines, env=[round(float(x), 2) for x in e]), open('timings.json', 'w')); sp.run('ffmpeg -v error -y -i vo.wav -b:a 160k voice.mp3', shell=True); print(len(o) / SR)
for l in lines: print(l['id'], l['start'], l['end'])
