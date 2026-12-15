// Day One-style protagonist ("Self"): slim light-grey figure, clean lines, soft shading, no outline clutter.
// Three design variants for the owner to pick: 'minimal' (faceless-ish, dot eyes), 'hoodie' (hood up, hands in pockets), 'soft' (bigger head, brows + mouth).
import React from 'react';

export type Variant = 'minimal' | 'hoodie' | 'soft';
export type Pose = 'stand' | 'slump' | 'phone' | 'reach';
const SKIN = '#e9e7ee', SHADE = '#b9b6c4', DEEP = '#8d8a9b', EYE = '#141218', RED = '#ff2d3c';

const limb = (pts: [number, number][], w0: number, w1: number, c: string) => {
  // tapered limb from a polyline: draw as stroked path segments with decreasing width
  return pts.slice(1).map((p, i) => { const a = pts[i]; const w = w0 + (w1 - w0) * (i / Math.max(1, pts.length - 2));
    return <line key={i} x1={a[0]} y1={a[1]} x2={p[0]} y2={p[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />; });
};

export const Self: React.FC<{x: number; y: number; s?: number; v?: Variant; pose?: Pose; glow?: string; look?: number; blink?: boolean; mood?: 'calm' | 'tired' | 'afraid' | 'resolve'}> =
  ({x, y, s = 1, v = 'minimal', pose = 'stand', glow, look = 0, blink, mood = 'calm'}) => {
  const slump = pose === 'slump' || pose === 'phone';
  const headY = slump ? -372 : -400, headX = slump ? 14 : 0;
  const hr = v === 'soft' ? 62 : 50, hry = v === 'soft' ? 66 : 60;
  const shoulderY = slump ? -300 : -318;
  const id = `self-${v}-${Math.round(x)}`;
  // arms
  const armL: [number, number][] = pose === 'phone' ? [[-34, shoulderY + 8], [-30, -228], [2, -250]] : pose === 'reach' ? [[-34, shoulderY + 8], [-96, -320], [-150, -360]] : slump ? [[-34, shoulderY + 8], [-40, -220], [-34, -150]] : [[-36, shoulderY + 8], [-48, -228], [-50, -146]];
  const armR: [number, number][] = pose === 'phone' ? [[34, shoulderY + 8], [32, -228], [6, -254]] : slump ? [[34, shoulderY + 8], [42, -220], [38, -150]] : [[36, shoulderY + 8], [48, -228], [50, -146]];
  const eyeH = blink ? 1.5 : mood === 'tired' ? 4 : mood === 'afraid' ? 10 : 8;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs>
      <radialGradient id={`${id}-h`} cx="38%" cy="32%" r="75%"><stop offset="0%" stopColor="#fbfaff" /><stop offset="70%" stopColor={SKIN} /><stop offset="100%" stopColor={SHADE} /></radialGradient>
      <linearGradient id={`${id}-b`} x1="0" x2="1"><stop offset="0%" stopColor="#f6f5fa" /><stop offset="65%" stopColor={SKIN} /><stop offset="100%" stopColor={SHADE} /></linearGradient>
      <linearGradient id={`${id}-hd`} x1="0" x2="1"><stop offset="0%" stopColor="#5d5a68" /><stop offset="100%" stopColor="#3a3844" /></linearGradient>
      {glow && <radialGradient id={`${id}-g`}><stop offset="0%" stopColor={glow} stopOpacity="0.55" /><stop offset="100%" stopColor={glow} stopOpacity="0" /></radialGradient>}
    </defs>
    {glow && <ellipse cx={0} cy={-260} rx={260} ry={300} fill={`url(#${id}-g)`} />}
    {/* ground shadow */}
    <ellipse cx={0} cy={4} rx={70} ry={10} fill="#000" opacity={0.45} />
    {/* legs */}
    {limb([[-16, -150], [-20, -70], [-22, 0]], 22, 16, v === 'hoodie' ? '#4a4856' : SKIN)}
    {limb([[16, -150], [20, -70], [22, 0]], 22, 16, v === 'hoodie' ? '#43414e' : SHADE)}
    <ellipse cx={-30} cy={0} rx={20} ry={7} fill={v === 'hoodie' ? '#d8d6e0' : SKIN} /><ellipse cx={30} cy={0} rx={20} ry={7} fill={v === 'hoodie' ? '#c8c6d0' : SHADE} />
    {/* back arm */}
    {v !== 'hoodie' || pose !== 'stand' ? limb(armR, 18, 13, v === 'hoodie' ? '#4b4957' : SHADE) : null}
    {(v !== 'hoodie' || pose !== 'stand') && <circle cx={armR[armR.length - 1][0]} cy={armR[armR.length - 1][1]} r={10} fill={SHADE} />}
    {/* torso */}
    <g transform={slump ? 'rotate(5,0,-150)' : undefined}>
      {v === 'hoodie'
        ? <path d={`M-44,${shoulderY} Q0,${shoulderY - 18} 44,${shoulderY} L52,-140 Q0,-128 -52,-140 Z`} fill={`url(#${id}-hd)`} />
        : <path d={`M-38,${shoulderY} Q0,${shoulderY - 14} 38,${shoulderY} L30,-150 Q0,-140 -30,-150 Z`} fill={`url(#${id}-b)`} />}
      {v === 'hoodie' && pose === 'stand' && <path d="M-34,-196 Q0,-186 34,-196 L30,-162 Q0,-156 -30,-162 Z" fill="#33313c" />}
      {/* neck */}
      {v !== 'hoodie' && <rect x={-9} y={shoulderY - 26} width={18} height={30} rx={8} fill={SHADE} />}
    </g>
    {/* head */}
    <g transform={`translate(${headX},${headY}) rotate(${slump ? 10 : 0})`}>
      {v === 'hoodie' && <path d={`M${-hr - 16},20 Q${-hr - 18},${-hry - 22} 0,${-hry - 24} Q${hr + 18},${-hry - 22} ${hr + 16},20 Q${hr + 10},${hry + 30} 0,${hry + 34} Q${-hr - 10},${hry + 30} ${-hr - 16},20 Z`} fill="#4f4d5b" />}
      <ellipse cx={0} cy={0} rx={hr} ry={hry} fill={`url(#${id}-h)`} />
      {/* soft jaw shadow */}
      <ellipse cx={8} cy={hry * 0.55} rx={hr * 0.7} ry={hry * 0.25} fill={SHADE} opacity={0.16} />
      {/* eyes */}
      <ellipse cx={-17 + look * 6} cy={-4} rx={v === 'soft' ? 7 : 5.5} ry={eyeH} fill={EYE} />
      <ellipse cx={17 + look * 6} cy={-4} rx={v === 'soft' ? 7 : 5.5} ry={eyeH} fill={EYE} />
      {mood === 'tired' && <><path d="M-26,-10 L-8,-8" stroke={DEEP} strokeWidth={3} strokeLinecap="round" /><path d="M8,-8 L26,-10" stroke={DEEP} strokeWidth={3} strokeLinecap="round" /></>}
      {v === 'soft' && <><path d={mood === 'afraid' ? 'M-28,-26 Q-17,-34 -6,-24' : mood === 'resolve' ? 'M-28,-22 L-6,-18' : 'M-28,-24 Q-17,-30 -6,-25'} stroke={DEEP} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={mood === 'afraid' ? 'M6,-24 Q17,-34 28,-26' : mood === 'resolve' ? 'M6,-18 L28,-22' : 'M6,-25 Q17,-30 28,-24'} stroke={DEEP} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={mood === 'resolve' ? 'M-8,26 L10,26' : mood === 'calm' ? 'M-8,25 Q1,30 10,25' : 'M-8,28 Q1,23 10,28'} stroke={DEEP} strokeWidth={3.5} fill="none" strokeLinecap="round" /></>}
    </g>
    {/* front arm + phone */}
    {v !== 'hoodie' || pose !== 'stand' ? limb(armL, 19, 14, v === 'hoodie' ? '#5a5866' : SKIN) : null}
    {(v !== 'hoodie' || pose !== 'stand') && <circle cx={armL[armL.length - 1][0]} cy={armL[armL.length - 1][1]} r={11} fill={SKIN} />}
    {pose === 'phone' && <g transform="translate(4,-262) rotate(-12)"><rect x={-16} y={-28} width={32} height={54} rx={6} fill="#0d0d10" /><rect x={-13} y={-24} width={26} height={46} rx={4} fill={RED} /></g>}
  </g>;
};

// the internal enemy: a dark copy of Self with crimson eyes and a red rim
export const Shade: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <defs><radialGradient id="shade-g"><stop offset="0%" stopColor={RED} stopOpacity="0.35" /><stop offset="100%" stopColor={RED} stopOpacity="0" /></radialGradient></defs>
    <ellipse cx={0} cy={-260} rx={240} ry={320} fill="url(#shade-g)" />
    <path d="M-60,-318 Q0,-336 60,-318 L44,-150 L30,0 L-30,0 L-44,-150 Z" fill="#050407" stroke={RED} strokeWidth={2} strokeOpacity={0.6} />
    <ellipse cx={0} cy={-410} rx={58} ry={68} fill="#050407" stroke={RED} strokeWidth={2} strokeOpacity={0.6} />
    <path d="M-30,-416 L-8,-406" stroke={RED} strokeWidth={6} strokeLinecap="round" /><path d="M8,-406 L30,-416" stroke={RED} strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={-18} cy={-400} rx={6} ry={5} fill={RED} /><ellipse cx={18} cy={-400} rx={6} ry={5} fill={RED} />
  </g>;
