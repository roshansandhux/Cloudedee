// "Film poster" thumbnails (owner reference = the LATER. thumbnail, 2026-12-15): black background, giant white rounded title with a full stop,
// yellow "AN ANIMATED SHORT FILM", sad bean hero close-up on the left (hands on cheeks, tear), ONE glowing symbol in the centre,
// the episode's villain as a dark neon-rimmed figure on the right. One poster per film: COMPARE, ONE DAY, MINIMUM, FREE, RENT, FEES, MATCH.
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Egg, InkDefs, FeedDefs, Feed} from '../fin24-compare/kit';
import {Murph, Jar} from '../fin25-oneday/kit';
import {Min, BallChain} from '../fin26-minimum/kit';
import {Fours} from '../fin27-free/kit';
import {Percy} from '../fin28-rent/kit';
import {Sip, FundJar} from '../fin29-fees/kit';
import {Lefty, Env} from '../fin30-match/kit';

if (typeof window !== 'undefined' && !(window as any).__posterFonts) { (window as any).__posterFonts = true; const h = delayRender('poster fonts');
  const fs = [new (window as any).FontFace('PosterRound', `url(${staticFile('fonts/Fredoka-700.woff2')})`), new (window as any).FontFace('PosterSub', `url(${staticFile('fonts/Montserrat-800.woff2')})`)];
  Promise.all(fs.map((f: any) => f.load().then((x: any) => (document as any).fonts.add(x)))).then(() => continueRender(h)).catch(() => continueRender(h)); }

type P = {title: string; glow: string; vil: string; center: React.ReactNode; villain: React.ReactNode; size?: number};

const Poster: React.FC<P> = ({title, glow, vil, center, villain, size = 300}) =>
  <AbsoluteFill style={{background: '#050406'}}>
    <InkDefs /><FeedDefs />
    {/* warm light pool from the centre object + coloured haze behind the villain */}
    <AbsoluteFill style={{background: `radial-gradient(ellipse 34% 46% at 58% 70%, ${glow}cc 0%, ${glow}33 45%, rgba(0,0,0,0) 75%), radial-gradient(ellipse 22% 40% at 88% 72%, ${vil}55 0%, rgba(0,0,0,0) 70%), radial-gradient(ellipse 30% 50% at 12% 80%, #5a2a9a55 0%, rgba(0,0,0,0) 70%)`}} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <filter id="pglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <linearGradient id="ptitle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.75" stopColor="#f4f1f6" /><stop offset="1" stopColor="#cfcad6" /></linearGradient>
      </defs>
      {/* sparks */}
      {Array.from({length: 26}, (_, i) => <circle key={i} cx={900 + ((i * 173) % 520)} cy={480 + ((i * 97) % 520)} r={2 + (i % 3)} fill={glow} opacity={0.5 + (i % 4) * 0.1} />)}
      {/* centre symbol */}
      <g filter="url(#pglow)">{center}</g>
      {/* villain: dark, neon rim */}
      <g style={{filter: `brightness(0.42) saturate(1.5) drop-shadow(0 0 6px ${vil}) drop-shadow(0 0 22px ${vil})`}}>{villain}</g>
      {/* hero close-up, warm key light + violet rim */}
      <g style={{filter: 'sepia(0.28) saturate(1.35) brightness(1.04) drop-shadow(-10px 0 22px #8a5cff) drop-shadow(14px 0 30px rgba(255,170,60,0.55))'}}>
        <Egg x={430} y={1380} s={3.4} mood="sad" look="finn" arms={{l: [-130, -100], r: [130, 100]}} lookX={0.4} lookY={0.2} />
      </g>
      {/* tear */}
      <path d="M0,-30 C14,-6 20,10 0,24 C-20,10 -14,-6 0,-30 Z" transform="translate(395,700) scale(1.25)" fill="#d8ecff" stroke="#141216" strokeWidth={3} opacity={0.95} />
      {/* title */}
      <text x={960} y={300} textAnchor="middle" fontFamily="PosterRound, 'Arial Rounded MT Bold', sans-serif" fontWeight={700} fontSize={size} fill="#000" opacity={0.55} transform="translate(8,14)">{title}</text>
      <text x={960} y={300} textAnchor="middle" fontFamily="PosterRound, 'Arial Rounded MT Bold', sans-serif" fontWeight={700} fontSize={size} fill="url(#ptitle)" transform="rotate(-2,960,240)">{title}</text>
      <text x={960} y={392} textAnchor="middle" fontFamily="PosterSub, Montserrat, 'Arial Black', sans-serif" fontWeight={800} fontSize={54} letterSpacing={10} fill="#ffc83a">AN ANIMATED SHORT FILM</text>
    </svg>
    <div style={{position: 'absolute', left: 36, top: 30, padding: '4px 12px', background: '#ffe600', border: '3px solid #17110d', borderRadius: 8, fontFamily: "PosterSub, Montserrat, 'Arial Black', sans-serif", fontWeight: 800, fontSize: 22, color: '#17110d'}}>FINNOMICS</div>
  </AbsoluteFill>;

// ---- centre symbols ----
const Heart: React.FC = () => <g transform="translate(1110,700)">
  <path d="M0,150 C-260,-30 -170,-260 0,-120 C170,-260 260,-30 0,150 Z" fill="#ff4f8b" stroke="#2a0a16" strokeWidth={8} />
  <text x={0} y={10} textAnchor="middle" fontFamily="PosterSub, sans-serif" fontWeight={800} fontSize={64} fill="#fff">4,000</text>
  <g transform="translate(0,250) rotate(-8)"><rect x={-150} y={-80} width={300} height={170} rx={18} fill="#2b2b36" stroke="#000" strokeWidth={6} /><rect x={-150} y={-40} width={300} height={30} fill="#111" />
    <text x={0} y={60} textAnchor="middle" fontFamily="PosterSub, sans-serif" fontWeight={800} fontSize={48} fill="#ff5a4a">−$9,600</text></g>
</g>;
const PriceTag: React.FC = () => <g transform="translate(1110,720)">
  {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i - 1.5) * 150},${(i % 2) * 30 - 20}) rotate(${(i - 1.5) * 9})`}>
    <path d="M-62,-150 L62,-150 L62,150 L-62,150 Z" fill="#ffd54a" stroke="#2a1a00" strokeWidth={7} />
    <circle cx={0} cy={-110} r={16} fill="#2a1a00" />
    <text x={0} y={30} textAnchor="middle" fontFamily="PosterSub, sans-serif" fontWeight={800} fontSize={70} fill="#2a1a00">$50</text></g>)}
</g>;

const Key: React.FC = () => <g transform="translate(1110,740) rotate(-18)">
  <circle cx={-170} cy={0} r={110} fill="#ffc83a" stroke="#2a1a00" strokeWidth={9} /><circle cx={-170} cy={0} r={46} fill="#050406" stroke="#2a1a00" strokeWidth={7} />
  <rect x={-70} y={-26} width={330} height={52} rx={10} fill="#ffc83a" stroke="#2a1a00" strokeWidth={9} />
  <path d="M190,26 L190,96 L230,96 L230,26 M120,26 L120,76 L156,76 L156,26" fill="#ffc83a" stroke="#2a1a00" strokeWidth={9} strokeLinejoin="round" />
  <g transform="translate(-170,150) rotate(18)"><path d="M0,-30 L-6,-70" stroke="#ddd" strokeWidth={4} /><rect x={-110} y={-30} width={220} height={110} rx={14} fill="#f6f0e2" stroke="#2a1a00" strokeWidth={6} />
    <text x={0} y={42} textAnchor="middle" fontFamily="PosterSub, sans-serif" fontWeight={800} fontSize={56} fill="#c8302a">22%</text></g>
</g>;

export const PosterCompare: React.FC = () => <Poster title="COMPARE." glow="#ff6aa0" vil="#ff2d78" center={<Heart />} villain={<Feed x={1690} y={1060} s={1.15} mood="sly" />} size={270} />;
export const PosterOneDay: React.FC = () => <Poster title="ONE DAY." glow="#7fb0ff" vil="#9ad0ff" center={<Jar x={1110} y={990} s={1.9} lvl={0} label="RAINY DAY" />} villain={<Murph x={1660} y={640} s={1.3} mood="smug" rain={1} />} />;
export const PosterMinimum: React.FC = () => <Poster title="MINIMUM." glow="#ffb347" vil="#5affc8" center={<BallChain x1={860} y1={980} x2={1170} y2={860} r={150} label="19 YRS" />} villain={<Min x={1650} y={900} s={1.6} mood="smug" amt="$143" />} size={260} />;
export const PosterFree: React.FC = () => <Poster title="FREE." glow="#ffcf4a" vil="#ff5ad8" center={<PriceTag />} villain={<Fours x={1640} y={960} s={1.45} mood="sly" />} size={320} />;
export const PosterRent: React.FC = () => <Poster title="RENT." glow="#ffb347" vil="#c58aff" center={<Key />} villain={<Percy x={1660} y={960} s={1.25} mood="smug" keys />} size={320} />;
export const PosterFees: React.FC = () => <Poster title="FEES." glow="#ffc23a" vil="#ff4a4a" center={<FundJar x={1110} y={1000} s={1.6} lvl={0.55} label="YOUR MONEY" />} villain={<Sip x={1560} y={720} s={1.4} mood="smug" fat={0.6} />} size={320} />;
export const PosterMatch: React.FC = () => <Poster title="MATCH." glow="#ffd24a" vil="#4affc0" center={<Env x={1110} y={760} s={2.6} r={-8} open={0.6} glow={1} />} villain={<Lefty x={1660} y={980} s={1.35} mood="sly" sack={1} />} size={300} />;
