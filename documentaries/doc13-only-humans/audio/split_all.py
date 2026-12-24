import json,subprocess,sys,os
sys.path.insert(0,'../script'); from lines import LINES
txt={l[0]:l[2] for l in LINES}
ch=json.load(open('chunks.json'))
only=sys.argv[1:]
for i,c in enumerate(ch):
    f=f'raw/chunk_{i:02d}.mp3'
    if not os.path.exists(f) or (only and str(i) not in only): continue
    r=subprocess.run(['python3','../../../StickStory-Pack/00-setup/tools/voice/'+os.environ.get('SPLITTER','split_chunk.py'),f,'trim',','.join(c['ids']),'|||'.join(txt[x] for x in c['ids'])],capture_output=True,text=True)
    out=r.stdout.split('\n'); bad=[]
    for ln in out:
        if not ln.strip(): continue
        lid,sec=ln.split(); sec=float(sec); cps=len(txt[lid])/sec
        if cps<11 or cps>21: bad.append(f'{lid}:{sec}s/{cps:.1f}')
    print(i,'ok' if not bad else 'CHECK '+' '.join(bad), r.stderr[-200:])
