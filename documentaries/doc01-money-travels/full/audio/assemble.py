import sys, json, wave, numpy as np
sys.path.insert(0,'../script'); from lines import LINES, CHAPTERS, CHAPTER_GAP
SR=48000; LEAD=1.0; TAIL=4.0
def rd(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
t=LEAD; segs=[]; parts=[np.zeros(int(LEAD*SR))]; chaps=[]
for lid,scene,text,pause in LINES:
    if lid in CHAPTERS:
        n,title=CHAPTERS[lid]; chaps.append(dict(n=n,title=title,f0=round(t*30),f1=round((t+CHAPTER_GAP)*30)))
        parts.append(np.zeros(int(CHAPTER_GAP*SR))); t+=CHAPTER_GAP
    a=rd(f'trim/{lid}.wav'); d=len(a)/SR
    segs.append(dict(id=lid,scene=scene,text=text,start=round(t,3),end=round(t+d,3),f0=round(t*30),f1=round((t+d)*30)))
    pause = pause + (0.15 if pause >= 0.3 and scene != 'cold' else 0)
    parts+=[a,np.zeros(int(pause*SR))]; t+=d+pause
parts.append(np.zeros(int(TAIL*SR))); t+=TAIL
y=np.concatenate(parts); y=y/max(1e-6,np.abs(y).max())*0.89
w=wave.open('narration.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
json.dump(dict(total=round(t,3),frames=round(t*30),chapters=chaps,lines=segs),open('timing.json','w'),indent=1)
sp=sum(s['end']-s['start'] for s in segs); wc=sum(len(s['text'].split()) for s in segs)
print('total',round(t,1),'s =',round(t/60,2),'min; speech',round(sp/60,2),'min;',round(wc/sp*60),'wpm')
