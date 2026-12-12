// Instagram Reel r022 – PARABLE "Why isn't a big tax refund free money? One village tax jar explains it." Finn narrates; Tyler (refund party), Ruth (own savings jar).
// Set: snowy village town hall at winter noon. Graphics: the big town-hall jar filling month by month (Tyler's extra coins in red), REFUND party card,
// "his own coins – 0 interest" card, 3-villager comparison, Ruth's jar, twist card, real-life card (adjust withholding or save the extra yourself).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R022_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#2a9ad8', '#0a5a9a', '#8ad0ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#d83a3a', '#9a0a0a', '#ff9a9a'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#3aa86a', '#0a6a3a', '#9ae0b8'] as [string, string, string]};
const MON = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});

const Jar: React.FC<{t: number; t2: number; extraFrom: number}> = ({t, t2, extraFrom}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const m = Math.min(12, Math.floor(interpolate(s, [t + 0.3, t2 - 0.6], [0, 12.99], clamp)));
  return <div style={{position: 'absolute', left: 140, right: 140, top: 330, transform: `scale(${p})`, textAlign: 'center', fontFamily: S.bold, color: INK}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 60, color: '#fff', WebkitTextStroke: '5px #0a0608', paintOrder: 'stroke fill'}}>🏛️ TOWN HALL TAX JAR</div>
    <div style={{position: 'relative', margin: '10px auto 0', width: 520, height: 560, background: 'rgba(220,240,255,0.55)', border: `10px solid ${INK}`, borderRadius: '60px 60px 90px 90px'}}>
      <div style={{position: 'absolute', left: 60, right: 60, top: -40, height: 50, background: '#8a6a4a', border: `8px solid ${INK}`, borderRadius: 14}} />
      <div style={{position: 'absolute', left: 20, right: 20, bottom: 20, display: 'flex', flexDirection: 'column-reverse', gap: 6}}>
        {Array.from({length: m}, (_, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8}}><div style={{width: 40, fontWeight: 900, fontSize: 24}}>{MON[i]}</div>
          <div style={{flex: 1, height: 30, background: GOLD, border: `4px solid ${INK}`, borderRadius: 15}} />{s > extraFrom && <div style={{width: 90, height: 30, background: RED, border: `4px solid ${INK}`, borderRadius: 15}} />}</div>)}</div></div>
    {s > extraFrom && <div style={{marginTop: 10, display: 'inline-block', padding: '6px 16px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontWeight: 900, fontSize: 32}}>🟡 tax owed · <span style={{color: RED}}>🔴 extra "just in case"</span></div>}</div>; };

export const Reel022: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('f06') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #9ac8e8 0%, #cfe6f6 55%, #f2f8ff 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 173 + s * 20 * (1 + (i % 3))) % 1080} cy={(i * 97 + s * 60 * (1 + (i % 2))) % 1420} r={3 + (i % 3)} fill="#fff" opacity={0.85} />)}
        <g transform="translate(340 1020)"><rect x={0} y={80} width={400} height={320} fill="#e8dcc8" stroke={INK} strokeWidth={7} /><path d="M-30,80 L200,-40 L430,80Z" fill="#a8b8c8" stroke={INK} strokeWidth={7} />
          {[40, 130, 220, 310].map((x) => <rect key={x} x={x} y={120} width={40} height={280} fill="#f6f0e4" stroke={INK} strokeWidth={5} />)}<path d="M-30,80 L200,-40 L430,80" fill="none" stroke="#fff" strokeWidth={14} /></g>
        <rect x={0} y={1400} width={1080} height={40} fill="#fff" />
      </svg>
      <Jar t={T('f02') - 0.05} t2={T('t01') - 0.05} extraFrom={T('f03', 0.3)} />
      <Pop t={T('t01') - 0.05} t2={T('f04') - 0.05}><div style={{...box('#fff0c0')}}><div style={{fontSize: 130}}>🎉🪙🎁</div><div style={{fontFamily: 'Anton, Impact', fontSize: 100, color: G, WebkitTextStroke: '3px #0a0608'}}>REFUND DAY!</div><div style={{fontWeight: 900, fontSize: 38}}>"it's like a gift!"</div></div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box('#ffe0de')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 92, lineHeight: 1.05}}>NOT A GIFT.<br /><span style={{color: RED}}>HIS OWN COINS.</span></div>
        {s > T('f04', 0.5) && <div style={{marginTop: 12, display: 'flex', gap: 12}}><div style={{flex: 1, padding: 12, background: '#fff', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>🔒 lent to the jar<br />for a whole year</div>
          <div style={{flex: 1, padding: 12, background: '#fff', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>💸 interest paid<br /><span style={{fontFamily: 'Anton, Impact', fontSize: 54, color: RED}}>0</span></div></div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f07') - 0.05}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 66}}>3 VILLAGERS · SAME TAX</div>
        {[['Villager 1', 'pays EXTRA → party later', RED, T('f05') - 1], ['Villager 2', 'pays EXACTLY → no party, no stuck coins', INK, T('f05') - 0.1], ['Villager 3', 'pays EXACTLY + saves the extra herself', '#1f9a4a', T('f06')]].map(([a, b, c, t0]: any) =>
          s > t0 && <div key={a} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, padding: '12px 14px', background: '#f6f6fa', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><b style={{fontSize: 32, width: 170}}>{a}</b><span style={{fontWeight: 900, fontSize: 30, color: c}}>{b}</span></div>)}
        {s > T('r01', 0.5) && <div style={{marginTop: 14, fontFamily: 'Anton, Impact', fontSize: 58, color: '#1f9a4a'}}>🫙 HER COINS WORKED ALL YEAR</div>}</div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 86, lineHeight: 1.08}}>A PARTY FOR GETTING<br /><span style={{color: RED}}>YOUR OWN MONEY</span><br />BACK 🎉🤦</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 72, lineHeight: 1.05}}>BIG REFUND = TOO MUCH TAX<br />TOOK FROM YOUR PAYCHECKS</div>
        {s > T('f08', 0.5) && <div style={{display: 'flex', gap: 12, marginTop: 14}}><div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>🧾 adjust your withholding</div>
          <div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>🫙 or save the extra yourself monthly</div></div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#e8eef6" stroke={INK} strokeWidth={8} />
        {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={1480 + ((i * 67) % 380)} rx={70} ry={14} fill="#d0dcea" />)}
        <Who id="r22f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'present'}, {t: T('f07'), p: 'facepalm'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'smirk'}, {t: T('f05'), e: 'happy'}, {t: T('f07'), e: 'laugh'}, {t: T('f08'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r22t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'armsUp'}, {t: T('f04'), p: 'recoil'}, {t: T('f05'), p: 'think'}, {t: T('f07'), p: 'facepalm'}, {t: T('f08'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'focused'}, {t: T('f07'), e: 'sad'}, {t: T('f08'), e: 'happy'}]} sweat={s > T('f04') && s < T('f05')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r22r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01'), p: 'present'}, {t: T('f07'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r01'), e: 'smirk'}, {t: T('f08'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>A BIG <span style={{color: GOLD}}>TAX REFUND</span><br />IS <span style={{color: RED}}>NOT</span> FREE MONEY 🧾</>} t2={T2('f01') + 0.15} y={420} size={104} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE TAX JAR 🫙" color={GOLD} size={112} />
      <Big y={110} t={T('f03')} t2={T('t01')} text='"EXTRA, JUST IN CASE"' color={RED} size={96} />
      <Big y={110} t={T('t01')} t2={T('f04')} text="REFUND PARTY 🎉" color={G} size={112} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="WAIT A SECOND… 🤨" color="#fff" size={104} />
      <Big y={110} t={T('f05')} t2={T('f07')} text="3 VILLAGERS ⚖️" color="#fff" size={112} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r022" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"REFUND"</span><br />IF YOU THOUGHT IT WAS FREE 🧾</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #3a7ab8 0%, #14304a 55%, #050c14 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r022/mix.wav')} />
  </AbsoluteFill>;
};
