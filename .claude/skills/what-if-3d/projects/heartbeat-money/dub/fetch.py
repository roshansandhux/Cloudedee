"""Collects dub recordings from the session's status answers -> dub/packs.json, dub/packs/SESSION.mp3. plan: dub/sessions.tsv (lang, who, session, ids)"""
import json, sys, re, os, subprocess
P = [l.rstrip('\n').split('\t') for l in open('dub/sessions.tsv') if l.strip()]; got = {}
def walk(o):
    if isinstance(o, dict):
        if 'master_url' in o and 'words' in o: got[re.search(r'content_generation/([^/]+)/', o['url'])[1]] = o
        for v in o.values(): walk(v)
    elif isinstance(o, list): [walk(v) for v in o]
    elif isinstance(o, str) and o.startswith('{"generation_links"'): walk(json.loads(o))
for l in sys.stdin:
    if 'generation_links' in l:
        try: walk(json.loads(l))
        except ValueError: pass
out = []
for g, w, s, ids in P:
    if s not in got: print('missing', g, w, s); continue
    f = f'dub/packs/{s}.mp3'; out.append(dict(lang=g, who=w, session=s, ids=ids.split(), prompt=got[s]['prompt'], words=got[s]['words']))
    if not os.path.exists(f): subprocess.run(['curl', '-sSf', '--retry', '3', '-o', f, got[s]['master_url']], check=True)
json.dump(out, open('dub/packs.json', 'w'), ensure_ascii=False); print(len(out), 'of', len(P))
