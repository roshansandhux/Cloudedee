// doc06 chapter 2 (How Marriage Became an Economic Partnership) + chapter 3 (The Evolution of the Divorce Industry).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg, SepiaBg, HBar} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Svg, Coin, LineChart, pop, INK} from '../../doc/ins';
import {Depth, LightPool, Whip} from '../../doc/cine';
import {Ring, SplitHouse, Apartment, Doc, Braid, TileUS, Couch, Gavel, Pill, Scale, DANIEL, CLAIRE, MIA, SAM, DAN, CLA, GOLD, PAPER, STATES} from '../../doc/div';
import {SP, A, B, P, Lower, Src, io, Card, Ill, Sky} from './common';

// ---------------------------------------------------------------- CONTRACT: a love story, and a financial partnership
export const Contract: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const flip = ramp(f, A(L, 'b02', 0), P(L, 'b02', 0.45), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,40" seed="ctr" />
      <Svg>
        <g transform={`translate(960,560) scale(${1 + f * 0.0007})`}>
          <g transform={`scale(${Math.cos(flip * Math.PI) >= 0 ? Math.cos(flip * Math.PI) : -Math.cos(flip * Math.PI)},1)`}>
            {flip < 0.5 ? <Doc x={0} y={0} w={520} h={640} title="CERTIFICATE OF MARRIAGE" lines={7} sign={ramp(f, 10, 50)} />
              : <Doc x={0} y={0} w={520} h={640} title="PARTNERSHIP AGREEMENT" lines={11} stamp="JOINT" stampC={GOLD} stampO={ramp(f, P(L, 'b02', 0.55), P(L, 'b02', 0.7))} />}
            {flip < 0.5 && <g transform="translate(0,120)"><path d="M 0 40 C -90 -20 -60 -100 0 -60 C 60 -100 90 -20 0 40 Z" fill="#e9899a" stroke={INK} strokeWidth={6} /></g>}
          </g>
        </g>
        <Ring x={420} y={760} s={0.5} rot={-20} glow={0.6} /><Ring x={1500} y={300} s={0.4} rot={20} c="#e8e2d0" />
      </Svg>
      <Lower at={A(L, 'b01', 20)} out={A(L, 'b02', -4)} kicker="in the eyes of the law" text="What is a marriage?" color={GOLD} x={110} y={150} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 940, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text, opacity: io(f, A(L, 'b02', 4))}}>
        A love story <span style={{color: T.muted}}>+</span> <span style={{color: GOLD}}>a financial partnership</span></div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- TIMELINE: year 1 → 8, money braids together
export const Timeline: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const marks: [number, string, number][] = [[1, 'Tiny apartment · 2 salaries', A(L, 'b03', 0)], [3, 'They buy a house', A(L, 'b04', 0)], [5, 'Mia is born', P(L, 'b04', 0.33)], [8, 'Sam arrives', P(L, 'b04', 0.8)]];
  const x0 = 180, x1 = 1740; const X = (y: number) => x0 + ((x1 - x0) * y) / 15;
  const now = marks.filter((m) => f >= m[2]).length; const pv = [0.04, 0.2, 0.33, 0.53][Math.max(0, now - 1)] ?? 0;
  const p = Math.max(pv, ramp(f, A(L, 'b05', 0), B(L, 'b06', 0)) * 1);
  const dec = ['Who works more?', 'Who stays home when a kid is sick?', 'Whose career gets to grow?'];
  const mix = ramp(f, A(L, 'b06', 0), P(L, 'b06', 0.8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,100" seed="tml" />
      <Svg>
        <line x1={x0} y1={640} x2={x1} y2={640} stroke={T.dim} strokeWidth={4} />
        <Braid x0={x0} x1={x1} y={640} p={Math.max(0.03, p)} tight={1} amp={56} />
        {marks.map(([y, t, at], i) => { const k = pop(f, at, 14); if (f < at) return null;
          return <g key={y} opacity={k}><line x1={X(y)} y1={600} x2={X(y)} y2={440 - (i % 2) * 90} stroke={T.muted} strokeWidth={3} /><circle cx={X(y)} cy={640} r={14} fill={GOLD} stroke={INK} strokeWidth={4} />
            <text x={X(y)} y={420 - (i % 2) * 90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={GOLD}>YEAR {y}</text>
            <text x={X(y)} y={392 - (i % 2) * 90 + 70} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={24} fill={T.text}>{t}</text></g>; })}
        <g opacity={io(f, A(L, 'b03', 10), A(L, 'b04', 0))}><Couch x={360} y={900} s={0.5} c="#8a7a5a" /><Apartment x={600} y={920} s={0.4} lit={0.3} one={4} /></g>
        <g opacity={io(f, A(L, 'b04', 0), A(L, 'b05', 0))}><SplitHouse x={X(3)} y={930} s={0.6} lit={0.6} /></g>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const c = i % 2 ? DAN : CLA; const k = mix; const xx = 1180 + (i % 4) * 90 + Math.sin(f / 20 + i) * 10 * k; const yy = 870 + Math.floor(i / 4) * 80;
          return <g key={i} opacity={ramp(f, A(L, 'b06', 0), A(L, 'b06', 10))}><circle cx={xx} cy={yy} r={30} fill={k > 0.8 ? GOLD : c} stroke={INK} strokeWidth={4} /><text x={xx} y={yy + 10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#14141e">$</text></g>; })}
      </Svg>
      {dec.map((t, i) => <Appear key={t} at={P(L, 'b05', 0.28 + i * 0.22)} out={B(L, 'b05', 4)}><Chip x={960 - 280 + i * 30} y={170 + i * 72} text={t} color={i % 2 ? DAN : CLA} size={30} /></Appear>)}
      <Lower at={A(L, 'b06', 6)} kicker="year by year" text="Whose dollar is whose?" color={GOLD} x={110} y={160} />
      <div style={{position: 'absolute', left: 1780, top: 600, fontFamily: F.head, fontWeight: 800, fontSize: 22, color: T.muted}}>15</div>
      <Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SCALE: economies of scale
export const ScaleScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items = ['1 rent', '1 kitchen', '1 internet bill', '1 set of furniture'];
  const bars = ramp(f, A(L, 'b09', -6), A(L, 'b09', 16), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,80,70" seed="scl" />
      <Svg><SplitHouse x={480} y={720} s={1.3} lit={0.7} /></Svg>
      <Person x={400} y={860} s={0.25} look={DANIEL} mouth="smile" seed={1} /><Person x={560} y={860} s={0.25} look={CLAIRE} mouth="smile" seed={2} flip />
      {items.map((t, i) => <Appear key={t} at={P(L, 'b08', 0.04 + i * 0.13)}><Chip x={170 + (i % 2) * 360} y={160 + Math.floor(i / 2) * 76} text={t} color={T.green} size={30} /></Appear>)}
      <Lower at={P(L, 'b08', 0.68)} kicker="economists call it" text="economies of scale" color={T.green} x={110} y={920} />
      <div style={{position: 'absolute', left: 1020, top: 260, width: 780, opacity: io(f, A(L, 'b09', -6))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted, marginBottom: 20}}>COST OF LIVING (illustrative)</div>
        {[['One person alone', 1, T.cyan], ['Two people apart', 2, T.red], ['Two people together', 1.5, T.green]].map(([l, v, c], i) => <div key={i} style={{marginBottom: 34}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, marginBottom: 8}}>{l as string}</div>
          <div style={{height: 50, width: 340 * (v as number) * ramp(f, A(L, 'b09', i * 10), A(L, 'b09', i * 10 + 20), easeOut), background: c as string, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 14, boxSizing: 'border-box', fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: '#10141e'}}>{bars > 0.5 ? `×${v}` : ''}</div></div>)}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- STUDY: Ohio State (Zagorsky) – married ≈ 2×, divorced −77%
export const Study: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const div = ramp(f, A(L, 'b11', 0), P(L, 'b11', 0.5), easeOut); const end = ramp(f, A(L, 'b12', -4), A(L, 'b12', 10));
  const bar = (x: number, h: number, c: string, label: string, val: string, at: number) => { const p = ramp(f, at, at + 24, easeOut);
    return <g><rect x={x - 90} y={820 - 520 * h * p} width={180} height={520 * h * p} rx={10} fill={c} stroke={INK} strokeWidth={5} />
      <text x={x} y={870} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={T.text}>{label}</text>
      <text x={x} y={800 - 520 * h * p} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={c} opacity={p}>{val}</text></g>; };
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,80" seed="std" />
      <div style={{opacity: 1 - end * 0.75}}>
        <Svg>
          <line x1={300} y1={820} x2={1620} y2={820} stroke={T.dim} strokeWidth={4} />
          {bar(560, 0.45, T.cyan, 'Single', '1×', A(L, 'b10', 20))}
          {bar(960, 0.87, GOLD, 'Married', '≈ 2×', P(L, 'b10', 0.6))}
          {bar(1360, 0.45 * (1 - 0.77 * div), '#ff7a6a', 'Divorced', div > 0.3 ? '−77%' : '', A(L, 'b11', 0))}
        </Svg>
        <div style={{position: 'absolute', left: 110, top: 150}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: T.muted}}>WEALTH PER PERSON · VS SINGLES</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text}}>Ohio State University study</div></div>
        <Src at={A(L, 'b10', 10)} text="Zagorsky, Ohio State University (2006), NLSY data on ≈ 9,000 Americans" />
      </div>
      <Statement text="Taking a partnership apart costs far more than putting it together." at={A(L, 'b12', 30)} out={A(L, 'b13', -10)} y={380} size={60} w={1500} hi={['apart']} hiColor="#ff8a7a" />
      <Statement text="For most of history, it wasn't even an option." at={A(L, 'b13', 2)} y={420} size={64} hi={['option.']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ROME: either spouse could walk away; the dowry
const Columns: React.FC<{o?: number}> = ({o = 1}) => <Svg o={o}>{[300, 560, 1360, 1620].map((x) => <g key={x}><rect x={x - 40} y={220} width={80} height={640} fill="#d8c8a0" stroke={INK} strokeWidth={5} /><rect x={x - 60} y={200} width={120} height={30} fill="#c8b890" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((k) => <line key={k} x1={x - 20 + k * 20} y1={240} x2={x - 20 + k * 20} y2={850} stroke="#b8a880" strokeWidth={4} />)}</g>)}<rect x={200} y={150} width={1520} height={60} fill="#c8b890" stroke={INK} strokeWidth={5} /></Svg>;
export const Rome: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const apart = ramp(f, P(L, 'c01', 0.2), P(L, 'c01', 0.55), easeOut); const chest = ramp(f, P(L, 'c01', 0.7), B(L, 'c01', 0));
  return (
    <AbsoluteFill>
      <SepiaBg seed="rm" />
      <Depth ks={[[0, 960, 540, 1.08], [d, 960, 560, 1.0]]} layers={[{depth: 0.6, node: <Columns o={0.8} />}, {depth: 1, node: <>
        <Person x={860 - apart * 260} y={900} s={0.36} look={{...DANIEL, outfit: 'robe', top: '#e8e0cc', accent: '#9a3a2a'}} flip mouth="flat" seed={1} />
        <Person x={1060 + apart * 260} y={900} s={0.36} look={{...CLAIRE, outfit: 'robe', top: '#d8c0a0', accent: '#4a6a8a', hair: 'bun'}} mouth="flat" seed={2} />
        <Svg><g transform={`translate(${960},${860})`} opacity={chest}><rect x={-90} y={-70} width={180} height={90} rx={8} fill="#7a4a2a" stroke={INK} strokeWidth={6} /><path d="M -90 -70 Q 0 -130 90 -70" fill="#8a5a36" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <Coin key={i} x={-60 + i * 30 + chest * (i % 2 ? 120 : -120) * ramp(f, B(L, 'c01', -30), B(L, 'c01', 0))} y={-80 - (i % 2) * 10} r={16} />)}
          <text y={60} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={34} fill="#3a2a1a">DOWRY</text></g></Svg></>}]} />
      <Lower at={A(L, 'c01', 8)} kicker="ancient Rome" text="either spouse could walk away" color="#9a3a2a" out={A(L, 'c02', -4)} x={110} y={140} />
      <Statement text="Even 2,000 years ago, divorce was partly a financial negotiation." at={A(L, 'c02', 0)} y={130} size={46} w={1600} color="#2a1e12" hi={['financial']} hiColor="#9a3a2a" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- HENRY VIII: the Pope refused; the 1530s break with Rome
export const Henry: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const brk = ramp(f, P(L, 'c04', 0.45), P(L, 'c04', 0.75), easeOut);
  return (
    <AbsoluteFill>
      <SepiaBg seed="hn" dark />
      <Svg>
        <g transform="translate(960,560)">
          <g transform={`translate(${-brk * 280},0) rotate(${-brk * 6})`}><path d="M -360 -260 L -20 -260 L -40 -100 L 0 0 L -30 120 L -10 260 L -360 260 Z" fill="#d9c9a4" stroke={INK} strokeWidth={6} />
            <text x={-190} y={-160} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={44} fill="#3a2a1a">ENGLAND</text>
            <g transform="translate(-190,40) scale(1.1)"><path d="M -80 0 L -80 -60 L -40 -30 L 0 -80 L 40 -30 L 80 -60 L 80 0 Z" fill={GOLD} stroke={INK} strokeWidth={6} /><rect x={-80} y={0} width={160} height={24} fill={GOLD} stroke={INK} strokeWidth={6} /></g></g>
          <g transform={`translate(${brk * 280},0) rotate(${brk * 6})`}><path d="M 20 -260 L 360 -260 L 360 260 L -10 260 L 10 120 L -20 0 L 20 -100 Z" fill="#cdbd98" stroke={INK} strokeWidth={6} />
            <text x={190} y={-160} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={44} fill="#3a2a1a">ROME</text>
            <g transform="translate(190,40)"><rect x={-12} y={-110} width={24} height={200} fill="#8a6a3a" stroke={INK} strokeWidth={5} /><rect x={-70} y={-60} width={140} height={24} fill="#8a6a3a" stroke={INK} strokeWidth={5} /></g></g>
        </g>
      </Svg>
      <Stamp x={1180} y={300} at={P(L, 'c04', 0.2)} text="ANNULMENT REFUSED" color="#9a2a2a" size={52} rot={-8} out={P(L, 'c04', 0.5)} />
      <Lower at={A(L, 'c03', 6)} out={A(L, 'c04', -4)} kicker="medieval Europe" text="marriage almost impossible to undo" color="#c0a060" x={110} y={150} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 64, color: '#f0e0c0', opacity: io(f, P(L, 'c04', 0.5))}}>1530s</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PARLIAMENT: 314 Acts in ~150 years, almost all to wealthy men
export const Parliament: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const n = Math.round(ramp(f, A(L, 'c06', 0), P(L, 'c06', 0.6)) * 314); const lux = ramp(f, A(L, 'c07', -4), A(L, 'c07', 10));
  return (
    <AbsoluteFill>
      <SepiaBg seed="pl" dark />
      <Svg o={1 - lux * 0.85}>
        <g transform="translate(960,560)"><rect x={-520} y={-80} width={1040} height={260} fill="#a89070" stroke={INK} strokeWidth={6} />
          {Array.from({length: 13}).map((_, i) => <rect key={i} x={-500 + i * 80} y={-40} width={36} height={180} fill="#6a5a40" stroke={INK} strokeWidth={4} />)}
          <rect x={-60} y={-380} width={120} height={300} fill="#b8a080" stroke={INK} strokeWidth={6} /><path d="M -80 -380 L 0 -470 L 80 -380 Z" fill="#8a7050" stroke={INK} strokeWidth={6} />
          <circle cx={0} cy={-300} r={36} fill="#f0e0c0" stroke={INK} strokeWidth={5} /><line x1={0} y1={-300} x2={0} y2={-324} stroke={INK} strokeWidth={4} /><line x1={0} y1={-300} x2={16} y2={-300} stroke={INK} strokeWidth={4} /></g>
        {Array.from({length: n}).map((_, i) => <rect key={i} x={160 + (i % 40) * 40} y={810 + Math.floor(i / 40) * 26} width={30} height={18} fill={PAPER} stroke={INK} strokeWidth={2} />)}
      </Svg>
      <div style={{position: 'absolute', left: 110, top: 150, opacity: 1 - lux}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: '#e0d0b0'}}>ENGLAND · 1700 → 1857</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: '#f8ecd4'}}>a private Act of Parliament</div></div>
      <div style={{position: 'absolute', right: 110, top: 140, textAlign: 'right', opacity: ramp(f, A(L, 'c06', 0), A(L, 'c06', 10))}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: '#f8ecd4', lineHeight: 1}}>{n}</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: '#e0c080'}}>DIVORCES IN ~150 YEARS</div></div>
      <Statement text="A luxury product. Only money and power could buy it." at={A(L, 'c07', 2)} y={420} size={62} w={1500} hi={['luxury', 'product.']} hiColor="#e0c080" color="#fff4dc" />
      <Src at={A(L, 'c06', 6)} text="UK Parliament, Living Heritage: 314 divorce Acts, 1700–1857" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COURTS: 1857 court; proving fault; staged evidence
export const Courts: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fault = ramp(f, A(L, 'c09', -6), A(L, 'c09', 8)); const staged = ramp(f, A(L, 'c10b', -8), A(L, 'c10b', 8));
  const flash = f > P(L, 'c10b', 0.55) && f < P(L, 'c10b', 0.55) + 6 ? 1 : 0;
  return (
    <AbsoluteFill>
      <SepiaBg seed="ct" dark />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - fault}}>
        <Svg><g transform="translate(960,860)"><rect x={-420} y={-300} width={840} height={300} fill="#c8b890" stroke={INK} strokeWidth={6} /><path d="M -460 -300 L 0 -470 L 460 -300 Z" fill="#b8a880" stroke={INK} strokeWidth={6} />
          {Array.from({length: 6}).map((_, i) => <rect key={i} x={-360 + i * 140} y={-270} width={50} height={270} fill="#e0d4b0" stroke={INK} strokeWidth={4} />)}<text y={-330} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={40} fill="#3a2a1a">COURT</text></g>
          <Gavel x={1560} y={900} s={0.8} hit={ramp(f, P(L, 'c08', 0.2), P(L, 'c08', 0.25)) * (1 - ramp(f, P(L, 'c08', 0.25), P(L, 'c08', 0.35)))} /></Svg>
        <div style={{position: 'absolute', left: 110, top: 140, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 90, color: '#f8ecd4'}}>1857</div>
        <Lower at={P(L, 'c08', 0.5)} kicker="and in America" text="each state wrote its own rules" color="#e0c080" x={1100} y={160} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: fault * (1 - staged)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: '#fff4dc'}}>You had to prove <span style={{color: '#ff8a7a'}}>fault</span></div>
        {['Adultery', 'Cruelty', 'Abandonment'].map((t, i) => <Appear key={t} at={P(L, 'c09', 0.55 + i * 0.12)}><Chip x={560 + i * 400} y={420} text={t} color="#ff8a7a" size={40} center /></Appear>)}
        {['staged evidence', 'travel to easier states', 'lawyers · investigators · photographers'].map((t, i) => <Appear key={t} at={P(L, 'c10', 0.1 + i * 0.28)}><Chip x={960} y={600 + i * 90} text={t} color="#e0c080" size={32} center /></Appear>)}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: staged}}>
        <div style={{position: 'absolute', left: 260, top: 160, width: 760, height: 760, transform: `rotate(-3deg) scale(${1 + ramp(f, A(L, 'c10b', 0), d) * 0.05})`, background: '#efe6d0', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', padding: 34, boxSizing: 'border-box'}}>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 30, letterSpacing: 2, color: '#2a2a2a', textAlign: 'center', borderBottom: '3px double #2a2a2a', paddingBottom: 10}}>THE EVENING CHRONICLE</div>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 900, fontSize: 64, color: '#1a1a1a', lineHeight: 1.05, marginTop: 20}}>“EVIDENCE” FOR SALE</div>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 26, color: '#3a3a3a', marginTop: 12}}>Staged hotel-room scenes, arranged for a fee</div>
          <div style={{marginTop: 26, height: 340, background: '#2a2a2a', position: 'relative', overflow: 'hidden'}}>
            <Svg style={{width: 692, height: 340}}><rect x={60} y={180} width={300} height={120} fill="#5a5a5a" /><rect x={40} y={150} width={60} height={160} fill="#6a6a6a" /><circle cx={540} cy={120} r={50} fill="#4a4a4a" /><rect x={500} y={170} width={80} height={170} fill="#4a4a4a" /></Svg>
          </div>
        </div>
        <Svg><g transform="translate(1440,640)"><rect x={-120} y={-80} width={240} height={160} rx={14} fill="#2a2a30" stroke={INK} strokeWidth={6} /><circle cx={0} cy={0} r={56} fill="#1a1a20" stroke="#888" strokeWidth={8} /><rect x={60} y={-130} width={70} height={50} fill="#d8d8d8" stroke={INK} strokeWidth={5} /></g></Svg>
        <AbsoluteFill style={{background: '#fff', opacity: flash * 0.6}} />
        <Lower at={A(L, 'c10b', 6)} kicker="New York · most of the 20th century" text="adultery: essentially the only ground" color="#e0c080" x={1080} y={860} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- NO-FAULT: California 1969 → New York 2010
export const NoFault: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const spread = ramp(f, A(L, 'c13', 0), P(L, 'c13', 0.6)); const ny = f > P(L, 'c13', 0.65);
  const yr = Math.round(1969 + ramp(f, A(L, 'c13', 0), P(L, 'c13', 0.7)) * 41);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,70,110" seed="nf" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - ramp(f, A(L, 'c13', -6), A(L, 'c13', 6)), transform: `scale(${1 + Math.min(f, 600) * 0.00016}) translateX(${-Math.min(f, 600) * 0.05}px)`, transformOrigin: '50% 55%'}}>
        <Svg><Doc x={620} y={560} w={520} h={680} title="FAMILY LAW ACT · 1969" lines={12} sign={ramp(f, P(L, 'c11', 0.3), P(L, 'c11', 0.55))} stamp="NO FAULT" stampC={T.green} stampO={ramp(f, A(L, 'c12', 0), A(L, 'c12', 12))} rot={-2} />
          <g transform={`translate(${740 + ramp(f, P(L, 'c11', 0.3), P(L, 'c11', 0.55)) * 160},${820}) rotate(30)`}><rect x={-8} y={-120} width={16} height={140} fill="#2a3a8a" stroke={INK} strokeWidth={4} /><path d="M -8 20 L 0 44 L 8 20 Z" fill="#d8b25a" /></g></Svg>
        <div style={{position: 'absolute', left: 1080, top: 260}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>CALIFORNIA</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, lineHeight: 1}}>1969</div>
          <div style={{fontFamily: F.head, fontWeight: 700, fontSize: 30, color: T.muted, marginTop: 10}}>signed by Gov. Ronald Reagan · in effect 1970</div>
          <Appear at={A(L, 'c12', 6)} style={{position: 'relative', inset: 'auto'}}><div style={{marginTop: 40, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.green}}>No villain required.</div></Appear></div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'c13', -6), A(L, 'c13', 6))}}>
        <Svg><TileUS x={420} y={170} cell={88} color={(st, i) => (st === 'CA' ? T.green : st === 'NY' ? (ny ? GOLD : '#2a3448') : (i * 37) % 51 / 51 < spread ? '#3f9a6a' : '#2a3448')} pop={(st) => (st === 'NY' && ny ? Math.abs(Math.sin(f / 7)) : 0)} /></Svg>
        <div style={{position: 'absolute', left: 1500, top: 820, fontFamily: F.head, fontWeight: 900, fontSize: 84, color: ny ? GOLD : T.text}}>{yr}</div>
        <Appear at={P(L, 'c13', 0.65)}><div style={{position: 'absolute', left: 1240, top: 200, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: GOLD}}>New York: the last, in 2010</div></Appear>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RATE: peak ~5/1,000 around 1980 → 2.3 today; the fight moves to "who gets what"
export const Rate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [[1950, 2.6], [1960, 2.2], [1965, 2.5], [1970, 3.5], [1975, 4.8], [1980, 5.2], [1985, 5.0], [1990, 4.7], [1995, 4.4], [2000, 4.0], [2005, 3.6], [2010, 3.6], [2015, 3.1], [2020, 2.3], [2024, 2.3]];
  const nx = (y: number) => (y - 1950) / 74, ny = (v: number) => v / 6;
  const p = ramp(f, A(L, 'c14', 0), B(L, 'c15', 0)); const twist = ramp(f, A(L, 'c16', -6), A(L, 'c16', 8));
  const assets = ['House + mortgage', 'Retirement accounts', 'Pensions', 'Businesses', 'Stock options'];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,90" seed="rt" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - twist}}>
        <Svg><LineChart x={260} y={260} w={1400} h={560} pts={pts.map(([y, v]) => [nx(y), ny(v)])} p={p} color={GOLD} axis fill />
          {[1950, 1970, 1990, 2010].map((y) => <text key={y} x={260 + nx(y) * 1400} y={870} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>{y}</text>)}
          <g opacity={ramp(f, P(L, 'c14', 0.6), P(L, 'c14', 0.75))}><circle cx={260 + nx(1980) * 1400} cy={820 - ny(5.2) * 560} r={16} fill={T.red} /><text x={260 + nx(1980) * 1400} y={790 - ny(5.2) * 560} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>≈ 5 per 1,000 · peak</text></g>
          <g opacity={ramp(f, P(L, 'c15', 0.5), P(L, 'c15', 0.7))}><circle cx={260 + 1400} cy={820 - ny(2.3) * 560} r={16} fill={T.cyan} /><text x={1600} y={760 - ny(2.3) * 560} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.cyan}>2.3 today</text></g></Svg>
        <div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted}}>US DIVORCES PER 1,000 PEOPLE (approx.)</div>
        <Src text="CDC / NCHS historical rates (rounded)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: twist}}>
        <div style={{position: 'absolute', left: 150, top: 200, width: 700, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted}}>WHO WAS WRONG?</div>
          <div style={{margin: '30px auto', width: 300 * (1 - 0.6 * ramp(f, P(L, 'c16', 0.1), P(L, 'c16', 0.3))), height: 300 * (1 - 0.6 * ramp(f, P(L, 'c16', 0.1), P(L, 'c16', 0.3))), borderRadius: '50%', background: '#ff8a7a44', border: '4px solid #ff8a7a'}} /></div>
        <div style={{position: 'absolute', left: 1000, top: 200, width: 800, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: GOLD}}>WHO GETS WHAT?</div>
          <div style={{margin: '30px auto', width: 200 + 260 * ramp(f, P(L, 'c16', 0.2), P(L, 'c16', 0.4)), height: 200 + 260 * ramp(f, P(L, 'c16', 0.2), P(L, 'c16', 0.4)), borderRadius: '50%', background: '#f2c14e33', border: `4px solid ${GOLD}`}} /></div>
        {assets.map((t, i) => <Appear key={t} at={P(L, 'c16', 0.55 + i * 0.08)}><div style={{position: 'absolute', left: 1400 - 220, top: 330 + i * 70, width: 440, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>{t}
          {f > A(L, 'c17', i * 12) && <span style={{marginLeft: 12, fontSize: 20, padding: '4px 10px', borderRadius: 8, background: T.cyan, color: '#10141e'}}>+ expert</span>}</div></Appear>)}
      </div>
    </AbsoluteFill>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {contract: Contract, timeline: Timeline, scale: ScaleScene, study: Study, rome: Rome, henry: Henry, parliament: Parliament, courts: Courts, nofault: NoFault, rate: Rate};
