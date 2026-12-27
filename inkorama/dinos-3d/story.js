// The dinosaur Short with Sketchfab 3D models (dinosaurs, cars, trees, town). People stay ink puppets.
import * as T3 from 'three';
import {cast,sets as SETS,props} from '/project/look.js';
import {caption,glim} from '/project/base.js';
import {inserts2} from '/project/flat.js';
import {build,one as one_,free,I,H} from '/project/kit.js';
import {sfx} from '/project/cams.js';
import {load,model,MODEL,glb} from '/project/m3d.js';
await load(['rex','ptero','raptor','cars','trees','town']);
const {sin,cos,PI,max,min}=Math,cl=(x,a=0,b=1)=>max(a,min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x);};
// ---------- sets
const plain=(wall,floor)=>()=>{const g=new T3.Group(),f=new T3.Mesh(new T3.CircleGeometry(40,48),new T3.MeshLambertMaterial({color:floor}));f.rotation.x=-PI/2;f.receiveShadow=true;g.add(f);return{root:g,sky:[wall,floor],sun:{dir:[-.5,.85,.6]},out:true};};
const city=()=>{const g=new T3.Group();g.add(model('town',{l:62,floor:'ROAD',line:0,glow:.22}));return{root:g,sky:['#2f8ff0','#d2efff'],sun:{dir:[-.55,.85,.62]},out:true};};
const street=()=>{const b=SETS.close(),add=(m,x,z,r=0)=>{m.position.set(x,0,z);m.rotation.y=r;b.root.add(m);};
  add(model('trees',{node:'_5_tree',h:4.4}),-3.3,-4.6);add(model('trees',{node:'_2_tree',h:3.6}),6.2,-5.2,1);add(model('trees',{node:'_6_tree',h:4}),-7.4,-4,2);add(model('trees',{node:'_3_tree',h:3.2}),8.6,-4.6);
  add(model('cars',{node:'Hatchback_Body',near:1,l:4}),-6.6,4.6,PI/2);return b;};
const sets={...SETS,close:street,city,blue:plain('#5db5f2','#8fd0ff'),orange:plain('#ff8a4a','#ffa870'),gold:plain('#ffb93a','#ffd378')};
// ---------- Steve
const JAW='DEF-jaw_3',N='DEF-neck01_14',HD='DEF-head_10',REX={l:8.4,sat:1.25,lift:1.22},SHUT=.36;
// o: jaw 0..1 or t=>0..1, turn (look left/right), up (raise the head), puff t=>size of the throat sac
const f=v=>typeof v==='function'?v:()=>v||0;
const rex=(o={},pos=[3.35,-.95,-4.1],rot=[0,-.62,0])=>{if(o.clip==='02_Walk'){const y=v=>[v[0],v[1]-.27,v[2]];pos=y(pos);if(o.act)o={...o,act:o.act.map(k=>({...k,pos:y(k.pos)}))};}return glb('rex',REX,{clip:o.clip||'01_Idle',from:o.from??0,speed:o.speed??.8},pos,rot,{act:o.act,fx:(q,t)=>{const u=q.userData;u.turn({[JAW]:[SHUT-f(o.jaw)(t)*.95,0,0],[N]:[f(o.up)(t),f(o.turn)(t),0],[HD]:[f(o.nod)(t),f(o.look)(t),f(o.tilt)(t)]});if(o.puff)u.sac(JAW,[0,-.2,-.3],f(o.puff)(t));o.fx?.(q,t);}});};
const car=glb('cars',{node:'Sedan_Body',near:1,l:4.7,crush:.82,tint:undefined,sat:1.3,lift:1.5},{},[3.2,0,-3.6],[0,PI/2-.12,0]);
const steve=(o,...m)=>[rex(o),car,...m];
const S=(a,b,at,fov=44)=>(o={},x={})=>free('close',[[0,a,at,fov],[x.pt||3,b,at,fov]],{...x,steve:0,props:steve(o)});
// ---------- cameras for the tall frame
const D={M:3.7,C:2.85,F:2.4},Y={M:.86,C:.98,F:1.08};
const one=(z,id,pose,face,o={})=>one_(z,'close',id,pose,face,{dist:D[z],hgt:Y[z],dx:0,steve:0,...o});
const all=S([.3,1.5,6.2],[.4,1.5,5.7],[1.25,1.35,-2.2],43),face=S([-.4,1.9,3.2],[-.3,1.9,2.8],[1.3,1.85,-2],42),carShot=S([1.0,1.5,6.0],[1.1,1.45,5.5],[2.1,1.1,-3],46),low=S([-.3,.5,3.6],[-.2,.55,3.2],[1.1,1.75,-2.7],54);
const call={hR:[25,-60],gR:'fist',prop:H.ticket};
const you=(at,pose,f,o={})=>['you',pose,f,{at,...o}];
const cam=(set,keys,o={})=>({set,mood:'outdoor',cam:keys.map(([t,pos,at,fov])=>({t,pos,at,fov:fov||44})),...o});
const act=(id,pos,pose,face,k={},o={})=>({id,pos,act:[{t:0,pose,face,...k}],...o});
const tags=(...L)=>L.map(([text,y,px,t,c])=>({type:'tag',text,y,px,t,c}));
// ---------- shots
const TR={
 a1:[I('alarm',{text:'7:00',sfx:sfx([0,'tick'],[.5,'ding',.6])}),cam('city',[[0,[-1.2,1.7,24],[-1.5,3.3,0],48],[2.5,[-1.2,1.7,22.6],[-1.5,3.3,0],48]],{w:'dinosaurs',shake:[{t:.25,a:.07},{t:1.15,a:.07}],actors:[act('c9',[-2.6,16.5],'panic','scared',{yaw:.4})],props:[rex({clip:'02_Walk',speed:1,jaw:t=>sm(t*2)*.8,act:[{t:2.4,pos:[-.6,0,13]}]},[-.6,0,7],[0,-.1,0]),glb('ptero',{l:6,clip:'05_Soaring_Glide'},{clip:'04_Flapping_Flight'},[-4.2,8,8],[0,.7,0],{act:[{t:2.6,pos:[-1.6,7.4,11]}]})],sfx:sfx([0,'whoosh'],[.25,'thud'],[1.15,'thud'])})],
 a2:[cam('blue',[[0,[0,1.2,9.6],[0,1.9,0],46],[1.2,[0,1.2,9.1],[0,1.9,0],46]],{props:[glb('ptero',{l:4.6,clip:'04_Flapping_Flight',sat:1.3,lift:1.3},{clip:'04_Flapping_Flight',speed:1.2},[0,1.7,0],[-.25,.35,0])],over:tags(['NO WARNING',.2,92,.05]),sfx:sfx([.05,'pop'])}),
  cam('city',[[0,[-1.2,1.5,23],[-1.2,1.35,10],44],[1.2,[-1.2,1.5,22.5],[-1.2,1.35,10],44]],{w:'no#2',actors:[act('c1',[-2.15,16.4],'panic','scared'),act('c4',[-1.2,16.8],'facepalm','worried'),act('c6',[-.25,16.4],'shrug','scared')],props:[rex({clip:'02_Walk'},[-.9,0,8.5],[0,-.3,0])],over:tags(['NO EXPLANATION',.2,76,.05]),sfx:sfx([.05,'pop'])}),
  cam('orange',[[0,[0,1.2,6.2],[0,1.05,0],42],[1.2,[0,1.2,5.8],[0,1.05,0],42]],{w:'no#3',props:[glb('raptor',{h:1.75,sat:1.4,lift:1.7},{clip:'Idle_01',from:.2},[.5,0,-.6],[0,-.6,0])],over:tags(['NO REFUNDS',.2,96,.05]),sfx:sfx([.05,'pop'])})],
 a3:[all({jaw:.08,turn:-.15},{more:[you([.2,-.8],'idle','scared',{k:{yaw:.5}})],sfx:sfx([0,'thud',1.2])})],
 a4:[one('F','you','idle','scared',{k:{yaw:.3}})],
 a5:[face({jaw:.05,turn:t=>-.1-sm(t)*.2},{sfx:sfx([0,'thud'])})],
 a5b:[carShot({jaw:.1,from:2},{sfx:sfx([.3,'crunch',.7])})],
 b1:[one('C','you','idle','smug',{dist:3.3,hgt:1.25,then:[['@i',{face:'closed'}]],props:[rex({jaw:t=>.1+.35*sm(t-1.2),turn:t=>.1*sin(t)},[.9,-.9,-6.2],[0,-.25,0])]})],
 b2:[cam('gold',[[0,[0,2.5,8.2],[0,2.55,2],40],[1,[0,2.5,7.6],[0,2.55,2],40]],{props:[rex({jaw:.25,from:4},[0,-.3,-1],[0,0,0])],over:[{type:'stamp',text:'WRONG',y:.2,px:170,t:.15}],sfx:sfx([.15,'thud'])})],
 b5:[one('C','you','idle','flat')],
 b7:[cam('city',[[0,[-1.3,1.3,26],[-1,1.75,14],46],[3.2,[-1.3,1.3,27.5],[-1,1.75,15],46]],{shake:[{t:.5,a:.06},{t:1.4,a:.06},{t:2.3,a:.06}],actors:[act('you',[-2,20.2],'walk','scared',{},{move:[{t:3.2,pos:[-2,22.2]}]})],props:[rex({clip:'02_Walk',speed:1.15,jaw:t=>.3+.25*sin(t*3),act:[{t:3.2,pos:[-.5,0,14]}]},[-.5,0,10],[0,-.12,0]),],over:tags(['BAD NEWS',.13,100,.1]),sfx:sfx([.1,'pop'],[.5,'thud',.7],[1.4,'thud',.7],[2.3,'thud',.7])})],
 b9:[face({jaw:t=>sm(t/.9),up:t=>sm(t)*.15},{sfx:sfx([.2,'whoosh'])}),one('F','you','panic','closed',{w:'you'}),low({jaw:.95,turn:-.2},{w:'here',more:[you([.1,-.6],'shrug','closed')]}),face({jaw:1,up:.12,turn:-.2},{w:'the'}),S([-.7,1.7,3.6],[-.6,1.75,3.1],[1.4,1.75,-2],42)({jaw:.03,up:.42,turn:.1,puff:t=>t<.1?0:.24+.3*max(0,sin((t-.1)*5.2))},{w:'>+.15'})],
 b10:[one('C','you','idle','scared',{sfx:sfx([0,'pop',.6])})],
 c8:[one('C','pym','pointR','angry',{dist:3.3,ax:.2,sfx:sfx([0,'whoosh',.6])}),all({jaw:.12,turn:-.3,look:-.2},{w:'is',more:[['pym','pointR','flat',{at:[.25,-.8],k:{yaw:.5}}]]})],
 c10:[one('C','you','armsOut','scared')],
 c11:[one('F','pym','idle','flat',{k:{hL:[-8,-48],gL:'fist',hR:[8,-46],gR:'fist',prop:H.pad}})],
 c12:[one('C','you','idle','sweet',{dist:3.3,hgt:1.25,k:{yaw:.3},props:[rex({jaw:.05,turn:.05},[.9,-.9,-6.2],[0,-.25,0])]})],
 c13:[one('C','pym','idle','smug',{ax:.17,k:call,sfx:sfx([0,'ding',.6])}),carShot({jaw:.15,from:3},{w:"that's",over:[{type:'stamp',text:'$60',y:.2,px:200,t:.1}],sfx:sfx([.1,'thud'])})],
 c14:[one('F','you','armsOut','yell',{fast:1,push:.15})],
 c15:[one('F','pym','idle','flat',{push:.1})],
 g2:[I('big',{text:'PLAN A',px:145,sub:'push',a:'#8fd0ff',b:'#7ac0f5',at2:'@push',sfx:sfx([0,'thud'],['@push','pop'])})],
 g3:[S([-.1,1.5,5.4],[0,1.5,5.0],[1.2,1.3,-2.2],43)({jaw:.05,from:3},{more:[you([.75,-1.9],'idle','angry',{k:{yaw:.9,lean:16,hR:[30,-52],hL:[20,-50],gR:'open',gL:'open'}})],sfx:sfx([.2,'step'],[.6,'step'])}),one('F','you','idle','scared',{w:'except',k:{lean:8},sfx:sfx(['@back','crack'])})],
 g4:[I('big',{text:'PLAN B',px:145,sub:'ball',a:'#8ee0b0',b:'#7ad4a0',at2:.4,sfx:sfx([0,'thud'],[.4,'pop'])}),free('close',[[0,[-.9,1.5,5.6],[-.6,2,-1],46],[1.3,[-.9,1.5,5.3],[-.6,2.1,-1],46]],{w:'you',steve:0,more:[you([-1.3,-.4],'cheer','happy',{k:{yaw:.6}})],props:[{type:'ball',pos:[-.9,1.9,-.4],act:[{t:.75,pos:[.1,3.5,-1.6]},{t:1.5,pos:[1.6,3.3,-4]}]}],sfx:sfx([.05,'whoosh'])}),one('C','you','hips','smug',{w:"it's"})],
 g5:[free('close',[[0,[-2.2,1.5,5.4],[.4,1.9,-3],50],[2,[-2.2,1.5,5.0],[.5,1.9,-3],50]],{steve:0,shake:[{t:.3,a:.06},{t:1.1,a:.06}],props:[rex({clip:'02_Walk',speed:1,jaw:.34,fx:(q)=>{const m=q.userData.tree||(q.userData.tree=(()=>{const g=new T3.Group(),k=model('trees',{node:'_5_tree',h:4});k.rotation.z=PI/2;k.position.set(1.7,0,0);g.add(k);q.add(g);return g;})());m.visible=true;const p=q.userData.bone(JAW);m.position.set(p.x,p.y-.12,p.z+.62);},act:[{t:1.8,pos:[1.0,0,-3.6]}]},[2.2,0,-5.6],[0,-.45,0])],sfx:sfx([.3,'thud'],[1.1,'thud'])})],
 g8:[one('C','pym','idle','flat',{ax:.17,k:call,sfx:sfx([0,'ding',.6])}),cam('gold',[[0,[0,2.1,9.6],[0,2.1,0],44],[2,[0,2.1,9.0],[0,2.1,0],44]],{w:'>+.15',props:[rex({jaw:t=>.1+.2*sm(t),from:1},[.9,-.2,-1.4],[0,-.4,0])],over:tags(['FULL VIDEO',.15,112,.05,'#e0201c'],['on the channel',.235,70,.3,'#2f62c9']),sfx:sfx([.05,'thud'],[.3,'pop'])})]
};
// ---------- overlays
const pop=t=>{const u=cl(t/.2);return 1+(1-u)*(1-u)*.0-.25*(1-u)+.12*sin(u*PI);};
const pill=(g,W,H,t,o)=>{const k=W/1080;g.translate(W/2,H*o.y);const z=pop(t)*k;g.scale(z,z);g.font=`800 ${o.px}px Poppins`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(o.text).width+o.px*.9,h=o.px*1.6;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h/2);g.fillStyle='#fff';g.strokeStyle='#2b096a';g.lineWidth=9;g.stroke();g.fill();g.fillStyle=o.c||'#e2452c';g.fillText(o.text,0,o.px*.05);};
const stamp=(g,W,H,t,o)=>{const k=W/1080;g.translate(W/2,H*o.y);g.rotate(-.13);const z=k*(1+.7*(1-sm(t/.16)));g.scale(z,z);g.font=`800 ${o.px}px Poppins`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(o.text).width+o.px*.6,h=o.px*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,26);g.fillStyle='#fff6e6';g.fill();g.strokeStyle='#e0372c';g.lineWidth=16;g.stroke();g.fillStyle='#e0372c';g.fillText(o.text,0,o.px*.05);};
const clock=(g,W,H,t,sh)=>{const l=g.createLinearGradient(0,0,W,H);l.addColorStop(0,'#5560d8');l.addColorStop(1,'#1f1550');g.fillStyle=l;g.fillRect(0,0,W,H);const u=min(1,t/.18),z=W/1080*(.8+.2*u+t*.012);g.translate(W/2+(t>.5&&t<1.3?sin(t*80)*7:0),H*.42);g.scale(z,z);const r=(x,y,w,h,q,c)=>{g.beginPath();g.roundRect(x,y,w,h,q);g.strokeStyle='#2b096a';g.lineWidth=16;g.stroke();g.fillStyle=c;g.fill();};r(-330,-310,170,80,30,'#ee7440');r(160,-310,170,80,30,'#ee7440');r(-450,-270,900,540,80,'#fff1d6');r(-380,-200,760,400,44,'#1b1238');g.font='800 290px Poppins';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff9a2e';g.shadowBlur=50*z;g.fillStyle='#ffc55a';g.fillText(sh.text,0,14);g.shadowBlur=0;};
const shade=(r=2.2)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),l=g.createRadialGradient(64,64,8,64,64,64);l.addColorStop(0,'rgba(30,8,60,.55)');l.addColorStop(1,'rgba(30,8,60,0)');g.fillStyle=l;g.fillRect(0,0,128,128);const m=new T3.Mesh(new T3.PlaneGeometry(r,r*1.5),new T3.MeshBasicMaterial({map:new T3.CanvasTexture(c),transparent:true,depthWrite:false}));m.rotation.x=-PI/2;const o=new T3.Group();m.position.y=.03;o.add(m);return o;};
const ball=()=>{const b=new T3.Mesh(new T3.SphereGeometry(.16,24,18),new T3.MeshLambertMaterial({color:'#e8512a',emissive:'#e8512a',emissiveIntensity:.25}));b.castShadow=true;return b;};
export default vo=>{const shots=build(vo,TR);
  // the tree belongs to one shot only; hide it wherever else the same T. rex appears
  for(const s of shots)for(const p of s.props||[])if(p.args?.[0]==='rex'){if(s.set==='city')s.props=[...s.props,{type:'shade',args:[3.6],pos:[p.pos[0],0,p.pos[2]],act:(p.act||[]).map(k=>({t:k.t,pos:[k.pos[0],0,k.pos[2]]}))}];const m=p.motion;p.motion=(q,t)=>{if(q.userData.tree)q.userData.tree.visible=false;m(q,t);};}
  return{title:'What If Dinosaurs Came Back Tomorrow? (3D test)',dur:vo.dur,lines:vo.lines,shots,inserts:{...inserts2,alarm:clock},overlays:{caption,glim,tag:pill,stamp},cast,sets,props:{...props,glb:MODEL,ball,shade}};};
