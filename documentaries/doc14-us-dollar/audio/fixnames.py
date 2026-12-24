# re-record lines with hard names using corrected phonemes (free Kokoro voice). usage: fixnames.py <part> <parts>
import sys,re,subprocess,numpy as np,soundfile as sf,scipy.signal as ss
sys.path.insert(0,'../script'); from lines import LINES
from kokoro_onnx import Kokoro
D='../../../StickStory-Pack/01-assets/tts/'
R=[('dʒˈoʊtʃɪmsθˌeɪlɚz','jˈoʊɑːkˌɪmstˌɑːlɚz'),('dʒˈoʊtʃɪmsθəl','jˈoʊɑːkˌɪmstˌɑːl'),('dʒoʊsˈaɪə','dʒoʊzˈaɪə'),('kˈiːnz','kˈeɪnz'),('vˈɑːlkɚ','vˈoʊlkɚ'),('dˈeɪlɚ','dˈɑːlɚ'),('θˈeɪlɚ','tˈɑːlɚ')]
k=Kokoro(D+'kokoro-v1.0.int8.onnx',D+'voices-v1.0.bin'); i,n=int(sys.argv[1]),int(sys.argv[2])
L=[l for l in LINES if re.search(r'Joachimsthal|Josiah|Keynes|Volcker|[Dd]aler|[Tt]haler',l[2])]
for l in L[i::n]:
    p=k.tokenizer.phonemize(l[2],'en-us'); c=0
    for a,b in R: c+=p.count(a); p=p.replace(a,b)
    a,sr=k.create(p,voice='af_heart',speed=1.0,lang='en-us',is_phonemes=True); a=np.trim_zeros(np.where(abs(a)<.004,0,a))
    sf.write(f'mix/raw/{l[0]}.wav',ss.resample_poly(a,2,1),48000)
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',f'mix/raw/{l[0]}.wav','-af','atempo=0.925','-ar','48000','-ac','1',f'trim/{l[0]}.wav'],check=True)
    print(l[0],c,round(len(a)/sr,1),len(l[2]),flush=True)
