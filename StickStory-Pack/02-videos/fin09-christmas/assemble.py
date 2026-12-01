# Build vo.wav + <name>_lines.json from raw/<id>.wav (48 kHz mono) with scene-aware gaps.
import json, sys, numpy as np, soundfile as sf
from script import L, S1, S2
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'
CH = {'f905': 2.6, 'f909': 0.7, 'j901': 0.7, 'f917': 0.7, 'f922': 0.7, 'f926': 0.7, 's901': 0.7, 'f938': 0.7, 'f942': 0.7, 'f945': 0.7, 'f949': 0.7, 't910': 0.8, 'f959': 0.4}
def build(lines, name, wav, lead=0.4, gap=0.2, cta=None, tail=1.2):
    sr = 48000; out = [np.zeros(int(lead * sr), np.float32)]; t = lead; segs = []
    for i, (k, who, txt) in enumerate(lines):
        if i and k in CH: out.append(np.zeros(int(CH[k] * sr), np.float32)); t += CH[k]
        if k == cta: out.append(np.zeros(int(0.5 * sr), np.float32)); t += 0.5
        try: a, _ = sf.read(f'raw/{k}.wav', dtype='float32')
        except Exception:
            if '--draft' not in sys.argv: raise
            a = np.zeros(int(len(txt) / 16 * sr), np.float32)
        d = len(a) / sr
        segs.append({'id': k, 'who': who, 't': round(t, 3), 't2': round(t + d, 3), 'text': txt})
        out += [a, np.zeros(int(gap * sr), np.float32)]; t += d + gap
    out.append(np.zeros(int(tail * sr), np.float32)); t += tail
    sf.write(f'{E}/public/fin09-christmas/{wav}', np.concatenate(out), sr)
    json.dump({'duration': round(t, 2), 'lines': segs}, open(f'{E}/src/videos/fin09-christmas/{name}_lines.json', 'w'), indent=0)
    print(name, round(t, 1), 's =', f'{int(t // 60)}:{t % 60:04.1f}')
import os; os.makedirs(f'{E}/public/fin09-christmas', exist_ok=True)
build(L, 'fin09', 'vo.wav')
build(S1, 'fin09s1', 's1_vo.wav', lead=0.3, gap=0.26, cta='cta9', tail=2.6)
build(S2, 'fin09s2', 's2_vo.wav', lead=0.3, gap=0.26, cta='cta9', tail=2.6)
