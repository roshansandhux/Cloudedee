import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("01-assets/tts/kokoro-v1.0.int8.onnx", "01-assets/tts/voices-v1.0.bin")
paras=[p.strip() for p in open(sys.argv[1]).read().split("\n\n") if p.strip()]
out=[]; segs=[]; t=0.0; sr=24000; gap=np.zeros(int(0.38*sr),dtype=np.float32)
for i,p in enumerate(paras):
    a,sr=k.create(p, voice="am_michael", speed=1.08, lang="en-us")
    a=a.astype(np.float32)
    segs.append({"i":i,"t":round(t,3),"t2":round(t+len(a)/sr,3),"text":p})
    out+= [a,gap]; t+= (len(a)+len(gap))/sr
    print(i, round(len(a)/sr,2), flush=True)
sf.write(sys.argv[2], np.concatenate(out), sr)
json.dump(segs, open(sys.argv[3],"w"), indent=1)
print("TOTAL", round(t,1))
