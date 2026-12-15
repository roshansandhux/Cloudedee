# fin26 version A voices (offline Kokoro). Narrator = Finn boy voice (am_echo +22%), quiet with a little room echo.
# Min = sugary sweet voice: af_sky pitched up + af_bella double, tiny chorus + short slap echo (sickly nice).
import os, subprocess, soundfile as sf
from kokoro_onnx import Kokoro
from scriptA import A
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs('rawA', exist_ok=True)
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
def run(args): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + args, check=True)
for t, lid, who, text in A:
    out = f'rawA/{lid}.wav'
    if os.path.exists(out): continue
    if who == 'nar':
        a, sr = k.create(text, voice='am_echo', speed=0.94, lang='en-us'); sf.write('/tmp/_t.wav', a, sr)
        run(['-i', '/tmp/_t.wav', '-af', f'asetrate={sr}*1.22,aresample={sr},atempo={1/1.22:.4f},{TRIM},aecho=0.8:0.5:60:0.12,volume=0.95', '-ar', '48000', '-ac', '1', out])
    elif who == 'you':
        a, sr = k.create(text, voice='am_liam', speed=0.92, lang='en-us'); sf.write('/tmp/_t.wav', a, sr)
        run(['-i', '/tmp/_t.wav', '-af', f'{TRIM},highpass=f=160,aecho=0.8:0.6:40:0.15,volume=0.85', '-ar', '48000', '-ac', '1', out])
    elif who == 'gran':
        a, sr = k.create(text, voice='af_heart', speed=0.86, lang='en-us'); sf.write('/tmp/_t.wav', a, sr)
        run(['-i', '/tmp/_t.wav', '-af', f'asetrate={sr}*0.94,aresample={sr},atempo={1/0.94:.4f},{TRIM},aecho=0.8:0.5:50:0.12,volume=0.9', '-ar', '48000', '-ac', '1', out])
    else:
        a, sr = k.create(text, voice='af_sky', speed=0.9, lang='en-us'); sf.write('/tmp/_a.wav', a, sr)
        b, sr2 = k.create(text, voice='af_bella', speed=0.9, lang='en-us'); sf.write('/tmp/_b.wav', b, sr2)
        fc = (f'[0:a]{TRIM},asetrate={sr}*1.12,aresample={sr},atempo={1/1.12:.4f}[x];'
              f'[1:a]{TRIM},asetrate={sr2}*1.16,aresample={sr2},atempo={1/1.16:.4f},volume=0.45,adelay=18[y];'
              f'[x][y]amix=inputs=2:normalize=0:duration=longest,chorus=0.6:0.8:40:0.35:0.3:2,aecho=0.8:0.4:90:0.2,highpass=f=180,volume=1.1')
        run(['-i', '/tmp/_a.wav', '-i', '/tmp/_b.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
for i, (t, lid, who, _) in enumerate(A):
    e = t + sf.info(f'rawA/{lid}.wav').duration
    if i + 1 < len(A) and e > A[i + 1][0] - 0.15: print('OVERLAP', lid, round(e, 2), '>', A[i + 1][0])
