// Instagram image posts for 2026-12-04 (4:5, 1080×1350). New layouts:
// p006 = speedometer gauge "Your credit limit is a TRAP" – credit utilization = balance ÷ limit; lower is better and many experts suggest
//        staying under 30% (FICO "amounts owed" = 30% of the score). $1,000 limit: $300 = 30%, $900 = 90%.
// p007 = price-tag poster "Prices in HOURS of your life" at $15/hour before tax: $6 coffee = 24 min, $60 game = 4 h, $200 sneakers ≈ 13.3 h,
//        $1,200 phone = 80 h (checked).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';

const INK = '#17110d', NAVY = '#14234a', GOLD = '#ffcf3a', RED = '#ff3b30', GREEN = '#3fd17a';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
const Badge: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>;
const Footer: React.FC<{color?: string}> = ({color = NAVY}) => <div style={{position: 'absolute', left: 30, right: 30, top: 1270, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: S.bold, fontWeight: 800, fontSize: 25, color}}>
  <span>@finnomics_yt · not financial advice (I'm 14) 😅</span><span style={{padding: '6px 14px', background: GOLD, border: `4px solid ${INK}`, borderRadius: 12, color: INK}}>🔗 more videos: link in bio</span></div>;

const arc = (a0: number, a1: number, R: number) => { const p = (a: number) => [540 + Math.cos(Math.PI + a * Math.PI) * R, 760 + Math.sin(Math.PI + a * Math.PI) * R];
  const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`; };

export const Post006: React.FC = () => {
  const needle = 0.9; const na = Math.PI + needle * Math.PI;
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #e8fff4 0%, #c8f2e0 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 104, lineHeight: 1, color: '#fff', WebkitTextStroke: '9px #0a0608', paintOrder: 'stroke fill', textShadow: '0 8px 0 #0a0608'}}>
      YOUR CREDIT LIMIT<br />IS A <span style={{color: RED}}>TRAP</span> 💳</div>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>
      <path d={arc(0, 0.3, 330)} stroke={GREEN} strokeWidth={70} fill="none" />
      <path d={arc(0.3, 0.6, 330)} stroke={GOLD} strokeWidth={70} fill="none" />
      <path d={arc(0.6, 1, 330)} stroke={RED} strokeWidth={70} fill="none" />
      <path d={arc(0, 1, 368)} stroke={INK} strokeWidth={8} fill="none" /><path d={arc(0, 1, 292)} stroke={INK} strokeWidth={8} fill="none" />
      {[['0%', 0], ['30%', 0.3], ['60%', 0.6], ['100%', 1]].map(([l, a]: any) => <text key={l} x={540 + Math.cos(Math.PI + a * Math.PI) * 420} y={772 + Math.sin(Math.PI + a * Math.PI) * 420} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill={INK}>{l}</text>)}
      <line x1={540} y1={760} x2={540 + Math.cos(na) * 270} y2={760 + Math.sin(na) * 270} stroke={INK} strokeWidth={18} strokeLinecap="round" />
      <circle cx={540} cy={760} r={34} fill={INK} />
      <text x={540} y={640} textAnchor="middle" fontFamily="Anton, Impact" fontSize={92} fill={RED}>90% 😬</text>
    </svg>
    <div style={{position: 'absolute', left: 60, right: 60, top: 820, display: 'flex', gap: 24}}>
      {[['$1,000 limit', '$900 owed = 90% 🔴', '#ffe3e1'], ['$1,000 limit', '$300 owed = 30% 🟢', '#dcf8e4']].map(([a, b, bg]) => <div key={b} style={{flex: 1, padding: '18px 22px', background: bg, border: `7px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, color: INK}}>
        <div style={{fontWeight: 800, fontSize: 30}}>{a}</div><div style={{fontWeight: 900, fontSize: 38}}>{b}</div></div>)}</div>
    <div style={{position: 'absolute', left: 60, width: 640, top: 1010, padding: '18px 24px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: NAVY, lineHeight: 1.2, transform: 'rotate(-1deg)'}}>
      Using less of your limit helps your score. Many experts say: <b>stay under 30%</b> – lower is even better.</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform="translate(1760 0) scale(-1 1)"><Character id="p6f" x={880} y={1240} R={88} L={FINN_GREEN} pose={P2.point} expr={{e: 'focused', at: -1}} talk={0} clipY={1262} /></g></svg>
    <Footer />
  </AbsoluteFill>;
};

export const Post007: React.FC = () => {
  const tags: [string, string, string, string, number][] = [['☕', 'Coffee', '$6', '24 MIN', -4], ['🎮', 'Video game', '$60', '4 HOURS', 3], ['👟', 'Sneakers', '$200', '13.3 HOURS', -2], ['📱', 'Phone', '$1,200', '80 HOURS', 4]];
  return <AbsoluteFill style={{background: '#ffd84a', overflow: 'hidden'}}>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>{Array.from({length: 16}, (_, i) => <path key={i} d={`M540,700 L${540 + Math.cos(i / 16 * 6.283) * 1400},${700 + Math.sin(i / 16 * 6.283) * 1400} L${540 + Math.cos((i + 0.5) / 16 * 6.283) * 1400},${700 + Math.sin((i + 0.5) / 16 * 6.283) * 1400}Z`} fill="rgba(255,255,255,0.25)" />)}</svg>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '9px #0a0608', paintOrder: 'stroke fill', textShadow: '0 8px 0 #0a0608'}}>
      PRICES IN <span style={{color: RED}}>HOURS</span><br />OF YOUR LIFE ⏳</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 318, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 36, color: INK}}>if you earn $15 an hour (before tax)</div>
    <div style={{position: 'absolute', left: 50, right: 50, top: 390, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34}}>
      {tags.map(([e, n, p, h, r]) => <div key={n} style={{position: 'relative', padding: '24px 22px 20px 60px', background: '#fff', border: `8px solid ${INK}`, borderRadius: '24px 24px 24px 70px', transform: `rotate(${r}deg)`, boxShadow: `8px 8px 0 ${INK}`, fontFamily: S.bold, color: INK}}>
        <div style={{position: 'absolute', left: 18, top: 26, width: 30, height: 30, borderRadius: 15, background: '#ffd84a', border: `5px solid ${INK}`}} />
        <div style={{fontSize: 34, fontWeight: 900}}>{e} {n} · {p}</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 74, color: RED, lineHeight: 1.1}}>{h}</div></div>)}</div>
    <div style={{position: 'absolute', left: 50, width: 640, top: 1015, padding: '16px 22px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: '#fff', lineHeight: 1.2, transform: 'rotate(-1.5deg)'}}>
      Before you buy, ask: <span style={{color: GOLD}}>"Would I work that many hours for this?"</span></div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p7f" x={880} y={1235} R={90} L={FINN_GREEN} pose={P2.headGrab} expr={{e: 'shock', at: -1}} talk={0} sweat clipY={1262} /></svg>
    <Footer color={INK} />
  </AbsoluteFill>;
};
