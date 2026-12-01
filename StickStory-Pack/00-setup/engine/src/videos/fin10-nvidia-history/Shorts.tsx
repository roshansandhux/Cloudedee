// fin10 Shorts (9:16, no captions like the main video, mouths follow the voice): S1 "$1,000 in 1999 → $6M… if you survived the crashes",
// S2 "The most valuable company started at a Denny's". CTA end card (cta10) WITHOUT a thumbnail image (owner rule).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {LineDraw, Money} from '../ai-trillion-day/kit';
import {Gigi} from '../fin08-nvidia/kit';
import {Badge, CEO_YOUNG, FINN, FOUNDER_B, FOUNDER_C, G, GOLD, INK, mkT, RED, RUTH, SHORT1, SHORT2, TYLER, useTalkT, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f3a1c 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(118,255,58,0.45)" seed="cta10" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 200, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: G}}>FULL STORY?</span></div>
    <div style={{position: 'absolute', left: 340, top: 520, width: 400, height: 280, borderRadius: 70, background: '#ff0033', border: '10px solid #fff', transform: `scale(${p})`, boxShadow: '0 0 60px #ff0033'}}><div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '130px solid #fff', borderTop: '75px solid transparent', borderBottom: '75px solid transparent'}} /></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 860, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.5, 0.3)}}>WATCH IT ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1090 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(s, t + 1.0, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };

export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const L = tr.lines; const {T} = mkT(L); const cta = T('cta10');
  const pts: [number, number][] = [[40, 640], [200, 600], [330, 470], [400, 560], [520, 380], [620, 420], [700, 250], [760, 360], [860, 150], [940, 240]];
  const marks: [string, number, number, string][] = [['f1a2', 400, 560, '2018 −50%'], ['f1a3', 760, 360, '2025 −17% (1 day)'], ['f1a4', 940, 240, 'NOV 2026 −25%']];
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #12301c 0%, #030a05 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(90 240) scale(0.9)"><rect x={0} y={0} width={1000} height={720} rx={20} fill="rgba(5,10,8,0.85)" stroke={G} strokeWidth={5} /><LineDraw pts={pts} t={0.4} d={2.2} color={G} w={10} />
          {marks.map(([id, x, y, l]) => s > T(id) && <g key={id}><circle cx={x} cy={y} r={30} fill="none" stroke={RED} strokeWidth={8} /><rect x={x - 170} y={y + 40} width={340} height={56} rx={10} fill={RED} /><text x={x} y={y + 80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff">{l}</text></g>)}</g>
        <rect x={0} y={1400} width={1080} height={520} fill="#0c1a10" stroke={INK} strokeWidth={8} />
        <Who id="s1f" who="finn" tr={tr} x={290} y={1170} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f1a2'), p: 'point'}, {t: T('f1a3'), p: 'headGrab'}, {t: T('f1a4'), p: 'point'}, {t: T('f1a5'), p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f1a2'), e: 'focused'}, {t: T('f1a3'), e: 'shock'}, {t: T('f1a5'), e: 'happy'}]} />
        {s < T('r1a1') - 0.3 ? <Who id="s1t" who="tyler" tr={tr} x={790} y={1180} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'armsUp'}, {t: T('f1a2'), p: 'headGrab'}, {t: T('f1a5'), p: 'think'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f1a2'), e: 'shock'}, {t: T('f1a5'), e: 'focused'}]} sweat={s > T('f1a2')} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r1a1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s1r" who="ruth" tr={tr} x={790} y={1180} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></g>}
      </svg>
      <Big y={150} t={0.1} t2={T('f1a2')} text={<>$1,000 → <Money from={0} to={6.1} t={T('f1a1', 0.5)} d={1} dec={1} unit="M" /></>} color={G} size={120} />
      <Big y={150} t={T('f1a2')} t2={T('r1a1')} text="…IF YOU SURVIVED THIS 😱" color={RED} size={84} />
      <Big y={150} t={T('r1a1')} t2={T('f1a5')} text="PANIC: $6M → $600" color={GOLD} size={100} />
      <Big y={150} t={T('f1a5')} t2={cta} text="START EARLY · STAY CALM" color={G} size={90} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin10-nvidia-history/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const L = tr.lines; const {T} = mkT(L); const cta = T('cta10'); const gt = useTalkT(tr, 'gigi');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#f2d9a8 0%, #e0b878 60%, #a87a4a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 3}, (_, i) => <g key={i} stroke={INK} strokeWidth={6}><rect x={40 + i * 350} y={420} width={300} height={260} rx={12} fill="#9fd6ff" /><rect x={30 + i * 350} y={410} width={320} height={30} fill={RED} /></g>)}
        <g transform="translate(540 340)"><rect x={-200} y={-46} width={400} height={92} rx={46} fill={RED} stroke={INK} strokeWidth={6} /><text y={18} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill="#fff">DINER · 1993</text></g>
        <g transform="translate(0 260)"><Who id="j2" tr={tr} x={250} y={700} R={90} L={CEO_YOUNG} clipY={860} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /><Who id="c2" tr={tr} x={540} y={690} R={86} L={FOUNDER_B} clipY={860} poses={[{t: 0, p: 'holdCup'}]} exprs={[{t: 0, e: 'focused'}]} /><Who id="p2" tr={tr} x={830} y={700} R={88} L={FOUNDER_C} clipY={860} poses={[{t: 0, p: 'think'}]} exprs={[{t: 0, e: 'happy'}]} /><rect x={80} y={860} width={920} height={60} rx={10} fill="#e8e0d0" stroke={INK} strokeWidth={6} /></g>
        <rect x={0} y={1400} width={1080} height={520} fill="#5a3a2a" stroke={INK} strokeWidth={8} />
        <Who id="s2f" who="finn" tr={tr} x={290} y={1450} R={120} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f1b2'), p: 'headGrab'}, {t: T('f1b3'), p: 'armsUp'}, {t: T('r1b1'), p: 'idle'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f1b2'), e: 'worried'}, {t: T('f1b3'), e: 'laugh'}]} />
        {s < T('t1b1') - 0.3 ? <Gigi x={800} y={1400} s={0.5} talk={gt} /> : s < T('r1b1') - 0.3 ? <Who id="s2t" who="tyler" tr={tr} x={790} y={1460} R={115} L={TYLER} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'shock'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r1b1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s2r" who="ruth" tr={tr} x={790} y={1460} R={115} L={RUTH} clipY={1920} poses={[{t: 0, p: 'holdCup'}, {t: T('r1b1', 0.5), p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r1b1', 0.5), e: 'laugh'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('g1b1')} text="#1 COMPANY STARTED HERE ☕" color="#fff" size={80} />
      <Big y={110} t={T('g1b1')} t2={T('f1b2')} text="3 ENGINEERS · 1 IDEA" color={GOLD} size={96} />
      <Big y={110} t={T('f1b2')} t2={T('g1b2')} text="FLOP → 1 MONTH OF MONEY LEFT" color={RED} size={80} />
      <Big y={110} t={T('g1b2')} t2={T('f1b3')} text="1,000,000 SOLD → SAVED ✅" color={G} size={88} />
      <Big y={110} t={T('f1b3')} t2={T('r1b1')} text="OCT 2025: $5 TRILLION 🚀" color={G} size={92} />
      <Big y={110} t={T('r1b1')} t2={cta} text="FLOPPED? ORDER COFFEE. RETRY." color={GOLD} size={78} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin10-nvidia-history/s2_mix.wav')} />
  </AbsoluteFill>;
};
