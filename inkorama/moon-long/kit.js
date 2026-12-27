// Short-hand for writing shots. A string '@word' anywhere in a shot becomes the time that word is spoken; '@>' is the end of the line.
import {INK} from '/studio/util.js';
import {helmet} from '/project/look.js';
export const LOC={
  bed:{set:'bedroom',mood:'night',C:[0,-.7],L:[-.6,-.7],R:[.65,-.75],light:{amb:1.5}},
  kit:{set:'kitchen',mood:'day',C:[.05,-.42],L:[-.55,-.42],R:[.55,-.42]},
  street:{set:'street',mood:'outdoor',C:[0,-.5],L:[-.55,-.4],R:[.55,-.5]},
  dusk:{set:'street',mood:'dusk',C:[0,-.5],L:[-.55,-.4],R:[.55,-.5]},
  night:{set:'street',mood:'night',C:[-.9,-.5],L:[-1.2,-.4],R:[-.1,-.5]},
  hall:{set:'hall',mood:'day',C:[0,-.6],L:[-.5,-.6],R:[.5,-.6]},
  office:{set:'office',mood:'day',C:[0,-.65],L:[-.3,-.65],R:[.3,-.65]},
  moon:{set:'moon',helm:1,C:[-.25,-.7],L:[-.75,-.6],R:[.35,-.5],light:{amb:1.7,pow:4,sun:'#fff3dc',sky:'#c9c4ff',gnd:'#6b5f96'}},
  moon0:{set:'moon0',helm:1,C:[-.25,-.7],L:[-.75,-.6],R:[.35,-.5],light:{amb:1.7,pow:4,sun:'#fff3dc',sky:'#c9c4ff',gnd:'#6b5f96'}},
  hot:{set:'moon',helm:1,C:[-.25,-.7],L:[-.75,-.6],R:[.35,-.5],light:{amb:1.9,pow:5,sun:'#ffc06a',sky:'#ffd0a0',gnd:'#b0603a',wash:'rgba(255,110,20,.14)'}},
  cold:{set:'moon',helm:1,C:[-.25,-.7],L:[-.75,-.6],R:[.35,-.5],light:{amb:1.3,pow:1.6,sun:'#9ab8ff',sky:'#7f9cff',gnd:'#28307a',wash:'rgba(40,90,220,.2)'}},
  cabin:{set:'cabin',mood:'day',C:[-.15,-.5],L:[-.6,-.5],R:[.6,-.5]},
  cabinMoon:{set:'cabinMoon',mood:'day',C:[0,-.6],L:[-.62,-.6],R:[.62,-.6]},
  dome:{set:'dome',mood:'day',C:[.2,-.5],L:[-.7,-.5],R:[.8,-.5]},
  shop:{set:'shop',mood:'day',C:[0,-.45],L:[-.75,.75],R:[.75,.8]},
  beach:{set:'beach',mood:'outdoor',C:[0,-.8],L:[-.8,-.8],R:[.8,-.9]},
  court:{set:'court',mood:'day',C:[0,-.2],L:[-1.75,-.35],R:[1.75,-.35],J:[0,-2.25]},
  gallery:{set:'gallery',mood:'day',C:[0,.6],L:[-.6,.6],R:[.6,.6]},
  roof:{set:'roof',mood:'night',light:{amb:1.75,pow:2.4,sun:'#d9d0ff'},C:[0,-.7],L:[-.62,-.62],R:[.62,-.62]}
};
const both=q=>[(q.hL[0]+q.hR[0])/2,(q.hL[1]+q.hR[1])/2];
const card=(g,x,y,w,h,f,r=1.5)=>{g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);g.fillStyle=f;g.strokeStyle=INK;g.lineWidth=1.6;g.stroke();g.fill();};
const txt=(g,s,x,y,px,c)=>{g.fillStyle=c;g.font=`800 ${px}px Poppins`;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(s,x,y);};
export const H={
  phone:(g,q)=>{const[x,y]=both(q);card(g,x,y+4,12,18,'#2f2a55',2.4);g.beginPath();g.arc(x,y+3,2.6,0,7);g.fillStyle='#fff3c4';g.fill();},
  call:(g,q)=>{const[x,y]=q.hR;g.save();g.translate(x-1,y-5);g.rotate(.15);card(g,0,0,9,20,'#2f2a55',2.4);g.restore();},
  rent:(g,q)=>{const[x,y]=q.hR;card(g,x+1,y-9,15,19,'#fff6df',1);txt(g,'RENT',x+1,y-12,4.6,'#c8321e');g.fillStyle=INK;g.fillRect(x-4,y-8,10,1);g.fillRect(x-4,y-5,10,1);},
  poem:(g,q)=>{const[x,y]=q.hL;card(g,x,y-7,15,19,'#fff6df',1);g.fillStyle=INK;for(let i=0;i<5;i++)g.fillRect(x-5,y-13+i*3,i%2?7:10,.9);},
  bag:(g,q)=>{const[x,y]=q.hL;card(g,x,y+11,23,15,'#8a4a22',2);g.fillStyle='#f2c14e';g.fillRect(x-2,y+6,4,3);},
  deed:(g,q)=>{const[x,y]=both(q);card(g,x,y-4,27,18,'#fff6df',1);txt(g,'MOON DEED',x,y-5,3.8,'#c8321e');g.fillStyle=INK;g.fillRect(x-8,y-2,16,1);},
  paperR:(g,q)=>{const[x,y]=q.hR;card(g,x,y-8,21,16,'#fff6df',1);txt(g,'DEED',x,y-7,5,'#c8321e');g.fillStyle=INK;g.fillRect(x-7,y-4,14,1);},
  treatyR:(g,q)=>{const[x,y]=q.hR;card(g,x,y-10,19,22,'#fff6df',1);txt(g,'1967',x,y-12,6,'#c8321e');g.fillStyle=INK;for(let i=0;i<3;i++)g.fillRect(x-6,y-8+i*3,12,1);},
  bucketR:(g,q)=>{const[x,y]=q.hR;g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.arc(x,y+9,8,Math.PI,0);g.stroke();g.beginPath();g.moveTo(x-9,y+8);g.lineTo(x+9,y+8);g.lineTo(x+6.5,y+23);g.lineTo(x-6.5,y+23);g.closePath();g.lineWidth=2.6;g.stroke();g.fillStyle='#e8512a';g.fill();},
  jarR:(g,q)=>{const[x,y]=q.hR;card(g,x,y-8,13,17,'#e2f3ff',3);card(g,x,y-17.5,14.5,4.5,'#f0b334',1.2);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(x-4,y-13,1.8,9);},
  cash:(g,q)=>{const[x,y]=q.hR;for(let i=2;i>=0;i--)card(g,x+i*2,y-7-i*2,20,10,'#8fd18a',1);txt(g,'$',x,y-4.6,7,'#1f6b3a');},
  tissue:(g,q)=>{const[x,y]=q.hR;g.beginPath();g.moveTo(x-9,y-3);g.quadraticCurveTo(x-6,y-14,x,y-9);g.quadraticCurveTo(x+7,y-15,x+9,y-2);g.quadraticCurveTo(x,y+4,x-9,y-3);g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=1.6;g.stroke();g.fill();},
  gavel:(g,q)=>{const[x,y]=q.hR;g.save();g.translate(x,y);g.rotate(.45);card(g,0,-9,3.6,22,'#c98742',1.5);card(g,0,-21,17,9,'#a5562a',2);g.restore();},
  club:(g,q)=>{const[x,y]=both(q),s=x<0?-1:1;g.lineCap='round';for(const[w,c]of[[4.4,INK],[2,'#cfd6ea']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x+s*24,y+(s<0?-26:-20));g.stroke();}card(g,x+s*25,y+(s<0?-28:-22),9,5,'#cfd6ea',1);},
  bookmark:(g,q)=>{const[x,y]=q.hR;g.beginPath();g.moveTo(x-5,y-22);g.lineTo(x+5,y-22);g.lineTo(x+5,y+4);g.lineTo(x,y-1);g.lineTo(x-5,y+4);g.closePath();g.fillStyle='#fff6df';g.strokeStyle=INK;g.lineWidth=1.7;g.stroke();g.fill();g.save();g.translate(x,y-10);g.rotate(-1.57);txt(g,'MOON',0,1.6,5,'#c8321e');g.restore();},
  sign:(g,q)=>{const[x,y]=q.hR;card(g,x,y-4,3,26,'#c98742',1);card(g,x,y-24,34,16,'#f5e4a8',1.5);txt(g,'PAY UP',x,y-21.5,7.4,'#c8321e');}
};
const DIST={W:3.5,M:2.5,C:1.75,F:1.28},HT={W:.95,M:1.08,C:1.17,F:1.24},FOV=37;
const slot=(l,s)=>Array.isArray(s)?s:LOC[l][s||'C'];
const wrap=(l,k)=>{if(!LOC[l].helm||k.noHelm)return k;const p=k.prop;return{...k,prop:p?(g,q)=>{helmet(g);p(g,q);}:helmet};};
const actor=(l,id,pose,face,o={})=>{const{at,k={},then=[],y,dark,move,size}=o,A={id,pos:slot(l,at),act:[wrap(l,{t:0,pose,face,...k}),...then.map(([t,q])=>({t,...(q.prop!==undefined?wrap(l,q):q)}))]};if(y)A.y=y;if(dark)A.dark=dark;if(move)A.move=move;return A;};
const base=l=>{const{set,mood,light}=LOC[l];return{set,...(mood?{mood}:{}),...(light?{light}:{})};};
const tidy=o=>{const{at,k,then,y,dark,move,dx,ax,up,push,fast,roll,hgt,dist,more,size,pt,light,...r}=o;return r;};
// one actor in frame
export const one=(z,l,id,pose,face,o={})=>{const[x,zz]=slot(l,o.at),d=o.dist||DIST[z],y=(o.y||0)+(o.hgt??HT[z]),ax=o.ax||0,p=q=>({pos:[x+ax+(o.dx??.12)*q,y+(o.up??.08),zz+d*q],at:[x+ax,y,zz],fov:FOV,roll:o.roll||0}),push=o.push??.05;
  return{...base(l),dof:{W:0,M:2,C:5,F:7}[z],cam:o.fast?[{t:0,...p(1)},{t:.26,...p(1-(o.push||.2)),ease:'out'}]:[{t:0,...p(1)},{t:o.pt||3,...p(1-push)}],actors:[actor(l,id,pose,face,o),...(o.more||[]).map(m=>actor(l,...m))],...(o.light?{light:{...LOC[l].light,...o.light}}:{}),...tidy(o)};};
// two actors: left and right
export const two=(l,a,b,o={})=>{const A=slot(l,a[3]?.at||'L'),B=slot(l,b[3]?.at||'R'),x=(A[0]+B[0])/2,zz=(A[1]+B[1])/2,d=o.dist||2.75,y=(o.hgt??1.02),p=q=>({pos:[x+(o.dx??.1),y+(o.up??.14),zz+d*q],at:[x+(o.ax||0),y,zz],fov:FOV});
  const A2=[a[0],a[1],a[2],{at:'L',...a[3],k:{yaw:.45,...a[3]?.k}}],B2=[b[0],b[1],b[2],{at:'R',...b[3],k:{yaw:-.45,...b[3]?.k}}];
  return{...base(l),dof:1.5,cam:[{t:0,...p(1)},{t:3,...p(1-(o.push??.05))}],actors:[actor(l,...A2),actor(l,...B2),...(o.more||[]).map(m=>actor(l,...m))],...tidy(o)};};
export const free=(l,cam,o={})=>({...base(l),cam:cam.map(([t,pos,at,fov])=>({t,pos,at,fov:fov||FOV})),actors:(o.more||[]).map(m=>actor(l,...m)),...tidy(o)});
export const I=(insert,o={})=>({insert,...o});
// turn the table {lineId:[shots]} into timed shots
export function build(vo,tab){const out=[],bad=[],norm=s=>s.toLowerCase().replace(/^[^a-z0-9$]+/,'');
  for(const l of vo.lines){const T=(w)=>{let add=0;const m=/^(.*?)([+-]\.?\d[\d.]*)$/.exec(w);if(m){w=m[1];add=+m[2];}if(w==='>')return l.end+add;if(w==='<')return l.start+add;let[q,n]=w.split('#');const Q=q.toLowerCase(),ex=l.words.filter(e=>norm(e[0]).replace(/[^a-z0-9$']+$/,'')===Q),h=ex.length?ex:l.words.filter(e=>norm(e[0]).startsWith(Q));if(!h[(n||1)-1]){bad.push(`line ${l.id}: no word "${w}"`);return l.start;}return h[(n||1)-1][1]+add;};
    const S=tab[l.id];if(!S)throw new Error('no shots for '+l.id);
    S.forEach((s,i)=>{const{w,...r}=s,start=w!==undefined?T(w)-(w[0]==='>'?0:.05):Math.max(0,l.start-.06);const fix=v=>typeof v==='string'&&v[0]==='@'?Math.max(0,+(T(v.slice(1))-start).toFixed(3)):Array.isArray(v)?v.map(fix):v&&typeof v==='object'&&!v.isObject3D?Object.fromEntries(Object.entries(v).map(([a,b])=>[a,fix(b)])):v;
      out.push({id:l.id+(i?'.'+i:''),start:+start.toFixed(3),...fix(r)});});}
  out[0].start=0;out.forEach((s,i)=>{s.over=[...(s.over||[]),{type:'caption',t:0}];s.sfx=s.sfx||[];const e=i+1<out.length?out[i+1].start:vo.dur;if(e-s.start<.25)bad.push(`short shot ${s.id} ${(e-s.start).toFixed(2)}`);});
  if(bad.length)throw new Error(bad.join('\n'));
  return out;}
