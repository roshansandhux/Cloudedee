// fin16 Shorts (9:16, no captions, mouths follow the voice): S1 "the real monthly cost of a house", S2 "is renting throwing money away?".
// CTA end card (cta16) WITHOUT a thumbnail image (owner rule). Fictional characters only; example numbers labelled.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Badge, Block, FINN16 as FINN, G, GOLD, House, INK, mkT, RED, RUTH16 as RUTH, SHORT1, SHORT2, TYLER16 as TYLER, useTalkT, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
/** owner rule 2026-12-02: new CTA end card – "tap the video link just below our video title… or check our Instagram bio" (no thumbnail image) */
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  const txt = (top: number, size: number, c: string, d: number, children: React.ReactNode) => <div style={{position: 'absolute', left: 40, width: 1000, top, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1.12, color: c, WebkitTextStroke: `${size * 0.08}px #000`, paintOrder: 'stroke fill', opacity: prog(s, t + d, 0.3), transform: `scale(${0.85 + 0.15 * prog(s, t + d, 0.3)})`}}>{children}</div>;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2a0a 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(255,200,80,0.45)" seed="cta16" rise={60} /></svg>
    {txt(130, 84, '#fff', 0, <>WATCH THE<br /><span style={{color: GOLD}}>FULL BREAKDOWN</span></>)}
    <div style={{position: 'absolute', left: 0, width: 1080, top: 380 - bob * 0.6, textAlign: 'center', fontSize: 120, transform: `scale(${p})`}}>⬆️</div>
    {txt(540, 64, '#fff', 0.6, <>TAP THE <span style={{color: '#ff3355'}}>VIDEO LINK</span><br />JUST BELOW OUR<br />VIDEO TITLE</>)}
    {txt(860, 58, '#c9a8ff', 2.6, <>or check our<br /><span style={{color: '#ff7ad9'}}>INSTAGRAM BIO 📲</span></>)}
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'point'}, {t: t + 3, p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: t + 3, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };






const Pair: React.FC<{tr: any; T: (id: string, f?: number) => number; ruthIds: string[]; fP: any[]; fE: any[]; tP: any[]; tE: any[]}> = ({tr, T, ruthIds, fP, fE, tP, tE}) => { const {s} = useSec();
  const rr = ruthIds.find((id) => s > T(id) - 0.3 && s < tr.lines.find((l: any) => l.id === id).t2 + 0.6);
  return <>
    <Who id="sf" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={fP} exprs={fE} />
    {!rr ? <Who id="st" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={tP} exprs={tE} />
      : <g transform={`translate(0 ${interpolate(prog(s, T(rr) - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="sr" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
  </>; };

export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const {T} = mkT(tr.lines); const cta = T('ctx16');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#f4e6c8 0%, #d8c49c 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f7a2') && <House x={540} y={760} s={2} />}
        {s >= T('f7a2') && <g><Block x={140} y={820} w={800} h={110} c="#3f6ad8" label="MORTGAGE" v="$2,172" t={T('f7a2') - 0.2} /><Block x={140} y={700} w={800} h={110} c="#9b6bff" label="PROPERTY TAX" v="$333" t={T('f7a2') + 0.8} /><Block x={140} y={580} w={800} h={110} c="#2fa89a" label="INSURANCE" v="$200" t={T('f7a2') + 2.8} /><Block x={140} y={460} w={800} h={110} c="#e8742a" label="REPAIRS" v="$333" t={T('f7a2') + 4.4} />
          {s > T('f7a3') && <text x={540} y={400} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">≈ $3,040/mo</text>}</g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#a88a5a" stroke={INK} strokeWidth={8} />
        <Pair tr={tr} T={T} ruthIds={['r7a1', 'r7a2']} fP={[{t: 0, p: 'point'}, {t: T('f7a1'), p: 'present'}, {t: T('f7a2'), p: 'point'}, {t: T('f7a3'), p: 'present'}, {t: T('f7a4'), p: 'point'}]} fE={[{t: 0, e: 'shock'}, {t: T('f7a1'), e: 'happy'}, {t: T('f7a2'), e: 'focused'}, {t: T('f7a4'), e: 'happy'}]}
          tP={[{t: 0, p: 'armsUp'}, {t: T('t7a2'), p: 'headGrab'}, {t: T('t7a3'), p: 'present'}]} tE={[{t: 0, e: 'laugh'}, {t: T('t7a2'), e: 'shock'}, {t: T('t7a3'), e: 'smirk'}]} />
      </svg>
      <Big y={110} t={0.05} t2={T('f7a1')} text="STOP! 🛑 LOOK AT THIS NUMBER" color={RED} size={92} />
      <Big y={110} t={T('f7a1')} t2={T('f7a2')} text="$400K HOUSE = $2,172/mo?" color="#fff" size={86} />
      <Big y={110} t={T('f7a2')} t2={T('f7a3')} text="NOT SO FAST… 🧾" color={RED} size={110} />
      <Big y={110} t={T('f7a3')} t2={T('r7a1')} text="≈ $3,040 + $92K UP FRONT" color={GOLD} size={84} />
      <Big y={110} t={T('r7a1')} t2={T('t7a3')} text="COMPARE THE WHOLE COST" color={G} size={90} />
      <Big y={110} t={T('t7a3')} t2={cta} text="PRICE = TRAILER 🎬" color="#fff" size={104} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin16-rent-vs-buy/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const {T} = mkT(tr.lines); const cta = T('ctx16');
  const B: [string, string, number][] = [['RENT', '#ff7ad9', 0.3], ['INTEREST', RED, T('f7b2') + 1.2], ['TAX', '#9b6bff', T('f7b2') + 2.2], ['INSURANCE', '#2fa89a', T('f7b2') + 3.2], ['REPAIRS', '#e8742a', T('f7b2') + 4.2]];
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#e8e0d0 0%, #c8bca4 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {B.map(([l, c, t], i) => s > t && <g key={l} transform={`translate(${i === 0 ? 540 : 290 + ((i - 1) % 2) * 500} ${i === 0 ? 330 : 560 + Math.floor((i - 1) / 2) * 220}) scale(${prog(s, t, 0.3, Easing.out(Easing.back(1.6)))})`} stroke={INK} strokeWidth={7}><path d="M-110,-90 L110,-90 L85,90 L-85,90Z" fill={c} /><text y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke="none">{l}</text>{[0, 1, 2].map((k) => <circle key={k} cx={-30 + k * 30} cy={110 + ((s * 120 + k * 40) % 80)} r={9} fill="#7fd46a" stroke="none" />)}</g>)}
        <rect x={0} y={1400} width={1080} height={520} fill="#8a7a5a" stroke={INK} strokeWidth={8} />
        <Pair tr={tr} T={T} ruthIds={['r7b1', 'r7b2']} fP={[{t: 0, p: 'point'}, {t: T('f7b1'), p: 'present'}, {t: T('f7b2'), p: 'point'}, {t: T('f7b3'), p: 'present'}, {t: T('f7b4'), p: 'point'}]} fE={[{t: 0, e: 'smirk'}, {t: T('f7b1'), e: 'focused'}, {t: T('f7b3'), e: 'smirk'}, {t: T('f7b4'), e: 'happy'}]}
          tP={[{t: 0, p: 'idle'}, {t: T('t7b1'), p: 'shrug'}, {t: T('t7b2'), p: 'armsUp'}]} tE={[{t: 0, e: 'focused'}, {t: T('t7b1'), e: 'laugh'}, {t: T('t7b2'), e: 'laugh'}]} />
      </svg>
      <Big y={110} t={0.05} t2={T('f7b1')} text="WHAT NOBODY TELLS YOU 🤫" color={GOLD} size={96} />
      <Big y={110} t={T('f7b1')} t2={T('f7b2')} text={'"RENT = THROWING MONEY AWAY"?'} color="#fff" size={80} />
      <Big y={110} t={T('f7b2')} t2={T('t7b1')} text="OWNERS LOSE MONEY TOO 🪣" color={RED} size={86} />
      <Big y={110} t={T('t7b1')} t2={T('f7b3')} text="…JUST WITH A NICER LAWN 🌳" color={G} size={84} />
      <Big y={110} t={T('f7b3')} t2={T('r7b1')} text="YEAR 1: MOSTLY INTEREST" color={GOLD} size={90} />
      <Big y={110} t={T('r7b1')} t2={T('f7b4')} text="WHAT DO YOU DO WITH THE DIFFERENCE?" color="#47d7ff" size={70} />
      <Big y={110} t={T('f7b4')} t2={cta} text="INVEST IT = RENTING CAN WIN" color={G} size={80} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin16-rent-vs-buy/s2_mix.wav')} />
  </AbsoluteFill>;
};
