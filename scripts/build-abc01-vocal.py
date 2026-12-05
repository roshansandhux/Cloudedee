"""Builds the sung/spoken vocal track for abc01 ("What's in My Alphabet Lunchbox?") with the FREE offline
Kokoro voice (no ElevenLabs credits). Usage (from the repo root):

    python3 -I scripts/build-abc01-vocal.py        # then: npm run sfx  (mixes it into music/lunchbox.wav)

Perfect sync: every word of every lyric line is synthesized on its own, its real start is found in the waveform
(energy onset, not a guessed timestamp) and that start is dropped exactly on the beat where the karaoke strip
lights the word (src/generated/abc01-song.json). Each word is then fitted to its slot (sped up if too long,
gently stretched if very short) so the voice and the highlighted lyric always move together.

Needs: pip install kokoro-onnx soundfile numpy; the Kokoro model files (see MODEL_DIR) and ffmpeg.
"""
import json, os, re, shutil, subprocess, sys, tempfile, glob
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.environ.get("KOKORO_DIR", os.path.join(ROOT, "StickStory-Pack", "01-assets", "tts"))
VOICE = os.environ.get("ABC_VOICE", "af_heart")  # warm, friendly female voice
SPEED = 1.0
SR = 44100
OUT = os.path.join(ROOT, "public", "voices", "abc01", "vocal.wav")

timing = json.load(open(os.path.join(ROOT, "src", "generated", "abc01-song.json")))
SPB = 60.0 / timing["bpm"]


def find_ffmpeg():
    for c in [shutil.which("ffmpeg")] + glob.glob(os.path.join(ROOT, "node_modules", "@remotion", "compositor-*", "ffmpeg")):
        if c and os.path.exists(c):
            return c
    sys.exit("ffmpeg not found")


FF = find_ffmpeg()
kokoro = Kokoro(os.path.join(MODEL_DIR, "kokoro-v1.0.int8.onnx"), os.path.join(MODEL_DIR, "voices-v1.0.bin"))

# Letter SOUNDS (phonics) as phonemes, letter NAMES spelled so the voice says "ay, bee, see, dee, ee".
PHONICS = {"a": "æ", "b": "bə", "c": "kə", "d": "də", "e": "ɛ"}
NAMES = {"a": "Ay", "b": "Bee", "c": "See", "d": "Dee", "e": "Ee"}


def speech_for(word, kind):
    """(text, is_phonemes) to synthesize for one lyric word."""
    bare = re.sub(r"[^A-Za-z'-]", "", word)
    punct = "!" if "!" in word or "?" in word else ""
    if len(bare) == 1 and bare.lower() in PHONICS:
        # "a… a… a…" / "a, a, apple" = the letter SOUND; "Big A, little a" / "A is for" / "A, B, C" = the NAME
        if kind == "sound":
            return PHONICS[bare.lower()], True
        return NAMES[bare.lower()] + (punct or "!"), False
    return bare + (punct or "!"), False


cache = {}
tmp = tempfile.mkdtemp(prefix="abcvoc-")


def synth(text, phon):
    key = (text, phon)
    if key not in cache:
        a, sr = kokoro.create(text, voice=VOICE, speed=SPEED, lang="en-us", is_phonemes=phon)
        cache[key] = resample(np.asarray(a, dtype=np.float32), sr)
    return cache[key]


def ff(x, filt):
    """Run a mono float buffer through an ffmpeg audio filter at 44.1 kHz."""
    a, b = os.path.join(tmp, "a.wav"), os.path.join(tmp, "b.wav")
    sf.write(a, x, SR, subtype="FLOAT")
    subprocess.run([FF, "-y", "-loglevel", "error", "-i", a, "-af", filt, "-ar", str(SR), "-ac", "1", b], check=True)
    y, _ = sf.read(b, dtype="float32")
    return y


def resample(x, sr):
    a = os.path.join(tmp, "r.wav")
    sf.write(a, x, sr, subtype="FLOAT")
    b = os.path.join(tmp, "r2.wav")
    subprocess.run([FF, "-y", "-loglevel", "error", "-i", a, "-ar", str(SR), "-ac", "1", b], check=True)
    y, _ = sf.read(b, dtype="float32")
    return y


def trim(x):
    """Cut to the voiced part: onset = first 10 ms frame above 6% of the loudest frame, same for the end."""
    hop = int(0.01 * SR)
    n = max(1, len(x) // hop)
    rms = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2) + 1e-12) for i in range(n)])
    on = np.where(rms > rms.max() * 0.06)[0]
    s = max(0, on[0] * hop - int(0.012 * SR))  # keep a hair of the consonant attack
    e = min(len(x), (on[-1] + 2) * hop)
    return x[s:e]


def atempo(x, factor):
    chain, f = [], factor
    while f > 2:
        chain.append("atempo=2"); f /= 2
    while f < 0.5:
        chain.append("atempo=0.5"); f /= 0.5
    chain.append(f"atempo={f:.4f}")
    return ff(x, ",".join(chain))


def fade(x, a=0.004, r=0.035):
    x = x.copy()
    na, nr = min(len(x), int(a * SR)), min(len(x), int(r * SR))
    if na: x[:na] *= np.linspace(0, 1, na)
    if nr: x[-nr:] *= np.linspace(1, 0, nr)
    return x


total = timing["totalBeats"] * SPB + 2.5
out = np.zeros(int(total * SR) + 1, dtype=np.float32)
LEAD = 0.015  # the word's attack starts 15 ms before the beat so the vowel lands on it
placed = 0
for sec in timing["sections"]:
    for line in sec["lines"]:
        words = line["words"]
        for i, w in enumerate(words):
            at = (sec["startBeat"] + w["beat"]) * SPB
            nxt = (sec["startBeat"] + words[i + 1]["beat"]) * SPB if i + 1 < len(words) else at + 1.6 * SPB
            slot = nxt - at
            text, phon = speech_for(w["w"], line["kind"])
            x = trim(synth(text, phon))
            dur = len(x) / SR
            if dur > slot * 0.9:  # too long for its beat: speed it up (keeps pitch)
                x = atempo(x, min(1.7, dur / (slot * 0.88)))
            elif dur < slot * 0.45 and line["kind"] != "spoken":  # very short: hold it a bit, sing-song
                x = atempo(x, max(0.78, dur / (slot * 0.45)))
            x = fade(x[: int(slot * SR)])
            o = int(round((at - LEAD) * SR))
            out[o:o + len(x)] += x[: max(0, len(out) - o)]
            placed += 1

peak = np.abs(out).max()
out *= 0.9 / peak
sf.write(OUT, out, SR, subtype="PCM_16")
shutil.rmtree(tmp, ignore_errors=True)
print(f"vocal.wav {total:.1f}s · {placed} words placed on their beats · voice {VOICE} (offline Kokoro)")
