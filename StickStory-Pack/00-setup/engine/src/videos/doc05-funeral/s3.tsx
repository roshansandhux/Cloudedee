// doc05 chapter 7 (Land That Can Only Be Sold Once) + chapter 8 (Burial or Cremation).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Svg, Skyline, Coin, pop} from '../../doc/ins';
import {Depth, ZoomInto, ZoomFrom, LightPool, Hush} from '../../doc/cine';
import {P5, Casket, Headstone, PlotMap, Urn, Lily, Candle, Room, Beams, MARIA, MARIA_BLACK, INK, sh} from '../../doc/fun';
import {NightSky} from './s0';
import {SP, A, B, P, Big, Lower, Src, io, Card, NameTag} from './common';

// ---------------------------------------------------------------- local set pieces
const Hill: React.FC<{y: number; c: string; amp?: number; seed?: string}> = ({y, c, amp = 40, seed = 'h'}) => {
  const pts = Array.from({length: 9}).map((_, i) => `${i * 240},${y - amp * (0.4 + random(seed + i))}`).join(' L ');
  return <path d={`M 0 1080 L ${pts} L 1920 1080 Z`} fill={c} />;
};
const Gate: React.FC<{x: number; y: number; open: number; s?: number}> = ({x, y, open, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-420} width={50} height={420} fill="#4a4652" stroke={INK} strokeWidth={7} /><rect x={280} y={-420} width={50} height={420} fill="#4a4652" stroke={INK} strokeWidth={7} />
    <rect x={-344} y={-440} width={78} height={30} fill="#5a5662" stroke={INK} strokeWidth={6} /><rect x={266} y={-440} width={78} height={30} fill="#5a5662" stroke={INK} strokeWidth={6} />
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${side * 280},0) scale(${side * Math.max(0.08, 1 - open * 0.92)},1)`}>
        <path d="M 0 -380 Q -140 -430 -280 -390" fill="none" stroke="#2a2830" strokeWidth={10} />
        {Array.from({length: 8}).map((_, i) => <g key={i}><line x1={-18 - i * 34} y1={-10} x2={-18 - i * 34} y2={-388 + Math.abs(i - 3.5) * -6} stroke="#2a2830" strokeWidth={8} /><path d={`M ${-18 - i * 34} ${-398 + Math.abs(i - 3.5) * -6} l -8 16 l 16 0 z`} fill="#2a2830" /></g>)}
        <line x1={0} y1={-60} x2={-280} y2={-60} stroke="#2a2830" strokeWidth={10} /><line x1={0} y1={-220} x2={-280} y2={-220} stroke="#2a2830" strokeWidth={8} />
      </g>
    ))}
  </g>
);
const Tree: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#2e4232'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-14} y={-160} width={28} height={160} fill="#3a2a22" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-230} rx={110} ry={120} fill={c} stroke={INK} strokeWidth={6} /><ellipse cx={-40} cy={-260} rx={50} ry={40} fill="rgba(255,255,255,0.06)" /></g>
);
const Graves: React.FC<{y: number; n: number; s: number; seed: string; x0?: number; gap?: number; c?: string}> = ({y, n, s, seed, x0 = 80, gap = 200, c = P5.stone}) => (
  <>{Array.from({length: n}).map((_, i) => <Headstone key={i} x={x0 + i * gap + random(seed + i) * 40} y={y + random(seed + 'y' + i) * 14} s={s * (0.8 + random(seed + 's' + i) * 0.35)} c={sh(c, 0.85 + random(seed + 'c' + i) * 0.2)} />)}</>
);

// ---------------------------------------------------------------- GATE: a completely different business
export const GateScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const open = ramp(f, A(L, 'f01', 10), P(L, 'f01', 0.9), easeOut); const once = ramp(f, A(L, 'f02', -4), A(L, 'f02', 10));
  return (
    <AbsoluteFill>
      <ZoomFrom at={0} from={0.4}>
        <Depth ks={[[0, 960, 560, 1.0], [A(L, 'f02', 0), 960, 600, 1.25], [d, 960, 640, 1.5]]} dof={2.5} layers={[
          {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#6f7f96 0%,#c9b9a8 70%,#d8c4a8 100%)'}} />},
          {depth: 0.2, node: <Svg><Hill y={640} c="#5e6e66" amp={60} seed="g1" /><Graves y={640} n={10} s={0.25} seed="gg1" gap={190} c="#a4a6ae" /></Svg>, blur: 2},
          {depth: 0.45, node: <Svg><Hill y={760} c="#4e6a4a" amp={40} seed="g2" /><Tree x={240} y={720} s={1.1} /><Tree x={1700} y={730} s={1.3} c="#34503a" /><Graves y={760} n={8} s={0.42} seed="gg2" x0={330} gap={170} /></Svg>, blur: 1},
          {depth: 1, node: <Svg><rect x={0} y={900} width={1920} height={180} fill="#3e5a3a" /><path d="M 820 1080 L 900 900 L 1020 900 L 1100 1080 Z" fill="#a89a84" /><Gate x={960} y={920} open={open} s={1.05} />
            <rect x={0} y={880} width={620} height={30} fill="#5a5662" stroke={INK} strokeWidth={5} /><rect x={1300} y={880} width={620} height={30} fill="#5a5662" stroke={INK} strokeWidth={5} /></Svg>},
        ]} />
      </ZoomFrom>
      <LightPool x={960} y={300} r={700} color="255,230,190" o={0.25} />
      <Lower at={A(L, 'f01', 8)} out={A(L, 'f02', -6)} kicker="the cemetery" text="A completely different business" color="#c8d8a8" x={110} y={150} />
      <div style={{position: 'absolute', inset: 0, opacity: once, background: 'rgba(6,8,12,0.55)'}} />
      <Statement text="Land that can only be used once." at={A(L, 'f02', 6)} y={300} size={80} hi={['once.']} hiColor={T.gold} />
      <Appear at={P(L, 'f02', 0.7)}><div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, letterSpacing: 8, textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>FOREVER.</div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GRID: the cemetery's own bill (cross-section)
export const GridScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const dig = ramp(f, A(L, 'f04', 0), P(L, 'f04', 0.6), easeOut); const fill = ramp(f, P(L, 'f04', 0.65), P(L, 'f04', 0.95));
  const vault = pop(f, A(L, 'f05', 0), 16); const stone = pop(f, P(L, 'f05', 0.35), 18);
  const rows: [string, string, string, number, string][] = [
    ['Burial plot', '$1,000 – $5,000+', 'much more in New York or L.A.', A(L, 'f03', 6), '#7fbf7a'],
    ['Opening & closing', 'often $1,000+', 'digging · filling · equipment', A(L, 'f04', 4), '#e0b070'],
    ['Outer container', 'vault or liner', 'often required by the cemetery', A(L, 'f05', 2), '#9aa8ff'],
    ['Headstone', 'hundreds → thousands', '+ installation', P(L, 'f05', 0.35), '#e9899a'],
  ];
  const all = ramp(f, A(L, 'f06', -4), A(L, 'f06', 10));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 700, 540, 1.0], [A(L, 'f04', 0), 640, 640, 1.08], [d, 620, 600, 1.0]]} layers={[
        {depth: 0.2, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#8094ac 0%,#c8c0b0 36%,#5a4630 36.2%,#3a2a1e 100%)'}} />},
        {depth: 1, node: <Svg>
          <rect x={0} y={370} width={1920} height={24} fill="#4f7a48" />
          {[0, 1, 2].map((k) => <rect key={k} x={0} y={460 + k * 160} width={1100} height={3} fill="rgba(0,0,0,0.18)" />)}
          {/* the plot outline */}
          <rect x={240} y={386} width={620} height={8} fill={T.gold} opacity={0.4 + 0.6 * pop(f, A(L, 'f03', 0), 14)} />
          {/* the hole */}
          <rect x={260} y={394} width={580} height={520 * dig} fill="#1e140e" />
          <rect x={260} y={394} width={580} height={520 * fill * 0.5} fill="#4a3624" opacity={fill} />
          {/* vault + casket */}
          <g opacity={vault} transform={`translate(0,${(1 - vault) * -200})`}><rect x={290} y={700} width={520} height={200} rx={8} fill="#8a8a92" stroke={INK} strokeWidth={7} /><Casket x={550} y={880} s={0.62} c={P5.blue} trim={P5.brass} o={0.4} /></g>
          {/* excavator arm */}
          <g opacity={dig * (1 - fill)} transform={`translate(${960 + Math.sin(f / 8) * 10},300)`}><rect x={0} y={0} width={200} height={90} rx={12} fill="#e0b040" stroke={INK} strokeWidth={6} /><path d={`M 20 30 L -150 ${-40 + Math.sin(f / 8) * 20} L -260 ${120 + Math.sin(f / 8) * 30}`} fill="none" stroke="#c09030" strokeWidth={26} strokeLinecap="round" /><path d={`M -290 ${110 + Math.sin(f / 8) * 30} l 60 0 l -10 50 l -40 0 z`} fill="#6a6a6a" stroke={INK} strokeWidth={5} /></g>
          <g opacity={stone}><Headstone x={550} y={380} s={0.75 * (0.6 + stone * 0.4)} text="WALTER" sub="1947 – 2025" /></g>
        </Svg>},
      ]} />
      <div style={{position: 'absolute', left: 1180, top: 120, width: 660}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: '#c8d8a8', opacity: ramp(f, A(L, 'f03', 0), A(L, 'f03', 12))}}>THE CEMETERY'S BILL</div>
        {rows.map(([t, v, s, at, c], i) => { const k = pop(f, at, 14); if (f < at) return null; return (
          <div key={t} style={{marginTop: 18, padding: '16px 24px', borderRadius: 14, background: 'rgba(10,12,18,0.86)', borderLeft: `8px solid ${c}`, opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}><span>{t}</span><span style={{color: c, marginLeft: 18, textAlign: 'right'}}>{v}</span></div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 22, color: T.muted, marginTop: 4}}>{s}</div></div>); })}
        <div style={{marginTop: 24, opacity: all, fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.gold, transform: `scale(${0.9 + all * 0.1})`, transformOrigin: 'left'}}>+ THOUSANDS on top of the funeral home</div>
      </div>
      <Src at={A(L, 'f03', 10)} text="FTC “Shopping for Funeral Services”; typical US ranges, vary by city" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- DECADES: the map fills, the grass still grows
export const Decades: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fillT = ramp(f, A(L, 'f08', 0), B(L, 'f08', 0), (t) => t * t * 0.4 + t * 0.6);
  const year = Math.round(1900 + fillT * 125);
  const care = ramp(f, A(L, 'f09', -4), A(L, 'f09', 10)); const fund = ramp(f, A(L, 'f10', -6), A(L, 'f10', 10));
  const tasks = ['mow the grass', 'fix the roads', 'repair the gates', 'trim the trees'];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,70,50" seed="dec" />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-fund * 380}px) scale(${1 - fund * 0.2})`, transformOrigin: '600px 560px'}}>
        <Svg><PlotMap x={250} y={200} cols={22} rows={11} cell={60} fill={f < A(L, 'f08', 0) ? 0.06 : 0.06 + fillT * 0.94} seed="dec" />
          {care > 0 && <g opacity={care}>{[0, 1, 2].map((i) => { const q = ((f / 120) + i / 3) % 1; return <g key={i} transform={`translate(${250 + q * 1320},${250 + i * 240})`}><rect x={-26} y={-16} width={52} height={32} rx={6} fill="#d04a3a" stroke={INK} strokeWidth={4} /><circle cx={-16} cy={18} r={8} fill={INK} /><circle cx={16} cy={18} r={8} fill={INK} /><line x1={-26} y1={-10} x2={-60} y2={-40} stroke={INK} strokeWidth={5} /></g>; })}</g>}
        </Svg>
        <div style={{position: 'absolute', left: 250, top: 900, fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.text, opacity: ramp(f, A(L, 'f08', -4), A(L, 'f08', 6)) * (1 - fund)}}>{year}<span style={{fontSize: 34, color: T.muted, marginLeft: 24}}>{Math.round(Math.min(1, 0.06 + fillT * 0.94) * 100)}% sold</span></div>
      </div>
      <Statement text="Its product runs out." at={A(L, 'f07', 4)} out={A(L, 'f08', -2)} y={420} size={96} hi={['runs', 'out.']} hiColor="#e9899a" />
      {fillT >= 0.999 && care < 1 && <Stamp x={1180} y={520} at={B(L, 'f08', -10)} out={A(L, 'f09', 20)} text="SOLD OUT" color={T.red} rot={-10} size={80} />}
      <div style={{position: 'absolute', left: 1440, top: 190, opacity: care * (1 - fund)}}>
        {tasks.map((t, i) => <div key={t} style={{marginBottom: 16, padding: '12px 22px', borderRadius: 12, background: 'rgba(8,14,10,0.86)', border: `2px solid #7fbf7a`, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text, opacity: ramp(f, P(L, 'f09', 0.1 + i * 0.15), P(L, 'f09', 0.16 + i * 0.15))}}>{t}</div>)}
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.gold, marginTop: 10, opacity: ramp(f, P(L, 'f09', 0.75), P(L, 'f09', 0.85))}}>…for generations</div>
      </div>
      {/* perpetual care fund */}
      <div style={{position: 'absolute', left: 1080, top: 140, width: 760, opacity: fund}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: '#c8d8a8'}}>REQUIRED IN MANY STATES</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>Perpetual care fund</div>
        <svg width="760" height="620" style={{marginTop: 10}}>
          {[0, 1, 2, 3, 4].map((i) => { const at = P(L, 'f10', 0.15 + i * 0.06); const t = ramp(f, at, at + 14); return <g key={i} opacity={t}><path d={`M ${60 + i * 30} 40 C 200 ${60 + i * 10} 220 220 320 230`} fill="none" stroke={T.gold} strokeWidth={3} strokeDasharray="6 8" />{i === 0 && <text x={40} y={26} fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.muted}>a share of every sale →</text>}</g>; })}
          <rect x={240} y={220} width={200} height={240} rx={24} fill="rgba(160,220,255,0.12)" stroke="#cfe6ff" strokeWidth={5} />
          <rect x={250} y={460 - 200 * ramp(f, P(L, 'f10', 0.2), P(L, 'f10', 0.6))} width={180} height={200 * ramp(f, P(L, 'f10', 0.2), P(L, 'f10', 0.6))} rx={16} fill={T.gold} opacity={0.75} />
          <text x={340} y={500} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.text}>invested</text>
          {ramp(f, P(L, 'f10', 0.6), P(L, 'f10', 0.7)) > 0 && Array.from({length: 4}).map((_, i) => { const q = ((f - P(L, 'f10', 0.6)) / 40 + i / 4) % 1; return <circle key={i} cx={440 + q * 230} cy={340 - Math.sin(q * Math.PI) * 60} r={9} fill={T.gold} />; })}
          <g opacity={ramp(f, P(L, 'f10', 0.62), P(L, 'f10', 0.72))}><rect x={600} y={280} width={150} height={120} rx={14} fill="#1c3020" stroke="#7fbf7a" strokeWidth={4} /><text x={675} y={330} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill={T.text}>earnings</text><text x={675} y={362} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={20} fill="#9fd89a">→ upkeep</text></g>
        </svg>
      </div>
      <Src at={A(L, 'f10', 10)} text="State cemetery laws: perpetual / endowment care trust requirements" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PRENEED: money now, digging later + margins
export const Preneed: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const m = ramp(f, A(L, 'f12', -6), A(L, 'f12', 8));
  const tl = ramp(f, P(L, 'f11', 0.3), P(L, 'f11', 0.95), easeOut);
  const bar = (v: number, at: number) => ramp(f, at, at + 40, easeOut) * v;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - m}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#9fc0dc 0%,#e8e0cc 70%,#86a870 70.2%,#5f8450 100%)'}} />
        <Svg>
          <line x1={200} y1={900} x2={1720} y2={900} stroke={INK} strokeWidth={6} />
          <line x1={200} y1={900} x2={200 + 1520 * tl} y2={900} stroke={T.gold} strokeWidth={10} />
          {[['today', 0], ['10 yrs', 0.33], ['20 yrs', 0.66], ['30 yrs', 1]].map(([t, p]) => <g key={t as string}><circle cx={200 + 1520 * (p as number)} cy={900} r={14} fill={tl >= (p as number) ? T.gold : '#ddd'} stroke={INK} strokeWidth={4} /><text x={200 + 1520 * (p as number)} y={960} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={INK}>{t}</text></g>)}
          {/* money flows in immediately */}
          {Array.from({length: 6}).map((_, i) => { const at = P(L, 'f11', 0.25) + i * 6; const t = ramp(f, at, at + 24, easeOut); return <Coin key={i} x={360 + t * 260} y={640 - Math.sin(t * Math.PI) * 120} r={28} o={t > 0 && t < 1 ? 1 : 0} />; })}
          <rect x={560} y={560} width={220} height={150} rx={14} fill="#2c4030" stroke={INK} strokeWidth={6} /><text x={670} y={620} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={T.text}>CEMETERY</text><text x={670} y={660} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.gold}>paid today</text>
          <g opacity={ramp(f, P(L, 'f11', 0.85), P(L, 'f11', 0.95))}><rect x={1600} y={700} width={240} height={80} rx={10} fill="#3a2a1e" stroke={INK} strokeWidth={5} /><text x={1720} y={752} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.text}>dig: decades later</text></g>
        </Svg>
        <Person x={330} y={880} s={0.44} look={{hair: 'short', hairColor: '#4a3a2a', outfit: 'shirt', top: '#5a8a6a', bottom: '#35405a', skin: '#e9b896'}} pose="give" mouth="smile" seed={21} />
        <Lower at={A(L, 'f11', 4)} kicker="pre-need" text="Buy your place while you're healthy" color={T.gold} x={110} y={150} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: m}}>
        <DarkBg tint="60,40,30" seed="mrg" />
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: T.muted}}>LARGEST US OPERATOR · Q4 2025 · GROSS MARGIN</div>
        <Svg>
          {[['FUNERAL HOMES', 21, '#9aa8ff', 620], ['CEMETERIES', 36.3, '#7fbf7a', 1100]].map(([t, v, c, x]) => { const h = bar(v as number, P(L, 'f12', (x as number) > 900 ? 0.55 : 0.4)) * 14; return <g key={t as string}>
            <rect x={(x as number) - 110} y={880 - h} width={220} height={h} rx={10} fill={c as string} stroke={INK} strokeWidth={5} />
            <text x={x as number} y={860 - h} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={72} fill={T.text}>{(h / 14).toFixed(1).replace('.0', '')}%</text>
            <text x={x as number} y={940} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={32} fill={c as string}>{t}</text></g>; })}
          <line x1={420} y1={880} x2={1500} y2={880} stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
        </Svg>
        <Src at={A(L, 'f12', 8)} text="Service Corporation International, Q4 2025 results (comparable gross margin)" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- HONG KONG: when land runs out
export const HongKong: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const wall = ramp(f, A(L, 'f14', -4), A(L, 'f14', 12)); const cab = ramp(f, A(L, 'f15', -4), A(L, 'f15', 10)); const pub = ramp(f, A(L, 'f16', -4), A(L, 'f16', 10)); const out = ramp(f, A(L, 'f17', 0), A(L, 'f17', 14));
  const hi = 3 * 9 + 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - wall}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 960, 520, 1.12]]} layers={[
          {depth: 0.05, node: <NightSky top="#0a0c1c" bot="#2a2244" stars={40} seed="hk" />},
          {depth: 0.3, node: <Svg><Skyline y={860} c="#1a2238" lights={0.7} seed="hk1" h={2.2} /></Svg>, blur: 1.5},
          {depth: 0.7, node: <Svg><Skyline y={980} c="#121828" lights={0.8} seed="hk2" h={3.0} /></Svg>},
        ]} />
        <Lower at={A(L, 'f13', 4)} kicker="when land is scarce" text="Hong Kong" color="#e9899a" x={110} y={150} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: wall * (1 - out * 0.85)}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 50% 45%, #3a3640, #0c0b10 85%)'}} />
        <Svg><g transform={`translate(${150 - cab * 40},${150}) scale(${1 + cab * 0.12})`}>
          {Array.from({length: 7 * 9}).map((_, i) => { const c = i % 9, r = Math.floor(i / 9); const isHi = i === hi; return <g key={i}><rect x={c * 98} y={r * 98} width={90} height={90} fill={isHi ? '#c8a050' : '#8a8690'} stroke={INK} strokeWidth={3} /><rect x={c * 98 + 12} y={r * 98 + 12} width={66} height={44} fill={isHi ? '#e8cc88' : '#a8a4ac'} /><circle cx={c * 98 + 45} cy={r * 98 + 72} r={6} fill={isHi ? '#7a5a20' : '#5a5660'} /></g>; })}
          <rect x={(hi % 9) * 98 - 6} y={Math.floor(hi / 9) * 98 - 6} width={102 * 2 - 6} height={102} fill="none" stroke={T.gold} strokeWidth={6} opacity={0.5 + 0.5 * Math.sin(f / 6)} />
        </g></Svg>
        <div style={{position: 'absolute', left: 1180, top: 180, width: 680, opacity: 1 - pub}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted}}>PRIVATE DOUBLE NICHE · 2022 SURVEY</div>
          {(() => { const top = ramp(f, P(L, 'f14', 0.5), P(L, 'f14', 0.58)); return <div style={{position: 'relative', height: 175}}>
            <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - top, transform: `translateY(${-top * 30}px)`}}>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text}}>HK$ 100,000s</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.muted}}>typical private niche</div></div>
            <div style={{position: 'absolute', left: 0, top: 0, opacity: top, transform: `scale(${0.85 + 0.15 * top})`, transformOrigin: 'left center'}}>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 104, color: T.gold}}>HK$<Counter f0={P(L, 'f14', 0.55)} f1={P(L, 'f14', 0.9)} to={5.2} fmt={(v) => v.toFixed(1)} />M</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.text, opacity: ramp(f, P(L, 'f14', 0.85), P(L, 'f14', 0.92))}}>≈ US$660,000 · the most expensive</div></div>
          </div>; })()}
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: '#e9899a', marginTop: 30, opacity: cab}}>for a space on a wall<br />smaller than a kitchen cabinet</div>
        </div>
        <div style={{position: 'absolute', left: 1180, top: 200, width: 680, opacity: pub}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>Public niches</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 38, color: '#7fbf7a', marginTop: 8}}>far cheaper</div>
          <div style={{display: 'flex', gap: 10, marginTop: 30}}>{Array.from({length: 9}).map((_, i) => <svg key={i} width="56" height="110" style={{opacity: ramp(f, P(L, 'f16', 0.4 + i * 0.04), P(L, 'f16', 0.45 + i * 0.04))}}><circle cx={28} cy={22} r={16} fill="#cfd8e6" /><rect x={10} y={42} width={36} height={60} rx={14} fill="#7a8aa8" /></svg>)}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.gold, marginTop: 14, opacity: ramp(f, P(L, 'f16', 0.75), P(L, 'f16', 0.85))}}>waiting… for years</div>
        </div>
        <Src at={A(L, 'f14', 10)} text="Hong Kong Consumer Council, 2022 survey of private columbaria" />
      </div>
      <Hush at={A(L, 'f17', 0)} out={d - 10} k={0.4} />
      <Statement text="When land runs out for the living, it runs out for the dead too." at={A(L, 'f17', 4)} y={380} size={66} w={1500} hi={['dead']} hiColor="#e9899a" />
      <Appear at={P(L, 'f17', 0.7)}><div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.gold}}>a different path →</div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SPLIT: burial vs cremation, 1960 → 2045
export const Split: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const chart = ramp(f, A(L, 'g02', -6), A(L, 'g02', 10));
  const pts: [number, number, string][] = [[1960, 3.56, A(L, 'g02', 0) + ''], [1980, 9.7, ''], [2000, 26.2, ''], [2010, 40.4, ''], [2015, 47.9, ''], [2020, 56.0, ''], [2025, 63.4, ''], [2035, 75.4, ''], [2045, 82.3, '']];
  const gx = (y: number) => 260 + (y - 1960) / 85 * 1400; const gy = (v: number) => 900 - v * 7.2;
  const draw = ramp(f, P(L, 'g02', 0.2), P(L, 'g03', 0.6)); const proj = ramp(f, A(L, 'g04', 0), P(L, 'g04', 0.8));
  const cutoff = 1960 + draw * 65 + proj * 20;
  const line = pts.filter((p) => p[0] <= Math.max(1960, cutoff)).map((p) => `${gx(p[0])},${gy(p[1])}`).join(' L ');
  const crem = (y: number) => { for (let k = 1; k < pts.length; k++) if (y <= pts[k][0]) { const [x0, v0] = pts[k - 1], [x1, v1] = pts[k]; return v0 + (v1 - v0) * (y - x0) / (x1 - x0); } return 82.3; };
  const bur = (y: number) => 95 - crem(y);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - chart}}>
        <AbsoluteFill style={{background: '#0a0a10'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, background: 'radial-gradient(ellipse 80% 70% at 50% 55%, #2e3a2c, #0a0c0a 80%)'}} />
        <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, background: 'radial-gradient(ellipse 80% 70% at 50% 55%, #3a2c30, #0c0a0b 80%)'}} />
        <Svg>
          <g opacity={pop(f, 4, 18)}><Casket x={480} y={760} s={1.1} c={P5.mahog} wood trim={P5.brass} /><Lily x={300} y={620} s={1.3} /><Headstone x={720} y={600} s={0.5} /></g>
          <g opacity={pop(f, 14, 18)}><Urn x={1440} y={760} s={1.5} c="#4a6a8a" /><Candle x={1250} y={760} s={1.2} seed={3} /><Candle x={1630} y={760} s={1.0} seed={4} /></g>
          <line x1={960} y1={140} x2={960} y2={960} stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
        </Svg>
        <div style={{position: 'absolute', left: 0, width: 960, top: 840, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>BURIAL</div>
        <div style={{position: 'absolute', left: 960, width: 960, top: 840, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>CREMATION</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.gold, opacity: io(f, A(L, 'g01', 0), undefined)}}>or</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: chart}}>
        <DarkBg tint="50,40,70" seed="spl" />
        <Svg>
          {[0, 25, 50, 75, 100].map((v) => <g key={v}><line x1={260} y1={gy(v)} x2={1660} y2={gy(v)} stroke="rgba(255,255,255,0.1)" strokeWidth={2} /><text x={230} y={gy(v) + 8} textAnchor="end" fontFamily={F.head} fontWeight={700} fontSize={22} fill={T.muted}>{v}%</text></g>)}
          {[1960, 1980, 2000, 2025, 2045].map((y) => <text key={y} x={gx(y)} y={950} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={y === 2045 ? T.gold : T.muted}>{y}</text>)}
          <line x1={gx(2025)} y1={gy(100)} x2={gx(2025)} y2={gy(0)} stroke="rgba(255,255,255,0.25)" strokeWidth={2} strokeDasharray="8 8" />
          <path d={`M ${pts.filter((p) => p[0] <= Math.min(cutoff, 2025)).map((p) => p[0]).concat([Math.min(cutoff, 2025)]).map((y) => `${gx(y)},${gy(bur(y))}`).join(' L ')}`} fill="none" stroke="#7fbf7a" strokeWidth={8} opacity={0.85} />
          <path d={`M ${line}`} fill="none" stroke={T.gold} strokeWidth={10} strokeLinejoin="round" strokeDasharray={proj > 0 ? undefined : undefined} />
          {cutoff >= 1960 && <circle cx={gx(1960)} cy={gy(3.56)} r={12} fill={T.gold} />}
          {draw >= 1 && <circle cx={gx(2025)} cy={gy(63.4)} r={14} fill={T.gold} stroke={INK} strokeWidth={4} />}
          {proj >= 1 && <circle cx={gx(2045)} cy={gy(82.3)} r={16} fill={T.gold} stroke={INK} strokeWidth={4} />}
        </Svg>
        <Appear at={P(L, 'g02', 0.6)}><div style={{position: 'absolute', left: gx(1960) + 20, top: gy(3.56) - 190, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.gold}}>&lt; 4%<div style={{fontSize: 24, color: T.muted}}>cremated in 1960</div></div></Appear>
        <Appear at={P(L, 'g03', 0.55)}><div style={{position: 'absolute', left: gx(2025) - 330, top: gy(63.4) - 130, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.gold, textAlign: 'right', width: 300}}>63.4%<div style={{fontSize: 24, color: T.muted}}>cremation, 2025</div></div></Appear>
        <Appear at={P(L, 'g03', 0.8)}><div style={{position: 'absolute', left: gx(2025) - 330, top: gy(31.6) + 10, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: '#7fbf7a', textAlign: 'right', width: 300}}>31.6%<div style={{fontSize: 24, color: T.muted}}>burial</div></div></Appear>
        <Appear at={P(L, 'g04', 0.6)}><div style={{position: 'absolute', left: gx(2045) - 150, top: gy(82.3) - 140, fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.text, textAlign: 'center', width: 300}}>82.3%<div style={{fontSize: 24, color: T.gold}}>projected 2045</div></div></Appear>
        <Src at={A(L, 'g02', 10)} text="NFDA 2025 Cremation & Burial Report (projections); CANA historical data" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GWHY: price + life changes
export const GWhy: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const life = ramp(f, A(L, 'g08', -4), A(L, 'g08', 10));
  const bars: [string, number, string, number, string][] = [
    ['Viewing + burial', 8300, '#7fbf7a', A(L, 'g06', 0), '$8,300'],
    ['Viewing + cremation', 6280, T.gold, P(L, 'g06', 0.15), '$6,280'],
    ['Direct cremation', 2000, T.cyan, A(L, 'g07', 0), 'a fraction'],
  ];
  const reasons: [string, string][] = [['Families move away', '🏠→🏙'], ['Fewer require burial', '⛪'], ['Simpler, more personal', '✦']];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,80" seed="gwy" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - life}}>
        <Lower at={A(L, 'g05', 2)} kicker="why the change?" text="Part of it is price" color={T.gold} x={110} y={130} />
        <Svg>{bars.map(([t, v, c, at], i) => { const w = ramp(f, at, at + 36, easeOut) * v / 8300 * 1050; return <g key={t} opacity={f >= at ? 1 : 0}>
          <text x={180} y={360 + i * 200} fontFamily={F.head} fontWeight={800} fontSize={32} fill={T.text}>{t}</text>
          <rect x={180} y={380 + i * 200} width={w} height={84} rx={12} fill={c} stroke={INK} strokeWidth={4} />
          {i === 2 && <rect x={180 + w} y={380 + i * 200} width={Math.max(0, 1050 - w)} height={84} rx={12} fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="10 10" strokeWidth={3} />}
        </g>; })}</Svg>
        {bars.map(([t, v, c, at, lbl], i) => <Appear key={t} at={at + 24}><div style={{position: 'absolute', left: 180 + v / 8300 * 1050 + 30, top: 388 + i * 200, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: c}}>{lbl}</div></Appear>)}
        <Appear at={P(L, 'g06', 0.6)}><div style={{position: 'absolute', left: 1300, top: 570, width: 460, padding: '18px 24px', borderRadius: 14, background: 'rgba(8,14,26,0.88)', border: `2px solid ${T.gold}`, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>≈ $2,000 less<div style={{fontSize: 24, color: T.muted, marginTop: 6}}>before cemetery costs cremation can skip</div></div></Appear>
        <Appear at={P(L, 'g07', 0.4)}><div style={{position: 'absolute', left: 180, top: 880, width: 900, fontFamily: F.head, fontWeight: 700, fontSize: 26, color: T.muted}}>no embalming · no viewing · no ceremony at the funeral home</div></Appear>
        <Src at={A(L, 'g06', 8)} text="NFDA 2023 General Price List Study, national medians" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: life}}>
        <Statement text="But it's not just about money." at={A(L, 'g08', 2)} y={180} size={64} hi={['money.']} />
        {reasons.map(([t, ic], i) => { const at = P(L, 'g08', 0.25 + i * 0.22); const k = pop(f, at, 16); if (f < at) return null; return (
          <div key={t} style={{position: 'absolute', left: 170 + i * 540, top: 440, width: 480, height: 300, borderRadius: 24, background: 'rgba(8,14,26,0.85)', border: '2px solid rgba(255,255,255,0.2)', opacity: k, transform: `scale(${0.8 + 0.2 * k})`, textAlign: 'center'}}>
            <svg width="480" height="170">{i === 0 && <g transform="translate(240,100)"><path d="M -150 20 l 0 -50 l 40 -30 l 40 30 l 0 50 z" fill="#e0b070" stroke={INK} strokeWidth={4} /><path d={`M -60 0 L ${-60 + 120 * ramp(f, at, at + 40)} 0`} stroke={T.gold} strokeWidth={6} strokeDasharray="10 8" /><rect x={80} y={-60} width={30} height={80} fill="#7a8aa8" stroke={INK} strokeWidth={3} /><rect x={115} y={-80} width={36} height={100} fill="#8a9ab8" stroke={INK} strokeWidth={3} /></g>}
              {i === 1 && <g transform="translate(240,110)"><path d="M -60 20 L -60 -40 L 0 -90 L 60 -40 L 60 20 Z" fill="#6a5a7a" stroke={INK} strokeWidth={4} /><line x1={0} y1={-90} x2={0} y2={-130} stroke={INK} strokeWidth={5} /><line x1={-14} y1={-116} x2={14} y2={-116} stroke={INK} strokeWidth={5} /><text x={0} y={10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill={T.gold}>↓</text></g>}
              {i === 2 && <g transform="translate(240,95)"><Lily x={-40} y={50} s={0.9} /><circle cx={50} cy={0} r={40} fill="none" stroke={T.gold} strokeWidth={5} /><text x={50} y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.gold}>♥</text></g>}</svg>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text, padding: '0 20px'}}>{t}</div></div>); })}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GIND: the industry adapts – the cremation menu
export const GInd: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const menu = ramp(f, A(L, 'g11', -4), A(L, 'g11', 10)); const q = ramp(f, A(L, 'g12', -4), A(L, 'g12', 10));
  const fewer: [string, number][] = [['caskets', 0.0], ['vaults', 0.25], ['plots', 0.5], ['high-margin products', 0.75]];
  const items: [string, number, number, number][] = [
    ['Urns', 0.1, -560, -250], ['Keepsake jewelry', 0.2, 420, -300], ['Memorial glass', 0.32, -620, 30], ['Columbarium niche', 0.45, 470, -20], ['Scattering ceremony', 0.58, -520, 280], ['Rental casket viewing', 0.72, 380, 290],
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,40" seed="gin" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - menu}}>
        <Statement text="A serious challenge." at={A(L, 'g09', 2)} y={170} size={72} hi={['challenge.']} hiColor="#e9899a" />
        {fewer.map(([t, p], i) => { const at = P(L, 'g10', p); const k = ramp(f, at, at + 10); const s = ramp(f, at + 12, at + 22); if (f < at) return null; return (
          <div key={t} style={{position: 'absolute', left: 160 + i * 410, top: 420, width: 370, textAlign: 'center', opacity: k}}>
            <svg width="370" height="220">{i === 0 && <Casket x={185} y={190} s={0.6} c={P5.mahog} wood />}{i === 1 && <rect x={95} y={80} width={180} height={110} rx={6} fill="#8a8a92" stroke={INK} strokeWidth={5} />}{i === 2 && <g transform="translate(95,60)"><PlotMap x={0} y={0} cols={5} rows={4} cell={36} fill={0.5} seed="gi" /></g>}{i === 3 && <text x={185} y={150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill={T.gold}>%</text>}
              <line x1={40} y1={200} x2={40 + s * 290} y2={200 - s * 180} stroke={T.red} strokeWidth={s > 0 ? 10 : 0} strokeLinecap="round" /></svg>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text}}>fewer {t}</div></div>); })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: menu * (1 - q * 0.75)}}>
        <Svg><g transform="translate(960,620)"><circle r={260} fill="rgba(242,184,75,0.06)" stroke="rgba(242,184,75,0.3)" strokeWidth={3} /><Urn x={0} y={120} s={1.3} c="#4a6a8a" /></g>
          {items.map(([t, p, dx, dy]) => { const k = pop(f, P(L, 'g11', p), 16); return <line key={t} x1={960} y1={560} x2={960 + dx * k} y2={560 + dy * k} stroke={T.gold} strokeWidth={3} opacity={0.4 * k} />; })}</Svg>
        {items.map(([t, p, dx, dy]) => { const at = P(L, 'g11', p); const k = pop(f, at, 16); if (f < at) return null; return <div key={t} style={{position: 'absolute', left: 960 + dx * k, top: 560 + dy * k, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * k})`, padding: '14px 26px', borderRadius: 14, background: 'rgba(8,14,26,0.9)', border: `2px solid ${T.gold}`, fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text, whiteSpace: 'nowrap'}}>{t}</div>; })}
        <Lower at={A(L, 'g11', 2)} kicker="the industry adapts" text="Cremation has its own menu now" color={T.gold} x={110} y={120} />
      </div>
      <Hush at={A(L, 'g12', -2)} out={d} k={0.35} />
      <Statement text="Not whether you'll be cremated." at={A(L, 'g12', 2)} y={330} size={60} color={T.muted} />
      <Statement text="How much will be sold around it." at={P(L, 'g12', 0.45)} y={430} size={76} hi={['sold']} hiColor={T.gold} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHOICE: Maria chooses burial by the river
export const Choice: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const river = ramp(f, A(L, 'g14', -6), A(L, 'g14', 14)); const emo = ramp(f, A(L, 'g16', -4), A(L, 'g16', 12));
  const pick = ramp(f, A(L, 'g15', 0), A(L, 'g15', 16), easeOut);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - river}}>
        <Depth ks={[[0, 960, 560, 1.05], [d, 940, 600, 1.15]]} dof={2} layers={[
          {depth: 0.15, node: <><Room wall="#3e3a46" wall2="#22202a" floor="#2a2422" fy={800} /><Beams x={1500} o={0.12} /></>},
          {depth: 1, node: <><Person x={960} y={1000} s={0.52} look={MARIA_BLACK} pose="hold" mouth="flat" brow="worry" seed={31} /></>},
        ]} />
        <Card x={170} y={260} w={480} at={A(L, 'g13', 4)} title="Cremation" kicker="option A" color={T.cyan}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>saves thousands</div></Card>
        <Card x={1270} y={260} w={480} at={P(L, 'g13', 0.3)} title="Burial" kicker="option B" color="#7fbf7a"><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>next to his wife</div></Card>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: river * (1 - emo * 0.7)}}>
        <Depth ks={[[A(L, 'g14', 0), 960, 560, 1.0], [d, 1080, 600, 1.25]]} dof={2.5} layers={[
          {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#e8b890 0%,#f0d8b0 45%,#c8c0a8 60%)'}} />},
          {depth: 0.25, node: <Svg><Hill y={640} c="#7a8a6a" amp={50} seed="rv1" /><path d={`M 0 700 Q 480 ${660 + Math.sin(f / 30) * 6} 960 690 T 1920 680 L 1920 760 Q 1400 ${780 + Math.sin(f / 25) * 6} 960 750 T 0 770 Z`} fill="#8ab0c8" opacity={0.85} /></Svg>, blur: 1.5},
          {depth: 0.55, node: <Svg><Hill y={860} c="#5e7a4e" amp={30} seed="rv2" /><Tree x={1650} y={840} s={1.4} c="#4a6a3a" /><Graves y={840} n={4} s={0.35} seed="rvg" x0={200} gap={240} /></Svg>, blur: 0.8},
          {depth: 1, node: <Svg><rect x={0} y={960} width={1920} height={120} fill="#4e6a40" />
            <Headstone x={1060} y={980} s={0.85} text="ELENA" sub="1953 – 2016" c="#a8a8b2" />
            <rect x={1280} y={940} width={360} height={60} rx={10} fill="#3a2a1e" opacity={pick} /><Headstone x={1460} y={980} s={0.85 * pick + 0.001} text="WALTER" sub="1947 – 2025" o={pick} /><Lily x={1180} y={990} s={1.0} /></Svg>},
        ]} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,6,4,0.45) 0%, rgba(10,6,4,0) 32%)'}} />
        <Lower at={A(L, 'g14', 8)} out={A(L, 'g15', 0)} kicker="what Walter always said" text="“Next to my wife, by the river.”" color="#f0d0a0" x={110} y={150} />
        <Appear at={P(L, 'g15', 0.45)} out={A(L, 'g16', -4)}><div style={{position: 'absolute', left: 110, top: 150, width: 760, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text, textShadow: '0 4px 20px rgba(0,0,0,0.6)'}}>A funeral isn't a spreadsheet.<div style={{color: '#ffe0b0'}}>It's a goodbye.</div></div></Appear>
      </div>
      <Hush at={A(L, 'g16', -2)} out={d + 40} k={0.5} />
      <Statement text="The most important force in this industry isn't price." at={A(L, 'g16', 2)} y={340} size={58} w={1500} color={T.muted} />
      <Appear at={P(L, 'g16', 0.6)}><div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.gold, letterSpacing: 6, textShadow: '0 0 60px rgba(242,184,75,0.4)'}}>EMOTION.</div></Appear>
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {gate: GateScene, grid: GridScene, decades: Decades, preneed: Preneed, hongkong: HongKong, split: Split, gwhy: GWhy, gind: GInd, choice: Choice};
