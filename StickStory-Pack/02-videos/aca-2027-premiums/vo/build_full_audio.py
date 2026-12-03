#!/usr/bin/env python3
"""build_full_audio.py <sched.json> : full VO (sample + chapters on the master schedule) + cue list for finalize_mix."""
import sys, json, re, numpy as np, soundfile as sf, os
H = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(H, '../../../00-setup/engine/src/videos/aca-2027-premiums')
d = json.load(open(sys.argv[1])); SR = 24000; N = int(round(d['FULL_DUR'] * SR)) + SR; vo = np.zeros(N, np.float32)
def put(f, t):
    a, sr = sf.read(f, dtype='float32'); assert sr == SR; i = int(round(t * SR)); vo[i:i + len(a)] += a[:N - i]
put(os.path.join(H, 'sample_vo.wav'), 0)
cues = [c for c in json.load(open(os.path.join(H, 'cues_sample.json')))['cues'] if c['name'] != 'roomtone' and c['t'] < d['SAMPLE_DURATION'] - 0.2]
cues.append({'t': 0, 'name': 'roomtone', 'gain': -34, 'loop': True})
files = {'ch6': 'Ch6', 'ch6b': 'Ch6', 'chx': 'Ch6', 'ch8': 'Ch7', 'ch7': 'Ch7'}
for c in d['ch']:
    put(os.path.join(H, 'ch', c['key'] + '.wav'), c['start'])
    cues += [{'t': round(c['card'] + 0.05, 2), 'name': 'whoosh', 'gain': -20}, {'t': round(c['card'] + 0.25, 2), 'name': 'boom', 'gain': -24},
             {'t': round(c['start'] - 0.25, 2), 'name': 'swoosh_up', 'gain': -24}]
    # whip at each shot change inside the chapter (numeric a= values of the chapter's Shot list)
    src = open(os.path.join(ENG, files.get(c['key'], 'Ch' + c['key'][2:]) + '.tsx')).read()
    comp = {'ch6': 'Ch6', 'ch6b': 'Ch6b', 'chx': 'ChX', 'ch7': 'Ch7', 'ch8': 'Ch8'}.get(c['key'], 'Ch' + c['key'][2:])
    m = re.search(r'export const ' + comp + r': React\.FC[^\n]*\n?((?:.*\n){0,20}?.*?</AbsoluteFill>)', src)
    for a, tr in re.findall(r'<Shot id="[^"]+" a=\{([\d.]+)\}[^>]*?inTr="(\w+)"', m.group(1) if m else ''):
        name = {'whip': 'whip', 'zoom': 'whoosh', 'cut': 'click'}.get(tr, 'whip')
        cues.append({'t': round(c['start'] + float(a) - 0.08, 2), 'name': name, 'gain': -21 if name != 'click' else -24})
cues.sort(key=lambda x: x['t'])
sf.write(os.path.join(H, 'full_vo.wav'), vo[:int(round(d['FULL_DUR'] * SR))], SR)
json.dump({'duration': d['FULL_DUR'], 'cues': cues, 'ticks': []}, open(os.path.join(H, 'cues_full.json'), 'w'), indent=1)
print('vo', d['FULL_DUR'], 'cues', len(cues))
