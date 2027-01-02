"""Collects the recordings from the status answers: voice/packs/SESSION.mp3 and packs.json (prompt, word times)."""
import json, sys, glob, subprocess, re, os
from concurrent.futures import ThreadPoolExecutor
packs=[l.split() for l in open('packs.tsv') if l.strip()]
got={}
def walk(o):
    if isinstance(o,dict):
        if 'master_url' in o and 'url' in o and 'prompt' in o:
            m=re.search(r'content_generation/([^/]+)/',o['url'])
            if m and ('words' in o or m.group(1) not in got): got[m.group(1)]=o
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
    elif isinstance(o,str) and o.startswith('{"generation_links"'):
        try: walk(json.loads(o))
        except ValueError: pass
for f in sys.argv[1:]:
    for l in open(f):
        if 'generation_links' in l:
            try: walk(json.loads(l))
            except ValueError: pass
out=[]
for who,s in packs:
    if s not in got: print('missing',who,s); continue
    o=got[s]; out.append(dict(session=s,who=who,prompt=o['prompt'],dur=o['duration_secs'],words=o.get('words'),voice=o['voice']['name']))
def dl(p):
    f=f"voice/packs/{p['session']}.mp3"
    if not os.path.exists(f): subprocess.run(['curl','-sSf','--retry','3','-o',f,got[p['session']]['master_url']],check=True)
with ThreadPoolExecutor(8) as e: list(e.map(dl,out))
json.dump(out,open('packs.json','w'),ensure_ascii=False)
print(len(out),'packs',sum(p['dur'] for p in out),'s')
