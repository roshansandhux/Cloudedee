// "What If You Bought the Moon?" : vertical Short, 1080x1920.
import {INK,clamp} from '/studio/util.js';
import {S,P,ball,box,cyl,plane,mat,at,grp,blob} from '/studio/sets.js';
import {cast as people,sets,helmet} from '/project/look.js';
import {inserts,caption} from '/project/art.js';
export default function(vo){
  const L=i=>vo.lines[i].start,E=i=>vo.lines[i].end,W=(i,w)=>vo.lines[i].words.find(q=>q[0].toLowerCase().startsWith(w))[1];
  // camera on an actor at (x,z): distance, height looked at, sideways offset, push (fraction of distance over the shot)
  const cam=(x,z,d,y,o={})=>{const p=k=>({pos:[x+(o.dx||0)*k,y+(o.up??.1),z+d*k],at:[x+(o.ax||0),y,z],fov:o.fov||46,roll:o.roll||0});return o.fast?[{t:0,...p(1)},{t:.28,...p(1-(o.push||.25)),ease:'out'}]:[{t:0,...p(1)},{t:o.pt||2.5,...p(1-(o.push??.06))}];};
  const D=3.9,M=2.75,C=2.05,F=1.6;                          // wide, medium, close, face (vertical frame)
  const both=(q)=>[(q.hL[0]+q.hR[0])/2,(q.hL[1]+q.hR[1])/2];
  const card=(g,x,y,w,h,f,r=1.5)=>{g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);g.fillStyle=f;g.strokeStyle=INK;g.lineWidth=1.6;g.stroke();g.fill();};
  const phone=(g,q)=>{const[x,y]=both(q);card(g,x,y+4,12,18,'#2f2a55',2.4);g.beginPath();g.arc(x,y+3,2.6,0,7);g.fillStyle='#fff3c4';g.fill();};
  const invoice=(g,q)=>{const[x,y]=q.hR;card(g,x+1,y-9,15,19,'#fff6df',1);g.fillStyle='#c8321e';g.font='800 4.6px Poppins';g.textAlign='center';g.fillText('RENT',x+1,y-12);g.fillStyle=INK;g.fillRect(x-4,y-8,10,1);g.fillRect(x-4,y-5,10,1);};
  const poem=(g,q)=>{const[x,y]=q.hL;card(g,x,y-7,15,19,'#fff6df',1);g.fillStyle=INK;for(let i=0;i<5;i++)g.fillRect(x-5,y-13+i*3,i%2?7:10,.9);};
  const case_=(g,q)=>{const[x,y]=q.hL;card(g,x,y+11,23,15,'#8a4a22',2);g.fillStyle='#f2c14e';g.fillRect(x-2,y+6,4,3);};
  const bag=(g,q)=>{helmet(g);const[x,y]=q.hR;g.beginPath();g.moveTo(x-2,y+1);g.quadraticCurveTo(x-13,y+20,x,y+21);g.quadraticCurveTo(x+13,y+20,x+2,y+1);g.closePath();g.fillStyle='#f4f1ff';g.strokeStyle=INK;g.lineWidth=1.8;g.stroke();g.fill();g.beginPath();g.ellipse(x,y+13,3.8,2.6,0,0,7);g.fillStyle='#a8703a';g.fill();};
  const receipt=(g,q)=>{helmet(g);const[x,y]=q.hR;g.beginPath();g.moveTo(x-5,y-4);g.lineTo(x+6,y-4);g.lineTo(x+7,y+38);g.lineTo(x+3,y+35);g.lineTo(x,y+38);g.lineTo(x-4,y+35);g.closePath();g.fillStyle='#fffaf0';g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();g.fill();g.fillStyle=INK;for(let i=0;i<9;i++)g.fillRect(x-2.5,y+1+i*3.4,i%3?6:4,.9);};
  const torn=p=>(g,q)=>{for(const[h,s]of[[q.hL,-1],[q.hR,1]]){g.save();g.translate(h[0],h[1]-5);g.rotate(s*.25);g.beginPath();g.moveTo(-6,-9);g.lineTo(6,-9);g.lineTo(4,-4);g.lineTo(7,0);g.lineTo(4,5);g.lineTo(6,9);g.lineTo(-6,9);g.closePath();g.fillStyle='#fff6df';g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();g.fill();g.restore();}};
  const whole=(g,q)=>{const[x,y]=both(q);card(g,x,y-4,26,18,'#fff6df',1);g.fillStyle='#c8321e';g.font='800 3.8px Poppins';g.textAlign='center';g.fillText('MOON DEED',x,y-6);g.fillStyle=INK;g.fillRect(x-8,y-2,16,1);};
  const day={amb:1.7,pow:4,sun:'#fff3dc',sky:'#c9c4ff',gnd:'#6b5f96'},hot={amb:1.9,pow:5,sun:'#ffc06a',sky:'#ffd0a0',gnd:'#b0603a',wash:'rgba(255,110,20,.14)'},cold={amb:1.3,pow:1.6,sun:'#9ab8ff',sky:'#7f9cff',gnd:'#28307a',wash:'rgba(40,90,220,.2)'};
  const sm='street';
  const shots=[
   // --- the deal
   {id:'hook',start:0,set:'moon',light:day,cam:[{t:0,pos:[.45,.8,4.0],at:[.52,1.15,-1],fov:54},{t:1.4,pos:[.45,.85,3.4],at:[.52,1.15,-1],fov:54}],actors:[{id:'you',pos:[-.05,-.7],act:[{t:0,pose:'hips',face:'smug',prop:helmet},{t:W(0,'bought'),pose:'cheer',face:'happy'}]}],sfx:[{t:W(0,'bought'),n:'pop'}]},
   {id:'2am',start:L(1)-.05,set:'bedroom',mood:'night',dof:5,cam:cam(0,-.7,F,1.2),actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'idle',face:'closed'},{t:W(1,'morning')-L(1),face:'worried',pop:.12}]}],sfx:[{t:W(1,'morning')-L(1),n:'pop',g:.6}]},
   {id:'cant sleep',start:W(1,'you')-.04,set:'bedroom',mood:'night',dof:2,cam:cam(0,-.7,M,.98,{dx:.4}),actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'phone',face:'flat',prop:phone,look:[0,1.3]}]}]},
   {id:'listing',start:L(2)-.05,insert:'listing',show:W(2,'there')-L(2),used:W(2,'slightly')-L(2),sfx:[{t:0,n:'whoosh',g:.6},{t:W(2,'there')-L(2),n:'pop'},{t:W(2,'slightly')-L(2),n:'pop'}]},
   {id:'free',start:L(3)-.05,set:'bedroom',mood:'night',light:{amb:1.9},dof:5,cam:cam(0,-.7,C,1.18,{fast:1,push:.2,roll:-3}),actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'cheer',face:'happy'}]}],over:[{type:'lines',t:.05,d:1.1}],sfx:[{t:0,n:'whoosh',g:.3}]},
   {id:'buy',start:L(4)-.05,insert:'listing',show:-1,used:-1,tap:W(4,'buy')-L(4)+.08,sfx:[{t:W(4,'buy')-L(4)+.08,n:'tick',g:1.6},{t:W(4,'buy')-L(4)+.2,n:'ding'}]},
   {id:'sold',start:E(4)+.12,insert:'sold',at:.22,sfx:[{t:.22,n:'thud'}]},
   {id:'dust',start:L(5)-.05,set:'moon',light:day,cam:[{t:0,pos:[-.3,1.1,1.5],at:[-.2,1.1,-1],fov:52},{t:.8,pos:[-.3,1.1,1.6],at:[-.2,1.1,-1],fov:52},{t:3.6,pos:[-.2,2.6,4.6],at:[.3,1.1,-2],fov:56}],actors:[{id:'you',pos:[-.25,-.7],act:[{t:0,pose:'cheer',face:'happy',prop:helmet},{t:W(5,'you')-L(5),pose:'armsOut',face:'smug'},{t:W(5,'dust')-L(5),pose:'idle',face:'flat'}]}],over:[{type:'badge',t:W(5,'thirty')-L(5),text:'38,000,000 km²',x:.5,y:.115,col:'#e0452c'},{type:'puff',t:W(5,'dust')-L(5),x:.33,y:.705,r:.13,s:.7,d:.6}],sfx:[{t:0,n:'sparkle'},{t:W(5,'thirty')-L(5),n:'pop'},{t:W(5,'dust')-L(5),n:'thud',g:.6}]},
   {id:'africa',start:L(6)-.05,insert:'compare',sfx:[{t:0,n:'pop'},{t:.35,n:'pop'}]},
   {id:'parking',start:W(6,'with')-.05,set:'moon',light:day,cam:[{t:0,pos:[-.18,1.2,2.7],at:[-.18,1.0,-1],fov:52},{t:1.2,pos:[-.18,1.2,2.5],at:[-.18,1.0,-1],fov:52}],props:[{type:'parking',pos:[-.75,0,-1.1]}],actors:[{id:'you',pos:[.12,-.75],act:[{t:0,pose:'shrug',face:'flat',yaw:-.3,prop:helmet}]}]},
   // --- the landlord
   {id:'breakfast',start:L(7)-.05,set:'kitchen',mood:'day',cam:[{t:0,pos:[.35,1.5,3.5],at:[.05,.98,-.3],fov:46},{t:1.2,pos:[.3,1.45,3.2],at:[.05,1,-.3],fov:46}],props:[{type:'plate',pos:[-.25,.77,.3],args:['#e9a62c']},{type:'stack',pos:[.42,.77,.3]}],actors:[{id:'you',pos:[.05,-.42],y:.12,act:[{t:0,pose:'sit',face:'flat'},{t:.5,hR:[18,-66],gR:'pointUp',face:'smug'}]}],sfx:[{t:.5,n:'pop',g:.7}]},
   {id:'rent',start:W(7,'charging')-.05,insert:'bill',rows:[['Moonlight','$9'],['Moonrise','$4'],['Romance','$20']],at:.72,stamp:'PAY UP',sfx:[{t:0,n:'whoosh',g:.6},{t:.72,n:'thud'}]},
   {id:'gloria 2shot',start:L(8)-.05,set:sm,mood:'dusk',dof:1.5,cam:[{t:0,pos:[-.1,1.35,3.9],at:[.02,.95,-.4],fov:44},{t:2,pos:[-.08,1.32,3.65],at:[.02,1.0,-.4],fov:44}],actors:[{id:'you',pos:[-.43,-.4],act:[{t:0,pose:'idle',hR:[16,-50],gR:'fist',prop:invoice,face:'smug',yaw:.45},{t:.35,hR:[24,-58]}]},{id:'gloria',pos:[.45,-.5],act:[{t:0,pose:'crossed',face:'flat',yaw:-.5}]}]},
   {id:'curtains',start:L(9)-.05,set:sm,mood:'dusk',dof:6,cam:cam(.45,-.5,F,1.13,{push:.1}),actors:[{id:'gloria',pos:[.45,-.5],act:[{t:0,pose:'crossed',face:'flat',yaw:-.15},{t:W(9,'curtains')-L(9),face:'closed'}]}]},
   {id:'poet',start:L(10)-.05,set:sm,mood:'night',dof:2,cam:cam(-.9,-.5,M,1.0,{dx:-.3}),actors:[{id:'poet',pos:[-.9,-.5],act:[{t:0,hL:[-16,-50],gL:'fist',hR:[25,-78],gR:'open',prop:poem,face:'relief',tilt:-6},{t:W(10,'poets')-L(10)+.1,face:'scared',tilt:0}]}],sfx:[{t:W(10,'poets')-L(10)+.1,n:'pop'}]},
   {id:'wolves',start:vo.lines[10].words[4][1]-.05,insert:'wolves'},
   {id:'eat',start:L(11)-.05,insert:'wolves',eat:true,sfx:[{t:.25,n:'crunch'},{t:.95,n:'crunch'}]},
   // --- the catch
   {id:'knock',start:L(12)-.1,set:'hall',mood:'day',cam:[{t:0,pos:[0,1.35,2.2],at:[0,1.15,-2],fov:48},{t:1.6,pos:[0,1.3,1.2],at:[0,1.15,-2],fov:48}],props:[{type:'door',pos:[0,0,-1.95],args:['#d6477a']}],shake:[{t:1.0,a:.03,d:.2},{t:1.25,a:.03,d:.2},{t:1.5,a:.05,d:.3}],sfx:[{t:1.0,n:'thud'},{t:1.25,n:'thud'},{t:1.5,n:'thud',g:1.3}]},
   {id:'lawyer',start:L(13)-.05,set:sm,mood:'outdoor',dof:3,cam:cam(1,-.5,M,1.12,{up:-.25}),actors:[{id:'lawyer',pos:[1,-.5],act:[{t:0,pose:'idle',hL:[-18,-30],gL:'fist',prop:case_,face:'smug'},{t:W(13,'owner')-L(13),hR:[24,-56],gR:'point'}]}],sfx:[{t:0,n:'door'}]},
   {id:'whos asking',start:L(14)-.04,set:'hall',mood:'day',dof:5,cam:cam(0,-.6,C,1.16,{fast:1,push:.14}),actors:[{id:'you',pos:[0,-.6],act:[{t:0,pose:'crossed',face:'flat',yaw:-.2,tilt:5}]}]},
   {id:'everybody',start:L(15)-.04,set:sm,mood:'outdoor',dof:7,cam:cam(1,-.5,F,1.35,{fast:1,push:.12,up:-.12,roll:3}),actors:[{id:'lawyer',pos:[1,-.5],act:[{t:0,pose:'pointUp',hR:[25,-60],face:'smug'}]}],sfx:[{t:0,n:'whoosh'},{t:.3,n:'thud',g:.8}]},
   {id:'treaty',start:L(16)-.05,insert:'treaty',sfx:[{t:0,n:'whoosh',g:.6},{t:.8,n:'tick'},{t:1.2,n:'tick'},{t:1.6,n:'tick'}]},
   {id:'noclaim',start:L(17)-.05,insert:'noclaim',at:W(17,'not')-L(17)+.05,sfx:[...[0,1,2,3,4].map(i=>({t:.08+i*.14,n:'pop',g:.6})),{t:W(17,'not')-L(17)+.05,n:'thud'}]},
   {id:'not a nation',start:L(18)-.05,set:'hall',mood:'day',dof:3,cam:cam(0,-.6,M,1.02),actors:[{id:'you',pos:[0,-.6],act:[{t:0,pose:'shrug',face:'worried'}]}]},
   {id:'slippers',start:vo.lines[18].words[5][1]-.04,set:'hall',mood:'day',cam:[{t:0,pos:[.15,.42,.75],at:[0,.2,-.6],fov:44},{t:1.3,pos:[.12,.4,.55],at:[0,.2,-.6],fov:44}],actors:[{id:'you',pos:[0,-.6],act:[{t:0,pose:'idle'}]}],sfx:[{t:.75,n:'pop'}]},
   {id:'deeds',start:L(19)-.05,insert:'deed',pile:true,sfx:[0,1,2,3,4,5].map(i=>({t:i*.24,n:'whoosh',g:.4}))},
   {id:'hope',start:W(19,'sold')-.05,set:'hall',mood:'day',dof:5,cam:cam(0,-.6,C,.93),actors:[{id:'you',pos:[0,-.6],act:[{t:0,pose:'clasp',hL:[-9,-46],hR:[9,-46],prop:whole,face:'sweet'}]}]},
   {id:'not valid',start:L(20)-.05,insert:'deed',at:W(20,'honour')-L(20)-.05,sfx:[{t:W(20,'honour')-L(20)-.05,n:'thud',g:1.2}]},
   {id:'crushed',start:W(20,'single')+.05,set:'hall',mood:'gloom',dof:6,cam:cam(0,-.6,F,1.18),actors:[{id:'you',pos:[0,-.6],act:[{t:0,pose:'idle',face:'sad'}]}]},
   // --- the visit
   {id:'rocket',start:L(21)-.05,insert:'rocket',sfx:[{t:0,n:'whoosh',g:1.3}]},
   {id:'hot',start:L(22)-.05,set:'moon',light:hot,cam:cam(0,-.7,M,1.04,{fov:50}),actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'shrug',face:'scared',sweat:1,prop:helmet},{t:1.2,pose:'panic',face:'yell'}]}],over:[{type:'badge',t:.3,text:'+120 °C',x:.5,y:.115,col:'#e0452c'}],sfx:[{t:.3,n:'pop'}]},
   {id:'cold',start:vo.lines[22].words[9][1]-.05,set:'moon',light:cold,cam:cam(0,-.7,M,1.04,{fov:50}),actors:[{id:'you',pos:[0,-.7],tint:'#9fc0ff',act:Array.from({length:28},(_,i)=>({t:i*.09,...(i?{}:{pose:'crossed',face:'scared',prop:helmet}),lean:i%2?1.6:-1.6,pop:.08}))}],over:[{type:'badge',t:.3,text:'−170 °C',x:.5,y:.115,col:'#2f62c9'}],sfx:[{t:0,n:'snap'},{t:.3,n:'pop'}]},
   {id:'bags',start:L(23)-.05,set:'moon',light:day,cam:[{t:0,pos:[-.3,1.4,2.2],at:[-.3,1.0,-.7],fov:50},{t:1.6,pos:[-.05,1.5,3.5],at:[-.05,.85,-.7],fov:50},{t:3.4,pos:[-.05,1.5,3.3],at:[-.05,.85,-.7],fov:52}],props:[{type:'bags',pos:[.33,0,-.75]}],actors:[{id:'you',pos:[-.62,-.6],act:[{t:0,pose:'idle',face:'flat',yaw:.5,prop:helmet},{t:W(23,'human')-L(23),face:'scared'}]}],over:[{type:'badge',t:W(23,'ninety')-L(23),text:'x 96',x:.68,y:.2,col:'#e0452c'}],sfx:[{t:W(23,'ninety')-L(23),n:'pop'}]},
   {id:'toilet bag',start:L(24)-.05,set:'moon',light:day,cam:cam(0,-.7,C,1.08,{fov:48}),actors:[{id:'you',pos:[0,-.7],act:[{t:0,hR:[17,-52],gR:'fist',hL:[-14,-34],gL:'fist',prop:bag,face:'worried',yaw:.3,look:[1,.6]}]}]},
   {id:'it is',start:E(24)+.05,set:'moon',light:day,cam:cam(0,-.7,F,1.2,{fov:46,push:.12,pt:1.3}),actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'idle',prop:helmet,face:'flat',yaw:0},{t:L(25)-E(24),face:'closed'}]}],sfx:[{t:L(25)-E(24)+.1,n:'thud',g:.6}]},
   {id:'drift',start:L(26)-.05,insert:'drift',at:W(26,'almost')-L(26),sfx:[{t:0,n:'whoosh',g:.6},{t:W(26,'almost')-L(26),n:'pop'}]},
   {id:'come back',start:L(27)-.05,set:'moon',light:day,shake:[{t:0,a:.03,d:.6}],cam:cam(0,-.7,C,1.12,{fov:52,fast:1,push:.18,roll:-3}),actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'panic',face:'yell',prop:helmet},{t:W(27,'have')-L(27),hR:[21,-66],gR:'fist',hL:[-24,-52],prop:receipt}]}],over:[{type:'lines',t:0,d:.9}],sfx:[{t:0,n:'whoosh'}]},
   {id:'silence',start:E(27)+.1,set:'moon',light:day,hand:.1,cam:[{t:0,pos:[-.6,1.3,4.6],at:[.3,1.5,-1],fov:52}],actors:[{id:'you',pos:[-.25,-.7],act:[{t:0,pose:'idle',hR:[17,-46],gR:'fist',prop:receipt,face:'worried'}]}]},
   // --- the view
   {id:'turn',start:L(28)-.05,set:'moon',light:day,hand:.15,cam:[{t:0,pos:[.1,1.4,3.0],at:[1.2,1.75,-4],fov:52},{t:1.6,pos:[.15,1.45,2.7],at:[1.45,1.9,-4],fov:52}],actors:[{id:'you',pos:[.35,-.4],act:[{t:0,pose:'idle',face:'flat',prop:helmet,yaw:.6},{t:.5,back:true,yaw:0}]}]},
   {id:'earth',start:L(29)-.15,set:'moon',light:day,hand:.1,cam:[{t:0,pos:[.9,1.9,0],at:[4.6,4.0,-10],fov:46},{t:3.2,pos:[1.7,2.4,-2.4],at:[4.6,4.15,-10],fov:42}],sfx:[{t:.1,n:'sparkle',g:.8}]},
   {id:'awe',start:L(30)-.1,set:'moon',light:day,hand:.1,dof:2,cam:cam(0,-.7,F,1.2,{fov:46,push:.08,pt:3.5}),actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'idle',face:'sweet',shine:1,look:[0,-.8],prop:helmet},{t:W(30,'for')-L(30)+.1,face:'smile',look:[0,0]}]}]},
   {id:'alone',start:E(30)+.12,set:'moon',light:day,hand:.1,cam:[{t:0,pos:[.3,1.2,4.6],at:[1.25,1.75,-3],fov:54}],actors:[{id:'you',pos:[.1,-.3],act:[{t:0,back:true,pose:'idle',prop:helmet}]}]},
   {id:'home',start:L(31)-.05,set:sm,mood:'night',dof:1,cam:cam(-.9,-.4,D-.5,.84,{dx:.3}),actors:[{id:'you',pos:[-.9,-.4],act:[{t:0,pose:'clasp',hL:[-9,-46],hR:[9,-46],prop:whole,face:'smile'}]}]},
   {id:'tear',start:vo.lines[31].words[3][1]-.04,set:sm,mood:'night',dof:4,cam:cam(-.9,-.4,C,1.08,{push:.04}),actors:[{id:'you',pos:[-.9,-.4],act:[{t:0,pose:'clasp',hL:[-9,-46],hR:[9,-46],prop:whole,face:'closed'},{t:W(31,'tear')-W(31,'home')-.36+.1,hL:[-24,-54],hR:[24,-54],prop:torn(),face:'relief',pop:.16}]}],sfx:[{t:W(31,'tear')-W(31,'home')-.36+.1,n:'crack',g:.7}]},
   {id:'who owns',start:L(32)-.05,set:sm,mood:'night',dof:5,cam:cam(.1,-.5,C,1.07),actors:[{id:'gloria',pos:[.1,-.5],act:[{t:0,pose:'clasp',face:'sweet',yaw:-.3}]}]},
   {id:'everybody2',start:L(33)-.05,set:sm,mood:'night',cam:[{t:0,pos:[-.4,1.2,3.8],at:[-.4,1.0,-.4],fov:44},{t:1.4,pos:[-.4,1.0,4.1],at:[-.4,1.12,-.4],fov:46}],actors:[{id:'you',pos:[-.83,-.4],act:[{t:0,pose:'idle',face:'smile',yaw:.3},{t:.55,face:'happy'}]},{id:'gloria',pos:[.05,-.5],act:[{t:0,pose:'clasp',face:'sweet',yaw:-.3},{t:.55,face:'relief'}]}]},
   {id:'buzz',start:L(34)-.05,insert:'buzz',at:W(34,'buzzes')-L(34),sfx:[{t:W(34,'buzzes')-L(34),n:'buzz',g:1.4}]},
   {id:'sun',start:L(35)-.05,insert:'listing',sun:true,show:0,used:W(35,'slightly')-L(35),sfx:[{t:0,n:'pop'},{t:W(35,'slightly')-L(35),n:'pop'}]},
   {id:'smirk',start:E(35)+.1,set:sm,mood:'night',light:{sun:'#ffb25a',pow:3},dof:6,hand:.1,cam:cam(-.9,-.4,F,1.2,{push:.1,pt:1.2}),actors:[{id:'you',pos:[-.9,-.4],act:[{t:0,pose:'phone',prop:phone,face:'flat',look:[0,1.2]},{t:.35,face:'smug',look:[0,0]}]}],sfx:[{t:.4,n:'ding'}]}
  ];
  shots.forEach(s=>{s.over=[...(s.over||[]),{type:'caption',t:0}];});
  return{title:'What If You Bought the Moon?',dur:vo.dur,lines:vo.lines,shots,inserts,overlays:{caption},
   cast:{...people,poet:{hair:'beanie',hat:'#7a3fa8',hairCol:'#2c2040',top:'hoodie',topCol:'#3a2d6b',trim:'#ffd36b',pants:'#2f2a55',moustache:'#2c2040',seed:19}},
   sets:{...sets,
    hall:()=>{const g=grp(plane(5,3.4,mat(S.wall(5,3.4,{top:'#f3c9a5',low:'#2f8f83',ink:'#e0764a',rail:1.1})),[0,1.7,-2]),plane(5,5,mat(S.planks(5,5,'#8a4f2c')),[0,0,.4],{rot:[-Math.PI/2,0,0]}),box(5,.09,.05,'#fff1d6',[0,1.1,-1.97],{cast:false}),box(5,.14,.05,'#4a2a5a',[0,.07,-1.97],{cast:false}));for(const s of[-1,1])g.add(plane(5,3.4,mat(S.wall(5,3.4,{top:'#f3c9a5',low:'#2f8f83',ink:'#e0764a',rail:1.1})),[s*1.7,1.7,.4],{rot:[0,-s*Math.PI/2,0]}));
     g.add(at(P.plant(1),1.15,0,-1.55),at(P.frame('boat',.45,.36),-1.02,1.72,-1.96),at(P.frame('planet',.45,.36,'#f0b334'),1.05,1.8,-1.96));return{root:g,sun:{dir:[.6,.6,.8],holes:[[-.7,1.75,-2,.9,1.3],[.8,0,.2,1,1.3]]}};}},
   props:{
    parking:()=>grp(cyl(.03,.03,1.5,'#8d95ad',[0,.75,0]),box(.62,.74,.05,'#fff6e2',[0,1.5,.02]),plane(.58,.34,mat(S.text('P',.58,.34,'#2f62c9','#fff','800 92px Poppins')),[0,1.66,.05]),plane(.58,.3,mat(S.text('NONE',.58,.3,'#fff6e2','#2b096a','800 50px Poppins')),[0,1.32,.05]),blob(.5,.4,0,0,.5)),
    stack:()=>grp(...Array.from({length:9},(_,i)=>box(.24,.018,.3,i%3?'#fff6df':'#ffd9b8',[(i%3-1)*.012,.012+i*.02,(i%2)*.012],{rot:[0,(i%4-1.5)*.09,0],r:0}))),
    bags:()=>{const g=grp();[[-.5,0,.1,.24],[0,0,.25,.27],[.5,0,.05,.25],[-.25,0,-.3,.27],[.3,0,-.3,.26],[-.28,.36,0,.23],[.24,.37,0,.24],[0,.68,-.05,.22]].forEach(([x,y,z,r],i)=>g.add(ball(r,i%2?'#f4f1ff':'#e4def5',[x,y+r*.85,z],{s:[1,.9,1]}),cyl(.02,.06,.1,'#e8512a',[x,y+r*1.75,z])));g.add(blob(2,1.4,0,0,.6));g.scale.setScalar(.95);return g;}}
  };}
