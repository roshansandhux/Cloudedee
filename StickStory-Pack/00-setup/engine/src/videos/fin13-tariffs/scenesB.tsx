// fin13 scenes B: ch5 the big 2025 tariff year (gauge + money tower), ch6 how it reaches your receipt (checkout lane), ch7 the Supreme
// Court twist (courthouse steps, refund check), ch8 why have tariffs at all (balance scale, both sides), ch9 what it means for you
// (kitchen table, 5 rules), ending (sunset toy-shop street). Fictional characters only; every speaker on screen; no captions.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Tag} from '../../styles/stickstory/fx';
import {Swipe} from '../fin08-nvidia/kit';
import {BigNum, CARLA, capHat, Card, ChapterCard, Court, FINN13, Floor, G, Gavel, GOLD, hold, INK, Moth, PriceTag, RED, Robot, RUTH13, Sign, Sticker, T, TagGuy, TYLER13, useTalk, W, Who} from './kit';
import {slideIn} from './scenesA';

// ================= CH5 – the big tariff year (2025) =================
export const WaveScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f426'); const tt = useTalk('tag'); const sw = useTalk('swipe'); const money = s >= T('f428');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f427'), x: 1150, y: 500, z: 1.12}, {t: T('f428'), x: 960, y: 540, z: 1.0}, {t: T('x406'), x: 1250, y: 520, z: 1.1}, {t: T('s401'), x: 1250, y: 520, z: 1.1}, {t: T('r404'), x: 1250, y: 540, z: 1.08}, {t: T('f429'), x: 960, y: 540, z: 1.0}, {t: T('t407'), x: 1250, y: 540, z: 1.08}, {t: T('f430'), x: 960, y: 540, z: 1.0}];
  const g = prog(s, W('f427', 'sixteen'), 1.0, Easing.out(Easing.cubic)); const ang = -90 + 180 * (0.05 + 0.6 * g);
  return <AbsoluteFill style={{background: '#160a20'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 60% 40%, #4a1a5a 0%, #12061a 70%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Particles w={1920} h={1080} n={40} color="rgba(255,120,220,0.35)" seed="w13" rise={30} /></svg>
      <Floor y={860} c="#2a1438" top="#5a2a6a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!money && <g transform="translate(1150 520)" stroke={INK} strokeWidth={8}><path d="M-300,0 A300,300 0 0 1 300,0" fill="none" stroke="#3a2a4a" strokeWidth={60} />
          <path d="M-300,0 A300,300 0 0 1 300,0" fill="none" stroke={RED} strokeWidth={60} strokeDasharray={`${942 * (0.05 + 0.6 * g)} 2000`} style={{filter: `drop-shadow(0 0 20px ${RED})`}} />
          <g transform={`rotate(${ang})`}><path d="M-10,0 L0,-250 L10,0Z" fill="#fff" /></g><circle r={30} fill="#fff" />
          <text y={110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#fff" stroke="none">{(2.6 + 13.4 * g).toFixed(1)}%</text>
          <text y={170} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#e8c8ff" stroke="none">effective tariff rate · highest since the 1930s</text></g>}
        {money && <g transform="translate(1100 860)">{Array.from({length: Math.round(14 * prog(s, T('f428'), 1.5))}, (_, i) => <g key={i} transform={`translate(${(i % 2) * 30 - 15} ${-i * 34})`} stroke={INK} strokeWidth={4}><rect x={-120} y={-30} width={240} height={30} rx={4} fill="#7fd46a" /><rect x={-120} y={-30} width={240} height={10} fill="#5ab44a" /></g>)}
          {s > W('f428', 'hundred') && s < T('f429') && <text y={-540} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={GOLD} stroke={INK} strokeWidth={6} paintOrder="stroke">≈ $195B</text>}</g>}
        {s > T('x406') - 0.4 && s < T('s401') && <g transform={`translate(${slideIn(s, T('x406'), 700)} 0)`}><TagGuy x={1640} y={560} s={0.45} talk={tt} mood="happy" /><g transform="translate(1640 300)" stroke={INK} strokeWidth={5}><path d="M-40,-60 L40,-60 L30,0 Q0,30 -30,0Z" fill={GOLD} /><rect x={-10} y={20} width={20} height={40} fill={GOLD} /><rect x={-40} y={60} width={80} height={16} fill={GOLD} /></g></g>}
        {s > T('s401') - 0.4 && s < T('f429') && <g transform={`translate(${slideIn(s, T('s401'), 700)} 0)`}><Swipe x={1600} y={470} s={0.6} talk={sw} mood={s > T('r404') ? 'sad' : 'sly'} /></g>}
        {s > T('r404') - 0.4 && s < T('f429') && <g transform={`translate(${slideIn(s, T('r404'), -700)} 0)`}><Who id="r4" who="ruth" x={640} y={660} R={80} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></g>}
        {s > T('t407') - 0.4 && <g transform={`translate(${slideIn(s, T('t407'), 700)} 0)`}><Who id="t5" who="tyler" x={1700} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'shrug'}, {t: T('f430'), p: 'facepalm'}]} exprs={[{t: 0, e: 'worried'}, {t: T('f430'), e: 'sad'}]} /></g>}
        <Who id="f6" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f427'), p: 'point'}, {t: T('f428'), p: 'armsUp'}, {t: T('x406'), p: 'idle'}, {t: T('f429'), p: 'present'}, {t: T('t407'), p: 'idle'}, {t: T('f430'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f427'), e: 'worried'}, {t: T('f428'), e: 'shock'}, {t: T('s401'), e: 'smirk'}, {t: T('f429'), e: 'focused'}]} />
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={5} year="2025" title="THE BIG TARIFF YEAR" color="#ff7ad9" />
    {s > T('f427') + 0.5 && s < T('f428') && <Tag x={70} y={110} text="YALE BUDGET LAB" sub="consumer-facing effective rate" t={T('f427') + 0.5} cps={26} color="#ff7ad9" size={36} />}
    {s > T('f429') && <Card x={620} y={120} w={1080} t={T('f429') + 0.2} title="WHO PAID THE $195B?" color={GOLD} size={42}><div>importers paid it at the border…</div>{s > T('f430') && <div>…and their customers paid part of it too 🛒</div>}</Card>}
  </AbsoluteFill>;
};

// ================= CH6 – how a tariff reaches your receipt (checkout lane) =================
export const ReceiptScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f431'); const tt = useTalk('tag');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f432'), x: 1100, y: 500, z: 1.1}, {t: T('t408'), x: 1250, y: 540, z: 1.1}, {t: T('r405'), x: 1250, y: 540, z: 1.1}, {t: T('f433'), x: 960, y: 540, z: 1.0}, {t: T('x407'), x: 1250, y: 520, z: 1.1}, {t: T('f434'), x: 960, y: 540, z: 1.0}, {t: T('c403'), x: 1300, y: 520, z: 1.12}];
  const roll = prog(s, t0 + 2.4, 4, Easing.out(Easing.cubic)); const pie = s >= T('f432') && s < T('t408') + 0.5; const shrink = s >= T('f433') && s < T('c403');
  const lines = ['ROBOT TOY ........ $12', 'HOODIE ........... $34', 'SOFA LAMP ........ $41', 'BIKE HELMET ...... $29'];
  return <AbsoluteFill style={{background: '#0c1a14'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#dff4e8 0%, #a8d8bc 100%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-100 + i * 380} 200)`} stroke={INK} strokeWidth={5}><rect width={300} height={420} fill="#eef4ee" />{[0, 1, 2].map((r) => <g key={r}><rect x={0} y={120 + r * 120} width={300} height={14} fill="#8a9a8a" />{Array.from({length: 5}, (_, j) => <rect key={j} x={14 + j * 56} y={64 + r * 120} width={44} height={56} rx={6} fill={['#ff8a6a', '#6ac8ff', '#ffd86a', '#9aff8a', '#ff7ad9'][(i + j + r) % 5]} />)}</g>)}</g>)}
        <rect x={60} y={60} width={300} height={70} rx={10} fill="#2aa86a" stroke={INK} strokeWidth={5} /><text x={210} y={108} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">CHECKOUT 4</text></svg></Depth>
      <Floor y={860} c="#8ab89a" top="#c8e8d4" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(900 700)" stroke={INK} strokeWidth={8}><rect x={-260} y={0} width={520} height={160} fill="#3a4a5a" /><rect x={-300} y={-30} width={600} height={40} fill="#5a6a7a" /><rect x={120} y={-170} width={160} height={150} rx={10} fill="#2a3440" /><rect x={140} y={-150} width={120} height={60} fill="#7ef7c8" /></g>
        {s < T('f432') + 0.3 && <g transform={`translate(1100 ${530 - 360 * roll})`} stroke={INK} strokeWidth={5}><rect x={-150} y={0} width={300} height={360 * roll + 20} fill="#fffdf4" />
          {lines.map((l, i) => roll > (i + 1) / 6 && <text key={i} x={-130} y={40 + i * 50} fontFamily="Courier New" fontWeight={700} fontSize={24} fill={INK} stroke="none">{l}</text>)}
          {roll > 0.85 && <text x={-130} y={260} fontFamily="Courier New" fontWeight={700} fontSize={24} fill={RED} stroke="none">(tariff: hidden inside ↑)</text>}</g>}
        {pie && <g transform="translate(1150 380)"><rect x={-330} y={-230} width={660} height={460} rx={16} fill="rgba(6,20,12,0.9)" stroke={G} strokeWidth={5} /><text y={-170} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#cfffe0">WHERE THE TARIFF COST GOES</text>
          <rect x={-280} y={-110} width={560} height={90} rx={12} fill="#2a3a30" stroke={INK} strokeWidth={5} /><rect x={-280} y={-110} width={560 * 0.6 * prog(s, W('f432', 'half'), 0.8)} height={90} rx={12} fill={RED} stroke={INK} strokeWidth={5} />
          <text x={-260} y={-50} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">SHOPPERS ½ – ⅔</text><text x={270} y={-50} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">BUSINESSES</text>
          <text y={60} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill={GOLD}>studies differ · rough range</text></g>}
        {shrink && <g transform="translate(1150 470)">{[1, 0.8, 0.62].map((k, i) => s > T('f433') + i * 0.8 && <g key={i} transform={`translate(${(i - 1) * 230} ${(1 - k) * 140}) scale(${k})`} stroke={INK} strokeWidth={6}><rect x={-90} y={-140} width={180} height={280} rx={10} fill="#ff9a3c" /><text y={10} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#fff" stroke="none">CEREAL</text></g>)}
          {s > W('f433', 'different country') && <Sign x={0} y={240} text="NEW FACTORY → OTHER COUNTRY 🚚" w={680} size={32} c="#eef4ff" t={W('f433', 'different country')} />}</g>}
        <Who id="f7" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f432'), p: 'point'}, {t: T('t408'), p: 'idle'}, {t: T('f433'), p: 'present'}, {t: T('f434'), p: 'shrug'}, {t: T('c403'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t408'), e: 'smirk'}, {t: T('f434'), e: 'focused'}]} />
        {s > T('t408') - 0.4 && s < T('f433') && <g transform={`translate(${slideIn(s, T('t408'), 700)} 0)`}><Who id="t6" who="tyler" x={1720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'headGrab'}, {t: T('r405'), p: 'slump'}]} exprs={[{t: 0, e: 'worried'}, {t: T('r405'), e: 'sad'}]} /></g>}
        {s > T('r405') - 0.4 && s < T('f433') && <g transform={`translate(${slideIn(s, T('r405'), -700)} 0)`}><Who id="r5" who="ruth" x={620} y={660} R={80} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
        {s > T('x407') - 0.4 && s < T('c403') && <g transform={`translate(${slideIn(s, T('x407'), 700)} 0)`}><TagGuy x={1680} y={560} s={0.45} talk={tt} mood="sad" /></g>}
        {s > T('c403') - 0.4 && <g transform={`translate(${slideIn(s, T('c403'), 700)} 0)`}><Who id="c2" who="carla" x={1700} y={660} R={84} L={CARLA} hat={capHat} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: W('c403', 'please'), e: 'smirk'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={6} year="🧾" title="HOW IT REACHES YOUR RECEIPT" color={G} />
  </AbsoluteFill>;
};

// ================= CH7 – the Supreme Court twist =================
export const CourtScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f435'); const tt = useTalk('tag'); const vote = s >= W('f436', 'six to three');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('f436'), x: 960, y: 460, z: 1.12}, {t: T('t409'), x: 1250, y: 540, z: 1.1}, {t: T('f437'), x: 960, y: 540, z: 1.0}, {t: T('t410'), x: 1200, y: 540, z: 1.08}, {t: T('f438'), x: 960, y: 540, z: 1.0}, {t: T('x408'), x: 1250, y: 500, z: 1.12}, {t: T('f439'), x: 960, y: 540, z: 1.0}, {t: T('c404'), x: 1300, y: 520, z: 1.12}];
  const refund = s >= T('f437') && s < T('f438'); const fly = prog(s, W('f437', 'refunds go'), 1.2, Easing.inOut(Easing.cubic)); const later = s >= T('f438');
  return <AbsoluteFill style={{background: '#0a1020'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#5a7ab8 0%, #c9d8f0 70%)'}} />
      <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Court x={960} y={700} s={0.95} /></svg></Depth>
      <Floor y={860} c="#d8d2c2" top="#eee8da" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s > T('f436') && s < T('f437') && <g transform="translate(960 360)"><rect x={-300} y={-110} width={600} height={220} rx={20} fill="rgba(10,14,30,0.9)" stroke={GOLD} strokeWidth={6} />
          {vote && <text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill={GOLD}>6 – 3</text>}<text y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">FEB 20, 2026</text></g>}
        {s > T('f436') && s < T('t409') && <Gavel x={1400} y={520} s={0.9} hit={vote ? Math.max(0, 1 - (s - W('f436', 'six to three')) * 4) : 0} />}
        {refund && <g><g transform={`translate(${1000 + fly * 640} ${420 - Math.sin(fly * 3.14) * 160}) rotate(${-8 + fly * 10})`} stroke={INK} strokeWidth={6}><rect x={-170} y={-70} width={340} height={140} rx={10} fill="#e8f4e0" /><text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#2a5a2a" stroke="none">REFUND + INTEREST</text><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#1a4a1a" stroke="none">→ IMPORTER</text></g>
          {s > T('t410') && <g transform="translate(760 760)"><circle r={60} fill="#ffd9b0" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" fontSize={60}>😢</text><text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill={INK}>shopper: $0 back</text></g>}</g>}
        {s > T('t411') && s < T('f438') && <Sign x={1700} y={360} text="ROBOTS ON SALE!" w={380} c={GOLD} size={38} t={T('t411') + 0.6} r={-6} />}
        {later && s < T('f439') && <BigNumSvg t={W('f438', 'one hundred')} />}
        {s >= T('f439') && <g transform="translate(1100 360)"><rect x={-380} y={-190} width={760} height={400} rx={16} fill="rgba(10,14,30,0.9)" stroke="#47d7ff" strokeWidth={5} />
          {[['FEB–JUL 2026', '10% for 5 months', 0], ['SINCE JUL 24', '10% or 12.5% · ~60 countries', 1]].map(([a, b, i]) => <g key={a as string} opacity={prog(s, T('f439') + 0.4 + (i as number) * 1.6, 0.3)} transform={`translate(0 ${-90 + (i as number) * 170})`}><text y={0} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill="#47d7ff">{a}</text><text y={60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#fff">{b}</text></g>)}</g>}
        <Who id="f8" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f436'), p: 'point'}, {t: T('t409'), p: 'idle'}, {t: T('f437'), p: 'present'}, {t: T('t410'), p: 'idle'}, {t: T('f438'), p: 'point'}, {t: T('f439'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f436'), e: 'shock'}, {t: T('f437'), e: 'smirk'}, {t: T('r406'), e: 'laugh'}, {t: T('f438'), e: 'focused'}]} />
        {s > T('t409') - 0.4 && s < T('f438') && <g transform={`translate(${slideIn(s, T('t409'), 700)} 0)`}><Who id="t7" who="tyler" x={1720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f437'), p: 'idle'}, {t: T('t410'), p: 'shrug'}, {t: T('t411'), p: 'present'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('t410'), e: 'worried'}, {t: T('r406'), e: 'sad'}, {t: T('t411'), e: 'happy'}]} /></g>}
        {s > T('r406') - 0.4 && s < T('f438') && <g transform={`translate(${slideIn(s, T('r406'), -700)} 0)`}><Who id="r6" who="ruth" x={620} y={660} R={80} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'point'}, {t: T('t411'), p: 'idle'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('t411'), e: 'happy'}]} /></g>}
        {s > T('x408') - 0.4 && s < T('c404') && <g transform={`translate(${slideIn(s, T('x408'), 700)} 0)`}><TagGuy x={1680} y={560} s={0.45} talk={tt} mood="smug" pct="12.5%" c="#9fe8ff" /></g>}
        {s > T('c404') - 0.4 && <g transform={`translate(${slideIn(s, T('c404'), 700)} 0)`}><Who id="c3" who="carla" x={1700} y={660} R={84} L={CARLA} hat={capHat} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'smirk'}]} /><g transform="translate(1520 820)" stroke={INK} strokeWidth={4}>{Array.from({length: 8}, (_, i) => <rect key={i} x={-60} y={-i * 16} width={120} height={14} fill="#fffdf4" />)}</g></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={7} year="⚖️" title="THE SUPREME COURT TWIST" color={GOLD} />
  </AbsoluteFill>;
};
const BigNumSvg: React.FC<{t: number}> = ({t}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.35, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(1100 380) scale(${p})`}><rect x={-420} y={-150} width={840} height={260} rx={20} fill="rgba(255,253,244,0.94)" stroke={INK} strokeWidth={6} /><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke">≈ $173B</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK}>tariff money, fiscal 2026 (after refunds)</text></g>; };

// ================= CH8 – why have tariffs at all (balance scale) =================
export const WhyScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f440');
  const pros = [['f441', 'PROTECT KEY INDUSTRIES'], [W('f441', 'factory jobs'), 'SOME JOBS COME HOME'], ['f442', 'BARGAINING CHIP'], [W('f442', 'raise money'), 'GOVERNMENT REVENUE']] as const;
  const cons = [['f443', 'HIGHER PRICES'], [W('f443', 'hitting back'), 'RETALIATION'], [W('f443', "can't plan"), 'UNCERTAINTY']] as const;
  const tt = (x: string | number) => typeof x === 'number' ? x : T(x);
  const np = pros.filter(([t]) => s > tt(t)).length, nc = cons.filter(([t]) => s > tt(t)).length; const tilt = interpolate(nc * 1.2 - np * 1.0, [-4, 4], [-12, 12], clamp);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r407'), x: 1250, y: 540, z: 1.1}, {t: T('t412'), x: 1250, y: 540, z: 1.1}, {t: T('f444'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#081a1c'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 55% 40%, #0f4a4a 0%, #031414 75%)'}} />
      <Floor y={860} c="#0f2a2a" top="#2a5a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1110 300)" stroke={INK} strokeWidth={8}><rect x={-14} y={0} width={28} height={540} fill={GOLD} /><path d="M-120,560 L120,560 L80,520 L-80,520Z" fill={GOLD} />
          <g transform={`rotate(${tilt})`}><rect x={-440} y={-14} width={880} height={28} rx={10} fill={GOLD} /><circle r={30} fill={GOLD} />
            {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 420} 0) rotate(${-tilt})`}><path d="M0,0 L-150,170 M0,0 L150,170" fill="none" strokeWidth={5} /><path d="M-180,170 L180,170 Q150,230 0,230 Q-150,230 -180,170Z" fill={k < 0 ? '#2fd07a' : RED} />
              {(k < 0 ? pros : cons).map(([t, l], i) => s > tt(t) && <g key={l} transform={`translate(0 ${150 - i * 56})`}><rect x={-170} y={-40} width={340} height={50} rx={10} fill="#fffdf4" strokeWidth={4} /><text y={-6} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={INK} stroke="none">{l}</text></g>)}</g>)}</g></g>
        <text x={690} y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#2fd07a">FOR</text><text x={1530} y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill={RED}>AGAINST</text>
        <Who id="f9" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f441'), p: 'point'}, {t: T('f443'), p: 'shrug'}, {t: T('r407'), p: 'idle'}, {t: T('f444'), p: 'present'}, {t: T('f445'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f443'), e: 'worried'}, {t: T('r407'), e: 'happy'}, {t: T('f445'), e: 'focused'}]} />
        {s > T('r407') - 0.4 && s < T('f444') && <g transform={`translate(${slideIn(s, T('r407'), 700)} 0)`}><Who id="r7" who="ruth" x={1720} y={680} R={80} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('t412'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}]} /></g>}
        {s > T('t412') - 0.4 && s < T('f445') && <g transform={`translate(${slideIn(s, T('t412'), -700)} 0)`}><Who id="t8" who="tyler" x={640} y={700} R={78} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'worried'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={8} year="⚖" title="WHY HAVE TARIFFS AT ALL?" color="#2fd07a" />
    {s > T('f445') && <Card x={560} y={110} w={1060} t={T('f445') + 0.3} title="WHAT MOST ECONOMISTS AGREE ON" color={GOLD} size={44}><div>a tariff is a TAX — paid mostly at home 🏠</div></Card>}
  </AbsoluteFill>;
};

// ================= CH9 – what it means for you (kitchen table) =================
const RULES: [string, string][] = [['r408', '1 · COMPARE PRICES'], ['f448', "2 · DON'T PANIC BUY"], ['t414', '3 · USED IS AWESOME'], ['f449', '4 · EMERGENCY FUND'], ['f450', '5 · WHO WRITES THE CHECK?']];
export const YouScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f446'); const sw = useTalk('swipe');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t413'), x: 1250, y: 540, z: 1.1}, {t: T('f447'), x: 960, y: 540, z: 1.0}, {t: T('s402'), x: 1250, y: 520, z: 1.1}, {t: T('r409'), x: 1000, y: 540, z: 1.05}, {t: T('f450'), x: 960, y: 540, z: 1.0}];
  const ruthOn = (s > T('r408') - 0.4 && s < T('f448')) || (s > T('r409') - 0.4);
  return <AbsoluteFill style={{background: '#1a120a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#f4e2c0 0%, #d8b888 100%)'}} />
      <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><rect x={1300} y={120} width={420} height={320} rx={10} fill="#9fd4ff" stroke={INK} strokeWidth={10} /><line x1={1510} y1={120} x2={1510} y2={440} stroke={INK} strokeWidth={8} /><line x1={1300} y1={280} x2={1720} y2={280} stroke={INK} strokeWidth={8} />
        {Array.from({length: 14}, (_, i) => <rect key={i} x={-300 + i * 160} y={500} width={150} height={40} fill={i % 2 ? '#e8d4b0' : '#f2e2c4'} />)}</svg></Depth>
      <Floor y={860} c="#b8925a" top="#d8b27a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1000 760)" stroke={INK} strokeWidth={8}><rect x={-360} y={-20} width={720} height={40} rx={8} fill="#a8743a" /><rect x={-330} y={20} width={30} height={100} fill="#8a5a2a" /><rect x={300} y={20} width={30} height={100} fill="#8a5a2a" /></g>
        {s < T('r408') && <g transform="translate(1000 420)"><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={180} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">≈ $570</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK}>extra per household in 2026 · Yale Budget Lab estimate</text>
          {s > T('f447') && ['📺', '🛋️', '🧸', '👕'].map((e, i) => <g key={e} transform={`translate(${(i - 1.5) * 170} 210)`}><text textAnchor="middle" fontSize={90}>{e}</text><Sticker x={50} y={-60} s={0.5} t={T('f447') + 0.5 + i * 0.4} text="+$" /></g>)}</g>}
        {s >= T('r408') && <g transform="translate(1000 140)">{RULES.map(([id, l], i) => s > T(id) - 0.1 && <g key={id} transform={`translate(0 ${i * 92}) scale(${prog(s, T(id) - 0.1, 0.3, Easing.out(Easing.back(1.6)))})`}><rect x={-330} y={0} width={660} height={76} rx={14} fill="rgba(20,14,8,0.88)" stroke={GOLD} strokeWidth={5} /><text y={52} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill="#fff">{l}</text></g>)}</g>}
        <Who id="f10" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('t413'), p: 'idle'}, {t: T('f447'), p: 'point'}, {t: T('f448'), p: 'present'}, {t: T('f449'), p: 'point'}, {t: T('s402'), p: 'facepalm'}, {t: T('f450'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t413'), e: 'laugh'}, {t: T('f447'), e: 'focused'}, {t: T('s402'), e: 'smirk'}, {t: T('f450'), e: 'happy'}]} />
        {s > T('t413') - 0.4 && s < T('f447') + 0.6 && <g transform={`translate(${slideIn(s, T('t413'), 700)} 0)`}><Who id="t9" who="tyler" x={1720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'shock'}]} /></g>}
        {s > T('t414') - 0.4 && s < T('f449') + 0.5 && <g transform={`translate(${slideIn(s, T('t414'), 700)} 0)`}><Who id="t9b" who="tyler" x={1720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></g>}
        {ruthOn && <g transform={`translate(${slideIn(s, s < T('f448') ? T('r408') : T('r409'), 700)} 0)`}><Who id="r8" who="ruth" x={1720} y={660} R={84} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r409'), e: 'smirk'}]} /></g>}
        {s > T('s402') - 0.4 && s < T('f450') && <g transform={`translate(${slideIn(s, T('s402'), 700)} 0)`}><Swipe x={1470} y={480} s={0.55} talk={sw} mood={s > T('r409') ? 'sad' : 'sly'} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={9} year="👛" title="WHAT IT MEANS FOR YOU" color={GOLD} />
  </AbsoluteFill>;
};

// ================= OUTRO – sunset toy-shop street =================
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const tt = useTalk('tag'); const t0 = T('t415');
  const cam: K[] = [{t: t0 - 0.3, x: 1150, y: 540, z: 1.08}, {t: T('x409'), x: 1300, y: 500, z: 1.12}, {t: T('f451'), x: 960, y: 540, z: 1.0}, {t: T('f452'), x: 1100, y: 500, z: 1.15}, {t: T('f453'), x: 960, y: 540, z: 1.0}];
  const away = prog(s, T('x409') + 2.2, 2.5);
  return <AbsoluteFill style={{background: '#2a1010'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#ff9a5a 0%, #ffcf8a 45%, #ffe8c0 70%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><circle cx={1500} cy={380} r={120} fill="#fff2c0" style={{filter: 'drop-shadow(0 0 60px #fff2c0)'}} />{Array.from({length: 8}, (_, i) => <rect key={i} x={-300 + i * 320} y={360 - (i % 3) * 60} width={240} height={400} fill={['#c96a4a', '#a8543a', '#d8845a'][i % 3]} stroke={INK} strokeWidth={5} />)}</svg></Depth>
      <Floor y={860} c="#8a5a4a" top="#b8826a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1100 860)" stroke={INK} strokeWidth={8}><rect x={-300} y={-420} width={600} height={420} fill="#7a4ad8" /><rect x={-330} y={-480} width={660} height={80} fill="#ffd86a" /><text y={-425} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={INK} stroke="none">TYLER'S TOY SHACK</text>
          <rect x={-240} y={-360} width={260} height={220} fill="#cfe8ff" /><rect x={80} y={-360} width={160} height={360} fill="#5a2a9a" /></g>
        <Robot x={970} y={700} s={0.45} /><Robot x={1060} y={700} s={0.45} c="#2fd07a" />
        {s > W('t415', 'right here') && <Sign x={1100} y={330} text="MADE IN TOWN 🏡" w={380} c="#eef8ee" size={36} t={W('t415', 'right here')} r={-4} />}
        {s > T('x409') - 0.4 && away < 1 && <g transform={`translate(${slideIn(s, T('x409'), 700) + away * 900} ${-away * 200})`}><TagGuy x={1650} y={560} s={0.42} talk={tt} mood="sad" /><g transform="translate(1800 640)" stroke={INK} strokeWidth={5}><ellipse rx={50} ry={70} fill="#f0c03a" /><path d="M-20,-70 L0,-120 L20,-70" fill="#4ab44a" /></g></g>}
        {s > T('f452') && <g transform="translate(1500 640)"><Moth x={0} y={0} s={1.8} /><g transform="translate(120 20)" stroke={INK} strokeWidth={4}><circle r={14} fill="#c9a26a" /></g>{s > W('f452', 'dust') && <circle cx={-80} cy={40} r={30} fill="#c9bfae" opacity={0.6} style={{filter: 'blur(4px)'}} />}</g>}
        <Who id="f11" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: T('f451'), p: 'present'}, {t: T('r410'), p: 'idle'}, {t: T('f452'), p: 'point'}, {t: T('f453'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f451'), e: 'focused'}, {t: T('f452'), e: 'laugh'}, {t: T('f453'), e: 'happy'}]} />
        {s < T('x409') - 0.2 && <Who id="t10" who="tyler" x={720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} />}
        {s > T('r410') - 0.4 && s < T('f452') && <g transform={`translate(${slideIn(s, T('r410'), -700)} 0)`}><Who id="r9" who="ruth" x={720} y={660} R={84} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
        {s > T('c405') - 0.4 && <g transform={`translate(${slideIn(s, T('c405'), -700)} 0)`}><Who id="c4" who="carla" x={720} y={660} R={84} L={CARLA} hat={capHat} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f453'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}]} /></g>}
      </svg>
    </Cam>
    {s > T('f451') && s < T('f452') && <Card x={560} y={110} w={1080} t={T('f451') + 0.2} title="SO WHO REALLY PAYS?" color={RED} size={44}><div>importer writes the check ✍️</div><div>businesses + families carry most of the cost 🏠</div></Card>}
    {s > T('f453') && <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', transform: `scale(${prog(s, T('f453') + 0.3, 0.4, Easing.out(Easing.back(1.6)))})`}}><span style={{display: 'inline-block', padding: '18px 50px', background: '#ff0033', color: '#fff', fontFamily: S.bold, fontWeight: 900, fontSize: 64, borderRadius: 18, border: '6px solid #fff', boxShadow: '0 0 40px #ff0033'}}>LIKE & SUBSCRIBE ▶</span></div>}
  </AbsoluteFill>;
};
