"""doc_voice.py – "human" documentary narrator from offline Kokoro (default am_fenrir = owner pick, doc01 sample 10).

usage: python3 doc_voice.py <lines.py dir> <out_dir> [voice=am_fenrir] [only_ids_comma]
Reads LINES=[(id, scene, text, pause)] and writes <out_dir>/<id>.wav (48 kHz mono 16-bit, edges trimmed).

What makes it sound less robotic (owner rule 2026-12-17: reuse this exact processing for every documentary):
  * every sentence is spoken separately with its own speed/pitch "acting" (punchy, question, number, dramatic, warm),
    plus a small deterministic jitter, so the delivery never sits on one tempo;
  * human-ish gaps between sentences (0.22–0.42 s, longer after a punch line);
  * scene moods: tense scenes a touch slower and lower, finale warm and slower;
  * "heavy" chain: formant-preserving pitch down (rubberband), warm low shelf, mud cut, presence lift,
    gentle compression, tiny early-reflection room (tonal, no noise/hiss/breaths – owner banned "shhh" sounds).
"""
import sys, os, re, hashlib, subprocess, tempfile, importlib.util
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.normpath(os.path.join(HERE, '../../../01-assets/tts'))
SR = 48000
BASE_SPEED = 0.90
HEAVY_PITCH = 0.965          # ≈ −0.6 semitone, formants kept
TENSE = {'heist', 'typo', 'russia', 'herstatt', 'derisk', 'cost'}
WARM = {'finale', 'finale2', 'finale3', 'outro', 'ana', 'remit'}
DRAMA = re.compile(r"\b(but|here's|strange|never|nobody|lost|stolen|vanish|billion|trillion|gone|wrong|broke|secret|nothing|only)\b", re.I)

def jitter(key, amt):
    h = int(hashlib.md5(key.encode()).hexdigest()[:8], 16) / 0xffffffff
    return 1 + (h * 2 - 1) * amt

def sentences(text):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9"$“])', text.strip())
    return [p for p in parts if p]

def act(sent, scene, key, i, n):
    """speed factor, pitch factor (1 = none), gain dB, pause after (s)"""
    w = len(sent.split()); sp = 1.0; pt = 1.0; g = 0.0; pause = 0.26
    if w <= 5:                     # punchy line: slower, lower, a bit stronger
        sp *= 0.88; pt *= 0.985; g += 1.0; pause = 0.38
    elif sent.endswith('?'):       # curious question: slower, lifts
        sp *= 0.93; pt *= 1.012; pause = 0.34
    elif w >= 22:                  # long explanation: flowing
        sp *= 1.03
    if re.search(r'[\d$%]', sent):  # numbers: clear and deliberate
        sp *= 0.95
    if DRAMA.search(sent):
        sp *= 0.96; g += 0.5
    if i == n - 1 and n > 1:       # land the last sentence of a line
        sp *= 0.97
    if scene in TENSE: sp *= 0.97; pt *= 0.99
    if scene in WARM: sp *= 0.96
    sp *= jitter(key + 's', 0.025); pt *= jitter(key + 'p', 0.006)
    pause *= jitter(key + 'g', 0.18)
    return sp, pt, g, pause

def post(x, sr, pitch):
    with tempfile.TemporaryDirectory() as d:
        a, b = f'{d}/a.wav', f'{d}/b.wav'
        sf.write(a, x, sr)
        af = (f"aresample={SR},rubberband=pitch={pitch:.4f}:formant=preserved:transients=smooth,"
              "highpass=f=60,lowshelf=f=140:g=3.5,equalizer=f=320:t=q:w=1.1:g=-2,"
              "equalizer=f=3400:t=q:w=1.2:g=2.2,highshelf=f=9000:g=-1.5,"
              "acompressor=threshold=-20dB:ratio=2.6:attack=8:release=140:makeup=2,"
              "aecho=1:1:11|23:0.10|0.06")
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-af', af, '-ac', '1', '-ar', str(SR), b], check=True)
        y, _ = sf.read(b, dtype='float32')
    return y

def trim(y, thr=0.012, pad=0.04):
    idx = np.where(np.abs(y) > thr)[0]
    if not len(idx): return y
    s = max(0, idx[0] - int(pad * SR)); e = min(len(y), idx[-1] + int(pad * 1.5 * SR))
    return y[s:e]

def main():
    ldir, out = sys.argv[1], sys.argv[2]
    voice = sys.argv[3] if len(sys.argv) > 3 else 'am_fenrir'
    only = set(sys.argv[4].split(',')) if len(sys.argv) > 4 and sys.argv[4] else None
    spec = importlib.util.spec_from_file_location('lines', os.path.join(ldir, 'lines.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    os.makedirs(out, exist_ok=True)
    k = Kokoro(MODEL + '/kokoro-v1.0.int8.onnx', MODEL + '/voices-v1.0.bin')
    for lid, scene, text, _ in m.LINES:
        if only and lid not in only: continue
        dst = f'{out}/{lid}.wav'
        if not only and os.path.exists(dst): continue
        ss = sentences(text); chunks = []
        for i, s in enumerate(ss):
            sp, pt, g, pause = act(s, scene, f'{lid}.{i}', i, len(ss))
            x, sr = k.create(s, voice=voice, speed=BASE_SPEED * sp, lang='en-us')
            y = trim(post(x, sr, HEAVY_PITCH * pt)) * (10 ** (g / 20))
            chunks.append(y)
            if i < len(ss) - 1: chunks.append(np.zeros(int(pause * SR), np.float32))
        y = np.concatenate(chunks)
        y = y / max(1e-6, np.abs(y).max()) * 0.9
        sf.write(dst, y, SR, subtype='PCM_16'); print(lid, round(len(y) / SR, 2), flush=True)

if __name__ == '__main__':
    main()
