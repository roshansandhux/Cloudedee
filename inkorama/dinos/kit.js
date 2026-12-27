// Short-hand for writing shots. A string '@word' anywhere in a shot becomes the time that word is spoken; '@>' is the end of the line.
import {INK} from '/studio/util.js';
import {OBJ} from '/project/flat.js';
import {boxOf} from '/project/look.js';
const NL={amb:1.9,pow:2.2,sun:'#cdd0ff',lamp:0},DL={amb:2,pow:3.6};
const C={C:[-.9,-.4],L:[-1.75,-.45],R:[-.35,-.45],N:[-.1,-.9]};
export const LOC={
  close:{set:'close',mood:'outdoor',steve:1,...C},dusk:{set:'closeDusk',mood:'dusk',steve:1,tint:'#ffe3e0',light:DL,...C},night:{set:'closeNight',mood:'night',steve:1,tint:'#cfc8f7',light:NL,...C},
  gloria:{set:'gloria',mood:'day',C:[-.2,-.5],L:[-1.05,-.5],R:[.95,-.6]},
  museum:{set:'museum',mood:'day',C:[0,-.6],L:[-.7,-.6],R:[.7,-.6]}
};
// Steve sits in the space, on the car, facing left. s = metres per drawing unit
export const card=(k,pos,anim={},o={})=>({type:'card',args:[k,o.n||0],pos,anim:{s:.01,...anim},motion:PAINT,...o});
const PAINT=function(o,t){o.userData.paint(this.anim,t);};
export const steve=(p={},act)=>[card('rex',[3.55,.34,-2.7],{s:.0082,flip:1,p:{sit:1,eye:'lid',...p},act}),card('car',[3.45,0,-2.35],{s:.0088,p:{flat:.55,bent:1}})];
const both=q=>[(q.hL[0]+q.hR[0])/2,(q.hL[1]+q.hR[1])/2];
const card2=(g,x,y,w,h,f,r=1.5)=>{g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);g.fillStyle=f;g.strokeStyle=INK;g.lineWidth=1.6;g.stroke();g.fill();};
const txt=(g,s,x,y,px,c)=>{g.fillStyle=c;g.font=`800 ${px}px Poppins`;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(s,x,y);};
export const H={
  phone:(g,q)=>{const[x,y]=both(q);card2(g,x,y+4,12,18,'#2f2a55',2.4);g.beginPath();g.arc(x,y+3,2.6,0,7);g.fillStyle='#fff3c4';g.fill();},
  call:(g,q)=>{const[x,y]=q.hR;g.save();g.translate(x-1,y-5);g.rotate(.15);card2(g,0,0,9,20,'#2f2a55',2.4);g.restore();},
  sand:(g,q)=>{const[x,y]=q.hR;g.save();g.translate(x,y-1);g.scale(.085,.085);OBJ.sandwich(g);g.restore();},
  hat:(g,q)=>{const[x,y]=q.hR;g.save();g.translate(x,y+1);g.scale(.09,.09);OBJ.hat(g);g.restore();},
  ticket:(g,q)=>{const[x,y]=q.hR;card2(g,x,y-9,15,20,'#fff6df',1);txt(g,'$60',x,y-8,7,'#e0372c');},
  pad:(g,q)=>{const[x,y]=q.hL;card2(g,x,y-4,14,18,'#fff6df',1);g.fillStyle=INK;for(let i=0;i<4;i++)g.fillRect(x-4,y-9+i*3,8,1);const[a,b]=q.hR;card2(g,a,b-4,2.4,12,'#e8512a',1);},
  ball:(g,q)=>{const[x,y]=q.hR;g.save();g.translate(x,y+2);g.scale(.13,.13);OBJ.ball(g);g.restore();},
  bowl:(g,q)=>{const[x,y]=both(q);g.save();g.translate(x,y+8);g.scale(.12,.12);OBJ.bowl(g,{},0);g.restore();},
  blanket:(g,q)=>{const[x,y]=both(q);card2(g,x,y,26,15,'#e8512a',2);g.fillStyle='#ffd23f';g.fillRect(x-12,y-2,24,2);g.fillRect(x-1,y-7,2,14);},
  brush:(g,q)=>{const[x,y]=q.hR;card2(g,x,y-6,3,18,'#c98742',1);card2(g,x,y-17,7,8,'#fff1d6',1);},
  rope:(g,q)=>{const[x,y]=q.hR;g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8,y+30,x+20,y+34);g.stroke();g.strokeStyle='#e0a45c';g.lineWidth=2;g.stroke();}
};
const DIST={W:3.5,M:2.5,C:1.75,F:1.28},HT={W:.95,M:1.08,C:1.17,F:1.24},FOV=37;
const slot=(l,s)=>Array.isArray(s)?s:LOC[l][s||'C'];
const wrap=(l,k)=>{if(!LOC[l].helm||k.noHelm)return k;const p=k.prop;return{...k,prop:p};};
const actor=(l,id,pose,face,o={})=>{const{at,k={},then=[],y,dark,move,size}=o,A={id,pos:slot(l,at),act:[wrap(l,{t:0,pose,face,...k}),...then.map(([t,q])=>({t,...(q.prop!==undefined?wrap(l,q):q)}))]};if(y)A.y=y;if(dark)A.dark=dark;if(move)A.move=move;return A;};
const base=(l,o={})=>{const{set,mood,light}=LOC[l],sv=LOC[l].steve&&o.steve!==0?steve(...(Array.isArray(o.steve)?o.steve:[o.steve])):[];const pr=[...sv,...(o.props||[])];return{set,...(pr.length?{props:pr}:{}),...(mood?{mood}:{}),...(light?{light}:{})};};
const tidy=o=>{const{at,k,then,y,dark,move,dx,ax,up,push,fast,roll,hgt,dist,more,size,pt,light,steve:_s,props:_p,...r}=o;return r;};
// one actor in frame
export const one=(z,l,id,pose,face,o={})=>{const[x,zz]=slot(l,o.at),d=o.dist||DIST[z],y=(o.y||0)+(o.hgt??HT[z]),ax=o.ax||0,p=q=>({pos:[x+ax+(o.dx??.12)*q,y+(o.up??.08),zz+d*q],at:[x+ax,y,zz],fov:FOV,roll:o.roll||0}),push=o.push??.05;
  return{...base(l,o),dof:{W:0,M:2,C:5,F:7}[z],cam:o.fast?[{t:0,...p(1)},{t:.26,...p(1-(o.push||.2)),ease:'out'}]:[{t:0,...p(1)},{t:o.pt||3,...p(1-push)}],actors:[actor(l,id,pose,face,o),...(o.more||[]).map(m=>actor(l,...m))],...(o.light?{light:{...LOC[l].light,...o.light}}:{}),...tidy(o)};};
// two actors: left and right
export const two=(l,a,b,o={})=>{const A=slot(l,a[3]?.at||'L'),B=slot(l,b[3]?.at||'R'),x=(A[0]+B[0])/2,zz=(A[1]+B[1])/2,d=o.dist||2.75,y=(o.hgt??1.02),p=q=>({pos:[x+(o.dx??.1),y+(o.up??.14),zz+d*q],at:[x+(o.ax||0),y,zz],fov:FOV});
  const A2=[a[0],a[1],a[2],{at:'L',...a[3],k:{yaw:.45,...a[3]?.k}}],B2=[b[0],b[1],b[2],{at:'R',...b[3],k:{yaw:-.45,...b[3]?.k}}];
  return{...base(l,o),dof:1.5,cam:[{t:0,...p(1)},{t:3,...p(1-(o.push??.05))}],actors:[actor(l,...A2),actor(l,...B2),...(o.more||[]).map(m=>actor(l,...m))],...tidy(o)};};
export const free=(l,cam,o={})=>({...base(l,o),cam:cam.map(([t,pos,at,fov])=>({t,pos,at,fov:fov||FOV})),actors:(o.more||[]).map(m=>actor(l,...m)),...tidy(o)});
export const F=(bg,items,o={})=>({insert:'st',bg,items,...o});
export const I=(insert,o={})=>({insert,...o});
// turn the table {lineId:[shots]} into timed shots
export function build(vo,tab){const out=[],bad=[],norm=s=>s.toLowerCase().replace(/^[^a-z0-9$]+/,'');
  for(const l of vo.lines){const T=(w)=>{let add=0;const m=/^(.*?)([+-]\.?\d[\d.]*)$/.exec(w);if(m){w=m[1];add=+m[2];}if(w==='>')return l.end+add;if(w==='<')return l.start+add;let[q,n]=w.split('#');const Q=q.toLowerCase(),ex=l.words.filter(e=>norm(e[0]).replace(/[^a-z0-9$']+$/,'')===Q),h=ex.length?ex:l.words.filter(e=>norm(e[0]).startsWith(Q));if(!h[(n||1)-1]){bad.push(`line ${l.id}: no word "${w}"`);return l.start;}return h[(n||1)-1][1]+add;};
    const S=tab[l.id];if(!S){if(!globalThis.DEV)throw new Error('no shots for '+l.id);out.push({id:l.id,start:l.start-.06,insert:'digital',text:'--'});continue;}
    S.forEach((s,i)=>{const{w,...r}=s,start=w!==undefined?T(w)-(w[0]==='>'?0:.05):Math.max(0,l.start-.06);const fix=v=>typeof v==='string'&&v[0]==='@'?Math.max(0,+(T(v.slice(1))-start).toFixed(3)):Array.isArray(v)?v.map(fix):v&&typeof v==='object'&&!v.isObject3D?Object.fromEntries(Object.entries(v).map(([a,b])=>[a,fix(b)])):v;
      out.push({id:l.id+(i?'.'+i:''),start:+start.toFixed(3),...fix(r)});});}
  const fit=s=>{for(const p of s.props||[]){if(p.type!=='card')continue;const B=boxOf(p.args[0]),a=p.anim={...p.anim},k=a.s,f=a.flip?-1:1;a.tint=a.tint||Object.values(LOC).find(q=>q.set===s.set)?.tint;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,d0=1e9,ok=!p.act;
    for(const c of[].concat(s.cam)){const n=v=>{const l=Math.hypot(...v)||1;return v.map(q=>q/l);},F=n(c.at.map((q,i)=>q-c.pos[i])),R=n([-F[2],0,F[0]]),U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]],h=Math.tan((c.fov||38)*Math.PI/360)*1.14,dz=p.pos[2]-c.pos[2];d0=Math.min(d0,Math.max(.6,-dz));
      for(const i of[-1,1])for(const j of[-1,1]){const v=F.map((q,m)=>q+R[m]*i*h*1.78+U[m]*j*h),q=dz/v[2];if(!(q>0)){ok=false;continue;}const X=(c.pos[0]+v[0]*q-p.pos[0])/k*f,Y=-(c.pos[1]+v[1]*q-p.pos[1])/k;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y);}}
    let V=ok?[Math.max(B[0],x0),Math.max(B[1],y0),Math.min(B[2],x1),Math.min(B[3],y1)]:B;if(V[2]-V[0]<4||V[3]-V[1]<4)V=[B[0],B[1],B[0]+4,B[1]+4];V=V.map(q=>Math.round(q));a.view=V;a.res=+Math.min(1614/d0*k*1.1,2600/(V[2]-V[0]),1900/(V[3]-V[1])).toFixed(3);}};
  out[0].start=0;out.forEach((s,i)=>{s.over=[...(s.over||[]),{type:'caption',t:0}];s.sfx=s.sfx||[];if(s.cam)fit(s);const e=i+1<out.length?out[i+1].start:vo.dur;if(e-s.start<.25)bad.push(`short shot ${s.id} ${(e-s.start).toFixed(2)}`);});
  if(bad.length)throw new Error(bad.join('\n'));
  return out;}
