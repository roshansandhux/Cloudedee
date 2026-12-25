# Free offline narration (Kokoro af_heart at its natural, faster speed). usage: placeholder.py <part> <parts>
import sys,numpy as np,soundfile as sf,os
sys.path.insert(0,'../script'); from lines import LINES
from kokoro_onnx import Kokoro
import scipy.signal as ss
D='../../../StickStory-Pack/01-assets/tts/'
R=[('hˈæpɪsbˌɜːɡ','hˈeɪzbɹə'),('hˈæpɪsbɜːɡ','hˈeɪzbɹə'),('hˈæpɪsbˌɜː','hˈeɪzbɹə'),('zˈaɪə','zˈiːə')]
if __name__=='__main__':
    k=Kokoro(D+'kokoro-v1.0.int8.onnx',D+'voices-v1.0.bin'); i,n=int(sys.argv[1]),int(sys.argv[2]); os.makedirs('trim',exist_ok=True)
    for l in LINES[i::n]:
        if os.path.exists(f'trim/{l[0]}.wav'): continue
        p=k.tokenizer.phonemize(l[2],'en-us')
        for a,b in R: p=p.replace(a,b)
        if len(p)>505: print('LONG',l[0],len(p))
        a,sr=k.create(p,voice='af_heart',speed=1.0,lang='en-us',is_phonemes=True); a=np.trim_zeros(np.where(abs(a)<.004,0,a))
        sf.write(f'trim/{l[0]}.wav',ss.resample_poly(a,2,1),48000); print(l[0],round(len(a)/sr,1),flush=True)
