// fin08-nvidia scenes A: Tyler's GPU room (cold open), title card, Finn's news desk (intro), chip city (what Nvidia does),
// 3D price chart (the crash), Nvidia boardroom (leadership crisis). Every speaker is on screen while speaking.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, Flash, FreezeLook, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, P2, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import {HandText, Particles, Shock, Sparkle, Tag} from '../../styles/stickstory/fx';
import {Box3D, RingBox, Standee} from '../../styles/stickstory/fx2';
import {Calendar, Glow, Label, LineDraw, Money, Slam, StageBg} from '../ai-trillion-day/kit';
import '../ai-trillion-day/scenesA'; // registers extra poses (armsUp, phone, present, think, facepalm …)
import {C, FINN, G, Gigi, INK, JacketChair, LINES, T, T2, TYLER, useTalk, W} from './kit';

type PK = {t: number; p: string; stiff?: number}[];
const Who: React.FC<{id: string; x: number; y: number; R?: number; L: any; poses: PK; exprs: {t: number; e: any}[]; who: string; clipY?: number; prop?: React.ReactNode; sweat?: boolean}> = ({id, x, y, R = 96, L, poses, exprs, who, clipY, prop, sweat}) => {
  const {pose, impact} = usePose2(poses); const expr = useExpr2(exprs); const talk = useTalk(LINES, who);
  return <Character id={id} x={x} y={y} R={R} L={L} pose={pose} impact={impact} expr={expr} talk={talk} clipY={clipY} prop={prop} sweat={sweat} />;
};

// ================= 1. COLD OPEN – Tyler's GPU room =================
const GpuRoom: React.FC<{red: number}> = ({red}) => { const {s} = useSec();
  return <>
    <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 50% 30%, #2a2048 0%, #120c22 60%, #06040c 100%)'}} />
    <Depth d={1.5}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: -100 + i * 470, top: 60, width: 260, height: 340, borderRadius: 10, background: '#0b0f18', border: '8px solid #1b2130', boxShadow: `0 0 40px ${G}44`}}>
      <div style={{margin: 30, height: 200, borderRadius: 14, background: G, opacity: 0.55 + 0.2 * Math.sin(s * 2 + i)}} /><div style={{textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: G}}>{['GPU 4 LIFE', 'TO THE MOON', 'HODL', 'NVDA ❤', 'BUY HIGH?'][i]}</div></div>)}</Depth>
    <Depth d={1.15}><Glow x={1180} y={420} w={1200} h={800} color={red > 0.5 ? C.red : G} o={0.22} /></Depth>
    <div style={{position: 'absolute', left: 900, top: 300, width: 600, height: 360, borderRadius: 16, background: '#060912', border: '12px solid #1b2130'}}>
      <svg width={576} height={336} style={{position: 'absolute'}}><LineDraw pts={[[20, 260], [140, 150], [220, 60], [300, 120], [380, 200], [430, 300], [480, 250], [556, 230]]} t={T('t802') + 0.6} d={1.6} color={red > 0.5 ? C.red : G} fillTo={336} /></svg>
      <div style={{position: 'absolute', left: 20, top: 12, fontFamily: S.bold, fontWeight: 900, fontSize: 32, color: '#dfe6f5'}}>NVDA</div>
      {red > 0.5 && <div style={{position: 'absolute', right: 20, top: 12, fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: C.red}}>$152.55</div>}
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><path d="M-300,820 L2220,820 L2220,1300 L-300,1300Z" fill="#2a2238" stroke={INK} strokeWidth={8} /><rect x={-300} y={812} width={2520} height={20} fill="#4a3a5a" stroke={INK} strokeWidth={6} /></svg>
  </>; };
export const ColdOpen: React.FC = () => {
  const {s} = useSec(); const red = s >= T('f802') ? 1 : 0; const fz0 = W('f802', 'fifty two') + 0.2, fz1 = fz0 + 0.9;
  const cam: K[] = [{t: 0, x: 960, y: 520, z: 1.0}, {t: T('t802'), x: 1050, y: 520, z: 1.15}, {t: T('f802') - 0.2, x: 1200, y: 470, z: 1.7}, {t: fz1, x: 1200, y: 470, z: 1.75}, {t: T('t803'), x: 760, y: 520, z: 1.3}, {t: T('f803'), x: 520, y: 520, z: 1.45}, {t: T('f804'), x: 960, y: 520, z: 1.05}];
  return <AbsoluteFill style={{background: '#06040c'}}>
    <Cam keys={cam} shake={[{t: T('f802'), amp: 10}]}>
      <div style={{filter: s > fz0 && s < fz1 ? 'saturate(0.55)' : undefined}}><GpuRoom red={red} /></div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="ty1" who="tyler" x={760} y={600} L={TYLER} clipY={822} poses={[{t: 0, p: 'present'}, {t: T('t802'), p: 'armsUp'}, {t: T('f802'), p: 'recoil', stiff: 260}, {t: T('t803'), p: 'facepalm'}]} exprs={[{t: 0, e: 'happy'}, {t: T('t802'), e: 'laugh'}, {t: T('f802'), e: 'shock'}, {t: T('t803'), e: 'sad'}]} sweat={s > T('f802')} />
        <Who id="fn1" who="finn" x={400} y={620} R={84} L={FINN} clipY={822} poses={[{t: 0, p: 'idle'}, {t: T('f802'), p: 'point'}, {t: T('f803'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f802'), e: 'worried'}, {t: T('f803'), e: 'focused'}]} />
        <RingBox x={1360} y={315} w={130} h={50} t={fz0 + 0.05} pad={6} sw={6} />
      </svg>
    </Cam>
    <FreezeLook t={fz0} t2={fz1} />
    <Tag x={70} y={80} text="TYLER'S GPU ROOM" sub="BOUGHT NVIDIA AT $239 · OCT 6" t={0.3} cps={22} color={G} size={38} />
    {s > T('f803') && s < T('f804') && <><Slam x={1340} y={250} t={W('f803', 'twenty five')} text="−25% IN A MONTH" size={90} /><Tag x={1040} y={380} text="CEO OUT → BACK IN 11 DAYS" t={W('f803', 'quit')} cps={26} color={C.gold} size={40} /><Tag x={1040} y={480} text="THURSDAY: THE SENATE" t={W('f803', 'thursday')} cps={26} color={C.cyan} size={40} /></>}
    {s > T('f804') && <Label x={960} y={160} t={T('f804') + 0.2} center text="bargain 🤑 … or warning sign ⚠️ ?" size={60} color={C.gold} />}
  </AbsoluteFill>;
};

// ================= 2. TITLE CARD (in the music beat before the intro) =================
export const TitleCard: React.FC = () => {
  const {s} = useSec(); const t = T2('f804') + 0.1;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #0d2414 0%, #030805 70%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><Particles w={1920} h={1080} n={70} color="rgba(118,255,58,0.45)" seed="t8" rise={60} /><Shock x={960} y={500} t={t + 0.1} r={900} color={G} /></svg>
    <div style={{position: 'absolute', left: 960, top: 470, transform: `translate(-50%,-50%) scale(${interpolate(s, [t, t + 0.15, t + 0.3], [0.4, 1.1, 1], clamp)})`, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, lineHeight: 0.95}}>
      <div style={{fontSize: 120, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill'}}>NVIDIA JUST LOST</div>
      <div style={{fontSize: 230, color: C.red, WebkitTextStroke: '12px #000', paintOrder: 'stroke fill', textShadow: `0 0 50px ${C.red}`}}>25%</div>
      <div style={{fontSize: 70, color: G, WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}>WHAT'S REALLY GOING ON?</div>
    </div>
    <Flash t={t} d={0.3} color="150,255,120" max={0.4} />
  </AbsoluteFill>;
};

// ================= 3. INTRO – Finn's news desk =================
export const Intro: React.FC = () => {
  const {s} = useSec(); const t0 = T('f805');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('f806'), x: 1240, y: 470, z: 1.5}, {t: T('f807'), x: 760, y: 500, z: 1.35}, {t: T('f808'), x: 960, y: 520, z: 1.02}];
  const agenda = s >= T('f808');
  return <AbsoluteFill style={{background: '#070a14'}}>
    <Cam keys={cam}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#0d1530 0%, #0a1024 60%, #05070f 100%)'}} />
      <Depth d={1.6}>{Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', left: -300 + i * 180, top: 120 + (i % 3) * 30, width: 120, height: 600, background: '#0f1a36', boxShadow: 'inset 0 0 0 4px #14224a'}}>{Array.from({length: 8}, (_, j) => <div key={j} style={{margin: '14px 20px', height: 30, background: (i + j) % 3 ? '#ffd27a33' : '#3ff0ff33'}} />)}</div>)}</Depth>
      <div style={{position: 'absolute', left: 260, top: 80, fontFamily: S.bold, fontWeight: 900, fontSize: 110, color: '#fff', textShadow: `0 0 20px ${G}, 0 0 50px ${G}`}}>FINNOMICS</div>
      <div style={{position: 'absolute', left: 960, top: 230, width: 780, height: 460, borderRadius: 20, background: '#060912', border: `10px solid ${agenda ? C.gold : G}`, boxShadow: `0 0 50px ${G}44`}}>
        {!agenda && <svg width={760} height={440} style={{position: 'absolute'}}><g transform="translate(380 230) scale(0.62)"><Gigi x={0} y={0} /></g>
          <g transform={`translate(${380 + Math.sin(s * 3) * 160} ${80 + Math.cos(s * 4) * 14})`} stroke={INK} strokeWidth={3}><ellipse cx={-14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(s * 27)) + 3} fill="#b9ae9e" /><ellipse cx={14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(s * 27)) + 3} fill="#cfc4b4" /><ellipse rx={8} ry={18} fill="#8d8273" /><rect x={20} y={-4} width={120} height={40} rx={6} fill="#fff" /><text x={80} y={24} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={18} fill="#e5302f" stroke="none">BUY 1 SHARE</text></g>
          <text x={380} y={420} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={C.gold}>moth savings: 1 crumb</text></svg>}
        {agenda && <div style={{padding: '40px 50px', fontFamily: S.hand, fontWeight: 700, fontSize: 46, color: '#fff', lineHeight: 1.55}}>{['① what Nvidia does', '② the crash in numbers', '③ CEO drama + the Senate', '④ bargain or warning? 🤔'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f808') + 0.4 + i * 0.7, 0.3)}}>{x}</div>)}</div>}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="fn2" who="finn" x={560} y={600} R={100} L={FINN} clipY={790} poses={[{t: 0, p: 'deskRest'}, {t: t0, p: 'present'}, {t: T('f806'), p: 'point'}, {t: T('f807'), p: 'shrug'}, {t: T('f808'), p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f806'), e: 'smirk'}, {t: T('f807'), e: 'happy'}, {t: T('f808'), e: 'focused'}]} />
        <path d="M-300,780 L2220,780 L2220,1300 L-300,1300Z" fill="#1d2540" stroke={INK} strokeWidth={8} /><rect x={-300} y={772} width={2520} height={20} fill="#2f3a60" stroke={INK} strokeWidth={6} />
      </svg>
    </Cam>
    {s > T('f807') && s < T('f808') && <Tag x={1100} y={120} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={T('f807') + 0.3} cps={24} color={C.red} size={44} />}
    <Tag x={70} y={900 - 760} text="FINN" sub="HOST · AGE 14" t={t0 + 0.2} cps={22} color={G} size={36} />
  </AbsoluteFill>;
};

// ================= 4. WHAT NVIDIA DOES – chip city + 3D revenue bars =================
export const WhatScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f809'); const bars = s >= T('f810'); const gt = useTalk(LINES, 'gigi');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g801'), x: 1180, y: 520, z: 1.35}, {t: T('f8a1'), x: 900, y: 540, z: 1.1}, {t: T('f810') - 0.1, x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#030a06'}}>
    {!bars && <Cam keys={cam}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 50% 30%, #0f3a1c 0%, #04120a 65%, #010402 100%)'}} />
      <Depth d={1.5}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 12}, (_, i) => { const h = 300 + (i % 4) * 110; return <g key={i}><rect x={-200 + i * 200} y={840 - h} width={160} height={h} fill="#0f2a18" stroke="#1d4a2a" strokeWidth={4} />{Array.from({length: Math.floor(h / 60)}, (_, j) => <rect key={j} x={-180 + i * 200} y={860 - h + j * 60} width={120} height={20} fill={G} opacity={0.15 + 0.2 * ((i + j + Math.floor(s * 3)) % 3 === 0 ? 1 : 0)} />)}</g>; })}</svg></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={-400} y={840} width={2720} height={500} fill="#06180c" />
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={(s * 220 + i * 97) % 2200 - 140} cy={880 + (i % 5) * 28} r={5} fill={G} opacity={0.8} />)}
        <Who id="fn3" who="finn" x={620} y={600} R={92} L={FINN} clipY={850} poses={[{t: 0, p: 'present'}, {t: T('g801'), p: 'point'}, {t: T('f8a1'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('g801'), e: 'happy'}, {t: T('g805'), e: 'laugh'}]} />
        {s > T('g801') - 0.4 && <g transform={`scale(${prog(s, T('g801') - 0.4, 0.4, Easing.out(Easing.back(1.6)))})`} style={{transformOrigin: '1260px 640px'}}><Gigi x={1260} y={620} s={0.85} talk={gt} /></g>}
        <Sparkle x={1260} y={420} t={T('g801')} size={60} color={G} />
      </svg>
    </Cam>}
    {!bars && <><Tag x={70} y={80} text="NVIDIA" sub="DESIGNS THE CHIPS AI RUNS ON" t={t0 + 0.2} cps={22} color={G} size={40} />
      {s > T('f8a1') && <Tag x={70} y={230} text="1993: VIDEO-GAME CHIPS 🎮" t={T('f8a1') + 0.2} cps={24} color={C.cyan} size={38} />}</>}
    {bars && <RevenueBars />}
  </AbsoluteFill>;
};
const RevenueBars: React.FC = () => {
  const {s} = useSec(); const t = T('f810'); const gt = useTalk(LINES, 'gigi');
  const tilt = interpolate(s, [t, t + 1.5], [62, 52], {...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const grow = (d: number) => prog(s, t + d, 0.7, Easing.out(Easing.cubic));
  const bars = [{lab: 'Q3 A YEAR AGO', v: 57.0, x: -520, c: '#3d63ff'}, {lab: 'Q3 NOW', v: 115.8, x: 0, c: G}, {lab: 'NEXT Q (FORECAST)', v: 130, x: 520, c: C.gold}];
  const scl = 4.4;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 20%, #10361c 0%, #06140a 55%, #020603 100%)', perspective: 1400, perspectiveOrigin: '50% 30%'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><Particles w={1920} h={1080} n={40} color="rgba(118,255,58,0.35)" seed="rv" rise={25} /></svg>
    <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transformStyle: 'preserve-3d', transform: `translate(960px,760px) rotateX(${tilt}deg) scale(0.95)`}}>
      <div style={{position: 'absolute', left: -1600, top: -900, width: 3200, height: 1800, background: 'radial-gradient(ellipse at 50% 50%, rgba(118,255,58,0.2), rgba(0,0,0,0) 60%), repeating-linear-gradient(0deg, rgba(118,255,58,0.22) 0 2px, transparent 2px 120px), repeating-linear-gradient(90deg, rgba(118,255,58,0.22) 0 2px, transparent 2px 120px)'}} />
      {bars.map((b, i) => { const h = b.v * scl * grow(0.2 + i * 0.5); return <div key={i} style={{transformStyle: 'preserve-3d'}}>
        <div style={{position: 'absolute', left: b.x - 160, top: 140, width: 320, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: '#dfe6f5', opacity: grow(0.2 + i * 0.5)}}>{b.lab}</div>
        <Standee x={b.x} y={0}>{h > 2 && <Box3D w={200} dpt={200} h={h} glow={i === 1 ? 'rgba(118,255,58,0.7)' : undefined} front={`linear-gradient(to top, ${b.c}88, ${b.c})`} side={`linear-gradient(to top, ${b.c}55, ${b.c}aa)`} top={b.c} />}
          {h > 2 && <div style={{position: 'absolute', left: -150, top: -h - 110, width: 300, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: '#fff', WebkitTextStroke: '5px #000', paintOrder: 'stroke fill'}}>${b.v}B</div>}</Standee>
      </div>; })}
    </div>
    <Tag x={70} y={70} text="NVIDIA REVENUE · ONE QUARTER" sub="+103% IN A YEAR" t={t + 0.1} cps={22} color={G} size={40} />
    {s > T('f811') && <Tag x={1250} y={70} text="DATA CENTERS: $107.6B" sub="THE AI CHIP BUILDINGS" t={T('f811') + 0.1} cps={22} color={C.cyan} size={38} />}
    {s > T('f8b2') && s < T('f812') && <Label x={960} y={190} t={T('f8b2') + 0.3} center text="a big restaurant chain: a few $B a YEAR · Nvidia: $115.8B in 3 MONTHS" size={38} />}
    {s > T('f812') && <Slam x={960} y={230} t={T('f812') + 0.2} text="SALES ×2 … STOCK ↓ ?!" size={96} color={C.red} />}
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{s > T('g802') - 0.3 && <Gigi x={1660} y={620} s={0.5} talk={gt} />}<g opacity={s > T('f812') - 0.2 ? 1 : 0}><g transform="translate(250 1080)" /></g></svg>
    {s > T('f812') - 0.2 && <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><FinnCorner /></svg>}
  </AbsoluteFill>;
};
const FinnCorner: React.FC = () => <Who id="fnc" who="finn" x={230} y={760} R={80} L={FINN} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'worried'}]} />;

// ================= 5. THE CRASH – 3D line chart =================
const PRICES: [string, number][] = [['OCT 6', 239.24], ['OCT 20', 230], ['OCT 30', 204.64], ['NOV 4', 196], ['NOV 5', 178], ['NOV 12', 165], ['NOV 18', 146], ['NOV 20', 125.53], ['NOV 23', 162], ['NOV 30', 152.55]];
export const CrashScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f813');
  const px = (i: number) => 120 + i * 150, py = (v: number) => 640 - (v - 110) * 4.4;
  const upto = s < T('f814') ? 0 : s < T('f815') ? 2 : s < T('f816') ? 4 : s < T('f817') ? 7 : 9;
  const fz0 = T2('f816') - 0.2, fz1 = fz0 + 0.9;
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f816'), x: 1200, y: 640, z: 1.35}, {t: T('f817'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#05040d'}}>
    <Cam keys={cam} shake={[{t: W('f816', 'fourteen'), amp: 12}]}>
      <StageBg hue="#3a0f22" floor="rgba(255,59,48,0.18)" />
      <div style={{position: 'absolute', left: 120, top: 150, width: 1680, height: 720, borderRadius: 20, background: 'rgba(8,8,18,0.86)', border: '8px solid #241d3a'}}>
        <svg width={1680} height={720} style={{position: 'absolute', overflow: 'visible'}}>
          {[120, 160, 200, 240].map((v) => <g key={v}><line x1={90} x2={1640} y1={py(v)} y2={py(v)} stroke="rgba(255,255,255,0.12)" strokeWidth={2} /><text x={76} y={py(v) + 10} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#8f97b8">${v}</text></g>)}
          {PRICES.map(([d], i) => i % 2 === 0 || i === 9 ? <text key={d} x={px(i)} y={700} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#8f97b8">{d}</text> : null)}
          <LineDraw pts={PRICES.slice(0, upto + 1).map(([, v], i) => [px(i), py(v)] as [number, number])} t={t0 - 10} d={0.01} color={upto >= 7 ? C.red : upto >= 4 ? '#ff9a3c' : G} fillTo={680} />
          {s >= fz0 && <RingBox x={px(7) - 40} y={py(125.53) - 40} w={80} h={80} t={fz0 + 0.05} pad={6} sw={6} />}
        </svg>
        <div style={{position: 'absolute', left: 24, top: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: '#dfe6f5'}}>NVIDIA SHARE PRICE · OCT → NOV 2026 <span style={{fontSize: 18, color: '#8f97b8'}}>(key closes real · in-between points simplified)</span></div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="ty5" who="tyler" x={1680} y={860} R={70} L={TYLER} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f814'), p: 'idle'}, {t: T('f816'), p: 'headGrab', stiff: 250}, {t: T('t811'), p: 'think'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f814'), e: 'worried'}, {t: T('f816'), e: 'shock'}, {t: T('t811'), e: 'focused'}]} sweat={s > T('f816')} />
        <Who id="fn5" who="finn" x={250} y={860} R={70} L={FINN} clipY={1080} poses={[{t: 0, p: 'point'}, {t: T('f817'), p: 'present'}, {t: T('f8b3'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f816'), e: 'worried'}, {t: T('f8b3'), e: 'smirk'}]} />
      </svg>
    </Cam>
    <FreezeLook t={fz0} t2={fz1} />
    <Tag x={70} y={60} text="THE CRASH IN NUMBERS" t={t0 + 0.1} cps={22} color={C.red} size={38} />
    {s > T('f813') && s < T('f814') && <Slam x={1100} y={260} t={W('f813', 'record')} text="OCT 6: $239.24 (RECORD)" size={70} color={G} />}
    {s > T('f815') && s < T('f816') && <Slam x={1100} y={260} t={W('f815', 'nine')} text="NOV 5: −9.3%" size={86} />}
    {s > T('f816') && s < T('t805') && <Slam x={1100} y={260} t={W('f816', 'fourteen')} text="NOV 20: −14% → $125.53" size={78} />}
    {s > fz0 && s < fz1 && <Label x={1220} y={420} t={fz0 + 0.2} text="lowest close of 2026" size={40} />}
    {s > T('f8a2') && s < T('f817') && <Label x={960} y={200} t={T('f8a2') + 0.3} center text="billions of dollars of value… gone before lunch" size={44} />}
    {s > T('f817') && s < T('f818') && <Slam x={1100} y={260} t={W('f817', 'twenty five')} text="NOVEMBER: −25.5%" size={90} />}
    {s > T('f817') && s < T('f818') && <Label x={1100} y={340} t={W('f817', 'worst')} center text="worst month since April 2022" size={40} color={C.gold} />}
    {s > T('f818') && s < T('t811') && <Slam x={1100} y={260} t={T('f818') + 0.2} text="≈ −36% FROM THE RECORD" size={80} color="#ff9a3c" />}
    {s > T('f8b3') && <Tag x={1100} y={220} text="FROM THE LOW: ≈ +21%" sub="NOBODY RINGS A BELL AT THE BOTTOM 🔔" t={T('f8b3') + 0.2} cps={24} color={C.cyan} size={38} />}
  </AbsoluteFill>;
};

// ================= 6. LEADERSHIP CRISIS – Nvidia boardroom (no real people) =================
export const ShipScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f819'); const back = s >= T('f823');
  const storm = s > T('f820') && s < T('f823'); const flash = storm && Math.floor(s * 3) % 5 === 0;
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f820'), x: 960, y: 500, z: 1.2}, {t: T('t806'), x: 1400, y: 540, z: 1.4}, {t: T('f823'), x: 960, y: 520, z: 1.05}, {t: T('t810'), x: 1400, y: 540, z: 1.4}];
  const jacketUp = back ? prog(s, W('f823', 'bring'), 0.6, Easing.out(Easing.back(1.5))) : 0;
  return <AbsoluteFill style={{background: '#07060c'}}>
    <Cam keys={cam} shake={storm ? [{t: T('f822'), amp: 10}] : []}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#1c1a24 0%, #14121a 60%, #0b0a10 100%)'}} />
      <Depth d={1.4}><div style={{position: 'absolute', left: -100, top: 40, width: 2120, height: 520, background: flash ? '#cfd8ff' : 'linear-gradient(#0a1022,#1a2445)', borderTop: '16px solid #2a2733', borderBottom: '16px solid #2a2733'}}>
        {Array.from({length: 22}, (_, i) => <div key={i} style={{position: 'absolute', left: i * 100, bottom: 0, width: 80, height: 120 + ((i * 37) % 300), background: flash ? '#8a93b8' : '#070b18'}} />)}
        {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: i * 240, top: 0, width: 14, height: '100%', background: '#2a2733'}} />)}
        {storm && Array.from({length: 40}, (_, i) => <div key={i} style={{position: 'absolute', left: (i * 53 + s * 200) % 2100, top: ((i * 71 + s * 900) % 560) - 40, width: 3, height: 40, background: 'rgba(180,200,255,0.5)', transform: 'rotate(12deg)'}} />)}
      </div></Depth>
      <div style={{position: 'absolute', left: 1320, top: 100, width: 520, height: 300, borderRadius: 12, background: '#060912', border: '10px solid #2a2733'}}>
        <svg width={500} height={280} style={{position: 'absolute'}}>{back ? <LineDraw pts={[[20, 240], [140, 250], [260, 245], [330, 120], [480, 90]]} t={T('f823') + 0.4} d={0.8} color={G} fillTo={280} /> : <LineDraw pts={[[20, 60], [140, 100], [260, 180], [380, 230], [480, 250]]} t={-10} d={0.1} color={C.red} fillTo={280} />}</svg>
        <div style={{position: 'absolute', left: 16, top: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 26, color: '#dfe6f5'}}>NVDA</div></div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {[340, 1560].map((x) => <rect key={x} x={x - 70} y={560} width={140} height={200} rx={30} fill="#2a2430" stroke={INK} strokeWidth={7} />)}
        <g transform={`translate(960 ${760 - (s > T('f820') && !back ? 0 : 0)})`}><JacketChair x={0} y={0} s={1} label={back ? 'CEO · REINSTATED' : s > T('f821') ? 'INTERIM CEO: CFO' : 'CO-FOUNDER · CEO'} /></g>
        {s > T('f820') && !back && <g opacity={0.8}><path d="M 860 470 L 1060 470" stroke={C.red} strokeWidth={10} /><path d="M 870 380 L 1050 560 M 1050 380 L 870 560" stroke={C.red} strokeWidth={14} strokeLinecap="round" opacity={0.7} /></g>}
        {jacketUp > 0 && <Sparkle x={960} y={440} t={W('f823', 'bring')} size={80} color={C.gold} />}
        <path d="M120,760 L1800,760 L2000,1100 L-80,1100Z" fill="#4a3426" stroke={INK} strokeWidth={9} />
        <Who id="fn6" who="finn" x={420} y={640} R={92} L={FINN} clipY={790} poses={[{t: 0, p: 'present'}, {t: T('f820'), p: 'point'}, {t: T('f822'), p: 'shrug'}, {t: T('f823'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f820'), e: 'worried'}, {t: T('f822'), e: 'smirk'}, {t: T('f823'), e: 'happy'}, {t: T('f824'), e: 'focused'}]} />
        <Who id="ty6" who="tyler" x={1500} y={640} R={92} L={TYLER} clipY={790} poses={[{t: 0, p: 'idle'}, {t: T('t806'), p: 'headGrab', stiff: 240}, {t: T('f823'), p: 'armsUp'}, {t: T('t810'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t806'), e: 'shock'}, {t: T('t808'), e: 'worried'}, {t: T('f823'), e: 'laugh'}, {t: T('t810'), e: 'smirk'}]} sweat={storm} />
      </svg>
    </Cam>
    <Tag x={70} y={70} text="THE LEADERSHIP CRISIS" t={t0 + 0.1} cps={22} color={C.cyan} size={38} />
    <Calendar x={260} y={330} t={T('f820')} t2={T('f821') - 0.2} month="NOV" day="12" />
    {s > T('f820') && s < T('f821') && <Tag x={450} y={180} text="CEO STEPS DOWN" sub="BOARD: PERSONAL BEHAVIOR VS CODE OF CONDUCT" t={W('f820', 'stepping')} cps={26} color={C.red} size={40} />}
    {s > T('f821') && s < T('t806') && <Tag x={450} y={180} text="INTERIM CEO: COLETTE KRESS" sub="THE FINANCE CHIEF (CFO)" t={T('f821') + 0.2} cps={26} color={C.gold} size={40} />}
    {s > T('f822') && s < T('f823') && <Slam x={960} y={180} t={T('f822')} text="PANIC." size={140} />}
    <Calendar x={260} y={330} t={T('f823')} t2={T('f824')} month="NOV" day="23" color={G} />
    {s > T('f823') && s < T('f824') && <><Tag x={450} y={180} text="BACK! BOARD VOTE: UNANIMOUS" sub="11 DAYS LATER" t={W('f823', 'board')} cps={26} color={G} size={40} /><Slam x={1500} y={460} t={W('f823', 'thirty')} text="≈ +31%" color={G} size={110} /></>}
    {s > T('f824') && <Tag x={450} y={180} text="INVESTIGATION: ONGOING 🔍" sub="CONGRESS HAS QUESTIONS" t={T('f824') + 0.2} cps={24} color={'#ff9a3c'} size={40} />}
    {flash && <AbsoluteFill style={{background: 'rgba(200,210,255,0.1)'}} />}
  </AbsoluteFill>;
};
export {HandText, P2};
