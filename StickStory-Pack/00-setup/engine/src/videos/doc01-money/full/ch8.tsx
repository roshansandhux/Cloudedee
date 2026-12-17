// Chapter 8 – The New Roads: M-Pesa, UPI, Pix + FedNow, stablecoins, the G20 targets.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, Kicker, Source, Illustrative, commas} from '../../../doc/lib';
import {Cam, Appear, DarkBg, Badge, Packet, BigStat, Stamp, Chip, Statement, Glass} from '../../../doc/kit';
import {Globe, CITIES, LonLat} from '../../../doc/Globe';
import {Person, PersonLook} from '../../../doc/Person';
import {SP, A, B, CoinGlyph, ShieldGlyph} from './common';
import {ANA, MOM} from './ch3';

/** a basic feature phone with an SMS on screen */
const BasicPhone: React.FC<{x: number; y: number; s?: number; msg: string; o?: number}> = ({x, y, s = 1, msg, o = 1}) => (
  <div style={{position: 'absolute', left: x - 130 * s, top: y - 250 * s, width: 260 * s, height: 500 * s, opacity: o, borderRadius: 40 * s, background: 'linear-gradient(160deg,#3a4152,#1a1f2b)', border: '4px solid #55627a', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
    <div style={{margin: `${40 * s}px ${22 * s}px 0`, height: 210 * s, borderRadius: 10 * s, background: '#b8d8a0', padding: 12 * s, fontFamily: F.mono, fontSize: 17 * s, lineHeight: 1.35, color: '#1f3318', whiteSpace: 'pre-wrap'}}>{msg}</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 * s, margin: `${22 * s}px ${30 * s}px`}}>
      {Array.from({length: 12}).map((_, i) => <div key={i} style={{height: 36 * s, borderRadius: 10 * s, background: '#2a3142', border: '2px solid #55627a', color: '#cfd8e6', fontFamily: F.mono, fontSize: 18 * s, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{'123456789*0#'[i]}</div>)}
    </div>
  </div>
);
const AGENT: PersonLook = {skin: '#6b4430', hair: 'short', hairColor: '#120d0a', outfit: 'shirt', top: '#3fae5a', bottom: '#2a3142'};
const CUSTOMER: PersonLook = {skin: '#5e3c2a', hair: 'scarf', hairColor: '#120d0a', outfit: 'dress', top: '#e2a33a', bottom: '#e2a33a', accent: '#c25a6a'};

export const Mpesa: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sms = ramp(f, A(L, 'h03', -6), A(L, 'h03', 12));
  const st = ramp(f, A(L, 'h04', -6), A(L, 'h04', 12));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,110,60" seed="mp" />
      <Cam d={d} z={[1, 1.05]}>
        <Kicker text="Kenya · March 2007" x={110} y={150} color={T.green} />
        <Appear at={A(L, 'h01', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>M-Pesa</div></Appear>
        <Appear at={A(L, 'h01', 40)}><Chip x={110} y={290} text="by Safaricom · a phone company" color={T.green} /></Appear>
        <div style={{opacity: 1 - st}}>
          {/* agent kiosk */}
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'h02', 30), A(L, 'h02', 44))}}>
            <rect x={1080} y={460} width={620} height={420} fill="#2f8a46" stroke="#2b2333" strokeWidth={6} />
            <rect x={1060} y={420} width={660} height={60} fill="#1f6a34" stroke="#2b2333" strokeWidth={6} />
            <text x={1390} y={462} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} letterSpacing={4} fill="#fff">AGENT · CASH IN / OUT</text>
            <rect x={1120} y={700} width={540} height={30} fill="#1f6a34" />
          </svg>
          <Person x={1400} y={900} s={0.38} look={AGENT} pose="give" seed={2} flip o={ramp(f, A(L, 'h02', 30), A(L, 'h02', 44))} />
          <Person x={980} y={960} s={0.42} look={CUSTOMER} pose="give" seed={3} o={ramp(f, A(L, 'h02', 30), A(L, 'h02', 44))} />
          <Appear at={A(L, 'h02', 0)}><Chip x={110} y={360} text="no bank account needed" color={T.gold} /></Appear>
          <BasicPhone x={480} y={690} s={0.95} o={ramp(f, A(L, 'h02', 50), A(L, 'h02', 64))}
            msg={sms > 0 ? 'Confirmed.\nKsh1,000 sent to\nMARY W.\n0712 *** 448\nNew balance\nKsh2,450' : 'M-PESA\n1 Send money\n2 Withdraw cash\n3 Buy airtime\n4 Pay bill'} />
          <Packet from={[600, 480]} to={[1700, 300]} a={A(L, 'h03', 20)} b={A(L, 'h03', 70)} color={T.green} arc={80} label="SMS" />
          <Illustrative o={sms} text="Illustrative message" />
        </div>
        <div style={{opacity: st}}>
          <BigStat x={110} y={380} at={A(L, 'h04', 10)} kicker="Active customers · Kenya" value={35.82} fmt={(v) => '≈ ' + v.toFixed(1) + ' million'} sub="March 2025" color={T.green} size={100} w={860} />
          <BigStat x={1040} y={380} at={A(L, 'h04', 60)} kicker="Agents" value={298890} fmt={(v) => commas(Math.round(v))} sub="cash in · cash out" color={T.gold} size={100} w={760} />
          <Source text="Safaricom annual report, FY to March 2025" />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

/** a QR code drawn from a seed */
const QR: React.FC<{x: number; y: number; s: number; seed: string}> = ({x, y, s, seed}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-s * 0.6} y={-s * 0.6} width={s * 1.2} height={s * 1.2} rx={12} fill="#fff" />
    {Array.from({length: 21 * 21}).map((_, i) => { const cx = i % 21, cy = Math.floor(i / 21); const corner = (cx < 7 && cy < 7) || (cx > 13 && cy < 7) || (cx < 7 && cy > 13);
      const on = corner ? (cx % 6 === 0 || cy % 6 === 0 || (cx % 7 > 1 && cx % 7 < 5 && cy % 7 > 1 && cy % 7 < 5) || cx === 14 || cx === 20 || cy === 14 || cy === 20) : random(seed + i) > 0.52;
      return on ? <rect key={i} x={-s / 2 + cx * s / 21} y={-s / 2 + cy * s / 21} width={s / 21 + 0.5} height={s / 21 + 0.5} fill="#11151f" /> : null; })}
  </g>
);
const VENDOR: PersonLook = {skin: '#a86f4a', hair: 'short', hairColor: '#120d0a', outfit: 'shirt', top: '#e9e1cf', bottom: '#5a6a8a', mustache: true};
const BUYER: PersonLook = {skin: '#b47a52', hair: 'long', hairColor: '#120d0a', outfit: 'shirt', top: '#c25a6a', bottom: '#2a3142'};
export const Upi: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const scan = ramp(f, A(L, 'h06', 20), A(L, 'h06', 60));
  const done = f > A(L, 'h06', 70);
  const st = ramp(f, A(L, 'h07', -6), A(L, 'h07', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="110,70,30" seed="up" />
      <Cam d={d} z={[1.03, 1]}>
        <Kicker text="India · 2016" x={110} y={150} color={T.gold} />
        <Appear at={A(L, 'h05', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>UPI <span style={{color: T.muted, fontSize: 34}}>Unified Payments Interface</span></div></Appear>
        <div style={{opacity: 1 - st}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {/* street stall */}
            <rect x={1000} y={600} width={700} height={280} fill="#c46a2a" stroke="#2b2333" strokeWidth={6} />
            <path d="M 980 600 L 1720 600 L 1660 470 L 1040 470 Z" fill="#e2a33a" stroke="#2b2333" strokeWidth={6} />
            {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${1040 + i * 77} 470 L ${1000 + i * 90} 600`} stroke="#c46a2a" strokeWidth={14} />)}
            {Array.from({length: 7}).map((_, i) => <circle key={i} cx={1080 + i * 90} cy={580} r={26} fill={['#e25a3a', '#f2b84b', '#7fbf4a'][i % 3]} stroke="#2b2333" strokeWidth={3} />)}
            <QR x={1350} y={740} s={170} seed="upi" />
            <rect x={1260} y={690 + scan * 100} width={180} height={4} fill={T.green} opacity={scan > 0 && scan < 1 ? 1 : 0} />
          </svg>
          <Person x={1620} y={960} s={0.4} look={VENDOR} pose={done ? 'wave' : 'down'} mouth={done ? 'grin' : 'smile'} seed={4} flip />
          <Person x={700} y={960} s={0.44} look={BUYER} pose="phone" seed={5} />
          <Appear at={A(L, 'h06', 70)} pop><div style={{position: 'absolute', left: 520, top: 420, padding: '14px 26px', borderRadius: 16, background: 'rgba(69,217,138,0.15)', border: `2px solid ${T.green}`, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.green}}>✓ PAID · ₹40 · 2 s</div></Appear>
          <Appear at={A(L, 'h06', 100)}><Chip x={520} y={530} text="any time of day · bank to bank" color={T.gold} /></Appear>
          <Illustrative o={ramp(f, A(L, 'h06', 70), A(L, 'h06', 90))} text="Illustrative payment" />
        </div>
        <div style={{opacity: st}}>
          <BigStat x={110} y={360} at={A(L, 'h07', 10)} kicker="December 2025 · one month" value={21.63} fmt={(v) => v.toFixed(2) + ' billion'} sub="transactions" color={T.gold} size={104} w={820} />
          <BigStat x={1020} y={360} at={A(L, 'h08', 10)} kicker="Whole of 2025" value={228} fmt={(v) => Math.round(v) + '+ billion'} sub="from street stalls to shopping malls" color={T.green} size={104} w={820} />
          <Source text="NPCI UPI product statistics (2025)" />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const Pix: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const one = ramp(f, A(L, 'h11b', -6), A(L, 'h11b', 12));
  const flags: [string, string, string][] = [['M-Pesa', 'KES', T.green], ['UPI', 'INR', T.gold], ['Pix', 'BRL', T.teal], ['FedNow', 'USD', T.cyan]];
  return (
    <AbsoluteFill>
      <DarkBg tint="20,100,100" seed="px" />
      <Cam d={d} z={[1, 1.05]}>
        <div style={{opacity: 1 - one}}>
          <Kicker text="Brazil · November 2020" x={110} y={150} color={T.teal} />
          <Appear at={A(L, 'h09', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>Pix <span style={{color: T.muted, fontSize: 32}}>by Brazil's central bank</span></div></Appear>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform="translate(1440,520)" opacity={ramp(f, A(L, 'h09', 20), A(L, 'h09', 34))}>
              {[0, 1, 2, 3].map((i) => <rect key={i} x={-46} y={-46} width={92} height={92} rx={22} fill="none" stroke={T.teal} strokeWidth={14} transform={`rotate(45) translate(${[-60, 60, 60, -60][i]},${[-60, -60, 60, 60][i]}) scale(${0.6 + 0.4 * ramp(f, A(L, 'h09', 30 + i * 6), A(L, 'h09', 50 + i * 6))})`} />)}
            </g>
          </svg>
          <BigStat x={110} y={340} at={A(L, 'h10', 30)} kicker="Brazil's most used way to pay" value={80} fmt={(v) => '≈ ' + Math.round(v) + ' billion'} sub="transactions in 2025" color={T.teal} size={104} w={800} />
          <Appear at={A(L, 'h11', 0)}><div style={{position: 'absolute', left: 110, top: 680, padding: '18px 30px', borderRadius: 18, border: `2px solid ${T.cyan}`, background: 'rgba(111,214,255,0.08)'}}>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.cyan}}>UNITED STATES · 2023</div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.text}}>FedNow</div></div></Appear>
          <Source text="Banco Central do Brasil, Pix statistics (2025) · Federal Reserve (FedNow, July 2023)" />
        </div>
        <div style={{opacity: one}}>
          <Kicker text="Fast at home…" x={110} y={150} />
          {flags.map(([n, c, col], i) => { const o = ramp(f, A(L, 'h11b', 10 + i * 10), A(L, 'h11b', 22 + i * 10)); const x = 240 + i * 400;
            return <div key={n} style={{position: 'absolute', left: x - 150, top: 330, width: 300, height: 300, borderRadius: 28, border: `3px solid ${col}`, background: 'rgba(8,14,26,0.85)', opacity: o, textAlign: 'center'}}>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: col, marginTop: 70}}>{n}</div>
              <div style={{fontFamily: F.mono, fontSize: 34, color: T.text, marginTop: 20}}>{c} only</div></div>; })}
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'h11c', 0), A(L, 'h11c', 14))}}>
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${440 + i * 400},480)`}><rect x={-10} y={-160} width={20} height={320} fill={T.red} /><path d="M -24 -24 L 24 24 M 24 -24 L -24 24" stroke={T.red} strokeWidth={6} transform="translate(0,-200)" /></g>)}
          </svg>
          <Statement text="Crossing a border is still the hard part." at={A(L, 'h11c', 10)} y={720} size={60} hi={['border']} hiColor={T.red} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const Stable: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const crit = ramp(f, A(L, 'h15', -6), A(L, 'h15', 12));
  const blocks = Array.from({length: 9});
  const ring: LonLat[] = [[-74, 40.7], [-0.13, 51.5], [55.3, 25.2], [72.9, 19.1], [103.8, 1.35], [121, 14.6], [139.7, 35.7], [-118.2, 34], [-99.1, 19.4], [-46.6, -23.5], [3.4, 6.5]];
  const arcs = ring.map((p, i) => { const t = ((f - A(L, 'h12', 40) - i * 12) % 90) / 90; return {from: p, to: ring[(i + 3) % ring.length], p0: Math.max(0, t - 0.3), p1: f > A(L, 'h12', 40) + i * 12 ? t : 0, color: T.teal, width: 2.4, lift: 0.2}; });
  return (
    <AbsoluteFill>
      <DarkBg tint="20,70,100" grid={false} seed="sc" />
      <Cam d={d} z={[1, 1.05]}>
        <Kicker text="Stablecoins" x={110} y={150} color={T.teal} />
        <div style={{opacity: 1 - crit}}>
          <Globe lon={f * 0.15} lat={15} r={360} cx={1340} cy={560} arcs={arcs} nodes={ring.map((p) => ({p, o: 1, color: T.teal, size: 0.8}))} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {blocks.map((_, i) => { const o = ramp(f, A(L, 'h12', 10 + i * 6), A(L, 'h12', 20 + i * 6));
              return <g key={i} opacity={o} transform={`translate(${150 + (i % 3) * 120},${330 + Math.floor(i / 3) * 110})`}><rect width={90} height={80} rx={10} fill="rgba(56,209,194,0.12)" stroke={T.teal} strokeWidth={3} />
                <text x={45} y={52} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={T.teal}>$1</text>
                {i % 3 < 2 && <line x1={90} y1={40} x2={120} y2={40} stroke={T.teal} strokeWidth={3} />}</g>; })}
          </svg>
          <Appear at={A(L, 'h12', 30)}><Chip x={150} y={690} text="designed to stay worth $1 · moves 24/7" color={T.teal} /></Appear>
          <BigStat x={150} y={760} at={A(L, 'h13', 10)} kicker="In circulation · Dec 2026" value={280} fmt={(v) => '≈ $' + Math.round(v) + ' billion'} color={T.gold} size={80} w={760} />
          <Appear at={A(L, 'h14', 0)}><Chip x={1340} y={970} center text="supporters: as easy as an email" color={T.green} /></Appear>
          <Source text="DefiLlama stablecoin dashboard (Dec 2026, ≈ $277–282B)" x={72} y={1040} o={ramp(f, A(L, 'h13', 20), A(L, 'h13', 40))} />
        </div>
        <div style={{opacity: crit}}>
          <Appear at={A(L, 'h15', 0)}><Chip x={110} y={220} text="critics: run, fraud and money-laundering risks" color={T.red} size={26} /></Appear>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform="translate(560,560) scale(1.6)"><CoinGlyph t="$" color={T.teal} /></g>
            <path d="M 700 560 L 1160 560" stroke={T.gold} strokeWidth={5} strokeDasharray="10 10" strokeDashoffset={-f * 2} />
            <g transform="translate(1300,500) scale(1.2)"><CoinGlyph t="P" color={T.green} /></g>
            <g transform="translate(1300,640) scale(1.2)"><CoinGlyph t="₹" color={T.gold} /></g>
          </svg>
          <Appear at={A(L, 'h15', 60)}><Chip x={930} y={460} center text="someone has to cash out" color={T.gold} /></Appear>
          <Statement text="Move the message now. Trust someone to settle later." at={A(L, 'h16', 20)} y={780} size={52} hi={['Trust']} hiColor={T.green} w={1500} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const Targets: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ana = ramp(f, A(L, 'h18b', -6), A(L, 'h18b', 12));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,110" seed="tg" />
      <Cam d={d} z={[1.02, 1]}>
        <div style={{opacity: 1 - ana}}>
          <Kicker text="G20 goals for 2027" x={110} y={150} />
          <Glass x={260} y={260} w={1400} accent={T.cyan} title="Cross-border payments roadmap · targets">
            {[['Speed', '75% arrive within 1 hour (2027)'], ['Cost', 'retail payments: average ≤ 1% (2027)'], ['Remittances', 'average cost ≤ 3% (by 2030)']].map(([k, v], i) => (
              <div key={k} style={{display: 'flex', fontSize: 36, lineHeight: 1.8, opacity: ramp(f, A(L, 'h17', 20 + i * 30), A(L, 'h17', 34 + i * 30))}}>
                <span style={{width: 300, fontFamily: F.head, fontWeight: 900, color: T.cyan}}>{k}</span><span style={{fontFamily: F.body, fontWeight: 600}}>{v}</span></div>))}
          </Glass>
          <Stamp x={960} y={740} at={A(L, 'h18', 40)} text="Unlikely to be met" color={T.red} size={72} />
          <Appear at={A(L, 'h18', 60)}><Chip x={960} y={860} center text="Financial Stability Board · October 2025" color={T.muted} /></Appear>
          <Source text="FSB, G20 Roadmap for Enhancing Cross-border Payments, progress report (Oct 2025)" />
        </div>
        <div style={{opacity: ana}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <rect x={0} y={0} width={960} height={1080} fill="#1a1d2e" /><rect x={960} y={0} width={960} height={1080} fill="#f0dcc0" />
            <rect x={0} y={860} width={960} height={220} fill="#252a40" /><rect x={960} y={860} width={960} height={220} fill="#c79a6c" />
            <rect x={958} y={0} width={4} height={1080} fill="#05080f" />
          </svg>
          <Person x={480} y={950} s={0.56} look={ANA} pose="phone" mouth="flat" seed={1} />
          <Person x={1440} y={950} s={0.54} look={MOM} pose="down" mouth="flat" seed={2} flip />
          <Appear at={A(L, 'h18b', 20)}><Chip x={480} y={260} center text="still pays a fee · every month" color={T.red} size={26} /></Appear>
          <Appear at={A(L, 'h18b', 70)}><Chip x={1440} y={260} center text="still waits" color={T.gold} solid size={26} /></Appear>
          <div style={{position: 'absolute', left: 0, right: 0, top: 395, height: 130, background: 'rgba(5,8,15,0.82)', opacity: ramp(f, A(L, 'h19', 0), A(L, 'h19', 12))}} />
          <Statement text="Faster. Just not fast enough, for everyone." at={A(L, 'h19', 10)} y={420} size={56} color="#fff" hi={['everyone.']} w={1500} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const SCENES8: Record<string, React.FC<SP>> = {mpesa: Mpesa, upi: Upi, pix: Pix, stable: Stable, targets: Targets};
