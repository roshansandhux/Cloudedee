// "What If Dinosaurs Came Back Tomorrow?" : the Short, 1080x1920. Cameras are aimed for the tall frame.
import {cast,sets,props} from '/project/look.js';
import {caption,glim} from '/project/base.js';
import {inserts2} from '/project/flat.js';
import {build,one as one_,free,F as F_,I,H} from '/project/kit.js';
import {sfx} from '/project/cams.js';
const D={M:3.7,C:2.85,F:2.4},Y={M:.86,C:.98,F:1.08};
const one=(z,id,pose,face,o={})=>one_(z,'close',id,pose,face,{dist:D[z],hgt:Y[z],dx:0,...o});
const F=(bg,items,o={})=>F_(bg,items,{view:[0,60,.72],...o});
const S=(a,b,at,fov)=>(p,act,o={})=>free('close',[[0,a,at,fov],[o.pt||3,b,at,fov]],{steve:[p,act],...o});
const face=S([1.6,3.0,4.6],[1.64,3.0,4.2],[1.86,2.9,-2.7]),all=S([1.0,1.7,6.0],[1.05,1.7,5.5],[1.35,1.95,-2.2],44),car=S([2.1,1.7,7.6],[2.15,1.7,7.1],[2.45,1.85,-2.4],40),low=S([.2,.7,4.0],[.25,.75,3.7],[1.35,2.35,-2.7],52);
const call={hR:[25,-60],gR:'fist',prop:H.ticket};
const you=(at,pose,f,o={})=>['you',pose,f,{at,...o}];
const clock=(g,W,H,t,sh)=>{const l=g.createLinearGradient(0,0,W,H);l.addColorStop(0,'#5560d8');l.addColorStop(1,'#1f1550');g.fillStyle=l;g.fillRect(0,0,W,H);const u=Math.min(1,t/.18),z=W/1080*(.8+.2*u+t*.012);g.translate(W/2+(t>.5&&t<1.3?Math.sin(t*80)*7:0),H*.42);g.scale(z,z);const r=(x,y,w,h,q,c)=>{g.beginPath();g.roundRect(x,y,w,h,q);g.strokeStyle='#2b096a';g.lineWidth=16;g.stroke();g.fillStyle=c;g.fill();};r(-330,-310,170,80,30,'#ee7440');r(160,-310,170,80,30,'#ee7440');r(-450,-270,900,540,80,'#fff1d6');r(-380,-200,760,400,44,'#1b1238');g.font='800 290px Poppins';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff9a2e';g.shadowBlur=50*z;g.fillStyle='#ffc55a';g.fillText(sh.text,0,14);g.shadowBlur=0;};
const T={
 a1:[I('alarm',{text:'7:00',sfx:sfx([0,'tick'],[.5,'ding',.6])}),F('town',[['titan',260,360,.8,{flip:1,p:{walk:1,hx:330,hy:-520},mv:[[2,140,360]]}],['&c9',-290,390,3,{p:{pose:'panic',face:'scared',yaw:.4}}]],{w:'dinosaurs',quake:[.2,.9],sfx:sfx([0,'whoosh'],[.2,'thud'],[.9,'thud'])})],
 a2:[F('rays',[['ptero',0,180,2.6,{nosh:1,p:{flap:1,eye:'wide'}}]],{a:'#8fd0ff',b:'#7ac0f5',tags:[['NO WARNING',0,-390,92,.05]],sfx:sfx([.05,'pop'])}),F('town',[['&c1',-270,390,3.3,{p:{pose:'panic',face:'scared'}}],['&c4',0,400,3.4,{p:{pose:'facepalm',face:'worried'}}],['&c6',270,390,3.3,{p:{pose:'shrug',face:'scared'}}]],{w:'no#2',tags:[['NO EXPLANATION',0,-390,72,.05]],sfx:sfx([.05,'pop'])}),F('rays',[['raptor',60,300,3.4,{p:{hat:1,eye:'arc'}}]],{w:'no#3',a:'#ff9a5c',b:'#ff8648',tags:[['NO REFUNDS',0,-390,100,.05]],sfx:sfx([.05,'pop'])})],
 a3:[all({eye:'lid'},0,{more:[you([.35,-1.0],'idle','scared',{k:{yaw:.5}})],sfx:sfx([0,'thud',1.2])})],
 a4:[one('F','you','idle','scared',{k:{yaw:.3}})],
 a5:[face({eye:'lid',look:[.4,.5]},0,{sfx:sfx([0,'thud'])})],
 a5b:[car({eye:'arc'},0,{sfx:sfx([.3,'crunch',.7])})],
 b1:[one('F','you','idle','smug',{then:[['@i',{face:'closed'}]]})],
 b2:[F('rays',[['rexFace',0,220,1.15,{p:{eye:'wide'},act:[[.4,{look:[-.7,0]}]]}]],{a:'#ffcf6a',b:'#ffc04a',stamps:[['WRONG',0,-330,145,.15]],sfx:sfx([.15,'thud'])})],
 b5:[one('C','you','idle','flat')],
 b7:[F('park',[['rex',-150,360,.85,{p:{walk:1,pace:7,eye:'arc'},mv:[[4,-60,360]]}],['&you',300,390,3,{p:{pose:'walk',face:'scared',yaw:.7}}]],{tags:[['BAD NEWS',0,-390,100,.1]],quake:[.4,1.2,2],sfx:sfx([.1,'pop'],[.4,'thud',.7],[1.2,'thud',.7],[2,'thud',.7])})],
 b9:[face({eye:'lid'},[[.2,{jaw:1,eye:'closed'}]],{sfx:sfx([.2,'whoosh'])}),one('F','you','panic','closed',{w:'you'}),low({jaw:1,eye:'angry'},0,{w:'here',more:[you([.15,-.6],'shrug','closed')]}),face({jaw:1,eye:'closed'},0,{w:'the'}),free('close',[[0,[1.5,2.7,5.4],[1.75,2.6,-2.7]],[3,[1.5,2.7,4.9],[1.75,2.6,-2.7]]],{w:'>+.15',steve:[{eye:'closed'},[[.1,{puff:1}],[.7,{puff:.2}],[.95,{puff:1.2}],[1.9,{puff:.2}],[2.1,{puff:.8}],[2.4,{puff:0}]]]})],
 b10:[one('C','you','idle','scared',{sfx:sfx([0,'pop',.6])})],
 c8:[one('C','pym','pointR','angry',{dist:3.3,ax:.2,sfx:sfx([0,'whoosh',.6])}),all({eye:'wide',look:[.6,.6]},0,{w:'is',more:[['pym','pointR','flat',{at:[.42,-1.0],k:{yaw:.5}}]]})],
 c10:[one('C','you','armsOut','scared')],
 c11:[one('F','pym','idle','flat',{k:{hL:[-8,-48],gL:'fist',hR:[8,-46],gR:'fist',prop:H.pad}})],
 c12:[one('F','you','idle','sweet',{k:{yaw:.3}})],
 c13:[one('C','pym','idle','smug',{ax:.17,k:call,sfx:sfx([0,'ding',.6])}),F('rays',[['ticket',0,330,1.6,{p:{a:'$60',b:''}}]],{w:"that's",a:'#ff8f7a',b:'#ff7f6a',sfx:sfx([0,'thud'])})],
 c14:[one('F','you','armsOut','yell',{fast:1,push:.15})],
 c15:[one('F','pym','idle','flat',{push:.1})],
 g2:[I('big',{text:'PLAN A',px:145,sub:'push',a:'#8fd0ff',b:'#7ac0f5',at2:'@push',sfx:sfx([0,'thud'],['@push','pop'])})],
 g3:[free('close',[[0,[.9,1.7,5.4],[1.15,1.75,-2]],[3,[.95,1.7,5.0],[1.15,1.75,-2]]],{steve:{eye:'closed'},more:[you([.45,-1.7],'idle','angry',{k:{yaw:.9,lean:16,hR:[30,-52],hL:[20,-50],gR:'open',gL:'open'}})],sfx:sfx([.2,'step'],[.6,'step'])}),one('F','you','idle','scared',{w:'except',k:{lean:8},sfx:sfx(['@back','crack'])})],
 g4:[I('big',{text:'PLAN B',px:145,sub:'ball',a:'#8ee0b0',b:'#7ad4a0',at2:.4,sfx:sfx([0,'thud'],[.4,'pop'])}),F('lawn',[['&you',-200,380,4.4,{p:{pose:'cheer',face:'happy',yaw:.6}}],['ball',-100,-110,1.1,{spin:4,mv:[[.8,220,-420],[1.5,620,-200]]}]],{w:'you',view:[0,40,.72],sfx:sfx([.05,'whoosh'])}),one('C','you','hips','smug',{w:"it's"})],
 g5:[F('lawn',[['rex',-150,380,.95,{p:{walk:1,jaw:.35,eye:'arc'},mv:[[2.4,-90,380]]}],['tree',140,10,.85,{r:1.45,mv:[[2.4,200,10]]}]],{quake:[.3,1.1],sfx:sfx([.3,'thud'],[1.1,'thud'])})],
 g8:[one('C','pym','idle','flat',{ax:.17,k:call,sfx:sfx([0,'ding',.6])}),F('rays',[['rex',10,330,.9,{p:{sit:1,eye:'arc',smile:1}}]],{w:'>+.15',a:'#ffcf6a',b:'#ffc04a',tags:[['FULL VIDEO',0,-400,112,.05,'#e0201c'],['on the channel',0,-250,70,.3,'#2f62c9']],sfx:sfx([.05,'thud'],[.3,'pop'])})]
};
export default vo=>({title:'What If Dinosaurs Came Back Tomorrow? (Short)',dur:vo.dur,lines:vo.lines,shots:build(vo,T),inserts:{...inserts2,alarm:clock},overlays:{caption,glim},cast,sets,props});
