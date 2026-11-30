// 3 thumbnails: 1) the number (-$2.5T), 2) the villain (AI bubble about to pop), 3) the question (who pays?).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character, P2 } from "../../styles/stickstory/rig2";
import { neon, ThumbBackdrop, ThumbSparks, ThumbTitle } from "../../styles/stickstory/thumb";
import { ALEX, Chip, MAYA, TRADER } from "./kit";

// 1) THE NUMBER: trader in shock left, giant cracked red chart arrow + cracked chip right. Title top.
export const Thumb1: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#5a0d12", "#090203"]} smoke="#ff3b30" rays="#ff8a5a" seed="t1" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <path d="M980,330 L1180,520 L1330,450 L1560,760 L1850,960" stroke="#ff3b30" strokeWidth={70} fill="none" strokeLinejoin="round" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 30px #ff3b30)" }} />
    <path d="M1850,960 l-30,-140 l-110,120Z" fill="#ff3b30" stroke="#000" strokeWidth={10} />
    <g transform="translate(1430,560) rotate(14)" style={neon("#76ff3a", 34)}><Chip w={330} color="#76ff3a" label="AI" crack={1} /></g>
    <g transform="translate(560,800)" style={neon("#47d7ff", 26)}><Character id="th1" x={0} y={0} R={215} L={TRADER} pose={{ ...P2.headGrab, dx: 0, dy: 0, lean: -3 }} expr={{ e: "shock", at: -9 }} sweat /></g>
  </svg>
  <ThumbSparks color="#ffb020" cx={1430} cy={560} n={46} seed="t1s" />
  <ThumbTitle pos="top" size={200} parts={[{ t: "−$2.5", c: "#ff3b30" }, { t: "TRILLION", c: "#ffffff" }]} />
</AbsoluteFill>;

// 2) THE VILLAIN: a giant glowing AI bubble with a pin about to pop it, scared investor below. Title bottom.
export const Thumb2: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#2a1260", "#05020f"]} smoke="#9b6bff" bokeh={["#47d7ff", "#ff4fa3", "#9b6bff"]} seed="t2" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <defs><radialGradient id="tb" cx="35%" cy="30%" r="70%"><stop offset="0%" stopColor="rgba(255,255,255,0.7)" /><stop offset="45%" stopColor="rgba(160,200,255,0.18)" /><stop offset="85%" stopColor="rgba(155,107,255,0.35)" /><stop offset="100%" stopColor="rgba(255,79,163,0.7)" /></radialGradient></defs>
    <g transform="translate(1180,420)" style={neon("#ff4fa3", 40)}><circle r={360} fill="url(#tb)" stroke="rgba(255,255,255,0.7)" strokeWidth={8} /><ellipse cx={-140} cy={-160} rx={90} ry={46} fill="#fff" opacity={0.6} transform="rotate(-35 -140 -160)" />
      <text x={0} y={80} textAnchor="middle" fontFamily="Anton" fontSize={300} fill="#fff">AI</text></g>
    <g transform="translate(1560,90) rotate(-40)"><rect x={-12} y={0} width={24} height={300} fill="#c9ccd6" stroke="#000" strokeWidth={6} /><circle cx={0} cy={0} r={44} fill="#ff3b30" stroke="#000" strokeWidth={8} /><path d="M-6,300 L0,360 L6,300Z" fill="#c9ccd6" stroke="#000" strokeWidth={4} /></g>
    <g transform="translate(470,660)" style={neon("#47d7ff", 24)}><Character id="th2" x={0} y={0} R={200} L={ALEX} pose={{ ...P2.recoil, dx: 0, dy: 0 }} expr={{ e: "shock", at: -9 }} sweat /></g>
  </svg>
  <ThumbSparks color="#ff4fa3" cx={1180} cy={420} n={40} seed="t2s" />
  <ThumbTitle pos="bottom" size={170} tilt={0} parts={[{ t: "BUBBLE", c: "#ffffff" }, { t: "POPPED?", c: "#ff4fa3" }]} />
</AbsoluteFill>;

// 3) THE QUESTION: worried woman holding a giant receipt "WHO PAYS?", gold light. Title top.
export const Thumb3: React.FC = () => <AbsoluteFill>
  <ThumbBackdrop base={["#5a3d08", "#0a0602"]} smoke="#ffc23d" rays="#ffd98a" seed="t3" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(1300,600) rotate(7)" style={neon("#ffc23d", 34)}><rect x={-300} y={-340} width={600} height={720} fill="#f7f3ea" stroke="#000" strokeWidth={14} />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-240} y={-260 + i * 90} width={300} height={26} rx={10} fill="#9a9a9a" /><text x={240} y={-236 + i * 90} textAnchor="end" fontFamily="Anton" fontSize={46} fill="#444">$$$</text></g>)}
      <text x={0} y={230} textAnchor="middle" fontFamily="Anton" fontSize={104} fill="#ff3b30">≈$800B</text><text x={0} y={320} textAnchor="middle" fontFamily="Anton" fontSize={60} fill="#000">PER YEAR</text></g>
    <g transform="translate(560,700)" style={neon("#ff9f40", 24)}><Character id="th3" x={0} y={0} R={205} L={MAYA} pose={{ ...P2.shrug, dx: 0, dy: 0 }} expr={{ e: "worried", at: -9 }} sweat /></g>
  </svg>
  <ThumbSparks color="#ffc23d" cx={1300} cy={600} n={30} seed="t3s" />
  <ThumbTitle pos="top" size={190} parts={[{ t: "WHO PAYS", c: "#ffffff" }, { t: "FOR AI?", c: "#ffc23d" }]} />
</AbsoluteFill>;
