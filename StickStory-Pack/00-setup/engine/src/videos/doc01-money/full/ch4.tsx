// Chapter 4 – The Messenger: telex, Swift 1973/1977, the standard message, Swift today, speed.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, Kicker, Source, Illustrative, commas} from '../../../doc/lib';
import {Cam, Appear, DarkBg, SepiaBg, Badge, Packet, BigStat, Stamp, Chip, Statement, Glass, HBar} from '../../../doc/kit';
import {Globe, FlatMap, CITIES, LonLat} from '../../../doc/Globe';
import {Person, PersonLook} from '../../../doc/Person';
import {BankIcon} from '../../../doc/icons';
import {SP, A, B, ColumnsGlyph, EnvelopeGlyph, CoinGlyph} from './common';

const CLERK: PersonLook = {skin: '#e2b593', hair: 'side', hairColor: '#5b3a22', outfit: 'vest', top: '#e9e1cf', bottom: '#5c4a38', accent: '#8a3b2a', glasses: true, mustache: true};

const type = (s: string, f: number, a: number, cps = 1.4) => s.slice(0, Math.max(0, Math.floor((f - a) * cps)));

/** a 1970s telex machine */
const Telex: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const jig = Math.sin(f * 1.7) * 1.2;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <ellipse cx={0} cy={160} rx={300} ry={26} fill="rgba(0,0,0,0.35)" />
        <rect x={-270} y={-10} width={540} height={170} rx={18} fill="#8b7a5c" stroke="#2b2333" strokeWidth={5} />
        <rect x={-250} y={10} width={500} height={60} rx={8} fill="#6d5e45" />
        {Array.from({length: 33}).map((_, i) => <rect key={i} x={-236 + (i % 11) * 43} y={84 + Math.floor(i / 11) * 24} width={34} height={18} rx={4} fill="#e9e1cf" stroke="#2b2333" strokeWidth={2}
          transform={`translate(0,${(Math.floor(f / 3) + i * 7) % 11 === 0 ? 3 : 0})`} />)}
        <rect x={-200} y={-120 + jig} width={400} height={120} rx={14} fill="#a08d6a" stroke="#2b2333" strokeWidth={5} />
        <rect x={-160} y={-112 + jig} width={320} height={16} rx={8} fill="#3b3226" />
        <circle cx={-220} cy={-60} r={22} fill="#6d5e45" stroke="#2b2333" strokeWidth={4} />
        <circle cx={220} cy={-60} r={22} fill="#6d5e45" stroke="#2b2333" strokeWidth={4} />
        <text x={0} y={-30 + jig} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#2b2333" letterSpacing={6}>TELEX</text>
      </g>
    </svg>
  );
};

export const TelexScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const MSG = 'ATTN FOREIGN DEPT\nPLS PAY USD 200.00\nTO A/C 4417 MANILA\nVALUE 17 DEC\nTEST 77351\nREGDS NYBANK';
  const typed = type(MSG, f, A(L, 'd01', 30), 1.1);
  const styles = ['KINDLY REMIT TWO HUNDRED\nDOLLARS TO OUR FRIENDS...', 'PAYMT ORDER/// USD200\nBENEF: MRS SANTOS ??', 'WE INSTRUCT YOU TO PAY\nUSD 200 (TWO HUNDRED)'];
  const three = ramp(f, A(L, 'd02', 0), A(L, 'd02', 16));
  const clerk = ramp(f, A(L, 'd03', 0), A(L, 'd03', 16));
  return (
    <AbsoluteFill>
      <SepiaBg seed="tx" dark />
      <Cam d={d} z={[1.04, 1]}>
        <Kicker text="Early 1970s" x={110} y={150} color="#f3d9a6" />
        <Appear at={A(L, 'd01', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: '#fbecd0'}}>Payments by <span style={{color: T.gold}}>telex</span></div></Appear>
        <div style={{opacity: 1 - clerk}}>
          <Telex x={560} y={810} s={1} f={f} />
          {/* paper coming out */}
          <div style={{position: 'absolute', left: 400, top: 690 - (40 + typed.split('\n').length * 27), width: 320, minHeight: 60, padding: '16px 18px', background: '#f3ead2', boxShadow: '0 10px 24px rgba(0,0,0,0.4)',
            fontFamily: F.mono, fontSize: 21, lineHeight: 1.3, color: '#2b2333', whiteSpace: 'pre', opacity: 1 - three * 0.25}}>{typed}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>▌</span></div>
          {styles.map((s, i) => (
            <div key={i} style={{position: 'absolute', left: 1030 + (i % 2) * 70, top: 300 + i * 190, width: 620, padding: '18px 22px', background: '#f3ead2', transform: `rotate(${[-3, 2, -1.5][i]}deg) translateY(${(1 - ramp(f, A(L, 'd02', i * 14), A(L, 'd02', i * 14 + 14), easeOut)) * 60}px)`,
              opacity: ramp(f, A(L, 'd02', i * 14), A(L, 'd02', i * 14 + 12)), boxShadow: '0 12px 26px rgba(0,0,0,0.45)', fontFamily: F.mono, fontSize: 24, color: '#2b2333', whiteSpace: 'pre'}}>{s}</div>
          ))}
          <Appear at={A(L, 'd02', 50)}><Chip x={1030} y={880} text="Free text · every bank its own style" color="#f3d9a6" /></Appear>
        </div>
        <div style={{opacity: clerk}}>
          <Person x={520} y={950} s={0.5} look={CLERK} pose="type" mouth="frown" brow="worry" seed={4} />
          <Glass x={880} y={300} w={860} accent={T.gold} title="Incoming telex · checked by hand">
            <div style={{fontFamily: F.mono, fontSize: 26, lineHeight: 1.5, color: T.text, whiteSpace: 'pre'}}>
              {'PLS PAY USD '}<span style={{background: f > A(L, 'd03', 90) ? 'rgba(255,93,93,0.35)' : 'transparent', color: f > A(L, 'd03', 90) ? T.red : T.text}}>2000.00</span>{'\nTO A/C 4417 MANILA\n'}
              {'TEST KEY  '}<span style={{color: T.green}}>{f > A(L, 'd03', 50) ? '77351  ✓' : '?????'}</span>
            </div>
            <div style={{marginTop: 14, fontFamily: F.body, fontSize: 22, color: T.muted}}>read → retype → check the secret test key</div>
          </Glass>
          <Stamp x={1310} y={720} at={A(L, 'd03', 100)} text="Mistakes were common" color={T.red} size={46} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Swift is born
const FIELDS: [string, string, string][] = [
  [':20:', 'ANA-PAY-0042', 'Reference'],
  [':32A:', '261217USD200,00', 'Date · currency · amount'],
  [':50K:', '/US44170021 ANA SANTOS', 'Who is paying'],
  [':57A:', 'MNLBPHMM', "The receiving bank"],
  [':59:', '/PH00995871 MARIA SANTOS', 'Who is being paid'],
];
export const SwiftScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const m = ramp(f, A(L, 'd07', -8), A(L, 'd07', 10));
  const acro = ramp(f, A(L, 'd05', 0), A(L, 'd05', 20));
  const yr77 = ramp(f, A(L, 'd06', 0), A(L, 'd06', 14));
  const lit = Math.floor(ramp(f, A(L, 'd04', 30), A(L, 'd04', 140)) * 15);
  const EU: LonLat[] = [[4.35, 50.85], [2.35, 48.86], [-0.13, 51.5], [8.68, 50.11], [12.5, 41.9], [-3.7, 40.4], [4.9, 52.37], [18.07, 59.33], [10.75, 59.91], [12.57, 55.68], [8.54, 47.37], [16.37, 48.21], [24.94, 60.17], [-74, 40.7], [-79.4, 43.7]];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,140" seed="sw" />
      <Cam d={d} z={[1, 1.05]}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - m}}>
          <FlatMap scale={1250} focus={[4.35, 50.85]} at={[1260, 540]} o={0.95}
            hubs={[{name: 'Brussels', o: ramp(f, A(L, 'd04', 0), A(L, 'd04', 14)), color: T.gold, size: 1.5}]}>
            {(proj) => (
              <g>
                {EU.slice(1).map((p, i) => { const [x, y] = proj(p); const [bx, by] = proj(EU[0]); const on = i < lit;
                  return <g key={i} opacity={on ? 1 : 0}><line x1={x} y1={y} x2={bx} y2={by} stroke={T.cyan} strokeWidth={2} opacity={0.5} /><circle cx={x} cy={y} r={7} fill={T.cyan} /></g>; })}
              </g>
            )}
          </FlatMap>
          <BigStat x={110} y={250} at={A(L, 'd04', 10)} kicker="May 1973 · Brussels" value={239} fmt={(v) => Math.round(v) + ' banks'} sub="from 15 countries" color={T.gold} size={104} out={A(L, 'd05', -4)} w={640} />
          <div style={{position: 'absolute', left: 110, top: 260, width: 700, opacity: acro * (1 - yr77)}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.gold, letterSpacing: 8, lineHeight: 1}}>SWIFT</div>
            {['Society for', 'Worldwide', 'Interbank', 'Financial', 'Telecommunication'].map((w, i) => (
              <div key={i} style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.text, opacity: ramp(f, A(L, 'd05', 10 + i * 8), A(L, 'd05', 20 + i * 8))}}>
                <span style={{color: T.gold}}>{w[0]}</span>{w.slice(1)}</div>))}
          </div>
          <BigStat x={110} y={250} at={A(L, 'd06', 0)} kicker="1977 · Swift goes live" value={518} fmt={(v) => Math.round(v) + ' institutions'} sub="in 22 countries" color={T.cyan} size={88} w={760} />
          <Source text="Swift history (swift.com)" o={ramp(f, A(L, 'd04', 30), A(L, 'd04', 50))} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: m}}>
          <Kicker text="The big idea" x={110} y={150} />
          <div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>One <span style={{color: T.gold}}>standard message</span></div>
          <Glass x={220} y={330} w={900} accent={T.gold} title="Payment order · MT103-style (simplified)">
            {FIELDS.map(([k, v], i) => { const o = ramp(f, A(L, 'd07', 20 + i * 12), A(L, 'd07', 30 + i * 12));
              return <div key={k} style={{display: 'flex', gap: 24, fontFamily: F.mono, fontSize: 30, lineHeight: 1.7, opacity: o}}><span style={{color: T.gold, width: 100}}>{k}</span><span style={{color: T.text}}>{v}</span></div>; })}
          </Glass>
          {FIELDS.map(([k, , lab], i) => { const o = ramp(f, A(L, 'd07b', 10 + i * 22), A(L, 'd07b', 22 + i * 22));
            return <div key={k} style={{position: 'absolute', left: 1160, top: 420 + i * 51, opacity: o, transform: `translateX(${(1 - o) * 30}px)`, fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.cyan}}>← {lab}</div>; })}
          <Appear at={A(L, 'd07', 80)}><Chip x={220} y={760} text="Every field in a fixed place" color={T.gold} /></Appear>
          <Illustrative x={72} text="Example message · names and accounts invented" />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Swift today: messenger, not money
export const SwiftToday: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const msg = ramp(f, A(L, 'd10', -6), A(L, 'd10', 12));
  const ref = ramp(f, A(L, 'd13', 0), A(L, 'd13', 16));
  const nodes: {p: LonLat; o: number; color?: string; size?: number}[] = Array.from({length: 90}).map((_, i) => ({
    p: [random('sl' + i) * 360 - 180, random('sa' + i) * 120 - 50] as LonLat, o: ramp(f, A(L, 'd08', i * 1.2), A(L, 'd08', i * 1.2 + 10)) * 0.9, color: T.cyan, size: 0.55}));
  const arcs = Array.from({length: 14}).map((_, i) => { const a = A(L, 'd09', i * 9) + (Math.floor(f / 90) % 3) * 0;
    const fr = nodes[(i * 7) % 90].p, to = nodes[(i * 13 + 5) % 90].p; const t = ((f - a) % 70) / 70;
    return {from: fr, to, p0: Math.max(0, t - 0.35), p1: f > a ? Math.min(1, t) : 0, color: T.gold, width: 2, lift: 0.18}; });
  return (
    <AbsoluteFill>
      <DarkBg tint="20,50,120" grid={false} seed="st" />
      <Cam d={d} z={[1, 1.04]}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - msg}}>
          <Globe lon={f * 0.12} lat={15} r={400} cx={1260} cy={560} nodes={nodes} arcs={arcs} />
          <BigStat x={110} y={250} at={A(L, 'd08', 10)} kicker="Swift today" value={11500} fmt={(v) => commas(Math.round(v / 100) * 100) + '+'} sub="institutions · 200+ countries & territories" color={T.cyan} size={104} w={720} />
          <BigStat x={110} y={560} at={A(L, 'd09', 10)} kicker="2025 · FIN messages" value={59.8} fmt={(v) => '≈ ' + v.toFixed(1) + 'M / day'} sub="average per day" color={T.gold} size={88} w={720} />
          <Source text="Swift, FIN traffic & figures 2025" o={ramp(f, A(L, 'd08', 20), A(L, 'd08', 40))} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: msg * (1 - ref)}}>
          <Badge x={360} y={560} r={90} color={T.teal} label="Ana's bank"><BankIcon color={T.teal} /></Badge>
          <Badge x={1560} y={560} r={90} color={T.teal} label="Bank in Manila"><BankIcon color={T.teal} /></Badge>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform={`translate(${keys(f, [[A(L, 'd11', 0), 470], [A(L, 'd12', 0), 470], [A(L, 'd12', 80), 1450]])},${400 - Math.sin(ramp(f, A(L, 'd12', 0), A(L, 'd12', 80)) * Math.PI) * 120}) scale(1.2)`}
              opacity={ramp(f, A(L, 'd11', 0), A(L, 'd11', 12))}><EnvelopeGlyph /></g>
            <g transform="translate(360,745)" opacity={ramp(f, A(L, 'd11', 20), A(L, 'd11', 34))}><CoinGlyph /></g>
          </svg>
          <Appear at={A(L, 'd11', 30)}><Chip x={360} y={870} center text="money stays home" color={T.gold} /></Appear>
          <Appear at={A(L, 'd12', 10)}><Chip x={960} y={300} center text="Pay $200 · to this account · at this bank" color={T.cyan} size={24} /></Appear>
          <Statement text="MESSAGE ≠ MONEY" at={A(L, 'd11', 0)} y={160} size={72} hi={['≠']} hiColor={T.red} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: ref}}>
          <Kicker text="Who really moves it" x={110} y={150} />
          <Badge x={960} y={330} r={100} color={T.gold} label="Central bank" sub="the final referee, at home"><ColumnsGlyph /></Badge>
          <Glass x={300} y={600} w={560} accent={T.cyan} title="Bank A's books">
            <div style={{fontFamily: F.mono, fontSize: 28}}>Account of Bank B · <span style={{color: T.green}}>+ $200</span></div></Glass>
          <Glass x={1060} y={600} w={560} accent={T.cyan} title="Bank B's books">
            <div style={{fontFamily: F.mono, fontSize: 28}}>Customer · <span style={{color: T.green}}>+ PHP</span></div></Glass>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ speed
export const Speed: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const last = ramp(f, A(L, 'd17', 0), A(L, 'd17', 14));
  const sw = ramp(f, A(L, 'd18', 30), A(L, 'd18', 50));
  const hand = (f - A(L, 'd14', 0)) * 6;
  return (
    <AbsoluteFill>
      <DarkBg tint="20,80,90" seed="sp" />
      <Cam d={d} z={[1.03, 1]}>
        <Kicker text="How fast?" x={110} y={150} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: 1 - sw}}>
          <g transform="translate(1600,330)">
            <circle r={110} fill="rgba(111,214,255,0.06)" stroke={T.cyan} strokeWidth={6} />
            <rect x={-18} y={-148} width={36} height={26} rx={6} fill={T.cyan} />
            {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-92} x2={0} y2={-80} stroke={T.cyan} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
            <line x1={0} y1={0} x2={0} y2={-84} stroke={T.gold} strokeWidth={6} strokeLinecap="round" transform={`rotate(${hand})`} />
            <circle r={9} fill={T.gold} />
          </g>
        </svg>
        <div style={{opacity: 1 - sw}}>
          <Appear at={A(L, 'd14', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>Within <span style={{color: T.gold}}>one hour</span>…</div></Appear>
          <HBar x={110} y={420} w={900} frac={0.9} at={A(L, 'd15', 30)} label="reach the destination bank" value="≈ 90%" color={T.cyan} h={64} />
          <HBar x={110} y={580} w={900} frac={0.43} at={A(L, 'd16', 20)} label="credited to the customer's account" value="≈ 43%" color={T.gold} h={64} />
          <Source text="Swift, cross-border payment speed data (Sept 2025)" o={ramp(f, A(L, 'd15', 30), A(L, 'd15', 50))} />
          {/* last mile */}
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: last}}>
            {[0, 1, 2, 3, 4, 5].map((i) => { const x = 200 + i * 300, red = i >= 4;
              return <g key={i}><circle cx={x} cy={820} r={26} fill={red ? 'rgba(255,93,93,0.2)' : 'rgba(111,214,255,0.15)'} stroke={red ? T.red : T.cyan} strokeWidth={4} />
                {i < 5 && <line x1={x + 30} y1={820} x2={x + 270} y2={820} stroke={red || i === 3 ? T.red : T.cyan} strokeWidth={4} strokeDasharray={i >= 3 ? '6 10' : undefined} />}</g>; })}
            <text x={1550} y={890} textAnchor="middle" fill={T.red} fontFamily={F.head} fontWeight={800} fontSize={24} letterSpacing={3}>THE LAST FEW STEPS</text>
          </svg>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: sw}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {[0, 1].map((i) => { const t = ramp(f, A(L, 'd18', 60), A(L, 'd18', 110)); const ang = Math.PI * t + (i ? Math.PI : 0);
              return <g key={i} transform={`translate(${960 + Math.cos(ang) * 260},${560 + Math.sin(ang) * 120}) scale(1.6)`}><CoinGlyph t={i ? 'P' : '$'} color={i ? T.green : T.gold} /></g>; })}
          </svg>
          <Statement text="Someone has to swap currencies." at={A(L, 'd18', 40)} y={210} size={64} hi={['swap']} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {telex: TelexScene, swift: SwiftScene, swifttoday: SwiftToday, speed: Speed};
