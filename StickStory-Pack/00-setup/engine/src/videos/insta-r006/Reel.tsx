// Instagram Reel r006 – "Your raise is making you broke" (lifestyle creep). Finn + Tyler.
// Set: Tyler's flashy new apartment (purple walls, gold trim, LED strip). Graphics: raise card + confetti, 3 new bills, income vs spending
// chart (both rise → saved $0), save-half split bar, 5 growing coin stacks to $12,500.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Money} from '../ai-trillion-day/kit';
import {Badge, FINN, G, GOLD, INK, mkT, RED, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R006_DUR = TR.duration + 0.3;
const PURPLE = '#3a1a5c', LED = '#ff5ad1', CARD = '#fff8ee';

const RaiseCard: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 170, right: 170, top: 400, transform: `rotate(-3deg) scale(${p})`}}>
    <svg width={1080} height={900} style={{position: 'absolute', left: -170, top: -300, overflow: 'visible'}}>{Array.from({length: 40}, (_, i) => { const a = i * 2.4, d = (s - t) * 300; return <rect key={i} x={540 + Math.cos(a) * d * (0.5 + (i % 5) / 5)} y={300 + Math.sin(a) * d * 0.6 + (s - t) * (s - t) * 200} width={18} height={10} fill={[GOLD, LED, G, '#6ee7ff'][i % 4]} transform={`rotate(${i * 30 + s * 200} ${540} ${300})`} />; })}</svg>
    <div style={{position: 'relative', padding: '34px 30px', background: CARD, border: `9px solid ${INK}`, borderRadius: 30, textAlign: 'center', fontFamily: S.bold}}>
      <div style={{fontWeight: 900, fontSize: 44, color: INK}}>💼 NEW SALARY</div>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 150, color: '#1f9a4a', lineHeight: 1.1}}>+$5,000</div><div style={{fontWeight: 800, fontSize: 36, color: '#6a6a72'}}>per year 🎉</div></div></div>; };

const Bills: React.FC<{t: number; t2: number; at: number[]}> = ({t, t2, at}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const b: [string, string, string][] = [['🏢', 'Bigger apartment', '+$250/mo'], ['🚗', 'Nicer car payment', '+$150/mo'], ['🍔', 'Delivery every night', '+$20/day']];
  return <div style={{position: 'absolute', left: 120, right: 120, top: 330, transform: `scale(${p})`}}>{b.map(([e, n, c], i) => s >= at[i] &&
    <div key={n} style={{display: 'flex', alignItems: 'center', marginBottom: 22, padding: '18px 24px', background: CARD, border: `8px solid ${INK}`, borderRadius: 24, fontFamily: S.bold, transform: `rotate(${[-2, 1.5, -1][i]}deg) scale(${prog(s, at[i], 0.25, Easing.out(Easing.back(1.8)))})`}}>
      <div style={{fontSize: 80, marginRight: 20}}>{e}</div><div style={{flex: 1, fontWeight: 900, fontSize: 42, color: INK}}>{n}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 52, color: RED}}>{c}</div></div>)}</div>; };

const Chart: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const k = interpolate(s, [t + 0.3, t + 2.2], [0, 1], clamp);
  const pts = (off: number) => Array.from({length: 6}, (_, i) => `${80 + i * 150},${520 - i * 80 * Math.min(1, k * 6 / (i + 1)) - off}`).join(' ');
  return <div style={{position: 'absolute', left: 60, right: 60, top: 320, transform: `scale(${p})`}}>
    <svg width={960} height={640} style={{background: CARD, border: `8px solid ${INK}`, borderRadius: 30}}>
      <polyline points={pts(0)} fill="none" stroke="#1f9a4a" strokeWidth={14} strokeLinejoin="round" /><polyline points={pts(-14)} fill="none" stroke={RED} strokeWidth={14} strokeLinejoin="round" strokeDasharray="30 14" />
      <text x={70} y={80} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#1f9a4a">— pay</text><text x={300} y={80} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={RED}>– – spending</text>
      {k > 0.95 && <g transform="translate(640 540) rotate(-8)"><rect x={-180} y={-60} width={360} height={110} rx={18} fill={RED} stroke={INK} strokeWidth={7} /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={72} fill="#fff">SAVED: $0</text></g>}
    </svg></div>; };

const Split: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const k = prog(s, t + 0.6, 0.6, Easing.out(Easing.cubic));
  return <div style={{position: 'absolute', left: 80, right: 80, top: 420, transform: `scale(${p})`, fontFamily: S.bold, textAlign: 'center'}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 90, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>$5,000 RAISE</div>
    <div style={{display: 'flex', height: 220, marginTop: 20, border: `9px solid ${INK}`, borderRadius: 30, overflow: 'hidden'}}>
      <div style={{width: `${50 + 50 * (1 - k)}%`, background: G, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Anton, Impact', fontSize: 64, color: INK}}>💰 SAVE $2,500</div>
      <div style={{flex: 1, background: GOLD, borderLeft: k > 0.05 ? `9px solid ${INK}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Anton, Impact', fontSize: 64, color: INK, opacity: k}}>🎉 SPEND $2,500</div></div></div>; };

const Stacks: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const yrs = Math.min(5, Math.floor((s - t) / 0.55) + 1);
  return <div style={{position: 'absolute', left: 60, right: 60, top: 300, transform: `scale(${p})`}}>
    <svg width={960} height={720} style={{overflow: 'visible'}}>{Array.from({length: yrs}, (_, i) => <g key={i} transform={`translate(${100 + i * 190} 600)`}>
      {Array.from({length: (i + 1) * 3}, (_, j) => <ellipse key={j} cx={0} cy={-j * 26} rx={70} ry={22} fill={GOLD} stroke={INK} strokeWidth={6} />)}
      <text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">YEAR {i + 1}</text></g>)}</svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: -10, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 120, color: G, WebkitTextStroke: '8px #000', paintOrder: 'stroke fill'}}><Money from={2500} to={12500} t={t} d={2.6} /></div></div>; };

export const Reel006: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35; const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: `linear-gradient(180deg, #1c0a30 0%, ${PURPLE} 55%, #5a2a80 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={0} y={1395} width={1080} height={14} fill={LED} opacity={0.6 + 0.4 * Math.sin(s * 5)} />
        {[120, 960].map((x) => <g key={x}><rect x={x - 70} y={250} width={140} height={190} fill="#2a1240" stroke={GOLD} strokeWidth={8} /><circle cx={x} cy={345} r={40} fill={GOLD} opacity={0.4} /></g>)}
      </svg>
      <RaiseCard t={T('t01') - 0.05} t2={T('f02') - 0.05} />
      <Bills t={T('f02') - 0.05} t2={T('f03') - 0.05} at={[T('f02') - 0.05, W0(T('f02', 0.45)), W0(T('f02', 0.7))]} />
      <Chart t={T('f03') - 0.05} t2={T('f04') - 0.05} />
      <Split t={T('f04') - 0.05} t2={T('f05') - 0.05} />
      <Stacks t={T('f05') - 0.05} t2={T('f06') - 0.05} />
      {s > T('f06') - 0.05 && <div style={{position: 'absolute', left: 120, right: 120, top: 520, padding: '34px 20px', background: CARD, border: `10px solid ${INK}`, borderRadius: 34, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 96, lineHeight: 1.05, color: INK, transform: `rotate(-2deg) scale(${prog(s, T('f06') - 0.05, 0.35, Easing.out(Easing.back(1.6)))})`}}>YOU WON'T<br /><span style={{color: '#1f9a4a'}}>MISS IT</span> 😌</div>}
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#24103a" stroke={INK} strokeWidth={8} />
        <Who id="r6f" who="finn" tr={TR} x={interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 290])} y={1460} R={125} L={FINN} clipY={1920} rim={LED}
          poses={[{t: 0, p: 'point'}, {t: T('t01'), p: 'shrug'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('t02'), p: 'think'}, {t: T('f04'), p: 'present'}, {t: T('f05'), p: 'armsUp'}, {t: T('f06'), p: 'point'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('t01'), e: 'happy'}, {t: T('f02'), e: 'smirk'}, {t: T('f03'), e: 'focused'}, {t: T('f04'), e: 'happy'}, {t: T('f05'), e: 'laugh'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r6t" who="tyler" tr={TR} x={790} y={1465} R={120} L={TYLER} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f02'), p: 'holdCup'}, {t: T('f03'), p: 'recoil'}, {t: T('t02'), p: 'headGrab'}, {t: T('f04'), p: 'think'}, {t: T('t03'), p: 'point'}, {t: T('f06'), p: 'armsUp'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f03'), e: 'shock'}, {t: T('t02'), e: 'worried'}, {t: T('f04'), e: 'focused'}, {t: T('t03'), e: 'happy'}, {t: T('f06'), e: 'laugh'}]} sweat={s > T('f03') && s < T('f04')} /></g>}
      </svg>
      <Hook text={<>YOUR RAISE IS<br />MAKING YOU <span style={{color: RED}}>BROKE</span> 💸</>} t2={T2('f01') + 0.15} y={430} size={118} />
      <Big y={110} t={T('t01')} t2={T('f02')} text="TYLER GOT A RAISE 🎉" color={GOLD} size={104} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="…THEN SPENT ALL OF IT 🫠" color={LED} size={92} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="LIFESTYLE CREEP 🐛" color={RED} size={116} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="EVERY RAISE: SAVE HALF" color={G} size={100} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="5 YEARS LATER… 📈" color={GOLD} size={112} />
      <Big y={110} t={T('f06')} t2={cta} text="THE TRICK 👇" color="#fff" size={120} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r006" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"RAISE"</span><br />IF YOU'LL SAVE HALF 💰</>} button="+ FOLLOW" bg={`radial-gradient(ellipse at 50% 38%, #8a3ac0 0%, ${PURPLE} 55%, #0e0418 100%)`} glow="#ff5ad1" />
    <Audio src={staticFile('insta-r006/mix.wav')} />
  </AbsoluteFill>;
};
const W0 = (x: number) => x;
