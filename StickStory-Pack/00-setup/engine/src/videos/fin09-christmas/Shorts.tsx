// fin09 Shorts (9:16, StickStory look): S1 "Scammers love Christmas" (Jingles security countdown), S2 "What would it cost to be Santa?" (fun maths).
// Every speaker on screen, captions, CTA end card (cta9) WITHOUT a thumbnail image (owner rule).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Sparkle} from '../../styles/stickstory/fx';
import {Money} from '../ai-trillion-day/kit';
import {Badge, beanie, Captions, elfHat, FINN, Gift, GOLD, GREEN, INK, JINGLES, Lights, mkT, RED, RUTH, santaHat, SHORT1, SHORT2, Snow, SNOW, Who} from './kit';
import {Fireplace, Tree} from './scenesA';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.08}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.07}px 0 #0a0608`}}>{text}</div>;
};
const Cta: React.FC<{t: number}> = ({t}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #5a1420 0%, #12040a 75%)'}}>
    <Snow n={70} w={1080} h={1920} seed={21} />
    <div style={{position: 'absolute', left: 0, width: 1080, top: 200, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: GOLD}}>FULL VIDEO?</span></div>
    <div style={{position: 'absolute', left: 340, top: 520, width: 400, height: 280, borderRadius: 70, background: '#ff0033', border: '10px solid #fff', transform: `scale(${p})`, boxShadow: '0 0 60px #ff0033'}}><div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '130px solid #fff', borderTop: '75px solid transparent', borderBottom: '75px solid transparent'}} /></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 860, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.5, 0.3)}}>WATCH IT ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1090 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(s, t + 1.0, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" lines={[{id: 'c', who: 'finn', t, t2: t + 99, text: ''}]} x={540} y={1460} R={130} L={FINN} clipY={1920} hat={santaHat} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };

// ---------- Short 1: scammers love Christmas ----------
const TRICKS: [string, string, string, string][] = [['j9a1', '1', '📦 "PACKAGE STUCK" TEXT', '#ff9a3c'], ['j9a2', '2', '🎮 $49 CONSOLE', '#3fd0ff'], ['j9a3', '3', '🎁 "PAY IN GIFT CARDS"', GOLD], ['j9a4', '4', '🐶 FAKE CHARITY', '#ff7ad9']];
export const Short1: React.FC = () => {
  const {s} = useSec(); const L = SHORT1.lines; const {T} = mkT(L); const cta = T('cta9'); const alarm = Math.sin(s * 12) > 0 && s < T('j9a1') ? 1 : 0;
  const cur = [...TRICKS].reverse().find(([id]) => s >= T(id));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#0e1a2a 0%, #0a1220 60%, #04080e 100%)'}}>
      <div style={{position: 'absolute', inset: 0, background: `rgba(255,30,40,${alarm * 0.15})`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${30 + (i % 3) * 350} ${980 + Math.floor(i / 3) * 0 - 260})`} stroke={INK} strokeWidth={5}><rect width={320} height={200} rx={10} fill="#0a1a10" />{Array.from({length: 5}, (_, j) => <rect key={j} x={20} y={20 + j * 34} width={60 + ((i * 7 + j * 13) % 200)} height={12} fill="#3aff8a" opacity={0.35} strokeWidth={0} />)}</g>)}
        <rect x={0} y={1400} width={1080} height={520} fill="#102030" stroke={INK} strokeWidth={8} />
        <Who id="s1f" who="finn" lines={L} x={290} y={1170} R={140} L={FINN} clipY={1920} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('f9a2'), p: 'point'}, {t: T('f9a4'), p: 'recoil'}, {t: T('f9a6'), p: 'point'}]} exprs={[{t: 0, e: 'worried'}, {t: T('f9a2'), e: 'focused'}, {t: T('f9a4'), e: 'angry'}, {t: T('f9a6'), e: 'focused'}]} />
        {s < T('r9a1') - 0.3 || s > T('f9a6') ? <Who id="s1j" who="jingles" lines={L} x={790} y={1180} R={130} L={JINGLES} clipY={1920} hat={elfHat} rim="#ff6a6a" poses={[{t: 0, p: 'armsUp'}, {t: T('j9a1'), p: 'point'}, {t: T('j9a2'), p: 'present'}, {t: T('j9a3'), p: 'point'}, {t: T('j9a4'), p: 'shrug'}, {t: T('j9a5'), p: 'present'}]} exprs={[{t: 0, e: 'shock'}, {t: T('j9a1'), e: 'angry'}, {t: T('j9a4'), e: 'sad'}, {t: T('j9a5'), e: 'happy'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r9a1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s1r" who="ruth" lines={L} x={790} y={1180} R={130} L={RUTH} clipY={1920} hat={beanie('#7b4fc4')} poses={[{t: 0, p: 'phone'}, {t: T('f9a6'), p: 'point'}]} exprs={[{t: 0, e: 'angry'}, {t: T('f9a6'), e: 'smirk'}]} /></g>}
      </svg>
      <Big y={170} t={0.1} t2={T('j9a1')} text="🚨 SCAMMERS LOVE CHRISTMAS" color={RED} size={96} />
      {cur && s < T('r9a1') && <div style={{position: 'absolute', left: 60, top: 150, width: 960, padding: '26px 30px', borderRadius: 26, background: 'rgba(10,12,18,0.92)', border: `8px solid ${cur[3]}`, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, color: '#fff', transform: `scale(${prog(s, T(cur[0]), 0.3, Easing.out(Easing.back(1.6)))})`}}>
        <div style={{fontSize: 130, color: cur[3]}}>#{cur[1]}</div><div style={{fontSize: 64}}>{cur[2]}</div>
        <div style={{display: 'inline-block', marginTop: 14, padding: '4px 24px', border: `7px solid ${RED}`, color: RED, fontSize: 70, transform: `rotate(-8deg) scale(${prog(s, T(cur[0]) + 1.3, 0.2)})`}}>SCAM</div></div>}
      <Big y={200} t={T('r9a1')} t2={T('f9a6')} text="'GRANDSON' NEEDS GIFT CARDS? 📞✖" color="#d9c2ff" size={78} />
      <Big y={170} t={T('f9a6')} t2={T('j9a5')} text={<><Money from={0} to={15.9} t={T('f9a6') + 0.3} d={1} dec={1} unit="B" /><br /><span style={{fontSize: 60, color: '#fff'}}>LOST TO FRAUD IN 2025 (FTC)</span></>} color={RED} size={150} />
      <Big y={170} t={T('j9a5')} t2={cta} text="SLOW DOWN · CHECK · NO GIFT CARDS ✅" color={GREEN} size={80} />
      <Captions lines={L} y={1580} size={70} per={3} w={1080} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} />
    <Audio src={staticFile('fin09-christmas/s1_mix.wav')} />
  </AbsoluteFill>;
};

// ---------- Short 2: what would it cost to be Santa? ----------
export const Short2: React.FC = () => {
  const {s} = useSec(); const L = SHORT2.lines; const {T} = mkT(L); const cta = T('cta9');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#3a1a22 0%, #2a1018 60%, #12060a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <Lights x1={-40} x2={1120} y={60} sag={30} n={16} />
        <g transform="translate(0 260)"><Fireplace x={260} y={840} /><Tree x={900} y={860} s={0.85} /></g>
        <rect x={0} y={1400} width={1080} height={520} fill="#4a2a1a" stroke={INK} strokeWidth={8} />
        <Who id="s2f" who="finn" lines={L} x={290} y={1170} R={140} L={FINN} clipY={1920} hat={santaHat} poses={[{t: 0, p: 'think'}, {t: T('f9b2'), p: 'present'}, {t: T('f9b3'), p: 'headGrab'}, {t: T('f9b5'), p: 'present'}, {t: T('f9b6'), p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f9b2'), e: 'focused'}, {t: T('f9b3'), e: 'shock'}, {t: T('f9b5'), e: 'happy'}]} />
        {s < T('r9b1') - 0.3 || s > T('f9b5') ? <Who id="s2j" who="jingles" lines={L} x={790} y={1180} R={130} L={JINGLES} clipY={1920} hat={elfHat} poses={[{t: 0, p: 'idle'}, {t: T('j9b1'), p: 'present'}, {t: T('j9b2'), p: 'point'}, {t: T('j9b3'), p: 'shrug'}, {t: T('j9b4'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('j9b3'), e: 'smirk'}, {t: T('j9b4'), e: 'happy'}]}
          prop={<g stroke={INK} strokeWidth={4}><rect x={-44} y={-60} width={88} height={110} fill="#f4e2b8" /><text y={0} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={22} fill={RED} stroke="none">SANTA $</text></g>} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r9b1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s2r" who="ruth" lines={L} x={790} y={1180} R={130} L={RUTH} clipY={1920} hat={santaHat} poses={[{t: 0, p: 'holdCup'}, {t: T('r9b1', 0.5), p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r9b1', 0.5), e: 'laugh'}]} /></g>}
      </svg>
      <Snow n={40} w={1080} h={1920} seed={23} o={0.5} />
      <Big y={170} t={0.1} t2={T('j9b1')} text="🎅 WHAT DOES IT COST TO BE SANTA?" color={GOLD} size={92} />
      <Big y={170} t={T('j9b1')} t2={T('f9b2')} text={<>2.4 BILLION<br /><span style={{fontSize: 60, color: '#fff'}}>KIDS ON EARTH (UNICEF)</span></>} color="#9fe8ff" size={130} />
      <Big y={170} t={T('f9b2')} t2={T('j9b2')} text={<><Money from={0} to={48} t={T('f9b2') + 0.4} d={1} unit="B" /><br /><span style={{fontSize: 60, color: '#fff'}}>JUST IN $20 TOYS 🧸</span></>} color={GOLD} size={150} />
      <Big y={170} t={T('j9b2')} t2={T('f9b3')} text="⏰ 32 HOURS OF MIDNIGHTS" color="#ff9a3c" size={96} />
      <Big y={170} t={T('f9b3')} t2={T('j9b3')} text={<>20,833<br /><span style={{fontSize: 60, color: '#fff'}}>VISITS EVERY SECOND 🛷</span></>} color={RED} size={150} />
      <Big y={170} t={T('j9b3')} t2={T('r9b1')} text="🦌 REINDEER UNION: TRIPLE PAY + 🥕" color="#ff7ad9" size={84} />
      <Big y={170} t={T('r9b1')} t2={T('f9b5')} text="NO RENT · PAYS CASH 💵" color={GREEN} size={100} />
      <Big y={170} t={T('f9b5')} t2={T('f9b6')} text="THE SECRET = SAVING ALL YEAR" color={GOLD} size={88} />
      <Big y={170} t={T('f9b6')} t2={cta} text={<>$100/MONTH<br /><span style={{fontSize: 64, color: '#fff'}}>beats $1,200 of debt</span></>} color={GREEN} size={140} />
      <Captions lines={L} y={1580} size={70} per={3} w={1080} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} />
    <Audio src={staticFile('fin09-christmas/s2_mix.wav')} />
  </AbsoluteFill>;
};
export {Gift, Particles, Sparkle, SNOW};
