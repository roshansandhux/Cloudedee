#!/usr/bin/env python3
"""build_audio.py s1|s2|s3 : cue list (whips/whooshes at shot changes, pop at start) for finalize_mix."""
import sys, json, re, os, soundfile as sf
k = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(H, '../../../00-setup/engine/src/videos/gold-fed-shorts')
lines = json.load(open(os.path.join(ENG, 'ch', k + '.json')))['lines']; src = open(os.path.join(ENG, 'S' + k[1] + '.tsx')).read()
dur = sf.info(os.path.join(H, k + '.wav')).duration + 1.2
cues = [{'t': 0, 'name': 'roomtone', 'gain': -34, 'loop': True}, {'t': 0.25, 'name': 'boom', 'gain': -24}]
for kk, off, tr in re.findall(r'<Shot id="[^"]+" a=\{L\((\d+)\) - ([\d.]+)\}[^>]*?inTr="(\w+)"', src):
    t = lines[int(kk)]['start'] - float(off); cues.append({'t': round(t - 0.06, 2), 'name': {'whip': 'whip', 'zoom': 'whoosh'}.get(tr, 'click'), 'gain': -21})
for l in lines:
    if l['text'].strip().endswith('?'): cues.append({'t': round(l['start'] - 0.05, 2), 'name': 'pop', 'gain': -26})
json.dump({'duration': dur, 'cues': sorted(cues, key=lambda x: x['t']), 'ticks': []}, open(os.path.join(H, k + '_cues.json'), 'w'), indent=1)
print(k, round(dur, 2), len(cues))
