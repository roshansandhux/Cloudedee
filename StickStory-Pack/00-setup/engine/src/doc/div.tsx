// doc06 kit ("How Divorce Became a Billion-Dollar Business"): rings, a house that splits, billing clock, balance sheets,
// bank statements, money-trail network, US tile map, gavel, folders, iceberg, balance scale, apartment, calendar, hourglass…
// All drawn in code (svg <g> parts go inside an <Svg>; HTML parts are absolute divs). Reusable for later documentaries.
import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {T, F, ramp, easeOut, clamp01} from './lib';
import {INK, sh} from './ins';
import type {PersonLook} from './Person';

export const DAN = '#5b9bd5', CLA = '#ee8a6e', GOLD = '#f2c14e', PAPER = '#f4efe4';
export const DANIEL: PersonLook = {hair: 'short', hairColor: '#3a2a20', outfit: 'shirt', top: '#4a7fb8', bottom: '#2c3446', skin: '#e8b48e'};
export const CLAIRE: PersonLook = {hair: 'long', hairColor: '#7a3e2a', outfit: 'shirt', top: '#d9725f', bottom: '#3a3448', skin: '#f3c09a'};
export const MIA: PersonLook = {hair: 'long', hairColor: '#5a3020', outfit: 'shirt', top: '#8a6cc8', bottom: '#2f3a5a', skin: '#efc19c'};
export const SAM: PersonLook = {hair: 'curly', hairColor: '#5a3020', outfit: 'shirt', top: '#58a55c', bottom: '#2f3a5a', skin: '#efc19c'};
export const LAWYER_C: PersonLook = {hair: 'bun', hairColor: '#2a2a2a', outfit: 'suit', top: '#2e3548', accent: '#c94a5a', glasses: true, skin: '#c98d66'};
export const LAWYER_D: PersonLook = {hair: 'short', hairColor: '#8a8a8a', outfit: 'suit', top: '#3a3a44', accent: '#d8b25a', skin: '#f3c09a', mustache: true};
export const MEDIATOR: PersonLook = {hair: 'side', hairColor: '#cfcfd4', outfit: 'vest', top: '#5f8a7a', bottom: '#3a3a48', glasses: true, skin: '#d9a07a', old: true};
export const EXPERT: PersonLook = {hair: 'short', hairColor: '#2a2320', outfit: 'shirt', top: '#6a6a8a', bottom: '#2c2c3a', glasses: true, skin: '#a8714e'};

/** gold wedding ring (front view, slightly tilted). crack 0..1 splits it into two halves that drift apart */
export const Ring: React.FC<{x: number; y: number; s?: number; crack?: number; o?: number; rot?: number; c?: string; glow?: number}> = ({x, y, s = 1, crack = 0, o = 1, rot = 0, c = GOLD, glow = 0}) => {
  const half = (side: 1 | -1) => (
    <g transform={`translate(${side * crack * 70},${crack * 26 * side}) rotate(${side * crack * 14})`}>
      <clipPath id={`rc${side}${Math.round(x)}${Math.round(y)}`}><rect x={side === -1 ? -200 : 0} y={-200} width={200} height={400} /></clipPath>
      <g clipPath={`url(#rc${side}${Math.round(x)}${Math.round(y)})`}>
        <ellipse cx={0} cy={0} rx={100} ry={86} fill="none" stroke={INK} strokeWidth={40} />
        <ellipse cx={0} cy={0} rx={100} ry={86} fill="none" stroke={c} strokeWidth={28} />
        <ellipse cx={0} cy={0} rx={100} ry={86} fill="none" stroke={sh(c, 0.72)} strokeWidth={10} strokeDasharray="120 500" strokeDashoffset={-260} />
        <path d="M -70 -56 A 100 86 0 0 1 40 -80" fill="none" stroke="#fff6d8" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      {glow > 0 && <ellipse cx={0} cy={0} rx={190} ry={170} fill={c} opacity={0.18 * glow} />}
      {half(-1)}{half(1)}
      {crack > 0.02 && crack < 0.5 && <path d="M 0 -110 l -10 30 l 14 22 l -12 26" stroke="#fff" strokeWidth={4} fill="none" opacity={1 - crack * 2} />}
    </g>
  );
};

/** family house that can split down the middle (split 0..1 moves halves apart). Feet at (x,y), 300 wide at s=1 */
export const SplitHouse: React.FC<{x: number; y: number; s?: number; split?: number; lit?: number; c?: string; roof?: string; o?: number; tint?: [string, string]}> = ({x, y, s = 1, split = 0, lit = 0, c = '#e8d6b8', roof = '#b8574a', o = 1, tint}) => {
  const win = lit > 0 ? `rgba(255,214,120,${0.35 + 0.65 * lit})` : '#5f7894';
  const id = `sh${Math.round(x)}${Math.round(y)}`;
  const body = (
    <g>
      <ellipse cx={0} cy={4} rx={170} ry={14} fill="rgba(0,0,0,0.25)" />
      <rect x={-140} y={-190} width={280} height={190} fill={c} stroke={INK} strokeWidth={6} />
      <path d="M -168 -184 L 0 -310 L 168 -184 Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={70} y={-292} width={30} height={62} fill={sh(roof, 0.85)} stroke={INK} strokeWidth={5} />
      <rect x={-110} y={-150} width={62} height={54} rx={4} fill={win} stroke={INK} strokeWidth={5} />
      <rect x={48} y={-150} width={62} height={54} rx={4} fill={win} stroke={INK} strokeWidth={5} />
      <rect x={-28} y={-100} width={56} height={100} rx={4} fill={sh(roof, 0.7)} stroke={INK} strokeWidth={5} />
      <circle cx={14} cy={-50} r={4} fill="#f2d48a" />
      <rect x={-140} y={-12} width={280} height={12} fill="rgba(0,0,0,0.12)" />
    </g>
  );
  const half = (side: 1 | -1) => (
    <g transform={`translate(${side * split * 120},${split * 10}) rotate(${side * split * 4})`}>
      <clipPath id={id + side}><path d={side === -1 ? 'M -300 -400 L 6 -400 L -8 -240 L 8 -120 L -6 0 L -6 30 L -300 30 Z' : 'M 6 -400 L 300 -400 L 300 30 L -6 30 L -6 0 L 8 -120 L -8 -240 Z'} /></clipPath>
      <g clipPath={`url(#${id + side})`}>{body}
        {tint && <rect x={-200} y={-320} width={400} height={350} fill={side === -1 ? tint[0] : tint[1]} opacity={0.22 * split} />}
      </g>
    </g>
  );
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>{split <= 0.001 ? body : <>{half(-1)}{half(1)}</>}</g>;
};

/** small apartment block (Daniel's new place). Feet at (x,y) */
export const Apartment: React.FC<{x: number; y: number; s?: number; lit?: number; c?: string; o?: number; one?: number}> = ({x, y, s = 1, lit = 0.6, c = '#7d8aa6', o = 1, one = -1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={170} ry={12} fill="rgba(0,0,0,0.25)" />
    <rect x={-150} y={-420} width={300} height={420} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-160} y={-432} width={320} height={20} fill={sh(c, 0.7)} stroke={INK} strokeWidth={5} />
    {Array.from({length: 12}).map((_, i) => { const cx = -110 + (i % 3) * 90, cy = -380 + Math.floor(i / 3) * 90; const on = i === one ? 1 : random('ap' + i) < lit ? 0.8 : 0;
      return <rect key={i} x={cx} y={cy} width={50} height={50} rx={3} fill={on ? `rgba(255,214,120,${on})` : '#4a5670'} stroke={INK} strokeWidth={4} />; })}
    <rect x={-30} y={-70} width={60} height={70} fill="#3a3a48" stroke={INK} strokeWidth={5} />
  </g>
);

/** lawyer billing clock: hand sweeps, the 10 six-minute segments fill, centre shows the bill. t = billed minutes */
export const BillClock: React.FC<{x: number; y: number; r?: number; minutes: number; rate?: number; o?: number; color?: string; label?: string}> = ({x, y, r = 200, minutes, rate = 270, o = 1, color = T.gold, label = 'BILLED'}) => {
  const segs = 10; const inHour = minutes % 60; const filled = Math.floor(inHour / 6); const bill = (Math.ceil(minutes / 6) * rate) / 10;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={r + 26} fill="rgba(8,12,22,0.85)" stroke={INK} strokeWidth={8} />
      {Array.from({length: segs}).map((_, i) => { const a0 = (i / segs) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / segs) * Math.PI * 2 - Math.PI / 2 - 0.04; const on = i < filled || (i === filled && minutes > 0);
        const p = (rr: number, a: number) => `${Math.cos(a) * rr} ${Math.sin(a) * rr}`;
        return <path key={i} d={`M ${p(r * 0.72, a0)} L ${p(r, a0)} A ${r} ${r} 0 0 1 ${p(r, a1)} L ${p(r * 0.72, a1)} A ${r * 0.72} ${r * 0.72} 0 0 0 ${p(r * 0.72, a0)} Z`}
          fill={on ? color : '#1c2638'} opacity={on ? (i === filled ? 0.55 : 0.95) : 1} />; })}
      {Array.from({length: 60}).map((_, i) => <line key={i} x1={0} y1={-r - 4} x2={0} y2={-r - (i % 6 === 0 ? 20 : 10)} stroke={T.text} strokeWidth={i % 6 === 0 ? 4 : 2} opacity={0.6} transform={`rotate(${i * 6})`} />)}
      <line x1={0} y1={0} x2={0} y2={-r * 0.9} stroke={T.text} strokeWidth={6} strokeLinecap="round" transform={`rotate(${inHour * 6})`} />
      <circle r={10} fill={color} />
      <text y={r * 0.32} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={r * 0.26} fill={T.text}>${Math.round(bill).toLocaleString('en-US')}</text>
      <text y={r * 0.5} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={r * 0.09} letterSpacing={4} fill={T.muted}>{label}</text>
    </g>
  );
};

export type SheetRow = {label: string; value: string; at: number; neg?: boolean; c?: string; note?: string};
/** balance sheet card (HTML). rows appear at their frame; optional total */
export const Sheet: React.FC<{x: number; y: number; w?: number; title: string; color?: string; rows: SheetRow[]; total?: {label: string; value: string; at: number}; o?: number; sub?: string}> = ({x, y, w = 560, title, color = T.gold, rows, total, o = 1, sub}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, borderRadius: 18, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', background: 'linear-gradient(170deg,#121d31,#0a111f)', border: `2px solid ${color}66`}}>
      <div style={{padding: '18px 26px', background: `${color}26`, borderBottom: `2px solid ${color}55`}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text}}>{title}</div>
        {sub && <div style={{fontFamily: F.head, fontWeight: 700, fontSize: 17, letterSpacing: 3, color, textTransform: 'uppercase'}}>{sub}</div>}
      </div>
      <div style={{padding: '12px 26px 18px'}}>
        {rows.map((r, i) => { const t = ramp(f, r.at, r.at + 12, easeOut); if (t <= 0) return null;
          return <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', opacity: t, transform: `translateX(${(1 - t) * -24}px)`}}>
            <span style={{fontFamily: F.head, fontWeight: 700, fontSize: 25, color: r.c ?? T.text}}>{r.label}{r.note && <span style={{fontSize: 16, color: T.muted, marginLeft: 8}}>{r.note}</span>}</span>
            <span style={{fontFamily: F.mono, fontWeight: 700, fontSize: 27, color: r.neg ? T.red : r.c ?? T.text}}>{r.value}</span></div>; })}
        {total && f >= total.at && <div style={{display: 'flex', justifyContent: 'space-between', paddingTop: 14, marginTop: 6, borderTop: `3px double ${color}`, opacity: ramp(f, total.at, total.at + 12)}}>
          <span style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color}}>{total.label}</span><span style={{fontFamily: F.mono, fontWeight: 700, fontSize: 34, color}}>{total.value}</span></div>}
      </div>
    </div>
  );
};

export type StmtRow = {date: string; desc: string; amt: string; at: number; flag?: boolean};
/** bank statement sheet (HTML, paper); flagged rows get a red marker sweep at flagAt */
export const BankStmt: React.FC<{x: number; y: number; w?: number; title?: string; rows: StmtRow[]; flagAt?: number; o?: number; rot?: number}> = ({x, y, w = 700, title = 'FIRST RIVER BANK · STATEMENT', rows, flagAt = 1e9, o = 1, rot = -1}) => {
  const f = useCurrentFrame(); const fl = ramp(f, flagAt, flagAt + 16, easeOut);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg)`, background: 'linear-gradient(180deg,#f6f2e8,#ebe4d4)', borderRadius: 6, boxShadow: '0 26px 70px rgba(0,0,0,0.55)', padding: '26px 34px 30px', boxSizing: 'border-box', fontFamily: F.mono, color: '#2a2a33'}}>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 19, letterSpacing: 3, marginBottom: 12}}>{title}</div>
      <div style={{borderTop: '2px solid #9a948a', marginBottom: 6}} />
      {rows.map((r, i) => { const t = ramp(f, r.at, r.at + 10, easeOut); if (t <= 0) return null;
        return <div key={i} style={{position: 'relative', display: 'flex', gap: 18, fontSize: 21, padding: '7px 4px', opacity: t}}>
          {r.flag && <div style={{position: 'absolute', left: -6, top: 2, bottom: 2, width: `${fl * 102}%`, background: 'rgba(255,93,93,0.28)', borderRadius: 4}} />}
          <span style={{width: 86, color: '#6a6a74'}}>{r.date}</span><span style={{flex: 1}}>{r.desc}</span><span style={{fontWeight: 700}}>{r.amt}</span></div>; })}
    </div>
  );
};

export type NetNode = {id: string; x: number; y: number; label: string; c?: string; at: number; r?: number; icon?: string};
/** network of businesses/accounts: links draw in, packets travel along live links */
export const Net: React.FC<{nodes: NetNode[]; links: [string, string, number][]; o?: number; packet?: string; speed?: number; size?: number}> = ({nodes, links, o = 1, packet = GOLD, speed = 40, size = 24}) => {
  const f = useCurrentFrame(); const N: Record<string, NetNode> = {}; nodes.forEach((n) => (N[n.id] = n));
  return (
    <g opacity={o}>
      {links.map(([a, b, at], i) => { const A = N[a], B = N[b]; if (!A || !B) return null; const p = ramp(f, at, at + 18, easeOut); if (p <= 0) return null;
        const ex = A.x + (B.x - A.x) * p, ey = A.y + (B.y - A.y) * p; const q = ((f - at) % speed) / speed;
        return <g key={i}><line x1={A.x} y1={A.y} x2={ex} y2={ey} stroke="rgba(242,193,78,0.45)" strokeWidth={4} strokeDasharray="10 8" />
          {p >= 1 && <circle cx={A.x + (B.x - A.x) * q} cy={A.y + (B.y - A.y) * q} r={8} fill={packet} />}</g>; })}
      {nodes.map((n) => { const t = ramp(f, n.at, n.at + 14, easeOut); if (t <= 0) return null; const r = (n.r ?? 54) * (0.6 + 0.4 * t) * (1 + Math.sin((f + n.x) / 18) * 0.02);
        return <g key={n.id} opacity={t}>
          <circle cx={n.x} cy={n.y} r={r} fill="#101a2c" stroke={n.c ?? T.cyan} strokeWidth={5} />
          {n.icon && <text x={n.x} y={n.y + r * 0.2} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={r * 0.62} fill={n.c ?? T.cyan}>{n.icon}</text>}
          <text x={n.x} y={n.y + r + size + 6} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={size} fill={T.text}>{n.label}</text></g>; })}
    </g>
  );
};

/** judge's gavel + block; hit 0..1 swings it down */
export const Gavel: React.FC<{x: number; y: number; s?: number; hit?: number; o?: number}> = ({x, y, s = 1, hit = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={10} rx={120} ry={22} fill="#5a3a22" stroke={INK} strokeWidth={6} /><rect x={-120} y={-10} width={240} height={20} fill="#7a5032" stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${-40 + hit * 40} 150 -40)`}>
      <rect x={-20} y={-60} width={220} height={22} rx={8} fill="#8a5a36" stroke={INK} strokeWidth={6} transform="rotate(-8 90 -49)" />
      <rect x={-70} y={-120} width={90} height={130} rx={14} fill="#7a4a2a" stroke={INK} strokeWidth={6} />
      <rect x={-70} y={-82} width={90} height={14} fill="#d8b25a" /><rect x={-70} y={-40} width={90} height={14} fill="#d8b25a" />
    </g>
  </g>
);

/** paper document with title + text bars; optional stamp text */
export const Doc: React.FC<{x: number; y: number; w?: number; h?: number; title?: string; lines?: number; stamp?: string; stampC?: string; stampO?: number; rot?: number; o?: number; sign?: number}> = ({x, y, w = 360, h = 460, title = 'DOCUMENT', lines = 8, stamp, stampC = T.red, stampO = 1, rot = 0, o = 1, sign = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="rgba(0,0,0,0.3)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={PAPER} stroke={INK} strokeWidth={5} />
    <text x={0} y={-h / 2 + 56} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={Math.min(30, (w * 1.5) / Math.max(8, title.length))} fill="#2a2a33">{title}</text>
    {Array.from({length: lines}).map((_, i) => <rect key={i} x={-w / 2 + 36} y={-h / 2 + 90 + i * 34} width={w - 72 - (i % 3) * 40} height={9} rx={4} fill="#c9c0ae" />)}
    {sign > 0 && <path d={`M ${-w / 2 + 40} ${h / 2 - 50} q 20 -30 40 0 t 40 0 t 40 -10 t 40 6`} fill="none" stroke="#2a3a8a" strokeWidth={5} strokeDasharray="300" strokeDashoffset={300 * (1 - sign)} />}
    {stamp && stampO > 0 && <g transform={`translate(${w * 0.12},${h * 0.18}) rotate(-12) scale(${1 + (1 - stampO) * 0.6})`} opacity={stampO}>
      <rect x={-stamp.length * 13 - 20} y={-36} width={stamp.length * 26 + 40} height={72} rx={8} fill="none" stroke={stampC} strokeWidth={7} />
      <text x={0} y={16} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={stampC}>{stamp}</text></g>}
  </g>
);

/** manila folder with a tab label */
export const Folder: React.FC<{x: number; y: number; s?: number; label?: string; c?: string; o?: number; rot?: number; fill?: number}> = ({x, y, s = 1, label = '', c = '#e2b862', o = 1, rot = 0, fill = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -150 -100 L -60 -100 L -40 -120 L 150 -120 L 150 100 L -150 100 Z" fill={sh(c, 0.8)} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({length: Math.round(fill * 4)}).map((_, i) => <rect key={i} x={-130 + i * 4} y={-110 + i * 6} width={250} height={180} fill={PAPER} stroke={INK} strokeWidth={3} />)}
    <path d="M -150 -80 L 150 -80 L 150 100 L -150 100 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text x={0} y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#5a4220">{label}</text>
  </g>
);

/** iceberg; p 0..1 reveals the underwater part */
export const Iceberg: React.FC<{x: number; y: number; s?: number; p?: number}> = ({x, y, s = 1, p = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -380 0 L -260 210 L -120 330 L 60 360 L 240 300 L 360 160 L 420 0 Z" fill="#2e6f96" opacity={0.35 + 0.5 * p} stroke="#8fd0f0" strokeWidth={4} />
    <path d="M -150 0 L -90 -120 L -30 -100 L 20 -200 L 90 -90 L 150 -60 L 190 0 Z" fill="#e8f6ff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 20 -200 L 30 -110 L 90 -90 Z" fill="#bfe2f5" />
  </g>
);

/** balance scale; tilt -1..1 (positive = right side down) */
export const Scale: React.FC<{x: number; y: number; s?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode; c?: string; o?: number}> = ({x, y, s = 1, tilt = 0, left, right, c = '#d8b25a', o = 1}) => {
  const a = tilt * 14; const dy = Math.sin((a * Math.PI) / 180) * 260;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-14} y={-300} width={28} height={300} fill={c} stroke={INK} strokeWidth={6} /><path d="M -110 0 L 110 0 L 70 -40 L -70 -40 Z" fill={c} stroke={INK} strokeWidth={6} />
      <g transform={`translate(0,-290) rotate(${a})`}><rect x={-270} y={-10} width={540} height={20} rx={8} fill={c} stroke={INK} strokeWidth={6} /></g>
      <circle cx={0} cy={-300} r={20} fill={c} stroke={INK} strokeWidth={6} />
      {[-1, 1].map((sd) => { const px = sd * 260 * Math.cos((a * Math.PI) / 180), py = -290 + sd * dy;
        return <g key={sd}><line x1={px} y1={py} x2={px - 80} y2={py + 140} stroke={INK} strokeWidth={4} /><line x1={px} y1={py} x2={px + 80} y2={py + 140} stroke={INK} strokeWidth={4} />
          <path d={`M ${px - 110} ${py + 140} L ${px + 110} ${py + 140} Q ${px} ${py + 200} ${px - 110} ${py + 140} Z`} fill={c} stroke={INK} strokeWidth={6} />
          <g transform={`translate(${px},${py + 136})`}>{sd < 0 ? left : right}</g></g>; })}
    </g>
  );
};

// US tile grid map (one square per state)
const TILES: Record<string, [number, number]> = {AK: [0, 0], ME: [11, 0], VT: [10, 1], NH: [11, 1], WA: [1, 2], ID: [2, 2], MT: [3, 2], ND: [4, 2], MN: [5, 2], IL: [6, 2], WI: [7, 2], MI: [8, 2], NY: [9, 2], RI: [10, 2], MA: [11, 2],
  OR: [1, 3], NV: [2, 3], WY: [3, 3], SD: [4, 3], IA: [5, 3], IN: [6, 3], OH: [7, 3], PA: [8, 3], NJ: [9, 3], CT: [10, 3], CA: [1, 4], UT: [2, 4], CO: [3, 4], NE: [4, 4], MO: [5, 4], KY: [6, 4], WV: [7, 4], VA: [8, 4], MD: [9, 4], DE: [10, 4],
  AZ: [2, 5], NM: [3, 5], KS: [4, 5], AR: [5, 5], TN: [6, 5], NC: [7, 5], SC: [8, 5], DC: [9, 5], OK: [4, 6], LA: [5, 6], MS: [6, 6], AL: [7, 6], GA: [8, 6], HI: [0, 7], TX: [4, 7], FL: [9, 7]};
export const STATES = Object.keys(TILES);
export const COMMUNITY = ['AZ', 'CA', 'ID', 'LA', 'NV', 'NM', 'TX', 'WA', 'WI'];
export const TileUS: React.FC<{x: number; y: number; cell?: number; color: (st: string, i: number) => string; at?: number; labels?: boolean; o?: number; pop?: (st: string) => number}> = ({x, y, cell = 86, color, at = 0, labels = true, o = 1, pop}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {STATES.map((st, i) => { const [cx, cy] = TILES[st]; const t = ramp(f, at + (cx + cy) * 2, at + (cx + cy) * 2 + 14, easeOut); const k = pop ? pop(st) : 0;
        return <g key={st} transform={`translate(${cx * cell + cell / 2},${cy * cell + cell / 2}) scale(${t * (1 + 0.12 * k)})`}>
          <rect x={-cell / 2 + 4} y={-cell / 2 + 4} width={cell - 8} height={cell - 8} rx={10} fill={color(st, i)} stroke={INK} strokeWidth={3} />
          {labels && <text y={cell * 0.12} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={cell * 0.28} fill="rgba(10,14,24,0.8)">{st}</text>}</g>; })}
    </g>
  );
};

/** small toy dinosaur (Sam) */
export const Dino: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; bob?: number}> = ({x, y, s = 1, c = '#58a55c', o = 1, bob = 0}) => {
  const f = useCurrentFrame(); const b = Math.sin(f / 6) * bob;
  return (
    <g transform={`translate(${x},${y + b}) scale(${s})`} opacity={o}>
      <path d="M -90 0 Q -120 -30 -150 -20 Q -110 -50 -60 -60 Q -40 -130 20 -130 Q 70 -130 80 -90 Q 84 -70 60 -66 Q 40 -60 40 -40 Q 60 -20 50 0 L 20 0 L 20 -20 L -30 -20 L -30 0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[-20, 0, 20, 40].map((dx, i) => <path key={i} d={`M ${dx - 50} ${-64 - (i % 2) * 6} l 10 -22 l 10 22`} fill={sh(c, 0.75)} stroke={INK} strokeWidth={4} />)}
      <circle cx={50} cy={-104} r={7} fill={INK} /><path d="M 60 -82 q 10 4 18 0" stroke={INK} strokeWidth={4} fill="none" />
    </g>
  );
};
/** paw print (Mia wants to be a vet) */
export const Paw: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#c9a7ff', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} fill={c} stroke={INK} strokeWidth={5}>
    <ellipse cx={0} cy={20} rx={44} ry={36} />{[[-44, -26], [-16, -50], [16, -50], [44, -26]].map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx={16} ry={20} />)}
  </g>
);

/** kitchen table side view */
export const Table: React.FC<{x: number; y: number; w?: number; c?: string}> = ({x, y, w = 600, c = '#6a4a32'}) => (
  <g><rect x={x - w / 2} y={y} width={w} height={26} rx={6} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2 + 30} y={y + 26} width={22} height={170} fill={sh(c, 0.8)} stroke={INK} strokeWidth={5} /><rect x={x + w / 2 - 52} y={y + 26} width={22} height={170} fill={sh(c, 0.8)} stroke={INK} strokeWidth={5} /></g>
);
/** hanging lamp with a soft cone */
export const Lamp: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o}><line x1={x} y1={0} x2={x} y2={y - 40} stroke={INK} strokeWidth={4} />
    <path d={`M ${x - 200} ${y + 560} L ${x - 60} ${y} L ${x + 60} ${y} L ${x + 200} ${y + 560} Z`} fill="rgba(255,214,140,0.10)" />
    <path d={`M ${x - 70} ${y} L ${x - 40} ${y - 44} L ${x + 40} ${y - 44} L ${x + 70} ${y} Z`} fill="#3a3a48" stroke={INK} strokeWidth={5} />
    <ellipse cx={x} cy={y + 2} rx={30} ry={8} fill="#ffe2a0" /></g>
);
/** couch (front-ish view) */
export const Couch: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#8a6a9a', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-170} y={-150} width={340} height={90} rx={24} fill={sh(c, 0.85)} stroke={INK} strokeWidth={6} />
    <rect x={-190} y={-80} width={380} height={70} rx={20} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-210} y={-120} width={50} height={110} rx={20} fill={sh(c, 0.9)} stroke={INK} strokeWidth={6} /><rect x={160} y={-120} width={50} height={110} rx={20} fill={sh(c, 0.9)} stroke={INK} strokeWidth={6} />
    <rect x={-170} y={-10} width={16} height={14} fill={INK} /><rect x={154} y={-10} width={16} height={14} fill={INK} />
  </g>
);
/** cardboard moving box */
export const Box: React.FC<{x: number; y: number; s?: number; label?: string; o?: number; rot?: number}> = ({x, y, s = 1, label = '', o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-110} width={160} height={110} fill="#c99a5e" stroke={INK} strokeWidth={6} /><rect x={-80} y={-110} width={160} height={24} fill="#b4874e" stroke={INK} strokeWidth={5} />
    <rect x={-14} y={-110} width={28} height={50} fill="#e8d6a8" opacity={0.8} /><text y={-30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill="#5a4220">{label}</text>
  </g>
);
/** two-week calendar strip; day(i) returns a colour */
export const Calendar: React.FC<{x: number; y: number; cell?: number; day: (i: number) => string; at?: number; label?: (i: number) => string}> = ({x, y, cell = 96, day, at = 0, label}) => {
  const f = useCurrentFrame(); const D = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <g transform={`translate(${x},${y})`}>
      {D.map((d, i) => <text key={i} x={i * cell + cell / 2} y={-14} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>{d}</text>)}
      {Array.from({length: 14}).map((_, i) => { const t = ramp(f, at + i * 3, at + i * 3 + 10, easeOut);
        return <g key={i} transform={`translate(${(i % 7) * cell + cell / 2},${Math.floor(i / 7) * cell + cell / 2}) scale(${t})`}>
          <rect x={-cell / 2 + 4} y={-cell / 2 + 4} width={cell - 8} height={cell - 8} rx={12} fill={day(i)} stroke={INK} strokeWidth={3} />
          {label && <text y={10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="rgba(10,14,24,0.85)">{label(i)}</text>}</g>; })}
    </g>
  );
};
/** hourglass; p = sand fallen 0..1 */
export const Hourglass: React.FC<{x: number; y: number; s?: number; p?: number; c?: string; o?: number}> = ({x, y, s = 1, p = 0.5, c = GOLD, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-200} width={220} height={20} rx={6} fill="#6a4a32" stroke={INK} strokeWidth={6} /><rect x={-110} y={180} width={220} height={20} rx={6} fill="#6a4a32" stroke={INK} strokeWidth={6} />
    <path d="M -80 -180 L 80 -180 L 10 0 L 80 180 L -80 180 L -10 0 Z" fill="rgba(200,230,255,0.15)" stroke="#cfe6ff" strokeWidth={5} />
    <path d={`M ${-80 + 70 * p} ${-180 + 180 * p} L ${80 - 70 * p} ${-180 + 180 * p} L 10 -6 L -10 -6 Z`} fill={c} />
    <path d={`M -80 180 L 80 180 L ${80 - 60 * p} ${180 - 110 * p} L ${-80 + 60 * p} ${180 - 110 * p} Z`} fill={c} />
    {p > 0 && p < 1 && <rect x={-3} y={-4} width={6} height={180 - 110 * p} fill={c} />}
  </g>
);
/** laptop with a screen node */
export const Laptop: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; o?: number}> = ({x, y, s = 1, children, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-220} y={-300} width={440} height={280} rx={16} fill="#2a3040" stroke={INK} strokeWidth={7} /><rect x={-200} y={-282} width={400} height={244} rx={6} fill="#eaf2fb" />
    <g transform="translate(0,-160)">{children}</g>
    <path d="M -270 -20 L 270 -20 L 300 10 L -300 10 Z" fill="#3a4258" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);
/** dollar bill (svg) that can tear in two */
export const Bill: React.FC<{x: number; y: number; s?: number; r?: number; tear?: number; o?: number}> = ({x, y, s = 1, r = 0, tear = 0, o = 1}) => {
  const body = <><rect x={-150} y={-66} width={300} height={132} rx={10} fill="#8fc48a" stroke={INK} strokeWidth={6} /><rect x={-130} y={-48} width={260} height={96} rx={8} fill="none" stroke="#3e6e3c" strokeWidth={4} />
    <circle cx={0} cy={0} r={36} fill="#b6dcae" stroke="#3e6e3c" strokeWidth={4} /><text x={0} y={16} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={46} fill="#2e5a2c">$</text>
    <text x={-110} y={-20} fontFamily={F.head} fontWeight={900} fontSize={26} fill="#2e5a2c">100</text><text x={60} y={44} fontFamily={F.head} fontWeight={900} fontSize={26} fill="#2e5a2c">100</text></>;
  if (tear <= 0) return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>{body}</g>;
  const id = `bt${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <clipPath id={id + 'l'}><path d="M -200 -100 L 10 -100 L -12 -40 L 14 0 L -10 40 L 8 100 L -200 100 Z" /></clipPath>
      <clipPath id={id + 'r'}><path d="M 10 -100 L 200 -100 L 200 100 L 8 100 L -10 40 L 14 0 L -12 -40 Z" /></clipPath>
      <g clipPath={`url(#${id}l)`} transform={`translate(${-tear * 60},${tear * 10}) rotate(${-tear * 10})`}>{body}</g>
      <g clipPath={`url(#${id}r)`} transform={`translate(${tear * 60},${-tear * 6}) rotate(${tear * 8})`}>{body}</g>
    </g>
  );
};
/** a "two lives" braid along a timeline: blue and coral strands that wind together (tight 0..1) */
export const Braid: React.FC<{x0: number; x1: number; y: number; p: number; tight?: number; amp?: number; apart?: number}> = ({x0, x1, y, p, tight = 1, amp = 40, apart = 0}) => {
  const f = useCurrentFrame(); const n = 120; const end = x0 + (x1 - x0) * p;
  const pts = (ph: number) => Array.from({length: n + 1}).map((_, i) => { const x = x0 + ((end - x0) * i) / n; const k = (x - x0) / (x1 - x0);
    const a = amp * (1 - 0.6 * tight * k) + apart * 160 * k * k; return `${x},${y + Math.sin(k * 26 + ph + f / 30) * a * (1 - apart) + (ph === 0 ? -1 : 1) * apart * 160 * k * k}`; }).join(' ');
  return <g><polyline points={pts(0)} fill="none" stroke={DAN} strokeWidth={12} strokeLinecap="round" /><polyline points={pts(Math.PI)} fill="none" stroke={CLA} strokeWidth={12} strokeLinecap="round" opacity={0.95} /></g>;
};
/** generic business building with a sign (for the ripple / follow-the-money scenes) */
export const Shop: React.FC<{x: number; y: number; s?: number; sign: string; c?: string; o?: number; lit?: number}> = ({x, y, s = 1, sign, c = '#4a5a7a', o = 1, lit = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-170} width={220} height={170} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-124} y={-204} width={248} height={40} rx={6} fill={sh(c, 0.6)} stroke={INK} strokeWidth={5} />
    <text y={-176} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={Math.min(24, 380 / sign.length)} fill="#fff">{sign}</text>
    <rect x={-84} y={-140} width={70} height={60} fill={`rgba(255,214,120,${0.3 + 0.6 * lit})`} stroke={INK} strokeWidth={4} /><rect x={14} y={-140} width={70} height={60} fill={`rgba(255,214,120,${0.3 + 0.6 * lit})`} stroke={INK} strokeWidth={4} />
    <rect x={-24} y={-66} width={48} height={66} fill={sh(c, 0.55)} stroke={INK} strokeWidth={4} />
  </g>
);
/** pill/tag label inside svg */
export const Pill: React.FC<{x: number; y: number; text: string; c?: string; o?: number; size?: number; fg?: string}> = ({x, y, text, c = T.gold, o = 1, size = 26, fg = '#10141e'}) => {
  const w = text.length * size * 0.62 + 40;
  return <g transform={`translate(${x},${y})`} opacity={o}><rect x={-w / 2} y={-size} width={w} height={size * 2} rx={size} fill={c} stroke={INK} strokeWidth={4} />
    <text y={size * 0.36} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>;
};
export {clamp01};
