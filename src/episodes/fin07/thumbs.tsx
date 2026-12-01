// YouTube thumbnails for fin07 (Fed rate hike in December). ≤3 big words that don't repeat the title, giant face, FINNOMICS badge.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from '../../rig/Character';
import {SwipeCard} from '../fin02/kit';
import {Arrow, Badge, Bg, Defs, Word} from '../fin02/thumbs';
import {TYLER} from '../fin05/kit';
import {FINN_07, Thermo} from './kit';

export const THUMBS7 = [
  {id: 'fin07-thumb1', variant: 1},
  {id: 'fin07-thumb2', variant: 2},
  {id: 'fin07-thumb3', variant: 3},
];

const Flakes: React.FC = () => <>{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 137) % 1080} r={4 + (i % 4) * 2} fill="#fff" opacity={0.7} />)}</>;

export const Thumbnail7: React.FC<{variant: number}> = ({variant}) => {
  if (variant === 1)
    // shocked Finn + Thermo dial maxed, "DEC 9 HIKE"
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <Bg inner="#ffb35a" outer="#5a0a1a" cx={1350} cy={520} />
          <Flakes />
          <g filter="url(#sticker)"><Thermo x={1400} y={560} s={1.25} frame={10} level={0.98} mood="sweat" talk={0.6} /></g>
          <g filter="url(#sticker)" transform="translate(560 1800) scale(3.4)">
            <Character uid="t71" look={FINN_07} frame={0} mood="surprised" talk={1} facing={1} pose={['down', 'facepalm']} />
          </g>
          <Arrow x1={900} y1={880} x2={1180} y2={640} bend={-80} />
        </svg>
        <Badge />
        <div style={{position: 'absolute', left: 60, top: 120}}>
          <Word size={200} color="#ffe600" rot={-6}>DEC 9</Word>
          <Word size={130} color="#fff" rot={-6} style={{marginTop: -6}}>HIKE ❄️</Word>
        </div>
      </AbsoluteFill>
    );
  if (variant === 2)
    // Tyler terrified holding a credit card, Mr. Swipe grinning, "+$1.39?!"
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <Bg inner="#4fd8ff" outer="#140a40" cx={1300} cy={520} />
          <Flakes />
          <g filter="url(#sticker)"><SwipeCard x={1420} y={700} s={2.1} frame={12} talk={0.8} mood="evil" arms="rub" hat="tophat" /></g>
          <g filter="url(#sticker)" transform="translate(560 1780) scale(3.3)">
            <Character uid="t72" look={TYLER} frame={0} mood="scared" talk={1} facing={1} pose={['down', 'facepalm']} />
          </g>
        </svg>
        <Badge />
        <div style={{position: 'absolute', left: 980, top: 70}}>
          <Word size={170} color="#ff3b3b" rot={4}>YOUR CARD</Word>
          <Word size={120} color="#fff" rot={4} style={{marginTop: -6}}>vs THE FED</Word>
        </div>
      </AbsoluteFill>
    );
  // 3: Finn pointing, giant "$24,500?" (mortgage), green/gold
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Bg inner="#b6ff4a" outer="#0c3a2a" cx={1300} cy={520} />
        <Flakes />
        <g filter="url(#sticker)" transform="translate(1420 1620) scale(3.0)">
          <Character uid="t73" look={FINN_07} frame={0} mood="surprised" talk={0.6} facing={-1} pose={['down', 'point']} />
        </g>
        <g transform="translate(520 640) rotate(-6)" filter="url(#sticker)">
          <path d="M -300 -40 L 0 -260 L 300 -40 Z" fill="#c2283c" stroke="#2b2333" strokeWidth={14} />
          <rect x={-240} y={-40} width={480} height={330} fill="#f4e2b8" stroke="#2b2333" strokeWidth={14} />
          <rect x={-50} y={130} width={100} height={160} fill="#3a241a" stroke="#2b2333" strokeWidth={10} />
        </g>
      </svg>
      <Badge />
      <div style={{position: 'absolute', left: 60, top: 70}}>
        <Word size={190} color="#ffe600" rot={-5}>+$24,500?</Word>
      </div>
    </AbsoluteFill>
  );
};
