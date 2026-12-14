# Version A voices (offline Kokoro). Narrator = Finn boy voice (am_echo pitched +22%), slower and quiet.
# Shadow = horror whisper: deep (pitched -25%), doubled with a +8% copy, high-passed breath layer, long echo.
import os, subprocess, soundfile as sf
from kokoro_onnx import Kokoro
from scriptA import A
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs('rawA', exist_ok=True)
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
for t, lid, who, text in A:
    out = f'rawA/{lid}.wav'
    if os.path.exists(out): continue
    if who == 'nar':
        a, sr = k.create(text, voice='am_echo', speed=0.94, lang='en-us'); sf.write('rawA/_t.wav', a, sr)
        af = f'asetrate={sr}*1.22,aresample={sr},atempo={1/1.22:.4f},{TRIM},aecho=0.8:0.5:60:0.12,volume=0.95'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'rawA/_t.wav', '-af', af, '-ar', '48000', '-ac', '1', out], check=True)
    elif who == 'you':
        a, sr = k.create(text, voice='am_liam', speed=0.9, lang='en-us'); sf.write('rawA/_t.wav', a, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'rawA/_t.wav', '-af', f'{TRIM},highpass=f=180,aecho=0.8:0.6:40:0.2,volume=0.8', '-ar', '48000', '-ac', '1', out], check=True)
    else:
        a, sr = k.create(text, voice='am_onyx', speed=0.82, lang='en-us'); sf.write('rawA/_t.wav', a, sr)
        fc = (f'[0:a]{TRIM},asplit=3[a][b][c];'
              f'[a]asetrate={sr}*0.75,aresample={sr},atempo=1.3333[low];'
              f'[b]asetrate={sr}*1.08,aresample={sr},atempo=0.9259,volume=0.35,adelay=25[hi];'
              f'[c]highpass=f=2500,volume=2.2,adelay=12[br];'
              f'[low][hi][br]amix=inputs=3:normalize=0,aecho=0.8:0.7:180|340:0.35|0.2,lowpass=f=6000,volume=1.3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'rawA/_t.wav', '-filter_complex', fc, '-ar', '48000', '-ac', '1', out], check=True)
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
