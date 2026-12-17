import sys, json, wave, numpy as np
sys.path.insert(0,'../script'); from lines import LINES, CHAPTERS, CHAPTER_GAP
SR=48000; LEAD=1.0; TAIL=4.0
def rd(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
import os, subprocess
# Cold open = the approved sample animation with fixed frames: anchor cold lines to the sample's line starts
# (timing_christopher.json) and squeeze a line with atempo only if it would overrun its slot.
OLD={l['id']:l for l in json.load(open('timing_christopher.json'))['lines']} if os.path.exists('timing_christopher.json') else None
COLD_T=json.load(open('timing_christopher.json'))['chapters'][0]['f0']/30 if OLD else None
def fit(a,slot):
    if len(a)/SR<=slot: return a
    import soundfile as sf; sf.write('/tmp/_c.wav',a,SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/_c.wav','-af',f'atempo={len(a)/SR/slot:.4f}','/tmp/_d.wav'],check=True)
    return sf.read('/tmp/_d.wav',dtype='float32')[0]
ids=[l[0] for l in LINES]
t=LEAD; segs=[]; parts=[np.zeros(int(LEAD*SR))]; chaps=[]
for lid,scene,text,pause in LINES:
    if OLD and scene!='cold' and segs and segs[-1]['scene']=='cold':
        parts.append(np.zeros(max(0,int((COLD_T-t)*SR)))); t=max(t,COLD_T)
    if lid in CHAPTERS:
        n,title=CHAPTERS[lid]; chaps.append(dict(n=n,title=title,f0=round(t*30),f1=round((t+CHAPTER_GAP)*30)))
        parts.append(np.zeros(int(CHAPTER_GAP*SR))); t+=CHAPTER_GAP
    a=rd(f'trim/{lid}.wav')
    if OLD and scene=='cold':
        st=OLD[lid]['start']; parts.append(np.zeros(max(0,int((st-t)*SR)))); t=max(t,st)
        nxt=ids[ids.index(lid)+1]; slot=(OLD[nxt]['start'] if LINES[ids.index(lid)+1][1]=='cold' else COLD_T-0.6)-st-0.3
        a=fit(a,slot); pause=0
    d=len(a)/SR
    segs.append(dict(id=lid,scene=scene,text=text,start=round(t,3),end=round(t+d,3),f0=round(t*30),f1=round((t+d)*30)))
    pause = pause + (0.15 if pause >= 0.3 and scene != 'cold' else 0)
    parts+=[a,np.zeros(int(pause*SR))]; t+=d+pause
parts.append(np.zeros(int(TAIL*SR))); t+=TAIL
y=np.concatenate(parts); y=y/max(1e-6,np.abs(y).max())*0.89
w=wave.open('narration.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
json.dump(dict(total=round(t,3),frames=round(t*30),chapters=chaps,lines=segs),open('timing.json','w'),indent=1)
sp=sum(s['end']-s['start'] for s in segs); wc=sum(len(s['text'].split()) for s in segs)
print('total',round(t,1),'s =',round(t/60,2),'min; speech',round(sp/60,2),'min;',round(wc/sp*60),'wpm')
