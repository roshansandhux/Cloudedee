// doc07 chapter 10 (The First Written Marriage Laws) + chapter 11 (Marriage as Power: Kings, Treaties and Religion).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01} from '../../doc/lib';
import {Appear, Statement, DarkBg, Stamp, Chip} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Steppe, PAL, mixPal} from '../../doc/ice';
import {FlatMap, LonLat} from '../../doc/Globe';
import {pop} from '../../doc/ins';
import {EvTag, SCRIBE, KING, QUEEN, PRIEST, TALI18, KAEL, ClayTablet, Stele, Silver, Ziggurat, Castle, Crown, Church, Register, Heart, Goat, INK} from '../../doc/mar';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Card, Svg} from './common';

const MESO: typeof PAL.day = {top: '#e0a868', bot: '#f6dcb0', far: '#c8a47a', snow: '#e8d2ac', mid: '#c49a62', ground: '#b88a52', grass: '#c8a060', sun: '#fff4d0', light: '#ffe8b8'};
const EURO: typeof PAL.day = {top: '#5a84c0', bot: '#d8e2ea', far: '#7a8aa0', snow: '#dfe4ea', mid: '#6a8a50', ground: '#7a9a50', grass: '#8aaa58', sun: '#fff6d8', light: '#fff0c8'};
const drift = (f: number) => ({transform: `scale(${1 + f * 0.00012})`, transformOrigin: '50% 55%'});
const CleanBox: React.FC<{x: number; y: number; w: number; at: number; out?: number; lines: [string, string?][]; title?: string; color?: string}> = ({x, y, w, at, out, lines, title, color = T.gold}) => {
  const f = useCurrentFrame(); const t = io(f, at, out, 16); if (t <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: t, transform: `translateY(${(1 - ramp(f, at, at + 16, easeOut)) * 24}px)`, padding: '26px 32px', borderRadius: 20, background: 'rgba(24,16,10,0.88)', border: `2px solid ${color}`}}>
    {title && <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 22, letterSpacing: 4, color, marginBottom: 12}}>{title}</div>}
    {lines.map(([a, b], i) => { const at2 = at + 8 + i * 16; return <div key={i} style={{opacity: ramp(f, at2, at2 + 10), marginTop: i ? 14 : 0, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, lineHeight: 1.25}}>
      {a}{b && <span style={{color, marginLeft: 10}}>{b}</span>}</div>; })}
  </div>;
};

// ---------------------------------------------------------------- CH10 writing begins
export const Sumer: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const wr = ramp(f, A(L, 'j01', 30), B(L, 'j02', -20)); const heart = pop(f, P(L, 'j02', 0.6), 16);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 520, 1.0], [A(L, 'j02'), 1060, 600, 1.25], [d, 1080, 610, 1.3]]} dof={1} layers={[
        {depth: 0.15, node: <Steppe pal={MESO} seed="su" sun={[1500, 240, 40]} clouds={0.2} grass={false}>
          <Ziggurat x={420} y={700} s={0.7} /><path d="M -200 760 Q 600 700 1000 760 T 2200 740 L 2200 800 Q 1400 770 1000 810 T -200 820 Z" fill="#5a8ab0" opacity={0.8} />
          {[1500, 1700, 1850].map((x, i) => <g key={i}><rect x={x} y={640 - i * 10} width={14} height={120 + i * 10} fill="#7a5a32" /><path d={`M ${x + 7} ${640 - i * 10} q -60 20 -80 60 M ${x + 7} ${640 - i * 10} q 60 20 80 60 M ${x + 7} ${640 - i * 10} q -20 -50 -70 -50 M ${x + 7} ${640 - i * 10} q 20 -50 70 -50`} stroke="#4a7a3a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}
        </Steppe>},
        {depth: 1, node: <>
          <Person x={760} y={1000} s={0.38} look={SCRIBE} pose="type" mouth="flat" seed={1} />
          <Svg><ClayTablet x={1080} y={800} w={260} h={300} p={wr} stylus seed="sm" rot={-6} /></Svg>
        </>},
      ]} />
      <Lower at={A(L, 'j01', 6)} out={A(L, 'j02', -4)} kicker="≈ 5,000 years ago · southern Mesopotamia (Iraq)" text="writing on wet clay with reeds" color={T.gold} y={160} />
      {['GRAIN', 'SHEEP', 'TAXES'].map((t, i) => <Appear key={t} at={A(L, 'j02', 4 + i * 10)} out={P(L, 'j02', 0.55)}><Chip x={600 + i * 360} y={220} text={t} color={T.gold} size={34} center /></Appear>)}
      <Svg><Heart x={1300} y={500} s={0.4 * heart} o={heart} /></Svg>
      <Appear at={P(L, 'j02', 0.6)}><Chip x={960} y={220} text="…AND MARRIAGE" color="#ff8aa8" size={40} center /></Appear>
      <EvTag kind="write" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 Urukagina
export const Uruk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const hi = ramp(f, A(L, 'j04', 6), P(L, 'j04', 0.5)); const debate = ramp(f, A(L, 'j05', 0), A(L, 'j05', 14));
  return (
    <AbsoluteFill>
      <DarkBg tint="90,60,30" seed="ur" grid={false} />
      <AbsoluteFill style={drift(f)}>
        <Svg><ClayTablet x={620} y={600} w={440} h={560} p={1} seed="uk" glow={hi} />
          <rect x={430} y={600 - 40} width={380} height={40} rx={8} fill="#f2c14e" opacity={0.4 * hi} /></Svg>
      </AbsoluteFill>
      <Lower at={A(L, 'j03', 6)} kicker="≈ 2350 BCE · city of Lagash" text="the reforms of Urukagina" color={T.gold} y={160} />
      <CleanBox x={1020} y={360} w={760} at={A(L, 'j04', 4)} title="ONE FAMOUS LINE (translation)" lines={[['"Women of former days took two husbands."'], ['Now:', 'forbidden.']]} />
      <Appear at={A(L, 'j05', 0)}><Chip x={1400} y={720} text="SCHOLARS STILL ARGUE WHAT IT MEANS" color="#b59cff" size={26} center /></Appear>
      <Appear at={P(L, 'j05', 0.5)}><Chip x={1400} y={800} text="RULERS WANTED TO CONTROL MARRIAGE" color={T.gold} size={26} center /></Appear>
      <EvTag kind="write" at={4} />{debate > 0 && <EvTag kind="hyp" at={A(L, 'j05', 0)} y={104} />}
      <Src at={A(L, 'j03', 10)} text="Urukagina reform texts (Lagash), c. 2350 BCE" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 Ur-Nammu: one mina of silver
export const UrNammu: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sil = pop(f, A(L, 'j07', 10), 16); const tip = ramp(f, P(L, 'j07', 0.3), P(L, 'j07', 0.6), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="80,70,50" seed="un" />
      <AbsoluteFill style={drift(f)}>
        <Person x={420} y={1000} s={0.4} look={KING} pose="point" mouth="flat" seed={1} />
        <Svg>
          <g transform={`translate(1150,760) rotate(${-10 * tip})`}>
            <line x1={-320} y1={0} x2={320} y2={0} stroke="#c9a272" strokeWidth={14} strokeLinecap="round" />
            <line x1={-300} y1={0} x2={-300} y2={110} stroke={INK} strokeWidth={4} /><line x1={300} y1={0} x2={300} y2={110} stroke={INK} strokeWidth={4} />
            <path d="M -380 110 Q -300 170 -220 110 Z" fill="#c9a272" stroke={INK} strokeWidth={6} /><path d="M 220 110 Q 300 170 380 110 Z" fill="#c9a272" stroke={INK} strokeWidth={6} />
            <Silver x={-300} y={110} s={0.6 * sil} o={sil} />
            <Heart x={300} y={80} s={0.22} crack={1} o={0.9} />
          </g>
          <rect x={1140} y={760} width={20} height={240} fill="#9a7a4a" stroke={INK} strokeWidth={6} /><path d="M 1060 1000 L 1240 1000 L 1200 970 L 1100 970 Z" fill="#9a7a4a" stroke={INK} strokeWidth={6} />
        </Svg>
      </AbsoluteFill>
      <Lower at={A(L, 'j06', 6)} out={A(L, 'j08', -4)} kicker="≈ 2100 BCE · laws of Ur-Nammu" text="a price on ending a marriage" color={T.gold} y={160} />
      <Appear at={P(L, 'j07', 0.6)} out={A(L, 'j08', -4)}><Chip x={1150} y={440} text="1 MINA OF SILVER ≈ ½ KG" color="#c8ccd6" size={32} center /></Appear>
      <Statement text="The oldest marriage laws: rules about money." at={A(L, 'j08', 2)} y={160} size={56} hi={['money.']} />
      <EvTag kind="write" at={4} />
      <Src at={A(L, 'j06', 10)} text="Laws of Ur-Nammu §9 (Roth, Law Collections from Mesopotamia, 1997)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 Hammurabi §128
export const Hamm: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const carve = ramp(f, A(L, 'j09', 0), B(L, 'j09')); const n = Math.round(282 * ramp(f, A(L, 'j10', 0), P(L, 'j10', 0.5)));
  const law = ramp(f, A(L, 'j11', 0), A(L, 'j11', 14)); const big = A(L, 'j12', 0);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,60" seed="hm" grid={false} />
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'j11'), 900, 560, 1.08], [d, 890, 560, 1.1]]} layers={[
        {depth: 1, node: <Svg><g style={{filter: 'drop-shadow(0 0 40px rgba(242,193,78,0.25))'}}><Stele x={600} y={990} s={0.92} p={carve} hiRow={law > 0 ? 9 : -1} /></g></Svg>},
      ]} />
      <Lower at={A(L, 'j09', 6)} out={A(L, 'j10', -4)} kicker="≈ 1754 BCE · Babylon" text="the Code of Hammurabi" color={T.gold} y={160} x={1060} />
      <div style={{position: 'absolute', left: 1120, top: 300, opacity: io(f, A(L, 'j10', 0), A(L, 'j11', -4))}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text, lineHeight: 1}}>{n}</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted, letterSpacing: 3}}>LAWS</div>
        <div style={{marginTop: 30, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#ff8aa8', opacity: ramp(f, P(L, 'j10', 0.45), P(L, 'j10', 0.6))}}>dozens on marriage,<br />divorce, dowries<br />& inheritance</div></div>
      <CleanBox x={1060} y={300} w={760} at={A(L, 'j11', 4)} out={big - 4} title="LAW §128" lines={[['If a man takes a wife'], ['but draws up no contract for her,'], ['that woman is', 'not his wife.']]} />
      <Big at={big} y={420} x={1340} text="NO CONTRACT," sub="no marriage · almost 4,000 years ago" color={T.gold} size={92} />
      <EvTag kind="write" at={4} />
      <Src at={A(L, 'j09', 10)} text="Code of Hammurabi §128 (Roth 1997); stele in the Louvre" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 the Kanesh contract
export const Tablet: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const map = io(f, A(L, 'j14', -4), A(L, 'j15', -2));
  const tab = ramp(f, A(L, 'j15', -6), A(L, 'j15', 10)); const real = ramp(f, A(L, 'j19', 0), A(L, 'j19', 20));
  const K: LonLat = [35.6, 38.8];
  return (
    <AbsoluteFill>
      <DarkBg tint="80,55,30" seed="tb" grid={false} />
      <Statement text="Real marriage contracts survive." at={A(L, 'j13', 2)} out={A(L, 'j14', -2)} y={420} size={64} hi={['contracts']} />
      <AbsoluteFill style={{opacity: map}}>
        <FlatMap scale={1500} focus={[38, 36]} at={[960, 560]} landColor={['#6a5534', '#4a3a24']} ocean="#0b1622" edge="rgba(240,210,160,0.35)" lights={0}>
          {(proj) => { const [x, y] = proj(K); return <g><circle cx={x} cy={y} r={18 + Math.sin(f / 6) * 4} fill={T.gold} stroke={INK} strokeWidth={4} /><text x={x + 28} y={y + 10} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#fff">Kanesh</text>
            <text x={x - 140} y={y + 90} fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>today's Turkey</text></g>; }}
        </FlatMap>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: tab, ...drift(f - A(L, 'j15', 0))}}>
        <Svg><ClayTablet x={560} y={580} w={380} h={460} p={1} seed="kn" glow={0.6 + 0.4 * Math.sin(f / 20)} crack /></Svg>
        <NameTag x={560} y={300} at={A(L, 'j15', 0)} name="≈ 4,000 years old" sub="a real tablet from Kanesh" />
        <CleanBox x={940} y={250} w={860} at={A(L, 'j15', 4)} title="THE CONTRACT (summary)" lines={[['Laqipum', 'marries Hatala']]} />
        <CleanBox x={940} y={420} w={860} at={A(L, 'j16', 0)} title="CLAUSE" color="#ff8aa8" lines={[['No child within', '2 years →'], ['she buys an enslaved woman to bear one']]} />
        <CleanBox x={940} y={640} w={860} at={A(L, 'j17', 0)} title="CLAUSE" color="#c8ccd6" lines={[['Whoever divorces the other pays', '5 minas of silver']]} />
        <Appear at={A(L, 'j18', 4)} out={A(L, 'j19', -4)}><Chip x={1370} y={880} text="ONE OF THE OLDEST KNOWN PRENUPS" color={T.gold} size={30} center /></Appear>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: real, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>Real people. <span style={{color: T.gold}}>Strangely modern</span> worries.</div>
      </AbsoluteFill>
      <EvTag kind="write" at={4} />
      <Src at={A(L, 'j14', 10)} text="Old Assyrian marriage contract, Kültepe/Kanesh (Michel 2020; Veenhof)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 kingdoms
export const Kings: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const bridge = ramp(f, P(L, 'l01', 0.5), B(L, 'l01'), easeOut);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 520, 0.9], [d, 960, 560, 1.05]]} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="kg" sun={[960, 380, 44]} clouds={0.5}>
          <Castle x={420} y={780} s={0.8} flag="#c94a4a" /><Castle x={1500} y={780} s={0.8} c="#a8a08a" flag="#2a5a8a" />
          <path d={`M 560 600 Q 960 ${600 - 160 * bridge} ${560 + 800 * bridge} 600`} stroke="#ff8aa8" strokeWidth={10} fill="none" strokeDasharray="20 14" opacity={bridge} />
        </Steppe>},
        {depth: 1, node: <Svg><Crown x={420} y={340} s={0.7} /><Crown x={1500} y={340} s={0.7} /><Heart x={960} y={400} s={0.3 * bridge} o={bridge} /></Svg>},
      ]} />
      <Statement text="Marriage became a tool of power." at={P(L, 'l01', 0.4)} y={150} size={62} hi={['power.']} />
      <EvTag kind="write" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 Amarna letters
export const Amarna: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a = A(L, 'l02', 0);
  const EG: LonLat = [31.2, 27.6], BA: LonLat = [44.4, 32.5], MI: LonLat = [40, 36.7], HA: LonLat = [34.6, 40];
  const pr = (k: number) => clamp01((f - a - 40 - k * 30) / 50);
  const gifts = io(f, A(L, 'l03', 0), A(L, 'l04', -4)); const ref = A(L, 'l05', 0); const pw = ramp(f, A(L, 'l06', 0), A(L, 'l06', 16));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - pw * 0.7}}>
        <FlatMap scale={1250} focus={[37, 33]} at={[900, 580]} landColor={['#6a5534', '#4a3a24']} ocean="#0b1622" edge="rgba(240,210,160,0.35)" lights={0}
          arcs={[{from: BA, to: EG, p0: 0, p1: pr(0), color: T.gold, width: 4}, {from: MI, to: EG, p0: 0, p1: pr(1), color: T.gold, width: 4}, {from: HA, to: EG, p0: 0, p1: pr(2), color: T.gold, width: 4}]}>
          {(proj) => <g>{([['Egypt', EG], ['Babylon', BA], ['Mitanni', MI], ['Hatti', HA]] as [string, LonLat][]).map(([n, p]) => { const [x, y] = proj(p); return <g key={n}>
            <circle cx={x} cy={y} r={14} fill={n === 'Egypt' ? T.gold : '#e8dcc0'} stroke={INK} strokeWidth={4} /><text x={x + 20} y={y - 14} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff">{n}</text></g>; })}
            {(() => { const [x, y] = proj(EG); return <g opacity={gifts}>{['GOLD', 'HORSES', 'JEWELRY'].map((t, i) => <g key={t} transform={`translate(${x - 300 + i * 200},${y + 110})`}><rect x={-80} y={-26} width={160} height={52} rx={26} fill="rgba(24,16,10,0.9)" stroke={T.gold} strokeWidth={3} />
              <text x={0} y={10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill={T.gold}>{t}</text></g>)}</g>; })()}
            {(() => { const [x0, y0] = proj(EG), [x1, y1] = proj(BA); const t = ramp(f, A(L, 'l04', 0), P(L, 'l04', 0.7)); return <path d={`M ${x0} ${y0} Q ${(x0 + x1) / 2} ${Math.min(y0, y1) - 160} ${x0 + (x1 - x0) * t} ${y0 + (y1 - y0) * t}`} stroke="#ff8aa8" strokeWidth={5} strokeDasharray="14 10" fill="none" opacity={t > 0 ? 1 : 0} />; })()}
          </g>}
        </FlatMap>
      </AbsoluteFill>
      <Lower at={a + 6} out={A(L, 'l03', -4)} kicker="≈ 1350 BCE · letters on clay" text="the Amarna letters" color={T.gold} y={160} />
      <Appear at={A(L, 'l03', 4)} out={A(L, 'l04', -4)}><Chip x={960} y={200} text="DAUGHTERS SENT TO THE PHARAOH" color={T.gold} size={30} center /></Appear>
      <Appear at={A(L, 'l04', 4)} out={ref - 4}><Chip x={960} y={200} text="BABYLON ASKS FOR AN EGYPTIAN PRINCESS" color="#ff8aa8" size={30} center /></Appear>
      <Stamp x={1300} y={520} at={ref + 10} out={A(L, 'l06', -4)} text="REFUSED" color={T.red} size={90} rot={-10} />
      <CleanBox x={360} y={180} w={1200} at={ref} out={A(L, 'l06', -4)} title="THE PHARAOH'S REPLY (letter EA 4)" lines={[['"From time immemorial, no daughter of the king of Egypt'], ['has been given to anyone."']]} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: pw}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.text}}>Marriage = <span style={{color: T.gold}}>diplomacy</span></div>
        <div style={{marginTop: 30, fontFamily: F.head, fontWeight: 800, fontSize: 36, color: '#c6d0de'}}>who gives a daughter · who receives one → who is stronger</div></div>
      <EvTag kind="write" at={4} />
      <Src at={a + 10} text="Amarna letters EA 1–4 (Moran, The Amarna Letters, 1992)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 royal Europe
export const Europe: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const merge = ramp(f, P(L, 'l07', 0.4), P(L, 'l07', 0.8), easeOut); const wed = ramp(f, A(L, 'l09', 0), A(L, 'l09', 16));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 520, 0.92], [A(L, 'l09'), 960, 640, 1.2], [d, 960, 650, 1.24]]} dof={1} layers={[
        {depth: 0.2, node: <Steppe pal={EURO} seed="eu" sun={[1650, 220, 34]} clouds={0.7}>
          <Castle x={380 + 260 * merge} y={760} s={0.75} flag="#c94a4a" /><Castle x={1540 - 260 * merge} y={760} s={0.75} c="#b8b09a" flag={merge > 0.98 ? '#c94a4a' : '#f2c14e'} />
        </Steppe>},
        {depth: 1, node: <>
          <Person x={800} y={1010} s={0.38} look={QUEEN} pose="down" mouth="flat" brow="worry" seed={1} o={wed} />
          <Person x={1120} y={1010} s={0.4} look={KING} pose="down" mouth="o" seed={2} flip o={wed} />
        </>},
      ]} />
      {['PEACE TREATIES', 'MERGED KINGDOMS', 'CLAIMED THRONES'].map((t, i) => <Appear key={t} at={P(L, 'l07', 0.25 + i * 0.22)} out={A(L, 'l08', -4)}><Chip x={420 + i * 540} y={220} text={t} color={T.gold} size={30} center /></Appear>)}
      <CleanBox x={460} y={200} w={1000} at={A(L, 'l08', 4)} out={A(L, 'l09', -4)} title="THE HABSBURGS · OLD SAYING" lines={[['"Let others wage war.'], ['You, happy Austria,', 'marry."']]} />
      <Appear at={P(L, 'l09', 0.4)}><Chip x={960} y={220} text="FIRST MEETING: THE WEDDING DAY" color="#ff8aa8" size={34} center /></Appear>
      <EvTag kind="write" at={4} />
      <Src at={A(L, 'l08', 10)} text='"Bella gerant alii, tu felix Austria nube"' />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 church and register
export const ChurchScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const priv = io(f, A(L, 'l11', -4), A(L, 'l12', 6)); const trent = ramp(f, P(L, 'l12', 0.4), P(L, 'l12', 0.6));
  const reg = ramp(f, A(L, 'l13', -4), A(L, 'l13', 14)); const rows = ramp(f, A(L, 'l14b', 0), B(L, 'l14b'));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - reg}}>
        <Depth ks={[[0, 960, 520, 0.95], [A(L, 'l11'), 900, 600, 1.15], [A(L, 'l12'), 960, 560, 1.0], [d, 980, 560, 1.05]]} layers={[
          {depth: 0.2, node: <Steppe pal={mixPal(PAL.dusk, EURO, 0.4)} seed="ch" sun={[1700, 300, 30]} clouds={0.5}><Church x={1350} y={790} s={0.8} lit={0.4 + 0.5 * trent} /></Steppe>},
          {depth: 1, node: <>
            <Person x={620} y={1010} s={0.38} look={{...TALI18, fur: undefined, outfit: 'dress', top: '#8a3a4a', bottom: '#6a2a3a'}} pose="give" mouth="smile" seed={1} o={1} />
            <Person x={880} y={1010} s={0.4} look={{...KAEL, fur: undefined, top: '#3a4a6a'}} pose="give" mouth="smile" seed={2} flip />
            <Person x={1200} y={1010} s={0.38} look={PRIEST} pose="hold" seed={3} o={trent} />
            {[1450, 1560].map((x, i) => <Person key={x} x={x} y={1012} s={0.32} look={{hair: i ? 'bun' : 'short', top: i ? '#6a5a3a' : '#4a5a3a', outfit: i ? 'dress' : 'shirt'}} pose="down" seed={i + 5} o={trent} flip />)}
          </>},
        ]} />
        <Statement text="Religion made marriage sacred." at={A(L, 'l10', 2)} out={A(L, 'l11', -4)} y={160} size={60} hi={['sacred.']} />
        <Svg><Heart x={750} y={480} s={0.25} o={priv} /></Svg>
        <Appear at={A(L, 'l11', 6)} out={A(L, 'l12', -2)}><Chip x={960} y={220} text="MEDIEVAL EUROPE: A PRIVATE PROMISE COULD BE A MARRIAGE" color="#ff8aa8" size={28} center /></Appear>
        <Appear at={A(L, 'l12', 0)} out={P(L, 'l12', 0.38)}><Chip x={960} y={220} text="ENDLESS DISPUTES" color={T.red} size={34} center /></Appear>
        <Stamp x={960} y={260} at={P(L, 'l12', 0.45)} out={A(L, 'l13', -6)} text="1563 · PRIEST + WITNESSES" color={T.gold} size={56} rot={-3} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: reg}}>
        <DarkBg tint="70,55,40" seed="rg" grid={false} />
        <Svg style={drift(f - A(L, 'l13', 0))}><Register x={960} y={780} s={1.5} p={ramp(f, A(L, 'l13', 10), B(L, 'l14'))} title="ENGLAND · REGISTER OF MARRIAGES" /></Svg>
        <Lower at={A(L, 'l13', 6)} out={A(L, 'l14', -4)} kicker="1753 · England" text="a formal ceremony + an official register" color={T.gold} y={160} />
        <Statement text="From a promise between families → a record kept by institutions" at={A(L, 'l14', 2)} out={A(L, 'l14b', -4)} y={160} size={46} hi={['institutions']} />
        {['WHO IS MARRIED TO WHOM', 'WHICH CHILDREN ARE LEGITIMATE', 'WHO HAS A RIGHT TO INHERIT'].map((t, i) => <Appear key={t} at={A(L, 'l14b', 0) + (B(L, 'l14b') - A(L, 'l14b')) * (0.25 + i * 0.22)}><Chip x={960} y={200 + i * 70} text={'✓ ' + t} color={T.green} size={30} center /></Appear>)}
        <div style={{opacity: rows}} />
      </AbsoluteFill>
      <EvTag kind="write" at={4} />
      <Src at={A(L, 'l12', 10)} text="Council of Trent, Tametsi (1563); Marriage Act 1753 (Hardwicke)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 Rome
export const Rome: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a = A(L, 'l15', 0); const law = ramp(f, P(L, 'l15', 0.6), P(L, 'l15', 0.72));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 1000, 560, 1.12]]} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="rm" sun={[1650, 300, 36]} clouds={0.4}><g transform="translate(960,900) scale(0.8) translate(-960,-810)">
          <rect x={360} y={420} width={1200} height={40} fill="#e8dcc0" stroke={INK} strokeWidth={8} /><path d="M 340 420 L 960 250 L 1580 420 Z" fill="#efe4c8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {Array.from({length: 8}).map((_, i) => <g key={i}><rect x={400 + i * 150} y={460} width={60} height={320} fill="#f2e8d0" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <line key={k} x1={415 + i * 150 + k * 15} y1={470} x2={415 + i * 150 + k * 15} y2={770} stroke="#c8bca0" strokeWidth={3} />)}</g>)}
          <rect x={340} y={780} width={1240} height={30} fill="#d8ccb0" stroke={INK} strokeWidth={6} /></g>
        </Steppe>},
      ]} />
      <Lower at={a + 6} out={P(L, 'l15', 0.55)} kicker="in between · ancient Rome" text="marriage as a legal matter" color={T.gold} y={160} />
      {['DOWRIES', 'DIVORCE', 'INHERITANCE'].map((t, i) => <Appear key={t} at={P(L, 'l15', 0.22 + i * 0.1)} out={P(L, 'l15', 0.58)}><Chip x={560 + i * 400} y={900} text={t} color={T.gold} size={32} center /></Appear>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: law}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 5, color: T.gold}}>18 BCE · EMPEROR AUGUSTUS</div>
        <div style={{marginTop: 12, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>staying unmarried = <span style={{color: T.red}}>penalties</span></div></div>
      <EvTag kind="write" at={4} />
      <Src at={a + 10} text="Lex Julia de maritandis ordinibus (18 BCE); Treggiari, Roman Marriage 1991" />
    </AbsoluteFill>
  );
};

export const SCENES5: Record<string, React.FC<SP>> = {sumer: Sumer, uruk: Uruk, urnammu: UrNammu, hamm: Hamm, tablet: Tablet, kings: Kings, amarna: Amarna, europe: Europe, church: ChurchScene, rome: Rome};
export const _s5 = [Goat, Card, clamp01];
