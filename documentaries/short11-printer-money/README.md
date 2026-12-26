# How to rebuild short11 (first Short made in real 3D with Blender)
1. `uv venv --python 3.13 b3d && uv pip install --python b3d/bin/python bpy pillow fonttools brotli`
2. `python3 audio/voice.py <work>` (voice + timing.json); `tools/make_short11_audio.py 1 words.json <work> <dur>`; `tools/mix_short.sh <work> <dur>`
3. Font: save public/fonts/Montserrat-800.woff2 as `<work>/m800.ttf` (fontTools, flavor=None); `tex.py <work>/tex` draws every picture
4. `S11=<work> b3d/bin/python blender/render.py <frames> 67 9 1 <shot A..N> 1` (4 shots in parallel; existing frames are skipped). Quick check: `28 4 1 <shot> 12`
5. `b3d/bin/python compose.py <frames> <work>/m800.ttf <work>/full_mix.wav out.mp4`
Speed: 9 samples, no light tree, no subsurface = about 5–6 s per frame on 4 cores.

# Realistic version (folder real/ – the one to use)
1. Body files (CC0): `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/makehumancommunity/makehuman /home/user/makehumancommunity/makehuman`
2. `S11=<work>`; `t_h.py bill <face.jpg> 12` (portrait for the invented note), then `tex2.py <work>/tex <work>/m800.ttf <face.jpg>`
3. `renderx.py <frames> 60 9 1 <shot A..N>` (4 shots in parallel, about 7-9 s per finished frame on 4 cores, 2.5 h in all; existing frames are skipped). Quick look: `renderx.py <dir> 28 6 1 <shot> f0,20,40`
4. `LOOK=real compose.py <frames> <work>/m800.ttf <work>/final.wav out.mp4` (final.wav = full_mix.wav +1.6 dB with limiter)
