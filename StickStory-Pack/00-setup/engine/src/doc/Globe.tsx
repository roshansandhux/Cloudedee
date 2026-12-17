// Cinematic world visuals for documentaries: orthographic night globe + flat Equal Earth map,
// both drawn from Natural Earth data (public domain, via the world-atlas npm package).
import React, {useMemo} from 'react';
import {random, useCurrentFrame} from 'remotion';
import {geoContains, geoDistance, geoEqualEarth, geoGraticule10, geoInterpolate, geoOrthographic, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
// @ts-ignore json import
import land50 from 'world-atlas/land-50m.json';
// @ts-ignore json import
import land110 from 'world-atlas/land-110m.json';
import {T, F} from './lib';

export type LonLat = [number, number];
const LAND50: any = feature(land50 as any, (land50 as any).objects.land);
const LAND110: any = feature(land110 as any, (land110 as any).objects.land);
const GRAT = geoGraticule10();

// Major cities (approx. lon/lat) used as light clusters / network nodes.
export const CITIES: Record<string, LonLat> = {
  'New York': [-74.0, 40.71], 'London': [-0.13, 51.51], 'Tokyo': [139.69, 35.68], 'Singapore': [103.82, 1.35], 'Hong Kong': [114.17, 22.32],
  'Frankfurt': [8.68, 50.11], 'Paris': [2.35, 48.86], 'Zurich': [8.54, 47.37], 'Chicago': [-87.63, 41.88], 'Toronto': [-79.38, 43.65],
  'Los Angeles': [-118.24, 34.05], 'San Francisco': [-122.42, 37.77], 'Mexico City': [-99.13, 19.43], 'São Paulo': [-46.63, -23.55], 'Buenos Aires': [-58.38, -34.6],
  'Lagos': [3.38, 6.52], 'Johannesburg': [28.05, -26.2], 'Cairo': [31.24, 30.04], 'Dubai': [55.27, 25.2], 'Mumbai': [72.88, 19.08],
  'Delhi': [77.21, 28.61], 'Shanghai': [121.47, 31.23], 'Beijing': [116.41, 39.9], 'Seoul': [126.98, 37.57], 'Sydney': [151.21, -33.87],
  'Moscow': [37.62, 55.76], 'Istanbul': [28.98, 41.01], 'Madrid': [-3.7, 40.42], 'Milan': [9.19, 45.46], 'Stockholm': [18.07, 59.33],
  'Jakarta': [106.85, -6.21], 'Bangkok': [100.5, 13.76], 'Manila': [120.98, 14.6], 'Nairobi': [36.82, -1.29], 'Lima': [-77.04, -12.05],
  'Bogotá': [-74.07, 4.71], 'Miami': [-80.19, 25.76], 'Dallas': [-96.8, 32.78], 'Atlanta': [-84.39, 33.75], 'Vancouver': [-123.12, 49.28],
  'Melbourne': [144.96, -37.81], 'Riyadh': [46.68, 24.71], 'Karachi': [67.0, 24.86], 'Dhaka': [90.41, 23.81], 'Osaka': [135.5, 34.69],
  'Houston': [-95.37, 29.76], 'Brussels': [4.35, 50.85], 'Cologne': [6.96, 50.94], 'Fresno': [-119.79, 36.74], 'Colombo': [79.86, 6.93],
  'Washington': [-77.04, 38.9], 'Boston': [-71.06, 42.36], 'Philadelphia': [-75.17, 39.95], 'Cleveland': [-81.69, 41.5], 'Richmond': [-77.44, 37.54],
  'St. Louis': [-90.2, 38.63], 'Minneapolis': [-93.27, 44.98], 'Kansas City': [-94.58, 39.1], 'Rio de Janeiro': [-43.17, -22.91], 'Brasília': [-47.88, -15.79],
  'Kampala': [32.58, 0.35], 'Mombasa': [39.67, -4.04], 'Kolkata': [88.36, 22.57], 'Bengaluru': [77.59, 12.97], 'Doha': [51.53, 25.29], 'Kyiv': [30.52, 50.45],
};

/** light points: Gaussian clusters around the cities + sparse points on land (pre-computed once) */
const LIGHTS: {p: LonLat; w: number; s: number}[] = (() => {
  const out: {p: LonLat; w: number; s: number}[] = []; const names = Object.keys(CITIES);
  names.forEach((n, ci) => {
    const [lo, la] = CITIES[n];
    for (let i = 0; i < 26; i++) {
      const r = Math.sqrt(-2 * Math.log(1e-6 + random(`r${ci}-${i}`))) * 1.6; const a = random(`a${ci}-${i}`) * Math.PI * 2;
      out.push({p: [lo + Math.cos(a) * r * 1.3, la + Math.sin(a) * r], w: 0.4 + random(`w${ci}-${i}`) * 0.6, s: random(`s${ci}-${i}`)});
    }
  });
  let k = 0;
  for (let i = 0; i < 2600 && k < 520; i++) {
    const p: LonLat = [random(`ux${i}`) * 360 - 180, Math.asin(random(`uy${i}`) * 1.7 - 0.85) * 180 / Math.PI];
    if (geoContains(LAND110, p)) { out.push({p, w: 0.15 + random(`uw${i}`) * 0.35, s: random(`us${i}`)}); k++; }
  }
  return out;
})();

export type Arc = {from: LonLat; to: LonLat; p0: number; p1: number; color?: string; width?: number; lift?: number; head?: boolean; label?: string; dash?: boolean};

/** draw-progress of an arc between frames a and b (0..1), with a tail that follows the head */
export const arcProgress = (f: number, a: number, b: number, tail = 0.35): [number, number] => {
  const t = Math.max(0, Math.min(1.0 + tail, (f - a) / (b - a) * (1 + tail)));
  return [Math.max(0, t - tail), Math.min(1, t)];
};

const sphereProject = (proj: any, cx: number, cy: number, p: LonLat, lift: number) => {
  const xy = proj(p); if (!xy) return null; return [cx + (xy[0] - cx) * (1 + lift), cy + (xy[1] - cy) * (1 + lift)];
};

export const Globe: React.FC<{
  lon: number; lat: number; r: number; cx?: number; cy?: number; arcs?: Arc[]; lights?: number; labels?: {name: string; o: number; color?: string; dx?: number; dy?: number}[];
  nodes?: {p: LonLat; o: number; color?: string; size?: number}[]; atmosphere?: string; landColor?: string; o?: number; rim?: number;
}> = ({lon, lat, r, cx = 960, cy = 540, arcs = [], lights = 1, labels = [], nodes = [], atmosphere = '80,170,255', landColor = '#13233a', o = 1, rim = 1}) => {
  const f = useCurrentFrame();
  const proj = useMemo(() => geoOrthographic().rotate([-lon, -lat]).scale(r).translate([cx, cy]).clipAngle(90), [lon, lat, r, cx, cy]);
  const path = geoPath(proj);
  const landD = path(LAND50) || ''; const gratD = path(GRAT) || '';
  const center: LonLat = [lon, lat];
  const vis = (p: LonLat) => geoDistance(p, center) < Math.PI / 2 - 0.02;
  const edge = (p: LonLat) => Math.cos(geoDistance(p, center)); // 1 at centre, 0 at limb
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: o}}>
      <defs>
        <radialGradient id="gAtm" cx={cx} cy={cy} r={r * 1.22} gradientUnits="userSpaceOnUse">
          <stop offset="0.8" stopColor={`rgba(${atmosphere},0)`} /><stop offset="0.83" stopColor={`rgba(${atmosphere},${0.42 * rim})`} /><stop offset="1" stopColor={`rgba(${atmosphere},0)`} />
        </radialGradient>
        <radialGradient id="gOcean" cx={cx - r * 0.35} cy={cy - r * 0.4} r={r * 1.5} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#10284a" /><stop offset="0.55" stopColor="#071427" /><stop offset="1" stopColor="#02060d" />
        </radialGradient>
        <radialGradient id="gShade" cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 1.35} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="rgba(255,255,255,0.06)" /><stop offset="0.6" stopColor="rgba(0,0,0,0)" /><stop offset="1" stopColor="rgba(0,0,0,0.65)" />
        </radialGradient>
        <filter id="gGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" /></filter>
        <filter id="gGlowBig" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
        <clipPath id="gClip"><circle cx={cx} cy={cy} r={r} /></clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={r * 1.22} fill="url(#gAtm)" />
      <circle cx={cx} cy={cy} r={r} fill="url(#gOcean)" />
      <g clipPath="url(#gClip)">
        <path d={gratD} fill="none" stroke="rgba(120,170,230,0.08)" strokeWidth={1} />
        <path d={landD} fill={landColor} stroke="rgba(140,190,255,0.35)" strokeWidth={0.9} />
        {lights > 0 && LIGHTS.map((L, i) => {
          if (!vis(L.p)) return null; const xy = proj(L.p); if (!xy) return null;
          const tw = 0.75 + 0.25 * Math.sin(f / 9 + L.s * 40); const e = edge(L.p);
          return <circle key={i} cx={xy[0]} cy={xy[1]} r={(0.9 + L.w * 1.6) * (0.5 + e * 0.6)} fill={`rgba(255,${200 + L.w * 40},${120 + L.w * 60},${L.w * tw * lights * (0.35 + 0.65 * e)})`} />;
        })}
        <circle cx={cx} cy={cy} r={r} fill="url(#gShade)" />
      </g>
      {/* arcs above the surface */}
      {arcs.map((a, i) => {
        if (a.p1 <= 0) return null; const interp = geoInterpolate(a.from, a.to); const N = 64; let head: number[] | null = null;
        const dist = geoDistance(a.from, a.to); const lift = a.lift ?? Math.min(0.35, dist * 0.18);
        const segs: number[][][] = [[]];
        for (let k = 0; k <= N; k++) {
          const t = a.p0 + (a.p1 - a.p0) * (k / N); const p = interp(t) as LonLat;
          if (!vis(p)) { if (segs[segs.length - 1].length) segs.push([]); continue; }
          const xy = sphereProject(proj, cx, cy, p, Math.sin(Math.PI * t) * lift); if (!xy) continue;
          segs[segs.length - 1].push(xy); head = xy;
        }
        const d = segs.filter((s) => s.length > 1).map((s) => 'M ' + s.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L ')).join(' ');
        const col = a.color ?? T.gold;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={col} strokeWidth={(a.width ?? 2.4) * 3} opacity={0.35} filter="url(#gGlow)" strokeDasharray={a.dash ? '10 12' : undefined} />
            <path d={d} fill="none" stroke={col} strokeWidth={a.width ?? 2.4} strokeLinecap="round" strokeDasharray={a.dash ? '10 12' : undefined} />
            {a.head !== false && head && a.p1 < 1 && <><circle cx={head[0]} cy={head[1]} r={9} fill={col} filter="url(#gGlowBig)" /><circle cx={head[0]} cy={head[1]} r={4.2} fill="#fff" /></>}
          </g>
        );
      })}
      {nodes.map((n, i) => {
        if (n.o <= 0 || !vis(n.p)) return null; const xy = proj(n.p); if (!xy) return null; const s = n.size ?? 1;
        const pulse = (f % 45) / 45;
        return (
          <g key={i} opacity={n.o}>
            <circle cx={xy[0]} cy={xy[1]} r={8 * s + pulse * 26 * s} fill="none" stroke={n.color ?? T.gold} strokeWidth={2} opacity={1 - pulse} />
            <circle cx={xy[0]} cy={xy[1]} r={10 * s} fill={n.color ?? T.gold} filter="url(#gGlowBig)" />
            <circle cx={xy[0]} cy={xy[1]} r={5 * s} fill="#fff" />
          </g>
        );
      })}
      {labels.map((L, i) => {
        const p = CITIES[L.name]; if (!p || L.o <= 0 || !vis(p)) return null; const xy = proj(p); if (!xy) return null;
        return (
          <g key={i} opacity={L.o}>
            <line x1={xy[0]} y1={xy[1]} x2={xy[0] + (L.dx ?? 22)} y2={xy[1] + (L.dy ?? -26)} stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} />
            <text x={xy[0] + (L.dx ?? 22) + 6} y={xy[1] + (L.dy ?? -26) - 4} fill={L.color ?? T.text} fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={2.5}>{L.name.toUpperCase()}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** flat Equal Earth world map (dark), with arcs and labelled hubs */
export const FlatMap: React.FC<{
  scale?: number; tx?: number; ty?: number; arcs?: Arc[]; hubs?: {name: string; o: number; dx?: number; dy?: number; color?: string; label?: string; size?: number}[]; o?: number; lights?: number;
  focus?: LonLat; at?: [number, number]; landColor?: [string, string]; ocean?: string; edge?: string; children?: (proj: (p: LonLat) => [number, number]) => React.ReactNode;
}> = ({scale = 330, tx: tx0 = 960, ty: ty0 = 560, arcs = [], hubs = [], o = 1, lights = 0.6, focus, at = [960, 540], landColor = ['#172a45', '#0f1d31'], ocean = '#060d18', edge = 'rgba(140,190,255,0.3)', children}) => {
  const f = useCurrentFrame();
  let tx = tx0, ty = ty0;
  if (focus) { const p0 = geoEqualEarth().scale(scale).translate([0, 0])(focus)!; tx = at[0] - p0[0]; ty = at[1] - p0[1]; }
  const proj = useMemo(() => geoEqualEarth().scale(scale).translate([tx, ty]), [scale, tx, ty]);
  const path = geoPath(proj); const landD = useMemo(() => path(LAND50) || '', [scale, tx, ty]); const gratD = useMemo(() => path(GRAT) || '', [scale, tx, ty]);
  const outline = useMemo(() => path({type: 'Sphere'} as any) || '', [scale, tx, ty]);
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: o}}>
      <defs>
        <filter id="mGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
        <filter id="mGlowBig" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
        <linearGradient id="mLand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={landColor[0]} /><stop offset="1" stopColor={landColor[1]} /></linearGradient>
      </defs>
      <path d={outline} fill={ocean} stroke="rgba(120,170,230,0.18)" strokeWidth={1.2} />
      <path d={gratD} fill="none" stroke="rgba(120,170,230,0.06)" strokeWidth={1} />
      <path d={landD} fill="url(#mLand)" stroke={edge} strokeWidth={0.8} />
      {lights > 0 && LIGHTS.map((L, i) => {
        const xy = proj(L.p); if (!xy) return null; const tw = 0.75 + 0.25 * Math.sin(f / 9 + L.s * 40);
        return <circle key={i} cx={xy[0]} cy={xy[1]} r={0.7 + L.w * 1.3} fill={`rgba(255,${200 + L.w * 40},${130 + L.w * 60},${L.w * tw * lights})`} />;
      })}
      {arcs.map((a, i) => {
        if (a.p1 <= 0) return null; const A = proj(a.from)!, B = proj(a.to)!;
        const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
        const C = [mx, my - (a.lift ?? 0.28) * len]; // control point lifted above the midpoint
        const q = (t: number) => [(1 - t) * (1 - t) * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0], (1 - t) * (1 - t) * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1]];
        const N = 48; const pts: number[][] = []; for (let k = 0; k <= N; k++) pts.push(q(a.p0 + (a.p1 - a.p0) * k / N));
        const d = 'M ' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L '); const head = pts[pts.length - 1]; const col = a.color ?? T.gold;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={col} strokeWidth={(a.width ?? 2.2) * 3} opacity={0.35} filter="url(#mGlow)" />
            <path d={d} fill="none" stroke={col} strokeWidth={a.width ?? 2.2} strokeLinecap="round" strokeDasharray={a.dash ? '9 10' : undefined} />
            {a.head !== false && a.p1 < 1 && <><circle cx={head[0]} cy={head[1]} r={9} fill={col} filter="url(#mGlowBig)" /><circle cx={head[0]} cy={head[1]} r={4} fill="#fff" /></>}
            {a.label && a.p1 > 0.15 && a.p1 < 0.98 && <text x={head[0] + 10} y={head[1] - 12} fill="#fff" fontFamily={F.head} fontWeight={800} fontSize={26}>{a.label}</text>}
          </g>
        );
      })}
      {hubs.map((h, i) => {
        const p = CITIES[h.name]; if (!p || h.o <= 0) return null; const xy = proj(p)!; const pulse = (f % 50) / 50;
        return (
          <g key={i} opacity={h.o}>
            <circle cx={xy[0]} cy={xy[1]} r={(7 + pulse * 26) * (h.size ?? 1)} fill="none" stroke={h.color ?? T.gold} strokeWidth={2} opacity={1 - pulse} />
            <circle cx={xy[0]} cy={xy[1]} r={11 * (h.size ?? 1)} fill={h.color ?? T.gold} filter="url(#mGlowBig)" />
            <circle cx={xy[0]} cy={xy[1]} r={5.5 * (h.size ?? 1)} fill="#fff" />
            {h.label !== '' && <text x={xy[0] + (h.dx ?? 16)} y={xy[1] + (h.dy ?? -18)} fill={T.text} fontFamily={F.head} fontWeight={800} fontSize={21} letterSpacing={2.5} style={{paintOrder: 'stroke'}} stroke="rgba(3,8,16,0.85)" strokeWidth={5}>{(h.label ?? h.name).toUpperCase()}</text>}
          </g>
        );
      })}
      {children && children((p) => proj(p) as [number, number])}
    </svg>
  );
};
