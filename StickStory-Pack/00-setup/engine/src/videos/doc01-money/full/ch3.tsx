// Chapter 3 – Crossing the Ocean: Ana (Houston → Manila), no world central bank, correspondent banking, the hop chain.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeIO, Kicker, Illustrative, Counter, commas} from '../../../doc/lib';
import {Cam, Appear, DarkBg, Badge, Packet, BigStat, Stamp, Chip, Statement, Glass} from '../../../doc/kit';
import {Globe, CITIES, LonLat, arcProgress} from '../../../doc/Globe';
import {Person, PersonLook} from '../../../doc/Person';
import {BankIcon} from '../../../doc/icons';
import {SP, A, B, Ledger, ColumnsGlyph, ShieldGlyph, usd} from './common';

export const ANA: PersonLook = {skin: '#d9a07a', hair: 'bun', hairColor: '#1d1612', outfit: 'scrubs', top: '#3fa7a0', shoes: '#e8e8e8'};
export const MOM: PersonLook = {skin: '#d29872', hair: 'bun', hairColor: '#b9b4ae', outfit: 'dress', top: '#c46a6a', bottom: '#c46a6a', old: true, glasses: true, shoes: '#5a3a2a'};

/** Houston night apartment (left) | Manila morning home (right) */
const Split: React.FC<{f: number; L: SP['L']}> = ({f, L}) => {
  const w = ramp(f, 0, 30, easeOut);
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="hN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1430" /><stop offset="1" stopColor="#1c2448" /></linearGradient>
          <linearGradient id="mD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd59a" /><stop offset="1" stopColor="#f3a96c" /></linearGradient>
        </defs>
        {/* Houston */}
        <rect x={0} y={0} width={960} height={1080} fill="#1a1d2e" />
        <rect x={120} y={170} width={460} height={420} rx={8} fill="url(#hN)" stroke="#0a0c16" strokeWidth={14} />
        {[[150, 360, 70, 230], [230, 300, 60, 290], [300, 400, 90, 190], [400, 330, 70, 260], [480, 380, 80, 210]].map(([x, y, ww, h], i) => (
          <g key={i}><rect x={x} y={y} width={ww} height={h} fill="#111a36" />{Array.from({length: 10}).map((_, k) => <rect key={k} x={x + 8 + (k % 3) * 20} y={y + 14 + Math.floor(k / 3) * 30} width={8} height={12} fill={`rgba(255,214,140,${(k * 7 + i) % 3 === 0 ? 0.85 : 0.15})`} />)}</g>))}
        <circle cx={500} cy={240} r={26} fill="#f4f0d8" opacity={0.9} />
        <rect x={0} y={860} width={960} height={220} fill="#252a40" />
        <rect x={640} y={560} width={260} height={300} rx={10} fill="#2f3552" stroke="#0a0c16" strokeWidth={8} />
        <circle cx={770} cy={540} r={60} fill="rgba(255,210,140,0.25)" /><path d="M 740 560 L 800 560 L 790 520 L 750 520 Z" fill="#e8c27a" />
        {/* Manila */}
        <rect x={960} y={0} width={960} height={1080} fill="#f0dcc0" />
        <rect x={1340} y={170} width={460} height={420} rx={8} fill="url(#mD)" stroke="#7a5236" strokeWidth={14} />
        <circle cx={1420} cy={260} r={50} fill="#fff4d6" opacity={0.9} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${1360 + i * 150} 590 q 30 -160 60 -230 q 30 70 60 230 Z`} fill="#4f8a4a" opacity={0.85} />)}
        <rect x={960} y={860} width={960} height={220} fill="#c79a6c" />
        <rect x={1020} y={620} width={220} height={240} rx={8} fill="#a8724c" stroke="#5a3a24" strokeWidth={8} />
        <path d="M 1060 620 q 20 -120 40 -150 q 20 40 30 150" fill="#4f8a4a" />
        <rect x={958} y={0} width={4} height={1080} fill="#05080f" />
      </svg>
      <Person x={430} y={940} s={0.56} look={ANA} pose="phone" mouth="smile" seed={1} />
      <Person x={1560} y={940} s={0.54} look={MOM} pose="down" mouth="smile" seed={2} flip />
      <div style={{position: 'absolute', left: 60, top: 140, fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 8, color: '#dfe6f5', opacity: w}}>HOUSTON · 9:00 PM</div>
      <div style={{position: 'absolute', left: 1010, top: 140, fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 8, color: '#5a3a24', opacity: w}}>MANILA · 11:00 AM</div>
      <Appear at={A(L, 'c01', 70)} pop><Chip x={960} y={320} center text="$200 every month" color={T.gold} solid size={28} /></Appear>
      <Packet from={[560, 470]} to={[1360, 470]} a={A(L, 'c01', 100)} b={A(L, 'c01', 150)} arc={120} />
    </AbsoluteFill>
  );
};

export const Ana: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const g = ramp(f, A(L, 'c02', -6), A(L, 'c02', 18));
  const lon = keys(f, [[A(L, 'c02', 0), -118], [A(L, 'c02', 150), -166], [A(L, 'c03', 30), -166], [B(L, 'c05'), -150]]);
  const arc = arcProgress(f, A(L, 'c02', 20), A(L, 'c02', 160), 0);
  const cbs = ramp(f, A(L, 'c03', 10), A(L, 'c03', 60));
  const two = ramp(f, A(L, 'c04', 0), A(L, 'c04', 16));
  const ties = ramp(f, A(L, 'c05', 50), A(L, 'c05', 90));
  const CB: LonLat[] = [[-77, 38.9], [139.7, 35.7], [121, 14.6], [116.4, 39.9], [151.2, -33.9], [103.8, 1.35], [-99.1, 19.4], [106.8, -6.2], [126.9, 37.5], [-70.6, -33.4], [-123, 49.3]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - g}}><Split f={f} L={L} /></div>
      <div style={{position: 'absolute', inset: 0, opacity: g}}>
        <DarkBg grid={false} tint="20,60,130" seed="an" />
        <Cam d={d} z={[1, 1.05]}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - two}}>
            <Globe lon={lon} lat={18} r={430} cx={1180} cy={560}
              arcs={[{from: CITIES['Houston'], to: CITIES['Manila'], p0: arc[0], p1: arc[1], color: T.gold, width: 3.4, lift: 0.3}]}
              nodes={[{p: CITIES['Houston'], o: 1, color: T.teal}, {p: CITIES['Manila'], o: ramp(f, A(L, 'c02', 140), A(L, 'c02', 160)), color: T.gold},
                ...CB.map((p, i) => ({p, o: cbs * (1 - ramp(f, A(L, 'c04', 0), A(L, 'c04', 10))), color: T.gold, size: 0.7}))]}
              labels={[{name: 'Houston', o: 1 - ramp(f, A(L, 'c02', 60), A(L, 'c02', 80))}, {name: 'Manila', o: ramp(f, A(L, 'c02', 140), A(L, 'c02', 160))}]} />
            <BigStat x={110} y={260} at={A(L, 'c02', 40)} kicker="Houston → Manila" value={8531} fmt={(v) => '≈ ' + commas(v) + ' mi'} sub="across the Pacific" color={T.gold} size={96} out={A(L, 'c03', -6)} w={700} />
            <Appear at={A(L, 'c02', 110)} out={A(L, 'c03', -6)}><Chip x={110} y={560} text="US dollars → Philippine pesos" color={T.cyan} /></Appear>
            <Appear at={A(L, 'c02b', 0)} out={A(L, 'c03', -6)}><Chip x={110} y={630} text="every dollar matters" color={T.gold} /></Appear>
            <Appear at={A(L, 'c03', 10)} out={A(L, 'c04', -4)}>
              <div style={{position: 'absolute', left: 110, top: 300, width: 640}}>
                <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: T.gold}}>EVERY COUNTRY HAS ONE</div>
                <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.text, marginTop: 10, lineHeight: 1.1}}>No central bank for the <span style={{color: T.red}}>whole world</span></div>
              </div>
            </Appear>
          </div>
          <div style={{position: 'absolute', inset: 0, opacity: two}}>
            <Badge x={520} y={500} r={120} color={T.gold} label="Federal Reserve" sub="settles US banks"><ColumnsGlyph /></Badge>
            <Badge x={1400} y={500} r={120} color={T.gold} label="Bangko Sentral" sub="Philippines' central bank"><ColumnsGlyph /></Badge>
            <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
              <line x1={680} y1={500} x2={1240} y2={500} stroke={T.red} strokeWidth={4} strokeDasharray="10 12" opacity={1 - ties} />
              <g transform="translate(960,500)" opacity={ramp(f, A(L, 'c04', 40), A(L, 'c04', 50)) * (1 - ties)}><circle r={46} fill="rgba(255,93,93,0.15)" stroke={T.red} strokeWidth={4} /><path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke={T.red} strokeWidth={8} strokeLinecap="round" /></g>
            </svg>
            <Appear at={A(L, 'c05', 0)}><Chip x={960} y={260} center text="No world referee" color={T.red} size={26} /></Appear>
            <div style={{opacity: ties}}>
              <Badge x={680} y={830} r={78} color={T.teal} label="Bank A" glow={1}><BankIcon color={T.teal} /></Badge>
              <Badge x={1240} y={830} r={78} color={T.teal} label="Bank B" glow={1}><BankIcon color={T.teal} /></Badge>
              <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}><line x1={780} y1={830} x2={780 + 360 * ties} y2={830} stroke={T.gold} strokeWidth={6} strokeLinecap="round" /></svg>
              <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: T.gold}}>ACCOUNTS WITH EACH OTHER</div>
            </div>
          </div>
        </Cam>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ nostro / vostro
export const Nostro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const pay = ramp(f, A(L, 'c11', 10), A(L, 'c11', 70)); const cred = ramp(f, A(L, 'c12', 10), A(L, 'c12', 50));
  const nos = ramp(f, A(L, 'c08', 0), A(L, 'c08', 14)) * (1 - ramp(f, A(L, 'c09', 0), A(L, 'c09', 10)));
  const vos = ramp(f, A(L, 'c09', 0), A(L, 'c09', 14)) * (1 - ramp(f, A(L, 'c10', 0), A(L, 'c10', 10)));
  const end = ramp(f, A(L, 'c13', 0), A(L, 'c13', 16));
  const flow = ramp(f, A(L, 'c10', -6), A(L, 'c10', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="20,70,90" seed="no" />
      <Cam d={d} z={[1.03, 1]}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - end * 0.9}}>
          <Kicker text="Correspondent banking" x={110} y={150} />
          <Appear at={A(L, 'c06', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Banks keep accounts <span style={{color: T.gold}}>at each other</span></div></Appear>
          {/* Ana's bank (appears for the payment) */}
          <div style={{opacity: flow}}><Badge x={210} y={560} r={78} color={T.teal} label="Ana's bank" sub="Houston"><BankIcon color={T.teal} /></Badge></div>
          {/* New York bank */}
          <Appear at={A(L, 'c07', 50)}>
            <Glass x={520} y={340} w={560} accent={T.cyan} title="Big bank · New York">
              <div style={{border: `2px solid ${nos > 0 ? T.gold : 'rgba(255,255,255,0.15)'}`, borderRadius: 12, padding: 16, background: nos > 0 ? 'rgba(242,184,75,0.12)' : 'transparent', marginBottom: 12}}>
                <div style={{fontFamily: F.mono, fontSize: 21, color: T.muted}}>ACCOUNT · Manila bank · USD</div>
                <div style={{fontFamily: F.mono, fontSize: 32, color: pay > 0 ? T.green : T.text}}>{usd(4200000 + 200 * pay)}</div>
              </div>
              <div style={{border: '2px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: 16, opacity: flow}}>
                <div style={{fontFamily: F.mono, fontSize: 21, color: T.muted}}>ACCOUNT · Ana's bank · USD</div>
                <div style={{fontFamily: F.mono, fontSize: 32, color: pay > 0 ? T.red : T.text}}>{usd(9800000 - 200 * pay)}</div>
              </div>
            </Glass>
          </Appear>
          {/* Manila bank */}
          <Appear at={A(L, 'c07', 0)}>
            <Glass x={1200} y={340} w={560} accent={T.gold} title="Bank in Manila">
              <div style={{border: `2px solid ${vos > 0 ? T.gold : 'rgba(255,255,255,0.15)'}`, borderRadius: 12, padding: 16, background: vos > 0 ? 'rgba(242,184,75,0.12)' : 'transparent', marginBottom: 12}}>
                <div style={{fontFamily: F.mono, fontSize: 21, color: T.muted}}>ACCOUNT · NY bank · PESOS</div>
                <div style={{fontFamily: F.mono, fontSize: 32, color: T.text}}>₱ 61,500,000</div>
              </div>
              <div style={{border: '2px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: 16, opacity: flow}}>
                <div style={{fontFamily: F.mono, fontSize: 21, color: T.muted}}>ACCOUNT · Ana's mother · PESOS</div>
                <div style={{fontFamily: F.mono, fontSize: 32, color: cred > 0 ? T.green : T.text}}>₱ {commas(3150 + 11400 * cred)}</div>
              </div>
            </Glass>
          </Appear>
          {/* labels */}
          <div style={{position: 'absolute', left: 520, top: 760, width: 560, textAlign: 'center', opacity: nos}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.gold}}>NOSTRO</div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.text}}>“ours” · our money, held at your bank</div>
          </div>
          <div style={{position: 'absolute', left: 1200, top: 760, width: 560, textAlign: 'center', opacity: vos}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.gold}}>VOSTRO</div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.text}}>“yours” · your money, held at ours</div>
          </div>
          <Packet from={[290, 540]} to={[520, 600]} a={A(L, 'c11', 0)} b={A(L, 'c11', 30)} label="$200" />
          <Packet from={[1080, 470]} to={[1200, 600]} a={A(L, 'c12', 0)} b={A(L, 'c12', 26)} color={T.green} arc={60} label="PHP" />
          <Appear at={A(L, 'c11', 40)} out={A(L, 'c13', -4)}><Chip x={560} y={790} text="one balance down · one up" color={T.cyan} /></Appear>
          <Illustrative o={flow} x={1290} text="Balances & exchange rate illustrative" />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: end}}>
          <Statement text="The money never crossed the Pacific." at={A(L, 'c13', 4)} y={380} size={70} hi={['never']} />
          <Statement text="Only the records changed." at={A(L, 'c13', 60)} y={500} size={70} hi={['records']} hiColor={T.cyan} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ the hop chain
export const Chain: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const N = [{x: 240, y: 650, n: "Ana's bank", s: 'Houston'}, {x: 720, y: 540, n: 'Correspondent', s: 'New York'}, {x: 1200, y: 540, n: 'Correspondent', s: 'Asia hub'}, {x: 1680, y: 650, n: 'Bank in Manila', s: 'Philippines'}];
  const h0 = A(L, 'c15', 30);
  const hops = [0, 1, 2].map((i) => h0 + i * 55);
  const amt = 200 - 8 * ramp(f, hops[0] + 40, hops[0] + 50) - 6 * ramp(f, hops[1] + 40, hops[1] + 50) - 9 * ramp(f, A(L, 'c17', 30), A(L, 'c17', 60)) - 5 * ramp(f, hops[2] + 40, hops[2] + 50);
  const talk = ramp(f, A(L, 'c19', 0), A(L, 'c19', 16));
  return (
    <AbsoluteFill>
      <DarkBg tint="20,50,110" seed="chn" />
      <Cam d={d} z={[1.06, 1]}>
        <div style={{opacity: 1 - talk}}><Kicker text="When there's no direct link" x={110} y={150} /></div>
        <Appear at={A(L, 'c14', 0)} out={A(L, 'c15', 0)}><div style={{position: 'absolute', left: 110, top: 196, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Ana's bank ✕ Manila: <span style={{color: T.red}}>no account</span></div></Appear>
        <Appear at={A(L, 'c15', 0)} out={A(L, 'c19', 0)}><div style={{position: 'absolute', left: 110, top: 196, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>So the payment <span style={{color: T.gold}}>hops</span></div></Appear>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          {N.slice(1).map((p, i) => <line key={i} x1={N[i].x} y1={N[i].y} x2={p.x} y2={p.y} stroke="rgba(111,214,255,0.3)" strokeWidth={3} strokeDasharray="8 10" opacity={ramp(f, A(L, 'c15', i * 12), A(L, 'c15', i * 12 + 12))} />)}
        </svg>
        {N.map((p, i) => <Appear key={i} at={A(L, 'c15', i * 12)} pop><Badge x={p.x} y={p.y} r={74} color={i === 0 || i === 3 ? T.teal : T.cyan} label={p.n} sub={p.s} glow={talk}><BankIcon color={i === 0 || i === 3 ? T.teal : T.cyan} /></Badge></Appear>)}
        {hops.map((h, i) => <Packet key={i} from={[N[i].x, N[i].y - 10]} to={[N[i + 1].x, N[i + 1].y - 10]} a={h} b={h + 40} keep={i === 2} line={false} />)}
        {/* per-hop checks */}
        {hops.map((h, i) => (
          <React.Fragment key={'c' + i}>
            <Appear at={Math.max(h + 40, A(L, 'c16', i * 30))} pop>
              <div style={{position: 'absolute', left: N[i + 1].x - 90, top: N[i + 1].y - 245, opacity: 1 - talk, width: 180, textAlign: 'center'}}>
                <svg width={70} height={70} viewBox="-100 -100 200 200"><ShieldGlyph /></svg>
                <div style={{fontFamily: F.mono, fontSize: 18, color: T.green}}>checked</div>
                <div style={{fontFamily: F.mono, fontSize: 18, color: T.muted}}>+ time</div>
                {i < 3 && <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 26, color: T.red, marginTop: 4}}>{['−$8 fee', '−$6 fee', '−$5 fee'][i]}</div>}
              </div>
            </Appear>
          </React.Fragment>
        ))}
        <Appear at={A(L, 'c17', 10)}><Chip x={1200} y={790} center text="USD → PHP · margin on the rate (−$9)" color={T.gold} /></Appear>
        {/* running amount */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', opacity: ramp(f, A(L, 'c15', 30), A(L, 'c15', 44))}}>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.muted}}>value still travelling</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: amt < 200 ? T.gold : T.text}}>${amt.toFixed(0)}</div>
        </div>
        <Appear at={A(L, 'c18', 20)}><Chip x={960} y={1000} center text="Fees & margins vary by bank and corridor · illustrative" color={T.muted} size={18} /></Appear>
        {/* they need to talk */}
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: talk}}>
          {N.map((p, i) => <g key={i} transform={`translate(${p.x + 60},${p.y - 140 - Math.sin(f / 8 + i) * 6})`}><path d="M -40 -30 Q -40 -60 0 -60 Q 40 -60 40 -30 Q 40 0 0 0 L -10 14 L -12 0 Q -40 0 -40 -30 Z" fill="rgba(111,214,255,0.18)" stroke={T.cyan} strokeWidth={3} />
            <text x={0} y={-20} textAnchor="middle" fill={T.cyan} fontFamily={F.head} fontWeight={900} fontSize={30}>{['?', '…', '!', '?'][i]}</text></g>)}
        </svg>
        <Statement text="They need to talk." at={A(L, 'c19', 30)} y={230} size={70} hi={['talk.']} hiColor={T.cyan} />
      </Cam>
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {ana: Ana, nostro: Nostro, chain: Chain};
