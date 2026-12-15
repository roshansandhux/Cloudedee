# Places rawA/<id>.wav at their start times → /tmp/fin28A_vo.wav + engine filmA_vo.json (lines + per-frame mouth envelopes for Percy, hero, Pearl)
import json, numpy as np, soundfile as sf
from scriptA import A
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; D = f'{E}/src/videos/fin28-rent'; DUR = 180.0; SR = 48000
vo = np.zeros(int(DUR * SR), np.float32); lines = []
for t, lid, who, text in A:
    a, _ = sf.read(f'rawA/{lid}.wav', dtype='float32'); i = int(t * SR); vo[i:i + len(a)] += a[:len(vo) - i]
    lines.append({'id': lid, 'who': who, 't': t, 't2': round(t + len(a) / SR, 3), 'text': text})
sf.write('/tmp/fin28A_vo.wav', vo, SR)
def env(who):
    out = []
    for f in range(int(DUR * 30) + 1):
        s = f / 30; on = any(l['who'] == who and l['t'] <= s <= l['t2'] for l in lines); v = 0.0
        seg = vo[int(s * SR): int(s * SR) + SR // 30]
        if on and len(seg): v = float(np.clip((20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9) + 46) / 32, 0, 1))
        out.append(round(v, 2))
    return out
json.dump({'lines': lines, 'percy': env('percy'), 'you': env('you'), 'pearl': env('pearl')}, open(f'{D}/filmA_vo.json', 'w'))
print('ok', len(lines))
