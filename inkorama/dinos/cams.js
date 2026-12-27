import {free,card} from '/project/kit.js';
const mk=(a,b,at,fov)=>(p,act,o={})=>free(o.l||'close',[[0,a,at,fov],[o.pt||4,b,at,fov]],{steve:[p,act],...o});
export const sf=mk([1.35,3.25,1.1],[1.38,3.3,.75],[1.42,3.38,-2.7]);          // Steve, face
export const sm=mk([1.7,2.3,3.4],[1.75,2.35,3.0],[1.95,2.45,-2.7]);            // Steve, body
export const sw=mk([.75,1.75,7.0],[.75,1.8,6.5],[.95,2.0,-1]);                 // everybody
export const low=mk([-1.5,.75,3.0],[-1.4,.8,2.6],[1.1,2.75,-2.7],42);         // from down here
export const sfx=(...a)=>a.map(([t,n,g])=>({t,n,...(g?{g}:{})}));
// late in the day: the car is flat, Steve lies next to it
export const lying=(p={},act)=>[card('rex',[4.7,0,-2.9],{s:.0082,flip:1,p:{lie:1,eye:'sad',...p},act}),card('car',[.9,0,-2.2],{s:.0088,p:{flat:1}})];
const lk=(a,b,at)=>(l,p,act,o={})=>free(l,[[0,a,at],[o.pt||5,b,at]],{steve:0,...o,props:[...lying(p,act),...(o.props||[])]});
export const lf=lk([2.3,1.45,1.1],[2.35,1.45,.8],[2.45,1.42,-2.9]);
export const lm=lk([1.5,1.5,3.9],[1.55,1.5,3.5],[1.9,1.5,-2.9]);
export const lw=lk([.8,1.75,7.2],[.8,1.75,6.7],[1.0,1.75,-1]);
