// Chapter 7 – When the Pipes Break: Bangladesh 2016 heist, the "fandation" typo, de-risking, Russia 2022.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, Kicker, Source, Illustrative, commas} from '../../../doc/lib';
import {Cam, Appear, DarkBg, Badge, Packet, BigStat, Stamp, Chip, Statement, Glass} from '../../../doc/kit';
import {FlatMap, LonLat} from '../../../doc/Globe';
import {BankIcon, TerminalIcon} from '../../../doc/icons';
import {SP, A, B, ColumnsGlyph, EnvelopeGlyph} from './common';

export const Heist: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const orders = ramp(f, A(L, 'g03', 30), A(L, 'g04', 80));
  const n = Math.floor(orders * 35);
  const cal = ramp(f, A(L, 'g05', -6), A(L, 'g05', 10));
  const pr = ramp(f, A(L, 'g06', -4), A(L, 'g06', 10));
  const DAYS = ['THU', 'FRI', 'SAT', 'SUN', 'MON'];
  return (
    <AbsoluteFill>
      <DarkBg tint="110,25,40" seed="hs" />
      <Cam d={d} z={[1.06, 1]}>
        <Appear at={A(L, 'g01', 0)}><div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>February 2016</div></Appear>
        <Appear at={A(L, 'g01', 30)}><Chip x={110} y={236} text="Dhaka, Bangladesh · Thursday night" color={T.red} /></Appear>
        <div style={{opacity: 1 - cal}}>
          <Badge x={380} y={580} r={100} color={T.gold} label="Bangladesh Bank" sub="central bank · Dhaka"><ColumnsGlyph /></Badge>
          <Badge x={1540} y={580} r={100} color={T.cyan} label="Federal Reserve Bank" sub="of New York · reserve account"><ColumnsGlyph color={T.cyan} /></Badge>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <line x1={500} y1={580} x2={1420} y2={580} stroke="rgba(111,214,255,0.35)" strokeWidth={3} strokeDasharray="8 10" opacity={ramp(f, A(L, 'g02', 0), A(L, 'g02', 20))} />
            {/* hacker */}
            <g transform="translate(380,370)" opacity={ramp(f, A(L, 'g03', 0), A(L, 'g03', 14))}>
              <circle r={44} fill="#11151f" stroke={T.red} strokeWidth={4} /><rect x={-30} y={-8} width={60} height={14} rx={7} fill={T.red} />
              <text y={-60} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={3} fill={T.red}>HACKERS INSIDE</text>
            </g>
            {Array.from({length: 35}).map((_, i) => { const a = A(L, 'g03', 40) + i * 6; const t = ramp(f, a, a + 50);
              return t > 0 && t < 1 ? <g key={i} transform={`translate(${500 + 920 * t},${580 - Math.sin(t * Math.PI) * (60 + (i % 5) * 25)}) scale(0.4)`}><EnvelopeGlyph color={T.red} fill="rgba(255,93,93,0.15)" /></g> : null; })}
          </svg>
          <BigStat x={760} y={720} at={A(L, 'g04', 0)} kicker="Payment orders" value={35} fmt={(v) => Math.round(v) + ' orders'} sub="worth nearly $1 billion (≈ $951M)" color={T.red} size={80} align="center" w={600} />
          <div style={{position: 'absolute', left: 860, top: 640, width: 200, textAlign: 'center', fontFamily: F.mono, fontSize: 22, color: T.red, opacity: f < A(L, 'g04', 0) && n > 0 ? 1 : 0}}>{n} / 35</div>
        </div>
        <div style={{opacity: cal * (1 - pr)}}>
          {DAYS.map((dd, i) => { const bd = i === 1 || i === 2, ny = i === 2 || i === 3;
            return <div key={dd} style={{position: 'absolute', left: 260 + i * 290, top: 380, width: 240, height: 300, borderRadius: 18, background: 'rgba(14,26,45,0.9)', border: '2px solid rgba(255,255,255,0.15)', opacity: ramp(f, A(L, 'g05', i * 8), A(L, 'g05', i * 8 + 10))}}>
              <div style={{background: T.red, borderRadius: '16px 16px 0 0', padding: 10, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#fff'}}>{dd}</div>
              <div style={{padding: 16, fontFamily: F.head, fontWeight: 800, fontSize: 20, lineHeight: 1.8}}>
                <div style={{color: bd ? T.gold : T.dim, opacity: ramp(f, A(L, 'g05', 40), A(L, 'g05', 54))}}>{bd ? 'DHAKA: CLOSED' : 'Dhaka: open'}</div>
                <div style={{color: ny ? T.cyan : T.dim, opacity: ramp(f, A(L, 'g05', 110), A(L, 'g05', 124))}}>{ny ? 'NEW YORK: CLOSED' : 'New York: open'}</div>
              </div></div>; })}
          <Appear at={A(L, 'g05', 140)}><Chip x={960} y={760} center text="Three days with someone always away" color={T.red} size={26} /></Appear>
        </div>
        <div style={{opacity: pr}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform="translate(960,600) scale(2)">
              <rect x={-120} y={-40} width={240} height={110} rx={14} fill="#2a3346" stroke="#55627a" strokeWidth={4} />
              <rect x={-80} y={-90} width={160} height={60} fill="#e9eef5" stroke="#55627a" strokeWidth={3} />
              <rect x={-80} y={40} width={160} height={40} fill="#e9eef5" stroke="#55627a" strokeWidth={3} />
              <circle cx={90} cy={-10} r={8} fill={T.red} opacity={f % 30 < 15 ? 1 : 0.3} />
            </g>
          </svg>
          <Stamp x={960} y={600} at={A(L, 'g06', 40)} text="Printer tampered" color={T.red} size={64} />
          <Appear at={A(L, 'g06', 10)}><Chip x={960} y={850} center text="no confirmations printed" color={T.muted} /></Appear>
        </div>
        <Source text="Reuters, NY Fed & Bangladesh Bank statements (2016)" o={ramp(f, A(L, 'g02', 10), A(L, 'g02', 30))} />
      </Cam>
    </AbsoluteFill>
  );
};

export const Typo: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sl = ramp(f, A(L, 'g08', -6), A(L, 'g08', 10)) * (1 - ramp(f, A(L, 'g10', -6), A(L, 'g10', 10)));
  const ph = ramp(f, A(L, 'g10', -6), A(L, 'g10', 10)) * (1 - ramp(f, A(L, 'g11', -6), A(L, 'g11', 10)));
  const end = ramp(f, A(L, 'g11', -6), A(L, 'g11', 10));
  const PH: LonLat = [121, 14.6], SL: LonLat = [79.86, 6.93], DH: LonLat = [90.4, 23.8], NY: LonLat = [-74, 40.7];
  return (
    <AbsoluteFill>
      <DarkBg tint="100,30,50" seed="ty" />
      <Cam d={d} z={[1, 1.04]}>
        <div style={{opacity: 1 - sl - ph - end}}>
          <Kicker text="The outcome" x={110} y={150} color={T.red} />
          {Array.from({length: 35}).map((_, i) => { const ok = i < 5; const o = ramp(f, A(L, 'g07', i * 2), A(L, 'g07', i * 2 + 8));
            return <div key={i} style={{position: 'absolute', left: 240 + (i % 7) * 210, top: 250 + Math.floor(i / 7) * 110, width: 170, height: 80, borderRadius: 12, opacity: o,
              background: ok ? 'rgba(255,93,93,0.25)' : 'rgba(14,26,45,0.9)', border: `2px solid ${ok ? T.red : 'rgba(255,255,255,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: F.head, fontWeight: 900, fontSize: 28, color: ok ? T.red : T.dim}}>{ok ? 'PAID' : (f > A(L, 'g07', 70) ? 'STOPPED' : '…')}</div>; })}
          <BigStat x={960} y={830} at={A(L, 'g07', 80)} value={101} fmt={(v) => '$' + Math.round(v) + ' million'} sub="5 orders went through" color={T.red} size={84} align="center" w={900} />
        </div>
        <div style={{opacity: sl}}>
          <Glass x={360} y={260} w={1200} accent={T.gold} title="Payment order · beneficiary">
            <div style={{fontFamily: F.mono, fontSize: 46, color: T.text}}>SHALIKA <span style={{background: f > A(L, 'g09', 0) ? 'rgba(255,93,93,0.35)' : 'transparent', color: f > A(L, 'g09', 0) ? T.red : T.text, padding: '0 6px'}}>FANDATION</span></div>
            <div style={{fontFamily: F.mono, fontSize: 30, color: T.muted, marginTop: 10}}>AMOUNT · USD 20,000,000 · to Sri Lanka</div>
          </Glass>
          <Appear at={A(L, 'g09', 20)} pop><div style={{position: 'absolute', left: 1180, top: 440, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.gold, transform: 'rotate(-6deg)'}}>FOUNDATION?</div></Appear>
          <Appear at={A(L, 'g09', 40)}><Chip x={360} y={600} text="A routing bank asked questions" color={T.cyan} size={26} /></Appear>
          <Stamp x={960} y={780} at={A(L, 'g09', 80)} text="$20M stopped" color={T.green} size={70} rot={-5} />
        </div>
        <div style={{opacity: ph}}>
          <FlatMap scale={620} focus={[40, 25]} at={[960, 560]} o={0.95}
            hubs={[{name: 'Manila', o: 1, color: T.red, size: 1.4}, {name: 'Dhaka', o: 1, color: T.gold}, {name: 'Colombo', o: 1, color: T.dim}]}
            arcs={[{from: NY, to: PH, p0: 0, p1: ramp(f, A(L, 'g10', 10), A(L, 'g10', 60)), color: T.red, width: 3.5, lift: 0.25}]} />
          <BigStat x={110} y={200} at={A(L, 'g10', 20)} kicker="To the Philippines" value={81} fmt={(v) => '$' + Math.round(v) + ' million'} sub="much of it vanished through casinos" color={T.red} size={90} w={760} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {Array.from({length: 8}).map((_, i) => { const t = ramp(f, A(L, 'g10', 70 + i * 6), A(L, 'g10', 110 + i * 6));
              return <g key={i} opacity={t > 0 ? 1 - t : 0} transform={`translate(${1500 + (i - 4) * 40 * t},${560 - 220 * t})`}><circle r={22} fill={[T.red, T.gold, T.cyan][i % 3]} stroke="#fff" strokeWidth={4} strokeDasharray="6 6" /></g>; })}
          </svg>
        </div>
        <div style={{opacity: end}}>
          <Badge x={960} y={380} r={100} color={T.green} label="Swift network" sub="not broken"><EnvelopeGlyph color={T.green} fill="rgba(69,217,138,0.12)" /></Badge>
          <Appear at={A(L, 'g11', 50)}><Chip x={960} y={590} center text="real bank · real credentials" color={T.gold} size={26} /></Appear>
          <Statement text="The system trusts the messages." at={A(L, 'g12', 30)} y={700} size={62} hi={['trusts']} />
          <Statement text="The weak point is whoever sends them." at={A(L, 'g12', 90)} y={790} size={50} hi={['weak']} hiColor={T.red} />
        </div>
        <Source text="Reuters; Bangladesh Bank; Philippine Senate inquiry (2016)" o={ramp(f, A(L, 'g07', 10), A(L, 'g07', 30))} />
      </Cam>
    </AbsoluteFill>
  );
};

export const Derisk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const chart = ramp(f, A(L, 'g14', -6), A(L, 'g14', 10)) * (1 - ramp(f, A(L, 'g15', -6), A(L, 'g15', 10)));
  const net = 1 - chart;
  const draw = ramp(f, A(L, 'g14', 20), A(L, 'g14', 140));
  const cut = ramp(f, A(L, 'g16', 0), A(L, 'g16', 80));
  const nodes = Array.from({length: 22}).map((_, i) => ({x: 300 + random('nx' + i) * 1320, y: 330 + random('ny' + i) * 520, small: i >= 16}));
  const hubs = [{x: 960, y: 560}, {x: 620, y: 470}, {x: 1300, y: 470}];
  const yrs = Array.from({length: 12}).map((_, i) => 2011 + i);
  const val = (i: number) => 100 - 30 * Math.pow(i / 11, 0.85);
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,100" seed="dr" />
      <Cam d={d} z={[1.02, 1]}>
        <Kicker text="De-risking" x={110} y={150} color={T.red} />
        <div style={{opacity: net}}>
          <Appear at={A(L, 'g13', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.text}}>Some relationships <span style={{color: T.red}}>aren't worth it</span></div></Appear>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {nodes.map((n, i) => { const h = hubs[i % 3]; const gone = n.small && random('cut' + i) < 0.9 ? cut : (random('c2' + i) < 0.3 ? cut : 0);
              return <g key={i}><line x1={h.x} y1={h.y} x2={n.x} y2={n.y} stroke={gone > 0.5 ? T.red : T.cyan} strokeWidth={3} opacity={(0.5 - gone * 0.45)} strokeDasharray={gone > 0.5 ? '6 8' : undefined} />
                <circle cx={n.x} cy={n.y} r={n.small ? 16 : 12} fill={n.small ? 'rgba(242,184,75,0.25)' : 'rgba(111,214,255,0.2)'} stroke={n.small ? T.gold : T.cyan} strokeWidth={3} opacity={1 - gone * 0.4} /></g>; })}
            {hubs.map((h, i) => <circle key={i} cx={h.x} cy={h.y} r={36} fill="rgba(111,214,255,0.15)" stroke={T.cyan} strokeWidth={5} />)}
          </svg>
          <Appear at={A(L, 'g15', 20)}><Chip x={110} y={290} text="hits small countries hardest" color={T.gold} size={26} /></Appear>
          <Appear at={A(L, 'g15b', 0)} out={A(L, 'g16', 0)}><Chip x={110} y={360} text="small profits · big compliance costs" color={T.cyan} /></Appear>
          <Appear at={A(L, 'g16', 40)}><Chip x={110} y={360} text="slower · pricier · sometimes it stops" color={T.red} /></Appear>
        </div>
        <div style={{opacity: chart}}>
          <div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.text}}>Correspondent relationships</div>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <line x1={240} y1={860} x2={1500} y2={860} stroke="rgba(255,255,255,0.25)" strokeWidth={2} />
            {yrs.map((y, i) => <text key={y} x={240 + i * 114} y={900} textAnchor="middle" fontFamily={F.mono} fontSize={20} fill={T.muted}>{y}</text>)}
            <path d={yrs.map((_, i) => `${i ? 'L' : 'M'} ${240 + i * 114} ${860 - val(i) * 4.6}`).join(' ')} fill="none" stroke={T.red} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2000" strokeDashoffset={2000 * (1 - draw)} />
            <circle cx={240 + 11 * 114 * draw} cy={860 - val(11 * draw) * 4.6} r={10} fill={T.red} />
          </svg>
          <BigStat x={1360} y={300} at={A(L, 'g14', 120)} value={30} fmt={(v) => '≈ −' + Math.round(v) + '%'} sub="2011 → 2022" color={T.red} size={110} w={520} />
          <Illustrative x={240} y={940} text="Index 2011 = 100 · curve shape simplified" />
          <Source text="BIS data, via RBA Bulletin (2023)" x={1000} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const EU7 = ['VTB', 'Otkritie', 'Novikombank', 'Promsvyazbank', 'Rossiya', 'Sovcombank', 'VEB'];
export const Russia: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const map = ramp(f, A(L, 'g18', -6), A(L, 'g18', 12));
  const tool = ramp(f, A(L, 'g20', -4), A(L, 'g20', 12));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,110" seed="ru" />
      <Cam d={d} z={[1, 1.05]}>
        <div style={{opacity: 1 - map}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <path d="M 200 560 L 1720 560" stroke="rgba(111,214,255,0.4)" strokeWidth={40} strokeLinecap="round" />
            <g transform={`translate(${960},560)`}><rect x={-18} y={-80} width={36} height={160} rx={8} fill={T.red} transform={`translate(0,${(1 - ramp(f, A(L, 'g17', 10), A(L, 'g17', 40), easeOut)) * -300})`} /></g>
          </svg>
          <Statement text="Pipes can be shut on purpose." at={A(L, 'g17', 0)} y={260} size={64} hi={['purpose.']} hiColor={T.red} />
        </div>
        <div style={{opacity: map * (1 - tool)}}>
          <FlatMap scale={720} focus={[28, 52]} at={[1180, 560]} o={0.95}
            hubs={[{name: 'Brussels', o: ramp(f, A(L, 'g19', 0), A(L, 'g19', 14)), color: T.gold, size: 1.5}, {name: 'Moscow', o: 1, color: T.red, label: 'Moscow'}]} />
          <Kicker text="March 2022" x={110} y={150} color={T.red} />
          <div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text, width: 760}}>EU: disconnect <span style={{color: T.red}}>7 Russian banks</span> from Swift</div>
          {EU7.map((b, i) => { const x = f > A(L, 'g18', 90 + i * 10);
            return <div key={b} style={{position: 'absolute', left: 110, top: 340 + i * 74, display: 'flex', alignItems: 'center', gap: 16, opacity: ramp(f, A(L, 'g18', 30 + i * 8), A(L, 'g18', 40 + i * 8))}}>
              <div style={{width: 40, height: 40, borderRadius: 99, border: `3px solid ${x ? T.red : T.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.red, fontFamily: F.head, fontWeight: 900, fontSize: 26}}>{x ? '✕' : ''}</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: x ? T.dim : T.text, textDecoration: x ? 'line-through' : 'none'}}>{b}</div></div>; })}
          <Appear at={A(L, 'g19', 20)}><Chip x={1000} y={880} text="Swift is based in Belgium → EU law" color={T.gold} size={24} /></Appear>
          <Source text="Council of the EU, Regulation 2022/345 (2 March 2022, effective 12 March)" />
        </div>
        <div style={{opacity: tool}}>
          <Statement text="A messaging network became a tool of foreign policy." at={A(L, 'g20', 10)} y={300} size={64} hi={['foreign', 'policy.']} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'g21', 20), A(L, 'g21', 40))}}>
            {[0, 1, 2, 3].map((i) => { const t = ramp(f, A(L, 'g21', 30 + i * 20), A(L, 'g21', 90 + i * 20));
              return <path key={i} d={`M ${300 + i * 380} 900 Q ${400 + i * 380} ${780} ${500 + i * 380} ${640}`} fill="none" stroke={[T.gold, T.green, T.cyan, T.teal][i]} strokeWidth={14} strokeLinecap="round" strokeDasharray="600" strokeDashoffset={600 * (1 - t)} />; })}
          </svg>
          <Appear at={A(L, 'g21', 40)}><Chip x={960} y={560} center text="new payment roads" color={T.gold} size={26} /></Appear>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const SCENES7: Record<string, React.FC<SP>> = {heist: Heist, typo: Typo, derisk: Derisk, russia: Russia};
