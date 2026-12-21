// doc10 ch4 (First Paycheck) + ch5 (Education) + ch6 (Real World) + ch7 (Government Takes Its Share).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Doc} from '../../doc/div';
import {CardSvg, Gauge, StackBar} from '../../doc/pay';
import {US, CA, Banana, Tag, DuoBg, Split, Half, Room, Amount, PairBars, CoinStack, ALEX, CHRIS, ALEX_TEEN, CHRIS_TEEN, ALEX_WORK, CHRIS_WORK, fmtMoney, INK, sh} from '../../doc/usca';
import {SP, A, B, P, Big, Src, SrcTop, Svg, Duel, Push, Sim, io} from './common';

// ---------------------------------------------------------------- helpers
/** money with cents (HTML), centred at x */
const Cents: React.FC<{x: number; y: number; at: number; v: number; from?: number; cur?: 'US' | 'CA'; unit?: string; size?: number; label?: string; dur?: number; color?: string}> = ({x, y, at, v, from = 0, cur = 'US', unit = '', size = 110, label, dur = 36, color}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 14, easeOut); if (t <= 0) return null;
  const val = from + (v - from) * ramp(f, at, at + dur, easeOut); const c = color ?? (cur === 'US' ? '#9cc4ff' : '#ffb3ae');
  return (
    <div style={{position: 'absolute', left: x - 450, width: 900, top: y, textAlign: 'center', opacity: t, transform: `scale(${0.88 + 0.12 * t})`}}>
      {label && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: c, textTransform: 'uppercase', marginBottom: 6}}>{label}</div>}
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, lineHeight: 1, textShadow: `0 0 40px ${c}77, 0 4px 18px rgba(0,0,0,0.8)`, fontVariantNumeric: 'tabular-nums'}}>
        {(cur === 'CA' ? 'CA$' : '$') + val.toFixed(2)}<span style={{fontSize: size * 0.4, color: T.muted}}>{unit}</span></div>
    </div>
  );
};
/** a line on a pay stub (svg) */
const StubRow: React.FC<{x: number; y: number; w: number; label: string; val: string; at: number; c?: string; f: number; bold?: boolean}> = ({x, y, w, label, val, at, c = '#2a2e36', f, bold}) => {
  const o = ramp(f, at, at + 12, easeOut); if (o <= 0) return null;
  return <g opacity={o} transform={`translate(${x + (1 - o) * -20},${y})`}>
    <text x={0} y={0} fontFamily={F.body} fontWeight={bold ? 800 : 600} fontSize={26} fill="#2a2e36">{label}</text>
    <text x={w} y={0} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={28} fill={c}>{val}</text>
  </g>;
};
const Stub: React.FC<{x: number; y: number; w?: number; h?: number; title: string; c: string; children?: React.ReactNode; rot?: number; o?: number}> = ({x, y, w = 560, h = 520, title, c, children, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={8} y={12} width={w} height={h} rx={14} fill="rgba(0,0,0,0.35)" />
    <rect x={0} y={0} width={w} height={h} rx={14} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
    <rect x={0} y={0} width={w} height={70} rx={14} fill={c} /><rect x={0} y={50} width={w} height={20} fill={c} />
    <text x={28} y={46} fontFamily={F.head} fontWeight={900} fontSize={28} fill="#fff" letterSpacing={3}>{title}</text>
    {children}
  </g>
);
/** Simple uni building */
const Uni: React.FC<{x: number; y: number; c: string; s?: number; o?: number}> = ({x, y, c, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={360} ry={22} fill="rgba(0,0,0,0.35)" />
    <rect x={-320} y={-40} width={640} height={40} fill="#d8d0c0" stroke={INK} strokeWidth={5} />
    {[-260, -156, -52, 52, 156, 260].map((cx, i) => <rect key={i} x={cx - 20} y={-260} width={40} height={220} fill="#ece6da" stroke={INK} strokeWidth={4} />)}
    <rect x={-330} y={-290} width={660} height={36} fill="#d8d0c0" stroke={INK} strokeWidth={5} />
    <path d="M -340 -290 L 0 -400 L 340 -290 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={0} cy={-330} r={22} fill="#f4efe2" stroke={INK} strokeWidth={4} />
  </g>
);
const Cap: React.FC<{x: number; y: number; s?: number; c?: string; rot?: number; o?: number}> = ({x, y, s = 1, c = '#1c1f28', rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -90 0 L 0 -40 L 90 0 L 0 40 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -50 18 L -50 50 Q 0 70 50 50 L 50 18" fill={sh(c, 1.2)} stroke={INK} strokeWidth={4} />
    <path d="M 0 0 L 70 20 L 70 70" fill="none" stroke="#e8c24a" strokeWidth={5} /><circle cx={70} cy={74} r={8} fill="#e8c24a" />
  </g>
);
const Skyline: React.FC<{x: number; y: number; c: string; seed: number; o?: number}> = ({x, y, c, seed, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {Array.from({length: 11}).map((_, i) => { const h = 80 + ((i * 53 + seed * 31) % 170) + (i === 5 ? 160 : 0); const w = 50 + ((i * 17 + seed) % 30);
      return <g key={i}><rect x={-330 + i * 60} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={3} />
        {Array.from({length: Math.floor(h / 40)}).map((_, j) => <rect key={j} x={-322 + i * 60} y={-h + 14 + j * 40} width={10} height={12} fill="rgba(255,214,130,0.55)" />)}</g>; })}
    {seed === 2 && <><rect x={-2} y={-430} width={8} height={160} fill={c} stroke={INK} strokeWidth={3} /><ellipse cx={2} cy={-330} rx={22} ry={12} fill={c} stroke={INK} strokeWidth={3} /></>}
  </g>
);
const Envelope2: React.FC<{x: number; y: number; s?: number; c: string; label: string; open?: number; rot?: number; o?: number}> = ({x, y, s = 1, c, label, open = 0, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-160} y={-100} width={320} height={200} rx={10} fill="#efe9dc" stroke={INK} strokeWidth={5} />
    <path d={`M -160 -100 L 0 ${-100 + 120 * (1 - 2 * open)} L 160 -100`} fill={open > 0.5 ? '#e2dbcb' : '#e8e1d2'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-110} y={30} width={220} height={44} rx={6} fill={c} /><text x={0} y={61} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill="#fff">{label}</text>
  </g>
);

// ---------------------------------------------------------------- CH4 first paycheck
const Summer: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const flip = Math.sin(f / 6) * 10;
  return (
    <AbsoluteFill>
      <DuoBg seed="su" />
      <Push d={d} z={[1.02, 1.08]}>
        <Split left={<>
          <Half tint="us"><g>
            <rect x={120} y={620} width={720} height={60} fill="#6a6f7a" stroke={INK} strokeWidth={5} />
            <rect x={160} y={560} width={640} height={60} fill="#2b2f38" stroke={INK} strokeWidth={5} />
            {[260, 400, 540, 680].map((bx, i) => <ellipse key={i} cx={bx} cy={552 - (i === 1 ? Math.max(0, flip) : 0)} rx={52} ry={16} fill="#7a4a2a" stroke={INK} strokeWidth={4} />)}
            {[0, 1, 2].map((i) => <path key={i} d={`M ${300 + i * 140} 520 q 10 -30 0 -60 q -10 -30 0 -60`} fill="none" stroke="rgba(220,220,230,0.25)" strokeWidth={8} strokeLinecap="round" transform={`translate(0,${-((f * 0.8 + i * 30) % 40)})`} />)}
            <rect x={80} y={300} width={300} height={90} rx={10} fill="#f4efe2" stroke={INK} strokeWidth={4} /><text x={230} y={360} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#c8323a">BURGERS</text>
          </g></Half>
          <Person x={640} y={960} s={0.46} look={ALEX_TEEN} pose="hold" seed={1} />
        </>} right={<>
          <Half tint="ca"><g>
            {[0, 1, 2, 3, 4, 5].map((i) => { const bx = 120 + (i % 3) * 150; const by = 860 - Math.floor(i / 3) * 120; return <g key={i}><rect x={bx} y={by - 110} width={140} height={110} fill="#c9a26a" stroke={INK} strokeWidth={4} /><path d={`M ${bx} ${by - 60} h 140`} stroke="#9a7a4a" strokeWidth={6} /></g>; })}
            <rect x={540} y={300} width={340} height={90} rx={10} fill="#f4efe2" stroke={INK} strokeWidth={4} /><text x={710} y={360} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#2a5aa8">WAREHOUSE</text>
          </g></Half>
          <Person x={700} y={960} s={0.46} look={CHRIS_TEEN} pose="hold" seed={2} flip />
        </>} />
      </Push>
      <Big at={A(L, 'd01', 4)} y={190} text="AGE 18" size={110} sub="first full-time summer job · minimum wage" />
    </AbsoluteFill>
  );
};

const Wage: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const conv = ramp(f, P(L, 'd03', 0.45), P(L, 'd03', 0.6), easeOut);
  const clk = (cx: number, c: string) => <g transform={`translate(${cx},420)`}><circle r={110} fill="#f4f1ea" stroke={INK} strokeWidth={6} /><circle r={8} fill={c} />
    <line x1={0} y1={0} x2={Math.sin(f / 40) * 80} y2={-Math.cos(f / 40) * 80} stroke={c} strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={0} x2={Math.sin(f / 480) * 55} y2={-Math.cos(f / 480) * 55} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={Math.sin(i * Math.PI / 6) * 92} y1={-Math.cos(i * Math.PI / 6) * 92} x2={Math.sin(i * Math.PI / 6) * 102} y2={-Math.cos(i * Math.PI / 6) * 102} stroke={INK} strokeWidth={4} />)}</g>;
  return (
    <Duel d={d} seed="wa"
      l={{art: clk(480, US)}}
      r={{art: clk(480, CA)}}>
      <Cents x={480} y={590} at={P(L, 'd02', 0.3)} v={13.73} unit="/hr" label="Michigan minimum wage 2026" />
      {conv <= 0 && <Cents x={1440} y={590} at={P(L, 'd02', 0.6)} v={17.6} cur="CA" unit="/hr" label="Ontario minimum wage" />}
      {conv > 0 && <Cents x={1440} y={590} at={P(L, 'd03', 0.45)} v={12.22} from={17.6} cur="US" unit="/hr" label="in U.S. dollars" color="#ffb3ae" />}
      <Statement text="Or does he?" at={P(L, 'd03', 0.28)} y={820} size={60} hi={['does']} />
      <Src text="Michigan LEO (Feb 2026) · Ontario Ministry of Labour (Oct 2025) · Bank of Canada FX" />
    </Duel>
  );
};

const Stub0: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const hrs = Math.round(400 * ramp(f, A(L, 'd04'), P(L, 'd04', 0.45), easeOut));
  const q = ramp(f, P(L, 'd04', 0.7), P(L, 'd04', 0.85), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="sb" k={0.6} />
      <Push d={d} z={[1, 1.07]}>
        <Svg>
          <Stub x={240} y={280} title="PAY STUB · ALEX" c={US} rot={-3}>
            <StubRow f={f} x={30} y={130} w={500} label="Hours" val={String(hrs)} at={A(L, 'd04', 4)} />
            <StubRow f={f} x={30} y={190} w={500} label="Gross pay" val={fmtMoney(hrs * 13.73)} at={A(L, 'd04', 8)} bold />
            {[0, 1, 2].map((i) => <g key={i} opacity={q}><rect x={30} y={240 + i * 70} width={500} height={44} rx={6} fill="rgba(200,50,58,0.12)" /><text x={500} y={272 + i * 70} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#c8323a">?</text></g>)}
          </Stub>
          <Stub x={1120} y={280} title="PAY STUB · CHRIS" c={CA} rot={3}>
            <StubRow f={f} x={30} y={130} w={500} label="Hours" val={String(hrs)} at={A(L, 'd04', 4)} />
            <StubRow f={f} x={30} y={190} w={500} label="Gross pay" val={fmtMoney(hrs * 17.6, 'CA')} at={A(L, 'd04', 8)} bold />
            {[0, 1, 2].map((i) => <g key={i} opacity={q}><rect x={30} y={240 + i * 70} width={500} height={44} rx={6} fill="rgba(200,50,58,0.12)" /><text x={500} y={272 + i * 70} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#c8323a">?</text></g>)}
          </Stub>
        </Svg>
      </Push>
      <Statement text="Meet the payroll deductions." at={P(L, 'd04', 0.72)} y={150} size={58} hi={['deductions.']} />
    </AbsoluteFill>
  );
};

const Fica: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tot = ramp(f, P(L, 'd05', 0.45), P(L, 'd05', 0.6), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="fi" k={0.7} />
      <Push d={d} z={[1, 1.05]} oy={420}>
        <Svg>
          <Stub x={560} y={180} w={800} h={500} title="ALEX · SUMMER PAY STUB" c={US}>
            <StubRow f={f} x={40} y={140} w={720} label="Gross pay (400 h × $13.73)" val="$5,492" at={A(L, 'd05')} bold />
            <StubRow f={f} x={40} y={220} w={720} label="Social Security · 6.2%" val="−$341" c="#c8323a" at={P(L, 'd05', 0.12)} />
            <StubRow f={f} x={40} y={290} w={720} label="Medicare · 1.45%" val="−$80" c="#c8323a" at={P(L, 'd05', 0.24)} />
            <g opacity={tot}><line x1={40} y1={330} x2={760} y2={330} stroke={INK} strokeWidth={3} />
              <text x={40} y={390} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#2a2e36">7.65% · from the first dollar</text>
              <text x={760} y={390} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#c8323a">−$420</text></g>
            <rect x={40} y={420} width={720 * tot} height={14} rx={7} fill="#c8323a" opacity={0.7} />
          </Stub>
        </Svg>
      </Push>
      <Src text="IRS Topic 751 (FICA 7.65%)" />
    </AbsoluteFill>
  );
};

const Cppei: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ex = ramp(f, P(L, 'd06', 0.3), P(L, 'd06', 0.5), easeOut); const tot = ramp(f, P(L, 'd06', 0.7), P(L, 'd06', 0.85), easeOut);
  const W = 900; const exW = W * 3500 / 7040;
  return (
    <AbsoluteFill>
      <DuoBg seed="cp" k={0.7} />
      <Push d={d} z={[1, 1.05]} oy={420}>
        <Svg>
          <Stub x={500} y={160} w={920} h={540} title="CHRIS · SUMMER PAY STUB" c={CA}>
            <StubRow f={f} x={40} y={130} w={840} label="Gross pay (400 h × CA$17.60)" val="CA$7,040" at={A(L, 'd06')} bold />
            <StubRow f={f} x={40} y={190} w={840} label="CPP · Canada Pension Plan · 5.95%" val="−CA$211" c="#c8323a" at={P(L, 'd06', 0.08)} />
            <StubRow f={f} x={40} y={245} w={840} label="EI · Employment Insurance · 1.63%" val="−CA$115" c="#c8323a" at={P(L, 'd06', 0.16)} />
            <g transform="translate(10,300)">
              <rect x={0} y={0} width={W} height={60} rx={8} fill="#e0d9cb" stroke={INK} strokeWidth={3} />
              <rect x={0} y={0} width={exW * ex} height={60} rx={8} fill="#45d98a" opacity={0.85} />
              <text x={exW / 2} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill="#11331f" opacity={ex}>first CA$3,500: no CPP</text>
              <text x={exW + (W - exW) / 2} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill="#7a1f22" opacity={ex}>CPP only on this part</text>
            </g>
            <g opacity={tot}><line x1={40} y1={410} x2={880} y2={410} stroke={INK} strokeWidth={3} />
              <text x={40} y={470} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#2a2e36">Total deductions</text>
              <text x={880} y={470} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#c8323a">≈ −CA$325</text></g>
          </Stub>
        </Svg>
      </Push>
      <Src text="CRA payroll rates 2026 (CPP 5.95%, basic exemption $3,500; EI 1.63%)" />
    </AbsoluteFill>
  );
};

const Refund: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const back = ramp(f, P(L, 'd07', 0.45), P(L, 'd07', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="rf" />
      <Push d={d} z={[1, 1.05]}>
        <Svg>
          <Doc x={480} y={560} w={380} h={480} title="FORM 1040" lines={9} stamp="REFUND" stampC="#45d98a" stampO={back} rot={-4} />
          <Doc x={1440} y={560} w={380} h={480} title="T1 RETURN" lines={9} stamp="REFUND" stampC="#45d98a" stampO={back} rot={4} />
          {[0, 1].map((s) => { const x0 = s ? 1440 : 480; return [0, 1, 2, 3].map((i) => { const t = Math.max(0, Math.min(1, back * 1.4 - i * 0.12));
            return <g key={s + '-' + i} opacity={t > 0 && t < 1 ? 1 : t >= 1 ? 0.9 : 0}><circle cx={x0 + (s ? -1 : 1) * (260 - 200 * t) + i * 20} cy={300 + 400 * (1 - t) - i * 30} r={28} fill="#e8c24a" stroke={INK} strokeWidth={3} />
              <text x={x0 + (s ? -1 : 1) * (260 - 200 * t) + i * 20} y={310 + 400 * (1 - t) - i * 30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#5a4410">$</text></g>; }); })}
        </Svg>
      </Push>
      <Statement text="Income tax withheld… and probably refunded." at={P(L, 'd07', 0.15)} y={140} size={50} hi={['refunded.']} hiColor="#45d98a" />
    </AbsoluteFill>
  );
};

const Lesson: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, P(L, 'd08', 0.35), P(L, 'd08', 0.6), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="le" k={0.5} />
      <Push d={d} z={[1, 1.06]}>
        <Svg>
          <g transform="translate(560,600) rotate(-4)">
            <rect x={-260} y={-280} width={520} height={460} rx={8} fill="#f6f0dc" stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={-262} r={12} fill="#c8323a" />
            <text x={0} y={-180} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill="#1b1a22">NOW HIRING</text>
            <text x={0} y={-60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill="#2a5aa8">$$$</text>
            <text x={0} y={40} textAnchor="middle" fontFamily={F.body} fontWeight={700} fontSize={30} fill="#5a5f6a">per hour · full time</text>
          </g>
          <path d={`M 860 560 Q 960 ${480 - 40 * t} ${860 + 260 * t} 560`} fill="none" stroke={T.gold} strokeWidth={8} strokeDasharray="18 14" opacity={t} />
          <g transform="translate(1370,600)" opacity={t}>
            <rect x={-170} y={-320} width={340} height={620} rx={40} fill="#1a1d26" stroke={INK} strokeWidth={6} />
            <rect x={-150} y={-280} width={300} height={540} rx={20} fill="#0e1420" />
            <text x={0} y={-200} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted} letterSpacing={4}>BANK BALANCE</text>
            <text x={0} y={-120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill={T.text}>$ less</text>
            <rect x={-120} y={-60} width={240} height={16} rx={8} fill="#c8323a" opacity={0.7} />
          </g>
        </Svg>
      </Push>
      <Statement text="The job ad is never your bank account." at={P(L, 'd08', 0.5)} y={110} size={56} hi={['never']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 education
const Campus: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const st = P(L, 'e01', 0.55);
  return (
    <AbsoluteFill>
      <DuoBg seed="ca" />
      <Push d={d} z={[1, 1.08]} oy={700}>
        <Svg>
          <Uni x={480} y={840} c="#2f5fa8" s={0.95} />
          <Uni x={1440} y={840} c="#a8343a" s={0.95} />
          <rect x={0} y={840} width={1920} height={240} fill="#121a26" />
        </Svg>
        <Person x={330} y={1000} s={0.36} look={ALEX_TEEN} pose="wave" seed={3} />
        <Person x={1600} y={1000} s={0.36} look={CHRIS_TEEN} pose="wave" seed={4} flip />
      </Push>
      <Stamp x={480} y={300} at={st} text="ACCEPTED · ENGINEERING" color={US} rot={-6} size={44} />
      <Stamp x={1440} y={300} at={st + 10} text="ACCEPTED · ENGINEERING" color={CA} rot={5} size={44} />
      <Statement text="The biggest decision of their young lives." at={A(L, 'e01', 4)} y={120} size={50} hi={['biggest']} />
    </AbsoluteFill>
  );
};

const Msu: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const yrs = [17000, 17000, 20000, 20000];
  const add = ramp(f, P(L, 'e03', 0.45), P(L, 'e03', 0.7), easeOut);
  const H = 0.012;
  return (
    <AbsoluteFill>
      <DuoBg seed="ms" split={0.7} />
      <Svg>
        <line x1={300} y1={860} x2={1300} y2={860} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
        {yrs.map((v, i) => { const at = P(L, 'e02', 0.3 + i * 0.12); const g = ramp(f, at, at + 18, easeOut); const h = v * H * 2.2 * g;
          return <g key={i}><rect x={360 + i * 230} y={860 - h} width={160} height={h} rx={8} fill={i > 1 ? '#6aa8ff' : US} stroke={INK} strokeWidth={4} />
            <text x={440 + i * 230} y={890} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>YEAR {i + 1}</text>
            <text x={440 + i * 230} y={850 - h} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text} opacity={g}>${(v / 1000).toFixed(0)}k</text>
            <g opacity={add}><rect x={360 + i * 230} y={860 - h - 160 * add} width={160} height={160 * add} rx={8} fill="#e8c24a" stroke={INK} strokeWidth={4} opacity={0.85} />
              {i === 0 && <text x={440} y={860 - h - 60 * add} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill="#3a2c08">dorm + meals</text>}</g></g>; })}
      </Svg>
      <div style={{position: 'absolute', left: 1330, top: 260, width: 520}}>
        <Amount x={260} y={0} at={A(L, 'e03')} to={74000} label="4 years of tuition" size={100} />
        <Amount x={260} y={220} at={P(L, 'e03', 0.6)} to={100000} label="with room & board" size={100} color={T.gold} sub="and more" />
      </div>
      <Big at={A(L, 'e02', 4)} out={P(L, 'e02', 0.28)} y={200} x={760} text="ALEX · MICHIGAN" size={60} color={US} sub="in-state engineering tuition" />
      <Src text="Michigan State University tuition & fees 2025–26 (resident, engineering differential)" />
    </AbsoluteFill>
  );
};

const Ont: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g1 = ramp(f, P(L, 'e04', 0.2), P(L, 'e04', 0.4), easeOut); const g2 = ramp(f, P(L, 'e04', 0.6), P(L, 'e04', 0.8), easeOut);
  const conv = ramp(f, P(L, 'e05', 0.4), P(L, 'e05', 0.6), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="on" split={0.7} />
      <Svg>
        <line x1={240} y1={860} x2={1000} y2={860} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
        <rect x={300} y={860 - 7700 * 0.03 * g1} width={240} height={7700 * 0.03 * g1} rx={8} fill="#c98a88" stroke={INK} strokeWidth={4} />
        <text x={420} y={850 - 7700 * 0.03 * g1} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text} opacity={g1}>CA$7.7k</text>
        <text x={420} y={895} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>AVERAGE DEGREE</text>
        <rect x={680} y={860 - 15000 * 0.03 * g2} width={240} height={15000 * 0.03 * g2} rx={8} fill={CA} stroke={INK} strokeWidth={4} />
        <text x={800} y={850 - 15000 * 0.03 * g2} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text} opacity={g2}>CA$15k</text>
        <text x={800} y={895} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>ENGINEERING</text>
      </Svg>
      {conv <= 0 ? <Amount x={1440} y={380} at={A(L, 'e05')} to={60000} cur="CA" label="4 years of tuition" size={110} />
        : <Amount x={1440} y={380} at={P(L, 'e05', 0.4)} from={60000} to={42000} cur="US" label="in U.S. dollars" size={110} color="#ffb3ae" />}
      <Big at={A(L, 'e04', 4)} out={P(L, 'e04', 0.18)} y={200} x={1440} text="CHRIS · ONTARIO" size={60} color={CA} sub="engineering costs more" />
      <Src text="Statistics Canada, tuition 2025/26 · Ontario university engineering fees" />
    </AbsoluteFill>
  );
};

const Loans: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const s = ramp(f, P(L, 'e06', 0.3), P(L, 'e06', 0.7), easeOut);
  return (
    <AbsoluteFill>
      <Room wall="#2c3446" floor="#1a1f2a" win={false} />
      <Push d={d} z={[1, 1.06]} oy={700}>
        <Svg>
          <rect x={360} y={660} width={1200} height={30} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
          <Doc x={760} y={560} w={300} h={180} title="LOAN" lines={3} sign={s} rot={-3} />
          <Doc x={1160} y={560} w={300} h={180} title="OSAP" lines={3} sign={s} rot={3} />
        </Svg>
        <Person x={420} y={900} s={0.42} look={ALEX_TEEN} pose="type" seed={5} />
        <Person x={1500} y={900} s={0.42} look={CHRIS_TEEN} pose="type" seed={6} flip />
      </Push>
      <Statement text="So both boys borrow." at={P(L, 'e06', 0.35)} y={150} size={64} hi={['borrow.']} />
    </AbsoluteFill>
  );
};

const Uslo: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pay = ramp(f, A(L, 'e08'), P(L, 'e08', 0.8), (x) => x);
  const months = Math.round(120 * pay); const paidInt = 9830 * pay;
  return (
    <AbsoluteFill>
      <DuoBg seed="ul" split={0.7} />
      <Push d={d} z={[1, 1.04]} oy={420}>
        <Svg>
          <g transform="translate(560,180)">
            <rect x={0} y={0} width={800} height={240} rx={18} fill="#eef3fa" stroke={INK} strokeWidth={5} />
            <rect x={0} y={0} width={800} height={64} rx={18} fill={US} /><rect x={0} y={44} width={800} height={20} fill={US} />
            <text x={28} y={44} fontFamily={F.head} fontWeight={900} fontSize={28} fill="#fff" letterSpacing={2}>FEDERAL DIRECT LOANS · UNDERGRAD</text>
            <text x={28} y={150} fontFamily={F.head} fontWeight={900} fontSize={70} fill="#1b1a22">$27,000</text>
            <text x={772} y={150} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={60} fill="#c8323a" opacity={ramp(f, P(L, 'e07', 0.6), P(L, 'e07', 0.75))}>6.52%</text>
            <text x={772} y={200} textAnchor="end" fontFamily={F.body} fontWeight={700} fontSize={24} fill="#5a5f6a" opacity={ramp(f, P(L, 'e07', 0.6), P(L, 'e07', 0.75))}>fixed · 2025–26</text>
          </g>
          <g transform="translate(460,500)" opacity={ramp(f, A(L, 'e08'), A(L, 'e08', 12))}>
            {Array.from({length: 120}).map((_, i) => <rect key={i} x={(i % 24) * 42} y={Math.floor(i / 24) * 34} width={34} height={26} rx={5} fill={i < months ? US : 'rgba(255,255,255,0.08)'} />)}
          </g>
        </Svg>
      </Push>
      <Cents x={740} y={700} at={P(L, 'e08', 0.1)} v={307} size={64} unit=" /month" label="10-year plan" />
      <Amount x={1180} y={700} at={P(L, 'e08', 0.4)} to={paidInt} dur={1} size={64} label="interest paid" color="#ff8a80" />
      <Src text="studentaid.gov – loan limits & 2025–26 rates" />
    </AbsoluteFill>
  );
};

const Osap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const z = ramp(f, P(L, 'e09', 0.55), P(L, 'e09', 0.75), easeOutBack); const on = ramp(f, A(L, 'e10'), P(L, 'e10', 0.5), easeOut);
  const W = 960; const fedW = W * 18 / 30;
  return (
    <AbsoluteFill>
      <DuoBg seed="os" split={0.7} />
      <Push d={d} z={[1, 1.04]} oy={420}>
        <Svg>
          <text x={960} y={240} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={42} fill={T.text}>CHRIS'S OSAP LOAN · ≈ CA$30,000</text>
          <g transform={`translate(${480},300)`}>
            <rect x={0} y={0} width={fedW - 8} height={150} rx={14} fill="#45d98a" stroke={INK} strokeWidth={5} opacity={0.4 + 0.6 * z} />
            <text x={(fedW - 8) / 2} y={70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#0f3320">FEDERAL PART</text>
            <text x={(fedW - 8) / 2} y={120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={46} fill="#0f3320" opacity={z}>0% INTEREST</text>
            <rect x={fedW} y={0} width={W - fedW} height={150} rx={14} fill={CA} stroke={INK} strokeWidth={5} />
            <text x={fedW + (W - fedW) / 2} y={70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff">ONTARIO PART</text>
            <text x={fedW + (W - fedW) / 2} y={118} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff" opacity={on}>prime + 1%</text>
          </g>
        </Svg>
      </Push>
      <Stamp x={760} y={560} at={P(L, 'e09', 0.7)} text="SINCE APRIL 2023" color="#45d98a" rot={-5} size={46} />
      <Amount x={1270} y={540} at={P(L, 'e10', 0.45)} to={4000} cur="CA" size={84} label="interest · 10 years" color="#ff8a80" sub="on ≈ CA$12,000" />
      <Src text="Government of Canada – interest-free Canada Student Loans (2023) · OSAP repayment" />
    </AbsoluteFill>
  );
};

const Grads: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'e12'), P(L, 'e12', 0.4), easeOut);
  const caps = [0, 1, 2, 3, 4, 5].map((i) => { const t = ((f + i * 13) % 90) / 90; return {x: 300 + i * 260, y: 400 - 260 * Math.sin(Math.PI * Math.min(1, ramp(f, A(L, 'e11', i * 4), A(L, 'e11', 40 + i * 4)))), r: t * 360}; });
  return (
    <AbsoluteFill>
      <DuoBg seed="gr" />
      <Svg>
        {f < A(L, 'e12') + 20 && caps.map((c, i) => <Cap key={i} x={c.x} y={c.y + 80} rot={c.r} s={0.8} c={i % 2 ? '#7a1f22' : '#1d3f7a'} o={1 - ramp(f, A(L, 'e12'), A(L, 'e12', 20))} />)}
        <g opacity={p}>
          <PairBars x={380} y={330} w={760} a={27000} b={30000 / 1.44} max={30000} p={p} la="ALEX · debt $27,000" lb="CHRIS · ≈ $20,800 (CA$30k)" title="DEBT AT GRADUATION · U.S. $" />
          <PairBars x={380} y={560} w={760} a={9830} b={4000 / 1.44} max={30000} p={ramp(f, P(L, 'e12', 0.3), P(L, 'e12', 0.6), easeOut)} la="interest ≈ $9,830" lb="interest ≈ $2,800" title="INTEREST OVER 10 YEARS" />
        </g>
      </Svg>
      <Statement text="Same degree. Different debt." at={A(L, 'e11', 10)} out={A(L, 'e12')} y={720} size={64} hi={['debt.']} />
      <Stamp x={1420} y={200} at={P(L, 'e12', 0.75)} text="ROUND 3 · CHRIS" color={CA} rot={-6} size={56} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 real world
const Offer: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <Duel d={d} seed="of" z={[1, 1.05]}
      l={{art: <><Skyline x={480} y={720} c="#26364f" seed={1} /><Envelope2 x={480} y={420} c={US} label="JOB OFFER" open={ramp(f, A(L, 'f02'), A(L, 'f02', 20))} rot={-4} /></>, amt: 75000, at: P(L, 'f02', 0.1), y: 520, label: 'first salary', size: 90}}
      r={{art: <><Skyline x={480} y={720} c="#4a2a33" seed={2} /><Envelope2 x={480} y={420} c={CA} label="JOB OFFER" open={ramp(f, P(L, 'f02', 0.45), P(L, 'f02', 0.6))} rot={4} /></>, amt: 72000, at: P(L, 'f02', 0.5), y: 520, label: 'first salary', size: 90}}
      lab={['ALEX · NEAR DETROIT', 'CHRIS · NEAR TORONTO']}>
      <Big at={A(L, 'f01', 4)} out={A(L, 'f02')} y={250} text="GRADUATION DAY" size={84} sub="junior mechanical engineers" />
    </Duel>
  );
};

const Credit: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'f02b', 0.4), P(L, 'f02b', 0.95), easeOut);
  const cards = ramp(f, A(L, 'f02c'), P(L, 'f02c', 0.2), easeOutBack); const eat = ramp(f, P(L, 'f02c', 0.6), P(L, 'f02c', 0.95), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="cr" />
      <Svg>
        <g opacity={1 - cards}>
          <Gauge x={520} y={560} r={230} v={300 + 450 * g} max={850} label="FICO · 300–850" fmt={(n) => String(Math.round(n))} />
          <Gauge x={1400} y={560} r={230} v={300 + 480 * g} max={900} label="CANADA · 300–900" fmt={(n) => String(Math.round(n))} />
        </g>
        <g opacity={cards}>
          <CardSvg x={560} y={460} s={1.4 * (0.6 + 0.4 * cards)} c="#1d3f7a" c2="#4f8fe8" name="ALEX" label="CREDIT" rot={-8} />
          <CardSvg x={1360} y={460} s={1.4 * (0.6 + 0.4 * cards)} c="#7a1f22" c2="#e8504d" name="CHRIS" label="CREDIT" rot={8} />
          <CoinStack x={960} y={860} n={14 * (1 - eat)} r={46} />
        </g>
      </Svg>
      <Statement text="Pay the full balance. Every month." at={P(L, 'f02c', 0.5)} y={150} size={56} hi={['full']} />
      {cards <= 0.5 && <Statement text="A number that follows you for life." at={A(L, 'f02b', 4)} y={150} size={52} hi={['life.']} />}
    </AbsoluteFill>
  );
};

const Median: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <Duel d={d} seed="me"
      l={{art: <><Skyline x={480} y={760} c="#22324a" seed={3} o={0.7} /></>, amt: 102000, at: P(L, 'f04', 0.1), y: 420, label: 'median mechanical engineer', sub: 'U.S. · 2024', size: 110}}
      r={{art: <><Skyline x={480} y={760} c="#43262e" seed={2} o={0.7} /></>, amt: 96500, at: P(L, 'f04', 0.6), y: 420, label: 'median · ≈ CA$46/hr', sub: 'Ontario', size: 110}}>
      <Big at={A(L, 'f03', 4)} out={A(L, 'f04')} y={220} text="AGE 35" size={110} sub="experienced engineers · typical salaries" />
      <Src text="BLS OEWS May 2024 (17-2141) · Job Bank Ontario wages" />
    </Duel>
  );
};

const Gap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const conv = ramp(f, P(L, 'f05', 0.35), P(L, 'f05', 0.6), easeOut); const p = ramp(f, A(L, 'f06'), P(L, 'f06', 0.25), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="ga" />
      {p <= 0 && <>
        <Amount x={480} y={380} at={A(L, 'f05')} to={102000} size={110} label="Alex" />
        {conv <= 0 ? <Amount x={1440} y={380} at={A(L, 'f05', 6)} to={96500} cur="CA" size={110} label="Chris" />
          : <Amount x={1440} y={380} at={P(L, 'f05', 0.35)} from={96500} to={67000} size={110} label="Chris · in U.S. dollars" color="#ffb3ae" />}
        <Statement text="Close… until you convert them." at={A(L, 'f05', 4)} y={700} size={56} hi={['convert']} />
      </>}
      {p > 0 && <>
        <Svg><PairBars x={360} y={380} w={820} a={102000} b={67000} max={110000} p={p} la="Alex · $102,000" lb="Chris · $67,000" h={90} title="SAME JOB · SAME DEGREE · U.S. $" /></Svg>
        <Big at={P(L, 'f06', 0.2)} y={720} text="+52%" size={150} color={US} sub="higher wages for skilled professionals in the U.S." />
        <Stamp x={480} y={250} at={P(L, 'f06', 0.45)} text="SAME JOB" color="#9cc4ff" size={52} rot={-5} />
        <Stamp x={1440} y={250} at={P(L, 'f06', 0.6)} text="SAME DEGREE" color="#ffb3ae" size={52} rot={5} />
      </>}
    </AbsoluteFill>
  );
};

const Prices: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const items = [['Rent', 'lower'], ['Phone plan', 'higher'], ['Dairy', 'higher'], ['Car insurance', 'varies'], ['Gasoline', 'higher'], ['Restaurants', 'lower']];
  const cut = ramp(f, A(L, 'f08b'), P(L, 'f08b', 0.5), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="pr" dark={0.4 * cut} />
      <Push d={d} z={[1, 1.06]}>
        <Svg>
          {items.map(([t, s], i) => { const at = P(L, 'f07', 0.4 + i * 0.08); const o = ramp(f, at, at + 12, easeOutBack) * (1 - cut);
            return <Tag key={i} x={330 + (i % 3) * 620} y={360 + Math.floor(i / 3) * 260} text={t} sub={'in Canada: ' + s} c={s === 'lower' ? '#d8f5e2' : s === 'higher' ? '#f9d9d6' : '#f4efe2'} rot={(i % 2 ? 1 : -1) * 4} o={o} s={1.3} />; })}
        </Svg>
      </Push>
      <Statement text="Earning more ≠ keeping more." at={A(L, 'f08', 4)} out={A(L, 'f08b')} y={820} size={60} hi={['keeping']} />
      {cut > 0 && <Svg o={cut}><g transform={`translate(960,${700 - 120 * cut})`}>
        <path d="M -60 200 L -60 -40 Q -60 -90 -20 -90 L 20 -90 Q 60 -90 60 -40 L 60 200 Z" fill="#0a0d14" stroke="#e8c24a" strokeWidth={3} opacity={0.9} />
        {[-50, -18, 14, 46].map((fx, i) => <rect key={i} x={fx - 12} y={-170 - (i === 1 || i === 2 ? 30 : 0)} width={24} height={110} rx={12} fill="#0a0d14" stroke="#e8c24a" strokeWidth={3} />)}
      </g></Svg>}
      <Statement text="Now the government wants its share." at={P(L, 'f08b', 0.45)} y={160} size={56} hi={['share.']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 taxes
const Paystub: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const o = ramp(f, P(L, 'g01', 0.2), P(L, 'g01', 0.45), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="ps" />
      <Push d={d} z={[1, 1.08]}>
        <Svg>
          <Envelope2 x={560} y={640} s={1.3} c={US} label="PAYCHECK" open={o} rot={-5} />
          <Envelope2 x={1360} y={640} s={1.3} c={CA} label="PAYCHECK" open={o} rot={5} />
        </Svg>
      </Push>
      <Big at={A(L, 'g01', 4)} y={150} text="AGE 35" size={90} sub="taxed as single earners, to keep it simple" />
      <Sim />
    </AbsoluteFill>
  );
};

const Ustax: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const segs = [
    {v: 13600, c: '#4f8fe8', label: 'Federal income tax $13,600', at: P(L, 'g02', 0.15)},
    {v: 7800, c: '#8fb8f0', label: 'Social Security + Medicare $7,800', at: P(L, 'g02', 0.45)},
    {v: 4100, c: '#2f5fa8', label: 'Michigan 4.25% flat $4,100', at: P(L, 'g02', 0.72)},
  ];
  return (
    <AbsoluteFill>
      <DuoBg seed="ut" split={0.6} />
      <Svg><StackBar x={260} y={900} w={300} h={620} segs={segs} total={102000 * 0.3} size={26} /></Svg>
      <Amount x={1500} y={330} at={A(L, 'g03')} to={25500} size={120} label="total · on $102,000" />
      <Big at={P(L, 'g03', 0.35)} y={560} x={1500} text="25.0%" size={140} color={US} sub="of Alex's salary" />
      <div><Big at={A(L, 'g02', 2)} out={A(L, 'g03', -10)} y={160} x={1500} text="ALEX" size={70} color={US} sub="income tax · payroll · state" /></div>
      <SrcTop text="IRS 2026 brackets & standard deduction · SSA · Michigan Treasury" />
    </AbsoluteFill>
  );
};

const Bananas: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tA = ramp(f, P(L, 'g03b', 0.25), P(L, 'g03b', 0.45), easeOut); const show2 = ramp(f, P(L, 'g03b', 0.5), P(L, 'g03b', 0.6)); const tC = ramp(f, P(L, 'g03b', 0.75), P(L, 'g03b', 0.95), easeOut);
  const grid = (x0: number, taken: number, t: number, o: number, c: string) => Array.from({length: 100}).map((_, i) => { const gone = i >= 100 - taken; const k = gone ? t : 0;
    return <g key={i} opacity={o * (1 - 0.75 * k)} transform={`translate(${k * (x0 < 960 ? -60 : 60)},${-k * 90})`}><Banana x={x0 + (i % 10) * 64} y={250 + Math.floor(i / 10) * 64} s={0.74} rot={-20} c={gone && k > 0 ? '#8a8a7a' : '#f5d14a'} /></g>; });
  return (
    <AbsoluteFill>
      <DuoBg seed="bn" />
      <Svg>
        {grid(170, 25, tA, 1, US)}
        {grid(1110, 26, tC, show2, CA)}
      </Svg>
      <div style={{position: 'absolute', left: 0, width: 960, top: 900, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: '#9cc4ff', opacity: tA}}>Alex: 25 of 100</div>
      <div style={{position: 'absolute', left: 960, width: 960, top: 900, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: '#ffb3ae', opacity: tC}}>Chris: about 26</div>
      <Statement text="Salary = 100 bananas" at={A(L, 'g03b', 2)} y={110} size={52} hi={['bananas']} />
    </AbsoluteFill>
  );
};

const Catax: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const segs = [
    {v: 12600, c: '#e8504d', label: 'Federal tax CA$12,600', at: P(L, 'g04', 0.3)},
    {v: 6400, c: '#f08a86', label: 'Ontario + health premium CA$6,400', at: P(L, 'g04', 0.7)},
    {v: 4600, c: '#a8343a', label: 'CPP CA$4,600', at: P(L, 'g05', 0.05)},
    {v: 1100, c: '#ffc2be', label: 'EI CA$1,100', at: P(L, 'g05', 0.2)},
  ];
  return (
    <AbsoluteFill>
      <DuoBg seed="ct" split={0.6} />
      <Svg><StackBar x={1420} y={900} w={300} h={620} segs={segs} total={96500 * 0.3} labelSide="left" size={26} /></Svg>
      <Amount x={460} y={330} at={P(L, 'g05', 0.45)} to={24700} cur="CA" size={120} label="total · on CA$96,500" />
      <Big at={P(L, 'g05', 0.7)} y={560} x={460} text="25.6%" size={140} color={CA} sub="of Chris's salary" />
      <Big at={A(L, 'g04', 2)} out={P(L, 'g05', 0.4)} y={200} x={460} text="CHRIS" size={70} color={CA} sub="federal · provincial · CPP · EI" />
      <SrcTop text="CRA 2026 federal & Ontario rates · Ontario Health Premium · CPP/EI 2026" />
    </AbsoluteFill>
  );
};

const Same: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, P(L, 'g06', 0.45), P(L, 'g06', 0.7), easeOut);
  const wob = Math.sin(f / 9) * 4 * (1 - t);
  return (
    <AbsoluteFill>
      <DuoBg seed="sa" />
      <Svg>
        <g transform="translate(960,640)">
          <rect x={-10} y={-300} width={20} height={300} fill="#c9a24a" stroke={INK} strokeWidth={4} />
          <rect x={-120} y={-10} width={240} height={30} rx={8} fill="#c9a24a" stroke={INK} strokeWidth={4} />
          <g transform={`rotate(${wob - 3 * (1 - t) + 0.6 * t},0,-300)`}>
            <rect x={-500} y={-310} width={1000} height={18} rx={9} fill="#e0b65a" stroke={INK} strokeWidth={4} />
            <path d="M -460 -292 L -560 -140 L -360 -140 Z" fill="none" stroke="#e0b65a" strokeWidth={4} />
            <path d="M 460 -292 L 360 -140 L 560 -140 Z" fill="none" stroke="#e0b65a" strokeWidth={4} />
            <ellipse cx={-460} cy={-140} rx={110} ry={20} fill="#e0b65a" stroke={INK} strokeWidth={4} /><ellipse cx={460} cy={-140} rx={110} ry={20} fill="#e0b65a" stroke={INK} strokeWidth={4} />
            <text x={-460} y={-170} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill="#9cc4ff">25.0%</text>
            <text x={460} y={-170} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill="#ffb3ae">25.6%</text>
          </g>
        </g>
      </Svg>
      <Statement text="Aren't Canadians supposed to pay much higher taxes?" at={A(L, 'g06', 2)} out={P(L, 'g06', 0.5)} y={130} size={52} hi={['higher']} />
      <Statement text="For a middle-class engineer: almost identical." at={P(L, 'g06', 0.55)} y={130} size={52} hi={['identical.']} />
    </AbsoluteFill>
  );
};

const Hidden: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const segs = [
    {v: 25500, c: '#4f8fe8', label: 'Taxes $25,500', at: 0},
    {v: 6850, c: '#e8c24a', label: 'Health premiums $6,850', at: P(L, 'g08', 0.3)},
    {v: 1900, c: '#f0d27a', label: 'Deductible ≈ $1,900', at: P(L, 'g08', 0.75)},
  ];
  return (
    <AbsoluteFill>
      <DuoBg seed="hi" split={0.6} />
      <Svg><StackBar x={260} y={900} w={300} h={620} segs={segs} total={102000 * 0.36} size={28} /></Svg>
      <Statement text="Chris's taxes include his health insurance. Alex's don't." at={A(L, 'g07', 2)} out={A(L, 'g09')} y={180} x={1360} w={900} size={48} hi={['include', "don't."]} />
      <Stamp x={1360} y={420} at={P(L, 'g07', 0.55)} out={A(L, 'g08', 30)} text="OHIP · INCLUDED" color="#45d98a" size={50} rot={-4} />
      <Statement text="Family coverage, straight out of the paycheck" at={A(L, 'g08', 10)} out={A(L, 'g09')} y={560} x={1360} w={900} size={42} hi={['paycheck']} />
      <Big at={A(L, 'g09', 4)} y={380} x={1360} text="33%+" size={170} color={T.gold} sub="Alex's real share" />
      <Src text="KFF Employer Health Benefits Survey 2025 (family premium worker share $6,850; avg deductible)" />
    </AbsoluteFill>
  );
};

const Sales: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, A(L, 'g11'), P(L, 'g11', 0.2), easeOut); const tv = ramp(f, A(L, 'g12'), P(L, 'g12', 0.4), easeOut);
  const tvArt = (c: string) => <g transform="translate(480,440)"><rect x={-220} y={-140} width={440} height={260} rx={12} fill="#141820" stroke={INK} strokeWidth={6} /><rect x={-200} y={-120} width={400} height={220} rx={6} fill={c} opacity={0.35} /><rect x={-60} y={120} width={120} height={30} fill="#2a2e36" /></g>;
  const basket = <g transform="translate(480,470)"><path d="M -180 -60 L 180 -60 L 140 120 L -140 120 Z" fill="#c9a26a" stroke={INK} strokeWidth={5} />
    <Banana x={-60} y={-90} s={0.8} rot={-10} /><circle cx={50} cy={-90} r={40} fill="#d94a3a" stroke={INK} strokeWidth={4} /><rect x={100} y={-150} width={60} height={100} rx={8} fill="#f4f1ea" stroke={INK} strokeWidth={4} /></g>;
  return (
    <Duel d={d} seed="sl"
      l={{art: tv > 0 ? tvArt(US) : g > 0 ? basket : <text x={480} y={500} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={200} fill="#9cc4ff">6%</text>}}
      r={{art: tv > 0 ? tvArt(CA) : g > 0 ? basket : <text x={480} y={500} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={200} fill="#ffb3ae">13%</text>}}>
      {g <= 0 && <><div style={{position: 'absolute', left: 0, width: 960, top: 560, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.muted}}>Michigan sales tax</div>
        <div style={{position: 'absolute', left: 960, width: 960, top: 560, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.muted}}>Ontario HST</div></>}
      {g > 0 && tv <= 0 && <><Stamp x={480} y={720} at={P(L, 'g11', 0.1)} text="GROCERIES: 0%" color="#45d98a" size={52} /><Stamp x={1440} y={720} at={P(L, 'g11', 0.15)} text="GROCERIES: 0%" color="#45d98a" size={52} rot={6} />
        <Statement text="But the banana itself? Nobody taxes that." at={P(L, 'g11', 0.7)} y={180} size={48} hi={['Nobody']} /></>}
      {tv > 0 && <><Amount x={480} y={680} at={A(L, 'g12', 6)} to={60} size={96} label="tax on a $1,000 TV" /><Amount x={1440} y={680} at={A(L, 'g12', 12)} to={130} cur="CA" size={96} label="tax on a CA$1,000 TV" /></>}
      <Src text="Michigan Treasury (6%) · CRA HST Ontario 13%, zero-rated basic groceries" />
    </Duel>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {
  summer: Summer, wage: Wage, stub: Stub0, fica: Fica, cppei: Cppei, refund: Refund, lesson: Lesson,
  campus: Campus, msu: Msu, ont: Ont, loans: Loans, uslo: Uslo, osap: Osap, grads: Grads,
  offer: Offer, credit: Credit, median: Median, gap: Gap, prices: Prices,
  paystub: Paystub, ustax: Ustax, bananas: Bananas, catax: Catax, same: Same, hidden: Hidden, sales: Sales,
};
// keep tree-shakers honest
void B; void io; void ALEX; void CHRIS; void ALEX_WORK; void CHRIS_WORK;
