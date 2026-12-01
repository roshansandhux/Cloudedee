// fin11 Shorts (9:16, no captions like the main video, mouths follow the voice): S1 "The AI money circle", S2 "Cisco: from #1 company
// to 25 years underwater". CTA end card (cta11) WITHOUT a thumbnail image (owner rule).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {LineDraw, Money} from '../ai-trillion-day/kit';

import {Badge, Bubbles, FINN11 as FINN, G, GOLD, INK, mkT, RED, RUTH11 as RUTH, Sign, SHORT1, SHORT2, TYLER11 as TYLER, useTalkT, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f3a1c 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(118,255,58,0.45)" seed="cta11" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 200, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: G}}>FULL STORY?</span></div>
    <div style={{position: 'absolute', left: 340, top: 520, width: 400, height: 280, borderRadius: 70, background: '#ff0033', border: '10px solid #fff', transform: `scale(${p})`, boxShadow: '0 0 60px #ff0033'}}><div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '130px solid #fff', borderTop: '75px solid transparent', borderBottom: '75px solid transparent'}} /></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 860, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.5, 0.3)}}>WATCH IT ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1090 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(s, t + 1.0, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };


export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const L = tr.lines; const {T} = mkT(L); const cta = T('cta11'); const ang = s * 1.8;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #10301c 0%, #03080a 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(540 640)">
          <circle r={300} fill="none" stroke={GOLD} strokeWidth={12} strokeDasharray="34 24" strokeDashoffset={-s * 140} opacity={s > T('f2a3') ? 0.9 : 0.25} />
          {s > T('f2a2') && [0, Math.PI].map((a0, i) => <text key={i} x={Math.cos(ang + a0) * 300} y={Math.sin(ang + a0) * 300 + 24} textAnchor="middle" fontSize={76}>💰</text>)}
          {[['NVIDIA', -1, G], ['OPENAI', 1, '#fff']].map(([n, sd, c]) => <g key={n as string} transform={`translate(0 ${(sd as number) * 300})`} stroke={INK} strokeWidth={7}><rect x={-170} y={-70} width={340} height={140} rx={20} fill="#1a1d24" /><text y={18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill={c as string} stroke="none">{n}</text></g>)}
          {s > T('f2a2') && <text x={330} y={-150} fontFamily="Kalam" fontWeight={700} fontSize={44} fill={GOLD}>$100B →</text>}
          {s > T('f2a3') && <text x={-560} y={170} fontFamily="Kalam" fontWeight={700} fontSize={44} fill={G}>← chips</text>}
        </g>
        <rect x={0} y={1400} width={1080} height={520} fill="#06180c" stroke={INK} strokeWidth={8} />
        <Who id="s1f" who="finn" tr={tr} x={290} y={1170} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f2a2'), p: 'point'}, {t: T('f2a4'), p: 'shrug'}, {t: T('f2a5'), p: 'headGrab'}, {t: T('f2a6'), p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f2a2'), e: 'focused'}, {t: T('f2a5'), e: 'shock'}]} />
        {s < T('r2a1') - 0.3 || s > T('t2a2') - 0.3 ? <Who id="s1t" who="tyler" tr={tr} x={790} y={1180} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'idle'}, {t: T('t2a1'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t2a1'), e: 'shock'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r2a1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s1r" who="ruth" tr={tr} x={790} y={1180} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f2a5'), e: 'smirk'}]} /></g>}
      </svg>
      <Big y={130} t={0.1} t2={T('f2a2')} text="THE AI MONEY CIRCLE 🔁" color={GOLD} size={88} />
      <Big y={130} t={T('t2a1')} t2={T('f2a4')} text="PAYING EACH OTHER?!" color={RED} size={96} />
      <Big y={130} t={T('f2a4')} t2={T('r2a1')} text={'"CIRCULAR DEALS"'} color="#fff" size={96} />
      <Big y={130} t={T('r2a1')} t2={T('f2a5')} text="WILL REAL CUSTOMERS PAY?" color={G} size={84} />
      <Big y={110} t={T('f2a5')} t2={T('t2a2')} text={<>+$10B<br /><span style={{color: RED}}>−$10.9B</span></>} color={G} size={140} />
      <Big y={130} t={T('f2a6')} t2={cta} text="WHO PAYS THE BILL? 🧾" color={GOLD} size={96} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin11-ai-bubble/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const L = tr.lines; const {T} = mkT(L); const cta = T('cta11'); const fall = s > T('f2b3');
  const pts: [number, number][] = [[40, 600], [180, 520], [300, 300], [380, 80], [470, 420], [560, 560], [700, 520], [820, 470], [940, 300], [990, 70]];
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#1e2a5a 0%, #0a0e22 100%)', filter: s < T('f2b4') ? 'sepia(0.2)' : undefined}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(540 560)">{!fall ? <g><g stroke={INK} strokeWidth={9}><path d="M-160,-260 L160,-260 Q160,-50 0,-12 Q-160,-50 -160,-260Z" fill="#ffcf3a" /><rect x={-34} y={-12} width={68} height={110} fill="#d8a42a" /><rect x={-140} y={98} width={280} height={60} rx={10} fill="#8a5a10" /></g>
          <text y={-150} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill={INK}>#1</text><Sign x={0} y={250} text="CISCO · $555B · 2000" w={600} c="#fffdf4" size={44} t={T('f2b2')} /></g>
          : <g transform="translate(-500 -330)"><rect x={0} y={0} width={1000} height={660} rx={18} fill="rgba(5,8,16,0.9)" stroke="#9fe8ff" strokeWidth={5} /><LineDraw pts={pts} t={T('f2b3')} d={3.2} color={RED} w={10} /><text x={420} y={60} fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#cfd8e8">2000 → 2025</text></g>}</g>
        <rect x={0} y={1400} width={1080} height={520} fill="#14142a" stroke={INK} strokeWidth={8} />
        <Who id="s2f" who="finn" tr={tr} x={290} y={1170} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f2b2'), p: 'point'}, {t: T('f2b3'), p: 'headGrab'}, {t: T('f2b4'), p: 'present'}, {t: T('f2b5'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f2b3'), e: 'shock'}, {t: T('f2b4'), e: 'focused'}]} />
        {s < T('r2b1') - 0.3 ? <Who id="s2t" who="tyler" tr={tr} x={790} y={1180} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'armsUp'}, {t: T('f2b3'), p: 'headGrab'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f2b3'), e: 'shock'}, {t: T('t2b2'), e: 'sad'}]} sweat={s > T('f2b3')} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r2b1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s2r" who="ruth" tr={tr} x={790} y={1180} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('f2b3')} text="THE WORLD'S #1 COMPANY (2000)" color={GOLD} size={78} />
      <Big y={110} t={T('f2b3')} t2={T('r2b1')} text="−85% · 25 YEARS 😱" color={RED} size={100} />
      <Big y={110} t={T('r2b1')} t2={T('f2b5')} text="GREAT COMPANY ≠ GREAT PRICE" color={G} size={78} />
      <Big y={110} t={T('f2b5')} t2={T('f2b4')} text="−85% NEEDS +567% 📈" color={GOLD} size={92} />
      <Big y={110} t={T('f2b4')} t2={T('r2b2')} text="AI TODAY: ARE WE PAYING TOO MUCH?" color="#9fe8ff" size={74} />
      <Big y={110} t={T('r2b2')} t2={cta} text="OWN MANY BOATS ⛵⛵⛵" color={G} size={92} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin11-ai-bubble/s2_mix.wav')} />
  </AbsoluteFill>;
};
