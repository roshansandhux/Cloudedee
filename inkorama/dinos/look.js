// Cast, 3D places and the "card" prop that puts any drawing from dino.js / flat.js into a 3D set.
import * as T3 from 'three';
import {S,P,ball,box,cyl,plane,mat,glow,at,grp,mesh,blob,tex} from '/studio/sets.js';
import {rng,shade,canvas} from '/studio/util.js';
import {DRAW,VIEW} from '/project/dino.js';
import {OBJ,pose} from '/project/flat.js';
const hair=['short','bob','long','ponytail','buns','cap','beanie','curls','cowlick','bald','bun','granny'],hc=['#46273a','#2c2040','#8a4a22','#c98742','#c4622d','#5b3218','#d9d2e8','#1f1a3a'],top=['tee','hoodie','shirt','dress','jacket','cardigan','dungarees','plaid'],tc=['#e8512a','#2f77c4','#f0b334','#7a3fa8','#2f9a68','#d6477a','#3aa6c9','#e0762a'];
export const cast={
  you:{hair:'curls',hairCol:'#c4622d',top:'plaid',topCol:'#2a9d8f',trim:'#fff1d6',pants:'#8f86c9',shoes:'#ff7fa5',freckles:true,seed:1},
  gloria:{hair:'granny',hairCol:'#cfc3e6',top:'cardigan',topCol:'#d6477a',trim:'#fff1d6',pants:'#5a4a80',glasses:'#2b096a',scale:.94,seed:7},
  pym:{hair:'cap',hat:'#22306b',hairCol:'#8d86a0',top:'jacket',topCol:'#22306b',trim:'#ffd23f',pants:'#1c2450',shoes:'#1c1838',moustache:'#8d86a0',build:1.12,scale:1.03,seed:23},
  fossett:{hair:'buns',hairCol:'#e0762a',top:'dungarees',topCol:'#f5e4c0',trim:'#4f8f5a',pants:'#4f8f5a',shoes:'#8a4a22',glasses:'#2b096a',lashes:true,scale:.98,seed:29},
  postie:{hair:'short',hairCol:'#5b3218',top:'shirt',topCol:'#6fb0e8',trim:'#fff',pants:'#22306b',seed:31},
  ...Object.fromEntries(Array.from({length:12},(_,j)=>{const i=j+1;return['c'+i,{hair:hair[(i+4)%12],hairCol:hc[(i*5)%8],hat:tc[(i*3)%8],top:top[(i*3)%8],topCol:tc[(i*7)%8],pants:['#3a3d5e','#5a4a80','#2f3558'][i%3],seed:60+i*3,...(i%4===2?{glasses:'#2b096a'}:{})}];}))
};
const OV={car:[-330,-280,330,14],truck:[-330,-320,300,14],tree:[-150,-340,150,14],lamp:[-80,-620,80,14],table:[-270,-240,270,14],print:[-190,-330,190,60],splat:[-90,-80,90,40],bowl:[-150,-220,150,14],hat:[-190,-150,200,30],sandwich:[-140,-160,140,14],plate:[-190,-60,190,30],poo:[-180,-260,180,14],ball:[-60,-100,60,14],ticket:[-180,-420,180,14],cushion:[-180,-130,180,14],cushionTorn:[-180,-190,180,14]};
export const boxOf=k=>VIEW[k]||OV[k];
export const props={card:(k,n)=>{const cv=canvas(8,8),t=new T3.CanvasTexture(cv);t.colorSpace=T3.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T3.LinearFilter;t.premultiplyAlpha=true;
  const m=new T3.MeshBasicMaterial({map:t,transparent:true,alphaTest:.03,premultipliedAlpha:true,side:2}),o=new T3.Mesh(new T3.PlaneGeometry(1,1),m);o.castShadow=true;o.customDepthMaterial=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,map:t,alphaTest:.5,side:2});
  const G=grp(o),B=boxOf(k),w=B[2]-B[0];const b=blob(1,1,0,0,.6);G.add(b);G.userData.paint=(a,time)=>{const V=a.view||B,s=a.s||.01,r=a.res||1.6,W=Math.max(2,Math.ceil((V[2]-V[0])*r)),H=Math.max(2,Math.ceil((V[3]-V[1])*r));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;t.dispose();}
    const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(r,0,0,r,-V[0]*r,-V[1]*r);const p=pose(a.p,a.act,time);g.save();(DRAW[k]||OBJ[k])(g,p,time+(a.ph||0));g.restore();t.needsUpdate=true;m.color.set(a.tint||'#ffffff');m.opacity=p.op??1;o.castShadow=m.opacity>.5;const f=a.flip?-1:1;o.scale.set((V[2]-V[0])*s*f,(V[3]-V[1])*s,1);o.position.set((V[0]+V[2])/2*s*f,-(V[1]+V[3])/2*s,0);o.renderOrder=a.ord||1;b.visible=!a.noBlob;b.scale.set(w*s*.8,Math.min(2.2,w*s*.3),1);};return G;},
  table:()=>at(P.diner(1.5,.7,.74),0,0,0),crate:()=>box(.9,.6,.6,'#c98742',[0,.3,0])};
const hill=(g,c,y,z,n,s)=>{for(let i=0;i<n;i++)g.add(ball(s,shade(c,(i%3-1)*.05),[-22+i*(44/(n-1)),y,z],{s:[1.5,.8,.5],cast:false}));};
const roof=(w,h,d,c,p)=>{const s=new T3.Shape();s.moveTo(-w/2,0);s.lineTo(0,h);s.lineTo(w/2,0);s.closePath();return mesh(new T3.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),c,p);};
const house=(x,z,wall,rf,door,w=6)=>grp(box(w,3,3,mat(S.wall(w,3,{top:wall,pat:'none',rail:.4,low:shade(wall,-.2)})),[x,1.5,z],{r:0}),roof(w+.8,1.9,3.5,rf,[x,3,z-1.75]),at(P.door(door),x+w*.12,0,z+1.52),at(P.window(1.2,1.1),x-w*.27,1.6,z+1.53),at(P.window(1.0,1.1),x+w*.36,1.6,z+1.53),box(.5,1.2,.5,'#a5522a',[x+w*.25,4.3,z]));
const tarmac=c=>S.rough(44,9,c);
const close=()=>{const g=grp(plane(44,14,mat(S.rough(44,14,'#69bf52')),[0,0,-6],{rot:[-Math.PI/2,0,0]}),plane(5.6,8,mat(S.paving(5.6,8,'#d9cdb8')),[2.4,.006,-3],{rot:[-Math.PI/2,0,0]}),plane(44,1.6,mat(S.paving(44,1.6,'#e6d8bd')),[0,.008,1.6],{rot:[-Math.PI/2,0,0]}),plane(44,9,mat(tarmac('#77748f')),[0,.002,6.6],{rot:[-Math.PI/2,0,0]}));
  g.add(house(-3.2,-8.4,'#f6cf8c','#cf4630','#2f62c9',6.4),house(-12.6,-8.8,'#f2b3bd','#5a3a8a','#2f9a68',6),house(9.4,-8.8,'#bfe0ea','#2b5fae','#e8a92e',6.4));
  for(let i=0;i<16;i++)g.add(box(.42,1.05,.07,'#fff6e6',[4.9+i*.52-(i>7?0:0),.52,-6.6],{r:.03,cast:false}));for(let i=0;i<5;i++)g.add(box(.42,1.05,.07,'#fff6e6',[-8.9+i*.52,.52,-6.6],{r:.03,cast:false}));
  g.add(at(P.tree(1.7),-7.2,0,-5.2),at(P.tree(1.9,'#4aa63c',6),7.6,0,-5.6),at(P.bush(),-5.2,0,-5.6),at(P.bush('#4bb04a'),-1.0,0,-6),cyl(.035,.035,1.5,'#8d95ad',[-.35,.75,-3.4]),box(.86,.56,.05,'#2f62c9',[-.35,1.5,-3.38]),plane(.8,.5,mat(S.text('YOUR SPACE',.8,.5,'#2f62c9','#fff','800 32px Poppins')),[-.35,1.5,-3.35]));
  hill(g,'#5aa860',-1,-19,9,5);return g;};
export const sets={
  close:()=>({root:close(),sky:['#2f8ff0','#d2efff'],sun:{dir:[-.55,.85,.62]},out:true}),
  closeDusk:()=>({root:close(),sky:['#4a3590','#ffa27a'],sun:{dir:[-.8,.4,.55]},out:true}),
  closeNight:()=>{const g=close(),r=rng(8);for(let i=0;i<150;i++){const a=(r()-.5)*2.6,h=.08+r()*1.1;g.add(ball(.05+r()*.06,glow(r()<.2?'#ffe08a':'#fff'),[Math.sin(a)*Math.cos(h)*34,Math.sin(h)*34,-Math.cos(a)*Math.cos(h)*34],{cast:false,recv:false}));}g.add(ball(1.5,glow('#fff6d8'),[-7,11,-24],{cast:false,recv:false}));for(const x of[-4.93,-.9])g.add(plane(1.05,.95,glow('#ffd98a'),[x,1.6,-6.84],{recv:false}));return{root:g,sky:['#0f0a38','#4a3d9c'],sun:{dir:[-.55,.8,.5]},out:true};},
  gloria:()=>{const w=6.4,d=4.8,h=2.8,W={top:'#f5c6cf',low:'#c96a86',ink:'#d6477a',rail:1.1},g=grp(plane(w,d+2,mat(S.motif(w,d+2,'#7a3f5a','#e89ab0','#ffd9a0')),[0,0,1],{rot:[-Math.PI/2,0,0]}),plane(w,h,mat(S.wall(w,h,W)),[0,h/2,-d/2]),plane(w,d+2,mat('#e9cdb8'),[0,h,1],{rot:[Math.PI/2,0,0]}));for(const s of[-1,1])g.add(plane(d+2,h,mat(S.wall(d+2,h,W)),[s*w/2,h/2,1],{rot:[0,-s*Math.PI/2,0]}));
    g.add(box(w,.09,.05,'#fff1e6',[0,1.1,-2.37],{cast:false}),box(w,.14,.05,'#5a2a4a',[0,.07,-2.37],{cast:false}),at(P.sofa('#3f8f8a',2.1),.9,0,-1.75),at(P.cushion('#f2b632'),.35,.72,-1.62),at(P.lamp(),2.45,0,-1.75),at(P.shelf(.9,1.8,'#c98a4d',5),-2.6,0,-2.1),at(P.door('#7a3fa8'),-1.4,0,-2.36),at(P.frame('hills',.7,.55,'#f0b334'),.4,1.95,-2.36),at(P.frame('boat',.45,.4,'#d6477a'),1.35,1.95,-2.36),at(P.plant(1),-2.6,0,.2));
    const r=mesh(new T3.CircleGeometry(1.35,48),mat(S.rug(['#fff1d6','#d6477a','#fff1d6','#3f8f8a','#fff1d6','#e8a92e'])),[.1,.012,.0],{rot:[-Math.PI/2,0,0],cast:false});g.add(r);return{root:g,sun:{dir:[.7,.62,.75],holes:[[-.5,1.7,-2.4,1.1,1.5],[1.2,0,.5,1.2,1.5]]}};},
  museum:()=>{const w=7,d=5,h=3,W={top:'#8fb7a8',low:'#3f6a5e',ink:'#6f9a8a',pat:'none',rail:1.2},g=grp(plane(w,d+2,mat(S.checker(w,d+2,'#d9c7a0','#8a6a4a')),[0,0,1],{rot:[-Math.PI/2,0,0]}),plane(w,h,mat(S.wall(w,h,W)),[0,h/2,-d/2]),plane(w,d+2,mat('#cbbf9f'),[0,h,1],{rot:[Math.PI/2,0,0]}));for(const s of[-1,1])g.add(plane(d+2,h,mat(S.wall(d+2,h,W)),[s*w/2,h/2,1],{rot:[0,-s*Math.PI/2,0]}));
    g.add(box(w,.09,.05,'#e8dcb8',[0,1.2,-2.47],{cast:false}),at(P.shelf(1.3,2.1,'#a5622f',9),-2.5,0,-2.25),at(P.shelf(1.1,2.1,'#a5622f',3),2.7,0,-2.25),plane(1.9,1.25,mat(tex(760,500,(q,A,B)=>{q.fillStyle='#22306b';q.fillRect(0,0,A,B);q.save();q.translate(330,430);q.scale(.62,.62);q.filter='grayscale(1) brightness(1.7)';DRAW.rex(q,{eye:'wide'},1);q.restore();})),[0,1.95,-2.46]),box(2.0,.06,.06,'#e0a45c',[0,2.6,-2.44]),box(2.0,.06,.06,'#e0a45c',[0,1.3,-2.44]));
    for(const[x,z,s]of[[-1.7,-1.6,.6],[1.6,-1.7,.7],[1.75,-1.1,.45]])g.add(box(s,s,s,'#c98742',[x,s/2,z]),box(s+.02,.06,s+.02,'#8a5a2a',[x,s*.5,z]));return{root:g,sun:{dir:[.6,.65,.8],holes:[[-1.0,1.8,-2.5,1.2,1.7],[.7,0,.4,1.2,1.4]]}};}
};
