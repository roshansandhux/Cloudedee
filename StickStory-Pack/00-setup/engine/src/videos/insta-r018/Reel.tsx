// Instagram Reel r018 – PARABLE "Why do smart people fall for scams? One fake royal messenger explains it." Finn narrates; Tyler (beans), Ruth (checks the castle).
// Set: village square at dawn, castle on the hill. Graphics: royal scroll with the demand, 4 red-flag cards, magic-bean receipt, house key "LOST",
// castle check card, twist card, real-life card (no gift cards / wire / crypto – hang up, call the official number).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R018_DUR = TR.duration + 0.3;
const SCROLL = '#fbecc8';
const FINN_L = {...FINN, hoodie: ['#3a6ac8', '#1a3a8a', '#8ab0f0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#d89a2a', '#9a5a0a', '#f8d07a'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#c84a7a', '#8a1a4a', '#f08ab0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});

const Flags: React.FC<{t: number; t2: number; at: number[]}> = ({t, t2, at}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const F = [['👑', 'A FAMOUS NAME'], ['😱', 'A SCARY PROBLEM'], ['⏰', 'A CRAZY DEADLINE'], ['🫘', 'A WEIRD WAY TO PAY']];
  return <div style={{position: 'absolute', left: 70, right: 70, top: 360, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, transform: `scale(${p})`}}>
    {F.map(([e, l], i) => { const q = prog(s, at[i], 0.25, Easing.out(Easing.back(2))); return <div key={l} style={{...box('#ffe0de'), padding: '18px 12px', opacity: q, transform: `scale(${0.6 + 0.4 * q}) rotate(${i % 2 ? 2 : -2}deg)`}}>
      <div style={{fontSize: 96}}>{e}</div><div style={{fontWeight: 900, fontSize: 34, color: RED}}>🚩 {l}</div></div>; })}</div>; };

export const Reel018: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('f06') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const sun = interpolate(s, [0, 40], [1180, 1000]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ff9a7a 0%, #ffc890 40%, #ffe6b0 70%, #d8c090 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={800} cy={sun} r={110} fill="#fff1b8" opacity={0.9} />
        <path d="M0,1180 Q300,1000 560,1100 T1080,1060 L1080,1420 L0,1420Z" fill="#9ab86a" stroke={INK} strokeWidth={6} />
        <g transform="translate(700 860)"><rect x={0} y={60} width={220} height={180} fill="#c8c0b0" stroke={INK} strokeWidth={6} /><rect x={-30} y={0} width={70} height={240} fill="#b8b0a0" stroke={INK} strokeWidth={6} /><rect x={180} y={0} width={70} height={240} fill="#b8b0a0" stroke={INK} strokeWidth={6} />
          <path d="M-36,0 L5,-60 L46,0Z M174,0 L215,-60 L256,0Z" fill="#c84a4a" stroke={INK} strokeWidth={6} /><rect x={85} y={160} width={50} height={80} rx={25} fill="#5a3a20" stroke={INK} strokeWidth={5} /><line x1={215} y1={-60} x2={215} y2={-110} stroke={INK} strokeWidth={5} /><path d="M215,-110 L260,-98 L215,-86Z" fill={GOLD} stroke={INK} strokeWidth={4} /></g>
        {[[60, 1180], [300, 1210]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={0} y={60} width={170} height={140} fill={['#e8b878', '#d8a0a0'][i]} stroke={INK} strokeWidth={6} /><path d="M-15,60 L85,-10 L185,60Z" fill="#8a5a3a" stroke={INK} strokeWidth={6} /><rect x={60} y={120} width={50} height={80} fill="#5a3a20" stroke={INK} strokeWidth={5} /></g>)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f04') - 0.05} top={360}><div style={{...box(SCROLL), borderRadius: 18, border: `9px solid #8a5a2a`}}>
        <div style={{fontSize: 90}}>📜👑</div><div style={{fontFamily: 'Anton, Impact', fontSize: 66, color: '#8a2a2a'}}>ROYAL ORDER (?)</div>
        {s > T('f03') && <div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 50, lineHeight: 1.15, marginTop: 10}}>Taxes LATE!<br />Pay <b>10 coins NOW</b><br />or lose your house.<br /><span style={{color: RED}}>Tell no one.</span></div>}
        {s > T('f03', 0.3) && <div style={{marginTop: 12, fontFamily: 'Anton, Impact', fontSize: 64, color: RED}}>⏰ 00:{String(59 - Math.floor((s - T('f03', 0.3)) * 4) % 60).padStart(2, '0')}</div>}</div></Pop>
      <Flags t={T('f04') - 0.05} t2={T('t01') - 0.05} at={[0, 1, 2, 3].map((i) => T('f04', 0.25 + i * 0.2))} />
      <Pop t={T('t01') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box(SCROLL)}}><div style={{fontWeight: 900, fontSize: 40}}>🧾 RECEIPT</div><div style={{fontSize: 130}}>🫘🫘🫘</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, color: RED}}>PAID IN MAGIC BEANS</div></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#ffe0de')}}><div style={{fontSize: 140}}>🔑➡️🏃</div><div style={{fontFamily: 'Anton, Impact', fontSize: 80, lineHeight: 1.05}}>GAVE AWAY<br /><span style={{color: RED}}>THE HOUSE KEY</span></div><div style={{fontWeight: 900, fontSize: 32, marginTop: 8}}>(real life: your password / PIN / code)</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#d8f5e2')}}><div style={{fontSize: 140}}>🚶‍♀️🏰</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, lineHeight: 1.05, color: '#1f9a4a'}}>SHE CHECKED<br />WITH THE CASTLE</div><div style={{fontWeight: 900, fontSize: 34, marginTop: 8}}>herself – not through the messenger</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 86, lineHeight: 1.08}}>NOT DUMB.<br /><span style={{color: RED}}>SCARED + RUSHED.</span></div><div style={{fontWeight: 900, fontSize: 36, marginTop: 10}}>panic switches your brain off 🧠💤</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 70, lineHeight: 1.05}}>THE GOVERNMENT WON'T DEMAND</div>
        <div style={{display: 'flex', gap: 12, marginTop: 12, justifyContent: 'center'}}>{['🎁 gift cards', '💸 wire', '🪙 crypto'].map((x) => <div key={x} style={{padding: '10px 14px', background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32, textDecoration: 'line-through', textDecorationColor: RED, textDecorationThickness: 5}}>{x}</div>)}</div>
        {s > T('f08', 0.55) && <div style={{marginTop: 14, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 36}}>📞 Hang up → call the OFFICIAL number yourself</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#b8a888" stroke={INK} strokeWidth={8} />
        {Array.from({length: 24}, (_, i) => <rect key={i} x={(i % 8) * 140 + (Math.floor(i / 8) % 2) * 70} y={1440 + Math.floor(i / 8) * 90} width={120} height={70} rx={14} fill="#a89878" stroke="#8a7a5a" strokeWidth={4} />)}
        <Who id="r18f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffe0a0"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'recoil'}, {t: T('f04'), p: 'point'}, {t: T('f05'), p: 'facepalm'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'think'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f03'), e: 'shock'}, {t: T('f04'), e: 'smirk'}, {t: T('f05'), e: 'worried'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r18t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffe0a0"
          poses={[{t: 0, p: 'headGrab'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'slump'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'shock'}, {t: T('t01', 1.5), e: 'smirk'}, {t: T('f06'), e: 'sad'}, {t: T('f08'), e: 'focused'}]} sweat={s < T('f05')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r18r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffe0a0"
          poses={[{t: 0, p: 'present'}, {t: T('r01'), p: 'point'}, {t: T('f07'), p: 'holdCup'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r01'), e: 'smirk'}, {t: T('f08'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DO <span style={{color: GOLD}}>SMART PEOPLE</span><br />FALL FOR <span style={{color: RED}}>SCAMS?</span></>} t2={T2('f01') + 0.15} y={420} size={104} />
      <Big y={110} t={T('f02')} t2={T('f04')} text="A ROYAL MESSENGER? 📜" color={GOLD} size={96} />
      <Big y={110} t={T('f04')} t2={T('t01')} text="SPOT THE 4 TRICKS 🚩" color="#fff" size={100} />
      <Big y={110} t={T('t01')} t2={T('f05')} text="VILLAGER 1: PAYS 🫘" color={RED} size={100} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="VILLAGER 2: GIVES THE KEY" color={RED} size={88} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="VILLAGER 3: CHECKS ✅" color={G} size={100} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r018" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"CASTLE"</span><br />IF A SCAMMER TRIED THIS 🏰</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #c86a4a 0%, #5a2a1a 55%, #140806 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r018/mix.wav')} />
  </AbsoluteFill>;
};
