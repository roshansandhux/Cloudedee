#!/usr/bin/env python3
"""Offline voices for a Finnomics episode (owner rule from fin07: Kokoro, no ElevenLabs).
usage: python3 scripts/kokoro-voices.py <ep> [<script.ts> ...]
Reads say('id','who','text') lines, writes episodes/<ep>/raw/<id>.mp3 + downloads.json, then run: npm run voices:import -- <ep>"""
import sys, re, os, json, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
TTS = os.path.join(os.path.dirname(__file__), '..', 'StickStory-Pack', '01-assets', 'tts')
# (voice, speed[, pitch factor]) – Finn = boy voice: am_echo pitched +22% (owner pick, 2026-12-01)
VOICE = {'finn': ('am_echo', 1.08, 1.22), 'gigi': ('af_bella', 1.05), 'tyler': ('am_adam', 1.1), 'swipe': ('bm_george', 1.0), 'ruth': ('af_heart', 0.95),
         'thermo': ('am_onyx', 0.95), 'narrator': ('bm_lewis', 1.0)}
ep = sys.argv[1]; files = sys.argv[2:] or [f'src/episodes/{ep}/script.ts']
raw = f'episodes/{ep}/raw'; os.makedirs(raw, exist_ok=True)
k = Kokoro(f'{TTS}/kokoro-v1.0.int8.onnx', f'{TTS}/voices-v1.0.bin')
dl_path = f'episodes/{ep}/downloads.json'; dl = json.load(open(dl_path)) if os.path.exists(dl_path) else {}
def clean(t):
    t = t.encode().decode('unicode_escape') if '\\u' in t else t
    t = re.sub(r'\[[^\]]*\]\s*', '', t).replace('\\', '')
    return t
for f in files:
    for lid, who, text in re.findall(r"say\('(\w+)',\s*'(\w+)',\s*'((?:[^'\\]|\\.)*)'", open(f).read()):
        out = f'{raw}/{lid}.mp3'
        if os.path.exists(out): dl[lid] = 'local'; continue
        v, sp, *pf = VOICE.get(who, ('am_adam', 1.0)); pf = pf[0] if pf else 1.0
        a, sr = k.create(clean(text), voice=v, speed=sp, lang='en-us')
        sf.write(f'{raw}/{lid}.wav', a, sr)
        af = ['-af', f'asetrate={sr}*{pf},aresample={sr},atempo={1/pf:.4f}'] if pf != 1.0 else []
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{raw}/{lid}.wav', *af, '-b:a', '160k', out], check=True); os.remove(f'{raw}/{lid}.wav')
        dl[lid] = 'local'; print(lid, who, v, round(len(a) / sr, 2), flush=True)
json.dump(dl, open(dl_path, 'w'), indent=0)
print('done', len(dl))
