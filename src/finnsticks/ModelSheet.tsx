// Model sheet for the Finn Sticks cast:  npm run stills -- FinnSheet
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Finn, Shadow, type FinnMood} from './characters';

const moods: FinnMood[] = ['neutral', 'happy', 'determined', 'scared', 'sad', 'surprised'];

export const FinnSheet: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(#2a2430, #0c090e)'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      {moods.map((m, i) => (
        <Finn key={m} uid={`f${i}`} frame={30 + i * 7} x={140 + i * 215} y={520} s={0.82} mood={m} arms={i === 1 ? [{a: 150}, {a: 40}] : i === 4 ? [{a: 5}, {a: 5}] : [{a: 15}, {a: 25}]} />
      ))}
      <Finn uid="fw" frame={40} x={170} y={1030} s={0.72} walking mood="determined" />
      <Finn uid="fk" frame={40} x={420} y={1030} s={0.72} legs="kneel" mood="sad" scarf={0} arms={[{a: 5}, {a: 5}]} />
      <Finn uid="fc" frame={40} x={660} y={1030} s={0.72} chain={1} stones mood="scared" drain={0.3} />
      <Finn uid="fo" frame={40} x={900} y={1030} s={0.72} old={1} mood="tired" />
      <Shadow uid="sh1" frame={40} x={1250} y={1030} s={0.95} smile={1} />
      <Shadow uid="sh2" frame={52} x={1640} y={1030} s={0.95} talk={0.6} eyes="wide" arms={[{a: 120, len: 150, bend: 30}, {a: 60, len: 170, bend: -20}]} />
    </svg>
  </AbsoluteFill>
);

// Expression sheet (fs07 pack):  npm run stills -- FinnFaces
import {Leo} from '../episodes/fs07/cast';
const faces: {m: FinnMood; tears?: number; blush?: number; sweat?: number; label: string}[] = [
  {m: 'neutral', label: 'neutral'},
  {m: 'happy', label: 'happy'},
  {m: 'laugh', label: 'laugh'},
  {m: 'hopeful', label: 'hopeful', blush: 0.6},
  {m: 'worried', label: 'worried', sweat: 1},
  {m: 'pleading', label: 'pleading'},
  {m: 'hurt', label: 'hurt', tears: 0.4},
  {m: 'crying', label: 'crying', tears: 1},
  {m: 'blank', label: 'blank'},
  {m: 'gritted', label: 'gritted'},
  {m: 'determined', label: 'determined'},
  {m: 'sad', label: 'sad'},
];
export const FinnFaces: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(#2a2430, #0c090e)'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      {faces.map((fc, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        const x = 170 + col * 316;
        const y = 560 + row * 470;
        return (
          <g key={fc.label}>
            {row === 0 || i % 2 === 0 ? (
              <Finn uid={`ff${i}`} frame={33 + i * 5} x={x} y={y} s={0.95} mood={fc.m} tears={fc.tears} blush={fc.blush} sweat={fc.sweat} />
            ) : (
              <Leo uid={`fl${i}`} frame={33 + i * 5} x={x} y={y} s={0.95} mood={fc.m} tears={fc.tears} blush={fc.blush} sweat={fc.sweat} />
            )}
            <text x={x} y={y - 470} textAnchor="middle" fill="#fff" fontSize={26} fontFamily="Inter">{fc.label}</text>
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);
