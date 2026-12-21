// doc10 ch11 (Medical Emergency) + ch12 (Building Wealth) + ch13 (Lose Everything?).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Gauge} from '../../doc/pay';
import {US, CA, Hen, Egg, DuoBg, Room, Amount, PairBars, CoinStack, ALEX_WORK, CHRIS_WORK, INK, sh} from '../../doc/usca';
import {SP, A, P, Big, Src, SrcTop, Svg, Duel, Push, Sim} from './common';
import {Jar} from './s0';
import {Weeks} from './s2';

const Bn = (L: SP['L'], id: string) => L[id]?.b ?? 0;

// ---------------------------------------------------------------- helpers
const Ekg: React.FC<{y: number; f: number; spike: number; c?: string; o?: number}> = ({y, f, spike, c = '#ff5a50', o = 1}) => {
  const pts: string[] = [];
  for (let x = 0; x <= 1920; x += 8) { const ph = ((x + f * 9) % 480); let v = 0;
    if (ph > 200 && ph < 216) v = -20; else if (ph >= 216 && ph < 230) v = 90 * (1 + 2 * spike); else if (ph >= 230 && ph < 246) v = -160 * (1 + spike); else if (ph >= 246 && ph < 262) v = 40;
    pts.push(`${x},${y - v * 0.6 + Math.sin(x / 13 + f) * 6 * spike}`); }
  return <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" opacity={o} style={{filter: `drop-shadow(0 0 10px ${c})`}} />;
};
const Ambulance: React.FC<{x: number; y: number; s?: number; flip?: boolean; f: number}> = ({x, y, s = 1, flip, f}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <ellipse cx={0} cy={8} rx={250} ry={18} fill="rgba(0,0,0,0.35)" />
    <rect x={-240} y={-230} width={330} height={220} rx={14} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
    <path d="M 90 -170 L 180 -170 L 240 -90 L 240 -10 L 90 -10 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 110 -155 L 172 -155 L 220 -95 L 110 -95 Z" fill="#bfe0f5" stroke={INK} strokeWidth={4} />
    <rect x={-240} y={-90} width={480} height={22} fill="#e8504d" />
    <path d="M -95 -190 h 30 v 30 h 30 v 30 h -30 v 30 h -30 v -30 h -30 v -30 h 30 Z" fill="#e8504d" stroke={INK} strokeWidth={3} />
    <rect x={-40} y={-250} width={60} height={20} rx={6} fill={(Math.floor(f / 6) % 2) ? '#ff5a50' : '#4f8fe8'} style={{filter: 'drop-shadow(0 0 16px #ff5a50)'}} />
    {[-150, 150].map((wx) => <g key={wx} transform={`translate(${wx},-8)`}><circle r={42} fill="#1c1f26" stroke={INK} strokeWidth={5} /><circle r={18} fill="#9aa4ae" /></g>)}
  </g>
);
const Pill: React.FC<{x: number; y: number; s?: number; c?: string; rot?: number; o?: number}> = ({x, y, s = 1, c = '#e8504d', rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-120} width={140} height={190} rx={18} fill={c} stroke={INK} strokeWidth={5} opacity={0.85} />
    <rect x={-80} y={-160} width={160} height={50} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
    <rect x={-56} y={-70} width={112} height={90} rx={8} fill="#f4f1ea" /><text y={-18} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill="#1b1a22">Rx</text>
  </g>
);
const AcctCard: React.FC<{x: number; y: number; w?: number; title: string; c: string; rows: [string, string][]; at: number; step: number; f: number; tag?: string}> = ({x, y, w = 760, title, c, rows, at, step, f, tag}) => {
  const o = ramp(f, at, at + 14, easeOutBack);
  return (
    <g transform={`translate(${x},${y + (1 - o) * 40})`} opacity={o}>
      <rect x={8} y={12} width={w} height={130 + rows.length * 84} rx={26} fill="rgba(0,0,0,0.35)" />
      <rect x={0} y={0} width={w} height={130 + rows.length * 84} rx={26} fill="#0e1626" stroke={c} strokeWidth={5} />
      <text x={36} y={76} fontFamily={F.head} fontWeight={900} fontSize={50} fill={c}>{title}</text>
      {tag && <text x={w - 36} y={74} textAnchor="end" fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={4} fill={T.muted}>{tag}</text>}
      {rows.map(([k, v], i) => { const ro = ramp(f, at + 14 + i * step, at + 26 + i * step);
        return <g key={i} opacity={ro} transform={`translate(${(1 - ro) * -16},0)`}><line x1={36} y1={110 + i * 84} x2={w - 36} y2={110 + i * 84} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
          <text x={36} y={164 + i * 84} fontFamily={F.body} fontWeight={700} fontSize={30} fill={T.muted}>{k}</text>
          <text x={w - 36} y={164 + i * 84} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>{v}</text></g>; })}
    </g>
  );
};

// ---------------------------------------------------------------- CH11 medical emergency
const Morning: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const spike = ramp(f, P(L, 'l01', 0.6), P(L, 'l01', 0.8));
  const pulse = spike * (0.5 + 0.5 * Math.sin(f / 4));
  return (
    <AbsoluteFill style={{background: '#05070c'}}>
      <Room wall="#1a2236" floor="#10141c" night y={860} />
      <Svg><Ekg y={560} f={f} spike={spike} /></Svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, transparent 40%, rgba(200,30,30,${0.45 * pulse}) 100%)`}} />
      <Big at={A(L, 'l01', 2)} y={170} text="AGE 45" size={100} sub="everything is going perfectly" />
      <Statement text="Until one morning…" at={P(L, 'l01', 0.5)} y={760} size={60} hi={['morning…']} hiColor="#ff8a80" />
    </AbsoluteFill>
  );
};

const Er: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const go = ramp(f, A(L, 'l03'), P(L, 'l03', 0.3), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="er" dark={0.2} />
      <Push d={d} z={[1, 1.06]}>
        <Svg>
          <rect x={0} y={760} width={1920} height={320} fill="#151a22" />
          <Ambulance x={-200 + 680 * go} y={800} s={0.85} f={f} />
          <Ambulance x={2120 - 680 * go} y={800} s={0.85} f={f} flip />
          <line x1={960} y1={140} x2={960} y2={1000} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
        </Svg>
      </Push>
      <Statement text="Same morning. Same heart attack." at={A(L, 'l02', 2)} out={A(L, 'l03')} y={200} size={56} hi={['heart']} hiColor="#ff8a80" />
      <Statement text="Stent · hospital stay · months of recovery" at={P(L, 'l03', 0.3)} out={P(L, 'l03', 0.7)} y={200} size={48} />
      <Stamp x={960} y={330} at={P(L, 'l03', 0.72)} text="NOBODY ASKS ABOUT MONEY FIRST" color={T.gold} size={48} rot={-3} />
      <Sim />
    </AbsoluteFill>
  );
};

const Usbill: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const plan = ramp(f, P(L, 'l04', 0.35), P(L, 'l04', 0.55), easeOut); const cap = ramp(f, A(L, 'l05'), P(L, 'l05', 0.3), easeOut);
  const shield = ramp(f, A(L, 'l06'), P(L, 'l06', 0.3), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="ub" split={0.7} />
      <Svg>
        <g transform="translate(260,220)">
          <text x={0} y={0} fontFamily={F.head} fontWeight={900} fontSize={40} fill="#9cc4ff">ALEX'S HOSPITAL BILL · tens of thousands</text>
          <rect x={0} y={40} width={1400} height={110} rx={14} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" strokeWidth={2} />
          <rect x={0} y={40} width={1400 * 0.82 * plan} height={110} rx={14} fill={US} />
          <text x={30} y={110} fontFamily={F.head} fontWeight={900} fontSize={36} fill="#fff" opacity={plan}>EMPLOYER PLAN PAYS MOST</text>
          <rect x={1400 * 0.82} y={40} width={1400 * 0.18 * plan} height={110} rx={14} fill="#e8c24a" />
          <text x={1400 * 0.91} y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#3a2c08" opacity={plan}>ALEX</text>
          <g opacity={cap} transform="translate(0,260)">
            <text x={0} y={0} fontFamily={F.head} fontWeight={800} fontSize={28} letterSpacing={4} fill={T.muted}>OUT-OF-POCKET MAXIMUM · 2026 · ONE PERSON</text>
            <line x1={0} y1={40} x2={1400} y2={40} stroke="#ff8a80" strokeWidth={6} strokeDasharray="20 12" />
            <text x={1400} y={100} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={70} fill="#ff8a80">$10,600 max</text>
          </g>
        </g>
        <g transform={`translate(560,790) scale(${shield})`} opacity={shield}>
          <path d="M 0 -110 L 100 -70 L 92 20 Q 80 92 0 124 Q -80 92 -92 20 L -100 -70 Z" fill="#45d98a" stroke={INK} strokeWidth={5} />
          <text y={16} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#0f3320">2022</text>
        </g>
      </Svg>
      <Statement text="Many plans set the limit lower." at={P(L, 'l05', 0.4)} out={A(L, 'l06')} y={700} size={46} hi={['lower.']} />
      <Stamp x={1300} y={860} at={P(L, 'l05', 0.72)} out={A(L, 'l06')} text="PAINFUL · NOT A DISASTER" color={T.gold} size={48} rot={-4} />
      <div style={{position: 'absolute', left: 680, top: 740, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, opacity: shield}}>No Surprises Act: most surprise <br />out-of-network ER bills banned</div>
      <Src text="HHS/CMS 2026 maximum out-of-pocket ($10,600 self-only) · No Surprises Act (2022)" />
    </AbsoluteFill>
  );
};

const Cabill: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const meds = ramp(f, P(L, 'l07', 0.55), P(L, 'l07', 0.75), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="cb" split={0.7} />
      <Svg>
        <g transform="translate(220,240)" opacity={1 - 0.6 * meds}>
          <rect x={0} y={0} width={620} height={380} rx={22} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <rect x={0} y={0} width={620} height={80} rx={22} fill={CA} /><rect x={0} y={60} width={620} height={20} fill={CA} />
          <text x={30} y={54} fontFamily={F.head} fontWeight={900} fontSize={32} fill="#fff">ONTARIO HEALTH (OHIP)</text>
          {['Hospital stay', 'Heart surgery', 'Doctors'].map((t, i) => { const o = ramp(f, P(L, 'l07', 0.08 + i * 0.12), P(L, 'l07', 0.08 + i * 0.12) + 10);
            return <g key={i} opacity={o}><text x={30} y={160 + i * 80} fontFamily={F.body} fontWeight={700} fontSize={34} fill="#2a2e36">{t}</text><text x={590} y={160 + i * 80} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#1a8a4a">CA$0</text></g>; })}
        </g>
        <g opacity={meds}>
          <Pill x={1180} y={560} s={1.1} rot={-8} /><Pill x={1380} y={580} s={1.2} c="#4f8fe8" rot={6} /><Pill x={1580} y={560} s={1} c="#e8c24a" rot={-4} />
        </g>
      </Svg>
      <Statement text="Medicines for life: not fully public." at={P(L, 'l07', 0.7)} out={A(L, 'l08')} y={760} x={1380} w={900} size={46} hi={['not']} hiColor="#ff8a80" />
      <Statement text="Employer drug plan → or income-based provincial help" at={P(L, 'l08', 0.3)} y={760} x={1380} w={900} size={42} hi={['Employer']} />
      <Src text="Ontario Ministry of Health – OHIP+, Trillium Drug Program" />
    </AbsoluteFill>
  );
};

const Income: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = Math.round(8 * ramp(f, P(L, 'l09', 0.5), Bn(L, 'l09')));
  return (
    <Duel d={d} seed="ic"
      l={{art: <Weeks x={130} y={330} n={8} fill={w} per={4} c="#e8c24a" cell={160} />, text: 'No state program in Michigan · sick days + employer disability insurance (if any)', textAt: P(L, 'l10', 0.55), y: 560, textColor: '#9cc4ff'}}
      r={{art: <Weeks x={130} y={330} n={8} fill={w} per={4} c="#45d98a" cell={160} />, text: 'EI sickness benefits · up to 26 weeks', textAt: P(L, 'l10', 0.15), y: 560, textColor: '#ffb3ae'}}>
      <Statement text="Lost income: about two months off work." at={A(L, 'l09', 2)} y={180} size={50} hi={['Lost']} />
      <Src text="Service Canada – EI sickness benefits (26 weeks since Dec 2022) · Michigan UIA" />
    </Duel>
  );
};

const Wait: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = Math.round(22 * ramp(f, P(L, 'l11', 0.2), P(L, 'l11', 0.6), (x) => x));
  return (
    <AbsoluteFill>
      <DuoBg seed="wt" split={0.6} />
      <Svg><Weeks x={330} y={380} n={26} fill={w} per={13} c={CA} cell={82} label="ONTARIO · REFERRAL → TREATMENT (MEDIAN)" /></Svg>
      <Big at={P(L, 'l11', 0.45)} y={650} text="≈ 22 WEEKS" size={120} color="#ffb3ae" sub="the shortest in Canada · other provinces wait longer" />
      <Statement text="Canada's own cost: time." at={A(L, 'l11', 2)} y={150} size={60} hi={['time.']} />
      <Src text="Fraser Institute, Waiting Your Turn 2026" />
    </AbsoluteFill>
  );
};

const Premiums: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'l12', 0.2), P(L, 'l12', 0.7), (x) => x); const both = ramp(f, A(L, 'l13'), P(L, 'l13', 0.3), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="pm" />
      <Svg o={1 - both}>
        {Array.from({length: 43}).map((_, i) => { const on = g * 43 > i; const h = 40 + i * 6;
          return <rect key={i} x={260 + i * 32} y={880 - h * (on ? 1 : 0)} width={24} height={h * (on ? 1 : 0)} rx={4} fill={i < 9 ? '#8fb8f0' : '#e8c24a'} />; })}
        <text x={260} y={920} fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>AGE 22</text><text x={1640} y={920} textAnchor="end" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>65</text>
      </Svg>
      <div style={{opacity: 1 - both}}><Amount x={960} y={200} at={P(L, 'l12', 0.3)} to={300000} dur={90} size={130} label="Alex · premiums + deductibles · working life" color="#e8c24a" /></div>
      <Statement text="Chris paid through taxes. Alex paid through premiums." at={P(L, 'l13', 0.1)} y={330} size={58} hi={['taxes.', 'premiums.']} />
      <Statement text="Both paid. Just differently." at={P(L, 'l13', 0.65)} y={560} size={80} hi={['differently.']} />
      <Sim />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 wealth
const Savers: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Room wall="#263042" floor="#1a1f2a" />
      <Push d={d} z={[1, 1.06]} oy={700}>
        <Svg>
          <rect x={300} y={680} width={1320} height={26} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
          {[560, 1360].map((x, i) => <g key={i} transform={`translate(${x},600)`}><rect x={-120} y={-150} width={240} height={150} rx={12} fill="#1a1d26" stroke={INK} strokeWidth={5} />
            <polyline points={Array.from({length: 9}).map((_, k) => `${-100 + k * 25},${-30 - k * 10 - Math.sin(f / 10 + k) * 6}`).join(' ')} fill="none" stroke={i ? '#ff8a80' : '#9cc4ff'} strokeWidth={5} /></g>)}
        </Svg>
        <Person x={330} y={940} s={0.44} look={ALEX_WORK} pose="type" seed={2} />
        <Person x={1590} y={940} s={0.44} look={CHRIS_WORK} pose="type" seed={3} flip />
      </Push>
      <Statement text="Both get serious about investing." at={A(L, 'm01', 2)} y={140} size={56} hi={['investing.']} />
    </AbsoluteFill>
  );
};

const K401: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const coins = ramp(f, P(L, 'm02', 0.6), P(L, 'm02', 0.9), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="k4" split={0.6} />
      <Svg>
        <AcctCard x={200} y={220} title="401(k)" c="#9cc4ff" tag="ALEX · WORK PLAN" f={f} at={A(L, 'm02', 2)} step={40}
          rows={[['Limit 2026', '$24,500 / year'], ['Goes in', 'before tax'], ['Employer match', '50¢ per $1 · up to 6%']]} />
        <CoinStack x={1400} y={760} n={10 * coins} r={60} />
        <CoinStack x={1560} y={760} n={5 * coins} r={60} c="#45d98a" />
      </Svg>
      <Stamp x={1480} y={330} at={P(L, 'm02', 0.85)} text="FREE MONEY" color="#45d98a" size={64} rot={-6} />
      <SrcTop text="IRS Notice 2025-67 (2026 limits)" />
    </AbsoluteFill>
  );
};

const Roth: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const grow = ramp(f, P(L, 'm03', 0.5), Bn(L, 'm03'), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="ro" split={0.6} />
      <Svg>
        <AcctCard x={200} y={240} title="ROTH IRA" c="#9cc4ff" tag="ALEX" f={f} at={A(L, 'm03', 2)} step={45}
          rows={[['Limit 2026', '$7,500 / year'], ['Goes in', 'already taxed'], ['Comes out', 'tax-free in retirement']]} />
        <g transform="translate(1420,800)">
          <rect x={-40} y={-40 - 300 * grow} width={80} height={300 * grow} rx={12} fill="#45d98a" />
          {[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 90 * grow} cy={-80 - 300 * grow + Math.abs(i - 1) * 40} r={60 * grow} fill="#2fae6a" stroke={INK} strokeWidth={4} />)}
          <rect x={-120} y={-40} width={240} height={80} rx={12} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
        </g>
      </Svg>
      <SrcTop text="IRS – Roth IRA contribution limit 2026" />
    </AbsoluteFill>
  );
};

const Rrsp: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DuoBg seed="rr" split={0.6} />
      <Svg>
        <AcctCard x={960} y={220} title="RRSP" c="#ffb3ae" tag="CHRIS · LIKE A 401(k)" f={f} at={A(L, 'm04', 2)} step={45}
          rows={[['Room', '18% of last year\'s income'], ['Max 2026', 'CA$33,810'], ['Goes in', 'tax-deductible'], ['Employer', 'match too']]} />
        <CoinStack x={460} y={760} n={12 * ramp(f, P(L, 'm04', 0.4), Bn(L, 'm04'))} r={60} />
      </Svg>
      <SrcTop text="CRA – RRSP dollar limit 2026" />
    </AbsoluteFill>
  );
};

const Tfsa: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const loop = ramp(f, P(L, 'm05', 0.6), Bn(L, 'm05'), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="tf" split={0.6} />
      <Svg>
        <AcctCard x={960} y={220} title="TFSA" c="#45d98a" tag="CHRIS · TAX-FREE SAVINGS" f={f} at={A(L, 'm05', 2)} step={40}
          rows={[['New room', 'CA$7,000 every year'], ['Withdraw', 'tax-free · any age'], ['Room', 'comes back next year']]} />
        <g transform="translate(470,560)">
          <circle r={200} fill="none" stroke="rgba(69,217,138,0.2)" strokeWidth={30} />
          <circle r={200} fill="none" stroke="#45d98a" strokeWidth={30} strokeDasharray={`${1256 * loop} 1256`} transform="rotate(-90)" strokeLinecap="round" />
          <text y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill={T.text}>TFSA</text>
        </g>
      </Svg>
      <SrcTop text="CRA – TFSA dollar limit 2026" />
    </AbsoluteFill>
  );
};

const Compare: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const b = ramp(f, P(L, 'm06', 0.45), P(L, 'm06', 0.75), easeOut);
  return (
    <Duel d={d} seed="co"
      l={{art: <CoinStack x={480} y={700} n={4 + 12 * b} r={64} />, text: 'Advantage: a bigger salary, in a stronger currency', textAt: P(L, 'm06', 0.5), y: 760, textColor: '#9cc4ff'}}
      r={{art: <g transform="translate(480,480)"><circle r={170} fill="none" stroke="#45d98a" strokeWidth={26} /><text y={24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.text}>TAX-FREE</text></g>, text: 'Advantage: gains withdrawn tax-free (TFSA)', textAt: P(L, 'm06', 0.1), y: 760, textColor: '#ffb3ae'}} />
  );
};

const Snowball: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, P(L, 'm07', 0.35), P(L, 'm08', 0.9), (x) => x);
  const X0 = 440, X1 = 1480, Y0 = 700, H = 440;
  const val = (t: number, growth: boolean) => { let v = 0; for (let y = 0; y < Math.round(43 * t); y++) v = v * (growth ? 1.04 : 1) + 1; return v; };
  const max = val(1, true);
  const pts = (growth: boolean) => Array.from({length: 44}).map((_, i) => { const t = Math.min(i / 43, p); return `${X0 + (X1 - X0) * t},${Y0 - H * val(t, growth) / max}`; }).join(' ');
  return (
    <AbsoluteFill>
      <DuoBg seed="sn" />
      <Svg>
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
        {[22, 32, 42, 52, 65].map((a) => <text key={a} x={X0 + (X1 - X0) * (a - 22) / 43} y={Y0 + 40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>{a}</text>)}
        <polygon points={`${X0},${Y0} ${pts(true)} ${X0 + (X1 - X0) * p},${Y0}`} fill="rgba(232,194,74,0.25)" />
        <polyline points={pts(true)} fill="none" stroke="#e8c24a" strokeWidth={8} strokeLinejoin="round" />
        <polyline points={pts(false)} fill="none" stroke="#9aa4ae" strokeWidth={6} strokeDasharray="14 10" />
        <text x={X1} y={Y0 - H * val(1, false) / max - 20} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#9aa4ae" opacity={p}>what they put in</text>
        <text x={X1} y={Y0 - H - 20} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#e8c24a" opacity={p}>with 4% real growth</text>
      </Svg>
      <Statement text="10% of pay + 3% match · age 22 → 65" at={A(L, 'm07', 2)} y={110} size={50} hi={['10%', '3%']} />
      <Sim y={180} />
    </AbsoluteFill>
  );
};

const Hens: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'm08b', 0.25), P(L, 'm08b', 0.7), (x) => x); const n = Math.round(4 + 76 * g * g);
  const hi = ramp(f, P(L, 'm08b', 0.72), P(L, 'm08b', 0.85));
  return (
    <AbsoluteFill>
      <DuoBg seed="hn" k={0.5} />
      <Svg>
        <rect x={0} y={880} width={1920} height={200} fill="#1c2a1c" />
        {Array.from({length: n}).map((_, i) => { const grown = i >= Math.round(n * 0.45); return <g key={i}>
          <Hen x={220 + (i % 16) * 96} y={360 + Math.floor(i / 16) * 110} s={0.9} bob={i} c={grown && hi > 0 ? '#f6d77a' : '#f4efe4'} /></g>; })}
        {Array.from({length: 12}).map((_, i) => <Egg key={i} x={260 + i * 120} y={880 - ((f * 2 + i * 40) % 60)} s={1} o={g} gold={i % 3 === 0} />)}
      </Svg>
      <Statement text="Every dollar saved = a hen." at={A(L, 'm08b', 2)} out={P(L, 'm08b', 0.7)} y={140} size={56} hi={['hen.']} />
      <Statement text="More than half the flock came from growth." at={P(L, 'm08b', 0.72)} y={140} size={56} hi={['growth.']} />
    </AbsoluteFill>
  );
};

const At65: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const conv = ramp(f, P(L, 'm09', 0.7), P(L, 'm09', 0.85));
  return (
    <Duel d={d} seed="65"
      l={{art: <CoinStack x={480} y={800} n={14} r={60} />, amt: 1420000, at: P(L, 'm09', 0.2), label: 'investments at 65', y: 170, size: 110}}
      r={{art: <CoinStack x={480} y={800} n={conv > 0 ? 9 : 13} r={60} />, amt: conv > 0 ? 940000 : 1350000, from: conv > 0 ? 1350000 : 0, at: conv > 0 ? P(L, 'm09', 0.7) : P(L, 'm09', 0.45), label: conv > 0 ? 'in U.S. dollars' : 'investments at 65', y: 170, size: 110, cur: conv > 0 ? 'US' : 'CA'}}>
      <Sim y={1000} />
    </Duel>
  );
};

const Crash: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'm09b'), P(L, 'm09b', 0.5), (x) => x); const rec = ramp(f, A(L, 'm09c'), P(L, 'm09c', 0.5), (x) => x);
  const X0 = 460, X1 = 1460, Y0 = 600;
  const yv = (a: number) => { if (a < 58) return 100 + (a - 50) * 8; if (a < 58.5) return 164 - 49 * ((a - 58) / 0.5); if (a < 62) return 115 + (a - 58.5) * 16; return 171 + (a - 62) * 9; };
  const upto = 50 + 8.5 * p + 6.5 * rec;
  const pts = Array.from({length: 121}).map((_, i) => 50 + i * 0.125).filter((a) => a <= upto).map((a) => `${X0 + (X1 - X0) * (a - 50) / 15},${Y0 - (yv(a) - 80) * 2.4}`).join(' ');
  const sell = ramp(f, P(L, 'm09b', 0.6), P(L, 'm09b', 0.75), easeOutBack) * (1 - rec);
  return (
    <AbsoluteFill>
      <DuoBg seed="cr2" dark={0.3 * p * (1 - rec)} />
      <Svg>
        <line x1={X0} y1={Y0 + 60} x2={X1} y2={Y0 + 60} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
        {[50, 55, 58, 60, 65].map((a) => <text key={a} x={X0 + (X1 - X0) * (a - 50) / 15} y={Y0 + 100} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={a === 58 ? '#ff8a80' : T.muted}>{a}</text>)}
        <polyline points={pts} fill="none" stroke={rec > 0 ? '#45d98a' : '#e8c24a'} strokeWidth={8} strokeLinejoin="round" />
        <g transform={`translate(960,360) scale(${sell})`} opacity={sell}>
          <rect x={-150} y={-60} width={300} height={120} rx={20} fill="#c8323a" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill="#fff">SELL?</text>
        </g>
      </Svg>
      <Big at={P(L, 'm09b', 0.3)} out={A(L, 'm09c')} y={150} text="−30%" size={120} color="#ff5a50" sub="a crash at 58" />
      <Statement text="Neither sells." at={A(L, 'm09c', 2)} out={P(L, 'm09c', 0.55)} y={150} size={70} hi={['Neither']} hiColor="#45d98a" />
      <Statement text="The biggest risk was never the market. It was panic." at={P(L, 'm09c', 0.55)} y={130} size={52} hi={['panic.']} />
      <Sim y={1000} />
    </AbsoluteFill>
  );
};

const Samehab: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, P(L, 'm10', 0.5), P(L, 'm10', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="sh2" />
      <Statement text="Same habits. Same percentage." at={A(L, 'm10', 2)} y={170} size={64} hi={['Same']} />
      <Svg o={p}><PairBars x={420} y={480} w={820} a={102000} b={67000} max={110000} p={p} la="salary $102k" lb="≈ $67k (U.S. $)" h={80} title="THE DIFFERENCE: SALARY" /></Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 lose everything
const Email: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const o = ramp(f, P(L, 'n01', 0.3), P(L, 'n01', 0.5), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="em" dark={0.3} />
      <Svg>
        <g transform="translate(960,560)">
          <rect x={-520} y={-320} width={1040} height={620} rx={26} fill="#1a1d26" stroke={INK} strokeWidth={6} />
          <rect x={-490} y={-290} width={980} height={540} rx={12} fill="#eef1f5" />
          <rect x={-490} y={-290} width={980} height={70} fill="#d8dee6" />
          <g opacity={o} transform={`translate(0,${(1 - o) * 30})`}>
            <text x={-450} y={-160} fontFamily={F.body} fontWeight={700} fontSize={28} fill="#5a5f6a">From: HR Department</text>
            <text x={-450} y={-100} fontFamily={F.head} fontWeight={900} fontSize={40} fill="#1b1a22">Subject: Your position has been eliminated</text>
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-450} y={-40 + i * 50} width={i === 3 ? 500 : 880} height={20} rx={6} fill="#c9d0da" />)}
            <text x={-450} y={210} fontFamily={F.body} fontWeight={700} fontSize={28} fill="#c8323a">Plant relocation · effective immediately</text>
          </g>
        </g>
      </Svg>
      <Big at={A(L, 'n01', 2)} y={110} text="AGE 52" size={80} />
    </AbsoluteFill>
  );
};

const Ui: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = Math.round(26 * ramp(f, P(L, 'n02', 0.5), Bn(L, 'n02')));
  return (
    <AbsoluteFill>
      <DuoBg seed="ui" split={0.6} />
      <Svg><Weeks x={330} y={500} n={26} fill={w} per={13} c={US} cell={82} label="MICHIGAN UNEMPLOYMENT · UP TO 26 WEEKS" /></Svg>
      <Amount x={960} y={170} at={P(L, 'n02', 0.3)} to={530} size={130} label="maximum per week · 2026" />
      <Src text="Michigan Unemployment Insurance Agency (2026 maximum weekly benefit)" />
    </AbsoluteFill>
  );
};

const Ei: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = Math.round(45 * ramp(f, P(L, 'n03', 0.55), Bn(L, 'n03'))); const conv = ramp(f, A(L, 'n04'), P(L, 'n04', 0.4));
  return (
    <AbsoluteFill>
      <DuoBg seed="ei" split={0.6} />
      <Svg><Weeks x={230} y={500} n={45} fill={w} per={15} c={CA} cell={84} label="EI REGULAR BENEFITS · 14 TO 45 WEEKS" />
        <line x1={230 + 14 * 92 - 4} y1={470} x2={230 + 14 * 92 - 4} y2={780} stroke={T.gold} strokeWidth={4} strokeDasharray="8 8" /></Svg>
      {conv <= 0 ? <Amount x={960} y={170} at={P(L, 'n03', 0.2)} to={729} cur="CA" size={130} label="55% of earnings · max per week" />
        : <Amount x={960} y={170} at={A(L, 'n04')} from={729} to={506} size={130} label="in U.S. dollars · almost the same" color="#ffb3ae" />}
      <Src text="Service Canada – EI regular benefits 2026 (max insurable earnings CA$68,900)" />
    </AbsoluteFill>
  );
};

const Cobra: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tear = ramp(f, P(L, 'n05', 0.1), P(L, 'n05', 0.3), easeOut); const keep = ramp(f, P(L, 'n06', 0.5), P(L, 'n06', 0.7), easeOutBack);
  const card = (c: string, title: string) => <><rect x={-260} y={-160} width={520} height={320} rx={22} fill="#eef3fa" stroke={INK} strokeWidth={5} /><rect x={-260} y={-160} width={520} height={70} rx={22} fill={c} /><rect x={-260} y={-110} width={520} height={20} fill={c} />
    <text x={-230} y={-112} fontFamily={F.head} fontWeight={900} fontSize={28} fill="#fff">{title}</text>{[0, 1, 2].map((i) => <rect key={i} x={-230} y={-40 + i * 50} width={300 - i * 60} height={20} rx={6} fill="#c9d3e0" />)}</>;
  return (
    <AbsoluteFill>
      <DuoBg seed="cbr" />
      <Svg>
        <g transform="translate(520,420)">
          <defs><clipPath id="cobL"><path d="M -300 -200 L 10 -200 L -14 -60 L 20 30 L -6 200 L -300 200 Z" /></clipPath><clipPath id="cobR"><path d="M 10 -200 L 300 -200 L 300 200 L -6 200 L 20 30 L -14 -60 Z" /></clipPath></defs>
          <g transform={`translate(${-40 * tear},${20 * tear}) rotate(${-8 * tear})`} clipPath="url(#cobL)">{card(US, 'FAMILY HEALTH PLAN · JOB')}</g>
          <g transform={`translate(${40 * tear},${40 * tear}) rotate(${10 * tear})`} clipPath="url(#cobR)">{card(US, 'FAMILY HEALTH PLAN · JOB')}</g>
        </g>
        <g transform={`translate(1400,420) scale(${0.8 + 0.2 * keep})`} opacity={0.3 + 0.7 * keep}>{card(CA, 'OHIP · NOT TIED TO A JOB')}</g>
      </Svg>
      <Amount x={520} y={680} at={P(L, 'n05', 0.5)} to={2000} size={110} label="COBRA family plan · per month" sub="more than" color="#ff8a80" />
      <Statement text="Or a marketplace plan · help depends on income" at={A(L, 'n06', 2)} out={P(L, 'n06', 0.5)} y={900} x={520} w={900} size={36} />
      <Stamp x={1400} y={720} at={P(L, 'n06', 0.65)} text="UNCHANGED" color="#45d98a" size={56} rot={-5} />
      <Src text="U.S. DOL – COBRA · KFF 2025 average family premium · HealthCare.gov" />
    </AbsoluteFill>
  );
};

const Fund: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const drain = ramp(f, P(L, 'n07', 0.45), P(L, 'n07', 0.85), (x) => x); const job = ramp(f, P(L, 'n07', 0.85), P(L, 'n07', 0.95), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="fu" />
      <Svg>
        <Jar x={720} y={720} fill={0.9 - 0.75 * drain} label="6 MONTHS" c={US} />
        <Jar x={1200} y={720} fill={0.9 - 0.75 * drain} label="6 MONTHS" c={CA} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={drain * 5 > i ? 1 : 0.15}><rect x={660 + i * 130} y={800} width={110} height={60} rx={10} fill="rgba(255,255,255,0.1)" stroke="#e8c24a" strokeWidth={3} />
          <text x={715 + i * 130} y={840} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill={T.text}>M{i + 1}</text></g>)}
      </Svg>
      <Stamp x={960} y={330} at={P(L, 'n07', 0.86)} text="NEW JOBS · MONTH 5" color="#45d98a" size={56} rot={-4} />
      {job <= 0 && <Statement text="The emergency fund matters more than the country." at={A(L, 'n07', 2)} y={160} size={50} hi={['emergency']} />}
      <Statement text="Five months can feel like forever." at={P(L, 'n07b', 0.5)} y={160} size={56} hi={['forever.']} />
    </AbsoluteFill>
  );
};

const Bankrupt: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sp = ramp(f, A(L, 'n08'), P(L, 'n08', 0.25), (x) => x); const doors = ramp(f, P(L, 'n08', 0.3), P(L, 'n08', 0.5), easeOutBack); const dmg = ramp(f, P(L, 'n08', 0.75), Bn(L, 'n08'));
  const door = (x: number, c: string, t: string, sub: string) => <g transform={`translate(${x},760) scale(${doors})`} opacity={doors}><rect x={-150} y={-380} width={300} height={380} rx={14} fill={sh(c, 0.6)} stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-350} width={240} height={320} rx={8} fill={c} opacity={0.7} /><circle cx={90} cy={-180} r={10} fill="#e8c24a" />
    <text y={-420} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>{t}</text><text y={-392} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.muted}>{sub}</text></g>;
  return (
    <AbsoluteFill>
      <DuoBg seed="bk" dark={0.3 * (1 - doors)} />
      <Svg>
        {sp < 1 && <g opacity={1 - doors}><path d={Array.from({length: 120}).map((_, i) => { const a = i / 8; const r = 300 * (1 - i / 120) * sp; return `${i ? 'L' : 'M'} ${960 + Math.cos(a) * r} ${540 + Math.sin(a) * r}`; }).join(' ')} fill="none" stroke="#ff5a50" strokeWidth={6} /></g>}
        {door(560, US, 'U.S. BANKRUPTCY', 'Chapter 7 · Chapter 13')}
        {door(1360, CA, 'CANADA', 'bankruptcy · consumer proposal')}
        <Gauge x={960} y={940} r={130} v={850 - 300 * dmg} max={900} label="CREDIT" fmt={() => ''} o={dmg} />
      </Svg>
      <Statement text="Without a cushion, things can spiral." at={A(L, 'n08', 2)} out={P(L, 'n08', 0.3)} y={160} size={56} hi={['spiral.']} hiColor="#ff8a80" />
      <Statement text="Neither is easy. Both hurt credit for years." at={P(L, 'n08', 0.7)} y={120} size={52} hi={['years.']} />
      <Src text="U.S. Courts – bankruptcy basics · Office of the Superintendent of Bankruptcy Canada" />
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {
  morning: Morning, er: Er, usbill: Usbill, cabill: Cabill, income: Income, wait: Wait, premiums: Premiums,
  savers: Savers, k401: K401, roth: Roth, rrsp: Rrsp, tfsa: Tfsa, compare: Compare, snowball: Snowball, hens: Hens, at65: At65, crash: Crash, samehab: Samehab,
  email: Email, ui: Ui, ei: Ei, cobra: Cobra, fund: Fund, bankrupt: Bankrupt,
};
void US;
