#!/usr/bin/env python3
"""build_full_audio.py <bsched.json> : full VO + cue list (chapter cards, shot changes) for finalize_mix."""
import sys, json, re, os, glob, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(H, '../../../00-setup/engine/src/videos/nvidia-senate-hearing')
d = json.load(open(sys.argv[1])); SR = 24000; N = int(round(d['FULL_DUR'] * SR)) + SR; vo = np.zeros(N, np.float32)
src = ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(ENG, 'N[1-3].tsx'))))
cues = [{'t': 0, 'name': 'roomtone', 'gain': -34, 'loop': True}]
for c in d['ch']:
    a, sr = sf.read(os.path.join(H, 'ch', c['key'] + '.wav'), dtype='float32'); i = int(round(c['start'] * SR)); vo[i:i + len(a)] += a[:N - i]
    if c['card'] >= 0: cues += [{'t': round(c['card'] + 0.05, 2), 'name': 'whoosh', 'gain': -20}, {'t': round(c['card'] + 0.25, 2), 'name': 'boom', 'gain': -25}, {'t': round(c['start'] - 0.25, 2), 'name': 'swoosh_up', 'gain': -24}]
    lines = json.load(open(os.path.join(ENG, 'ch', c['key'] + '.json')))['lines']
    m = re.search(r'export const ' + c['key'].upper() + r': React\.FC = \(\) => \{((?:(?!export const).)*?)</AbsoluteFill>; \};', src, re.S)
    if m:
        for k, off, tr in re.findall(r'<Shot id="[^"]+" a=\{L\((\d+)\) - ([\d.]+)\}[^>]*?inTr="(\w+)"', m.group(1)):
            t = c['start'] + lines[int(k)]['start'] - float(off)
            cues.append({'t': round(t - 0.06, 2), 'name': {'whip': 'whip', 'zoom': 'whoosh'}.get(tr, 'click'), 'gain': -21})
    # soft pop on every question line (kid questions / bubbles)
    for l in lines:
        if l['text'].strip().endswith('?'): cues.append({'t': round(c['start'] + l['start'] - 0.05, 2), 'name': 'pop', 'gain': -26})
cues.sort(key=lambda x: x['t'])
sf.write(os.path.join(H, 'full_vo.wav'), vo[:int(round(d['FULL_DUR'] * SR))], SR)
json.dump({'duration': d['FULL_DUR'], 'cues': cues, 'ticks': []}, open(os.path.join(H, 'cues_full.json'), 'w'), indent=1)
from collections import Counter; print('vo', d['FULL_DUR'], Counter(x['name'] for x in cues))
