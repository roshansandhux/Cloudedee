#!/usr/bin/env python3
"""chapters.py PROJECT [JOBS] : small preview of a drawn film, one clip per chapter of script.md, for the What If Studio.
Needs out/mix.wav (sound.py). Writes out/preview/chNN-HASH.mp4 (picture), chNN.mp4 (with sound), chNN-0/1/2.jpg, sheet.jpg and project.json.
Chapters whose places are not drawn yet are left out; run it again later: finished chapters are kept."""
import sys, json, re, os, subprocess, math, hashlib
from concurrent.futures import ThreadPoolExecutor
P = os.path.abspath(sys.argv[1]) + '/'; J = int(sys.argv[2]) if len(sys.argv) > 2 else 2; O = P + 'out/preview/'; os.makedirs(O, exist_ok=True); K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True).stdout
T = {l['id']: l for l in json.load(open(P + 'timings.json'))['lines']}; sh = [(float(a), float(b), c) for a, b, c in (x.split() for x in run('node', K + '/engine/film.js', P, 'list').splitlines() if re.match(r'[\d.]+ [\d.]+ \w+$', x))]; H = []; h = None
for l in open(P + 'script.md'):
    m = re.match(r'# (\d+) (.*?)(?: \([\d, ]+\))?$', l.strip())
    if m: h = (int(m[1]), m[2]); continue
    m = re.match(r'(\w+) \|', l)
    if m and h: H.append((*h, min((s[0] for s in sh), key=lambda a: abs(a - T[m[1]]['start'])))); h = None
E = sh[-1][1]; cut = [math.ceil(x[2] * 15 - 1e-6) for x in H] + [int(E * 15)]; src = b''.join(open(P + f, 'rb').read() for f in sorted(os.listdir(P)) if f.endswith('.js') and f != 'audio.js') + open(K + '/engine/film.js', 'rb').read()
def make(i):
    n, title, t0 = H[i]; t1 = H[i + 1][2] if i + 1 < len(H) else E; use = sorted({c for a, b, c in sh if t0 - .001 <= a < t1 - .001}); miss = [c for c in use if not os.path.exists(P + f'out/plates/{c}.json')]
    if miss: print(f'ch{n:02d} waits for', *miss, flush=True); return None
    key = hashlib.sha1(b''.join(open(P + f'out/plates/{c}.json', 'rb').read() for c in use) + f'{cut[i]} {cut[i+1]}'.encode() + src).hexdigest()[:8]; pic = O + f'ch{n:02d}-{key}.mp4'; out = O + f'ch{n:02d}.mp4'; a, b = cut[i], cut[i + 1]; d = (b - a) / 15
    if not os.path.exists(pic): run('node', K + '/engine/film.js', P, 'preview', str(a), str(b), pic + '.tmp.mp4'); os.rename(pic + '.tmp.mp4', pic)
    run('ffmpeg', '-y', '-v', 'error', '-i', pic, '-ss', str(a / 15), '-t', str(d), '-i', P + 'out/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '80k', '-movflags', '+faststart', out)
    q = [x.split(',') for x in run('ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,nb_read_packets,duration', '-of', 'csv=p=0', out).split()]; v = next(x for x in q if x[0] == 'video'); s = next(x for x in q if x[0] == 'audio'); num = lambda x: sorted(float(y) for y in x[1:]); ok = float(b - a) in num(v) and abs(num(s)[0] - d) < .06
    for j, u in enumerate((.4, d / 2, d - .4)): run('ffmpeg', '-y', '-v', 'error', '-ss', f'{u:.2f}', '-i', out, '-frames:v', '1', '-q:v', '3', O + f'ch{n:02d}-{j}.jpg')
    print(f'ch{n:02d} done {d:.1f} s', 'ok' if ok else 'LENGTH WRONG', flush=True); return dict(id=f'ch{n:02d}', title=title[0].upper() + title[1:], clip=f'clips/ch{n:02d}.mp4', duration=d, at=a / 15)
with ThreadPoolExecutor(J) as ex: R = [r for r in ex.map(make, range(len(H))) if r]
t = open(P + 'script.md').readline().lstrip('# ').split('? ')[0] + '?'; json.dump(dict(kind='clips', title=t, total=cut[-1] / 15, chapters=len(H), scenes=R), open(O + 'project.json', 'w'), indent=1); print(len(R), 'of', len(H), 'chapters ready')
