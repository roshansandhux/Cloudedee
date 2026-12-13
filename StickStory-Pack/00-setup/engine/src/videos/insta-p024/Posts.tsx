// Instagram image posts for 2026-12-13 (4:5, 1080×1350). New layouts:
// p024 = decision flowchart "Should I keep paying for it?" – sunk cost: money already spent is gone either way; ask "would I start/buy this TODAY?" (no numbers).
// p025 = loan contract with highlighted fine print "Co-signing = you're the BACKUP BORROWER". Facts from the US FTC "Notice to Cosigner" (16 CFR 444.3):
//        you may have to pay up to the full amount of the debt, plus late fees or collection costs; the creditor can collect from you without first trying
//        the borrower (in many states); the debt can become part of your credit record.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';

const INK = '#17110d', NAVY = '#14234a', GOLD = '#ffcf3a', RED = '#ff3b30', GREEN = '#3fd17a';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
const Badge: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>;
const Footer: React.FC<{color?: string}> = ({color = NAVY}) => <div style={{position: 'absolute', left: 30, right: 30, top: 1270, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: S.bold, fontWeight: 800, fontSize: 25, color}}>
  <span>@finnomics_yt · not financial advice (I'm 14) 😅</span><span style={{padding: '6px 14px', background: GOLD, border: `4px solid ${INK}`, borderRadius: 12, color: INK}}>🔗 more videos: link in bio</span></div>;
const Title: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 100}) => <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: size, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>{children}</div>;
const node = (bg: string, w = 560): React.CSSProperties => ({width: w, padding: '16px 18px', background: bg, border: `7px solid ${INK}`, borderRadius: 24, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 8px 0 rgba(0,0,0,0.25)'});
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; label?: string; c?: string}> = ({x1, y1, x2, y2, label, c = INK}) => { const a = Math.atan2(y2 - y1, x2 - x1);
  return <g><line x1={x1} y1={y1} x2={x2 - 22 * Math.cos(a)} y2={y2 - 22 * Math.sin(a)} stroke={c} strokeWidth={9} strokeLinecap="round" />
    <path d={`M${x2},${y2} L${x2 - 34 * Math.cos(a - 0.45)},${y2 - 34 * Math.sin(a - 0.45)} L${x2 - 34 * Math.cos(a + 0.45)},${y2 - 34 * Math.sin(a + 0.45)}Z`} fill={c} />
    {label && <text x={(x1 + x2) / 2 + (x2 > x1 ? -40 : 40)} y={(y1 + y2) / 2} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={c} stroke="#fff" strokeWidth={8} paintOrder="stroke">{label}</text>}</g>; };

export const Post024: React.FC = () => <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, #f4f1ea 0 38px, #dde6f0 38px 40px), #f4f1ea', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={92}>SHOULD I KEEP<br /><span style={{color: GOLD}}>PAYING</span> FOR IT? 🤔</Title>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>
    <Arrow x1={540} y1={445} x2={540} y2={520} />
    <Arrow x1={400} y1={690} x2={250} y2={800} label="YES" c="#1f9a4a" />
    <Arrow x1={680} y1={690} x2={830} y2={800} label="NO" c={RED} /></svg>
  <div style={{position: 'absolute', left: 220, top: 330, ...node('#fff', 640)}}><div style={{fontWeight: 900, fontSize: 34}}>🏋️ gym · 🚗 old car · 📉 stock</div><div style={{fontWeight: 800, fontSize: 28, color: '#555'}}>"but I already spent so much on it…"</div></div>
  <div style={{position: 'absolute', left: 170, top: 530, ...node('#ffe96a', 740)}}><div style={{fontFamily: 'Anton, Impact', fontSize: 58, lineHeight: 1.05}}>IF I DIDN'T HAVE IT,<br />WOULD I START IT <span style={{color: RED}}>TODAY?</span></div></div>
  <div style={{position: 'absolute', left: 40, top: 810, ...node('#d8f5e2', 440)}}><div style={{fontSize: 62}}>✅</div><div style={{fontFamily: 'Anton, Impact', fontSize: 50}}>KEEP IT</div><div style={{fontWeight: 800, fontSize: 26}}>it's still worth it</div></div>
  <div style={{position: 'absolute', left: 600, top: 810, ...node('#ffe0de', 440)}}><div style={{fontSize: 62}}>✂️</div><div style={{fontFamily: 'Anton, Impact', fontSize: 50}}>CUT IT</div><div style={{fontWeight: 800, fontSize: 26}}>stop the leak now</div></div>
  <div style={{position: 'absolute', left: 40, width: 760, top: 1065, padding: '14px 20px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 29, color: '#fff', lineHeight: 1.25}}>
    The money you already spent is gone <span style={{color: GOLD}}>either way</span>. Decide on the money you <span style={{color: GREEN}}>haven't</span> spent yet.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p24f" x={935} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'focused', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;

export const Post025: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #4a3a2a 0%, #1a120c 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={90}>CO-SIGNING = YOU'RE<br />THE <span style={{color: RED}}>BACKUP BORROWER</span> ✍️</Title>
  <div style={{position: 'absolute', left: 70, width: 760, top: 320, height: 860, padding: '26px 34px', background: '#fbf3dc', border: `8px solid ${INK}`, borderRadius: 14, transform: 'rotate(-1.5deg)', fontFamily: S.bold, color: INK, boxShadow: '0 16px 0 rgba(0,0,0,0.4)'}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 52, textAlign: 'center'}}>LOAN AGREEMENT</div>
    <div style={{fontWeight: 800, fontSize: 24, color: '#777', textAlign: 'center', marginBottom: 14}}>borrower: your friend · co-signer: YOU</div>
    {[['you may have to pay up to the FULL amount of the debt', '🪙'], ['…plus late fees or collection costs', '⏰'], ['the lender can come to you without first trying your friend (in many US states)', '🚪'], ['it can show up on YOUR credit record', '📉']].map(([t, e], i) =>
      <div key={i} style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 12, padding: '8px 14px', background: 'linear-gradient(transparent 8%, #fff36a 8%, #fff36a 92%, transparent 92%)', borderLeft: `8px solid ${RED}`}}>
        <span style={{fontSize: 46}}>{e}</span><span style={{fontWeight: 900, fontSize: 29, lineHeight: 1.18}}>{t}</span></div>)}
    <div style={{position: 'absolute', left: 34, right: 34, bottom: 30, display: 'flex', gap: 30}}>{['Borrower', 'Co-signer'].map((b) => <div key={b} style={{flex: 1}}>
      <div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 48, height: 58, color: '#2a4a9a'}}>{b === 'Co-signer' ? 'you?' : 'Alex'}</div><div style={{borderTop: `4px solid ${INK}`, fontWeight: 900, fontSize: 22}}>{b.toUpperCase()}</div></div>)}</div></div>
  <div style={{position: 'absolute', left: 520, top: 935, transform: 'rotate(6deg)', padding: '8px 18px', border: `8px solid ${RED}`, borderRadius: 16, fontFamily: 'Anton, Impact', fontSize: 40, color: RED, background: 'rgba(255,255,255,0.85)', lineHeight: 1.05, textAlign: 'center'}}>ONLY SIGN IF YOU<br />COULD PAY IT ALL</div>
  <div style={{position: 'absolute', left: 70, top: 1205, fontFamily: S.bold, fontWeight: 800, fontSize: 22, color: '#d8c8b0'}}>Source: US FTC "Notice to Cosigner". Rules vary by country/state.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p25f" x={950} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'worried', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;
