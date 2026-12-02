// fin13 Shorts (9:16, no captions, mouths follow the voice): S1 "the dryer mystery", S2 "the refund twist".
// CTA end card (cta13) WITHOUT a thumbnail image (owner rule). Fictional characters only.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Appliance, Badge, Court, FINN13 as FINN, G, Gavel, GOLD, INK, mkT, PriceTag, RED, Robot, RUTH13 as RUTH, Sign, SHORT1, SHORT2, TYLER13 as TYLER, useTalkT, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 110, rot = -3}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a1a0a 0%, #030a05 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(255,160,60,0.45)" seed="cta13" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 200, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>WANT THE<br /><span style={{color: G}}>FULL STORY?</span></div>
    <div style={{position: 'absolute', left: 340, top: 520, width: 400, height: 280, borderRadius: 70, background: '#ff0033', border: '10px solid #fff', transform: `scale(${p})`, boxShadow: '0 0 60px #ff0033'}}><div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '130px solid #fff', borderTop: '75px solid transparent', borderBottom: '75px solid transparent'}} /></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 860, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', opacity: prog(s, t + 0.5, 0.3)}}>WATCH IT ON<br /><span style={{color: '#ff3355'}}>YOUTUBE ▶</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1090 + bob, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(s, t + 1.0, 0.3)}}>link in the description & bio ⬇</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };



export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const {T} = mkT(tr.lines); const cta = T('cta13'); const local = s > T('f4a3');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#f4f6fb 0%, #c9d4e6 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={250} width={1080} height={70} fill="#2a7ad8" /><text x={540} y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#fff">APPLIANCE WORLD · 2018</text>
        <Appliance x={300} y={900} kind="washer" s={1.1} /><Appliance x={780} y={900} kind="dryer" s={1.1} />
        <PriceTag x={300} y={470} from={1000} to={1120} t={T('f4a1') + 2.5} s={0.95} />
        <PriceTag x={780} y={470} from={600} to={672} t={T('f4a2') + 1.2} s={0.95} r={-6} />
        {s > T('f4a2') + 2 && s < T('t4a1') + 2 && <text x={780} y={640} textAnchor="middle" fontFamily="Anton, Impact" fontSize={84} fill={RED} stroke="#fff" strokeWidth={6} paintOrder="stroke">NO TARIFF?!</text>}
        {local && s < T('f4a4') + 1 && <Sign x={540} y={1700} text="MADE IN USA: PRICE UP TOO" w={760} size={38} c="#eef4ff" t={T('f4a3') + 0.3} />}
        <rect x={0} y={1400} width={1080} height={520} fill="#b8c2d4" stroke={INK} strokeWidth={8} />
        <Who id="s1f" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('f4a2'), p: 'headGrab'}, {t: T('t4a1'), p: 'idle'}, {t: T('f4a3'), p: 'point'}, {t: T('f4a4'), p: 'present'}, {t: T('f4a5'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f4a2'), e: 'shock'}, {t: T('r4a1'), e: 'happy'}, {t: T('f4a4'), e: 'worried'}, {t: T('f4a5'), e: 'smirk'}]} />
        {s < T('r4a1') - 0.3 || s > T('t4a2') - 0.3 ? <Who id="s1t" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'idle'}, {t: T('t4a1'), p: 'shrug'}, {t: T('t4a2'), p: 'headGrab'}, {t: T('f4a5'), p: 'slump'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t4a1'), e: 'laugh'}, {t: T('t4a2'), e: 'worried'}, {t: T('f4a5'), e: 'sad'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r4a1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s1r" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('f4a2')} text="WASHER TARIFF: +12%" color={RED} size={100} />
      <Big y={110} t={T('f4a2')} t2={T('r4a1')} text="DRYERS ALSO +12%?! 🤯" color="#fff" size={96} />
      <Big y={110} t={T('r4a1')} t2={T('f4a3')} text="THEY'RE A COUPLE ❤️" color={GOLD} size={100} />
      <Big y={110} t={T('f4a3')} t2={T('f4a4')} text="EVEN 'MADE HERE' ROSE" color="#47d7ff" size={96} />
      <Big y={110} t={T('f4a4')} t2={T('f4a5')} text="THE HIDDEN COST 💸" color={RED} size={104} />
      <Big y={110} t={T('f4a5')} t2={cta} text="DON'T PANIC BUY 🧦" color={G} size={104} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin13-tariffs/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const {T} = mkT(tr.lines); const cta = T('cta13'); const court = s >= T('f4b2');
  const fly = prog(s, T('f4b3') + 1.2, 1.2, Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: court ? 'linear-gradient(#5a7ab8 0%, #c9d8f0 70%)' : 'linear-gradient(#0a1430 0%, #1a0a2a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {court ? <Court x={540} y={980} s={0.75} /> : <g transform="translate(540 880)"><Robot x={0} y={0} s={1.6} /><g transform="translate(160 -260) rotate(-12)" stroke={INK} strokeWidth={6}><path d="M-110,-50 L-70,-90 L130,-90 L130,90 L-70,90 L-110,50Z" fill="#ffd86a" /><circle cx={-70} cy={0} r={12} fill="#1a1216" /><text x={30} y={26} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#c9302c" stroke="none">+$2</text></g></g>}
        {court && s < T('f4b3') && <g transform="translate(540 560)"><rect x={-300} y={-110} width={600} height={220} rx={20} fill="rgba(10,14,30,0.9)" stroke={GOLD} strokeWidth={6} /><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill={GOLD}>6 – 3</text></g>}
        {court && s < T('f4b3') && <Gavel x={860} y={760} s={0.8} hit={Math.max(0, 1 - (s - T('f4b2') - 1.5) * 4)} />}
        {s > T('f4b3') && s < T('f4b4') && <g transform={`translate(${300 + fly * 500} ${620 - Math.sin(fly * 3.14) * 160}) rotate(${-8 + fly * 10})`} stroke={INK} strokeWidth={6}><rect x={-200} y={-80} width={400} height={160} rx={10} fill="#e8f4e0" /><text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#2a5a2a" stroke="none">REFUND + INTEREST</text><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill="#1a4a1a" stroke="none">→ IMPORTER</text></g>}
        {s > T('t4b3') && s < cta && <Sign x={540} y={720} text="ROBOTS 20% OFF!" w={560} c={GOLD} size={56} t={T('t4b3') + 0.4} r={-5} />}
        <rect x={0} y={1400} width={1080} height={520} fill={court ? '#d8d2c2' : '#1a1430'} stroke={INK} strokeWidth={8} />
        <Who id="s2f" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={[{t: 0, p: 'present'}, {t: T('t4b1'), p: 'idle'}, {t: T('f4b2'), p: 'point'}, {t: T('f4b3'), p: 'shrug'}, {t: T('f4b4'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f4b2'), e: 'shock'}, {t: T('f4b3'), e: 'smirk'}, {t: T('f4b4'), e: 'happy'}]} />
        {s < T('r4b1') - 0.3 || s > T('t4b3') - 0.3 ? <Who id="s2t" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={[{t: 0, p: 'headGrab'}, {t: T('t4b2'), p: 'armsUp'}, {t: T('f4b3'), p: 'idle'}, {t: T('t4b3'), p: 'shrug'}]} exprs={[{t: 0, e: 'worried'}, {t: T('t4b2'), e: 'laugh'}, {t: T('f4b3'), e: 'focused'}, {t: T('t4b3'), e: 'smirk'}]} />
          : <g transform={`translate(0 ${interpolate(prog(s, T('r4b1') - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="s2r" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('t4b1')} text="WHO PAYS A TARIFF?" color="#fff" size={104} />
      <Big y={110} t={T('t4b1')} t2={T('f4b2')} text="THE IMPORTER: $10,000" color={RED} size={92} />
      <Big y={110} t={T('f4b2')} t2={T('f4b3')} text="SUPREME COURT: 6–3 ⚖️" color={GOLD} size={100} />
      <Big y={110} t={T('f4b3')} t2={T('r4b1')} text="REFUNDS → IMPORTERS ONLY" color={RED} size={88} />
      <Big y={110} t={T('r4b1')} t2={T('f4b5')} text="THANK-YOU SALE? 🤔" color="#47d7ff" size={100} />
      <Big y={110} t={T('f4b5')} t2={T('f4b4')} text="NOW: 10–12.5% · ~60 COUNTRIES" color={GOLD} size={80} />
      <Big y={110} t={T('f4b4')} t2={cta} text="FOLLOW THE MONEY 💸" color={G} size={104} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin13-tariffs/s2_mix.wav')} />
  </AbsoluteFill>;
};
