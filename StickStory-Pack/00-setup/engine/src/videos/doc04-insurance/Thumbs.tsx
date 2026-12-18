// doc04 thumbnails – "FEAR SELLS." in three different layouts (all drawn in code), FINN EXPLAINS badge bottom-left.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, T} from '../../doc/lib';
import {FinnSuit} from '../../doc/FinnSuit';
import {Svg, House, Umbrella, Coin, Brain, Rain, Hurricane, SkyGround, Flames, Smoke, INK} from '../../doc/ins';

const Badge: React.FC<{dark?: boolean}> = ({dark = true}) => (
  <div style={{position: 'absolute', left: 50, bottom: 46, padding: '14px 26px', borderRadius: 14, background: dark ? 'rgba(5,8,15,0.88)' : '#fff', border: `3px solid ${T.gold}`,
    fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: dark ? '#fff' : '#111'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
);
const Title: React.FC<{y: number; size: number; x?: number; align?: 'left' | 'center'; box?: boolean; stack?: boolean}> = ({y, size, x = 70, align = 'left', box, stack}) => (
  <div style={{position: 'absolute', left: align === 'center' ? 0 : x, right: align === 'center' ? 0 : undefined, top: y, textAlign: align, fontFamily: F.head, fontWeight: 900, fontSize: size, lineHeight: 1.0, letterSpacing: 3,
    color: '#fff', WebkitTextStroke: `${size / 24}px #000`, paintOrder: 'stroke fill', textShadow: '0 12px 40px rgba(0,0,0,0.9)'}}>
    FEAR{stack ? <br /> : ' '}<span style={box ? {background: '#d8261b', padding: '0 24px', WebkitTextStroke: '0px', borderRadius: 12} : {color: '#ff2e22'}}>SELLS.</span>
  </div>
);

/** 1 · dark storm: one house under a giant umbrella while the neighbours burn, Finn shocked */
export const Doc04Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <SkyGround top="#12070a" bot="#5a1a10" ground="#140806" hills="#220c08" gy={900}>
      <Hurricane x={1300} y={160} r={420} o={0.35} speed={0} />
      <House x={1650} y={930} s={0.9} fire={1} burnt={0.7} seed={2} c="#d8c4a8" />
      <House x={820} y={940} s={0.75} fire={1} burnt={0.6} seed={5} c="#d8c4a8" />
      <House x={1240} y={960} s={1.25} c="#efe2c8" roof="#8f4a42" lit={1} />
      <Umbrella x={1300} y={640} s={1.15} open={1} c="#d8261b" c2="#8a1a12" rot={-4} />
      <Rain n={160} o={0.55} slant={0.3} />
    </SkyGround>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 60% at 65% 55%, rgba(255,80,40,0.25), transparent 70%)'}} />
    <FinnSuit x={360} y={1500} s={1.25} pose="cup" mouth="o" brow="raise" look={0.6} />
    <Title y={46} size={170} x={60} />
    <Badge />
  </AbsoluteFill>
);

/** 2 · marker on paper: a policy with the fine print circled in red, sticky note title */
export const Doc04Thumb2: React.FC = () => (
  <AbsoluteFill style={{background: '#e9e2d0'}}>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, transparent 0 58px, rgba(70,110,170,0.18) 58px 60px)'}} />
    <div style={{position: 'absolute', left: 780, top: 140, width: 1000, padding: '50px 60px', background: '#fff', transform: 'rotate(3deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.25)', color: '#222'}}>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, borderBottom: '5px solid #222', paddingBottom: 14}}>HOME INSURANCE</div>
      {['Fire ............ covered', 'Theft ........... covered', 'Wind ............ covered'].map((l) => <div key={l} style={{fontFamily: F.body, fontWeight: 600, fontSize: 40, margin: '22px 0'}}>{l}</div>)}
      <div style={{position: 'relative', fontFamily: F.body, fontWeight: 700, fontSize: 40, margin: '22px 0', color: '#b01'}}>Flood ........... NOT covered*
        <svg width={820} height={170} style={{position: 'absolute', left: -60, top: -55, overflow: 'visible'}}><ellipse cx={410} cy={85} rx={400} ry={74} fill="none" stroke="#e0201a" strokeWidth={12} transform="rotate(-3,410,85)" /></svg>
      </div>
      {[90, 80, 95, 70].map((w, i) => <div key={i} style={{height: 10, width: `${w}%`, background: 'rgba(0,0,0,0.15)', borderRadius: 5, margin: '20px 0'}} />)}
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <path d="M 700 700 Q 820 640 900 610" stroke="#e0201a" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M 870 580 L 912 606 L 868 636" stroke="#e0201a" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 60, top: 60, padding: '34px 44px', background: '#ffe14a', transform: 'rotate(-4deg)', boxShadow: '0 20px 30px rgba(0,0,0,0.25)'}}>
      <div style={{fontFamily: '"Permanent Marker", "Comic Sans MS", cursive', fontWeight: 900, fontSize: 132, lineHeight: 0.95, color: '#111'}}>FEAR<br /><span style={{color: '#d8261b'}}>SELLS.</span></div>
    </div>
    <FinnSuit x={430} y={1560} s={1.2} pose="tap" mouth="o" brow="raise" look={0.8} flip />
    <Badge dark={false} />
  </AbsoluteFill>
);

/** 3 · neon split: glowing red fear-brain on the left, gold money pile on the right, big centred title */
export const Doc04Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: '#05040a'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 55% at 28% 62%, rgba(255,40,60,0.5), transparent 70%), radial-gradient(ellipse 40% 55% at 76% 66%, rgba(255,190,60,0.45), transparent 70%)'}} />
    <Svg>
      <Brain x={800} y={680} s={1.1} c="#ff6a7a" glow={1} hot={1} />
      <path d="M 1050 690 L 1270 690" stroke="#fff" strokeWidth={26} strokeLinecap="round" />
      <path d="M 1230 640 L 1290 690 L 1230 740" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[7, 6, 5, 4, 3, 2, 1].map((n, row) => Array.from({length: n}).map((_, i) => <Coin key={row + '-' + i} x={1580 + (i - (n - 1) / 2) * 66} y={960 - row * 52} r={38} spin={0.92} />))}
      <Coin x={1440} y={470} r={66} spin={1} /><Coin x={1730} y={430} r={52} spin={0.6} />
    </Svg>
    <Title y={40} size={200} align="center" box stack={false} />
    <FinnSuit x={270} y={1640} s={1.3} pose="cross" mouth="o" brow="raise" look={0.6} />
    <Badge />
  </AbsoluteFill>
);
