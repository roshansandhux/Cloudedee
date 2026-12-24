// Human-family kit (doc13 "Why Are We the Only Human Species Left?"): one rig `Hom` with species proportions
// (sapiens, Neanderthal, erectus, Denisovan, floresiensis, naledi), walk cycle, poses, hides; skulls; island animals;
// savanna / jungle / shore / cave backdrops; small flames. Same thick-outline style as Person. Everything is an svg <g>.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {ramp} from './lib';
import {INK, mix} from './nosun';

export type HK = 'sap' | 'nea' | 'ere' | 'den' | 'flo' | 'nal';
const S: Record<HK, {w: number; top: number; jw: number; chin: number; ridge: number; nose: [number, number]; bw: number; leg: number; aw: number}> = {
  sap: {w: 180, top: 200, jw: 122, chin: 16, ridge: 0, nose: [18, 13], bw: 138, leg: 350, aw: 46},
  nea: {w: 198, top: 156, jw: 150, chin: -6, ridge: 34, nose: [42, 58], bw: 184, leg: 290, aw: 62},
  ere: {w: 176, top: 116, jw: 146, chin: -12, ridge: 42, nose: [36, 26], bw: 132, leg: 410, aw: 46},
  den: {w: 208, top: 164, jw: 168, chin: -4, ridge: 40, nose: [46, 42], bw: 184, leg: 316, aw: 62},
  flo: {w: 172, top: 108, jw: 140, chin: -14, ridge: 30, nose: [32, 22], bw: 126, leg: 236, aw: 44},
  nal: {w: 168, top: 104, jw: 138, chin: -14, ridge: 32, nose: [32, 22], bw: 124, leg: 330, aw: 42},
};
export type HL = {k: HK; skin: string; hair?: 'short' | 'long' | 'wild' | 'braids' | 'tail' | 'none'; hc?: string; beard?: boolean; outfit?: 'hide' | 'wrap'; top?: string; fur?: string; legs?: string; paint?: string; beads?: string; old?: boolean; blind?: boolean; stump?: boolean; head?: number; bw?: number};
export type HPose = 'down' | 'hips' | 'wave' | 'point' | 'give' | 'hold' | 'spear' | 'up' | 'warm' | 'think' | 'hug' | 'work';
const sh = (c: string, k: number) => (k < 1 ? mix(c, '#000000', 1 - k) : mix(c, '#ffffff', k - 1));

export const HOM: Record<string, HL> = {
  suri: {k: 'sap', skin: '#9a6442', hair: 'braids', hc: '#1d130e', outfit: 'hide', top: '#b9793f', fur: '#f0dcb8', legs: '#7a4c2c', beads: '#f6efe0', head: 1.16},
  dorn: {k: 'nea', skin: '#dba37c', hair: 'wild', hc: '#a34e22', outfit: 'hide', top: '#6d6a58', fur: '#cfc4a8', legs: '#4c4a40', head: 1.12, bw: 160},
  sapM: {k: 'sap', skin: '#87552f', hair: 'short', hc: '#17100c', outfit: 'hide', top: '#94562c', fur: '#e8d2a8', legs: '#5e3820', beard: true, beads: '#f6efe0'},
  sapF: {k: 'sap', skin: '#8f5b38', hair: 'long', hc: '#17100c', outfit: 'hide', top: '#c08a4c', fur: '#f2e2c2', legs: '#80502e', beads: '#d8472e', paint: '#c8402a'},
  sapO: {k: 'sap', skin: '#8a5836', hair: 'long', hc: '#cfc9c0', outfit: 'hide', top: '#8d6a4a', fur: '#e6d8bc', legs: '#5c4632', old: true, beads: '#f6efe0'},
  sapK: {k: 'sap', skin: '#925e3a', hair: 'tail', hc: '#1a120d', outfit: 'hide', top: '#cf9a56', fur: '#f4e6c8', legs: '#8a5a34', head: 1.2},
  neaM: {k: 'nea', skin: '#d79a72', hair: 'long', hc: '#7d3b1c', beard: true, outfit: 'hide', top: '#57584a', fur: '#b9b094', legs: '#3f4036'},
  neaF: {k: 'nea', skin: '#dfab86', hair: 'tail', hc: '#8f4a22', outfit: 'hide', top: '#7a6a54', fur: '#d2c6a6', legs: '#544838', paint: '#a8362a'},
  neaO: {k: 'nea', skin: '#d6a07c', hair: 'long', hc: '#c4bcb0', beard: true, outfit: 'hide', top: '#5c5448', fur: '#aaa08a', legs: '#403a32', old: true},
  neaK: {k: 'nea', skin: '#e2ad88', hair: 'wild', hc: '#b25a28', outfit: 'hide', top: '#8a7a5c', fur: '#d8ccae', legs: '#5a4e3a', head: 1.18, bw: 158},
  shan: {k: 'nea', skin: '#d19a76', hair: 'long', hc: '#8d8478', beard: true, outfit: 'hide', top: '#6a5a48', fur: '#b8ab8e', legs: '#463c30', old: true, blind: true, stump: true},
  ereM: {k: 'ere', skin: '#6f4529', hair: 'short', hc: '#150e0a', outfit: 'wrap', top: '#8c5a30', legs: '#6f4529', beard: true},
  ereF: {k: 'ere', skin: '#7a4c2e', hair: 'wild', hc: '#1a110c', outfit: 'wrap', top: '#a56c3a', legs: '#7a4c2e'},
  ereK: {k: 'ere', skin: '#7d5030', hair: 'wild', hc: '#1a110c', outfit: 'wrap', top: '#b27a44', legs: '#7d5030', head: 1.14},
  denM: {k: 'den', skin: '#b67c52', hair: 'long', hc: '#1c1412', beard: true, outfit: 'hide', top: '#4a5a6a', fur: '#cdd2cc', legs: '#36424e'},
  denF: {k: 'den', skin: '#c08a5e', hair: 'braids', hc: '#1c1412', outfit: 'hide', top: '#5e7282', fur: '#dfe2da', legs: '#40505c', paint: '#e0c24a'},
  floM: {k: 'flo', skin: '#80522f', hair: 'short', hc: '#1a120c', outfit: 'wrap', top: '#7c8a44', legs: '#80522f', beard: true},
  floF: {k: 'flo', skin: '#8a5a36', hair: 'wild', hc: '#201610', outfit: 'wrap', top: '#9aa652', legs: '#8a5a36'},
  nalM: {k: 'nal', skin: '#5f3d28', hair: 'short', hc: '#120c09', outfit: 'wrap', top: '#7a6a5a', legs: '#5f3d28'},
  denny: {k: 'nea', skin: '#cb9068', hair: 'braids', hc: '#4a2414', outfit: 'hide', top: '#6a6a7a', fur: '#dcd6c4', legs: '#444452', head: 1.1, bw: 156},
};
export const KNAME: Record<HK, string> = {sap: 'HOMO SAPIENS', nea: 'NEANDERTHALS', ere: 'HOMO ERECTUS', den: 'DENISOVANS', flo: 'HOMO FLORESIENSIS', nal: 'HOMO NALEDI'};
export const KC: Record<HK, string> = {sap: '#f2b84b', nea: '#ff8a5a', ere: '#c98b4e', den: '#7fb8e8', flo: '#9fce5a', nal: '#b9a2d8'};

/** skull / head outline in rig space (brow line y = -800, jaw ≈ -612) */
const headPath = (p: {w: number; top: number; jw: number; chin: number}) => { const {w, top, jw, chin} = p; const t = -800 - top; return `M ${-w} -790 C ${-w * 1.04} ${t + top * 0.12} ${-w * 0.62} ${t} -6 ${t} C ${w * 0.6} ${t} ${w * 1.0} ${t + top * 0.16} ${w - 4} -790 C ${w - 2} -720 ${jw + 14} -650 ${jw * 0.6} -622 Q 6 ${-606 + chin} ${-jw * 0.52} -622 C ${-jw - 22} -648 ${-w} -710 ${-w} -790 Z`; };

export const Hom: React.FC<{who: string | HL; x: number; y: number; s?: number; flip?: boolean; pose?: HPose; mouth?: 'smile' | 'flat' | 'o' | 'frown' | 'grin'; walk?: number; sit?: boolean; gaze?: number; up?: number; tilt?: number; seed?: number; o?: number; prop?: React.ReactNode; closed?: boolean; dark?: number; shadow?: boolean; wide?: boolean; tint?: string}> =
({who, x, y, s = 0.4, flip, pose = 'down', mouth = 'flat', walk = 0, sit, gaze, up = 0, tilt = 0, seed = 0, o = 1, prop, closed, dark = 0, shadow = true, wide, tint = '#060a16'}) => {
  const f = useCurrentFrame() + seed * 41; const L0 = typeof who === 'string' ? HOM[who] : who; if (o <= 0) return null;
  const dk = (c: string) => (dark > 0 ? mix(c, tint, dark) : c); const P = {...S[L0.k], ...(L0.bw ? {bw: L0.bw} : {})};
  const skin = dk(L0.skin), top = dk(L0.top ?? '#8a5c36'), fur = dk(L0.fur ?? '#e2cfae'), hc = dk(L0.hc ?? '#20140e'), legC = dk(L0.outfit === 'hide' ? L0.legs ?? '#5c4632' : L0.skin); const ink = dark > 0.6 ? mix(INK, tint, 0.4) : INK; const hide = L0.outfit !== 'wrap';
  const g = gaze ?? Math.sin(f / 41) * 0.45; const sw = 12; const ph = f * 0.21; const wk = walk; const bob = wk ? Math.abs(Math.cos(ph)) * 13 * wk : Math.sin(f / 22) * 3.4; const bl = closed ? 0.14 : (f + 31) % 113 < 5 ? 0.14 : 1;
  const hip = sit ? 96 : P.leg; const dy = 360 - hip; const bw = P.bw;
  const seg = (pts: number[][], c: string, w: number, k: string) => { const q = pts.map((p) => p.join(',')).join(' '); return <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points={q} stroke={ink} strokeWidth={w + 23} /><polyline points={q} stroke={c} strokeWidth={w} /></g>; };
  const sway = wk ? Math.sin(ph) * 46 * wk : Math.sin(f / 26) * 5; const L = -bw - 6, R = bw + 10; const wob = Math.sin(f / 5) * 16;
  const AL: Record<HPose, [number[][], number[][]]> = {
    down: [[[L, -575], [L - 30, -465], [L - 24 + sway, -372]], [[R, -575], [R + 30, -465], [R + 24 - sway, -372]]],
    hips: [[[L, -575], [L - 80, -490], [L + 8, -405]], [[R, -575], [R + 80, -490], [R - 8, -405]]],
    wave: [[[L, -575], [L - 30, -465], [L - 24, -372]], [[R, -575], [R + 92, -650], [R + 108 + wob, -800]]],
    point: [[[L, -575], [L - 30, -465], [L - 24, -372]], [[R, -575], [R + 104, -590], [R + 212, -632]]],
    give: [[[L, -575], [L - 30, -465], [L - 24, -372]], [[R, -575], [R + 68, -486], [R + 176, -500]]],
    hold: [[[L, -575], [L - 4, -478], [-46, -452]], [[R, -575], [R + 4, -478], [60, -452]]],
    spear: [[[L, -575], [L - 30, -465], [L - 24, -372]], [[R, -575], [R + 74, -478], [R + 96, -596]]],
    up: [[[L, -575], [L - 92, -680], [L - 84 - wob * 0.6, -826]], [[R, -575], [R + 92, -680], [R + 84 + wob * 0.6, -826]]],
    warm: [[[L, -575], [L + 26, -470], [60, -486 + wob * 0.2]], [[R, -575], [R + 60, -476], [R + 132, -492 - wob * 0.2]]],
    think: [[[L, -575], [L - 6, -470], [40, -458]], [[R, -575], [R + 48, -478], [92, -604]]],
    hug: [[[L, -575], [L - 96, -520], [L - 168, -500]], [[R, -575], [R + 30, -465], [R + 24, -372]]],
    work: [[[L, -575], [L - 10, -466], [-34, -400 + wob * 0.7]], [[R, -575], [R + 10, -466], [70, -400 - wob * 0.7]]],
  };
  const arm = (pts0: number[][], k: string, stump = false) => { const pts = stump ? [pts0[0], [(pts0[0][0] + pts0[1][0]) / 2 - 8, (pts0[0][1] + pts0[1][1]) / 2 - 4]] : pts0; const e = pts[pts.length - 1]; const m = pts[1]; return <g key={k}>{seg(pts, skin, P.aw, 'a')}{hide && seg([pts[0], stump ? pts[1] : [pts[0][0] * 0.25 + m[0] * 0.75, pts[0][1] * 0.25 + m[1] * 0.75]], top, P.aw + 4, 'b')}{!stump && <circle cx={e[0]} cy={e[1]} r={P.aw * 0.55} fill={skin} stroke={ink} strokeWidth={sw * 0.9} />}</g>; };
  const [al, ar] = AL[pose]; const front = pose === 'hold' || pose === 'think' || pose === 'warm' || pose === 'work';
  const leg = (i: number) => { const hx = (i ? 1 : -1) * bw * 0.46; if (sit) return null; const p = ph + i * Math.PI; const fx = hx * 1.12 + (wk ? Math.sin(p) * 104 * wk : 0), fy = -34 - (wk ? Math.max(0, Math.cos(p)) * 56 * wk : 0); const kx = (hx + fx) / 2 + (wk ? 20 + Math.max(0, Math.cos(p)) * 34 : (i ? 8 : -8)), ky = (-hip - 10 + fy) / 2; return <g key={i}>{seg([[hx, -hip - 30], [kx, ky], [fx, fy]], legC, P.aw + 20, 'l')}<path d={`M ${fx - 46} ${fy + 34} Q ${fx - 50} ${fy - 14} ${fx - 4} ${fy - 14} Q ${fx + 74} ${fy - 8} ${fx + 82} ${fy + 34} Z`} fill={hide ? sh(legC, 0.72) : skin} stroke={ink} strokeWidth={sw} strokeLinejoin="round" /></g>; };
  const tufts = (n: number, x0: number, x1: number, y0: number, r: number, arc: number, k: string) => <g fill={fur} stroke={ink} strokeWidth={6}>{Array.from({length: n}).map((_, i) => { const t = i / (n - 1); return <circle key={k + i} cx={x0 + (x1 - x0) * t} cy={y0 + Math.sin(t * Math.PI) * arc} r={r} />; })}</g>;
  const hs = L0.head ?? 1; const w = P.w, t = -800 - P.top; const nx = 40, [nw, nh] = P.nose; const muzzle = L0.k === 'ere' || L0.k === 'flo' || L0.k === 'nal'; const eyY = P.ridge ? -770 : -790, eyH = P.ridge ? 46 : 56;
  const capD = `M ${-w - 6} -760 C ${-w * 1.12} ${t + 10} ${-w * 0.66} ${t - 18} -6 ${t - 18} C ${w * 0.64} ${t - 18} ${w * 1.06} ${t + 14} ${w + 4} ${-800 - P.top * 0.18} C ${w * 0.72} ${t + P.top * 0.46} ${w * 0.3} ${t + P.top * 0.44} -30 ${t + P.top * 0.42} C ${-w * 0.6} ${t + P.top * 0.5} ${-w * 0.7} ${-800 - P.top * 0.1} ${-w * 0.76} -770 Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {shadow && <ellipse cx={6} cy={2} rx={sit ? 270 : 190} ry={24} fill="rgba(0,0,0,0.3)" />}
      {leg(0)}{leg(1)}
      {sit && <g>{seg([[-70, -92], [-230, -96], [-40, -34]], legC, P.aw + 24, 's1')}{seg([[70, -92], [240, -96], [60, -34]], legC, P.aw + 24, 's2')}</g>}
      <g transform={`translate(0,${dy - bob})`}>
        {(L0.hair === 'long' || L0.hair === 'braids') && <g transform={`translate(0,-610) scale(${hs}) translate(0,610)`}><path d={`M ${-w - 8} -800 Q ${-w - 44} -600 ${-w + 26} -520 L ${w - 46} -524 Q ${w + 36} -600 ${w + 4} -800 Z`} fill={sh(hc, 0.8)} stroke={ink} strokeWidth={sw} strokeLinejoin="round" /></g>}
        {!front && arm(al, 'L', L0.stump)}
        {hide ? <path d={`M ${-bw + 2} -602 Q ${-bw - 18} -596 ${-bw - 14} -556 L ${-bw - 22} -${sit ? 340 : 276} Q 0 -${sit ? 318 : 252} ${bw + 26} -${sit ? 340 : 276} L ${bw + 18} -556 Q ${bw + 20} -600 ${bw} -604 Q 6 -632 ${-bw + 2} -602 Z`} fill={top} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          : <><path d={`M ${-bw + 2} -602 Q ${-bw - 18} -596 ${-bw - 12} -556 L ${-bw + 12} -360 L ${bw - 8} -360 L ${bw + 16} -556 Q ${bw + 20} -600 ${bw} -604 Q 6 -632 ${-bw + 2} -602 Z`} fill={skin} stroke={ink} strokeWidth={sw} strokeLinejoin="round" /><path d={`M ${-bw + 2} -606 L ${-bw + 58} -616 L ${bw - 4} -404 L ${bw - 22} -372 Z`} fill={top} stroke={ink} strokeWidth={8} /><path d={`M ${-bw + 4} -404 L ${-bw - 14} -268 L ${-bw * 0.5} -290 L ${-bw * 0.2} -256 L ${bw * 0.3} -288 L ${bw * 0.6} -258 L ${bw + 18} -276 L ${bw - 2} -404 Z`} fill={top} stroke={ink} strokeWidth={sw} strokeLinejoin="round" /></>}
        {hide && <><path d={`M ${-bw - 8} -556 L ${-bw - 14} -300 Q ${-bw + 20} -290 ${-bw + 46} -290 L ${-bw + 34} -560 Z`} fill="#000" opacity={0.16} /><path d={`M ${bw * 0.5} -520 l 12 34 M ${bw * 0.42} -440 l 14 30 M ${-bw * 0.1} -390 l 10 32`} stroke="#000" strokeOpacity={0.28} strokeWidth={8} strokeLinecap="round" />{tufts(9, -bw + 26, bw - 18, -606, 25, 22, 'c')}{tufts(11, -bw - 14, bw + 18, sit ? -344 : -280, 22, 18, 'h')}</>}
        {L0.beads && <path d={`M -86 -584 Q 6 -486 100 -584`} fill="none" stroke={dk(L0.beads)} strokeWidth={17} strokeLinecap="round" strokeDasharray="1 25" />}
        {front && arm(al, 'L')}{pose === 'spear' && <g transform={`translate(${ar[2][0]},0)`}><rect x={-9} y={-1010} width={18} height={1010 - dy + 8} rx={8} fill={dk('#8a623a')} stroke={ink} strokeWidth={7} /><path d="M -24 -1000 L 0 -1100 L 24 -1000 Z" fill={dk('#9aa3a8')} stroke={ink} strokeWidth={8} strokeLinejoin="round" /></g>}
        {prop && pose === 'hold' && <g transform="translate(8,-470)">{prop}</g>}{arm(ar, 'R')}{prop && pose === 'give' && <g transform={`translate(${ar[2][0] + 34},${ar[2][1] - 14})`}>{prop}</g>}
        <g transform={`translate(${g * 8},${-up * 10}) translate(0,-610) scale(${hs}) rotate(${tilt}) translate(0,610)`}>
          <ellipse cx={-w + 14} cy={-742} rx={38} ry={50} fill={skin} stroke={ink} strokeWidth={sw} />
          <path d={headPath(P)} fill={skin} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          {L0.hair !== 'none' && <path d={capD} fill={hc} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />}
          {L0.hair === 'wild' && <g fill={hc} stroke={ink} strokeWidth={9}>{Array.from({length: 9}).map((_, i) => { const a = Math.PI * (1.02 + i * 0.117); return <path key={i} transform={`translate(${-6 + Math.cos(a) * w * 0.98},${-800 + Math.sin(a) * (P.top + 6)}) rotate(${(a * 180) / Math.PI + 90 + Math.sin(f / 17 + i) * 3})`} d="M -44 20 Q -20 -30 4 -62 Q 26 -26 46 20 Z" strokeLinejoin="round" />; })}<path d={capD} stroke="none" /></g>}
          {L0.hair === 'tail' && <><circle cx={-w * 0.55} cy={t - 30} r={56} fill={hc} stroke={ink} strokeWidth={sw} /><path d={capD} fill={hc} stroke="none" /></>}
          {L0.hair === 'braids' && [-w + 4, w - 8].map((bx, i) => <g key={i} fill={hc} stroke={ink} strokeWidth={9}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={bx + Math.sin(f / 20 + k) * 3 * k} cy={-700 + k * 46} rx={27 - k * 3} ry={27} />)}</g>)}
          <g transform={`translate(${g * 12},${-up * 22})`}>
            {muzzle && <ellipse cx={nx - 2} cy={-668} rx={92} ry={46} fill={sh(skin, 1.13)} />}
            {P.ridge > 0 && <path d={`M -92 -786 Q -84 ${-812 - P.ridge * 0.7} -8 ${-806 - P.ridge * 0.4} Q ${nx} ${-792 - P.ridge * 0.35} ${nx + 48} ${-806 - P.ridge * 0.4} Q ${nx + 126} ${-812 - P.ridge * 0.7} ${nx + 130} -786 Q ${nx + 66} -794 ${nx} -782 Q -30 -794 -92 -786 Z`} fill={sh(skin, 1.1)} stroke={ink} strokeWidth={8} strokeLinejoin="round" />}
            {[-26, 102].map((ex, i) => { const bad = L0.blind && i === 1; return <g key={i}><rect x={ex - 46} y={P.ridge ? -826 - P.ridge * 0.2 : -822} width={92} height={P.ridge ? 17 : 18} rx={9} fill={L0.old ? dk('#a39c92') : hc} stroke={L0.k === 'sap' ? 'none' : ink} strokeWidth={0} transform={`rotate(${i ? 5 : -5},${ex},-816) translate(0,${wide ? -14 : 0})`} />{bad ? <path d={`M ${ex - 20} -746 Q ${ex} -734 ${ex + 20} -748 M ${ex + 26} -800 L ${ex - 14} -704`} fill="none" stroke={ink} strokeWidth={8} strokeLinecap="round" /> : <rect x={ex - 10} y={eyY} width={wide ? 23 : 20} height={(eyH + (wide ? 8 : 0)) * bl} rx={10} fill={ink} transform={`translate(0,${((1 - bl) * eyH) / 2})`} />}{!bad && bl > 0.5 && <circle cx={ex + 3} cy={eyY + 14} r={4.5} fill="#fff" opacity={0.85} />}</g>; })}
            {L0.paint && <path d="M -72 -712 h 46 M -66 -694 h 36 M 108 -712 h 46 M 112 -694 h 36" stroke={dk(L0.paint)} strokeWidth={9} strokeLinecap="round" />}
            {!L0.paint && <><ellipse cx={-66} cy={-700} rx={26} ry={14} fill="#e0604a" opacity={0.32} /><ellipse cx={148} cy={-700} rx={22} ry={13} fill="#e0604a" opacity={0.32} /></>}
            {L0.beard && <path d={`M ${-P.jw * 0.86} -696 Q ${-P.jw * 0.5} ${-584 + P.chin} 24 ${-566 + P.chin} Q ${P.jw * 0.8} ${-580 + P.chin} ${P.jw + 22} -704 Q ${nx + 70} -668 ${nx + 44} -690 Q ${nx} -704 ${nx - 44} -690 Q -60 -660 ${-P.jw * 0.86} -696 Z`} fill={hc} stroke={ink} strokeWidth={8} strokeLinejoin="round" />}
            {nh > 40 ? <path d={`M ${nx - 13} -772 Q ${nx - 20} -730 ${nx - nw} -712 Q ${nx - nw - 6} -686 ${nx - 12} -692 Q ${nx} -684 ${nx + 12} -692 Q ${nx + nw + 6} -686 ${nx + nw} -712 Q ${nx + 20} -730 ${nx + 13} -772`} fill={mix(skin, dk('#d8604a'), 0.2)} stroke={ink} strokeWidth={8} strokeLinejoin="round" /> : <ellipse cx={nx} cy={-716} rx={nw} ry={nh * 0.9} fill={mix(skin, dk('#d8604a'), 0.34)} stroke={P.ridge ? ink : 'none'} strokeWidth={7} />}
            {(() => { const my = -660, mw = P.ridge ? 32 : 24; return mouth === 'smile' ? <path d={`M ${nx - mw} ${my - 6} Q ${nx} ${my + 20} ${nx + mw} ${my - 6}`} fill="none" stroke={ink} strokeWidth={8} strokeLinecap="round" /> : mouth === 'grin' ? <path d={`M ${nx - mw - 6} ${my - 10} Q ${nx} ${my + 34} ${nx + mw + 6} ${my - 10} Z`} fill="#fff" stroke={ink} strokeWidth={7} strokeLinejoin="round" /> : mouth === 'o' ? <ellipse cx={nx} cy={my} rx={14} ry={17} fill="#4a1e1e" stroke={ink} strokeWidth={7} /> : mouth === 'frown' ? <path d={`M ${nx - mw} ${my + 8} Q ${nx} ${my - 14} ${nx + mw} ${my + 8}`} fill="none" stroke={ink} strokeWidth={8} strokeLinecap="round" /> : <path d={`M ${nx - mw * 0.8} ${my} H ${nx + mw * 0.8}`} fill="none" stroke={ink} strokeWidth={8} strokeLinecap="round" />; })()}
            {L0.old && <path d={`M -78 -734 q -12 10 -18 22 M ${nx + 118} -734 q 10 10 14 22 M ${nx - 56} -690 q -8 14 -6 26`} fill="none" stroke={ink} strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />}
          </g>
        </g>
      </g>
    </g>
  );
};

/** front-facing skull with the species' proportions; centre ≈ (0,0), about 400 units wide at s=1 */
export const Skull: React.FC<{k: HK; x: number; y: number; s?: number; c?: string; teeth?: number; o?: number; glow?: number}> = ({k, x, y, s = 1, c = '#e9dcc0', teeth = 8, o = 1, glow = 0}) => { const p = S[k]; if (o <= 0) return null; const d = sh(c, 0.72); return (
  <g transform={`translate(${x},${y}) scale(${s}) translate(0,790)`} opacity={o}>
    {glow > 0 && <circle cx={0} cy={-790} r={330} fill="#ffd27a" opacity={glow * 0.16} />}
    <path d={headPath({...p, jw: p.jw + 6})} fill={c} stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d={`M ${-p.w + 26} -780 C ${-p.w + 22} ${-800 - p.top * 0.7} -90 ${-790 - p.top} -30 ${-786 - p.top}`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={16} strokeLinecap="round" />
    <path d={`M 60 ${-796 - p.top} l 14 34 l -20 26 l 22 30`} fill="none" stroke={d} strokeWidth={6} />
    {[-72, 72].map((ex, i) => <path key={i} d={`M ${ex - 50} -768 Q ${ex - 46} -806 ${ex} -806 Q ${ex + 46} -806 ${ex + 50} -768 Q ${ex + 40} -712 ${ex} -712 Q ${ex - 42} -712 ${ex - 50} -768 Z`} fill="#241a16" stroke={INK} strokeWidth={8} />)}
    <path d={`M -140 -800 Q -76 ${-822 - p.ridge * 1.1} 0 ${-802 - p.ridge * 0.3} Q 76 ${-822 - p.ridge * 1.1} 140 -800 Q 76 ${-812} 0 -790 Q -76 -812 -140 -800 Z`} fill={sh(c, 1.12)} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M 0 -748 L ${-p.nose[0] * 0.55 - 10} -694 Q 0 -682 ${p.nose[0] * 0.55 + 10} -694 Z`} fill="#241a16" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M ${-p.jw * 0.62} -668 Q 0 -652 ${p.jw * 0.62} -668 L ${p.jw * 0.54} -628 Q 0 -616 ${-p.jw * 0.54} -628 Z`} fill={d} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {Array.from({length: 8}).map((_, i) => (i < teeth ? <rect key={i} x={-p.jw * 0.56 + (i * p.jw * 1.12) / 8 + 2} y={-664 + Math.sin((i / 7) * Math.PI) * 9} width={(p.jw * 1.12) / 8 - 5} height={34} rx={5} fill="#fbf6e6" stroke={INK} strokeWidth={5} /> : null))}
  </g>); };

/** little living flame with smoke when it dies (k 1 = burning, 0 = out) */
export const Flame: React.FC<{x: number; y: number; s?: number; k?: number; c?: string; seed?: number; logs?: boolean; ember?: number}> = ({x, y, s = 1, k = 1, c = '#ff8a22', seed = 0, logs = true, ember = 0}) => { const f = useCurrentFrame() + seed * 29; const w = Math.sin(f / 3.4) * 5 + Math.sin(f / 1.9) * 3; const kk = Math.max(0, k); return (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {kk > 0.02 && <circle cx={0} cy={-34} r={92 + w} fill={c} opacity={0.16 * kk} />}
    {logs && <g stroke={INK} strokeWidth={5}><rect x={-40} y={-8} width={80} height={15} rx={7} fill="#6b4428" transform="rotate(12)" /><rect x={-40} y={-8} width={80} height={15} rx={7} fill="#563520" transform="rotate(-12)" /></g>}
    {kk > 0.02 && <g transform={`scale(${0.55 + 0.45 * kk},${kk})`}><path d={`M -30 -4 Q -36 -46 ${-6 + w * 0.6} -78 Q ${w} -92 ${4 + w} -106 Q ${22 + w * 0.5} -58 32 -4 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={`M -17 -4 Q -18 -32 ${w * 0.4} -62 Q 18 -32 18 -4 Z`} fill="#ffd75e" /></g>}
    {kk < 0.98 && ember > 0 && <ellipse cx={0} cy={-6} rx={26} ry={8} fill="#ff5a1a" opacity={ember * (0.6 + 0.4 * Math.sin(f / 8))} />}
    {kk < 0.5 && ember < 1 && [0, 1, 2].map((i) => { const l = ((f * 0.9 + i * 24) % 72) / 72; return <circle key={i} cx={Math.sin(f / 13 + i * 2) * 12 * l * 2} cy={-14 - l * 96} r={6 + l * 13} fill="#c9ccd6" opacity={(1 - l) * 0.34 * (1 - kk)} />; })}
  </g>); };

// ------------------------------------------------------------------ animals
export const Stego: React.FC<{x: number; y: number; s?: number; flip?: boolean; walk?: number; seed?: number; o?: number; c?: string; sad?: boolean}> = ({x, y, s = 1, flip, walk = 0, seed = 0, o = 1, c = '#8d8a86', sad}) => { const f = useCurrentFrame() + seed * 31; const p = f * 0.17; const tr = Math.sin(f / 19) * 12; const l = (hx: number, q: number) => { const a = walk ? Math.sin(p + q) * 24 : 0; return <path key={hx} d={`M ${hx - 34} -130 L ${hx - 32 + a} -6 Q ${hx + a} 6 ${hx + 32 + a} -6 L ${hx + 36} -130 Z`} fill={q > 3 ? sh(c, 0.75) : c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />; }; return (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}><ellipse rx={230} ry={18} fill="rgba(0,0,0,0.25)" />{l(-90, 4)}{l(110, 5.5)}
    <path d="M -206 -210 Q -232 -170 -214 -120" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M -204 -150 Q -226 -330 -30 -340 Q 150 -346 190 -240 Q 206 -120 120 -112 L -130 -108 Q -196 -108 -204 -150 Z" fill={c} stroke={INK} strokeWidth={10} strokeLinejoin="round" />{l(-140, 0)}{l(60, 1.6)}
    <path d={`M 236 -230 Q ${300 + tr} -190 ${286 + tr} -90 Q ${282 + tr} -30 ${326 + tr} -34`} fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" /><path d={`M 236 -230 Q ${300 + tr} -190 ${286 + tr} -90 Q ${282 + tr} -30 ${326 + tr} -34`} fill="none" stroke={c} strokeWidth={38} strokeLinecap="round" />
    <path d="M 120 -300 Q 150 -384 230 -368 Q 306 -350 286 -250 Q 268 -190 200 -196 Q 130 -210 120 -300 Z" fill={c} stroke={INK} strokeWidth={10} /><path d="M 246 -200 Q 350 -170 440 -236" fill="none" stroke={INK} strokeWidth={32} strokeLinecap="round" /><path d="M 246 -200 Q 350 -170 440 -236" fill="none" stroke="#f6ecd2" strokeWidth={17} strokeLinecap="round" /><path d="M 128 -330 Q 74 -340 76 -260 Q 90 -214 146 -246 Z" fill={sh(c, 0.86)} stroke={INK} strokeWidth={9} /><circle cx={236} cy={-292} r={9} fill={INK} />{sad && <path d="M 218 -312 l 32 10" stroke={INK} strokeWidth={8} strokeLinecap="round" />}</g>); };
export const Komodo: React.FC<{x: number; y: number; s?: number; flip?: boolean; walk?: number; seed?: number; o?: number}> = ({x, y, s = 1, flip, walk = 0, seed = 0, o = 1}) => { const f = useCurrentFrame() + seed * 19; const w = Math.sin(f / 9) * (walk ? 14 : 5); const tg = f % 74 < 16; const c = '#6d6a4c'; return (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}><ellipse rx={300} ry={16} fill="rgba(0,0,0,0.25)" />{[-90, 110].map((lx, i) => <path key={i} d={`M ${lx} -60 L ${lx - 30 + (i ? w : -w)} -6 h 46 L ${lx + 34} -56 Z`} fill={sh(c, 0.72)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
    <path d={`M -170 -84 Q -330 ${-70 + w} -470 ${-24 + w * 1.6} Q -320 -20 -160 -40 Q 60 -12 170 -44 Q 230 -50 262 -70 Q 350 -66 372 -96 Q 366 -134 268 -138 Q 210 -120 150 -120 Q -20 -146 -170 -84 Z`} fill={c} stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M -140 -76 q 40 -20 80 -20 M -20 -100 q 50 -8 90 0 M 110 -104 q 40 0 70 -8" stroke={sh(c, 0.6)} strokeWidth={8} fill="none" strokeLinecap="round" />{[-60, 150].map((lx, i) => <path key={i} d={`M ${lx} -62 L ${lx + 10 + (i ? -w : w)} -4 h 56 L ${lx + 44} -58 Z`} fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
    <circle cx={304} cy={-116} r={8} fill="#ffd75e" stroke={INK} strokeWidth={5} /><path d="M 300 -84 H 366" stroke={INK} strokeWidth={6} />{tg && <path d="M 370 -92 q 40 0 58 -12 m -20 8 q 14 6 20 16" stroke="#e4576b" strokeWidth={7} fill="none" strokeLinecap="round" />}</g>); };
export const Stork: React.FC<{x: number; y: number; s?: number; flip?: boolean; seed?: number; o?: number}> = ({x, y, s = 1, flip, seed = 0, o = 1}) => { const f = useCurrentFrame() + seed * 23; const n = Math.sin(f / 21) * 8; return (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}><ellipse rx={90} ry={12} fill="rgba(0,0,0,0.25)" /><path d="M -14 -230 L -20 -120 L -14 -4 h 34 M 26 -230 L 34 -120 L 30 -4 h 34" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -140 -250 Q -120 -390 20 -400 Q 90 -396 84 -320 Q 60 -220 -40 -218 Z" fill="#3c4652" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M -10 -226 Q 74 -230 84 -326 Q 40 -290 -10 -226 Z" fill="#f2f0ea" stroke={INK} strokeWidth={7} /><path d={`M 60 -370 Q ${110 + n} -430 ${74 + n} -510`} fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" /><path d={`M 60 -370 Q ${110 + n} -430 ${74 + n} -510`} fill="none" stroke="#e8a58a" strokeWidth={28} strokeLinecap="round" />
    <g transform={`translate(${74 + n},-524) rotate(${n * 0.6})`}><path d="M 22 -20 L 184 34 L 20 26 Z" fill="#cfae6e" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><circle r={36} fill="#e8a58a" stroke={INK} strokeWidth={9} /><circle cx={12} cy={-6} r={6} fill={INK} /></g></g>); };

// ------------------------------------------------------------------ backdrops (full frame, HTML)
const Full: React.FC<{children: React.ReactNode}> = ({children}) => <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
const Acacia: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#6f8a3c'}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -10 0 Q 0 -120 -60 -210 M 0 -110 Q 20 -170 80 -216" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M -10 0 Q 0 -120 -60 -210 M 0 -110 Q 20 -170 80 -216" fill="none" stroke="#6b4a30" strokeWidth={13} strokeLinecap="round" /><path d="M -210 -200 Q -180 -280 -40 -286 Q 130 -300 210 -216 Q 100 -190 -10 -204 Q -120 -186 -210 -200 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g>;
/** warm grassland. g = 0 dry grass … 1 lush; t = 0 day, 1 sunset */
export const Savanna: React.FC<{px?: number; g?: number; t?: number; trees?: boolean; children?: React.ReactNode; hz?: number}> = ({px = 0, g = 0, t = 0, trees = true, children, hz = 640}) => { const f = useCurrentFrame(); const a = mix('#7cc3e6', '#d8583a', t), b = mix('#fdeec2', '#ffc46a', t), gr = mix(mix('#d9b562', '#7fae52', g), '#8a5230', t * 0.6); return (
  <AbsoluteFill style={{background: `linear-gradient(180deg,${a},${b} 62%)`}}><Full>
    <circle cx={1440 - px * 0.05} cy={hz - 330 + t * 230} r={92} fill="#fff3bf" opacity={0.95} /><circle cx={1440 - px * 0.05} cy={hz - 330 + t * 230} r={190} fill="#fff3bf" opacity={0.2} />
    {[0, 1, 2, 3].map((i) => { const x = ((i * 620 + f * 0.4 - px * 0.1) % 2500) - 280; return <g key={i} fill="#fff" opacity={0.6}><ellipse cx={x} cy={170 + (i % 2) * 90} rx={130} ry={26} /><ellipse cx={x + 30} cy={150 + (i % 2) * 90} rx={70} ry={30} /></g>; })}
    <g transform={`translate(${-px * 0.2},0)`}><path d={`M -400 ${hz + 20} Q -60 ${hz - 110} 300 ${hz} Q 560 ${hz - 170} 900 ${hz - 10} Q 1240 ${hz - 120} 1560 ${hz} Q 1900 ${hz - 130} 2600 ${hz + 10} V 1100 H -400 Z`} fill={mix(gr, '#8c7aa0', 0.55)} /></g>
    <g transform={`translate(${-px * 0.5},0)`}><path d={`M -400 ${hz + 40} Q 500 ${hz - 30} 1300 ${hz + 34} T 3400 ${hz + 20} V 1100 H -400 Z`} fill={mix(gr, '#6b5a3a', 0.24)} stroke={INK} strokeWidth={5} strokeOpacity={0.4} />{trees && [120, 760, 1510, 2200, 2900].map((x, i) => <Acacia key={i} x={x} y={hz + 34} s={0.62 + (i % 3) * 0.16} c={mix('#7c8c3e', '#3f7a3a', g)} />)}</g>
    <g transform={`translate(${-px},0)`}><path d={`M -800 ${hz + 150} Q 400 ${hz + 100} 1400 ${hz + 146} T 5000 ${hz + 130} V 1300 H -800 Z`} fill={gr} stroke={INK} strokeWidth={7} />{Array.from({length: 46}).map((_, i) => { const x = -500 + random('sg' + i) * 4600, y = hz + 180 + random('sy' + i) * 300; const w = Math.sin(f / 20 + x / 90) * 6; return <path key={i} d={`M ${x - 12} ${y} q ${-4 + w} -22 ${-8 + w} -40 M ${x} ${y} q ${w} -26 ${w} -50 M ${x + 12} ${y} q ${6 + w} -20 ${10 + w} -38`} stroke={sh(gr, 0.72)} strokeWidth={6} strokeLinecap="round" fill="none" />; })}{children}</g>
  </Full></AbsoluteFill>); };

const Leaf: React.FC<{x: number; y: number; s: number; r: number; c: string}> = ({x, y, s, r, c}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M 0 0 Q -90 -130 0 -340 Q 90 -130 0 0 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M 0 -20 V -290 M 0 -90 l -38 -46 M 0 -90 l 38 -46 M 0 -170 l -34 -44 M 0 -170 l 34 -44" stroke={sh(c, 0.66)} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
/** dense rainforest: k = 0..1 growth */
export const Jungle: React.FC<{k?: number; px?: number; rain?: number; front?: boolean; children?: React.ReactNode; night?: number}> = ({k = 1, px = 0, rain = 0, front = true, children, night = 0}) => { const f = useCurrentFrame(); const c = (h: string) => mix(h, '#07121a', night); return (
  <AbsoluteFill style={{background: `linear-gradient(180deg,${c('#a9d8a0')},${c('#3c7a50')})`}}><Full>
    <g transform={`translate(${-px * 0.3},0)`}>{Array.from({length: 13}).map((_, i) => { const x = -160 + i * 190 + random('jt' + i) * 60, w = 44 + random('jw' + i) * 40; const h = 1080 * Math.min(1, k * 1.3 - i * 0.02); return <g key={i}><rect x={x} y={900 - h} width={w} height={h} fill={c(i % 2 ? '#4f8a5a' : '#457c52')} /></g>; })}</g>
    <g transform={`translate(${-px * 0.6},0)`}>{Array.from({length: 8}).map((_, i) => { const x = -120 + i * 300 + random('jk' + i) * 90; return <g key={i} transform={`translate(${x},880) scale(1,${Math.min(1, Math.max(0.01, k * 1.2 - (i % 3) * 0.08))})`}><path d="M -44 0 Q -20 -120 -26 -900 H 34 Q 28 -120 60 0 Z" fill={c('#5a4632')} stroke={INK} strokeWidth={8} /><path d={`M 40 -800 Q ${90 + Math.sin(f / 30 + i) * 14} -560 52 -330`} fill="none" stroke={c('#2f6a3c')} strokeWidth={13} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((j) => <Leaf key={j} x={0} y={-700 - j * 26} s={0.8} r={-110 + j * 55 + Math.sin(f / 28 + i + j) * 3} c={c(j % 2 ? '#3f9a4c' : '#5fb356')} />)}</g>; })}</g>
    <path d="M -20 880 Q 500 840 1000 876 T 1940 866 V 1100 H -20 Z" fill={c('#5d8a48')} stroke={INK} strokeWidth={8} />
    <g transform={`translate(${-px},0)`}>{children}</g>
    {front && <g transform={`translate(${-px * 1.4},0)`}>{Array.from({length: 11}).map((_, i) => <Leaf key={i} x={-60 + i * 230} y={1130} s={(0.62 + random('jf' + i) * 0.5) * Math.min(1, k * 1.1)} r={-38 + random('jr' + i) * 76 + Math.sin(f / 24 + i) * 3} c={c(i % 2 ? '#2f7a40' : '#3f9048')} />)}</g>}
    {rain > 0 && Array.from({length: 70}).map((_, i) => { const x = random('rx' + i) * 2000, y = ((random('ry' + i) * 1100 + f * 34) % 1200) - 80; return <path key={i} d={`M ${x} ${y} l -10 46`} stroke="#e4f4ff" strokeWidth={4} opacity={0.5 * rain} strokeLinecap="round" />; })}
  </Full></AbsoluteFill>); };

/** tropical island shore; dry = 0..1 turns the hills brown and shrinks the river */
export const Shore: React.FC<{dry?: number; px?: number; dusk?: number; children?: React.ReactNode; river?: boolean}> = ({dry = 0, px = 0, dusk = 0, children, river = false}) => { const f = useCurrentFrame(); const gr = mix('#6fb35a', '#c29a56', dry); return (
  <AbsoluteFill style={{background: `linear-gradient(180deg,${mix(mix('#58b6e6', '#dfa35a', dry * 0.7), '#3a2a5e', dusk)},${mix(mix('#def3f4', '#f7dfa8', dry), '#ff9a5a', dusk)} 60%)`}}><Full>
    <circle cx={420} cy={230 + dusk * 300} r={86 + dry * 24} fill={mix('#fff3bf', '#ff9f4a', Math.max(dry * 0.5, dusk))} /><path d={`M 1000 660 L 1360 270 Q 1410 240 1460 280 L 1840 660 Z`} fill={mix('#7f97a4', '#a07a66', dry)} stroke={INK} strokeWidth={7} strokeOpacity={0.5} /><path d={`M 1382 256 q 20 ${-60 + Math.sin(f / 30) * 6} 60 -80 q 60 -20 70 -70`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={34} strokeLinecap="round" />
    <rect x={-20} y={600} width={1960} height={130} fill={mix('#2f9ac0', '#4a5a90', dusk)} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${((i * 320 + f * 0.8) % 2200) - 140} ${630 + (i % 3) * 28} q 30 -14 60 0 q 30 14 60 0`} stroke="#fff" strokeOpacity={0.55} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <g transform={`translate(${-px * 0.5},0)`}><path d="M -200 760 Q 200 640 560 716 Q 900 640 1240 720 Q 1600 650 2400 730 V 1100 H -200 Z" fill={mix(gr, '#4a6a5a', 0.3)} stroke={INK} strokeWidth={6} />{[150, 640, 1130, 1700, 2100].map((x, i) => <g key={i} transform={`translate(${x},${730 - (i % 2) * 24}) scale(${0.62 + (i % 3) * 0.12})`}><path d="M 0 0 Q 24 -150 -10 -290" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 0 0 Q 24 -150 -10 -290" fill="none" stroke="#8a6a48" strokeWidth={20} strokeLinecap="round" />{[0, 1, 2, 3, 4, 5].map((j) => <Leaf key={j} x={-10} y={-290} s={0.55} r={-120 + j * 48 + Math.sin(f / 26 + i + j) * 4} c={mix('#3f9a4c', '#b08a44', dry)} />)}</g>)}</g>
    <g transform={`translate(${-px},0)`}><path d="M -600 850 Q 300 790 1000 836 T 3000 820 V 1200 H -600 Z" fill={gr} stroke={INK} strokeWidth={8} />{river && <path d={`M 1240 820 Q ${1100 - (1 - dry) * 80} 900 ${880 - (1 - dry) * 190} 1100 H ${1010 + (1 - dry) * 190} Q ${1180 + (1 - dry) * 60} 900 1290 820 Z`} fill={mix('#3aa6d0', '#a98a5a', Math.max(0, dry * 1.4 - 0.5))} stroke={INK} strokeWidth={7} />}{dry > 0.4 && Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${random('cx' + i) * 2100} ${890 + random('cy' + i) * 170} l 30 14 l 12 26 m -12 -26 l 34 -8`} stroke={INK} strokeOpacity={0.5 * (dry - 0.4) * 1.6} strokeWidth={6} fill="none" strokeLinecap="round" />)}{children}</g>
  </Full></AbsoluteFill>); };

/** inside of a cave: opening = daylight hole size (0 = none) */
export const CaveIn: React.FC<{open?: number; ox?: number; c?: string; children?: React.ReactNode; lit?: number; stal?: boolean}> = ({open = 0, ox = 960, c = '#5a4a46', children, lit = 1, stal = true}) => { const cc = mix('#08080e', c, lit); return (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 60%,${cc},${mix(cc, '#000000', 0.65)} 80%)`}}><Full>
    {open > 0 && <><ellipse cx={ox} cy={520} rx={330 * open} ry={270 * open} fill="#dff0f6" stroke={INK} strokeWidth={8} /><ellipse cx={ox} cy={520} rx={520 * open} ry={420 * open} fill="#dff0f6" opacity={0.14} /></>}
    <path d="M -20 -20 H 1940 V 220 Q 1840 300 1760 200 Q 1640 330 1500 210 Q 1380 280 1240 190 Q 1090 270 960 190 Q 820 290 660 200 Q 520 300 380 196 Q 240 310 130 210 Q 60 300 -20 240 Z" fill={mix(cc, '#000000', 0.4)} stroke={INK} strokeWidth={9} />{stal && [120, 330, 540, 800, 1130, 1370, 1610, 1800].map((x, i) => <path key={i} d={`M ${x - 36} 190 Q ${x - 10} ${300 + (i % 3) * 50} ${x} ${370 + (i % 3) * 70} Q ${x + 12} ${300 + (i % 3) * 50} ${x + 36} 190 Z`} fill={mix(cc, '#e8d8c0', 0.14)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
    <path d="M -20 870 Q 300 810 640 856 T 1300 846 T 1940 860 V 1100 H -20 Z" fill={mix(cc, '#c8a888', 0.16)} stroke={INK} strokeWidth={9} />{stal && [60, 260, 1690, 1870].map((x, i) => <path key={i} d={`M ${x - 46} 880 Q ${x - 14} ${760 - i * 14} ${x} ${660 + (i % 2) * 70} Q ${x + 14} ${760 - i * 10} ${x + 46} 880 Z`} fill={mix(cc, '#e8d8c0', 0.2)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
    {children}
  </Full></AbsoluteFill>); };

export const Bead: React.FC<{x: number; y: number; r?: number; rot?: number; c?: string}> = ({x, y, r = 40, rot = 0, c = '#f2e6cc'}) => <g transform={`translate(${x},${y}) rotate(${rot})`}><circle r={r} fill={c} stroke={INK} strokeWidth={r * 0.13 + 2} /><path d={`M ${-r * 0.62} ${-r * 0.3} Q ${-r * 0.3} ${-r * 0.72} ${r * 0.2} ${-r * 0.68}`} fill="none" stroke="#fff" strokeWidth={r * 0.12} strokeLinecap="round" /><circle r={r * 0.24} fill="#3a2a20" stroke={INK} strokeWidth={r * 0.08 + 1} /></g>;

/** six-fires HUD (top centre) */
export const FiresHud: React.FC<{items: {k: HK; label: string; out?: number; last?: string}[]; o: number; frame: number; embers?: number}> = ({items, o, frame, embers = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}><svg width="1920" height="150" style={{overflow: 'visible'}}><rect x={600} y={22} width={720} height={106} rx={24} fill="rgba(6,9,16,0.62)" stroke="rgba(255,255,255,0.14)" strokeWidth={2} />
    {items.map((it, i) => { const k = it.out === undefined ? 1 : 1 - ramp(frame, it.out, it.out + 40); const x = 660 + i * 120; return <g key={i}><Flame x={x} y={88} s={0.5} k={k} seed={i} c={it.k === 'sap' ? '#ff9a22' : '#ff7a3a'} ember={embers} /><text x={x} y={117} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={13.5} letterSpacing={0.6} fill={k > 0.5 ? '#fff' : embers > 0 ? '#ffb07a' : '#7d879a'}>{k > 0.5 ? it.label : it.last ?? it.label}</text></g>; })}
  </svg></div>);
