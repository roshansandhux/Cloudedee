# Voices (offline Kokoro) -> vo.wav + lines/env json -> SFX cues -> mix + music. Run from this folder.
import os, sys, json, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from script import R
PACK = '/home/user/fin-wt/StickStory-Pack'; E = f'{PACK}/00-setup/engine'; TOOLS = f'{PACK}/00-setup/tools'; TTS = f'{PACK}/01-assets/tts'
SLUG = 'insta-r001'; OUTD = f'{E}/src/videos/{SLUG}'; PUB = f'{E}/public/{SLUG}'
V = {'finn': ('am_echo', 1.08, 1.22), 'ruth': ('af_heart', 0.95, 1)}   # owner-picked Finn boy voice
os.makedirs('raw', exist_ok=True); os.makedirs(OUTD, exist_ok=True); os.makedirs(PUB, exist_ok=True)
from kokoro_onnx import Kokoro
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin')
for lid, who, text in R:
    out = f'raw/{lid}.wav'
    if os.path.exists(out): continue
    v, sp, pf = V[who]; a, sr = k.create(text, voice=v, speed=sp, lang='en-us'); sf.write('raw/_t.wav', a, sr)
    af = f'asetrate={sr}*{pf},aresample={sr},atempo={1/pf:.4f},' if pf != 1 else ''
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'raw/_t.wav', '-af', af + 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ar', '48000', '-ac', '1', out], check=True)
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
def envelope(x, sr, fps=30):
    n = int(len(x) / sr * fps) + 1; hop = sr // fps; v = np.zeros(n)
    for i in range(n):
        seg = x[i * hop: i * hop + hop]
        if len(seg): v[i] = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
    v = np.clip((v + 46) / 32, 0, 1); out = np.zeros(n); s = 0.0
    for i in range(n): a = 0.65 if v[i] > s else 0.3; s += a * (v[i] - s); out[i] = s
    return [round(float(u), 2) for u in out]
sr = 48000; lead, gap, tail = 0.3, 0.26, 2.4; out = [np.zeros(int(lead * sr), np.float32)]; t = lead; segs = []
for lid, who, txt in R:
    if lid == 'cta': out.append(np.zeros(int(0.5 * sr), np.float32)); t += 0.5
    a, _ = sf.read(f'raw/{lid}.wav', dtype='float32'); d = len(a) / sr
    segs.append({'id': lid, 'who': who, 't': round(t, 3), 't2': round(t + d, 3), 'text': txt}); out += [a, np.zeros(int(gap * sr), np.float32)]; t += d + gap
out.append(np.zeros(int(tail * sr), np.float32)); t += tail
vo = np.concatenate(out); sf.write(f'{PUB}/vo.wav', vo, sr)
json.dump({'duration': round(t, 2), 'lines': segs}, open(f'{OUTD}/lines.json', 'w'), indent=0)
json.dump({'fps': 30, 'v': envelope(vo, sr)}, open(f'{OUTD}/env.json', 'w'))
print('duration', round(t, 1))
I = {l['id']: l for l in segs}; T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}, {'t': 0.15, 'name': 'whoosh', 'gain': -17},
     {'t': W('f02', 'eighty'), 'name': 'pop', 'gain': -18}, {'t': W('r01', 'two hundred'), 'name': 'boom', 'gain': -14},
     {'t': W('r01', 'every'), 'name': 'thud', 'gain': -17}, {'t': W('r01', 'single'), 'name': 'thud', 'gain': -17}, {'t': W('r01', 'month'), 'name': 'thud', 'gain': -15},
     {'t': T('f03', 0.1), 'name': 'riser', 'gain': -21}, {'t': W('f03', 'year'), 'name': 'error', 'gain': -16},
     {'t': W('r02', 'prices'), 'name': 'swoosh_up', 'gain': -18}, {'t': T('f04'), 'name': 'whip', 'gain': -15},
     {'t': W('f04', 'search'), 'name': 'click', 'gain': -15}, {'t': W('f04', 'list'), 'name': 'marker', 'gain': -17},
     {'t': W('f05', 'cancel'), 'name': 'thud', 'gain': -13}, {'t': W('f05', 'cancel') + 0.35, 'name': 'thud', 'gain': -14}, {'t': W('f05', 'cancel') + 0.7, 'name': 'thud', 'gain': -14},
     {'t': W('r03', 'reminder'), 'name': 'blip', 'gain': -15}, {'t': T('cta') - 0.3, 'name': 'whip', 'gain': -15}, {'t': T('cta', 0.2), 'name': 'sparkle', 'gain': -18}]
c.sort(key=lambda x: x['t']); json.dump({'duration': round(t, 2), 'cues': c, 'ticks': []}, open(f'{OUTD}/cues.json', 'w'), indent=0)
pre = os.path.abspath('raw/_pre.wav')
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{OUTD}/cues.json', f'{PUB}/vo.wav', f'{E}/public/sfx', pre], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, f'{PACK}/01-assets/music/curious_explainer.wav', f'{PUB}/mix.wav', '-9'], check=True); print('mix ok')
