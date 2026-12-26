# free offline voices (Kokoro). usage: voice.py samples <outdir> | voice.py all <outdir> <voice key>
import sys,os,subprocess,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../script'); from lines import L
from kokoro_onnx import Kokoro
M=H+'/../../../StickStory-Pack/01-assets/tts/'; k=Kokoro(M+'kokoro-v1.0.int8.onnx',M+'voices-v1.0.bin')
# (kokoro voice, speed, pitch factor)
V={'1-finn-classic':('am_echo',1.08,1.22),'2-cheeky':('am_puck',1.04,1.27),'3-younger':('am_liam',1.06,1.38),'4-soft':('af_nova',1.02,.96)}
DOT=('af_bella',1.0,.93)
def say(t,v,out,tempo=1.0):
    n,sp,p=v; a,sr=k.create(t,voice=n,speed=sp,lang='en-us'); sf.write(out+'.raw.wav',a,sr)
    subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.raw.wav','-af',f'asetrate={int(sr*p)},aresample=48000,atempo={1/p*tempo:.4f},highpass=f=90,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.6',out],check=True); os.remove(out+'.raw.wav')
if __name__=='__main__':
    o=sys.argv[2]; os.makedirs(o,exist_ok=True)
    if sys.argv[1]=='samples':
        t=' '.join(x[3] for x in L if x[0] in('a01','a02','a03','a04','b04','c08'))
        for n,v in V.items(): say(t,v,f'{o}/{n}.wav')
        say(' '.join(x[3] for x in L if x[0] in('c05','e08','g07')),DOT,f'{o}/dottie.wav')
    else:
        v=V[sys.argv[3]]
        for x in L:
            if len(x)>2 and not os.path.exists(f'{o}/{x[0]}.wav'): say(x[3],v if x[1]=='f' else DOT,f'{o}/{x[0]}.wav',1.08)
