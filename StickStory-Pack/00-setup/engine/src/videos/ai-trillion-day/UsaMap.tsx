// Night USA map plate (rendered once to JPEG at 3840x2160) + projection helper.
import React from "react";
import { AbsoluteFill, random } from "remotion";
import MAP from "../../../public/ai-trillion-day/usa.json";

const PR = (MAP as any).proj as { lon0: number; latTop: number; c: number; k: number };
export const uxy = (lon: number, lat: number): [number, number] => [(lon - PR.lon0) * PR.c * PR.k, (PR.latTop - lat) * PR.k];
export const STATE = (n: string) => ((MAP as any).states as Record<string, string>)[n];

const CITIES: [string, number, number, number][] = [
  ["New York", -74.0, 40.71, 3.6], ["Boston", -71.06, 42.36, 2], ["Philadelphia", -75.16, 39.95, 2.2], ["Washington", -77.04, 38.9, 2.2], ["Atlanta", -84.39, 33.75, 2.4], ["Miami", -80.19, 25.76, 2.2],
  ["Chicago", -87.63, 41.88, 3], ["Detroit", -83.05, 42.33, 2], ["Columbus", -82.99, 39.96, 1.8], ["Cleveland", -81.69, 41.5, 1.6], ["Minneapolis", -93.27, 44.98, 1.8], ["St. Louis", -90.2, 38.63, 1.6],
  ["Dallas", -96.8, 32.78, 2.8], ["Houston", -95.37, 29.76, 2.8], ["Austin", -97.74, 30.27, 2], ["San Antonio", -98.49, 29.42, 2], ["Denver", -104.99, 39.74, 2], ["Phoenix", -112.07, 33.45, 2.4],
  ["Los Angeles", -118.24, 34.05, 3.6], ["San Diego", -117.16, 32.72, 2.2], ["San Francisco", -122.42, 37.77, 2.4], ["San Jose", -121.89, 37.34, 2], ["Seattle", -122.33, 47.61, 2.2], ["Portland", -122.68, 45.52, 1.6],
  ["Las Vegas", -115.14, 36.17, 1.8], ["Salt Lake", -111.89, 40.76, 1.4], ["Nashville", -86.78, 36.16, 1.6], ["Charlotte", -80.84, 35.23, 1.8], ["New Orleans", -90.07, 29.95, 1.4], ["Kansas City", -94.58, 39.1, 1.6],
  ["Toronto", -79.38, 43.65, 2.4], ["Montreal", -73.57, 45.5, 1.8], ["Monterrey", -100.32, 25.69, 2], ["Mexico", -99.13, 19.43, 2.4],
];
export const UsaPlate: React.FC = () => {
  const shapes = (MAP as any).shapes as Record<string, string>; const states = (MAP as any).states as Record<string, string>;
  const land = Object.values(shapes).join(" ");
  return <AbsoluteFill style={{ background: "#020a1c" }}>
    <svg width={3840} height={2160}>
      <defs>
        <radialGradient id="oc" cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor="#0d2d5c" /><stop offset="60%" stopColor="#061a3a" /><stop offset="100%" stopColor="#020a1c" /></radialGradient>
        <filter id="wave" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="4" seed="5" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.55  0 0 0 0 0.9  0 0 0 0.18 0" /></filter>
        <filter id="terrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="5" seed="17" /><feDiffuseLighting lightingColor="#6f8fc8" surfaceScale="3"><feDistantLight azimuth="225" elevation="40" /></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in" /></filter>
        <filter id="g8" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="8" /></filter><filter id="g20" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="22" /></filter><filter id="g3" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.5" /></filter>
        <clipPath id="land"><path d={land} fillRule="evenodd" /></clipPath>
      </defs>
      <rect width={3840} height={2160} fill="url(#oc)" /><rect width={3840} height={2160} filter="url(#wave)" />
      {[60, 36, 18].map((w, i) => <path key={w} d={land} fill="none" stroke="#2f6fb0" strokeWidth={w} opacity={0.07 + i * 0.05} strokeLinejoin="round" />)}
      {Array.from({ length: 16 }, (_, i) => <line key={`v${i}`} x1={i * 240} y1={0} x2={i * 240} y2={2160} stroke="rgba(120,170,255,0.07)" strokeWidth={2} />)}
      {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 240} x2={3840} y2={i * 240} stroke="rgba(120,170,255,0.07)" strokeWidth={2} />)}
      <path d={land} fill="#1f3a66" fillRule="evenodd" />
      <g clipPath="url(#land)"><rect width={3840} height={2160} fill="#fff" filter="url(#terrain)" opacity={0.55} /><rect width={3840} height={2160} fill="#0a1a36" opacity={0.2} /></g>
      {Object.entries(states).map(([n, d]) => <path key={n} d={d} fill="none" stroke="rgba(150,190,255,0.45)" strokeWidth={2.4} />)}
      <path d={land} fill="none" stroke="#5fb4ff" strokeWidth={6} opacity={0.5} filter="url(#g8)" /><path d={land} fill="none" stroke="#8fd0ff" strokeWidth={2} opacity={0.8} />
      {CITIES.map(([n, lon, lat, sz]) => { const [x, y] = uxy(lon, lat); return <g key={n}>
        <circle cx={x} cy={y} r={sz * 18} fill="#ffb347" opacity={0.18} filter="url(#g20)" />
        {Array.from({ length: Math.round(sz * 16) }, (_, i) => { const a = random(n + i) * 6.28, d = Math.pow(random(n + "d" + i), 1.6) * sz * 16; return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.8} r={1 + random(n + "r" + i) * 2} fill={random(n + "c" + i) > 0.8 ? "#fff3d0" : "#ffc266"} opacity={0.85} />; })}
        <circle cx={x} cy={y} r={3 + sz * 0.8} fill="#fff5dc" filter="url(#g3)" /></g>; })}
      {[["UNITED STATES", -99, 40.5, 80], ["CANADA", -100, 51.5, 70], ["MEXICO", -104, 27, 54], ["ATLANTIC", -66, 33, 60], ["PACIFIC", -124, 31, 60]].map(([t, lon, lat, sz]) => { const [x, y] = uxy(lon as number, lat as number);
        return <text key={t as string} x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={sz as number} letterSpacing={(sz as number) * 0.35} fill="rgba(170,200,255,0.25)">{t}</text>; })}
    </svg>
  </AbsoluteFill>;
};
