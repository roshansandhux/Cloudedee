// fin08 kit – Nvidia's 25% month + Senate hearing (neon look). Gigi the GPU, Tyler's GPU shrine, chip city, night roller coaster,
// storm ship, chip chessboard, Senate hearing room (generic, no real people), AI weather station, "Bargain or Bomb" show, Ruth's greenhouse.
import React from 'react';
import {FONT, INK} from '../../lib/theme';
import type {Look} from '../../rig/looks';
import {Sky} from '../../sets/sets';
import {FINN_05, NEON, NeonText, RUTH_05} from '../fin05/kit';

export const FINN_08: Look = {...FINN_05, body: '#2f9a5a', hat: 'headphones', hatColor: '#1b1a2a'};
export const RUTH_08: Look = {...RUTH_05, body: '#d06a8a', neckColor: '#ffd84a'};
const G = '#76ff3a';

// ------------------------------------------------------------------ Gigi the GPU (talking chip, not a rig)
export const Gigi: React.FC<{x: number; y: number; s?: number; frame: number; talk?: number; mood?: 'happy' | 'sad' | 'shock'; flip?: boolean}> = ({x, y, s = 1, frame, talk = 0, mood = 'happy', flip}) => {
  const bob = Math.sin(frame / 9) * 6; const blink = frame % 89 < 4; const glow = 0.7 + 0.3 * Math.sin(frame / 6);
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <ellipse cx={0} cy={230} rx={140} ry={16} fill="rgba(0,0,0,0.25)" stroke="none" />
      <path d="M -50 150 L -60 220 M 50 150 L 60 220" strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={-68} cy={224} rx={28} ry={12} fill={INK} /><ellipse cx={68} cy={224} rx={28} ry={12} fill={INK} />
      {/* pins */}
      {Array.from({length: 7}, (_, i) => -120 + i * 40).map((p) => (
        <g key={p}><rect x={p - 7} y={-170} width={14} height={24} rx={3} fill="#d8dbe4" /><rect x={-170} y={p - 7} width={24} height={14} rx={3} fill="#d8dbe4" /><rect x={146} y={p - 7} width={24} height={14} rx={3} fill="#d8dbe4" /></g>
      ))}
      <rect x={-150} y={-150} width={300} height={300} rx={30} fill="#1b1d26" />
      <rect x={-110} y={-110} width={220} height={220} rx={20} fill={G} opacity={glow} style={{filter: `drop-shadow(0 0 20px ${G})`}} />
      <rect x={-110} y={-110} width={220} height={220} rx={20} fill="none" />
      {/* face */}
      {[-42, 42].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-20} rx={22} ry={blink ? 3 : mood === 'shock' ? 30 : 26} fill="#fff" />
          {!blink && <circle cx={ex + 4} cy={-16} r={11} fill={INK} />}
          {mood === 'sad' && <path d={`M ${ex - 24} -56 L ${ex + 20} ${ex < 0 ? -46 : -58}`} strokeWidth={6} />}
        </g>
      ))}
      {mood === 'sad' ? <path d="M -36 60 Q 0 36 36 60" fill="none" strokeWidth={7} strokeLinecap="round" /> : <path d={`M -40 36 Q 0 ${54 + talk * 40} 40 36 Q 0 44 -40 36 Z`} fill="#123a12" />}
      <circle cx={-80} cy={24} r={14} fill="#ff86b2" stroke="none" opacity={0.6} /><circle cx={80} cy={24} r={14} fill="#ff86b2" stroke="none" opacity={0.6} />
      <path d={`M -150 40 Q -220 ${10 + Math.sin(frame / 7) * 20} -230 -50`} fill="none" strokeWidth={14} strokeLinecap="round" />
      <path d={`M 150 40 Q 220 ${20 - Math.cos(frame / 8) * 20} 236 -40`} fill="none" strokeWidth={14} strokeLinecap="round" />
      <circle cx={-230} cy={-50} r={18} fill="#fff" /><circle cx={236} cy={-40} r={18} fill="#fff" />
      <text y={132} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#0b1a0b" stroke="none">GPU</text>
    </g>
  );
};
// ------------------------------------------------------------------ leather jacket on an empty chair (stands for the CEO; no real person drawn)
export const JacketChair: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-90} y={-300} width={180} height={260} rx={30} fill="#4a3a52" />
    <path d="M -86 -250 L -30 -276 L 0 -240 L 30 -276 L 86 -250 L 100 -60 L -100 -60 Z" fill="#141217" />
    <path d="M -30 -276 L 0 -190 L 30 -276" fill="#222027" strokeWidth={4} />
    <path d="M 4 -190 L 6 -60" stroke="#c9ccd6" strokeWidth={4} strokeDasharray="6 4" />
    <rect x={-110} y={-60} width={220} height={40} rx={10} fill="#4a3a52" />
    <path d="M -80 -20 L -90 60 M 80 -20 L 90 60" strokeWidth={10} />
    {label && <g transform="translate(0 -330)"><rect x={-130} y={-30} width={260} height={50} rx={8} fill="#f4e2b8" /><text y={4} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={INK} stroke="none">{label}</text></g>}
  </g>
);
export const PriceLine: React.FC<{pts: [number, number][]; p: number; color?: string; w?: number}> = ({pts, p, color = NEON.red, w = 10}) => {
  const d = 'M' + pts.map((q) => q.join(',')).join(' L');
  return <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0, Math.min(1, p))} fill="none" stroke={color} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${color})`}} />;
};

// ------------------------------------------------------------------ SETS (1920×1080, ground ≈ 900)
export const ShrineRoom: React.FC<{frame: number; red?: number}> = ({frame, red = 0}) => (
  <g>
    <rect width={1920} height={1080} fill="#1e1a33" />
    <rect y={900} width={1920} height={180} fill="#2a2240" />
    {[160, 560, 1360].map((x, i) => <g key={x} stroke={INK} strokeWidth={6}><rect x={x} y={180} width={260} height={340} rx={8} fill="#0b0f18" /><rect x={x + 30} y={220} width={200} height={200} rx={16} fill={G} opacity={0.7} /><text x={x + 130} y={480} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill={G} stroke="none">{['GPU 4 LIFE', 'TO THE MOON', 'HODL'][i]}</text></g>)}
    {/* desk + monitor with a stock app */}
    <rect x={900} y={700} width={420} height={30} fill="#5a4a6a" stroke={INK} strokeWidth={6} />
    <rect x={960} y={430} width={300} height={240} rx={14} fill="#0b0f18" stroke={INK} strokeWidth={8} />
    <PriceLine pts={[[980, 600], [1040, 520], [1080, 470], [1120, 560], [1170, 620], [1240, 600]]} p={1} color={red > 0.5 ? NEON.red : G} w={7} />
    <text x={1110} y={465} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={red > 0.5 ? NEON.red : G}>NVDA {red > 0.5 ? '−36%' : ''}</text>
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={100 + i * 240} cy={60} r={10} fill={[G, NEON.cyan, NEON.pink][i % 3]} opacity={0.5 + 0.5 * Math.sin(frame / 8 + i)} />)}
  </g>
);
export const ChipCity: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#071a10" />
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${i * 150} 1080 L ${i * 150} ${700 - (i % 4) * 80} L ${i * 150 + 80} ${620 - (i % 4) * 80}`} fill="none" stroke={G} strokeWidth={4} opacity={0.4} />)}
    {Array.from({length: 9}, (_, i) => { const h = 260 + (i % 4) * 90; return <g key={i} stroke={INK} strokeWidth={5}><rect x={40 + i * 210} y={900 - h} width={170} height={h} fill="#13261a" /><rect x={60 + i * 210} y={920 - h} width={130} height={30} fill={G} opacity={0.3 + 0.3 * Math.sin(frame / 10 + i)} /></g>; })}
    {Array.from({length: 26}, (_, i) => { const u = ((frame * 3 + i * 73) % 1920); return <circle key={i} cx={u} cy={960 + (i % 4) * 26} r={5} fill={G} opacity={0.8} />; })}
    <rect y={900} width={1920} height={180} fill="#0d2416" />
    {Array.from({length: 4}, (_, i) => <rect key={i} y={930 + i * 34} width={1920} height={4} fill={G} opacity={0.35} />)}
  </g>
);
export const Coaster: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <Sky time="night" frame={frame} />
    <rect y={900} width={1920} height={180} fill="#1a1530" />
    {/* the track follows the price: record → drop → low → bounce */}
    <path d="M 0 700 L 260 330 L 520 420 L 900 560 L 1180 860 L 1420 720 L 1920 740" fill="none" stroke="#c9ccd6" strokeWidth={18} />
    {Array.from({length: 26}, (_, i) => <line key={i} x1={i * 76} y1={1000} x2={i * 76} y2={760 - Math.sin(i / 3) * 80} stroke="#5a5a72" strokeWidth={8} />)}
    {[NEON.pink, NEON.cyan, NEON.gold].map((c, i) => <circle key={c} cx={300 + i * 600} cy={120 + i * 30} r={6} fill={c} opacity={0.6 + 0.4 * Math.sin(frame / 5 + i)} />)}
  </g>
);
export const coasterPt = (u: number): [number, number] => {
  const P: [number, number][] = [[0, 700], [260, 330], [520, 420], [900, 560], [1180, 860], [1420, 720], [1920, 740]];
  const seg = Math.min(P.length - 2, Math.floor(u * (P.length - 1))); const t = u * (P.length - 1) - seg;
  return [P[seg][0] + (P[seg + 1][0] - P[seg][0]) * t, P[seg][1] + (P[seg + 1][1] - P[seg][1]) * t];
};
export const StormSea: React.FC<{frame: number; calm?: number}> = ({frame, calm = 0}) => (
  <g>
    <rect width={1920} height={1080} fill={calm > 0.5 ? '#3a5a8a' : '#1a2238'} />
    {calm < 0.5 && Array.from({length: 50}, (_, i) => <line key={i} x1={(i * 97 + frame * 9) % 1920} y1={((i * 61 + frame * 22) % 1080)} x2={(i * 97 + frame * 9) % 1920 - 12} y2={((i * 61 + frame * 22) % 1080) + 40} stroke="#9fb3d9" strokeWidth={3} opacity={0.5} />)}
    {Array.from({length: 5}, (_, r) => <path key={r} d={`M 0 ${820 + r * 50} ${Array.from({length: 13}, (_, i) => `Q ${i * 160 + 80} ${820 + r * 50 - (calm > 0.5 ? 10 : 50) * Math.sin(frame / 10 + i + r)} ${(i + 1) * 160} ${820 + r * 50}`).join(' ')} L 1920 1080 L 0 1080 Z`} fill={['#1d4a7a', '#163d66', '#123254', '#0e2844', '#0a1f36'][r]} />)}
  </g>
);
export const Ship: React.FC<{x: number; y: number; frame: number; tilt?: number}> = ({x, y, frame, tilt = 1}) => (
  <g transform={`translate(${x} ${y + Math.sin(frame / 12) * 12}) rotate(${Math.sin(frame / 14) * 6 * tilt})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M -420 0 L 420 0 L 330 150 L -330 150 Z" fill="#2a2a33" />
    <rect x={-380} y={20} width={760} height={30} fill={G} opacity={0.8} />
    <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={G} stroke="none">S.S. AI CHIPS</text>
    <rect x={-12} y={-420} width={24} height={420} fill="#5a3a2a" />
    <path d="M 12 -400 L 260 -240 L 12 -100 Z" fill="#f4f1ea" />
    <rect x={-200} y={-120} width={180} height={120} fill="#4a4a5a" />
  </g>
);
export const Chessboard: React.FC<{frame: number; wall?: number}> = ({frame, wall = 0}) => (
  <g>
    <rect width={1920} height={1080} fill="#1a1630" />
    <g transform="translate(960 640) scale(1 0.5) rotate(45)">
      {Array.from({length: 64}, (_, i) => <rect key={i} x={-480 + (i % 8) * 120} y={-480 + Math.floor(i / 8) * 120} width={120} height={120} fill={(i + Math.floor(i / 8)) % 2 ? '#e8dcc0' : '#4a3a5a'} stroke={INK} strokeWidth={2} />)}
    </g>
    <rect x={940 - 12} y={260 + (1 - wall) * 700} width={24} height={760 * wall} fill={NEON.red} opacity={0.9} style={{filter: `drop-shadow(0 0 16px ${NEON.red})`}} />
    {wall > 0.5 && <text x={960} y={250} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={NEON.red}>EXPORT CONTROLS</text>}
    <text x={480} y={1000} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#cfe2ff">USA</text>
    <text x={1440} y={1000} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#ffcfcf">CHINA</text>
  </g>
);
export const HearingRoom: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#3a2a22" />
    {Array.from({length: 10}, (_, i) => <rect key={i} x={i * 200} y={0} width={180} height={620} fill="#4a3628" stroke="#2a1a12" strokeWidth={4} />)}
    <circle cx={960} cy={200} r={110} fill="#c9a55a" stroke={INK} strokeWidth={8} />
    <text x={960} y={214} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={INK}>U.S. SENATE</text>
    {/* senators' dais: name plates only */}
    <path d="M 120 560 L 1800 560 L 1840 640 L 80 640 Z" fill="#6a4a32" stroke={INK} strokeWidth={8} />
    {Array.from({length: 7}, (_, i) => <g key={i}><rect x={190 + i * 230} y={500} width={150} height={60} fill="#2a1a12" stroke={INK} strokeWidth={4} /><rect x={210 + i * 230} y={520} width={110} height={24} fill="#f4e2b8" /><text x={265 + i * 230} y={538} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={16} fill={INK}>SENATOR</text><rect x={248 + i * 230} y={470} width={10} height={40} fill="#1b1a2a" /></g>)}
    <rect y={900} width={1920} height={180} fill="#5a2a2a" />
    {/* witness table */}
    <rect x={720} y={780} width={480} height={40} fill="#6a4a32" stroke={INK} strokeWidth={6} />
    <rect x={760} y={820} width={20} height={80} fill="#4a3022" /><rect x={1140} y={820} width={20} height={80} fill="#4a3022" />
    <rect x={930} y={740} width={10} height={44} fill="#1b1a2a" />
    {/* camera flashes */}
    {frame % 47 < 3 && <rect width={1920} height={1080} fill="#fff" opacity={0.15} />}
  </g>
);
export const WeatherStation: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#1b2a4a" />
    <rect x={760} y={120} width={1080} height={620} rx={16} fill="#0e1830" stroke={INK} strokeWidth={10} />
    <path d="M 820 640 Q 1000 460 1240 520 Q 1480 580 1780 360" fill="none" stroke="#3b5a8a" strokeWidth={60} opacity={0.5} />
    {[[960, 300, '🌩️'], [1300, 420, '🌧️'], [1620, 280, '⛈️']].map(([x, y, e], i) => <text key={i} x={x as number} y={(y as number) + Math.sin(frame / 10 + i) * 8} fontSize={110} textAnchor="middle">{e as string}</text>)}
    <rect y={900} width={1920} height={180} fill="#14203a" />
    <rect x={120} y={760} width={360} height={140} rx={10} fill="#2a3a5a" stroke={INK} strokeWidth={6} />
  </g>
);
export const ShowSet: React.FC<{frame: number; mode?: 'none' | 'bull' | 'bear'}> = ({frame, mode = 'none'}) => (
  <g>
    <rect width={1920} height={1080} fill="#2a0f3a" />
    {Array.from({length: 16}, (_, i) => <path key={i} d={`M 960 -100 L ${i * 130 - 80} 1080 L ${i * 130} 1080 Z`} fill={i % 2 ? '#3a1550' : '#2a0f3a'} />)}
    <rect y={880} width={1920} height={200} fill="#1a0a24" />
    <rect x={560} y={120} width={800} height={150} rx={20} fill="#120a1a" stroke={NEON.gold} strokeWidth={8} />
    <text x={960} y={220} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={80} fill={NEON.gold}>BARGAIN or BOMB?</text>
    {[[360, 'BARGAIN', NEON.lime, 'bull'], [1560, 'BOMB', NEON.red, 'bear']].map(([x, l, c, m]) => (
      <g key={l as string} stroke={INK} strokeWidth={6}>
        <rect x={(x as number) - 170} y={600} width={340} height={280} rx={16} fill="#1b1a2a" />
        <rect x={(x as number) - 150} y={620} width={300} height={90} rx={12} fill={c as string} opacity={mode === m ? 1 : 0.35} style={mode === m ? {filter: `drop-shadow(0 0 20px ${c})`} : undefined} />
        <text x={x as number} y={680} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={INK} stroke="none">{l as string}</text>
      </g>
    ))}
    {Array.from({length: 20}, (_, i) => <circle key={i} cx={100 + i * 90} cy={300 + (i % 2) * 20} r={8} fill={[NEON.pink, NEON.gold, NEON.cyan][i % 3]} opacity={(Math.floor(frame / 6) + i) % 3 ? 1 : 0.3} />)}
  </g>
);
export const Greenhouse: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#bfe8d0" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${i * 240} 0 L ${i * 240} 900`} stroke="#f4f6f8" strokeWidth={14} />)}
    <path d="M 0 140 L 1920 140" stroke="#f4f6f8" strokeWidth={14} />
    <rect y={900} width={1920} height={180} fill="#8a5a3a" />
    {Array.from({length: 6}, (_, i) => (
      <g key={i} transform={`translate(${200 + i * 300} 880)`} stroke={INK} strokeWidth={5}>
        <path d="M -60 0 L 60 0 L 46 -90 L -46 -90 Z" fill="#c2603a" />
        <path d={`M 0 -90 Q ${-20 + Math.sin(frame / 20 + i) * 6} -${150 + i * 25} 0 -${200 + i * 30}`} fill="none" stroke="#2f8f5b" strokeWidth={8} />
        <ellipse cx={-26} cy={-150 - i * 20} rx={26} ry={14} fill="#4ac27a" /><ellipse cx={26} cy={-180 - i * 22} rx={26} ry={14} fill="#4ac27a" />
      </g>
    ))}
  </g>
);
export {NEON, NeonText};
