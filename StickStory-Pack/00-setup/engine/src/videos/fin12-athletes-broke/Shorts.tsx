// fin12 Shorts (9:16, no captions, mouths follow the voice): S1 "the 78% myth", S2 "where an $885,000 salary goes".
// CTA end card (cta12) WITHOUT a thumbnail image (owner rule). Fictional characters only.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {LineDraw, Money} from '../ai-trillion-day/kit';

import {Badge, FINN12 as FINN, G, GOLD, INK, Jersey, mkT, RAY, RED, RUTH12 as RUTH, Sign, SHORT1, SHORT2, Stadium, TYLER12 as TYLER, useTalkT, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f3a1c 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(118,255,58,0.45)" seed="cta12" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 200, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: G}}>FULL STORY?</span></div>
    <div style={{position: 'absolute', left: 340, top: 520, width: 400, height: 280, borderRadius: 70, background: '#ff0033', border: '10px solid #fff', transform: `scale(${p})`, boxShadow: '0 0 60px #ff0033'}}><div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '130px solid #fff', borderTop: '75px solid transparent', borderBottom: '75px solid transparent'}} /></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 860, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.5, 0.3)}}>WATCH IT ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1090 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(s, t + 1.0, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };


export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const L = tr.lines; const {T} = mkT(L); const cta = T('cta12'); const real = s >= T('f3a3');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: real ? 'linear-gradient(#5a4a32 0%, #2a2216 100%)' : 'linear-gradient(#f2e6d0 0%, #c9b898 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {!real ? <g transform="translate(540 680) rotate(-4) scale(0.75)" stroke={INK} strokeWidth={9}><rect x={-330} y={-380} width={660} height={760} rx={12} fill="#fffdf4" /><rect x={-330} y={-380} width={660} height={130} fill={RED} /><text y={-290} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill="#fff" stroke="none">MAGAZINE · 2009</text>
          <text y={-20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={280} fill={RED} stroke="none">78%</text>{s > T('f3a2') && <g transform="rotate(-14)"><rect x={-260} y={110} width={520} height={130} rx={14} fill="none" stroke={RED} strokeWidth={14} /><text y={205} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={80} fill={RED} stroke="none">VAGUE?!</text></g>}</g>
          : <g transform="translate(540 560)">{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${(i - 2.5) * 150} 0)`} stroke={INK} strokeWidth={6}><circle cy={-90} r={50} fill={i === 0 ? RED : '#c9a26a'} /><rect x={-44} y={-40} width={88} height={130} rx={26} fill={i === 0 ? RED : '#8a7a52'} /></g>)}<text y={200} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#fff">1 IN 6</text><text y={270} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#ffe8b0">within 12 years · court records</text></g>}
        <rect x={0} y={1400} width={1080} height={520} fill={real ? '#2a2216' : '#a89878'} stroke={INK} strokeWidth={8} />
        <Who id="s1f" who="finn" tr={tr} x={290} y={1170} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f3a2'), p: 'point'}, {t: T('f3a3'), p: 'present'}, {t: T('f3a4'), p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f3a2'), e: 'focused'}, {t: T('f3a4'), e: 'happy'}]} />
        {s < T('r3a1') - 0.3 || s > T('t3a2') - 0.3 ? <Who id="s1t" who="tyler" tr={tr} x={790} y={1180} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'idle'}, {t: T('t3a1'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t3a1'), e: 'laugh'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r3a1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s1r" who="ruth" tr={tr} x={790} y={1180} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f3a4'), e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('f3a2')} text="78% OF NFL PLAYERS GO BROKE?" color="#fff" size={84} />
      <Big y={110} t={T('f3a2')} t2={T('f3a3')} text="A MYTH (KIND OF) 🧐" color={RED} size={100} />
      <Big y={110} t={T('f3a3')} t2={T('r3a1')} text="REAL: 1.9% → 15.7%" color={GOLD} size={100} />
      <Big y={110} t={T('r3a1')} t2={T('f3a4')} text="CHECK THE SOURCE ✅" color={G} size={100} />
      <Big y={110} t={T('f3a4')} t2={T('t3a2')} text="IT'S WHAT YOU KEEP 💰" color={GOLD} size={100} />
      <Big y={110} t={T('f3a5')} t2={cta} text="BEWARE: SNACK MACHINE 🍫" color="#ff9a3c" size={92} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin12-athletes-broke/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const L = tr.lines; const {T} = mkT(L); const cta = T('cta12');
  const amt = s < T('f3b2') ? 885000 : s < T('f3b3') ? 885000 - Math.round(prog(s, T('f3b2'), 3) * 380550) : 504450;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#14284a 0%, #04100a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(540 600) rotate(-3)" stroke={INK} strokeWidth={9}><rect x={-420} y={-170} width={840} height={340} rx={16} fill="#e8f4e0" /><text x={-390} y={-100} fontFamily="Montserrat" fontWeight={900} fontSize={36} fill="#2a5a2a" stroke="none">PAY TO: RAY ROCKET</text>
          <text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill="#1a4a1a" stroke="none">${amt.toLocaleString('en-US')}</text>{s > T('f3b3') && <text y={120} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={40} fill={RED} stroke="none">example · roughly</text>}</g>
        {s > T('f3b2') && s < T('f3b3') && ['AGENT ≤3%', 'FEDERAL TAX', 'STATE TAX', 'JOCK TAX'].map((x, i) => <Sign key={x} x={i % 2 ? 790 : 290} y={850 + Math.floor(i / 2) * 80} text={x} w={420} c={i ? '#fffdf4' : GOLD} size={34} t={T('f3b2') + i * 0.7} />)}
        {s > T('y3b2') && s < T('f3b4') && <g transform="translate(540 860)"><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill={GOLD}>$2M ÷ 50 yrs ≈ <tspan fill={RED}>$40K/yr</tspan></text></g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#0c1a10" stroke={INK} strokeWidth={8} />
        <Who id="s2f" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f3b2'), p: 'point'}, {t: T('f3b3'), p: 'present'}, {t: T('f3b4'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f3b3'), e: 'worried'}, {t: T('f3b4'), e: 'happy'}]} />
        {s < T('r3b1') - 0.3 || s > T('y3b3') - 0.3 ? <g><Who id="s2y" who="ray" tr={tr} x={790} y={1250} R={130} L={RAY} clipY={1920} poses={[{t: 0, p: 'idle'}, {t: T('y3b1'), p: 'armsUp'}, {t: T('y3b2'), p: 'headGrab'}, {t: T('y3b3'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('y3b1'), e: 'laugh'}, {t: T('y3b2'), e: 'shock'}, {t: T('y3b3'), e: 'laugh'}]} sweat={s > T('y3b2') && s < T('y3b3')} /><Jersey x={790} y={1250} R={130} /></g>
          : <g transform={`translate(0 ${interpolate(prog(s, T('r3b1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s2r" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('f3b2')} text="NFL ROOKIE: $885,000" color={G} size={96} />
      <Big y={110} t={T('f3b2')} t2={T('f3b3')} text="NOW TAKE AWAY…" color={RED} size={110} />
      <Big y={110} t={T('f3b3')} t2={T('r3b1')} text="SHORT CAREER ⏱️" color={GOLD} size={110} />
      <Big y={110} t={T('r3b1')} t2={T('f3b4')} text="NO BOAT FOR THE BOAT 🛥️" color="#9fe8ff" size={84} />
      <Big y={110} t={T('f3b4')} t2={T('y3b3')} text="SAVE LIKE IT HAS TO LAST" color={G} size={88} />
      <Big y={110} t={T('y3b3')} t2={cta} text="BORING = THE NEW FLEX 😎" color={GOLD} size={88} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin12-athletes-broke/s2_mix.wav')} />
  </AbsoluteFill>;
};
