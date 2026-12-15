// Instagram Reel r029 – PARABLE "Can a tiny 1% fee really cost you $17,000? Two orchard keepers explain it." Finn narrates; Tyler (fancy 1% keeper), Ruth (tiny-fee keeper).
// Set: two fenced fields at autumn dusk (violet sky, orange light). Graphics: fancy-hat keeper "1 in 100/yr" vs old-cap keeper "1 in 2,000/yr", cellar villager,
// 30-year counter with two growing tree groves, final scoreboard $57,435 vs $75,063 (≈$17,600 gap, example 7%), real-life "expense ratio" card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R029_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#2a3a6a', '#0a1a3a', '#8a9ad8'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#8a3ab8', '#4a0a7a', '#d8a8ff'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#c83a3a', '#7a0a0a', '#ffa8a8'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const Grove: React.FC<{n: number; c: string}> = ({n, c}) => <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, minHeight: 120, alignContent: 'flex-end'}}>{Array.from({length: n}, (_, i) => <span key={i} style={{fontSize: 34, filter: c}}>🌳</span>)}</div>;

export const Reel029: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('f03') + 0.1, rIn = T('f04') + 0.1;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const yr = Math.round(interpolate(s, [T('f06', 0.05), T('f06', 0.9)], [0, 30], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const yr2 = interpolate(s, [T('f07', 0.25), T('f07', 0.85)], [0, 30], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #4a2a6a 0%, #b84a6a 38%, #ff9a4a 62%, #ffd08a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={540} cy={1110} r={130} fill="#ffe0a0" opacity={0.9} />
        <path d="M0,1150 L1080,1150 L1080,1440 L0,1440Z" fill="#c8883a" stroke={INK} strokeWidth={6} /><line x1={540} y1={1150} x2={540} y2={1440} stroke={INK} strokeWidth={6} />
        {Array.from({length: 22}, (_, i) => <g key={i}><line x1={i * 50 + 10} y1={1180} x2={i * 50 + 10} y2={1240} stroke="#6a3a1a" strokeWidth={8} /></g>)}
        <rect x={0} y={1192} width={1080} height={8} fill="#6a3a1a" /><rect x={0} y={1218} width={1080} height={8} fill="#6a3a1a" />
        {[[90, 1330], [260, 1300], [420, 1340], [650, 1320], [820, 1300], [990, 1340]].map(([x, y]) => <g key={x}><rect x={x - 7} y={y - 50} width={14} height={50} fill="#6a3a1a" /><circle cx={x} cy={y - 75} r={40} fill="#d86a2a" stroke={INK} strokeWidth={5} /></g>)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fff4e0')}}><div style={{...A, fontSize: 70}}>SAME ORCHARD × 2 🌳🌳</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}>{['🧑‍🌾 + 🌳🌳🌳', '👵 + 🌳🌳🌳'].map((t) => <div key={t} style={{flex: 1, padding: 12, background: '#fff', border: `6px solid ${INK}`, borderRadius: 16, fontSize: 50}}>{t}</div>)}</div>
        {s > T('f02', 0.6) && <div style={{marginTop: 10, fontWeight: 900, fontSize: 36}}>each hires a keeper 🧺</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box()}}><div style={{display: 'flex', gap: 14}}>
        <div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontSize: 80}}>🎩</div><div style={{fontWeight: 900, fontSize: 28}}>Tyler's keeper takes</div><div style={{...A, fontSize: 60, color: RED}}>1 IN 100</div><div style={{fontWeight: 900, fontSize: 26}}>every year (1%)</div></div>
        <div style={{flex: 1, padding: 12, background: s > T('f04') ? '#d8f5e2' : '#f4f4f4', border: `6px solid ${INK}`, borderRadius: 16, opacity: s > T('f04') ? 1 : 0.35}}><div style={{fontSize: 80}}>🧢</div><div style={{fontWeight: 900, fontSize: 28}}>Ruth's keeper takes</div><div style={{...A, fontSize: 60, color: '#1f9a4a'}}>1 IN 2,000</div><div style={{fontWeight: 900, fontSize: 26}}>every year (0.05%)</div></div></div>
        {s > T('t01') && s < T('f04') && <div style={{marginTop: 12, ...A, fontSize: 54, color: '#7a2aa8'}}>"1%? THAT'S NOTHING! NICE HAT!" 🎩</div>}
        {s > T('f05') && <div style={{marginTop: 12, padding: 10, background: '#f0f0f6', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>🔒 villager 3: apples in the cellar · new trees: 0</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05}><div style={{...box('#fff8e8')}}><div style={{...A, fontSize: 70}}>⏩ YEAR {yr} OF 30</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}><div style={{flex: 1, padding: 10, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>🎩 1% keeper</div><Grove n={4 + Math.round(yr * 0.3)} c="saturate(0.6)" /></div>
          <div style={{flex: 1, padding: 10, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>🧢 tiny-fee keeper</div><Grove n={4 + Math.round(yr * 0.43)} c="none" /></div></div>
        {s > T('r01', 0.5) && <div style={{marginTop: 10, ...A, fontSize: 56, color: '#1f9a4a'}}>RUTH'S: ~31% BIGGER 🌳</div>}</div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05} rot={2}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 38}}>💵 $10,000 · 30 YEARS · example 7%/yr</div>
        <div style={{display: 'flex', gap: 14, marginTop: 12}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>1% fee</div><div style={{...A, fontSize: 70, color: RED}}>{fmt(10000 * Math.pow(1.06, yr2))}</div></div>
          <div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>0.05% fee</div><div style={{...A, fontSize: 70, color: '#1f9a4a'}}>{fmt(10000 * Math.pow(1.0695, yr2))}</div></div></div>
        {s > T('f07', 0.88) && <div style={{marginTop: 12, ...A, fontSize: 64, color: RED}}>GAP ≈ $17,600 😱</div>}</div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box('#fff0c0')}}><div style={{fontWeight: 900, fontSize: 42}}>📰 REAL LIFE: FIND THE</div><div style={{...A, fontSize: 96, color: RED}}>"EXPENSE RATIO"</div>
        {s > T('f08', 0.3) && <div style={{marginTop: 8, fontWeight: 900, fontSize: 34}}>many index funds: well under 0.1% 👀</div>}
        {s > T('f08', 0.65) && <div style={{marginTop: 12, ...A, fontSize: 56}}>THE HAT DOESN'T MAKE<br />THE APPLES GROW 🎩🚫</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#8a6a3a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 30}, (_, i) => <path key={i} d={`M${(i * 73) % 1080},${1460 + (i * 41) % 420} q12,-10 24,0`} fill="none" stroke="#d86a2a" strokeWidth={6} />)}
        <Who id="r29f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffd08a"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'point'}, {t: T('f08'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'smirk'}, {t: T('f06'), e: 'focused'}, {t: T('f07'), e: 'worried'}, {t: T('f08'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r29t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffd08a"
          poses={[{t: 0, p: 'think'}, {t: T('t01'), p: 'present'}, {t: T('f04'), p: 'holdCup'}, {t: T('f07', 0.8), p: 'headGrab'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('t01'), e: 'laugh'}, {t: T('f04'), e: 'smirk'}, {t: T('f06'), e: 'focused'}, {t: T('f07', 0.8), e: 'shock'}, {t: T('f08'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r29r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffd08a"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01'), p: 'present'}, {t: T('f07'), p: 'point'}, {t: T('f08'), p: 'holdCup'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r01'), e: 'smirk'}, {t: T('f07'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>CAN A TINY <span style={{color: GOLD}}>1% FEE</span><br />REALLY COST YOU<br /><span style={{color: RED}}>$17,000?</span> 😳</>} t2={T2('f01') + 0.15} y={400} size={98} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="TWO ORCHARD KEEPERS 🧺" color={GOLD} size={90} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="FANCY HAT vs OLD CAP 🎩🧢" color="#fff" size={84} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THE CELLAR 🔒" color="#fff" size={120} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="30 YEARS LATER ⏩" color={G} size={108} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="IN REAL MONEY 💵" color={RED} size={108} />
      <Big y={110} t={T('f08')} t2={cta} text="YOUR MOVE 👀" color="#fff" size={120} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r029" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"FEES"</span><br />IF YOU'LL CHECK 🔍</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #8a3ab8 0%, #2a0a4a 55%, #08020e 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r029/mix.wav')} />
  </AbsoluteFill>;
};
