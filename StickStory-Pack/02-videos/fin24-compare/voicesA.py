# fin24 version A voices (offline Kokoro). Narrator = Finn boy voice (am_echo pitched +22%), quiet with a little room echo.
# The Feed = a two-voice digital whisper (deep am_onyx + breathy af_nicole), slight bit-crush and a long echo – different from fin23's shadow.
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
        a, sr = k.create(text, voice='am_liam', speed=0.9, lang='en-us'); sf.write('/tmp/_t.wav', a, sr)
        run(['-i', '/tmp/_t.wav', '-af', f'{TRIM},highpass=f=180,aecho=0.8:0.6:40:0.2,volume=0.8', '-ar', '48000', '-ac', '1', out])
    else:
        a, sr = k.create(text, voice='am_onyx', speed=0.8, lang='en-us'); sf.write('/tmp/_a.wav', a, sr)
        b, sr2 = k.create(text, voice='af_nicole', speed=0.8, lang='en-us'); sf.write('/tmp/_b.wav', b, sr2)
        fc = (f'[0:a]{TRIM},asetrate={sr}*0.8,aresample={sr},atempo=1.25[low];'
              f'[1:a]{TRIM},asetrate={sr2}*1.05,aresample={sr2},atempo=0.9524,highpass=f=900,volume=0.55,adelay=18[hi];'
              f'[low][hi]amix=inputs=2:normalize=0:duration=longest,acrusher=bits=10:mix=0.25,aecho=0.8:0.72:150|290:0.34|0.2,lowpass=f=6500,volume=1.35')
        run(['-i', '/tmp/_a.wav', '-i', '/tmp/_b.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
# overlap check
import soundfile as S2
for i, (t, lid, who, _) in enumerate(A):
    e = t + S2.info(f'rawA/{lid}.wav').duration
    if i + 1 < len(A) and e > A[i + 1][0] - 0.15: print('OVERLAP', lid, round(e, 2), '>', A[i + 1][0])
