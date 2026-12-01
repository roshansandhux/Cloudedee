// YouTube thumbnails for fin08 (Nvidia −25% + Senate). Boy shown head→stomach (owner rule), ≤3 words, FINNOMICS badge. No real people drawn.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from '../../rig/Character';
import {Arrow, Badge, Bg, Defs, Word} from '../fin02/thumbs';
import {TYLER} from '../fin05/kit';
import {FINN_08, Gigi, JacketChair, PriceLine} from './kit';

export const THUMBS8 = [
  {id: 'fin08-thumb1', variant: 1},
  {id: 'fin08-thumb2', variant: 2},
  {id: 'fin08-thumb3', variant: 3},
];

export const Thumbnail8: React.FC<{variant: number}> = ({variant}) => {
  if (variant === 1)
    // shocked Finn + crashing green→red line + scared Gigi: "−25%"
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <Bg inner="#9cff5a" outer="#08260f" cx={1300} cy={480} />
          <PriceLine pts={[[900, 300], [1150, 180], [1350, 420], [1550, 380], [1860, 900]]} p={1} color="#ff2d2d" w={40} />
          <g filter="url(#sticker)"><Gigi x={1450} y={560} s={1.05} frame={20} mood="shock" talk={0.8} /></g>
          <g filter="url(#sticker)" transform="translate(560 1380) scale(2.4)">
            <Character uid="t81" look={FINN_08} frame={0} mood="surprised" talk={1} facing={1} pose={['down', 'facepalm']} />
          </g>
        </svg>
        <Badge />
        <div style={{position: 'absolute', left: 60, top: 80}}><Word size={230} color="#ff3b3b" rot={-6}>−25%</Word></div>
      </AbsoluteFill>
    );
  if (variant === 2)
    // empty Senate witness chair with leather jacket, worried Finn: "SENATE GRILLING?"
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <Bg inner="#ffcf5a" outer="#3a1406" cx={1350} cy={520} />
          <g filter="url(#sticker)"><JacketChair x={1400} y={980} s={1.9} label="WITNESS" /></g>
          <g filter="url(#sticker)" transform="translate(520 1380) scale(2.4)">
            <Character uid="t82" look={FINN_08} frame={0} mood="surprised" talk={0.6} facing={1} pose={['down', 'point']} />
          </g>
          <Arrow x1={780} y1={900} x2={1180} y2={700} bend={-60} />
        </svg>
        <Badge />
        <div style={{position: 'absolute', left: 60, top: 80}}>
          <Word size={170} color="#fff" rot={-5}>SENATE</Word>
          <Word size={150} color="#ffe600" rot={-5} style={{marginTop: -6}}>GRILLING?</Word>
        </div>
      </AbsoluteFill>
    );
  // 3: Tyler devastated (bought the top) – "BUY NOW?"
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Bg inner="#5ad8ff" outer="#0a1440" cx={1300} cy={520} />
        <g filter="url(#sticker)"><Gigi x={560} y={560} s={0.95} frame={40} mood="happy" talk={0.4} /></g>
        <g filter="url(#sticker)" transform="translate(1420 1380) scale(2.4)">
          <Character uid="t83" look={TYLER} frame={0} mood="scared" talk={1} facing={-1} pose={['down', 'facepalm']} />
        </g>
      </svg>
      <Badge />
      <div style={{position: 'absolute', left: 80, top: 80}}>
        <Word size={180} color="#76ff3a" rot={-5}>BUY NOW?</Word>
      </div>
    </AbsoluteFill>
  );
};
