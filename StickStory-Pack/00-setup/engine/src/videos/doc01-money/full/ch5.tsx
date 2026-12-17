// Chapter 5 – The Exchange: FX market, Herstatt 1974, CLS (payment versus payment).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, Kicker, Source, Illustrative} from '../../../doc/lib';
import {Cam, Appear, DarkBg, SepiaBg, Badge, Packet, BigStat, Stamp, Chip, Statement, Glass} from '../../../doc/kit';
import {FlatMap} from '../../../doc/Globe';
import {Person, PersonLook} from '../../../doc/Person';
import {BankIcon} from '../../../doc/icons';
import {SP, A, B, CoinGlyph} from './common';

const PAIRS = ['EUR/USD 1.1642', 'USD/JPY 155.21', 'GBP/USD 1.3318', 'USD/PHP 58.74', 'USD/INR 90.12', 'AUD/USD 0.6611', 'USD/CNY 7.0435', 'USD/MXN 18.06', 'EUR/GBP 0.8741', 'USD/BRL 5.41'];

export const Fx: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const map = ramp(f, A(L, 'e05', -6), A(L, 'e05', 12));
  const drop = ramp(f, A(L, 'e07', 0), A(L, 'e07', 14));
  const hubs = ['London', 'New York', 'Singapore', 'Hong Kong', 'Tokyo'];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,120" seed="fx" />
      <Cam d={d} z={[1, 1.05]}>
        {/* intro: currency pairs swapping */}
        <div style={{position: 'absolute', inset: 0, opacity: 1 - map}}>
          <Kicker text="Foreign exchange" x={110} y={150} />
          <Appear at={A(L, 'e01', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>Every payment needs a <span style={{color: T.gold}}>swap</span></div></Appear>
          {[['$', '₱'], ['€', '¥'], ['£', '₹']].map(([a, b], i) => { const t = ramp(f, A(L, 'e01', 60 + i * 30), A(L, 'e01', 100 + i * 30), easeOut); const y = 420 + i * 150;
            return <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: ramp(f, A(L, 'e01', 50 + i * 30), A(L, 'e01', 62 + i * 30))}}>
              <div style={{position: 'absolute', left: 200 + 360 * t, top: y, fontFamily: F.mono, fontWeight: 700, fontSize: 80, color: T.gold}}>{a}</div>
              <div style={{position: 'absolute', left: 560 - 360 * t, top: y, fontFamily: F.mono, fontWeight: 700, fontSize: 80, color: T.green}}>{b}</div>
            </div>; })}
          <BigStat x={1000} y={330} at={A(L, 'e03', 0)} kicker="April 2025 · per day" value={9.6} fmt={(v) => '$' + v.toFixed(1) + ' trillion'} sub="the biggest market on Earth" color={T.gold} size={110} w={860} />
          <Appear at={A(L, 'e02', 0)} out={A(L, 'e03', 0)}><Chip x={1000} y={420} text="the biggest market on Earth" color={T.gold} size={30} /></Appear>
          {/* ticker */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 900, height: 60, overflow: 'hidden', opacity: ramp(f, A(L, 'e02', 0), A(L, 'e02', 14)), borderTop: '1px solid rgba(255,255,255,0.12)', borderBottom: '1px solid rgba(255,255,255,0.12)', background: 'rgba(5,8,15,0.6)'}}>
            <div style={{position: 'absolute', left: -((f * 3) % 2400), top: 12, whiteSpace: 'nowrap', fontFamily: F.mono, fontSize: 26, color: T.cyan}}>
              {[...PAIRS, ...PAIRS, ...PAIRS].map((p, i) => <span key={i} style={{marginRight: 60}}>{p} <span style={{color: random('t' + i + Math.floor(f / 30)) > 0.5 ? T.green : T.red}}>{random('t' + i + Math.floor(f / 30)) > 0.5 ? '▲' : '▼'}</span></span>)}
            </div>
          </div>
          <Source text="BIS Triennial Central Bank Survey, April 2025 · rates on ticker illustrative" o={ramp(f, A(L, 'e03', 10), A(L, 'e03', 30))} />
        </div>
        {/* map of centres */}
        <div style={{position: 'absolute', inset: 0, opacity: map * (1 - drop)}}>
          <FlatMap scale={330} focus={[40, 25]} at={[960, 580]} o={0.95}
            hubs={hubs.map((h, i) => ({name: h, o: ramp(f, A(L, 'e06', i * 22), A(L, 'e06', i * 22 + 14)), color: T.gold, size: 1.4}))}>
            {(proj) => <g>{hubs.slice(1).map((h, i) => { const pts: Record<string, [number, number]> = {London: [-0.13, 51.5], 'New York': [-74, 40.7], Singapore: [103.8, 1.35], 'Hong Kong': [114.2, 22.3], Tokyo: [139.7, 35.7]};
              const [x1, y1] = proj(pts[hubs[i]]), [x2, y2] = proj(pts[h]); const t = ramp(f, A(L, 'e06', 30 + i * 22), A(L, 'e06', 60 + i * 22));
              return <path key={h} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 80} ${x2} ${y2}`} fill="none" stroke={T.cyan} strokeWidth={3} strokeDasharray="1400" strokeDashoffset={1400 * (1 - t)} opacity={0.7} />; })}</g>}
          </FlatMap>
          <Appear at={A(L, 'e05', 0)}><div style={{position: 'absolute', left: 110, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>No building. <span style={{color: T.cyan}}>A network.</span></div></Appear>
        </div>
        {/* raindrop */}
        <div style={{position: 'absolute', inset: 0, opacity: drop}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {Array.from({length: 9}).map((_, i) => <path key={i} d={`M 0 ${620 + i * 46} ${Array.from({length: 25}).map((_, k) => `Q ${k * 80 + 40} ${620 + i * 46 + Math.sin(f / 14 + k + i) * 10} ${(k + 1) * 80} ${620 + i * 46}`).join(' ')}`} fill="none" stroke="rgba(111,214,255,0.35)" strokeWidth={3} />)}
            {(() => { const t = ramp(f, A(L, 'e07', 20), A(L, 'e07', 70)); const y = 260 + t * 340; const rip = ramp(f, A(L, 'e07', 70), A(L, 'e07', 120));
              return <g>{t < 1 && <path d={`M 960 ${y - 40} Q 990 ${y} 960 ${y + 20} Q 930 ${y} 960 ${y - 40} Z`} fill={T.gold} />}
                {t < 1 && <text x={960} y={y - 56} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={900} fontSize={34}>$200</text>}
                {rip > 0 && [0, 1, 2].map((k) => <ellipse key={k} cx={960} cy={620} rx={40 + (rip * 300 + k * 60) % 300} ry={(10 + (rip * 300 + k * 60) % 300) * 0.22} fill="none" stroke={T.gold} strokeWidth={3} opacity={1 - ((rip * 300 + k * 60) % 300) / 300} />)}</g>; })()}
            {/* storm cloud */}
            <g opacity={ramp(f, A(L, 'e07', 130), A(L, 'e07', 150))} transform={`translate(1450,250)`}>
              <ellipse cx={0} cy={0} rx={150} ry={70} fill="#3a4152" /><ellipse cx={-90} cy={20} rx={90} ry={55} fill="#3a4152" /><ellipse cx={100} cy={25} rx={100} ry={55} fill="#3a4152" />
              <path d="M -10 60 L -40 150 L 0 140 L -20 220" fill="none" stroke={T.gold} strokeWidth={8} strokeLinejoin="round" opacity={f % 24 < 4 ? 1 : 0.3} />
            </g>
          </svg>
          <Statement text="A raindrop in an ocean." at={A(L, 'e07', 0)} y={170} size={66} hi={['raindrop']} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Herstatt 1974
const Clock: React.FC<{x: number; y: number; h: number; m: number; label: string; color?: string}> = ({x, y, h, m, label, color = '#2b2333'}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={78} fill="#f3ead2" stroke={color} strokeWidth={6} />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-66} x2={0} y2={-56} stroke={color} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-40} stroke={color} strokeWidth={7} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <line x1={0} y1={0} x2={0} y2={-60} stroke={color} strokeWidth={4} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={6} fill={color} />
    <text y={112} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} letterSpacing={3} fill="#f3d9a6">{label}</text>
  </g>
);
const BANKER: PersonLook = {skin: '#efc6a6', hair: 'short', hairColor: '#7a6a58', outfit: 'suit', top: '#3b3a45', accent: '#7a2a2a', glasses: true};
export const Herstatt: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const shut = f > A(L, 'e10', 20);
  const legs = ramp(f, A(L, 'e11', -6), A(L, 'e11', 12));
  const name = ramp(f, A(L, 'e14', 0), A(L, 'e14', 16));
  const hh = keys(f, [[A(L, 'e10', 0), 13], [A(L, 'e10', 40), 15.5]]);
  return (
    <AbsoluteFill>
      <SepiaBg seed="hs" dark />
      <Cam d={d} z={[1.05, 1]}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - legs}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <rect x={0} y={880} width={1920} height={200} fill="#3a2a1a" />
            <g transform="translate(1200,0)">
              <rect x={-360} y={300} width={720} height={580} fill="#c8b48c" stroke="#2b2333" strokeWidth={6} />
              <rect x={-380} y={270} width={760} height={40} fill="#a8936a" stroke="#2b2333" strokeWidth={6} />
              {[-260, -130, 0, 130, 260].map((x) => <rect key={x} x={x - 22} y={330} width={44} height={540} fill="#e0d0aa" stroke="#2b2333" strokeWidth={4} />)}
              <rect x={-90} y={700} width={180} height={180} fill={shut ? '#2b2333' : '#5a4128'} stroke="#2b2333" strokeWidth={6} />
              <rect x={-300} y={200} width={600} height={64} rx={6} fill="#2b2333" />
              <text x={0} y={245} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} letterSpacing={6} fill="#f3d9a6">BANKHAUS HERSTATT</text>
              {shut && <g transform="translate(0,790) rotate(-6)"><rect x={-150} y={-36} width={300} height={72} fill="#f3ead2" stroke={T.red} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.red}>GESCHLOSSEN</text></g>}
            </g>
            <Clock x={330} y={460} h={hh} m={(hh % 1) * 60} label="COLOGNE" />
          </svg>
          <Appear at={A(L, 'e08', 0)}><div style={{position: 'absolute', left: 110, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: '#fbecd0'}}>26 June 1974</div></Appear>
          <Appear at={A(L, 'e08', 20)}><Chip x={110} y={250} text="Cologne · West Germany" color="#f3d9a6" /></Appear>
          <Person x={640} y={930} s={0.48} look={BANKER} pose={f > A(L, 'e09', 60) ? 'hips' : 'point'} mouth={f > A(L, 'e09', 60) ? 'frown' : 'grin'} brow={f > A(L, 'e09', 60) ? 'worry' : 'raise'} seed={7} />
          <Appear at={A(L, 'e09', 40)} out={A(L, 'e10', 0)}><Chip x={110} y={320} text="Big currency bets · losing" color={T.red} /></Appear>
          <Stamp x={1200} y={560} at={A(L, 'e10', 30)} text="Shut down by regulators" color={T.red} size={50} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: legs}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <Clock x={420} y={330} h={15.5} m={30} label="COLOGNE · 3:30 PM" />
            <Clock x={1500} y={330} h={10.5} m={30} label="NEW YORK · 10:30 AM" />
            <line x1={960} y1={200} x2={960} y2={900} stroke="rgba(243,217,166,0.3)" strokeWidth={3} strokeDasharray="10 12" />
          </svg>
          <Badge x={420} y={700} r={74} color={T.gold} label="Other banks"><BankIcon color={T.gold} /></Badge>
          <Badge x={1500} y={700} r={74} color={T.red} label="Herstatt"><BankIcon color={T.red} /></Badge>
          <Packet from={[520, 650]} to={[1400, 650]} a={A(L, 'e11', 30)} b={A(L, 'e11', 80)} label="DM ✓" color={T.green} keep />
          <Appear at={A(L, 'e12', 0)}><div style={{position: 'absolute', left: 760, top: 700, width: 400, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#f3d9a6'}}>waiting for $ …</div></Appear>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <path d="M 1400 780 L 520 780" stroke={T.red} strokeWidth={5} strokeDasharray="12 14" opacity={ramp(f, A(L, 'e12', 20), A(L, 'e12', 40)) * (f > A(L, 'e13', 20) ? 0.3 : 1)} />
            {f > A(L, 'e13', 20) && <g transform="translate(960,780)"><circle r={40} fill="rgba(255,93,93,0.2)" stroke={T.red} strokeWidth={5} /><path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke={T.red} strokeWidth={7} strokeLinecap="round" /></g>}
          </svg>
          <Appear at={A(L, 'e13', 40)}><Chip x={960} y={880} center text="Half paid · half vanished" color={T.red} size={26} /></Appear>
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', opacity: name}}>
            <div style={{display: 'inline-block', padding: '20px 50px', background: 'rgba(28,18,10,0.92)', border: `3px solid ${T.red}`, borderRadius: 16}}>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 82, color: T.red, letterSpacing: 4}}>HERSTATT RISK</div>
              <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 30, color: '#fbecd0'}}>you pay · the other side doesn't</div>
            </div>
          </div>
          <Source text="BIS / Bank of England; Bankhaus Herstatt closure, 26 June 1974" o={ramp(f, A(L, 'e11', 10), A(L, 'e11', 30))} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ CLS: payment versus payment
const CUR = ['USD', 'EUR', 'JPY', 'GBP', 'CHF', 'CAD', 'AUD', 'SGD', 'HKD', 'SEK', 'NOK', 'DKK', 'NZD', 'MXN', 'ZAR', 'KRW', 'ILS', 'HUF'];
const NOT = ['PHP', 'INR', 'NGN', 'KES', 'BRL', 'VND'];
export const Cls: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const cur = ramp(f, A(L, 'e18', -6), A(L, 'e18', 12));
  const road = ramp(f, A(L, 'e19', -4), A(L, 'e19', 14));
  const meet = ramp(f, A(L, 'e16', 30), A(L, 'e16', 80), easeOut);
  const lock = f > A(L, 'e16', 80);
  return (
    <AbsoluteFill>
      <DarkBg tint="20,90,90" seed="cl" />
      <Cam d={d} z={[1.02, 1]}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - cur}}>
          <Kicker text="2002 · the fix" x={110} y={150} />
          <Appear at={A(L, 'e15', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>CLS: <span style={{color: T.teal}}>both sides, or neither</span></div></Appear>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <rect x={860} y={420} width={200} height={260} rx={20} fill="rgba(56,209,194,0.08)" stroke={T.teal} strokeWidth={4} />
            <path d={lock ? 'M 925 470 L 925 440 Q 960 400 995 440 L 995 470' : 'M 925 470 L 925 440 Q 960 400 995 440 L 995 452'} fill="none" stroke={T.teal} strokeWidth={8} />
            <rect x={910} y={468} width={100} height={70} rx={10} fill={T.teal} />
            <g transform={`translate(${300 + 560 * meet + (lock ? 120 * ramp(f, A(L, 'e16', 90), A(L, 'e16', 130)) : 0)},590) scale(1.5)`}><CoinGlyph t="$" /></g>
            <g transform={`translate(${1620 - 560 * meet - (lock ? 120 * ramp(f, A(L, 'e16', 90), A(L, 'e16', 130)) : 0)},590) scale(1.5)`}><CoinGlyph t="€" color={T.cyan} /></g>
          </svg>
          <Appear at={A(L, 'e16', 90)} pop><Chip x={960} y={760} center text="settled at the same moment" color={T.teal} size={26} /></Appear>
          <Appear at={A(L, 'e17', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.gold}}>Payment versus payment</div></Appear>
          <Person x={260} y={1000} s={0.36} look={{skin: '#c58c64', hair: 'curly', hairColor: '#2a1d16', outfit: 'shirt', top: '#4a78c2'}} pose="give" seed={3} o={ramp(f, A(L, 'e17', 20), A(L, 'e17', 40))} />
          <Person x={1660} y={1000} s={0.36} look={{skin: '#efc6a6', hair: 'long', hairColor: '#c7893d', outfit: 'shirt', top: '#c25a6a'}} pose="give" seed={5} flip o={ramp(f, A(L, 'e17', 20), A(L, 'e17', 40))} />
          <Source text="CLS Group · launched September 2002" o={ramp(f, A(L, 'e15', 20), A(L, 'e15', 40))} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: cur * (1 - road)}}>
          <Kicker text="Covered by CLS · examples" x={110} y={150} color={T.teal} />
          {CUR.map((c, i) => <Chip key={c} x={160 + (i % 6) * 270} y={260 + Math.floor(i / 6) * 110} text={c} color={T.teal} size={30} o={ramp(f, A(L, 'e18', i * 3), A(L, 'e18', i * 3 + 10))} />)}
          <Kicker text="Not covered · many others" x={110} y={640} color={T.red} />
          {NOT.map((c, i) => <Chip key={c} x={160 + i * 270} y={720} text={c} color={T.dim} size={30} o={ramp(f, A(L, 'e18', 60 + i * 4), A(L, 'e18', 70 + i * 4))} />)}
          <Source text="CLS Group currency list (selection) · coverage changes over time" o={ramp(f, A(L, 'e18', 20), A(L, 'e18', 40))} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: road}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <path d={`M 200 700 Q 700 ${700 - 60} 960 600 T 1760 ${520}`} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={40} strokeLinecap="round" />
            <path d={`M 200 700 Q 700 ${700 - 60} 960 600 T 1760 ${520}`} fill="none" stroke={T.gold} strokeWidth={4} strokeDasharray="20 20" strokeDashoffset={-f * 2} />
          </svg>
          <Statement text="The further from the big currencies…" at={A(L, 'e19', 0)} y={220} size={60} />
          <Appear at={A(L, 'e19', 50)} pop><div style={{position: 'absolute', left: 1500, top: 340, fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.red}}>$$$</div></Appear>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const SCENES5: Record<string, React.FC<SP>> = {fx: Fx, herstatt: Herstatt, cls: Cls};
