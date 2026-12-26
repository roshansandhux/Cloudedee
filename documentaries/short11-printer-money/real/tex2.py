# pictures for the realistic version (all drawn in code; the banknote is INVENTED: "Bank of Finn").  usage: tex2.py <texdir> <font> [face.jpg]
import sys,math,random,os
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/../blender')
from rings import RINGS,CLUSTERS
O,F=sys.argv[1:3]; ft=lambda s:ImageFont.truetype(F,s); R=random.Random(4); SER='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'; sf=lambda s:ImageFont.truetype(SER if os.path.exists(SER) else F,s)
INK=(38,62,58)
def note():
    W,H=4000,1720; y,x=np.mgrid[0:H,0:W].astype(np.float32); base=np.empty((H,W,3),np.float32); a=np.clip(np.hypot((x-W*.72)/1500,(y-H*.5)/900),0,1)[...,None]
    base[:]=np.array([226,232,214]); base=base*(.35+.65*a)+np.array([236,214,176])*(.65*(1-a))
    def lines(f,w,c,k):    # thin wavy engraved lines
        nonlocal base; d=np.abs((f%1)-.5)*2; m=np.clip((w-d)/.12,0,1)[...,None]*k; base=base*(1-m)+np.array(c)*m
    lines((y+np.sin(x/170)*46+np.sin(x/61)*9)/26,.22,(150,178,160),.55); lines((x*.35+y+np.sin(y/90+x/400)*60)/34,.16,(196,170,150),.45)
    r=np.hypot(x-W*.72,(y-H*.5)*1.05); th=np.arctan2(y-H*.5,x-W*.72); lines((r+34*np.sin(th*18)+20*np.sin(th*31))/30,.24,(176,140,96),.5*np.clip((760-r)/60,0,1)[...,None] if 0 else .28)
    im=Image.fromarray(base.clip(0,255).astype(np.uint8)); d=ImageDraw.Draw(im)
    for i,w in ((50,16),(78,5),(150,5)): d.rectangle((i,i,W-i,H-i),outline=INK,width=w)
    for k in range(0,W-190,44): 
        for yy in (92,H-140): d.arc((95+k,yy,95+k+60,yy+48),0,360,fill=INK,width=5)
    for k in range(0,H-230,44):
        for xx in (92,W-150): d.arc((xx,95+k,xx+56,95+k+60),0,360,fill=INK,width=5)
    # portrait oval
    cx,cy,rx,ry=int(W*.50),int(H*.5),430,610; d.ellipse((cx-rx,cy-ry,cx+rx,cy+ry),fill=(232,234,222),outline=INK,width=12); d.ellipse((cx-rx+24,cy-ry+24,cx+rx-24,cy+ry-24),outline=INK,width=4)
    if len(sys.argv)>3:
        g=ImageOps.autocontrast(Image.open(sys.argv[3]).convert('L'),cutoff=1); w=2*(rx-30); h=2*(ry-30); s=max(w/g.width,h/g.height); g=g.resize((int(g.width*s),int(g.height*s)),Image.LANCZOS); g=g.crop(((g.width-w)//2,(g.height-h)//2,(g.width-w)//2+w,(g.height-h)//2+h)); L=np.asarray(g,np.float32)/255
        yy,xx=np.mgrid[0:h,0:w].astype(np.float32); f=(yy+np.sin(xx/60)*10-L*46)/11; t=np.abs((f%1)-.5)*2; dark=np.clip((1-L)*1.25-.12,0,1); m1=np.clip((dark*1.05-t)/.18,0,1); f2=(xx*.8-yy*.6+L*30)/11; t2=np.abs((f2%1)-.5)*2; m2=np.clip(((dark-.45)*1.4-t2)/.18,0,1); m=np.maximum(m1,m2); el=((xx-w/2)/(w/2))**2+((yy-h/2)/(h/2))**2<1; m=(m*el*255).astype(np.uint8); im.paste(Image.new('RGB',(w,h),INK),(cx-w//2,cy-h//2),Image.fromarray(m)); d=ImageDraw.Draw(im)
    d.text((560,330),'100',font=sf(330),fill=INK,anchor='mm'); d.text((W-620,H-370),'100',font=sf(360),fill=(176,92,34),anchor='mm'); d.text((W-430,300),'100',font=sf(230),fill=INK,anchor='mm'); d.text((420,H-300),'100',font=sf(210),fill=INK,anchor='mm')
    d.text((W*.81,560),'BANK OF FINN',font=sf(104),fill=INK,anchor='mm'); d.text((W*.81,680),'ONE HUNDRED FINNS',font=sf(70),fill=INK,anchor='mm'); d.text((W*.81,770),'NOT REAL MONEY',font=ft(54),fill=(150,60,40),anchor='mm')
    d.text((980,235),'FE 48120793 A',font=ft(92),fill=(44,96,70),anchor='lm'); d.text((W*.81,H-660),'FE 48120793 A',font=ft(80),fill=(44,96,70),anchor='mm')
    for k in range(12): d.ellipse((840-150+k*9,1290-150+k*9,840+150-k*9,1290+150-k*9),outline=INK,width=3 if k else 10)
    d.text((840,1290),'F',font=sf(150),fill=INK,anchor='mm')
    d.rectangle((W*.612,120,W*.638,H-120),fill=(74,108,150)); 
    for k in range(18): d.text((W*.625,170+k*82),'100',font=ft(40),fill=(200,214,230),anchor='mm')
    for (ox,oy,a,s) in CLUSTERS:
        for x,y in RINGS:
            c,q=math.cos(a),math.sin(a); X=(ox+(x*c-y*q)*s)*W; Y=oy*H+(x*q+y*c)*s*W; r=27; d.ellipse((X-r,Y-r,X+r,Y+r),outline=(214,164,44),width=11)
    n=np.asarray(im,np.float32); g=np.random.default_rng(1).normal(0,5,(H//2,W//2,1)).repeat(2,0).repeat(2,1); im=Image.fromarray((n+g).clip(0,255).astype(np.uint8)); im.save(O+'/rnote.png')
note()
# printer screens
def lcd(name,fn,bg=(226,240,246)):
    im=Image.new('RGB',(960,600),bg); fn(ImageDraw.Draw(im)); im.save(f'{O}/lcd_{name}.png')
bar=lambda d,t,c=(30,90,140):(d.rectangle((0,0,960,84),fill=c),d.text((40,42),t,font=ft(42),fill='white',anchor='lm'))
def rdy(d): bar(d,'READY'); d.rounded_rectangle((70,160,440,520),30,fill=(44,130,190)); d.text((255,340),'COPY',font=ft(92),fill='white',anchor='mm'); d.rounded_rectangle((520,160,890,520),30,fill=(70,160,110)); d.text((705,340),'SCAN',font=ft(92),fill='white',anchor='mm')
def nope(d): d.rectangle((0,0,960,600),fill=(200,28,34)); d.text((480,270),'NOPE.',font=ft(270),fill='white',anchor='mm'); d.text((480,470),'THAT IS MONEY',font=ft(78),fill=(255,214,214),anchor='mm')
def blk(d): bar(d,'COPY STOPPED',(190,26,32)); d.line((330,180,630,480),fill=(205,30,36),width=70); d.line((630,180,330,480),fill=(205,30,36),width=70)
def eye(d,o=1.):
    d.rectangle((0,0,960,600),fill=(6,12,16))
    for x in (290,670): d.rounded_rectangle((x-105,300-150*o,x+105,300+150*o),60,fill=(110,238,255))
    if o>.5:
        for x in (290,670): d.ellipse((x-46,250,x+46,370),fill=(6,12,16))
def hello(d): d.rectangle((0,0,960,600),fill=(6,12,16)); [d.rounded_rectangle((x-80,90,x+80,290),46,fill=(110,238,255)) for x in (330,630)]; [d.ellipse((x-34,150,x+34,240),fill=(6,12,16)) for x in (330,630)]; d.text((480,400),'I REMEMBER',font=ft(112),fill=(110,238,255),anchor='mm'); d.text((480,510),'YOU, FINN',font=ft(112),fill=(110,238,255),anchor='mm')
def scan(d): bar(d,'SCANNING...'); d.rectangle((110,280,850,340),outline=(30,90,140),width=8); d.rectangle((122,292,600,328),fill=(44,130,190))
def prn(d): bar(d,'PRINTING...'); d.rounded_rectangle((330,150,630,530),14,fill='white',outline=(90,110,130),width=8); [d.rectangle((370,210+k*56,590-(k%3)*40,228+k*56),fill=(120,140,160)) for k in range(5)]
for n,f in (('ready',rdy),('nope',nope),('stop',blk),('eye',eye),('blink',lambda d:eye(d,.08)),('hello',hello),('scan',scan),('print',prn)): lcd(n,f)
t=Image.new('RGBA',(1200,740),(243,241,232,0)); d=ImageDraw.Draw(t); d.text((600,300),'FINN',font=ft(300),fill=(243,241,232,255),anchor='mm'); d.text((600,520),'EXPLAINS',font=ft(150),fill=(243,241,232,255),anchor='mm'); t.save(O+'/shirt.png')
