# How to rebuild short11 (first Short made in real 3D with Blender)
1. `uv venv --python 3.13 b3d && uv pip install --python b3d/bin/python bpy pillow fonttools brotli`
2. `python3 audio/voice.py <work>` (voice + timing.json); `tools/make_short11_audio.py 1 words.json <work> <dur>`; `tools/mix_short.sh <work> <dur>`
3. Font: save public/fonts/Montserrat-800.woff2 as `<work>/m800.ttf` (fontTools, flavor=None); `tex.py <work>/tex` draws every picture
4. `S11=<work> b3d/bin/python blender/render.py <frames> 67 9 1 <shot A..N> 1` (4 shots in parallel; existing frames are skipped). Quick check: `28 4 1 <shot> 12`
5. `b3d/bin/python compose.py <frames> <work>/m800.ttf <work>/full_mix.wav out.mp4`
Speed: 9 samples, no light tree, no subsurface = about 5–6 s per frame on 4 cores.
