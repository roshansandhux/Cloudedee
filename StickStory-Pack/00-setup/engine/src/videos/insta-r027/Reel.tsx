// Instagram Reel r027 – PARABLE "What does anything REALLY cost? One bag of apple seeds explains it." Finn narrates; Tyler (honey cake), Ruth (seeds → orchard).
// Set: hillside orchard, spring morning. Graphics: 3 x 10 coins, giant honey cake → crumbs, drawer + cobwebs + years counter, "cake OR seeds?" choice,
// 5-years-later seedling → orchard, twist "the cake cost an orchard", real-life trade-off card. Concept: opportunity cost.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R027_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#8a5ad8', '#4a2a8a', '#d0b8ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#e87aa8', '#a83a6a', '#ffc8e0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#d8a83a', '#8a6a0a', '#ffe8a0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const Tree: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-12} y={-90} width={24} height={90} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
  <circle cx={0} cy={-130} r={70} fill="#4aa84a" stroke={INK} strokeWidth={6} />{[[-30, -140], [25, -110], [10, -165], [-20, -100]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill="#e83a3a" stroke={INK} strokeWidth={3} />)}</g>;

export const Reel027: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('f03') + 0.2, rIn = T('f05') + 0.4;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const years = Math.max(1, Math.min(5, Math.ceil(interpolate(s, [T('f04', 0.5), T('f04', 0.95)], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));
  const grow = prog(s, T('r01', 0.1), 1.2, Easing.out(Easing.cubic));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #8ad0ff 0%, #c8ecff 50%, #e8f8e0 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={180} cy={300} r={0} fill="#fff" />
        {[[120, 1000], [420, 980], [760, 1010]].map(([x, y], i) => <g key={i} transform={`translate(${(x + s * 12) % 1300 - 120} ${y - 120})`}><ellipse cx={0} cy={0} rx={90} ry={34} fill="#fff" opacity={0.85} /><ellipse cx={50} cy={-18} rx={60} ry={30} fill="#fff" opacity={0.85} /></g>)}
        <path d="M0,1180 Q270,1050 560,1150 T1080,1120 L1080,1440 L0,1440Z" fill="#8ad06a" stroke={INK} strokeWidth={6} />
        {[[110, 1200, 0.8], [330, 1150, 0.7], [960, 1170, 0.85]].map(([x, y, k]) => <Tree key={x} x={x} y={y} k={k} />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#f6fff0')}}><div style={{...A, fontSize: 72}}>SAME START FOR ALL 3</div>
        <div style={{display: 'flex', gap: 12, marginTop: 12}}>{['🧑', '🧔', '👵'].map((e, i) => <div key={i} style={{flex: 1, padding: 10, background: '#fff', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontSize: 70}}>{e}</div><div style={{...A, fontSize: 60}}>🪙 10</div></div>)}</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box('#fff4d8')}}><div style={{...A, fontSize: 70}}>VILLAGER 1: GIANT HONEY CAKE</div>
        <div style={{fontSize: 170, lineHeight: 1.1}}>{s < T('f03', 0.72) ? '🍰' : '🍽️'}</div>
        <div style={{fontWeight: 900, fontSize: 38, color: s < T('f03', 0.72) ? INK : RED}}>{s < T('f03', 0.72) ? 'cost: 🪙 10' : 'gone by lunch 💨'}</div>
        {s > T('t01') && <div style={{marginTop: 10, ...A, fontSize: 52, color: '#a83a6a'}}>"TOTALLY WORTH IT… I THINK?" 🤔</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#f0f0f6')}}><div style={{...A, fontSize: 70}}>VILLAGER 2: CHOOSES NOTHING</div>
        <div style={{fontSize: 130}}>🗄️🪙🕸️</div><div style={{fontWeight: 900, fontSize: 38}}>coins in a drawer · year <span style={{...A, fontSize: 64, color: RED}}>{years}</span></div></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 40}}>VILLAGER 3 ASKS:</div><div style={{...A, fontSize: 74, color: '#1f9a4a', lineHeight: 1.05}}>"WHAT ELSE COULD<br />THESE 10 COINS DO?"</div>
        {s > T('f05', 0.6) && <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 10}}><span style={{fontSize: 100}}>🍰</span><span style={{...A, fontSize: 60}}>OR</span><span style={{fontSize: 100}}>🌱</span></div>}</div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{...A, fontSize: 70}}>⏩ 5 YEARS LATER</div>
        <svg width={820} height={260} style={{overflow: 'visible'}}>{[140, 410, 680].map((x, i) => <Tree key={x} x={x} y={250} k={0.25 + 1.0 * Math.max(0, Math.min(1, grow * 1.3 - i * 0.15))} />)}</svg>
        {s > T('r01', 0.6) && <div style={{fontWeight: 900, fontSize: 38}}>🍎🍎🍎 → 🍰 every Sunday, paid by apples</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 84, lineHeight: 1.08}}>THE CAKE DIDN'T<br />COST 10 COINS.<br />IT COST <span style={{color: '#1f9a4a'}}>AN ORCHARD.</span> 🌳</div>
        {s > T('f06', 0.55) && <div style={{marginTop: 10, fontWeight: 900, fontSize: 34}}>real price = the best thing you gave up</div>}</div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE TRADE-OFFS</div>
        {[['📱 new phone every year', '✈️ the trip you never took'], ['🛍️ "just this once" ×100', '📈 the investing you never started']].map(([a, b], i) => s > T('f07', 0.08 + i * 0.15) &&
          <div key={a} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, padding: '10px 12px', background: '#f6f6fa', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>
            <span style={{flex: 1}}>{a}</span><span style={{...A, fontSize: 40, color: RED}}>=</span><span style={{flex: 1}}>{b}</span></div>)}
        {s > T('f07', 0.62) && <div style={{marginTop: 14, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, ...A, fontSize: 50, color: '#1f9a4a'}}>ASK: WHAT ELSE COULD<br />THIS MONEY DO? 🤔</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#6ab04a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={(i * 137) % 1080} cy={1480 + (i * 53) % 400} r={8} fill={i % 3 ? '#fff' : '#ffd84a'} />)}
        <Who id="r27f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'think'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'smirk'}, {t: T('f05'), e: 'focused'}, {t: T('f06'), e: 'laugh'}, {t: T('f07'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r27t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'holdCup'}, {t: T('t01'), p: 'present'}, {t: T('f04'), p: 'shrug'}, {t: T('f06'), p: 'headGrab'}, {t: T('f07'), p: 'think'}]}
          exprs={[{t: 0, e: 'happy'}, {t: T('t01'), e: 'laugh'}, {t: T('t01', 0.6), e: 'worried'}, {t: T('f05'), e: 'focused'}, {t: T('f06'), e: 'shock'}, {t: T('f07'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r27r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('r01'), p: 'present'}, {t: T('f06'), p: 'point'}, {t: T('f07'), p: 'holdCup'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r01'), e: 'smirk'}, {t: T('f06'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHAT DOES ANYTHING<br /><span style={{color: GOLD}}>REALLY</span> COST?<br /><span style={{color: RED}}>NOT THE PRICE TAG.</span></>} t2={T2('f01') + 0.15} y={400} size={92} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE BAG OF SEEDS 🌱" color={GOLD} size={100} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="CHOICE 1: CAKE 🍰" color="#fff" size={110} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="CHOICE 2: NOTHING 🗄️" color="#fff" size={100} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="CHOICE 3: THINK 💡" color={G} size={104} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="TIME JUMP ⏩" color={G} size={120} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r027" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"TRADE"</span><br />IF THIS CLICKED 🌳</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #4a9a4a 0%, #143a14 55%, #041004 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r027/mix.wav')} />
  </AbsoluteFill>;
};
