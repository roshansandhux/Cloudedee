// doc05 chapter 4 (The Anatomy of a Funeral Bill) + chapter 5 (Why Caskets Can Cost Thousands).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg, Packet} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Svg, Coin, pop} from '../../doc/ins';
import {Depth, ZoomInto, ZoomFrom, Whip, LightPool, Hush, explode} from '../../doc/cine';
import {P5, Casket, Tag, FuneralHome, Hearse, Candle, Lily, Headstone, Bus, Receipt, BillRow, Room, Beams, MARIA, DIRECTOR, INK, sh} from '../../doc/fun';
import {SP, A, B, P, Big, Lower, Src, io, Card, NameTag} from './common';

// ---------------------------------------------------------------- ARRANGE: the arrangement room
export const Arrange: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items: [string, number][] = [['tissues', 0.2], ['mints', 0.45], ['price list', 0.75]];
  return (
    <AbsoluteFill>
      <ZoomInto at={d - 28} x={1010} y={640} to={6}>
        <Depth ks={[[0, 960, 540, 1.0], [A(L, 'd02', 0), 980, 600, 1.12], [d, 1010, 640, 1.35]]} dof={3} layers={[
          {depth: 0.15, node: <><Room wall="#4a3a40" wall2="#2a2026" floor="#2e2220" fy={780} wainscot="#3a2a30" /><Beams x={200} o={0.18} /></>},
          {depth: 0.5, node: <Svg><rect x={1340} y={170} width={300} height={380} rx={8} fill="#6a5a4a" stroke={INK} strokeWidth={8} /><path d="M 1380 520 Q 1490 300 1600 520" fill="#7a9a7a" opacity={0.7} /><Lily x={300} y={780} s={1.6} /><Lily x={360} y={780} s={1.3} /></Svg>, blur: 1.5},
          {depth: 1, node: <><Person x={520} y={960} s={0.5} look={MARIA} pose="down" mouth="flat" brow="worry" seed={8} />
            <Person x={1480} y={960} s={0.5} look={DIRECTOR} pose="give" mouth="smile" seed={9} flip />
            <Svg>
              <rect x={380} y={700} width={1180} height={36} rx={8} fill="#5a3a26" stroke={INK} strokeWidth={8} /><rect x={420} y={736} width={1100} height={400} fill="#3e2a1e" />
              <g opacity={pop(f, P(L, 'd02', 0.2), 12)}><rect x={620} y={630} width={130} height={72} rx={8} fill="#cfd8e6" stroke={INK} strokeWidth={6} /><path d="M 660 630 q 25 -40 50 0" fill="#fff" stroke={INK} strokeWidth={4} /></g>
              <g opacity={pop(f, P(L, 'd02', 0.45), 12)}><ellipse cx={850} cy={690} rx={70} ry={20} fill="#a8b8c8" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={820 + i * 20} cy={680} r={10} fill={['#fff', '#e8f4ee', '#f4e8ee', '#fff'][i]} stroke={INK} strokeWidth={2} />)}</g>
              <g opacity={pop(f, P(L, 'd02', 0.75), 12)} transform="rotate(-4 1010 660)"><rect x={930} y={610} width={170} height={94} fill={P5.paper} stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((r) => <rect key={r} x={945} y={625 + r * 18} width={140 - (r % 2) * 40} height={7} fill="#b0a898" />)}</g>
            </Svg></>},
        ]} />
      </ZoomInto>
      <Lower at={A(L, 'd01', 6)} out={A(L, 'd02', -4)} kicker="two days later" text="The arrangement room" color="#e9a8b0" x={110} y={150} />
      {items.map(([t, p]) => <Appear key={t} at={P(L, 'd02', p) + 4} out={d - 30}><div style={{position: 'absolute', left: 110, top: 150 + p * 160, fontFamily: F.head, fontWeight: 900, fontSize: t === 'price list' ? 56 : 40, color: t === 'price list' ? T.gold : T.text}}>{t === 'price list' ? 'And a price list.' : `A ${t === 'tissues' ? 'box of tissues' : 'bowl of mints'}.`}</div></Appear>)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RECEIPT: the bill, line by line (NFDA 2023 medians)
export const ReceiptScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const rows: BillRow[] = [
    {label: 'Basic services fee', value: '$2,495', at: P(L, 'd04', 0.12), note: 'non-declinable'},
    {label: 'Transfer of remains', value: '$395', at: A(L, 'd05', 2)},
    {label: 'Embalming', value: '$845', at: A(L, 'd06', 2)},
    {label: 'Other preparation', value: '$300', at: A(L, 'd07', 2)},
    {label: 'Viewing (facilities/staff)', value: '$475', at: A(L, 'd08', 2)},
    {label: 'Funeral ceremony', value: '$550', at: P(L, 'd08', 0.62)},
    {label: 'Hearse', value: '$375', at: A(L, 'd09', 2)},
    {label: 'Service car / van', value: '$175', at: P(L, 'd09', 0.42)},
    {label: 'Printed memorial package', value: '$195', at: P(L, 'd09', 0.75)},
    {label: 'Metal casket', value: '$2,500', at: P(L, 'd10', 0.55), hi: true},
  ];
  const shown = rows.filter((r) => f >= r.at).length; const scroll = 0 * shown;
  const why = io(f, P(L, 'd04', 0.45), A(L, 'd05', -2));
  const run = rows.filter((r) => f >= r.at + 6).reduce((s, r) => s + parseInt(r.value.replace(/[$,]/g, '')), 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 40% 45%, #2a2030 0%, #0a0810 80%)'}} />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1.08 - 0.08 * ramp(f, 0, A(L, 'd04', 0), easeOut)}) translateY(${(1 - ramp(f, 0, A(L, 'd04', 0), easeOut)) * 40}px)`, transformOrigin: '650px 300px'}}>
        <Receipt x={240} y={110} w={820} rows={rows} scroll={scroll} rot={-1.2} />
        {rows.filter((r) => f >= r.at).length === 0 && <div style={{position: 'absolute', left: 300, top: 240 + ((f * 3) % 420), width: 700, height: 3, background: 'rgba(242,184,75,0.55)', boxShadow: '0 0 18px rgba(242,184,75,0.6)'}} />}
      </div>
      <div style={{position: 'absolute', left: 1180, top: 200, width: 640, opacity: ramp(f, 8, 24) * (1 - ramp(f, A(L, 'd04', -6), A(L, 'd04', 6)))}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 86, color: T.text, lineHeight: 1.05}}>Line<br />by line.</div>
        <div style={{marginTop: 26, display: 'inline-block', padding: '12px 22px', borderRadius: 12, border: `2px solid ${T.gold}`, background: 'rgba(242,184,75,0.12)', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.gold, opacity: ramp(f, P(L, 'd03', 0.4), P(L, 'd03', 0.5)), transform: `scale(${0.9 + 0.1 * pop(f, P(L, 'd03', 0.4), 14)})`}}>NFDA 2023 survey · national medians</div>
      </div>
      <div style={{position: 'absolute', left: 1180, top: 150, width: 620, opacity: ramp(f, A(L, 'd04', -4), A(L, 'd04', 8))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: T.muted}}>RUNNING TOTAL</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, textShadow: '0 0 40px rgba(242,184,75,0.3)'}}>${commas(run)}</div>
      </div>
      <div style={{position: 'absolute', left: 1180, top: 420, width: 620, opacity: why}}>
        {['staff', 'planning', 'permits', 'paperwork', 'overhead'].map((w, i) => <div key={w} style={{display: 'inline-block', margin: '0 12px 12px 0', padding: '10px 18px', borderRadius: 10, background: 'rgba(242,184,75,0.15)', border: `1.5px solid ${T.gold}`, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text, opacity: ramp(f, P(L, 'd04', 0.55 + i * 0.07), P(L, 'd04', 0.6 + i * 0.07))}}>{w}</div>)}
      </div>
      <Appear at={P(L, 'd10', 0.1)}><div style={{position: 'absolute', left: 1180, top: 560, width: 640}}>
        <svg width="640" height="300"><Casket x={320} y={260} s={0.85} c={P5.steel} trim={P5.brass} glow={1} /></svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.gold, textAlign: 'center'}}>the biggest single product</div></div></Appear>
      <Src at={A(L, 'd03', 10)} text="NFDA 2023 General Price List Study, national medians" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- TOTAL: $8,300 → vault → not everything
export const Total: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const v = ramp(f, A(L, 'd12', 0), P(L, 'd12', 0.6)); const extra = ramp(f, A(L, 'd13', -4), A(L, 'd13', 8));
  const total = 8300 + Math.round(v * 1695);
  const missing = ['Cemetery plot', 'Opening the grave', 'Headstone', 'Flowers', 'Obituary'];
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,60" seed="tot" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150 - extra * 60, textAlign: 'center', transform: `scale(${1 - extra * 0.3})`}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.muted}}>MEDIAN FUNERAL · VIEWING + BURIAL · 2023</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 200, color: T.text, textShadow: '0 0 60px rgba(242,184,75,0.35)'}}>$<Counter f0={A(L, 'd11', 6)} f1={P(L, 'd11', 0.85)} to={total} fmt={commas} /></div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.gold, opacity: v}}>+ vault $1,695 → <b style={{color: T.text}}>$9,995</b></div>
      </div>
      <Svg><g opacity={v * (1 - extra)} transform={`translate(0,${(1 - pop(f, A(L, 'd12', 0), 20)) * 60})`}>
        <rect x={660} y={640} width={600} height={220} rx={10} fill="#8a8a92" stroke={INK} strokeWidth={8} /><rect x={680} y={610} width={560} height={40} rx={8} fill="#a0a0aa" stroke={INK} strokeWidth={7} />
        <Casket x={960} y={630} s={0.85} c={P5.steel} o={0.25} /><text x={960} y={780} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={INK}>CONCRETE VAULT</text></g></Svg>
      <div style={{position: 'absolute', inset: 0, opacity: extra}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 490, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: '#e9899a'}}>NOT INCLUDED</div>
        {missing.map((m, i) => { const at = P(L, 'd13', 0.35 + i * 0.1); const t = pop(f, at, 14); if (f < at) return null; return <div key={m} style={{position: 'absolute', left: 140 + i * 340, top: 570, width: 300, textAlign: 'center', opacity: t, transform: `translateY(${(1 - t) * 30}px)`, padding: '22px 0', borderRadius: 16, border: '2px dashed rgba(233,137,154,0.7)', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>{m}<div style={{fontSize: 52, color: '#e9899a'}}>+ ?</div></div>; })}
      </div>
      <Src at={A(L, 'd11', 10)} text="NFDA 2023: $8,300 median (viewing + burial), $9,995 with vault" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FLOW: follow the money
export const Flow: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const src: [number, number] = [260, 540];
  const sinks: {label: string; c: string; y: number; at: number; w: number}[] = [
    {label: 'Staff · on call 24/7', c: T.cyan, y: 170, at: P(L, 'd15', 0.05), w: 3},
    {label: 'Building · vehicles · cold room · insurance · licenses', c: '#9aa8ff', y: 300, at: P(L, 'd15', 0.5), w: 3},
    {label: 'Casket manufacturer', c: T.gold, y: 430, at: A(L, 'd16', 0), w: 2.5},
    {label: 'Cemetery', c: '#7fbf7a', y: 560, at: P(L, 'd16', 0.22), w: 2.5},
    {label: 'Florist · newspaper · county office', c: '#e9899a', y: 690, at: P(L, 'd16', 0.45), w: 1.5},
    {label: 'Funeral home profit', c: T.red, y: 860, at: A(L, 'd17', 2), w: 1.2},
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,90" seed="flw" />
      <Svg>
        <g transform={`translate(${src[0]},${src[1]})`}><circle r={110} fill="#1b2a44" stroke={T.gold} strokeWidth={5} /><text y={-10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>MARIA</text><text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.gold}>pays the bill</text></g>
        {sinks.map((s, i) => { const t = ramp(f, s.at, s.at + 30, easeOut); if (t <= 0) return null; const x2 = 1080; const path = `M ${src[0] + 110} ${src[1]} C 700 ${src[1]} 700 ${s.y} ${x2} ${s.y}`;
          return <g key={i}>
            <path d={path} fill="none" stroke={s.c} strokeWidth={s.w * 14} opacity={0.18} />
            <path d={path} fill="none" stroke={s.c} strokeWidth={s.w * 4} strokeDasharray="2000" strokeDashoffset={2000 * (1 - t)} strokeLinecap="round" />
            {Array.from({length: 6}).map((_, k) => { const q = ((f - s.at) / 50 + k / 6) % 1; if (f < s.at + 10) return null; const bx = (1 - q) ** 3 * (src[0] + 110) + 3 * (1 - q) ** 2 * q * 700 + 3 * (1 - q) * q * q * 700 + q ** 3 * x2; const by = (1 - q) ** 3 * src[1] + 3 * (1 - q) ** 2 * q * src[1] + 3 * (1 - q) * q * q * s.y + q ** 3 * s.y; return <circle key={k} cx={bx} cy={by} r={7} fill={s.c} />; })}
          </g>; })}
      </Svg>
      {sinks.map((s, i) => <Appear key={i} at={s.at + 14}><div style={{position: 'absolute', left: 1110, top: s.y - 30, padding: '10px 20px', borderRadius: 12, background: 'rgba(8,14,26,0.85)', border: `2px solid ${s.c}`, fontFamily: F.head, fontWeight: 800, fontSize: i === 5 ? 34 : 26, color: i === 5 ? s.c : T.text, maxWidth: 740}}>{s.label}</div></Appear>)}
      <Lower at={A(L, 'd14', 4)} out={A(L, 'd15', 0)} kicker="follow the money" text="Where does Maria's money go?" color={T.gold} x={110} y={150} />
      <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative · shares vary by funeral home</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COSTS: the cost of being ready
export const Costs: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const empty = ramp(f, A(L, 'd20', -4), A(L, 'd20', 10)); const season = ramp(f, A(L, 'd21', -4), A(L, 'd21', 10)); const ready = ramp(f, A(L, 'd22', -4), A(L, 'd22', 8));
  const months = [1.16, 1.08, 1.03, 0.97, 0.94, 0.91, 0.92, 0.93, 0.92, 0.97, 1.0, 1.11];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - season}}>
        <Depth ks={[[0, 960, 540, 1.0], [A(L, 'd20', 0), 960, 560, 1.0], [d, 960, 600, 1.12]]} dof={2} layers={[
          {depth: 0.15, node: <Room wall="#3e3442" wall2="#221c26" floor="#2a2224" fy={800} wainscot="#32283a" />},
          {depth: 1, node: <Svg>
            {Array.from({length: 6}).map((_, r) => Array.from({length: 10}).map((_, c) => <g key={r + '-' + c} transform={`translate(${380 + c * 120 + r * 6},${560 + r * 56})`}><rect x={-34} y={-50} width={68} height={60} rx={8} fill="#6a4a5a" stroke={INK} strokeWidth={4} /><rect x={-36} y={10} width={72} height={14} rx={4} fill="#5a3a4a" stroke={INK} strokeWidth={3} /></g>))}
            <g opacity={1 - empty}>{Array.from({length: 18}).map((_, i) => <circle key={i} cx={420 + (i % 9) * 140} cy={520 + Math.floor(i / 9) * 112} r={24} fill="#3a3040" />)}</g>
          </Svg>},
        ]} />
        <div style={{position: 'absolute', left: 110, top: 140, opacity: io(f, A(L, 'd18', 0), A(L, 'd20', -4))}}>
          <div style={{fontFamily: F.mono, fontSize: 90, color: '#9fd6ff'}}>03:00</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: T.text}}>EVERY DAY OF THE YEAR</div>
          {['licensed staff', 'a fleet of vehicles', 'a hall for hundreds'].map((t, i) => <div key={t} style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.gold, marginTop: 10, opacity: ramp(f, P(L, 'd19', 0.4 + i * 0.15), P(L, 'd19', 0.45 + i * 0.15))}}>+ {t}</div>)}
        </div>
        <Statement text="Most of the time, that building is empty." at={A(L, 'd20', 0)} out={A(L, 'd21', -6)} y={150} size={58} hi={['empty.']} hiColor="#9fd6ff" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: season * (1 - ready)}}>
        <DarkBg tint="40,60,100" seed="sea" />
        <div style={{position: 'absolute', left: 110, top: 130, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: T.muted}}>DEATHS BY MONTH <span style={{color: T.dim}}>· typical US pattern, illustrative</span></div>
        <Svg>{months.map((m, i) => { const t = ramp(f, A(L, 'd21', 0) + i * 3, A(L, 'd21', 20) + i * 3, easeOut); const h = 520 * m * 0.75 * t; const x = 260 + i * 120; const winter = i < 2 || i === 11;
          return <g key={i}><rect x={x - 40} y={880 - h} width={80} height={h} rx={8} fill={winter ? '#6fb0ff' : i >= 5 && i <= 8 ? '#e8a060' : '#5a6a8a'} stroke={INK} strokeWidth={4} /><text x={x} y={920} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.text}>{'JFMAMJJASOND'[i]}</text></g>; })}</Svg>
        <Appear at={P(L, 'd21', 0.3)}><Chip x={300} y={220} text="❄ winter · flu season ▲" color="#6fb0ff" size={28} /></Appear>
        <Appear at={P(L, 'd21', 0.5)}><Chip x={900} y={220} text="☀ summer ▼" color="#e8a060" size={28} /></Appear>
        <Appear at={P(L, 'd21', 0.75)}><Chip x={1300} y={220} text="can't schedule customers" color={T.red} size={28} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: ready}}>
        <AbsoluteFill style={{background: '#06080e'}} />
        <Statement text="A big part of the price is the cost of being ready." at={A(L, 'd22', 2)} y={420} size={70} w={1500} hi={['ready.']} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PACKAGE: bundles hide the line items
export const Package: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const names: [string, string, string][] = [['TRADITIONAL', '$8,995', '#8a5a34'], ['TRIBUTE', '$11,495', '#6a3a5a'], ['CELEBRATION', '$14,750', '#2a4a6a']];
  const lock = ramp(f, P(L, 'd25', 0.6), P(L, 'd25', 0.8)); const last = ramp(f, A(L, 'd26', -4), A(L, 'd26', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,70" seed="pkg" />
      <div style={{opacity: 1 - last}}>
        <Lower at={A(L, 'd23', 2)} out={A(L, 'd24', 0)} kicker="strategy" text="The package" color={T.gold} x={110} y={150} />
        {names.map(([n, p, c], i) => { const at = P(L, 'd24', 0.45 + i * 0.12); const t = pop(f, at, 18); if (f < at) return null;
          return <div key={n} style={{position: 'absolute', left: 230 + i * 510, top: 250 + (1 - t) * 60, width: 440, opacity: t, padding: '30px 34px', borderRadius: 22, background: `linear-gradient(160deg, ${c}, #120c14)`, border: i === 1 ? `3px solid ${T.gold}` : '2px solid rgba(255,255,255,0.2)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
            <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 40, letterSpacing: 4, color: '#f0e6d0'}}>{n}</div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text, margin: '10px 0'}}>{p}</div>
            {['Services', 'Preparation', 'Viewing', 'Ceremony', 'Vehicles', 'Casket'].map((it) => <div key={it} style={{fontFamily: F.head, fontWeight: 700, fontSize: 24, color: 'rgba(240,230,208,0.85)', padding: '4px 0', filter: `blur(${ramp(f, A(L, 'd25', 0), P(L, 'd25', 0.4)) * 3}px)`}}>✓ {it} <span style={{float: 'right'}}>incl.</span></div>)}
          </div>; })}
        <Appear at={A(L, 'd25', 0)}><Chip x={240} y={880} text="convenient ✓" color={T.green} size={30} /></Appear>
        <Appear at={P(L, 'd25', 0.3)}><Chip x={560} y={880} text="what does each item cost? ?" color={T.gold} size={30} /></Appear>
        <Appear at={P(L, 'd25', 0.6)}><Chip x={1080} y={880} text="🔒 hard to remove items" color={T.red} size={30} /></Appear>
        <div style={{position: 'absolute', left: 0, top: 1010, paddingLeft: 72, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative package names and prices</div>
        <div style={{position: 'absolute', left: 1530, top: 400, fontSize: 120, opacity: lock * (1 - last), transform: `scale(${0.6 + lock * 0.4})`}}>🔒</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: last}}>
        <Statement text="One item has drawn more criticism than any other." at={A(L, 'd26', 2)} y={420} size={66} w={1500} hi={['criticism']} hiColor="#e9899a" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SHOWROOM: soft light, satin, big tags
export const Showroom: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const cks: {c: string; wood: boolean; name: string; price: string}[] = [
    {c: '#9aa8b8', wood: false, name: 'Going Home', price: '$995'}, {c: '#a0703c', wood: true, name: 'Heritage', price: '$3,800'},
    {c: '#5a2a22', wood: true, name: 'Eternal Rest', price: '$6,900'}, {c: '#2a2a30', wood: false, name: 'Sovereign', price: '$10,500'},
  ];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 600, 560, 1.25], [A(L, 'e03', 0), 960, 560, 1.0], [d, 1100, 580, 1.06]]} dof={3} focus={1} layers={[
        {depth: 0.15, node: <><Room wall="#4a3640" wall2="#261a22" floor="#3a2a2a" fy={760} wainscot="#3a2830" /><Beams x={100} o={0.22} n={6} /></>},
        {depth: 1, node: <Svg>{cks.map((k, i) => { const x = 300 + i * 440; return <g key={i}>
          <rect x={x - 200} y={700} width={400} height={30} fill="#2a1e1e" stroke={INK} strokeWidth={5} />
          <Casket x={x} y={700} s={0.62} c={k.c} wood={k.wood} lid={1} trim={i === 3 ? '#e8c860' : P5.brass} glow={0.6} />
          <Tag x={x + 120} y={760} text={k.price} s={0.9 * pop(f, P(L, 'e03', 0.15 + i * 0.15), 14) + 0.001} rot={-6 + i * 3} />
        </g>; })}</Svg>},
        {depth: 1.6, node: <Svg><Lily x={60} y={1100} s={2.4} /><Lily x={1860} y={1100} s={2.2} /></Svg>},
      ]} />
      <LightPool x={960} y={500} r={700} o={0.18} />
      {['Soft lighting.', 'Polished wood.', 'Satin linings.'].map((w, i) => <Appear key={w} at={P(L, 'e02', 0.03 + i * 0.12)} out={A(L, 'e03', -6)}><div style={{position: 'absolute', left: 110, top: 140 + i * 62, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, textShadow: '0 3px 14px rgba(0,0,0,0.9)'}}>{w}</div></Appear>)}
      {cks.map((k, i) => <Appear key={k.name} at={P(L, 'e02', 0.5 + i * 0.1)}><div style={{position: 'absolute', left: 300 + i * 440 - 160, width: 320, top: 800, textAlign: 'center', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 32, color: '#f0e0c8'}}>“{k.name}”</div></Appear>)}
      <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative names and prices</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FACTORY: exploded casket + markup
export const Factory: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const steps = ['cut', 'pressed', 'welded', 'sanded', 'primed', 'painted'];
  const stepI = Math.min(5, Math.floor(ramp(f, P(L, 'e05', 0.1), P(L, 'e05', 0.5)) * 6));
  const ex = ramp(f, P(L, 'e05', 0.55), P(L, 'e05', 0.8)); const mk = ramp(f, A(L, 'e07', -6), A(L, 'e07', 8));
  const bodyC = ['#b8c2cc', '#a8b4c0', '#a0aab8', '#c8d0d8', '#9a9aa0', P5.blue][stepI];
  const parts = [['handles', 1080, 860], ['hinges', 1380, 300], ['gasket', 1500, 430], ['mattress', 1500, 560], ['fabric', 520, 260]] as const;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - mk}}>
        <DarkBg tint="40,70,110" seed="fac" />
        <Statement text="So what is a casket, really?" at={A(L, 'e04', 0)} out={A(L, 'e05', 0)} y={440} size={74} />
        <div style={{opacity: ramp(f, A(L, 'e05', -2), A(L, 'e05', 10))}}>
          <Svg>
            <rect x={200} y={820} width={1520} height={20} fill="#2a3448" />
            {stepI < 2 && <rect x={660} y={600 - stepI * 30} width={600} height={160 + stepI * 40} fill={bodyC} stroke={INK} strokeWidth={6} />}
            {stepI >= 2 && <Casket x={960} y={820} s={1.2} c={bodyC} trim={ex > 0 ? P5.brass : bodyC} e={ex} lid={0} />}
            {stepI === 2 && ex === 0 && Array.from({length: 8}).map((_, i) => <circle key={i} cx={720 + random('wd' + i + Math.floor(f / 3)) * 480} cy={700 + random('wy' + i + Math.floor(f / 3)) * 60} r={4 + random('wr' + i) * 6} fill="#ffe08a" />)}
            {ex > 0 && parts.map(([n, x, y], i) => { const t = ramp(ex, 0.2 + i * 0.12, 0.5 + i * 0.12); return <g key={n} opacity={t}><line x1={960} y1={640} x2={x} y2={y} stroke="rgba(255,255,255,0.25)" strokeWidth={2} strokeDasharray="6 6" /></g>; })}
          </Svg>
          <div style={{position: 'absolute', left: 110, top: 150, display: 'flex', gap: 14}}>{steps.map((s, i) => <div key={s} style={{padding: '10px 18px', borderRadius: 10, fontFamily: F.head, fontWeight: 800, fontSize: 26, background: i <= stepI && ex < 0.1 ? T.gold : 'rgba(255,255,255,0.08)', color: i <= stepI && ex < 0.1 ? INK : T.muted}}>{s}</div>)}</div>
          {parts.map(([n, x, y], i) => <Appear key={n} at={P(L, 'e05', 0.6 + i * 0.07)}><Chip x={x} y={y} center text={n} color={T.gold} size={28} /></Appear>)}
          <Appear at={A(L, 'e06', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 940, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.green}}>real materials · real labor</div></Appear>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: mk}}>
        <DarkBg tint="80,40,50" seed="mk" />
        <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: T.muted}}>TYPICAL CASKET MARKUP · CONSUMER GROUP ESTIMATE</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.gold}}>3–5×</div>
        </div>
        <Svg>
          {[['WHOLESALE', 800, T.cyan], ['LISTED PRICE', 3400, T.red]].map(([lab, v, c], i) => { const t = ramp(f, A(L, 'e08', 0) + i * 20, P(L, 'e08', 0.7) + i * 10, easeOut); const w = (v as number) / 3400 * 1100 * t;
            return <g key={lab as string}><text x={400} y={560 + i * 170} fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.muted}>{lab as string}</text><rect x={400} y={580 + i * 170} width={w} height={80} rx={12} fill={c as string} /><text x={420 + w} y={640 + i * 170} fontFamily={F.head} fontWeight={900} fontSize={56} fill={T.text} opacity={t}>{i === 0 ? '≈ $800' : '$3,400'}</text></g>; })}
        </Svg>
        <Src at={A(L, 'e08', 10)} text="Consumers' Checkbook funeral price surveys (example: $3,400 list vs ≈ $800 cost)" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COMPARE: same oak casket, three prices
export const Compare: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const cols: [string, string, number, string, string][] = [['Local funeral homes', '≈ $3,500', 3500, A(L, 'e09', 10) + '', '#9a2a3a'], ['Online', '≈ $1,200', 1200, A(L, 'e10', 2) + '', T.cyan], ['Costco', '$1,000–2,000', 1500, A(L, 'e11', 6) + '', T.green]];
  return (
    <AbsoluteFill>
      <DarkBg tint="50,50,70" seed="cmp" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 205, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: T.gold, opacity: ramp(f, A(L, 'e09', 14), A(L, 'e09', 26))}}>SAME MODEL · THREE PLACES TO BUY</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>The same oak casket</div>
      <Svg>{cols.map(([lab, txt, v, at, c], i) => { const x = 420 + i * 540; const t = ramp(f, +at, +at + 26, easeOut); const h = v / 3500 * 420 * t;
        const ghost = (1 - ramp(f, +at - 6, +at + 4)) * ramp(f, A(L, 'e09', 30), A(L, 'e09', 44));
        return <g key={lab}>
          {i > 0 && <g opacity={ghost}><rect x={x - 110} y={480} width={220} height={420} rx={12} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={4} strokeDasharray="16 12" /><text x={x} y={720} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill="rgba(255,255,255,0.35)" opacity={0.6 + 0.4 * Math.sin(f / 8 + i)}>?</text><text x={x} y={950} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill="rgba(255,255,255,0.45)">{lab}</text></g>}
          <g opacity={t > 0 ? 1 : 0}>
          <Casket x={x} y={430} s={0.5} c="#a0703c" wood trim={P5.brass} />
          <rect x={x - 110} y={900 - h} width={220} height={h} rx={12} fill={c} stroke={INK} strokeWidth={5} />
          <text x={x} y={880 - h} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={T.text}>{txt}</text>
          <text x={x} y={950} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={T.text}>{lab}</text>
        </g></g>; })}</Svg>
      <Src at={A(L, 'e09', 10)} text="Consumers' Checkbook survey (oak casket avg ≈ $3,488 locally vs ≈ $1,195 online); Costco listings" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RULE: your rights under the Funeral Rule
export const Rule: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const truck = ramp(f, A(L, 'e13', 0), P(L, 'e13', 0.45), easeOut); const gpl = ramp(f, A(L, 'e14', -4), A(L, 'e14', 10)); const why = ramp(f, A(L, 'e15', -4), A(L, 'e15', 10));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - gpl}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#8ab4d8 0%,#e8d8b8 75%)'}} />
        <Svg><rect x={-20} y={860} width={1960} height={240} fill="#6a7a5a" /><FuneralHome x={1300} y={880} s={0.75} lit={0.3} />
          <g transform={`translate(${-500 + truck * 1100},0)`}><rect x={-160} y={700} width={300} height={160} rx={10} fill="#e8e0d0" stroke={INK} strokeWidth={7} /><rect x={140} y={760} width={120} height={100} rx={10} fill="#3c78c8" stroke={INK} strokeWidth={7} />{[-80, 200].map((wx) => <circle key={wx} cx={wx} cy={870} r={30} fill="#222" stroke={INK} strokeWidth={5} />)}<text x={-10} y={790} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={INK}>CASKET</text><text x={-10} y={826} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={20} fill={INK}>bought online</text></g>
        </Svg>
        <Statement text="This is where the Funeral Rule matters." at={A(L, 'e12', 0)} out={A(L, 'e13', -4)} y={140} size={58} hi={['Funeral', 'Rule']} hiColor={T.cyan} color="#1a2030" />
        <Appear at={P(L, 'e13', 0.3)}><div style={{position: 'absolute', left: 110, top: 150, padding: '20px 30px', borderRadius: 16, background: 'rgba(8,14,26,0.88)', border: `2px solid ${T.cyan}`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>They <span style={{color: T.cyan}}>must accept</span> it.</div></Appear>
        <Stamp x={1300} y={420} at={P(L, 'e13', 0.75)} text="NO HANDLING FEE" color={T.green} rot={-8} size={56} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: gpl * (1 - why)}}>
        <DarkBg tint="30,60,90" seed="gpl" />
        <div style={{position: 'absolute', left: 560, top: 120, width: 800, padding: '30px 44px', background: P5.paper, borderRadius: 8, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', fontFamily: F.mono, color: INK}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 3, textAlign: 'center'}}>GENERAL PRICE LIST</div>
          <div style={{fontSize: 16, textAlign: 'center', color: '#6a6a74', marginBottom: 14}}>itemized · required by the FTC Funeral Rule</div>
          {['Basic services', 'Transfer of remains', 'Embalming', 'Viewing', 'Ceremony', 'Hearse', 'Casket (or bring your own)'].map((it, i) => { const on = [0, 1, 4, 5].includes(i); const t = ramp(f, P(L, 'e14', 0.3 + i * 0.07), P(L, 'e14', 0.35 + i * 0.07));
            return <div key={it} style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, padding: '8px 0', borderBottom: '1px dashed #c8bea8'}}><div style={{width: 34, height: 34, border: `3px solid ${INK}`, borderRadius: 6, background: on && t > 0.5 ? T.green : 'transparent', textAlign: 'center', lineHeight: '30px', fontWeight: 900}}>{on && t > 0.5 ? '✓' : ''}</div><span style={{opacity: on || t < 0.5 ? 1 : 0.45, textDecoration: !on && t > 0.5 ? 'line-through' : undefined}}>{it}</span></div>; })}
        </div>
        <Appear at={P(L, 'e14', 0.65)}><Chip x={1440} y={500} text="choose only what you want" color={T.green} size={28} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: why}}>
        <AbsoluteFill style={{background: '#07080d'}} />
        <Statement text="Many families never use these rights." at={A(L, 'e15', 2)} y={300} size={68} w={1500} hi={['never']} hiColor="#e9899a" />
        <Appear at={P(L, 'e15', 0.3)}><div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text}}>nobody tells them</div></Appear>
        <Appear at={P(L, 'e15', 0.55)}><div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.gold}}>and it can feel like something you shouldn't do</div></Appear>
        <Src at={A(L, 'e15', 4)} text="FTC, “Shopping for Funeral Services” consumer guide" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GASKET: protection vs feeling
export const Gasket: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const zoom = ramp(f, 0, P(L, 'e16', 0.7)); const warn = ramp(f, A(L, 'e17', -4), A(L, 'e17', 10)); const feel = ramp(f, A(L, 'e18', -4), A(L, 'e18', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,70" grid={false} seed="gsk" />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + zoom * 0.6})`, transformOrigin: '960px 560px', opacity: 1 - feel * 0.8}}>
        <Svg><Casket x={960} y={760} s={1.5} c={P5.blue} trim={P5.brass} lid={0.35} />
          <rect x={500} y={608} width={920} height={14} rx={7} fill="#1a1a1a" stroke={T.gold} strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(f / 5)} /></Svg>
      </div>
      <Lower at={A(L, 'e16', 6)} out={A(L, 'e17', -4)} kicker="an extra promise" text="A rubber seal called a gasket" color={T.gold} x={110} y={150} />
      <Appear at={A(L, 'e17', 0)} out={A(L, 'e18', -4)}><div style={{position: 'absolute', left: 110, top: 130, width: 900, padding: '24px 32px', borderRadius: 16, background: 'rgba(60,14,20,0.9)', border: `2px solid ${T.red}`}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: '#ffb0b0'}}>⚠ FTC</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>No casket preserves a body forever.</div>
        <div style={{fontFamily: F.head, fontWeight: 700, fontSize: 28, color: '#f0d0d0', marginTop: 8}}>Funeral homes may not claim otherwise.</div></div></Appear>
      <div style={{position: 'absolute', inset: 0, opacity: feel}}>
        <div style={{position: 'absolute', left: 360, top: 380, width: 500, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.muted}}>protection<div style={{fontSize: 120, color: T.red}}>✕</div></div>
        <div style={{position: 'absolute', left: 1060, top: 380, width: 500, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text, opacity: ramp(f, P(L, 'e18', 0.5), P(L, 'e18', 0.65))}}>a feeling<div style={{fontSize: 120, color: T.gold}}>♥</div></div>
      </div>
      <Src at={A(L, 'e17', 10)} text="FTC Funeral Rule: no claims that caskets/vaults preserve remains indefinitely" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MARIA: the soft-blue casket
export const MariaPick: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const mx = 300 + ramp(f, 4, P(L, 'e19', 0.55), easeOut) * 540; const tag = ramp(f, A(L, 'e20', 0), A(L, 'e20', 14));
  const mem = io(f, P(L, 'e19', 0.7), A(L, 'e20', 4));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 700, 580, 1.15], [P(L, 'e19', 0.6), 1120, 600, 1.15], [d, 1160, 580, 1.25]]} dof={3} layers={[
        {depth: 0.15, node: <><Room wall="#4a3640" wall2="#261a22" floor="#3a2a2a" fy={760} wainscot="#3a2830" /><Beams x={200} o={0.2} n={5} /></>},
        {depth: 1, node: <><Svg>
          {[0, 1].map((i) => <g key={i}><rect x={200 + i * 420} y={720} width={380} height={26} fill="#2a1e1e" /><Casket x={390 + i * 420} y={720} s={0.58} c={P5.mahog} wood lid={1} trim={P5.brass} /></g>)}
          <rect x={1080} y={720} width={420} height={26} fill="#2a1e1e" /><Casket x={1290} y={720} s={0.64} c="#8fb4dc" lid={1} trim="#d8dde6" glow={1} />
          <Tag x={1440} y={800} text="$2,600" s={1.3 * easeOutBack(Math.min(1, tag)) + 0.001} rot={-6} />
        </Svg>
          <Person x={mx} y={980} s={0.52} look={MARIA} pose={mx > 800 ? 'point' : 'down'} mouth="flat" brow="worry" seed={10} /></>},
      ]} />
      <div style={{position: 'absolute', left: 1180, top: 160, width: 600, height: 300, borderRadius: 20, overflow: 'hidden', opacity: mem * 0.85, border: '3px solid rgba(255,255,255,0.6)', filter: 'sepia(0.4)'}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#b8d0e0,#e8dcc0)'}} />
        <svg width="600" height="300" style={{position: 'absolute'}}><Bus x={300} y={270} s={0.55} c="#8fb4dc" /></svg>
      </div>
      <Appear at={P(L, 'e20', 0.4)}><div style={{position: 'absolute', left: 110, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: 'rgba(238,242,247,0.55)', textDecoration: 'line-through', textShadow: '0 3px 16px rgba(0,0,0,0.9)'}}>“Is there anything cheaper?”</div></Appear>
      <Appear at={P(L, 'e20', 0.7)}><div style={{position: 'absolute', left: 110, top: 240, fontFamily: F.head, fontWeight: 800, fontSize: 34, color: '#e9899a'}}>…almost nobody asks.</div></Appear>
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {arrange: Arrange, receipt: ReceiptScene, total: Total, flow: Flow, costs: Costs, package: Package, showroom: Showroom, factory: Factory, compare: Compare, rule: Rule, gasket: Gasket, maria: MariaPick};
