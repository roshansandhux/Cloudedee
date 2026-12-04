// fin19 Shorts kit: gold-crash parables (one gold bar / three vaults). Reuses fin17 rig helpers; new looks + props. Fictional characters only.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Look2} from '../../styles/stickstory/rig2';
import {FINN, RUTH, TYLER, INK, GOLD, G, RED} from '../fin17-us-debt/kit';
import L1 from './fin19s1_lines.json';
import E1 from './fin19s1_env.json';
import L2 from './fin19s2_lines.json';
import E2 from './fin19s2_env.json';
export {Who, useTalkT, mkT, Badge, INK, GOLD, G, RED} from '../fin17-us-debt/kit';
export {Moth} from '../fin14-gold/kit';
export type Track = {duration: number; lines: {id: string; who: string; t: number; t2: number; text: string}[]; env: number[]};
const mk = (l: any, e: any): Track => ({duration: l.duration, lines: l.lines, env: e.v});
export const SHORT1 = mk(L1, E1), SHORT2 = mk(L2, E2);

// fin19 looks: Finn maroon puffer + mustard tee; Tyler lime; Ruth lilac
export const FINN19: Look2 = {...FINN, hoodie: ['#8a2a3a', '#561622', '#c8586a'], outfit: 'jacket', shirt: '#e8b030'};
export const TYLER19: Look2 = {...TYLER, hoodie: ['#8ac83a', '#56861a', '#c2f07a'], print: '#f4ffe0'};
export const RUTH19: Look2 = {...RUTH, hoodie: ['#9a7ac8', '#64488e', '#cdb4f0']};

const GD = ['#ffe27a', '#f2b51e', '#9a6a08'];
/** gold bar (trapezoid ingot) */
export const Bar: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={o}>
  <path d="M-70,30 L-50,-22 L50,-22 L70,30Z" fill={GD[1]} /><path d="M-50,-22 L-38,-34 L38,-34 L50,-22Z" fill={GD[0]} /><path d="M50,-22 L38,-34 L56,18 L70,30Z" fill={GD[2]} strokeWidth={3} />
  <text y={14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={22} fill={GD[2]} stroke="none">999.9</text></g>;
/** a pile of bars (n bars, pyramid) */
export const Pile: React.FC<{x: number; y: number; n: number; s?: number}> = ({x, y, n, s = 1}) => { const out: React.ReactNode[] = []; let row = 0, k = 0;
  while (k < n) { const w = Math.max(1, 6 - row); for (let i = 0; i < w && k < n; i++, k++) out.push(<Bar key={k} x={(i - (w - 1) / 2) * 128} y={-row * 56} />); row++; }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{out}</g>; };
export const Taco: React.FC<{x: number; y: number; s?: number; r?: number; wrapper?: boolean}> = ({x, y, s = 1, r = 0, wrapper}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={5}>
  {wrapper ? <path d="M-70,20 Q-40,-30 0,0 Q30,-40 70,10 Q40,40 0,30 Q-40,50 -70,20Z" fill="#e8e2d2" /> : <g><path d="M-80,30 A80,80 0 0 1 80,30Z" fill="#f2c25a" /><path d="M-64,26 Q-40,-20 0,-30 Q40,-20 64,26" fill="none" stroke="#5ac83a" strokeWidth={14} /><circle cx={-20} cy={-6} r={10} fill={RED} /><circle cx={24} cy={-4} r={10} fill={RED} /></g>}</g>;
export const Drawer: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
  <rect x={-170} y={-120} width={340} height={240} rx={10} fill="#a8703a" /><rect x={-150} y={-100} width={300} height={90} rx={6} fill="#8a5628" />
  <g transform={`translate(0 ${30 + open * 60})`}><rect x={-160} y={-40} width={320} height={110} rx={8} fill="#c48a4a" /><path d="M-120,-40 q20,-50 50,-20 q10,-40 50,-10 q20,-45 60,-5" fill="#ff8ab0" strokeWidth={4} /><Bar x={40} y={-44} s={0.7} /><circle cy={20} r={10} fill="#e8d8a8" /></g></g>;
/** round bank-vault door; content: 'usd' | 'gold' | 'empty' */
export const Vault: React.FC<{x: number; y: number; s?: number; label: string; c?: string; spin?: number; glow?: string}> = ({x, y, s = 1, label, c = '#8a96a8', spin = 0, glow}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} style={glow ? {filter: `drop-shadow(0 0 26px ${glow})`} : undefined}>
  <rect x={-150} y={-150} width={300} height={300} rx={26} fill="#3a4250" /><circle r={128} fill={c} /><circle r={100} fill="#aeb8c8" strokeWidth={5} />
  <g transform={`rotate(${spin})`}>{[0, 60, 120].map((a) => <line key={a} x1={-70} x2={70} transform={`rotate(${a})`} strokeWidth={12} strokeLinecap="round" />)}<circle r={22} fill={GOLD} /></g>
  <text y={210} textAnchor="middle" fontFamily="Anton, Impact" fontSize={58} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">{label}</text></g>;
export const Basket: React.FC<{x: number; y: number; s?: number; eggs?: number; egg?: string; wob?: number}> = ({x, y, s = 1, eggs = 5, egg = '#fff6e6', wob = 0}) => { const {s: sec} = useSec(); const r = Math.sin(sec * 9) * wob;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={5}>
    {Array.from({length: eggs}, (_, i) => <ellipse key={i} cx={(i - (eggs - 1) / 2) * 34} cy={-24 - (i % 2) * 14} rx={20} ry={26} fill={egg} />)}
    <path d="M-100,-20 L100,-20 L76,60 L-76,60Z" fill="#c8964a" />{[-50, 0, 50].map((u) => <line key={u} x1={u} y1={-20} x2={u * 0.76} y2={60} strokeWidth={3} />)}<path d="M-90,-20 Q0,-130 90,-20" fill="none" strokeWidth={9} /></g>; };
/** bold kinetic text for 9:16 */
export const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
/** pop-in wrapper */
export const Pop: React.FC<{t: number; t2?: number; children: React.ReactNode; from?: number}> = ({t, t2 = 1e9, children, from = 0.2}) => { const {s} = useSec(); if (s < t || s > t2) return null; const p = prog(s, t, 0.35, Easing.out(Easing.back(1.7)));
  return <g style={{transformBox: 'fill-box'}} opacity={Math.min(1, p * 2)} transform={`translate(0 ${(1 - p) * 80})`}>{children}</g>; };
export const SvgText: React.FC<{x: number; y: number; size?: number; c?: string; children: React.ReactNode; anchor?: 'middle' | 'start' | 'end'}> = ({x, y, size = 50, c = '#fff', children, anchor = 'middle'}) =>
  <text x={x} y={y} textAnchor={anchor} fontFamily="Anton, Impact" fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.12} paintOrder="stroke">{children}</text>;
export {S, prog, useSec};
