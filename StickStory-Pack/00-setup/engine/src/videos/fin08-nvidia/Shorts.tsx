// fin08 Shorts (9:16) in the StickStory style: S1 "sales doubled… so why did the stock crash?" (Finn + Gigi),
// S2 "Nvidia CEO vs the Senate: 3 things to watch" (Finn + Grandma Ruth). Captions, CTA end card (cta5).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import {Particles, Sparkle} from '../../styles/stickstory/fx';
import '../ai-trillion-day/scenesA';
import {Badge, C, Captions, FINN, G, Gigi, INK, JacketChair, Line, mkT, RUTH, SHORT1, SHORT2, useTalk} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.08}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.07}px 0 #0a0608`}}>{text}</div>;
};
const Who: React.FC<{id: string; x: number; y: number; R: number; L: any; poses: {t: number; p: string; stiff?: number}[]; exprs: {t: number; e: any}[]; who: string; lines: Line[]; prop?: React.ReactNode}> = ({id, x, y, R, L, poses, exprs, who, lines, prop}) => {
  const {pose, impact} = usePose2(poses); const expr = useExpr2(exprs); const talk = useTalk(lines, who);
  return <Character id={id} x={x} y={y} R={R} L={L} pose={pose} impact={impact} expr={expr} talk={talk} clipY={1920} prop={prop} />;
};
const Cta: React.FC<{t: number}> = ({t}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f3a1c 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(118,255,58,0.45)" seed="cta8" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 170, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 84, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: C.gold}}>FULL STORY?</span></div>
    <div style={{position: 'absolute', left: 90, top: 470, width: 900, height: 506, borderRadius: 24, overflow: 'hidden', border: '10px solid #fff', transform: `scale(${p}) rotate(-2deg)`}}>
      <Img src={staticFile('fin08-nvidia/thumb1.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 360, top: 170, width: 180, height: 130, borderRadius: 34, background: '#ff0033', border: '6px solid #fff'}}><div style={{position: 'absolute', left: 66, top: 30, width: 0, height: 0, borderLeft: '62px solid #fff', borderTop: '36px solid transparent', borderBottom: '36px solid transparent'}} /></div></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1040, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 76, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.6, 0.3)}}>FULL VIDEO ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1260 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 56, color: C.gold, opacity: prog(s, t + 1.2, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" x={540} y={1640} R={110} L={FINN} lines={[]} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };

export const Short1: React.FC = () => {
  const {s} = useSec(); const L = SHORT1.lines; const {T} = mkT(L); const gt = useTalk(L, 'gigi');
  const cta = T('cta5');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #0f3a1c 0%, #04120a 70%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <Particles w={1080} h={1920} n={50} color="rgba(118,255,58,0.35)" seed="s81" rise={30} />
        {Array.from({length: 8}, (_, i) => <rect key={i} x={i * 140} y={900 - (i % 3) * 120} width={110} height={600} fill="#0f2a18" stroke="#1d4a2a" strokeWidth={4} />)}
        <rect x={0} y={1400} width={1080} height={520} fill="#06180c" />
        <Who id="s1f" who="finn" x={290} y={1150} R={140} L={FINN} lines={L} poses={[{t: 0, p: 'idle'}, {t: T('f851'), p: 'present'}, {t: T('f853'), p: 'shrug'}, {t: T('f854'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f851'), e: 'smirk'}, {t: T('f853'), e: 'worried'}, {t: T('f854'), e: 'focused'}]} />
        <Gigi x={790} y={1150} s={0.95} talk={gt} mood={s > T('g852') && s < T('g853') ? 'shock' : s > T('g853') && s < T('f854') ? 'sad' : 'happy'} />
        <Sparkle x={780} y={950} t={T('g851')} size={60} color={G} />
      </svg>
      <Big y={170} t={0.1} t2={T('f851')} text={<>$115.8B</>} color={G} size={170} />
      <Big y={380} t={0.6} t2={T('f851')} text="IN 3 MONTHS 🤑" size={80} rot={2} />
      <Big y={200} t={T('f851') + 0.3} t2={T('f852')} text="STOCK −25%?!" color={C.red} size={130} />
      <Big y={200} t={T('f852') + 0.2} t2={T('f853')} text="GREAT COMPANY ≠ GREAT PRICE" color={C.gold} size={80} />
      <Big y={170} t={T('f853') + 0.2} t2={T('g853')} text="CEO OUT → BACK · CONGRESS · AI BUBBLE FEARS" color="#ff9a3c" size={66} />
      <Big y={200} t={T('f854') + 0.2} t2={cta} text="THURSDAY: THE SENATE 🏛️" color={C.cyan} size={90} />
      <Captions lines={L} y={1580} size={70} per={3} w={1080} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} />
    <Audio src={staticFile('fin08-nvidia/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const L = SHORT2.lines; const {T} = mkT(L); const cta = T('cta5');
  const watch: [string, string][] = [['f862', '① how Nvidia checks where chips end up'], ['f863', '② new, tighter rules on chip sales?'], ['f864', '③ anything new on the investigation']];
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#4a3628 0%, #2a1c14 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 7}, (_, i) => <rect key={i} x={-60 + i * 180} y={0} width={160} height={900} fill="#5a4030" stroke="#2a1a12" strokeWidth={4} />)}
        <circle cx={540} cy={640} r={110} fill="#c9a55a" stroke={INK} strokeWidth={8} /><text x={540} y={654} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>U.S. SENATE</text>
        <path d="M 0 860 L 1080 860 L 1080 940 L 0 940 Z" fill="#6a4a32" stroke={INK} strokeWidth={8} />
        <rect x={0} y={1420} width={1080} height={500} fill="#5a2a2a" />
        <JacketChair x={540} y={1400} s={0.55} label="WITNESS" />
        <Who id="s2f" who="finn" x={260} y={1140} R={135} L={FINN} lines={L} poses={[{t: 0, p: 'idle'}, {t: T('f861'), p: 'present'}, {t: T('f862'), p: 'point'}, {t: T('f865'), p: 'shrug'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f861'), e: 'focused'}, {t: T('f865'), e: 'smirk'}]} />
        <Who id="s2r" who="ruth" x={820} y={1150} R={135} L={RUTH} lines={L} poses={[{t: 0, p: 'holdLook'}, {t: T('r853'), p: 'point'}, {t: T('r854'), p: 'holdLook'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('r853'), e: 'focused'}, {t: T('r854'), e: 'happy'}]}
          prop={<g transform="translate(-10,-40)"><path d="M -40 -10 L 40 -10 L 30 50 L -30 50 Z" fill="#e5302f" stroke={INK} strokeWidth={4} /><circle cx={-14} cy={-14} r={12} fill="#fff6d0" /><circle cx={10} cy={-18} r={12} fill="#fff6d0" /></g>} />
      </svg>
      <Big y={150} t={0.1} t2={T('f861')} text="THURSDAY 10 AM 🍿" color={C.gold} size={110} />
      <Big y={150} t={T('f861') + 0.2} t2={T('f862')} text="EXPORT CONTROLS = CHIP RULES" color={C.cyan} size={74} />
      {s > T('f862') && s < T('r853') && <div style={{position: 'absolute', left: 60, top: 120, width: 960, padding: '24px 30px', background: 'rgba(12,12,16,0.88)', borderLeft: `10px solid ${G}`, fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: '#fff', lineHeight: 1.4}}>
        <div style={{color: G}}>WHAT TO WATCH 👀</div>{watch.map(([id, x]) => <div key={id} style={{opacity: s >= T(id) ? 1 : 0.2}}>{x}</div>)}</div>}
      <Big y={170} t={T('r853') + 0.2} t2={cta} text="④ NO PANIC · NO BORROWED MONEY" color="#ff4fa3" size={70} />
      <Captions lines={L} y={1580} size={70} per={3} w={1080} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} />
    <Audio src={staticFile('fin08-nvidia/s2_mix.wav')} />
  </AbsoluteFill>;
};
