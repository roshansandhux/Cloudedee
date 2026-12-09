// Instagram Reel r016 – PARABLE "Can a raise make you take home less? One village tax collector explains it." Finn narrates; Tyler (myth), Ruth (aha).
// Set: sunny village square with a two-step stone staircase. Graphics: tax rule steps (1 in 10 / 2 in 10), farmer keeps 90, myth card (×),
// truth card 10 + 2 = 12 → keeps 98 (✓), staircase with coins on each step, three villagers card, real-life card, "take the raise".
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R016_DUR = TR.duration + 0.3;
const CARD = '#fffaf0', STONE = '#b8b0a0';
const FINN_T = {...FINN, hoodie: ['#c83a6a', '#8a1a3a', '#f08ab0'] as [string, string, string]};
const TYLER_T = {...TYLER, hoodie: ['#3a9a5a', '#1a5a2a', '#7ad89a'] as [string, string, string]};
const RUTH_T = {...RUTH, hoodie: ['#5a6ad8', '#2a3a9a', '#9aa8ff'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});
const Coin: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = GOLD}) => <ellipse cx={x} cy={y} rx={34} ry={12} fill={c} stroke={INK} strokeWidth={4} />;

const Stairs: React.FC<{t: number; t2: number; extra: number}> = ({t, t2, extra}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const k2 = prog(s, extra, 0.6);
  return <div style={{position: 'absolute', left: 80, right: 80, top: 360, transform: `scale(${p})`}}><div style={{...box(), padding: 16}}>
    <svg width={760} height={460}>
      <path d="M40,420 L40,260 L380,260 L380,120 L720,120 L720,420Z" fill={STONE} stroke={INK} strokeWidth={8} />
      {Array.from({length: 10}, (_, i) => <Coin key={i} x={210} y={240 - i * 14} />)}
      {Array.from({length: Math.round(k2 * 4)}, (_, i) => <Coin key={i} x={550} y={100 - i * 14} c="#ffe28a" />)}
      <text x={210} y={330} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={INK}>FIRST 100</text><text x={210} y={380} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill="#1f9a4a">1 in 10</text>
      <text x={550} y={190} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={INK}>ABOVE 100</text><text x={550} y={240} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={RED}>2 in 10</text>
    </svg><div style={{fontFamily: 'Anton, Impact', fontSize: 56}}>THE TAX COLLECTOR'S RULE</div></div></div>; };

export const Reel016: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const keep = Math.round(interpolate(s, [T('f06', 0.55), T('f06', 0.9)], [90, 98], clamp));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #8fd0ff 0%, #d0ecff 50%, #f0e0c0 80%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[[70, 1080, '#d8a070'], [300, 1050, '#c88a5a'], [760, 1060, '#d8b080'], [960, 1090, '#c8906a']].map(([x, y, c]: any, i) => <g key={i}><rect x={x - 80} y={y} width={160} height={340} fill={c} stroke={INK} strokeWidth={6} /><path d={`M${x - 100},${y} L${x},${y - 80} L${x + 100},${y}Z`} fill="#8a3a2a" stroke={INK} strokeWidth={6} />
          <rect x={x - 30} y={y + 60} width={60} height={60} fill="#bfe6ff" stroke={INK} strokeWidth={5} /></g>)}
      </svg>
      <Stairs t={T('f02') - 0.05} t2={T('f04') - 0.05} extra={T('f03', 0.3)} />
      <Pop t={T('f04') - 0.05} t2={T('t01') - 0.05}><div style={{...box()}}><div style={{fontSize: 110}}>👨‍🌾</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>EARNS 100 → TAX 10</div><div style={{fontFamily: 'Anton, Impact', fontSize: 100, color: '#1f9a4a'}}>KEEPS 90</div></div></Pop>
      <Pop t={T('t01') - 0.05} t2={T('f06') - 0.05} rot={3}><div style={{...box('#ffe0de')}}><div style={{fontWeight: 900, fontSize: 40}}>TYLER'S MATH 🤔</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>ALL 110 × 2 in 10</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 100, color: RED}}>KEEP 88?! 😱</div>{s > T('f05') && <div style={{marginTop: 8, display: 'inline-block', padding: '6px 28px', border: `8px solid ${RED}`, borderRadius: 14, fontFamily: 'Anton, Impact', fontSize: 80, color: RED, transform: 'rotate(-8deg)'}}>MYTH ❌</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('r01') - 0.05} rot={0}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40}}>THE REAL MATH ✅</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 70, lineHeight: 1.2}}>100 × 1/10 = 10<br />+ 10 × 2/10 = 2<br />TAX = 12</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: '#1f9a4a'}}>KEEPS {keep}</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 92, lineHeight: 1.05}}>THE HIGHER STEP ONLY<br />TOUCHES THE COINS<br /><span style={{color: '#1f9a4a'}}>STANDING ON IT</span></div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05} rot={0}><div style={{display: 'flex', gap: 16}}>{[['🙅', 'SAYS NO', 'keeps 90', '#ffe0de', T('f07')], ['💰', 'SAYS YES', 'keeps 98', '#d8f5e2', T('f07', 0.4)], ['😏', 'ASKS FOR 200', 'legend', '#fff0c0', T('f07', 0.75)]].map(([e, h, sub, bg, at]: any, i) => { const on = s >= at;
        return <div key={h} style={{...box(on ? bg : '#cfd8dc'), flex: 1, padding: '20px 8px', opacity: on ? 1 : 0.45}}><div style={{fontSize: 80}}>{e}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 44}}>{h}</div><div style={{fontWeight: 900, fontSize: 30}}>{sub}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 34, color: '#6a6a72', marginTop: 4}}>VILLAGER {i + 1}</div></div>; })}</div></Pop>
      <Pop t={T('f08') - 0.05} t2={T('f09') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, lineHeight: 1.1}}>TAX BRACKETS ARE<br />STEPS, NOT A SWITCH</div>
        <div style={{fontWeight: 900, fontSize: 36, marginTop: 8}}>only money ABOVE each line pays the higher rate</div><div style={{fontWeight: 700, fontSize: 24, color: '#8a8a96'}}>village rates = example only</div></div></Pop>
      <Pop t={T('f09') - 0.05} t2={cta} rot={0}><div style={{...box('#d8f5e2')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: '#1f9a4a'}}>TAKE THE RAISE 💸</div><div style={{fontWeight: 900, fontSize: 36}}>income tax alone can't make you poorer</div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#a8a090" stroke={INK} strokeWidth={8} />
        {Array.from({length: 10}, (_, i) => Array.from({length: 4}, (_, j) => <rect key={`${i}-${j}`} x={i * 110 + (j % 2) * 55 - 30} y={1430 + j * 120} width={104} height={110} rx={10} fill="none" stroke="#8a8270" strokeWidth={4} />))}
        <Who id="r16f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_T} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('t01'), p: 'shrug'}, {t: T('f05'), p: 'point'}, {t: T('f07'), p: 'armsUp'}, {t: T('f08'), p: 'present'}, {t: T('f09'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('t01'), e: 'smirk'}, {t: T('f05'), e: 'focused'}, {t: T('f07'), e: 'laugh'}, {t: T('f09'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r16t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_T} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'recoil'}, {t: T('f05'), p: 'think'}, {t: T('f06', 0.6), p: 'armsUp'}, {t: T('f08'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'shock'}, {t: T('f05'), e: 'focused'}, {t: T('f06', 0.6), e: 'laugh'}, {t: T('f08'), e: 'happy'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r16r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_T} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f07'), p: 'holdCup'}, {t: T('f09'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f07'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>CAN A RAISE MAKE YOU<br />TAKE HOME <span style={{color: RED}}>LESS</span>? 🤔</>} t2={T2('f01') + 0.15} y={420} size={104} />
      <Big y={110} t={T('f02')} t2={T('f04')} text="THE TAX STEPS 🪜" color="#fff" size={116} />
      <Big y={110} t={T('f04')} t2={T('t01')} text="100 COINS → KEEP 90" color={G} size={100} />
      <Big y={110} t={T('t01')} t2={T('f05')} text="A RAISE?! NO WAY 😱" color={RED} size={104} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THAT'S THE MYTH" color={GOLD} size={116} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="110 COINS → KEEP 98" color={G} size={100} />
      <Big y={110} t={T('r01')} t2={T('f07')} text="GRANDMA GETS IT" color="#fff" size={112} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="3 VILLAGERS" color={GOLD} size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r016" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"STEPS"</span><br />IF YOU HEARD THIS MYTH 🪜</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #5a6ad8 0%, #1a2458 55%, #04060e 100%)" glow="#c83a6a" />
    <Audio src={staticFile('insta-r016/mix.wav')} />
  </AbsoluteFill>;
};
