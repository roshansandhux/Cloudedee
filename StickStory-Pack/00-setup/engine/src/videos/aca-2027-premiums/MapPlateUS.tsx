// Night map of the contiguous US with state borders (rendered once to JPEG). Projection from make_map.py (lon -130..-62, lat 54..23.9).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import US from "../../../public/aca-2027-premiums/us.json";
const P = US.proj as { lon0: number; latTop: number; c: number; k: number };
export const uxy = (lon: number, lat: number): [number, number] => [(lon - P.lon0) * P.c * P.k, (P.latTop - lat) * P.k];
// [name, lon, lat, size]
export const CITIES: [string, number, number, number][] = [
  ["New York", -74.0, 40.71, 3.6], ["Los Angeles", -118.24, 34.05, 3.4], ["Chicago", -87.63, 41.88, 3], ["Houston", -95.37, 29.76, 2.6], ["Phoenix", -112.07, 33.45, 2.2],
  ["Philadelphia", -75.16, 39.95, 2.2], ["San Antonio", -98.49, 29.42, 1.8], ["San Diego", -117.16, 32.72, 1.8], ["Dallas", -96.8, 32.78, 2.6], ["Austin", -97.74, 30.27, 1.7],
  ["Jacksonville", -81.66, 30.33, 1.5], ["San Francisco", -122.42, 37.77, 2.4], ["Columbus", -82.99, 39.96, 1.6], ["Charlotte", -80.84, 35.23, 1.7], ["Indianapolis", -86.16, 39.77, 1.6],
  ["Seattle", -122.33, 47.61, 2.2], ["Denver", -104.99, 39.74, 2], ["Washington", -77.04, 38.9, 2.4], ["Boston", -71.06, 42.36, 2.2], ["Nashville", -86.78, 36.16, 1.6],
  ["Detroit", -83.05, 42.33, 2], ["Portland", -122.68, 45.52, 1.6], ["Las Vegas", -115.14, 36.17, 1.8], ["Memphis", -90.05, 35.15, 1.3], ["Louisville", -85.76, 38.25, 1.3],
  ["Baltimore", -76.61, 39.29, 1.6], ["Milwaukee", -87.91, 43.04, 1.4], ["Albuquerque", -106.65, 35.08, 1.3], ["Tucson", -110.97, 32.22, 1.2], ["Kansas City", -94.58, 39.1, 1.5],
  ["Atlanta", -84.39, 33.75, 2.4], ["Miami", -80.19, 25.76, 2.6], ["Tampa", -82.46, 27.95, 1.9], ["Orlando", -81.38, 28.54, 1.8], ["Minneapolis", -93.27, 44.98, 1.8],
  ["St. Louis", -90.2, 38.63, 1.6], ["Pittsburgh", -79.99, 40.44, 1.5], ["Cincinnati", -84.51, 39.1, 1.4], ["Cleveland", -81.69, 41.5, 1.5], ["Salt Lake City", -111.89, 40.76, 1.4],
  ["New Orleans", -90.07, 29.95, 1.4], ["Oklahoma City", -97.52, 35.47, 1.4], ["Raleigh", -78.64, 35.78, 1.4], ["Omaha", -95.93, 41.26, 1.1], ["Boise", -116.2, 43.62, 0.9],
  ["Sacramento", -121.49, 38.58, 1.5], ["Birmingham", -86.8, 33.52, 1.1], ["Richmond", -77.44, 37.54, 1.1], ["Buffalo", -78.88, 42.89, 1.1], ["El Paso", -106.49, 31.76, 1.2],
  ["Toronto", -79.38, 43.65, 2.2], ["Montreal", -73.57, 45.5, 1.7], ["Vancouver", -123.12, 49.28, 1.5], ["Monterrey", -100.32, 25.69, 1.8], ["Calgary", -114.07, 51.05, 1.3],
];
const LABELS: [string, number, number, number][] = [["UNITED STATES", -99, 40.2, 86], ["CANADA", -100, 51.5, 60], ["MEXICO", -103, 26.2, 52], ["ATLANTIC OCEAN", -67, 31, 46], ["PACIFIC OCEAN", -126, 33, 46], ["GULF OF MEXICO", -90, 25.6, 34]];
export const MapPlateUS: React.FC = () => {
  const shapes = US.shapes as Record<string, string>; const states = (US as unknown as { states: Record<string, string> }).states;
  const land = Object.values(shapes).join(" "); const usa = shapes["United States"];
  const st = Object.entries(states).filter(([n]) => n !== "Alaska" && n !== "Hawaii");
  return <AbsoluteFill style={{ background: "#020a1c" }}>
    <svg width={3840} height={2160}>
      <defs>
        <radialGradient id="oc" cx="55%" cy="50%" r="75%"><stop offset="0%" stopColor="#0d2d5c" /><stop offset="60%" stopColor="#061a3a" /><stop offset="100%" stopColor="#020a1c" /></radialGradient>
        <filter id="wave" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="4" seed="8" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.55  0 0 0 0 0.9  0 0 0 0.18 0" /></filter>
        <filter id="terrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="5" seed="21" /><feDiffuseLighting lightingColor="#6f8fc8" surfaceScale="3"><feDistantLight azimuth="225" elevation="40" /></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in" /></filter>
        <filter id="g8" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="8" /></filter><filter id="g20" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="22" /></filter><filter id="g3" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.5" /></filter>
        <clipPath id="land"><path d={land} fillRule="evenodd" /></clipPath>
      </defs>
      <rect width={3840} height={2160} fill="url(#oc)" />
      <rect width={3840} height={2160} filter="url(#wave)" />
      {[60, 36, 18].map((w, i) => <path key={w} d={land} fill="none" stroke="#2f6fb0" strokeWidth={w} opacity={0.07 + i * 0.05} strokeLinejoin="round" />)}
      {Array.from({ length: 16 }, (_, i) => <line key={`v${i}`} x1={i * 240} y1={0} x2={i * 240} y2={2160} stroke="rgba(120,170,255,0.06)" strokeWidth={2} />)}
      {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 240} x2={3840} y2={i * 240} stroke="rgba(120,170,255,0.06)" strokeWidth={2} />)}
      <path d={land} fill="#18304f" fillRule="evenodd" />
      <path d={usa} fill="#21406e" fillRule="evenodd" />
      <g clipPath="url(#land)"><rect width={3840} height={2160} fill="#fff" filter="url(#terrain)" opacity={0.5} /><rect width={3840} height={2160} fill="#0a1a36" opacity={0.2} /></g>
      {st.map(([n, d]) => <path key={n} d={d} fill="none" stroke="rgba(160,200,255,0.42)" strokeWidth={2.2} strokeLinejoin="round" />)}
      <path d={land} fill="none" stroke="#5fb4ff" strokeWidth={6} opacity={0.5} filter="url(#g8)" /><path d={land} fill="none" stroke="#8fd0ff" strokeWidth={1.8} opacity={0.8} />
      <g>{CITIES.map(([n, lon, lat, sz]) => { const [x, y] = uxy(lon, lat); return <g key={n}>
        <circle cx={x} cy={y} r={sz * 18} fill="#ffb347" opacity={0.18} filter="url(#g20)" />
        {Array.from({ length: Math.round(sz * 16) }, (_, i) => { const a = random(n + i) * 6.28, dd = Math.pow(random(n + "d" + i), 1.6) * sz * 16; return <circle key={i} cx={x + Math.cos(a) * dd} cy={y + Math.sin(a) * dd * 0.8} r={0.9 + random(n + "r" + i) * 1.8} fill={random(n + "c" + i) > 0.8 ? "#fff3d0" : "#ffc266"} opacity={0.85} />; })}
        <circle cx={x} cy={y} r={3 + sz * 0.7} fill="#fff5dc" filter="url(#g3)" /></g>; })}</g>
      {LABELS.map(([t, lon, lat, sz]) => { const [x, y] = uxy(lon, lat); return <text key={t} x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={sz} letterSpacing={sz * 0.35} fill="rgba(170,200,255,0.26)">{t}</text>; })}
    </svg>
  </AbsoluteFill>;
};
