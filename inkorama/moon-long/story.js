// "What If You Bought the Moon?" : 10-minute version, 1920x1080.
import {cast as people,sets} from '/project/look.js';
import {sets2,props2} from '/project/sets2.js';
import {inserts,caption} from '/project/art.js';
import {more,overs} from '/project/art2.js';
import {build} from '/project/kit.js';
import * as K from '/studio/util.js';
import {S,P,ball,box,cyl,plane,mat,at,grp,blob} from '/studio/sets.js';
import s1 from '/project/s1.js';
import s2 from '/project/s2.js';
import s3 from '/project/s3.js';
const hair=['short','bob','long','ponytail','buns','cap','beanie','curls','cowlick','bald','bun','granny'],hc=['#46273a','#2c2040','#8a4a22','#c98742','#c4622d','#5b3218','#d9d2e8','#1f1a3a'],top=['tee','hoodie','shirt','dress','jacket','cardigan','dungarees','plaid'],tc=['#e8512a','#2f77c4','#f0b334','#7a3fa8','#2f9a68','#d6477a','#3aa6c9','#e0762a'];
const crowd={};for(let i=1;i<=12;i++)crowd['c'+i]={hair:hair[i-1],hairCol:hc[(i*3)%8],hat:tc[(i*5)%8],top:top[(i*5)%8],topCol:tc[(i*3)%8],pants:['#3a3d5e','#5a4a80','#2f3558'][i%3],seed:20+i*3,...(i%4===1?{glasses:'#2b096a'}:{}),...(i===6||i===10?{moustache:'#46273a'}:{})};
export default function(vo){return{title:'What If You Bought the Moon?',dur:vo.dur,lines:vo.lines,shots:build(vo,{...s1,...s2,...s3}),inserts:{...inserts,...more},overlays:{caption,...overs},
 cast:{...people,...crowd,
  max:{hair:'cowlick',hairCol:'#f0b334',top:'jacket',topCol:'#6a2a8a',trim:'#ffd23f',pants:'#3a1a5a',shoes:'#ffd23f',scale:1.06,seed:41},
  judge:{hair:'bun',hairCol:'#d9d2e8',top:'cardigan',topCol:'#2c2040',trim:'#ffffff',pants:'#2c2040',glasses:'#c8321e',lashes:true,scale:1,seed:43},
  astro:{hair:'short',hairCol:'#8a4a22',top:'jacket',topCol:'#eef0fa',trim:'#e8512a',pants:'#dfe3f2',shoes:'#8d95ad',seed:45},
  gamer:{hair:'long',hairCol:'#46273a',top:'hoodie',topCol:'#2f9a68',trim:'#ffd23f',pants:'#3a3d5e',glasses:'#2b096a',seed:47},
  surfer:{hair:'long',hairCol:'#f0c25a',top:'tee',topCol:'#3aa6c9',pants:'#e8512a',shoes:'#ffe0c4',seed:49},
  sailor:{hair:'cap',hat:'#ffffff',hairCol:'#d9d2e8',top:'jacket',topCol:'#22306b',trim:'#ffd23f',beard:'#d9d2e8',pants:'#eef0fa',seed:51},
  poet:{hair:'beanie',hat:'#7a3fa8',hairCol:'#2c2040',top:'hoodie',topCol:'#3a2d6b',trim:'#ffd36b',pants:'#2f2a55',moustache:'#2c2040',seed:19}},
 sets:{...sets,...sets2,
  hall:()=>{const W=()=>mat(S.wall(5,3.4,{top:'#f3c9a5',low:'#2f8f83',ink:'#e0764a',rail:1.1})),g=grp(plane(7,3.4,mat(S.wall(7,3.4,{top:'#f3c9a5',low:'#2f8f83',ink:'#e0764a',rail:1.1})),[0,1.7,-2]),plane(7,5,mat(S.planks(7,5,'#8a4f2c')),[0,0,.4],{rot:[-Math.PI/2,0,0]}),box(7,.09,.05,'#fff1d6',[0,1.1,-1.97],{cast:false}),box(7,.14,.05,'#4a2a5a',[0,.07,-1.97],{cast:false}));for(const s of[-1,1])g.add(plane(5,3.4,W(),[s*2.7,1.7,.4],{rot:[0,-s*Math.PI/2,0]}));
   g.add(at(P.plant(1),1.75,0,-1.5),at(P.frame('boat',.5,.4),-1.25,1.75,-1.96),at(P.frame('planet',.5,.4,'#f0b334'),1.2,1.8,-1.96),at(P.lamp(),-2.05,0,-1.5));return{root:g,sun:{dir:[.6,.6,.8],holes:[[-.7,1.75,-2,.9,1.3],[.8,0,.2,1,1.3]]}};}},
 props:{...props2,
  parking:()=>grp(cyl(.03,.03,1.5,'#8d95ad',[0,.75,0]),box(.62,.74,.05,'#fff6e2',[0,1.5,.02]),plane(.58,.34,mat(S.text('P',.58,.34,'#2f62c9','#fff','800 92px Poppins')),[0,1.66,.05]),plane(.58,.3,mat(S.text('EVERYWHERE',.58,.3,'#fff6e2','#2b096a','800 26px Poppins')),[0,1.32,.05]),blob(.5,.4,0,0,.5)),
  stack:()=>grp(...Array.from({length:9},(_,i)=>box(.24,.018,.3,i%3?'#fff6df':'#ffd9b8',[(i%3-1)*.012,.012+i*.02,(i%2)*.012],{rot:[0,(i%4-1.5)*.09,0],r:0})))}
};}
