"""Word-aligned chunk splitter (fallback when split_chunk.py's silence DP misplaces cuts).
Usage: python3 split_words.py chunk.mp3 out_dir id1,id2,... text1|||text2|||...
Forced-aligns the chunk text (align.py, pocketsphinx), cuts at the middle of the gap between
the last word of line i and the first word of line i+1, then trims silence."""
import sys, os, re, json, subprocess, tempfile, numpy as np, soundfile as sf
src, out, ids = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
texts = sys.argv[4].split('|||')
here = os.path.dirname(os.path.abspath(__file__))
tmp = tempfile.mkdtemp()
words_per = []
for t in texts:
    disp = re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*", t.replace('(', ' ').replace(')', ' '))
    words_per.append(len(disp))
open(f'{tmp}/s.txt','w').write(' '.join(texts))
sp = os.path.join(os.path.dirname(os.path.abspath(out)), 'spoken.json')
if os.path.exists(sp): subprocess.run(['cp', sp, f'{tmp}/spoken.json'])
r = subprocess.run(['python3', f'{here}/align.py', src, f'{tmp}/s.txt', f'{tmp}/w.json'], capture_output=True, text=True)
if r.returncode: print(r.stdout, r.stderr, file=sys.stderr); sys.exit(1)
W = json.load(open(f'{tmp}/w.json'))
assert len(W) == sum(words_per), (len(W), sum(words_per))
SR = 48000
y = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout, np.float32)
hop = SR//100; n = len(y)//hop
e = np.array([np.sqrt(np.mean(y[i*hop:(i+1)*hop]**2)) for i in range(n)])
thr = max(1e-4, np.percentile(e[e>0], 90) * 0.03)
cuts = [0]; k = 0
for c in words_per[:-1]:
    k += c
    a, b = int(W[k-1]['end']*100), int(W[k]['start']*100)
    if b <= a: b = a + 1
    seg = e[a:b+1]
    cuts.append(a + int(np.argmin(seg)) if len(seg) else a)
cuts.append(n)
def trim(a):
    m = np.where(np.abs(a) > thr*2)[0]
    if len(m) == 0: return a
    return a[max(0, m[0]-int(.03*SR)): m[-1]+int(.08*SR)]
for idx, lid in enumerate(ids):
    a = trim(y[cuts[idx]*hop: cuts[idx+1]*hop])
    sf.write(f'{out}/{lid}.wav', a, SR, subtype='PCM_16')
    print(lid, round(len(a)/SR, 2))
