// doc06 chapter 9 (The Businesses Beyond the Courtroom) + chapter 10 (How Wealthy People Protect Their Assets).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Svg, Coin, Shield, pop, INK} from '../../doc/ins';
import {Depth, LightPool} from '../../doc/cine';
import {Ring, Net, Doc, BankStmt, Gavel, Shop, Laptop, Pill, Scale, DANIEL, CLAIRE, EXPERT, DAN, CLA, GOLD, PAPER} from '../../doc/div';
import {SP, A, B, P, Lower, Src, io, Card, Ill} from './common';

// ---------------------------------------------------------------- RIPPLE: one divorce creates work for many businesses
export const Ripple: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const groups: [string, string[]][] = [['i03', ['Appraisers', 'Accountants', 'Financial planners', 'Actuaries']], ['i04', ['Therapists', 'Counselors', 'Mediators', 'Parenting coordinators']], ['i05', ['Real estate agents', 'Mortgage lenders', 'Movers', 'Storage units', 'Furniture stores']], ['i06', ['Online divorce services', 'Co-parenting apps']]];
  const all: {t: string; at: number; ring: number}[] = []; groups.forEach(([id, ts], g) => ts.forEach((t, i) => all.push({t, at: P(L, id, 0.08 + (i / ts.length) * 0.8), ring: g})));
  const hard = ramp(f, A(L, 'i06b', -4), A(L, 'i06b', 8)); const end = ramp(f, A(L, 'i07', -4), A(L, 'i07', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,90" seed="rp" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - hard * 0.85, transform: `scale(${1 + ramp(f, 0, A(L, 'i06b', 0)) * -0.08})`, transformOrigin: '960px 560px'}}>
        <Svg>
          {[1, 2, 3, 4].map((r) => { const t = ramp(f, A(L, 'i01', 0) + r * 10, A(L, 'i01', 0) + r * 10 + 30); const pulse = (f / 60 + r * 0.25) % 1;
            return <g key={r}><ellipse cx={960} cy={580} rx={140 * r * t} ry={95 * r * t} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.35} /><ellipse cx={960} cy={580} rx={140 * r * t * (1 + pulse * 0.1)} ry={95 * r * t * (1 + pulse * 0.1)} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.2 * (1 - pulse)} /></g>; })}
          <g transform="translate(960,620)"><rect x={-90} y={-110} width={180} height={110} fill="#c8b890" stroke={INK} strokeWidth={5} /><path d="M -110 -110 L 0 -170 L 110 -110 Z" fill="#b8a880" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-70 + i * 40} y={-96} width={18} height={96} fill="#e0d4b0" />)}</g>
          {all.map((a, i) => { const ang = (i / all.length) * Math.PI * 2 + a.ring * 0.4; const rr = a.ring + 1.6; const x = 960 + Math.cos(ang) * 140 * rr, y = 580 + Math.sin(ang) * 95 * rr; const k = pop(f, a.at, 12);
            return f < a.at ? null : <g key={a.t} transform={`translate(${x},${y}) scale(${k})`}><circle r={12} fill={[T.cyan, '#c9a7ff', T.green, GOLD][a.ring]} /><text y={-20} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.text}>{a.t}</text></g>; })}
        </Svg>
        <Lower at={A(L, 'i01', 6)} out={A(L, 'i02', 30)} kicker="zoom out" text="the courtroom is only the centre" color={GOLD} x={110} y={150} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: hard * (1 - end)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.muted, textDecoration: 'line-through', textDecorationColor: T.red}}>“$ tens of billions”</div>
        <Stamp x={960} y={560} at={P(L, 'i06b', 0.4)} text="HARD TO VERIFY" color={T.red} size={70} />
        <Appear at={P(L, 'i06b', 0.7)}><div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.green}}>This film: only numbers that can be measured</div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Statement text="Not every divorce needs all of these. But together, each one becomes a small economic event." at={A(L, 'i07', 2)} y={380} size={56} w={1600} hi={['economic', 'event.']} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FORENSIC: follow the money; bank statements + transaction network
export const Forensic: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const net = ramp(f, A(L, 'i10', 0), A(L, 'i10', 12)); const law = ramp(f, A(L, 'i11', -4), A(L, 'i11', 8)); const cost = ramp(f, A(L, 'i12', -4), A(L, 'i12', 8));
  const rows = [{date: '03/02', desc: 'Payroll deposit', amt: '+4,200', at: A(L, 'i09', 10)}, {date: '03/05', desc: 'Transfer → acct ****8812', amt: '−2,500', at: A(L, 'i09', 20), flag: true}, {date: '03/09', desc: 'Restaurant (business?)', amt: '−380', at: A(L, 'i09', 30), flag: true},
    {date: '03/14', desc: 'Payment to friend', amt: '−3,000', at: A(L, 'i09', 40), flag: true}, {date: '03/20', desc: 'Mortgage', amt: '−2,100', at: A(L, 'i09', 50)}, {date: '03/28', desc: 'Bonus: deferred to 2027', amt: '0.00', at: A(L, 'i09', 60), flag: true}];
  const mx = 1300 + Math.sin(f / 25) * 140, my = 500 + Math.cos(f / 31) * 160;
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,60" seed="fo" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - law}}>
        <div style={{opacity: 1 - net * 0.7}}><BankStmt x={180} y={200} w={760} rows={rows} flagAt={P(L, 'i10', 0.3)} /></div>
        <div style={{opacity: 1 - net}}>
          <Svg><g transform={`translate(${mx},${my})`}><circle r={110} fill="rgba(180,220,255,0.12)" stroke="#cfe6ff" strokeWidth={10} /><rect x={70} y={70} width={30} height={140} rx={10} fill="#5a4a3a" transform="rotate(-45 85 140)" /></g></Svg>
          <Person x={1500} y={1000} s={0.36} look={EXPERT} pose="point" mouth="flat" seed={5} flip />
          <Lower at={A(L, 'i08', 6)} kicker="the forensic accountant" text="follows the money" color={T.cyan} x={1040} y={150} />
        </div>
        <Svg o={net}><Net size={22} nodes={[
          {id: 'a', x: 1100, y: 300, label: 'Main account', c: DAN, at: A(L, 'i10', 0), icon: '$'}, {id: 'b', x: 1500, y: 230, label: 'Account ****8812', c: T.red, at: P(L, 'i10', 0.2), icon: '?'},
          {id: 'c', x: 1700, y: 520, label: 'A friend', c: T.red, at: P(L, 'i10', 0.45), icon: '?'}, {id: 'e', x: 1250, y: 640, label: '"Business" expenses', c: GOLD, at: P(L, 'i10', 0.6), icon: '%'},
          {id: 'g', x: 1600, y: 820, label: 'Delayed income', c: T.red, at: P(L, 'i10', 0.8), icon: '⧗'}]}
          links={[['a', 'b', P(L, 'i10', 0.22)], ['a', 'c', P(L, 'i10', 0.47)], ['a', 'e', P(L, 'i10', 0.62)], ['b', 'g', P(L, 'i10', 0.82)]]} packet={T.red} /></Svg>
        <Appear at={P(L, 'i10', 0.05)} out={A(L, 'i11', -6)}><div style={{position: 'absolute', left: 180, top: 860, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>lifestyle <span style={{color: GOLD}}>vs</span> reported income</div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: law * (1 - cost)}}>
        <Svg><Gavel x={960} y={700} s={1.4} hit={ramp(f, P(L, 'i11', 0.6), P(L, 'i11', 0.68)) * (1 - ramp(f, P(L, 'i11', 0.68), P(L, 'i11', 0.8)))} /></Svg>
        <Stamp x={960} y={300} at={P(L, 'i11', 0.1)} text="HIDING ASSETS = ILLEGAL" color={T.red} size={60} />
        <Appear at={P(L, 'i11', 0.6)}><div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>courts can punish it</div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: cost}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.text}}>Forensic accountants are <span style={{color: GOLD}}>expensive</span></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 460, display: 'flex', justifyContent: 'center', gap: 80}}>
          {['a lot of money', 'a lot of suspicion'].map((t, i) => <div key={t} style={{padding: '24px 40px', borderRadius: 20, border: `3px solid ${T.cyan}`, background: 'rgba(8,12,22,0.8)', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.cyan, opacity: pop(f, P(L, 'i12', 0.45 + i * 0.2), 12)}}>{t}</div>)}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FLOW: follow the Reyes family's $40,000
export const Flow: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const dest: [string, number, string, number][] = [["Claire's lawyer", 15000, CLA, 0.05], ["Daniel's lawyer", 15000, DAN, 0.15], ['Appraiser', 1500, T.green, 0.32], ['QDRO drafter', 1000, T.cyan, 0.4], ['Tax adviser', 2000, '#c9a7ff', 0.47], ['Kids counselor', 2000, '#ff8a7a', 0.6], ['Movers', 1500, GOLD, 0.78], ['Furniture', 2000, '#d8a060', 0.86]];
  const end = ramp(f, A(L, 'i15', -4), A(L, 'i15', 8)); let spent = 0;
  dest.forEach(([, v, , p]) => { spent += v * ramp(f, P(L, 'i14', p), P(L, 'i14', p) + 30); });
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,50" seed="fw" />
      <div style={{position: 'absolute', left: 110, top: 150}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>FOLLOW THE $40,000</div>
        <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 90, color: T.text}}>${commas(40000 - spent)}</div></div>
      <Svg>
        <g transform="translate(330,600)"><rect x={-140} y={-110} width={280} height={220} rx={24} fill="#14223a" stroke={GOLD} strokeWidth={6} /><text y={-40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={GOLD}>THE REYES</text><text y={0} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={GOLD}>FAMILY</text></g>
        {dest.map(([n, v, c, p], i) => { const x = 1000 + (i % 2) * 460, y = 250 + Math.floor(i / 2) * 190; const at = P(L, 'i14', p); const t = ramp(f, at, at + 30); if (f < at) return null;
          const w = 4 + (v / 15000) * 30;
          return <g key={n}><path d={`M 470 600 C 700 600 750 ${y} ${x - 150} ${y}`} fill="none" stroke={c} strokeWidth={w} opacity={0.35 * t} strokeDasharray="2000" strokeDashoffset={2000 * (1 - t)} />
            {[0, 1, 2].map((k) => { const q = (f / 40 + k / 3) % 1; const bx = (1 - q) ** 3 * 470 + 3 * (1 - q) ** 2 * q * 700 + 3 * (1 - q) * q * q * 750 + q ** 3 * (x - 150); const by = (1 - q) ** 3 * 600 + 3 * (1 - q) ** 2 * q * 600 + 3 * (1 - q) * q * q * y + q ** 3 * y;
              return t >= 1 && f < at + 200 ? <Coin key={k} x={bx} y={by} r={14} /> : null; })}
            <Shop x={x} y={y + 60} s={0.45} sign={n.toUpperCase()} c={c} o={t} />
            <text x={x + 80} y={y} fontFamily={F.mono} fontWeight={700} fontSize={26} fill={c} opacity={t}>${commas(v)}</text></g>; })}
      </Svg>
      <div style={{position: 'absolute', inset: 0, background: `rgba(5,8,15,${0.75 * end})`}} />
      <Statement text="Spread across a dozen businesses. None of it buys anything the family didn't already have." at={A(L, 'i15', 2)} y={380} size={54} w={1600} hi={['dozen', "didn't"]} />
      <Ill text="Illustrative split of the Reyes family's $40,000 (lawyers ≈ $30,000)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PRENUP: 3% (2010) → 15% (2022)
export const Prenup: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const chart = ramp(f, A(L, 'j04', -6), A(L, 'j04', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,50,30" seed="pn" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - chart}}>
        <Svg><Doc x={700} y={560} w={500} h={640} title="PRENUPTIAL AGREEMENT" lines={12} sign={ramp(f, P(L, 'j02', 0.3), P(L, 'j02', 0.8))} rot={-2} />
          <Ring x={1300} y={460} s={0.7} rot={-14} glow={0.7} /><Ring x={1420} y={500} s={0.6} rot={18} c="#e8e2d0" /></Svg>
        <Statement text="Before they say “I do”, they negotiate what happens if they don't." at={A(L, 'j01', 0)} out={A(L, 'j02', -6)} y={140} size={46} w={1700} />
        <Appear at={A(L, 'j03', 0)}><div style={{position: 'absolute', left: 1080, top: 700, fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.muted}}>long seen as unromantic…<br /><span style={{color: GOLD}}>“only for the rich and famous”</span></div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: chart}}>
        <div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted}}>MARRIED / ENGAGED AMERICANS WHO SIGNED A PRENUP</div>
        {[['2010', 3, T.dim, A(L, 'j04', 30)], ['2022', 15, GOLD, P(L, 'j04', 0.3)]].map(([y, v, c, at], i) => { const p = ramp(f, at as number, (at as number) + 30, easeOut);
          return <div key={y as string} style={{position: 'absolute', left: 520 + i * 520, bottom: 200, width: 300, textAlign: 'center'}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: c as string}}>{Math.round((v as number) * p)}%</div>
            <div style={{margin: '0 auto', width: 220, height: (v as number) * 36 * p, background: c as string, borderRadius: 12}} />
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text, marginTop: 14}}>{y}</div></div>; })}
        <Appear at={A(L, 'j05', 0)}><div style={{position: 'absolute', left: 1360, top: 400, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.green}}>↑ younger couples<br />much more likely</div></Appear>
        <Src text="Harris Poll 2022 (15%); 2010 survey (≈ 3%)" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SHIELDS: trusts, separate records, business agreements
export const Shields: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sh: [string, string, string, string][] = [['j07', 'Trusts', 'never owned by the couple', T.teal], ['j08', 'Separate records', 'inheritance kept apart', '#c9a7ff'], ['j09', 'Business agreements', 'what happens to the shares', GOLD]];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,60" seed="shd" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.text, opacity: io(f, A(L, 'j06', 0))}}>Wealthy families use other tools too</div>
      <Svg>{sh.map(([id, , , c], i) => { const k = pop(f, A(L, id, 0), 16); return f < A(L, id, 0) ? null : <g key={id} transform={`translate(${400 + i * 560},${560 + Math.sin(f / 20 + i) * 8}) scale(${k})`}><Shield x={0} y={0} s={1.5} c={c} check={ramp(f, A(L, id, 10), A(L, id, 24))} /></g>; })}</Svg>
      {sh.map(([id, t, s, c], i) => <Appear key={id} at={A(L, id, 6)}><div style={{position: 'absolute', left: 400 + i * 560 - 250, width: 500, top: 760, textAlign: 'center'}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: c}}>{t}</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 26, color: T.muted}}>{s}</div></div></Appear>)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BUSINESS: the company becomes the biggest asset; experts disagree
export const Business: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const vals = ramp(f, P(L, 'j11', 0.2), P(L, 'j11', 0.5));
  return (
    <AbsoluteFill>
      <DarkBg tint="50,50,70" seed="bz" />
      <Svg><Shop x={960} y={560} s={1.6} sign="REYES HARDWARE CO." c="#4a6a8a" /></Svg>
      <Lower at={A(L, 'j10', 6)} kicker="when a business owner divorces" text="the company can be the biggest asset" color={GOLD} x={110} y={150} />
      {[['Expert A', '$2,000,000', DAN, 280], ['Expert B', '$1,000,000', CLA, 1340]].map(([n, v, c, x], i) => <div key={n as string} style={{position: 'absolute', left: x as number, top: 640, width: 320, padding: '20px 24px', background: PAPER, borderRadius: 8, transform: `rotate(${i ? 3 : -3}deg) translateY(${(1 - vals) * 40}px)`, opacity: vals, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', fontFamily: F.mono, color: '#2a2a33'}}>
        <div style={{fontSize: 22, fontWeight: 700}}>VALUATION · {n as string}</div><div style={{fontSize: 44, fontWeight: 700, color: c as string}}>{v as string}</div>
        <div style={{fontSize: 18, color: '#9a2a3a', opacity: ramp(f, P(L, 'j11', 0.7), P(L, 'j11', 0.8))}}>report fee: $ thousands</div></div>)}
      <Appear at={P(L, 'j11', 0.45)}><div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>one valuation can be <span style={{color: GOLD}}>twice</span> the other</div></Appear>
      <Ill text="Illustrative company and valuations" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FAIR2: is it unfair? talk about money first; the rich plan early
export const Fair2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const talk = ramp(f, A(L, 'j13', -4), A(L, 'j13', 8)); const plan = ramp(f, A(L, 'j14', -4), A(L, 'j14', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,70" seed="f2" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - talk}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>Unfair? <span style={{color: T.green}}>Not necessarily.</span></div>
        {['a family business', 'children from an earlier marriage', "a spouse taking on the other's debts"].map((t, i) => <Appear key={t} at={P(L, 'j12', 0.3 + i * 0.2)}><Chip x={960} y={380 + i * 120} text={'protects ' + t} color={T.green} size={38} center /></Appear>)}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: talk * (1 - plan)}}>
        <Svg><rect x={560} y={720} width={800} height={24} rx={6} fill="#6a4a32" stroke={INK} strokeWidth={6} /></Svg>
        <Person x={620} y={900} s={0.4} look={DANIEL} pose="give" mouth="smile" seed={1} /><Person x={1300} y={900} s={0.4} look={CLAIRE} pose="hold" mouth="smile" flip seed={2} />
        <div style={{position: 'absolute', left: 760, top: 280, padding: '20px 34px', borderRadius: 30, background: '#f4efe4', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: '#2a2a33', transform: `scale(${pop(f, A(L, 'j13', 10), 14)})`}}>$ ?</div>
        <Appear at={P(L, 'j13', 0.5)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>Talk honestly about money — <span style={{color: GOLD}}>before</span> the wedding</div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: plan}}>
        <div style={{position: 'absolute', left: 160, top: 260, width: 700, textAlign: 'center', padding: 40, borderRadius: 24, border: `3px solid ${T.green}`, background: 'rgba(8,20,16,0.8)'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.green}}>The wealthiest</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.text, marginTop: 16}}>plan before they need it</div></div>
        <div style={{position: 'absolute', left: 1060, top: 260, width: 700, textAlign: 'center', padding: 40, borderRadius: 24, border: `3px solid ${T.red}`, background: 'rgba(24,8,10,0.8)', opacity: ramp(f, P(L, 'j14', 0.55), P(L, 'j14', 0.65)), transform: `translateX(${Math.sin(f * 1.3) * 3 * ramp(f, P(L, 'j14', 0.6), d)}px)`}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.red}}>Everyone else</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.text, marginTop: 16}}>meets the costs mid-crisis</div></div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {ripple: Ripple, forensic: Forensic, flow: Flow, prenup: Prenup, shields: Shields, business: Business, fair2: Fair2};
