// doc06 thumbnails – three different layouts (all drawn in code), FINN EXPLAINS badge bottom-left.
// 1 "LOVE = DEBT." (recommended) · 2 "LOVE HAS A PRICE." · 3 "THE FINAL BILL."
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {F, T} from '../../doc/lib';
import {FinnSuit} from '../../doc/FinnSuit';
import {Person} from '../../doc/Person';
import {Svg, Coin, INK} from '../../doc/ins';
import {Ring, Bill, Doc, Gavel, DANIEL, CLAIRE} from '../../doc/div';

const Badge: React.FC<{dark?: boolean}> = ({dark = true}) => (
  <div style={{position: 'absolute', left: 50, bottom: 46, padding: '14px 26px', borderRadius: 14, background: dark ? 'rgba(5,8,15,0.88)' : '#fff', border: `3px solid ${T.gold}`,
    fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: dark ? '#fff' : '#111'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
);
const stroke = (size: number): React.CSSProperties => ({color: '#fff', WebkitTextStroke: `${size / 24}px #000`, paintOrder: 'stroke fill', textShadow: '0 12px 40px rgba(0,0,0,0.9)'});

/** 1 · dark red/gold: a giant broken gold ring floating in a storm of money; Finn shocked */
export const Doc06Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 62% 58%, #5a1418 0%, #1c0608 58%, #060203 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 28% 36% at 63% 56%, rgba(255,200,90,0.45), transparent 70%)'}} />
    <Svg>
      {Array.from({length: 30}).map((_, i) => <Bill key={i} x={760 + random('bx' + i) * 1140} y={260 + random('by' + i) * 780} r={-50 + random('br' + i) * 100} s={0.7 + random('bs' + i) * 0.5} />)}
      {Array.from({length: 18}).map((_, i) => <Coin key={i} x={800 + random('cx' + i) * 1060} y={800 + random('cy' + i) * 240} r={26 + random('cr' + i) * 14} />)}
      <Ring x={1230} y={620} s={2.7} crack={1} rot={-12} glow={1.8} />
    </Svg>
    <FinnSuit x={360} y={1440} s={1.25} pose="down" mouth="o" brow="raise" look={0.7} />
    <div style={{position: 'absolute', left: 60, top: 40, fontFamily: F.head, fontWeight: 900, fontSize: 200, lineHeight: 1, letterSpacing: 4, ...stroke(200)}}>
      LOVE = <span style={{color: '#ff3b30'}}>DEBT.</span>
    </div>
    <Badge />
  </AbsoluteFill>
);

/** 2 · bright split-colour studio backdrop: the couple back to back, a dollar bill torn between them */
export const Doc06Thumb2: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #ffb39c 0%, #f08a6e 49.8%, #6fa8dc 50.2%, #9cc7ef 100%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 50% 60%, transparent 50%, rgba(20,20,40,0.35) 100%)'}} />
    <Svg><line x1={960} y1={330} x2={960} y2={1080} stroke="#fff" strokeWidth={10} strokeDasharray="30 24" opacity={0.85} /></Svg>
    <Person x={470} y={1220} s={0.9} look={CLAIRE} mouth="frown" brow="worry" flip seed={2} />
    <Person x={1250} y={1220} s={0.9} look={DANIEL} mouth="frown" brow="worry" seed={1} />
    <Svg><Bill x={860} y={560} s={2.3} r={-6} tear={1} /></Svg>
    <FinnSuit x={1760} y={1600} s={0.95} pose="down" mouth="o" brow="raise" look={-0.7} flip />
    <div style={{position: 'absolute', left: 0, right: 0, top: 36, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: 3, ...stroke(150)}}>
      LOVE HAS A <span style={{background: '#d8261b', padding: '0 24px', borderRadius: 12, WebkitTextStroke: '0px'}}>PRICE.</span>
    </div>
    <Badge />
  </AbsoluteFill>
);

/** 3 · top-down wooden desk: divorce papers, two rings, a gavel and a huge legal bill */
export const Doc06Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(160deg, #8a5a36, #5a3820)'}}>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(8deg, rgba(0,0,0,0.06) 0 14px, transparent 14px 46px)'}} />
    <Svg>
      <Doc x={520} y={640} w={520} h={640} title="DISSOLUTION OF MARRIAGE" lines={11} rot={-6} sign={1} />
      <Ring x={460} y={760} s={1.5} rot={-20} glow={0.6} />
      <Ring x={620} y={820} s={1.2} rot={24} c="#e8e2d0" />
      <Gavel x={170} y={620} s={1.1} />
    </Svg>
    <div style={{position: 'absolute', left: 900, top: 210, width: 600, height: 900, transform: 'rotate(4deg)', background: 'linear-gradient(180deg,#fbf7ec,#ece4d0)', borderRadius: 6, padding: '40px 44px', boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,0.6)', fontFamily: F.mono, color: '#2a2a33'}}>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 3}}>LEGAL SERVICES · INVOICE</div>
      {[['Consultation', '$1,800'], ['Emails (212)', '$6,400'], ['Phone calls', '$5,900'], ['Discovery', '$9,700'], ['Appraisals', '$4,500'], ['Court time', '$11,700']].map(([t, v]) => <div key={t} style={{display: 'flex', justifyContent: 'space-between', fontSize: 30, padding: '10px 0', borderBottom: '1px dashed #b8b0a0'}}><span>{t}</span><b>{v}</b></div>)}
      <div style={{marginTop: 30, fontSize: 36, fontWeight: 700}}>TOTAL DUE</div>
      <div style={{fontSize: 110, fontWeight: 700, color: '#c0221a'}}>$40,000</div>
    </div>
    <FinnSuit x={1740} y={1560} s={1.1} pose="cross" mouth="frown" brow="flat" look={-0.6} flip />
    <div style={{position: 'absolute', left: 50, top: 40, fontFamily: F.head, fontWeight: 900, fontSize: 140, lineHeight: 0.95, letterSpacing: 2, ...stroke(140), transform: 'rotate(-2deg)'}}>
      THE FINAL <span style={{color: '#ffcc3a'}}>BILL.</span>
    </div>
    <Badge />
  </AbsoluteFill>
);
