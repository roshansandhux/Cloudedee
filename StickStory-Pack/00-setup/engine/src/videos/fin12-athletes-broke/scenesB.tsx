// fin12 scenes B: everyone wants a piece (line of "cousins" at Ray's door), the sure thing (Mr. Promise's shady office), the big-money brain
// (inside Ray's head), what smart athletes do (sunny practice field checklist), what it means for you (Finn's first job at an ice-cream window),
// ending (sunset stadium, one car, one pool, one real cousin). Fictional characters only.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Money} from '../ai-trillion-day/kit';
import {Gigi, Swipe} from '../fin08-nvidia/kit';
import {BigNum, Card, ChapterCard, FINN12, Floor, G, GOLD, hold, INK, Jersey, Moth, PROMISE, RAY, RED, RUTH12, Sign, Stadium, T, TYLER12, useTalk, W, Who} from './kit';

const slideIn = (s: number, t: number, from: number) => interpolate(prog(s, t - 0.4, 0.4), [0, 1], [from, 0]);
const Stick: React.FC<{x: number; y: number; c: string; i: number}> = ({x, y, c, i}) => { const {s} = useSec(); return <g transform={`translate(${x} ${y + Math.sin(s * 3 + i) * 4})`} stroke={INK} strokeWidth={5}><circle cy={-150} r={34} fill={['#ffd8b0', '#c98a5e', '#f2c08f', '#8a5a3a'][i % 4]} /><rect x={-30} y={-116} width={60} height={110} rx={20} fill={c} /><text y={-200} textAnchor="middle" fontSize={36}>{['💸', '🙏', '📄', '🤝'][i % 4]}</text></g>; };

// ================= CH5 – everyone wants a piece =================
export const CousinScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f325'); const jar = prog(s, T('r304'), 2);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('y307'), x: 1100, y: 520, z: 1.1}, {t: T('f326'), x: 960, y: 540, z: 1.0}, {t: T('r304'), x: 1250, y: 520, z: 1.15}, {t: T('f325b'), x: 960, y: 540, z: 1.0}, {t: T('y3x5'), x: 1000, y: 540, z: 1.1}];
  return <AbsoluteFill style={{background: '#f6d8a8'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#ffb36b 0%, #ffd8a8 70%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><g stroke={INK} strokeWidth={8}><rect x={1350} y={180} width={520} height={520} fill="#f2efe6" /><rect x={1530} y={440} width={160} height={260} fill="#8a5a2a" /><circle cx={1660} cy={580} r={10} fill={GOLD} /></g></svg></Depth>
      <Floor y={860} c="#c9a26a" top="#e8c890" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 9}, (_, i) => <Stick key={i} x={1290 - i * 66 + (1 - prog(s, T('y307'), 2)) * -900} y={860} c={['#3f8cff', '#e5302f', '#2f9a5a', '#8a3a6a', '#ff9a3c'][i % 5]} i={i} />)}
        {s > T('r304') && s < T('y3x5') && <g transform="translate(1180 700)" stroke={INK} strokeWidth={7}><path d="M-90,-160 L90,-160 L100,80 L-100,80Z" fill="rgba(200,240,255,0.4)" /><rect x={-90} y={80 - 240 * (1 - jar * 0.6)} width={180} height={240 * (1 - jar * 0.6)} fill="#7fd46a" strokeWidth={0} opacity={0.85} /><rect x={-100} y={-190} width={200} height={34} rx={8} fill={GOLD} /><text y={-210} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill={INK} stroke="none">GIVING BUDGET</text></g>}
        <Who id="f6" who="finn" x={330} y={660} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('y307'), p: 'idle'}, {t: T('f326'), p: 'present'}, {t: T('r304'), p: 'idle'}, {t: T('f325b'), p: 'point'}, {t: T('y3x5'), p: 'facepalm'}]} exprs={[{t: 0, e: 'focused'}, {t: T('y307'), e: 'smirk'}, {t: T('f326'), e: 'focused'}, {t: T('y3x5'), e: 'smirk'}]} />
        <Who id="ray4" who="ray" x={1450} y={640} R={88} L={RAY} clipY={1080} poses={[{t: 0, p: 'shrug'}, {t: T('y307'), p: 'present'}, {t: T('y3x5'), p: 'shrug'}]} exprs={[{t: 0, e: 'worried'}, {t: T('y307'), e: 'focused'}, {t: T('y3x5'), e: 'smirk'}]} /><Jersey x={1450} y={640} R={88} />
        {s > T('r304') - 0.4 && s < T('y3x5') && <g transform={`translate(${slideIn(s, T('r304'), 500)} 0)`}><Who id="r4" who="ruth" x={1750} y={660} R={80} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={5} year="🙏💸" title="EVERYONE WANTS A PIECE" color="#ff9a3c" />
    {s > T('f325b') && s < T('y3x5') && <Card x={560} y={120} w={760} t={T('f325b') + 0.2} title="LOVE WITH A LIMIT ❤️" color={G} size={42}><div>help people you love</div><div>without sinking the boat for everyone</div></Card>}
  </AbsoluteFill>;
};

// ================= CH6 – the sure thing (Mr. Promise's office) =================
export const SureScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('p302'); const sw = useTalk('swipe'); const ch = T('f327');
  const cam: K[] = [{t: t0 - 0.3, x: 1250, y: 520, z: 1.15}, {t: ch, x: 960, y: 540, z: 1.0}, {t: T('y3x7'), x: 860, y: 540, z: 1.1}, {t: T('f328b'), x: 960, y: 540, z: 1.0}, {t: T('p303'), x: 1250, y: 520, z: 1.15}, {t: T('r305'), x: 960, y: 540, z: 1.0}, {t: T('s301'), x: 1350, y: 480, z: 1.15}, {t: T('f330'), x: 960, y: 540, z: 1.0}];
  const deals = ["RAY'S ROCKET RIBS 🍖", 'NIGHTCLUB 🪩', 'CAR WASH ON THE MOON 🌙'];
  return <AbsoluteFill style={{background: '#1a0a1a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 60% 40%, #4a1a4a 0%, #1a081a 70%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible', opacity: s > W('f329', 'five hundred') - 0.2 && s < T('p303') ? 0.25 : 1}}>{deals.map((d, i) => <g key={d} transform={`translate(${380 + i * 560} 240) rotate(${(i - 1) * 4})`} stroke={INK} strokeWidth={6}><rect x={-230} y={-110} width={460} height={220} rx={14} fill={['#ffcf3a', '#ff7ad9', '#9fe8ff'][i]} /><text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK} stroke="none">{d}</text><text y={50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={RED} stroke="none">"GUARANTEED!"</text></g>)}</svg></Depth>
      <Floor y={860} c="#2a102a" top="#4a1a4a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <path d="M900,760 L1500,760 L1540,860 L860,860Z" fill="#5a3a22" stroke={INK} strokeWidth={8} />
        {s > T('p303') - 0.2 && s < T('r305') + 2 && <g transform="translate(1120 720) rotate(-6)" stroke={INK} strokeWidth={5}><rect x={-160} y={-60} width={320} height={120} fill="#fffdf4" />{Array.from({length: 6}, (_, i) => <path key={i} d={`M-140,${-40 + i * 16} H${120 - (i % 2) * 40}`} strokeWidth={i > 3 ? 1.5 : 3} />)}<text x={60} y={50} fontFamily="Kalam" fontWeight={700} fontSize={22} fill={RED} stroke="none">x_____</text></g>}
        {s > T('s301') - 0.4 && s < T('f330') + 1 && <g transform={`translate(${slideIn(s, T('s301'), 600)} 0)`}><Swipe x={1650} y={460} s={0.5} talk={sw} mood={s > T('f330') ? 'sad' : 'sly'} /></g>}
        <Who id="p2" who="promise" x={1300} y={590} R={88} L={PROMISE} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: ch, p: 'idle'}, {t: T('p303'), p: 'present'}, {t: T('r305'), p: 'recoil', stiff: 220}]} exprs={[{t: 0, e: 'laugh'}, {t: ch, e: 'smirk'}, {t: T('p303'), e: 'happy'}, {t: T('r305'), e: 'shock'}]} />
        <Who id="f7" who="finn" x={330} y={660} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: ch, p: 'present'}, {t: T('f328'), p: 'point'}, {t: T('y3x7'), p: 'idle'}, {t: T('f328b'), p: 'present'}, {t: T('f329'), p: 'point'}, {t: T('p303'), p: 'facepalm'}, {t: T('f330'), p: 'present'}]} exprs={[{t: 0, e: 'worried'}, {t: ch, e: 'focused'}, {t: T('f329'), e: 'angry'}, {t: T('f330'), e: 'focused'}]} />
        {s > T('y3x7') - 0.4 && s < T('r305') && <g transform={`translate(${slideIn(s, T('y3x7'), -500)} 0)`}><Who id="ray5" who="ray" x={700} y={640} R={86} L={RAY} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f328b'), p: 'think'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f328b'), e: 'worried'}]} /><Jersey x={700} y={640} R={86} /></g>}
        {s > T('r305') - 0.4 && s < T('s301') && <g transform={`translate(${slideIn(s, T('r305'), -500)} 0)`}><Who id="r5" who="ruth" x={700} y={660} R={84} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'angry'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={ch + 0.1} n={6} year="🤝❓" title='THE "SURE THING"' color="#ff7ad9" />
    {s > T('f327') && s < T('f328') && <Card x={600} y={420} w={720} t={T('f327') + 0.4} title="MR. PROMISE" color="#ff7ad9" size={40}><div>made-up character</div><div>…the type is very real</div></Card>}
    <BigNum x={1100} y={110} t={W('f329', 'five hundred')} t2={T('p303')} n={<Money from={0} to={500} t={W('f329', 'five hundred')} d={0.8} unit="M" />} sub="alleged fraud losses · athletes · 2004–2017 (EY)" color={RED} size={130} />
    {s > T('r305') && s < T('s301') && <Card x={1000} y={420} w={780} t={T('r305') + 0.3} title="🚩 RUN IF YOU HEAR" color={RED} size={50}><div>"guaranteed" · "secret"</div></Card>}
  </AbsoluteFill>;
};

// ================= CH7 – the big-money brain =================
export const BrainScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f330b'); const gt = useTalk('gigi'); const pay = s >= T('f330d');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g3x2'), x: 1250, y: 520, z: 1.15}, {t: T('r3x3'), x: 1250, y: 520, z: 1.15}, {t: T('t3x1'), x: 760, y: 540, z: 1.15}, {t: T('f330d'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#2a0a2a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 55% 45%, #ff9ac8 0%, #c25a8a 45%, #4a1a3a 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 14}, (_, i) => <path key={i} d={`M${-200 + i * 170},${200 + (i % 3) * 60} q60,-80 120,0 t120,0 t120,0`} fill="none" stroke="#ffc2dc" strokeWidth={22} strokeLinecap="round" opacity={0.5} />)}<text x={960} y={100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#fff">INSIDE RAY'S BRAIN 🧠</text></svg></Depth>
      <Floor y={880} c="#6a2a4a" top="#8a3a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!pay && <g transform="translate(1150 640)">{Array.from({length: 24}, (_, i) => <rect key={i} x={-220 + (i % 6) * 75} y={-Math.floor(i / 6) * 45} width={70} height={40} rx={5} fill="#7fd46a" stroke={INK} strokeWidth={4} />)}<Sign x={0} y={-260} text={s > T('f330c') ? '$2M = FOREVER?' : '$2M'} w={460} c="#fffdf4" size={44} />
          {s > W('f330c', 'fifty years') && <g transform="translate(0 150)"><text textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff">50 yrs: rent · food · insurance · surprises</text></g>}</g>}
        {s > T('r3x3') && !pay && <g transform="translate(1600 360) rotate(8)" stroke={INK} strokeWidth={6}><rect x={-170} y={-110} width={340} height={220} rx={10} fill="#fffdf4" /><text y={-50} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={36} fill={INK} stroke="none">Dear me,</text><text y={20} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill={RED} stroke="none">please don't.</text><text y={80} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={26} fill={INK} stroke="none">— future you</text></g>}
        {pay && <g transform="translate(1180 520)" stroke={INK} strokeWidth={7}><rect x={-360} y={-170} width={300} height={340} rx={16} fill="#2a3a5a" /><text x={-210} y={-110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">SAFE PILE 🔒</text><text x={-210} y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill={GOLD} stroke="none">$$$</text>
          <path d="M-50,0 L60,0" strokeWidth={10} /><path d="M60,0 l-26,-18 m26,18 l-26,18" strokeWidth={10} />
          <rect x={90} y={-110} width={300} height={220} rx={14} fill="#e8f4e0" /><text x={240} y={-50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#1a4a1a" stroke="none">MONTHLY PAY TO ME</text><text x={240} y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#1a4a1a" stroke="none">FIXED</text></g>}
        {s > T('g3x2') - 0.3 && s < T('r3x3') && <Gigi x={1600} y={600} s={0.42} talk={gt} />}
        <Who id="f8" who="finn" x={330} y={680} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f330c'), p: 'point'}, {t: T('g3x2'), p: 'idle'}, {t: T('f330d'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t3x1'), e: 'laugh'}, {t: T('f330d'), e: 'happy'}]} />
        {s > T('r3x3') - 0.4 && s < T('t3x1') && <g transform={`translate(${slideIn(s, T('r3x3'), 500)} 0)`}><Who id="r6" who="ruth" x={1300} y={680} R={84} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
        {s > T('t3x1') - 0.4 && s < T('f330d') && <g transform={`translate(${slideIn(s, T('t3x1'), -500)} 0)`}><Who id="t3" who="tyler" x={680} y={690} R={80} L={TYLER12} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'sad'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={7} year="🧠💰" title="THE BIG-MONEY BRAIN" color="#ff9ac8" />
  </AbsoluteFill>;
};

// ================= CH8 – what smart athletes do =================
export const RightScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f331');
  const items: [string, string][] = [['f332', '① live on a small slice'], ['f333', '② simple, low-cost index funds'], ['f334', '③ fee-only adviser · "show me my money"'], ['f335', '④ plan career #2 early']];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('y308'), x: 900, y: 540, z: 1.1}, {t: T('f336'), x: 960, y: 540, z: 1.0}, {t: T('y3x6'), x: 900, y: 540, z: 1.1}, {t: T('f336c'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#8fd0ff'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#5ab4ff 0%, #c8ecff 60%)'}} />
      <Depth d={1.3}><Stadium night={false} glow="#fff" /></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${150 + i * 420} 760)`} stroke={INK} strokeWidth={5}><path d="M-30,0 L0,-60 L30,0Z" fill="#ff9a3c" /></g>)}
        <Who id="f9" who="finn" x={330} y={660} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f332'), p: 'point'}, {t: T('f334'), p: 'present'}, {t: T('y308'), p: 'idle'}, {t: T('f336'), p: 'armsUp'}, {t: T('f336b'), p: 'present'}, {t: T('f336c'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f332'), e: 'focused'}, {t: T('f336'), e: 'laugh'}, {t: T('f336c'), e: 'smirk'}]} />
        <Who id="ray6" who="ray" x={760} y={640} R={88} L={RAY} clipY={1080} poses={[{t: 0, p: 'think'}, {t: T('y308'), p: 'shrug'}, {t: T('y3x6'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('y308'), e: 'happy'}, {t: T('y3x6'), e: 'laugh'}]} /><Jersey x={760} y={640} R={88} />
      </svg>
    </Cam>
    <div style={{position: 'absolute', left: 1020, top: 110, width: 800, padding: '24px 36px', background: '#1f3a2a', border: '12px solid #8a5a2a', borderRadius: 10, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: '#fff', lineHeight: 1.5, boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 36, color: GOLD}}>THE "BORING" PLAYBOOK 🏈</div>
      {items.map(([id, x]) => <div key={id} style={{opacity: prog(s, T(id) + 0.1, 0.3)}}>{x}</div>)}
      {s > T('f336c') && <div style={{color: G, opacity: prog(s, T('f336c'), 0.3)}}>😎 boring = the ultimate flex</div>}</div>
    <ChapterCard t={t0 + 0.2} n={8} year="✅" title="WHAT SMART ATHLETES DO" color={G} />
  </AbsoluteFill>;
};

// ================= CH9 – what it means for you (Finn's first job) =================
export const YouScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f337'); const sw = useTalk('swipe');
  const rules: [string, string, string][] = [['r306', '① raise saving BEFORE spending', G], ['t303', '② "sure thing" = sure for THEM', '#ff9a3c'], ['f339', '③ plan for when the money stops', '#3fd0ff'], ['r307', '④ learn it · ask · read the boring parts', GOLD]];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('s3x1'), x: 1300, y: 480, z: 1.15}, {t: T('r3x4'), x: 1250, y: 520, z: 1.1}];
  return <AbsoluteFill style={{background: '#ffe8c8'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#ffd8f0 0%, #ffe8c8 70%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} stroke={INK} strokeWidth={8}><rect x={140} y={160} width={700} height={560} fill="#fff6e0" /><path d="M120,170 L860,170 L820,80 L160,80Z" fill="#ff7ad9" /><text x={490} y={146} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#fff" stroke="none">SCOOP SHACK</text><rect x={220} y={300} width={540} height={260} fill="#bfe8ff" />
        {s > T('f338') && <g transform="translate(490 640)"><rect x={-200} y={-40} width={400} height={80} rx={10} fill="#e8f4e0" /><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#1a4a1a" stroke="none">FIRST PAYCHECK 🎉</text></g>}</svg>
      <Floor y={880} c="#c9a26a" top="#e8c890" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="f10" who="finn" x={490} y={460} R={84} L={FINN12} clipY={560} poses={[{t: 0, p: 'present'}, {t: T('f338'), p: 'point'}, {t: T('r306'), p: 'idle'}, {t: T('f339'), p: 'present'}, {t: T('f339b'), p: 'point'}, {t: T('s3x1'), p: 'facepalm'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f338'), e: 'focused'}, {t: T('s3x1'), e: 'smirk'}]} />
        <Who id="r7" who="ruth" x={1680} y={660} R={86} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'holdCup'}, {t: T('r306'), p: 'point'}, {t: T('t303'), p: 'holdCup'}, {t: T('r307'), p: 'point'}, {t: T('r3x4'), p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r306'), e: 'focused'}, {t: T('r3x4'), e: 'smirk'}]}
          prop={<g stroke={INK} strokeWidth={4}><path d="M-20,-50 L20,-50 L0,10Z" fill="#e8b878" /><circle cy={-60} r={22} fill="#ff9ec0" /></g>} />
        {s > T('t303') - 0.4 && s < T('f339') + 1 && <g transform={`translate(${slideIn(s, T('t303'), 600)} 0)`}><Who id="t4" who="tyler" x={1350} y={670} R={80} L={TYLER12} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
        {s > T('s3x1') - 0.4 && <g transform={`translate(${slideIn(s, T('s3x1'), 600)} 0)`}><Swipe x={1350} y={480} s={0.45} talk={sw} mood={s > T('r3x4') ? 'sad' : 'sly'} /></g>}
      </svg>
    </Cam>
    <div style={{position: 'absolute', left: 900, top: 110, width: 620, padding: '18px 26px', background: 'rgba(255,253,244,0.95)', border: `6px solid ${INK}`, borderRadius: 14, fontFamily: S.hand, fontWeight: 700, fontSize: 32, lineHeight: 1.45}}>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: RED}}>RUTH'S RULES 📌</div>{rules.map(([id, x, c]) => <div key={id} style={{color: c === GOLD ? '#a8740a' : c === G ? '#2a8a2a' : c, opacity: prog(s, T(id) + 0.1, 0.3)}}>{x}</div>)}</div>
    <ChapterCard t={t0 + 0.2} n={9} year="YOU" title="WHAT IT MEANS FOR YOU" color={GOLD} />
  </AbsoluteFill>;
};

// ================= ENDING =================
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const sub = W('f342', 'subscribe');
  return <AbsoluteFill style={{background: '#1a0a14'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#ff9a6a 0%, #d85a7a 40%, #3a1a4a 100%)'}} />
    <Stadium night={false} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <Particles w={1920} h={1080} n={30} color="rgba(255,255,255,0.5)" seed="o12" rise={20} />
      <g transform="translate(1450 860) scale(1.1)" stroke={INK} strokeWidth={6}><path d="M-110,0 L-90,-40 L-40,-70 L50,-70 L90,-40 L120,-30 L120,10 L-110,10Z" fill="#3f8cff" /><circle cx={-60} cy={12} r={22} fill="#222" /><circle cx={70} cy={12} r={22} fill="#222" /></g>
      <Who id="ray7" who="ray" x={1050} y={640} R={92} L={RAY} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f340'), p: 'armsUp'}, {t: T('f341'), p: 'idle'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f340'), e: 'laugh'}]} /><Jersey x={1050} y={640} R={92} />
      <Who id="f11" who="finn" x={420} y={660} R={92} L={FINN12} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: T('f340'), p: 'present'}, {t: T('f341'), p: 'point'}, {t: sub, p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f341'), e: 'laugh'}]} />
      {s > T('r3x5') - 0.4 && s < T('f341') && <g transform={`translate(${slideIn(s, T('r3x5'), 500)} 0)`}><Who id="r8" who="ruth" x={1700} y={660} R={84} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'happy'}]} /></g>}
      {s > T('f341') && <g transform="translate(720 760)"><rect x={-100} y={-40} width={200} height={90} rx={40} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={0} y={-110} s={1.7} /><g transform="translate(70 -150)" stroke={INK} strokeWidth={3}><path d="M-22,-20 L22,-20 L30,24 L-30,24Z" fill="#f0b52a" /><text y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={18} fill={INK} stroke="none">00</text></g></g>}
    </svg>
    {s > T('y309') && s < T('f341') && <div style={{position: 'absolute', left: 70, top: 100, padding: '14px 28px', background: 'rgba(10,8,14,0.82)', borderRadius: 16, border: `5px solid ${GOLD}`, fontFamily: S.hand, fontWeight: 700, fontSize: 50, color: '#fff', lineHeight: 1.35}}><div>🚗 1 car</div><div>🏊 1 pool</div><div>🧑‍🤝‍🧑 1 real cousin</div></div>}
    {s > sub && <div style={{position: 'absolute', left: 960, top: 180, transform: `translate(-50%,-50%) scale(${prog(s, sub, 0.4, Easing.out(Easing.back(1.6)))})`, padding: '24px 70px', borderRadius: 24, background: s > sub + 1.4 ? '#2a2a33' : '#ff2d2d', border: '6px solid #fff', fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: '#fff'}}>{s > sub + 1.4 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>}
    {s > T('f342') + 1 && <div style={{position: 'absolute', left: 0, width: 1920, top: 1010, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 28, color: '#fff'}}>education & entertainment only · not financial advice · characters are fictional · Finn is 14</div>}
  </AbsoluteFill>;
};
export {Depth, clamp, K};
