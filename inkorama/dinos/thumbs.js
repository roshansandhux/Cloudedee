// Bright dinosaur thumbnails. Run: python3 brand.py [name part]
import {D,W,h,cv,who,glow,ink,path,rect,dot,grad,label,arrow,marks,cloud,sky,leaf,house,fence,lawn,path2,cracks,shadow,drops,tagP,finish} from '/project/paint.js';
import {DRAW} from '/project/dino.js';
import {OBJ} from '/project/flat.js';
const put=(g,f,x,y,s,p={},flip,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(flip?-s:s,s);f(g,p,.5);g.restore();};
export const art={
 'dino-1-on-my-car'(){const[c,g]=cv(W,h);sky(g,250,60);cloud(g,560,170,.8);house(g,-330,800,760,440,'#ffb65c','#e2452f','#1c6fd0');fence(g,430,1960,800);leaf(g,1830,690,170,'#2fae3a',7,'#ff5fa8');lawn(g,800);path2(g,880);
  shadow(g,1400,1040,520);put(g,DRAW.rex,1600,935,1.9,{sit:1,eye:'arc',smile:1},1);put(g,OBJ.car,1350,1050,1.4,{bent:1});cracks(g,1350,1050,190);
  shadow(g,370,1060,230);who(g,'you',370,1060,7.6,{pose:'panic',face:'scared',hL:[-24,-100],hR:[24,-100],gL:'open',gR:'open',yaw:.3});marks(g,370,480,235,-2.5,-.65,6);
  label(g,'MY CAR!!',500,115,150,'#ffffff','#e0201c',-.04);arrow(g,790,210,960,440,1010,820,'#ffe02e',30);tagP(g,'$60 FINE',1690,1000,72,-.08);return finish(c);},
 'dino-2-659-700'(){const[c,g]=cv(W,h);
  const half=(pts,f)=>{const[d,q]=cv(W,h);f(q);g.save();g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();g.drawImage(d,0,0);g.restore();};
  half([[0,0],[900,0],[760,h],[0,h]],q=>{sky(q,120,40);cloud(q,640,330,.7);house(q,-420,800,700,400,'#ffb65c','#e2452f','#1c6fd0');fence(q,280,1000,800);lawn(q,800);path2(q,880);shadow(q,560,1040,270);put(q,OBJ.car,600,1045,1.0,{});who(q,'you',230,1050,6.6,{pose:'cheer',face:'happy',yaw:.25});});
  half([[900,0],[W,0],[W,h],[760,h]],q=>{q.fillStyle=grad(q,0,h,'#ff8a1f','#b3143c');q.fillRect(0,0,W,h);q.fillStyle='rgba(255,230,90,.22)';for(let i=0;i<14;i++){const a=i*Math.PI/7;q.beginPath();q.moveTo(1450,560);q.lineTo(1450+Math.cos(a)*1800,560+Math.sin(a)*1800);q.lineTo(1450+Math.cos(a+.2)*1800,560+Math.sin(a+.2)*1800);q.fill();}
   path2(q,900);shadow(q,1420,1040,480);put(q,DRAW.rex,1640,985,1.7,{walk:1,jaw:.9,eye:'angry'},1);cracks(q,1480,1040,190);who(q,'you',1050,1110,6.6,{pose:'panic',face:'scared',yaw:.35,hL:[-24,-96],hR:[24,-96],gL:'open',gR:'open'});});
  g.strokeStyle=D;g.lineWidth=46;g.beginPath();g.moveTo(903,-20);g.lineTo(757,h+20);g.stroke();g.strokeStyle='#fff';g.lineWidth=24;g.stroke();
  label(g,'6:59',300,130,190,'#ffffff','#1668ff',-.05);label(g,'7:00',1650,125,180,'#ffe02e','#e0201c',-.05);return finish(c);},
 'dino-3-this-is-a-dinosaur'(){const[c,g]=cv(W,h);sky(g,960,300);cloud(g,260,430,.8);cloud(g,1500,330,.7);fence(g,-10,1960,800);leaf(g,40,690,150,'#2fae3a',7,'#ff5fa8');lawn(g,800);
  put(g,DRAW.rex,1610,1010,1.5,{eye:'wide',look:[.9,.6]},1);shadow(g,340,1060,240);who(g,'you',340,1060,6.9,{pose:'armsOut',face:'scared',yaw:.35});
  shadow(g,860,1040,170);put(g,DRAW.bird,850,1035,3.0,{eye:'lid'});
  label(g,'THIS IS A',430,90,105,'#ffffff','#1668ff',-.04);label(g,'DINOSAUR?!',610,235,140,'#ffe02e','#e0201c',-.04);arrow(g,900,330,1000,460,930,640,'#ffe02e',30);return finish(c);}
};
