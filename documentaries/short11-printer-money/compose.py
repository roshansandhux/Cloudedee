# frames (720x1286) + small bold captions -> 1080x1920 mp4 with the mixed sound.  usage: compose.py <frames dir> <font.ttf> <full_mix.wav> <out.mp4> [preview frame list -> png dir]
import sys,json,os,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance,ImageChops
D,FT,WAV,OUT=sys.argv[1:5]; T=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/timing.json')); N=round(T['dur']*30); f=ImageFont.truetype(FT,74)
caps=[]
for l in T['lines']:
    for i,(a,b,c) in enumerate(l['caps']): caps.append((a-.06,b if i+1<len(l['caps']) else l['end']+.12,c))
HOT={'money.','money','no.','banknote,','rings','open','secret','system.','sign','yellow','dots','serial','number,','exact','time','remember','you.','creepy','how','works.','five'}
def cap(c,s):
    im=Image.new('RGBA',(1080,240)); d=ImageDraw.Draw(im); ws=c.split(); sp=f.getlength(' '); w=sum(f.getlength(x) for x in ws)+sp*(len(ws)-1); x=(1080-w)/2
    sh=Image.new('RGBA',im.size); e=ImageDraw.Draw(sh)
    for y in ws:
        e.text((x,126),y,font=f,fill=(0,0,0,190),anchor='lm',stroke_width=7,stroke_fill=(0,0,0,190)); d.text((x,120),y,font=f,fill=(255,221,51) if y.lower() in HOT else 'white',anchor='lm',stroke_width=4,stroke_fill=(25,20,35)); x+=f.getlength(y)+sp
    o=Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)),im)
    return o if s==1 else o.resize((int(1080*s),int(240*s)),Image.LANCZOS)
REAL=os.environ.get('LOOK')=='real'
def grade(im):  # realistic version: richer colour, a little contrast and soft light bloom
    im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.17)).enhance(1.05); b=im.resize((270,480),Image.BILINEAR).point(lambda v:max(0,v-190)*2).filter(ImageFilter.GaussianBlur(9)).resize(im.size,Image.BILINEAR)
    return ImageChops.screen(im,b.point(lambda v:int(v*.16)))
C={}
def frame(n):
    im=Image.open(f'{D}/{n:05d}.jpg').convert('RGB').resize((1080,1920),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,45,2)); im=grade(im) if REAL else im; t=n/30
    for a,b,c in caps[::-1]:
        if a<=t<b:
            s=(.82,.94,1.05,1)[min(3,int((t-a)*30))]; k=(c,s); C[k]=C.get(k) or cap(c,s); o=C[k]; im.paste(o,((1080-o.width)//2,1400-o.height//2),o); break
    return im
if __name__=='__main__':
    if len(sys.argv)>5: 
        os.makedirs(OUT,exist_ok=True); [frame(int(x)).save(f'{OUT}/{int(x):05d}.png') for x in sys.argv[5].split(',')]; sys.exit()
    p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',WAV,'-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-ar','48000','-shortest','-movflags','+faststart',OUT],stdin=subprocess.PIPE)
    for n in range(N): p.stdin.write(frame(n).tobytes())
    p.stdin.close(); sys.exit(p.wait())
