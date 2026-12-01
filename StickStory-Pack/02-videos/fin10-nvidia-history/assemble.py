# Build vo.wav + <name>_lines.json + <name>_env.json (per-frame mouth envelope @30 fps) from raw/<id>.wav.
import json, sys, os, numpy as np, soundfile as sf
from script import L, S1, S2
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; OUTD = f'{E}/src/videos/fin10-nvidia-history'; PUB = f'{E}/public/fin10-nvidia-history'
CH = {'f106': 2.8, 'f109': 0.8, 'f114': 0.8, 'f117': 0.8, 'f120': 0.8, 'f123': 0.8, 'f127': 0.8, 'f130': 0.8, 'f134': 0.8, 'f137': 0.8, 'f142': 0.8, 'f146': 0.8, 'f150': 0.8, 'f154': 0.6}
def envelope(x, sr, fps=30):
    n = int(len(x) / sr * fps) + 1; hop = sr // fps; v = np.zeros(n)
    for i in range(n):
        seg = x[i * hop: i * hop + hop]
        if len(seg): v[i] = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
    v = np.clip((v + 46) / 32, 0, 1)            # -46 dB → 0, -14 dB → 1
    out = np.zeros(n); s = 0.0
    for i in range(n): a = 0.65 if v[i] > s else 0.3; s += a * (v[i] - s); out[i] = s   # fast open, softer close
    return [round(float(u), 2) for u in out]
def build(lines, name, wav, lead=0.4, gap=0.2, cta=None, tail=1.2):
    sr = 48000; out = [np.zeros(int(lead * sr), np.float32)]; t = lead; segs = []
    for i, (k, who, txt) in enumerate(lines):
        if i and k in CH and name == 'fin10': out.append(np.zeros(int(CH[k] * sr), np.float32)); t += CH[k]
        if k == cta: out.append(np.zeros(int(0.5 * sr), np.float32)); t += 0.5
        try: a, _ = sf.read(f'raw/{k}.wav', dtype='float32')
        except Exception:
            if '--draft' not in sys.argv: raise
            a = np.zeros(int(len(txt) / 16 * sr), np.float32)
        d = len(a) / sr; segs.append({'id': k, 'who': who, 't': round(t, 3), 't2': round(t + d, 3), 'text': txt})
        out += [a, np.zeros(int(gap * sr), np.float32)]; t += d + gap
    out.append(np.zeros(int(tail * sr), np.float32)); t += tail
    vo = np.concatenate(out); sf.write(f'{PUB}/{wav}', vo, sr)
    json.dump({'duration': round(t, 2), 'lines': segs}, open(f'{OUTD}/{name}_lines.json', 'w'), indent=0)
    json.dump({'fps': 30, 'v': envelope(vo, sr)}, open(f'{OUTD}/{name}_env.json', 'w'))
    print(name, round(t, 1), 's =', f'{int(t // 60)}:{t % 60:04.1f}')
os.makedirs(PUB, exist_ok=True); os.makedirs(OUTD, exist_ok=True)
build(L, 'fin10', 'vo.wav')
build(S1, 'fin10s1', 's1_vo.wav', lead=0.3, gap=0.26, cta='cta10', tail=2.6)
build(S2, 'fin10s2', 's2_vo.wav', lead=0.3, gap=0.26, cta='cta10', tail=2.6)
