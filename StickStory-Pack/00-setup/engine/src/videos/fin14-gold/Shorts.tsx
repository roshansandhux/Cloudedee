// fin14 Shorts (9:16, no captions, mouths follow the voice): S1 "gold's big crash in numbers", S2 "all the gold in the world".
// CTA end card (cta14) WITHOUT a thumbnail image (owner rule). Fictional characters only.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Badge, Coin, FINN14 as FINN, G, GOLD, Goldie, INK, mkT, PriceChart, RED, RUTH14 as RUTH, SHORT1, SHORT2, TYLER14 as TYLER, useTalkT, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a2a08 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(255,210,80,0.45)" seed="cta14" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 200, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: G}}>FULL STORY?</span></div>
    <div style={{position: 'absolute', left: 340, top: 520, width: 400, height: 280, borderRadius: 70, background: '#ff0033', border: '10px solid #fff', transform: `scale(${p})`, boxShadow: '0 0 60px #ff0033'}}><div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '130px solid #fff', borderTop: '75px solid transparent', borderBottom: '75px solid transparent'}} /></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 860, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.5, 0.3)}}>WATCH IT ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1090 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(s, t + 1.0, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };




export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const {T} = mkT(tr.lines); const cta = T('cta14');
  const pts: [number, number][] = [[0, 2600], [0.2, 3500], [0.38, 4600], [0.47, 5590], [0.55, 5000], [0.7, 4500], [0.85, 4100], [1, 3480]];
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #3a2a08 0%, #0a0804 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <PriceChart x={110} y={420} w={860} h={520} pts={s < T('f5a2') ? pts.slice(0, 4) : pts} min={2400} max={5900} t={s < T('f5a2') ? 0.4 : T('f5a2')} d={s < T('f5a2') ? 2.2 : 3} labels={s < T('f5a2') ? [[3, '≈ $5,600']] : [[3, '≈ $5,600'], [7, '< $3,500']]} title="GOLD ($/oz) · 2025 → NOV 2026" />
        <rect x={0} y={1400} width={1080} height={520} fill="#1a1408" stroke={INK} strokeWidth={8} />
        <Who id="s1f" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('t5a1'), p: 'idle'}, {t: T('f5a2'), p: 'point'}, {t: T('f5a3'), p: 'present'}, {t: T('f5a4'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f5a2'), e: 'shock'}, {t: T('f5a3'), e: 'focused'}, {t: T('f5a4'), e: 'happy'}]} />
        {s < T('r5a1') - 0.3 || (s > T('t5a2') - 0.3 && s < T('r5a2') - 0.3) ? <Who id="s1t" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'holdLook'}, {t: T('f5a2'), p: 'headGrab'}, {t: T('t5a2'), p: 'shrug'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f5a2'), e: 'shock'}, {t: T('t5a2'), e: 'worried'}]} prop={<Coin x={0} y={0} s={0.6} />} />
          : <g transform={`translate(0 ${interpolate(prog(s, (s < T('t5a2') ? T('r5a1') : T('r5a2')) - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s1r" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('t5a1')} text="GOLD: ≈ $5,600 RECORD 🏆" color={GOLD} size={92} />
      <Big y={110} t={T('t5a1')} t2={T('f5a2')} text="TYLER BOUGHT THE TOP 🤳" color="#fff" size={92} />
      <Big y={110} t={T('f5a2')} t2={T('f5a3')} text="−37% IN 10 MONTHS 📉" color={RED} size={100} />
      <Big y={110} t={T('f5a3')} t2={T('r5a1')} text="RATES · DOLLAR · CASH · HYPE" color="#47d7ff" size={80} />
      <Big y={110} t={T('r5a1')} t2={T('t5a2')} text="RUTH: 1980 DÉJÀ VU" color={GOLD} size={100} />
      <Big y={110} t={T('t5a2')} t2={T('f5a4')} text="NOTHING IS 100% SAFE" color={RED} size={96} />
      <Big y={110} t={T('f5a4')} t2={cta} text="SPREAD IT OUT ✅" color={G} size={104} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin14-gold/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const {T} = mkT(tr.lines); const cta = T('cta14'); const gt = useTalkT(tr, 'goldie'); const field = s >= T('f5b2');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: field ? 'linear-gradient(#7ab8f0 0%, #cfe8ff 50%)' : 'radial-gradient(ellipse at 50% 30%, #4a3410 0%, #0a0804 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {!field && <g transform="translate(540 760)">{Array.from({length: 30}, (_, i) => <g key={i} transform={`translate(${((i * 97) % 700) - 350} ${-((i * 53) % 400)})`}><Coin x={0} y={0} s={0.6} r={i * 17} /></g>)}<text y={180} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={GOLD} stroke={INK} strokeWidth={7} paintOrder="stroke">≈ 216,000 TONNES</text></g>}
        {field && <g><path d="M-100,900 L1180,900 L1180,1500 L-100,1500Z" fill="#3aa04a" /><g transform="translate(540 960)" stroke="#fff" strokeWidth={6} fill="none"><rect x={-460} y={-40} width={920} height={300} /><line x1={0} y1={-40} x2={0} y2={260} /><circle cy={110} r={70} /></g>
          <g transform={`translate(540 900) scale(${prog(s, T('f5b2') + 1.5, 0.6, Easing.out(Easing.back(1.4)))})`} stroke={INK} strokeWidth={8}><path d="M-110,0 L110,0 L110,-220 L-110,-220Z" fill={GOLD} /><path d="M-110,-220 L-50,-280 L170,-280 L110,-220Z" fill="#ffe58a" /><path d="M110,0 L170,-60 L170,-280 L110,-220Z" fill="#b8800a" /></g>
          <text x={540} y={560} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">ONE CUBE ≈ 22 m</text></g>}
        {s > T('o5b1') - 0.3 && s < T('f5b3') + 0.5 && <Goldie x={820} y={700} s={0.42} talk={gt} />}
        <rect x={0} y={1400} width={1080} height={520} fill={field ? '#2a7a3a' : '#1a1408'} stroke={INK} strokeWidth={8} />
        <Who id="s2f" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('t5b1'), p: 'idle'}, {t: T('f5b2'), p: 'point'}, {t: T('f5b3'), p: 'present'}, {t: T('f5b4'), p: 'facepalm'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f5b2'), e: 'happy'}, {t: T('f5b3'), e: 'focused'}, {t: T('f5b4'), e: 'laugh'}]} />
        {s < T('r5b1') - 0.3 || s > T('t5b2') - 0.3 ? <Who id="s2t" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'armsUp'}, {t: T('t5b3'), p: 'shrug'}, {t: T('t5b2'), p: 'holdLook'}]} exprs={[{t: 0, e: 'shock'}, {t: T('t5b3'), e: 'worried'}, {t: T('t5b2'), e: 'happy'}]} prop={s > T('t5b2') ? <Coin x={0} y={0} s={0.6} /> : undefined} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r5b1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s2r" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('t5b1')} text="ALL GOLD EVER MINED?" color={GOLD} size={100} />
      <Big y={110} t={T('t5b1')} t2={T('f5b2')} text="A MOUNTAIN? 🏔️" color="#fff" size={110} />
      <Big y={110} t={T('f5b2')} t2={T('o5b1')} text="ONE 22 m CUBE 🤯" color={GOLD} size={110} />
      <Big y={110} t={T('o5b1')} t2={T('f5b3')} text="RARE = PRICEY 💎" color="#fff" size={110} />
      <Big y={110} t={T('f5b3')} t2={T('r5b1')} text="BUT IT PAYS 0% · −37%" color={RED} size={90} />
      <Big y={110} t={T('r5b1')} t2={T('f5b4')} text="A SLICE, NOT THE PIE 🥧" color={G} size={92} />
      <Big y={110} t={T('f5b4')} t2={cta} text="$2,000 PAPERWEIGHT? 😅" color={GOLD} size={92} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin14-gold/s2_mix.wav')} />
  </AbsoluteFill>;
};
