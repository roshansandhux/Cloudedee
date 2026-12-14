# Offline Kokoro voices for fin23 later (no Shorts). Finn = am_echo x1.08 pitched +22% (owner pick). Writes raw/<id>.wav (48 kHz mono, trimmed).
import os, sys, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, os.path.dirname(__file__)); from script import L
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'
V = {'finn': ('am_echo', 1.04, 1.22), 'later': ('am_onyx', 0.88, 0.86), 'you': ('am_liam', 0.98, 1.0), 'tyler': ('am_adam', 1.1, 1), 'swipe': ('bm_george', 1.0, 1), 'ruth': ('af_heart', 0.95, 1), 'jingles': ('am_puck', 1.08, 1.06), 'gigi': ('af_bella', 1.05, 1), 'bubbles': ('bm_fable', 1.12, 1.08), 'ray': ('am_fenrir', 1.04, 1), 'promise': ('am_eric', 1.0, 1), 'homer': ('am_santa', 1.02, 1.0), 'bondie': ('am_liam', 1.04, 1.05), 'gavin': ('am_michael', 0.98, 0.9), 'rocky': ('bm_lewis', 1.02, 0.88), 'trusty': ('bf_isabella', 1.0, 1.0), 'greenie': ('af_nova', 1.06, 1.06)}
TMP = 'raw/_r.wav' if '--rev' in sys.argv else 'raw/_t.wav'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs('raw', exist_ok=True)
for lid, who, text in (L[::-1] if "--rev" in sys.argv else L):
    out = f'raw/{lid}.wav'
    if os.path.exists(out): continue
    v, sp, pf = V[who]; a, sr = k.create(text, voice=v, speed=sp, lang='en-us'); sf.write(TMP, a, sr)
    af = f'asetrate={sr}*{pf},aresample={sr},atempo={1/pf:.4f},' if pf != 1 else ''
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', TMP, '-af', af + 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ar', '48000', '-ac', '1', out], check=True)
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
