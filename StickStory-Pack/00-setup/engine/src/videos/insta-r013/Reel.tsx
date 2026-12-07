// Instagram Reel r013 – PARABLE "Why pay for insurance you might never use? One village explains it." Finn narrates; Tyler (no plan), Ruth (aha).
// Set: village of little wooden houses at dusk with a big copper pot in the square. Graphics: 100-house grid (1 on fire), "whose house?" card,
// 50-year savings jar, the shared pot with coins dropping in, 99 + 1 card, "sharing a risk" card, lucky card, real-life card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R013_DUR = TR.duration + 0.3;
const CARD = '#fffaf0', COPPER = '#c8742a';
const FINN_V = {...FINN, hoodie: ['#8a3ac0', '#5a1a8a', '#c08af0'] as [string, string, string]};
const TYLER_V = {...TYLER, hoodie: ['#d8323e', '#8a121a', '#ff8a90'] as [string, string, string]};
const RUTH_V = {...RUTH, hoodie: ['#2a8a5a', '#0a5a3a', '#6ad8a0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});
const House: React.FC<{x: number; y: number; s?: number; fire?: boolean; t?: number}> = ({x, y, s = 1, fire, t = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-20} y={-10} width={40} height={30} fill="#c89a5a" stroke={INK} strokeWidth={3} /><path d="M-26,-8 L0,-30 L26,-8Z" fill="#8a4a2a" stroke={INK} strokeWidth={3} />
  {fire && <path d={`M-14,-20 Q-6,${-50 - 6 * Math.sin(t * 20)} 0,-26 Q6,${-56 - 6 * Math.cos(t * 18)} 14,-20Z`} fill="#ff7a1a" stroke="#d8321a" strokeWidth={3} />}</g>;

export const Reel013: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const potFill = interpolate(s, [T('f06', 0.3), T('f06', 0.3) + 2.5], [0.05, 0.85], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a2a6a 0%, #8a4a8a 40%, #ffa86a 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={60 + (i * 89) % 300} r={3} fill="#fff" opacity={0.6} />)}
        <path d="M0,1150 Q270,1060 540,1120 T1080,1100 L1080,1420 L0,1420Z" fill="#4a6a3a" />
        {Array.from({length: 9}, (_, i) => <House key={i} x={60 + i * 120} y={1140 - (i % 2) * 30} s={2} />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f04') - 0.05} rot={0}><div style={{...box()}}><svg width={760} height={420}>{Array.from({length: 100}, (_, i) => i === 37 ? null : <House key={i} x={40 + (i % 10) * 75} y={40 + Math.floor(i / 10) * 40} s={1} />)}{s > T('f02', 0.6) && <g><circle cx={565} cy={160} r={58} fill="none" stroke={RED} strokeWidth={8} /><House x={565} y={170} s={2} fire t={s} /></g>}{s <= T('f02', 0.6) && <House x={565} y={160} s={1} />}</svg>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 64}}>{s < T('f03') ? '100 HOUSES · ~1 FIRE A YEAR 🔥' : "WHOSE? NOBODY KNOWS 🤷"}</div></div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#ffe0de')}}><div style={{fontSize: 120}}>🙈</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>FAMILY 1: "NOT US"</div><div style={{fontWeight: 900, fontSize: 36}}>no plan at all</div></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#e6eef8')}}><div style={{fontSize: 120}}>🫙⏳</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>FAMILY 2: SAVE ALONE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 70, color: RED}}>≈ 50 YEARS TO REBUILD</div></div></Pop>
      {s > T('f06') - 0.05 && s < T('r01') - 0.05 && <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(540 700) scale(${usePopSafe(s, T('f06') - 0.05)})`}>
        {Array.from({length: 10}, (_, i) => { const k = ((s - T('f06')) * 0.9 + i * 0.1) % 1; return <circle key={i} cx={-200 + i * 44} cy={-320 + 300 * k} r={18} fill={GOLD} stroke={INK} strokeWidth={4} opacity={k < 0.95 ? 1 : 0} />; })}
        <path d="M-260,-60 Q-280,240 0,260 Q280,240 260,-60Z" fill={COPPER} stroke={INK} strokeWidth={10} /><ellipse cx={0} cy={-60} rx={262} ry={50} fill="#5a2a0a" stroke={INK} strokeWidth={8} />
        <ellipse cx={0} cy={-60} rx={240 * potFill} ry={40 * potFill} fill={GOLD} />
        <rect x={-230} y={60} width={460} height={90} rx={18} fill={CARD} stroke={INK} strokeWidth={7} /><text y={122} textAnchor="middle" fontFamily="Anton, Impact" fontSize={58} fill={INK}>THE VILLAGE POT</text></g></svg>}
      <Pop t={T('r01') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 110, lineHeight: 1.05}}>99 PAY A LITTLE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 80, color: '#1f9a4a'}}>1 DOESN'T LOSE EVERYTHING</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>INSURANCE =</div><div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: '#2a6ad8'}}>SHARING A RISK 🤝</div><div style={{fontWeight: 900, fontSize: 36}}>not buying a thing</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={T('f09') - 0.05} rot={3}><div style={{...box('#d8f5e2')}}><div style={{fontSize: 120}}>🍀</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>NEVER USED IT?<br />YOU'RE THE LUCKY ONE</div></div></Pop>
      <Pop t={T('f09') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 76, lineHeight: 1.1}}>MANY PAY IN → FEW DISASTERS PAID</div>
        <div style={{display: 'flex', gap: 14, marginTop: 14}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>🔥 big disaster<br />→ insurance</div>
          <div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>🔧 small problem<br />→ emergency fund</div></div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#6a5a3a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={40 + i * 76} cy={1500 + (i % 3) * 120} r={14} fill="#8a7a5a" />)}
        <Who id="r13f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_V} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f04'), p: 'shrug'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}, {t: T('f09'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'worried'}, {t: T('f04'), e: 'smirk'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}, {t: T('f08'), e: 'laugh'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r13t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_V} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'shrug'}, {t: T('f05'), p: 'think'}, {t: T('f06'), p: 'holdCup'}, {t: T('f08'), p: 'armsUp'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f05'), e: 'worried'}, {t: T('f06'), e: 'happy'}, {t: T('f08'), e: 'laugh'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r13r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_V} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'present'}, {t: T('f07'), p: 'holdCup'}, {t: T('f09'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f07'), e: 'smirk'}]} /></g>}
      </svg>
      <Hook text={<>WHY PAY FOR INSURANCE<br />YOU MIGHT <span style={{color: GOLD}}>NEVER USE</span>? 🏠</>} t2={T2('f01') + 0.15} y={420} size={100} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE VILLAGE 🏘️" color="#fff" size={120} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="TOO BIG TO SAVE FOR" color={RED} size={104} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="FAMILY 1: HOPES" color={GOLD} size={112} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="FAMILY 2: GRINDS" color="#fff" size={112} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="FAMILY 3: SHARES 🤝" color={G} size={108} />
      <Big y={110} t={T('r01')} t2={T('f07')} text="THE DEAL" color={GOLD} size={124} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THAT'S INSURANCE" color="#fff" size={116} />
      <Big y={110} t={T('f08')} t2={T('f09')} text="THE TWIST 🍀" color={G} size={124} />
      <Big y={110} t={T('f09')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r013" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"POOL"</span><br />IF IT FINALLY MAKES SENSE 🤝</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #8a4a8a 0%, #2a1a4a 55%, #08040e 100%)" glow="#c8742a" />
    <Audio src={staticFile('insta-r013/mix.wav')} />
  </AbsoluteFill>;
};
const usePopSafe = (s: number, t: number) => Math.min(1, Math.max(0, (s - t) / 0.35)) ** 0.6;
