// Finn Sticks logo (same art as the end card): Finn's head with top hat + wordmark + tagline.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BASE, FINN, Stick } from "../paycheck-48h/finn";
import { GOLD, INK, TopHat, UI } from "../millionaire-50/props";

const Word: React.FC<{ text: string; size: number; c: string }> = ({ text, size, c }) =>
  <div style={{ fontFamily: UI, fontWeight: 900, fontSize: size, color: c, lineHeight: 1, WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: "stroke fill", letterSpacing: -1, textShadow: `0 ${size * 0.08}px 0 ${INK}`, whiteSpace: "nowrap" }}>{text}</div>;
const Head: React.FC<{ k: number; w: number; h: number; cy: number }> = ({ k, w, h, cy }) => {
  const p = { ...BASE, eyes: "happy" as const, mouth: "grin" as const };
  return <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <Stick x={w / 2} y={cy + 168 * k} k={k} p={p} id="logo" L={FINN} only="head" boil={false} />
    <g transform={`translate(${w / 2},${cy}) scale(${k})`}><TopHat /></g></svg>;
};
/** 16:9 end card / banner logo. transparent=true leaves the background empty (PNG with alpha). */
export const FinnLogo: React.FC<{ transparent?: boolean }> = ({ transparent }) =>
  <AbsoluteFill style={{ background: transparent ? "transparent" : "radial-gradient(ellipse at 50% 45%, #2e3a7a, #121736)" }}>
    <Head k={1.6} w={1920} h={1080} cy={420} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 585, display: "flex", justifyContent: "center" }}><Word text="FINN STICKS" size={150} c={GOLD} /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 765, display: "flex", justifyContent: "center" }}><Word text="money, explained with sticks" size={48} c="#fff" /></div>
  </AbsoluteFill>;
/** square profile-picture logo */
export const FinnLogoSquare: React.FC<{ transparent?: boolean }> = ({ transparent }) =>
  <AbsoluteFill style={{ background: transparent ? "transparent" : "radial-gradient(circle at 50% 42%, #2e3a7a, #121736)" }}>
    <Head k={2.6} w={1024} h={1024} cy={430} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center" }}><Word text="FINN STICKS" size={120} c={GOLD} /></div>
  </AbsoluteFill>;
