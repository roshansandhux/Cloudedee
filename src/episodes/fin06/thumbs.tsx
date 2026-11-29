// YouTube thumbnails for fin06 (owner's thumbnail text: "$13.1B IN ONE DAY").
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from '../../rig/Character';
import {Coin} from '../fin02/kit';
import {Arrow, Badge, Bg, Defs, Word} from '../fin02/thumbs';
import {TYLER} from '../fin05/kit';
import {Detergent, FINN_06, Tick} from './kit';

export const THUMBS6 = [
  {id: 'fin06-thumb1', variant: 1},
  {id: 'fin06-thumb2', variant: 2},
  {id: 'fin06-thumb3', variant: 3},
];

const Headline: React.FC<{left?: number; top?: number}> = ({left = 60, top = 130}) => (
  <div style={{position: 'absolute', left, top}}>
    <Word size={190} color="#ffe600" rot={-6}>
      $13.1B
    </Word>
    <Word size={120} color="#fff" rot={-6} style={{marginTop: -6}}>
      IN ONE DAY
    </Word>
  </div>
);

export const Thumbnail6: React.FC<{variant: number}> = ({variant}) => {
  if (variant === 1)
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <Bg inner="#ffcf5a" outer="#6a1450" cx={1350} cy={520} />
          {Array.from({length: 8}, (_, i) => (
            <Coin key={i} x={900 + ((i * 197) % 950)} y={120 + ((i * 331) % 400)} r={30 + (i % 3) * 12} rot={i * 33} />
          ))}
          <g filter="url(#sticker)">
            <Detergent x={1460} y={960} s={2.6} rot={8} />
          </g>
          <g filter="url(#sticker)" transform="translate(560 1800) scale(3.4)">
            <Character uid="t61" look={FINN_06} frame={0} mood="surprised" talk={1} facing={1} pose={['down', 'facepalm']} />
          </g>
          <ellipse cx={1470} cy={700} rx={290} ry={360} fill="none" stroke="#fff" strokeWidth={34} />
          <ellipse cx={1470} cy={700} rx={290} ry={360} fill="none" stroke="#ff1f1f" strokeWidth={16} />
        </svg>
        <Badge />
        <Headline />
      </AbsoluteFill>
    );
  if (variant === 2)
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <Bg inner="#4fd8ff" outer="#1a0f4a" cx={1300} cy={520} />
          <g filter="url(#sticker)" transform="translate(1380 1760) scale(3.3)">
            <Character uid="t62" look={TYLER} frame={0} mood="happy" talk={0.8} facing={-1} pose={['down', 'up']} holding={<g transform="scale(0.55)"><Detergent x={0} y={60} /></g>} />
          </g>
          <Arrow x1={640} y1={960} x2={800} y2={640} bend={-60} />
        </svg>
        <Badge />
        <Headline />
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Bg inner="#ff7ad8" outer="#2a0f4a" cx={1350} cy={480} />
        <g filter="url(#sticker)">
          <Tick x={1420} y={560} s={2.0} frame={12} talk={0.9} panic={1} time="00:09" mood="panic" />
        </g>
      </svg>
      <Badge />
      <Headline />
    </AbsoluteFill>
  );
};
