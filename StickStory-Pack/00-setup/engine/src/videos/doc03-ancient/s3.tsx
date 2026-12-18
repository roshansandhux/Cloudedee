// Chapter 6 (tools, clothing, shelters) + chapter 7 (families and raising children).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01, Illustrative} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FlatMap, LonLat} from '../../doc/Globe';
import {Steppe, PAL, mixPal, Fire, FireGlow, Hut, Beast, LOOK, BabyProp, SpearProp, StickProp, BasketProp, TorchProp, Svg, ReconTag, Berries, Flint, Needle, Beads, Footprint, CaveWall, Ember} from '../../doc/ice';
import {SP, A, B, P, Big, Lower, Src, io, Lit, NoChip, Card, NameTag} from './common';

const INK = '#1b1410';
const Bone: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-70} y={-12} width={140} height={24} rx={12} fill="#efe4cc" stroke={INK} strokeWidth={5} />{[[-70, -10], [-70, 10], [70, -10], [70, 10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={14} fill="#efe4cc" stroke={INK} strokeWidth={5} />)}</g>
);

// ---------------------------------------------------------------- CH6 knap: click, click, click
export const Knap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const clicks = [P(L, 'f02', 0.05), P(L, 'f02', 0.38), P(L, 'f02', 0.7), P(L, 'f03', 0.5), P(L, 'f03', 0.8)];
  const nFl = clicks.filter((c) => f >= c).length; const lastC = clicks.filter((c) => f >= c).pop() ?? -99;
  const close = ramp(f, A(L, 'f02', -6), A(L, 'f02', 10)); const shatter = ramp(f, P(L, 'f04', 0.35), P(L, 'f04', 0.45));
  const kit = ramp(f, A(L, 'f05', -6), A(L, 'f05', 14));
  const hammerY = -Math.abs(Math.sin(Math.PI * clamp01((f - lastC + 12) / 12))) * 120;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - close}}>
        <Cam d={d} z={[1.0, 1.08]}>
          <Steppe pal={PAL.golden} seed="kn" sun={[1650, 300, 34]}><Hut x={300} y={760} s={0.6} /><Hut x={1650} y={760} s={0.55} bones /><Fire x={1100} y={860} s={0.4} k={0.4} /></Steppe>
          <Person x={700} y={1030} s={0.44} look={LOOK.oru} pose="type" seed={1} /><Person x={1350} y={1030} s={0.42} look={LOOK.neka} pose="type" seed={2} flip /><Person x={1000} y={1040} s={0.27} look={LOOK.tali} pose="wave" seed={3} />
        </Cam>
        <Big at={A(L, 'f01', 4)} y={140} text="Afternoon: the camp workshop" color={T.gold} size={70} />
      </AbsoluteFill>
      {close > 0 && <AbsoluteFill style={{opacity: close * (1 - kit), background: 'radial-gradient(ellipse at 50% 55%, #6a4a2a, #160d06 78%)'}}>
        <Cam d={d} z={[1.0, 1.1]}>
          <Svg>
            <g opacity={1 - shatter}><Flint x={900} y={620} s={2.2} flakes={Math.min(nFl, 4)} knock={clamp01(1 - (f - lastC) / 8)} /></g>
            {shatter > 0 && Array.from({length: 9}).map((_, i) => { const a = i / 9 * Math.PI * 2; const r = shatter * 260; return <path key={i} d="M 0 0 L 70 -20 L 90 30 L 20 50 Z" fill="#5c6670" stroke={INK} strokeWidth={5} transform={`translate(${900 + Math.cos(a) * r},${620 + Math.sin(a) * r * 0.6}) rotate(${i * 40 + shatter * 90})`} />; })}
            <g transform={`translate(${1160},${430 + hammerY})`}><ellipse cx={0} cy={0} rx={90} ry={60} fill="#8a7a66" stroke={INK} strokeWidth={7} /><ellipse cx={-20} cy={-14} rx={40} ry={18} fill="#a8987e" /></g>
          </Svg>
        </Cam>
        {['CLICK.', 'CLICK.', 'CLICK.'].map((t, i) => { const c = clicks[i]; const tt = io(f, c, c + 24, 6); return tt > 0 ? <div key={i} style={{position: 'absolute', left: 380 + i * 520, top: 180, opacity: tt, transform: `scale(${0.7 + 0.3 * ramp(f, c, c + 8, easeOutBack)})`, fontFamily: F.head, fontWeight: 900, fontSize: 90, color: '#fff', textShadow: '0 0 30px rgba(255,240,180,0.6)'}}>{t}</div> : null; })}
        <Lower at={A(L, 'f03', 10)} out={A(L, 'f04', -4)} kicker="Knapping flint" text="Stone hits stone → razor-sharp flakes" y={850} color={T.gold} />
        <Statement text="It looks simple. It isn't." at={A(L, 'f04', 0)} y={140} size={66} />
        <Appear at={P(L, 'f04', 0.38)}><Chip x={900} y={920} center text="one wrong angle → an hour of work shatters" color={T.red} size={30} /></Appear>
        <Appear at={P(L, 'f04', 0.75)}><Chip x={900} y={1000} center text="modern experts: years to learn" color={T.gold} size={28} /></Appear>
      </AbsoluteFill>}
      {kit > 0 && <AbsoluteFill style={{opacity: kit, background: 'radial-gradient(ellipse at 50% 55%, #4a3420, #120a05 78%)'}}>
        <Svg>{[['KNIFE', 'M -140 0 L 120 -20 L 150 0 L 120 20 Z'], ['SCRAPER', 'M -90 30 Q 0 -80 90 30 Z'], ['DRILL', 'M -30 -110 L 30 -110 L 10 110 L -10 110 Z'], ['SPEAR POINT', 'M 0 -130 L 60 60 L 0 100 L -60 60 Z']].map(([t, dp], i) => {
          const at = P(L, 'f05', 0.08 + i * 0.13); const p = ramp(f, at, at + 14, easeOutBack); const x = 330 + i * 420;
          return <g key={t} opacity={clamp01(p)} transform={`translate(${x},500) scale(${p})`}><path d={dp} fill="#7a8692" stroke={INK} strokeWidth={7} /><path d={dp} fill="#b9c2ca" opacity={0.4} transform="scale(0.6)" />
            <text x={0} y={200} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={34}>{t}</text></g>; })}</Svg>
        <Big at={P(L, 'f05', 0.6)} y={780} text="Sharper than a steel razor blade" color={T.cyan} size={56} />
      </AbsoluteFill>}
      <ReconTag o={1 - kit} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 bone: antler, ivory → harpoons, awls, points
export const BoneScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const carve = ramp(f, P(L, 'f06', 0.35), P(L, 'f06', 0.95));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #5a3e24, #120a05 78%)'}}>
      <Cam d={d} z={[1.06, 1.0]}>
        <Svg>
          {[['BONE', 360], ['ANTLER', 960], ['IVORY', 1560]].map(([t, x], i) => { const at = P(L, 'f06', 0.05 + i * 0.1); const o = ramp(f, at, at + 10) * (1 - carve * 0.6);
            return <g key={t as string} opacity={o}>
              {i === 0 && <Bone x={x as number} y={360} s={1.6} />}
              {i === 1 && <path d={`M ${(x as number) - 120} 420 Q ${x} 300 ${(x as number) + 100} 240 M ${(x as number) - 20} 340 Q ${(x as number) - 10} 280 ${(x as number) + 20} 240 M ${(x as number) + 40} 300 Q ${(x as number) + 80} 290 ${(x as number) + 110} 320`} stroke="#c9b48a" strokeWidth={26} fill="none" strokeLinecap="round" />}
              {i === 2 && <path d={`M ${(x as number) - 150} 420 Q ${(x as number) - 40} 240 ${(x as number) + 160} 280`} stroke="#f4ead2" strokeWidth={36} fill="none" strokeLinecap="round" />}
              <text x={x as number} y={500} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={900} fontSize={34}>{t}</text></g>; })}
          {[['HARPOON', 360], ['AWL', 960], ['SPEAR POINT', 1560]].map(([t, x], i) => { const at = P(L, 'f06', 0.55 + i * 0.12); const p = ramp(f, at, at + 14, easeOutBack);
            return <g key={t as string} opacity={clamp01(p)} transform={`translate(${x},760) scale(${p})`}>
              {i === 0 && <><line x1={-160} y1={0} x2={160} y2={0} stroke="#efe4cc" strokeWidth={22} strokeLinecap="round" />{[-80, -20, 40, 100].map((xx) => <path key={xx} d={`M ${xx} -8 L ${xx - 30} -40 L ${xx + 10} -10`} fill="#efe4cc" stroke={INK} strokeWidth={4} />)}<path d="M 160 -14 L 210 0 L 160 14 Z" fill="#efe4cc" stroke={INK} strokeWidth={4} /></>}
              {i === 1 && <path d="M -140 -16 L 150 0 L -140 16 Q -160 0 -140 -16 Z" fill="#efe4cc" stroke={INK} strokeWidth={5} />}
              {i === 2 && <path d="M -150 -20 L 120 -10 L 190 0 L 120 10 L -150 20 Z" fill="#f4ead2" stroke={INK} strokeWidth={5} />}
              <text x={0} y={110} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={32}>{t}</text></g>; })}
          {carve > 0 && carve < 1 && Array.from({length: 8}).map((_, i) => { const t = ((f + i * 5) % 20) / 20; return <circle key={i} cx={960 + (i - 4) * 40 + t * 30} cy={600 + t * 80} r={4} fill="#f4ead2" opacity={1 - t} />; })}
        </Svg>
      </Cam>
      <Statement text="Carve · grind · polish" at={P(L, 'f06', 0.4)} y={90} size={56} color={T.gold} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 needle: the invention that changed the Ice Age
export const NeedleScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const reveal = ramp(f, A(L, 'f08', -4), A(L, 'f08', 30), easeOut);
  const suit = io(f, A(L, 'f10', -6), A(L, 'f11', -6)); const storm = ramp(f, A(L, 'f11', -6), A(L, 'f11', 14));
  const piece = (i: number) => ramp(f, P(L, 'f10', 0.2 + i * 0.12), P(L, 'f10', 0.32 + i * 0.12), easeOutBack);
  return (
    <AbsoluteFill style={{background: '#070504'}}>
      <AbsoluteFill style={{opacity: 1 - Math.max(suit, storm)}}>
        <AbsoluteFill style={{background: `radial-gradient(circle ${200 + reveal * 500}px at 960px 520px, rgba(255,220,160,0.28), rgba(7,5,4,1) 70%)`}} />
        <Svg><Needle x={960} y={520} s={0.8 + reveal * 1.6 + f * 0.0008} rot={-12 + Math.sin(f / 40) * 3} thread={ramp(f, A(L, 'f09', 20), B(L, 'f09'))} /></Svg>
        <Statement text="The invention that may have changed the Ice Age most of all…" at={A(L, 'f07', 0)} out={A(L, 'f08', -6)} y={180} size={50} />
        <Big at={A(L, 'f08', 0)} y={180} text="THE NEEDLE" color={T.gold} size={120} />
        <Appear at={P(L, 'f09', 0.2)}><Chip x={640} y={760} center text="tiny bone needles · with an eye" color={T.gold} size={30} /></Appear>
        <Appear at={P(L, 'f09', 0.6)}><Chip x={1280} y={760} center text="thread: sinew or plant fiber" color={T.gold} size={30} /></Appear>
      </AbsoluteFill>
      {suit > 0 && <AbsoluteFill style={{opacity: suit}}>
        <Steppe pal={mixPal(PAL.day, PAL.night, 0.3)} seed="nd" snowField={1} />
        <div style={{opacity: 0.85}}><Person x={560} y={1020} s={0.46} look={{...LOOK.hunter2, fur: undefined, top: '#8a6a44', outfit: 'robe'}} pose="hips" mouth="frown" brow="worry" style={{transform: `skewX(${Math.sin(f / 4) * 3}deg)`}} /></div>
        <Svg>{Array.from({length: 6}).map((_, i) => { const t = ((f * 3 + i * 40) % 240) / 240; return <path key={i} d={`M ${300 + t * 600} ${500 + i * 70} q 40 -10 80 0`} stroke="#dfe8f2" strokeWidth={4} fill="none" opacity={Math.sin(t * Math.PI) * 0.7} />; })}</Svg>
        <div style={{position: 'absolute', left: 560, top: 300, transform: 'translateX(-50%)', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#dfe8f2', textAlign: 'center'}}>LOOSE HIDE<br /><span style={{color: T.red}}>wind gets in</span></div>
        <Person x={1360} y={1020} s={0.46} look={{...LOOK.oru, top: piece(0) > 0.5 ? '#6f4a2c' : '#3a3a3a', bottom: piece(1) > 0.5 ? '#4f3622' : '#3a3a3a', fur: piece(2) > 0.5 ? '#d8c3a0' : undefined, shoes: piece(3) > 0.5 ? '#4a3220' : '#3a3a3a'}} pose="hips" mouth="smile" seed={2} />
        {['SHIRT', 'TROUSERS', 'HOOD', 'BOOTS'].map((t, i) => <div key={t} style={{position: 'absolute', left: 1640, top: 360 + i * 90, opacity: clamp01(piece(i)), transform: `translateX(${(1 - clamp01(piece(i))) * 60}px)`, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.gold}}>✓ {t}</div>)}
        <div style={{position: 'absolute', left: 1360, top: 300, transform: 'translateX(-50%)', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#dfe8f2', textAlign: 'center', opacity: ramp(f, P(L, 'f10', 0.7), P(L, 'f10', 0.8))}}>FITTED CLOTHES<br /><span style={{color: T.green}}>trap warm air</span></div>
      </AbsoluteFill>}
      {storm > 0 && <AbsoluteFill style={{opacity: storm}}>
        <Steppe pal={mixPal(PAL.night, PAL.day, 0.25)} seed="st" snowField={1} clouds={1} />
        <Person x={960} y={1030} s={0.5} look={LOOK.oru} pose="hips" mouth="flat" />
        <Svg>{Array.from({length: 120}).map((_, i) => { const x = ((i * 137 + f * (8 + (i % 5))) % 2200) - 140; const y = ((i * 71 + f * (3 + (i % 3))) % 1080); return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#fff" opacity={0.7} />; })}</Svg>
        <Statement text="The difference between life and death" at={A(L, 'f11', 10)} y={160} size={64} hi={['life', 'death']} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 hide: scraping, stretching, softening
export const Hide: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const steps = ['SCRAPE', 'STRETCH', 'DRY', 'SOFTEN'];
  const step = [P(L, 'f13', 0.05), P(L, 'f13', 0.28), P(L, 'f13', 0.4), P(L, 'f13', 0.52)];
  const stretch = ramp(f, step[1], step[1] + 30); const soft = ramp(f, step[3], step[3] + 60);
  const end = ramp(f, A(L, 'f14', -6), A(L, 'f14', 14));
  const scr = Math.sin(f / 5) * 60;
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'f14'), 1.05, 0, 0], [d, 1.15, 0, -20]]}>
        <Steppe pal={PAL.golden} seed="hd" sun={[300, 360, 34]}><Hut x={1700} y={760} s={0.5} /></Steppe>
        <Svg>
          {/* stretching frame */}
          <g stroke={INK} strokeWidth={10} strokeLinecap="round"><line x1={540} y1={980} x2={560} y2={380} stroke="#6a4a2c" /><line x1={1220} y1={980} x2={1200} y2={380} stroke="#6a4a2c" /><line x1={530} y1={420} x2={1230} y2={420} stroke="#6a4a2c" /><line x1={530} y1={900} x2={1230} y2={900} stroke="#6a4a2c" /></g>
          <path d={`M ${640 - 40 * stretch} ${470 - 20 * stretch} Q 880 ${440 - 30 * stretch} ${1120 + 40 * stretch} ${470 - 20 * stretch} Q ${1150 + 30 * stretch} 660 ${1120 + 40 * stretch} ${850 + 20 * stretch} Q 880 ${880 + 30 * stretch} ${640 - 40 * stretch} ${850 + 20 * stretch} Q ${610 - 30 * stretch} 660 ${640 - 40 * stretch} ${470 - 20 * stretch} Z`}
            fill={`rgb(${150 + soft * 60},${100 + soft * 70},${70 + soft * 60})`} stroke={INK} strokeWidth={7} />
          {stretch > 0 && [[600, 450], [1160, 450], [600, 870], [1160, 870], [880, 430], [880, 890]].map(([x, y], i) => <line key={i} x1={x} y1={y} x2={x < 880 ? 560 : x > 880 ? 1200 : x} y2={y < 600 ? 420 : 900} stroke="#c9a878" strokeWidth={4} opacity={stretch} />)}
        </Svg>
        <Person x={1420} y={1030} s={0.46} look={LOOK.neka} pose="give" prop={<g transform={`translate(${-40 + scr * (f < step[1] ? 1 : 0.2)},0)`}><path d="M -70 -20 Q 0 -60 70 -20 L 50 30 L -50 30 Z" fill="#c9c3b6" stroke={INK} strokeWidth={8} /></g>} flip seed={1} />
      </Cam>
      <Big at={A(L, 'f12', 0)} out={A(L, 'f13', 0)} y={140} text="A reindeer hide" color={T.gold} size={80} />
      <div style={{position: 'absolute', left: 120, top: 200, opacity: 1 - end}}>{steps.map((s, i) => <div key={s} style={{opacity: ramp(f, step[i], step[i] + 10), fontFamily: F.head, fontWeight: 900, fontSize: 44, color: f >= (step[i + 1] ?? 1e9) ? '#8d9bb0' : T.gold, marginBottom: 16}}>{i + 1}. {s}</div>)}</div>
      <Appear at={P(L, 'f13', 0.62)} out={A(L, 'f14', -6)}><Chip x={960} y={150} center text="…for hours" color={T.gold} size={32} /></Appear>
      <Appear at={P(L, 'f13', 0.75)} out={A(L, 'f14', -6)}><Chip x={960} y={240} center text="tanned with smoke – or the animal's own brain" color="#c6d0de" size={28} /></Appear>
      <Stamp x={960} y={200} at={P(L, 'f14', 0.45)} text="NOT FAST FASHION" color={T.red} size={64} rot={-5} />
      <Appear at={P(L, 'f14', 0.75)}><Chip x={960} y={330} center text="survival gear · repaired again and again" color={T.gold} size={30} /></Appear>
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 craft: beads, carvings, the oldest ceramics
export const Craft: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const kiln = ramp(f, A(L, 'f17', -6), A(L, 'f17', 14)); const end = ramp(f, A(L, 'f18', -6), A(L, 'f18', 14));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #4a3420, #100804 78%)'}}>
      <AbsoluteFill style={{opacity: 1 - kiln}}>
        <Statement text="Not every object was useful." at={A(L, 'f15', 0)} out={A(L, 'f16', 0)} y={420} size={80} />
        <Svg o={ramp(f, A(L, 'f16', 0), A(L, 'f16', 14))}>
          <Beads x={280} y={360} w={460} n={22} sag={90} p={ramp(f, P(L, 'f16', 0.05), P(L, 'f16', 0.3))} color="#f4ead2" />
          {Array.from({length: 7}).map((_, i) => { const at = P(L, 'f16', 0.2 + i * 0.03); return <g key={i} opacity={ramp(f, at, at + 8)} transform={`translate(${880 + i * 70},${430 + Math.sin(i) * 20})`}><path d="M 0 -30 Q 26 -24 24 10 Q 12 30 0 30 Q -12 30 -24 10 Q -26 -24 0 -30 Z" fill="#f0dcc8" stroke={INK} strokeWidth={4} />{[-12, 0, 12].map((xx) => <line key={xx} x1={xx} y1={-20} x2={xx * 0.6} y2={20} stroke="#c8a888" strokeWidth={3} />)}</g>; })}
          {Array.from({length: 5}).map((_, i) => { const at = P(L, 'f16', 0.35 + i * 0.04); return <g key={'t' + i} opacity={ramp(f, at, at + 8)} transform={`translate(${1440 + i * 70},430) rotate(${-10 + i * 5})`}><path d="M -12 -40 Q 0 -60 12 -40 L 8 30 Q 0 40 -8 30 Z" fill="#f4ead2" stroke={INK} strokeWidth={4} /></g>; })}
          <g opacity={ramp(f, P(L, 'f16', 0.6), P(L, 'f16', 0.7))} transform="translate(700,820) scale(0.55)"><Beast kind="horse" x={0} y={0} s={1} /></g>
          <g opacity={ramp(f, P(L, 'f16', 0.6), P(L, 'f16', 0.7))} transform="translate(1250,820) scale(0.55)"><Beast kind="mammoth" x={0} y={0} s={1} /></g>
          {['SHELLS', 'TEETH', 'IVORY'].map((t, i) => <text key={t} x={510 + i * 560} y={560} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={900} fontSize={30} opacity={ramp(f, P(L, 'f16', 0.1 + i * 0.15), P(L, 'f16', 0.2 + i * 0.15))}>{t}</text>)}
          <text x={960} y={900} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={32} opacity={ramp(f, P(L, 'f16', 0.7), P(L, 'f16', 0.8))}>CARVED ANIMALS & FIGURES</text>
        </Svg>
      </AbsoluteFill>
      {kiln > 0 && <AbsoluteFill style={{opacity: kiln * (1 - end)}}>
        <Cam d={d - A(L, 'f17')} z={[1.0, 1.08]}>
          <Svg>
            <Fire x={960} y={860} s={1.1} k={0.9} />
            {[[780, 760], [960, 740], [1140, 760]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(0.32)`}><Beast kind={(['bison', 'reindeer', 'lion'] as const)[i]} x={0} y={0} s={1} dark={0.35} /></g>)}
          </Svg>
          <FireGlow x={960} y={760} k={1} r={800} />
        </Cam>
        <Lower at={A(L, 'f17', 10)} kicker="Dolní Věstonice · Czech Republic · ≈ 30,000 years ago" text="Clay figures, fired in a hearth" y={110} color={T.gold} />
        <Big at={P(L, 'f17', 0.55)} y={420} text="The oldest known ceramics" sub="long before pottery" color={T.gold} size={76} />
        <Src text="Vandiver et al. 1989, Science" />
      </AbsoluteFill>}
      {end > 0 && <AbsoluteFill style={{opacity: end}}>
        <Svg><Beads x={360} y={540} w={1200} n={40} sag={120} color="#f4ead2" /></Svg>
        <Statement text="They didn't need these things. They made them anyway." at={A(L, 'f18', 2)} y={300} size={62} hi={['anyway.']} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 trade: shells far from the sea; a social network on feet
const NODES: LonLat[] = [[2, 46], [8, 48.5], [15, 49], [21, 48], [12, 45.5], [5, 50.5], [17, 51], [26, 50], [-1, 44]];
export const Trade: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const net = ramp(f, A(L, 'f21', -6), A(L, 'f21', 20));
  return (
    <AbsoluteFill style={{background: '#08101a'}}>
      <FlatMap scale={keys(f, [[0, 1100], [A(L, 'f21'), 1250]])} focus={[12, 48]} at={[960, 560]} lights={0} landColor={['#5a5440', '#3a3628']} ocean="#0b1624" edge="rgba(240,220,170,0.25)">
        {(proj) => {
          const shell = (from: LonLat, to: LonLat, at: number, i: number) => { const a = proj(from), b = proj(to); const p = ramp(f, at, at + 60, easeOut); const x = a[0] + (b[0] - a[0]) * p, y = a[1] + (b[1] - a[1]) * p;
            return <g key={i} opacity={ramp(f, at, at + 6) * (1 - net * 0.7)}><line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={T.cyan} strokeWidth={3} strokeDasharray="6 8" />
              <path d={`M ${x} ${y - 16} Q ${x + 16} ${y - 12} ${x + 14} ${y + 6} Q ${x} ${y + 16} ${x - 14} ${y + 6} Q ${x - 16} ${y - 12} ${x} ${y - 16} Z`} fill="#f0dcc8" stroke="#1b1410" strokeWidth={3} /></g>; };
          return <g>
            {shell([3, 43], [10, 47.5], P(L, 'f20', 0.1), 0)}{shell([-2, 46], [6, 49], P(L, 'f20', 0.2), 1)}{shell([13, 44.5], [16, 49], P(L, 'f20', 0.3), 2)}
            {[[17.5, 50.5, 21, 48.5], [18, 50, 14, 48]].map(([a, b, c, dd], i) => { const A0 = proj([a, b]), B0 = proj([c, dd]); const p = ramp(f, P(L, 'f20', 0.6 + i * 0.1), P(L, 'f20', 0.8 + i * 0.1));
              return <g key={'s' + i} opacity={ramp(f, P(L, 'f20', 0.6), P(L, 'f20', 0.65)) * (1 - net * 0.7)}><line x1={A0[0]} y1={A0[1]} x2={A0[0] + (B0[0] - A0[0]) * p} y2={A0[1] + (B0[1] - A0[1]) * p} stroke={T.gold} strokeWidth={4} strokeDasharray="6 8" />
                <rect x={A0[0] + (B0[0] - A0[0]) * p - 12} y={A0[1] + (B0[1] - A0[1]) * p - 10} width={24} height={20} rx={5} fill="#7a8692" stroke="#1b1410" strokeWidth={3} /></g>; })}
            {net > 0 && NODES.map((n, i) => NODES.slice(i + 1).map((m, j) => { const a = proj(n), b = proj(m); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 520) return null; const at = A(L, 'f21', 20) + (i + j) * 6;
              return <line key={i + '-' + j} x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * ramp(f, at, at + 20)} y2={a[1] + (b[1] - a[1]) * ramp(f, at, at + 20)} stroke={T.gold} strokeWidth={3} opacity={0.7} />; }))}
            {net > 0 && NODES.map((n, i) => { const a = proj(n); return <g key={'n' + i} opacity={ramp(f, A(L, 'f21', 10 + i * 4), A(L, 'f21', 20 + i * 4))}><circle cx={a[0]} cy={a[1]} r={18} fill="#3a2a1c" stroke={T.gold} strokeWidth={4} /><circle cx={a[0]} cy={a[1]} r={7} fill={T.gold} /></g>; })}
          </g>;
        }}
      </FlatMap>
      <Lower at={A(L, 'f20', 6)} out={A(L, 'f21', -6)} kicker="Ice Age Europe" text="Shells found hundreds of km from the sea" y={110} color={T.cyan} />
      <Big at={P(L, 'f21', 0.6)} y={110} text="The Ice Age social network" sub="it ran on feet" color={T.gold} size={72} />
      <Illustrative text="Illustrative routes" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 kids: play is school
export const Kids: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bounce = (i: number) => Math.abs(Math.sin(f / 6 + i * 1.3)) * -22;
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.2, 100, 40], [A(L, 'g02'), 1.0, 0, 0], [A(L, 'g04'), 1.05, 0, 0], [d, 1.15, -120, 0]]}>
        <Steppe pal={PAL.day} seed="kd" sun={[1700, 200, 30]}>
          <Hut x={1640} y={760} s={0.5} />
          {/* mini shelter */}
          <g opacity={ramp(f, P(L, 'g03', 0.75), P(L, 'g03', 0.85))}><Hut x={1240} y={900} s={0.3} hide="#a07a4a" /></g>
          {[[260, 880], [1500, 920]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y - 30} rx={90} ry={50} fill="#5a7a3a" stroke={INK} strokeWidth={5} /><Berries x={x - 20} y={y - 30} s={0.6} n={6} /></g>)}
        </Steppe>
        {[[480, LOOK.tali, 'wave'], [700, LOOK.kid2, 'give'], [900, {...LOOK.kid2, hair: 'long', hairColor: '#2a1a12', top: '#a07a4a'}, 'point'], [1100, {...LOOK.tali, hair: 'bun'}, 'hold']].map(([x, lk, ps], i) =>
          <Person key={i} x={x as number} y={1050} s={i === 3 ? 0.22 : 0.28 + (i % 2) * 0.02} look={lk as any} pose={ps as any} mouth="grin" seed={i} prop={ps === 'give' ? <g transform="scale(0.6)"><path d="M 0 -300 Q 120 0 0 300" fill="none" stroke="#7a5634" strokeWidth={18} /><line x1={0} y1={-300} x2={0} y2={300} stroke="#e8dcc0" strokeWidth={4} /></g> : ps === 'hold' ? <BasketProp fill={0.4} /> : undefined}
            style={{transform: `translateY(${bounce(i)}px)`}} />)}
        <Person x={1360} y={1030} s={0.4} look={LOOK.woman2} pose="hips" seed={9} flip />
      </Cam>
      <Big at={P(L, 'g01', 0.55)} out={A(L, 'g02', 0)} y={140} text="Tali? Probably playing." color={T.gold} size={76} />
      <Appear at={P(L, 'g02', 0.1)} out={A(L, 'g03', 0)}><Chip x={960} y={150} center text="mixed-age play groups · older kids look after younger" color={T.gold} size={30} /></Appear>
      {['TINY BOWS', 'TOY DIGGING STICKS', 'PRETEND HUNTS', 'MINI SHELTERS'].map((t, i) => <Appear key={t} at={P(L, 'g03', 0.2 + i * 0.18)} out={A(L, 'g04', 0)}><Chip x={300 + i * 440} y={150 + (i % 2) * 80} center text={t} color={T.gold} size={30} /></Appear>)}
      <Stamp x={960} y={220} at={A(L, 'g04', 4)} out={A(L, 'g05', -6)} text="PLAY = SCHOOL" color={T.green} size={84} rot={-4} />
      <Appear at={P(L, 'g04', 0.5)} out={A(L, 'g05', -6)}><Chip x={960} y={360} center text="watch · copy · join in" color={T.green} size={32} /></Appear>
      <Appear at={A(L, 'g05', 6)}><Chip x={960} y={150} center text="Hadza kids find some of their own food" color={T.gold} size={32} /></Appear>
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 feet: a child's footprints in Chauvet Cave
export const Feet: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const walkP = ramp(f, A(L, 'g07', 0), B(L, 'g09', -20));
  const kidX = 260 + walkP * 1400;
  return (
    <AbsoluteFill>
      <CaveWall light={[kidX, 560]} seed="ft" r={620}>
        <rect x={0} y={820} width={1920} height={260} fill="#5a4230" />
        {Array.from({length: 14}).map((_, i) => { const x = 280 + i * 100; return <Footprint key={i} x={x} y={900 + (i % 2) * 50} s={0.9} rot={90} o={ramp(f, A(L, 'g07', 30) + i * 6, A(L, 'g07', 40) + i * 6) * (x < kidX + 40 ? 1 : 0)} color="rgba(30,18,10,0.75)" />; })}
        {[[700, 520], [1100, 480], [1400, 540]].map(([x, y], i) => <g key={i} opacity={ramp(f, P(L, 'g08', 0.2 + i * 0.2), P(L, 'g08', 0.3 + i * 0.2))}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${x + k * 14} ${y} q 30 20 10 70`} stroke="#14100c" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.75} />)}</g>)}
      </CaveWall>
      <Lit k={0.75} warm={0.4}><Person x={kidX} y={900} s={0.3} look={{...LOOK.kid2, fur: '#c8b48c'}} pose="give" prop={<TorchProp />} mouth="o" brow="raise" seed={3} /></Lit>
      <Lower at={A(L, 'g07', 10)} out={A(L, 'g08', 0)} kicker="Chauvet Cave · France" text="Footprints of a child, ≈ 8–10 years old" y={110} color={T.gold} />
      <Appear at={P(L, 'g08', 0.3)} out={A(L, 'g09', 0)}><Chip x={960} y={150} center text="torch wiped on the wall → black marks" color={T.gold} size={32} /></Appear>
      <Statement text="Just like a kid would today." at={P(L, 'g09', 0.55)} y={150} size={64} />
      <Big at={A(L, 'g06', 4)} out={A(L, 'g07', 0)} y={380} text="A real trace of an Ice Age child" color={T.gold} size={70} />
      <Src text="Chauvet Cave research team (footprint studies)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 baby: alloparents – it takes a camp
export const Baby: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const people: [number, any, string][] = [[300, LOOK.neka, 'MOTHER'], [620, LOOK.oru, 'FATHER'], [940, LOOK.sena, 'GRANDMOTHER'], [1260, LOOK.woman2, 'AUNT'], [1580, LOOK.tali, 'OLDER SISTER']];
  const hold = Math.min(4, Math.floor(ramp(f, P(L, 'g11', 0.25), P(L, 'g11', 0.95)) * 5));
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.25, 600, 40], [A(L, 'g11'), 1.0, 0, 0], [d, 1.05, 0, 0]]}>
        <Steppe pal={PAL.golden} seed="bb" sun={[1650, 380, 32]}><Fire x={960} y={830} s={0.35} k={0.4} /></Steppe>
        {people.map(([x, lk, t], i) => <div key={i}><Person x={x} y={1040} s={i === 4 ? 0.3 : 0.42} look={lk} pose={hold === i ? 'hold' : i === 4 ? 'wave' : 'down'} prop={hold === i ? <BabyProp /> : undefined} mouth="smile" seed={i} flip={i > 2} />
          <Appear at={P(L, 'g11', 0.55 + i * 0.08)}><Chip x={x} y={i === 4 ? 680 : 520} center text={t} color={T.gold} size={22} /></Appear></div>)}
      </Cam>
      <Big at={A(L, 'g10', 4)} out={A(L, 'g11', 0)} y={130} text="Bo is never alone." color={T.gold} size={80} />
      <Big at={A(L, 'g12', 4)} out={A(L, 'g13', 0)} y={130} text="Alloparents" sub="shared childcare" color={T.gold} size={86} />
      <Statement text="It took a village. Or at least, a camp." at={P(L, 'g13', 0.5)} y={140} size={62} hi={['camp.']} />
      <Src at={A(L, 'g12')} text="Hrdy 2009, Mothers and Others" />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 love: we can see care (healed injuries, Sungir beads)
export const Love: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const care = io(f, A(L, 'g15', -6), A(L, 'g17', -6)); const sung = ramp(f, A(L, 'g17', -6), A(L, 'g17', 14));
  const beadN = Math.round(ramp(f, P(L, 'g17', 0.5), B(L, 'g18'), easeOut) * 600);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - Math.max(care, sung)}}>
        <Steppe pal={PAL.dusk} seed="lv" sun={[960, 640, 46]} />
        <Person x={820} y={1030} s={0.46} look={LOOK.oru} pose="down" mouth="smile" seed={1} /><Person x={1080} y={1030} s={0.44} look={LOOK.neka} pose="down" mouth="smile" flip seed={2} />
        <Svg>{Array.from({length: 6}).map((_, i) => { const t = ((f + i * 25) % 150) / 150; const x = 950 + Math.sin(f / 20 + i) * 60; return <path key={i} transform={`translate(${x},${560 - t * 260}) scale(${0.6 + t})`} d="M 0 10 C -30 -20 -30 -40 -12 -40 C -4 -40 0 -32 0 -28 C 0 -32 4 -40 12 -40 C 30 -40 30 -20 0 10 Z" fill="#ff7a8a" opacity={Math.sin(t * Math.PI) * 0.9} />; })}</Svg>
        <Statement text="And yes, people fell in love." at={A(L, 'g14', 0)} y={140} size={66} />
      </AbsoluteFill>
      {care > 0 && <AbsoluteFill style={{opacity: care, background: 'radial-gradient(ellipse at 50% 45%, #3a2a1c, #0e0805 78%)'}}>
        <Statement text="We can't see feelings in bones. But we can see care." at={A(L, 'g15', 0)} y={140} size={56} hi={['care.']} />
        <Svg>
          <g transform="translate(960,560)">
            <rect x={-420} y={-26} width={840} height={52} rx={26} fill="#efe4cc" stroke={INK} strokeWidth={6} />
            {[[-420, -20], [-420, 20], [420, -20], [420, 20]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={34} fill="#efe4cc" stroke={INK} strokeWidth={6} />)}
            <ellipse cx={40} cy={0} rx={90 * ramp(f, A(L, 'g16', 10), P(L, 'g16', 0.5))} ry={44 * ramp(f, A(L, 'g16', 10), P(L, 'g16', 0.5))} fill="#e2d2b2" stroke={INK} strokeWidth={5} />
            <path d="M 30 -30 L 50 30" stroke="#8a6a44" strokeWidth={4} opacity={ramp(f, A(L, 'g16', 10), P(L, 'g16', 0.3))} />
          </g>
          <text x={1000} y={700} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={900} fontSize={34} opacity={ramp(f, P(L, 'g16', 0.45), P(L, 'g16', 0.55))}>HEALED FRACTURE</text>
        </Svg>
        <Appear at={P(L, 'g16', 0.6)}><Chip x={960} y={830} center text="someone looked after them for months or years" color={T.gold} size={32} /></Appear>
      </AbsoluteFill>}
      {sung > 0 && <AbsoluteFill style={{opacity: sung, background: 'radial-gradient(ellipse at 50% 55%, #2a1e14, #060403 78%)'}}>
        <Svg>
          {Array.from({length: beadN}).map((_, i) => { const t = i / 600; const r = Math.sqrt(t) * 360; const a = i * 2.399; return <circle key={i} cx={960 + Math.cos(a) * r * 1.4} cy={600 + Math.sin(a) * r * 0.6} r={5} fill="#f4ead2" opacity={0.85} />; })}
        </Svg>
        <Lower at={A(L, 'g17', 10)} kicker="Sungir · Russia · ≈ 34,000 years ago" text="A man and two children, buried in clothing covered with beads" y={110} color={T.gold} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', opacity: ramp(f, P(L, 'g17', 0.6), P(L, 'g17', 0.7)), fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>thousands of ivory beads</div>
        <Appear at={P(L, 'g18', 0.2)} out={A(L, 'g19', -4)}><Chip x={960} y={250} center text="each one cut, drilled and polished by hand" color={T.gold} size={30} /></Appear>
        <Appear at={P(L, 'g18', 0.6)} out={A(L, 'g19', -4)}><Chip x={960} y={330} center text="thousands of hours of work" color={T.gold} size={30} /></Appear>
        <Statement text="You don't do that for people you don't care about." at={A(L, 'g19', 0)} y={250} size={52} />
        <Src text="Trinkaus et al.; Sikora et al. 2017, Science" />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 hard: childhood was dangerous; life expectancy on paper
export const Hard: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sena = ramp(f, A(L, 'g23', -6), A(L, 'g23', 14));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2420, #080706 78%)'}}>
      <AbsoluteFill style={{opacity: 1 - sena}}>
        <Statement text="But childhood was also dangerous." at={A(L, 'g20', 0)} y={120} size={60} />
        <div style={{position: 'absolute', left: 360, top: 320, display: 'flex', gap: 30, opacity: ramp(f, A(L, 'g21', 0), A(L, 'g21', 14))}}>
          {Array.from({length: 10}).map((_, i) => { const lost = i >= 6 && f > P(L, 'g21', 0.35) + (i - 6) * 6; return <div key={i} style={{opacity: lost ? 0.18 : 1, transition: 'none'}}>
            <svg width="90" height="160" viewBox="0 0 90 160"><circle cx={45} cy={32} r={26} fill="#f3e4c4" /><path d="M 15 160 L 22 70 Q 45 56 68 70 L 75 160 Z" fill="#f3e4c4" /></svg></div>; })}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center', opacity: ramp(f, P(L, 'g21', 0.35), P(L, 'g21', 0.45)), fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>≈ 4 in 10 children didn't reach 15</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', opacity: ramp(f, P(L, 'g21', 0.6), P(L, 'g21', 0.7)), fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#c6d0de', letterSpacing: 3}}>INFECTIONS · ACCIDENTS · INJURIES</div>
        <Card x={360} y={740} w={560} at={A(L, 'g22', 0)} kicker="On paper" title="Low average life expectancy" color={T.red} />
        <NoChip x={1340} y={820} text="EVERYONE DIED AT 30" at={P(L, 'g22', 0.55)} strike={P(L, 'g22', 0.8)} size={36} />
        <Src text="Gurven & Kaplan 2007 (living hunter-gatherers)" />
      </AbsoluteFill>
      {sena > 0 && <AbsoluteFill style={{opacity: sena}}>
        <Steppe pal={PAL.golden} seed="hd2" sun={[1700, 420, 30]}><Hut x={300} y={760} s={0.5} /></Steppe>
        <Person x={1100} y={1030} s={0.46} look={LOOK.sena} pose="hips" mouth="grin" seed={4} />
        <Person x={800} y={1040} s={0.28} look={LOOK.tali} pose="wave" mouth="grin" seed={5} />
        <Big at={P(L, 'g23', 0.2)} y={140} text="Made it through childhood?" sub="often lived into their 60s and 70s" color={T.gold} size={70} />
        <Appear at={P(L, 'g23', 0.7)}><Chip x={1100} y={430} center text="grandparents: common – and very important" color={T.gold} size={30} /></Appear>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

export const SCENES3 = {knap: Knap, bone: BoneScene, needle: NeedleScene, hide: Hide, craft: Craft, trade: Trade, kids: Kids, feet: Feet, baby: Baby, love: Love, hard: Hard};
