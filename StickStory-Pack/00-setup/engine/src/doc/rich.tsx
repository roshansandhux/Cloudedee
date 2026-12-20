// doc08 kit: the billionaire's world (estates, jet, superyacht cutaway, art, trucks, vault, liability tower, company boxes, luxury backdrops).
// Flat vector, thin INK outlines, soft gradients – all drawn in code.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01} from './lib';
import {INK, sh, Flames, Smoke} from './ins';
import type {PersonLook} from './Person';

export const GOLDL = '#d9b46a', CHAMP = '#f1dfb5', MARBLE = '#e9e4dc';

// ---------------------------------------------------------------- people (fictional)
export const JULIAN: PersonLook = {hair: 'side', hairColor: '#b9bcc4', outfit: 'suit', top: '#1f2a44', bottom: '#1a2236', accent: GOLDL, skin: '#e9b892'};
export const JULIAN_OLD: PersonLook = {...JULIAN, hairColor: '#e6e7ea', old: true, outfit: 'vest', top: '#c8b48a', bottom: '#4a4a52'};
export const JULIAN_YOUNG: PersonLook = {hair: 'short', hairColor: '#4a3426', outfit: 'shirt', top: '#5b7a99', bottom: '#2f3442', skin: '#e9b892', accent: '#c9572f'};
export const MAX: PersonLook = {hair: 'curly', hairColor: '#3a2a20', outfit: 'shirt', top: '#2e6f6a', bottom: '#2c3446', skin: '#e9b892'};
export const SURGEON: PersonLook = {hair: 'bun', hairColor: '#2a1e18', outfit: 'scrubs', top: '#4fa3a5', skin: '#b97a55'};
export const ASSIST: PersonLook = {hair: 'long', hairColor: '#6a3a22', outfit: 'shirt', top: '#9a6cc8', bottom: '#2f3a5a', skin: '#f3c09a', glasses: true};
export const KID: PersonLook = {hair: 'long', hairColor: '#7a4a2a', outfit: 'dress', top: '#f0a6b8', skin: '#efc19c'};
export const CHEF: PersonLook = {hair: 'cap', hairColor: '#f4f4f4', outfit: 'shirt', top: '#f4f4f4', bottom: '#2a2d35', skin: '#c98d66'};
export const DRIVER: PersonLook = {hair: 'short', hairColor: '#222', outfit: 'suit', top: '#2a2a30', bottom: '#222', skin: '#a8714e', accent: '#333'};
export const NANNY: PersonLook = {hair: 'bun', hairColor: '#8a5a3a', outfit: 'dress', top: '#7fb07a', skin: '#f3c09a'};
export const GUARD: PersonLook = {hair: 'bald', outfit: 'suit', top: '#111318', bottom: '#111318', skin: '#8a5a3e', glasses: true, accent: '#111'};
export const CREW: PersonLook = {hair: 'short', hairColor: '#d8b870', outfit: 'shirt', top: '#f4f6fa', bottom: '#1f2a44', skin: '#e9b892'};
export const LAWYER: PersonLook = {hair: 'short', hairColor: '#3a3a3a', outfit: 'suit', top: '#3a3f4e', accent: '#8a2a3a', skin: '#f3c09a', glasses: true};
export const ADVISER: PersonLook = {hair: 'long', hairColor: '#1e1a18', outfit: 'suit', top: '#5a3a5a', accent: GOLDL, skin: '#c98d66'};
export const PILOT: PersonLook = {hair: 'cap', hairColor: '#1f2a44', outfit: 'suit', top: '#1f2a44', accent: GOLDL, skin: '#e9b892'};
export const BROKER: PersonLook = {hair: 'side', hairColor: '#2a2320', outfit: 'vest', top: '#6a5a3a', bottom: '#2c2c3a', skin: '#efc19c', glasses: true};

// ---------------------------------------------------------------- backdrops
/** dark luxury backdrop: deep gradient, two soft spotlights, slow gold dust */
export const LuxBg: React.FC<{tint?: string; seed?: string; dust?: number; spot?: [number, number][]; floor?: boolean}> = ({tint = '217,180,106', seed = 'lx', dust = 40, spot = [[560, 260], [1400, 300]], floor = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, rgba(${tint},0.16), #07080c 72%)`}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs><radialGradient id={'sp' + seed}><stop offset="0" stopColor={`rgba(${tint},0.22)`} /><stop offset="1" stopColor="rgba(0,0,0,0)" /></radialGradient>
          <linearGradient id={'fl' + seed} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={`rgba(${tint},0.10)`} /><stop offset="1" stopColor="rgba(0,0,0,0)" /></linearGradient></defs>
        {spot.map(([x, y], i) => <ellipse key={i} cx={x + Math.sin(f / 90 + i) * 40} cy={y} rx={520} ry={420} fill={`url(#sp${seed})`} />)}
        {floor && <><rect x={0} y={860} width={1920} height={220} fill={`url(#fl${seed})`} /><line x1={0} y1={860} x2={1920} y2={860} stroke={`rgba(${tint},0.25)`} strokeWidth={2} /></>}
        {Array.from({length: dust}).map((_, i) => { const x = (random(seed + 'x' + i) * 1920 + f * (0.2 + random(seed + 'v' + i) * 0.4)) % 1920; const y = (random(seed + 'y' + i) * 1080 - f * (0.15 + random(seed + 'w' + i) * 0.3) + 2160) % 1080;
          return <circle key={i} cx={x} cy={y} r={1 + random(seed + 'r' + i) * 2.4} fill={`rgba(${tint},${0.25 + 0.35 * Math.abs(Math.sin(f / 40 + i))})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};

/** gradient sky + sea/land horizon, time-of-day palettes */
export const Horizon: React.FC<{top: string; mid: string; ground: string; gy?: number; sun?: [number, number, number]; sunC?: string; stars?: number; seed?: string; sea?: boolean}> = ({top, mid, ground, gy = 760, sun, sunC = '#ffd38a', stars = 0, seed = 'hz', sea = false}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <defs><linearGradient id={'hs' + seed} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={mid} /></linearGradient></defs>
      <rect width="1920" height="1080" fill={`url(#hs${seed})`} />
      {Array.from({length: stars}).map((_, i) => <circle key={i} cx={random(seed + 'sx' + i) * 1920} cy={random(seed + 'sy' + i) * gy * 0.8} r={0.8 + random(seed + 'sr' + i) * 1.5} fill="#fff" opacity={0.2 + 0.5 * Math.abs(Math.sin(f / 35 + i))} />)}
      {sun && <><circle cx={sun[0]} cy={sun[1]} r={sun[2] * 2.6} fill={sunC} opacity={0.12} /><circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill={sunC} /></>}
      <rect x={0} y={gy} width={1920} height={1080 - gy} fill={ground} />
      {sea && Array.from({length: 16}).map((_, i) => { const x = ((i * 157 + f * 0.8) % 2100) - 90; const y = gy + 20 + (i % 5) * 50; return <line key={i} x1={x} y1={y} x2={x + 60 + (i % 3) * 30} y2={y} stroke="rgba(255,255,255,0.25)" strokeWidth={3} strokeLinecap="round" />; })}
    </svg>
  );
};

// ---------------------------------------------------------------- estates
export type EstateKind = 'cliff' | 'ranch' | 'pent' | 'villa' | 'lake';
/** a luxury home; origin = bottom centre. fire/burnt animate the wildfire. */
export const Estate: React.FC<{x: number; y: number; s?: number; kind?: EstateKind; lit?: number; fire?: number; burnt?: number; o?: number; seed?: number; c?: string}> = ({x, y, s = 1, kind = 'cliff', lit = 0, fire = 0, burnt = 0, o = 1, seed = 0, c}) => {
  const f = useCurrentFrame();
  const wall = sh(c ?? (kind === 'ranch' ? '#b98a5e' : kind === 'villa' ? '#f1e6d2' : kind === 'lake' ? '#8c6a4c' : '#ece7df'), 1 - burnt * 0.8);
  const glass = burnt > 0.6 ? '#1a1414' : lit > 0 ? `rgba(255,214,140,${0.4 + 0.6 * lit})` : '#7ea6c4';
  const roof = sh(kind === 'ranch' ? '#6a4630' : kind === 'villa' ? '#c0663e' : kind === 'lake' ? '#4a5a48' : '#3a3f4a', 1 - burnt * 0.7);
  const W = (x0: number, y0: number, w: number, h: number, k: string) => <rect key={k} x={x0} y={y0} width={w} height={h} fill={glass} stroke={INK} strokeWidth={4} />;
  let body: React.ReactNode = null;
  if (kind === 'cliff') body = (<g>
    <rect x={-260} y={-120} width={520} height={120} fill={wall} stroke={INK} strokeWidth={6} />
    <rect x={-160} y={-230} width={380} height={110} fill={sh(wall, 0.94)} stroke={INK} strokeWidth={6} />
    <rect x={-290} y={-132} width={580} height={14} fill={roof} stroke={INK} strokeWidth={5} /><rect x={-180} y={-242} width={420} height={14} fill={roof} stroke={INK} strokeWidth={5} />
    {[-230, -120, -10, 100].map((xx, i) => W(xx, -100, 96, 80, 'a' + i))}{[-130, -20, 90].map((xx, i) => W(xx, -212, 96, 72, 'b' + i))}
    <rect x={160} y={-24} width={240} height={24} fill="#5fc8e0" stroke={INK} strokeWidth={4} opacity={burnt > 0.5 ? 0.3 : 1} />
  </g>);
  if (kind === 'ranch') body = (<g>
    <rect x={-300} y={-110} width={600} height={110} fill={wall} stroke={INK} strokeWidth={6} />
    <path d="M -330 -110 L 0 -210 L 330 -110 Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-240, -120, 60, 180].map((xx, i) => W(xx, -86, 70, 60, 'r' + i))}<rect x={-30} y={-90} width={60} height={90} fill={sh(roof, 0.8)} stroke={INK} strokeWidth={5} />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-420 + i * 30} y1={0} x2={-420 + i * 30} y2={-40} stroke={INK} strokeWidth={4} />)}<line x1={-430} y1={-30} x2={-200} y2={-30} stroke={INK} strokeWidth={4} />
  </g>);
  if (kind === 'pent') body = (<g>
    <rect x={-170} y={-620} width={340} height={620} fill={sh('#5a6a84', 1 - burnt * 0.7)} stroke={INK} strokeWidth={6} />
    {Array.from({length: 11}).map((_, r) => Array.from({length: 4}).map((__, cc) => <rect key={r + '-' + cc} x={-140 + cc * 72} y={-590 + r * 50} width={52} height={30} fill={(r * 7 + cc * 3 + seed) % 5 === 0 ? 'rgba(255,214,140,0.85)' : '#3a4a64'} />))}
    <rect x={-200} y={-700} width={400} height={80} fill={wall} stroke={INK} strokeWidth={6} />{[-180, -90, 0, 90].map((xx, i) => W(xx, -690, 80, 60, 'p' + i))}
  </g>);
  if (kind === 'villa') body = (<g>
    <rect x={-240} y={-140} width={480} height={140} fill={wall} stroke={INK} strokeWidth={6} />
    <path d="M -270 -140 L 0 -200 L 270 -140 Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-190, -90, 10, 110].map((xx, i) => <path key={i} d={`M ${xx} -30 L ${xx} -100 Q ${xx + 35} -130 ${xx + 70} -100 L ${xx + 70} -30 Z`} fill={glass} stroke={INK} strokeWidth={4} />)}
    {[-360, 330].map((xx, i) => <g key={'pa' + i}><path d={`M ${xx} 0 Q ${xx + 10} -120 ${xx - 6} -230`} stroke="#6a4a2c" strokeWidth={14} fill="none" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${xx - 6} -230 q ${-70 + k * 35} ${-20 + Math.abs(k - 2) * 15} ${-110 + k * 55} ${30 + Math.abs(k - 2) * 20}`} stroke="#3f8a4a" strokeWidth={14} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(f / 30 + k) * 3} ${xx - 6} -230)`} />)}</g>)}
  </g>);
  if (kind === 'lake') body = (<g>
    <rect x={-200} y={-120} width={400} height={120} fill={wall} stroke={INK} strokeWidth={6} />
    <path d="M -230 -120 L 0 -250 L 230 -120 Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-150, 70].map((xx, i) => W(xx, -90, 80, 60, 'l' + i))}<rect x={-30} y={-80} width={60} height={80} fill="#3a2a20" stroke={INK} strokeWidth={5} />
    <rect x={-260} y={-4} width={520} height={10} fill="#6a4a30" stroke={INK} strokeWidth={3} />
  </g>);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={kind === 'pent' ? 220 : 360} ry={16} fill="rgba(0,0,0,0.3)" />
      {lit > 0 && <ellipse cx={0} cy={-100} rx={420} ry={200} fill={`rgba(255,200,120,${0.12 * lit})`} />}
      {body}
      {burnt > 0.5 && <g opacity={(burnt - 0.5) * 2}>{Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-240 + i * 90} 0 l 20 -${40 + (i * 37) % 60} l 25 ${30 + (i * 13) % 20} Z`} fill="#1b1515" stroke={INK} strokeWidth={3} />)}</g>}
      {fire > 0 && <g><Flames x={-120} y={-60} s={1.3 * fire} k={fire} seed={seed + 1} /><Flames x={120} y={-100} s={1.5 * fire} k={fire} seed={seed + 2} /><Flames x={0} y={-200} s={1.1 * fire} k={fire} seed={seed + 3} /><Smoke x={0} y={-260} s={1.4} k={fire} seed={'es' + seed} /></g>}
    </g>
  );
};

/** cliff / hills silhouette under the cliff estate */
export const Cliff: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#3a3328'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -600 0 L 500 0 L 560 80 L 520 220 L 600 420 L -700 420 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -560 30 L 470 30" stroke={sh(c, 1.3)} strokeWidth={8} opacity={0.6} /></g>
);

// ---------------------------------------------------------------- jet
export const Jet: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; gear?: boolean; c?: string; flip?: boolean}> = ({x, y, s = 1, rot = 0, o = 1, gear = false, c = '#eef1f6', flip = false}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <path d="M -330 -10 Q -340 -48 -280 -56 L 230 -60 Q 330 -56 360 -20 Q 340 10 250 14 L -280 14 Q -330 12 -330 -10 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -250 -56 L -330 -190 L -270 -190 L -150 -58 Z" fill={sh(c, 0.9)} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -40 0 L -170 90 L -100 92 L 70 6 Z" fill={sh(c, 0.85)} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-230} y={-86} width={120} height={34} rx={17} fill={sh(c, 0.82)} stroke={INK} strokeWidth={5} />
    {Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={-140 + i * 48} cy={-30} rx={11} ry={13} fill="#3a5a7a" stroke={INK} strokeWidth={3} />)}
    <path d="M 300 -44 Q 330 -40 346 -24 L 300 -24 Z" fill="#2a3a52" stroke={INK} strokeWidth={4} />
    <path d="M -320 -14 L 330 -14" stroke={GOLDL} strokeWidth={5} opacity={0.9} />
    {gear && <g>{[[-160, 14], [230, 14]].map(([gx, gy], i) => <g key={i}><line x1={gx} y1={gy} x2={gx} y2={gy + 40} stroke={INK} strokeWidth={8} /><circle cx={gx} cy={gy + 46} r={14} fill="#222" stroke={INK} strokeWidth={4} /></g>)}</g>}
  </g>
);

// ---------------------------------------------------------------- superyacht with optional cutaway
export type YachtZone = {key: string; x: number; y: number; w: number; h: number; c: string};
export const YACHT_ZONES: YachtZone[] = [
  {key: 'hull', x: -460, y: 10, w: 880, h: 70, c: '#5a6a84'},
  {key: 'engine', x: -330, y: -40, w: 230, h: 50, c: '#c96a4a'},
  {key: 'crew', x: -90, y: -40, w: 200, h: 50, c: '#6fa8d6'},
  {key: 'cellar', x: 120, y: -40, w: 150, h: 50, c: '#8a4a6a'},
  {key: 'guests', x: -260, y: -110, w: 420, h: 60, c: '#e0b860'},
  {key: 'art', x: 170, y: -110, w: 140, h: 60, c: '#5fb3a8'},
];
export const Yacht: React.FC<{x: number; y: number; s?: number; o?: number; cut?: number; rock?: number; hi?: string; name?: string; lit?: number; flip?: boolean; tilt?: number}> = ({x, y, s = 1, o = 1, cut = 0, rock = 1, hi, name = 'AURELIA', lit = 0, flip = false, tilt = 0}) => {
  const f = useCurrentFrame(); const r = Math.sin(f / 28) * 1.2 * rock + tilt; const bob = Math.sin(f / 22) * 4 * rock;
  const win = lit > 0 ? `rgba(255,214,140,${0.5 + 0.5 * lit})` : '#2a3a52';
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${r}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <path d="M -470 0 L 470 0 Q 520 -2 560 -40 L 460 -40 L -430 -40 Q -480 -30 -470 0 Z" fill="#f4f6fa" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -470 0 L 470 0 L 420 70 Q 0 90 -430 70 Z" fill="#1f2a44" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -380 -40 L 360 -40 L 300 -110 L -300 -110 Z" fill="#f4f6fa" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -240 -110 L 220 -110 L 170 -165 L -180 -165 Z" fill="#eef1f6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -100 -165 L 80 -165 L 50 -200 L -70 -200 Z" fill="#e6e9ef" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <line x1={-10} y1={-200} x2={-10} y2={-260} stroke={INK} strokeWidth={6} /><circle cx={-10} cy={-262} r={8} fill={GOLDL} stroke={INK} strokeWidth={3} />
      <rect x={-340} y={-82} width={640} height={22} rx={8} fill={win} stroke={INK} strokeWidth={4} />
      <rect x={-210} y={-148} width={360} height={18} rx={7} fill={win} stroke={INK} strokeWidth={4} />
      <path d="M -460 -8 L 480 -8" stroke={GOLDL} strokeWidth={5} />
      <text x={300} y={46} fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP} letterSpacing={6} transform={flip ? 'scale(-1,1) translate(-600,0)' : undefined}>{name}</text>
      {cut > 0 && <g opacity={cut}>
        <path d="M -470 0 L 470 0 L 420 70 Q 0 90 -430 70 Z" fill="#0e1626" />
        <path d="M -380 -40 L 360 -40 L 300 -110 L -300 -110 Z" fill="#101a2c" />
        {YACHT_ZONES.map((z) => <rect key={z.key} x={z.x} y={z.y} width={z.w * clamp01(cut * 1.4 - 0.2)} height={z.h - 6} rx={6} fill={z.c} opacity={hi && hi !== z.key ? 0.25 : 0.9} stroke={hi === z.key ? '#fff' : INK} strokeWidth={hi === z.key ? 5 : 3} />)}
        {Array.from({length: 4}).map((_, i) => <circle key={i} cx={-300 + i * 50} cy={-16} r={10} fill="#3a2a20" stroke={INK} strokeWidth={3} opacity={0.6} />)}
      </g>}
    </g>
  );
};

// ---------------------------------------------------------------- art
/** "Blue Harbor" (fictional painting) in a gold frame. origin = centre. tear 0..1 rips the canvas */
export const Painting: React.FC<{x: number; y: number; s?: number; tear?: number; o?: number; rot?: number; title?: boolean; variant?: 'harbor' | 'abstract'}> = ({x, y, s = 1, tear = 0, o = 1, rot = 0, variant = 'harbor'}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-250} y={-180} width={500} height={360} fill="#b8903e" stroke={INK} strokeWidth={7} />
      <rect x={-226} y={-156} width={452} height={312} fill="#d9b46a" stroke={INK} strokeWidth={3} />
      <rect x={-205} y={-135} width={410} height={270} fill={variant === 'harbor' ? '#ffd9a8' : '#e9e0cf'} stroke={INK} strokeWidth={4} />
      {variant === 'harbor' ? <g>
        <rect x={-205} y={-135} width={410} height={120} fill="#f6c58a" /><circle cx={90} cy={-60} r={38} fill="#ff9f5a" />
        <rect x={-205} y={-15} width={410} height={150} fill="#2f6fa8" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M -205 ${10 + i * 28} q 50 -10 100 0 t 100 0 t 100 0 t 110 0`} stroke="#8fc2e8" strokeWidth={4} fill="none" opacity={0.7} />)}
        {[[-120, -15, 1], [20, -12, 0.8], [140, -18, 1.1]].map(([bx, by, k], i) => <g key={i} transform={`translate(${bx},${by + Math.sin(f / 25 + i) * 1.5}) scale(${k})`}><path d="M -30 0 L 30 0 L 20 12 L -20 12 Z" fill="#7a2a2a" /><line x1={0} y1={0} x2={0} y2={-50} stroke="#3a2a20" strokeWidth={3} /><path d="M 2 -48 L 28 -6 L 2 -6 Z" fill="#f4eee0" /></g>)}
      </g> : <g>
        <rect x={-205} y={-135} width={410} height={270} fill="#3a5aa0" /><circle cx={-60} cy={-20} r={90} fill="#e0b04a" opacity={0.9} /><path d="M -205 135 L -40 -60 L 120 135 Z" fill="#c64a4a" opacity={0.9} /><rect x={60} y={-110} width={110} height={170} fill="#2a2a3a" opacity={0.85} /><circle cx={130} cy={40} r={50} fill="#f0e6d0" opacity={0.85} />
      </g>}
      {tear > 0 && <g>
        <path d={`M ${-30} ${-40} L ${-30 + 70 * tear} ${-10 + 10 * tear} L ${-20 + 40 * tear} ${10 + 50 * tear} L ${-40} ${20 + 30 * tear} Z`} fill="#1a1414" stroke={INK} strokeWidth={4} />
        <path d={`M -30 -40 l ${-14 * tear} ${-10 * tear} M ${-30 + 70 * tear} ${-10 + 10 * tear} l ${18 * tear} ${-6 * tear}`} stroke="#f4eee0" strokeWidth={4} />
      </g>}
    </g>
  );
};

export const Crate: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number; sensors?: number; label?: string}> = ({x, y, s = 1, o = 1, rot = 0, sensors = 0, label = 'FRAGILE · FINE ART'}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-280} y={-210} width={560} height={420} fill="#c99a62" stroke={INK} strokeWidth={7} />
      {[-140, 0, 140].map((yy) => <line key={yy} x1={-280} y1={yy} x2={280} y2={yy} stroke={sh('#c99a62', 0.75)} strokeWidth={6} />)}
      <path d="M -280 -210 L 280 210 M 280 -210 L -280 210" stroke={sh('#c99a62', 0.7)} strokeWidth={14} />
      <rect x={-200} y={-40} width={400} height={80} rx={8} fill="#1b1a22" opacity={0.85} />
      <text x={0} y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP} letterSpacing={3}>{label}</text>
      {sensors > 0 && [[-240, -170], [240, -170], [-240, 170], [240, 170]].map(([sx, sy], i) => <g key={i} opacity={sensors}><rect x={sx - 18} y={sy - 14} width={36} height={28} rx={5} fill="#22303e" stroke={INK} strokeWidth={3} /><circle cx={sx} cy={sy} r={6} fill={(Math.floor(f / 12) + i) % 3 === 0 ? '#45d98a' : '#1d5a3a'} /></g>)}
    </g>
  );
};

export const Forklift: React.FC<{x: number; y: number; s?: number; lift?: number; tilt?: number; o?: number}> = ({x, y, s = 1, lift = 0, tilt = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-160} y={-170} width={200} height={120} rx={14} fill="#e8b830" stroke={INK} strokeWidth={6} />
    <path d="M -120 -170 L -120 -290 L 20 -290 L 40 -170" fill="none" stroke={INK} strokeWidth={10} />
    <rect x={40} y={-330} width={16} height={290} fill="#3a3a44" stroke={INK} strokeWidth={4} />
    <g transform={`translate(56,${-60 - lift * 140}) rotate(${tilt})`}><rect x={0} y={0} width={180} height={14} fill="#3a3a44" stroke={INK} strokeWidth={4} /></g>
    {[-110, 0].map((wx) => <circle key={wx} cx={wx} cy={-36} r={36} fill="#22252e" stroke={INK} strokeWidth={6} />)}
  </g>
);

// ---------------------------------------------------------------- trucks
export const Truck: React.FC<{x: number; y: number; s?: number; o?: number; flip?: boolean; c?: string; logo?: string; dent?: number}> = ({x, y, s = 1, o = 1, flip = false, c = '#1f6fb0', logo = 'CRANE', dent = 0}) => {
  const f = useCurrentFrame(); const sp = (f * 6) % 360;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={330} ry={14} fill="rgba(0,0,0,0.3)" />
      <rect x={-320} y={-210} width={440} height={170} rx={6} fill="#eef1f6" stroke={INK} strokeWidth={6} />
      <text x={-100} y={-112} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={c} letterSpacing={4}>{logo}</text>
      <text x={-100} y={-72} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.dim} letterSpacing={6}>LOGISTICS</text>
      <path d={`M 130 -40 L 130 -170 L 230 -170 L 300 -100 L 310 -40 Z`} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" transform={dent ? `rotate(${-dent * 6} 300 -40)` : undefined} />
      <path d="M 210 -160 L 280 -100 L 210 -100 Z" fill="#9cc6e6" stroke={INK} strokeWidth={4} />
      {[-260, -180, 180, 270].map((wx) => <g key={wx} transform={`translate(${wx},-30) rotate(${sp})`}><circle r={34} fill="#22252e" stroke={INK} strokeWidth={6} /><line x1={-20} y1={0} x2={20} y2={0} stroke="#555" strokeWidth={5} /></g>)}
    </g>
  );
};

// ---------------------------------------------------------------- vault, shields, tower, boxes
export const VaultDoor: React.FC<{x: number; y: number; r?: number; open?: number; spin?: number; o?: number; glow?: number}> = ({x, y, r = 220, open = 0, spin = 0, o = 1, glow = 0}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {glow > 0 && <circle r={r * 1.6} fill={`rgba(217,180,106,${0.18 * glow})`} />}
    <circle r={r * 1.12} fill="#2a2d36" stroke={INK} strokeWidth={8} />
    <g transform={`scale(${1 - open * 0.75},1) translate(${open * r * 0.4},0)`}>
      <circle r={r} fill="url(#vaultG)" stroke={INK} strokeWidth={8} />
      <defs><radialGradient id="vaultG" cx="40%" cy="35%"><stop offset="0" stopColor="#c9ccd6" /><stop offset="1" stopColor="#6a6e7a" /></radialGradient></defs>
      <circle r={r * 0.78} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={6} />
      <g transform={`rotate(${spin})`}>{[0, 60, 120].map((a) => <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * r * 0.55} y2={Math.sin((a * Math.PI) / 180) * r * 0.55} stroke="#3a3d48" strokeWidth={16} strokeLinecap="round" transform={`rotate(0)`} />)}
        {[0, 60, 120].map((a) => <line key={'b' + a} x1={0} y1={0} x2={-Math.cos((a * Math.PI) / 180) * r * 0.55} y2={-Math.sin((a * Math.PI) / 180) * r * 0.55} stroke="#3a3d48" strokeWidth={16} strokeLinecap="round" />)}</g>
      <circle r={r * 0.16} fill={GOLDL} stroke={INK} strokeWidth={6} />
      {Array.from({length: 12}).map((_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 6) * r * 0.9} cy={Math.sin((i * Math.PI) / 6) * r * 0.9} r={9} fill="#8a8e9a" stroke={INK} strokeWidth={3} />)}
    </g>
  </g>
);

/** concentric defense rings around a centre; p 0..1 builds them out; labels sit on the rings */
export const DefenseRings: React.FC<{x: number; y: number; p: number; labels: string[]; r0?: number; gap?: number; hit?: number; o?: number}> = ({x, y, p, labels, r0 = 170, gap = 82, hit = -1, o = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {labels.map((lb, i) => { const t = clamp01(p * labels.length - i); if (t <= 0) return null; const r = r0 + i * gap; const rr = r * (0.85 + 0.15 * easeOut(t)); const isHit = hit === i;
        return <g key={i} opacity={t}>
          <circle r={rr} fill="none" stroke={isHit ? T.red : GOLDL} strokeWidth={isHit ? 8 : 5} strokeDasharray={isHit ? '18 10' : undefined} opacity={0.75} transform={`rotate(${f * (i % 2 ? -0.2 : 0.25)})`} />
          <circle r={rr} fill="none" stroke={GOLDL} strokeWidth={22} opacity={0.06} />
          <g transform={`rotate(${-62 + i * 22})`}><g transform={`translate(0,${-rr})`}><rect x={-120} y={-22} width={240} height={44} rx={22} fill="#0c0f16" stroke={GOLDL} strokeWidth={3} /><text y={10} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={CHAMP} transform={`rotate(${62 - i * 22})`}>{lb}</text></g></g>
        </g>; })}
    </g>
  );
};

export type TowerLayer = {label: string; amt: number; c: string; sub?: string};
/** liability tower: layers stacked by amount (log-ish heights), water-like claim level fills from the bottom */
export const LiabTower: React.FC<{x: number; y: number; w?: number; layers: TowerLayer[]; heights: number[]; p?: number; fill?: number; fillC?: string; o?: number; over?: number}> = ({x, y, w = 460, layers, heights, p = 1, fill = 0, fillC = 'rgba(255,93,93,0.55)', o = 1, over = 0}) => {
  const f = useCurrentFrame(); let yy = 0; const total = heights.reduce((a, b) => a + b, 0);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {layers.map((L, i) => { const h = heights[i]; const t = clamp01(p * layers.length - i); yy += h; if (t <= 0) return null; const top = -yy;
        return <g key={i} opacity={t} transform={`translate(0,${(1 - easeOut(t)) * -40})`}>
          <rect x={-w / 2} y={top} width={w} height={h - 6} rx={10} fill={L.c} stroke={INK} strokeWidth={5} />
          <text x={-w / 2 + 26} y={top + h / 2 + 4} fontFamily={F.head} fontWeight={900} fontSize={Math.min(40, h * 0.34)} fill="#fff">{L.label}</text>
          {L.sub && <text x={w / 2 - 26} y={top + h / 2 + 4} textAnchor="end" fontFamily={F.head} fontWeight={800} fontSize={Math.min(30, h * 0.28)} fill="rgba(255,255,255,0.85)">{L.sub}</text>}
        </g>; })}
      {fill > 0 && <g>
        <clipPath id="ltclip"><rect x={-w / 2 - 4} y={-total * fill} width={w + 8} height={total * fill} /></clipPath>
        <rect x={-w / 2 - 4} y={-total * Math.min(1, fill)} width={w + 8} height={total * Math.min(1, fill)} fill={fillC} />
        <path d={`M ${-w / 2 - 4} ${-total * Math.min(1, fill)} ${Array.from({length: 12}).map((_, k) => `L ${-w / 2 - 4 + (k + 1) * (w + 8) / 12} ${-total * Math.min(1, fill) + Math.sin(f / 6 + k) * 5}`).join(' ')}`} stroke="#ffd0d0" strokeWidth={4} fill="none" />
      </g>}
      {over > 0 && <g opacity={over}><rect x={-w / 2 - 4} y={-total - 260 * over} width={w + 8} height={260 * over} fill="rgba(255,93,93,0.35)" stroke={T.red} strokeWidth={5} strokeDasharray="16 10" /></g>}
    </g>
  );
};

/** company box (LLC / trust): a glowing glass box with label, holds children (drawn in the box's local coords) */
export const CoBox: React.FC<{x: number; y: number; w?: number; h?: number; label: string; c?: string; o?: number; lid?: number; children?: React.ReactNode; hit?: number; xray?: number}> = ({x, y, w = 320, h = 260, label, c = GOLDL, o = 1, lid = 0, children, hit = 0, xray = 0}) => {
  const f = useCurrentFrame(); const sh2 = hit > 0 ? Math.sin(f * 2.1) * 6 * hit : 0;
  return (
    <g transform={`translate(${x + sh2},${y})`} opacity={o}>
      <path d={`M ${-w / 2} ${-h} L ${-w / 2 + 40} ${-h - 40} L ${w / 2 + 40} ${-h - 40} L ${w / 2 + 40} ${-40} L ${w / 2} 0 Z`} fill="rgba(217,180,106,0.10)" stroke={c} strokeWidth={4} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill="rgba(14,18,28,0.78)" stroke={c} strokeWidth={5} />
      <g>{children}</g>
      {xray > 0 && <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={`rgba(111,214,255,${0.18 * xray})`} stroke={T.cyan} strokeWidth={4} strokeDasharray="12 8" />}
      <g transform={`translate(0,${-h}) rotate(${-lid * 25} ${-w / 2} 0)`}><rect x={-w / 2 - 6} y={-14} width={w + 12} height={16} rx={6} fill={c} stroke={INK} strokeWidth={3} /></g>
      <rect x={-w / 2 + 16} y={-34} width={w - 32} height={26} rx={6} fill="#0b0d12" />
      <text x={0} y={-14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={18} fill={c} letterSpacing={3}>{label}</text>
      {hit > 0 && <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={`rgba(255,93,93,${0.25 * hit})`} />}
    </g>
  );
};

/** classic office/insurer building with a sign */
export const Tower: React.FC<{x: number; y: number; s?: number; sign?: string; c?: string; o?: number; floors?: number; lit?: number; seed?: string}> = ({x, y, s = 1, sign = '', c = '#2a3448', o = 1, floors = 8, lit = 0.5, seed = 'tw'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-140} y={-floors * 60 - 40} width={280} height={floors * 60 + 40} fill={c} stroke={INK} strokeWidth={6} />
    {Array.from({length: floors}).map((_, r) => Array.from({length: 4}).map((__, k) => <rect key={r + '-' + k} x={-112 + k * 60} y={-floors * 60 + r * 60} width={42} height={34} fill={random(seed + r + 'x' + k) < lit ? 'rgba(255,214,140,0.85)' : '#4a5a74'} />))}
    {sign && <><rect x={-130} y={-floors * 60 - 90} width={260} height={50} rx={6} fill="#0b0d12" stroke={GOLDL} strokeWidth={3} /><text x={0} y={-floors * 60 - 56} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill={CHAMP} letterSpacing={2}>{sign}</text></>}
    <rect x={-40} y={-70} width={80} height={70} fill="#1b1a22" stroke={INK} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- small collectibles
export const Watch: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-26} y={-90} width={52} height={180} rx={14} fill="#3a2a20" stroke={INK} strokeWidth={5} /><circle r={58} fill={GOLDL} stroke={INK} strokeWidth={6} /><circle r={46} fill="#f6f1e6" stroke={INK} strokeWidth={3} />
    <line x1={0} y1={0} x2={0} y2={-34} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${f * 2})`} /><line x1={0} y1={0} x2={24} y2={0} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 0.2})`} /></g>;
};
export const Gem: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#7fd6ff'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -60 -20 L -30 -55 L 30 -55 L 60 -20 L 0 60 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M -60 -20 L 60 -20 M -30 -55 L -10 -20 L 0 60 L 10 -20 L 30 -55" stroke="rgba(255,255,255,0.7)" strokeWidth={3} fill="none" /></g>
);
export const WineRack: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 4}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-110} y={-130} width={220} height={260} rx={8} fill="#4a2e1e" stroke={INK} strokeWidth={6} />
    {Array.from({length: n * 3}).map((_, i) => <circle key={i} cx={-70 + (i % 3) * 70} cy={-90 + Math.floor(i / 3) * 60} r={22} fill={i % 4 === 1 ? '#5a1a2a' : '#2a3a1a'} stroke={INK} strokeWidth={4} />)}</g>
);
export const ClassicCar: React.FC<{x: number; y: number; s?: number; c?: string; flip?: boolean}> = ({x, y, s = 1, c = '#b8322e', flip = false}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}><ellipse cx={0} cy={4} rx={190} ry={12} fill="rgba(0,0,0,0.25)" />
    <path d="M -190 -20 Q -190 -60 -140 -64 L -80 -66 Q -40 -120 40 -118 Q 90 -116 120 -66 L 170 -60 Q 200 -50 196 -20 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -60 -68 Q -30 -106 30 -104 Q 70 -102 92 -68 Z" fill="#9cc6e6" stroke={INK} strokeWidth={4} />
    {[-110, 120].map((wx) => <g key={wx}><circle cx={wx} cy={-16} r={30} fill="#22252e" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-16} r={14} fill="#d8d8de" /></g>)}
    <line x1={-196} y1={-30} x2={200} y2={-30} stroke="#e8e8ee" strokeWidth={4} /></g>
);

/** stacked cash bricks; p 0..1 grows them */
export const Cash: React.FC<{x: number; y: number; p?: number; cols?: number; rows?: number; s?: number; o?: number; seed?: string}> = ({x, y, p = 1, cols = 4, rows = 5, s = 1, o = 1, seed = 'cs'}) => {
  const n = Math.round(cols * rows * clamp01(p));
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>{Array.from({length: n}).map((_, i) => { const c = i % cols, r = Math.floor(i / cols); const jx = (random(seed + i) - 0.5) * 6;
    return <g key={i} transform={`translate(${(c - cols / 2) * 96 + jx},${-r * 36})`}><rect x={0} y={-34} width={90} height={34} rx={4} fill="#7fbf7a" stroke={INK} strokeWidth={4} /><rect x={36} y={-34} width={18} height={34} fill="#e8d38a" stroke={INK} strokeWidth={2} /></g>; })}</g>;
};

/** small label "Fictional case study" top-right */
export const CaseTag: React.FC<{at?: number; text?: string; y?: number}> = ({at = 0, text = 'FICTIONAL CASE STUDY · REAL TOOLS', y = 52}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 14);
  return <div style={{position: 'absolute', right: 72, top: y, opacity: 0.9 * t, padding: '8px 16px', borderRadius: 8, border: `1.5px solid ${GOLDL}88`, background: 'rgba(7,8,12,0.6)', fontFamily: F.head, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: CHAMP}}>{text}</div>;
};
export const RealTag: React.FC<{at?: number; text?: string; y?: number}> = ({at = 0, text = 'REAL CASE', y = 52}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 14);
  return <div style={{position: 'absolute', right: 72, top: y, opacity: 0.95 * t, padding: '8px 16px', borderRadius: 8, background: '#b83a3a', fontFamily: F.head, fontWeight: 900, fontSize: 18, letterSpacing: 4, color: '#fff'}}>{text}</div>;
};
