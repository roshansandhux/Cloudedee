// fin07 kit – Fed rate hike in December (neon look continues, winter/holiday sets): Thermo the Fed thermostat, snowy shopping
// street, cozy cabin, advent calendar wall, model-town train, gift-wrap station, snowy house street, tire shop, ice vault, workshop.
import React from 'react';
import {interpolate} from 'remotion';
import {FONT, INK} from '../../lib/theme';
import type {Look} from '../../rig/looks';
import {Sky} from '../../sets/sets';
import {StreetLamp} from '../../props/props';
import {FINN_05, NEON, NeonDefs, NeonText, RUTH_05} from '../fin05/kit';

export const FINN_07: Look = {...FINN_05, body: '#d8344a', hat: 'beanie', hatColor: '#f4f1ea', neck: 'scarf', neckColor: '#3ff0ff'};
export const RUTH_07: Look = {...RUTH_05, body: '#2f8f5b', neckColor: '#e8344a'};
export const clampX = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ------------------------------------------------------------------ falling snow (screen overlay)
export const Snow: React.FC<{frame: number; n?: number; w?: number; h?: number; o?: number}> = ({frame, n = 70, w = 1920, h = 1080, o = 0.85}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const sp = 0.6 + ((i * 37) % 11) / 10;
      const y = ((frame * sp * 2.2 + i * 97) % (h + 40)) - 20;
      const x = ((i * 211) % w) + Math.sin(frame / 30 + i) * 18;
      return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill="#fff" />;
    })}
  </g>
);
// ------------------------------------------------------------------ string lights
export const Lights: React.FC<{x1: number; x2: number; y: number; sag?: number; frame: number; n?: number}> = ({x1, x2, y, sag = 40, frame, n = 14}) => {
  const cols = [NEON.red, NEON.gold, NEON.lime, NEON.cyan, NEON.pink];
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} fill="none" stroke={INK} strokeWidth={3} />
      {Array.from({length: n}, (_, i) => {
        const u = (i + 0.5) / n; const px = x1 + (x2 - x1) * u; const py = y + sag * 4 * u * (1 - u) + 10;
        const on = (Math.floor(frame / 12) + i) % 3 !== 0;
        return <ellipse key={i} cx={px} cy={py} rx={7} ry={11} fill={cols[i % 5]} stroke={INK} strokeWidth={2} opacity={on ? 1 : 0.35} style={on ? {filter: `drop-shadow(0 0 8px ${cols[i % 5]})`} : undefined} />;
      })}
    </g>
  );
};
// ------------------------------------------------------------------ Thermo, the Fed thermostat (talking character, not a rig)
export const Thermo: React.FC<{x: number; y: number; s?: number; frame: number; talk?: number; level?: number; mood?: 'proud' | 'serious' | 'sweat'}> = ({x, y, s = 1, frame, talk = 0, level = 0.5, mood = 'proud'}) => {
  const bob = Math.sin(frame / 11) * 5; const blink = frame % 83 < 4;
  const hot = interpolate(level, [0, 1], [0, 1], clampX);
  const col = hot > 0.66 ? NEON.red : hot > 0.4 ? NEON.orange : NEON.cyan;
  const ang = interpolate(level, [0, 1], [-120, 120], clampX);
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <ellipse cx={0} cy={250} rx={150} ry={18} fill="rgba(0,0,0,0.25)" stroke="none" />
      {/* legs + feet */}
      <path d="M -60 170 L -70 240 M 60 170 L 70 240" strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={-78} cy={244} rx={30} ry={13} fill={INK} />
      <ellipse cx={78} cy={244} rx={30} ry={13} fill={INK} />
      {/* body: round wall thermostat */}
      <circle r={190} fill="#f1ede4" />
      <circle r={190} fill="url(#thermoShade)" stroke="none" opacity={0.5} />
      <defs><radialGradient id="thermoShade" cx="35%" cy="30%" r="80%"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor="#9b917f" /></radialGradient></defs>
      <circle r={150} fill="#1b1a2a" />
      {/* scale ticks */}
      {Array.from({length: 25}, (_, i) => {
        const a = (-120 + i * 10) * Math.PI / 180;
        return <line key={i} x1={Math.sin(a) * 128} y1={-Math.cos(a) * 128} x2={Math.sin(a) * (i % 5 ? 118 : 108)} y2={-Math.cos(a) * (i % 5 ? 118 : 108)} stroke={i > 16 ? NEON.red : i > 9 ? NEON.orange : NEON.cyan} strokeWidth={4} />;
      })}
      {/* needle */}
      <g transform={`rotate(${ang})`}><path d="M -7 0 L 0 -112 L 7 0 Z" fill={col} stroke="none" style={{filter: `drop-shadow(0 0 8px ${col})`}} /></g>
      {/* face on the display */}
      <rect x={-78} y={-20} width={156} height={110} rx={22} fill="#0e2230" />
      {[-34, 34].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={18} rx={16} ry={blink ? 3 : 18} fill="#7ef7ff" stroke="none" style={{filter: 'drop-shadow(0 0 6px #3ff0ff)'}} />
          {mood === 'serious' && <path d={`M ${ex - 20} -6 L ${ex + 20} ${ex < 0 ? 4 : -6}`} stroke="#7ef7ff" strokeWidth={5} />}
        </g>
      ))}
      <path d={`M -30 58 Q 0 ${66 + talk * 30} 30 58`} fill={talk > 0.15 ? '#7ef7ff' : 'none'} stroke="#7ef7ff" strokeWidth={5} strokeLinecap="round" />
      {mood === 'sweat' && <path d="M 150 -60 q 12 22 0 30 q -12 -8 0 -30 Z" fill="#9fe8ff" strokeWidth={3} />}
      {/* arms */}
      <path d={`M -185 40 Q -250 ${20 + Math.sin(frame / 8) * 20} -260 -40`} fill="none" strokeWidth={14} strokeLinecap="round" />
      <path d={`M 185 40 Q 250 ${30 - Math.cos(frame / 9) * 20} 262 -20`} fill="none" strokeWidth={14} strokeLinecap="round" />
      <circle cx={-260} cy={-40} r={18} fill="#fff" />
      <circle cx={262} cy={-20} r={18} fill="#fff" />
      {/* tiny Fed badge */}
      <rect x={-46} y={-182} width={92} height={36} rx={8} fill={NEON.gold} />
      <text y={-156} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={INK} stroke="none">THE FED</text>
    </g>
  );
};

// ------------------------------------------------------------------ SETS (1920×1080 world, ground ≈ 900)
export const SnowyStreet: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <Sky time="night" frame={frame} />
    <rect y={900} width={1920} height={180} fill="#e9f1ff" />
    <rect y={900} width={1920} height={14} fill="#c9d6ee" />
    {[0, 1, 2, 3].map((i) => {
      const x = 40 + i * 480; const c = ['#7a3b52', '#3b5a7a', '#5a7a3b', '#7a5a3b'][i];
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <rect x={x} y={420} width={440} height={480} fill={c} />
          <path d={`M ${x - 10} 430 L ${x + 450} 430 L ${x + 420} 400 L ${x + 20} 400 Z`} fill="#fff" />
          <rect x={x + 40} y={560} width={360} height={220} rx={10} fill="#ffd98a" />
          <rect x={x + 40} y={560} width={360} height={220} rx={10} fill="url(#shopGlow)" stroke="none" />
          <rect x={x + 60} y={470} width={320} height={60} rx={8} fill="#1b1a2a" />
          <text x={x + 220} y={512} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={[NEON.pink, NEON.cyan, NEON.lime, NEON.gold][i]} stroke="none">{['GIFTS', 'TOYS', 'TECH', 'COCOA'][i]}</text>
          <path d={`M ${x + 40} 780 L ${x + 400} 780`} strokeWidth={8} stroke="#fff" />
        </g>
      );
    })}
    <defs><radialGradient id="shopGlow" cx="50%" cy="60%" r="70%"><stop offset="0%" stopColor="#fff6d0" stopOpacity={0.8} /><stop offset="100%" stopColor="#ffb347" stopOpacity={0.2} /></radialGradient></defs>
    <Lights x1={0} x2={980} y={410} frame={frame} />
    <Lights x1={940} x2={1920} y={410} frame={frame + 5} />
    <StreetLamp x={940} y={900} />
  </g>
);
export const Cabin: React.FC<{frame: number; heat?: number}> = ({frame, heat = 0.5}) => (
  <g>
    <rect width={1920} height={1080} fill="#4a2e22" />
    {Array.from({length: 12}, (_, i) => <rect key={i} y={i * 80} width={1920} height={76} fill={i % 2 ? '#5a3828' : '#53331f'} />)}
    <rect y={900} width={1920} height={180} fill="#3a241a" />
    <rect x={1260} y={200} width={420} height={300} rx={10} fill="#16243a" stroke={INK} strokeWidth={10} />
    <Snow frame={frame} n={20} w={420} h={300} o={0.9} />
    <g transform="translate(1260 200)" />
    <path d="M 1470 200 L 1470 500 M 1260 350 L 1680 350" stroke="#3a241a" strokeWidth={12} />
    {/* fireplace */}
    <rect x={160} y={560} width={520} height={340} fill="#7a7a86" stroke={INK} strokeWidth={8} />
    <rect x={250} y={660} width={340} height={240} fill="#1a1010" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${330 + i * 70} 900 Q ${310 + i * 70} ${830 - heat * 90 - Math.sin(frame / 4 + i) * 20} ${350 + i * 70} ${780 - heat * 120} Q ${380 + i * 70} ${840 - Math.cos(frame / 5 + i) * 20} ${370 + i * 70} 900 Z`} fill={i === 1 ? '#ffd84a' : '#ff7a2a'} />)}
    <rect x={130} y={530} width={580} height={40} fill="#5a3a2a" stroke={INK} strokeWidth={6} />
    {/* heat haze tint */}
    <rect width={1920} height={1080} fill="#ff6a2a" opacity={Math.max(0, heat - 0.5) * 0.35} />
  </g>
);
export const AdventWall: React.FC<{frame: number; open9?: number}> = ({frame, open9 = 0}) => (
  <g>
    <rect width={1920} height={1080} fill="#2a1630" />
    <rect y={900} width={1920} height={180} fill="#1a0f1e" />
    <Lights x1={0} x2={1920} y={60} sag={30} frame={frame} n={22} />
    <g transform="translate(1060 150)" stroke={INK} strokeWidth={6}>
      <rect x={0} y={0} width={760} height={700} rx={18} fill="#c2283c" />
      {Array.from({length: 24}, (_, i) => {
        const cx = 30 + (i % 6) * 122, cy = 40 + Math.floor(i / 6) * 160; const d = i + 1; const is9 = d === 9;
        return (
          <g key={i}>
            <rect x={cx} y={cy} width={100} height={130} rx={10} fill={is9 ? '#1b1a2a' : '#f4e2b8'} />
            {is9 && <g><text x={cx + 50} y={cy + 80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={NEON.red} stroke="none" opacity={open9}>+0.25</text></g>}
            <g transform={`translate(${cx} ${cy}) scale(${is9 ? 1 - open9 * 0.9 : 1} 1)`}>
              <rect width={100} height={130} rx={10} fill={is9 ? '#ffd84a' : '#f4e2b8'} />
              <text x={50} y={82} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={INK} stroke="none">{d}</text>
            </g>
          </g>
        );
      })}
      <text x={380} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#fff" stroke="none">DECEMBER</text>
    </g>
  </g>
);
export const ModelTown: React.FC<{frame: number; trainX: number}> = ({frame, trainX}) => (
  <g>
    <rect width={1920} height={1080} fill="#14203a" />
    <rect y={760} width={1920} height={320} fill="#e9f1ff" />
    {/* track */}
    <rect y={850} width={1920} height={14} fill="#6b4a32" />
    {Array.from({length: 40}, (_, i) => <rect key={i} x={i * 50} y={842} width={14} height={30} fill="#4a3222" />)}
    {/* tiny stations */}
    {[['PRIME', 300, NEON.gold], ['CARDS', 760, NEON.red], ['HOME LOANS', 1220, NEON.orange], ['FIXED', 1680, NEON.cyan]].map(([l, x, c]) => (
      <g key={l as string} stroke={INK} strokeWidth={5}>
        <rect x={(x as number) - 110} y={640} width={220} height={150} fill="#f4e2b8" />
        <path d={`M ${(x as number) - 130} 650 L ${x} 570 L ${(x as number) + 130} 650 Z`} fill="#fff" />
        <rect x={(x as number) - 90} y={680} width={180} height={50} rx={8} fill="#1b1a2a" />
        <text x={x as number} y={716} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={c as string} stroke="none">{l as string}</text>
      </g>
    ))}
    {/* train */}
    <g transform={`translate(${trainX} 790)`} stroke={INK} strokeWidth={5}>
      {[0, 1, 2].map((c) => <g key={c} transform={`translate(${-c * 150} 0)`}><rect x={-60} y={-10} width={130} height={60} rx={8} fill={c === 0 ? '#d8344a' : '#3b5a7a'} />{c === 0 && <rect x={20} y={-50} width={30} height={40} fill="#1b1a2a" />}
        {[-30, 40].map((wx) => <circle key={wx} cx={wx} cy={56} r={14} fill="#1b1a2a" transform={`rotate(${frame * 10} ${wx} 56)`} />)}</g>)}
      <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#fff" stroke="none">+0.25%</text>
    </g>
    {[0, 1, 2].map((i) => <circle key={i} cx={trainX + 40 - i * 30} cy={720 - i * 40 - (frame % 20)} r={14 + i * 6} fill="#fff" opacity={0.5 - i * 0.12} />)}
  </g>
);
export const WrapStation: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#203a33" />
    {Array.from({length: 10}, (_, i) => <rect key={i} x={i * 200} y={0} width={100} height={900} fill="#24423a" />)}
    <rect y={900} width={1920} height={180} fill="#3a2a22" />
    <rect x={0} y={760} width={1920} height={40} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
    {/* rolls of paper */}
    {[200, 330, 460].map((x, i) => <g key={x} stroke={INK} strokeWidth={5}><rect x={x} y={420} width={90} height={340} rx={40} fill={[NEON.red, NEON.lime, NEON.gold][i]} /><path d={`M ${x} 480 L ${x + 90} 500 M ${x} 560 L ${x + 90} 580 M ${x} 640 L ${x + 90} 660`} stroke="#fff" strokeWidth={6} /></g>)}
    {/* gift pile */}
    {[[1500, 700, 160, NEON.pink], [1660, 720, 140, NEON.cyan], [1580, 600, 120, NEON.gold], [1730, 610, 100, NEON.lime]].map(([x, y, w, c], i) => (
      <g key={i} stroke={INK} strokeWidth={5}><rect x={x as number} y={y as number} width={w as number} height={w as number} fill={c as string} /><rect x={(x as number) + (w as number) / 2 - 10} y={y as number} width={20} height={w as number} fill="#fff" /></g>
    ))}
    <Lights x1={0} x2={1920} y={40} sag={40} frame={frame} n={20} />
  </g>
);
export const HouseStreet: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <Sky time="sunset" frame={frame} />
    <rect y={880} width={1920} height={200} fill="#f2f6ff" />
    {[0, 1, 2, 3].map((i) => {
      const x = 80 + i * 460; const c = ['#c2283c', '#3b7a5a', '#3b5a9a', '#c28a2a'][i];
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <rect x={x} y={560} width={340} height={320} fill={c} />
          <path d={`M ${x - 30} 570 L ${x + 170} 400 L ${x + 370} 570 Z`} fill="#fff" />
          <rect x={x + 130} y={720} width={80} height={160} fill="#3a241a" />
          <rect x={x + 30} y={640} width={70} height={60} fill="#ffd98a" />
          <rect x={x + 240} y={640} width={70} height={60} fill="#ffd98a" />
          <Lights x1={x} x2={x + 340} y={570} sag={14} frame={frame + i * 3} n={8} />
        </g>
      );
    })}
  </g>
);
export const TireShop: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#2a2f3a" />
    <rect y={900} width={1920} height={180} fill="#1b1e26" />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={i * 260} y1={900} x2={i * 260 - 200} y2={1080} stroke="#fff" strokeWidth={6} opacity={0.2} />)}
    {[0, 1, 2].map((r) => Array.from({length: 6}, (_, i) => <g key={`${r}${i}`} transform={`translate(${1260 + i * 100} ${330 + r * 170})`} stroke={INK} strokeWidth={5}><ellipse rx={46} ry={70} fill="#141414" /><ellipse rx={20} ry={32} fill="#5a5a66" /></g>))}
    <rect x={1210} y={240} width={600} height={70} rx={10} fill="#1b1a2a" stroke={INK} strokeWidth={6} />
    <text x={1510} y={290} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={NEON.cyan}>WINTER TIRES ❄</text>
    {/* snowman by the door */}
    <g transform="translate(240 900)" stroke={INK} strokeWidth={5}><circle cy={-80} r={80} fill="#fff" /><circle cy={-200} r={56} fill="#fff" /><circle cy={-290} r={40} fill="#fff" /><path d="M -4 -290 L 40 -282 L -4 -276 Z" fill="#ff8a2a" /><rect x={-40} y={-350} width={80} height={20} fill={INK} /><rect x={-26} y={-400} width={52} height={54} fill={INK} /></g>
  </g>
);
export const IceVault: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#0f2a44" />
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${i * 150} 0 L ${i * 150 + 60} 0 L ${i * 150 + 30} ${120 + (i % 3) * 60} Z`} fill="#bfe8ff" opacity={0.6} />)}
    <rect y={900} width={1920} height={180} fill="#cfe8f7" />
    <g transform="translate(1440 520)" stroke={INK} strokeWidth={8}>
      <circle r={300} fill="#9fc6dc" /><circle r={240} fill="#7aa8c2" />
      <g transform={`rotate(${frame * 0.6})`}>{[0, 60, 120].map((a) => <rect key={a} x={-12} y={-200} width={24} height={400} rx={10} fill="#d7ecf7" transform={`rotate(${a})`} />)}</g>
      <circle r={50} fill="#ffd84a" />
    </g>
    <NeonText x={1440} y={150} text="SAVINGS VAULT" size={64} color={NEON.cyan} />
  </g>
);
export const Workshop: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1920} height={1080} fill="#3a1a1a" />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 220} y={0} width={14} height={900} fill="#2a1010" />)}
    <rect y={900} width={1920} height={180} fill="#5a3a22" />
    <rect x={60} y={700} width={560} height={60} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
    {[100, 220, 340, 460].map((x, i) => <g key={x} stroke={INK} strokeWidth={4}><rect x={x} y={640} width={70} height={60} fill={[NEON.red, NEON.lime, NEON.gold, NEON.cyan][i]} /><rect x={x + 30} y={640} width={10} height={60} fill="#fff" /></g>)}
    <Lights x1={0} x2={1920} y={40} sag={30} frame={frame} n={22} />
  </g>
);
export {NeonDefs, NEON};
