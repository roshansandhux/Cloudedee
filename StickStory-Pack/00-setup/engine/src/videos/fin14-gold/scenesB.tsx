// fin14 scenes B: ch5 three more reasons (gym: flexing dollar → emergency-cash ATM → exit-door stampede), ch6 history (sepia 1980 living
// room + sock drawer + two crash charts), ch7 FOMO trap (Gold & Pawn shop counter), ch8 is gold bad? (pie kitchen + central-bank vault),
// ch9 five rules (park with turtle), ending (sunset porch, sock drawer heirloom, moth with gold button). Fictional characters only.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Swipe} from '../fin08-nvidia/kit';
import {Card, ChapterCard, Coin, Floor, G, GOLD, Goldie, hold, INK, Moth, PriceChart, RED, RUTH14, Sign, T, TYLER14, useTalk, W, Who} from './kit';
import {Enter, FinnAt} from './scenesA';

const Bg: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: bg}} />;
const Dollar: React.FC<{x: number; y: number; s?: number; flex?: number}> = ({x, y, s = 1, flex = 0}) => { const {s: sec} = useSec();
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7}>
    <path d={`M-150,-20 Q-230,${-60 - flex * 60} -210,${-130 - flex * 40}`} fill="none" strokeWidth={22} strokeLinecap="round" stroke="#2a6a3a" /><circle cx={-210} cy={-150 - flex * 40} r={34} fill="#3a8a4a" />
    <path d={`M150,-20 Q230,${-60 - flex * 60} 210,${-130 - flex * 40}`} fill="none" strokeWidth={22} strokeLinecap="round" stroke="#2a6a3a" /><circle cx={210} cy={-150 - flex * 40} r={34} fill="#3a8a4a" />
    <rect x={-160} y={-90} width={320} height={180} rx={12} fill="#a8d8a0" /><circle r={56} fill="#d8f0d0" /><text y={24} textAnchor="middle" fontFamily="Anton, Impact" fontSize={76} fill="#2a6a3a" stroke="none">$</text>
    {[-36, 36].map((ex) => <circle key={ex} cx={ex} cy={-20} r={7} fill={INK} stroke="none" />)}<path d={`M-26,20 Q0,${34 + Math.sin(sec * 3) * 3} 26,20`} fill="none" strokeWidth={5} />
    <path d="M-60,90 L-70,150 M60,90 L70,150" strokeWidth={14} strokeLinecap="round" /></g>; };

// ================= CH5 – three more reasons =================
export const ReasonsScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f522'); const sw = useTalk('swipe'); const gt = useTalk('goldie');
  const part = s < T('f524') ? 0 : s < T('f525') ? 1 : 2; const flex = 0.5 + 0.5 * Math.sin(s * 3);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t5x2'), x: 1250, y: 540, z: 1.08}, {t: T('f524'), x: 960, y: 540, z: 1.0}, {t: T('s501'), x: 1250, y: 520, z: 1.1}, {t: T('r505'), x: 1000, y: 540, z: 1.04}, {t: T('f525'), x: 960, y: 540, z: 1.0}, {t: T('o507'), x: 1300, y: 520, z: 1.1}];
  return <AbsoluteFill style={{background: '#101018'}}>
    <Cam keys={hold(cam)}>
      <Bg bg={['linear-gradient(#3a3a4a 0%, #1a1a24 100%)', 'linear-gradient(#5a1a1a 0%, #200808 100%)', 'linear-gradient(#20304a 0%, #0a1020 100%)'][part]} />
      {part === 0 && <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-100 + i * 420} 560)`} stroke={INK} strokeWidth={6}><rect x={-120} y={-10} width={240} height={20} fill="#8a8a9a" /><circle cx={-130} r={50} fill="#2a2a34" /><circle cx={130} r={50} fill="#2a2a34" /></g>)}<text x={960} y={150} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#ff9a3c">MUSCLE MONEY GYM</text></svg></Depth>}
      {part === 1 && <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 8}, (_, i) => <rect key={i} x={-300 + i * 300} y={180} width={10} height={600} fill="#5a2a2a" />)}<text x={960} y={150} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={RED}>STOCKS ▼ −5%</text></svg></Depth>}
      <Floor y={860} c={['#2a2a34', '#3a1414', '#1a2438'][part]} top={['#4a4a5a', '#5a2222', '#2a3a5a'][part]} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {part === 0 && <g><Dollar x={1080} y={560} s={1.1} flex={flex} /><Sign x={1080} y={250} text="DOLLAR: ~18-MONTH HIGH 💪" w={620} size={36} c="#eef8ee" t={W('f522', 'highest')} />
          {s > T('f523') && <g transform="translate(1600 500)"><Goldie x={0} y={0} s={0.28} talk={0} mood="sad" /><text y={120} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">pricier abroad</text></g>}</g>}
        {part === 1 && <g transform="translate(1100 560)" stroke={INK} strokeWidth={8}><rect x={-170} y={-300} width={340} height={480} rx={20} fill="#c9ccd6" /><rect x={-130} y={-260} width={260} height={130} rx={10} fill="#1a2a3a" /><text y={-180} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#7ef7c8" stroke="none">SELL GOLD → CASH</text>
          <rect x={-110} y={-80} width={220} height={20} rx={8} fill={INK} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-60 + i * 50} ${-60 + ((s * 200 + i * 80) % 260)})`}><Coin x={0} y={0} s={0.35} /></g>)}</g>}
        {part === 2 && <g><g transform="translate(1100 860)" stroke={INK} strokeWidth={8}><rect x={-140} y={-420} width={280} height={420} fill="#2a8a4a" /><rect x={-170} y={-470} width={340} height={60} fill={G} /><text y={-428} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={INK} stroke="none">EXIT ➜</text></g>
          {Array.from({length: 7}, (_, i) => { const a = ((s - T('f525')) * 0.6 + i / 7) % 1; return <g key={i} transform={`translate(${1700 - a * 600} ${780 - (i % 2) * 30}) scale(${1 - a * 0.5})`} opacity={1 - a}><circle cy={-120} r={30} fill="#ffd9b0" stroke={INK} strokeWidth={5} /><rect x={-28} y={-90} width={56} height={90} rx={18} fill={['#3f8cff', '#ff7a3a', '#9b6bff'][i % 3]} stroke={INK} strokeWidth={5} /><Coin x={34} y={-50} s={0.25} /></g>; })}
          <Sign x={1100} y={250} text="GOLD FUNDS: BIG OUTFLOWS" w={600} size={36} c="#fffdf4" t={T('f525') + 0.6} /></g>}
        <FinnAt id="f6" poses={[{t: 0, p: 'present'}, {t: T('f523'), p: 'point'}, {t: T('t5x2'), p: 'idle'}, {t: T('f524'), p: 'present'}, {t: T('s501'), p: 'idle'}, {t: T('f525'), p: 'point'}, {t: T('f5x5'), p: 'present'}, {t: T('o507'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t5x2'), e: 'laugh'}, {t: T('f524'), e: 'worried'}, {t: T('s501'), e: 'smirk'}, {t: T('f525'), e: 'focused'}]} />
        <Enter t={T('t5x2')} t2={T('f524') - 0.1}><Who id="t5" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></Enter>
        <Enter t={T('s501')} t2={T('f525') - 0.1}><Swipe x={1600} y={470} s={0.55} talk={sw} mood={s > T('r505') ? 'sad' : 'sly'} /></Enter>
        <Enter t={T('r505')} t2={T('f525') - 0.1} from={-900}><Who id="r5" who="ruth" x={640} y={660} R={80} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></Enter>
        <Enter t={T('o507')}><Goldie x={1650} y={560} s={0.4} talk={gt} mood="sad" /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={5} year="REASONS 2–4" title="DOLLAR · CASH · HYPE" color="#ff9a3c" />
    {part === 1 && s > T('f524') + 0.3 && s < T('s501') && <Card x={260} y={140} w={900} t={T('f524') + 0.3} title="REASON 3: FORCED SELLING" color={RED} size={40}><div>sell gold → cover losses elsewhere</div></Card>}
  </AbsoluteFill>;
};

// ================= CH6 – history (sepia 1980 living room) =================
export const HistoryScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f526'); const gt = useTalk('goldie'); const c2011 = s >= T('f528');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r506'), x: 1250, y: 540, z: 1.08}, {t: T('f527'), x: 960, y: 540, z: 1.0}, {t: T('r507'), x: 1250, y: 560, z: 1.1}, {t: T('f5x3'), x: 960, y: 540, z: 1.0}, {t: T('t506'), x: 1250, y: 540, z: 1.08}, {t: T('f529'), x: 960, y: 540, z: 1.0}, {t: T('o508'), x: 1300, y: 520, z: 1.1}];
  return <AbsoluteFill style={{background: '#2a2014'}}>
    <Cam keys={hold(cam)}>
      <div style={{filter: 'sepia(0.7) saturate(1.3)', position: 'absolute', inset: 0}}>
        <Bg bg="linear-gradient(#d8a86a 0%, #a8784a 100%)" />
        <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 24}, (_, i) => <rect key={i} x={-300 + i * 110} y={0} width={55} height={900} fill="#c8945a" opacity={0.5} />)}<rect x={200} y={200} width={300} height={220} rx={20} fill="#5a4a3a" stroke={INK} strokeWidth={8} /><rect x={225} y={225} width={250} height={170} rx={12} fill="#7a9a8a" /></svg></Depth>
        <Floor y={860} c="#7a5a3a" top="#9a7a52" />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <PriceChart x={720} y={200} w={900} h={360} pts={c2011 ? [[0, 1300], [0.25, 1700], [0.4, 1921], [0.6, 1600], [0.8, 1250], [1, 1050]] : [[0, 300], [0.12, 850], [0.3, 450], [0.55, 380], [0.8, 290], [1, 252]]} min={c2011 ? 900 : 150} max={c2011 ? 2100 : 950}
          t={c2011 ? T('f528') : W('f527', 'fell')} d={2.5} color={c2011 ? '#ff9a3c' : GOLD} labels={c2011 ? [[2, '≈ $1,921 · 2011'], [5, '≈ $1,050 · 2015']] : [[1, '≈ $850 · 1980'], [5, '≈ $252 · 1999']]} title={c2011 ? 'ROUND 2: 2011 → 2015 · ≈ −45%' : 'ROUND 1: 1980 → 1999 · ≈ −70%'} />
        {s > T('r507') - 0.3 && s < T('f528') && <g transform="translate(1180 760)" stroke={INK} strokeWidth={7}><rect x={-200} y={-60} width={400} height={120} rx={10} fill="#8a5a2a" /><rect x={-180} y={-50} width={360} height={60} rx={8} fill="#a8743a" /><circle cy={-20} r={10} fill={GOLD} /><g transform="translate(0 -110)"><path d="M-60,-40 Q0,-70 60,-40 L50,40 Q0,60 -50,40Z" fill="#ff9ec0" /><Coin x={0} y={-10} s={0.35} /></g></g>}
        <FinnAt id="f7" poses={[{t: 0, p: 'present'}, {t: T('r506'), p: 'idle'}, {t: T('f527'), p: 'point'}, {t: T('r507'), p: 'idle'}, {t: T('f528'), p: 'point'}, {t: T('t506'), p: 'idle'}, {t: T('f529'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r507'), e: 'laugh'}, {t: T('f528'), e: 'worried'}, {t: T('t506'), e: 'laugh'}, {t: T('f529'), e: 'focused'}]} />
        <Enter t={T('r506')} t2={T('t506') - 0.2}><Who id="r6" who="ruth" x={1720} y={660} R={84} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('r507'), p: 'shrug'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r507'), e: 'smirk'}]} /></Enter>
        <Enter t={T('t506')} t2={T('o508') - 0.2}><Who id="t6" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f529'), e: 'worried'}]} /></Enter>
        <Enter t={T('o508')}><Goldie x={1650} y={560} s={0.4} talk={gt} mood={s > T('r5x2') ? 'sad' : 'diva'} /></Enter>
        <Enter t={T('r5x2')} from={-900}><Who id="r6b" who="ruth" x={640} y={680} R={78} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={6} year="1980" title="HAS THIS HAPPENED BEFORE?" color={GOLD} />
    {s > T('f5x3') && s < T('f528') && <Card x={260} y={760} w={760} t={T('f5x3') + 0.2} title="MEANWHILE…" color={G} size={36}><div>savings & bonds kept paying interest</div></Card>}
  </AbsoluteFill>;
};

// ================= CH7 – the FOMO trap (Gold & Pawn shop) =================
export const FomoScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f530'); const tacos = s >= T('t508') && s < T('r508');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t507'), x: 1250, y: 540, z: 1.08}, {t: T('f532'), x: 960, y: 540, z: 1.0}, {t: T('t508'), x: 1250, y: 540, z: 1.08}, {t: T('r508'), x: 1250, y: 540, z: 1.08}, {t: T('f534'), x: 960, y: 540, z: 1.0}, {t: T('r5x1'), x: 1250, y: 540, z: 1.08}];
  const val = s < T('f533') ? 5600 : 5600 - 2100 * prog(s, T('f533'), 1.2);
  return <AbsoluteFill style={{background: '#1a0c14'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#4a1a30 0%, #1a0810 100%)" />
      <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><rect x={-300} y={80} width={2520} height={110} fill="#2a0a18" /><text x={960} y={160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill={GOLD} style={{filter: `drop-shadow(0 0 20px ${GOLD})`}}>GOLD & PAWN · WE BUY · WE SELL</text>
        {Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${200 + i * 380} 330)`}><rect x={-140} y={-80} width={280} height={160} rx={10} fill="rgba(255,220,120,0.15)" stroke="#8a6a3a" strokeWidth={5} /><Coin x={-50} y={0} s={0.5} /><Coin x={50} y={10} s={0.45} /></g>)}</svg></Depth>
      <Floor y={860} c="#3a1424" top="#5a2438" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1100 860)" stroke={INK} strokeWidth={8}><rect x={-380} y={-200} width={760} height={200} fill="#5a2a1a" /><rect x={-400} y={-220} width={800} height={30} fill="#8a4a2a" /></g>
        {!tacos && <g transform="translate(1100 470)"><Coin x={0} y={0} s={1.5} /><text y={-140} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={val < 5600 ? RED : '#fff'} stroke={INK} strokeWidth={7} paintOrder="stroke">${Math.round(val).toLocaleString('en-US')}</text>
          {s > W('f531', 'markup') && s < T('f533') && <Sign x={0} y={170} text="+ DEALER MARKUP" w={420} size={36} c={GOLD} t={W('f531', 'markup')} />}
          {s > T('f532') && s < T('f533') && <Sign x={0} y={250} text="SELL BACK: − A BIT" w={420} size={36} c="#fffdf4" t={T('f532') + 0.5} />}</g>}
        {tacos && <g>{Array.from({length: 24}, (_, i) => <g key={i} transform={`translate(${760 + (i % 8) * 90} ${300 + Math.floor(i / 8) * 90 - prog(s, T('t508') + i * 0.05, 1.5) * 500}) rotate(${i * 20})`} opacity={1 - prog(s, T('t508') + 1 + i * 0.05, 1.5)}><text textAnchor="middle" fontSize={70}>🌮</text></g>)}<text x={1100} y={680} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">−$2,000 ≈ 400 TACOS</text></g>}
        <FinnAt id="f8" poses={[{t: 0, p: 'present'}, {t: T('f531'), p: 'point'}, {t: T('t507'), p: 'idle'}, {t: T('f532'), p: 'present'}, {t: T('f533'), p: 'point'}, {t: T('t508'), p: 'idle'}, {t: T('f534'), p: 'present'}, {t: T('r5x1'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t507'), e: 'smirk'}, {t: T('f533'), e: 'worried'}, {t: T('f534'), e: 'focused'}]} />
        <Enter t={T('t507')} t2={T('r508') - 0.2}><Who id="t7" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'shrug'}, {t: T('t508'), p: 'headGrab'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f533'), e: 'worried'}, {t: T('t508'), e: 'shock'}]} sweat={s > T('f533')} /></Enter>
        <Enter t={T('r508')} t2={T('f534') - 0.2}><Who id="r7" who="ruth" x={1720} y={660} R={84} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></Enter>
        <Enter t={T('r5x1')}><Who id="r7b" who="ruth" x={1720} y={660} R={84} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={7} year="😱" title="THE FOMO TRAP" color="#ff4ad8" />
    {s > T('f534') + 0.2 && s < T('r5x1') && <Card x={620} y={140} w={1040} t={T('f534') + 0.2} title="CHASING =" color={RED} size={42}><div>buy high → panic → sell low 📉</div></Card>}
  </AbsoluteFill>;
};

// ================= CH8 – is gold bad? (vault + pie kitchen + spotlight) =================
export const FairScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f535'); const gt = useTalk('goldie'); const vault = s < T('f537'); const stage = s >= T('o509');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r509'), x: 1250, y: 540, z: 1.08}, {t: T('f538'), x: 960, y: 540, z: 1.0}, {t: T('o509'), x: 1250, y: 520, z: 1.1}, {t: T('t509'), x: 1250, y: 540, z: 1.08}, {t: T('f539'), x: 960, y: 540, z: 1.0}, {t: T('t5x5'), x: 1250, y: 540, z: 1.08}, {t: T('f5x6'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a1418'}}>
    <Cam keys={hold(cam)}>
      <Bg bg={vault ? 'linear-gradient(#2a3a4a 0%, #0a141c 100%)' : stage ? 'radial-gradient(ellipse at 60% 30%, #3a2a5a 0%, #0a0614 75%)' : 'linear-gradient(#f4e6d0 0%, #d8c4a0 100%)'} />
      {vault && <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><circle cx={1100} cy={460} r={330} fill="#4a5a6a" stroke={INK} strokeWidth={10} /><circle cx={1100} cy={460} r={260} fill="#3a4a5a" stroke={INK} strokeWidth={8} />{Array.from({length: 8}, (_, i) => <rect key={i} x={1090} y={200} width={20} height={70} fill="#8a9aaa" transform={`rotate(${i * 45} 1100 460)`} />)}<text x={1100} y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#cfe0f0">CENTRAL BANK VAULT</text></svg></Depth>}
      {stage && <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><path d="M1250,-100 L1050,860 L1450,860Z" fill="#fff2c0" opacity={0.18} /></svg>}
      <Floor y={860} c={vault ? '#2a3440' : stage ? '#2a1a3a' : '#b89a6a'} top={vault ? '#4a5a6a' : stage ? '#4a3a6a' : '#d8b88a'} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {vault && s > W('f536', 'three hundred') && <g transform="translate(1100 470)"><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={130} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke">321 t</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">bought by central banks · Q3 2026</text></g>}
        {!vault && !stage && <g transform="translate(1100 470)" stroke={INK} strokeWidth={8}><circle r={230} fill="#3f8cff" /><path d="M0,0 L0,-230 A230,230 0 0 1 135,-186Z" fill={GOLD} />
          <text x={50} y={-280} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill={INK} stroke="none">GOLD = A SMALL SLICE</text><text y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke="none">everything else</text></g>}
        {s >= T('f538') && s < T('o509') && <Sign x={1100} y={780} text="TOO MUCH · WRONG TIME · WRONG REASON" w={900} size={34} c="#fffdf4" t={T('f538') + 0.3} />}
        <FinnAt id="f9" poses={[{t: 0, p: 'present'}, {t: T('f536'), p: 'point'}, {t: T('f537'), p: 'present'}, {t: T('r509'), p: 'idle'}, {t: T('f538'), p: 'point'}, {t: T('o509'), p: 'idle'}, {t: T('f539'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r509'), e: 'laugh'}, {t: T('f538'), e: 'focused'}, {t: T('f539'), e: 'happy'}]} />
        <Enter t={T('r509')} t2={T('f538') + 0.2}><Who id="r8" who="ruth" x={1720} y={660} R={84} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
        <Enter t={T('o509')} t2={T('t509') - 0.1}><Goldie x={1250} y={560} s={0.45} talk={gt} /></Enter>
        {s > T('t509') - 0.1 && <Goldie x={1050} y={560} s={0.38} talk={gt} />}
        <Enter t={T('t509')}><Who id="t8" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'shrug'}, {t: T('f539'), p: 'present'}]} exprs={[{t: 0, e: 'worried'}, {t: T('f539'), e: 'happy'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={8} year="⚖️" title="SO IS GOLD BAD?" color={G} />
    {s > T('f537') && s < T('r509') && <Card x={620} y={120} w={1060} t={T('f537') + 0.2} title="WHY PEOPLE KEEP SOME GOLD" color={G} size={40}><div>can help when other things crash</div>{s > T('f5x4') && <div>no company or government promise behind it</div>}</Card>}
  </AbsoluteFill>;
};

// ================= CH9 – five rules (park with turtle) =================
const RULES: [string, string][] = [['f541', '1 · NOTHING IS 100% SAFE'], ['r510', '2 · SPREAD IT OUT'], ['f542', '3 · INVEST SLOWLY, MONTHLY'], ['t510', '4 · NO RENTED-LAMBO ADVICE'], ['f543', '5 · KNOW WHY YOU BUY']];
export const RulesScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f540'); const sw = useTalk('swipe');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r510'), x: 1250, y: 540, z: 1.06}, {t: T('f542'), x: 960, y: 540, z: 1.0}, {t: T('t510'), x: 1250, y: 540, z: 1.06}, {t: T('f543'), x: 960, y: 540, z: 1.0}, {t: T('s502'), x: 1250, y: 520, z: 1.08}, {t: T('f544'), x: 960, y: 540, z: 1.0}, {t: T('t5x3'), x: 1250, y: 540, z: 1.06}];
  const tx = 200 + ((s - t0) * 14) % 1500;
  return <AbsoluteFill style={{background: '#0e2a14'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#9fd8ff 0%, #e8f8ff 60%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${-200 + i * 300} 640)`}><rect x={-14} y={-160} width={28} height={160} fill="#6a4a2a" /><circle cy={-200} r={90} fill={['#3a9a4a', '#4ab45a', '#2a8a3a'][i % 3]} /></g>)}</svg></Depth>
      <Floor y={860} c="#4aa84a" top="#6ac86a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform={`translate(${tx} 850)`} stroke={INK} strokeWidth={5}><ellipse cx={0} cy={-30} rx={60} ry={36} fill="#3a8a4a" /><circle cx={60} cy={-30} r={18} fill="#7ac86a" /><circle cx={66} cy={-34} r={4} fill={INK} /></g>
        <g transform="translate(1100 120)">{RULES.map(([id, l], i) => s > T(id) - 0.1 && <g key={id} transform={`translate(0 ${i * 92}) scale(${prog(s, T(id) - 0.1, 0.3, Easing.out(Easing.back(1.6)))})`}><rect x={-360} y={0} width={720} height={76} rx={14} fill="rgba(10,30,14,0.9)" stroke={GOLD} strokeWidth={5} /><text y={52} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill="#fff">{l}</text></g>)}</g>
        <FinnAt id="f10" poses={[{t: 0, p: 'present'}, {t: T('f541'), p: 'point'}, {t: T('r510'), p: 'idle'}, {t: T('f542'), p: 'point'}, {t: T('t510'), p: 'idle'}, {t: T('f543'), p: 'point'}, {t: T('s502'), p: 'facepalm'}, {t: T('f544'), p: 'present'}, {t: T('t5x3'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t510'), e: 'laugh'}, {t: T('f543'), e: 'focused'}, {t: T('s502'), e: 'smirk'}, {t: T('t5x3'), e: 'happy'}]} />
        <Enter t={T('r510')} t2={T('f542')}><Who id="r9" who="ruth" x={1720} y={680} R={80} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
        <Enter t={T('t510')} t2={T('f543') + 0.3}><Who id="t9" who="tyler" x={1720} y={680} R={80} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        <Enter t={T('s502')} t2={T('f544')}><Swipe x={1620} y={480} s={0.5} talk={sw} mood={s > T('r511') ? 'sad' : 'sly'} /></Enter>
        <Enter t={T('r511')} t2={T('f544')}><Who id="r9b" who="ruth" x={1830} y={700} R={72} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        <Enter t={T('t5x3')}><Who id="t9b" who="tyler" x={1720} y={680} R={80} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={9} year="👛" title="WHAT IT MEANS FOR YOU" color={GOLD} />
  </AbsoluteFill>;
};

// ================= OUTRO – sunset porch =================
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('t511'); const gt = useTalk('goldie');
  const cam: K[] = [{t: t0 - 0.3, x: 1100, y: 540, z: 1.06}, {t: T('o510'), x: 1250, y: 520, z: 1.1}, {t: T('f545'), x: 960, y: 540, z: 1.0}, {t: T('r512'), x: 1200, y: 540, z: 1.08}, {t: T('f546'), x: 1150, y: 520, z: 1.12}, {t: T('f547'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#2a1010'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#ff8a4a 0%, #ffc88a 45%, #ffe8c0 70%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><circle cx={1550} cy={360} r={120} fill="#fff2c0" style={{filter: 'drop-shadow(0 0 60px #fff2c0)'}} /><path d="M-300,640 Q500,540 1200,620 T2220,600 L2220,1200 L-300,1200Z" fill="#c9845a" /></svg></Depth>
      <Floor y={860} c="#8a5a3a" top="#b8825a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1150 860)" stroke={INK} strokeWidth={8}><rect x={-320} y={-330} width={640} height={330} fill="#e8c8a0" /><path d="M-360,-330 L0,-470 L360,-330Z" fill="#a8543a" /><rect x={-80} y={-200} width={160} height={200} fill="#7a4a2a" /><rect x={160} y={-250} width={120} height={110} fill="#cfe8ff" /></g>
        {s > T('r512') && <g transform="translate(1500 760)" stroke={INK} strokeWidth={6}><rect x={-140} y={-60} width={280} height={120} rx={10} fill="#a8743a" /><rect x={-120} y={-50} width={240} height={50} rx={8} fill="#c9945a" /><g transform="translate(0 -90)"><path d="M-50,-30 Q0,-55 50,-30 L40,30 Q0,48 -40,30Z" fill="#ff9ec0" /><Coin x={0} y={-6} s={0.28} /></g></g>}
        {s > T('f546') && <g><Moth x={1500} y={560} s={1.8} /><circle cx={1590} cy={600} r={22} fill={GOLD} stroke={INK} strokeWidth={4} style={{filter: `drop-shadow(0 0 10px ${GOLD})`}} /></g>}
        <FinnAt id="f11" poses={[{t: 0, p: 'idle'}, {t: T('f545'), p: 'present'}, {t: T('r512'), p: 'idle'}, {t: T('f546'), p: 'point'}, {t: T('f547'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f545'), e: 'focused'}, {t: T('f546'), e: 'laugh'}, {t: T('f547'), e: 'happy'}]} />
        {s < T('f545') - 0.2 && <Who id="t10" who="tyler" x={700} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'holdLook'}]} exprs={[{t: 0, e: 'happy'}]} prop={<Coin x={0} y={0} s={0.5} />} />}
        <Enter t={T('o510')} t2={T('f545') + 0.2}><Goldie x={1650} y={560} s={0.4} talk={gt} /></Enter>
        <Enter t={T('r512')} from={-900}><Who id="r10" who="ruth" x={700} y={660} R={84} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f547'), p: 'armsUp'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f547'), e: 'happy'}]} /></Enter>
        <Enter t={T('o5x2')} t2={T('f546') + 0.2}><Goldie x={1700} y={560} s={0.35} talk={gt} mood="sad" /></Enter>
      </svg>
    </Cam>
    {s > T('f545') && s < T('r512') && <Card x={560} y={110} w={1080} t={T('f545') + 0.2} title="WHY GOLD CRASHED" color={GOLD} size={40}><div>rates ↑ · dollar ↑ · forced selling · hype ran out</div></Card>}
    {s > T('f547') && <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', transform: `scale(${prog(s, T('f547') + 0.3, 0.4, Easing.out(Easing.back(1.6)))})`}}><span style={{display: 'inline-block', padding: '18px 50px', background: '#ff0033', color: '#fff', fontFamily: S.bold, fontWeight: 900, fontSize: 64, borderRadius: 18, border: '6px solid #fff', boxShadow: '0 0 40px #ff0033'}}>LIKE & SUBSCRIBE ▶</span></div>}
  </AbsoluteFill>;
};
export {Particles, interpolate, clamp};
