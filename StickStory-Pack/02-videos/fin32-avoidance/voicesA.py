# fin32 voices (offline Kokoro). Narrator = the hero's inner monologue, quiet Finn voice (am_echo +22%, slow, small room).
# Shade = the inner voice, owner-heard sample 5 "shadow low whisper" (am_onyx slow, pitched down, double echo + chorus).
import os, subprocess, sys, soundfile as sf
from kokoro_onnx import Kokoro
from scriptA import A as L
TTS = '/home/user/Cloudedee/StickStory-Pack/01-assets/tts'; OUTD = 'rawA'; TMP = '/tmp/_r32'
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin'); os.makedirs(OUTD, exist_ok=True)
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
def run(args): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + args, check=True)
for t, lid, who, text in L:
    out = f'{OUTD}/{lid}.wav'
    if os.path.exists(out): continue
    if who == 'nar':
        a, sr = k.create(text, voice='am_echo', speed=0.9, lang='en-us'); sf.write(TMP + '.wav', a, sr)
        run(['-i', TMP + '.wav', '-af', f'asetrate={sr}*1.22,aresample={sr},atempo={1/1.22:.4f},{TRIM},aecho=0.8:0.5:60:0.12,volume=0.95', '-ar', '48000', '-ac', '1', out])
    else:
        a, sr = k.create(text, voice='am_onyx', speed=0.82, lang='en-us'); sf.write(TMP + '.wav', a, sr)
        run(['-i', TMP + '.wav', '-af', f'{TRIM},asetrate={sr}*0.84,aresample={sr},atempo={1/0.84:.4f},highpass=f=90,aecho=0.8:0.7:90|180:0.3|0.2,chorus=0.5:0.9:40:0.3:0.25:2,volume=1.05', '-ar', '48000', '-ac', '1', out])
    print(lid, who, round(sf.info(out).duration, 2), flush=True)
