# Generic Reel audio: python3 build_audio.py <video folder with script.py> <engine slug> <music.wav>
# script.py must define R = [(id, who, text), ...] (last id 'cta') and cues(T, W) -> list of {'t','name','gain'}.
import os, sys, json, subprocess, importlib.util, numpy as np, soundfile as sf
VD, SLUG, MUSIC = os.path.abspath(sys.argv[1]), sys.argv[2], sys.argv[3]
spec = importlib.util.spec_from_file_location('script', f'{VD}/script.py'); S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S); R = S.R
PACK = '/home/user/fin-wt/StickStory-Pack'; E = f'{PACK}/00-setup/engine'; TOOLS = f'{PACK}/00-setup/tools'; TTS = f'{PACK}/01-assets/tts'
OUTD = f'{E}/src/videos/{SLUG}'; PUB = f'{E}/public/{SLUG}'; RAW = f'{VD}/raw'
V = {'finn': ('am_puck', 1.05, 1.18), 'ruth': ('af_heart', 0.95, 1), 'tyler': ('am_adam', 1.1, 1), 'swipe': ('bm_george', 1.0, 1)}
for d in (RAW, OUTD, PUB): os.makedirs(d, exist_ok=True)
from kokoro_onnx import Kokoro
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin')
for lid, who, text in R:
    out = f'{RAW}/{lid}.wav'
    if os.path.exists(out): continue
    v, sp, pf = V[who]; a, sr = k.create(text, voice=v, speed=sp, lang='en-us'); sf.write(f'{RAW}/_t.wav', a, sr)
    af = f'asetrate={sr}*{pf},aresample={sr},atempo={1/pf:.4f},' if pf != 1 else ''
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{RAW}/_t.wav', '-af', af + 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ar', '48000', '-ac', '1', out], check=True)
def envelope(x, sr, fps=30):
    n = int(len(x) / sr * fps) + 1; hop = sr // fps; v = np.zeros(n)
    for i in range(n):
        seg = x[i * hop: i * hop + hop]
        if len(seg): v[i] = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
    v = np.clip((v + 46) / 32, 0, 1); out = np.zeros(n); s = 0.0
    for i in range(n): a = 0.65 if v[i] > s else 0.3; s += a * (v[i] - s); out[i] = s
    return [round(float(u), 2) for u in out]
sr = 48000; lead, gap, tail = 0.1, 0.24, 2.8; out = [np.zeros(int(lead * sr), np.float32)]; t = lead; segs = []
for lid, who, txt in R:
    if lid == 'cta': out.append(np.zeros(int(0.5 * sr), np.float32)); t += 0.5
    a, _ = sf.read(f'{RAW}/{lid}.wav', dtype='float32'); d = len(a) / sr
    segs.append({'id': lid, 'who': who, 't': round(t, 3), 't2': round(t + d, 3), 'text': txt}); out += [a, np.zeros(int(gap * sr), np.float32)]; t += d + gap
out.append(np.zeros(int(tail * sr), np.float32)); t += tail
vo = np.concatenate(out); sf.write(f'{PUB}/vo.wav', vo, sr)
json.dump({'duration': round(t, 2), 'lines': segs}, open(f'{OUTD}/lines.json', 'w'), indent=0)
json.dump({'fps': 30, 'v': envelope(vo, sr)}, open(f'{OUTD}/env.json', 'w'))
I = {l['id']: l for l in segs}; T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}, {'t': 0.15, 'name': 'whoosh', 'gain': -17}, {'t': T('cta') - 0.3, 'name': 'whip', 'gain': -15}, {'t': T('cta', 0.2), 'name': 'sparkle', 'gain': -18}] + S.cues(T, W)
c.sort(key=lambda x: x['t']); json.dump({'duration': round(t, 2), 'cues': c, 'ticks': []}, open(f'{OUTD}/cues.json', 'w'), indent=0)
pre = f'{RAW}/_pre.wav'
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{OUTD}/cues.json', f'{PUB}/vo.wav', f'{E}/public/sfx', pre], check=True, capture_output=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, f'{PACK}/01-assets/music/{MUSIC}', f'{PUB}/mix.wav', '-17'], check=True, capture_output=True)
print(SLUG, 'duration', round(t, 1), 's; lines:', ' '.join(f"{l['id']}@{l['t']:.1f}" for l in segs))
