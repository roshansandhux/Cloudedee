#!/usr/bin/env python3
"""timing.py PROJECT voice.mp3 [--keep-pauses] : script.md + finished voiceover -> vo.wav, timings.json (when every word is spoken)
timing.py PROJECT --silent [words a minute]   : no voice yet, estimated times and a silent track
script.md: one spoken line per row, "a01 | text". Rows starting with # are section titles. The recording is never cut or stretched."""
import sys, os, re, json, subprocess, difflib, numpy as np, soundfile as sf
P = sys.argv[1].rstrip('/'); SR = 48000; L = []
for r in open(P + '/script.md', encoding='utf-8'):
    m = re.match(r'^(\w+)\s*\|\s*(.+)$', r.strip())
    if m and re.match(r'^\w+\s*\|', m[2]): who, m2 = re.split(r'\s*\|\s*', m[2], maxsplit=1)   # "a01 | nana | text": somebody else than the narrator speaks
    elif m: who, m2 = 'N', m[2]
    if m: L.append(dict(id=m[1], who=who, text=re.sub(r'\[[^\]]*\]\s*', '', m2).strip()))
if not L: sys.exit('no lines found: write script.md as "a01 | text", one line per row')
if len({l['id'] for l in L}) < len(L): sys.exit('two lines share an id')
if sys.argv[2] == '--silent':
    t, wpm = .1, float(sys.argv[3]) if len(sys.argv) > 3 else 175
    for l in L:
        w = l['text'].split(); d = len(w) / wpm * 60; k = np.cumsum([0] + [len(x) + 2 for x in w]); k = k / k[-1] * d; l['words'] = [[x, round(t + k[i], 3), round(t + k[i + 1], 3)] for i, x in enumerate(w)]; t += d + .25
    x = np.zeros(int((t + .5) * SR)); sf.write(P + '/vo.wav', x, SR)
else:
    import sherpa_onnx as so
    M = next((d for d in (os.environ.get('SPEECH_MODEL', ''), os.path.expanduser('~/.cache/inkorama/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8'), os.path.expanduser('~/.cache/what-if-3d/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8')) if d and os.path.isdir(d)), None)
    if not M: sys.exit('the speech model is missing: ask the user, then run scripts/setup.sh --listen (490 MB)')
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-i', sys.argv[2], '-ac', '1', '-ar', str(SR), P + '/vo.wav'], check=True); x, _ = sf.read(P + '/vo.wav'); from scipy.signal import resample_poly; y = resample_poly(x, 1, 3).astype(np.float32); d = M + '/'
    r = so.OfflineRecognizer.from_transducer(d + 'encoder.int8.onnx', d + 'decoder.int8.onnx', d + 'joiner.int8.onnx', d + 'tokens.txt', num_threads=os.cpu_count(), model_type='nemo_transducer'); e = np.sqrt(np.convolve(y ** 2, np.ones(1600) / 1600, 'same')); pos = 0; W = []
    while pos < len(y):
        end = len(y) if len(y) - pos < 480000 else pos + 288000 + int(np.argmin(e[pos + 288000:pos + 448000])); s = r.create_stream(); s.accept_waveform(16000, y[pos:end]); r.decode_stream(s)
        for k, ts in zip(s.result.tokens, s.result.timestamps):
            T = pos / 16000 + ts
            if k[0] in ' ▁' or not W: W.append([k.strip(' ▁'), T, T + .12])
            else: W[-1][0] += k; W[-1][2] = T + .12
        pos = end
    n = lambda s: re.sub(r'\W', '', s.lower()); J = [w for l in L for w in l['text'].split()]; m = {}
    for a, b, k in difflib.SequenceMatcher(None, [n(w) for w in J], [n(w[0]) for w in W], autojunk=False).get_matching_blocks(): m.update({a + q: b + q for q in range(k)})
    print(f'heard {len(m)} of {len(J)} words'); 
    if len(m) < .6 * len(J): sys.exit('too few words match: is this the recording of this script?')
    miss = [w for i, w in enumerate(J) if i not in m]; print('not matched (time is estimated):', miss[:30]) if miss else None
    ks = sorted(m); st = np.interp(range(len(J) + 1), [-1] + ks + [len(J)], [0] + [W[m[k]][1] for k in ks] + [len(x) / SR]); h = SR // 200; rms = np.sqrt(np.convolve(x ** 2, np.ones(h * 3) / (h * 3), 'same'))[::h]; loud = rms > np.percentile(rms, 90) * .07; j = 0
    for l in L:
        w = l['text'].split(); a, z = st[j], st[j + len(w)]; last = j + len(w) - 1; i0 = max(0, int((a - .06) * 200)); q = np.where(loud[i0:max(i0 + 1, int((z - .03) * 200))])[0]; end = i0 / 200 + q[-1] / 200 + .02 if len(q) else (W[m[last]][2] if last in m else z)
        if len(q) and q[0] / 200 + i0 / 200 > a: st[j] = min(q[0] / 200 + i0 / 200, a + .15)
        l['words'] = [[v, round(float(st[j + k]), 3), round(float(st[j + k + 1]) if k + 1 < len(w) else max(end, st[j + k] + .12), 3)] for k, v in enumerate(w)]; j += len(w)
for l in L: l['start'], l['end'] = l['words'][0][1], l['words'][-1][2]
f = SR // 30; v = np.array([np.sqrt(np.mean(x[i:i + f] ** 2)) for i in range(0, len(x), f)]); v = np.clip(v / (np.percentile(v, 92) + 1e-6), 0, 1) ** .8
json.dump(dict(voice=round(len(x) / SR, 3), lines=L, env=[round(float(q), 2) for q in v]), open(P + '/timings.json', 'w'), ensure_ascii=False, indent=0)
for l in L: print(f"{l['id']}  {l['start']:7.2f}-{l['end']:7.2f}  {l['text']}")
print(f'{len(x) / SR:.1f} s; plan about {len(x) / SR / 1.6:.0f} shots')
