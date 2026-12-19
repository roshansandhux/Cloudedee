// doc05 chapter 8 (Psychology of Grief and Spending) + 9 (Corporations) + 10 (Life Insurance and Prepaid Funerals).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FlatMap} from '../../doc/Globe';
import {Svg, Skyline, Coin, pop} from '../../doc/ins';
import {Depth, ZoomInto, ZoomFrom, IconGrid, PulseRing, LightPool, Hush} from '../../doc/cine';
import {P5, Casket, Tag, FuneralHome, Hearse, Lily, Urn, Folder, Room, Beams, WALTER, MARIA, MARIA_BLACK, DIRECTOR, SALESMAN, INK, sh} from '../../doc/fun';
import {SP, A, B, P, Big, Lower, Src, io, Card, NameTag} from './common';

const Box: React.FC<{x: number; y: number; w: number; at: number; c?: string; children: React.ReactNode; out?: number; size?: number}> = ({x, y, w, at, c = T.gold, children, out, size = 32}) => {
  const f = useCurrentFrame(); const k = pop(f, at, 14) * (out !== undefined ? 1 - ramp(f, out, out + 12) : 1); if (f < at || k <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, padding: '16px 24px', borderRadius: 14, background: 'rgba(8,12,22,0.88)', border: `2px solid ${c}`, fontFamily: F.head, fontWeight: 800, fontSize: size, color: T.text, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>{children}</div>;
};

// ================================================================ CHAPTER 8 – psychology
// ---------------------------------------------------------------- MIND: how you normally buy
export const Mind: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const away = ramp(f, A(L, 'h03', 0), A(L, 'h03', 16));
  const habits = ['compare prices', 'read reviews', 'wait a few days', 'walk away'];
  const icons = ['car', 'sofa', 'phone'];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgb(${226 - away * 210},${232 - away * 220},${238 - away * 222}) 0%, rgb(${200 - away * 190},${210 - away * 200},${220 - away * 205}) 100%)`}} />
      <Svg>{icons.map((ic, i) => { const at = P(L, 'h01', 0.4 + i * 0.15); const k = pop(f, at, 16); const fall = away * (300 + i * 80); return <g key={ic} opacity={k * (1 - away)} transform={`translate(${380 + i * 380},${380 + fall}) rotate(${away * (i - 1) * 25}) scale(${0.7 + 0.3 * k})`}>
        {ic === 'car' && <g><rect x={-130} y={-40} width={260} height={70} rx={24} fill="#5a8ad0" stroke={INK} strokeWidth={6} /><path d="M -80 -40 L -50 -90 L 60 -90 L 90 -40 Z" fill="#7aa6e0" stroke={INK} strokeWidth={6} /><circle cx={-70} cy={34} r={26} fill={INK} /><circle cx={70} cy={34} r={26} fill={INK} /></g>}
        {ic === 'sofa' && <g><rect x={-130} y={-60} width={260} height={70} rx={20} fill="#c0744a" stroke={INK} strokeWidth={6} /><rect x={-150} y={-20} width={300} height={60} rx={18} fill="#d0845a" stroke={INK} strokeWidth={6} /></g>}
        {ic === 'phone' && <g><rect x={-55} y={-100} width={110} height={190} rx={18} fill="#2a2a34" stroke={INK} strokeWidth={6} /><rect x={-44} y={-84} width={88} height={150} rx={8} fill="#8fd0ff" /></g>}
        <text x={0} y={120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={INK}>{['A car.', 'A sofa.', 'A phone.'][i]}</text></g>; })}</Svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 22}}>
        {habits.map((h, i) => { const at = P(L, 'h02', 0.05 + i * 0.22); const k = pop(f, at, 14); const st = ramp(f, A(L, 'h03', 4 + i * 5), A(L, 'h03', 12 + i * 5)); return <div key={h} style={{position: 'relative', padding: '16px 28px', borderRadius: 14, background: '#ffffff', border: `3px solid ${INK}`, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: INK, opacity: f < at ? 0 : k * (1 - st * 0.65), transform: `translateY(${st * 30}px)`}}>✓ {h}
          <div style={{position: 'absolute', left: 10, right: 10, top: '50%', height: 6, background: T.red, transform: `scaleX(${st})`, transformOrigin: 'left'}} /></div>; })}
      </div>
      <Statement text="Now take all of that away." at={P(L, 'h03', 0.3)} y={300} size={84} color={T.text} hi={['away.']} hiColor="#e9899a" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PRESSURE: four forces
export const Pressure: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const forces: [string, string, string, number, string][] = [
    ['TIME', 'the funeral is within days', '#9aa8ff', A(L, 'h05', 0), 'clock'],
    ['NO EXPERIENCE', 'only a few funerals in a lifetime', '#e0b070', A(L, 'h06', 0), 'count'],
    ['NO COMPARISON', 'few call a second funeral home', T.cyan, A(L, 'h07', 0), 'phone'],
    ['EMOTION', 'grief · exhaustion · guilt', '#e9899a', A(L, 'h08', 0), 'heart'],
  ];
  const phoneNote = ramp(f, P(L, 'h07', 0.5), P(L, 'h07', 0.6));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,30,50" seed="prs" />
      <Statement text="Almost every condition that makes people spend more." at={A(L, 'h04', 2)} y={150} size={46} w={1600} hi={['spend', 'more.']} hiColor={T.gold} />
      {forces.map(([t, s, c, at, ic], i) => { const k = pop(f, at, 18); if (f < at) return null; const x = 170 + (i % 2) * 800, y = 290 + Math.floor(i / 2) * 360; const lvl = ramp(f, at + 6, at + 50, easeOut);
        return <div key={t} style={{position: 'absolute', left: x, top: y, width: 760, height: 330, borderRadius: 22, background: 'rgba(8,10,20,0.85)', border: `2px solid ${c}`, opacity: k, transform: `scale(${0.85 + 0.15 * k})`}}>
          <svg width="300" height="330" style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(150,170)">
            <path d="M -110 40 A 120 120 0 0 1 110 40" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={22} strokeLinecap="round" />
            <path d="M -110 40 A 120 120 0 0 1 110 40" fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeDasharray={400} strokeDashoffset={400 * (1 - lvl * 0.92)} />
            <g transform={`rotate(${-110 + lvl * 200})`}><line x1={0} y1={0} x2={0} y2={-90} stroke={T.text} strokeWidth={6} strokeLinecap="round" /></g><circle r={12} fill={T.text} />
            {ic === 'clock' && <text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={c}>{Math.max(1, Math.round(7 - lvl * 5))} days</text>}
            {ic === 'count' && <text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={c}>1 · 2 · 3?</text>}
            {ic === 'phone' && <text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={c}>1 call</text>}
            {ic === 'heart' && <text y={116} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={c} transform={`scale(${1 + 0.08 * Math.sin(f / 4)})`}>♥</text>}
          </g></svg>
          <div style={{position: 'absolute', left: 300, top: 90, width: 430}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: c}}>{t}</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 30, color: T.text, marginTop: 8}}>{s}</div>
            {ic === 'phone' && <div style={{marginTop: 14, fontFamily: F.head, fontWeight: 800, fontSize: 22, color: T.gold, opacity: phoneNote}}>prices by phone: required by law</div>}</div>
        </div>; })}
      <Src at={A(L, 'h07', 8)} text="FTC Funeral Rule: prices must be given over the phone on request" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GUILT: the price is not the love
export const Guilt: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tip = ramp(f, A(L, 'h10', 0), P(L, 'h10', 0.6), easeOut) - ramp(f, A(L, 'h11', 0), P(L, 'h11', 0.4), easeOut) * 1.0;
  const ang = tip * 16;
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [d, 960, 520, 1.12]]} dof={3} layers={[
        {depth: 0.15, node: <><AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 50% 40%, #3a2a36, #0a080c 85%)'}} /><Beams x={960} o={0.14} /></>},
        {depth: 1, node: <Svg><g transform="translate(960,420)">
          <rect x={-12} y={0} width={24} height={480} fill="#8a7a5a" stroke={INK} strokeWidth={5} /><path d="M -110 480 L 110 480 L 70 440 L -70 440 Z" fill="#8a7a5a" stroke={INK} strokeWidth={5} />
          <g transform={`rotate(${ang})`}>
            <rect x={-420} y={-10} width={840} height={20} rx={10} fill="#b8a06a" stroke={INK} strokeWidth={5} />
            <g transform={`translate(-400,0) rotate(${-ang})`}><line x1={0} y1={0} x2={-80} y2={160} stroke={INK} strokeWidth={3} /><line x1={0} y1={0} x2={80} y2={160} stroke={INK} strokeWidth={3} /><path d="M -110 160 Q 0 220 110 160 Z" fill="#8a7a5a" stroke={INK} strokeWidth={5} /><g transform="translate(0,150)"><Tag x={0} y={-40} text="PRICE" s={1.1} rot={-4} /></g></g>
            <g transform={`translate(400,0) rotate(${-ang})`}><line x1={0} y1={0} x2={-80} y2={160} stroke={INK} strokeWidth={3} /><line x1={0} y1={0} x2={80} y2={160} stroke={INK} strokeWidth={3} /><path d="M -110 160 Q 0 220 110 160 Z" fill="#8a7a5a" stroke={INK} strokeWidth={5} /><text x={0} y={140} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill="#e9899a">♥</text></g>
          </g></g></Svg>},
      ]} />
      <Statement text="Nobody wants to choose the cheapest option for someone they loved." at={A(L, 'h09', 4)} out={A(L, 'h10', -4)} y={150} size={52} w={1600} hi={['cheapest']} hiColor="#e9899a" />
      <Appear at={P(L, 'h10', 0.35)} out={A(L, 'h11', -4)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>As if the price measured <span style={{color: '#e9899a'}}>how much you cared.</span></div></Appear>
      <Appear at={A(L, 'h11', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.gold}}>It doesn't.</div></Appear>
      <Appear at={P(L, 'h11', 0.5)}><div style={{position: 'absolute', left: 0, right: 0, top: 940, textAlign: 'center', fontFamily: F.head, fontWeight: 700, fontSize: 34, color: T.muted}}>but in that room, it can feel that way</div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ANCHOR: anchoring, good-better-best, bundles
export const Anchor: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a1 = ramp(f, A(L, 'h13', -4), A(L, 'h13', 10)); const gbb = ramp(f, A(L, 'h14', -4), A(L, 'h14', 10)); const bun = ramp(f, A(L, 'h15', -4), A(L, 'h15', 10));
  const second = ramp(f, P(L, 'h13', 0.4), P(L, 'h13', 0.5)); const shrink = ramp(f, P(L, 'h13', 0.55), P(L, 'h13', 0.8), easeOut);
  const removed = ramp(f, P(L, 'h15', 0.45), P(L, 'h15', 0.7), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,40" seed="anc" />
      <Appear at={A(L, 'h12', 2)} out={A(L, 'h13', -4)}><div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>Sales techniques can make it stronger<div style={{fontSize: 34, color: T.muted, marginTop: 14}}>even when nobody means to manipulate anyone</div></div></Appear>
      <div style={{position: 'absolute', inset: 0, opacity: a1 * (1 - gbb)}}>
        <Svg>
          <g transform={`translate(${620},${640}) scale(${1.25 - shrink * 0.15})`}><Casket x={0} y={0} s={0.95} c={P5.mahog} wood trim={P5.brass} glow={1} /><Tag x={220} y={60} text="$9,000" s={1.3} rot={-6} /></g>
          <g opacity={second} transform={`translate(1360,640) scale(${0.8 + shrink * 0.12})`}><Casket x={0} y={0} s={0.8} c={P5.steel} trim={P5.brass} /><Tag x={180} y={50} text="$3,000" s={1.1} rot={5} /></g>
        </Svg>
        <Appear at={P(L, 'h13', 0.55)}><div style={{position: 'absolute', left: 1200, top: 260, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.green}}>“modest”?</div></Appear>
        <Chip x={110} y={150} text="ANCHORING" color={T.gold} size={34} o={ramp(f, P(L, 'h13', 0.75), P(L, 'h13', 0.85))} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: gbb * (1 - bun)}}>
        {['GOOD', 'BETTER', 'BEST'].map((t, i) => { const mid = i === 1; const glow = mid ? ramp(f, P(L, 'h14', 0.55), P(L, 'h14', 0.7)) : 0; return (
          <div key={t} style={{position: 'absolute', left: 230 + i * 500, top: 260 - glow * 30, width: 440, height: 520, borderRadius: 24, background: 'rgba(10,12,22,0.9)', border: `${mid ? 4 : 2}px solid ${mid ? T.gold : 'rgba(255,255,255,0.25)'}`, boxShadow: glow ? `0 0 ${60 * glow}px rgba(242,184,75,0.5)` : undefined, textAlign: 'center', opacity: ramp(f, P(L, 'h14', 0.05 + i * 0.12), P(L, 'h14', 0.12 + i * 0.12))}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 56, color: mid ? T.gold : T.text, marginTop: 40}}>{t}</div>
            <svg width="440" height="260"><Casket x={220} y={220} s={0.55 + i * 0.07} c={[P5.steel, P5.blue, P5.mahog][i]} wood={i === 2} /></svg>
            {mid && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, opacity: glow}}>“just to feel safe”</div>}</div>); })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: bun}}>
        <div style={{position: 'absolute', left: 560, top: 170, width: 800, padding: '26px 40px', borderRadius: 20, background: 'rgba(10,12,22,0.92)', border: `3px solid ${T.gold}`}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.gold, textAlign: 'center'}}>“EVERYTHING INCLUDED” PACKAGE</div>
          {['Viewing', 'Ceremony', 'Hearse', 'Limousine', 'Memorial cards', 'Flowers'].map((it, i) => { const isR = i === 3; return (
            <div key={it} style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.text, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', opacity: isR ? 1 - removed * 0.85 : 1, transform: isR ? `translateX(${removed * 420}px)` : undefined}}>✓ {it}{isR && removed > 0.3 && <span style={{color: '#e9899a', marginLeft: 20, fontSize: 26}}>remove?</span>}</div>); })}
        </div>
        <Appear at={P(L, 'h15', 0.7)}><div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#e9899a'}}>…feels like removing a piece of respect</div></Appear>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SWEEP: the FTC undercover calls (2023)
export const Sweep: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const bad = ramp(f, A(L, 'h17', 0), P(L, 'h17', 0.4)); const lie = ramp(f, P(L, 'h17', 0.5), P(L, 'h17', 0.62));
  const truth = ramp(f, A(L, 'h18', -4), A(L, 'h18', 10)); const honest = ramp(f, A(L, 'h19', -4), A(L, 'h19', 12)); const merge = ramp(f, A(L, 'h21', -4), A(L, 'h21', 12));
  const N = 250; const badSet = new Set(Array.from({length: 39}).map((_, i) => Math.floor(random('sw' + i) * N)));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,90" seed="swp" />
      <div style={{position: 'absolute', inset: 0, opacity: (1 - truth) * (1 - honest)}}>
        <Svg><IconGrid x={150} y={300} cols={25} n={N} gap={44} lit={N} at={P(L, 'h16', 0.4)} dur={60} icon={(x, y, on, i, t) => { const isBad = badSet.has(i) && bad > random('swb' + i); return <g key={i} transform={`translate(${x},${y})`} opacity={t}><rect x={-12} y={-18} width={24} height={36} rx={5} fill={isBad ? T.red : on ? '#8fb8e0' : '#2a3a50'} stroke={INK} strokeWidth={2} /></g>; }} /></Svg>
        <div style={{position: 'absolute', left: 150, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.text}}>250+ <span style={{fontSize: 34, color: T.muted}}>undercover calls · FTC · 2023</span></div>
        <div style={{position: 'absolute', left: 1320, top: 720, opacity: bad, fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.red}}>39<div style={{fontSize: 30, color: T.text}}>calls with violations</div></div>
        <Box x={150} y={760} w={1000} at={P(L, 'h17', 0.5)} c={T.red} size={36}>“Local law <i>requires</i> embalming.”</Box>
        <Stamp x={800} y={800} at={P(L, 'h17', 0.8)} text="FALSE" color={T.red} rot={-10} size={80} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: truth * (1 - honest)}}>
        <Statement text="No state law requires routine embalming for every death." at={A(L, 'h18', 2)} y={380} size={64} w={1500} hi={['No']} hiColor={T.green} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: honest * (1 - merge)}}>
        <Depth ks={[[A(L, 'h19', 0), 960, 560, 1.0], [A(L, 'h21', 0), 960, 560, 1.1]]} dof={2} layers={[
          {depth: 0.15, node: <><Room wall="#3a3440" wall2="#201c26" floor="#2a2422" fy={820} /><Beams x={1300} o={0.16} /></>},
          {depth: 1, node: <><Person x={700} y={1000} s={0.52} look={DIRECTOR} pose="hold" mouth="flat" seed={41} /><Svg><LightPoolSvg x={700} y={560} /></Svg></>},
        ]} />
        <Box x={1100} y={260} w={700} at={A(L, 'h19', 4)} c={T.green}>Most funeral directors are honest people doing a hard job.</Box>
        <Box x={1100} y={500} w={700} at={A(L, 'h20', 2)} c="#e9899a">But a small push at the wrong moment can cost a family <span style={{color: T.gold}}>thousands.</span></Box>
        <Src at={A(L, 'h16', 8)} text="FTC press release, 2023 funeral home sweep; state embalming laws" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: merge}}>
        <AbsoluteFill style={{background: '#07080d'}} />
        <Svg>{Array.from({length: 30}).map((_, i) => { const x0 = 160 + (i % 10) * 160, y0 = 300 + Math.floor(i / 10) * 200; const m = ramp(f, P(L, 'h21', 0.2 + random('mg' + i) * 0.5), P(L, 'h21', 0.3 + random('mg' + i) * 0.5)); const c = i % 3 === 0 ? '#7fbf7a' : '#9aa8ff';
          return <g key={i}><line x1={x0} y1={y0} x2={960} y2={300 + 200} stroke={T.gold} strokeWidth={2} opacity={m * 0.5} /><circle cx={x0} cy={y0} r={22} fill={m > 0.5 ? T.gold : c} stroke={INK} strokeWidth={3} /></g>; })}
          <circle cx={960} cy={500} r={40 * ramp(f, P(L, 'h21', 0.5), P(L, 'h21', 0.7))} fill={T.gold} /></Svg>
        <Statement text="The same few companies." at={P(L, 'h21', 0.55)} y={820} size={60} hi={['few']} />
      </div>
    </AbsoluteFill>
  );
};
const LightPoolSvg: React.FC<{x: number; y: number}> = ({x, y}) => <ellipse cx={x} cy={y} rx={260} ry={320} fill="rgba(255,220,170,0.06)" />;

// ================================================================ CHAPTER 9 – corporations
// ---------------------------------------------------------------- STREET: same name on the sign for 60 years
export const Street: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const q = ramp(f, P(L, 'i02', 0.4), P(L, 'i02', 0.6));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [A(L, 'i02', 0), 1000, 560, 1.15], [d, 980, 520, 1.3]]} dof={2.5} layers={[
        {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#9cc0e0 0%,#e8e4d4 75%)'}} />},
        {depth: 0.3, node: <Svg><Skyline y={760} c="#a8b4c4" lights={0} seed="st1" h={1.2} /></Svg>, blur: 2},
        {depth: 1, node: <><Svg><rect x={0} y={880} width={1920} height={200} fill="#9a958a" /><rect x={0} y={870} width={1920} height={16} fill="#b8b2a4" />
          <FuneralHome x={1080} y={880} s={0.8} lit={0} sign="HENDRICKS & SONS" small="FUNERAL HOME · EST. 1966" corp={q} /></Svg>
          <Person x={560} y={1040} s={0.48} look={MARIA_BLACK} pose="down" mouth="flat" brow="worry" seed={51} /></>},
      ]} />
      <Lower at={A(L, 'i01', 6)} out={A(L, 'i02', -2)} kicker="chapter nine" text="Same family name for sixty years" color={T.gold} x={110} y={150} />
      <Appear at={P(L, 'i02', 0.15)}><div style={{position: 'absolute', left: 110, top: 150, width: 640, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: INK}}>A small local business?<div style={{fontSize: 34, color: '#5a3a3a', marginTop: 8, opacity: q}}>Most families don't actually know.</div></div></Appear>
      <Appear at={P(L, 'i02', 0.5)}><div style={{position: 'absolute', left: 1420, top: 220, fontFamily: F.head, fontWeight: 900, fontSize: 160, color: T.red, textShadow: '0 4px 0 #2b2333'}}>?</div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- NETWORK: acquisitions across North America
export const Network: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const acq = ramp(f, A(L, 'i03', 0), B(L, 'i04', 0)); const signs = ramp(f, A(L, 'i06', -4), A(L, 'i06', 12));
  const N = 140; const hub: [number, number] = [-95.37, 29.76];
  const names = ['HENDRICKS & SONS', 'MILLER FAMILY', 'OAK GROVE CHAPEL', 'ROSEWOOD'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - signs}}>
        <FlatMap scale={900} focus={[-97, 42]} at={[960, 560]} lights={0} landColor={['#1d2a40', '#141e30']}>
          {(proj) => { const H = proj(hub); return <g>
            {Array.from({length: N}).map((_, i) => { const lon = -122 + random('nw' + i) * 50, lat = 28 + random('nwy' + i) * 22 + (random('nwc' + i) < 0.2 ? 10 : 0); const xy = proj([lon, lat]); const t0 = random('nwt' + i); const on = acq > t0; const k = ramp(acq, t0, t0 + 0.08);
              return <g key={i}>{on && <path d={`M ${H[0]} ${H[1]} Q ${(H[0] + xy[0]) / 2} ${Math.min(H[1], xy[1]) - 80} ${xy[0]} ${xy[1]}`} fill="none" stroke={T.gold} strokeWidth={1.5} opacity={0.35 * k} strokeDasharray="600" strokeDashoffset={600 * (1 - k)} />}
                <circle cx={xy[0]} cy={xy[1]} r={6} fill={on ? T.gold : '#7fbf7a'} stroke={INK} strokeWidth={1.5} /></g>; })}
            <circle cx={H[0]} cy={H[1]} r={18 + 4 * Math.sin(f / 6)} fill={T.red} stroke={T.text} strokeWidth={3} opacity={ramp(f, A(L, 'i04', 0), A(L, 'i04', 10))} />
            <text x={H[0] + 30} y={H[1] + 50} fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text} opacity={ramp(f, A(L, 'i04', 6), A(L, 'i04', 16))}>HOUSTON</text></g>; }}
        </FlatMap>
        <div style={{position: 'absolute', left: 110, top: 130, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted, opacity: ramp(f, A(L, 'i03', 0), A(L, 'i03', 12))}}>INDEPENDENT <span style={{color: '#7fbf7a'}}>●</span> &nbsp; ACQUIRED <span style={{color: T.gold}}>●</span></div>
        <Lower at={A(L, 'i04', 4)} out={A(L, 'i05', -2)} kicker="the biggest" text="Service Corporation International" color={T.red} x={110} y={180} />
        <div style={{position: 'absolute', left: 1360, top: 140, width: 480, opacity: ramp(f, A(L, 'i05', 0), A(L, 'i05', 10))}}>
          {[[1487, 'funeral homes', P(L, 'i05', 0.05)], [499, 'cemeteries', P(L, 'i05', 0.3)]].map(([v, t, at]) => <div key={t as string} style={{marginBottom: 20, padding: '14px 24px', borderRadius: 14, background: 'rgba(8,12,22,0.88)', borderLeft: `8px solid ${T.gold}`}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 76, color: T.text}}>≈<Counter f0={at as number} f1={(at as number) + 40} to={v as number} fmt={commas} /></div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.muted}}>{t}</div></div>)}
          <div style={{padding: '14px 24px', borderRadius: 14, background: 'rgba(8,12,22,0.88)', borderLeft: `8px solid ${T.red}`, opacity: ramp(f, P(L, 'i05', 0.6), P(L, 'i05', 0.7))}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 76, color: T.gold}}>$<Counter f0={P(L, 'i05', 0.6)} f1={P(L, 'i05', 0.9)} to={4.31} fmt={(v) => v.toFixed(2)} />B</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.muted}}>revenue in 2025</div></div>
        </div>
        <Src at={A(L, 'i05', 8)} text="SCI annual report / Q4 2025 results" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: signs}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#2a3448 0%,#4a4a58 80%)'}} />
        <Svg>{names.map((n, i) => <g key={n}><FuneralHome x={250 + i * 470} y={900} s={0.42} sign={n} small="FUNERAL HOME" lit={0.6} corp={ramp(f, P(L, 'i06', 0.3 + i * 0.08), P(L, 'i06', 0.38 + i * 0.08))} /></g>)}
          {names.map((n, i) => { const k = ramp(f, P(L, 'i06', 0.3 + i * 0.08), P(L, 'i06', 0.38 + i * 0.08)); return <circle key={n} cx={250 + i * 470} cy={540} r={18} fill={T.gold} stroke={INK} strokeWidth={4} opacity={k} />; })}
          <path d={`M 250 540 L ${250 + 1410 * ramp(f, P(L, 'i06', 0.6), P(L, 'i06', 0.8))} 540`} stroke={T.gold} strokeWidth={4} strokeDasharray="10 8" /></Svg>
        <Statement text="In this business, trust is everything." at={P(L, 'i06', 0.6)} y={140} size={60} hi={['trust']} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WHY: scale changes the math (hub and spoke)
export const Why: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const price = ramp(f, A(L, 'i11', -4), A(L, 'i11', 10));
  const homes = Array.from({length: 6}).map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [960 + Math.cos(a) * 380, 560 + Math.sin(a) * 300]; });
  const shared: [string, number][] = [['central billing office', A(L, 'i09', 0)], ['shared preparation facility', P(L, 'i09', 0.3)], ['shared hearses & staff', P(L, 'i09', 0.6)], ['bulk caskets & urns', A(L, 'i10', 0)], ['cross-selling: home ↔ cemetery', P(L, 'i10', 0.5)]];
  const nShared = shared.filter(([, at]) => f >= at).length;
  return (
    <AbsoluteFill>
      <DarkBg tint="60,50,30" seed="why" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - price}}>
        <Statement text="Scale changes the math." at={A(L, 'i08', 0)} y={150} size={60} hi={['math.']} />
        <Svg>
          {homes.map(([x, y], i) => <g key={i}><line x1={960} y1={560} x2={x} y2={y} stroke={T.gold} strokeWidth={3} opacity={ramp(f, A(L, 'i09', -10), A(L, 'i09', 10)) * 0.6} /><FuneralHome x={x} y={y + 70} s={0.2} sign="" small="" lit={0.7} /></g>)}
          {ramp(f, P(L, 'i09', 0.6), P(L, 'i09', 0.7)) > 0 && [0, 1].map((k) => { const q = ((f - P(L, 'i09', 0.6)) / 90 + k / 2) % 1; const i0 = Math.floor(q * 6) % 6, i1 = (i0 + 1) % 6; const u = (q * 6) % 1; const x = homes[i0][0] + (homes[i1][0] - homes[i0][0]) * u; const y = homes[i0][1] + (homes[i1][1] - homes[i0][1]) * u; return <Hearse key={k} x={x} y={y + 40} s={0.18} flip={homes[i1][0] < homes[i0][0]} />; })}
          <circle cx={960} cy={560} r={90} fill="#2a2418" stroke={T.gold} strokeWidth={5} /><text x={960} y={572} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.gold}>HUB</text>
        </Svg>
        <div style={{position: 'absolute', left: 1440, top: 200, width: 420}}>{shared.slice(0, nShared).map(([t]) => <div key={t} style={{marginBottom: 14, padding: '10px 18px', borderRadius: 12, background: 'rgba(8,12,22,0.88)', border: `2px solid ${T.gold}`, fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.text}}>{t}</div>)}</div>
        <Appear at={A(L, 'i07', 2)} out={A(L, 'i08', -2)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Why hundreds of funeral homes?</div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: price}}>
        <AbsoluteFill style={{background: '#08090e'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>Lower costs <span style={{color: T.muted}}>≠</span> lower prices</div>
        <Svg>{[['Nearby independent', 0.62, '#7fbf7a'], ['Big chain', 1.0, T.red]].map(([t, v, c], i) => { const h = ramp(f, P(L, 'i11', 0.45 + i * 0.12), P(L, 'i11', 0.6 + i * 0.12), easeOut) * (v as number) * 440; return <g key={t as string}><rect x={620 + i * 480 - 110} y={880 - h} width={220} height={h} rx={10} fill={c as string} stroke={INK} strokeWidth={5} /><text x={620 + i * 480} y={940} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={T.text}>{t}</text></g>; })}</Svg>
        <Appear at={P(L, 'i11', 0.8)}><div style={{position: 'absolute', left: 1280, top: 420, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.red}}>often charge more</div></Appear>
        <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative heights · Funeral Consumers Alliance & Consumer Federation of America price surveys</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BACKLOG: $17 billion of funerals that haven't happened yet
export const Backlog: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const stack = ramp(f, P(L, 'i13', 0.3), B(L, 'i14', -10)); const q = ramp(f, A(L, 'i15', -4), A(L, 'i15', 10));
  const n = Math.floor(stack * 72);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [d, 960, 600, 1.15]]} dof={2} layers={[
        {depth: 0.1, node: <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 50% 60%, #2a2440, #07060c 85%)'}} />},
        {depth: 1, node: <Svg>{Array.from({length: n}).map((_, i) => { const col = i % 9, row = Math.floor(i / 9); return <g key={i} transform={`translate(${560 + col * 92 + (row % 2) * 20},${900 - row * 58}) rotate(${(random('bl' + i) - 0.5) * 8})`}><rect x={-40} y={-26} width={80} height={52} rx={4} fill={P5.paper} stroke={INK} strokeWidth={3} /><rect x={-30} y={-14} width={50} height={5} fill="#b0a898" /><rect x={-30} y={-2} width={40} height={5} fill="#b0a898" /><circle cx={24} cy={12} r={7} fill={T.red} /></g>; })}</Svg>},
      ]} />
      <Statement text="Money that hasn't been spent yet." at={A(L, 'i12', 4)} out={A(L, 'i13', 0)} y={160} size={64} hi={['yet.']} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', opacity: ramp(f, A(L, 'i13', 0), A(L, 'i13', 10)) * (1 - q)}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: T.muted}}>PRE-NEED CONTRACTS · LARGEST COMPANY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.gold, textShadow: '0 0 60px rgba(242,184,75,0.35)'}}>≈ $<Counter f0={P(L, 'i13', 0.55)} f1={P(L, 'i13', 0.95)} to={17} fmt={(v) => v.toFixed(0)} /> BILLION</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 38, color: T.text, opacity: ramp(f, A(L, 'i14', 0), A(L, 'i14', 12))}}>of funerals that haven't happened yet</div>
      </div>
      <Hush at={A(L, 'i15', -2)} out={d + 30} k={0.55} />
      <Statement text="How do you sell a funeral to someone who's still alive?" at={A(L, 'i15', 2)} y={360} size={64} w={1500} hi={['alive?']} hiColor={T.gold} />
      <Src at={A(L, 'i13', 8)} text="SCI 2025 annual report: preneed backlog (funeral + cemetery)" />
    </AbsoluteFill>
  );
};

// ================================================================ CHAPTER 10 – prepaid & insurance
// ---------------------------------------------------------------- KITCHEN: ten years earlier, the salesman
export const Kitchen: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const kind = ramp(f, A(L, 'j03', -4), A(L, 'j03', 10));
  return (
    <AbsoluteFill>
      <ZoomFrom at={0} from={0.5}>
        <Depth ks={[[0, 960, 560, 1.0], [A(L, 'j02', 0), 1000, 600, 1.12], [d, 960, 560, 1.05]]} dof={2.5} layers={[
          {depth: 0.15, node: <><Room wall="#c8b48a" wall2="#a8946a" floor="#7a6248" fy={790} wainscot="#9a8460" /><Svg><rect x={1380} y={180} width={300} height={260} fill="#a8d0e8" stroke={INK} strokeWidth={8} /><line x1={1530} y1={180} x2={1530} y2={440} stroke={INK} strokeWidth={6} /><rect x={1360} y={440} width={340} height={20} fill="#8a7458" /></Svg><Beams x={1530} o={0.18} /></>},
          {depth: 1, node: <><Person x={560} y={1000} s={0.5} look={WALTER} pose="down" mouth="flat" brow="raise" seed={61} />
            <Person x={1360} y={1000} s={0.5} look={SALESMAN} pose="give" mouth="smile" seed={62} flip />
            <Svg><rect x={420} y={760} width={1080} height={30} rx={8} fill="#8a5a34" stroke={INK} strokeWidth={6} /><rect x={460} y={790} width={1000} height={300} fill="#6a4426" />
              <g transform="translate(960,730) rotate(-4)"><rect x={-110} y={-30} width={220} height={60} fill={P5.paper} stroke={INK} strokeWidth={4} /><text x={0} y={8} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill={INK}>PREPAID PLAN</text></g>
              <g transform="translate(680,720)"><rect x={-24} y={-40} width={48} height={50} rx={6} fill="#e8e0d0" stroke={INK} strokeWidth={4} /><path d="M 24 -28 q 22 0 22 14 q 0 14 -22 14" fill="none" stroke={INK} strokeWidth={4} /></g></Svg></>},
        ]} />
      </ZoomFrom>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,12,4,0.35) 0%, rgba(20,12,4,0) 30%)'}} />
      <Lower at={A(L, 'j01', 6)} out={A(L, 'j02', -4)} kicker="ten years earlier" text="Walter, 68 · the kitchen table" color={T.gold} x={110} y={150} />
      {['Choose everything now.', "Lock in today's prices.", 'Spare your daughter the stress.'].map((t, i) => <Appear key={t} at={P(L, 'j02', 0.2 + i * 0.25)} out={A(L, 'j03', -4)}><div style={{position: 'absolute', left: 110, top: 150 + i * 80, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: INK}}>“{t}”</div></Appear>)}
      <Box x={110} y={160} w={760} at={A(L, 'j03', 2)} c={T.green}>For many people, a genuinely kind thing to do.<div style={{fontSize: 26, color: T.muted, marginTop: 8}}>no rushed decisions · no arguments</div></Box>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- HOW: how a prepaid plan works
export const How: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const steps: [string, string, number, string][] = [
    ['YOU', 'pay now · lump sum or monthly', A(L, 'j04', 4), T.cyan],
    ['TRUST or INSURANCE', 'depends on the state', A(L, 'j05', 4), '#9aa8ff'],
    ['INVESTED', 'can earn returns for years', A(L, 'j06', 2), T.gold],
    ['FUNERAL HOME', 'paid at death · customer secured', P(L, 'j06', 0.55), '#7fbf7a'],
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,70" seed="how" />
      <Svg>{steps.map(([, , at, c], i) => { if (i === 0) return null; const t = ramp(f, at - 10, at + 10); return <g key={i}><line x1={160 + (i - 1) * 440 + 340} y1={540} x2={160 + (i - 1) * 440 + 340 + 100 * t} y2={540} stroke={c} strokeWidth={8} /><path d={`M ${160 + i * 440 - 10} 540 l -24 -16 l 0 32 z`} fill={c} opacity={t} />
        {t > 0.9 && Array.from({length: 3}).map((_, k) => { const q = ((f - at) / 30 + k / 3) % 1; return <circle key={k} cx={160 + (i - 1) * 440 + 340 + q * 100} cy={540} r={8} fill={T.gold} />; })}</g>; })}</Svg>
      {steps.map(([t, s, at, c], i) => { const k = pop(f, at, 16); if (f < at) return null; return <div key={t} style={{position: 'absolute', left: 160 + i * 440, top: 400, width: 340, height: 280, borderRadius: 22, background: 'rgba(8,12,22,0.9)', border: `3px solid ${c}`, opacity: k, transform: `scale(${0.85 + 0.15 * k})`, textAlign: 'center', padding: '0 16px', boxSizing: 'border-box'}}>
        <svg width="300" height="120">{i === 0 && <g transform="translate(150,70)"><Coin x={0} y={0} r={42} /></g>}{i === 1 && <g transform="translate(150,70)"><rect x={-60} y={-44} width={120} height={88} rx={10} fill="#5a6a8a" stroke={INK} strokeWidth={5} /><circle cx={0} cy={0} r={22} fill="none" stroke={T.text} strokeWidth={5} /></g>}{i === 2 && <g transform="translate(150,90)"><path d={`M -90 20 L -40 0 L 0 10 L 40 -30 L ${90} ${-60 - 6 * Math.sin(f / 10)}`} fill="none" stroke={T.gold} strokeWidth={8} /></g>}{i === 3 && <g transform="translate(150,105)"><FuneralHome x={0} y={0} s={0.17} sign="" small="" /></g>}</svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: c}}>{t}</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 24, color: T.text, marginTop: 8}}>{s}</div></div>; })}
      <Lower at={A(L, 'j04', 0)} kicker="pre-need" text="How a prepaid plan usually works" color={T.cyan} x={110} y={150} />
      <Src at={A(L, 'j05', 8)} text="FTC & state pre-need laws (trust deposit or insurance funding)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RISK: three ways it can go wrong
export const Risk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const r: [string, string, number][] = [['You move', 'the plan may not transfer easily', P(L, 'j08', 0.02)], ['You cancel', 'you may not get all your money back', P(L, 'j08', 0.3)], ['The company fails', 'depends how your money was protected', P(L, 'j08', 0.6)]];
  return (
    <AbsoluteFill>
      <DarkBg tint="80,50,30" seed="rsk" />
      <Statement text="But prepaid plans come with risks." at={A(L, 'j07', 2)} y={130} size={64} hi={['risks.']} hiColor="#e9899a" />
      {r.map(([t, s, at], i) => { const k = pop(f, at, 16); if (f < at) return null; return <div key={t} style={{position: 'absolute', left: 150 + i * 560, top: 360, width: 500, height: 440, borderRadius: 24, background: 'rgba(14,10,10,0.9)', border: '2px solid #e9899a', textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 40}px)`}}>
        <svg width="500" height="220">{i === 0 && <g transform="translate(250,130)"><rect x={-150} y={-40} width={120} height={80} rx={8} fill="#c0a070" stroke={INK} strokeWidth={5} /><path d={`M -20 0 L ${30 + 40 * Math.sin(f / 12)} 0`} stroke={T.gold} strokeWidth={8} strokeDasharray="12 8" /><rect x={60} y={-60} width={90} height={100} fill="#7a8aa8" stroke={INK} strokeWidth={5} /></g>}
          {i === 1 && <g transform="translate(250,120)"><rect x={-110} y={-70} width={220} height={140} fill={P5.paper} stroke={INK} strokeWidth={5} /><line x1={-90} y1={-50} x2={90} y2={50} stroke={T.red} strokeWidth={10} /><text x={0} y={100} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#e9899a">− fees</text></g>}
          {i === 2 && <g transform="translate(250,130)"><FuneralHome x={0} y={60} s={0.22} sign="" small="" lit={0} /><line x1={-80} y1={-70} x2={80} y2={50} stroke={T.red} strokeWidth={10} /></g>}</svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>{t}</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 28, color: T.muted, padding: '10px 30px'}}>{s}</div></div>; })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FRAUD: National Prearranged Services (Missouri, 2008)
export const Fraud: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const leak = ramp(f, A(L, 'j11', 0), P(L, 'j11', 0.5)); const map = ramp(f, P(L, 'j11', 0.5), P(L, 'j11', 0.62)); const prison = ramp(f, A(L, 'j12', -4), A(L, 'j12', 10));
  const states: [number, number][] = [[-92.5, 38.5], [-98.5, 31.5], [-89.5, 40], [-98, 38.5], [-92.5, 34.8], [-86.5, 40], [-89.7, 32.7], [-86.8, 32.8], [-89.9, 35.8], [-97.5, 35.5], [-93.5, 42], [-99.8, 41.5], [-84.5, 40.3], [-91.9, 31], [-83.4, 32.7], [-81.5, 35.5]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - map}}>
        <DarkBg tint="70,20,20" seed="frd" />
        <Statement text="Sometimes, it wasn't protected at all." at={A(L, 'j09', 2)} out={A(L, 'j10', -2)} y={400} size={66} hi={['at', 'all.']} hiColor="#e9899a" />
        <Appear at={A(L, 'j10', 2)}><Lower at={A(L, 'j10', 2)} kicker="Missouri" text="National Prearranged Services" color="#e9899a" x={110} y={150} /></Appear>
        <Svg><g opacity={ramp(f, A(L, 'j10', 0), A(L, 'j10', 14))}>
          <g transform="translate(760,640)"><rect x={-200} y={-180} width={400} height={340} rx={20} fill="#4a4a56" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-10} r={90} fill="#5a5a66" stroke={INK} strokeWidth={6} /><text x={0} y={180 + 50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>CUSTOMERS' MONEY</text>
            <g transform={`rotate(${leak * 100 + f * 0.6})`}><line x1={0} y1={-90} x2={0} y2={90} stroke={T.text} strokeWidth={8} /><line x1={-90} y1={0} x2={90} y2={0} stroke={T.text} strokeWidth={8} /></g></g>
          <g opacity={1 - ramp(f, A(L, 'j11', -10), A(L, 'j11', 4))}><text x={1100} y={500} fontFamily={F.head} fontWeight={900} fontSize={64} fill={T.text} opacity={ramp(f, A(L, 'j10', 10), A(L, 'j10', 24))}>Prepaid funerals</text>
            <text x={1100} y={560} fontFamily={F.head} fontWeight={800} fontSize={36} fill={T.gold} opacity={ramp(f, P(L, 'j10', 0.75), P(L, 'j10', 0.85))}>sold for decades</text>
            {[0, 1, 2, 3, 4, 5].map((k) => { const t = pop(f, P(L, 'j10', 0.3 + k * 0.08), 12); return <g key={k} opacity={t} transform={`translate(${1110 + k * 110},${640 + (1 - t) * 30})`}><rect x={0} y={0} width={86} height={110} rx={8} fill={P5.paper} stroke={INK} strokeWidth={4} /><rect x={12} y={16} width={62} height={8} fill="#b0a898" /><rect x={12} y={34} width={48} height={8} fill="#b0a898" /><text x={43} y={92} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#3a7a3a">PAID</text></g>; })}</g>
          {leak > 0 && Array.from({length: 10}).map((_, i) => { const q = ((f - A(L, 'j11', 0)) / 50 + i / 10) % 1; return <Coin key={i} x={960 + q * 520} y={560 - Math.sin(q * Math.PI) * 180} r={22} />; })}
          <g opacity={leak}><text x={1500} y={480} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.gold}>“personal bank”</text></g></g></Svg>
        {leak > 0 && <Person x={1500} y={1000} s={0.46} look={{hair: 'short', hairColor: '#3a3a3a', outfit: 'suit', top: '#3a3a48', accent: T.gold, skin: '#f0c3a0'}} pose="hold" mouth="smile" seed={71} flip />}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: map * (1 - prison)}}>
        <FlatMap scale={1100} focus={[-91, 37]} at={[880, 560]} lights={0} landColor={['#2a2030', '#1a1420']}>
          {(proj) => <g>{states.map((p, i) => { const xy = proj(p); const k = ramp(f, P(L, 'j11', 0.62 + i * 0.015), P(L, 'j11', 0.68 + i * 0.015)); return <circle key={i} cx={xy[0]} cy={xy[1]} r={34 * k} fill="rgba(233,80,90,0.35)" stroke={T.red} strokeWidth={3} />; })}</g>}
        </FlatMap>
        <div style={{position: 'absolute', left: 1360, top: 200, width: 500}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: T.muted}}>COLLAPSED IN 2008</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 100, color: T.text}}><Counter f0={P(L, 'j11', 0.65)} f1={P(L, 'j11', 0.9)} to={97000} fmt={commas} />+</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: '#e9899a'}}>customers · 16+ states</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: prison}}>
        <AbsoluteFill style={{background: '#0a0a10'}} />
        <Svg>{Array.from({length: 9}).map((_, i) => <rect key={i} x={560 + i * 100} y={160 - (1 - prison) * 600} width={18} height={620} fill="#8a8a96" stroke={INK} strokeWidth={4} />)}<rect x={540} y={150} width={860} height={24} fill="#6a6a76" /></Svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>Executives went to prison<div style={{fontSize: 36, color: T.gold, marginTop: 8, opacity: ramp(f, P(L, 'j12', 0.5), P(L, 'j12', 0.6))}}>hundreds of millions in restitution ordered</div></div>
      </div>
      <Src at={A(L, 'j10', 10)} text="US Dept. of Justice (E.D. Missouri), National Prearranged Services case" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- INSURANCE: final expense policies
export const Insurance: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const prem = ramp(f, A(L, 'j15', 0), B(L, 'j15', -10));
  const payout = 10000; const monthly = 85; const years = Math.floor(prem * 12);
  const paid = years * 12 * monthly;
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,80" seed="ins" />
      <div style={{position: 'absolute', left: 140, top: 160, width: 620}}>
        <div style={{padding: '30px 36px', background: P5.paper, borderRadius: 8, transform: `rotate(${-2 + Math.sin(f / 30) * 0.8}deg) translateY(${Math.sin(f / 22) * 5}px)`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: ramp(f, A(L, 'j13', 0), A(L, 'j13', 14))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 36, color: INK}}>FINAL EXPENSE POLICY</div>
          <div style={{fontFamily: F.body, fontSize: 22, color: '#6a6a74', marginTop: 6}}>also sold as “burial insurance”</div>
          {[0, 1, 2, 3].map((r) => <div key={r} style={{height: 10, background: '#cfc6b0', margin: '18px 0', width: `${90 - r * 12}%`}} />)}
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: INK, opacity: ramp(f, P(L, 'j14', 0.5), P(L, 'j14', 0.6))}}>coverage: a few thousand → ≈ $25,000</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 900, top: 260, width: 900, opacity: ramp(f, A(L, 'j13', 6), A(L, 'j13', 18)) * (1 - ramp(f, A(L, 'j15', -8), A(L, 'j15', 2)))}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <div style={{padding: '30px 34px', borderRadius: 18, background: 'rgba(127,191,122,0.15)', border: `3px solid ${T.green}`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, transform: `translateY(${Math.sin(f / 14) * 6}px)`}}>Life insurance<div style={{fontSize: 30, color: T.green}}>payout</div></div>
          <svg width="160" height="60" style={{opacity: ramp(f, P(L, 'j13', 0.5), P(L, 'j13', 0.6))}}><line x1={0} y1={30} x2={130} y2={30} stroke={T.gold} strokeWidth={8} strokeDasharray="200" strokeDashoffset={200 * (1 - ramp(f, P(L, 'j13', 0.5), P(L, 'j13', 0.7)))} /><path d="M 150 30 l -26 -18 l 0 36 z" fill={T.gold} /></svg>
          <div style={{padding: '30px 34px', borderRadius: 18, background: 'rgba(233,137,154,0.12)', border: '3px solid #e9899a', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, opacity: ramp(f, P(L, 'j13', 0.65), P(L, 'j13', 0.75))}}>Funeral<div style={{fontSize: 30, color: '#e9899a'}}>bill</div></div>
        </div>
        <div style={{marginTop: 50, fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.gold, opacity: ramp(f, P(L, 'j14', 0.2), P(L, 'j14', 0.3))}}>Small policies, made just for this →</div>
      </div>
      <div style={{position: 'absolute', left: 900, top: 160, width: 900, opacity: ramp(f, A(L, 'j15', -4), A(L, 'j15', 10))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted}}>ILLUSTRATIVE · $10,000 POLICY · ${monthly}/MONTH</div>
        <svg width="900" height="600">
          <line x1={40} y1={500 - payout / 14000 * 420} x2={860} y2={500 - payout / 14000 * 420} stroke={T.green} strokeWidth={5} strokeDasharray="14 10" />
          <text x={860} y={500 - payout / 14000 * 420 - 14} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.green}>policy pays $10,000</text>
          {Array.from({length: years}).map((_, i) => { const h = ((i + 1) * 12 * monthly) / 14000 * 420; return <rect key={i} x={50 + i * 66} y={500 - h} width={50} height={h} rx={6} fill={h > payout / 14000 * 420 ? T.red : T.gold} stroke={INK} strokeWidth={3} />; })}
          <line x1={40} y1={500} x2={860} y2={500} stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
          <text x={50} y={550} fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>years of premiums →</text>
        </svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: paid > payout ? T.red : T.text}}>${commas(paid)} <span style={{fontSize: 28, color: T.muted}}>paid after {years} yrs</span></div>
      </div>
      <Src at={A(L, 'j14', 8)} text="NAIC consumer guides; illustrative premium example" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WALTER: $50 a month in a folder
export const WalterSaves: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const mo = ramp(f, P(L, 'j16', 0.3), P(L, 'j17', 0.5)); const months = Math.round(mo * 120);
  const val = 50 * ((Math.pow(1 + 0.02 / 12, months) - 1) / (0.02 / 12) || 0);
  const world = ramp(f, A(L, 'j18', 0), A(L, 'j18', 16));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - world}}>
        <Depth ks={[[0, 960, 560, 1.05], [d, 900, 540, 1.2]]} dof={2.5} layers={[
          {depth: 0.15, node: <><Room wall="#c8b48a" wall2="#a8946a" floor="#7a6248" fy={790} wainscot="#9a8460" /><Beams x={1500} o={0.2} /></>},
          {depth: 1, node: <><Person x={420} y={1000} s={0.5} look={WALTER} pose="hold" mouth="smile" seed={81} /><Svg><rect x={300} y={760} width={1320} height={30} rx={8} fill="#8a5a34" stroke={INK} strokeWidth={6} /></Svg></>},
        ]} />
        <Svg><Folder x={980} y={560} s={1.3} text="For Maria." text2="Not for a fancy box." open={ramp(f, P(L, 'j16', 0.6), P(L, 'j16', 0.8))} rot={-3} o={ramp(f, P(L, 'j16', 0.4), P(L, 'j16', 0.55))} />
          {mo > 0 && mo < 1 && <Coin x={980} y={300 + ((f % 20) / 20) * 220} r={30} />}</Svg>
        <div style={{position: 'absolute', left: 1360, top: 160, width: 480, opacity: ramp(f, P(L, 'j16', 0.3), P(L, 'j16', 0.4))}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: '#5a3a26'}}>$50 / MONTH · MONTH {months}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: INK}}>${commas(Math.round(val / 10) * 10)}</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#3a5a3a', opacity: ramp(f, P(L, 'j17', 0.6), P(L, 'j17', 0.7))}}>Not everything.<br />But no loan needed.</div>
        </div>
        <NameTag x={260} y={360} at={A(L, 'j16', 4)} out={P(L, 'j16', 0.4)} name="Walter said no." sub="his own plan" color={T.gold} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: world}}>
        <FlatMap scale={300} at={[960, 560]} lights={0.5} />
        <Statement text="It depends a lot on where in the world you live." at={A(L, 'j18', 6)} y={150} size={56} w={1500} hi={['world']} />
      </div>
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {mind: Mind, pressure: Pressure, guilt: Guilt, anchor: Anchor, sweep: Sweep, street: Street, network: Network, why: Why, backlog: Backlog, kitchen: Kitchen, how: How, risk: Risk, fraud: Fraud, insurance: Insurance, walter: WalterSaves};
