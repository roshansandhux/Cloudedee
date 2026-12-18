// doc03 thumbnails – "BEFORE CIVILIZATION" in three different layouts (all drawn in code).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F} from '../../doc/lib';
import {Person} from '../../doc/Person';
import {Steppe, PAL, Fire, FireGlow, Hut, Beast, LOOK, SpearProp, Svg, Ember, CaveWall, HandStencil, TorchProp} from '../../doc/ice';

const Title: React.FC<{x?: number; y: number; size: number; align?: 'left' | 'center'; box?: boolean; stack?: boolean}> = ({x = 70, y, size, align = 'left', box, stack = true}) => (
  <div style={{position: 'absolute', left: align === 'center' ? 0 : x, right: align === 'center' ? 0 : undefined, top: y, textAlign: align, fontFamily: F.head, fontWeight: 900, fontSize: size, lineHeight: 1.0, letterSpacing: 2,
    color: '#fff', WebkitTextStroke: `${size / 26}px #000`, paintOrder: 'stroke fill', textShadow: '0 10px 40px rgba(0,0,0,0.9)'}}>
    BEFORE{stack ? <br /> : ' '}<span style={box ? {background: '#d8261b', padding: '0 22px', WebkitTextStroke: '0px', borderRadius: 10, fontSize: size * 0.8} : {color: '#ff3a2a', fontSize: size * 0.8}}>CIVILIZATION</span>
  </div>
);

/** 1 · campfire portrait: big lit face, mammoth silhouette in the dark behind */
export const Doc03Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Steppe pal={PAL.night} stars={1} milky={1} seed="th1">
      <g transform="translate(560,760)"><Beast kind="mammoth" x={0} y={0} s={1.4} dark={0.45} /></g>
      <Fire x={1500} y={1060} s={1.6} k={1} />
    </Steppe>
    <div style={{filter: 'brightness(1.05) sepia(0.25) saturate(1.2)'}}><Person x={1300} y={1700} s={1.35} look={LOOK.neka} pose="down" mouth="o" brow="raise" gaze={-0.5} /></div>
    <FireGlow x={1500} y={980} k={1} r={1100} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 55% 70% at 70% 60%, transparent 45%, rgba(0,0,0,0.7) 90%)'}} />
    <Ember n={40} seed="th1" area={[1100, 300, 1920, 1080]} />
    <Title y={70} size={150} />
  </AbsoluteFill>
);

/** 2 · cave wall: torch-lit painted mammoth + hand stencils, title centred */
export const Doc03Thumb2: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <CaveWall light={[960, 620]} seed="th2" r={1000}>
      <g transform="translate(900,700) scale(1.3)"><Beast kind="mammoth" x={0} y={0} s={1} paint paintColor="rgba(150,40,20,0.85)" /></g>
      <g transform="translate(520,930) scale(1.0)"><Beast kind="horse" x={0} y={0} s={1} paint heads={3} /></g>
      {[[220, 560, -20], [380, 760, 10], [1720, 420, 25], [1620, 900, -10], [260, 940, 5]].map(([x, y, r], i) => <HandStencil key={i} x={x} y={y} s={1.5} rot={r} color={i % 2 ? '#2a1a12' : '#b0301c'} />)}
    </CaveWall>
    <div style={{position: 'absolute', left: 1500, top: 330}}><svg width="400" height="760" viewBox="0 0 400 760" style={{overflow: 'visible'}}><Person x={200} y={760} s={0.7} look={LOOK.tali} pose="hold" prop={<TorchProp />} mouth="o" brow="raise" gaze={-0.6} /></svg></div>
    <Title y={40} size={130} align="center" stack={false} box />
  </AbsoluteFill>
);

/** 3 · split: modern grey alarm-clock life vs bright golden Ice Age morning */
export const Doc03Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Steppe pal={PAL.golden} seed="th3" sun={[1500, 520, 90]}>
      <Hut x={1720} y={800} s={0.6} bones />
      <g transform="translate(1180,840)"><Beast kind="mammoth" x={0} y={0} s={0.8} /></g>
    </Steppe>
    <Person x={1520} y={1240} s={0.85} look={LOOK.oru} pose="give" prop={<SpearProp />} mouth="grin" />
    <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 1080, background: 'linear-gradient(#2a3142, #10131c)', clipPath: 'polygon(0 0, 100% 0, 78% 100%, 0 100%)'}}>
      <svg width="760" height="1080" viewBox="0 0 760 1080">
        <g transform="translate(300,640)"><circle cx={0} cy={0} r={170} fill="#d8dde6" stroke="#000" strokeWidth={12} /><circle cx={0} cy={0} r={140} fill="#fff" />
          <line x1={0} y1={0} x2={0} y2={-100} stroke="#000" strokeWidth={14} strokeLinecap="round" /><line x1={0} y1={0} x2={70} y2={20} stroke="#000" strokeWidth={12} strokeLinecap="round" />
          <circle cx={-130} cy={-160} r={56} fill="#c33" stroke="#000" strokeWidth={10} /><circle cx={130} cy={-160} r={56} fill="#c33" stroke="#000" strokeWidth={10} />
          <text x={0} y={240} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={56}>6:00 AM</text></g>
        <line x1={110} y1={420} x2={490} y2={860} stroke="#ff2e2e" strokeWidth={26} strokeLinecap="round" />
      </svg>
    </div>
    <Title y={60} size={140} />
  </AbsoluteFill>
);
