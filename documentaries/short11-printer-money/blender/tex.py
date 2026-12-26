# all pictures used inside the 3D scenes, drawn in code (the banknote is an invented one)
import math,random,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
O=sys.argv[1]; F=O+'/../m800.ttf'; ft=lambda s:ImageFont.truetype(F,s); R=random.Random(4)
# relative ring positions (u,v on the note), shared with the 3D rings
from rings import RINGS,CLUSTERS
def note(rings=True):
    W,H=2000,860; im=Image.new('RGB',(W,H),(222,232,206)); d=ImageDraw.Draw(im)
    for k in range(46):
        p=[(x,H/2+math.sin(x/160+k*.22)*(60+k*9)+(k-23)*9) for x in range(0,W+1,10)]; d.line(p,fill=(196,214,182),width=3)
    for i,w in ((14,12),(38,4)): d.rounded_rectangle((i,i,W-i,H-i),36,outline=(58,104,78),width=w)
    for x in range(70,W-70,26): d.ellipse((x,50,x+16,66),fill=(120,160,130)); d.ellipse((x,H-66,x+16,H-50),fill=(120,160,130))
    cx,cy=W*.5,H*.5; d.ellipse((cx-250,cy-310,cx+250,cy+310),fill=(238,242,226),outline=(58,104,78),width=10)
    for k in range(20): d.ellipse((cx-230+k*3,cy-290+k*4,cx+230-k*3,cy+290-k*4),outline=(222,230,212),width=2)
    g=(92,132,106); d.ellipse((cx-95,cy-190,cx+95,cy+30),fill=g); d.pieslice((cx-200,cy+30,cx+200,cy+430),180,360,fill=g)
    d.rectangle((cx-250,cy+232,cx+250,cy+236),fill=(222,232,206)); d.text((cx,cy-80),'?',font=ft(170),fill=(238,242,226),anchor='mm')
    d.text((230,150),'100',font=ft(150),fill=(40,88,62),anchor='mm'); d.text((W-240,H-150),'100',font=ft(170),fill=(196,120,40),anchor='mm')
    d.text((W-300,140),'BANK OF FINN',font=ft(58),fill=(40,88,62),anchor='mm'); d.text((W-300,205),'NOT REAL MONEY',font=ft(38),fill=(90,130,104),anchor='mm')
    d.text((330,H-130),'PLAY NOTE',font=ft(54),fill=(90,130,104),anchor='mm')
    if rings:
        for (ox,oy,a,s) in CLUSTERS:
            for x,y in RINGS:
                c,q=math.cos(a),math.sin(a); X=(ox+(x*c-y*q)*s)*W; Y=oy*H+(x*q+y*c)*s*W; r=15; d.ellipse((X-r,Y-r,X+r,Y+r),outline=(206,164,52),width=6)
    return im
note().save(O+'/note.png'); note(False).save(O+'/note0.png')
def page(fn,name):
    im=Image.new('RGB',(900,1200),(250,250,248)); fn(ImageDraw.Draw(im)); im.save(f'{O}/{name}.png')
def cat(d):
    d.rectangle((60,60,840,1140),fill=(120,200,215)); o=(245,160,70); d.ellipse((170,330,730,880),fill=o); d.polygon([(190,520),(210,210),(430,370)],fill=o); d.polygon([(710,520),(690,210),(470,370)],fill=o)
    d.ellipse((200,800,700,1300),fill=o); d.rectangle((60,1140,840,1200),fill=(250,250,248))
    for x in (330,570): d.ellipse((x-58,520,x+58,650),fill='white'); d.ellipse((x-30,540,x+34,640),fill=(30,30,40)); d.ellipse((x-10,552,x+14,578),fill='white')
    d.polygon([(420,680),(480,680),(450,716)],fill=(230,90,110)); d.arc((380,690,450,760),0,180,fill=(60,40,40),width=9); d.arc((450,690,520,760),0,180,fill=(60,40,40),width=9)
def pizza(d):
    d.rectangle((60,60,840,1140),fill=(230,70,70)); d.polygon([(150,330),(750,330),(450,1020)],fill=(250,205,90)); d.rounded_rectangle((120,260,780,360),50,fill=(200,130,60))
    for x,y in ((330,460),(560,480),(440,620),(450,800)): d.ellipse((x-58,y-58,x+58,y+58),fill=(200,50,45))
def home(d):
    for y in range(250,1100,80): d.rectangle((90,y,90+R.randint(480,720),y+16),fill=(170,180,200))
    d.text((90,110),'HOMEWORK',font=ft(90),fill=(40,60,110)); d.text((640,840),'A+',font=ft(300),fill=(225,50,50),anchor='mm')
def doc(d):
    d.text((90,110),'MY REPORT',font=ft(90),fill=(45,45,60)); d.rectangle((90,240,810,250),fill=(45,45,60))
    for y in range(310,1040,62): d.rectangle((90,y,90+R.randint(560,720),y+16),fill=(165,168,180))
for f,n in ((cat,'cat'),(pizza,'pizza'),(home,'home'),(doc,'doc')): page(f,n)
# photo app window
im=Image.new('RGB',(1600,1000),(44,46,58)); d=ImageDraw.Draw(im); d.rectangle((0,0,1600,80),fill=(30,31,40)); d.text((40,40),'PHOTO APP',font=ft(38),fill=(200,205,220),anchor='lm')
for i,c in enumerate(((255,95,86),(255,189,46),(39,201,63))): d.ellipse((1430+i*50,25,1460+i*50,55),fill=c)
d.rectangle((0,80,110,1000),fill=(36,38,48))
for i in range(9): d.rounded_rectangle((28,110+i*92,82,164+i*92),12,fill=(80,84,104))
n=note().resize((1240,533)).filter(ImageFilter.GaussianBlur(9)); im.paste(n,(230,280)); im.save(O+'/app.png')
im=Image.new('RGB',(1200,560),(250,250,252)); d=ImageDraw.Draw(im); d.rectangle((0,0,1200,120),fill=(225,48,56)); d.text((60,60),'SORRY!',font=ft(62),fill='white',anchor='lm')
d.text((600,265),"CAN'T OPEN",font=ft(118),fill=(40,40,55),anchor='mm'); d.text((600,400),'THIS IS A BANKNOTE',font=ft(76),fill=(225,48,56),anchor='mm'); im.save(O+'/popup.png')
