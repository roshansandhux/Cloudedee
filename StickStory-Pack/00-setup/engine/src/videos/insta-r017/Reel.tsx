// Instagram Reel r017 – PARABLE "Why do some people get cheap loans and others get rejected? One village trust book explains it." Finn narrates; Tyler (late), Ruth.
// Set: lender's cottage library at evening (bookshelves, candle glow). Graphics: the giant trust book; page 1 empty + REJECTED stamp,
// page 2 red late marks, page 3 rows of gold stars, "cheapest deal" card, "borrowed small on purpose" card, real-life credit report card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R017_DUR = TR.duration + 0.3;
const PAPER = '#fff6e0', WOOD = '#5a3a20';
const FINN_L = {...FINN, hoodie: ['#2a6a5a', '#0a3a2a', '#6aa89a'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#c8502a', '#8a2a0a', '#f08a6a'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#8a5ac8', '#5a2a8a', '#c0a0f0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = PAPER): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});

const Page: React.FC<{t: number; t2: number; name: string; kind: 'empty' | 'late' | 'stars'; stamp?: number; fillT?: number}> = ({t, t2, name, kind, stamp = 1e9, fillT = 0}) => {
  const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const n = Math.round(interpolate(s, [fillT, fillT + 2.2], [0, 12], clamp));
  return <div style={{position: 'absolute', left: 110, right: 110, top: 340, transform: `rotate(-1deg) scale(${p})`}}>
    <div style={{position: 'relative', padding: '24px 34px 30px', background: PAPER, border: `10px solid ${WOOD}`, borderRadius: 18, boxShadow: '0 18px 0 rgba(0,0,0,0.35)', fontFamily: S.bold, color: INK}}>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 64, borderBottom: '5px solid #c8b890', paddingBottom: 8}}>📖 {name}</div>
      <div style={{minHeight: 420, paddingTop: 14}}>
        {kind === 'empty' && <div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 52, color: '#a8a090', marginTop: 120, textAlign: 'center'}}>…nothing here…</div>}
        {kind === 'late' && Array.from({length: 4}, (_, i) => s > fillT + i * 0.4 && <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 40, margin: '14px 0'}}><span>loan #{i + 1}</span><span style={{color: RED}}>❌ LATE</span></div>)}
        {kind === 'stars' && <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, fontSize: 80, textAlign: 'center'}}>{Array.from({length: n}, (_, i) => <span key={i}>⭐</span>)}</div>}
      </div>
      {s > stamp && <div style={{position: 'absolute', left: '50%', top: '45%', transform: `translate(-50%, -50%) rotate(-14deg) scale(${2 - prog(s, stamp, 0.25, Easing.out(Easing.back(2)))})`, padding: '8px 30px', border: `10px solid ${RED}`, borderRadius: 16, fontFamily: 'Anton, Impact', fontSize: 110, color: RED, background: 'rgba(255,246,224,0.85)'}}>REJECTED</div>}
    </div></div>; };

export const Reel017: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('f06') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a1a10 0%, #4a2e1a 50%, #6a4628 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 4}, (_, r) => <g key={r}><rect x={0} y={260 + r * 260} width={1080} height={20} fill={WOOD} />{Array.from({length: 22}, (_, i) => <rect key={i} x={i * 50 + (r % 2) * 20} y={160 + r * 260} width={38} height={100} fill={['#8a2a2a', '#2a5a8a', '#2a7a4a', '#a8882a', '#5a3a7a'][(i + r) % 5]} stroke={INK} strokeWidth={3} opacity={0.75} />)}</g>)}
        <ellipse cx={540} cy={800} rx={600} ry={500} fill="#ffb84a" opacity={0.10 + 0.03 * Math.sin(s * 7)} />
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box()}}><div style={{fontSize: 140}}>📖🪶</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>THE VILLAGE TRUST BOOK</div><div style={{fontWeight: 900, fontSize: 36}}>who paid back on time?</div></div></Pop>
      <Page t={T('f03') - 0.05} t2={T('t01') - 0.05} name="VILLAGER 1 · never borrowed" kind="empty" stamp={T('f04', 0.85)} />
      <Page t={T('t01') - 0.05} t2={T('f06') - 0.05} name="VILLAGER 2 · Tyler" kind="late" fillT={T('t01', 0.4)} />
      <Page t={T('f06') - 0.05} t2={T('r01') - 0.05} name="VILLAGER 3" kind="stars" fillT={T('f06', 0.3)} />
      <Pop t={T('r01') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#d8f5e2')}}><div style={{fontSize: 120}}>🏡🤝</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90, color: '#1f9a4a'}}>CHEAPEST DEAL IN TOWN</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 90, lineHeight: 1.05}}>SHE BORROWED SMALL<br /><span style={{color: '#1f9a4a'}}>ON PURPOSE</span><br />TO BUILD TRUST ⭐</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 96}}>THE BOOK = YOUR CREDIT REPORT</div>
        <div style={{display: 'flex', gap: 14, marginTop: 12}}><div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>⏰ on-time payments<br />= biggest part of your score</div>
          <div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>📄 no history<br />= approval can be harder</div></div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#3a2414" stroke={INK} strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 120} y={1420} width={8} height={500} fill="#2a180a" />)}
        <Who id="r17f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'point'}, {t: T('f06'), p: 'armsUp'}, {t: T('f08'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'smirk'}, {t: T('f06'), e: 'laugh'}, {t: T('f08'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r17t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'shrug'}, {t: T('f05'), p: 'headGrab'}, {t: T('f06'), p: 'slump'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f05'), e: 'shock'}, {t: T('f06'), e: 'sad'}, {t: T('f08'), e: 'focused'}]} sweat={s > T('f05') && s < T('f07')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r17r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'present'}, {t: T('r01'), p: 'point'}, {t: T('f07'), p: 'holdCup'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r01'), e: 'smirk'}, {t: T('f08'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY SOME GET <span style={{color: G}}>CHEAP LOANS</span><br />AND OTHERS GET <span style={{color: RED}}>REJECTED</span></>} t2={T2('f01') + 0.15} y={420} size={92} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE TRUST BOOK 📖" color={GOLD} size={112} />
      <Big y={110} t={T('f03')} t2={T('t01')} text="VILLAGER 1: NEVER BORROWS" color="#fff" size={88} />
      <Big y={110} t={T('t01')} t2={T('f06')} text="VILLAGER 2: PAYS LATE" color={RED} size={96} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="VILLAGER 3: GOLD STARS ⭐" color={G} size={92} />
      <Big y={110} t={T('r01')} t2={T('f07')} text="THE PAYOFF" color={GOLD} size={124} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r017" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"STARS"</span><br />IF YOU'RE BUILDING YOURS ⭐</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #8a5a2a 0%, #3a2414 55%, #0e0804 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r017/mix.wav')} />
  </AbsoluteFill>;
};
