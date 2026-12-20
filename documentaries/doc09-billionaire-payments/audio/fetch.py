import json,subprocess,sys,os
d=json.load(open(sys.argv[1]))
ch=[c['text'] for c in json.load(open('chunks.json'))]
for m in d['media']:
    n=ch.index(m['prompt']); out=f'raw/chunk_{n:02d}.mp3'
    if 'words' in m: json.dump(m['words'],open(f'raw/chunk_{n:02d}.words.json','w'))
    if not os.path.exists(out): subprocess.run(['curl','-sS','-o',out,m['url']],check=True)
    print(n,m['duration_secs'],'words' in m)
