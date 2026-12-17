# Final mix for the full doc01: narration + SFX + score (same balance as the approved sample).
# Music ~24 dB under the voice while Christopher speaks, ~14 dB under in pauses and chapter cards.
import json, wave, numpy as np, subprocess
SR=48000
def rd(p):
    w=wave.open(p); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; a=a.reshape(-1,w.getnchannels()).T
    assert sr==SR, (p, sr)
    return a if a.shape[0]==2 else np.vstack([a,a])
v=rd('narration.wav'); s=rd('sfx.wav'); m=rd('music.wav'); n=max(v.shape[1],s.shape[1],m.shape[1])
pad=lambda a: np.pad(a,((0,0),(0,n-a.shape[1])))
v,s,m=pad(v),pad(s),pad(m)
t=json.load(open('timing.json')); speak=np.zeros(n)
for L in t['lines']: speak[int((L['start']-0.15)*SR):int((L['end']+0.25)*SR)]=1
k=int(0.35*SR); sm=np.convolve(speak,np.ones(k)/k,'same')
g=10**((-24*sm - 14*(1-sm))/20)
out=v*1.0 + s*0.42 + m*g
out=out/np.abs(out).max()*0.9
w=wave.open('mix_pre.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out.T*32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix_pre.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','48000','full_mix.wav'],check=True)
print('full_mix.wav', n/SR)
