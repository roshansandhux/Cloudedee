// Instagram Reel r039 – PARABLE "Are you paying money just to get your own money? One village well explains it." Finn narrates; Tyler (far well daily), Ruth (one jug a week at her own well).
// Set: two green hill villages with stone wells, bright midday, dusty path between. Graphics: own well FREE vs far well 1 coin + own village 1 coin = 2 per bucket,
// Tyler 5 trips × 2 = 10 coins a week, villager 2 staring at clouds with a cup, Ruth one big jug = 0, twist, real life: ATM fees – own bank ATMs, bigger withdrawals, cash back.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R039_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#3aa8d8', '#0a6a98', '#b0e8ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#d84a4a', '#981a1a', '#ffb0b0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#8ac83a', '#4a880a', '#d8ffa0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const Well: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-70} y={-70} width={140} height={70} fill="#9a9aa8" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((r) => <line key={r} x1={-70} y1={-70 + r * 23} x2={70} y2={-70 + r * 23} stroke={INK} strokeWidth={2} />)}
  <rect x={-62} y={-170} width={10} height={100} fill="#6a3a1a" /><rect x={52} y={-170} width={10} height={100} fill="#6a3a1a" /><path d="M-85,-165 L0,-210 L85,-165Z" fill="#b84a2a" stroke={INK} strokeWidth={5} />
  <line x1={0} y1={-165} x2={0} y2={-110} stroke={INK} strokeWidth={3} /><rect x={-14} y={-110} width={28} height={24} fill="#8a5a2a" stroke={INK} strokeWidth={3} /></g>;

export const Reel039: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const trips = Math.min(5, Math.max(0, Math.floor(interpolate(s, [T('f04'), T('f04', 0.5)], [0, 5.99], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #4ab8f8 0%, #a8e0ff 60%, #e8f8ff 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={900} cy={720} r={70} fill="#fff4a0" />
        {[[200, 760], [640, 820]].map(([x, y], i) => <g key={i} transform={`translate(${(x + s * 15) % 1300 - 100} ${y})`}><ellipse rx={90} ry={32} fill="#fff" /><ellipse cx={50} cy={-18} rx={60} ry={28} fill="#fff" /></g>)}
        <path d="M-20,1100 Q250,960 520,1080 T1100,1000 L1100,1440 L-20,1440Z" fill="#7ac84a" stroke={INK} strokeWidth={6} />
        <path d="M150,1300 Q500,1160 900,1080" fill="none" stroke="#d8b87a" strokeWidth={34} strokeLinecap="round" />
        {[[80, 1150], [190, 1170]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-40} y={-70} width={80} height={70} fill="#f0d8a8" stroke={INK} strokeWidth={4} /><path d="M-50,-70 L0,-110 L50,-70Z" fill="#a84a2a" stroke={INK} strokeWidth={4} /></g>)}
        {[[860, 1030], [960, 1010]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-34} y={-60} width={68} height={60} fill="#e0c8f0" stroke={INK} strokeWidth={4} /><path d="M-42,-60 L0,-94 L42,-60Z" fill="#4a5ab8" stroke={INK} strokeWidth={4} /></g>)}
        <Well x={330} y={1260} s={0.9} /><Well x={760} y={1080} s={0.6} />
        <text x={330} y={1300} textAnchor="middle" fontFamily="Anton, Impact" fontSize={34} fill={INK}>YOUR WELL</text><text x={760} y={1110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={26} fill={INK}>FAR WELL</text>
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f04') - 0.05}><div style={{...box('#fbf3dc')}}><div style={{...A, fontSize: 66}}>🪣 ONE BUCKET OF WATER</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}>
          <div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>your own well</div><div style={{...A, fontSize: 80, color: '#1f9a4a'}}>FREE</div></div>
          {s > T('f02', 0.5) && <div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>the far well</div>
            <div style={{...A, fontSize: 56, color: RED, lineHeight: 1.1}}>1 🪙{s > T('f03') ? <> + 1 🪙</> : null}</div>
            {s > T('f03', 0.15) && <div style={{fontWeight: 900, fontSize: 22}}>far well + your village</div>}</div>}</div>
        {s > T('f03', 0.6) && <div style={{marginTop: 10, ...A, fontSize: 60, color: RED}}>= 2 COINS FOR YOUR OWN WATER 😳</div>}
        {s > T('t01') && <div style={{marginTop: 8, ...A, fontSize: 48, color: '#981a1a'}}>"IT'S NEXT TO THE BAKERY!" 🥐</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER'S WEEK 🥐</div>
        <div style={{display: 'flex', gap: 8, marginTop: 10}}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => <div key={d} style={{flex: 1, padding: '8px 0', background: i < trips ? '#ffe0de' : '#f4f4f4', border: `4px solid ${INK}`, borderRadius: 12, opacity: i < trips ? 1 : 0.3}}>
          <div style={{fontWeight: 900, fontSize: 24}}>{d}</div><div style={{...A, fontSize: 46, color: RED}}>2</div></div>)}</div>
        {s > T('f04', 0.5) && <div style={{marginTop: 12, ...A, fontSize: 70, color: RED}}>= 10 COINS A WEEK</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#e8f0ff')}}><div style={{fontSize: 120}}>☁️🥤👀</div><div style={{...A, fontSize: 64}}>VILLAGER 2: RAINWATER ONLY</div><div style={{fontWeight: 900, fontSize: 38, color: RED}}>stares at clouds all day</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40}}>👵 RUTH: ONE TRIP A WEEK</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 6}}><div style={{fontSize: 110}}>🏺</div><div style={{...A, fontSize: 64, lineHeight: 1.1, textAlign: 'left'}}>ONE BIG JUG<br />AT HER OWN WELL</div></div>
        {s > T('r01', 0.35) && <div style={{marginTop: 6, ...A, fontSize: 80, color: '#1f9a4a'}}>FEES: 0 ✅</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 88, lineHeight: 1.08}}>THE WATER WAS<br /><span style={{color: '#1f9a4a'}}>ALWAYS FREE.</span><br />THE <span style={{color: RED}}>WRONG WELL</span><br />WASN'T.</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>🏧 REAL LIFE: ATM FEES</div>
        <div style={{marginTop: 10, padding: 10, background: '#ffe0de', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>other bank's ATM fee + maybe YOUR bank's fee</div>
        {[['🏦', "use your own bank's ATMs"], ['💵', 'plan bigger, fewer withdrawals'], ['🛒', 'ask for cash back at checkout']].map(([e, t], i) => s > T('f07', 0.35 + i * 0.17) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, padding: '8px 14px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 44}}>{e}</span><span style={{fontWeight: 900, fontSize: 32}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#d8b87a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 16}, (_, i) => <ellipse key={i} cx={(i * 141) % 1080} cy={1490 + (i * 67) % 380} rx={14} ry={7} fill="#b8986a" />)}
        <Who id="r39f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'shrug'}, {t: T('f04'), p: 'facepalm'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'shock'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r39t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'holdCup'}, {t: T('f04', 0.5), p: 'headGrab'}, {t: T('f05'), p: 'slump'}, {t: T('f06'), p: 'think'}, {t: T('f07'), p: 'idle'}]}
          exprs={[{t: 0, e: 'happy'}, {t: T('f04', 0.5), e: 'shock'}, {t: T('f05'), e: 'sad'}, {t: T('f06'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r39r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01', 0.35), p: 'armsUp'}, {t: T('f06'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r01', 0.35), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>PAYING MONEY<br />JUST TO GET<br /><span style={{color: GOLD}}>YOUR OWN</span> <span style={{color: RED}}>MONEY?</span></>} t2={T2('f01') + 0.15} y={400} size={100} />
      <Big y={110} t={T('f02')} t2={T('f04')} text="ONE VILLAGE WELL 🪣" color={GOLD} size={100} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="THE WELL TOLL 🪙" color={RED} size={110} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION ☁️" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S BIG JUG 🏺" color={G} size={100} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 🏧" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r039" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"CASH"</span><br />IF IT GOT YOU 🏧</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #2a8ac8 0%, #0a2a4a 55%, #02080e 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r039/mix.wav')} />
  </AbsoluteFill>;
};
