# Free, local text-to-speech (Kokoro, open-source, runs on your own computer – no account, no credits).
# Usage:  python3 scripts/tts-local.py fs01      (after `npm run lines -- fs01`)
# Reads episodes/<ep>/lines.json, writes episodes/<ep>/raw/<lineId>.wav for every line that has a
# "tts" voice in src/cast.json. Existing files are skipped (delete one to re-record it).
# Then run `npm run voices:import -- <ep>` to convert, add voice effects and lip-sync data.
# First run: pip install kokoro-onnx soundfile   (the model, ~350 MB, downloads itself into .kokoro/)
import json, os, re, sys, urllib.request
import soundfile as sf
from kokoro_onnx import Kokoro

ep = sys.argv[1] if len(sys.argv) > 1 else sys.exit('usage: python3 scripts/tts-local.py <episode-id>')
MODEL_DIR = '.kokoro'
BASE = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
os.makedirs(MODEL_DIR, exist_ok=True)
for f in ['kokoro-v1.0.onnx', 'voices-v1.0.bin']:
    p = os.path.join(MODEL_DIR, f)
    if not os.path.exists(p):
        print(f'downloading {f} (one time only)...')
        urllib.request.urlretrieve(BASE + f, p)

k = Kokoro(os.path.join(MODEL_DIR, 'kokoro-v1.0.onnx'), os.path.join(MODEL_DIR, 'voices-v1.0.bin'))
cast = json.load(open('src/cast.json'))
lines = json.load(open(f'episodes/{ep}/lines.json'))
raw = f'episodes/{ep}/raw'
os.makedirs(raw, exist_ok=True)

def speed_for(tags, base):
    t = tags.lower()
    s = base
    if re.search(r'slow|deliberate|quiet|whisper|heavy|barely', t): s *= 0.92
    if re.search(r'fast|excited|desperate|panick', t): s *= 1.08
    return s

for l in lines:
    tts = cast.get(l['who'], {}).get('tts')
    out = os.path.join(raw, f"{l['id']}.wav")
    if not tts or os.path.exists(out):
        continue
    tags = ' '.join(re.findall(r'\[([^\]]*)\]', l['text']))
    text = re.sub(r'\[[^\]]*\]\s*', '', l['text']).strip()
    # numbers read better spelled the way a person says them
    text = re.sub(r'\$([\d,]+(?:\.\d+)?)', r'\1 dollars', text).replace('...', '…')
    if tts.get('engine') == 'edge':
        # Microsoft Edge neural voice (free, online: needs speech.platform.bing.com)
        import asyncio, subprocess, edge_tts
        mp3 = out[:-4] + '.mp3'
        asyncio.run(edge_tts.Communicate(text, tts['voice'], rate=tts.get('rate', '+0%'), proxy=os.environ.get('HTTPS_PROXY')).save(mp3))
        ff = 'node_modules/ffmpeg-static/ffmpeg'
        subprocess.run([ff if os.path.exists(ff) else 'ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-ar', '44100', out], check=True)
        os.remove(mp3)
        print(f"  {l['id']}: edge {tts['voice']}  {text[:60]}")
        continue
    samples, sr = k.create(text, voice=tts['voice'], speed=speed_for(tags, tts.get('speed', 1.0)), lang='en-us')
    sf.write(out, samples, sr)
    print(f"  {l['id']}: {len(samples)/sr:.2f}s  {text[:60]}")
print('done')
