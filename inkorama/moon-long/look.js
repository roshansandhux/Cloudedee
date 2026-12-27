// Look check for "What If You Bought the Moon?": one still per main character in their set.
import {rng,shade,INK} from '/studio/util.js';
import {S,P,ball,cyl,box,plane,mat,glow,at,grp,tex,mesh,blob} from '/studio/sets.js';

export const cast={
  you:{hair:'curls',hairCol:'#c4622d',top:'plaid',topCol:'#2a9d8f',trim:'#fff1d6',pants:'#8f86c9',shoes:'#ff7fa5',freckles:true,seed:1},
  gloria:{hair:'granny',hairCol:'#cfc3e6',top:'cardigan',topCol:'#d6477a',trim:'#fff1d6',pants:'#5a4a80',glasses:'#2b096a',scale:.94,seed:7},
  lawyer:{hair:'short',hairCol:'#2c2f4a',top:'jacket',topCol:'#3a4470',trim:'#f2c14e',pants:'#2f3558',moustache:'#2c2f4a',build:.86,scale:1.1,seed:13}
};
const earthTex=()=>tex(1024,512,(g,W,H)=>{const r=rng(11);g.fillStyle='#2f86d8';g.fillRect(0,0,W,H);
  for(let i=0;i<15;i++){const x=r()*W,y=H*(.2+r()*.6);g.fillStyle=i%3?'#58b04a':'#d9b45c';for(let k=0;k<9;k++){g.beginPath();g.arc(x+(r()-.5)*110,y+(r()-.5)*70,16+r()*26,0,7);g.fill();}}
  g.fillStyle='#f6fbff';g.fillRect(0,0,W,38);g.fillRect(0,H-38,W,38);g.lineCap='round';g.strokeStyle='rgba(255,255,255,.8)';
  for(let i=0;i<24;i++){const x=r()*W,y=H*(.12+r()*.76);g.lineWidth=8+r()*12;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+40,y-14,x+70+r()*70,y);g.stroke();}});
const moonTex=()=>tex(2048,1400,(g,W,H)=>{const r=rng(5);g.fillStyle='#b9b3cc';g.fillRect(0,0,W,H);
  for(let i=0;i<150;i++){const x=r()*W,y=r()*H,q=8+r()*r()*70;g.fillStyle='rgba(244,238,250,.5)';g.beginPath();g.ellipse(x+q*.1,y+q*.12,q*1.15,q*1.1,0,0,7);g.fill();g.fillStyle='#928bab';g.beginPath();g.ellipse(x,y,q,q*.95,0,0,7);g.fill();g.fillStyle='#a39cba';g.beginPath();g.ellipse(x+q*.14,y+q*.16,q*.76,q*.7,0,0,7);g.fill();}
  for(let i=0;i<16000;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.12)':'rgba(40,10,60,.12)';g.fillRect(r()*W,r()*H,2,2);}});
const moonSet=(sign)=>()=>{const g=grp(plane(34,24,mat(moonTex()),[0,0,-2],{rot:[-Math.PI/2,0,0]})),r=rng(8);
  for(let i=0;i<11;i++)g.add(ball(2+r()*1.6,shade('#a69fbd',(r()-.5)*.14),[-15+i*3+r(),-.9,-11-r()*2],{s:[1.3,.75+r()*.3,1],cast:false}));
  for(let i=0;i<16;i++){const x=(r()<.5?-1:1)*(1.5+r()*4.5),z=-4+r()*4,q=.07+r()*.2;g.add(ball(q,shade('#948dad',(r()-.5)*.2),[x,q*.4,z],{s:[1.2,.8,1]}),blob(q*4,q*3,x,z,.4));}
  for(let i=0;i<240;i++){const a=r()*6.283,h=.06+r()*1.3,c=ball(.035+r()*r()*.08,glow(r()<.2?'#ffe08a':'#ffffff'),[Math.sin(a)*Math.cos(h)*36,Math.sin(h)*36,-Math.abs(Math.cos(a))*Math.cos(h)*36],{cast:false,recv:false});g.add(c);}
  const e=ball(1.5,mat(earthTex(),{emissive:'#1d3f74',emissiveIntensity:.5}),[4.6,4.4,-10],{cast:false,recv:false});e.rotation.set(.3,1.1,.25);g.add(e);
  // the owner's sign
  if(sign)g.add(cyl(.03,.035,.95,'#a5622f',[1.05,.47,-.9]),box(1,.5,.05,'#80451f',[1.05,1.05,-.88]),plane(.94,.44,mat(S.text('MY MOON',.94,.44,'#f5e4a8','#c8321e','800 54px Poppins')),[1.05,1.05,-.85]),blob(.6,.4,1.05,-.9,.5));
  return{root:g,sky:['#120a3a','#2c1c66'],sun:{dir:[-.7,.75,.6]},out:true};};
export const sets={moon:moonSet(1),moon0:moonSet(0)};
export{moonTex,earthTex};
// drawn in the hand slot, on top of the puppet
export const helmet=g=>{g.save();g.beginPath();g.arc(0,-77,32,0,7);g.fillStyle='rgba(170,215,255,.16)';g.fill();g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();
  g.strokeStyle='rgba(255,255,255,.85)';g.lineCap='round';g.lineWidth=2.6;g.beginPath();g.arc(0,-77,27.5,3.5,4.25);g.stroke();g.beginPath();g.arc(0,-77,27.5,4.42,4.52);g.stroke();
  g.beginPath();g.roundRect(-15,-50,30,6,3);g.fillStyle='#f2c14e';g.fill();g.strokeStyle=INK;g.lineWidth=1.3;g.stroke();g.restore();};
export const phone=(g,q)=>{g.save();g.translate((q.hL[0]+q.hR[0])/2,(q.hL[1]+q.hR[1])/2+5);g.beginPath();g.roundRect(-6,-10,12,19,2.4);g.fillStyle='#2f2a55';g.fill();g.strokeStyle=INK;g.lineWidth=1.3;g.stroke();g.beginPath();g.arc(0,-2,2.6,0,7);g.fillStyle='#fff3c4';g.fill();g.restore();};
export default function(){return{dur:4,cast,sets,shots:[
  {id:'you',dur:1,set:'bedroom',mood:'night',cam:{pos:[.5,1.25,1.9],at:[0,1.1,-.6]},dof:3,actors:[{id:'you',pos:[0,-.7],act:[{t:0,pose:'phone',face:'happy',prop:phone}]}]},
  {id:'gloria',dur:1,set:'street',mood:'dusk',cam:{pos:[-.5,1.2,2.4],at:[0,1,-.4]},dof:3,actors:[{id:'gloria',pos:[0,-.4],act:[{t:0,pose:'crossed',face:'flat'}]}]},
  {id:'lawyer',dur:1,set:'living',mood:'day',cam:{pos:[.4,1.3,2.2],at:[0,1.15,-.7]},dof:3,actors:[{id:'lawyer',pos:[0,-.8],act:[{t:0,pose:'pointUp',face:'smug'}]}]},
  {id:'moon',dur:1,set:'moon',light:{amb:1.7,pow:4,sun:'#fff3dc',sky:'#c9c4ff',gnd:'#6b5f96'},cam:{pos:[-.3,1,3],at:[.45,1.3,-1]},actors:[{id:'you',pos:[-.25,-.7],act:[{t:0,pose:'hips',face:'smug',prop:helmet}]}]}
]};}
