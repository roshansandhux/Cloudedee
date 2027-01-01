"""dub.py LANG [LAST_ID] : translated recordings -> dub/LANG/vo.wav, every sentence starts exactly where the English one starts.
Reads dub/packs.json (one entry per recording: lang, who, ids, words, session), timings.json (English) and out/cues.json.
A sentence that is too long is made a little faster; what does not fit is reported."""
import sys, json, re, subprocess as sp, numpy as np, soundfile as sf
SR = 48000; G = sys.argv[1]; LAST = sys.argv[2] if len(sys.argv) > 2 else None; MAX = 1.32
E = json.load(open('timings.json')); L = E['lines']; ids = [l['id'] for l in L]; L = L[:ids.index(LAST) + 1] if LAST else L
NEXT = {a['id']: b['start'] for a, b in zip(E['lines'], E['lines'][1:])}; NEXT[E['lines'][-1]['id']] = E['voice']
PHONE = ('b02', 'b04', 'b06', 'j08', 'j11'); LOUD = dict(e02=-18, e03=-18, k12=-17, l12=-17, m05=-18, k14=-17)
ff = lambda *a, **k: sp.run(['ffmpeg', '-v', 'error', *a], capture_output=True, check=True, **k).stdout
endp = lambda w: bool(re.search(r'[.!?…।؟]["»”)]*$', w))
def sent(W):   # words -> sentences
    o = [[]]
    for w in W:
        o[-1].append(w)
        if endp(w[0]): o.append([])
    return [s for s in o if s]
clip = {}
for p in json.load(open('dub/packs.json')):
    if p['lang'] != G: continue
    y = np.frombuffer(ff('-i', f"dub/packs/{p['session']}.mp3", '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'), 'f4').astype(float); k = 0
    for i, q in zip(p['ids'], re.split(r'\n\n', p['prompt'])):
        n = len(q.split()); w = p['words'][k:k + n]; k += n; tag = 0; r = []
        assert q.split() == [x['text'] for x in w], (q, w)
        for x in w:
            if x['text'][0] == '[': tag = 1
            if not tag: r.append([x['text'], x['start'], x['end']])
            if x['text'][-1] == ']': tag = 0
        nx = p['words'][k]['start'] if k < len(p['words']) else len(y) / SR
        clip[i] = (y, r, nx)
h = 480
def quiet(y, a, b):   # quietest 20 ms between a and b
    b = min(len(y), max(int(a * SR) + 2 * h, int(b * SR))); a = max(0, min(int(a * SR), b - 2 * h)); z = [np.abs(y[j:j + 2 * h]).mean() for j in range(a, max(a + 1, b - 2 * h), h // 2)]; return (a + int(np.argmin(z)) * (h // 2) + h) / SR
def loud(y, i):
    m = sp.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'apad=pad_dur=3,loudnorm=print_format=json', '-f', 'null', '-'], input=y.astype('f4').tobytes(), capture_output=True).stderr.decode(); return float(json.loads(m[m.rindex('{'):])['input_i'])
out = np.zeros(int((E['voice'] + 2) * SR)); free = 0; rep = []
for l in L:
    i = l['id']; y, W, nx = clip[i]; S = sent(W); T = sent(l['words']); T = T if len(T) == len(S) else [l['words']]; S = S if len(T) == len(S) else [W]
    cut = [max(0, W[0][1] - .03)] + [quiet(y, a[-1][2] - .12, b[0][1] + .04) for a, b in zip(S, S[1:])] + [min(len(y) / SR, quiet(y, W[-1][2] - .02, max(W[-1][2] + .05, nx + .04)))]
    g = 10 ** ((LOUD.get(i, -16) - loud(y[int(cut[0] * SR):int(cut[-1] * SR)], i)) / 20)
    for k, (s, t) in enumerate(zip(S, T)):
        c = y[int(cut[k] * SR):int(cut[k + 1] * SR)] * g; e = np.array([np.sqrt((c[a:a + h] ** 2).mean()) for a in range(0, len(c) - h + 1, h)]); on = np.where(e > .008)[0]; c = c[max(0, on[0] - 2) * h:(on[-1] + 6) * h]
        at = max(t[0][1], free); lim = (T[k + 1][0][1] if k + 1 < len(T) else NEXT[i]) - .03; d = len(c) / SR; tp = min(MAX, max(1, d / max(.2, lim - at))); fl = f'atempo={tp:.4f}' + (',highpass=f=330,lowpass=f=3300' if i in PHONE else '')
        c = np.frombuffer(ff('-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', fl, '-f', 'f32le', '-', input=c.astype('f4').tobytes()), 'f4').astype(float); c = np.where(abs(c) > .8, np.sign(c) * (.8 + .2 * np.tanh((abs(c) - .8) / .2)), c)
        n = min(300, len(c) // 4); c[:n] *= np.linspace(0, 1, n); c[-n:] *= np.linspace(1, 0, n); a = int(at * SR); out[a:a + len(c)] += c; free = at + len(c) / SR
        rep.append((i, k, round(at - t[0][1], 2), round(tp, 2), round(free - t[-1][2], 2)))
import os
os.makedirs(f'dub/{G}', exist_ok=True); sf.write(f'dub/{G}/vo.wav', out, SR)
print(G, len(L), 'lines', len(rep), 'sentences; late starts:', [r[:3] for r in rep if r[2] > .05], '; faster than 1.2:', [(r[0], r[1], r[3]) for r in rep if r[3] > 1.2], '; biggest start error', max(r[2] for r in rep), 's')
