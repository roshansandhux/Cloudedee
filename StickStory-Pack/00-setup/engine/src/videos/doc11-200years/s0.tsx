// doc11 cold open + ch1 (The Oldest Person Who Ever Lived).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Motes, keys} from '../../doc/lib';
import {Cam, DarkBg, SepiaBg, Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Stars} from '../../doc/ice';
import {Polaroid} from '../short03-baby/Short';
import {Plane, Car} from '../../doc/ins';
import {INK, mix, sh, Elias, FAM, SCIENTIST, AgeHead, AgeDial, Cake, FutureCity, Body, Bowhead, Shark, DNA, Mirror, Pill, Pop, Micro, Cell} from '../../doc/life';
import {SP, A, B, P, Svg, Lower, Big, Src, io, Card, Ill, Sky} from './common';

const Night: React.FC<{c1?: string; c2?: string}> = ({c1 = '#0b1430', c2 = '#3a2650'}) => <><AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}} /><Stars n={140} o={0.7} h={520} /></>;

const CakeS: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const n = ramp(f, 0, P(L, 'k01', 0.85), (x) => x);
  return (
    <AbsoluteFill><Cam d={d} z={[1.35, 1.02]} y={[-40, 0]} origin="50% 70%">
      <Night /><Svg><FutureCity y={800} px={-f * 0.3} /><rect y={800} width={1920} height={280} fill="#1a1626" stroke={INK} strokeWidth={8} /><ellipse cx={960} cy={900} rx={820} ry={120} fill="rgba(255,190,90,0.14)" /><Cake x={960} y={1000} s={1.02} lit={0.12 + n * 0.9} /></Svg>
      <Motes n={50} color="255,200,120" seed="ck" speed={0.5} opacity={0.7} /></Cam>
      <Big at={P(L, 'k01', 0.6)} y={120} text="200" sub="Happy birthday" size={230} />
    </AbsoluteFill>);
};
const MirrorS: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const lid = keys(f, [[0, 0], [14, 0.1], [24, 0.35], [32, 0.12], [52, 1]]); const a = P(L, 'k02', 0.42); const m = ramp(f, a, a + 16);
  return (
    <AbsoluteFill>
      {m < 1 && <AbsoluteFill style={{opacity: 1 - m}}><Cam d={a + 16} z={[1.12, 1.3]}><AbsoluteFill style={{background: 'linear-gradient(180deg,#22304f,#6b5a6a)'}} /><Svg><rect x={420} y={90} width={1080} height={640} rx={40} fill="#f7c58e" stroke={INK} strokeWidth={14} /><clipPath id="wnd"><rect x={428} y={98} width={1064} height={624} rx={34} /></clipPath><g clipPath="url(#wnd)"><rect x={420} y={90} width={1080} height={640} fill="#f3b987" /><circle cx={960} cy={440} r={90} fill="#fff0cf" /><FutureCity y={730} night={0} px={-f} /></g><path d="M 960 90 V 730" stroke={INK} strokeWidth={10} />
        <path d="M 200 1080 Q 260 820 960 810 Q 1660 820 1720 1080 Z" fill="#d9e6ea" stroke={INK} strokeWidth={10} /><path d="M 560 1080 Q 600 900 640 826 M 1360 1080 Q 1330 900 1280 826" stroke="rgba(0,0,0,0.15)" strokeWidth={8} fill="none" /></Svg></Cam>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${(1 - lid) * 54}%`, background: '#05060a', borderRadius: '0 0 50% 50%'}} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${(1 - lid) * 54}%`, background: '#05060a', borderRadius: '50% 50% 0 0'}} /></AbsoluteFill>}
      {m > 0 && <AbsoluteFill style={{opacity: m}}><AbsoluteFill style={{background: 'linear-gradient(180deg,#24404a,#142730)'}} /><Cam d={d} z={[1, 1.16]} origin="50% 45%"><Svg>{Array.from({length: 60}).map((_, i) => <rect key={i} x={(i % 12) * 164 - 20} y={Math.floor(i / 12) * 220 - 10} width={156} height={212} rx={8} fill={i % 7 === 0 ? '#2f5560' : '#2a4a54'} />)}
        <rect x={420} y={960} width={1080} height={160} rx={24} fill="#e4e9ea" stroke={INK} strokeWidth={10} /><Mirror x={960} y={520} s={1.12} glow={1}><AgeHead x={0} y={30 + (1 - ramp(f, a, a + 26, easeOut)) * 420} s={1.02} age={50} mood={f > P(L, 'k02', 0.78) ? 'o' : 'flat'} top="#7f94b8" /></Mirror></Svg></Cam></AbsoluteFill>}
      <Pill x={420} y={330} text="BIRTHDAYS: 200" o={io(f, P(L, 'k02', 0.68))} size={40} c={T.teal} /><Pill x={1500} y={330} text="FACE: ABOUT 50" o={io(f, P(L, 'k02', 0.85))} size={40} />
    </AbsoluteFill>);
};
const Memories: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const at = [0.02, 0.26, 0.4, 0.51].map((q) => P(L, 'k03', q)); const end = P(L, 'k03', 0.66);
  const g = ramp(f, end, end + 40); const it: [number, number, number, string, React.ReactNode][] = [
    [400, 460, -7, 'Childhood', <><rect x={-300} y={-330} width={600} height={600} fill="#a9d8ee" /><rect x={-300} y={120} width={600} height={150} fill="#7dbb6a" /><g transform={`translate(${Math.sin(f / 20) * 14},0)`}><path d="M 130 -330 L 130 -120" stroke={INK} strokeWidth={6} /><circle cx={130} cy={-170} r={62} fill="#e4576b" stroke={INK} strokeWidth={8} /></g><AgeHead x={-40} y={40} s={0.85} age={3} mood="grin" top="#f2b84b" /></>],
    [780, 500, 4, 'First day of school', <><rect x={-300} y={-330} width={600} height={600} fill="#2f5a48" /><text x={-270} y={-220} fontSize={90} fontWeight={900} fill="#e8f2ea" fontFamily="Montserrat">A B C</text><AgeHead x={20} y={30} s={0.85} age={7} top="#e4576b" /><path d="M -110 268 Q -130 200 -96 196 M 150 268 Q 170 200 136 196" stroke="#3c78c8" strokeWidth={34} fill="none" /></>],
    [1150, 450, -4, 'First job', <><rect x={-300} y={-330} width={600} height={600} fill="#f0c98e" />{[0, 1, 2].map((i) => <rect key={i} x={-280 + i * 200} y={-300} width={170} height={190} fill="#8a5a34" stroke={INK} strokeWidth={6} />)}<AgeHead x={0} y={40} s={0.85} age={22} mood="grin" top="#38a3a5" /><path d="M -170 -92 Q -160 -230 0 -232 Q 160 -230 170 -92 L 250 -84 L 170 -70 Z" fill="#e4576b" stroke={INK} strokeWidth={9} /></>],
    [1530, 510, 7, 'First love', <><rect x={-300} y={-330} width={600} height={600} fill="#f3a9a0" /><circle cx={0} cy={-90} r={130} fill="#fff0cf" /><AgeHead x={-130} y={70} s={0.62} age={20} gaze={[1, 0]} /><AgeHead x={140} y={80} s={0.6} age={20} gaze={[-1, 0]} long hairC="#a5482e" skinC="#f3c6a5" top="#f2b84b" /><path d={`M 0 ${-150 + Math.sin(f / 9) * 6} c -60 -50 -46 -96 -14 -92 q 12 2 14 18 q 4 -18 18 -18 c 30 0 34 46 -18 92 Z`} fill="#e23b4e" stroke={INK} strokeWidth={7} /></>]];
  return (
    <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #4a3648, #120d18 80%)'}} /><Motes n={50} color="255,214,160" seed="me" opacity={0.7} />
      <Cam d={d} z={[1, 1.07]} y={[0, -14]}>{it.map(([x, y, r, lb, ch], i) => { const t = ramp(f, at[i], at[i] + 18, easeOutBack); return t > 0 && <div key={i} style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - t) * -1000 + Math.sin(f / 30 + i) * 8}px)`}}><Polaroid x={x} y={y} w={410} rot={r + (1 - t) * 20} label={lb} gray={g} o={1 - g * 0.35}>{ch}</Polaroid></div>; })}</Cam>
      <Big at={end + 4} y={820} text="150+ YEARS AGO" size={100} />
    </AbsoluteFill>);
};
const Timelapse: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = clamp01(f / (d - 30)); const yr = Math.round(2026 + 200 * p); const day = (Math.sin(f / 7) + 1) / 2; const fam = P(L, 'k04', 0.02);
  const items = [[0.34, '#c0392b', 'PHONE BOOTH'], [0.45, '#6a6a78', 'TELEVISION'], [0.56, '#1b2230', 'SMARTPHONE'], [0.78, '#38d1c2', '???']] as [number, string, string][];
  return (
    <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(180deg, ${mix('#16223f', '#4d8fc0', day * (1 - p))}, ${mix('#6a4a5e', '#f3cfa6', day)})`}} />
      <Svg><circle cx={200 + ((f * 11) % 1700)} cy={440 - Math.sin((((f * 11) % 1700) / 1700) * Math.PI) * 130} r={42} fill={day > 0.5 ? '#ffe9a8' : '#dfe6f2'} />
        <g opacity={1 - ramp(p, 0.25, 0.7)}>{Array.from({length: 12}).map((_, i) => { const h = 150 + random('ol' + i) * 160; return <g key={i} transform={`translate(${i * 170 - 40},800)`}><rect y={-h} width={150} height={h} fill={['#a8604a', '#8a7a5a', '#6a7a8a'][i % 3]} stroke={INK} strokeWidth={7} /><path d={`M -10 ${-h} L 75 ${-h - 60} L 160 ${-h} Z`} fill="#4a3a3a" stroke={INK} strokeWidth={7} />{[0, 1, 2, 3].map((k) => <rect key={k} x={26 + (k % 2) * 60} y={-h + 30 + Math.floor(k / 2) * 60} width={34} height={40} fill="#ffe2a0" stroke={INK} strokeWidth={4} />)}</g>; })}</g>
        <g opacity={ramp(p, 0.3, 0.8)}><g transform={`translate(0,${(1 - ramp(p, 0.3, 0.85)) * 260})`}><FutureCity y={800} px={-f} /></g></g>
        <rect y={800} width={1920} height={280} fill={mix('#6a5a4a', '#1c2436', p)} stroke={INK} strokeWidth={8} />
        {items.map(([q, c, lb], i) => { const a = P(L, 'k04', q), t = ramp(f, a, a + 12, easeOutBack), o = i < 3 ? 1 - ramp(f, a + 50, a + 80) : 1; return t > 0 && o > 0 && <g key={i} transform={`translate(${460 + i * 330},${800 - (1 - o) * 60}) scale(${t})`} opacity={o}>
          {i === 0 && <><rect x={-60} y={-250} width={120} height={250} fill={c} stroke={INK} strokeWidth={9} /><rect x={-40} y={-200} width={80} height={150} fill="#bfe6f5" stroke={INK} strokeWidth={6} /></>}
          {i === 1 && <><path d="M -40 -170 L -70 -240 M 40 -170 L 70 -240" stroke={INK} strokeWidth={9} /><rect x={-100} y={-170} width={200} height={150} rx={16} fill="#8a5a34" stroke={INK} strokeWidth={9} /><rect x={-80} y={-150} width={130} height={110} rx={20} fill={Math.sin(f) > 0 ? '#9fd0e0' : '#c9e6ee'} stroke={INK} strokeWidth={6} /></>}
          {i === 2 && <><rect x={-60} y={-230} width={120} height={225} rx={20} fill={c} stroke={INK} strokeWidth={9} /><rect x={-48} y={-208} width={96} height={180} rx={8} fill="#6fd6ff" /></>}
          {i === 3 && <><ellipse cx={0} cy={-6} rx={90} ry={16} fill={c} opacity={0.6} /><g transform={`translate(0,${-140 + Math.sin(f / 9) * 10}) rotate(${f * 2})`}><path d="M 0 -80 L 70 0 L 0 80 L -70 0 Z" fill="rgba(56,209,194,0.35)" stroke={c} strokeWidth={6} /><path d="M -70 0 L 70 0 M 0 -80 L 0 80" stroke={c} strokeWidth={4} /></g></>}
          <text y={44} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">{lb}</text></g>; })}</Svg>
      {f < P(L, 'k04', 0.34) && [0, 1, 2, 3, 4, 5].map((i) => { const a = fam + i * 13; const t = ramp(f, a, a + 10), o = 1 - ramp(f, a + 26, a + 50); return t > 0 && o > 0 && <Person key={i} x={300 + i * 260} y={1000 - (1 - o) * 50} s={0.5} look={FAM[i]} o={t * o} pose={i % 2 ? 'wave' : 'down'} seed={i} />; })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.text, textShadow: '0 6px 40px rgba(0,0,0,0.6)', fontVariantNumeric: 'tabular-nums'}}>{yr}</div>
      <Ill text="Imagined future" />
    </AbsoluteFill>);
};
const Careers: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const st = [0.16, 0.3, 0.38, 0.5, 0.62].map((q) => P(L, 'k05', q)); const i = f < st[0] ? 0 : f < st[1] ? 1 : f < st[2] ? 2 : f < st[3] ? 3 : f < st[4] ? 4 : 5; const t0 = i === 0 ? 0 : st[i - 1]; const t = ramp(f, t0, t0 + 10, easeOutBack);
  const J = [['STUDENT', '#4a78c2', '#1d3050'], ['DOCTOR', '#38a3a5', '#123a40'], ['RETIRED', '#f2b84b', '#5a4420'], ['ASTRONAUT', '#8fb7e8', '#0a1030'], ['RETIRED. AGAIN.', '#f2b84b', '#5a3a2a'], ['CHEF', '#e4576b', '#4a1a26']][i]; const look = [{}, {outfit: 'scrubs', top: '#38a3a5'}, {outfit: 'shirt', top: '#e8a23c', glasses: true}, {outfit: 'suit', top: '#eef2f7', bottom: '#dfe6ee', accent: '#e4576b'}, {outfit: 'robe', top: '#c98a5a', bottom: '#b47a4a'}, {outfit: 'suit', top: '#ffffff', accent: '#e4576b'}][i];
  const bar = P(L, 'k05', 0.72);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, ${J[1]}, ${J[2]} 75%)`}}>{i === 3 && <Stars n={260} o={1} h={1080} />}
      <Svg>{Array.from({length: 18}).map((_, k) => <path key={k} d={`M 960 560 L ${960 + Math.cos(k * 0.349 + f / 160) * 1500} ${560 + Math.sin(k * 0.349 + f / 160) * 1500} L ${960 + Math.cos(k * 0.349 + 0.16 + f / 160) * 1500} ${560 + Math.sin(k * 0.349 + 0.16 + f / 160) * 1500} Z`} fill="#fff" opacity={i === 3 ? 0 : 0.05} />)}</Svg>
      <Person x={960} y={960 + (i === 3 ? Math.sin(f / 14) * 16 - 20 : 0)} s={0.72 * (0.8 + 0.2 * t)} look={{skin: '#dba57e', hair: 'side', hairColor: '#4a3226', ...(look as object)}} pose={(['down', 'hold', 'wave', 'wave', 'hips', 'give'] as const)[i]} mouth={i === 5 ? 'grin' : 'smile'}
        prop={i === 1 ? <rect x={-60} y={-70} width={120} height={140} rx={8} fill="#f4ead6" stroke={INK} strokeWidth={10} /> : i === 5 ? <g><ellipse cx={20} cy={0} rx={90} ry={20} fill="#4a4f5a" stroke={INK} strokeWidth={9} /><path d={`M -40 -10 q 60 ${-90 - Math.sin(f / 4) * 30} 120 0`} fill="#f2b84b" stroke={INK} strokeWidth={8} /></g> : undefined} />
      <Svg>{i === 3 && <g transform={`translate(953,${366 + Math.sin(f / 14) * 16})`}><circle r={190} fill="rgba(170,220,255,0.18)" stroke="#eef2f7" strokeWidth={20} /><path d="M -120 -90 Q -60 -150 20 -150" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} /></g>}{i === 5 && <g transform="translate(950,215)"><path d="M -110 40 L -96 -30 C -180 -60 -130 -150 -60 -120 C -30 -180 60 -170 70 -120 C 140 -140 170 -50 96 -30 L 110 40 Z" fill="#fff" stroke={INK} strokeWidth={10} /></g>}
        {f > bar - 10 && <g opacity={ramp(f, bar - 10, bar + 8)}><rect x={210} y={985} width={1500} height={44} rx={22} fill="rgba(5,8,15,0.75)" stroke="#fff" strokeWidth={3} />{[['#4a78c2', 0, 22], ['#38a3a5', 22, 40], ['#f2b84b', 62, 14], ['#8fb7e8', 76, 34], ['#f2b84b', 110, 14], ['#e4576b', 124, 30]].map(([c, a, w], k) => <rect key={k} x={214 + (a as number) * 7.46} y={989} width={(w as number) * 7.46 * ramp(f, bar + k * 4, bar + k * 4 + 12)} height={36} fill={c as string} />)}<text x={1520} y={1016} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff" opacity={ramp(f, bar + 30, bar + 42)}>DECADES LEFT</text></g>}</Svg>
      <div style={{position: 'absolute', left: 130, width: 560, top: 440, fontFamily: F.head, fontWeight: 900, fontSize: 82, lineHeight: 1.05, color: '#fff', transform: `translateX(${(1 - t) * -80}px)`, textShadow: '0 6px 26px rgba(0,0,0,0.5)'}}>{J[0]}</div>
    </AbsoluteFill>);
};
const Compare: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const yr = ramp(f, P(L, 'k06', 0.12), P(L, 'k06', 0.98), (x) => x) * 392; const h = Math.min(122, yr), w = Math.min(211, yr), s = Math.min(392, yr); const k = 2.75; const z = ramp(f, A(L, 'k07', -6), A(L, 'k07', 24));
  const Row = (y: number, v: number, c: string, lb: string, tail: string) => <g><rect x={470} y={y - 34} width={392 * k} height={68} rx={34} fill="rgba(255,255,255,0.07)" /><rect x={470} y={y - 34} width={Math.max(1, v * k)} height={68} rx={34} fill={c} /><text x={490 + v * k} y={y + 16} fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#fff">{Math.round(v)}{tail}</text><text x={470} y={y - 52} fontFamily="Montserrat" fontWeight={800} fontSize={28} fill={T.muted}>{lb}</text></g>;
  return (
    <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(180deg,#0d3a55,#03101c)'}} /><Motes n={60} color="180,230,255" seed="cm" opacity={0.5} />
      <AbsoluteFill style={{transform: `scale(${1 + z * 0.7}) translate(${z * 120}px,${z * 170}px)`, transformOrigin: '40% 25%'}}><Svg>
        <g opacity={1}>{Row(300, h, '#f2b84b', 'HUMAN · OLDEST VERIFIED', yr >= 122 ? '' : '')}<AgeHead x={270} y={280} s={0.42} age={20 + h * 0.8} /></g>
        <g opacity={1 - z}>{Row(560, w, '#6fd6ff', 'BOWHEAD WHALE', yr >= 211 ? '+' : '')}<Bowhead x={260} y={560} s={0.3} flip />{Row(820, s, '#45d98a', 'GREENLAND SHARK · ESTIMATE', yr >= 390 ? '?' : '')}<Shark x={250} y={820} s={0.36} flip /></g>
        {z > 0 && <g opacity={z}><path d={`M ${470 + 123 * k} 190 V 420`} stroke={T.red} strokeWidth={8} strokeDasharray="18 12" /><text x={490 + 123 * k + 120} y={260} fontFamily="Montserrat" fontWeight={900} fontSize={50} fill={T.red}>123</text><text x={490 + 123 * k + 120} y={296} fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#fff">NOBODY. EVER.</text></g>}</Svg></AbsoluteFill>
      <Statement text="Some animals live more than 200 years" at={P(L, 'k06', 0.28)} out={P(L, 'k06', 0.95)} y={130} size={54} hi={['200', 'years']} />
      {z > 0 && <Src text="Guinness World Records; Nielsen et al. 2016, Science; Nature 2025" at={A(L, 'k07')} />}
      {z <= 0 && <Src text="Nielsen et al. 2016, Science; Firsanov et al. 2025, Nature" at={P(L, 'k06', 0.5)} />}
    </AbsoluteFill>);
};
const Medic: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a = [0.0, 0.22, 0.42].map((q) => P(L, 'k08', q)); const e = P(L, 'k08', 0.7); const z = ramp(f, e, e + 18); const sw = ramp(f, a[0] + 14, a[0] + 44);
  const pan = (i: number, lb: string, ch: React.ReactNode, bg: string) => { const t = ramp(f, a[i], a[i] + 14, easeOutBack); return <g key={i} transform={`translate(${340 + i * 620},${520 + (1 - t) * 700}) scale(${1 - z * 0.2})`} opacity={1 - z}><clipPath id={'mp' + i}><rect x={-280} y={-330} width={560} height={660} rx={34} /></clipPath><rect x={-280} y={-330} width={560} height={660} rx={34} fill={bg} /><g clipPath={`url(#mp${i})`}>{ch}</g><rect x={-280} y={-330} width={560} height={660} rx={34} fill="none" stroke={T.teal} strokeWidth={6} /><rect x={-230} y={250} width={460} height={56} rx={28} fill="#0a1322" /><text y={288} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff">{lb}</text></g>; };
  const heart = (c: string) => <path d="M 0 90 C -110 10 -96 -76 -34 -70 C -8 -70 0 -46 4 -38 C 16 -70 92 -82 92 -12 C 92 36 42 66 0 90 Z M 0 -56 q -4 -50 38 -54 M 24 -60 q 16 -22 42 -12" fill={c} stroke={INK} strokeWidth={10} strokeLinejoin="round" />;
  return (
    <AbsoluteFill><DarkBg tint="16,80,90" seed="md" /><Svg>
      {pan(0, 'REPLACE AN ORGAN', <><Body x={0} y={760} s={1.1} hi={['heart']} bones={0.2} /><g transform={`translate(${-180 * sw - 0 + 22},${90 - 120 * sw}) scale(0.7)`} opacity={1 - sw}>{heart('#7a6a68')}</g><g transform={`translate(${22 + (1 - sw) * 200},${88 - (1 - sw) * 160}) scale(0.75)`}>{heart('#e23b4e')}</g></>, '#0f2a38')}
      {pan(1, 'OPERATE ON A BEATING HEART', <><circle r={250} fill="#7a2a30" opacity={0.5} /><g transform={`scale(${1.7 + 0.14 * Math.max(0, Math.sin(f / 4))})`}>{heart('#e23b4e')}</g>{[-1, 1].map((k) => <g key={k} transform={`translate(${k * (150 + Math.sin(f / 10) * 14)},${-150 + Math.sin(f / 8) * 12}) rotate(${k * 38})`}><rect x={-10} y={-260} width={20} height={250} rx={8} fill="#cfd6de" stroke={INK} strokeWidth={6} /><path d="M -10 -14 L 0 40 L 10 -14 Z" fill="#eef2f7" stroke={INK} strokeWidth={5} /></g>)}</>, '#2a1420')}
      {pan(2, 'READ YOUR DNA', <><DNA x={-330} y={-60} w={660} amp={100} n={20} /><rect x={-280 + ((f * 5) % 560)} y={-200} width={8} height={290} fill="#c9fff6" /><text x={-250} y={170} fontFamily="monospace" fontWeight={700} fontSize={40} fill={T.teal}>{'GATTACAGGCTTAACGT'.slice(0, Math.floor((f - a[2]) / 2) % 18)}</text></>, '#14203a')}
      {z > 0 && <g opacity={z}><AgeHead x={960} y={470} s={1.35} age={25 + ramp(f, e + 6, d - 10, (x) => x) * 65} mood="flat" /></g>}</Svg>
      {z > 0 && <><AgeDial x={1420} y={330} age={25 + ramp(f, e + 6, d - 10, (x) => x) * 65} o={z} w={360} /><Lower at={e + 16} kicker="Still unsolved" text="We can't stop growing old" color={T.red} /></>}
    </AbsoluteFill>);
};
const Why: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const c = P(L, 'k09', 0.66), e = A(L, 'k10', -8); const m = ramp(f, c, c + 16); const z = ramp(f, e, d); const beat = ramp(f, P(L, 'k09', 0.12), P(L, 'k09', 0.6));
  return (
    <AbsoluteFill><DarkBg tint="40,30,90" seed="wy" />
      <AbsoluteFill style={{opacity: 1 - m, transform: `scale(${1 + beat * 0.5})`, transformOrigin: '50% 40%'}}><Svg><Body x={960} y={1060} s={0.98} health={{heart: 0.8, brain: 0.8}} bones={0.5} beat={1.4} scan={(f / 70) % 1} />{Array.from({length: 12}).map((_, i) => { const a = i * 0.52 + f / 120; return <Cell key={i} x={960 + Math.cos(a) * (430 + (i % 3) * 90)} y={520 + Math.sin(a) * 300} r={22 + (i % 4) * 9} kind={(['ok', 'hurt', 'zombie', 'stem'] as const)[i % 4]} seed={i} o={ramp(f, 20 + i * 6, 40 + i * 6)} />; })}</Svg></AbsoluteFill>
      <Big at={2} out={P(L, 'k09', 0.2)} y={400} text="WHY?" size={300} />
      <Pill x={420} y={420} text="YOU: TODAY" o={io(f, P(L, 'k09', 0.2), c)} c={T.teal} size={42} /><Pill x={1500} y={420} text="YOU: AGE 200" o={io(f, P(L, 'k09', 0.42), c)} size={42} />
      {m > 0 && <AbsoluteFill style={{opacity: m, transform: `scale(${1 + z * 2.4})`, transformOrigin: '50% 58%'}}><Night c1="#0a1230" c2="#2c3660" /><Svg>{Array.from({length: 96}).map((_, i) => { const x = 60 + (i % 16) * 120 + (Math.floor(i / 16) % 2) * 50, y = 420 + Math.floor(i / 16) * 118; const me = i === 40; const pop = ramp(f, c + (i % 16) * 1.5, c + 14 + (i % 16) * 1.5); return <g key={i} transform={`translate(${x},${y})`} opacity={(me ? 1 : 0.35) * pop}>{me && <circle cy={-40} r={92 + 8 * Math.sin(f / 7)} fill={T.gold} opacity={0.25} />}<circle cy={-64} r={26} fill={me ? T.gold : '#8fa4c8'} stroke={INK} strokeWidth={5} /><path d="M -38 24 Q -38 -34 0 -34 Q 38 -34 38 24 Z" fill={me ? T.gold : '#8fa4c8'} stroke={INK} strokeWidth={5} /></g>; })}</Svg></AbsoluteFill>}
      <Statement text="Is the first 200-year-old already alive?" at={c + 10} out={e} y={150} size={66} hi={['200-year-old', 'alive']} />
      <Statement text="Let's find out." at={e + 8} y={450} size={110} hi={['out']} />
    </AbsoluteFill>);
};
// ------------------------------------------------------------------ CH1
const Eiffel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke="#3a2c20" strokeWidth={12} strokeLinejoin="round"><path d="M -110 0 Q -30 -180 -10 -440 L 10 -440 Q 30 -180 110 0 M -60 0 Q 0 -90 60 0" /><path d="M -76 -80 H 76 M -44 -190 H 44 M -20 -330 H 20 M -76 -80 L 44 -190 M 76 -80 L -44 -190 M -44 -190 L 20 -330 M 44 -190 L -20 -330" strokeWidth={8} /></g>;
const Jeanne: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const x2 = A(L, 'a02', -6); const q = [0.02, 0.36, 0.58].map((k) => P(L, 'a02', k));
  return (
    <AbsoluteFill><SepiaBg seed="je" /><Cam d={d} z={[1.02, 1.12]} x={[20, -30]}><Svg o={0.95}>{Array.from({length: 9}).map((_, i) => { const h = 190 + random('ar' + i) * 150; return <g key={i} transform={`translate(${i * 230 - 60},880)`}><rect y={-h} width={214} height={h} fill={['#c9a36e', '#d8b888', '#b98f5e'][i % 3]} stroke="#3a2c20" strokeWidth={7} /><path d={`M -10 ${-h} L 107 ${-h - 60} L 224 ${-h} Z`} fill="#a05a3a" stroke="#3a2c20" strokeWidth={7} />{[0, 1, 2].map((k) => <rect key={k} x={26 + k * 62} y={-h + 44} width={38} height={58} fill="#5a4632" stroke="#3a2c20" strokeWidth={5} />)}<rect x={80} y={-90} width={54} height={90} fill="#6a4a30" stroke="#3a2c20" strokeWidth={5} /></g>; })}
      <rect y={880} width={1920} height={200} fill="#b9976a" stroke="#3a2c20" strokeWidth={7} /><g transform={`translate(${340 + f * 1.1},930)`}><path d="M -90 -60 H 60 V -20 H -90 Z" fill="#6a4a30" stroke="#3a2c20" strokeWidth={7} />{[-60, 36].map((w) => <g key={w} transform={`translate(${w},0) rotate(${f * 3})`}><circle r={32} fill="none" stroke="#3a2c20" strokeWidth={8} /><path d="M -32 0 H 32 M 0 -32 V 32" stroke="#3a2c20" strokeWidth={5} /></g>)}</g></Svg></Cam>
      <AbsoluteFill style={{opacity: 1 - ramp(f, x2, x2 + 12)}}><Svg><g transform="translate(1330,1010)"><ellipse rx={90} ry={14} fill="rgba(0,0,0,0.3)" /><path d="M -80 0 L -46 -190 Q 0 -216 46 -190 L 80 0 Z" fill="#3a2c20" /><circle cy={-260} r={62} fill="#3a2c20" /><path d="M -86 -278 Q 0 -390 86 -278 Q 0 -262 -86 -278 Z" fill="#3a2c20" /><path d={`M 56 -170 Q 120 -${200 + Math.sin(f / 8) * 20} 130 -270`} stroke="#3a2c20" strokeWidth={24} fill="none" strokeLinecap="round" /></g></Svg>
        <Card x={150} y={250} w={760} at={12} kicker="Arles, France" title="February 21, 1875" color="#d9b46a"><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 74, color: T.gold}}>Jeanne Calment</div></Card></AbsoluteFill>
      {['NO EIFFEL TOWER', 'NO AIRPLANES', 'NO CARS'].map((t, i) => { const o = ramp(f, q[i], q[i] + 12, easeOutBack), xx = 400 + i * 560; return o > 0 && <AbsoluteFill key={i} style={{opacity: clamp01(o)}}><Svg><g transform={`translate(${xx},560) scale(${o})`}><rect x={-235} y={-330} width={470} height={640} rx={20} fill="#efe0c0" stroke="#3a2c20" strokeWidth={9} />{i === 0 ? <Eiffel x={0} y={190} s={1.05} /> : i === 1 ? <g filter="sepia(1)"><Plane x={0} y={-20} s={1.1} rot={-14} c="#c9a876" /></g> : <g><Car x={0} y={70} s={0.95} c="#a8754a" /></g>}<g opacity={ramp(f, q[i] + 12, q[i] + 18)}><path d="M -170 -240 L 170 160 M 170 -240 L -170 160" stroke="#c0392b" strokeWidth={26} strokeLinecap="round" opacity={0.85} /></g><text y={272} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill="#3a2c20">{t}</text></g></Svg></AbsoluteFill>; })}
      <Src text="Guinness World Records; Gerontology Research Group" />
    </AbsoluteFill>);
};
const JTime: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ev = [[1875, 'JEANNE IS BORN', 0], [1914, 'WORLD WAR I', 39], [1939, 'WORLD WAR II', 64], [1950, 'TELEVISION', 75], [1969, 'MOON LANDING', 94], [1991, 'WORLD WIDE WEB', 116]] as [number, string, number][]; const at = [-0.08, 0.14, 0.25, 0.42, 0.6, 0.8].map((q) => P(L, 'a03', q)); let cur = 0; at.forEach((a, i) => { if (f >= a) cur = i; });
  const X = (i: number) => 960 + i * 760; const cam = keys(f, [[0, 960], ...at.map((a, i) => [a + 6, X(i)] as [number, number])]); const bg = ['#6a5434', '#5a4a34', '#4a4a44', '#2f4a5a', '#070b1a', '#1a2a55'][cur];
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${sh(bg, 1.5)}, ${sh(bg, 0.5)} 80%)`}}><Stars n={160} h={900} o={cur >= 4 ? 0.9 : 0.1} />
      <Svg><g transform={`translate(${960 - cam},0)`}><path d="M -800 760 H 5400" stroke={T.gold} strokeWidth={8} />{ev.map(([y, lb, ag], i) => { const t = ramp(f, at[i], at[i] + 12, easeOutBack); return <g key={i} transform={`translate(${X(i)},760)`}><circle r={24} fill={T.gold} stroke={INK} strokeWidth={7} /><g transform={`translate(0,${-280 + Math.sin(f / 18) * 6}) scale(${t})`}>
          {i === 0 && <g><circle r={190} fill="#efe0c0" stroke={INK} strokeWidth={12} /><AgeHead x={0} y={-10} s={0.72} age={1} shoulders={false} mood="grin" /></g>}{(i === 1 || i === 2) && <><path d="M -150 30 C -150 -130 150 -130 150 30 L 190 50 L -190 50 Z" fill={i === 2 ? '#5a6a4a' : '#7a6a4a'} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d="M -120 56 Q -90 170 0 180 Q 90 170 120 56" fill="none" stroke="#6a4a30" strokeWidth={14} /></>}
          {i === 3 && <><path d="M -40 -110 L -90 -200 M 40 -110 L 90 -200" stroke={INK} strokeWidth={12} /><rect x={-190} y={-120} width={380} height={270} rx={24} fill="#8a5a34" stroke={INK} strokeWidth={12} /><rect x={-160} y={-94} width={250} height={215} rx={36} fill="#a9c6cc" stroke={INK} strokeWidth={9} />{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-152} y={-80 + ((k * 36 + f * 3) % 200)} width={234} height={8} fill="#fff" opacity={0.35} />)}<circle cx={140} cy={-40} r={20} fill="#d9c6a4" stroke={INK} strokeWidth={7} /><circle cx={140} cy={30} r={20} fill="#d9c6a4" stroke={INK} strokeWidth={7} /></>}
          {i === 4 && <><circle r={190} fill="#cfd2d8" stroke={INK} strokeWidth={12} />{[[-80, -60, 40], [60, 40, 54], [-40, 90, 26], [90, -90, 24]].map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill="#a9adb6" />)}<g transform={`translate(${-20 + Math.min(60, f - at[4]) * 0.6},${20})`}><ellipse rx={26} ry={44} fill="#8a8e98" stroke={INK} strokeWidth={6} />{[-20, 0, 20].map((k) => <path key={k} d={`M -20 ${k} H 20`} stroke={INK} strokeWidth={5} />)}</g></>}
          {i === 5 && <><circle r={180} fill="#1f5f9f" stroke={INK} strokeWidth={12} /><g fill="none" stroke="#9fe0ff" strokeWidth={7}><ellipse rx={Math.abs(Math.cos(f / 40)) * 180} ry={180} /><ellipse rx={Math.abs(Math.cos(f / 40 + 1)) * 180} ry={180} /><path d="M -180 0 H 180 M -160 -80 H 160 M -160 80 H 160" /></g><rect x={-130} y={-44} width={260} height={88} rx={20} fill="#0a1322" stroke={T.cyan} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={58} fill="#fff">WWW</text></>}</g>
        <text y={90} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={72} fill="#fff" opacity={clamp01(t)}>{y}</text><text y={146} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} fill={T.gold} opacity={clamp01(t)}>{lb}</text><text y={194} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#cfd8e6" opacity={clamp01(t)}>{ag ? `Jeanne is ${ag}` : 'Arles, France'}</text></g>; })}</g></Svg>
    </AbsoluteFill>);
};
const JAge: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, 4, P(L, 'a04', 0.62)); const s2 = A(L, 'a05', -6); const o2 = ramp(f, s2, s2 + 14); const ny = P(L, 'a05', 0.55);
  const rows = [['Jeanne Calment · 1875–1997', 122.4, T.gold], ['2nd oldest ever verified', 119.3, T.cyan], ['3rd oldest ever verified', 119.3, T.cyan]] as [string, number, string][];
  return (
    <AbsoluteFill><DarkBg tint="110,70,20" seed="ja" />
      <AbsoluteFill style={{opacity: 1 - o2}}><Svg>{Array.from({length: 122}).map((_, i) => { const a = (i / 122) * Math.PI * 2 - Math.PI / 2; const on = i / 122 < p; return <line key={i} x1={960 + Math.cos(a) * 380} y1={530 + Math.sin(a) * 380} x2={960 + Math.cos(a) * 430} y2={530 + Math.sin(a) * 430} stroke={on ? T.gold : 'rgba(255,255,255,0.12)'} strokeWidth={11} strokeLinecap="round" />; })}</Svg>
        <div style={{position: 'absolute', left: 560, width: 800, top: 340, textAlign: 'center', fontFamily: F.head, color: T.text}}><div style={{fontWeight: 900, fontSize: 220, lineHeight: 1}}>{Math.round(122 * p)}</div><div style={{fontWeight: 900, fontSize: 56, color: T.gold}}>YEARS + {Math.round(164 * p)} DAYS</div></div>
        <Pill x={960} y={690} text="OLDEST PERSON EVER VERIFIED" o={io(f, P(L, 'a04', 0.74))} size={38} /></AbsoluteFill>
      {o2 > 0 && <AbsoluteFill style={{opacity: o2}}>{rows.map(([n, v, c], i) => { const t = ramp(f, i === 0 ? s2 : ny + i * 8, (i === 0 ? s2 : ny + i * 8) + 26); return <div key={i} style={{position: 'absolute', left: 240, top: 330 + i * 190, opacity: t, fontFamily: F.head}}><div style={{fontWeight: 800, fontSize: 34, color: T.text, marginBottom: 12}}>{n}</div><div style={{width: 1340 * (v / 130) * t, height: 70, borderRadius: 14, background: `linear-gradient(90deg, ${c}55, ${c})`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 24, fontWeight: 900, fontSize: 42, color: '#0a0f18', boxSizing: 'border-box'}}>{Math.floor(v)}</div></div>; })}
        <Svg><path d={`M ${240 + 1340 * 120 / 130} 290 V 900`} stroke={T.red} strokeWidth={6} strokeDasharray="16 12" opacity={ramp(f, ny, ny + 12)} /><text x={240 + 1340 * 120 / 130 + 20} y={880} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={T.red} opacity={ramp(f, ny, ny + 12)}>120</text></Svg>
        <Stamp x={1560} y={250} at={P(L, 'a05', 0.36)} text="Re-checked" color={T.green} size={48} rot={6} /></AbsoluteFill>}
      <Src text="Guinness World Records; Gerontology Research Group" />
    </AbsoluteFill>);
};
const Gap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const Y = (v: number) => 960 - v * 3.9; const m = P(L, 'a06', 0.55); const p1 = ramp(f, 10, P(L, 'a06', 0.4)), p2 = ramp(f, m, m + 24), g = ramp(f, P(L, 'a06', 0.72), d - 24);
  return (
    <AbsoluteFill><DarkBg tint="30,60,110" seed="gp" /><Cam d={d} ks={[[0, 1.25, 0, -170], [m, 1.15, 0, -60], [d, 1, 0, 0]]}><Svg>
      {Array.from({length: 21}).map((_, i) => <g key={i}><path d={`M 700 ${Y(i * 10)} H ${i % 5 === 0 ? 800 : 750}`} stroke="#8d9bb0" strokeWidth={i % 5 === 0 ? 6 : 3} />{i % 5 === 0 && <text x={680} y={Y(i * 10) + 14} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill="#cfd8e6">{i * 10}</text>}</g>)}
      <rect x={860} y={Y(116 * p1)} width={150} height={116 * 3.9 * p1} rx={14} fill={T.cyan} stroke={INK} strokeWidth={6} /><rect x={1060} y={Y(122.4 * p2)} width={150} height={122.4 * 3.9 * p2} rx={14} fill={T.gold} stroke={INK} strokeWidth={6} />
      <path d={`M 820 ${Y(200)} H 1500`} stroke={T.red} strokeWidth={8} strokeDasharray="22 14" /><g opacity={g}><path d={`M 1135 ${Y(124)} V ${Y(124 + 74 * g)}`} stroke={T.red} strokeWidth={10} strokeLinecap="round" /><text x={1170} y={Y(158)} fontFamily="Montserrat" fontWeight={900} fontSize={86} fill={T.red}>{Math.round(78 * g)} years</text><text x={1172} y={Y(147)} fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#fff">still missing</text></g></Svg></Cam>
      <Pill x={420} y={800} text="OLDEST LIVING: 116" o={io(f, P(L, 'a06', 0.3))} c={T.cyan} size={34} /><Pill x={1530} y={800} text="JEANNE: 122" o={io(f, m + 10)} size={34} /><Src text="Guinness World Records; GRG, December 2026" />
    </AbsoluteFill>);
};
const Rising: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pts: [number, number][] = [[1900, 32], [1920, 34], [1950, 46.5], [1970, 57], [1990, 64], [2010, 70.5], [2023, 73.2]]; const X = (y: number) => 260 + (y - 1900) * 6.1, Y = (v: number) => 930 - v * 3.7; const p = ramp(f, P(L, 'a07', 0.14), P(L, 'a07', 0.52)); const q = [0.72, 0.8, 0.9].map((k) => P(L, 'a07', k)); const cur = 1900 + 123 * p;
  const path = pts.map((a, i) => `${i ? 'L' : 'M'} ${X(a[0])} ${Y(a[1])}`).join(' ');
  return (
    <AbsoluteFill><DarkBg tint="16,90,70" seed="ri" /><Svg><path d="M 240 180 V 930 H 1720" stroke="#8d9bb0" strokeWidth={5} fill="none" />{[0, 50, 100, 150, 200].map((v) => <g key={v}><path d={`M 240 ${Y(v)} H 1720`} stroke="rgba(255,255,255,0.09)" strokeWidth={3} /><text x={220} y={Y(v) + 12} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#cfd8e6">{v}</text></g>)}
      {[1900, 1950, 2000, 2050].map((y) => <text key={y} x={X(y)} y={982} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#cfd8e6">{y}</text>)}
      <clipPath id="rcl"><rect x={0} y={0} width={X(cur)} height={1080} /></clipPath><g clipPath="url(#rcl)"><path d={`${path} L ${X(2023)} 930 L ${X(1900)} 930 Z`} fill={T.green} opacity={0.18} /><path d={path} fill="none" stroke={T.green} strokeWidth={12} strokeLinejoin="round" /></g>
      {[150, 180, 200].map((v, i) => { const t = ramp(f, q[i], q[i] + 12, easeOutBack); const x = 1230 + i * 180; return <g key={v}><path d={i === 0 ? `M ${X(2023)} ${Y(73.2)} L ${x} ${Y(v)}` : `M ${1230 + (i - 1) * 180} ${Y([150, 180][i - 1])} L ${x} ${Y(v)}`} stroke={T.gold} strokeWidth={9} strokeDasharray="20 16" opacity={clamp01(t)} /><g transform={`translate(${x},${Y(v)}) scale(${t})`}><circle r={46} fill={T.gold} stroke={INK} strokeWidth={8} /><text y={15} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={INK}>{v}</text></g></g>; })}</Svg>
      <Big at={P(L, 'a07', 0.36)} out={P(L, 'a07', 0.64)} x={700} y={230} text="MORE THAN DOUBLED" sub="average life expectancy, world" size={74} color={T.green} /><Statement text="Just a matter of time?" at={P(L, 'a07', 0.6)} x={650} y={230} size={70} w={900} hi={['time']} /><Src text="Our World in Data; UN World Population Prospects" />
    </AbsoluteFill>);
};
const Kids: React.FC<{ages: number[]; o: number[]; y?: number}> = ({ages, o, y = 520}) => <>{ages.map((a, i) => <g key={i} opacity={o[i]}><AgeHead x={210 + i * 167} y={y + (i % 2) * 40} s={0.36} age={a} long={i % 2 === 1} hairC={['#3b2417', '#a5482e', '#1e1512', '#c98a3c'][i % 4]} skinC={['#eebb98', '#c98f6a', '#8d5a3c', '#f3c6a5'][i % 4]} top={['#e4576b', '#38a3a5', '#f2b84b', '#4a78c2', '#8a6fdc'][i % 5]} mood={a > 60 ? 'smile' : 'grin'} />{a > 3 && <text x={210 + i * 167} y={y + 230 + (i % 2) * 40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">{Math.round(a)}</text>}</g>)}</>;
const VillBg: React.FC<{good?: number}> = ({good = 0}) => <><Sky top={mix('#8a8a90', '#5aa6d8', good)} bot={mix('#c9c0b0', '#e6f3ee', good)} seed="vl" /><Svg><path d="M -20 480 Q 480 330 960 460 T 1940 420 V 1080 H -20 Z" fill={mix('#7a7a5a', '#8ac07a', good)} />{[120, 430, 1450, 1750].map((x, i) => <g key={x} transform={`translate(${x},${470 + (i % 2) * 20}) scale(0.8)`}><rect x={-80} y={-110} width={160} height={110} fill="#d8b888" stroke={INK} strokeWidth={7} /><path d="M -110 -106 L 0 -210 L 110 -106 Z" fill="#a8604a" stroke={INK} strokeWidth={7} /><rect x={-20} y={-66} width={40} height={66} fill="#5a4030" stroke={INK} strokeWidth={5} /></g>)}<rect y={600} width={1920} height={480} fill={mix('#6a6a4a', '#6aa85e', good)} /></Svg></>;
const Village: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const die = P(L, 'a08', 0.5), gr = P(L, 'a08', 0.74); const c = P(L, 'a09', 0.1); const why = P(L, 'a09', 0.4); const g = ramp(f, gr, gr + 50);
  const ages = Array.from({length: 10}).map((_, i) => (i % 2 ? 1 + 79 * g : 1)); const o = ages.map((_, i) => ramp(f, 10 + i * 3, 22 + i * 3) * (i % 2 ? 1 : 1 - 0.85 * ramp(f, die + i * 4, die + 24 + i * 4)));
  return (
    <AbsoluteFill><VillBg /><Svg><Kids ages={ages} o={o} y={600} />{ages.map((_, i) => i % 2 === 0 && <g key={i} opacity={ramp(f, die + i * 4 + 14, die + i * 4 + 30)} transform={`translate(${210 + i * 167},620)`}><path d="M 0 -30 q -10 -34 0 -50 q 12 18 0 50" fill="#ffd68a" /><rect x={-10} y={-30} width={20} height={80} fill="#f4ead6" stroke={INK} strokeWidth={5} /></g>)}</Svg>
      <AbsoluteFill style={{background: 'rgba(8,10,18,0.35)', opacity: ramp(f, die, die + 30)}} />
      <Card x={560} y={130} w={800} at={c} kicker="Average lifespan" color={T.gold}><div style={{fontFamily: F.head, fontWeight: 900, color: T.text, fontSize: 48}}>(5 × 0 + 5 × 80) ÷ 10 = <span style={{color: T.gold, fontSize: 84}}>40</span></div></Card>
      <Lower at={why} kicker="Not because people are old at 40" text="So many never get to grow old" color={T.red} y={880} /><Ill text="Simplified example · hypothetical village" />
    </AbsoluteFill>);
};
const Village2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'a10', 0.34), P(L, 'a10', 0.56)); const good = ramp(f, 6, P(L, 'a10', 0.32)); const old = P(L, 'a10', 0.72); const av = 40 + 40 * ramp(f, P(L, 'a10', 0.54), P(L, 'a10', 0.68)); const it = [0.12, 0.2, 0.28].map((q) => P(L, 'a10', q));
  return (
    <AbsoluteFill><VillBg good={good} /><Svg><Kids ages={Array.from({length: 10}).map(() => 1 + 79 * g)} o={Array.from({length: 10}).map(() => 1)} y={640} />
      {[0, 1, 2].map((i) => <Pop key={i} at={it[i]} out={P(L, 'a10', 0.5)} x={560 + i * 400} y={300}><circle r={110} fill="#f4f8fb" stroke={INK} strokeWidth={10} />{i === 0 && <path d={`M 0 -66 C 50 0 50 56 0 58 C -50 56 -50 0 0 -66 Z`} fill="#4aa8e0" stroke={INK} strokeWidth={8} />}{i === 1 && <g transform="rotate(40)"><rect x={-22} y={-50} width={44} height={90} fill="#bfe6f5" stroke={INK} strokeWidth={7} /><path d="M 0 40 V 84 M -30 -54 H 30 M 0 -54 V -80 M -22 -80 H 22" stroke={INK} strokeWidth={7} /></g>}{i === 2 && <g transform="rotate(-35)"><rect x={-66} y={-26} width={132} height={52} rx={26} fill="#fff" stroke={INK} strokeWidth={8} /><path d="M 0 -26 H 40 A 26 26 0 0 1 40 26 H 0 Z" fill="#e4576b" stroke={INK} strokeWidth={6} /></g>}</Pop>)}</Svg>
      <Card x={250} y={150} w={620} at={P(L, 'a10', 0.52)} kicker="Average" color={T.green}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.green, lineHeight: 1}}>{Math.round(av)}</div></Card>
      <Card x={1050} y={150} w={620} at={old} kicker="Oldest person" color={T.red}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.red, lineHeight: 1}}>80 <span style={{fontSize: 44, color: T.text}}>still</span></div></Card><Ill text="Simplified example · hypothetical village" />
    </AbsoluteFill>);
};
const Ceiling: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, 8, P(L, 'a11', 0.7)); const e = A(L, 'a12', -6); const m = ramp(f, e, e + 14); const hr = P(L, 'a12', 0.42); const age = 24 + ramp(f, hr, d - 14, (x) => x) * 30;
  return (
    <AbsoluteFill><DarkBg tint="60,40,110" seed="ce" />
      <AbsoluteFill style={{opacity: 1 - m}}><Svg><path d="M 200 250 H 1720" stroke={T.red} strokeWidth={14} /><path d="M 200 250 H 1720 V 190 H 200 Z" fill={T.red} opacity={0.18} /><text x={220} y={234} fontFamily="Montserrat" fontWeight={900} fontSize={38} fill={T.red}>MAXIMUM LIFESPAN</text>
        <clipPath id="ccl"><rect width={200 + 1520 * p} height={1080} /></clipPath><path clipPath="url(#ccl)" d="M 200 860 C 700 840 900 560 1240 470 S 1600 420 1720 410" fill="none" stroke={T.green} strokeWidth={14} /><text x={1180} y={600} fontFamily="Montserrat" fontWeight={900} fontSize={38} fill={T.green} opacity={ramp(p, 0.6, 0.8)}>AVERAGE</text>
        {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={ramp(p, i * 0.18, i * 0.18 + 0.1)}><AgeHead x={330 + i * 320} y={[740, 660, 450, 370, 320][i] - 10} s={0.24} age={[4, 20, 50, 70, 80][i]} /></g>)}
        <g transform={`translate(1500,${300 + Math.abs(Math.sin(f / 8)) * 26})`} opacity={ramp(f, P(L, 'a11', 0.66), P(L, 'a11', 0.72))}><path d="M 0 -30 L -44 30 H -18 V 100 H 18 V 30 H 44 Z" fill={T.gold} stroke={INK} strokeWidth={7} /></g></Svg><Lower at={P(L, 'a11', 0.7)} kicker="Much harder" text="Moving the far edge" color={T.red} /></AbsoluteFill>
      {m > 0 && <AbsoluteFill style={{opacity: m}}><Micro tint="#3a2a5a" tint2="#0a0818" seed="ce" /><Svg><AgeHead x={960} y={460} s={1.3} age={age} mood="flat" gaze={[Math.sin(f / 30), 0]} />
        {Array.from({length: 26}).map((_, i) => { const a = random('cq' + i) * 6.28, r = 520 + random('cw' + i) * 330; const bad = random('cz' + i) < ramp(f, e + 20, d) * 0.7; return <Cell key={i} x={960 + Math.cos(a + f / 400) * r * 1.2} y={520 + Math.sin(a + f / 400) * r * 0.62} r={24 + random('ct' + i) * 26} kind={bad ? 'hurt' : 'ok'} seed={i} o={0.9} />; })}</Svg><AgeDial x={90} y={360} age={age} w={330} /><Statement text="Aging starts long before gray hair" at={hr + 10} y={130} size={62} hi={['long', 'before']} /></AbsoluteFill>}
    </AbsoluteFill>);
};

export const SCENES0: Record<string, React.FC<SP>> = {cake: CakeS, mirror: MirrorS, memories: Memories, timelapse: Timelapse, careers: Careers, compare: Compare, medic: Medic, why: Why, jeanne: Jeanne, jtime: JTime, jage: JAge, gap: Gap, rising: Rising, village: Village, village2: Village2, ceiling: Ceiling};
void [B, Elias, SCIENTIST];
