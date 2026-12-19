// doc05 chapter 2 (What Financially Happens When You Die) + chapter 3 (How Death Became a Commercial Industry).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg, SepiaBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Svg, Skyline, Dot, Coin, Rain, pop} from '../../doc/ins';
import {Depth, ZoomInto, ZoomFrom, Whip, LightPool, Hush} from '../../doc/cine';
import {P5, Casket, Tag, FuneralHome, Hearse, Candle, Lily, Headstone, PhoneBig, Pyramid, Sarcophagus, Train, Book, Room, Beams, MARIA, MARIA_SCRUBS, DIRECTOR, INK, sh} from '../../doc/fun';
import {NightSky} from './s0';
import {SP, A, B, P, Big, Lower, Src, io, Card, NameTag} from './common';

// ---------------------------------------------------------------- CALL: Tuesday night, the phone rings
export const Call: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ring = io(f, A(L, 'b01', 20), A(L, 'b02', -4)); const after = ramp(f, A(L, 'b03', -6), A(L, 'b03', 10));
  const clock = ramp(f, A(L, 'b04', -6), A(L, 'b04', 8));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'b02', 0), 1100, 520, 1.25], [A(L, 'b03', 0), 960, 540, 1.05], [d, 940, 540, 1.12]]} dof={3} layers={[
        {depth: 0.1, node: <Room wall="#1a2038" wall2="#0b0e1a" floor="#14121c" fy={800} />},
        {depth: 0.45, node: <Svg><rect x={180} y={160} width={420} height={360} fill="#0a1022" stroke={INK} strokeWidth={10} /><NightSkyMini /><line x1={390} y1={160} x2={390} y2={520} stroke={INK} strokeWidth={8} /><line x1={180} y1={340} x2={600} y2={340} stroke={INK} strokeWidth={8} /><circle cx={500} cy={240} r={34} fill="#e8eef8" opacity={0.85} /></Svg>, blur: 1},
        {depth: 1, node: <><Svg>
          <rect x={900} y={640} width={520} height={30} rx={8} fill="#3a2a22" stroke={INK} strokeWidth={7} /><rect x={930} y={670} width={460} height={140} fill="#2a1e18" stroke={INK} strokeWidth={6} />
          <rect x={980} y={560} width={70} height={80} fill="#c9a66b" stroke={INK} strokeWidth={5} /><path d="M 950 560 L 1080 560 L 1050 500 L 980 500 Z" fill="#e8d6b0" stroke={INK} strokeWidth={5} />
          <PhoneBig x={1250} y={540} s={0.42} ring={ring} text="CALLING" sub="Care Home" />
        </Svg><LightPool x={1015} y={520} r={240} o={0.45} /></>},
      ]} />
      <div style={{position: 'absolute', left: 1420, top: 150, opacity: io(f, 4, A(L, 'b02', -2))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.muted}}>TUESDAY · FEBRUARY</div>
        <div style={{fontFamily: F.mono, fontWeight: 500, fontSize: 96, color: '#9fd6ff', textShadow: '0 0 30px rgba(111,214,255,0.5)'}}>02:47</div>
      </div>
      <Hush at={A(L, 'b02', -4)} out={B(L, 'b02', 6)} k={0.65} />
      <Statement text="Walter has died in his sleep." at={A(L, 'b02', 2)} out={B(L, 'b02', 10)} y={470} size={64} color="#f0e6dc" />
      <div style={{position: 'absolute', inset: 0, opacity: after * (1 - clock)}}>
        <Statement text="Not money. The person they just lost." at={P(L, 'b03', 0.4)} y={150} size={56} hi={['person']} hiColor="#e9899a" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: clock}}>
        <AbsoluteFill style={{background: 'rgba(5,7,14,0.6)'}} />
        <svg width="1920" height="1080" style={{position: 'absolute'}}>
          <circle cx={960} cy={460} r={210} fill="#10162a" stroke={T.gold} strokeWidth={8} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={960} y1={270} x2={960} y2={290} stroke={T.text} strokeWidth={6} transform={`rotate(${i * 30} 960 460)`} />)}
          <line x1={960} y1={460} x2={960} y2={320} stroke={T.gold} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(f - A(L, 'b04', 0)) * 6} 960 460)`} />
          <line x1={960} y1={460} x2={960} y2={360} stroke={T.text} strokeWidth={10} strokeLinecap="round" transform={`rotate(${(f - A(L, 'b04', 0)) * 0.5} 960 460)`} />
        </svg>
        {['Burial or cremation?', 'Which casket?', 'Embalming?', 'Viewing?', 'Flowers?', 'Obituary?', 'Headstone?', 'Cemetery?'].map((q, i) => {
          const at = P(L, 'b04', 0.4 + i * 0.065); const a = (i / 8) * Math.PI * 2 - 1.2; const t = pop(f, at, 12); if (f < at) return null;
          return <div key={q} style={{position: 'absolute', left: 960 + Math.cos(a) * 430 - 160, top: 460 + Math.sin(a) * 320 - 24, width: 320, textAlign: 'center', opacity: t, transform: `scale(${0.7 + 0.3 * t})`, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>
            {q}<span style={{color: T.gold}}> $</span></div>;
        })}
      </div>
    </AbsoluteFill>
  );
};
const NightSkyMini: React.FC = () => <g>{Array.from({length: 14}).map((_, i) => <circle key={i} cx={200 + random('nm' + i) * 380} cy={180 + random('nmy' + i) * 320} r={2} fill="#fff" opacity={0.6} />)}</g>;

// ---------------------------------------------------------------- FIRST: transfer + death certificates
export const First: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const night = io(f, 0, A(L, 'b07', -8)); const certs = ramp(f, A(L, 'b07', -8), A(L, 'b07', 8));
  const hx = 2300 - ramp(f, 0, P(L, 'b05', 0.9), easeOut) * 1300;
  const ncopies = Math.round(ramp(f, P(L, 'b07', 0.62), B(L, 'b07', 0)) * 6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: night}}>
        <Depth ks={[[0, 960, 560, 1.0], [d, 1000, 600, 1.1]]} dof={2} layers={[
          {depth: 0.05, node: <NightSky top="#04060c" bot="#1a2030" stars={50} seed="fs" />},
          {depth: 0.35, node: <Svg><Skyline y={780} c="#121a28" lights={0.25} seed="fsk" h={0.8} /></Svg>, blur: 2},
          {depth: 1, node: <Svg><rect x={-200} y={860} width={2400} height={300} fill="#101018" /><Rain n={120} o={0.5} seed="fr" /><Hearse x={hx} y={880} s={0.9} lights={1} /></Svg>},
          {depth: 1.6, node: <Svg><StreetLamp x={1720} /></Svg>},
        ]} />
        <Lower at={A(L, 'b05', 10)} out={A(L, 'b06', -4)} kicker="the first call" text="Any hour · any weather" color="#9fd6ff" x={110} y={150} />
        <Appear at={A(L, 'b06', 0)}><div style={{position: 'absolute', left: 110, top: 140}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>TRANSFER OF REMAINS</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>$<Counter f0={A(L, 'b06', 6)} f1={P(L, 'b06', 0.8)} to={395} fmt={commas} /></div>
          <div style={{fontFamily: F.head, fontWeight: 700, fontSize: 22, color: T.muted}}>national median, NFDA 2023</div></div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: certs}}>
        <SepiaBg seed="dc" />
        <Svg>{Array.from({length: Math.max(1, ncopies)}).map((_, i) => <g key={i} transform={`translate(${620 + i * 26},${200 + i * 20}) rotate(${-4 + i * 1.5})`}>
          <rect width={520} height={660} fill={P5.paper} stroke={INK} strokeWidth={6} /><rect x={30} y={30} width={460} height={600} fill="none" stroke="#8a7a5a" strokeWidth={3} />
          <text x={260} y={110} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={34} fill="#3a3a44">CERTIFICATE OF DEATH</text>
          {Array.from({length: 9}).map((_, r) => <rect key={r} x={70} y={170 + r * 46} width={380 - (r % 3) * 60} height={10} fill="#c8bea8" />)}
          {i > 0 && <text x={430} y={600} fontFamily={F.head} fontWeight={900} fontSize={32} fill="#9a2a3a">COPY {i}</text>}
        </g>)}</Svg>
        {['Close bank accounts', 'Claim insurance', 'Settle the estate'].map((t, i) => <Appear key={t} at={P(L, 'b07', 0.2 + i * 0.12)}><Chip x={180} y={300 + i * 90} text={t} color={T.gold} size={28} /></Appear>)}
        <Appear at={P(L, 'b07', 0.7)}><div style={{position: 'absolute', left: 1360, top: 760, padding: '14px 24px', borderRadius: 14, background: 'rgba(154,42,58,0.9)', fontFamily: F.head, fontWeight: 900, fontSize: 36, color: '#fff'}}>+ a fee per copy</div></Appear>
      </div>
    </AbsoluteFill>
  );
};
const StreetLamp: React.FC<{x: number}> = ({x}) => <g><rect x={x - 10} y={300} width={20} height={820} fill="#0a0a12" /><circle cx={x} cy={300} r={30} fill="#ffcf8a" /><circle cx={x} cy={300} r={110} fill="rgba(255,200,130,0.15)" /></g>;

// ---------------------------------------------------------------- ESTATE: frozen accounts, bills, debts belong to the estate
export const Estate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bills = ['RENT', 'PHONE', 'ELECTRIC', 'CARD'];
  const split = ramp(f, A(L, 'b10', -4), P(L, 'b10', 0.3));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,100" seed="est" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - split}}>
        <Svg>
          <g transform="translate(560,520)">
            <rect x={-260} y={-170} width={520} height={340} rx={30} fill="#1b2a44" stroke="#6fd6ff" strokeWidth={4} />
            <text x={0} y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} letterSpacing={4} fill={T.muted}>WALTER HALE · CHECKING</text>
            <text x={0} y={10} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={64} fill={T.text}>$4,212.40</text>
            {/* ice */}
            <rect x={-260} y={-170} width={520} height={340} rx={30} fill="rgba(180,230,255,0.35)" opacity={ramp(f, P(L, 'b08', 0.45), P(L, 'b08', 0.7))} />
            {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-240 + i * 80} -170 l 20 ${40 + (i % 3) * 30} l -16 ${30}`} stroke="#e8f8ff" strokeWidth={4} fill="none" opacity={ramp(f, P(L, 'b08', 0.5), P(L, 'b08', 0.8))} />)}
          </g>
        </Svg>
        <Stamp x={560} y={720} at={P(L, 'b08', 0.62)} text="FROZEN" color="#6fd6ff" rot={-6} size={60} />
        {bills.map((b, i) => { const at = P(L, 'b09', 0.1 + i * 0.15); const t = pop(f, at, 18); if (f < at) return null; return (
          <div key={b} style={{position: 'absolute', left: 1080 + (i % 2) * 300, top: 260 + Math.floor(i / 2) * 260 + (1 - t) * -200, opacity: t, transform: `rotate(${(i - 1.5) * 4}deg)`, width: 250, padding: 20, background: P5.paper, borderRadius: 6, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', fontFamily: F.mono, color: INK}}>
            <div style={{fontWeight: 700, fontSize: 28}}>{b}</div><div style={{fontSize: 18, color: '#6a6a74'}}>AMOUNT DUE</div><div style={{fontWeight: 700, fontSize: 30, color: '#9a2a3a'}}>${[1150, 72, 96, 640][i]}.00</div></div>); })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: split}}>
        <Svg>
          <g transform="translate(560,560)"><rect x={-240} y={-200} width={480} height={400} rx={24} fill="#22324e" stroke={T.gold} strokeWidth={4} /><text x={0} y={-140} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.gold}>THE ESTATE</text><text x={0} y={-100} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={22} fill={T.muted}>what Walter left</text></g>
          <g transform="translate(1360,560)"><rect x={-240} y={-200} width={480} height={400} rx={24} fill="#1d2a20" stroke={T.green} strokeWidth={4} /><text x={0} y={-140} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.green}>MARIA</text><text x={0} y={-100} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={22} fill={T.muted}>her own money</text></g>
          {[0, 1, 2].map((i) => { const p = ramp(f, P(L, 'b10', 0.3 + i * 0.06), P(L, 'b10', 0.45 + i * 0.06)); return <g key={i} transform={`translate(${1000 - p * 440},${470 + i * 70})`} opacity={p > 0 ? 1 : 0}><rect x={-90} y={-26} width={180} height={52} rx={8} fill={P5.paper} stroke={INK} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={22} fill="#9a2a3a">DEBT</text></g>; })}
          <g opacity={ramp(f, P(L, 'b10', 0.5), P(L, 'b10', 0.6))}><line x1={1160} y1={470} x2={1560} y2={680} stroke={T.red} strokeWidth={14} strokeLinecap="round" /><line x1={1560} y1={470} x2={1160} y2={680} stroke={T.red} strokeWidth={14} strokeLinecap="round" /></g>
        </Svg>
        <Statement text="Adult children generally don't inherit their parents' debts." at={A(L, 'b10', 0)} y={130} size={50} w={1700} hi={['don\'t']} hiColor={T.green} />
        <Appear at={P(L, 'b10', 0.72)}><div style={{position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 34, color: '#e9899a'}}>…but many grieving relatives pay anyway.</div></Appear>
        <Src at={A(L, 'b10', 10)} text="CFPB / FTC guidance on debts of deceased relatives (general rule; exceptions: co-signers, joint accounts, some states)" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CLOCK: Maria becomes a customer
export const Clock: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const roles: [string, string][] = [['griever', '#e9899a'], ['project manager', T.cyan], ['negotiator', T.gold], ['customer', T.red]];
  const rewind = ramp(f, A(L, 'b14', 0), B(L, 'b14', 10));
  return (
    <AbsoluteFill>
      <ZoomInto at={B(L, 'b14', -16)} x={960} y={460} to={6}>
        <Room wall="#2e3446" wall2="#161a26" floor="#1e1c24" fy={830} />
        <LightPool x={960} y={420} r={500} o={0.3} />
        <Person x={960} y={900} s={0.5} look={MARIA} pose={f > A(L, 'b12', 0) ? 'phone' : 'down'} mouth="flat" brow="worry" seed={4} />
        {roles.map(([r, c], i) => { const at = i === 0 ? A(L, 'b11', 0) : P(L, 'b11', 0.35 + i * 0.18); const t = io(f, at, A(L, 'b12', -4)); if (t <= 0) return null; const a = -2.4 + i * 0.95;
          return <div key={r} style={{position: 'absolute', left: 960 + Math.cos(a) * 470 - 170, top: 420 + Math.sin(a) * 250, width: 340, textAlign: 'center', opacity: t, transform: `scale(${0.7 + 0.3 * pop(f, at, 12)})`}}><Chip x={170} y={0} center text={r} color={c} size={32} solid={i === 3} /></div>; })}
        {['Never bought a funeral', 'Never compared prices', 'Doesn\'t know what\'s normal'].map((t, i) => <Appear key={t} at={P(L, 'b12', 0.1 + i * 0.27)} out={A(L, 'b13', -4)}><div style={{position: 'absolute', left: 110, top: 220 + i * 80, fontFamily: F.head, fontWeight: 800, fontSize: 38, color: T.text}}><span style={{color: T.red}}>✕ </span>{t}</div></Appear>)}
        <Appear at={A(L, 'b13', 0)} out={A(L, 'b14', -4)}><div style={{position: 'absolute', left: 1260, top: 220, width: 560, padding: '24px 30px', borderRadius: 18, background: 'rgba(8,14,26,0.85)', border: `2px solid ${T.gold}`}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.gold}}>ONE OF HER BIGGEST PURCHASES</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>in a few hours</div></div></Appear>
        <div style={{position: 'absolute', inset: 0, opacity: rewind * 0.9, background: 'rgba(30,20,10,0.6)', mixBlendMode: 'multiply'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', opacity: io(f, A(L, 'b14', 4), d), fontFamily: F.head, fontWeight: 900, fontSize: 120, color: '#f0d8a8', letterSpacing: 10, textShadow: '0 0 40px rgba(240,216,168,0.5)'}}>◀◀ WAY BACK</div>
      </ZoomInto>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ANCIENT: a family duty
export const Ancient: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sep = 'sepia(0.55) saturate(0.85)';
  return (
    <AbsoluteFill>
      <ZoomFrom from={1.6} dur={36}>
        <AbsoluteFill style={{filter: sep}}>
          <Depth ks={[[0, 960, 560, 1.0], [d, 860, 580, 1.12]]} dof={2} layers={[
            {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#e8c890 0%,#f6e2b8 60%,#c8a878 100%)'}} />},
            {depth: 0.35, node: <Svg><path d="M -100 720 Q 500 600 1000 690 T 2100 660 L 2100 1100 L -100 1100 Z" fill="#a89060" /></Svg>, blur: 2},
            {depth: 1, node: <><Svg>
              <rect x={-200} y={840} width={2400} height={300} fill="#8a7448" />
              <rect x={1180} y={480} width={520} height={360} fill="#c8a878" stroke={INK} strokeWidth={8} /><path d="M 1140 490 L 1440 320 L 1740 490 Z" fill="#8a6a3a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
              <g opacity={ramp(f, P(L, 'c02', 0.35), P(L, 'c02', 0.5))}><rect x={560} y={760} width={360} height={80} fill="#a06a3a" stroke={INK} strokeWidth={7} /><line x1={560} y1={800} x2={920} y2={800} stroke={INK} strokeWidth={4} /></g>
              <g opacity={ramp(f, P(L, 'c02', 0.7), P(L, 'c02', 0.85))}><ellipse cx={260} cy={880} rx={170} ry={30} fill="#5a4428" /><path d="M 120 880 L 160 820 L 360 820 L 400 880" fill="#6a5434" /></g>
            </Svg>
              <Person x={520} y={860} s={0.36} look={{hair: 'long', hairColor: '#4a3020', outfit: 'robe', top: '#a07850', skin: '#e0b088'}} pose="hold" mouth="flat" seed={5} />
              <Person x={980} y={860} s={0.38} look={{hair: 'short', hairColor: '#3a2a1a', outfit: 'vest', top: '#c8b088', accent: '#7a5a3a', skin: '#d8a880', beard: true}} pose="give" mouth="flat" seed={6} flip />
              <Person x={300} y={860} s={0.34} look={{hair: 'curly', hairColor: '#2a1a10', outfit: 'shirt', top: '#8a7a5a', skin: '#c89870'}} pose="point" mouth="flat" seed={7} />
            </>},
          ]} />
        </AbsoluteFill>
      </ZoomFrom>
      <Statement text="Death wasn't a business. It was a family duty." at={A(L, 'c01', 4)} out={A(L, 'c02', -4)} y={140} size={60} hi={['family', 'duty.']} hiColor="#7a3a1a" color="#2a1a10" />
      {['washed the body at home', 'neighbors built the coffin', 'the community dug the grave'].map((t, i) => <Appear key={t} at={P(L, 'c02', 0.05 + i * 0.32)}><div style={{position: 'absolute', left: 110, top: 150 + i * 70, fontFamily: F.head, fontWeight: 800, fontSize: 36, color: '#2a1a10'}}>{['Family', 'Neighbors', 'Community'][i]} · <span style={{fontWeight: 600}}>{t}</span></div></Appear>)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- EGYPT: three levels of service (Herodotus)
export const Egypt: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tiers = ramp(f, A(L, 'c04', -4), A(L, 'c04', 10));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [A(L, 'c04', 0), 960, 560, 1.0], [d, 960, 600, 1.08]]} layers={[
        {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#f0a85a 0%,#f8d89a 55%,#e8c080 100%)'}} />},
        {depth: 0.3, node: <Svg><circle cx={1500} cy={300} r={110} fill="#fff1c4" opacity={0.9} /><Pyramid x={1400} y={760} s={1.0} /><Pyramid x={700} y={780} s={0.6} /></Svg>, blur: 1.5, o: 1 - tiers * 0.6},
        {depth: 1, node: <Svg><rect x={-200} y={760} width={2400} height={400} fill="#d8b070" /></Svg>},
      ]} />
      <Lower at={A(L, 'c03', 6)} out={A(L, 'c04', -4)} kicker="ancient Egypt" text="Preparing the dead was a profession" color="#7a3a1a" x={110} y={160} />
      <div style={{position: 'absolute', inset: 0, opacity: tiers}}>
        <Svg>{[0, 1, 2].map((i) => { const at = P(L, 'c04', 0.45 + i * 0.12); const t = pop(f, at, 16); return <g key={i} opacity={t} transform={`translate(0,${(1 - t) * 40})`}><Sarcophagus x={560 + i * 400} y={800} s={1.1} tier={(2 - i) as 0 | 1 | 2} /></g>; })}</Svg>
        {[['MOST EXPENSIVE', '$$$'], ['MIDDLE', '$$'], ['CHEAPEST', '$']].map(([t, p], i) => <Appear key={t} at={P(L, 'c04', 0.5 + i * 0.12)}><div style={{position: 'absolute', left: 560 + i * 400 - 160, width: 320, top: 840, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 26, color: '#2a1a10'}}>{t}<div style={{fontSize: 44, color: '#7a3a1a'}}>{p}</div></div></Appear>)}
        <Appear at={P(L, 'c04', 0.1)}><div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 40, color: '#2a1a10'}}>“They show models… the most perfect, the second, and the cheapest.”</div></Appear>
        <Src at={P(L, 'c04', 0.2)} text="Herodotus, Histories II.86 (c. 430 BC), paraphrased" />
      </div>
      <Appear at={A(L, 'c05', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: '#2a1a10'}}>a price list for the dead: <span style={{color: '#9a2a1a'}}>2,500+ years old</span></div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PARLOR: the front room
export const Parlor: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const word = ramp(f, P(L, 'c07', 0.55), P(L, 'c07', 0.7));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'sepia(0.6) saturate(0.8)'}}>
        <Depth ks={[[0, 960, 560, 1.0], [d, 1000, 600, 1.15]]} dof={2.5} layers={[
          {depth: 0.15, node: <Room wall="#6a4a3a" wall2="#3a2a22" floor="#3a2618" fy={820} wainscot="#4a3022" />},
          {depth: 0.5, node: <Svg><rect x={240} y={200} width={300} height={380} fill="#2a2a3a" stroke={INK} strokeWidth={10} /><rect x={260} y={220} width={260} height={340} fill="#c8d8e0" opacity={0.5} /><rect x={1440} y={240} width={220} height={280} rx={10} fill="#8a6a4a" stroke={INK} strokeWidth={8} /><ellipse cx={1550} cy={380} rx={70} ry={90} fill="#c8b090" stroke={INK} strokeWidth={5} /></Svg>, blur: 1.5},
          {depth: 1, node: <Svg><rect x={700} y={680} width={560} height={40} fill="#5a3a22" stroke={INK} strokeWidth={6} />{[740, 1220].map((x) => <rect key={x} x={x - 12} y={720} width={24} height={110} fill="#4a2e1a" stroke={INK} strokeWidth={5} />)}<Casket x={980} y={680} s={0.82} c="#7a5030" wood trim="#c8a060" lid={1} /><Candle x={640} y={820} s={1.2} /><Candle x={1330} y={820} s={1.2} seed={3} /></Svg>},
        ]} />
      </AbsoluteFill>
      <LightPool x={640} y={660} r={200} o={0.5} flicker={0.2} /><LightPool x={1330} y={660} r={200} o={0.5} flicker={0.2} />
      <Lower at={A(L, 'c07', 4)} kicker="19th-century America" text="Laid out in the front room — the parlor" color="#f0d8a8" x={110} y={140} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: word, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 70, color: '#f0e0c0', textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>
        parlor <span style={{color: '#e9a060'}}>→</span> <span style={{opacity: ramp(f, P(L, 'c07', 0.8), P(L, 'c07', 0.9))}}>funeral parlor</span></div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WAR: Civil War embalmers
export const War: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tent = ramp(f, A(L, 'c11', -6), A(L, 'c11', 8));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'grayscale(0.7) sepia(0.4) contrast(1.05)'}}>
        <Depth ks={[[0, 960, 560, 1.0], [d, 960, 600, 1.12]]} dof={2} layers={[
          {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#8a8a8a 0%,#c8c0b0 60%,#9a9080 100%)'}} />},
          {depth: 0.35, node: <Svg><path d="M -100 700 Q 500 620 1000 680 T 2100 650 L 2100 1100 L -100 1100 Z" fill="#7a7460" /></Svg>, blur: 2.5},
          {depth: 1, node: <Svg><rect x={-200} y={820} width={2400} height={300} fill="#6a6450" />
            {Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${200 + i * 260},${780 + (i % 2) * 30})`}><path d="M -90 40 L 0 -100 L 90 40 Z" fill="#e8e0cc" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M -20 40 L 0 -20 L 20 40 Z" fill="#5a5444" /></g>)}
            <g opacity={tent}><rect x={760} y={520} width={420} height={60} fill="#3a342a" stroke={INK} strokeWidth={6} /><text x={970} y={562} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={36} fill="#f0e6d0">EMBALMING</text><line x1={790} y1={580} x2={790} y2={680} stroke={INK} strokeWidth={6} /><line x1={1150} y1={580} x2={1150} y2={680} stroke={INK} strokeWidth={6} /></g>
          </Svg>},
        ]} />
      </AbsoluteFill>
      <Big at={A(L, 'c08', 2)} out={A(L, 'c09', -4)} y={170} text="1861–1865" sub="the American Civil War" color="#e8d8b0" size={100} />
      <Appear at={A(L, 'c09', 0)} out={A(L, 'c11', -4)}><div style={{position: 'absolute', left: 110, top: 150}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 68, color: T.text}}>hundreds of thousands</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: '#e8d8b0'}}>DIED FAR FROM HOME</div></div></Appear>
      <Appear at={A(L, 'c10', 0)} out={A(L, 'c11', -4)}><Chip x={1380} y={180} text="☀ days in summer heat" color={T.red} size={30} /></Appear>
      <Appear at={A(L, 'c12', 0)}><div style={{position: 'absolute', left: 110, top: 140, padding: '22px 30px', borderRadius: 18, background: 'rgba(8,10,14,0.82)', border: '2px solid #e8d8b0'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: '#e8d8b0'}}>THOMAS HOLMES · his own claim</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>≈ <Counter f0={A(L, 'c12', 10)} f1={P(L, 'c12', 0.6)} to={4000} fmt={commas} /> soldiers</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.gold, opacity: ramp(f, P(L, 'c12', 0.65), P(L, 'c12', 0.8))}}>× ≈ $100 each</div></div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- TRAIN: Lincoln funeral train 1865
export const TrainScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tx = -300 + ramp(f, 0, A(L, 'c14', 40)) * 1700; const service = ramp(f, A(L, 'c15', -4), A(L, 'c15', 10));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'grayscale(0.6) sepia(0.45)'}}>
        <Depth ks={[[0, 960, 560, 1.0], [d, 1100, 560, 1.1]]} dof={2.5} layers={[
          {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#b8b0a0 0%,#e0d6c0 70%)'}} />},
          {depth: 0.3, node: <Svg><path d="M -100 640 Q 600 560 1200 620 T 2100 600 L 2100 1100 L -100 1100 Z" fill="#9a9478" /></Svg>, blur: 2},
          {depth: 1, node: <Svg><rect x={-200} y={760} width={2400} height={400} fill="#8a8468" /><rect x={-200} y={720} width={2400} height={14} fill="#4a3a2a" />{Array.from({length: 40}).map((_, i) => <rect key={i} x={-200 + i * 60} y={714} width={14} height={26} fill="#5a4a3a" />)}<Train x={tx} y={720} s={0.8} cars={3} /></Svg>},
          {depth: 1.5, node: <Svg>{Array.from({length: 26}).map((_, i) => <Dot key={i} x={-100 + i * 82 + (i % 3) * 10} y={1010 + (i % 2) * 30} r={34} c={['#3a3530', '#4a4238', '#2a2622'][i % 3]} />)}</Svg>, blur: 1},
        ]} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 110, top: 140, opacity: io(f, A(L, 'c13', 4), A(L, 'c15', -4))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: '#3a2a1a'}}>1865 · THE LINCOLN FUNERAL TRAIN</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 54, color: '#1a1410'}}>Washington → Springfield</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#5a2a1a'}}>nearly two weeks</div>
      </div>
      <Appear at={P(L, 'c14', 0.25)} out={A(L, 'c15', -4)}><Chip x={1300} y={170} text="hundreds of thousands filed past" color="#5a2a1a" size={28} solid /></Appear>
      <div style={{position: 'absolute', inset: 0, opacity: service}}>
        <AbsoluteFill style={{background: 'rgba(10,8,6,0.72)'}} />
        <Statement text="Not something you handled at home. A service you bought." at={A(L, 'c15', 2)} y={430} size={62} w={1600} hi={['bought.']} hiColor={T.gold} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- INDUSTRY: professional, standard menu
export const Industry: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const menu = ramp(f, A(L, 'c17', -6), A(L, 'c17', 8));
  const items = ['Embalming', 'A viewing', 'A polished casket', 'A hearse', 'A cemetery plot'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - menu}}>
        <AbsoluteFill style={{filter: 'sepia(0.35)'}}>
          <Depth ks={[[0, 960, 560, 1.0], [d, 1000, 560, 1.1]]} dof={2} layers={[
            {depth: 0.15, node: <Room wall="#4a3a44" wall2="#2a1e26" floor="#3a2a22" fy={820} wainscot="#3a2a30" />},
            {depth: 1, node: <Svg>{[0, 1, 2].map((i) => <g key={i}><rect x={300 + i * 470} y={700} width={420} height={30} fill="#5a3a22" stroke={INK} strokeWidth={5} /><Casket x={510 + i * 470} y={700} s={0.6} c={['#7a5030', '#8fa6bf', '#5a2a2a'][i]} wood={i !== 1} lid={0.6} /></g>)}</Svg>},
          ]} />
        </AbsoluteFill>
        {['licenses', 'trade magazines', 'showrooms'].map((t, i) => <Appear key={t} at={P(L, 'c16', 0.3 + i * 0.2)}><Chip x={110 + i * 330} y={160} text={t} color="#f0d8a8" size={30} /></Appear>)}
        <Lower at={A(L, 'c16', 4)} kicker="1870s → 1900s" text="The funeral director becomes a profession" color="#f0d8a8" x={110} y={230} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: menu}}>
        <DarkBg tint="70,40,50" grid={false} seed="menu" />
        <div style={{position: 'absolute', left: 560, top: 150, width: 800, padding: '40px 60px', borderRadius: 10, background: 'linear-gradient(180deg,#2a1e22,#1a1216)', border: '3px solid #c8a060', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 44, color: '#c8a060', textAlign: 'center', letterSpacing: 4}}>THE STANDARD MENU</div>
          <div style={{fontFamily: F.head, fontSize: 20, letterSpacing: 6, color: T.muted, textAlign: 'center', marginBottom: 26}}>20TH-CENTURY AMERICAN FUNERAL</div>
          {items.map((it, i) => { const at = P(L, 'c17', 0.28 + i * 0.13); const t = ramp(f, at, at + 10, easeOut); return <div key={it} style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Georgia, serif', fontSize: 44, color: '#f0e6d0', opacity: t, transform: `translateX(${(1 - t) * -30}px)`, padding: '8px 0', borderBottom: '1px dashed rgba(200,160,96,0.35)'}}><span>{it}</span><span style={{color: '#c8a060'}}>$</span></div>; })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MITFORD: 1963 book → 1984 Funeral Rule
export const Mitford: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const rule = ramp(f, A(L, 'c20', -6), A(L, 'c20', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,50,40" grid={false} seed="mit" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - rule}}>
        <Svg><g transform={`translate(0,${(1 - pop(f, A(L, 'c18', 6), 22)) * 80})`}><Book x={700} y={540} s={1.1} /></g></Svg>
        <LightPool x={700} y={500} r={420} o={0.3} />
        <Lower at={A(L, 'c18', 10)} kicker="1963 · Jessica Mitford" text="The American Way of Death" color={T.gold} x={1100} y={260} />
        <Appear at={A(L, 'c19', 0)}><div style={{position: 'absolute', left: 1100, top: 420, width: 700, fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text, lineHeight: 1.25}}>Accused the industry of using grief to sell what families didn't need.</div></Appear>
        <Stamp x={1460} y={720} at={P(L, 'c19', 0.75)} text="BESTSELLER" color={T.gold} rot={-6} size={56} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: rule}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.cyan}}>FEDERAL TRADE COMMISSION</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text}}>The Funeral Rule</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.gold}}>in effect since 1984</div>
        </div>
        {['Itemized price list', 'Prices by phone', 'Buy your casket anywhere', 'No required embalming*'].map((t, i) => <Appear key={t} at={P(L, 'c20', 0.4 + i * 0.12)} pop><div style={{position: 'absolute', left: 260 + (i % 2) * 720, top: 520 + Math.floor(i / 2) * 130, width: 680, padding: '20px 28px', borderRadius: 16, background: 'rgba(16,30,50,0.85)', border: `2px solid ${T.cyan}`, fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.text}}><span style={{color: T.green}}>✓ </span>{t}</div></Appear>)}
        <Appear at={A(L, 'c21', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.gold}}>Rights that could save Maria thousands →</div></Appear>
        <Src at={A(L, 'c20', 20)} text="FTC Funeral Rule, 16 CFR Part 453 (effective 1984) · *except in special cases" />
      </div>
    </AbsoluteFill>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {call: Call, first: First, estate: Estate, clock: Clock, ancient: Ancient, egypt: Egypt, parlor: Parlor, war: War, train: TrainScene, industry: Industry, mitford: Mitford};
