// doc08 chapter 8 (captives) + chapter 9 (life insurance & estate tax) + chapter 10 (trusts and companies).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Coin, Shield} from '../../doc/ins';
import {Hourglass, Doc, Gavel} from '../../doc/div';
import {LuxBg, Horizon, Estate, Jet, Yacht, Truck, VaultDoor, LiabTower, CoBox, Tower, Cash, CaseTag, GOLDL, CHAMP, JULIAN, KID, MAX} from '../../doc/rich';
import {SP, A, B, P, Big, Src, io, NameTag, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- CH8 the fleet
const Trucks: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const chart = ramp(f, P(L, 'h01', 0.55), P(L, 'h01', 0.75), easeOut); const notice = ramp(f, P(L, 'h01b', 0.6), P(L, 'h01b', 0.75));
  const ev = ['CRASH', 'STOLEN CARGO', 'INJURED DRIVER'];
  return (
    <AbsoluteFill>
      <Horizon top="#f0b070" mid="#ffe2b8" ground="#4a4a50" gy={740} sun={[300, 520, 80]} sunC="#ffb26a" seed="tr" />
      <Svg><rect x={0} y={740} width={1920} height={340} fill="#3a3a40" />{Array.from({length: 12}).map((_, i) => <rect key={i} x={((i * 200 - f * 8) % 2400) - 200} y={880} width={110} height={12} fill="#e8d38a" opacity={0.6} />)}
        {Array.from({length: 6}).map((_, i) => <Truck key={i} x={((i * 420 + f * 3) % 2600) - 300} y={i % 2 ? 860 : 990} s={i % 2 ? 0.45 : 0.6} />)}</Svg>
      <Big at={A(L, 'h01', 4)} out={P(L, 'h01', 0.5)} y={120} text="900 trucks" sub="Crane Logistics" size={100} />
      <div style={{position: 'absolute', left: 300, top: 110, width: 1320, opacity: io(f, P(L, 'h01', 0.5), A(L, 'h01b', -4)), padding: 30, borderRadius: 20, background: 'rgba(7,8,12,0.75)'}}>
        {[['PREMIUMS PAID', 12, GOLDL], ['CLAIMS (TYPICAL YEAR)', 7, T.teal]].map(([t, v, c], i) => <div key={i} style={{margin: '10px 0'}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: CHAMP}}>{t as string}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{width: 80 * (v as number) * chart, height: 50, borderRadius: 8, background: c as string}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>{i === 0 ? '$12M / yr' : 'far lower'}</div></div></div>)}</div>
      {ev.map((t, i) => { const o = io(f, P(L, 'h01b', 0.05 + i * 0.15), P(L, 'h01b', 0.55)); return <div key={i} style={{position: 'absolute', left: 300 + i * 470, top: 200, width: 420, textAlign: 'center', opacity: o, padding: '20px 0', borderRadius: 16, background: '#1a0c0e', border: `3px solid ${T.red}`, fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text}}>{t}</div>; })}
      <Statement text="The finance team notices the same thing." at={P(L, 'h01b', 0.62)} y={150} size={56} hi={['notices']} />
      <Ill text="Illustrative numbers · Crane Logistics is fictional" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 the captive
const Captive: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const rise = ramp(f, P(L, 'h02', 0.15), P(L, 'h02', 0.4), easeOutBack); const vt = ramp(f, P(L, 'h02', 0.55), P(L, 'h02', 0.65));
  return (
    <AbsoluteFill>
      <LuxBg seed="cp" />
      <Svg><g transform={`translate(0,${(1 - clamp01(rise)) * 400})`} opacity={clamp01(rise * 1.5)}><Tower x={620} y={900} s={1.1} sign="CRANE RISK" floors={7} lit={0.7} seed="cr" /></g>
        <g opacity={vt}>{Array.from({length: 70}).map((_, i) => { const t = ramp(f, P(L, 'h02', 0.6) + i * 0.6, P(L, 'h02', 0.6) + i * 0.6 + 8); return <circle key={i} cx={1150 + (i % 10) * 62} cy={380 + Math.floor(i / 10) * 62} r={18 * t} fill={i === 0 ? GOLDL : 'rgba(217,180,106,0.45)'} />; })}</g></Svg>
      <Big at={A(L, 'h02', 4)} out={P(L, 'h02', 0.5)} y={120} text="A captive." sub="an insurance company it owns" size={100} />
      <div style={{position: 'absolute', left: 1150, top: 200, opacity: vt}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>Vermont · 700+ captives</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: CHAMP}}>LARGEST US CAPTIVE HOME · END OF 2025</div></div>
      <NameTag x={620} y={330} at={P(L, 'h02', 0.4)} name="Crane Risk" sub="regulated insurer · Vermont" />
      <Src text="Vermont Dept. of Financial Regulation (2025)" at={P(L, 'h02', 0.6)} /><Ill text="Crane Risk is fictional" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 money flow through the captive
const How: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const flow1 = ramp(f, A(L, 'h03', 10), P(L, 'h03', 0.35)); const claims = ramp(f, P(L, 'h03', 0.3), P(L, 'h03', 0.5)); const re = ramp(f, P(L, 'h03', 0.5), P(L, 'h03', 0.65)); const back = ramp(f, P(L, 'h03', 0.72), B(L, 'h03'));
  const ctrl = ramp(f, A(L, 'h03b'), A(L, 'h03b', 16));
  const dot = (x0: number, y0: number, x1: number, y1: number, p: number, c: string, k: string) => p > 0 && p < 1 ? Array.from({length: 6}).map((_, i) => { const q = clamp01(p * 1.4 - i * 0.07); return <circle key={k + i} cx={x0 + (x1 - x0) * q} cy={y0 + (y1 - y0) * q - Math.sin(q * Math.PI) * 80} r={14} fill={c} opacity={q > 0 && q < 1 ? 1 : 0} />; }) : null;
  return (
    <AbsoluteFill>
      <LuxBg seed="hw" />
      <Svg>
        <Tower x={360} y={880} s={0.7} sign="CRANE LOGISTICS" lit={0.6} seed="cl" />
        <Tower x={1060} y={880} s={0.7} sign="CRANE RISK" lit={0.7} seed="cr" />
        <g opacity={re}><Tower x={1640} y={720} s={0.55} sign="REINSURER" c="#3a2a48" lit={0.5} seed="re" /></g>
        {dot(440, 420, 1000, 420, flow1, GOLDL, 'a')}{dot(1000, 520, 440, 520, claims, T.teal, 'b')}{dot(1120, 380, 1600, 300, re, '#b48ae0', 'c')}
        {back > 0 && <g opacity={back}><path d="M 1060 900 Q 760 1040 400 900" stroke={T.green} strokeWidth={8} fill="none" strokeDasharray="20 12" strokeDashoffset={-f * 3} /></g>}
      </Svg>
      <div style={{position: 'absolute', left: 560, top: 300, opacity: io(f, A(L, 'h03', 10), P(L, 'h03', 0.35)), fontFamily: F.head, fontWeight: 900, fontSize: 34, color: GOLDL}}>PREMIUMS →</div>
      <div style={{position: 'absolute', left: 520, top: 560, opacity: io(f, P(L, 'h03', 0.32), P(L, 'h03', 0.55)), fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.teal}}>← CLAIMS up to $2M / accident</div>
      <div style={{position: 'absolute', left: 1300, top: 200, opacity: re, fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#d6b8ff'}}>ABOVE $2M → REINSURANCE</div>
      <div style={{position: 'absolute', left: 480, top: 960, opacity: back, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.green}}>GOOD YEARS: PROFIT STAYS IN THE FAMILY BUSINESS</div>
      {ctrl > 0 && <AbsoluteFill style={{opacity: ctrl, background: 'rgba(7,8,12,0.85)'}}>
        {['More control', 'Covers unusual risks', 'Many of the largest companies own one'].map((t, i) => { const o = ramp(f, P(L, 'h03b', 0.1 + i * 0.28), P(L, 'h03b', 0.15 + i * 0.28), easeOutBack); return <div key={i} style={{position: 'absolute', left: 360, top: 280 + i * 170, opacity: clamp01(o), fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}><span style={{color: GOLDL}}>+</span> {t}</div>; })}
      </AbsoluteFill>}
      <Ill text="Illustrative structure · Crane Risk is fictional" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 the catch
const Catch: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const irs = ramp(f, P(L, 'h04', 0.5), P(L, 'h04', 0.6)); const mask = ramp(f, P(L, 'h04', 0.78), P(L, 'h04', 0.88), easeOutBack);
  return (
    <AbsoluteFill>
      <LuxBg seed="ct" tint="200,120,80" />
      <AbsoluteFill style={{opacity: 1 - irs}}>
        {['Real capital', 'Actuaries', 'A regulator'].map((t, i) => { const o = ramp(f, P(L, 'h04', 0.05 + i * 0.08), P(L, 'h04', 0.1 + i * 0.08), easeOutBack); return <div key={i} style={{position: 'absolute', left: 250 + i * 500, top: 360, width: 420, textAlign: 'center', opacity: clamp01(o), padding: '40px 0', borderRadius: 20, background: 'rgba(14,18,28,0.9)', border: `2px solid ${GOLDL}`, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>{t}</div>; })}
        <Statement text="In bad years, the owner pays." at={P(L, 'h04', 0.32)} y={680} size={66} hi={['owner', 'pays.']} hiColor={T.red} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: irs}}>
        <Svg><Doc x={560} y={540} w={460} h={600} title="FINAL REGULATIONS · 2025" lines={10} rot={-3} stamp="IRS" stampO={ramp(f, P(L, 'h04', 0.6), P(L, 'h04', 0.65))} />
          <g transform={`translate(1330,500) scale(${clamp01(mask)})`}><rect x={-200} y={-130} width={400} height={300} rx={20} fill="#2a2d36" stroke={GOLDL} strokeWidth={4} /><text y={-40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={CHAMP}>"INSURANCE"</text>
            <path d="M -150 40 Q -90 -10 -30 40 Q -90 80 -150 40 Z M 30 40 Q 90 -10 150 40 Q 90 80 30 40 Z" fill="#111" stroke={GOLDL} strokeWidth={4} /><text y={150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.red}>TAX SHELTER</text></g></Svg>
        <Big at={P(L, 'h04', 0.52)} out={P(L, 'h04', 0.78)} y={110} text="Rules target small captives" sub="used mainly to cut taxes" size={66} />
        <Statement text="Genuine insurance, not a tax shelter in a costume." at={P(L, 'h04', 0.8)} y={110} size={58} hi={['costume.']} />
      </AbsoluteFill>
      <Src text="IRS / Treasury final regulations on micro-captives, January 2025" at={P(L, 'h04', 0.55)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 the estate tax
const Estatex: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const bill = P(L, 'i02', 0.05); const nine = ramp(f, P(L, 'i02', 0.35), P(L, 'i02', 0.45)); const comp = ramp(f, P(L, 'i02', 0.7), P(L, 'i02', 0.8));
  return (
    <AbsoluteFill>
      <LuxBg seed="et" tint="160,160,180" />
      <AbsoluteFill style={{opacity: 1 - ramp(f, A(L, 'i02'), A(L, 'i02', 14))}}>
        <Big at={A(L, 'i01', 10)} y={140} text="The one event no billionaire avoids." size={64} color={CHAMP} />
        <Card x={360} y={420} w={520} at={P(L, 'i01', 0.5)} kicker="US estate tax · from 2026" title="$15M exemption" />
        <Card x={1040} y={420} w={520} at={P(L, 'i01', 0.75)} kicker="Above that" title="Up to 40%" color={T.red} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: ramp(f, A(L, 'i02'), A(L, 'i02', 14))}}>
        <div style={{position: 'absolute', left: 160, top: 180}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: CHAMP}}>NO PLANNING · FEDERAL BILL ≈</div>
          <Counter f0={bill} f1={bill + 50} to={394000000} fmt={(v) => '$' + commas(v)} style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, textShadow: '0 0 40px rgba(255,93,93,0.4)'}} />
          <div style={{fontFamily: F.mono, fontSize: 26, color: T.muted, marginTop: 6}}>($1,000M − $15M) × 40%</div></div>
        <Svg><g opacity={nine}><Hourglass x={1500} y={330} s={1.3} p={ramp(f, P(L, 'i02', 0.35), B(L, 'i02'))} /></g></Svg>
        <div style={{position: 'absolute', left: 1380, top: 520, width: 260, textAlign: 'center', opacity: nine, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text}}>≈ 9 months</div>
        <div style={{position: 'absolute', left: 160, top: 620, opacity: ramp(f, P(L, 'i02', 0.5), P(L, 'i02', 0.56)), fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.green}}>Gifts to a spouse or charity can reduce it.</div>
        <div style={{position: 'absolute', left: 160, top: 720, opacity: comp, display: 'flex', gap: 20, alignItems: 'center'}}>
          <div style={{width: 600 * 0.6, height: 80, background: '#c99a3e', borderRadius: 10, display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: F.head, fontWeight: 900, fontSize: 32, color: '#fff'}}>COMPANY</div>
          <div style={{width: 600 * 0.1, height: 80, background: '#7fbf7a', borderRadius: 10}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text}}>cash</div></div>
      </AbsoluteFill>
      <Src text="IRS (2026 exemption under the 2025 tax law); simplified, before deductions" at={P(L, 'i01', 0.5)} /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 forced sale
const Liquid: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sale = ramp(f, P(L, 'i02b', 0.5), P(L, 'i02b', 0.7));
  return (
    <AbsoluteFill>
      <Horizon top="#4a5a74" mid="#a8b0bc" ground="#3a3a40" gy={860} seed="lq" />
      <Svg><Tower x={960} y={880} s={1.1} sign="CRANE LOGISTICS" lit={0.4} seed="lq" />
        <g opacity={sale} transform={`rotate(-6 1300 520)`}><rect x={1160} y={440} width={380} height={160} rx={12} fill="#c93a2a" stroke="#111" strokeWidth={6} /><text x={1350} y={520} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill="#fff">FOR SALE</text><text x={1350} y={575} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#ffe08a">URGENT · DISCOUNT</text></g></Svg>
      {[0, 1].map((i) => <Person key={i} x={420 + i * 180} y={1000} s={0.42} look={i ? KID : MAX} pose="down" mouth="frown" brow="worry" seed={40 + i} />)}
      <Statement text="Sell assets at a bad price, in a hurry." at={A(L, 'i02b', 4)} y={120} size={60} hi={['hurry.']} hiColor={T.red} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 the life policy
const Life: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pay = ramp(f, P(L, 'i03', 0.55), P(L, 'i03', 0.8));
  return (
    <AbsoluteFill>
      <LuxBg seed="lf" tint="69,217,138" />
      <div style={{position: 'absolute', left: 200, top: 200, width: 640, padding: 40, borderRadius: 12, background: '#f7f1e2', transform: 'rotate(-2deg)', opacity: ramp(f, A(L, 'i03', 6), A(L, 'i03', 20)), boxShadow: '0 20px 50px rgba(0,0,0,0.4)'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: '#8a6a2a'}}>PERMANENT LIFE INSURANCE</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#1b1a22', marginTop: 14}}>Death benefit</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: '#1b1a22'}}>$200,000,000</div></div>
      <Svg><Cash x={1350} y={900} p={pay} cols={8} rows={9} s={0.75} /><g opacity={pay}><Tower x={1350} y={560} s={0.45} sign="CRANE LOGISTICS" lit={0.6} seed="lf" /></g></Svg>
      <Statement text="Cash arrives fast. The company stays." at={P(L, 'i03', 0.62)} y={860} x={700} w={1100} size={52} hi={['stays.']} hiColor={T.green} />
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 the ILIT
const Ilit: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const move = ramp(f, P(L, 'i04', 0.05), P(L, 'i04', 0.25), easeOut); const cost = ramp(f, P(L, 'i04', 0.5), P(L, 'i04', 0.6)); const debt = ramp(f, P(L, 'i04', 0.7), P(L, 'i04', 0.8));
  return (
    <AbsoluteFill>
      <LuxBg seed="il" />
      <Svg>
        <circle cx={600} cy={540} r={330} fill="rgba(255,93,93,0.06)" stroke={T.red} strokeWidth={4} strokeDasharray="16 10" />
        <text x={600} y={250} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.red}>TAXABLE ESTATE</text>
        <CoBox x={1360} y={760} w={420} h={380} label="IRREVOCABLE TRUST" c={GOLDL} />
        <g transform={`translate(${600 + move * 760},${560 + Math.sin(move * Math.PI) * -160})`}><rect x={-110} y={-70} width={220} height={140} rx={10} fill="#f7f1e2" stroke="#111" strokeWidth={4} /><text y={-10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#1b1a22">POLICY</text><text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#8a6a2a">$200M</text></g>
      </Svg>
      <div style={{position: 'absolute', left: 1160, top: 860, width: 400, textAlign: 'center', opacity: ramp(f, P(L, 'i04', 0.3), P(L, 'i04', 0.36)), fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.green}}>payout generally outside the estate</div>
      <div style={{position: 'absolute', left: 360, top: 900, opacity: cost, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text}}>Gives up control · premiums cost <span style={{color: GOLDL}}>millions a year</span></div>
      <div style={{position: 'absolute', left: 300, top: 130, opacity: debt, padding: '18px 28px', borderRadius: 14, background: '#1a0c0e', border: `2px solid ${T.red}`, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text}}>Borrow to pay them + rising rates = <span style={{color: T.red}}>a drain</span></div>
      <Src text="IRC §2042; ILIT basics (3-year rule applies to transfers of existing policies)" at={P(L, 'i04', 0.3)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 the bridge between generations
const Gen: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'i04b'), B(L, 'i04b'), (x) => x);
  return (
    <AbsoluteFill>
      <Horizon top="#f6b47a" mid="#ffe0b0" ground="#2f5a7a" gy={780} sun={[960, 560, 90]} sunC="#ffa860" seed="gn" sea />
      <Svg><path d="M 160 780 Q 960 380 1760 780" stroke="#3a2a20" strokeWidth={30} fill="none" /><path d="M 160 780 Q 960 380 1760 780" stroke={GOLDL} strokeWidth={12} fill="none" strokeDasharray="2400" strokeDashoffset={2400 * (1 - clamp01(p * 1.3))} />
        {Array.from({length: 9}).map((_, i) => { const x = 260 + i * 175; const y = 780 - Math.sin(((x - 160) / 1600) * Math.PI) * 200; return <line key={i} x1={x} y1={y} x2={x} y2={780} stroke="#3a2a20" strokeWidth={8} />; })}
        <g transform={`translate(${200 + p * 1500},${780 - Math.sin(p * Math.PI) * 200 - 70})`}><Tower x={0} y={0} s={0.22} sign="" lit={0.8} seed="gb" /></g></Svg>
      <Person x={200} y={790} s={0.3} look={JULIAN} pose="wave" seed={50} />
      <Person x={1700} y={790} s={0.3} look={MAX} pose="hold" seed={51} flip />
      <Statement text="A bridge from one generation to the next." at={A(L, 'i04b', 4)} y={110} size={62} hi={['bridge']} hiColor="#9a3d12" color="#2a1a10" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 the tower runs out
const One: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const over = ramp(f, P(L, 'j01', 0.35), P(L, 'j01', 0.7), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="on" tint="200,90,80" />
      <Svg><LiabTower x={760} y={980} w={460} p={1} fill={1} heights={[100, 440]} layers={[{label: 'CAR', amt: 1, c: '#5a7aa6', sub: '$1M'}, {label: 'UMBRELLA', amt: 50, c: '#b8903e', sub: '$50M'}]} over={over} /></Svg>
      <div style={{position: 'absolute', left: 1120, top: 220}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: CHAMP, opacity: ramp(f, A(L, 'j01', 4), A(L, 'j01', 14))}}>VERDICT</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.red, opacity: ramp(f, A(L, 'j01', 4), A(L, 'j01', 14))}}>$120M</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text, opacity: ramp(f, P(L, 'j01', 0.4), P(L, 'j01', 0.5))}}>Tower stops at $51M</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: GOLDL, marginTop: 20, opacity: ramp(f, P(L, 'j01', 0.75), P(L, 'j01', 0.85))}}>$69M → ?</div></div>
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 separate companies
const Boxes: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const hit = ramp(f, P(L, 'j02', 0.65), P(L, 'j02', 0.75)); const xr = ramp(f, P(L, 'j02b', 0.5), P(L, 'j02b', 0.65));
  const shell = ramp(f, P(L, 'j02b', 0.62), P(L, 'j02b', 0.9));
  return (
    <AbsoluteFill>
      <LuxBg seed="bx" />
      <Svg>
        {[0, 1, 2, 3].map((i) => { const t = ramp(f, A(L, 'j02', i * 8), A(L, 'j02', i * 8 + 18), easeOutBack); const x = 290 + i * 450;
          return <g key={i} transform={`translate(0,${(1 - clamp01(t)) * 200})`} opacity={clamp01(t)}>
            <CoBox x={x} y={760} w={340} h={300} label={['ESTATE LLC', 'MANSION LLC', 'YACHT LTD', 'AVIATION LLC'][i]} hit={i === 2 ? hit : 0} xray={i === 3 ? xr : 0}>
              {i < 2 && <Estate x={0} y={-50} s={0.38} kind={i ? 'villa' : 'cliff'} />}
              {i === 2 && <Yacht x={0} y={-110} s={0.3} />}
              {i === 3 && (shell > 0.5 ? <g><Cash x={0} y={-60} p={1} cols={3} rows={3} s={0.6} /><text y={-230} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill={T.red}>PERSONAL MONEY MIXED IN</text></g> : <Jet x={0} y={-130} s={0.4} />)}
            </CoBox></g>; })}
        {hit > 0 && <g opacity={hit}><path d="M 1190 300 L 1220 380 L 1180 380 L 1210 460" stroke={T.red} strokeWidth={10} fill="none" /></g>}
        {xr > 0 && <g opacity={xr} transform={`translate(${1640 + Math.sin(f / 10) * 20},440)`}><circle r={100} fill="rgba(111,214,255,0.15)" stroke={T.cyan} strokeWidth={10} /><line x1={70} y1={70} x2={150} y2={150} stroke={T.cyan} strokeWidth={18} strokeLinecap="round" /></g>}
      </Svg>
      <Statement text="A claim on the yacht stays inside the yacht company." at={P(L, 'j02', 0.62)} out={A(L, 'j02b', -4)} y={110} size={50} hi={['inside']} />
      <Statement text="But courts can look through a company that's just a shell." at={P(L, 'j02b', 0.52)} y={110} size={50} hi={['look', 'through']} hiColor={T.cyan} />
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 trusts
const Trust: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const two = ramp(f, A(L, 'j03b'), A(L, 'j03b', 16)); const keys = ramp(f, P(L, 'j03b', 0.7), P(L, 'j03b', 0.9));
  return (
    <AbsoluteFill>
      <LuxBg seed="tu" />
      <Svg><VaultDoor x={560} y={520} r={200} spin={f * 0.6} glow={0.6} />
        {Array.from({length: 6}).map((_, i) => { const t = ((f - A(L, 'j03') - i * 25) % 150) / 150; if (f < A(L, 'j03') + i * 25 || two > 0.5) return null; return <g key={i} transform={`translate(${760 + t * 560},${540 + Math.sin(t * Math.PI) * -80})`}><Coin x={0} y={0} r={24} /></g>; })}
        {two > 0 && <g opacity={two}><path d="M 860 380 L 1060 380" stroke={T.red} strokeWidth={0} /><rect x={1000} y={300} width={30} height={420} rx={6} fill={GOLDL} />
          <g transform={`translate(${1300 - ramp(f, P(L, 'j03b', 0.35), P(L, 'j03b', 0.5)) * 220},520)`}><text textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>CREDITOR</text><text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.red}>→</text></g></g>}</Svg>
      <AbsoluteFill style={{opacity: 1 - two}}><Person x={1520} y={980} s={0.48} look={MAX} pose="give" mouth="smile" seed={60} /><NameTag x={1520} y={560} at={A(L, 'j03', 20)} name="Age 22" sub="money released slowly" /></AbsoluteFill>
      <AbsoluteFill style={{opacity: keys}}><Person x={1560} y={1000} s={0.5} look={JULIAN} pose="give" mouth="flat" seed={61} />
        <Svg><g transform={`translate(${1380 - keys * 300},600) rotate(${keys * 30})`}><circle r={26} fill="none" stroke={GOLDL} strokeWidth={10} /><rect x={20} y={-6} width={80} height={12} fill={GOLDL} /><rect x={80} y={6} width={10} height={20} fill={GOLDL} /></g></Svg></AbsoluteFill>
      <Statement text="It belongs to the trust, not to Julian." at={P(L, 'j03b', 0.05)} out={P(L, 'j03b', 0.68)} y={110} size={56} hi={['trust,']} />
      <Statement text="Protection means giving up control." at={P(L, 'j03b', 0.72)} y={110} size={56} hi={['control.']} hiColor={T.red} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 the limits: before, not after
const Limits: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const undo = ramp(f, P(L, 'j04', 0.2), P(L, 'j04', 0.35));
  const acc = P(L, 'j04', 0.12);
  return (
    <AbsoluteFill>
      <LuxBg seed="lm" />
      <Svg><line x1={200} y1={540} x2={1720} y2={540} stroke={CHAMP} strokeWidth={6} />
        <g transform="translate(560,540)"><circle r={24} fill={T.green} /><text y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.green}>MOVE ASSETS EARLY ✓</text></g>
        <g transform="translate(1000,540)" opacity={ramp(f, acc, acc + 10)}><path d="M 0 -40 L 36 30 L -36 30 Z" fill={T.red} /><text y={90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.red}>ACCIDENT</text></g>
        <g transform="translate(1400,540)" opacity={ramp(f, P(L, 'j04', 0.18), P(L, 'j04', 0.24))}><circle r={24} fill={T.red} /><text y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>MOVE ASSETS AFTER ✕</text>
          <g transform="translate(0,150)"><Gavel x={0} y={0} s={0.8} hit={undo} /></g></g></Svg>
      <Stamp x={1400} y={820} at={P(L, 'j04', 0.34)} text="UNDONE" size={60} />
      <Statement text="Early. Honest. Open." at={P(L, 'j04', 0.45)} y={150} size={84} hi={['Early.', 'Honest.', 'Open.']} hiColor={T.green} />
      <Statement text="Not a way to dodge people you've harmed, or taxes you owe." at={P(L, 'j04', 0.72)} y={880} size={46} hi={['harmed,', 'owe.']} hiColor={T.red} />
      <Src text="fraudulent-transfer (voidable transfer) law" at={P(L, 'j04', 0.3)} />
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {trucks: Trucks, captive: Captive, how: How, catch: Catch, estate: Estatex, liquid: Liquid, life: Life, ilit: Ilit, gen: Gen, one: One, boxes: Boxes, trust: Trust, limits: Limits};
export const _s3 = [Depth, Shield, Estate, easeOut];
