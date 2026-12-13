// Instagram Reel r025 – PARABLE "Why can signing for a friend's loan ruin you? One village loan scroll explains it." Finn narrates; Tyler (borrower), Ruth.
// Set: village market at golden hour, lender's table. Graphics: the loan scroll with 2 signature lines, "just a formality" bubble, missed-payment calendar,
// door-knock card, "owes the whole loan + late fees + trust-book marks" card, "said no – awkward 1 week" card, Ruth's gift rule, twist, real-life card (FTC cosigner notice).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R025_DUR = TR.duration + 0.3;
const PAPER = '#fbefcf';
const FINN_L = {...FINN, hoodie: ['#2a8a8a', '#0a5050', '#8ad8d8'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#e8b82a', '#a8780a', '#fff08a'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#7a5ac8', '#4a2a8a', '#c0b0f0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});

export const Reel025: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('f02') + 0.3, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const knock = s > T('f04', 0.6) && s < T('f05') ? 8 * Math.sin(s * 40) : 0;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffb86a 0%, #ffd8a0 45%, #fff0d0 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={200} cy={1000} r={120} fill="#fff4c0" opacity={0.8} />
        {[[60, '#e85a5a'], [400, '#5a9ae8'], [740, '#e8b83a']].map(([x, c]: any) => <g key={x} transform={`translate(${x} 1120)`}><rect x={0} y={80} width={280} height={220} fill="#e8d0a8" stroke={INK} strokeWidth={6} />
          <path d="M-20,90 L140,0 L300,90Z" fill={c} stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-20 + i * 53},90 q26,30 53,0`} fill={i % 2 ? '#fff' : c} stroke={INK} strokeWidth={4} />)}</g>)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box(PAPER), border: `9px solid #8a5a2a`, borderRadius: 18}}>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 72, color: '#8a2a2a'}}>📜 LOAN: 100 COINS</div><div style={{fontWeight: 900, fontSize: 34, marginTop: 4}}>for: one cart 🛒</div>
        <div style={{display: 'flex', gap: 20, marginTop: 20, textAlign: 'left'}}><div style={{flex: 1}}><div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 54, height: 66}}>{s > T('f02', 0.3) ? 'Tyler' : ''}</div><div style={{borderTop: `5px solid ${INK}`, fontWeight: 900, fontSize: 26}}>BORROWER</div></div>
          <div style={{flex: 1}}><div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 54, height: 66, color: '#2a4a9a'}}>{s > T('t01', 0.85) ? 'You?' : ''}</div><div style={{borderTop: `5px solid ${INK}`, fontWeight: 900, fontSize: 26}}>CO-SIGNER ✍️</div></div></div>
        {s > T('t01') && <div style={{marginTop: 16, fontFamily: 'Anton, Impact', fontSize: 56, color: '#2a6a2a'}}>"IT'S JUST A FORMALITY!" 😇</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 76}}>VILLAGER 1 SIGNS ✍️</div>
        <div style={{display: 'flex', gap: 12, marginTop: 12}}>{[['coins borrowed', '0'], ['cart rides', '0']].map(([a, b]) => <div key={a} style={{flex: 1, padding: 12, background: '#f6f6fa', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>{a}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>{b}</div></div>)}</div></div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#ffe0de'), transform: `translateX(${knock}px)`}}><div style={{fontWeight: 900, fontSize: 40}}>3 MONTHS LATER…</div>
        <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 10}}>{['MO 1', 'MO 2', 'MO 3', 'MO 4'].map((m, i) => <div key={m} style={{width: 150, padding: '8px 0', background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontWeight: 900, fontSize: 28}}>{m}<div style={{fontSize: 44}}>{i < 3 ? '✅' : s > T('f04', 0.15) ? '❌' : '…'}</div></div>)}</div>
        {s > T('f04', 0.6) && <div style={{marginTop: 14, fontFamily: 'Anton, Impact', fontSize: 80, color: RED}}>🚪 KNOCK KNOCK 👊</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 70}}>THE SIGNER NOW OWES:</div>
        {[['🪙', 'the WHOLE loan'], ['⏰', '+ late fees'], ['📖', '+ marks in HIS trust book']].map(([e, t], i) => s > T('f05', 0.05 + i * 0.25) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: '10px 14px', background: '#ffe0de', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 56}}>{e}</span><span style={{fontWeight: 900, fontSize: 38}}>{t}</span></div>)}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('r01') - 0.05}><div style={{...box('#f0f6ff')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 74}}>VILLAGER 2 SAYS NO 🙅</div>
        <div style={{display: 'flex', gap: 12, marginTop: 12}}><div style={{flex: 1, padding: 12, background: '#fff', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>😬 awkward<br />for a week</div><div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>🤝 then<br />totally fine</div></div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#d8f5e2')}}><div style={{fontSize: 120}}>🎁💛</div><div style={{fontFamily: 'Anton, Impact', fontSize: 74, color: '#1f9a4a', lineHeight: 1.05}}>RUTH'S RULE: NEVER SIGN.</div>
        <div style={{fontWeight: 900, fontSize: 36, marginTop: 8}}>help = give what you can afford to lose,<br />and call it a gift</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 74, lineHeight: 1.1}}>SIGNING DOESN'T MAKE<br />YOU A HELPER.<br />IT MAKES YOU<br /><span style={{color: RED}}>THE BACKUP BORROWER.</span></div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 36}}>📰 REAL LIFE · A CO-SIGNER CAN OWE</div>
        <div style={{display: 'flex', gap: 10, marginTop: 12}}>{['🪙 the full debt', '⏰ late fees', '📉 credit damage'].map((x) => <div key={x} style={{flex: 1, padding: '12px 6px', background: '#ffe0de', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>{x}</div>)}</div>
        {s > T('f08', 0.6) && <div style={{marginTop: 14, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 34}}>✍️ only sign if you could pay ALL of it yourself</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#c8a070" stroke={INK} strokeWidth={8} />
        {Array.from({length: 30}, (_, i) => <rect key={i} x={(i % 10) * 110 + (Math.floor(i / 10) % 2) * 55} y={1440 + Math.floor(i / 10) * 80} width={100} height={60} rx={10} fill="#b8905a" />)}
        <Who id="r25f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#fff4c0"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'facepalm'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'point'}, {t: T('f08'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'smirk'}, {t: T('f04'), e: 'worried'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r25t" who="tyler" tr={TR} x={560} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#fff4c0"
          poses={[{t: 0, p: 'shrug'}, {t: T('t01'), p: 'present'}, {t: T('f04'), p: 'slump'}, {t: T('f06'), p: 'think'}, {t: T('f08'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('t01'), e: 'happy'}, {t: T('f04'), e: 'sad'}, {t: T('f06'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r25r" who="ruth" tr={TR} x={890} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#fff4c0"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01'), p: 'present'}, {t: T('f07'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r01'), e: 'smirk'}, {t: T('f08'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY CAN <span style={{color: GOLD}}>SIGNING FOR</span><br />A FRIEND'S LOAN<br /><span style={{color: RED}}>RUIN YOU?</span> ✍️</>} t2={T2('f01') + 0.15} y={400} size={96} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE LOAN SCROLL 📜" color={GOLD} size={104} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="VILLAGER 1 SIGNS ✍️" color="#fff" size={104} />
      <Big y={110} t={T('f04')} t2={T('f06')} text="WHO PAYS NOW? 😰" color={RED} size={108} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="VILLAGER 2: 'NO' 🙅" color="#fff" size={104} />
      <Big y={110} t={T('r01')} t2={T('f07')} text="RUTH'S RULE 🎁" color={G} size={112} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r025" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"SIGN"</span><br />IF SOMEONE ASKED YOU TO ✍️</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #c87a3a 0%, #4a2a14 55%, #100804 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r025/mix.wav')} />
  </AbsoluteFill>;
};
