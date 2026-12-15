# fin27 version B voices (offline Kokoro). Finn = am_echo +22%; you = am_liam; mo = am_adam lowered; the Fours = four-voice unison choir.
import os, sys, subprocess, soundfile as sf
from kokoro_onnx import Kokoro
from script import L
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs('raw', exist_ok=True)
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
V = {'finn': ('am_echo', 1.04, 1.22), 'you': ('am_liam', 0.98, 1.0), 'mo': ('am_adam', 0.9, 0.92)}
def run(a): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + a, check=True)
for lid, who, text in L:
    out = f'raw/{lid}.wav'
    if os.path.exists(out): continue
    if who == 'four':
        a, sr = k.create(text, voice='af_nova', speed=1.02, lang='en-us'); sf.write('/tmp/_Ba.wav', a, sr)
        b, sr2 = k.create(text, voice='af_sky', speed=1.02, lang='en-us'); sf.write('/tmp/_Bb.wav', b, sr2)
        fc = (f'[0:a]{TRIM},asplit=2[a1][a2];[1:a]{TRIM},asplit=2[b1][b2];'
              f'[a1]asetrate={sr}*1.18,aresample={sr},atempo={1/1.18:.4f}[w];'
              f'[a2]asetrate={sr}*1.30,aresample={sr},atempo={1/1.30:.4f},volume=0.55,adelay=14[x];'
              f'[b1]asetrate={sr2}*1.24,aresample={sr2},atempo={1/1.24:.4f},volume=0.6,adelay=8[y];'
              f'[b2]asetrate={sr2}*1.10,aresample={sr2},atempo={1/1.10:.4f},volume=0.45,adelay=22[z];'
              f'[w][x][y][z]amix=inputs=4:normalize=0:duration=longest,aecho=0.8:0.3:60:0.12,highpass=f=200,volume=0.9')
        run(['-i', '/tmp/_Ba.wav', '-i', '/tmp/_Bb.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out])
    else:
        v, sp, pf = V[who]; a, sr = k.create(text, voice=v, speed=sp, lang='en-us'); sf.write('/tmp/_Bt.wav', a, sr)
        af = f'asetrate={sr}*{pf},aresample={sr},atempo={1/pf:.4f},' if pf != 1 else ''
        run(['-i', '/tmp/_Bt.wav', '-af', af + TRIM, '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
