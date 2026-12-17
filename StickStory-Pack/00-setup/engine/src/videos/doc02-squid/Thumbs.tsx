// doc02 thumbnails – "IT SEES YOU…" in three different layouts (all drawn in code).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F} from '../../doc/lib';
import {Ocean, MarineSnow, Bio, Squid, BigEye, Diver, Beam, ELure, GlowCloud} from '../../doc/sea';

const Title: React.FC<{x: number; y: number; size: number; red?: string; align?: 'left' | 'center'; box?: boolean}> = ({x, y, size, align = 'left', box}) => (
  <div style={{position: 'absolute', left: align === 'center' ? 0 : x, right: align === 'center' ? 0 : undefined, top: y, textAlign: align, fontFamily: F.head, fontWeight: 900, fontSize: size, lineHeight: 0.95, letterSpacing: -2,
    color: '#fff', WebkitTextStroke: `${size / 26}px #000`, paintOrder: 'stroke fill', textShadow: '0 10px 40px rgba(0,0,0,0.9)'}}>
    IT SEES <span style={box ? {background: '#e3261b', padding: '0 24px', WebkitTextStroke: '0px', borderRadius: 10} : {color: '#ff2e2e'}}>YOU…</span>
  </div>
);

/** 1 · giant eye fills the right, tiny diver reflected in the pupil */
export const Doc02Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Ocean depth={1100} />
    <BigEye x={1260} y={600} r={470} pupil={0.72} look={[-0.4, 0]}
      reflect={<g><path d="M 1160 560 l 70 -24 l 0 48 Z" fill="rgba(255,250,220,0.35)" /><circle cx={1160} cy={560} r={9} fill="#fffbe0" /></g>} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 70% 55%, transparent 40%, rgba(0,0,0,0.75) 85%)'}} />
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <Beam x={420} y={720} ang={-4} len={760} spread={14} o={0.9} />
      <Diver x={320} y={730} s={1.1} torch={1} />
    </svg>
    <MarineSnow seed="t1" light={[600, 720, 500]} />
    <Title x={70} y={70} size={170} />
  </AbsoluteFill>
);

/** 2 · scale shot: tiny lit diver above, huge squid rising out of the dark below */
export const Doc02Thumb2: React.FC = () => (
  <AbsoluteFill>
    <Ocean depth={700} glowColor="rgba(40,200,255,0.35)" glow={[1350, 300]} />
    <Bio seed="t2" n={30} />
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <defs><radialGradient id="t2g"><stop offset="0" stopColor="rgba(120,220,255,0.55)" /><stop offset="1" stopColor="rgba(120,220,255,0)" /></radialGradient></defs>
      <circle cx={1350} cy={300} r={190} fill="url(#t2g)" />
      <Diver x={1350} y={300} s={0.9} rot={-15} flip torch={1} />
      <Squid x={1160} y={1090} s={1.7} rot={-66} flip spread={0.85} reach={0.6} reachLen={560} eyeGlow={0.6} suckers seed={50} />
    </svg>
    <GlowCloud cx={1350} cy={300} rx={160} ry={110} o={0.8} n={90} />
    <MarineSnow seed="t2s" o={0.7} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)'}} />
    <Title x={60} y={60} size={150} box />
  </AbsoluteFill>
);

/** 3 · "found footage": red-light deep-sea camera, REC overlay, squid grabbing the glowing lure */
export const Doc02Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Ocean depth={760} />
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <ELure x={760} y={640} r={110} />
      <Squid x={1350} y={620} s={1.5} spread={1} reach={0.9} reachLen={480} eyeGlow={0.3} suckers seed={51} />
    </svg>
    <AbsoluteFill style={{background: 'rgba(255,20,20,0.32)', mixBlendMode: 'multiply'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, rgba(255,60,60,0.25), transparent 60%)', mixBlendMode: 'screen'}} />
    <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 5px)'}} />
    <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,0.95)'}} />
    <div style={{position: 'absolute', left: 70, bottom: 260, fontFamily: F.mono, fontSize: 44, color: '#fff', textShadow: '0 0 10px rgba(255,80,80,0.8)'}}><span style={{color: '#ff2e2e'}}>●</span> REC  ·  DEPTH 759 m</div>
    <Title x={0} y={70} size={190} align="center" />
  </AbsoluteFill>
);
