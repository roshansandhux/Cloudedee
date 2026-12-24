// Generic 2D people for documentaries, drawn in the same style as Finn (big round head, thick outlines,
// T-shaped brow/eye marks, rosy cheeks). Feet at (x,y), ~1000 units tall at s=1. Blinks and breathes.
import React from 'react';
import {useCurrentFrame} from 'remotion';

const INK = '#141414';
export type PersonPose = 'down' | 'phone' | 'wave' | 'give' | 'type' | 'point' | 'hold' | 'hips';
export type PersonLook = {
  skin?: string; hair?: 'short' | 'long' | 'bun' | 'curly' | 'bald' | 'cap' | 'scarf' | 'side'; hairColor?: string;
  outfit?: 'shirt' | 'scrubs' | 'suit' | 'dress' | 'vest' | 'robe'; top?: string; bottom?: string; shoes?: string; accent?: string;
  glasses?: boolean; mustache?: boolean; beard?: boolean; old?: boolean; fur?: string;
};
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16); const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

export const Person: React.FC<{
  x: number; y: number; s?: number; look?: PersonLook; pose?: PersonPose; mouth?: 'smile' | 'flat' | 'o' | 'frown' | 'grin'; brow?: 'flat' | 'raise' | 'worry';
  flip?: boolean; gaze?: number; seed?: number; o?: number; prop?: React.ReactNode; talk?: boolean; style?: React.CSSProperties; sleep?: boolean;
}> = ({x, y, s = 0.4, look = {}, pose = 'down', mouth = 'smile', brow = 'flat', flip = false, gaze = 0, seed = 0, o = 1, prop, talk = false, style, sleep = false}) => {
  const f = useCurrentFrame() + seed * 37;
  const L = {skin: '#f3c09a', hair: 'short', hairColor: '#2b2320', outfit: 'shirt', top: '#3c78c8', bottom: '#2c3446', shoes: '#2a2d35', accent: '#f2b84b', ...look} as Required<PersonLook>;
  const skinSh = shade(L.skin, 0.86); const blush = '#ee8466';
  const breath = Math.sin(f / 21) * 0.009; const bl = sleep ? 0.14 : ((f + 31) % 117) < 5 ? 0.15 : 1; const sw = 12;
  const wave = Math.sin(f / 5) * 12;
  const topSh = shade(L.top, 0.78);
  const arm = (pts: number[][], k: string) => (
    <g key={k}>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={L.outfit === 'scrubs' || L.outfit === 'vest' ? L.skin : L.top} strokeWidth={47} strokeLinecap="round" strokeLinejoin="round" />
      {(L.outfit === 'scrubs' || L.outfit === 'vest') && <polyline points={pts.slice(0, 2).map((p, i) => (i === 1 ? [p[0] * 0.55 + pts[0][0] * 0.45, p[1] * 0.55 + pts[0][1] * 0.45] : p).join(',')).join(' ')} fill="none" stroke={L.top} strokeWidth={50} strokeLinecap="round" />}
    </g>
  );
  const hand = (cx: number, cy: number, r = 24) => <circle cx={cx} cy={cy} r={r} fill={L.skin} stroke={INK} strokeWidth={sw * 0.9} />;
  const phone = (cx: number, cy: number, rot = 0) => (
    <g transform={`translate(${cx},${cy}) rotate(${rot})`}>
      <rect x={-26} y={-48} width={52} height={92} rx={9} fill="#1b2230" stroke={INK} strokeWidth={6} />
      <rect x={-19} y={-40} width={38} height={70} rx={4} fill="#6fd6ff" opacity={0.85} />
    </g>
  );
  const mx = 36 + gaze * 10; const talkO = talk ? 0.5 + 0.5 * Math.abs(Math.sin(f / 3.2)) : 0;
  return (
    <svg viewBox="-330 -1080 660 1100" width={660 * s} height={1100 * s}
      style={{position: 'absolute', left: x - 330 * s, top: y - 1080 * s, overflow: 'visible', opacity: o, transform: flip ? 'scaleX(-1)' : undefined,
        filter: 'drop-shadow(0 0 1.4px rgba(200,225,255,0.7)) drop-shadow(0 16px 22px rgba(0,0,0,0.42))', ...style}}>
      <ellipse cx={5} cy={6} rx={210} ry={24} fill="rgba(0,0,0,0.32)" />
      <g transform={`scale(1,${1 + breath})`}>
        {/* legs / skirt */}
        {L.outfit === 'dress' || L.outfit === 'robe' ? (
          <>
            <rect x={-96} y={-150} width={60} height={110} fill={L.skin} stroke={INK} strokeWidth={sw} />
            <rect x={36} y={-150} width={60} height={110} fill={L.skin} stroke={INK} strokeWidth={sw} />
            <path d="M -150 -440 L -200 -130 Q 0 -100 200 -130 L 150 -440 Z" fill={L.outfit === 'robe' ? L.top : L.bottom} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
          </>
        ) : (
          <path d="M -128 -380 L -146 -78 L -40 -78 L 6 -330 L 50 -78 L 156 -78 L 140 -380 Z" fill={L.outfit === 'scrubs' ? L.top : L.bottom} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        )}
        <path d="M -190 -8 Q -196 -86 -118 -92 L -44 -92 Q -30 -58 -36 -4 Q -110 6 -190 -8 Z" fill={L.shoes} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M 190 -8 Q 196 -86 118 -92 L 44 -92 Q 30 -58 36 -4 Q 110 6 190 -8 Z" fill={L.shoes} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        {/* torso */}
        <path d="M -150 -600 Q -168 -596 -166 -560 L -150 -360 Q 10 -340 158 -360 L 174 -560 Q 174 -600 150 -606 Q 10 -636 -150 -600 Z" fill={L.top} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M -150 -560 L -138 -370 Q -100 -362 -60 -358 L -86 -560 Z" fill={topSh} opacity={0.5} />
        {L.outfit === 'suit' && <>
          <path d="M -40 -622 L 56 -622 L 38 -400 L -22 -400 Z" fill="#f4f4f4" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M -8 -618 L 28 -618 L 20 -590 L 30 -450 L 10 -424 L -10 -450 L -2 -590 Z" fill={L.accent} stroke={INK} strokeWidth={6} />
          <path d="M -42 -624 L -94 -590 L -38 -470 L -22 -400 Z" fill={shade(L.top, 1.18)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M 58 -624 L 110 -590 L 54 -470 L 38 -400 Z" fill={shade(L.top, 1.18)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        </>}
        {L.outfit === 'scrubs' && <path d="M -30 -622 L 8 -560 L 46 -622" fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
        {L.outfit === 'scrubs' && <rect x={50} y={-540} width={64} height={52} rx={6} fill={shade(L.top, 0.85)} stroke={INK} strokeWidth={6} />}
        {L.outfit === 'shirt' && <path d="M -40 -622 L 8 -580 L 56 -622" fill="none" stroke={INK} strokeWidth={8} />}
        {L.outfit === 'vest' && <path d="M -46 -624 L 8 -520 L 62 -624 L 62 -380 L -46 -380 Z" fill={L.accent} stroke={INK} strokeWidth={8} strokeLinejoin="round" opacity={0.95} />}
        {L.fur && <g fill={L.fur} stroke={INK} strokeWidth={6}>
          {Array.from({length: 9}).map((_, i) => <circle key={'fc' + i} cx={-110 + i * 30} cy={-612 + Math.abs(i - 4) * -3} r={24} />)}
          {(L.outfit === 'dress' || L.outfit === 'robe') ? Array.from({length: 13}).map((_, i) => <circle key={'fh' + i} cx={-196 + i * 32.5} cy={-128} r={22} />)
            : Array.from({length: 11}).map((_, i) => <circle key={'fh' + i} cx={-140 + i * 29} cy={-366} r={20} />)}
        </g>}
        {/* arms */}
        {pose === 'down' && <>{arm([[-150, -590], [-176, -470], [-174, -400]], 'a')}{hand(-174, -372)}{arm([[158, -590], [184, -470], [182, -400]], 'b')}{hand(182, -372)}</>}
        {pose === 'hips' && <>{arm([[-150, -590], [-230, -500], [-150, -420]], 'a')}{hand(-146, -420)}{arm([[158, -590], [238, -500], [158, -420]], 'b')}{hand(154, -420)}</>}
        {pose === 'phone' && <>{arm([[-150, -590], [-176, -470], [-174, -400]], 'a')}{hand(-174, -372)}{arm([[158, -590], [190, -500], [92, -520]], 'b')}{phone(70, -560, -8)}{hand(96, -520)}</>}
        {pose === 'wave' && <>{arm([[-150, -590], [-176, -470], [-174, -400]], 'a')}{hand(-174, -372)}{arm([[158, -590], [250, -660], [270 + wave * 0.6, -800]], 'b')}{hand(272 + wave * 0.6, -826, 28)}</>}
        {pose === 'give' && <>{arm([[-150, -590], [-176, -470], [-174, -400]], 'a')}{hand(-174, -372)}{arm([[158, -590], [220, -500], [320, -500]], 'b')}{prop && <g transform="translate(360,-510)">{prop}</g>}{hand(322, -500, 26)}</>}
        {pose === 'hold' && <>{arm([[-150, -590], [-150, -500], [-40, -480]], 'a')}{arm([[158, -590], [160, -500], [60, -480]], 'b')}{prop && <g transform="translate(10,-500)">{prop}</g>}{hand(-34, -480)}{hand(54, -480)}</>}
        {pose === 'point' && <>{arm([[-150, -590], [-176, -470], [-174, -400]], 'a')}{hand(-174, -372)}{arm([[158, -590], [260, -620], [350, -660]], 'b')}{hand(352, -662, 24)}</>}
        {pose === 'type' && <>{arm([[-150, -590], [-120, -470], [-30 + Math.sin(f / 2.3) * 8, -440]], 'a')}{hand(-30 + Math.sin(f / 2.3) * 8, -440)}{arm([[158, -590], [140, -470], [60 + Math.cos(f / 2.1) * 8, -440]], 'b')}{hand(60 + Math.cos(f / 2.1) * 8, -440)}</>}
        {/* head */}
        <g transform={`translate(${gaze * 8},0)`}>
          <ellipse cx={-170} cy={-748} rx={44} ry={58} fill={L.skin} stroke={INK} strokeWidth={sw} />
          <ellipse cx={-160} cy={-752} rx={20} ry={26} fill={blush} opacity={0.6} />
          {L.hair === 'long' && <path d="M -210 -830 Q -240 -560 -150 -560 L 170 -560 Q 230 -600 196 -830 Z" fill={L.hairColor} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />}
          <path d="M -200 -820 Q -205 -1006 -10 -1012 Q 186 -1010 182 -820 Q 182 -680 96 -630 Q 20 -600 -60 -622 Q -190 -660 -200 -820 Z" fill={L.skin} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
          <path d="M -150 -700 Q -60 -612 70 -628 Q 0 -640 -60 -660 Z" fill={skinSh} opacity={0.6} />
          {/* hair styles */}
          {(L.hair === 'short' || L.hair === 'side') && <path d="M -200 -800 Q -210 -1004 -10 -1012 Q 150 -1012 176 -900 Q 120 -960 20 -945 Q -70 -935 -118 -905 L -128 -790 Q -150 -805 -170 -800 Z" fill={L.hairColor} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />}
          {L.hair === 'long' && <path d="M -206 -780 Q -216 -1010 -10 -1016 Q 190 -1014 196 -800 Q 160 -930 40 -950 Q -60 -940 -130 -880 L -150 -760 Z" fill={L.hairColor} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />}
          {L.hair === 'bun' && <><circle cx={-20} cy={-1050} r={70} fill={L.hairColor} stroke={INK} strokeWidth={sw} /><path d="M -204 -790 Q -214 -1008 -10 -1014 Q 186 -1012 190 -820 Q 150 -940 30 -948 Q -80 -944 -140 -880 L -150 -780 Z" fill={L.hairColor} stroke={INK} strokeWidth={sw} strokeLinejoin="round" /></>}
          {L.hair === 'curly' && Array.from({length: 11}).map((_, i) => { const a = Math.PI * (1.05 + i * 0.09); return <circle key={i} cx={-10 + Math.cos(a) * 190} cy={-830 + Math.sin(a) * 180} r={58} fill={L.hairColor} stroke={INK} strokeWidth={sw * 0.8} />; })}
          {L.hair === 'cap' && <><path d="M -200 -830 Q -200 -1010 -6 -1012 Q 180 -1010 184 -840 Z" fill={L.accent} stroke={INK} strokeWidth={sw} strokeLinejoin="round" /><path d="M 120 -850 Q 250 -850 300 -820 Q 200 -800 110 -812 Z" fill={shade(L.accent, 0.8)} stroke={INK} strokeWidth={sw} strokeLinejoin="round" /></>}
          {L.hair === 'scarf' && <path d="M -214 -760 Q -230 -1030 -6 -1030 Q 220 -1030 200 -760 Q 210 -600 100 -580 L 120 -700 Q 150 -940 -10 -960 Q -150 -950 -160 -760 Z" fill={L.accent} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />}
          {L.old && <path d="M -180 -740 Q -170 -720 -150 -730" stroke={skinSh} strokeWidth={6} fill="none" />}
          {/* face */}
          <g transform={`translate(${gaze * 10},0)`}>
            <rect x={-72} y={-812} width={96} height={20} rx={10} fill={L.old ? '#9a9a9a' : INK} transform={brow === 'raise' ? 'translate(0,-12) rotate(-4,-24,-801)' : brow === 'worry' ? 'translate(0,-6) rotate(-13,-24,-801)' : undefined} />
            <rect x={56} y={-812} width={88} height={20} rx={10} fill={L.old ? '#9a9a9a' : INK} transform={brow === 'raise' ? 'translate(0,-12) rotate(6,100,-801)' : brow === 'worry' ? 'translate(0,-6) rotate(13,100,-801)' : undefined} />
            <rect x={-36} y={-796} width={20} height={58 * bl} rx={10} fill={INK} transform={`translate(0,${(1 - bl) * 29})`} />
            <rect x={88} y={-796} width={20} height={58 * bl} rx={10} fill={INK} transform={`translate(0,${(1 - bl) * 29})`} />
            {L.glasses && <g fill="none" stroke={INK} strokeWidth={8}><circle cx={-26} cy={-766} r={44} /><circle cx={98} cy={-766} r={44} /><line x1={18} y1={-770} x2={54} y2={-770} /></g>}
          </g>
          <ellipse cx={-70} cy={-700} rx={26} ry={15} fill={blush} opacity={0.55} />
          <ellipse cx={150} cy={-700} rx={24} ry={14} fill={blush} opacity={0.55} />
          <ellipse cx={40 + gaze * 10} cy={-720} rx={20} ry={14} fill={blush} />
          {L.mustache && <path d={`M ${mx - 46} -680 Q ${mx} -712 ${mx + 46} -680 Q ${mx} -690 ${mx - 46} -680 Z`} fill={L.hairColor} stroke={INK} strokeWidth={5} />}
          {L.beard && <path d="M -120 -690 Q -40 -560 80 -600 Q 150 -630 160 -700 Q 100 -640 20 -650 Q -60 -650 -120 -690 Z" fill={L.hairColor} stroke={INK} strokeWidth={6} />}
          {talk ? <ellipse cx={mx} cy={-664} rx={18} ry={5 + 12 * talkO} fill="#4a1e1e" stroke={INK} strokeWidth={6} /> : <>
            {mouth === 'smile' && <path d={`M ${mx - 24} -672 Q ${mx} -648 ${mx + 24} -672`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
            {mouth === 'grin' && <path d={`M ${mx - 30} -676 Q ${mx} -630 ${mx + 30} -676 Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
            {mouth === 'flat' && <path d={`M ${mx - 18} -668 L ${mx + 18} -668`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
            {mouth === 'frown' && <path d={`M ${mx - 20} -660 Q ${mx} -676 ${mx + 20} -660`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
            {mouth === 'o' && <ellipse cx={mx} cy={-664} rx={12} ry={15} fill="#4a1e1e" stroke={INK} strokeWidth={6} />}
          </>}
        </g>
      </g>
    </svg>
  );
};
