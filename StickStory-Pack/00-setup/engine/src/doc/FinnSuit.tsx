// Finn (documentary look, from the owner's character image): big round head, dark side-swept hair,
// T-shaped brow+eye marks, rosy nose and ears, dark slate suit (lit with a soft rim so he never reads as a black shape), white shirt, black tie, belt, black shoes.
// Drawn in code so he can blink, breathe and change pose. Feet at (0,0), ~1000 units tall.
import React from 'react';
import {useCurrentFrame} from 'remotion';

const INK = '#141414', SKIN = '#f8c398', SKIN_SH = '#ec9b74', BLUSH = '#ee8466', HAIR = '#2b2320', SUIT = '#333c50', SUIT_HI = '#4a5571', SHIRT = '#f4f4f4';
export type FinnPose = 'cross' | 'tap' | 'cup' | 'down';

export const FinnSuit: React.FC<{
  x: number; y: number; s?: number; pose?: FinnPose; mouth?: 'frown' | 'flat' | 'o'; brow?: 'flat' | 'raise';
  tilt?: number; look?: number; flip?: boolean; silhouette?: boolean; tapReach?: number; seed?: number; style?: React.CSSProperties;
}> = ({x, y, s = 0.5, pose = 'cross', mouth = 'frown', brow = 'flat', tilt = 0, look = 0, flip = false, silhouette = false, tapReach = 1, seed = 0, style}) => {
  const f = useCurrentFrame() + seed;
  const breath = Math.sin(f / 22) * 0.008;
  const bl = ((f + 60) % 128) < 5 ? 0.15 : 1; // blink
  const sw = 12; // outline width
  const arm = (pts: number[][], key: string) => (
    <g key={key}>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={INK} strokeWidth={74} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={SUIT} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const hand = (cx: number, cy: number, r = 24) => <circle cx={cx} cy={cy} r={r} fill={SKIN} stroke={INK} strokeWidth={sw * 0.9} />;
  const tr = 1 - (1 - tapReach);
  return (
    <svg viewBox="-330 -1060 660 1080" width={660 * s} height={1080 * s}
      style={{position: 'absolute', left: x - 330 * s, top: y - 1060 * s, overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined,
        filter: 'drop-shadow(0 0 1.6px rgba(190,220,255,0.95)) drop-shadow(0 0 16px rgba(111,214,255,0.30)) drop-shadow(0 18px 24px rgba(0,0,0,0.45))', ...style}}>
      {/* ground shadow */}
      <ellipse cx={5} cy={6} rx={230} ry={26} fill="rgba(0,0,0,0.35)" />
      <g transform={`scale(1,${1 + breath}) translate(0,0)`}>
        {/* shoes */}
        <path d="M -200 -8 Q -205 -92 -120 -96 L -40 -96 Q -26 -60 -34 -4 Q -110 6 -200 -8 Z" fill="#262a33" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M 200 -8 Q 205 -92 120 -96 L 40 -96 Q 26 -60 34 -4 Q 110 6 200 -8 Z" fill="#262a33" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        {/* trousers */}
        <path d="M -128 -370 L -150 -78 L -42 -78 L 6 -330 L 52 -78 L 158 -78 L 142 -370 Z" fill={SUIT} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M -100 -330 L -118 -95" stroke={SUIT_HI} strokeWidth={8} opacity={0.6} />
        {/* jacket body */}
        <path d="M -150 -600 Q -170 -598 -168 -560 L -152 -336 Q 10 -318 160 -336 L 176 -560 Q 176 -600 150 -606 Q 10 -640 -150 -600 Z" fill={SUIT} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        {/* shirt + tie */}
        <path d="M -42 -622 L 58 -622 L 40 -392 L -24 -392 Z" fill={SHIRT} stroke={INK} strokeWidth={sw * 0.7} strokeLinejoin="round" />
        <path d="M -10 -620 L 30 -620 L 22 -592 L 34 -440 L 10 -412 L -12 -440 L -2 -592 Z" fill="#1b2130" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* lapels */}
        <path d="M -44 -624 L -96 -590 L -40 -470 L -24 -392 Z" fill={SUIT_HI} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M 60 -624 L 112 -590 L 56 -470 L 40 -392 Z" fill={SUIT_HI} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* belt */}
        <rect x={-130} y={-394} width={272} height={30} fill="#1f232b" stroke={INK} strokeWidth={6} />
        <rect x={0} y={-391} width={46} height={24} rx={4} fill="none" stroke="#9aa0a8" strokeWidth={6} />
        {/* arms */}
        {pose === 'cross' && <>
          {arm([[-150, -590], [-170, -520], [70, -500]], 'a1')}
          {hand(118, -530, 26)}
          {arm([[158, -590], [176, -515], [-70, -530]], 'a2')}
          {hand(-112, -556, 26)}
        </>}
        {pose === 'down' && <>
          {arm([[-150, -590], [-178, -470], [-176, -400]], 'a1')}{hand(-176, -372)}
          {arm([[158, -590], [184, -470], [182, -400]], 'a2')}{hand(182, -372)}
        </>}
        {pose === 'tap' && <>
          {arm([[-150, -590], [-178, -470], [-176, -400]], 'a1')}{hand(-176, -372)}
          {arm([[158, -590], [200 + 30 * tr, -520], [230 + 90 * tr, -560 - 10 * tr]], 'a2')}
          <g transform={`translate(${258 + 90 * tr},${-574 - 10 * tr}) rotate(-12)`}>
            <rect x={-6} y={-36} width={96} height={62} rx={9} fill="#16233d" stroke={INK} strokeWidth={6} />
            <rect x={10} y={-20} width={20} height={15} rx={3} fill="#d9b25a" />
          </g>
          {hand(238 + 90 * tr, -560 - 10 * tr, 24)}
        </>}
        {pose === 'cup' && <>
          {arm([[-150, -590], [-178, -470], [-176, -400]], 'a1')}{hand(-176, -372)}
          {arm([[158, -590], [176, -500], [96, -496]], 'a2')}
          <g transform="translate(66,-560)">
            <path d="M -34 -40 L 34 -40 L 26 46 L -26 46 Z" fill="#f2ece2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <rect x={-30} y={-8} width={60} height={22} fill="#7a4b2e" />
            <rect x={-38} y={-52} width={76} height={14} rx={5} fill="#3b2a22" stroke={INK} strokeWidth={6} />
          </g>
          {hand(92, -500, 24)}
        </>}
        {/* head */}
        <g transform={`rotate(${tilt}, -10, -640) translate(${look * 8},0)`}>
          <ellipse cx={-170} cy={-748} rx={44} ry={58} fill={SKIN} stroke={INK} strokeWidth={sw} />
          <ellipse cx={-160} cy={-752} rx={20} ry={26} fill={BLUSH} opacity={0.85} />
          <path d="M -200 -820 Q -205 -1006 -10 -1012 Q 186 -1010 182 -820 Q 182 -680 96 -630 Q 20 -600 -60 -622 Q -190 -660 -200 -820 Z" fill={SKIN} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
          {/* jaw shade */}
          <path d="M -150 -700 Q -60 -612 70 -628 Q 0 -640 -60 -660 Z" fill={SKIN_SH} opacity={0.55} />
          {/* hair cap */}
          <path d="M -200 -800 Q -210 -1004 -10 -1012 Q 150 -1012 176 -900 Q 120 -960 20 -945 Q -70 -935 -118 -905 L -128 -790 Q -150 -805 -170 -800 Z" fill={HAIR} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
          <path d="M -118 -905 Q -106 -930 -80 -938" stroke={SKIN} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
          {/* brows + eyes (T marks) */}
          <g transform={`translate(${look * 10},0)`}>
            <rect x={-72} y={-812} width={96} height={22} rx={11} fill={INK} transform={brow === 'raise' ? 'rotate(-4,-24,-801)' : undefined} />
            <rect x={56} y={-812} width={88} height={22} rx={11} fill={INK} transform={brow === 'raise' ? 'rotate(9,100,-801) translate(0,-12)' : undefined} />
            <rect x={-36} y={-800} width={20} height={64 * bl} rx={10} fill={INK} transform={`translate(0,${(1 - bl) * 32})`} />
            <rect x={88} y={-800} width={20} height={64 * bl} rx={10} fill={INK} transform={`translate(0,${(1 - bl) * 32})`} />
          </g>
          <ellipse cx={40 + look * 10} cy={-716} rx={24} ry={16} fill={BLUSH} />
          {mouth === 'frown' && <path d={`M ${16 + look * 10} -672 Q ${36 + look * 10} -686 ${56 + look * 10} -672`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
          {mouth === 'flat' && <path d={`M ${18 + look * 10} -676 L ${54 + look * 10} -676`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
          {mouth === 'o' && <ellipse cx={36 + look * 10} cy={-674} rx={11} ry={14} fill="#4a1e1e" stroke={INK} strokeWidth={6} />}
        </g>
      </g>
    </svg>
  );
};
