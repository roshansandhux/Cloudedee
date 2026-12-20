// doc08 chapter 11 (family office) + 12 (reinsurance) + 13 (stress test) + 14 (what can't be insured) + ending + outro.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FinnSuit} from '../../doc/FinnSuit';
import {FlatMap, CITIES} from '../../doc/Globe';
import {Net, Hourglass} from '../../doc/div';
import {Hurricane, Flames, Umbrella, LineChart} from '../../doc/ins';
import {LuxBg, Horizon, Estate, Cliff, Yacht, Painting, Tower, CoBox, Cash, CaseTag, RealTag, GOLDL, CHAMP, JULIAN, JULIAN_OLD, KID, LAWYER, ADVISER, BROKER, GUARD, MAX} from '../../doc/rich';
import {SP, A, B, P, Big, Src, io, NameTag, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- CH11 the family office
const Office: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const stat = ramp(f, P(L, 'l01', 0.35), P(L, 'l01', 0.42));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg,#1a1410,#2a2018 60%,#3a2a1e 60%,#24180f)'}} />
      <Svg>{Array.from({length: 5}).map((_, i) => <rect key={i} x={160 + i * 340} y={120} width={240} height={420} fill="#0e1424" stroke="#5a4630" strokeWidth={10} />)}
        {Array.from({length: 5}).map((_, i) => <g key={'s' + i}>{Array.from({length: 6}).map((__, k) => <rect key={k} x={180 + i * 340 + k * 34} y={140 + (k % 3) * 120} width={20} height={60} fill="rgba(255,214,140,0.25)" />)}</g>)}
        <rect x={360} y={700} width={1200} height={40} rx={10} fill="#5a3a22" stroke="#111" strokeWidth={4} /></Svg>
      {[LAWYER, ADVISER, BROKER, GUARD].map((lk, i) => <Person key={i} x={500 + i * 300} y={720} s={0.34} look={lk} pose={i % 2 ? 'type' : 'down'} seed={70 + i} flip={i > 1} />)}
      <Big at={A(L, 'l01', 6)} out={P(L, 'l01', 0.35)} y={100} text="The family office" size={96} color={GOLDL} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 800, textAlign: 'center', opacity: stat, display: 'flex', justifyContent: 'center', gap: 80}}>
        <div><Counter f0={P(L, 'l01', 0.4)} f1={P(L, 'l01', 0.6)} to={8030} fmt={(v) => '≈ ' + commas(v)} style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.text}} /><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: CHAMP}}>SINGLE-FAMILY OFFICES · 2024</div></div>
        <div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: GOLDL}}>$3.1T</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: CHAMP}}>UNDER MANAGEMENT</div></div></div>
      <Src text="Deloitte Private, The Family Office Insights Series (2024)" at={P(L, 'l01', 0.45)} />
    </AbsoluteFill>
  );
};

const Team: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const em = ramp(f, A(L, 'l02b'), A(L, 'l02b', 16));
  const a = A(L, 'l02', 10); const s = (k: number) => P(L, 'l02', k);
  const nodes = [{id: 'j', x: 960, y: 230, label: 'Julian', c: GOLDL, at: a, icon: 'J', r: 60}, {id: 'inv', x: 360, y: 560, label: 'Investments', at: s(0.25), icon: '%'}, {id: 'acc', x: 700, y: 620, label: 'Accountants', at: s(0.38), icon: '$'},
    {id: 'law', x: 1060, y: 640, label: 'Lawyers', at: s(0.5), icon: '§'}, {id: 'sec', x: 1400, y: 600, label: 'Security', at: s(0.62), icon: '!'}, {id: 'risk', x: 1660, y: 400, label: 'Risk manager', c: T.teal, at: s(0.75), icon: 'R'}, {id: 'brk', x: 1700, y: 820, label: 'Outside broker', c: T.muted, at: s(0.9), icon: 'B'}];
  return (
    <AbsoluteFill>
      <LuxBg seed="tm" />
      <AbsoluteFill style={{opacity: 1 - em}}><Svg><Net nodes={nodes} links={[['j', 'inv', s(0.25)], ['j', 'acc', s(0.38)], ['j', 'law', s(0.5)], ['j', 'sec', s(0.62)], ['j', 'risk', s(0.75)], ['risk', 'brk', s(0.9)]]} /></Svg>
        <Big at={a} y={60} text="≈ 20 people" size={60} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: em}}>
        <Person x={960} y={1000} s={0.5} look={{hair: 'bun', hairColor: '#2a2320', outfit: 'suit', top: '#2e6f6a', skin: '#c98d66'}} pose="hold" mouth="smile" seed={80} />
        <Svg>{(['cliff', 'ranch', 'pent', 'villa', 'lake'] as const).map((k, i) => { const ang = Math.PI + (i / 6) * Math.PI + 0.2; return <Estate key={k} x={960 + Math.cos(ang) * 620} y={600 + Math.sin(ang) * 360 + 80} s={k === 'pent' ? 0.22 : 0.25} kind={k} o={ramp(f, P(L, 'l02b', 0.2 + i * 0.06), P(L, 'l02b', 0.25 + i * 0.06))} />; })}
          <g opacity={ramp(f, P(L, 'l02b', 0.6), P(L, 'l02b', 0.7))}><Yacht x={1560} y={760} s={0.25} /></g></Svg>
        <NameTag x={960} y={560} at={P(L, 'l02b', 0.1)} name="Estate manager" sub="5 houses · a jet · a yacht" />
      </AbsoluteFill>
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

const Review: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const mag = ramp(f, P(L, 'l03', 0.2), P(L, 'l03', 0.6)); const found = ramp(f, P(L, 'l03', 0.78), P(L, 'l03', 0.85));
  const rows = ['Coastal estate · rebuild limit', 'Blue Harbor · appraisal (2019)', 'Umbrella · $50M', 'Aurelia · P&I', 'Cyber · stolen funds'];
  const hiRow = mag < 0.5 ? 1 : 2;
  return (
    <AbsoluteFill>
      <LuxBg seed="rv" />
      <div style={{position: 'absolute', left: 300, top: 160, width: 900, padding: '30px 40px', borderRadius: 12, background: '#f7f1e2', boxShadow: '0 20px 50px rgba(0,0,0,0.4)'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: '#8a6a2a'}}>ANNUAL REVIEW · EVERY ASSET, EVERY POLICY</div>
        {rows.map((r, i) => <div key={i} style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: '#1b1a22', padding: '14px 0', borderBottom: '2px solid #e0d6c0', background: mag > 0.1 && i === hiRow ? 'rgba(255,224,138,0.7)' : undefined, opacity: ramp(f, A(L, 'l03', i * 6), A(L, 'l03', i * 6 + 10))}}>{r} <span style={{float: 'right', color: mag > 0.1 && i === hiRow ? T.red : '#3a8a5a'}}>{mag > 0.1 && i === hiRow ? '?' : '✓'}</span></div>)}
      </div>
      <Svg><g transform={`translate(${1000 + Math.sin(f / 14) * 30},${370 + mag * 120})`}><circle r={90} fill="rgba(111,214,255,0.12)" stroke="#2a2d36" strokeWidth={14} /><line x1={64} y1={64} x2={150} y2={150} stroke="#2a2d36" strokeWidth={24} strokeLinecap="round" /></g></Svg>
      <Statement text="A gap is rarely found by an adviser." at={P(L, 'l03', 0.7)} out={P(L, 'l03', 0.85)} x={1500} w={700} y={420} size={50} />
      <Stamp x={1500} y={560} at={P(L, 'l03', 0.86)} text="FOUND BY A CLAIM" size={50} />
      <CaseTag />
    </AbsoluteFill>
  );
};

const Coord: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const q = ['Who runs the company if Julian can\'t?', 'Who are the trustees?', 'Do the children understand what they\'ll inherit?'];
  const cost = ramp(f, P(L, 'l03b', 0.68), P(L, 'l03b', 0.75));
  return (
    <AbsoluteFill>
      <LuxBg seed="cd" />
      <Svg><g transform="translate(960,700)"><rect x={-90} y={-260} width={180} height={220} rx={20} fill="#5a3a22" stroke="#111" strokeWidth={6} /><rect x={-110} y={-60} width={220} height={50} rx={10} fill="#4a2e1e" stroke="#111" strokeWidth={5} /><line x1={-80} y1={-10} x2={-90} y2={120} stroke="#111" strokeWidth={10} /><line x1={80} y1={-10} x2={90} y2={120} stroke="#111" strokeWidth={10} />
        <text y={-120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill={GOLDL} opacity={0.5 + 0.4 * Math.sin(f / 12)}>?</text></g></Svg>
      {q.map((t, i) => { const o = io(f, P(L, 'l03b', 0.1 + i * 0.15), P(L, 'l03b', 0.66)); return <div key={i} style={{position: 'absolute', left: i === 1 ? 1180 : 120, top: 200 + i * 170, width: 640, opacity: o, padding: '20px 26px', borderRadius: 16, background: 'rgba(14,18,28,0.85)', border: `2px solid ${GOLDL}55`, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text}}>{t}</div>; })}
      <div style={{position: 'absolute', left: 0, width: 1920, top: 140, textAlign: 'center', opacity: cost}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text}}>Millions a year</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: GOLDL, marginTop: 10}}>one more premium · paid for fewer surprises</div></div>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 reinsurance chain on the world map
const Chain: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a = A(L, 'm01'); const p = (k: number) => P(L, 'm01', k);
  const BERMUDA: [number, number] = [-64.78, 32.3]; const MUNICH: [number, number] = [11.58, 48.14];
  const dozens = ramp(f, A(L, 'm01b'), A(L, 'm01b', 30));
  const extra = ['Tokyo', 'Singapore', 'Paris', 'Madrid', 'Stockholm', 'Toronto', 'Chicago', 'Hong Kong', 'Sydney', 'Dubai', 'Milan', 'Brussels', 'Boston', 'Atlanta', 'Seoul'];
  return (
    <AbsoluteFill>
      <FlatMap scale={330} tx={960} ty={600} arcs={[
        {from: CITIES['Los Angeles'], to: CITIES['New York'], p0: p(0.2), p1: p(0.35), color: GOLDL, width: 5, head: true},
        {from: CITIES['New York'], to: CITIES['London'], p0: p(0.55), p1: p(0.7), color: GOLDL, width: 4, head: true},
        {from: CITIES['New York'], to: BERMUDA, p0: p(0.62), p1: p(0.76), color: GOLDL, width: 4, head: true},
        {from: CITIES['London'], to: CITIES['Zurich'], p0: p(0.72), p1: p(0.84), color: GOLDL, width: 4, head: true},
        {from: CITIES['London'], to: MUNICH, p0: p(0.78), p1: p(0.9), color: GOLDL, width: 4, head: true},
        ...extra.map((c, i) => ({from: CITIES['London'], to: CITIES[c], p0: A(L, 'm01b', i * 3), p1: A(L, 'm01b', i * 3 + 20), color: 'rgba(217,180,106,0.6)', width: 2, head: false})),
      ]} hubs={[{name: 'Los Angeles', o: ramp(f, a, a + 10), label: "Julian's estate"}, {name: 'New York', o: ramp(f, p(0.3), p(0.35)), label: 'Insurer'}, {name: 'London', o: ramp(f, p(0.6), p(0.7)), label: "Lloyd's"}, {name: 'Zurich', o: ramp(f, p(0.8), p(0.85))}, ...extra.map((c, i) => ({name: c, o: ramp(f, A(L, 'm01b', i * 3 + 14), A(L, 'm01b', i * 3 + 22)), size: 0.6}))]}>
        {(proj) => { const b = proj(BERMUDA), m = proj(MUNICH); return <g><g opacity={ramp(f, p(0.7), p(0.76))}><circle cx={b[0]} cy={b[1]} r={9} fill={GOLDL} /><text x={b[0] + 14} y={b[1] + 8} fontFamily={F.head} fontWeight={900} fontSize={24} fill={CHAMP}>Bermuda</text></g>
          <g opacity={ramp(f, p(0.86), p(0.9))}><circle cx={m[0]} cy={m[1]} r={9} fill={GOLDL} /><text x={m[0] + 14} y={m[1] + 24} fontFamily={F.head} fontWeight={900} fontSize={24} fill={CHAMP}>Munich</text></g></g>; }}
      </FlatMap>
      <Statement text="Insurance companies for insurance companies." at={P(L, 'm01', 0.4)} out={A(L, 'm01b', -4)} y={90} size={54} hi={['for']} />
      <Big at={P(L, 'm01b', 0.45)} y={80} text="Dozens of companies · 3 continents" size={56} color={GOLDL} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 980, textAlign: 'center', opacity: dozens * 0.8, fontFamily: F.body, fontSize: 20, color: T.muted}}>Illustrative network</div>
    </AbsoluteFill>
  );
};

const Size: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const bond = ramp(f, P(L, 'm02', 0.55), P(L, 'm02', 0.65)); const hit = ramp(f, P(L, 'm02', 0.82), P(L, 'm02', 0.95));
  const pen = ramp(f, A(L, 'm02b'), A(L, 'm02b', 16));
  return (
    <AbsoluteFill>
      <LuxBg seed="sz" tint="160,140,220" />
      <AbsoluteFill style={{opacity: 1 - bond}}>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 300, textAlign: 'center'}}>
          <Counter f0={A(L, 'm02', 20)} f1={P(L, 'm02', 0.45)} to={785} fmt={(v) => `$${Math.round(v)} billion`} style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.text, textShadow: '0 0 60px rgba(180,140,255,0.5)'}} />
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, letterSpacing: 5, color: '#d6b8ff'}}>GLOBAL REINSURANCE CAPITAL · END OF 2025 · RECORD</div></div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: bond * (1 - pen)}}>
        <Svg><Hurricane x={1400} y={420} r={220 * (0.4 + hit * 0.6)} o={0.4 + hit * 0.6} />
          <g transform="translate(560,560)"><rect x={-260} y={-160} width={520} height={320} rx={14} fill="#f7f1e2" stroke="#111" strokeWidth={5} /><text y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#1b1a22">CATASTROPHE BOND</text>
            <text y={-30} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill="#4a3a2a">pays investors interest…</text><text y={20} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.red} opacity={hit}>…loses money if the disaster strikes</text>
            {hit > 0.5 && <path d="M -260 -160 L -40 0 L -120 40 L 60 160" stroke={T.red} strokeWidth={8} fill="none" opacity={hit} />}</g></Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: pen}}>
        <Big at={A(L, 'm02b', 4)} y={220} text="$24 billion+" sub="cat bonds issued in 2025 alone" size={130} />
        <Svg>{Array.from({length: 5}).map((_, i) => <g key={i} transform={`translate(${560 + i * 200},820)`} opacity={ramp(f, P(L, 'm02b', 0.6 + i * 0.05), P(L, 'm02b', 0.65 + i * 0.05))}><rect x={-70} y={-100} width={140} height={100} fill="#3a4a64" stroke="#111" strokeWidth={4} /><path d="M -80 -100 L 0 -150 L 80 -100 Z" fill="#5a6a84" stroke="#111" strokeWidth={4} /><text y={-36} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={18} fill="#fff">PENSION</text></g>)}</Svg>
      </AbsoluteFill>
      <Src text="Aon Reinsurance Market Dynamics (2026); Artemis cat bond data (2025)" at={A(L, 'm02', 20)} />
    </AbsoluteFill>
  );
};

const Spread: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cut = ramp(f, A(L, 'm03', 10), P(L, 'm03', 0.45), easeOut); const fl = ramp(f, P(L, 'm03', 0.6), P(L, 'm03', 0.8));
  return (
    <AbsoluteFill>
      <FlatMap scale={330} tx={960} ty={600} o={0.85} arcs={[{from: CITIES['Los Angeles'], to: CITIES['Miami'], p0: P(L, 'm03', 0.55), p1: P(L, 'm03', 0.75), color: '#ff9a50', width: 6, head: true}]} hubs={[{name: 'Los Angeles', o: fl, label: 'Wildfire'}, {name: 'Miami', o: fl, label: 'Florida prices ↑'}]} />
      <Svg>{Array.from({length: 16}).map((_, i) => { const tx = 960 + (random('sx' + i) - 0.5) * 1500 * cut, ty = 540 + (random('sy' + i) - 0.5) * 700 * cut; return <rect key={i} x={tx - 30} y={ty - 30} width={60} height={60} rx={8} fill={GOLDL} stroke="#111" strokeWidth={3} opacity={1 - fl * 0.7} transform={`rotate(${cut * random('sr' + i) * 180} ${tx} ${ty})`} />; })}</Svg>
      <Statement text="Risk is cut into pieces and spread across the world." at={A(L, 'm03', 4)} out={P(L, 'm03', 0.55)} y={110} size={56} hi={['pieces']} />
      <g />
      {fl > 0 && <Svg><Flames x={360} y={560} s={0.6} k={fl} seed={3} /></Svg>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 the stress test year
const EVENTS: [string, string, string, number][] = [['JAN', 'Wildfire', '#ff9a50', 0.14], ['MAR', '$3.4M stolen', T.cyan, 0.3], ['JUN', 'Painting torn', '#5fb3a8', 0.46], ['SEP', 'Hurricane · reef', '#b48ae0', 0.6], ['NOV', '$120M verdict', T.red, 0.8]];
const Stress: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const rec = ramp(f, A(L, 'n02'), A(L, 'n02', 16));
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return (
    <AbsoluteFill>
      <LuxBg seed="ss" tint="200,90,80" />
      <div style={{position: 'absolute', left: 120, right: 120, top: 220, display: 'flex', gap: 10}}>
        {months.map((m) => { const ev = EVENTS.find((e) => e[0] === m); const on = ev ? ramp(f, P(L, 'n01', ev[3]), P(L, 'n01', ev[3]) + 10, easeOutBack) : 0;
          return <div key={m} style={{flex: 1, height: 340, borderRadius: 12, background: ev && on > 0 ? `${ev[2]}33` : 'rgba(255,255,255,0.04)', border: `2px solid ${ev && on > 0 ? ev[2] : 'rgba(255,255,255,0.1)'}`, padding: 10, textAlign: 'center', transform: `scale(${1 + 0.06 * clamp01(on)})`}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 26, color: CHAMP}}>{m}</div>
            {ev && <div style={{opacity: clamp01(on), fontFamily: F.head, fontWeight: 900, fontSize: 24, color: T.text, marginTop: 110, lineHeight: 1.2}}>{ev[1]}</div>}</div>; })}</div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 620, opacity: rec}}>
        <svg width={1680} height={300}><LineChart x={0} y={0} w={1680} h={260} pts={[[0, 1], [0.15, 0.95], [0.3, 0.85], [0.45, 0.8], [0.6, 0.7], [0.75, 0.62], [0.9, 0.6], [1, 0.6]]} p={ramp(f, A(L, 'n02'), B(L, 'n02'))} color={T.red} fill /></svg>
        <div style={{position: 'absolute', right: 0, top: -10, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.red}}>Crane Logistics shares −40%</div></div>
      <Statement text="One terrible year." at={A(L, 'n01', 10)} y={90} size={70} hi={['terrible']} hiColor={T.red} />
      <CaseTag /><Ill text="Stress test · hypothetical year · Julian Crane is fictional" />
    </AbsoluteFill>
  );
};

const Tally: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const boxes = ramp(f, A(L, 'n03b'), A(L, 'n03b', 16));
  const theirs = 'More than $120M'; const mine = ['Deductibles', 'Unlisted items', 'Most of the stolen $3.4M', '$69M of the verdict above the tower'];
  return (
    <AbsoluteFill>
      <LuxBg seed="tl" />
      <AbsoluteFill style={{opacity: 1 - boxes}}>
        <Statement text="Which parts of the defense system hold?" at={A(L, 'n02b', 4)} out={A(L, 'n03', -4)} y={380} size={66} hi={['hold?']} />
        <Card x={140} y={180} w={760} at={A(L, 'n03', 4)} kicker="Insurers pay" title={theirs} color={T.green}><Cash x={0} y={0} p={0} /><div style={{height: 10}} /></Card>
        <Card x={1000} y={180} w={780} at={P(L, 'n03', 0.3)} kicker="Julian still pays" title="" color={T.red}>
          {mine.map((t, i) => <div key={i} style={{fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text, margin: '10px 0', opacity: ramp(f, P(L, 'n03', 0.35 + i * 0.14), P(L, 'n03', 0.4 + i * 0.14))}}>− {t}</div>)}</Card>
        <Svg><Cash x={520} y={900} p={ramp(f, A(L, 'n03', 4), P(L, 'n03', 0.4))} cols={6} rows={7} s={0.8} /></Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: boxes}}>
        <Svg>{[0, 1, 2].map((i) => <CoBox key={i} x={400 + i * 420} y={800} w={320} h={280} label={['ESTATE LLC', 'MANSION LLC', 'YACHT LTD'][i]} lid={0}>{i < 2 ? <Estate x={0} y={-50} s={0.34} kind={i ? 'villa' : 'cliff'} /> : <Yacht x={0} y={-110} s={0.28} />}</CoBox>)}
          <g transform="translate(1600,820)" opacity={ramp(f, P(L, 'n03b', 0.5), P(L, 'n03b', 0.6))}><rect x={-160} y={-300} width={320} height={300} rx={20} fill="rgba(14,18,28,0.9)" stroke={GOLDL} strokeWidth={4} /><Cash x={0} y={-40} p={1 - ramp(f, P(L, 'n03b', 0.65), B(L, 'n03b'))} cols={3} rows={6} s={0.8} /><text y={-320} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={CHAMP}>CASH & BONDS</text></g></Svg>
        <Statement text="The boxes hold. But Julian is personally liable." at={A(L, 'n03b', 4)} y={130} size={54} hi={['personally']} hiColor={T.red} />
      </AbsoluteFill>
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

const Crash: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const wipe = ramp(f, P(L, 'n04', 0.3), P(L, 'n04', 0.6)); const hedge = ramp(f, P(L, 'n04', 0.7), P(L, 'n04', 0.8));
  return (
    <AbsoluteFill>
      <LuxBg seed="cr" tint="200,90,80" />
      <Svg><Umbrella x={960} y={1000} s={1.1 * hedge} open={hedge} c="#2f9e8f" o={hedge} />
        {Array.from({length: 24}).map((_, i) => { const t = clamp01(wipe * 1.5 - i * 0.02); const x = 560 + (i % 8) * 110, y = 300 + t * 700; const blocked = hedge > 0.5 && i % 3 === 0 && y > 470;
          return <rect key={i} x={x} y={blocked ? 490 : y} width={70} height={30} rx={4} fill="#7fbf7a" stroke="#111" strokeWidth={3} opacity={t > 0 && t < 1 ? 1 : blocked ? 1 : 0} />; })}</Svg>
      <Statement text="The biggest loss isn't insured at all." at={A(L, 'n04', 4)} out={P(L, 'n04', 0.3)} y={140} size={62} hi={['isn\'t']} hiColor={T.red} />
      <Big at={P(L, 'n04', 0.32)} y={100} text="−$240 million" sub="share crash · uninsurable" size={120} color={T.red} />
      <Statement text="A hedge softened part of it. Only part." at={P(L, 'n04', 0.72)} y={900} size={50} hi={['part.']} />
      <CaseTag />
    </AbsoluteFill>
  );
};

const Hedge: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pts: [number, number][] = Array.from({length: 40}).map((_, i) => [i / 39, 0.5 + 0.35 * Math.sin(i / 5) * (i > 20 ? 1.2 : 0.6) - (i > 25 ? (i - 25) * 0.025 : 0)]);
  const floor = ramp(f, P(L, 'n04b', 0.15), P(L, 'n04b', 0.25)); const ceil = ramp(f, P(L, 'n04b', 0.4), P(L, 'n04b', 0.5));
  const X0 = 260, Y0 = 220, W = 1400, H = 600;
  return (
    <AbsoluteFill>
      <LuxBg seed="hg" />
      <Svg><rect x={X0} y={Y0} width={W} height={H} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" />
        {pts.map(([x, y], i) => i > 0 && i / 39 <= ramp(f, A(L, 'n04b'), P(L, 'n04b', 0.6)) ? <line key={i} x1={X0 + pts[i - 1][0] * W} y1={Y0 + (1 - Math.max(0.28, Math.min(0.78, pts[i - 1][1]))) * H} x2={X0 + x * W} y2={Y0 + (1 - Math.max(0.28, Math.min(0.78, y))) * H} stroke={GOLDL} strokeWidth={8} /> : null)}
        <g opacity={floor}><line x1={X0} y1={Y0 + (1 - 0.28) * H} x2={X0 + W} y2={Y0 + (1 - 0.28) * H} stroke={T.green} strokeWidth={6} strokeDasharray="20 10" /><text x={X0 + W + 20} y={Y0 + (1 - 0.28) * H + 10} fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.green}>FLOOR</text></g>
        <g opacity={ceil}><line x1={X0} y1={Y0 + (1 - 0.78) * H} x2={X0 + W} y2={Y0 + (1 - 0.78) * H} stroke={T.red} strokeWidth={6} strokeDasharray="20 10" /><text x={X0 + W + 20} y={Y0 + (1 - 0.78) * H + 10} fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>CEILING</text></g></Svg>
      <Big at={A(L, 'n04b', 4)} out={P(L, 'n04b', 0.6)} y={60} text="A collar" size={80} color={GOLDL} />
      <Statement text="Founders rarely hedge everything. They want control." at={P(L, 'n04b', 0.65)} y={880} size={50} hi={['control.']} />
      <Ill text="Simplified illustration of an options collar" />
    </AbsoluteFill>
  );
};

const NetW: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LuxBg seed="nw" />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 260, textAlign: 'center'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: CHAMP}}>JULIAN'S NET WORTH · END OF THE YEAR</div>
        <Counter f0={A(L, 'n05', 6)} f1={P(L, 'n05', 0.3)} to={680} fmt={(v) => `$${Math.round(1000 - (1000 - 680) * (v / 680))}M`} style={{fontFamily: F.head, fontWeight: 900, fontSize: 180, color: T.text, textShadow: `0 0 60px ${GOLDL}66`}} /></div>
      <Statement text="Still very rich. The insurance did its job." at={P(L, 'n05', 0.32)} out={P(L, 'n05', 0.6)} y={600} size={56} hi={['did', 'its', 'job.']} hiColor={T.green} />
      <Statement text="The largest losses came from where insurance doesn't reach." at={P(L, 'n05', 0.62)} y={600} size={56} hi={['doesn\'t', 'reach.']} hiColor={T.red} />
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 what can't be insured
const Cant: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const um = ramp(f, P(L, 'o01b', 0.3), P(L, 'o01b', 0.5));
  return (
    <AbsoluteFill>
      <LuxBg seed="cn" tint="160,160,180" />
      <Svg><LineChart x={260} y={240} w={1400} h={520} pts={[[0, 0.8], [0.2, 0.75], [0.4, 0.6], [0.55, 0.62], [0.7, 0.4], [0.85, 0.3], [1, 0.25]]} p={ramp(f, 0, P(L, 'o01', 0.8))} color={T.red} />
        <Umbrella x={1500} y={680} s={1.3 * um} open={um} o={um} /></Svg>
      <Stamp x={760} y={560} at={P(L, 'o01', 0.6)} text="NO CLAIM" size={70} />
      <Statement text="Diversification and hedging can soften it. Nothing removes it." at={P(L, 'o01b', 0.3)} y={880} size={48} hi={['Nothing']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

const Mad: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cap = ramp(f, P(L, 'o02', 0.5), P(L, 'o02', 0.75), easeOut); const feed = ramp(f, A(L, 'o02b'), A(L, 'o02b', 16));
  return (
    <AbsoluteFill>
      <LuxBg seed="md" tint="160,160,180" />
      <div style={{position: 'absolute', left: 180, top: 140, width: 760, padding: 36, background: '#efe9da', borderRadius: 6, transform: 'rotate(-2deg)', opacity: ramp(f, A(L, 'o02', 4), A(L, 'o02', 20)), boxShadow: '0 20px 50px rgba(0,0,0,0.4)'}}>
        <div style={{fontFamily: 'Georgia, serif', fontSize: 26, color: '#3a3a3a', borderBottom: '3px double #333', paddingBottom: 8}}>DECEMBER 2008</div>
        <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 64, color: '#111', lineHeight: 1.05, marginTop: 14}}>Madoff fraud collapses</div>
        <div style={{fontFamily: 'Georgia, serif', fontSize: 30, color: '#333', marginTop: 12}}>Families and charities lose billions</div></div>
      <div style={{position: 'absolute', left: 1080, top: 200, width: 700}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: CHAMP, opacity: cap}}>SIPC · NOT INSURANCE AGAINST INVESTMENT LOSSES</div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 30, height: 420, marginTop: 20, opacity: cap}}>
          <div style={{textAlign: 'center'}}><div style={{width: 160, height: 400 * cap, background: T.red, borderRadius: 8}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 28, color: T.text, marginTop: 8}}>losses</div></div>
          <div style={{textAlign: 'center'}}><div style={{width: 160, height: 8, background: T.green, borderRadius: 4}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 28, color: T.green, marginTop: 8}}>cap $500K</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 20, color: CHAMP}}>per customer</div></div></div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text, marginTop: 20, opacity: feed}}>Invested via other funds? <span style={{color: T.red}}>Not covered.</span></div></div>
      <RealTag text="REAL CASE" /><Src text="SIPC; Madoff Victim Fund" at={P(L, 'o02', 0.5)} />
    </AbsoluteFill>
  );
};

const Soft: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = (k: number) => ramp(f, P(L, 'o03b', k), P(L, 'o03b', k + 0.1));
  return (
    <AbsoluteFill>
      <LuxBg seed="sf" />
      <Svg>{[0, 1, 2].map((gen) => <g key={gen} opacity={(1 - gen * 0.3 * g(0.3)) * g(gen * 0.1)}>{Array.from({length: gen + 1 + gen}).map((_, i, arr) => { const x = 960 + (i - (arr.length - 1) / 2) * 220; return <g key={i}><circle cx={x} cy={260 + gen * 230} r={46} fill={gen === 0 ? GOLDL : gen === 1 ? '#c99a3e' : '#6a5a44'} stroke="#111" strokeWidth={4} />
        {gen > 0 && <line x1={960} y1={260 + (gen - 1) * 230 + 46} x2={x} y2={260 + gen * 230 - 46} stroke={CHAMP} strokeWidth={3} opacity={0.5} />}</g>; })}</g>)}
        {g(0.6) > 0 && Array.from({length: 4}).map((_, i) => <path key={i} d={`M ${760 + i * 140} ${700} l 20 30 l -16 20 l 22 34`} stroke={T.red} strokeWidth={6} fill="none" opacity={g(0.6)} />)}</Svg>
      <div style={{position: 'absolute', left: 120, top: 250, fontFamily: F.head, fontWeight: 900, fontSize: 30, color: CHAMP, lineHeight: '230px'}}>1st<br />2nd<br />3rd</div>
      <Statement text="Rarely a fire or a lawsuit. Usually conflict and poor preparation." at={P(L, 'o03b', 0.45)} y={900} size={46} hi={['conflict', 'preparation.']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

const Own: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const items: [string, number][] = [['Intentional harm', 0.05], ['War', 0.2], ['Punitive damages', 0.3], ['A lost reputation', 0.45], ['A family torn apart', 0.6]];
  const time = ramp(f, P(L, 'o03', 0.86), P(L, 'o03', 0.95));
  return (
    <AbsoluteFill>
      <LuxBg seed="ow" tint="160,160,180" />
      <AbsoluteFill style={{opacity: 1 - time * 0.85}}>{items.map(([t, k], i) => { const o = ramp(f, P(L, 'o03', k), P(L, 'o03', k) + 12, easeOutBack); return <div key={i} style={{position: 'absolute', left: 300 + (i % 2) * 700, top: 220 + i * 120, opacity: clamp01(o), fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}><span style={{color: T.red}}>✕</span> {t}</div>; })}</AbsoluteFill>
      <AbsoluteFill style={{opacity: time}}><Svg><Hourglass x={960} y={480} s={2.2} p={ramp(f, P(L, 'o03', 0.86), d)} /></Svg>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 800, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: GOLDL}}>Time.</div></AbsoluteFill>
    </AbsoluteFill>
  );
};

const Oldj: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Horizon top="#f6a86a" mid="#ffe2b8" ground="#2f6fa8" gy={720} sun={[1500, 560, 80]} sunC="#ffb26a" seed="oj" sea />
      <Svg><Cliff x={760} y={760} s={1.1} c="#6a5a44" /><Estate x={560} y={760} s={1} kind="cliff" lit={0.3} /><rect x={760} y={740} width={900} height={24} fill="#c9b08a" stroke="#111" strokeWidth={4} /></Svg>
      <Person x={1080} y={760} s={0.42} look={JULIAN_OLD} pose="down" mouth="smile" seed={90} gaze={1} />
      <Person x={1260} y={760} s={0.25} look={KID} pose="point" mouth="o" seed={91} flip />
      <Statement text={'"Mostly, I try not to lose things."'} at={P(L, 'o04', 0.6)} y={140} size={60} color="#1b1a22" hi={['lose']} hiColor="#8a3a1e" />
      <CaseTag />
    </AbsoluteFill>
  );
};

const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const half = ramp(f, A(L, 'p02'), A(L, 'p02', 20)); const other = ramp(f, A(L, 'p03'), A(L, 'p03', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="en" dust={80} />
      <Svg><g transform="translate(960,620)"><circle r={200} fill="none" stroke="rgba(217,180,106,0.2)" strokeWidth={30} />
        <path d={`M 0 -200 A 200 200 0 0 1 ${200 * Math.sin(Math.PI * half)} ${-200 * Math.cos(Math.PI * half)}`} stroke={GOLDL} strokeWidth={30} fill="none" />
        {other > 0 && <path d={`M 0 200 A 200 200 0 0 1 ${-200 * Math.sin(Math.PI * other)} ${200 * Math.cos(Math.PI * other)}`} stroke={T.teal} strokeWidth={30} fill="none" />}
        <text y={24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.text} opacity={half}>{other > 0.5 ? 'KEEP' : 'MAKE'}</text></g></Svg>
      <Statement text="Once you have built a fortune, an entirely different challenge begins." at={A(L, 'p01', 4)} out={A(L, 'p02', -6)} y={150} size={56} hi={['different']} />
      <Statement text="Making money is only half the game." at={A(L, 'p02', 2)} out={A(L, 'p03', -4)} y={150} size={64} hi={['half']} />
      <Statement text="The other half is making sure you don't lose it." at={A(L, 'p03', 2)} y={150} size={64} hi={['don\'t', 'lose']} hiColor={T.teal} />
    </AbsoluteFill>
  );
};

const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, 0, 20); const btn = ramp(f, P(L, 'p04', 0.35), P(L, 'p04', 0.35) + 14);
  return (
    <AbsoluteFill>
      <LuxBg seed="ou" />
      <FinnSuit x={560} y={1020} s={0.86} pose="cup" mouth="frown" brow="raise" look={0.4} />
      <div style={{position: 'absolute', left: 900, top: 300, opacity: t}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 4}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', marginTop: 14}}>the hidden side of money</div>
        <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 16, background: '#e62117', opacity: btn, transform: `scale(${0.7 + 0.3 * easeOutBack(btn)})`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 2, boxShadow: '0 20px 40px rgba(230,33,23,0.35)'}}>
          <svg width={52} height={38}><rect width={52} height={38} rx={10} fill="#fff" /><path d="M 20 10 L 36 19 L 20 28 Z" fill="#e62117" /></svg>SUBSCRIBE</div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {office: Office, team: Team, review: Review, coord: Coord, chain: Chain, size: Size, spread: Spread, stress: Stress, tally: Tally, crash: Crash, hedge: Hedge, net: NetW, cant: Cant, mad: Mad, soft: Soft, own: Own, oldj: Oldj, end: End, outro: Outro};
export const _s4 = [Painting, Tower, JULIAN, MAX, Flames, Card, NameTag, easeOut];
