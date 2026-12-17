import sys, json, wave, numpy as np
sys.path.insert(0,'../script'); from lines import LINES
SR=48000; LEAD=1.0; TAIL=2.6
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; return a
t=LEAD; segs=[]; parts=[np.zeros(int(LEAD*SR))]
for lid,text,pause in LINES:
    a=rd(f'trim/{lid}.wav'); d=len(a)/SR
    segs.append(dict(id=lid,text=text,start=round(t,3),end=round(t+d,3),f0=round(t*30),f1=round((t+d)*30)))
    parts+= [a, np.zeros(int(pause*SR))]; t+=d+pause
parts.append(np.zeros(int(TAIL*SR))); t+=TAIL
y=np.concatenate(parts); y=y/ max(1e-6,np.abs(y).max())*0.89
w=wave.open('narration.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
json.dump(dict(total=round(t,3),frames=round(t*30),lines=segs),open('timing.json','w'),indent=1)
print(round(t,2), round(t*30))
for s in segs: print(s['id'],s['f0'],s['f1'])
