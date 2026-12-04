// Instagram Reel r007 – "Christmas is not a surprise" (sinking funds). Finn + Grandma Ruth.
// Set: Ruth's cosy living room in December – green wallpaper, snowy window, little tree with lights. Graphics: December calendar,
// HOLIDAYS jar filling month by month, $1,000 ÷ 12 card, a shelf of labelled jars, the "JARS" jar, "not emergencies" card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R007_DUR = TR.duration + 0.3;
const PINE = '#14402e', CREAM = '#fff6e6', XRED = '#d8283a';
const FINN_X = {...FINN, hoodie: ['#d8283a', '#8a1420', '#ff6a78'] as [string, string, string]};
const RUTH_X = {...RUTH, hoodie: ['#2f7a5a', '#1a4a36', '#6fd3a2'] as [string, string, string]};

const Jar: React.FC<{x: number; y: number; w?: number; label: string; amt?: string; fill: number; color?: string}> = ({x, y, w = 260, label, amt, fill, color = GOLD}) => { const h = w * 1.25;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 60}}>
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      <rect x={w * 0.12} y={0} width={w * 0.76} height={h * 0.1} rx={10} fill="#b07a3a" stroke={INK} strokeWidth={6} />
      <rect x={w * 0.05} y={h * 0.1} width={w * 0.9} height={h * 0.9} rx={w * 0.12} fill="rgba(210,240,255,0.35)" stroke={INK} strokeWidth={7} />
      <rect x={w * 0.05 + 4} y={h - (h * 0.88) * fill} width={w * 0.9 - 8} height={(h * 0.88) * fill - 4} rx={w * 0.1} fill={color} opacity={0.95} /></svg>
    <div style={{position: 'absolute', left: w * 0.12, right: w * 0.12, top: h * 0.38, padding: '6px 0', background: CREAM, border: `5px solid ${INK}`, borderRadius: 10, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: w * 0.12, color: INK}}>{label}</div>
    {amt && <div style={{position: 'absolute', left: -20, right: -20, top: h + 6, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: w * 0.2, color: '#fff', WebkitTextStroke: '5px #000', paintOrder: 'stroke fill'}}>{amt}</div>}</div>; };

const Calendar: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const ring = prog(s, t + 0.7, 0.4);
  return <div style={{position: 'absolute', left: 190, width: 700, top: 360, background: CREAM, border: `9px solid ${INK}`, borderRadius: 26, overflow: 'hidden', transform: `rotate(-2deg) scale(${p})`, fontFamily: S.bold}}>
    <div style={{padding: '14px 0', background: XRED, color: '#fff', textAlign: 'center', fontWeight: 900, fontSize: 54}}>DECEMBER</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', padding: 18, gap: 8}}>{Array.from({length: 31}, (_, i) => <div key={i} style={{position: 'relative', height: 66, textAlign: 'center', lineHeight: '66px', fontWeight: 800, fontSize: 32, color: INK}}>{i + 1}
      {i === 24 && <svg width={90} height={90} style={{position: 'absolute', left: -14, top: -12}}><circle cx={45} cy={45} r={36} fill="none" stroke={XRED} strokeWidth={7} strokeDasharray={`${ring * 230} 230`} /></svg>}</div>)}</div>
    {s > t + 1.3 && <div style={{position: 'absolute', right: 20, bottom: 18, padding: '6px 16px', background: GOLD, border: `5px solid ${INK}`, borderRadius: 12, fontWeight: 900, fontSize: 30, color: INK, transform: 'rotate(-6deg)'}}>SAME DATE EVERY YEAR 🙃</div>}</div>; };

const MONTHS = 'JFMAMJJASOND'.split('');

export const Reel007: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const rIn = T('r01') - 0.35; const ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const mFill = interpolate(s, [T('f02', 0.4), T('f02', 0.4) + 3], [0.03, 1], clamp); const mIdx = Math.min(11, Math.floor(mFill * 12));
  const pJar = usePop(T('f02') - 0.05, T('r02') - 0.05), pShelf = usePop(T('r02') - 0.05, T('f05') - 0.05), pJJ = usePop(T('f04') - 0.05, T('f05') - 0.05);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: `linear-gradient(180deg, #0f2e22 0%, ${PINE} 50%, #1e5a40 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 10}, (_, i) => <rect key={i} x={i * 110} y={0} width={50} height={1400} fill="rgba(255,255,255,0.04)" />)}
        <rect x={720} y={230} width={290} height={300} rx={14} fill="#bcd8f0" stroke={INK} strokeWidth={10} /><path d="M865,230 L865,530 M720,380 L1010,380" stroke={INK} strokeWidth={8} />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={730 + (i * 53) % 270} cy={240 + ((i * 71 + s * 60) % 280)} r={6} fill="#fff" />)}
        <g transform="translate(90 1250) scale(0.72)"><path d="M0,-330 L120,0 L-120,0Z" fill="#1f8a4a" stroke={INK} strokeWidth={7} /><path d="M0,-230 L95,-60 L-95,-60Z" fill="#2fa85a" stroke={INK} strokeWidth={6} />
          {[[-40, -60], [50, -110], [-20, -170], [30, -240], [-60, -20], [70, -20]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={[GOLD, XRED, '#6ee7ff'][i % 3]} opacity={0.5 + 0.5 * Math.abs(Math.sin(s * 3 + i))} />)}
          <path d="M0,-360 l10,22 24,3 -18,16 5,24 -21,-12 -21,12 5,-24 -18,-16 24,-3z" fill={GOLD} stroke={INK} strokeWidth={4} /></g>
      </svg>
      <Calendar t={T('r01') - 0.05} t2={T('f02') - 0.05} />
      {pJar > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, transform: `scale(${pJar})`, transformOrigin: '540px 700px'}}>
        <Jar x={390} y={330} w={300} label="HOLIDAYS" fill={mFill} color={XRED} />
        <div style={{position: 'absolute', left: 120, right: 120, top: 830, display: 'flex', justifyContent: 'space-between'}}>{MONTHS.map((m, i) => <div key={i} style={{width: 56, height: 56, borderRadius: 28, background: i <= mIdx && s > T('f02', 0.4) ? GOLD : '#2a5a46', border: `4px solid ${INK}`, textAlign: 'center', lineHeight: '48px', fontFamily: 'Anton, Impact', fontSize: 32, color: INK}}>{m}</div>)}</div>
        {s > T('f03') - 0.05 && <div style={{position: 'absolute', left: 140, right: 140, top: 940, padding: '16px 0', background: CREAM, border: `8px solid ${INK}`, borderRadius: 24, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 80, color: INK, transform: `rotate(-2deg) scale(${prog(s, T('f03') - 0.05, 0.3, Easing.out(Easing.back(1.8)))})`}}>$1,000 ÷ 12 ≈ <span style={{color: '#1f9a4a'}}>$83/mo</span></div>}</div>}
      {pShelf > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, transform: `scale(${pShelf})`, transformOrigin: '540px 700px', opacity: pJJ > 0.3 ? 0.25 : 1}}>
        <div style={{position: 'absolute', left: 40, right: 40, top: 860, height: 26, background: '#8a5a2a', border: `6px solid ${INK}`, borderRadius: 8}} />
        <Jar x={60} y={470} w={220} label="HOLIDAYS" amt="$83/mo" fill={0.7} color={XRED} />
        <Jar x={320} y={470} w={220} label="CAR INS." amt="$50/mo" fill={0.55} color="#6ab8ff" />
        <Jar x={580} y={470} w={220} label="BIRTHDAYS" amt="$20/mo" fill={0.4} color={GOLD} />
        <Jar x={840} y={540} w={170} label="GIFTS" fill={0.6} color={G} /></div>}
      {pJJ > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, transform: `scale(${pJJ}) rotate(${Math.sin(s * 6) * 2}deg)`, transformOrigin: '540px 700px'}}><Jar x={370} y={380} w={340} label="JARS 🫙" fill={0.35} color="#c9e8ff" /></div>}
      {s > T('f05') - 0.05 && <div style={{position: 'absolute', left: 110, right: 110, top: 500, padding: '34px 20px', background: CREAM, border: `10px solid ${INK}`, borderRadius: 34, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 84, lineHeight: 1.05, color: INK, transform: `rotate(-2deg) scale(${prog(s, T('f05') - 0.05, 0.35, Easing.out(Easing.back(1.6)))})`}}>SAME BILLS.<br /><span style={{color: '#1f9a4a'}}>ZERO PANIC</span> ✅</div>}
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#6a3a22" stroke={INK} strokeWidth={8} />
        <rect x={180} y={1440} width={720} height={60} rx={30} fill={XRED} opacity={0.7} />
        <Who id="r7f" who="finn" tr={TR} x={interpolate(prog(s, rIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 290])} y={1460} R={125} L={FINN_X} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('r01'), p: 'shrug'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('r02'), p: 'think'}, {t: T('f04'), p: 'point'}, {t: T('r03'), p: 'facepalm'}, {t: T('f05'), p: 'armsUp'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('r01'), e: 'happy'}, {t: T('f02'), e: 'focused'}, {t: T('f04'), e: 'shock'}, {t: T('r03'), e: 'laugh'}, {t: T('f05'), e: 'happy'}]} />
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r7r" who="ruth" tr={TR} x={790} y={1470} R={118} L={RUTH_X} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'shrug'}, {t: T('f02'), p: 'holdCup'}, {t: T('r02'), p: 'present'}, {t: T('f04'), p: 'holdCup'}, {t: T('r03'), p: 'point'}, {t: T('f05'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'worried'}, {t: T('f02'), e: 'happy'}, {t: T('r02'), e: 'focused'}, {t: T('f04'), e: 'smirk'}, {t: T('r03'), e: 'laugh'}]} /></g>}
      </svg>
      <Hook text={<>CHRISTMAS IS <span style={{color: XRED}}>NOT</span><br />A SURPRISE 🎄</>} t2={T2('f01') + 0.15} y={430} size={120} />
      <Big y={110} t={T('r01')} t2={T('f02')} text={'"WHERE DID MY MONEY GO?!"'} color={GOLD} size={88} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="A SINKING FUND 🫙" color="#fff" size={112} />
      <Big y={110} t={T('f03')} t2={T('r02')} text="A LITTLE EVERY MONTH" color={G} size={104} />
      <Big y={110} t={T('r02')} t2={T('f04')} text="A JAR FOR EVERYTHING" color={GOLD} size={104} />
      <Big y={110} t={T('f04')} t2={T('f05')} text={'…EVEN "JARS" 😂'} color="#c9e8ff" size={116} />
      <Big y={110} t={T('f05')} t2={cta} text="NO MORE EMERGENCIES" color={G} size={104} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r007" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"FUND"</span><br />FOR NEXT DECEMBER 🎄</>} button="+ FOLLOW" bg={`radial-gradient(ellipse at 50% 38%, #2f8a5a 0%, ${PINE} 55%, #04140c 100%)`} glow="#d8283a" />
    <Audio src={staticFile('insta-r007/mix.wav')} />
  </AbsoluteFill>;
};
