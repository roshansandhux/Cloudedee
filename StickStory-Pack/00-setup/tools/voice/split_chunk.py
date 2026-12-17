"""Split one ElevenLabs chunk (lines joined by '[long pause]') into per-line WAVs.
Usage: python3 split_chunk.py chunk.mp3 out_dir id1,id2,... text1|||text2|||...
Picks N-1 silence gaps with a DP that rewards long gaps and penalises line lengths far from their text length."""
import sys, subprocess, numpy as np, soundfile as sf
src, out, ids = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
texts = sys.argv[4].split('|||')
SR = 48000
raw = subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
y = np.frombuffer(raw, np.float32)
hop = SR//100; n = len(y)//hop
e = np.array([np.sqrt(np.mean(y[i*hop:(i+1)*hop]**2)) for i in range(n)])
thr = max(1e-4, np.percentile(e[e>0], 90) * 0.03)
quiet = e < thr
gaps = []; i = 0
while i < n:
    if quiet[i]:
        j = i
        while j < n and quiet[j]: j += 1
        if i > 0 and j < n and j-i >= 15: gaps.append((j-i, i, j))
        i = j
    else: i += 1
k = len(ids) - 1
big = [g for g in gaps if g[0] >= (int(sys.argv[5]) if len(sys.argv) > 5 else 60)]
if len(big) >= k: gaps = big
w = np.array([len(t) for t in texts], float); exp = np.cumsum(w)[:-1] / w.sum() * n
G = len(gaps); mid = [(g[1]+g[2])/2 for g in gaps]
INF = 1e18
# dp[c][g]: best score placing cut c at gap g
dp = np.full((k, G), -INF); bk = np.zeros((k, G), int)
def sc(c, g): return gaps[g][0]/100*2.0 - ((mid[g]-exp[c])/100)**2*0.08
for g in range(G): dp[0][g] = sc(0, g)
for c in range(1, k):
    for g in range(c, G):
        p = int(np.argmax(dp[c-1][:g])); dp[c][g] = dp[c-1][p] + sc(c, g); bk[c][g] = p
if k:
    g = int(np.argmax(dp[k-1])); sel = [g]
    for c in range(k-1, 0, -1): g = bk[c][g]; sel.append(g)
    sel = sorted(sel)
else: sel = []
cuts = [0] + [int(mid[g]) for g in sel] + [n]
def trim(a):
    m = np.where(np.abs(a) > thr*2)[0]
    if len(m) == 0: return a
    return a[max(0, m[0]-int(.03*SR)): m[-1]+int(.08*SR)]
for idx, lid in enumerate(ids):
    a = trim(y[cuts[idx]*hop: cuts[idx+1]*hop])
    sf.write(f'{out}/{lid}.wav', a, SR, subtype='PCM_16')
    print(lid, round(len(a)/SR, 2))
