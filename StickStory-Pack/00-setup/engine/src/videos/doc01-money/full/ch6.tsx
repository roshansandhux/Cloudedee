// Chapter 6 – The Cost of Going Home: remittances, cost, 1871 telegraph, hawala, the pattern.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, Kicker, Source, Illustrative} from '../../../doc/lib';
import {Cam, Appear, DarkBg, SepiaBg, Badge, Packet, Stream, BigStat, Stamp, Chip, Statement, Glass, HBar} from '../../../doc/kit';
import {FlatMap, CITIES, LonLat} from '../../../doc/Globe';
import {Person, PersonLook} from '../../../doc/Person';
import {BankIcon, Banknote, CardIcon} from '../../../doc/icons';
import {SP, A, B, EnvelopeGlyph, CoinGlyph, ShieldGlyph, PhoneGlyph} from './common';
import {ANA} from './ch3';

const ROUTES: [LonLat, LonLat][] = [
  [[-95.4, 29.8], [121, 14.6]], [[-118.2, 34], [-99.1, 19.4]], [[55.3, 25.2], [76.9, 8.5]], [[46.7, 24.7], [90.4, 23.8]], [[-0.13, 51.5], [3.4, 6.5]],
  [[2.35, 48.86], [-7.6, 33.6]], [[13.4, 52.5], [28.9, 41]], [[-74, 40.7], [-69.9, 18.5]], [[37.6, 55.75], [69.2, 41.3]], [[51.5, 25.3], [85.3, 27.7]],
  [[-79.4, 43.7], [72.9, 19.1]], [[103.8, 1.35], [106.8, -6.2]], [[-3.7, 40.4], [-74.1, 4.7]], [[139.7, 35.7], [105.8, 21]], [[18.4, -33.9], [31, -17.8]],
];

export const Remit: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const uses = ramp(f, A(L, 'f05', -6), A(L, 'f05', 10));
  const G = {fill: 'none', stroke: T.gold, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const icons: [React.ReactNode, string][] = [
    [<g {...G}><path d="M -60 -5 L 60 -5 Q 55 55 0 60 Q -55 55 -60 -5 Z" /><path d="M -30 -20 Q -20 -45 0 -30 Q 20 -50 35 -22" /></g>, 'Food'],
    [<g {...G}><path d="M 0 -40 L -70 -10 L 0 20 L 70 -10 Z" /><path d="M -40 5 L -40 40 Q 0 60 40 40 L 40 5" /><path d="M 70 -10 L 70 30" /></g>, 'School fees'],
    [<g {...G}><rect x={-55} y={-55} width={110} height={110} rx={18} /><path d="M 0 -30 L 0 30 M -30 0 L 30 0" strokeWidth={12} /></g>, 'Medicine'],
    [<g {...G}><path d="M -65 0 L 0 -55 L 65 0" /><path d="M -45 -15 L -45 55 L 45 55 L 45 -15" /><rect x={-14} y={15} width={28} height={40} /></g>, 'Rent'],
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,110" seed="rm" grid={false} />
      <Cam d={d} z={[1, 1.06]}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - uses}}>
          <FlatMap scale={300} focus={[20, 20]} at={[1060, 600]} o={0.9}
            arcs={ROUTES.map(([a, b], i) => ({from: a, to: b, p0: 0, p1: ramp(f, A(L, 'f02', 10 + i * 6), A(L, 'f02', 50 + i * 6)), color: i === 0 ? T.teal : T.gold, width: i === 0 ? 3.5 : 2.2, lift: 0.25}))} />
          <Person x={260} y={960} s={0.42} look={ANA} pose="phone" seed={1} o={1 - ramp(f, A(L, 'f02', 0), A(L, 'f02', 20))} />
          <Appear at={A(L, 'f01', 0)} out={A(L, 'f02', 30)}><div style={{position: 'absolute', left: 110, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>Ana isn't <span style={{color: T.gold}}>alone.</span></div></Appear>
          <Appear at={A(L, 'f02', 80)} out={A(L, 'f03', 0)}><div style={{position: 'absolute', left: 110, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>Remittances</div></Appear>
          <BigStat x={110} y={190} at={A(L, 'f03', 0)} kicker="2024 · to low & middle income countries" value={685} fmt={(v) => '$' + Math.round(v) + ' billion'} sub="recorded · the real number is higher" color={T.gold} size={96} w={900} />
          <Source text="World Bank / KNOMAD, Migration and Development Brief (2024 data)" o={ramp(f, A(L, 'f03', 20), A(L, 'f03', 40))} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: uses}}>
          <Kicker text="What the money pays for" x={110} y={150} />
          {icons.map(([e, t], i) => { const o = ramp(f, A(L, 'f05', 10 + i * 14), A(L, 'f05', 24 + i * 14), easeOut);
            return <div key={t} style={{position: 'absolute', left: 220 + i * 390, top: 380 + (1 - o) * 40, width: 300, textAlign: 'center', opacity: o}}>
              <div style={{width: 220, height: 220, margin: '0 auto', borderRadius: 999, background: 'rgba(242,184,75,0.1)', border: `3px solid ${T.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={180} height={180} viewBox="-90 -90 180 180">{e}</svg></div>
              <div style={{marginTop: 22, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>{t}</div></div>; })}
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const Cost: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const cut = ramp(f, A(L, 'f08', 0), A(L, 'f08', 30), easeOut);
  const bars = ramp(f, A(L, 'f09', -6), A(L, 'f09', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="90,40,50" seed="co" />
      <Cam d={d} z={[1.02, 1]}>
        <Kicker text="The price of sending" x={110} y={150} />
        <Appear at={A(L, 'f06', 0)}><div style={{position: 'absolute', left: 110, top: 194, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>Sending it is <span style={{color: T.red}}>expensive</span></div></Appear>
        <div style={{opacity: 1 - bars}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform="translate(620,600) scale(1.9)" opacity={ramp(f, A(L, 'f07', 0), A(L, 'f07', 14))}>
              <clipPath id="noteL"><rect x={-150} y={-80} width={281} height={160} /></clipPath>
              <clipPath id="noteR"><rect x={131} y={-80} width={40} height={160} /></clipPath>
              <g clipPath="url(#noteL)"><Banknote label="$200" w={300} /></g>
              <g clipPath="url(#noteR)" transform={`translate(${cut * 120},${cut * 60}) rotate(${cut * 18} 131 0)`} opacity={1 - ramp(f, A(L, 'f08', 70), A(L, 'f08', 100))}><Banknote label="$200" w={300} /></g>
            </g>
          </svg>
          <BigStat x={1140} y={330} at={A(L, 'f07', 20)} kicker="Global average · Q1 2025" value={6.49} fmt={(v) => v.toFixed(2) + '%'} sub="to send $200" color={T.gold} size={110} w={700} />
          <BigStat x={1140} y={620} at={A(L, 'f08', 10)} kicker="That's about" value={13} fmt={(v) => '$' + Math.round(v) + ' gone'} sub="on every $200" color={T.red} size={96} w={700} />
        </div>
        <div style={{opacity: bars}}>
          <HBar x={160} y={380} w={1100} frac={8.78 / 10} at={A(L, 'f09', 10)} label="Sub-Saharan Africa" value="8.78%" color={T.red} h={66} />
          <HBar x={160} y={540} w={1100} frac={6.49 / 10} at={A(L, 'f09', 30)} label="Global average" value="6.49%" color={T.gold} h={66} />
          <HBar x={160} y={700} w={1100} frac={3 / 10} at={A(L, 'f10', 10)} label="UN target by 2030 (SDG 10.c)" value="< 3%" color={T.green} h={66} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'f10', 30), A(L, 'f10', 50))}}>
            <line x1={160 + 330} y1={350} x2={160 + 330} y2={800} stroke={T.green} strokeWidth={3} strokeDasharray="8 8" />
          </svg>
          <Appear at={A(L, 'f10', 80)}><Chip x={160} y={860} text="The world isn't there yet" color={T.red} size={26} /></Appear>
        </div>
        <Source text="World Bank, Remittance Prices Worldwide, Q1 2025" o={ramp(f, A(L, 'f07', 20), A(L, 'f07', 40))} />
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 1871 telegraph
const OFFICE: PersonLook = {skin: '#e9c2a0', hair: 'side', hairColor: '#3a2a1c', outfit: 'vest', top: '#efe6d2', bottom: '#3b3226', accent: '#2b2333', mustache: true};
const VIC: PersonLook = {skin: '#d9a582', hair: 'bun', hairColor: '#4a3020', outfit: 'dress', top: '#5a3a5a', bottom: '#5a3a5a'};
const Office: React.FC<{x: number; label: string}> = ({x, label}) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-250} y={330} width={500} height={540} fill="#b89a6c" stroke="#2b2333" strokeWidth={6} />
    <rect x={-270} y={300} width={540} height={46} fill="#8a6f48" stroke="#2b2333" strokeWidth={6} />
    <rect x={-200} y={380} width={400} height={60} rx={6} fill="#2b2333" />
    <text y={422} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} letterSpacing={3} fill="#f3d9a6">{label}</text>
    <rect x={-200} y={480} width={150} height={150} fill="#e9d9b0" stroke="#2b2333" strokeWidth={5} />
    <rect x={50} y={480} width={150} height={150} fill="#e9d9b0" stroke="#2b2333" strokeWidth={5} />
    <rect x={-70} y={690} width={140} height={180} fill="#5a4128" stroke="#2b2333" strokeWidth={5} />
  </g>
);
export const Telegraph: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const t = ramp(f, A(L, 'f12', 40), A(L, 'f12', 140));
  const pole = (x: number) => <g key={x}><rect x={x - 6} y={300} width={12} height={480} fill="#5a4128" /><rect x={x - 40} y={310} width={80} height={10} fill="#5a4128" /></g>;
  return (
    <AbsoluteFill>
      <SepiaBg seed="tg" />
      <Cam d={d} z={[1.04, 1]}>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <rect x={0} y={870} width={1920} height={210} fill="#6d5034" />
          {[640, 960, 1280].map(pole)}
          <path d="M 520 316 Q 800 360 960 316 T 1400 316" fill="none" stroke="#2b2333" strokeWidth={3} />
          <Office x={300} label="WESTERN UNION · NY" />
          <Office x={1620} label="WESTERN UNION · CHICAGO" />
          {t > 0 && t < 1 && <g transform={`translate(${520 + 880 * t},${316 + Math.sin(t * Math.PI * 4) * 18 - 30})`}>
            <text textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={34} fill="#2b2333">·−·· −·−</text></g>}
        </svg>
        <Appear at={A(L, 'f11', 0)}><div style={{position: 'absolute', left: 110, top: 140, fontFamily: F.head, fontWeight: 900, fontSize: 84, color: '#2b2333', textShadow: '0 2px 0 rgba(255,240,210,0.6)'}}>1871</div></Appear>
        <Appear at={A(L, 'f11', 30)}><Chip x={110} y={250} text="Money by telegraph" color={T.gold} solid /></Appear>
        <Person x={470} y={960} s={0.38} look={VIC} pose="give" seed={2} o={ramp(f, A(L, 'f12', 0), A(L, 'f12', 14))} />
        <Person x={1440} y={960} s={0.38} look={OFFICE} pose="give" seed={3} flip o={ramp(f, A(L, 'f12', 120), A(L, 'f12', 140))} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <g transform="translate(560,830) scale(0.35)" opacity={ramp(f, A(L, 'f12', 10), A(L, 'f12', 20)) * (1 - ramp(f, A(L, 'f12', 40), A(L, 'f12', 50)))}><Banknote label="$" /></g>
          <g transform="translate(1360,830) scale(0.35)" opacity={ramp(f, A(L, 'f12', 140), A(L, 'f12', 150))}><Banknote label="$" /></g>
        </svg>
        <Appear at={A(L, 'f13', 20)}>
          <Glass x={560} y={540} w={800} accent={T.gold} style={{background: 'rgba(28,18,10,0.9)'}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#fbecd0', textAlign: 'center', lineHeight: 1.4}}>
              The cash didn't travel.<br /><span style={{color: T.gold}}>The message did.</span></div>
          </Glass>
        </Appear>
        <Source text="Western Union history · money transfer service introduced 1871" o={ramp(f, A(L, 'f11', 20), A(L, 'f11', 40))} />
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ hawala
const BROKER1: PersonLook = {skin: '#b47a52', hair: 'cap', hairColor: '#1d1612', outfit: 'robe', top: '#e9e1cf', accent: '#3fa7a0', beard: true};
const BROKER2: PersonLook = {skin: '#a86f4a', hair: 'short', hairColor: '#2a1d16', outfit: 'vest', top: '#e9e1cf', bottom: '#4a3a2a', accent: '#c46a2a', mustache: true, glasses: true};
const WORKER: PersonLook = {skin: '#9c6644', hair: 'short', hairColor: '#1d1612', outfit: 'shirt', top: '#e2a33a', bottom: '#3a4a6a'};
const FAMILY: PersonLook = {skin: '#a86f4a', hair: 'scarf', hairColor: '#1d1612', outfit: 'dress', top: '#3fa7a0', bottom: '#3fa7a0', accent: '#c25a6a'};
export const Hawala: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const led = ramp(f, A(L, 'f16', -4), A(L, 'f16', 12));
  const rows = [
    ['Mar 02', 'paid out for Ahmed', '+ 500'], ['Mar 05', 'paid out for Sara', '+ 300'], ['Mar 09', 'paid out for you', '− 450'], ['Apr 20', 'settled · rice shipment', '− 350'],
  ];
  return (
    <AbsoluteFill>
      <SepiaBg seed="hw" dark />
      <Cam d={d} z={[1.03, 1]}>
        <Appear at={A(L, 'f14', 0)}><div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 70, color: '#fbecd0', letterSpacing: 4}}>HAWALA</div></Appear>
        <Appear at={A(L, 'f14', 30)}><Chip x={110} y={250} text="Middle East · South Asia · Africa" color="#f3d9a6" /></Appear>
        <div style={{opacity: 1 - led * 0.75}}>
          <Person x={260} y={960} s={0.42} look={WORKER} pose="give" seed={1} o={ramp(f, A(L, 'f15', 0), A(L, 'f15', 14))} />
          <Person x={560} y={960} s={0.44} look={BROKER1} pose="hold" seed={2} flip o={ramp(f, A(L, 'f15', 0), A(L, 'f15', 14))} />
          <Person x={1380} y={960} s={0.44} look={BROKER2} pose="give" seed={3} o={ramp(f, A(L, 'f15', 40), A(L, 'f15', 54))} />
          <Person x={1660} y={960} s={0.42} look={FAMILY} pose="wave" mouth="grin" seed={4} flip o={ramp(f, A(L, 'f15', 60), A(L, 'f15', 74))} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <path d="M 640 560 Q 960 400 1300 560" fill="none" stroke="#f3d9a6" strokeWidth={3} strokeDasharray="10 12" opacity={ramp(f, A(L, 'f15', 30), A(L, 'f15', 44))} />
          </svg>
          <Appear at={A(L, 'f15', 40)}><Chip x={960} y={420} center text="a phone call · a code" color="#f3d9a6" /></Appear>
        </div>
        <div style={{opacity: led}}>
          <Glass x={560} y={330} w={800} accent={T.gold} title="Broker's notebook · running balance" style={{background: 'rgba(28,18,10,0.92)'}}>
            {rows.map((r, i) => <div key={i} style={{display: 'flex', fontFamily: F.mono, fontSize: 28, lineHeight: 1.8, opacity: ramp(f, A(L, 'f16', 20 + i * 24), A(L, 'f16', 30 + i * 24))}}>
              <span style={{width: 150, color: T.muted}}>{r[0]}</span><span style={{flex: 1, color: '#fbecd0'}}>{r[1]}</span><span style={{color: r[2][0] === '+' ? T.green : T.red}}>{r[2]}</span></div>)}
          </Glass>
          <Illustrative text="Illustrative entries" />
        </div>
        <Appear at={A(L, 'f17', 0)}><Chip x={360} y={760} text="trust · reputation" color={T.gold} size={26} /></Appear>
        <Appear at={A(L, 'f17', 40)}><Chip x={810} y={760} text="fast · cheap" color={T.green} size={26} /></Appear>
        <Appear at={A(L, 'f17', 90)}><Chip x={1120} y={760} text="hard for governments to see" color={T.red} size={26} /></Appear>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ the pattern
export const Pattern: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items: [string, React.ReactNode][] = [
    ['Hawala', <g key="h" fill="none" stroke={T.gold} strokeWidth={6} strokeLinejoin="round"><circle cx={-22} cy={0} r={22} /><circle cx={22} cy={0} r={22} /><path d="M -22 -22 Q 0 -40 22 -22" /></g>],
    ['Telegraph', <text key="t" textAnchor="middle" y={18} fontFamily={F.mono} fontWeight={700} fontSize={40} fill={T.gold}>·−·</text>],
    ['Correspondent banks', <g key="c" transform="scale(0.6)"><BankIcon color={T.gold} /></g>],
    ['Card networks', <g key="k" transform="scale(0.32)"><CardIcon w={300} /></g>],
  ];
  const q = ramp(f, A(L, 'f20', 0), A(L, 'f20', 14));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,90" seed="pt" />
      <Cam d={d} z={[1, 1.05]}>
        <div style={{opacity: 1 - q}}>
          {items.map(([t, ic], i) => { const o = ramp(f, A(L, 'f18', i * 22), A(L, 'f18', i * 22 + 14), easeOut); const x = 300 + i * 440;
            return <div key={t} style={{position: 'absolute', left: x - 170, top: 300 + (1 - o) * 30, width: 340, textAlign: 'center', opacity: o}}>
              <svg width={200} height={200} viewBox="-100 -100 200 200"><circle r={90} fill="rgba(242,184,75,0.08)" stroke={T.gold} strokeWidth={4} />{ic}</svg>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, marginTop: 10}}>{t}</div></div>; })}
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'f18', 100), A(L, 'f18', 120))}}>
            <path d="M 300 560 Q 960 700 1620 560" fill="none" stroke={T.cyan} strokeWidth={3} strokeDasharray="8 10" />
          </svg>
          <Statement text="Move the message now." at={A(L, 'f19', 0)} y={680} size={58} hi={['message']} hiColor={T.cyan} />
          <Statement text="Settle the debt later." at={A(L, 'f19', 40)} y={760} size={58} hi={['later.']} />
          <Statement text="Trust the people in between." at={A(L, 'f19', 80)} y={840} size={58} hi={['Trust']} hiColor={T.green} />
        </div>
        <div style={{opacity: q}}>
          <Statement text="What happens when that trust breaks?" at={A(L, 'f20', 30)} y={440} size={76} hi={['breaks?']} hiColor={T.red} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const SCENES6: Record<string, React.FC<SP>> = {remit: Remit, cost: Cost, telegraph: Telegraph, hawala: Hawala, pattern: Pattern};
