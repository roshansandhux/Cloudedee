# fin28 version A voices (offline Kokoro). Narrator = Finn boy voice (am_echo +22%), quiet with a little room echo.
# Percy = smug percent-sign landlord (bm_daniel, slower, pitched down, plush reverb). Pearl = old landlady (af_jessica, slower, a bit lower).
import os, subprocess, sys, soundfile as sf
from kokoro_onnx import Kokoro
mod = sys.argv[1] if len(sys.argv) > 1 else 'scriptA'; OUTD = 'rawA' if mod == 'scriptA' else 'raw'; TMP = '/tmp/_r' + OUTD
L = __import__(mod).A if mod == 'scriptA' else [(0, *x) for x in __import__(mod).L]
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs(OUTD, exist_ok=True)
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
A_MODE = mod == 'scriptA'
def run(args): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + args, check=True)
for t, lid, who, text in L:
    out = f'{OUTD}/{lid}.wav'
    if os.path.exists(out): continue
    if who in ('nar', 'finn'):
        a, sr = k.create(text, voice='am_echo', speed=0.94 if A_MODE else 1.04, lang='en-us'); sf.write(TMP + '.wav', a, sr)
        fx = ',aecho=0.8:0.5:60:0.12,volume=0.95' if A_MODE else ''
        run(['-i', TMP + '.wav', '-af', f'asetrate={sr}*1.22,aresample={sr},atempo={1/1.22:.4f},{TRIM}{fx}', '-ar', '48000', '-ac', '1', out])
    elif who == 'you':
        a, sr = k.create(text, voice='am_liam', speed=0.92 if A_MODE else 0.98, lang='en-us'); sf.write(TMP + '.wav', a, sr)
        run(['-i', TMP + '.wav', '-af', f'{TRIM},highpass=f=160' + (',aecho=0.8:0.6:40:0.15,volume=0.85' if A_MODE else ''), '-ar', '48000', '-ac', '1', out])
    elif who == 'pearl':
        a, sr = k.create(text, voice='af_jessica', speed=0.86, lang='en-us'); sf.write(TMP + '.wav', a, sr)
        run(['-i', TMP + '.wav', '-af', f'asetrate={sr}*0.94,aresample={sr},atempo={1/0.94:.4f},{TRIM},aecho=0.8:0.5:45:0.1,volume=0.95', '-ar', '48000', '-ac', '1', out])
    else:   # Percy: velvet landlord – bm_daniel slower, pitched down, short plush reverb + faint whisper double
        a, sr = k.create(text, voice='bm_daniel', speed=0.9, lang='en-gb'); sf.write(TMP + '.wav', a, sr)
        fc = (f'[0:a]{TRIM},asetrate={sr}*0.9,aresample={sr},atempo={1/0.9:.4f},asplit=2[m][w];'
              f'[w]highpass=f=1800,volume=0.25,adelay=18[ww];[m][ww]amix=inputs=2:normalize=0,aecho=0.8:0.4:70|110:0.18|0.1,volume=1.0')
        run(['-i', TMP + '.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
if A_MODE:
    for i, (t, lid, who, _) in enumerate(L):
        e = t + sf.info(f'rawA/{lid}.wav').duration
        if i + 1 < len(L) and e > L[i + 1][0] - 0.15: print('OVERLAP', lid, round(e, 2), '>', L[i + 1][0])
