// Logo, character cut-outs and thumbnails, from the same puppets as the film. Run brand.py.
import {drawChar} from '/studio/rig.js';
import {night,moon as filmMoon,T,stamp} from '/project/art.js';
import {helmet} from '/project/look.js';
import {H} from '/project/kit.js';
export const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')];};
// feet at x,y ; s = pixels per puppet unit
export const who=(g,id,x,y,s,k,o={})=>{const p=window.st.pose({act:[{t:0,...k}]},1,.5),[c,q]=cv(g.canvas.width,g.canvas.height);q.translate(x,y);q.rotate(o.rot||0);q.scale(s,s);drawChar(q,window.story.cast[id],p,.5);
  if(o.line){const[d,e]=cv(c.width,c.height);for(let i=0;i<40;i++){const a=i*Math.PI/20;e.drawImage(c,Math.cos(a)*o.line,Math.sin(a)*o.line);}e.globalCompositeOperation='source-in';e.fillStyle='#fff';e.fillRect(0,0,c.width,c.height);g.save();g.shadowColor='rgba(15,5,60,.55)';g.shadowBlur=40;g.shadowOffsetY=14;g.drawImage(d,0,0);g.restore();}
  g.drawImage(c,0,0);};
// the film's Moon without its shadow, plus a smooth crescent
export const moon=(g,x,y,r,rot)=>{const[c,q]=cv(g.canvas.width,g.canvas.height),f=q.fill.bind(q);q.fill=(...a)=>{if(q.fillStyle!=='rgba(60, 30, 130, 0.24)')f(...a);};filmMoon(q,x,y,r,rot);g.drawImage(c,0,0);
  const[d,e]=cv(c.width,c.height);e.fillStyle='rgba(60,30,130,.24)';e.beginPath();e.arc(x,y,r,0,7);e.fill();e.globalCompositeOperation='destination-out';e.fillStyle='#000';e.beginPath();e.arc(x-r*.2,y-r*.17,r*1.02,0,7);e.fill();g.drawImage(d,0,0);};
const big=(g,s,x,y,px,c,rot=0,al='center')=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`800 ${px}px Poppins`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#160a45';g.lineWidth=px*.26;g.strokeText(s,0,px*.05);g.fillStyle=c;g.fillText(s,0,0);g.restore();};
export const glow=(g,x,y,r,c)=>{const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=l;g.fillRect(0,0,g.canvas.width,g.canvas.height);};
const rays=(g,x,y,c)=>{g.fillStyle=c;for(let i=0;i<18;i+=1){const a=i*Math.PI/9;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*3000,y+Math.sin(a)*3000);g.lineTo(x+Math.cos(a+.17)*3000,y+Math.sin(a+.17)*3000);g.fill();}};
const tag=(g,s,x,y,px,rot)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`800 ${px}px Poppins`;const w=g.measureText(s).width+px*1.3;g.beginPath();g.moveTo(-w/2,0);g.lineTo(-w/2+px*.55,-px*.8);g.lineTo(w/2,-px*.8);g.lineTo(w/2,px*.8);g.lineTo(-w/2+px*.55,px*.8);g.closePath();g.lineJoin='round';g.strokeStyle='#160a45';g.lineWidth=px*.2;g.stroke();g.fillStyle='#ffd23f';g.fill();g.beginPath();g.arc(-w/2+px*.45,0,px*.13,0,7);g.fillStyle='#160a45';g.fill();T(g,s,px*.25,px*.04,px,'#c8321e');g.restore();};
const HERO={pose:'hips',face:'happy'},CH={you:HERO,astronaut:{pose:'cheer',face:'happy',prop:helmet},gloria:{pose:'crossed',face:'flat'},lawyer:{pose:'pointUp',face:'smug'},max:{pose:'hips',face:'smug',hR:[27,-48],gR:'fist',prop:H.cash},judge:{pose:'idle',face:'angry',hR:[27,-50],gR:'fist',prop:H.gavel}};
const id=n=>n==='astronaut'?'you':n;
export const art={};
for(const n in CH)art['character-'+n]=()=>{const[c,g]=cv(1800,2400);who(g,id(n),900,2270,16.5,CH[n]);return c;};
art['characters-together']=()=>{const[c,g]=cv(4800,2160);const y=2050,s=14.2;who(g,'judge',620,y-60,s*.93,CH.judge);who(g,'max',4080,y-60,s*.93,CH.max);who(g,'gloria',1560,y-20,s,CH.gloria);who(g,'lawyer',3180,y-20,s*.98,CH.lawyer);who(g,'you',2360,y+40,s*1.1,HERO);return c;};
const badge=(g,R,name)=>{const W=2048,x=W/2,y=W/2;g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();night(g,W,W,.4,'#23126b','#7a3fd0');glow(g,x,y,1000,'rgba(255,190,230,.45)');moon(g,x,name?830:930,name?640:760,.5);who(g,'you',x,name?1850:2330,name?13.6:17.4,{pose:'hips',face:'happy',prop:helmet},{line:16});
  if(name){g.fillStyle='#160a45';g.beginPath();g.ellipse(x,2130,1300,650,0,0,7);g.fill();T(g,name,x,1660,196,'#ffd23f',800,'center',1330);}g.restore();g.beginPath();g.arc(x,y,R,0,7);g.strokeStyle='#ffd23f';g.lineWidth=44;g.stroke();g.beginPath();g.arc(x,y,R+30,0,7);g.strokeStyle='#160a45';g.lineWidth=26;g.stroke();};
art['logo-round']=()=>{const[c,g]=cv(2048,2048);badge(g,970);return c;};
art['logo-round-with-name']=()=>{const[c,g]=cv(2048,2048);badge(g,970,'CLOUDEDEE');return c;};
art['logo-square']=()=>{const[c,g]=cv(2048,2048);night(g,2048,2048,.4,'#23126b','#7a3fd0');glow(g,1024,1000,1100,'rgba(255,190,230,.45)');moon(g,1024,930,800,.5);who(g,'you',1024,2330,17.4,{pose:'hips',face:'happy',prop:helmet},{line:16});return c;};
art['thumbnail-1-i-bought-the-moon']=()=>{const[c,g]=cv(1920,1080);night(g,1920,1080,.4,'#1b0f63','#8a3fd6');rays(g,560,560,'rgba(255,255,255,.05)');glow(g,520,560,800,'rgba(255,225,150,.55)');moon(g,500,590,410,.2);stamp(g,'SOLD',480,760,190,9);who(g,'you',1450,1440,12.2,{pose:'cheer',face:'scared',hL:[-30,-72],hR:[30,-72],gL:'open',gR:'open',prop:helmet},{line:13});big(g,'I BOUGHT',500,125,160,'#fff',-.03);big(g,'THE MOON?!',500,300,146,'#ffd23f',-.03);tag(g,'$19.99',300,965,104,-.07);return c;};
art['thumbnail-2-everyone-is-suing-me']=()=>{const[c,g]=cv(1920,1080);const l=g.createLinearGradient(0,0,0,1080);l.addColorStop(0,'#d8402c');l.addColorStop(1,'#5a1030');g.fillStyle=l;g.fillRect(0,0,1920,1080);rays(g,1400,560,'rgba(255,220,120,.12)');
  const f=['c3','c5','c9','c1','c7','c11'];f.forEach((n,i)=>who(g,n,930+(i%3)*400+(i>2?-190:0)+(i>2?0:0),i>2?1310:1010,i>2?7.6:6.4,{pose:i%2?'cheer':'crossed',face:i%2?'yell':'angry',...(i%2?{gL:'fist',gR:'fist'}:{})},{line:i>2?9:6}));
  who(g,'you',430,1500,12.4,{pose:'behind',face:'worried',sweat:1,look:[.6,0],yaw:.25},{line:13});big(g,'ME vs EARTH',1180,130,186,'#ffd23f',-.02);return c;};
art['thumbnail-3-not-for-sale']=()=>{const[c,g]=cv(1920,1080);night(g,1920,1080,.4,'#0f3a5c','#1f8f86');rays(g,960,560,'rgba(255,255,255,.06)');glow(g,960,600,760,'rgba(255,240,170,.55)');moon(g,960,610,330,.2);who(g,'you',340,1480,11.6,{pose:'crossed',face:'angry',yaw:.35},{line:13});who(g,'max',1490,1480,10.8,{pose:'hips',face:'smug',yaw:-.35,hR:[27,-46],gR:'fist',prop:H.cash},{line:13});big(g,'$10,000,000?',960,125,196,'#ffd23f',0);stamp(g,'NO',905,720,210,9);return c;};
