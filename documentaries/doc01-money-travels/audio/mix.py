# Final mix: narration + SFX + score. Music sits ~24 dB under the voice while Christopher speaks,
# and rises to ~14 dB under (relative) in the intro, the longer pauses and the title card.
import json, wave, numpy as np, subprocess
SR=48000
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; a=a.reshape(-1,w.getnchannels()).T
    return a if a.shape[0]==2 else np.vstack([a,a])
v=rd('narration.wav'); s=rd('sfx.wav'); m=rd('music.wav'); n=min(v.shape[1],s.shape[1],m.shape[1]); v,s,m=v[:,:n],s[:,:n],m[:,:n]
t=json.load(open('timing.json')); speak=np.zeros(n)
for L in t['lines']: speak[int((L['start']-0.15)*SR):int((L['end']+0.25)*SR)]=1
k=int(0.35*SR); sm=np.convolve(speak,np.ones(k)/k,'same')  # smooth gain changes
g_db=-24*sm + -14*(1-sm); g=10**(g_db/20)
out=v*1.0 + s*0.42 + m*g
out=out/np.abs(out).max()*0.9
w=wave.open('mix_pre.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out.T*32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix_pre.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','48000','mix.wav'],check=True)
print('mix.wav')
