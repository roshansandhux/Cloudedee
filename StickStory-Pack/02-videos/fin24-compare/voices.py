# fin24 version B voices (offline Kokoro). Finn = am_echo pitched +22% (owner pick); you = am_liam; jay = am_puck; feed = two-voice digital whisper.
import os, sys, subprocess, soundfile as sf
from kokoro_onnx import Kokoro
from script import L
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs('raw', exist_ok=True)
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
V = {'finn': ('am_echo', 1.04, 1.22), 'you': ('am_liam', 0.98, 1.0), 'jay': ('am_puck', 1.04, 1.0)}
def run(a): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + a, check=True)
for lid, who, text in L:
    out = f'raw/{lid}.wav'
    if os.path.exists(out): continue
    if who == 'feed':
        a, sr = k.create(text, voice='am_onyx', speed=0.86, lang='en-us'); sf.write('/tmp/_fa.wav', a, sr)
        b, sr2 = k.create(text, voice='af_nicole', speed=0.86, lang='en-us'); sf.write('/tmp/_fb.wav', b, sr2)
        fc = (f'[0:a]{TRIM},asetrate={sr}*0.82,aresample={sr},atempo=1.2195[low];[1:a]{TRIM},asetrate={sr2}*1.05,aresample={sr2},atempo=0.9524,highpass=f=900,volume=0.5,adelay=18[hi];'
              f'[low][hi]amix=inputs=2:normalize=0:duration=longest,acrusher=bits=10:mix=0.2,aecho=0.8:0.6:120:0.25,lowpass=f=6500,volume=1.3')
        run(['-i', '/tmp/_fa.wav', '-i', '/tmp/_fb.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out])
    else:
        v, sp, pf = V[who]; a, sr = k.create(text, voice=v, speed=sp, lang='en-us'); sf.write('/tmp/_t.wav', a, sr)
        af = f'asetrate={sr}*{pf},aresample={sr},atempo={1/pf:.4f},' if pf != 1 else ''
        run(['-i', '/tmp/_t.wav', '-af', af + TRIM, '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
