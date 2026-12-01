// fin08 thumbnails (StickStory look + Finnomics rules): Finn head→stomach with neon rim, hero object, ≤3 words, FINNOMICS badge.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, P2} from '../../styles/stickstory/rig2';
import {neon, ThumbBackdrop, ThumbSparks, ThumbTitle} from '../../styles/stickstory/thumb';
import '../ai-trillion-day/scenesA';
import {Chip} from '../ai-trillion-day/kit';
import {FINN, Gigi, JacketChair, TYLER} from './kit';

const Badge: React.FC = () => <div style={{position: 'absolute', left: 36, top: 30, padding: '8px 22px', background: '#ffe600', border: '6px solid #17110d', borderRadius: 14, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 40, color: '#17110d', transform: 'rotate(-3deg)'}}>FINNOMICS</div>;

export const Thumb1: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={['#5a0d12', '#090203']} smoke="#ff3b30" rays="#ff8a5a" seed="n1" />
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <path d="M980,260 L1180,180 L1330,430 L1560,380 L1860,900" stroke="#ff3b30" strokeWidth={70} fill="none" strokeLinejoin="round" strokeLinecap="round" style={{filter: 'drop-shadow(0 0 30px #ff3b30)'}} />
    <path d="M1860,900 l-30,-150 l-120,120Z" fill="#ff3b30" stroke="#000" strokeWidth={10} />
    <g transform="translate(1430,600) rotate(14)" style={neon('#76ff3a', 34)}><Chip w={330} color="#76ff3a" label="NVDA" crack={1} /></g>
    <g transform="translate(560,640)" style={neon('#47d7ff', 26)}><Character id="n1" x={0} y={0} R={190} L={FINN} pose={{...P2.headGrab, dx: 0, dy: 0, lean: -3}} expr={{e: 'shock', at: -9}} sweat /></g>
  </svg>
  <ThumbSparks color="#ffb020" cx={1430} cy={600} n={46} seed="n1s" />
  <ThumbTitle pos="top" size={230} parts={[{t: '−25%', c: '#ff3b30'}, {t: 'NVIDIA', c: '#ffffff'}]} />
  <Badge />
</AbsoluteFill>;

export const Thumb2: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={['#5a3d08', '#0a0602']} smoke="#ffc23d" rays="#ffd98a" seed="n2" />
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <polygon points="1260,-40 1520,-40 1760,1080 1020,1080" fill="rgba(255,240,200,0.12)" />
    <g transform="translate(1390,1000)" style={neon('#ffc23d', 30)}><JacketChair x={0} y={0} s={1.9} label="WITNESS" /></g>
    <g transform="translate(560,680)" style={neon('#47d7ff', 24)}><Character id="n2" x={0} y={0} R={185} L={FINN} pose={{...P2.point, dx: 0, dy: 0}} expr={{e: 'worried', at: -9}} sweat /></g>
  </svg>
  <ThumbSparks color="#ffc23d" cx={1390} cy={600} n={30} seed="n2s" />
  <ThumbTitle pos="top" size={190} parts={[{t: 'SENATE', c: '#ffffff'}, {t: 'GRILLING?', c: '#ffc23d'}]} />
  <Badge />
</AbsoluteFill>;

export const Thumb3: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={['#0f4a1c', '#020803']} smoke="#76ff3a" rays="#b6ff8a" seed="n3" />
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g style={neon('#76ff3a', 40)}><Gigi x={560} y={560} s={1.25} mood="happy" talk={0.5} /></g>
    <g transform="translate(1400,660)" style={neon('#ff4fa3', 26)}><Character id="n3" x={0} y={0} R={190} L={TYLER} pose={{...P2.recoil, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} sweat /></g>
  </svg>
  <ThumbSparks color="#76ff3a" cx={560} cy={560} n={40} seed="n3s" />
  <ThumbTitle pos="bottom" size={210} tilt={0} parts={[{t: 'BUY', c: '#ffffff'}, {t: 'NOW?', c: '#76ff3a'}]} />
  <Badge />
</AbsoluteFill>;
