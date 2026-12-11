// Instagram Reel r020 – PARABLE "Why does the house always win? One village fair wheel explains it." Finn narrates; Tyler (I'm due), Ruth (owns a snack stall).
// Set: village fair at night (string lights, tents). Graphics: spinning wheel 18 red / 18 black / 2 green (American roulette layout), 18-of-38 bar,
// Tyler's coin pile shrinking, "the wheel has no memory" card, genius card, Ruth's stall, "keeps ~5 of every 100" card (2/38 = 5.26%), real-life card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R020_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#8a4ad8', '#4a1a9a', '#c8a0ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#2ab8a8', '#0a7a6a', '#8af0e0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#e8a02a', '#a8600a', '#ffd88a'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.35)'});

const Wheel: React.FC<{t: number; t2: number; hi?: number}> = ({t, t2, hi = 1e9}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const rot = s * 60; const n = 38, R = 255; const col = (i: number) => (i === 0 || i === 19 ? '#1fa84a' : i % 2 ? '#d8262a' : '#1a1a1a');
  return <svg width={1080} height={760} style={{position: 'absolute', left: 0, top: 250, transform: `scale(${p})`}}>
    <g transform={`translate(540 360) rotate(${rot})`}>
      <circle r={R + 30} fill="#c8902a" stroke={INK} strokeWidth={9} />
      {Array.from({length: n}, (_, i) => { const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI; const g = i === 0 || i === 19; const dim = s > hi && !g ? 0.35 : 1;
        return <path key={i} d={`M0,0 L${R * Math.cos(a0)},${R * Math.sin(a0)} A${R},${R} 0 0 1 ${R * Math.cos(a1)},${R * Math.sin(a1)}Z`} fill={col(i)} stroke="#f0d890" strokeWidth={2} opacity={dim} />; })}
      <circle r={90} fill="#8a5a2a" stroke={INK} strokeWidth={7} /><circle r={30} fill={GOLD} stroke={INK} strokeWidth={5} />
    </g>
    <path d="M540,10 L515,-30 L565,-30Z" fill={GOLD} stroke={INK} strokeWidth={6} transform="translate(0 85)" />
  </svg>; };

export const Reel020: React.FC = () => {
  const {s, f} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const coins = Math.round(interpolate(s, [T('f05', 0.3), T('f05', 0.95)], [100, 0], clamp));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #0e0a2a 0%, #2a1a4a 55%, #4a2a4a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[0, 1].map((r) => <path key={r} d={`M-20,${280 + r * 120} Q540,${380 + r * 120} 1100,${280 + r * 120}`} fill="none" stroke="#3a2a1a" strokeWidth={4} />)}
        {Array.from({length: 26}, (_, i) => { const r = i % 2, x = (Math.floor(i / 2) / 12) * 1080; const y = 280 + r * 120 + 100 * (1 - Math.pow((x - 540) / 560, 2)) * 1; return <circle key={i} cx={x} cy={y + 8} r={12} fill={['#ffd05a', '#ff6a8a', '#6ae0ff', '#8aff8a'][(i + Math.floor(f / 10)) % 4]} />; })}
        {[[40, '#d84a4a'], [800, '#4a8ad8']].map(([x, c]: any) => <g key={x} transform={`translate(${x} 1060)`}><path d="M0,360 L120,0 L240,360Z" fill={c} stroke={INK} strokeWidth={6} /><path d="M60,180 L120,0 L180,180Z" fill="#fff" opacity={0.25} /></g>)}
      </svg>
      <Wheel t={T('f02') - 0.05} t2={T('t01') - 0.05} hi={T('f04', 0.2)} />
      {s > T('f03') && s < T('t01') - 0.05 && <div style={{position: 'absolute', left: 80, right: 80, top: 920, ...box(s > T('f04') ? '#ffe0de' : '#fff8e0'), padding: '16px 20px'}}>
        {s < T('f04') ? <div style={{fontFamily: 'Anton, Impact', fontSize: 64}}>RED = WIN 2 COINS 🔴 … 50/50?</div>
          : <><div style={{fontFamily: 'Anton, Impact', fontSize: 64, color: RED}}>YOU WIN 18 OF 38</div><div style={{height: 34, background: '#eee', border: `5px solid ${INK}`, borderRadius: 12, overflow: 'hidden', marginTop: 8, display: 'flex'}}>
            <div style={{width: `${(18 / 38) * 100}%`, background: G}} /><div style={{width: `${(2 / 38) * 100}%`, background: '#1fa84a', opacity: 0.4}} /></div><div style={{fontWeight: 900, fontSize: 30, marginTop: 6}}>≈ 47% – not 50%. The 2 green = the keeper's 🟢</div></>}</div>}
      <Pop t={T('t01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#fff0c0')}}>
        {s < T('f05') ? <><div style={{fontSize: 110}}>🔴❓</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90}}>"I'M DUE!"</div><div style={{fontWeight: 900, fontSize: 36}}>lost 5 in a row → next must be red?</div></>
          : <><div style={{fontFamily: 'Anton, Impact', fontSize: 74, lineHeight: 1.05}}>THE WHEEL HAS<br /><span style={{color: RED}}>NO MEMORY</span> 🧠❌</div>
            <div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: coins ? INK : RED, marginTop: 6}}>🪙 {coins}</div><div style={{fontWeight: 900, fontSize: 32}}>{coins ? 'coins left…' : 'GONE BY SUNRISE 🌅'}</div></>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box()}}><div style={{fontSize: 120}}>🏆😎</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>WON ONCE = "GENIUS"</div>
        {s > T('f06', 0.65) && <div style={{fontFamily: 'Anton, Impact', fontSize: 64, color: RED, marginTop: 8}}>…BACK NEXT WEEK 🔁</div>}</div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f07') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontSize: 130}}>🥨🍿🏪</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, color: '#1f9a4a', lineHeight: 1.05}}>SHE DOESN'T SPIN.<br />SHE SELLS SNACKS.</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 40}}>EVERY 100 COINS PLAYED…</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 6, margin: '14px 20px'}}>{Array.from({length: 100}, (_, i) => <div key={i} style={{height: 34, borderRadius: 17, background: i >= 95 && s > T('f07', 0.6) ? '#1fa84a' : GOLD, border: `3px solid ${INK}`}} />)}</div>
        {s > T('f07', 0.6) && <div style={{fontFamily: 'Anton, Impact', fontSize: 70, color: '#1f9a4a'}}>~5 GO TO THE HOUSE 🟢</div>}<div style={{fontWeight: 800, fontSize: 26, color: '#6a6a7a'}}>2 green ÷ 38 slots ≈ 5.26%</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta} rot={2}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 80, lineHeight: 1.05}}>CASINOS & LOTTERIES:<br /><span style={{color: RED}}>BUILT TO WIN</span></div>
        {s > T('f08', 0.45) && <div style={{display: 'flex', gap: 12, marginTop: 14}}><div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>🎉 fun money you can afford to lose</div>
          <div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>🚫 never your savings</div></div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#2a1a2a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 137) % 1080} cy={1450 + ((i * 89) % 440)} r={5} fill={['#ffd05a', '#ff6a8a', '#6ae0ff'][i % 3]} opacity={0.5} />)}
        <Who id="r20f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffd05a"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'shrug'}, {t: T('f04'), p: 'point'}, {t: T('f05'), p: 'facepalm'}, {t: T('f06'), p: 'shrug'}, {t: T('f07'), p: 'present'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'smirk'}, {t: T('f05'), e: 'worried'}, {t: T('f06'), e: 'smirk'}, {t: T('f07'), e: 'shock'}, {t: T('f08'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r20t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffd05a"
          poses={[{t: 0, p: 'armsUp'}, {t: T('f05'), p: 'headGrab'}, {t: T('f06'), p: 'slump'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f05'), e: 'shock'}, {t: T('f06'), e: 'sad'}, {t: T('f08'), e: 'focused'}]} sweat={s > T('f05') && s < T('f06')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r20r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffd05a"
          poses={[{t: 0, p: 'holdCup'}, {t: T('f07'), p: 'point'}, {t: T('f08'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f07'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DOES <span style={{color: GOLD}}>THE HOUSE</span><br /><span style={{color: RED}}>ALWAYS WIN?</span> 🎡</>} t2={T2('f01') + 0.15} y={420} size={108} />
      <Big y={110} t={T('f02')} t2={T('f04')} text="ONE FAIR WHEEL 🎡" color={GOLD} size={108} />
      <Big y={110} t={T('f04')} t2={T('t01')} text="NOT 50/50 ❌" color={RED} size={124} />
      <Big y={110} t={T('t01')} t2={T('f06')} text="VILLAGER 1: 'I'M DUE'" color="#fff" size={96} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="VILLAGER 2: 'GENIUS'" color="#fff" size={96} />
      <Big y={110} t={T('r01')} t2={T('f07')} text="VILLAGER 3: THE STALL 🥨" color={G} size={92} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r020" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"WHEEL"</span><br />IF SOMEONE THINKS THEY'RE DUE 🎡</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #6a3a8a 0%, #2a1a4a 55%, #0a0614 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r020/mix.wav')} />
  </AbsoluteFill>;
};
