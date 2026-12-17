// Instagram image posts for 2026-12-17 (4:5, 1080×1350). New layouts:
// p032 = dark living room, drawn TV with a swinging price tag "ONLY $20/WEEK!", headline "$20 A WEEK = A $1,560 TV", two horizontal bars
//        store price $500 vs rent-to-own total $1,560 (EXAMPLE: $20 × 78 weeks, python-checked = 3.1×) + 3 better options. Concept per FTC consumer advice on rent-to-own.
// p033 = bright supermarket shelf with two yellow shelf tags, marker circle on the unit price: 12 oz $3.60 = 30.0¢/oz vs 32 oz $10.24 = 32.0¢/oz (EXAMPLE, python-checked).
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

export const Post032: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #2a3a5a 0%, #0a1020 75%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={92}>$20 A WEEK =<br />A <span style={{color: RED}}>$1,560</span> TV 📺</Title>
  <div style={{position: 'absolute', left: 90, top: 330, width: 560, height: 330, background: '#111', border: `14px solid #2a2a2a`, borderRadius: 18, boxShadow: '0 0 70px rgba(90,160,255,0.45)'}}>
    <div style={{position: 'absolute', inset: 10, background: 'linear-gradient(135deg, #3a8ae8, #8a4ae8 60%, #e84a8a)', borderRadius: 6}} />
    <div style={{position: 'absolute', left: 230, bottom: -60, width: 70, height: 46, background: '#2a2a2a'}} /></div>
  <div style={{position: 'absolute', left: 560, top: 470, padding: '12px 20px', background: GOLD, border: `6px solid ${INK}`, borderRadius: '14px 40px 40px 14px', transform: 'rotate(8deg)', fontFamily: 'Anton, Impact', color: INK, textAlign: 'center', boxShadow: '0 10px 0 rgba(0,0,0,0.4)'}}>
    <div style={{fontSize: 34}}>TAKE IT HOME!</div><div style={{fontSize: 60, color: RED, lineHeight: 1}}>ONLY $20/WEEK!</div><div style={{fontFamily: S.bold, fontWeight: 800, fontSize: 20}}>rent-to-own · 78 weeks</div></div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 715, padding: '16px 26px', background: '#fff', border: `7px solid ${INK}`, borderRadius: 24, fontFamily: S.bold, color: INK}}>
    <div style={{fontWeight: 900, fontSize: 28, color: '#777'}}>SAME TV (example)</div>
    {[['store price', 500, GREEN], ['rent-to-own: $20 × 78 weeks', 1560, RED]].map(([l, v, c]) => <div key={String(l)} style={{marginTop: 6}}>
      <div style={{fontWeight: 900, fontSize: 28}}>{l}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{height: 46, width: `${(Number(v) / 1560) * 640}px`, background: String(c), border: `5px solid ${INK}`, borderRadius: 12}} />
        <div style={{fontFamily: 'Anton, Impact', fontSize: 56, color: String(c) === RED ? RED : '#1f9a4a'}}>${Number(v).toLocaleString('en-US')}</div></div></div>)}
    <div style={{marginTop: 6, fontFamily: 'Anton, Impact', fontSize: 36, color: RED}}>≈ 3× THE PRICE FOR THE SAME TV 😳</div></div>
  <div style={{position: 'absolute', left: 60, width: 720, top: 1140, display: 'flex', gap: 10}}>
    {['🫙 save $20/wk → buy it in 25 weeks', '♻️ buy used or refurbished', '🧮 weekly × weeks before you sign'].map((t) => <div key={t} style={{flex: 1, padding: '10px 10px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, fontFamily: S.bold, fontWeight: 900, fontSize: 22, color: INK, lineHeight: 1.2}}>{t}</div>)}</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p32f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'shock', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;

const Tag: React.FC<{name: string; price: string; unit: string; win?: boolean}> = ({name, price, unit, win}) => <div style={{position: 'relative', flex: 1, padding: '16px 18px', background: '#ffe94a', border: `6px solid ${INK}`, borderRadius: 8, fontFamily: S.bold, color: INK}}>
  <div style={{fontWeight: 900, fontSize: 28}}>{name}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 86, lineHeight: 1.05}}>{price}</div>
  <div style={{display: 'inline-block', marginTop: 6, padding: '6px 14px', border: `6px solid ${win ? '#1f9a4a' : RED}`, borderRadius: '50%', transform: 'rotate(-3deg)'}}>
    <div style={{fontWeight: 900, fontSize: 20}}>UNIT PRICE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 44}}>{unit}</div></div>
  <div style={{position: 'absolute', right: 14, top: 10, fontSize: 54}}>{win ? '✅' : '❌'}</div></div>;

export const Post033: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #f4f8fb 0%, #dce8f0 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={90}>THE BIG SIZE ISN'T<br />ALWAYS <span style={{color: RED}}>CHEAPER</span> 🛒</Title>
  {[660, 1000].map((y) => <div key={y} style={{position: 'absolute', left: 0, right: 0, top: y, height: 30, background: '#b8c4cc', borderTop: `6px solid ${INK}`, borderBottom: `6px solid ${INK}`}} />)}
  <svg width={1080} height={1350} style={{position: 'absolute'}}>
    {[[250, 150, 180], [740, 230, 290]].map(([x, w, h], i) => <g key={i} transform={`translate(${x} 660)`}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.18} fill="#f0a820" stroke={INK} strokeWidth={7} /><rect x={-w * 0.4} y={-h - 30} width={w * 0.8} height={34} rx={8} fill="#c84a3a" stroke={INK} strokeWidth={6} />
      <rect x={-w * 0.38} y={-h * 0.62} width={w * 0.76} height={h * 0.32} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
      <text x={0} y={-h * 0.4} textAnchor="middle" fontFamily="Anton, Impact" fontSize={i ? 42 : 34} fill={INK}>{i ? '32 OZ' : '12 OZ'}</text></g>)}
  </svg>
  <div style={{position: 'absolute', left: 560, top: 400, padding: '6px 14px', background: RED, border: `4px solid ${INK}`, borderRadius: 10, transform: 'rotate(8deg)', fontFamily: 'Anton, Impact', fontSize: 32, color: '#fff'}}>FAMILY SIZE! BEST VALUE!</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 700, display: 'flex', gap: 24}}>
    <Tag name="HONEY 12 OZ" price="$3.60" unit="30.0¢/oz" win /><Tag name="HONEY 32 OZ" price="$10.24" unit="32.0¢/oz" /></div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 1050, padding: '12px 20px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.3, width: 700}}>
    🏷️ Ignore the big price. Read the <b>unit price</b> (per oz or per item) on the shelf tag. Bigger is often cheaper – not always. <span style={{color: '#888', fontSize: 22}}>(example prices)</span></div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p33f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;
