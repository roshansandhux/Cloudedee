// fin09 thumbnails: Finn head→stomach (half body) with neon rim, hero object, ≤3 words, FINNOMICS badge.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, P2} from '../../styles/stickstory/rig2';
import {neon, ThumbBackdrop, ThumbSparks, ThumbTitle} from '../../styles/stickstory/thumb';
import '../ai-trillion-day/scenesA';
import {FINN, Gift, GOLD, GREEN, RED, santaHat, Swipe} from './kit';

const Badge: React.FC = () => <div style={{position: 'absolute', left: 36, top: 30, padding: '8px 22px', background: '#ffe600', border: '6px solid #17110d', borderRadius: 14, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 40, color: '#17110d', transform: 'rotate(-3deg)'}}>FINNOMICS</div>;
const Bills: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} stroke="#000" strokeWidth={6}>{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${(i % 3) * 30 - 30} ${-i * 34}) rotate(${(i % 3) * 3 - 3})`}><rect x={-150} y={-36} width={300} height={70} rx={8} fill={i % 2 ? '#7fd46a' : '#9ae082'} /><circle r={22} fill="#5ab44a" /><text y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#1a4a1a" stroke="none">$</text></g>)}</g>;

export const Thumb1: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={['#6a0d14', '#0a0204']} smoke="#ff3b30" rays="#ffd27a" seed="x1" />
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g style={neon(GOLD, 34)}><Bills x={1450} y={900} /><Gift x={1250} y={940} w={220} c={RED} /><Gift x={1680} y={960} w={180} c={GREEN} /></g>
    <g transform="translate(560 700)" style={neon("#47d7ff", 26)}><Character id="x1" x={0} y={0} R={190} L={FINN} pose={{...P2.headGrab, dx: 0, dy: 0, lean: -3}} expr={{e: 'shock', at: -9}} sweat hat={santaHat} /></g>
  </svg>
  <ThumbSparks color={GOLD} cx={1450} cy={650} n={46} seed="x1s" />
  <ThumbTitle pos="top" size={230} parts={[{t: '$1', c: '#ffffff'}, {t: 'TRILLION', c: GOLD}]} />
  <Badge />
</AbsoluteFill>;

export const Thumb2: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={['#3a0a2a', '#070208']} smoke="#ff4fa3" rays="#ffb3cf" seed="x2" />
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g style={neon(GOLD, 30)}><Swipe x={1400} y={560} s={1.25} talk={0.6} /></g>
    <g transform="translate(540 660)" style={neon('#47d7ff', 24)}><Character id="x2" x={0} y={0} R={185} L={FINN} pose={{...P2.point, dx: 0, dy: 0}} expr={{e: 'worried', at: -9}} sweat hat={santaHat} /></g>
  </svg>
  <ThumbSparks color="#ff4fa3" cx={1400} cy={560} n={30} seed="x2s" />
  <ThumbTitle pos="top" size={200} parts={[{t: 'PAID OFF', c: '#ffffff'}, {t: '2029?', c: RED}]} />
  <Badge />
</AbsoluteFill>;

export const Thumb3: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={['#0f4a1c', '#020803']} smoke="#76ff3a" rays="#ffd27a" seed="x3" />
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g transform="translate(1400 700) rotate(8)" style={neon(GOLD, 34)} stroke="#000" strokeWidth={10}><rect x={-300} y={-300} width={600} height={620} rx={16} fill="#fffdf4" /><text x={0} y={-200} textAnchor="middle" fontFamily="Courier New" fontWeight={900} fontSize={56} fill="#000" stroke="none">RECEIPT 🎅</text>
      {['GIFTS', 'FOOD', 'DECOR', 'INTEREST 💳'].map((x, i) => <text key={x} x={-250} y={-110 + i * 80} fontFamily="Courier New" fontWeight={900} fontSize={50} fill={i === 3 ? RED : '#000'} stroke="none">{x}</text>)}
      <text x={0} y={260} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={80} fill={RED} stroke="none">$2,964</text></g>
    <g transform="translate(560 720)" style={neon("#ffd27a", 24)}><Character id="x3" x={0} y={0} R={190} L={FINN} pose={{...P2.recoil, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} sweat hat={santaHat} /></g>
  </svg>
  <ThumbSparks color="#76ff3a" cx={1400} cy={600} n={40} seed="x3s" />
  <ThumbTitle pos="top" size={210} parts={[{t: 'PER', c: '#ffffff'}, {t: 'PERSON?!', c: '#76ff3a'}]} />
  <Badge />
</AbsoluteFill>;
