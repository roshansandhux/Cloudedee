// fin15 scenes B: ch4 the plan (trust vault with 3 locks + 2034 calendar + The Will), ch5 the Gates Foundation (globe + $48B meter),
// ch6 taxes + open book (tax office → courthouse), ch7 Berkshire without Buffett (company city: rail, insurance, energy, nameplates),
// ch8 his last warning (casino vs farm of businesses), ch9 five lessons (Omaha porch), ending (sunset memorial + crumb trust).
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Swipe} from '../fin08-nvidia/kit';
import {Card, ChapterCard, Floor, G, GOLD, hold, INK, Moth, RED, Sign, T, useTalk, W, WillScroll} from './kit';
import {Bg, Enter, FinnAt, Side, Warren} from './scenesA';

// ================= CH4 – the plan =================
export const PlanScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f618'); const wt = useTalk('will'); const locks = [W('f620', 'all three'), W('f620', 'all three') + 0.5, W('f620', 'all three') + 1.0];
  const cal = s >= T('f621') && s < T('w601');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t607'), x: 1250, y: 540, z: 1.08}, {t: T('r607'), x: 1250, y: 540, z: 1.08}, {t: T('f621'), x: 960, y: 540, z: 1.0}, {t: T('w601'), x: 1250, y: 520, z: 1.08}, {t: T('r6x1'), x: 1100, y: 540, z: 1.04}];
  return <AbsoluteFill style={{background: '#0a0e18'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#2a3450 0%, #0e1220 100%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 9}, (_, i) => <rect key={i} x={-300 + i * 300} y={100} width={30} height={760} fill="#3a4460" />)}<text x={960} y={90} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#9fb4e8">THE CHARITABLE TRUST</text></svg></Depth>
      <Floor y={860} c="#1a2030" top="#2a3450" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!cal && s < T('w601') && <g transform="translate(1150 460)" stroke={INK} strokeWidth={10}><rect x={-300} y={-280} width={600} height={560} rx={30} fill="#4a5470" /><rect x={-260} y={-240} width={520} height={480} rx={20} fill="#3a4258" />
          <text y={-160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={GOLD} stroke="none">≈ 99.5%</text><text y={-110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">of his remaining wealth</text>
          {[0, 1, 2].map((i) => { const open = s > locks[i]; return <g key={i} transform={`translate(${(i - 1) * 170} 60)`}><rect x={-60} y={-20} width={120} height={100} rx={14} fill={open ? '#2fd07a' : GOLD} /><path d={open ? 'M-34,-20 L-34,-70 Q0,-110 34,-70 L34,-60' : 'M-34,-20 L-34,-70 Q0,-110 34,-70 L34,-20'} fill="none" strokeWidth={14} /><text y={130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff" stroke="none">{['SUSIE', 'HOWARD', 'PETER'][i]}</text></g>; })}
          {s > W('f620', 'unanimous') && <text y={250} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#7ef7c8" stroke="none">ALL 3 MUST AGREE</text>}</g>}
        {cal && <g transform="translate(1150 450)" stroke={INK} strokeWidth={10}><rect x={-260} y={-260} width={520} height={520} rx={20} fill="#fffdf4" /><rect x={-260} y={-260} width={520} height={130} rx={20} fill={RED} /><text y={-170} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#fff" stroke="none">DEADLINE</text>
          <text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={INK} stroke="none">DEC 31</text><text y={150} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={RED} stroke="none">2034</text></g>}
        <FinnAt id="f5" poses={[{t: 0, p: 'present'}, {t: T('f619'), p: 'point'}, {t: T('f620'), p: 'present'}, {t: T('t607'), p: 'idle'}, {t: T('f621'), p: 'point'}, {t: T('f622'), p: 'present'}, {t: T('w601'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f620'), e: 'smirk'}, {t: T('t607'), e: 'laugh'}, {t: T('f621'), e: 'focused'}, {t: T('w601'), e: 'happy'}]} />
        <Enter t={T('t607')} t2={T('r607') - 0.2}><Side id="t4" who="tyler" poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'worried'}]} /></Enter>
        <Enter t={T('r607')} t2={T('f621')}><Side id="r4" who="ruth" poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></Enter>
        <Enter t={T('w601')} t2={T('r6x1') - 0.1}><WillScroll x={1180} y={500} s={0.75} talk={wt} /></Enter>
        <Enter t={T('t608')} t2={T('r6x1') - 0.1}><Side id="t4b" who="tyler" poses={[{t: 0, p: 'present'}, {t: T('w602'), p: 'slump'}]} exprs={[{t: 0, e: 'happy'}, {t: T('w602'), e: 'sad'}]} /></Enter>
        <Enter t={T('r6x1')} from={-900}><Side id="r4b" who="ruth" x={760} y={660} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        <Enter t={T('t6x2')}><Side id="t4c" who="tyler" poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={4} year="2024" title="THE GIANT PLAN" color={GOLD} />
  </AbsoluteFill>;
};

// ================= CH5 – the Gates Foundation =================
export const GatesScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f623'); const wt = useTalk('will'); const meter = prog(s, W('f624', 'forty eight') - 0.6, 1.2, Easing.out(Easing.cubic));
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r608'), x: 1250, y: 540, z: 1.08}, {t: T('f625'), x: 960, y: 540, z: 1.0}, {t: T('t609'), x: 1250, y: 540, z: 1.08}, {t: T('f626'), x: 960, y: 540, z: 1.0}, {t: T('w603'), x: 1250, y: 520, z: 1.08}, {t: T('r6x2'), x: 1250, y: 540, z: 1.08}];
  return <AbsoluteFill style={{background: '#04121a'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="radial-gradient(ellipse at 55% 45%, #0f4a5a 0%, #04121a 75%)" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Particles w={1920} h={1080} n={50} color="rgba(120,230,255,0.35)" seed="g15" rise={25} /></svg>
      <Floor y={860} c="#0a2a34" top="#1a4a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1150 420)"><circle r={230} fill="#2a7ab8" stroke={INK} strokeWidth={10} /><path d="M-150,-120 Q-60,-180 0,-120 Q40,-60 -40,-20 Q-120,20 -160,-40Z M40,20 Q140,-40 180,40 Q140,140 60,120Z M-80,80 Q-20,60 0,140 Q-60,190 -100,150Z" fill="#4ab45a" stroke={INK} strokeWidth={5} />
          {['💉', '💊', '🍚', '📚'].map((e, i) => s > T('f624') + 0.5 + i * 0.5 && <text key={e} x={Math.cos(i * 1.57 + s * 0.5) * 300} y={Math.sin(i * 1.57 + s * 0.5) * 300 + 30} textAnchor="middle" fontSize={70}>{e}</text>)}</g>
        {s > W('f624', 'forty eight') - 0.6 && s < T('f625') && <g transform="translate(1150 760)"><rect x={-300} y={-40} width={600} height={70} rx={20} fill="#0a1a20" stroke={INK} strokeWidth={6} /><rect x={-296} y={-36} width={592 * meter} height={62} rx={18} fill="#2fd07a" /><text y={12} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill="#fff">≈ ${Math.round(48 * meter)}B SINCE 2006</text></g>}
        {s > W('f625', 'no money') && s < T('t609') && <g transform="translate(1150 420) rotate(-12)"><rect x={-300} y={-60} width={600} height={120} rx={14} fill="none" stroke={RED} strokeWidth={12} /><text y={22} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill={RED}>ENDS AT HIS DEATH</text></g>}
        {s >= T('f626') && s < T('w603') && <Sign x={1150} y={760} text="GIVING BILLIONS · SHARES STILL GREW 📈" w={820} size={34} c="#fffdf4" t={T('f626') + 0.3} />}
        <FinnAt id="f6" poses={[{t: 0, p: 'present'}, {t: T('f624'), p: 'point'}, {t: T('r608'), p: 'idle'}, {t: T('f625'), p: 'present'}, {t: T('t609'), p: 'idle'}, {t: T('f626'), p: 'point'}, {t: T('w603'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f6x7'), e: 'happy'}, {t: T('f625'), e: 'focused'}, {t: T('w603'), e: 'laugh'}]} />
        <Enter t={T('r608')} t2={T('f625')}><Side id="r5" who="ruth" poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
        <Enter t={T('t609')} t2={T('w603') - 0.2}><Side id="t5" who="tyler" poses={[{t: 0, p: 'headGrab'}]} exprs={[{t: 0, e: 'shock'}]} /></Enter>
        <Enter t={T('w603')} t2={T('r6x2') - 0.2}><WillScroll x={1650} y={520} s={0.55} talk={wt} /></Enter>
        <Enter t={T('r6x2')}><Side id="r5b" who="ruth" poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={5} year="2006" title="THE GATES FOUNDATION" color="#47d7ff" />
    {s > T('f623') + 2.4 && s < T('f624') && <Card x={620} y={120} w={1040} t={T('f623') + 2.4} title="THE 2006 PLEDGE" color="#47d7ff" size={42}><div>give away more than 99% of his wealth</div></Card>}
  </AbsoluteFill>;
};

// ================= CH6 – taxes + the open book =================
export const TaxScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f627'); const sw = useTalk('swipe'); const wt = useTalk('will'); const court = s >= T('f629');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('s601'), x: 1250, y: 520, z: 1.08}, {t: T('f629'), x: 960, y: 540, z: 1.0}, {t: T('w604'), x: 1250, y: 520, z: 1.08}, {t: T('f6x4'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#14140c'}}>
    <Cam keys={hold(cam)}>
      <Bg bg={court ? 'linear-gradient(#8ab4e8 0%, #d8e8f8 70%)' : 'linear-gradient(#d8d0b8 0%, #a89a78 100%)'} />
      {court ? <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><g transform="translate(1100 760)" stroke={INK} strokeWidth={8}><path d="M-460,-380 L0,-540 L460,-380Z" fill="#f4efe2" /><rect x={-460} y={-390} width={920} height={40} fill="#eee8da" />{Array.from({length: 7}, (_, i) => <rect key={i} x={-410 + i * 130} y={-350} width={50} height={350} fill="#f7f3ea" />)}<text y={-410} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#5a5040" stroke="none">DOUGLAS COUNTY COURTHOUSE</text></g></svg></Depth>
        : <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <rect key={i} x={-200 + i * 400} y={160} width={300} height={500} fill="#c8bc98" stroke="#8a7a58" strokeWidth={6} />)}<text x={960} y={120} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#5a4a2a">ESTATE TAX OFFICE</text></svg></Depth>}
      <Floor y={860} c={court ? '#c8c0b0' : '#7a6a4a'} top={court ? '#e0dace' : '#9a8a64'} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!court && <g transform="translate(1150 420)"><rect x={-300} y={-150} width={600} height={300} rx={20} fill="#fffdf4" stroke={INK} strokeWidth={8} /><text y={-50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill={INK}>ESTATE TAX: UP TO</text><text y={60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={RED}>40%</text>
          {s > W('f628', 'charity') && <g><line x1={-260} y1={-110} x2={260} y2={110} stroke={G} strokeWidth={18} strokeLinecap="round" /><text y={210} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill="#1a8a4a">CHARITY = NOT TAXED</text></g>}</g>}
        {court && s < T('f6x4') + 3 && <g transform="translate(1100 470)" stroke={INK} strokeWidth={8}><path d="M0,0 Q-150,-40 -280,0 L-280,200 Q-150,160 0,200Z" fill="#fffdf4" /><path d="M0,0 Q150,-40 280,0 L280,200 Q150,160 0,200Z" fill="#fffdf4" />{[0, 1, 2].map((i) => <g key={i}><line x1={-240} y1={50 + i * 40} x2={-40} y2={40 + i * 40} strokeWidth={5} stroke="#b89a6a" /><line x1={40} y1={40 + i * 40} x2={240} y2={50 + i * 40} strokeWidth={5} stroke="#b89a6a" /></g>)}<text y={-60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill={INK} stroke="none">AN OPEN BOOK</text></g>}
        <FinnAt id="f7" poses={[{t: 0, p: 'present'}, {t: T('f628'), p: 'point'}, {t: T('s601'), p: 'idle'}, {t: T('f629'), p: 'present'}, {t: T('w604'), p: 'idle'}, {t: T('f6x4'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f628'), e: 'happy'}, {t: T('s601'), e: 'smirk'}, {t: T('f629'), e: 'happy'}]} />
        <Enter t={T('s601')} t2={T('f629')}><Swipe x={1600} y={470} s={0.55} talk={sw} mood={s > T('r609') ? 'sad' : 'sly'} /></Enter>
        <Enter t={T('r609')} t2={T('f629')} from={-900}><Side id="r6" who="ruth" x={720} y={660} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        <Enter t={T('w604')} t2={T('f6x4') + 1}><WillScroll x={1650} y={520} s={0.55} talk={wt} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={6} year="🧾" title="WHAT ABOUT TAXES?" color={G} />
  </AbsoluteFill>;
};

// ================= CH7 – Berkshire without Buffett =================
export const CompanyScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f630'); const names = s >= T('f631') && s < T('f633');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t610'), x: 1250, y: 540, z: 1.08}, {t: T('f632'), x: 960, y: 540, z: 1.0}, {t: T('r6x4'), x: 1250, y: 540, z: 1.08}, {t: T('t6x3'), x: 1250, y: 540, z: 1.08}, {t: T('f6x5'), x: 960, y: 540, z: 1.0}];
  const train = ((s - t0) * 260) % 2800 - 600;
  return <AbsoluteFill style={{background: '#0c1420'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#5a8ad8 0%, #bcd8f4 65%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 12}, (_, i) => <rect key={i} x={-300 + i * 220} y={420 - (i * 47) % 200} width={170} height={500} fill={['#7a8aa8', '#8a9ab8', '#6a7a98'][i % 3]} stroke={INK} strokeWidth={4} />)}
        {[[200, 'INSURANCE'], [900, 'ENERGY ⚡'], [1600, 'RAILROAD 🚂']].map(([x, l]) => <g key={l as string} transform={`translate(${x} 300)`}><rect x={-150} y={-36} width={300} height={64} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>{l}</text></g>)}</svg></Depth>
      <Floor y={860} c="#5a5a64" top="#7a7a84" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform={`translate(${train} 820)`} stroke={INK} strokeWidth={6}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-i * 230} 0)`}><rect x={-100} y={-90} width={200} height={90} rx={10} fill={i ? '#c0283a' : '#2a3a6a'} /><circle cx={-60} cy={0} r={18} fill="#222" /><circle cx={60} cy={0} r={18} fill="#222" /></g>)}</g>
        {names && <g transform="translate(1150 480)">{[['CEO', 'GREG ABEL', 'since Jan 2026'], ['CHAIRMAN', 'HOWARD BUFFETT', 'since Sept 2026']].map(([a, b, c], i) => s > (i ? W('f631', 'howard') : W('f631', 'greg')) && <g key={a} transform={`translate(${(i - 0.5) * 520} 0)`}><rect x={-230} y={-90} width={460} height={180} rx={16} fill="#2a2016" stroke={GOLD} strokeWidth={6} /><text y={-30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={GOLD}>{a}</text><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={52} fill="#fff">{b}</text><text y={66} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={28} fill="#e8d4a8">{c}</text></g>)}</g>}
        {s >= T('f633') && s < T('t6x3') && <g transform="translate(1150 460)">{['🏥', '🏫', '🍎'].map((e, i) => <text key={e} x={(i - 1) * 200} y={0} textAnchor="middle" fontSize={120} opacity={prog(s, T('f633') + 0.8 + i * 0.6, 0.4)}>{e}</text>)}<text y={110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">SHARES → FOUNDATIONS → GOOD CAUSES</text></g>}
        {s >= T('f6x5') && <Sign x={1150} y={420} text="BRK · B SHARES" w={420} size={44} c="#fffdf4" t={T('f6x5')} />}
        <FinnAt id="f8" poses={[{t: 0, p: 'present'}, {t: T('f631'), p: 'point'}, {t: T('t610'), p: 'idle'}, {t: T('f632'), p: 'present'}, {t: T('f633'), p: 'point'}, {t: T('r6x4'), p: 'idle'}, {t: T('f6x5'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t610'), e: 'laugh'}, {t: T('f632'), e: 'focused'}, {t: T('r6x4'), e: 'happy'}, {t: T('f6x5'), e: 'smirk'}]} />
        <Enter t={T('t610')} t2={T('f632') + 0.4}><Side id="t6" who="tyler" poses={[{t: 0, p: 'phone'}]} exprs={[{t: 0, e: 'worried'}]} /></Enter>
        <Enter t={T('r6x4')} t2={T('t6x3') - 0.2}><Side id="r7" who="ruth" poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
        <Enter t={T('t6x3')}><Side id="t6b" who="tyler" poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f6x5'), e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={7} year="BRK" title="WHAT HAPPENS TO HIS COMPANY?" color={GOLD} />
  </AbsoluteFill>;
};

// ================= CH8 – his last warning =================
export const CasinoScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f634'); const sw = useTalk('swipe'); const farm = s >= T('f636') && s < T('s602');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t611'), x: 1250, y: 540, z: 1.08}, {t: T('f636'), x: 960, y: 540, z: 1.0}, {t: T('s602'), x: 1250, y: 520, z: 1.08}, {t: T('r611'), x: 1100, y: 540, z: 1.04}, {t: T('f6x6'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#14040a'}}>
    <Cam keys={hold(cam)}>
      <Bg bg={farm ? 'linear-gradient(#9fd8ff 0%, #e8f8ff 60%)' : 'radial-gradient(ellipse at 50% 30%, #5a0a2a 0%, #14040a 75%)'} />
      {!farm && <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 40}, (_, i) => <circle key={i} cx={-200 + (i * 61) % 2300} cy={60 + (i % 3) * 30} r={10} fill={['#ff4a8a', GOLD, '#47d7ff'][i % 3]} opacity={0.5 + 0.5 * Math.sin(s * 6 + i)} />)}
        <text x={960} y={220} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={GOLD} style={{filter: `drop-shadow(0 0 30px ${GOLD})`}}>STOCK MARKET CASINO?</text></svg>}
      {farm && <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><path d="M-300,620 Q600,520 1300,600 T2220,580 L2220,1200 L-300,1200Z" fill="#6ac86a" />{[[500, 'FACTORY'], [1000, 'FARM'], [1500, 'SHOP']].map(([x, l]) => <g key={l as string} transform={`translate(${x} 600)`} stroke={INK} strokeWidth={6}><rect x={-110} y={-160} width={220} height={160} fill="#e8c8a0" /><path d="M-130,-160 L0,-240 L130,-160Z" fill="#a8543a" /><text y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK} stroke="none">{l}</text></g>)}<text x={960} y={160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill="#1a4a2a">OWN GOOD BUSINESSES · HOLD FOR YEARS</text></svg></Depth>}
      <Floor y={860} c={farm ? '#4aa84a' : '#2a0a14'} top={farm ? '#6ac86a' : '#5a1a2a'} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!farm && s < T('s602') && <g transform="translate(1150 560)" stroke={INK} strokeWidth={8}><rect x={-200} y={-220} width={400} height={360} rx={30} fill="#c0283a" /><rect x={-160} y={-170} width={320} height={160} rx={14} fill="#1a1a22" />{[0, 1, 2].map((i) => <text key={i} x={-100 + i * 100} y={-60} textAnchor="middle" fontSize={80}>{['🚀', '🎲', '💸'][(i + Math.floor(s * 6)) % 3]}</text>)}<rect x={210} y={-160} width={24} height={150} fill="#c9ccd6" /><circle cx={222} cy={-170} r={26} fill={RED} /></g>}
        {farm && <g transform="translate(1150 470)"><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={GOLD} stroke={INK} strokeWidth={7} paintOrder="stroke">FAVORITE HOLDING PERIOD:</text><text y={110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">FOREVER</text></g>}
        <FinnAt id="f9" poses={[{t: 0, p: 'present'}, {t: T('f635'), p: 'point'}, {t: T('t611'), p: 'idle'}, {t: T('f636'), p: 'present'}, {t: T('s602'), p: 'facepalm'}, {t: T('f6x6'), p: 'point'}]} exprs={[{t: 0, e: 'worried'}, {t: T('t611'), e: 'laugh'}, {t: T('f636'), e: 'happy'}, {t: T('s602'), e: 'smirk'}, {t: T('f6x6'), e: 'focused'}]} />
        <Enter t={T('t611')} t2={T('f636') + 0.4}><Side id="t7" who="tyler" poses={[{t: 0, p: 'facepalm'}]} exprs={[{t: 0, e: 'sad'}]} /></Enter>
        <Enter t={T('s602')} t2={T('f6x6')}><Swipe x={1620} y={470} s={0.55} talk={sw} mood={s > T('r611') ? 'sad' : 'sly'} /></Enter>
        <Enter t={T('r611')} t2={T('f6x6') + 1.5} from={-900}><Side id="r8" who="ruth" x={720} y={660} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={8} year="🎰" title="HIS LAST WARNING" color={RED} />
    {s > T('f6x6') + 0.2 && <Card x={560} y={300} w={1100} t={T('f6x6') + 0.2} title="INVESTING vs GAMBLING" color={G} size={44}><div>owning businesses ✅ · betting on prices ❌</div></Card>}
  </AbsoluteFill>;
};

// ================= CH9 – five lessons (Omaha porch) =================
const LESSONS: [string, string][] = [['f638', '1 · START EARLY'], ['r612', '2 · LIVE BELOW YOUR MEANS'], ['f639', '3 · BE PATIENT'], ['t612', "4 · DON'T GAMBLE"], ['f640', '5 · DECIDE WHAT MONEY IS FOR']];
export const LessonsScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f637'); const wt = useTalk('will');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r612'), x: 1250, y: 540, z: 1.06}, {t: T('f639'), x: 960, y: 540, z: 1.0}, {t: T('t612'), x: 1250, y: 540, z: 1.06}, {t: T('f640'), x: 960, y: 540, z: 1.0}, {t: T('w605'), x: 1250, y: 520, z: 1.06}, {t: T('f641'), x: 960, y: 540, z: 1.0}, {t: T('r6x3'), x: 1250, y: 540, z: 1.06}];
  return <AbsoluteFill style={{background: '#1a1408'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#ffd8a8 0%, #fff0d8 60%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><rect x={-300} y={560} width={2520} height={60} fill="#c9a26a" />{Array.from({length: 22}, (_, i) => <rect key={i} x={-300 + i * 120} y={480} width={16} height={100} fill="#e8d4b0" stroke="#a8845a" strokeWidth={3} />)}</svg></Depth>
      <Floor y={860} c="#a8845a" top="#c9a26a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1100 110)">{LESSONS.map(([id, l], i) => s > T(id) - 0.1 && <g key={id} transform={`translate(0 ${i * 92}) scale(${prog(s, T(id) - 0.1, 0.3, Easing.out(Easing.back(1.6)))})`}><rect x={-380} y={0} width={760} height={76} rx={14} fill="rgba(30,20,8,0.9)" stroke={GOLD} strokeWidth={5} /><text y={52} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill="#fff">{l}</text></g>)}</g>
        <FinnAt id="f10" poses={[{t: 0, p: 'present'}, {t: T('f638'), p: 'point'}, {t: T('r612'), p: 'idle'}, {t: T('f639'), p: 'point'}, {t: T('t612'), p: 'idle'}, {t: T('f640'), p: 'present'}, {t: T('w605'), p: 'idle'}, {t: T('f641'), p: 'armsUp'}, {t: T('r6x3'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t612'), e: 'laugh'}, {t: T('f640'), e: 'happy'}, {t: T('f641'), e: 'happy'}]} />
        <Enter t={T('r612')} t2={T('f639')}><Side id="r9" who="ruth" poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
        <Enter t={T('t612')} t2={T('f640')}><Side id="t8" who="tyler" poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        <Enter t={T('w605')} t2={T('f641') + 0.5}><WillScroll x={1650} y={520} s={0.55} talk={wt} /></Enter>
        <Enter t={T('r6x3')}><Side id="r9b" who="ruth" poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={9} year="🎓" title="WHAT YOU CAN LEARN" color={GOLD} />
  </AbsoluteFill>;
};

// ================= OUTRO – sunset memorial =================
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('t613'); const wt = useTalk('will');
  const cam: K[] = [{t: t0 - 0.3, x: 1060, y: 540, z: 1.04}, {t: T('f642'), x: 960, y: 540, z: 1.0}, {t: T('f643'), x: 1000, y: 530, z: 1.04}, {t: T('f644'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#2a1010'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#ff9a5a 0%, #ffd09a 45%, #fff0d0 70%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><circle cx={1500} cy={380} r={120} fill="#fff2c0" style={{filter: 'drop-shadow(0 0 60px #fff2c0)'}} /><path d="M-300,640 Q500,560 1200,620 T2220,600 L2220,1200 L-300,1200Z" fill="#d8a06a" /></svg></Depth>
      <Floor y={860} c="#a8744a" top="#c9945a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s > T('f642') && <g transform="translate(1150 400)" opacity={prog(s, T('f642'), 0.8)}><rect x={-330} y={-110} width={660} height={220} rx={20} fill="rgba(255,253,244,0.95)" stroke={INK} strokeWidth={8} /><text y={-20} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={64} fill="#5a3a1a">Thank you, Warren</text><text y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill="#8a6a4a">1930 – 2026</text></g>}
        {s > T('f643') && <g><Moth x={1500} y={600} s={1.8} /><circle cx={1600} cy={700} r={14} fill="#c9a26a" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((i) => <ellipse key={i} cx={1660 + i * 40} cy={760} rx={12} ry={8} fill="#2a1a0a" />)}<Sign x={1600} y={830} text="THE CRUMB TRUST" w={320} size={30} c="#fffdf4" t={W('f643', 'crumb trust') - 0.2} /></g>}
        <FinnAt id="f11" poses={[{t: 0, p: 'idle'}, {t: T('f642'), p: 'present'}, {t: T('f643'), p: 'point'}, {t: T('f644'), p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f642'), e: 'focused'}, {t: T('f643'), e: 'laugh'}, {t: T('f644'), e: 'happy'}]} />
        {s < T('r613') - 0.2 && <Side id="t9" who="tyler" x={720} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} />}
        <Enter t={T('r613')} t2={T('f643')} from={-900}><Side id="r10" who="ruth" x={720} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
        <Enter t={T('w606')} t2={T('f644')}><WillScroll x={1250} y={560} s={0.45} talk={wt} /></Enter>
      </svg>
    </Cam>
    {s > T('f642') && s < T('f643') && <Card x={330} y={720} w={600} t={T('f642') + 0.4} title="WHO GETS IT?" color={GOLD} size={36}><div>mostly the world 🌍 — by 2034</div></Card>}
    {s > T('f644') + 1.5 && <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', transform: `scale(${prog(s, T('f644') + 1.5, 0.4, Easing.out(Easing.back(1.6)))})`}}><span style={{display: 'inline-block', padding: '18px 50px', background: '#ff0033', color: '#fff', fontFamily: S.bold, fontWeight: 900, fontSize: 64, borderRadius: 18, border: '6px solid #fff', boxShadow: '0 0 40px #ff0033'}}>LIKE & SUBSCRIBE ▶</span></div>}
  </AbsoluteFill>;
};
export {Particles, interpolate, clamp, Warren};
