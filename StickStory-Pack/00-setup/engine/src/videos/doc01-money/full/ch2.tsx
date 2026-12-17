// Chapter 2 – The Record Keepers: balances are records, the central bank referee, Fedwire (1918 → today), ACH + netting.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, Kicker, Source, Illustrative, Counter, commas} from '../../../doc/lib';
import {Cam, Appear, DarkBg, SepiaBg, Badge, Packet, Stream, BigStat, Stamp, Chip, Statement, Glass} from '../../../doc/kit';
import {FlatMap, CITIES, LonLat} from '../../../doc/Globe';
import {FinnSuit} from '../../../doc/FinnSuit';
import {BankIcon, CoffeeCup} from '../../../doc/icons';
import {SP, A, B, Ledger, ColumnsGlyph, PhoneGlyph, usd2} from './common';

// ------------------------------------------------------------------ your balance is a record
export const LedgerScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const pay = ramp(f, A(L, 'b03', 20), A(L, 'b03', 60));
  const you = 1240 - 5 * pay, cafe = 12480 + 5 * pay;
  const phoneO = 1 - ramp(f, A(L, 'b03', -10), A(L, 'b03', 6));
  return (
    <AbsoluteFill>
      <DarkBg tint="20,70,110" seed="le" />
      <Cam d={d} z={[1.02, 1.07]}>
        <div style={{position: 'absolute', inset: 0, opacity: phoneO}}>
          <FinnSuit x={430} y={1010} s={0.6} pose="down" brow="raise" look={1} seed={4} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform={`translate(1000,560) scale(2.3) rotate(${Math.sin(f / 40) * 2})`}>
              <PhoneGlyph screen={<g><text x={0} y={-40} textAnchor="middle" fill={T.muted} fontFamily={F.body} fontSize={11}>BALANCE</text>
                <text x={0} y={-14} textAnchor="middle" fill={T.text} fontFamily={F.head} fontWeight={900} fontSize={21}>$1,240.00</text>
                <rect x={-34} y={6} width={68} height={6} rx={3} fill={T.cyan} opacity={0.5} /><rect x={-34} y={18} width={50} height={6} rx={3} fill={T.cyan} opacity={0.3} /></g>} />
            </g>
          </svg>
          <Statement text="It isn't really sitting there." at={A(L, 'b01', 50)} y={140} size={62} hi={["isn't"]} />
          <Appear at={A(L, 'b02', 0)}>
            <div style={{position: 'absolute', left: 1250, top: 420, width: 560, fontFamily: F.mono, fontSize: 24, color: T.cyan, lineHeight: 1.7, background: 'rgba(8,14,26,0.85)', border: `1px solid ${T.cyan}55`, borderRadius: 14, padding: 22}}>
              {'{ account: "YOU",'}<br />{'  balance: 1240.00,'}<br />{'  meaning: "we owe you" }'}
            </div>
          </Appear>
          <Appear at={A(L, 'b02', 50)}><Chip x={1250} y={680} text="= your bank's promise to pay you" color={T.gold} size={20} /></Appear>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - phoneO}}>
          <Kicker text="One payment · two databases" x={110} y={140} />
          <Ledger x={180} y={260} w={700} title="Your bank · database" accent={T.teal} rows={[
            {k: 'Alex M.', v: '3,902.17'}, {k: 'YOU', v: usd2(you).slice(1), hi: true, color: pay > 0 ? T.red : undefined}, {k: 'Jordan P.', v: '611.40'}, {k: 'Sam K.', v: '18,004.93'}]} />
          <Ledger x={1040} y={260} w={700} title="Café's bank · database" accent={T.gold} rows={[
            {k: 'Bloom Florist', v: '5,220.08'}, {k: 'CORNER CAFÉ', v: usd2(cafe).slice(1), hi: true, color: pay > 0 ? T.green : undefined}, {k: 'Ray Auto', v: '9,870.55'}, {k: 'Lee Books', v: '1,402.11'}]} />
          <Packet from={[880, 420]} to={[1040, 420]} a={A(L, 'b03', 20)} b={A(L, 'b03', 50)} label="−5 / +5" />
          <Appear at={A(L, 'b04', 10)} pop>
            <div style={{position: 'absolute', left: 660, top: 640, width: 600, padding: 26, borderRadius: 14, background: '#f3ead8', color: '#2a1a0c', transform: `rotate(-2deg)`, boxShadow: '0 30px 60px rgba(0,0,0,0.5)', fontFamily: F.head}}>
              <div style={{fontWeight: 900, fontSize: 44, letterSpacing: 4}}>I.O.U.</div>
              <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, marginTop: 8}}>Your bank owes the café's bank <b>$5.00</b></div>
            </div>
          </Appear>
          <Appear at={A(L, 'b05', 30)} pop><div style={{position: 'absolute', left: 1290, top: 600, fontFamily: F.head, fontWeight: 900, fontSize: 160, color: T.red, textShadow: `0 0 40px ${T.red}66`}}>?</div></Appear>
          <Appear at={A(L, 'b05', 40)}><Chip x={960} y={940} center text="Would you trust a stranger's IOU?" color={T.red} /></Appear>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ the central bank referee
export const Central: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const mv = ramp(f, A(L, 'b09', 30), A(L, 'b09', 70));
  const a = 2400000000 - 5 * mv, b = 1150000000 + 5 * mv;
  return (
    <AbsoluteFill>
      <DarkBg tint="70,55,20" seed="ce" glow={[960, 260]} />
      <Cam d={d} z={[1.08, 1]} origin="50% 30%">
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <defs><radialGradient id="ceGlow"><stop offset="0" stopColor="rgba(242,184,75,0.35)" /><stop offset="1" stopColor="rgba(242,184,75,0)" /></radialGradient></defs>
          <circle cx={960} cy={250} r={330} fill="url(#ceGlow)" opacity={ramp(f, A(L, 'b06', 10), A(L, 'b06', 40))} />
          <g transform={`translate(960,${250 - (1 - ramp(f, A(L, 'b06', 10), A(L, 'b06', 40), easeOut)) * 60}) scale(1.35)`} opacity={ramp(f, A(L, 'b06', 10), A(L, 'b06', 30))}><ColumnsGlyph /></g>
        </svg>
        <Appear at={A(L, 'b06', 10)}><div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 40, letterSpacing: 8, color: T.gold}}>THE REFEREE</div></Appear>
        <Appear at={A(L, 'b07', 10)}><div style={{position: 'absolute', left: 0, right: 0, top: 456, textAlign: 'center', fontFamily: F.body, fontWeight: 600, fontSize: 30, color: T.text}}>The central bank · in the US: the <span style={{color: T.gold}}>Federal Reserve</span></div></Appear>
        <Appear at={A(L, 'b08', 0)}><Badge x={300} y={760} color={T.teal} label="Your bank" r={80}><BankIcon color={T.teal} /></Badge></Appear>
        <Appear at={A(L, 'b08', 14)}><Badge x={1620} y={760} color={T.teal} label="Café's bank" r={80}><BankIcon color={T.teal} /></Badge></Appear>
        <Appear at={A(L, 'b08', 30)}>
          <Ledger x={560} y={560} w={800} title="At the Fed · accounts of banks" accent={T.gold} rows={[
            {k: 'YOUR BANK', v: usd2(a), hi: true, color: mv > 0 ? T.red : undefined},
            {k: "CAFÉ'S BANK", v: usd2(b), hi: true, color: mv > 0 ? T.green : undefined},
            {k: 'Other bank', v: '$873,220,411.06'}]} />
        </Appear>
        <Appear at={A(L, 'b08', 50)}><Chip x={960} y={900} center text="A bank for banks" color={T.gold} /></Appear>
        <Packet from={[640, 650]} to={[640, 720]} a={A(L, 'b09', 30)} b={A(L, 'b09', 60)} arc={-80} color={T.gold} line={false} />
        <Stamp x={1560} y={470} at={A(L, 'b10', 40)} text="Settlement" color={T.green} rot={-5} size={60} />
        <Appear at={A(L, 'b10b', 20)}><Chip x={960} y={980} center text="Final: one account down, another up" color={T.green} solid /></Appear>
        <Illustrative o={ramp(f, A(L, 'b08', 30), A(L, 'b08', 44))} x={1290} />
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 1918: Morse code payments
const FED: string[] = ['Boston', 'New York', 'Philadelphia', 'Cleveland', 'Richmond', 'Atlanta', 'Chicago', 'St. Louis', 'Minneapolis', 'Kansas City', 'Dallas', 'San Francisco'];
const MORSE = '·−·· −−− ·−· ·· · ·· −·−· ·−−· ·− −·−− ';
export const Fedwire: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const era = f < A(L, 'b14', 0) ? 0 : f < A(L, 'b14', 60) ? 1 : 2;
  const wires = ramp(f, A(L, 'b12', 30), A(L, 'b13', 60));
  const tap = Math.floor(f / 4) % 3 === 0;
  const modern = ramp(f, A(L, 'b15', -10), A(L, 'b15', 20));
  return (
    <AbsoluteFill>
      <SepiaBg seed="fw" dark />
      <Cam d={d} z={[1.0, 1.1]} origin="45% 45%">
        <div style={{position: 'absolute', inset: 0, opacity: 1 - modern * 0.85}}>
          <FlatMap scale={1150} focus={[-96, 39]} at={[900, 520]} lights={0} landColor={['#7a5c3a', '#5a4128']} ocean="#2a1c10" edge="rgba(240,210,160,0.45)"
            hubs={FED.map((n, i) => ({name: n, o: ramp(f, A(L, 'b13', i * 5), A(L, 'b13', i * 5 + 10)), color: '#f0c27a', size: 0.8, label: ''}))}>
            {(proj) => {
              const W = proj(CITIES['Washington']);
              return <g>
                {FED.map((n, i) => { const p = proj(CITIES[n]); const u = Math.min(1, wires * 1.3 - i * 0.03); if (u <= 0) return null;
                  const x = W[0] + (p[0] - W[0]) * u, y = W[1] + (p[1] - W[1]) * u;
                  return <g key={n}><line x1={W[0]} y1={W[1]} x2={x} y2={y} stroke="#f0c27a" strokeWidth={2} opacity={0.6} />
                    {u >= 1 && <text x={(W[0] + p[0]) / 2} y={(W[1] + p[1]) / 2 - 4} fill="#f6dcae" fontFamily={F.mono} fontSize={16} opacity={0.8}>{MORSE.slice((f / 2 + i * 3) % 20, (f / 2 + i * 3) % 20 + 8)}</text>}</g>; })}
                <circle cx={W[0]} cy={W[1]} r={12} fill="#fff2d6" /><text x={W[0] + 16} y={W[1] + 28} fill="#fff2d6" fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={2}>WASHINGTON · BOARD + TREASURY</text>
              </g>;
            }}
          </FlatMap>
          <Appear at={A(L, 'b12', 0)}><div style={{position: 'absolute', left: 90, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 8, color: '#f6dcae'}}>JUNE 1918 · FEDERAL RESERVE TELEGRAPH NETWORK</div></Appear>
          <Appear at={A(L, 'b13', 20)}><Chip x={90} y={205} text="12 Reserve Banks" color="#f0c27a" /></Appear>
          {/* telegraph key */}
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'b12', 40), A(L, 'b12', 60)) * (era === 0 ? 1 : 0.3)}}>
            <g transform="translate(1560,860) scale(1.7)">
              <rect x={-170} y={0} width={340} height={60} rx={8} fill="#4a3018" stroke="#1c120a" strokeWidth={5} />
              <rect x={-120} y={-14} width={40} height={20} fill="#b08850" /><rect x={90} y={-30} width={30} height={36} fill="#b08850" />
              <g transform={`rotate(${tap ? 4 : 0},-100,-10)`}><rect x={-110} y={-40} width={230} height={18} rx={6} fill="#c9a060" stroke="#1c120a" strokeWidth={4} /><circle cx={120} cy={-34} r={22} fill="#1c120a" /></g>
            </g>
          </svg>
          {/* era timeline */}
          <div style={{position: 'absolute', left: 90, bottom: 110, display: 'flex', gap: 18, opacity: ramp(f, A(L, 'b14', -10), A(L, 'b14', 10))}}>
            {['1918 · Morse code', '1930s · Teletype', 'Later · Computers'].map((t, i) => (
              <div key={i} style={{padding: '12px 22px', borderRadius: 10, fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 2,
                background: era >= i ? '#f0c27a' : 'rgba(30,20,10,0.7)', color: era >= i ? '#2a1a0c' : '#c9a878', border: '1.5px solid #f0c27a'}}>{t}</div>
            ))}
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: modern}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 10, color: T.cyan}}>TODAY</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, letterSpacing: 8, color: T.text, textShadow: `0 0 60px ${T.cyan}88`}}>FEDWIRE</div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Fedwire numbers
export const FedwireNum: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const pairs = FED.map((n, i) => [n, FED[(i * 5 + 3) % 12]] as [string, string]);
  return (
    <AbsoluteFill>
      <DarkBg tint="20,60,120" grid={false} seed="fn" />
      <Cam d={d} z={[1.05, 1]}>
        <FlatMap scale={1050} focus={[-96, 39]} at={[1280, 560]} lights={0.9} o={0.75}
          hubs={FED.map((n) => ({name: n, o: 1, color: T.cyan, size: 0.6, label: ''}))}
          arcs={pairs.flatMap(([a, b], i) => [0, 1, 2, 3, 4, 5, 6].map((k) => { const st = i * 13 + k * 90; const u = ((f - st) % 630) / 40; return {from: CITIES[a] as LonLat, to: CITIES[b] as LonLat, p0: Math.max(0, u - 0.4), p1: Math.min(1, u), color: T.cyan, width: 1.6, lift: 0.2}; }))} />
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,15,0.95) 0%, rgba(5,8,15,0.75) 40%, rgba(5,8,15,0) 62%)'}} />
        <Kicker text="Fedwire · 2024" x={110} y={170} />
        <BigStat x={110} y={220} at={A(L, 'b16', 10)} value={209.9} fmt={(v) => v.toFixed(1) + 'M'} sub="transfers in one year" color={T.cyan} size={120} out={A(L, 'b17', -6)} />
        <div style={{position: 'absolute', left: 110, top: 220, opacity: ramp(f, A(L, 'b17', 0), A(L, 'b17', 12)) * (1 - ramp(f, A(L, 'b18', -6), A(L, 'b18', 6)))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, lineHeight: 1}}>$1.13</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.gold}}>QUADRILLION</div>
          <div style={{fontFamily: F.mono, fontSize: 30, color: T.muted, marginTop: 14}}>
            <Counter f0={A(L, 'b17', 10)} f1={A(L, 'b17', 60)} to={1133419684} fmt={(v) => '$' + commas(v) + ',000,000'} />
          </div>
          <div style={{fontFamily: F.body, fontSize: 28, color: '#c6d0de', marginTop: 10}}>total value moved</div>
        </div>
        <BigStat x={110} y={220} at={A(L, 'b18', 4)} value={4.5} fmt={(v) => '$' + v.toFixed(1) + 'T'} sub="on an average business day" color={T.gold} size={120} out={A(L, 'b19', -6)} />
        <div style={{position: 'absolute', left: 110, top: 220, opacity: ramp(f, A(L, 'b19', 0), A(L, 'b19', 12))}}>
          <div style={{fontFamily: F.body, fontSize: 30, color: T.muted}}>average transfer</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text}}>$5.4M</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 30, opacity: ramp(f, A(L, 'b19', 60), A(L, 'b19', 74))}}>
            <svg width={90} height={120} viewBox="-60 -95 120 190"><CoffeeCup s={1} /></svg>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.red}}>not your coffee</div>
          </div>
        </div>
        <Source text="Federal Reserve Financial Services, Fedwire Funds Service annual statistics (2024)" />
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ ACH + netting
export const Netting: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const s1 = 1 - ramp(f, A(L, 'b23', -8), A(L, 'b23', 8));
  const net = ramp(f, A(L, 'b24', 20), A(L, 'b24', 60));
  const ocean = ramp(f, A(L, 'b27', 0), A(L, 'b27', 40));
  const P1: [number, number] = [430, 560], P2: [number, number] = [1490, 560];
  return (
    <AbsoluteFill>
      <DarkBg tint="20,80,90" seed="ne" />
      <Cam d={d} z={[1, 1.06]}>
        <div style={{position: 'absolute', inset: 0, opacity: s1}}>
          <Kicker text="The everyday roads" x={110} y={140} />
          {['Coffee', 'Paycheck', 'Rent'].map((t, i) => <Appear key={t} at={A(L, 'b20', i * 18)}><Chip x={110 + i * 220} y={200} text={t} color={T.teal} /></Appear>)}
          <Appear at={A(L, 'b20', 60)}><div style={{position: 'absolute', left: 790, top: 202, fontFamily: F.body, fontWeight: 600, fontSize: 30, color: T.muted}}>→ slower, cheaper roads</div></Appear>
          <BigStat x={110} y={330} at={A(L, 'b21', 40)} kicker="ACH network · 2025" value={35.2} fmt={(v) => v.toFixed(1) + ' billion'} sub="payments in one year" color={T.teal} size={104} />
          <BigStat x={1010} y={330} at={A(L, 'b21', 110)} kicker="Worth" value={93} fmt={(v) => '$' + Math.round(v) + ' trillion'} sub="paychecks, bills, transfers" color={T.gold} size={104} w={800} />
          {/* batching */}
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'b22', 0), A(L, 'b22', 12))}}>
            {Array.from({length: 60}).map((_, i) => {
              const box = i % 3; const u = ramp(f, A(L, 'b22', 6 + i * 1.2), A(L, 'b22', 40 + i * 1.2));
              const sx = 120 + random('bx' + i) * 1680, sy = 700 + random('by' + i) * 300; const tx = 560 + box * 400 + (i % 5) * 16 - 32, ty = 850 + Math.floor(i / 15) * 14;
              return <circle key={i} cx={sx + (tx - sx) * u} cy={sy + (ty - sy) * u} r={6} fill={T.cyan} opacity={0.8} />;
            })}
            {[0, 1, 2].map((k) => <rect key={k} x={510 + k * 400} y={800} width={160} height={110} rx={12} fill="none" stroke={T.gold} strokeWidth={3} opacity={ramp(f, A(L, 'b22', 50), A(L, 'b22', 64))} />)}
            {[0, 1, 2].map((k) => <text key={'t' + k} x={590 + k * 400} y={950} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={3} opacity={ramp(f, A(L, 'b22', 56), A(L, 'b22', 70))}>BATCH {k + 1}</text>)}
          </svg>
          <Source text="Nacha, ACH Network volume and value statistics (2025)" />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: (1 - s1) * (1 - ocean)}}>
          <Kicker text="Over one day" x={110} y={140} />
          <Badge x={P1[0]} y={P1[1]} color={T.teal} label="Your bank" r={90}><BankIcon color={T.teal} /></Badge>
          <Badge x={P2[0]} y={P2[1]} color={T.gold} label="Café's bank" r={90}><BankIcon color={T.gold} /></Badge>
          <div style={{opacity: 1 - net}}>
            <Stream from={[P1[0] + 120, P1[1] - 30]} to={[P2[0] - 120, P2[1] - 30]} a={A(L, 'b23', 10)} b={A(L, 'b24', 30)} n={90} color={T.teal} arc={70} seed="n1" />
            <Stream from={[P2[0] - 120, P2[1] + 30]} to={[P1[0] + 120, P1[1] + 30]} a={A(L, 'b23', 20)} b={A(L, 'b24', 30)} n={86} color={T.gold} arc={-70} seed="n2" />
          </div>
          <div style={{position: 'absolute', left: 760, top: 330, width: 400, textAlign: 'center', fontFamily: F.mono, fontSize: 34, color: T.teal, opacity: ramp(f, A(L, 'b23', 20), A(L, 'b23', 30)) * (1 - net)}}>
            → <Counter f0={A(L, 'b23', 20)} f1={A(L, 'b24', 10)} to={3184220} fmt={(v) => '$' + commas(v)} /></div>
          <div style={{position: 'absolute', left: 760, top: 760, width: 400, textAlign: 'center', fontFamily: F.mono, fontSize: 34, color: T.gold, opacity: ramp(f, A(L, 'b23', 30), A(L, 'b23', 40)) * (1 - net)}}>
            ← <Counter f0={A(L, 'b23', 30)} f1={A(L, 'b24', 10)} to={3171905} fmt={(v) => '$' + commas(v)} /></div>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: net}}>
            <defs><marker id="arN" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={T.green} /></marker></defs>
            <line x1={P1[0] + 130} y1={P1[1]} x2={P1[0] + 130 + (P2[0] - P1[0] - 280) * net} y2={P2[1]} stroke={T.green} strokeWidth={14} markerEnd="url(#arN)" strokeLinecap="round" />
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: net, fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.green}}>settle only $12,315</div>
          <Stamp x={960} y={790} at={A(L, 'b25', 6)} text="Netting" color={T.gold} rot={-4} size={66} />
          <Appear at={A(L, 'b26', 0)}><Chip x={560} y={920} text="✓ same currency" color={T.green} /></Appear>
          <Appear at={A(L, 'b26', 40)}><Chip x={1000} y={920} text="✓ same referee" color={T.green} /></Appear>
          <Illustrative x={1290} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: ocean}}>
          <AbsoluteFill style={{background: `linear-gradient(180deg, #05080f 0%, #071a33 ${70 - ocean * 20}%, #0c3a5e 100%)`}} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {Array.from({length: 7}).map((_, i) => <path key={i} d={`M 0 ${760 + i * 50} ${Array.from({length: 13}).map((__, k) => `Q ${k * 160 + 80} ${760 + i * 50 + Math.sin(f / 18 + k + i) * 14} ${(k + 1) * 160} ${760 + i * 50}`).join(' ')}`} fill="none" stroke={`rgba(111,214,255,${0.1 + i * 0.04})`} strokeWidth={2} />)}
          </svg>
          <Statement text="Let's cross an ocean." at={A(L, 'b27', 30)} y={380} size={90} hi={['ocean.']} hiColor={T.cyan} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};
