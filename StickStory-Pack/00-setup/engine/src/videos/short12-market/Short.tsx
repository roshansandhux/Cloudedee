// short12 – "MARKET vs TRADER": 14 s cartoon meme, no narration. Own characters: Market = red candlestick boxer, Trader = Tyler, Ruth = index fund.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {F} from '../../doc/lib';
export const SHORT12_DUR = 420;
const O = '#1d1520', RED = '#d92f35', RD = '#a81f2a', SKIN = '#f2c39b', SK2 = '#dda277', HOOD = '#2f6fd0', HD2 = '#2357a8', CAP = '#e0452f';
const cl = (x: number) => Math.max(0, Math.min(1, x)), ez = (t: number, a: number, b: number) => {const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x);};
const L = {stroke: O, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const HITS: [number, string][] = [[1.0, '-20%'], [2.7, '-38%'], [4.2, '-61%'], [5.7, '-74%'], [6.0, '-85%'], [6.3, '-93%'], [6.6, '-99%']];
// one punch: 0 rest → wind up → 1 contact → back
const punch = (t: number) => {let v = 0, w = 0; for (const [h] of HITS) {w = Math.max(w, ez(t, h - .26, h - .1) * (1 - ez(t, h - .1, h - .04))); v = Math.max(v, ez(t, h - .1, h) * (1 - ez(t, h + .07, h + .3)));} return {v, w};};
const since = (t: number) => {let s = 9; for (const [h] of HITS) if (t >= h) s = t - h; return s;};

const Glove: React.FC<{x: number; y: number; r?: number; s?: number; c?: string}> = ({x, y, r = 0, s = 1, c = '#7c1420'}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-118} y={-52} width={64} height={104} rx={14} fill="#f4efe6" {...L}/><path d="M-60,-62 C-10,-108 92,-92 104,-22 C114,44 66,86 -4,80 C-36,78 -60,70 -62,52 Z" fill={c} {...L}/><path d="M-34,6 C-10,-32 42,-28 48,4 C52,30 10,42 -20,36" fill={c} {...L}/><path d="M12,-72 C44,-72 68,-56 76,-34" stroke="#d2606a" strokeWidth={12} fill="none" strokeLinecap="round"/></g>;

const Ring: React.FC<{close?: boolean}> = ({close}) => <g>
  <rect width={1080} height={1920} fill="#cfd6da"/><path d={close ? 'M0,0 H1080 V300 L0,170 Z' : 'M0,0 H1080 V250 L0,330 Z'} fill="#b7c0c7"/>
  <path d={close ? 'M0,560 L1080,660 V1180 H0 Z' : 'M0,760 L1080,700 V1300 H0 Z'} fill="#8fa3ae"/>
  {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${i * 92 - 20},${close ? 700 + (i % 3) * 14 : 850 - i * 4 + (i % 3) * 12})`}><circle r={34} fill={['#76899a', '#6d8091', '#7f93a2'][i % 3]}/><rect x={-48} y={34} width={96} height={400} rx={40} fill={['#76899a', '#6d8091', '#7f93a2'][i % 3]}/></g>)}
  {close ? <g><rect y={1130} width={1080} height={800} fill="#e9e1cd"/>{[980, 1180, 1390].map((y) => <path key={y} d={`M0,${y} L1080,${y + 24}`} stroke="#e8433f" strokeWidth={20}/>)}<rect x={310} y={930} width={92} height={1000} fill="#2b4f8e" {...L}/></g>
    : <g><rect y={1290} width={1080} height={640} fill="#e9e1cd"/><path d="M0,1290 H1080" {...L}/>{[960, 1080, 1200].map((y) => <path key={y} d={`M0,${y} H1080`} stroke="#e8433f" strokeWidth={16}/>)}{[30, 990].map((x) => <rect key={x} x={x} y={900} width={60} height={440} fill="#2b4f8e" {...L}/>)}</g>}
</g>;

type Mood = 'grin' | 'hit' | 'sad' | 'dazed';
// Tyler, bust, looking left. m = how far the head is knocked round (0..1)
const Trader: React.FC<{mood: Mood; k: number; t: number; bruise: number; grin?: number}> = ({mood, k, t, bruise, grin = 1}) => {
  const fx = k * 150, b = Math.sin(t * 5) * 6;
  return <g>
    <path d="M430,1930 C420,1560 440,1330 560,1270 L880,1270 C1010,1330 1050,1560 1060,1930 Z" fill={HOOD} {...L}/><path d="M900,1300 C980,1380 1010,1560 1018,1930 H1060 C1050,1560 1010,1330 880,1270 Z" fill={HD2}/>
    <path d="M560,1282 C600,1370 820,1372 884,1276 C850,1200 600,1200 560,1282 Z" fill={HD2} {...L}/><path d="M650,1340 V1480 M780,1342 V1460" stroke="#f3f3f3" strokeWidth={12} strokeLinecap="round"/>
    <g transform={`translate(${k * 95},${b + k * 26}) rotate(${k * 17} 720 1200)`}>
      <path d="M640,1120 h160 v170 c-40,34 -120,34 -160,0 Z" fill={SK2} {...L}/>
      <path d="M472,790 C470,650 600,590 730,592 C880,596 962,690 954,850 C950,1010 900,1140 740,1166 C610,1180 500,1130 482,1000 C474,930 474,860 472,790 Z" fill={SKIN} {...L}/>
      <path d="M868,640 C940,700 962,780 954,850 C950,1010 900,1140 740,1166 C850,1110 900,980 868,640 Z" fill={SK2} opacity={.55}/>
      <ellipse cx={908} cy={880} rx={48} ry={66} fill={SKIN} {...L}/><path d="M896,850 C922,860 922,900 898,908" fill="none" {...L} strokeWidth={6}/>
      <path d="M828,700 C880,740 880,800 868,830 L930,810 C962,770 960,690 930,650 Z" fill="#6b4326" {...L}/>
      <g transform={`translate(${fx},0) scale(${1 - k * .2},1)`} style={{transformOrigin: '600px 900px'}}>
        {mood === 'grin' ? <g><path d="M494,856 C530,820 590,824 616,852 L604,874 C570,858 530,862 500,878 Z M660,850 C700,814 768,818 800,854 L786,878 C748,858 706,860 670,876 Z" fill="#fff" {...L} strokeWidth={8}/><circle cx={548} cy={854} r={11} fill={O}/><circle cx={712} cy={852} r={12} fill={O}/><path d="M486,808 C530,776 590,784 622,816 M652,814 C700,770 776,772 814,816" fill="none" {...L} strokeWidth={17}/></g>
          : mood === 'hit' ? <g fill="none" {...L} strokeWidth={13}><path d="M500,826 L600,858 L504,892 M792,820 L676,858 L790,894"/></g>
          : <g><ellipse cx={556} cy={862} rx={56} ry={62} fill="#fff" {...L}/><ellipse cx={722} cy={860} rx={62} ry={66} fill="#fff" {...L}/><circle cx={548} cy={mood === 'dazed' ? 866 + Math.sin(t * 14) * 14 : 884} r={19} fill={O}/><circle cx={712 + (mood === 'dazed' ? Math.cos(t * 14) * 14 : 0)} cy={884} r={20} fill={O}/><path d="M488,784 L600,748 M682,746 L806,786" fill="none" {...L} strokeWidth={17}/>{mood === 'sad' && <path d={`M676,${930 + (t * 60) % 70} c-16,28 -16,44 0,46 c16,-2 16,-18 0,-46`} fill="#69c4f2" {...L} strokeWidth={6}/>}</g>}
        <path d="M622,856 C586,930 566,968 600,984 C622,992 640,984 652,972" fill={SKIN} {...L}/>
        {mood === 'grin' ? <g transform={`translate(640,1050) scale(${.55 + .45 * grin},${.3 + .7 * grin}) translate(-640,-1050)`}><path d="M500,1026 C580,1052 720,1040 806,968 C812,1070 730,1130 630,1124 C560,1118 512,1084 500,1026 Z" fill="#fff" {...L}/><path d="M512,1066 C600,1092 730,1076 800,1012 M584,1046 L590,1112 M660,1042 L672,1118 M736,1016 L754,1086" fill="none" {...L} strokeWidth={6}/></g>
          : mood === 'hit' ? <path d="M548,1066 C590,1026 650,1050 690,1030 C720,1060 690,1100 640,1090 C600,1110 560,1100 548,1066 Z" fill="#7b2230" {...L}/> : <path d="M546,1082 C590,1034 690,1032 744,1078" fill="none" {...L} strokeWidth={13}/>}
        {bruise > 0 && <ellipse cx={724} cy={930} rx={68} ry={26} fill="#7a4a9a" opacity={.55 * bruise}/>}{bruise > .6 && <g transform="translate(560,1010) rotate(-28)"><rect x={-52} y={-18} width={104} height={36} rx={16} fill="#f0d3a4" {...L} strokeWidth={6}/><rect x={-16} y={-18} width={32} height={36} fill="#e2b778"/></g>}
      </g>
      <path d="M452,742 C440,560 590,470 730,478 C900,486 982,600 962,742 C880,700 640,690 452,742 Z" fill={CAP} {...L}/><path d={`M470,744 C400,726 ${300 + fx * .8},730 ${268 + fx},776 C330,812 480,800 620,716 Z`} fill="#b8321f" {...L}/><path d="M730,480 C700,540 690,620 694,706" fill="none" {...L} strokeWidth={6}/><circle cx={730} cy={476} r={16} fill={CAP} {...L}/>
    </g></g>;
};
// Market seen from behind: a big red candlestick shoulder with a boxing arm
const MarketBack: React.FC<{v: number; w: number; t: number}> = ({v, w, t}) => {
  const b = Math.sin(t * 5 + 1) * 8, gx = 300 - w * 210 + v * 310, gy = 1500 + w * 60 - v * 500;
  return <g transform={`translate(${v * 46 - w * 40},${b})`}><path d="M96,650 V470" stroke={O} strokeWidth={34}/><path d="M96,650 V474" stroke={RED} strokeWidth={16}/>
    <path d={`M150,1500 C${gx - 210},${1700 - v * 160} ${gx - 170},${gy + 170} ${gx - 60},${gy + 34}`} fill="none" stroke={O} strokeWidth={132} strokeLinecap="round"/><path d={`M150,1500 C${gx - 210},${1700 - v * 160} ${gx - 170},${gy + 170} ${gx - 60},${gy + 34}`} fill="none" stroke={RD} strokeWidth={114} strokeLinecap="round"/>
    <rect x={-190} y={640} width={420} height={1400} rx={44} fill={RED} {...L}/><path d="M160,660 h30 c26,0 40,20 40,44 V2040 H160 Z" fill={RD}/><path d="M-60,1000 L120,1000 M-60,1060 L70,1060" stroke="#f08a86" strokeWidth={12} strokeLinecap="round"/>
    <Glove x={gx} y={gy} r={-42 + v * 24} s={1.32 + v * .34}/></g>;
};
const MarketFront: React.FC<{x: number; y: number; s: number; t: number; nice?: boolean; v?: number; w?: number}> = ({x, y, s, t, nice, v = 0, w = 0}) => {
  const b = Math.abs(Math.sin(t * 6)) * (nice ? 5 : 22);
  return <g transform={`translate(${x},${y - b}) scale(${s})`}><path d="M-60,-10 V70 M60,-10 V70" stroke={O} strokeWidth={44}/><path d="M-60,-10 V64 M60,-10 V64" stroke={RD} strokeWidth={26}/><path d="M-100,86 h76 v-36 h-50 Z M100,86 h-76 v-36 h50 Z" fill="#26202c" {...L}/>
    <path d="M0,-640 V-560" stroke={O} strokeWidth={30}/><path d="M0,-636 V-560" stroke={RED} strokeWidth={13}/><rect x={-150} y={-560} width={300} height={560} rx={36} fill={RED} {...L}/><path d="M90,-556 h30 c18,0 26,14 26,32 V-34 c0,18 -10,30 -26,30 h-30 Z" fill={RD}/>
    {nice ? <g><path d="M-86,-420 q30,-34 60,0 M26,-420 q30,-34 60,0" fill="none" {...L} strokeWidth={13}/><path d="M-60,-330 Q0,-270 60,-330" fill="none" {...L} strokeWidth={13}/><circle cx={-96} cy={-356} r={24} fill="#f28a86"/><circle cx={96} cy={-356} r={24} fill="#f28a86"/></g>
      : <g><path d="M-6,-450 L-96,-486 M34,-450 L124,-486" {...L} strokeWidth={20}/><circle cx={-30} cy={-410} r={34} fill="#fff" {...L}/><circle cx={74} cy={-410} r={34} fill="#fff" {...L}/><circle cx={-16} cy={-406} r={13} fill={O}/><circle cx={88} cy={-406} r={13} fill={O}/><path d="M-30,-300 Q30,-340 90,-300" fill="none" {...L} strokeWidth={14}/></g>}
    <path d="M0,-250 l-26,30 l26,24 l26,-24 Z M0,-196 l-30,130 l30,34 l30,-34 Z" fill="#26202c" {...L} strokeWidth={6}/>
    {nice ? null : <g><path d={`M-130,-250 Q-190,-150 ${-90 + w * -20},-150`} fill="none" stroke={O} strokeWidth={62} strokeLinecap="round"/><path d="M-130,-250 Q-190,-150 -90,-150" fill="none" stroke={RD} strokeWidth={44} strokeLinecap="round"/><Glove x={-10} y={-170} r={-40} s={.78}/>
      <path d={`M130,-260 Q${190 - w * 60},${-170 + v * -60} ${150 + v * 280 - w * 60},${-250 - v * 60}`} fill="none" stroke={O} strokeWidth={62} strokeLinecap="round"/><path d={`M130,-260 Q${190 - w * 60},${-170 + v * -60} ${150 + v * 280 - w * 60},${-250 - v * 60}`} fill="none" stroke={RD} strokeWidth={44} strokeLinecap="round"/><Glove x={215 + v * 305 - w * 60} y={-262 - v * 62} r={-20 + v * 16} s={.82}/></g>}
  </g>;
};
const TraderFull: React.FC<{x: number; y: number; s: number; t: number; k?: number; r?: number}> = ({x, y, s, t, k = 0, r = 0}) => <g transform={`translate(${x},${y - Math.abs(Math.cos(t * 6)) * 16}) scale(${s}) rotate(${r})`}>
  <path d="M-40,-130 L-60,60 M50,-130 L70,60" stroke={O} strokeWidth={82} strokeLinecap="round"/><path d="M-40,-130 L-60,50 M50,-130 L70,50" stroke="#39435c" strokeWidth={64} strokeLinecap="round"/><path d="M-130,86 q4,-52 60,-50 h40 v50 Z M10,86 q4,-52 60,-50 h50 v50 Z" fill="#f4f4f4" {...L}/>
  <path d="M-120,-110 C-140,-330 -80,-420 10,-424 C110,-420 150,-320 128,-110 Z" fill={HOOD} {...L}/><path d="M90,-330 Q170,-230 40,-250" fill="none" stroke={O} strokeWidth={66} strokeLinecap="round"/><path d="M90,-330 Q170,-230 40,-250" fill="none" stroke={HD2} strokeWidth={48} strokeLinecap="round"/><Glove x={-46} y={-276} r={190} s={.62} c="#2f8a4e"/>
  <g transform={`translate(${-128 + k * 60},${-790}) scale(.235) rotate(${k * 30} 700 900)`}><g transform="translate(-170,340)"><HeadOnly k={k} t={t}/></g></g></g>;
const HeadOnly: React.FC<{k: number; t: number}> = ({k, t}) => <g style={{strokeWidth: 30}}><path d="M472,790 C470,650 600,590 730,592 C880,596 962,690 954,850 C950,1010 900,1140 740,1166 C610,1180 500,1130 482,1000 Z" fill={SKIN} {...L} strokeWidth={34}/>
  {k > .2 ? <path d="M520,830 L600,870 L520,910 M790,830 L690,870 L790,910" fill="none" {...L} strokeWidth={34}/> : <path d="M500,850 q50,-50 100,0 M680,850 q56,-54 112,0" fill="none" {...L} strokeWidth={36}/>}
  <path d="M510,1000 C600,1040 720,1030 800,950 C806,1060 730,1110 630,1104 C560,1098 520,1064 510,1000 Z" fill="#fff" {...L} strokeWidth={30}/><path d="M452,742 C440,560 590,470 730,478 C900,486 982,600 962,742 C880,700 640,690 452,742 Z" fill={CAP} {...L} strokeWidth={34}/><path d="M470,744 C400,726 300,730 268,776 C330,812 480,800 620,716 Z" fill="#b8321f" {...L} strokeWidth={34}/></g>;
const Ruth: React.FC<{t: number}> = ({t}) => {const n = Math.sin(t * 9) * 10; return <g transform="translate(720,1500)">
  <path d="M-210,-330 C-210,-520 210,-520 210,-330 V60 H-210 Z" fill="#9a5c3a" {...L}/><path d="M-250,-190 h90 v270 h-90 Z M160,-190 h90 v270 h-90 Z" fill="#b06e48" {...L}/><path d="M-110,60 v130 M110,60 v130" stroke={O} strokeWidth={56}/><path d="M-110,60 v126 M110,60 v126" stroke="#f0d6bd" strokeWidth={36}/><path d="M-170,214 q0,-50 60,-46 h26 v46 Z M60,214 q0,-50 60,-46 h26 v46 Z" fill="#7a4fa0" {...L}/>
  <path d="M-150,80 C-170,-190 -110,-290 0,-290 C110,-290 170,-190 150,80 Z" fill="#a57bd0" {...L}/><path d="M-70,-280 q70,60 140,0 l-10,50 q-60,40 -120,0 Z" fill="#f5cf4d" {...L}/>
  <circle cy={-410} r={126} fill="#f6cfae" {...L}/><path d="M-130,-400 C-160,-560 160,-560 130,-400 C90,-490 -90,-490 -130,-400 Z" fill="#f1eef2" {...L}/><circle cy={-560} r={56} fill="#f1eef2" {...L}/>
  <circle cx={-50} cy={-402} r={42} fill="#eaf6ff" {...L} strokeWidth={8}/><circle cx={50} cy={-402} r={42} fill="#eaf6ff" {...L} strokeWidth={8}/><path d="M-8,-402 h16" {...L}/><path d="M-70,-400 q20,-22 40,0 M30,-400 q20,-22 40,0" fill="none" {...L} strokeWidth={8}/><path d="M-40,-342 Q0,-306 40,-342" fill="none" {...L} strokeWidth={9}/>
  <path d="M-90,-40 h180 v120 h-180 Z" fill="#2fae66" {...L}/>{[0, 1, 2].map((i) => <path key={i} d={`M-90,${-10 + i * 32} h180`} stroke="#218a4d" strokeWidth={8}/>)}<path d={`M-130,${-60 + n} L60,${-90 - n} M130,${-60 - n} L-60,${-90 + n}`} stroke="#d8dde6" strokeWidth={13} strokeLinecap="round"/><circle cx={-116} cy={-50 + n} r={32} fill="#f6cfae" {...L}/><circle cx={116} cy={-50 - n} r={32} fill="#f6cfae" {...L}/>
</g>;};
const T: React.FC<{x: number; y: number; s?: number; c?: string; o?: string; k?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 74, c = '#fff', o = O, k = 1, r = 0, children}) => k <= 0 ? null : <text transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} textAnchor="middle" dominantBaseline="middle" fontFamily={F.head} fontWeight={900} fontSize={s} fill={c} stroke={o} strokeWidth={s * .22} strokeLinejoin="round" style={{paintOrder: 'stroke'}}>{children}</text>;
const pop = (t: number, a: number) => {const x = cl((t - a) / .24); return x <= 0 ? 0 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;};
const Star: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${1.5 * k}) rotate(${k * 20})`}><path d={Array.from({length: 20}, (_, i) => {const a = i * Math.PI / 10, r = i % 2 ? 78 : 160 + (i % 3) * 22; return `${i ? 'L' : 'M'}${Math.cos(a) * r},${Math.sin(a) * r}`;}).join('') + 'Z'} fill="#ffd83d" {...L}/><circle r={56} fill="#fff"/></g>;
export const Short12Market: React.FC<{withAudio?: boolean}> = () => {
  const f = useCurrentFrame(), t = f / 30, {v, w} = punch(t), s = since(t), hi = HITS.filter(([h]) => t >= h).length - 1, sh = s < .3 ? Math.sin(s * 90) * 20 * (1 - s / .3) : 0;
  const pct = hi >= 0 && s < .58 && t < 10 ? <g><T x={760} y={1500 - Math.min(s, .2) * 200} s={190} c="#ff2a2a" o="#fff" k={pop(s, 0)} r={-6}>{HITS[hi][1]}</T></g> : null;
  let scene: React.ReactNode;
  if (t < 1.22) scene = <g transform={`translate(${sh},0) translate(540,1100) scale(${1 + t * .05}) translate(-540,-1100)`}><Ring/><ellipse cx={300} cy={1520} rx={170} ry={24} fill="#c9bea2"/><ellipse cx={800} cy={1520} rx={170} ry={24} fill="#c9bea2"/><TraderFull x={800 + v * 40} y={1440} s={1.12} t={t} k={v} r={v * 10}/><MarketFront x={290} y={1440} s={1.12} t={t} v={v} w={w}/><Star x={690} y={920} k={s < .16 ? 1 - s * 2 : 0}/><T x={290} y={600}>MARKET</T><T x={800} y={680}>TRADER</T></g>;
  else if (t < 10.2) {
    const k = Math.max(v, s < .55 ? 1 - ez(s, .28, .55) : 0), low = t > 7.0 && t < 8.75, back = ez(t, 9.0, 9.6), mood: Mood = k > .25 ? 'hit' : t > 5.6 && t < 7.0 ? 'dazed' : low || (t >= 7 && back <= .02) ? 'sad' : 'grin';
    const z = low ? 1.05 + .05 * ez(t, 7.0, 8.6) : t > 9 ? 1.1 : 1.05;
    scene = <g transform={`translate(${sh},${Math.abs(sh) * .4}) translate(700,950) scale(${z}) translate(-700,-950)`}><Ring close/><Trader mood={mood} k={k} t={t} bruise={ez(t, 4.2, 4.3) * .6 + ez(t, 6, 6.1) * .4} grin={t > 8.9 ? back : 1}/><MarketBack v={v} w={w} t={t}/><Star x={600} y={985} k={s < .13 ? 1 - s * 2 : 0}/><T x={262} y={330}>MARKET</T><T x={770} y={400}>TRADER</T>
      <T x={560} y={1530} s={96} c="#ffe14a" k={pop(t, 1.62) * (t < 2.6 ? 1 : 0)}>“JUST A DIP.”</T><T x={560} y={1530} s={96} c="#ffe14a" k={pop(t, 3.3) * (t < 4.08 ? 1 : 0)}>“STILL A DIP.”</T><T x={545} y={1530} s={84} c="#ffe14a" k={pop(t, 4.8) * (t < 5.6 ? 1 : 0)}>“DIAMOND HANDS.”</T>
      <T x={555} y={1530} s={88} c="#ff3a3a" o="#fff" k={pop(t, 7.24) * (t < 8.75 ? 1 : 0)}>ACCOUNT: $3.17</T><T x={545} y={1510} s={86} c="#1fb85a" o="#fff" k={pop(t, 8.75) * (t < 9.55 ? 1 : 0)}>PAYDAY! +$2,000</T><T x={545} y={1530} s={94} c="#ffe14a" k={pop(t, 9.55)}>“BUY THE DIP!”</T></g>;
  } else {
    const u = t - 10.2, hit = ez(t, 12.45, 12.57), run = ez(t, 11.9, 12.5), fly = cl((t - 12.57) / .75);
    scene = <g transform={`translate(540,1100) scale(${1.10 + u * .012}) translate(-540,-1190)`}><Ring/><ellipse cx={720} cy={1712} rx={300} ry={34} fill="#c9bea2"/>
      {t > 11.9 && fly < 1 && <TraderFull x={-160 + run * 235 - fly * 420} y={1330 - Math.sin(fly * Math.PI) * 420} s={.8} t={t} k={fly > 0 ? 1 : 0} r={-fly * 500}/>}
      <MarketFront x={330} y={1560} s={1.05} t={t} nice/><Ruth t={t}/>
      <path d="M470,1330 Q540,1330 566,1262" fill="none" stroke={O} strokeWidth={62} strokeLinecap="round"/><path d="M470,1330 Q540,1330 566,1262" fill="none" stroke={RD} strokeWidth={44} strokeLinecap="round"/><g transform="translate(560,1190)"><ellipse cy={34} rx={78} ry={16} fill="#fff" {...L} strokeWidth={7}/><path d="M-46,-40 h92 q0,68 -30,70 h-32 q-30,-2 -30,-70 Z" fill="#fff" {...L} strokeWidth={8}/>{[-16, 16].map((x) => <path key={x} d={`M${x},-60 q${12 * Math.sin(t * 4)},-24 0,-48`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round"/>)}</g>
      <path d={`M190,1310 Q${120 - hit * 60},${1330} ${130 - hit * 70 + ez(t, 12.75, 13) * 60},${1420 - hit * 160}`} fill="none" stroke={O} strokeWidth={62} strokeLinecap="round"/><path d={`M190,1310 Q${120 - hit * 60},${1330} ${130 - hit * 70 + ez(t, 12.75, 13) * 60},${1420 - hit * 160}`} fill="none" stroke={RD} strokeWidth={44} strokeLinecap="round"/><Glove x={118 - hit * 86 + ez(t, 12.75, 13) * 66} y={1440 - hit * 200} r={170} s={.72}/>
      <Star x={80} y={1170} k={t > 12.55 && t < 12.72 ? .8 : 0}/><T x={300} y={740}>MARKET</T><T x={735} y={640} s={66} k={pop(u, .15)}>INDEX FUND</T><T x={735} y={724} s={52} c="#5df09a" k={pop(u, .4)}>SINCE 1994</T><T x={540} y={1770} s={78} c="#ffe14a" k={pop(u, .75) * (t < 12.5 ? 1 : 0)}>“MORE TEA, RUTH?”</T><T x={250} y={960} s={130} c="#ff2a2a" o="#fff" k={pop(t, 12.6)} r={-8}>-99%</T></g>;
  }
  return <AbsoluteFill style={{background: '#000'}}><svg viewBox="0 0 1080 1920" width={1080} height={1920}>{scene}{pct}</svg><div style={{position: 'absolute', left: 0, right: 0, textAlign: 'center', bottom: 70, fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#fff', opacity: .55, letterSpacing: 2}}>FINN EXPLAINS</div></AbsoluteFill>;
};
