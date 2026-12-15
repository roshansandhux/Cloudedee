# fin26 version B voices (offline Kokoro). Finn = am_echo +22%; you = am_liam; gran = af_heart lowered; murph = thunder whisper.
import os, sys, subprocess, soundfile as sf
from kokoro_onnx import Kokoro
from script import L
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs('raw', exist_ok=True)
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
V = {'finn': ('am_echo', 1.04, 1.22), 'you': ('am_liam', 0.98, 1.0), 'dot': ('af_kore', 0.9, 0.9)}
def run(a): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + a, check=True)
for lid, who, text in L:
    out = f'raw/{lid}.wav'
    if os.path.exists(out): continue
    if who == 'min':
        a, sr = k.create(text, voice='af_sky', speed=0.94, lang='en-us'); sf.write('/tmp/_fa.wav', a, sr)
        b, sr2 = k.create(text, voice='af_bella', speed=0.94, lang='en-us'); sf.write('/tmp/_fb.wav', b, sr2)
        fc = (f'[0:a]{TRIM},asetrate={sr}*1.12,aresample={sr},atempo={1/1.12:.4f}[x];[1:a]{TRIM},asetrate={sr2}*1.16,aresample={sr2},atempo={1/1.16:.4f},volume=0.45,adelay=18[y];'
              f'[x][y]amix=inputs=2:normalize=0:duration=longest,chorus=0.6:0.8:40:0.35:0.3:2,aecho=0.8:0.35:90:0.15,highpass=f=180,volume=1.1')
        run(['-i', '/tmp/_fa.wav', '-i', '/tmp/_fb.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out])
    else:
        v, sp, pf = V[who]; a, sr = k.create(text, voice=v, speed=sp, lang='en-us'); sf.write('/tmp/_t.wav', a, sr)
        af = f'asetrate={sr}*{pf},aresample={sr},atempo={1/pf:.4f},' if pf != 1 else ''
        run(['-i', '/tmp/_t.wav', '-af', af + TRIM, '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
