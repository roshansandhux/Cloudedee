// fin15 Shorts (9:16, no captions, mouths follow the voice): S1 "who gets Buffett's $160B", S2 "how big is $160B".
// CTA end card (cta15) WITHOUT a thumbnail image (owner rule). Respectful: Buffett only as a friendly non-speaking cartoon.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Badge, BUFFETT, Certificate, FINN15 as FINN, G, GOLD, INK, mkT, Portrait, RED, RUTH15 as RUTH, SHORT1, SHORT2, TYLER15 as TYLER, useTalkT, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f2a3a 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(120,220,255,0.45)" seed="cta15" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 200, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: G}}>FULL STORY?</span></div>
    <div style={{position: 'absolute', left: 340, top: 520, width: 400, height: 280, borderRadius: 70, background: '#ff0033', border: '10px solid #fff', transform: `scale(${p})`, boxShadow: '0 0 60px #ff0033'}}><div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '130px solid #fff', borderTop: '75px solid transparent', borderBottom: '75px solid transparent'}} /></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 860, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.5, 0.3)}}>WATCH IT ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1090 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(s, t + 1.0, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };





export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const {T} = mkT(tr.lines); const cta = T('cta15'); const trust = s >= T('f6a2'); const cal = s >= T('f6a3');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#1a2440 0%, #0a0e18 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {!trust && <Portrait x={540} y={740} s={0.95}><Who id="s1w" who="-" tr={tr} x={0} y={-20} R={92} L={BUFFETT} clipY={170} poses={[{t: 0, p: 'idle'}]} exprs={[{t: 0, e: 'happy'}]} /></Portrait>}
        {trust && !cal && <g transform="translate(540 740)" stroke={INK} strokeWidth={10}><rect x={-330} y={-300} width={660} height={600} rx={30} fill="#4a5470" /><text y={-180} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={GOLD} stroke="none">≈ 99.5%</text><text y={-120} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke="none">→ CHARITABLE TRUST</text>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 200} 60)`}><rect x={-70} y={-20} width={140} height={110} rx={14} fill={GOLD} /><path d="M-40,-20 L-40,-80 Q0,-120 40,-80 L40,-20" fill="none" strokeWidth={14} /><text y={150} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">{['SUSIE', 'HOWARD', 'PETER'][i]}</text></g>)}</g>}
        {cal && <g transform="translate(540 720)" stroke={INK} strokeWidth={10}><rect x={-260} y={-260} width={520} height={520} rx={20} fill="#fffdf4" /><rect x={-260} y={-260} width={520} height={130} rx={20} fill={RED} /><text y={-170} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#fff" stroke="none">DEADLINE</text><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={INK} stroke="none">DEC 31</text><text y={150} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={RED} stroke="none">2034</text></g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#121a2a" stroke={INK} strokeWidth={8} />
        <Who id="s1f" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('t6a1'), p: 'idle'}, {t: T('f6a2'), p: 'point'}, {t: T('f6a3'), p: 'present'}, {t: T('f6a4'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f6a2'), e: 'smirk'}, {t: T('f6a4'), e: 'happy'}]} />
        {s < T('r6a1') - 0.3 || (s > T('t6a2') - 0.3 && s < T('r6a2') - 0.3) ? <Who id="s1t" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'armsUp'}, {t: T('f6a2'), p: 'headGrab'}, {t: T('t6a2'), p: 'present'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f6a2'), e: 'shock'}, {t: T('t6a2'), e: 'happy'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, (s < T('t6a2') ? T('r6a1') : T('r6a2')) - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s1r" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('t6a1')} text="WHO GETS BUFFETT'S $160B?" color={GOLD} size={84} />
      <Big y={110} t={T('t6a1')} t2={T('f6a2')} text="HIS KIDS?! 🤑" color="#fff" size={110} />
      <Big y={110} t={T('f6a2')} t2={T('r6a1')} text="NOPE: 99.5% → CHARITY" color={G} size={88} />
      <Big y={110} t={T('r6a1')} t2={T('f6a3')} text="ENOUGH TO DO ANYTHING" color="#47d7ff" size={92} />
      <Big y={110} t={T('f6a3')} t2={T('t6a2')} text="DEADLINE: 2034 📅" color={RED} size={104} />
      <Big y={110} t={T('t6a2')} t2={T('f6a5')} text="THE WORLD GETS IT 🌍" color={GOLD} size={100} />
      <Big y={110} t={T('f6a5')} t2={cta} text="DECIDE WHAT MONEY IS FOR" color={G} size={86} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin15-buffett/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const {T} = mkT(tr.lines); const cta = T('cta15');
  const part = s < T('f6b3') ? 0 : s < T('r6b1') ? 1 : 2; const yrs = Math.round(5070 * prog(s, T('f6b2') + 2, 1.2, Easing.out(Easing.cubic)));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #3a2a5a 0%, #0a0614 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {part === 0 && <g transform="translate(540 760)"><circle r={300} fill="#fffdf4" stroke={INK} strokeWidth={12} />{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-270} x2={0} y2={-240} stroke={INK} strokeWidth={10} transform={`rotate(${i * 30})`} />)}<line x1={0} y1={0} x2={0} y2={-250} stroke={RED} strokeWidth={8} transform={`rotate(${s * 360})`} /><circle r={18} fill={INK} />
          {s > T('f6b2') + 2 && <text y={-370} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke">≈ {yrs.toLocaleString('en-US')} YEARS</text>}</g>}
        {part === 1 && <g transform="translate(540 600)">{Array.from({length: 30}, (_, i) => <g key={i} transform={`translate(${(i % 6) * 140 - 350} ${Math.floor(i / 6) * 110 - 260})`} stroke={INK} strokeWidth={4}><circle cy={-30} r={22} fill={['#ffd9b0', '#c98a5e', '#f0c09c', '#8a5634'][i % 4]} /><rect x={-22} y={-8} width={44} height={56} rx={14} fill={['#3f8cff', '#ff7a3a', '#2fd07a', '#9b6bff'][i % 4]} /></g>)}<text y={290} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke">≈ $470 EACH</text></g>}
        {part === 2 && <g><Certificate x={540} y={600} s={1.3} r={-4} text="3 SHARES · ≈ $114" sub="age 11" />{s > T('f6b4') && <text x={540} y={870} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={GOLD} stroke={INK} strokeWidth={7} paintOrder="stroke">MOST CAME AFTER 60</text>}</g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#1a1430" stroke={INK} strokeWidth={8} />
        <Who id="s2f" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f6b2'), p: 'point'}, {t: T('t6b1'), p: 'idle'}, {t: T('f6b3'), p: 'present'}, {t: T('f6b4'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f6b2'), e: 'shock'}, {t: T('f6b3'), e: 'happy'}, {t: T('f6b4'), e: 'focused'}]} />
        {s < T('r6b1') - 0.3 || (s > T('t6b3') - 0.3 && s < T('r6b2') - 0.3) ? <Who id="s2t" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'idle'}, {t: T('t6b1'), p: 'headGrab'}, {t: T('t6b3'), p: 'shrug'}, {t: T('t6b2'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t6b1'), e: 'shock'}, {t: T('t6b3'), e: 'worried'}, {t: T('t6b2'), e: 'laugh'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, (s < T('t6b3') ? T('r6b1') : T('r6b2')) - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s2r" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('f6b2')} text="HOW BIG IS $160 BILLION?" color={GOLD} size={88} />
      <Big y={110} t={T('f6b2')} t2={T('f6b3')} text="$1 A SECOND = 5,000 YEARS" color="#fff" size={84} />
      <Big y={110} t={T('f6b3')} t2={T('r6b1')} text="EVERY AMERICAN: $470" color={G} size={92} />
      <Big y={110} t={T('r6b1')} t2={T('f6b4')} text="IT STARTED WITH $114" color="#47d7ff" size={96} />
      <Big y={110} t={T('f6b4')} t2={T('t6b2')} text="START EARLY ⏳" color={GOLD} size={110} />
      <Big y={110} t={T('t6b2')} t2={T('r6b2')} text="SEE YOU IN 5,000 YEARS 😅" color="#fff" size={84} />
      <Big y={110} t={T('r6b2')} t2={cta} text="START SMALL · STAY PATIENT" color={G} size={86} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin15-buffett/s2_mix.wav')} />
  </AbsoluteFill>;
};
