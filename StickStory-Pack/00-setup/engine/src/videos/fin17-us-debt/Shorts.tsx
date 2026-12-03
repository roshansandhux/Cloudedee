// fin17 Shorts (9:16, no captions, mouths follow the voice): S1 "it's not China", S2 "the $1.14T interest bill".
// CTA end card (ctx17) WITHOUT a thumbnail image (owner rule). Fictional characters only; numbers ≈ late-2026 official data.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Swipe} from '../fin08-nvidia/kit';
import {Badge, Block, FINN17 as FINN, G, GOLD, INK, IOU, mkT, RED, RUTH17 as RUTH, SHORT1, SHORT2, TYLER17 as TYLER, useTalkT, Who} from './kit';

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
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(255,200,80,0.45)" seed="cta17" rise={60} /></svg>
    {txt(130, 84, '#fff', 0, <>WATCH THE<br /><span style={{color: GOLD}}>FULL BREAKDOWN</span></>)}
    <div style={{position: 'absolute', left: 0, width: 1080, top: 380 - bob * 0.6, textAlign: 'center', fontSize: 120, transform: `scale(${p})`}}>⬆️</div>
    {txt(540, 64, '#fff', 0.6, <>TAP THE <span style={{color: '#ff3355'}}>VIDEO LINK</span><br />JUST BELOW OUR<br />VIDEO TITLE</>)}
    {txt(860, 58, '#c9a8ff', 2.6, <>or check our<br /><span style={{color: '#ff7ad9'}}>INSTAGRAM BIO 📲</span></>)}
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'point'}, {t: t + 3, p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: t + 3, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };






const Pair: React.FC<{tr: any; T: (id: string, f?: number) => number; ruthIds: string[]; swipeIds?: string[]; fP: any[]; fE: any[]; tP: any[]; tE: any[]}> = ({tr, T, ruthIds, swipeIds = [], fP, fE, tP, tE}) => { const {s} = useSec(); const sw = swipeIds.find((id) => s > T(id) - 0.3 && s < tr.lines.find((l: any) => l.id === id).t2 + 0.6); const swT = useTalkT(tr, 'swipe');
  const rr = ruthIds.find((id) => s > T(id) - 0.3 && s < tr.lines.find((l: any) => l.id === id).t2 + 0.6);
  return <>
    <Who id="sf" who="finn" tr={tr} x={290} y={1240} R={140} L={FINN} clipY={1920} poses={fP} exprs={fE} />
    {sw ? <g transform={`translate(0 ${interpolate(prog(s, T(sw) - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Swipe x={700} y={990} s={1} talk={swT} mood="sly" /></g> : !rr ? <Who id="st" who="tyler" tr={tr} x={790} y={1250} R={130} L={TYLER} clipY={1920} poses={tP} exprs={tE} />
      : <g transform={`translate(0 ${interpolate(prog(s, T(rr) - 0.3, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [600, 0])})`}><Who id="sr" who="ruth" tr={tr} x={790} y={1250} R={130} L={RUTH} clipY={1920} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
  </>; };

const Dots: React.FC<{t: number; y: number}> = ({t, y}) => { const {s} = useSec(); if (s < t) return null;
  return <g transform={`translate(40 ${y})`}>{Array.from({length: 100}, (_, i) => { const c = i < 77 ? G : i < 82 ? '#ff6a8a' : i < 83 ? GOLD : '#5a6a7a'; return <circle key={i} cx={(i % 10) * 100 + 50} cy={Math.floor(i / 10) * 52} r={22} fill={c} stroke={INK} strokeWidth={4} opacity={prog(s, t + i * 0.02, 0.2)} />; })}</g>; };

export const Short1: React.FC = () => {
  const {s} = useSec(); const tr = SHORT1; const {T} = mkT(tr.lines); const cta = T('ctx17');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#123a4a 0%, #0a1e28 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f8a2') && <g>{[0, 1, 2, 3, 4, 5].map((i) => <IOU key={i} x={200 + (i % 3) * 340} y={520 + Math.floor(i / 3) * 220 + Math.sin(s * 2 + i) * 14} s={1.4} r={-8 + i * 4} amt="US DEBT" />)}</g>}
        {s >= T('f8a2') && s < T('f8a3') && <g>{([['CHINA', 0.56, GOLD, 0], ['JAPAN', 1.06, '#ff6a8a', 3.2], ['UK', 0.99, '#47d7ff', 4.2]] as [string, number, string, number][]).map(([l, v, c, d], i) => <Block key={l} x={80} y={420 + i * 140} w={320 + v * 560} h={110} c={c} label={l} v={`$${v}T`} t={T('f8a2') + d} />)}
          <text x={540} y={380} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">US DEBT HELD (≈ 2026)</text></g>}
        {s >= T('f8a3') && <g><Dots t={T('f8a3')} y={330} /><text x={540} y={850} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">each dot ≈ 1% of the debt</text>
          {([['AMERICANS ≈ 77', G], ['JAPAN+UK ≈ 5', '#ff6a8a'], ['CHINA ≈ 1.4', GOLD]] as [string, string][]).map(([l, c], i) => <text key={l} x={190 + i * 350} y={905} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill={c} stroke={INK} strokeWidth={4} paintOrder="stroke">{l}</text>)}</g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#1e4a5a" stroke={INK} strokeWidth={8} />
        <Pair tr={tr} T={T} ruthIds={['r8a1', 'r8a2']} fP={[{t: 0, p: 'point'}, {t: T('f8a1'), p: 'present'}, {t: T('f8a2'), p: 'point'}, {t: T('f8a3'), p: 'present'}, {t: T('f8a4'), p: 'armsUp'}]} fE={[{t: 0, e: 'smirk'}, {t: T('f8a1'), e: 'focused'}, {t: T('f8a2'), e: 'smirk'}, {t: T('f8a4'), e: 'happy'}]}
          tP={[{t: 0, p: 'idle'}, {t: T('t8a1'), p: 'present'}, {t: T('t8a2'), p: 'headGrab'}, {t: T('t8a3'), p: 'shrug'}]} tE={[{t: 0, e: 'focused'}, {t: T('t8a1'), e: 'smirk'}, {t: T('t8a2'), e: 'shock'}, {t: T('t8a3'), e: 'confused'}]} />
      </svg>
      <Big y={110} t={0.05} t2={T('f8a1')} text="IT'S NOT CHINA 🤯" color={RED} size={120} />
      <Big y={110} t={T('f8a1')} t2={T('f8a2')} text="$40.85 TRILLION. WHO'S THE LENDER?" color="#fff" size={80} />
      <Big y={110} t={T('f8a2')} t2={T('f8a3')} text="CHINA ≈ 1.4% ONLY" color={GOLD} size={110} />
      <Big y={110} t={T('f8a3')} t2={T('r8a1')} text="THE BIGGEST LENDER: AMERICANS 🇺🇸" color={G} size={84} />
      <Big y={110} t={T('r8a1')} t2={T('t8a3')} text="OWN COOKIE JAR 🍪" color="#fff" size={110} />
      <Big y={110} t={T('t8a3')} t2={cta} text="…INCLUDING YOUR 401(k)" color={GOLD} size={96} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin17-us-debt/s1_mix.wav')} />
  </AbsoluteFill>;
};

export const Short2: React.FC = () => {
  const {s} = useSec(); const tr = SHORT2; const {T} = mkT(tr.lines); const cta = T('ctx17'); const t0 = T('f8b2');
  const bars: [string, number, string][] = [['INTEREST', 1.143, RED], ['MEDICARE', 1.07, '#47d7ff'], ['DEFENSE', 0.918, G]];
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#3a0a10 0%, #14040a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f8b3') && s > T('f8b1') && <g><text x={540} y={470} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill={RED} stroke={INK} strokeWidth={10} paintOrder="stroke">$1.14T</text><text x={540} y={545} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">net interest · 2026</text>
          {s > t0 && <text x={540} y={740} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke">{'$' + Math.round(Math.max(0, s - t0) * 36244).toLocaleString('en-US')}</text>}
          {s > t0 && <text x={540} y={810} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">interest since this sentence started</text>}</g>}
        {s >= T('f8b3') && s < T('r8b1') && bars.map(([l, v, c], i) => <Block key={l} x={80} y={400 + i * 150} w={360 + 520 * v / 1.143} h={120} c={c} label={l} v={`$${v.toFixed(2)}T`} t={T('f8b3') + i * 0.9} />)}
        {s >= T('r8b1') && <g><IOU x={300} y={720} s={2} r={-6} amt="LOW %" c="#e8e8e8" /><text x={540} y={740} textAnchor="middle" fontFamily="Anton, Impact" fontSize={100} fill="#fff">→</text><IOU x={790} y={720} s={2} r={6} amt="HIGHER %" c="#ffe2dc" /></g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#4a1a22" stroke={INK} strokeWidth={8} />
        <Pair tr={tr} T={T} ruthIds={['r8b1']} swipeIds={['s8b1']} fP={[{t: 0, p: 'point'}, {t: T('f8b1'), p: 'present'}, {t: T('f8b2'), p: 'point'}, {t: T('f8b3'), p: 'present'}, {t: T('f8b4'), p: 'point'}]} fE={[{t: 0, e: 'shock'}, {t: T('f8b1'), e: 'focused'}, {t: T('f8b3'), e: 'worried'}, {t: T('f8b4'), e: 'focused'}]}
          tP={[{t: 0, p: 'idle'}, {t: T('t8b1'), p: 'shrug'}, {t: T('t8b2'), p: 'headGrab'}, {t: T('t8b3'), p: 'present'}]} tE={[{t: 0, e: 'focused'}, {t: T('t8b1'), e: 'confused'}, {t: T('t8b2'), e: 'shock'}, {t: T('t8b3'), e: 'smirk'}]} />
      </svg>
      <Big y={110} t={0.05} t2={T('f8b1')} text="MORE THAN THE WHOLE MILITARY 😳" color={RED} size={86} />
      <Big y={110} t={T('f8b1')} t2={T('f8b2')} text="AMERICA'S INTEREST BILL" color="#fff" size={96} />
      <Big y={110} t={T('f8b2')} t2={T('f8b3')} text="≈ $36,000 EVERY SECOND ⏱️" color={GOLD} size={86} />
      <Big y={110} t={T('f8b3')} t2={T('r8b1')} text="INTEREST > DEFENSE 😬" color={RED} size={100} />
      <Big y={110} t={T('r8b1')} t2={T('f8b4')} text="SAME DEBT, BIGGER BILL" color="#fff" size={100} />
      <Big y={110} t={T('f8b4')} t2={cta} text="IT HITS YOUR WALLET TOO 👛" color={G} size={88} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin17-us-debt/s2_mix.wav')} />
  </AbsoluteFill>;
};
