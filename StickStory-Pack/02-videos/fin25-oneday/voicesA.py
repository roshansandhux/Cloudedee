# fin25 version A voices (offline Kokoro). Narrator = Finn boy voice (am_echo +22%), quiet with a little room echo.
# Murph = thunder whisper: deep slowed bm_george + breathy layer, tremolo crackle, long rumbling echo (different from fin23 shadow / fin24 Feed).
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
        a, sr = k.create(text, voice='bm_george', speed=0.82, lang='en-us'); sf.write('/tmp/_a.wav', a, sr)
        b, sr2 = k.create(text, voice='af_nicole', speed=0.82, lang='en-us'); sf.write('/tmp/_b.wav', b, sr2)
        fc = (f'[0:a]{TRIM},asetrate={sr}*0.78,aresample={sr},atempo=1.2821,tremolo=f=9:d=0.25[low];'
              f'[1:a]{TRIM},asetrate={sr2}*0.95,aresample={sr2},atempo=1.0526,highpass=f=1200,volume=0.4,adelay=22[hi];'
              f'[low][hi]amix=inputs=2:normalize=0:duration=longest,aecho=0.8:0.75:220|420:0.35|0.22,lowpass=f=5200,volume=1.4')
        run(['-i', '/tmp/_a.wav', '-i', '/tmp/_b.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
for i, (t, lid, who, _) in enumerate(A):
    e = t + sf.info(f'rawA/{lid}.wav').duration
    if i + 1 < len(A) and e > A[i + 1][0] - 0.15: print('OVERLAP', lid, round(e, 2), '>', A[i + 1][0])
