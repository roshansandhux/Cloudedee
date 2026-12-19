// doc05 chapter 11 (Cultures) + 12 (Future) + 13 (The Final Price of Being Human) + outro.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FlatMap} from '../../doc/Globe';
import {FinnSuit} from '../../doc/FinnSuit';
import {Svg, Skyline, Coin, pop} from '../../doc/ins';
import {Depth, ZoomInto, ZoomFrom, LightPool, Hush} from '../../doc/cine';
import {P5, Casket, Tag, FuneralHome, Candle, Lily, Wreath, Headstone, Urn, Tomato, Folder, Receipt, BillRow, Room, Beams, WALTER_BUS, MARIA_BLACK, LEO_BLACK, DIRECTOR, INK, sh} from '../../doc/fun';
import {NightSky} from './s0';
import {SP, A, B, P, Big, Lower, Src, io, Card, NameTag} from './common';

// ================================================================ CHAPTER 11 – the world
type Place = {name: string; ll: [number, number]; price: string; c: string; at: (L: SP['L']) => number};
const PLACES: Place[] = [
  {name: 'USA', ll: [-97, 39], price: '≈ $8,300', c: T.gold, at: (L) => P(L, 'm01', 0.4)},
  {name: 'UK', ll: [-1.5, 52.5], price: '≈ £4,285', c: T.cyan, at: (L) => P(L, 'm01', 0.5)},
  {name: 'Ghana', ll: [-1.0, 7.9], price: 'debt for years', c: '#e0b070', at: (L) => P(L, 'm01', 0.6)},
  {name: 'Japan', ll: [138, 36], price: '≈ ¥1.2 million', c: '#e9899a', at: (L) => P(L, 'm01', 0.7)},
  {name: 'Toraja', ll: [119.9, -3.0], price: 'saved for years', c: '#7fbf7a', at: (L) => P(L, 'm01', 0.8)},
];
const WorldPins: React.FC<{L: SP['L']; hi?: string; o?: number}> = ({L, hi, o = 1}) => {
  const f = useCurrentFrame();
  return (
    <FlatMap scale={330} at={[960, 560]} lights={0.4} o={o}>
      {(proj) => <g>{PLACES.map((p) => { const xy = proj(p.ll); const k = pop(f, p.at(L), 16); const on = !hi || hi === p.name; return <g key={p.name} opacity={k * (on ? 1 : 0.35)} transform={`translate(${xy[0]},${xy[1]})`}>
        <circle r={16 + (on && hi ? 6 * Math.sin(f / 5) : 0)} fill={p.c} stroke={INK} strokeWidth={4} /><circle r={40} fill="none" stroke={p.c} strokeWidth={3} opacity={0.4 + 0.3 * Math.sin(f / 7)} />
        <rect x={-110} y={-108} width={220} height={74} rx={12} fill="rgba(6,10,20,0.9)" stroke={p.c} strokeWidth={2.5} />
        <text y={-78} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={T.text}>{p.name}</text>
        <text y={-48} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill={p.c}>{p.price}</text></g>; })}</g>}
    </FlatMap>
  );
};

export const MapScene: React.FC<SP> = ({d, L}) => (
  <AbsoluteFill style={{background: '#060d18'}}>
    <ZoomFrom at={0} from={0.5}><WorldPins L={L} /></ZoomFrom>
    <Lower at={A(L, 'm01', 4)} kicker="chapter eleven" text="Every culture pays differently" color={T.cyan} x={110} y={880} />
    <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Local averages, not directly comparable · NFDA 2023, SunLife 2025, Kamakura Shinsho 2024</div>
  </AbsoluteFill>
);

export const UK: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tot = ramp(f, P(L, 'm02', 0.55), P(L, 'm02', 0.85));
  const bars: [string, number, string][] = [['Simple attended funeral', 4285, T.cyan], ['Total cost of dying', 9797, T.gold]];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [d, 960, 540, 1.08]]} dof={2} layers={[
        {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#8a98a8 0%,#c4c8cc 60%,#7a8a70 60.2%,#5a6a50 100%)'}} />},
        {depth: 0.3, node: <Svg><path d="M 1400 650 L 1400 400 L 1460 320 L 1520 400 L 1520 650 Z M 1440 320 L 1460 230 L 1480 320 Z" fill="#7a7468" stroke={INK} strokeWidth={5} /><rect x={1250} y={480} width={150} height={170} fill="#8a8478" stroke={INK} strokeWidth={5} />{Array.from({length: 7}).map((_, i) => <Headstone key={i} x={1180 + i * 110} y={700 + (i % 2) * 20} s={0.22} c="#8a8a90" />)}</Svg>, blur: 1.5},
      ]} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(6,10,20,0.92) 0%, rgba(6,10,20,0.7) 55%, rgba(6,10,20,0) 75%)'}} />
      <Lower at={A(L, 'm02', 2)} kicker="2025" text="United Kingdom" color={T.cyan} x={110} y={140} />
      {bars.map(([t, v, c], i) => { const at = i === 0 ? P(L, 'm02', 0.2) : P(L, 'm02', 0.6); const w = ramp(f, at, at + 36, easeOut) * v / 9797 * 900; return <div key={t} style={{position: 'absolute', left: 110, top: 320 + i * 230, opacity: f >= at ? 1 : 0}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.text}}>{t}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 10}}><div style={{width: w, height: 80, borderRadius: 12, background: c, border: `4px solid ${INK}`}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 68, color: c}}>£<Counter f0={at} f1={at + 36} to={v} fmt={commas} /></div></div></div>; })}
      <Appear at={P(L, 'm02', 0.85)}><div style={{position: 'absolute', left: 110, top: 800, fontFamily: F.head, fontWeight: 700, fontSize: 28, color: T.muted, opacity: tot}}>including extras like the wake, flowers and paperwork</div></Appear>
      <Src at={A(L, 'm02', 8)} text="SunLife Cost of Dying Report 2025" />
    </AbsoluteFill>
  );
};

export const Japan: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const shrink = ramp(f, P(L, 'm03', 0.3), P(L, 'm03', 0.6), easeOut);
  const guests = Math.round(80 - shrink * 66);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #3a3036, #0e0c10 85%)'}} />
      <Svg>
        <g transform="translate(960,520)"><rect x={-260} y={-260} width={520} height={360} rx={10} fill="#e8e0d0" stroke={INK} strokeWidth={7} />{[-1, 0, 1].map((k) => <rect key={k} x={-220 + (k + 1) * 150} y={-230} width={120} height={300} fill="#f4efe6" stroke="#c8bea8" strokeWidth={3} />)}
          <rect x={-60} y={-200} width={120} height={150} fill="#2a2a34" stroke={P5.brass} strokeWidth={6} /><Lily x={-160} y={90} s={1.1} /><Lily x={160} y={90} s={1.1} /><Candle x={-80} y={90} s={0.8} seed={1} /><Candle x={80} y={90} s={0.8} seed={2} /></g>
        {Array.from({length: guests}).map((_, i) => { const row = Math.floor(i / 16), col = i % 16; return <g key={i} transform={`translate(${360 + col * 80},${740 + row * 60})`}><circle cx={0} cy={-26} r={14} fill="#5a5a68" /><rect x={-16} y={-12} width={32} height={36} rx={10} fill="#44444f" /></g>; })}
      </Svg>
      <Lower at={A(L, 'm03', 2)} kicker="Japan" text="From grand to family-only" color="#e9899a" x={110} y={140} />
      <div style={{position: 'absolute', left: 1440, top: 160, width: 420, opacity: ramp(f, P(L, 'm03', 0.65), P(L, 'm03', 0.75))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>AVERAGE · 2024 SURVEY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text}}>¥<Counter f0={P(L, 'm03', 0.7)} f1={P(L, 'm03', 0.95)} to={1.2} fmt={(v) => v.toFixed(1)} />M</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: '#e9899a'}}>≈ US$8,000</div>
      </div>
      <Src at={A(L, 'm03', 8)} text="Kamakura Shinsho, 2024 funeral cost survey" />
    </AbsoluteFill>
  );
};

const FishCoffin: React.FC<{x: number; y: number; s?: number; kind: 'fish' | 'plane' | 'cocoa'; o?: number}> = ({x, y, s = 1, kind, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {kind === 'fish' && <g><path d="M -200 0 Q -60 -120 120 -20 L 220 -90 L 200 0 L 220 90 L 120 20 Q -60 120 -200 0 Z" fill="#e05a3a" stroke={INK} strokeWidth={8} /><circle cx={-130} cy={-14} r={14} fill="#fff" stroke={INK} strokeWidth={4} /><path d="M -40 -50 Q 0 0 -40 50 M 20 -50 Q 60 0 20 50" fill="none" stroke="#f0a050" strokeWidth={8} /></g>}
    {kind === 'plane' && <g><rect x={-220} y={-34} width={440} height={68} rx={34} fill="#e8e8f0" stroke={INK} strokeWidth={8} /><path d="M -30 -30 L -100 -150 L -40 -150 L 50 -30 Z M -30 30 L -100 150 L -40 150 L 50 30 Z" fill="#3a7ad0" stroke={INK} strokeWidth={7} /><path d="M 170 -30 L 210 -110 L 230 -30 Z" fill="#3a7ad0" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-140 + i * 50} cy={-4} r={10} fill="#8fd0ff" stroke={INK} strokeWidth={3} />)}</g>}
    {kind === 'cocoa' && <g><ellipse cx={0} cy={0} rx={210} ry={90} fill="#c0702a" stroke={INK} strokeWidth={8} />{[-120, -60, 0, 60, 120].map((xx) => <path key={xx} d={`M ${xx} -84 Q ${xx + 20} 0 ${xx} 84`} fill="none" stroke="#8a4a1a" strokeWidth={6} />)}<rect x={-230} y={-14} width={34} height={28} rx={6} fill="#5a7a2a" stroke={INK} strokeWidth={5} /></g>}
  </g>
);

export const Ghana: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const debt = ramp(f, A(L, 'm05', -4), A(L, 'm05', 12));
  const kinds: ('fish' | 'plane' | 'cocoa')[] = ['fish', 'plane', 'cocoa'];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [d, 960, 600, 1.12]]} dof={2} layers={[
        {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#f0b060 0%,#f6d8a0 55%,#c89a60 55.2%,#a87840 100%)'}} />},
        {depth: 0.35, node: <Svg>{Array.from({length: 26}).map((_, i) => { const x = 60 + i * 72 + random('gh' + i) * 20; const b = Math.sin(f / 6 + i) * 6; return <g key={i} transform={`translate(${x},${640 + b})`}><circle cx={0} cy={-60} r={18} fill={sh('#5a3a26', 0.9 + random('gc' + i) * 0.2)} /><rect x={-20} y={-44} width={40} height={60} rx={12} fill={['#d0302a', '#2a2a2a', '#e0b030', '#2a8a4a'][i % 4]} /></g>; })}</Svg>, blur: 1.5},
        {depth: 1, node: <Svg>{kinds.map((k, i) => { const at = P(L, 'm04', 0.55 + i * 0.12); const t = pop(f, at, 18); return <FishCoffin key={k} x={400 + i * 560} y={860 + Math.sin(f / 10 + i) * 6} s={0.8 * (0.6 + 0.4 * t)} kind={k} o={t} />; })}</Svg>},
      ]} />
      <Lower at={A(L, 'm04', 2)} kicker="Ghana" text="Funerals as huge public events" color="#e0b070" x={110} y={140} />
      <div style={{position: 'absolute', inset: 0, background: `rgba(8,6,6,${debt * 0.7})`}} />
      <Appear at={A(L, 'm05', 2)}><div style={{position: 'absolute', left: 0, right: 0, top: 280, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>Honor for the family…</div></Appear>
      <Appear at={P(L, 'm05', 0.45)}><div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: '#e9899a'}}>…and sometimes years of debt.</div></Appear>
    </AbsoluteFill>
  );
};

export const Toraja: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const wait = ramp(f, A(L, 'm07', -4), A(L, 'm07', 12));
  const House: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
    <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-140} y={-160} width={280} height={160} fill="#7a3a26" stroke={INK} strokeWidth={6} /><path d="M -260 -150 Q 0 -260 260 -150 Q 240 -290 0 -250 Q -240 -290 -260 -150 Z" fill="#3a3a34" stroke={INK} strokeWidth={6} />{[-100, -40, 20, 80].map((xx) => <rect key={xx} x={xx} y={-130} width={40} height={40} fill="#c0a050" stroke={INK} strokeWidth={3} />)}{[-120, -40, 40, 120].map((xx) => <rect key={xx} x={xx - 8} y={0} width={16} height={80} fill="#5a3a26" />)}</g>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - wait}}>
        <Depth ks={[[0, 960, 560, 1.0], [d, 1000, 600, 1.15]]} dof={2.5} layers={[
          {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#a8c8b8 0%,#e0e8d0 55%)'}} />},
          {depth: 0.2, node: <Svg><path d="M 0 560 L 300 360 L 560 520 L 900 300 L 1260 520 L 1600 380 L 1920 520 L 1920 1080 L 0 1080 Z" fill="#6a8a6a" opacity={0.8} /></Svg>, blur: 2.5},
          {depth: 0.6, node: <Svg><rect x={0} y={760} width={1920} height={320} fill="#5a7a3e" /><House x={560} y={800} s={1.1} /><House x={1320} y={800} s={0.9} /></Svg>, blur: 0.8},
          {depth: 1, node: <Svg>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${520 + i * 380},${980}) scale(${1 + i * 0.1})`}><ellipse cx={0} cy={-60} rx={130} ry={70} fill="#4a4a50" stroke={INK} strokeWidth={6} /><circle cx={-130} cy={-90} r={40} fill="#4a4a50" stroke={INK} strokeWidth={6} /><path d="M -150 -120 Q -200 -170 -160 -190 M -110 -120 Q -60 -170 -100 -190" fill="none" stroke="#d8d0c0" strokeWidth={10} strokeLinecap="round" />{[-80, -30, 40, 90].map((xx) => <rect key={xx} x={xx - 8} y={-10} width={16} height={60} fill="#3a3a40" />)}</g>)}</Svg>},
        ]} />
        <Lower at={A(L, 'm06', 2)} kicker="Toraja · Indonesia" text="Water buffalo, and guests for days" color="#7fbf7a" x={110} y={140} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: wait}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 50% 55%, #3a2a20, #0c0806 85%)'}} />
        <LightPool x={960} y={560} r={500} color="255,200,140" o={0.4} flicker={0.2} />
        <Svg><g transform="translate(960,700)"><rect x={-320} y={0} width={640} height={30} rx={8} fill="#6a4a2a" stroke={INK} strokeWidth={6} /><rect x={-300} y={-70} width={600} height={70} rx={30} fill="#e8dcc8" stroke={INK} strokeWidth={6} /><path d="M -280 -60 Q 0 -110 280 -60" fill="#b04a3a" stroke={INK} strokeWidth={5} /><Candle x={-380} y={30} s={1.1} seed={5} /><Candle x={380} y={30} s={1.1} seed={6} /></g></Svg>
        <Appear at={P(L, 'm07', 0.2)}><div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>Families wait months, even years, to save</div></Appear>
        <Appear at={P(L, 'm07', 0.6)}><div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, color: '#ffd8a0'}}>cared for at home · “sick, not gone”</div></Appear>
      </div>
    </AbsoluteFill>
  );
};

export const Lesson: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'm09', -4), A(L, 'm09', 10)); const nxt = ramp(f, A(L, 'm10', 0), A(L, 'm10', 14));
  return (
    <AbsoluteFill style={{background: '#060d18'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.45 - p * 0.25}}><WorldPins L={L} /></div>
      <Statement text="Different places. Different traditions." at={A(L, 'm08', 2)} out={A(L, 'm09', -4)} y={380} size={64} />
      <Appear at={P(L, 'm08', 0.6)} out={A(L, 'm09', -4)}><div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.gold}}>The same pattern.</div></Appear>
      <div style={{position: 'absolute', inset: 0, opacity: p * (1 - nxt)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 40}}>{['LOVE', 'STATUS', 'RESPECT'].map((w, i) => <div key={w} style={{padding: '18px 40px', borderRadius: 16, border: `3px solid ${T.gold}`, background: 'rgba(8,12,22,0.9)', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text, opacity: ramp(f, P(L, 'm09', 0.1 + i * 0.12), P(L, 'm09', 0.18 + i * 0.12))}}>{w}</div>)}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: '#e9899a', opacity: ramp(f, P(L, 'm09', 0.5), P(L, 'm09', 0.6))}}>↓</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 680, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text, opacity: ramp(f, P(L, 'm09', 0.6), P(L, 'm09', 0.7))}}>pressure to spend more than you can afford</div>
      </div>
      <Statement text="A new generation is rethinking what a goodbye should look like." at={A(L, 'm10', 6)} y={400} size={60} w={1500} hi={['rethinking']} hiColor={T.green} />
    </AbsoluteFill>
  );
};

// ================================================================ CHAPTER 12 – the future
export const Green: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const no = ['embalming', 'metal casket', 'concrete vault'];
  const grow = ramp(f, A(L, 'n02', 0), B(L, 'n02', 0));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [d, 960, 620, 1.18]]} dof={2} layers={[
        {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#a8d0e8 0%,#eaf0e0 60%)'}} />},
        {depth: 0.3, node: <Svg><path d="M 0 640 Q 480 560 960 620 T 1920 600 L 1920 1080 L 0 1080 Z" fill="#8ab06a" /></Svg>, blur: 2},
        {depth: 1, node: <Svg><rect x={0} y={800} width={1920} height={280} fill="#6a9a4a" />
          {Array.from({length: 60}).map((_, i) => { const x = random('gf' + i) * 1920, y = 820 + random('gfy' + i) * 240; const g = clamp01(grow * 1.4 - random('gfg' + i) * 0.4); return <g key={i} transform={`translate(${x},${y}) scale(${g})`}><line x1={0} y1={0} x2={Math.sin(f / 20 + i) * 4} y2={-34} stroke="#3a6a2a" strokeWidth={3} /><circle cx={Math.sin(f / 20 + i) * 4} cy={-38} r={8} fill={['#f0d040', '#e06a8a', '#ffffff', '#a070e0'][i % 4]} /></g>; })}
          <g transform="translate(960,880)"><rect x={-240} y={-50} width={480} height={90} rx={10} fill="#c8a070" stroke={INK} strokeWidth={6} /><line x1={-240} y1={-10} x2={240} y2={-10} stroke="#a88050" strokeWidth={4} /></g></Svg>},
      ]} />
      <div style={{position: 'absolute', left: 110, top: 140}}>{no.map((n, i) => { const at = P(L, 'n01', 0.08 + i * 0.12); const k = pop(f, at, 12); return <div key={n} style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: INK, opacity: f < at ? 0 : k, marginBottom: 8}}>no {n} <span style={{color: T.red}}>✕</span></div>; })}</div>
      <Lower at={A(L, 'n02', 0)} kicker="chapter twelve" text="Green burial" color="#3a7a2a" x={1260} y={140} />
      <Appear at={P(L, 'n02', 0.5)}><div style={{position: 'absolute', left: 1260, top: 300, width: 560, fontFamily: F.head, fontWeight: 800, fontSize: 36, color: INK}}>simple · and giving something back to the earth</div></Appear>
    </AbsoluteFill>
  );
};

export const Compost: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const soil = ramp(f, A(L, 'n04', 0), P(L, 'n04', 0.45)); const tree = ramp(f, P(L, 'n04', 0.3), P(L, 'n04', 0.6), easeOut); const states = ramp(f, P(L, 'n04', 0.6), P(L, 'n04', 0.7)); const water = ramp(f, A(L, 'n05', -4), A(L, 'n05', 10));
  const ST: [number, number][] = [[-120.5, 47.4], [-120.5, 44], [-105.5, 39], [-72.6, 44], [-119.4, 37], [-74.9, 42.9], [-115, 39.5], [-89.7, 40], [-111.7, 39.3], [-77.2, 39], [-73, 41.6], [-71.5, 44], [-117, 45]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - water}}>
        <DarkBg tint="40,70,40" seed="cmp" />
        <Lower at={A(L, 'n03', 2)} kicker="Washington · 2019" text="Human composting becomes legal" color="#7fbf7a" x={110} y={140} />
        <Svg><g transform="translate(560,640)"><rect x={-200} y={-120} width={400} height={240} rx={120} fill="#9aa4ae" stroke={INK} strokeWidth={7} /><circle r={70} fill="#7a8490" stroke={INK} strokeWidth={5} /><g transform={`rotate(${f * 1.5})`}><line x1={-60} y1={0} x2={60} y2={0} stroke={T.text} strokeWidth={6} /><line x1={0} y1={-60} x2={0} y2={60} stroke={T.text} strokeWidth={6} /></g><text y={170} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.text}>a few weeks</text></g>
          <path d="M 800 640 L 940 640" stroke={T.gold} strokeWidth={8} opacity={soil} /><path d="M 950 640 l -24 -16 l 0 32 z" fill={T.gold} opacity={soil} />
          <g transform="translate(1180,800)"><ellipse cx={0} cy={0} rx={200 * soil + 1} ry={60 * soil + 1} fill="#5a3a22" stroke={INK} strokeWidth={5} />
            <g transform={`scale(${tree})`}><rect x={-12} y={-200} width={24} height={200} fill="#6a4a2a" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-260} r={110} fill="#4a8a3a" stroke={INK} strokeWidth={5} /><circle cx={-40} cy={-290} r={40} fill="rgba(255,255,255,0.1)" /></g></g></Svg>
        <div style={{position: 'absolute', left: 980, top: 330, width: 900, opacity: ramp(f, A(L, 'n03', 20), A(L, 'n03', 34)) * (1 - ramp(f, A(L, 'n04', -10), A(L, 'n04', 4)))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 180, color: '#7fbf7a', lineHeight: 1, transform: `scale(${0.9 + 0.1 * pop(f, A(L, 'n03', 20), 16)})`, transformOrigin: 'left center'}}>2019</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, whiteSpace: 'nowrap', color: T.text, opacity: ramp(f, P(L, 'n03', 0.6), P(L, 'n03', 0.7))}}>Washington · the <span style={{color: T.gold}}>first</span> US state</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.muted, marginTop: 10, opacity: ramp(f, P(L, 'n03', 0.8), P(L, 'n03', 0.9))}}>body → soil</div>
        </div>
        <div style={{position: 'absolute', left: 1400, top: 140, width: 460, opacity: states}}>
          <svg width="460" height="300"><g>{Array.from({length: 13}).map((_, i) => <rect key={i} x={20 + (i % 5) * 86} y={20 + Math.floor(i / 5) * 86} width={70} height={70} rx={10} fill="#7fbf7a" stroke={INK} strokeWidth={3} opacity={ramp(f, P(L, 'n04', 0.62 + i * 0.015), P(L, 'n04', 0.66 + i * 0.015))} />)}</g></svg>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>≈ 13 states <span style={{fontSize: 26, color: T.muted}}>by 2025</span></div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: water}}>
        <DarkBg tint="30,70,110" seed="wtr" />
        <Svg><g transform="translate(960,600)"><rect x={-360} y={-140} width={720} height={280} rx={30} fill="#c8d4e0" stroke={INK} strokeWidth={8} /><rect x={-330} y={-110} width={660} height={220} rx={20} fill="#4a8ac8" opacity={0.8} />{Array.from({length: 14}).map((_, i) => { const q = ((f / 40) + i / 14) % 1; return <circle key={i} cx={-300 + random('bb' + i) * 600} cy={100 - q * 200} r={6 + random('br' + i) * 8} fill="rgba(255,255,255,0.6)" />; })}</g></Svg>
        <Lower at={A(L, 'n05', 2)} kicker="alkaline hydrolysis" text="Water cremation" color={T.cyan} x={110} y={140} />
        <Appear at={P(L, 'n05', 0.5)}><div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 38, color: T.text}}>water + chemicals instead of flame · legal in a growing number of states</div></Appear>
      </div>
      <Src at={A(L, 'n03', 10)} text="Washington SB 5001 (2019); state legislation trackers 2025" />
    </AbsoluteFill>
  );
};

export const Digital: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ai = ramp(f, A(L, 'n07', -4), A(L, 'n07', 12)); const tier = ramp(f, A(L, 'n08', -4), A(L, 'n08', 12));
  const glitch = ai > 0.5 && Math.floor(f / 3) % 17 === 0 ? 8 : 0;
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,100" seed="dgt" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - ai}}>
        {[['LIVESTREAM', '● LIVE', T.red], ['MEMORIAL PAGE', 'In loving memory', T.gold], ['MEMORIALIZED ACCOUNT', 'Remembering', T.cyan]].map(([t, s, c], i) => { const at = P(L, 'n06', 0.25 + i * 0.22); const k = pop(f, at, 16); if (f < at) return null; return (
          <div key={t} style={{position: 'absolute', left: 230 + i * 520, top: 260, width: 420, height: 620, borderRadius: 40, background: '#14121c', border: '6px solid #3a3648', opacity: k, transform: `translateY(${(1 - k) * 40}px)`, overflow: 'hidden'}}>
            <div style={{margin: 24, height: 300, borderRadius: 18, background: 'linear-gradient(160deg,#3a3448,#1c1a26)', position: 'relative'}}><svg width="372" height="300"><Candle x={186} y={240} s={1.4} seed={i} /></svg>
              <div style={{position: 'absolute', left: 16, top: 14, fontFamily: F.head, fontWeight: 900, fontSize: 24, color: c}}>{s}</div></div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: T.text, textAlign: 'center'}}>{t}</div>
            {[0, 1, 2].map((r) => <div key={r} style={{height: 12, margin: '16px 40px 0', borderRadius: 6, background: '#2a2838', width: `${70 - r * 15}%`}} />)}</div>); })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: ai * (1 - tier)}}>
        <div style={{position: 'absolute', left: 560, top: 160, width: 800, height: 640, borderRadius: 30, background: '#0e0c16', border: `3px solid ${T.cyan}`, transform: `translateX(${glitch}px)`}}>
          <div style={{padding: '20px 30px', fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: T.cyan}}>AI MEMORIAL · trained on messages + voice</div>
          {[['Hi sweetheart. How was your day?', true], ['…Mom?', false]].map(([m, them], i) => <div key={i} style={{margin: '24px 30px', display: 'flex', justifyContent: them ? 'flex-start' : 'flex-end', opacity: ramp(f, P(L, 'n07', 0.25 + i * 0.2), P(L, 'n07', 0.3 + i * 0.2))}}><div style={{maxWidth: 520, padding: '18px 26px', borderRadius: 22, background: them ? '#2a2a3a' : T.cyan, color: them ? T.text : '#05080f', fontFamily: F.body, fontWeight: 700, fontSize: 32}}>{m as string}</div></div>)}
        </div>
        <Appear at={P(L, 'n07', 0.6)}><Chip x={250} y={860} text="comforting to some" color={T.green} size={28} /></Appear>
        <Appear at={P(L, 'n07', 0.75)}><Chip x={1300} y={860} text="deeply unsettling to others" color="#e9899a" size={28} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: tier}}>
        {['BASIC', 'PREMIUM'].map((t, i) => <div key={t} style={{position: 'absolute', left: 360 + i * 640, top: 300, width: 560, height: 420, borderRadius: 24, background: 'rgba(8,12,22,0.9)', border: `${i ? 4 : 2}px solid ${i ? T.gold : 'rgba(255,255,255,0.3)'}`, textAlign: 'center', opacity: ramp(f, P(L, 'n08', 0.2 + i * 0.25), P(L, 'n08', 0.3 + i * 0.25))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: i ? T.gold : T.text, marginTop: 60}}>{t}</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.muted, marginTop: 40}}>{i ? 'HD stream · AI avatar · forever page' : 'stream · memorial page'}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 72, color: i ? T.gold : T.text, marginTop: 40}}>{i ? '$$$' : '$'}</div></div>)}
        <Statement text="Just like caskets." at={A(L, 'n08', 0)} y={120} size={60} hi={['caskets.']} />
      </div>
    </AbsoluteFill>
  );
};

export const Transparent: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ftc = ramp(f, A(L, 'n11', -4), A(L, 'n11', 10)); const room = ramp(f, A(L, 'n12', -4), A(L, 'n12', 14));
  const rows: [string, string][] = [['Direct cremation', '$1,295'], ['Basic services', '$2,195'], ['Viewing', '$450'], ['Hearse', '$350'], ['Casket (from)', '$995']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - room}}>
        <DarkBg tint="30,70,90" seed="trn" />
        <Statement text="Prices are becoming visible." at={A(L, 'n09', 2)} y={110} size={64} hi={['visible.']} hiColor={T.green} />
        <div style={{position: 'absolute', left: 260, top: 260, width: 900, height: 620, borderRadius: 20, background: '#f4f6fa', border: '6px solid #2a2e3a', boxShadow: '0 30px 80px rgba(0,0,0,0.5)'}}>
          <div style={{height: 54, background: '#2a2e3a', display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px'}}>{['#e9899a', '#f2b84b', '#7fbf7a'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}<div style={{marginLeft: 20, padding: '6px 18px', borderRadius: 8, background: '#3e4454', fontFamily: F.mono, fontSize: 20, color: '#c6d0de'}}>funeralhome.example / prices</div></div>
          <div style={{padding: '24px 40px', fontFamily: F.head, fontWeight: 900, fontSize: 36, color: INK}}>Our prices <span style={{fontSize: 22, color: '#5a8a5a'}}>· posted online</span></div>
          {rows.map(([t, v], i) => <div key={t} style={{display: 'flex', justifyContent: 'space-between', margin: '0 40px', padding: '14px 0', borderBottom: '1px solid #d8dce4', fontFamily: F.head, fontWeight: 800, fontSize: 32, color: INK, opacity: ramp(f, P(L, 'n10', 0.1 + i * 0.12), P(L, 'n10', 0.16 + i * 0.12))}}><span>{t}</span><span style={{color: '#2a6a3a'}}>{v}</span></div>)}
        </div>
        <div style={{position: 'absolute', left: 1220, top: 300, width: 600}}>{['comparison sites', 'direct cremation companies', 'consumer groups'].map((t, i) => <div key={t} style={{marginBottom: 16, padding: '12px 22px', borderRadius: 12, background: 'rgba(8,12,22,0.88)', border: `2px solid ${T.green}`, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, opacity: ramp(f, P(L, 'n10', 0.1 + i * 0.15), P(L, 'n10', 0.18 + i * 0.15))}}>{t}</div>)}
          <div style={{marginTop: 30, padding: '18px 24px', borderRadius: 14, background: 'rgba(8,12,22,0.92)', border: `2px solid ${T.gold}`, opacity: ftc}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: T.gold}}>FTC · UNDER CONSIDERATION</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text, marginTop: 6}}>Funeral Rule update: prices posted online</div></div></div>
        <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative price page · FTC Funeral Rule review (proposed amendments)</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: room}}>
        <Depth ks={[[A(L, 'n12', 0), 960, 560, 1.0], [d, 960, 600, 1.12]]} dof={3} layers={[
          {depth: 0.15, node: <><Room wall="#4a3a40" wall2="#2a2026" floor="#2e2220" fy={780} wainscot="#3a2a30" /><Beams x={300} o={0.16} /></>},
          {depth: 1, node: <><Person x={640} y={980} s={0.5} look={MARIA_BLACK} pose="down" mouth="flat" brow="worry" seed={91} /><Svg><rect x={400} y={720} width={1120} height={30} rx={8} fill="#5a3a26" stroke={INK} strokeWidth={6} /><g transform="translate(1080,690) rotate(-5)"><rect x={-90} y={-50} width={180} height={100} fill={P5.paper} stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.red}>$ ?</text></g></Svg></>},
        ]} />
        <div style={{position: 'absolute', inset: 0, background: 'rgba(5,6,10,0.45)'}} />
        <Statement text="Families didn't know the price until they were already sitting in the room." at={A(L, 'n12', 8)} y={150} size={54} w={1500} hi={['already']} hiColor="#e9899a" />
      </div>
    </AbsoluteFill>
  );
};

// ================================================================ CHAPTER 13 – the final price
const COWORKER = (i: number) => ({...WALTER_BUS, old: false, glasses: false, mustache: i % 2 === 0, hairColor: '#2f4466', skin: ['#e6b08c', '#c98e66', '#8a5a3a', '#f0c3a0'][i % 4]});

export const Service: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const poem = ramp(f, A(L, 'o02', 0), A(L, 'o02', 10)); const basket = pop(f, P(L, 'o02', 0.55), 18);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 600, 1.05], [A(L, 'o02', 0), 900, 580, 1.15], [d, 1000, 600, 1.22]]} dof={2.5} layers={[
        {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#bcd4ec 0%,#eef2f4 60%)'}} />},
        {depth: 0.25, node: <Svg><path d="M 0 640 Q 480 590 960 630 T 1920 610 L 1920 1080 L 0 1080 Z" fill="#9ab08a" /><path d={`M 0 700 Q 600 ${680 + Math.sin(f / 30) * 5} 1200 700 T 1920 690 L 1920 720 Q 1300 740 900 725 T 0 730 Z`} fill="#a8c4d8" /></Svg>, blur: 2},
        {depth: 0.55, node: <Svg>{Array.from({length: 18}).map((_, i) => { const x = 400 + i * 80 + random('sv' + i) * 20; const bus = i >= 13; return <g key={i} transform={`translate(${x},${800 + (i % 2) * 14})`}><circle cx={0} cy={-90} r={20} fill={['#e6b08c', '#c98e66', '#8a5a3a', '#f0c3a0'][i % 4]} />{bus && <path d="M -22 -100 Q 0 -126 22 -100 L 30 -100 L 30 -94 L -22 -94 Z" fill="#2f4466" />}<rect x={-24} y={-70} width={48} height={74} rx={14} fill={bus ? '#5e7fb0' : '#2a2a34'} /></g>; })}</Svg>, blur: 0.8},
        {depth: 1, node: <><Svg><rect x={0} y={940} width={1920} height={140} fill="#6a8a54" /><Casket x={1220} y={930} s={0.85} c="#8fb4dc" trim="#d8dde6" /><Wreath x={1520} y={820} s={0.7} /><Lily x={860} y={940} s={1.2} />
          <g opacity={basket} transform={`translate(1660,${960 - basket * 10})`}><path d="M -70 0 L -56 -60 L 56 -60 L 70 0 Z" fill="#b08040" stroke={INK} strokeWidth={5} /><path d="M -50 -60 Q 0 -130 50 -60" fill="none" stroke="#8a6030" strokeWidth={7} /><Tomato x={0} y={-64} s={0.7} n={5} /></g></Svg>
          <Person x={720} y={1060} s={0.46} look={LEO_BLACK} pose={poem > 0 ? 'hold' : 'down'} mouth={poem > 0 && Math.floor(f / 6) % 2 === 0 ? 'o' : 'flat'} seed={101} prop={poem > 0 ? <rect x={-40} y={-30} width={80} height={56} fill={P5.paper} stroke={INK} strokeWidth={4} /> : undefined} />
          <Person x={520} y={1060} s={0.46} look={MARIA_BLACK} pose="down" mouth="flat" brow="worry" seed={102} /></>},
      ]} />
      <Lower at={A(L, 'o01', 4)} out={A(L, 'o02', -4)} kicker="chapter thirteen" text="A cold, bright Saturday · 40 people" color="#3a6a9a" x={110} y={120} />
      <Appear at={P(L, 'o01', 0.6)} out={A(L, 'o02', -2)}><div style={{position: 'absolute', left: 1360, top: 380, fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#2f4466'}}>his bus route coworkers ↓</div></Appear>
      <NameTag x={600} y={560} at={A(L, 'o02', 2)} out={P(L, 'o02', 0.55)} name="Leo reads a poem" color="#e8a060" />
      <NameTag x={1400} y={600} at={P(L, 'o02', 0.6)} name="tomatoes from Walter's garden" color={T.red} />
    </AbsoluteFill>
  );
};

export const Final: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fold = ramp(f, A(L, 'o05', -4), A(L, 'o05', 12));
  const rows: BillRow[] = [
    {label: 'Funeral home services', value: '$5,700', at: P(L, 'o04', 0.05)},
    {label: 'Casket (soft blue steel)', value: '$2,600', at: P(L, 'o04', 0.25)},
    {label: 'Plot · opening · vault · headstone', value: '$7,400', at: P(L, 'o04', 0.45)},
    {label: 'Flowers · obituary', value: '$480', at: P(L, 'o04', 0.8)},
  ];
  const run = rows.filter((r) => f >= r.at + 6).reduce((s, r) => s + parseInt(r.value.replace(/[$,]/g, '')), 0);
  const cover = ramp(f, P(L, 'o05', 0.1), P(L, 'o05', 0.45), easeOut) * 0.41;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 40% 45%, #2a2030 0%, #0a0810 80%)'}} />
      <Receipt x={180} y={140} w={820} rows={rows} title="WALTER HALE · FINAL STATEMENT" total={{label: 'TOTAL', value: '$16,180', at: B(L, 'o04', -10)}} rot={-1.5} />
      <div style={{position: 'absolute', left: 1120, top: 160, width: 700}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>WALTER'S GOODBYE</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text}}>${commas(f < A(L, 'o04', 0) ? Math.round(16180 * ramp(f, A(L, 'o03', 4), P(L, 'o03', 0.9))) : run || 16180)}</div>
      </div>
      <div style={{position: 'absolute', left: 1120, top: 460, width: 700, opacity: fold}}>
        <div style={{height: 70, borderRadius: 14, background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.25)', overflow: 'hidden', position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${cover * 100}%`, background: T.gold}} />
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: INK}}>folder ≈ {Math.round(cover * 100)}%</div></div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.text, marginTop: 20}}>Maria paid the rest over the next year.</div>
        <svg width="700" height="420"><Folder x={260} y={260} s={0.9} open={0.6} /></svg>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Fictional family · typical US prices</div>
    </AbsoluteFill>
  );
};

export const Lifetime: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bills: [string, string][] = [['Hospital birth', '👶'], ['Diapers', '◌'], ['School supplies', '✎'], ['First car', '🚗'], ['Rent', '⌂'], ['Wedding', '♥'], ['Mortgage', '⌂'], ['Medicine', '✚']];
  const prog = ramp(f, P(L, 'o06', 0.05), B(L, 'o06', -6));
  const last = ramp(f, A(L, 'o07', 0), P(L, 'o07', 0.8));
  const cam = prog * 1500 + last * 300;
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,60" grid={false} seed="lif" />
      <div style={{position: 'absolute', left: 0, top: 0, width: 4000, height: 1080, transform: `translateX(${-cam}px)`}}>
        <svg width="4000" height="1080" style={{position: 'absolute'}}><line x1={300} y1={700} x2={3600} y2={700} stroke="rgba(255,255,255,0.25)" strokeWidth={6} /><line x1={300} y1={700} x2={300 + prog * 2600 + last * 700} y2={700} stroke={T.gold} strokeWidth={8} /></svg>
        {bills.map(([t, ic], i) => { const at = P(L, 'o06', 0.08 + i * 0.11); const k = pop(f, at, 14); if (f < at) return null; return <div key={t} style={{position: 'absolute', left: 300 + i * 330, top: 360 + (i % 2) * 60, width: 260, padding: '18px 14px', borderRadius: 10, background: P5.paper, transform: `rotate(${(i % 2 ? 3 : -3)}deg) translateY(${(1 - k) * -60}px)`, opacity: k, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
          <div style={{fontSize: 44, color: INK}}>{ic}</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 28, color: INK}}>{t}</div><div style={{height: 6, margin: '10px 30px 0', background: '#c8bea8'}} /><div style={{fontFamily: F.mono, fontSize: 22, color: '#8a3a3a', marginTop: 8}}>PAID</div></div>; })}
        {last > 0 && <div style={{position: 'absolute', left: 300 + 8 * 330 + 200, top: 300, width: 320, padding: '26px 20px', borderRadius: 10, background: '#16141c', border: `3px solid ${T.gold}`, opacity: last, transform: `scale(${0.8 + 0.2 * last})`, textAlign: 'center', boxShadow: '0 0 60px rgba(242,184,75,0.3)'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 4, color: T.gold}}>ONE MORE INVOICE</div><svg width="200" height="140"><Casket x={100} y={120} s={0.35} c="#2a2a34" /></svg></div>}
      </div>
      <Lower at={A(L, 'o06', 2)} kicker="a lifetime of bills" text="You pay to live" color={T.gold} x={110} y={120} />
    </AbsoluteFill>
  );
};

export const Balance: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const yes = ramp(f, A(L, 'o09', -4), A(L, 'o09', 10)); const rare = ramp(f, A(L, 'o10', -4), A(L, 'o10', 10)); const scale = ramp(f, A(L, 'o11', -4), A(L, 'o11', 12));
  return (
    <AbsoluteFill>
      <DarkBg tint="50,40,70" seed="bal" />
      <Statement text="Does the funeral industry profit from death?" at={A(L, 'o08', 2)} out={A(L, 'o09', -4)} y={380} size={70} w={1500} />
      <div style={{position: 'absolute', inset: 0, opacity: yes * (1 - rare)}}>
        <div style={{position: 'absolute', left: 110, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.gold}}>Yes.<div style={{fontSize: 52, color: T.text}}>It's a business.</div></div>
        <Depth ks={[[A(L, 'o09', 0), 1300, 560, 1.0], [A(L, 'o10', 0), 1300, 560, 1.08]]} layers={[{depth: 1, node: <><Svg><NightSkyRect /><rect x={1000} y={300} width={620} height={480} rx={12} fill="#1a1824" stroke={INK} strokeWidth={6} /><rect x={1040} y={340} width={540} height={300} fill="#2a2838" /><text x={1310} y={720} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill={T.gold}>03:14</text></Svg>
          <Person x={1300} y={1020} s={0.48} look={DIRECTOR} pose="type" mouth="flat" seed={111} /></>}]} />
        <Appear at={P(L, 'o09', 0.4)}><div style={{position: 'absolute', left: 110, top: 520, width: 760, fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.text}}>Most of the people in it work hard, at strange hours, doing a job most of us could never do.</div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: rare * (1 - scale)}}>
        {['compare', 'negotiate', 'know their rights'].map((t, i) => <div key={t} style={{position: 'absolute', left: 200 + i * 540, top: 400, width: 480, textAlign: 'center', opacity: ramp(f, P(L, 'o10', 0.2 + i * 0.2), P(L, 'o10', 0.28 + i * 0.2))}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.muted}}>customers rarely</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: '#e9899a'}}>{t}</div></div>)}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: scale}}>
        <Svg><g transform="translate(960,360)"><rect x={-10} y={0} width={20} height={420} fill="#8a7a5a" /><g transform={`rotate(${-8 * Math.sin(f / 30)})`}><rect x={-460} y={-10} width={920} height={20} rx={10} fill="#b8a06a" stroke={INK} strokeWidth={4} /></g></g></Svg>
        <div style={{position: 'absolute', left: 260, top: 540, width: 500, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.green}}>a fair price</div>
        <div style={{position: 'absolute', left: 1160, top: 540, width: 500, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.red}}>an expensive one</div>
        <Statement text="The difference is what you know." at={P(L, 'o11', 0.3)} y={150} size={60} hi={['know.']} />
      </div>
    </AbsoluteFill>
  );
};
const NightSkyRect: React.FC = () => <rect x={0} y={0} width={1920} height={1080} fill="rgba(0,0,0,0)" />;

export const Rights: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const gift = ramp(f, A(L, 'o13', -4), A(L, 'o13', 12));
  const list: [string, string][] = [['Ask for the itemized price list', T.gold], ['Compare at least two funeral homes, even by phone', T.cyan], ['You can buy a casket elsewhere', T.green], ['Talk about your wishes before you need to', '#e9899a']];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,60" seed="rgt" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - gift}}>
        <div style={{position: 'absolute', left: 110, top: 120, fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: T.muted}}>WHAT FAMILIES CAN DO</div>
        {list.map(([t, c], k) => { const at = P(L, 'o12', 0.04 + k * 0.23); const s = ramp(f, at, at + 14, easeOut); return <div key={t} style={{position: 'absolute', left: 110, top: 220 + k * 180, width: 1700, display: 'flex', alignItems: 'center', gap: 30, opacity: s, transform: `translateX(${(1 - s) * 40}px)`}}>
          <div style={{width: 90, height: 90, borderRadius: 20, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: '#05080f'}}>{k + 1}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>{t}</div></div>; })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: gift}}>
        <Svg><Folder x={960} y={640} s={1.5} text="Our wishes." text2="So you don't have to guess." open={ramp(f, P(L, 'o13', 0.5), P(L, 'o13', 0.75))} rot={-2} /></Svg>
        <Statement text="The kindest gift might not be an expensive funeral." at={A(L, 'o13', 4)} y={150} size={56} w={1600} color={T.muted} />
        <Appear at={P(L, 'o13', 0.6)}><div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.gold}}>It might be a plan.</div></Appear>
      </div>
      <Src at={A(L, 'o12', 8)} text="FTC Funeral Rule & “Shopping for Funeral Services”" />
    </AbsoluteFill>
  );
};

export const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const l2 = ramp(f, A(L, 'o15', -2), A(L, 'o15', 14));
  return (
    <AbsoluteFill style={{background: '#050508'}}>
      <LightPool x={960} y={720} r={380} color="255,200,130" o={0.35} flicker={0.25} />
      <Svg><Candle x={960} y={880} s={2.2} seed={9} /></Svg>
      <Statement text="Throughout your life, you pay to live." at={A(L, 'o14', 0)} y={200} size={72} w={1600} />
      <div style={{position: 'absolute', left: 160, right: 160, top: 360, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text, lineHeight: 1.2, opacity: l2}}>And when your life finally ends, someone may still have <span style={{color: T.gold}}>one last bill</span> to pay.</div>
    </AbsoluteFill>
  );
};

export const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, 0, 20); const btn = pop(f, P(L, 'o16', 0.35), 14);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,60" seed="ou" />
      <FinnSuit x={560} y={1020} s={0.86} pose="cup" mouth="frown" brow="raise" look={0.4} />
      <div style={{position: 'absolute', left: 900, top: 300, opacity: t}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 4}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', marginTop: 14}}>money stories hiding in plain sight</div>
        <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 16, background: '#e62117', opacity: btn, transform: `scale(${0.7 + 0.3 * easeOutBack(btn)})`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 2, boxShadow: '0 20px 40px rgba(230,33,23,0.35)'}}>
          <svg width={52} height={38}><rect width={52} height={38} rx={10} fill="#fff" /><path d="M 20 10 L 36 19 L 20 28 Z" fill="#e62117" /></svg>SUBSCRIBE</div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES5: Record<string, React.FC<SP>> = {map: MapScene, uk: UK, japan: Japan, ghana: Ghana, toraja: Toraja, lesson: Lesson, green: Green, compost: Compost, digital: Digital, transparent: Transparent, service: Service, final: Final, lifetime: Lifetime, balance: Balance, rights: Rights, end: End, outro: Outro};
