// YouTube thumbnails for fin05 "The $1,000-a-Month Truck Trap" (1920×1080; export JPG). High-CTR rules as fin02–fin04 thumbs.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from '../../rig/Character';
import {Coin} from '../fin02/kit';
import {Arrow, Badge, Bg, Defs, Word} from '../fin02/thumbs';
import {BeastTruck, FINN_05, NeonDefs, RamenBowl, TYLER, VINNY} from './kit';

export const THUMBS5 = [
  {id: 'fin05-thumb1', variant: 1},
  {id: 'fin05-thumb2', variant: 2},
  {id: 'fin05-thumb3', variant: 3},
];

const Tag: React.FC<{x: number; y: number; s?: number; rot?: number; text: string; color?: string}> = ({x, y, s = 1, rot = 0, text, color = '#fff'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke="#2b2333" strokeWidth={7} strokeLinejoin="round">
    <path d="M -230 -80 L 170 -80 L 240 0 L 170 80 L -230 80 Z" fill={color} />
    <circle cx={165} cy={0} r={16} fill="#2b2333" />
    <text x={-30} y={26} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={68} fill="#e5302f" stroke="none">
      {text}
    </text>
  </g>
);

export const Thumbnail5: React.FC<{variant: number}> = ({variant}) => {
  // ---------- 1: shocked Finn + The Beast with a $1,000/MO tag
  if (variant === 1)
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <NeonDefs />
          <Bg inner="#ffb04a" outer="#5a1460" cx={1300} cy={500} />
          <g filter="url(#sticker)">
            <BeastTruck x={1380} y={900} s={1.05} />
          </g>
          <g filter="url(#sticker)">
            <Tag x={1450} y={210} s={1.15} rot={-8} text="$1,000/mo" color="#fff6c4" />
          </g>
          <g filter="url(#sticker)" transform="translate(430 1830) scale(3.6)">
            <Character uid="t51" look={FINN_05} frame={0} mood="surprised" talk={1} facing={1} pose={['down', 'facepalm']} />
          </g>
          <Arrow x1={980} y1={150} x2={1180} y2={200} bend={-60} />
        </svg>
        <Badge />
        <div style={{position: 'absolute', left: 60, top: 140}}>
          <Word size={170} color="#fff" rot={-6}>
            FOR 7
          </Word>
          <Word size={170} color="#ffe600" rot={-6} style={{marginTop: -10}}>
            YEARS?!
          </Word>
        </div>
      </AbsoluteFill>
    );

  // ---------- 2: sad Tyler eating ramen on the truck
  if (variant === 2)
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <Bg inner="#4fd8ff" outer="#141a5a" cx={1350} cy={520} />
          <g filter="url(#sticker)">
            <BeastTruck x={1420} y={960} s={0.95} />
          </g>
          <g filter="url(#sticker)" transform="translate(520 1720) scale(3.3)">
            <Character uid="t52" look={TYLER} frame={0} mood="worried" talk={0.2} facing={1} pose={['down', 'hold']} holding={<RamenBowl steam={1} />} />
          </g>
          {Array.from({length: 6}, (_, i) => (
            <Coin key={i} x={1000 + ((i * 197) % 800)} y={120 + ((i * 131) % 300)} r={34 + (i % 3) * 10} rot={i * 40} />
          ))}
          <ellipse cx={1420} cy={720} rx={430} ry={260} fill="none" stroke="#fff" strokeWidth={34} />
          <ellipse cx={1420} cy={720} rx={430} ry={260} fill="none" stroke="#ff1f1f" strokeWidth={16} />
        </svg>
        <Badge />
        <div style={{position: 'absolute', left: 1000, top: 70}}>
          <Word size={160} color="#ffe600" rot={-5}>
            $84,000?!
          </Word>
        </div>
      </AbsoluteFill>
    );

  // ---------- 3: smug Vinny vs angry Finn
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Bg inner="#ff7ad8" outer="#2a0f4a" cx={1350} cy={480} />
        <g filter="url(#sticker)" transform="translate(1420 1660) scale(3.0)">
          <Character uid="t53" look={VINNY} frame={0} mood="smug" talk={0.6} facing={-1} pose={['down', 'wave']} />
        </g>
        <g filter="url(#sticker)" transform="translate(470 1700) scale(3.4)">
          <Character uid="t54" look={FINN_05} frame={0} mood="angry" talk={0.8} facing={1} pose={['down', 'point']} />
        </g>
        <Arrow x1={900} y1={250} x2={1180} y2={380} bend={-80} />
      </svg>
      <Badge />
      <div style={{position: 'absolute', left: 60, top: 140}}>
        <Word size={150} color="#fff" rot={-6}>
          DON'T
        </Word>
        <Word size={150} color="#ffe600" rot={-6} style={{marginTop: -10}}>
          ANSWER!
        </Word>
      </div>
    </AbsoluteFill>
  );
};
