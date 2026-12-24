# Free offline stand-in narration (Kokoro) for timing only – Hope replaces it. usage: placeholder.py <part> <parts>
import sys,numpy as np,soundfile as sf,os
sys.path.insert(0,'../script'); from lines import LINES
from kokoro_onnx import Kokoro
import scipy.signal as ss
D='../../../StickStory-Pack/01-assets/tts/'
k=Kokoro(D+'kokoro-v1.0.int8.onnx',D+'voices-v1.0.bin'); i,n=int(sys.argv[1]),int(sys.argv[2]); os.makedirs('trim',exist_ok=True)
for l in LINES[i::n]:
    if os.path.exists(f'trim/{l[0]}.wav'): continue
    a,sr=k.create(l[2],voice='af_heart',speed=1.0,lang='en-us'); a=np.trim_zeros(np.where(abs(a)<.004,0,a))
    sf.write(f'trim/{l[0]}.wav',ss.resample_poly(a,2,1),48000)
