// A rope with four twisted strands. It is the one thing in the world with an ink line, because it goes through a drawn hand:
// the piece inside the fist (handGrip) and this rope use the same colors, the same thickness and no light, so nobody sees the seam.
import * as THREE from "three";
import { HEAD } from "../characters/figure";
import { ROPE } from "../characters/hands";
import { INK } from "../characters/pen";
import { ROPE_SLOPES } from "../characters/poses";
import type { V3 } from "./film";

export type RopeOptions = {
  /** half the thickness in meters. The default fits a hand of size 1. */
  radius?: number;
  /** a knot about every so many meters, 0 = none. Knots never sit in or next to a fist. */
  knots?: number;
  /** the places where fists hold it (ROPE_HANDS for HANG_FRONT). There it bends under the weight. They have to be points of the rope, too. */
  fists?: V3[];
  /** more places without a knot, for example where a hand will grab later */
  free?: V3[];
};
const vec = (p: V3) => new THREE.Vector3(...p);
const glsl = (c: string) => { const q = new THREE.Color(c); return `vec3(${q.r.toFixed(4)}, ${q.g.toFixed(4)}, ${q.b.toFixed(4)})`; };
let strands: THREE.MeshBasicMaterial | undefined;
/** Paints the strands pixel by pixel, so grooves stay soft. The color channels carry: number of the strand, height, shadow of a fist. */
const strandPaint = () => {
  if (strands) return strands;
  strands = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  strands.onBeforeCompile = (q) => {
    q.fragmentShader = q.fragmentShader.replace("#include <color_fragment>", `{
      float t = abs(fract(vColor.r) - .5) * 2., y = vColor.g, k = fwidth(vColor.r) * 2.;
      vec3 c = mix(${glsl(ROPE.dark)}, ${glsl(ROPE.color)}, smoothstep(-1., -.1, y));
      c = mix(c, ${glsl(ROPE.light)}, smoothstep(.05, .5, y) * (1. - .6 * smoothstep(.6, 1., y)));
      c = mix(c, ${glsl(ROPE.dark)}, .55 * smoothstep(.45, .95, t));
      c = mix(c, ${glsl(ROPE.groove)}, smoothstep(.86 - k, .9 + k, t));
      diffuseColor.rgb = mix(c, ${glsl(ROPE.groove)}, .6 * (1. - clamp(vColor.b, 0., 1.)));
    }`);
  };
  strands.customProgramCacheKey = () => "rope";
  return strands;
};
const knotPaint = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
const outline = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide, toneMapped: false });
const LINE = 0.0115; // meters

/** Rope through several points. */
export const rope = (points: V3[], { radius = ROPE.radius * HEAD, knots = 0, fists = [], free = [] }: RopeOptions = {}) => {
  const o = new THREE.Group(), r = radius;
  o.userData.noShade = true; // no contact shadow on it, the piece in the hand has none either
  const hands = fists.map(vec), farRight = hands.length > 1 ? Math.max(...hands.map((q) => q.x)) : -Infinity;
  // a fist becomes three points: the rope comes in at one slope and leaves at the other
  const way = points.flatMap((q, i): V3[] => {
    const k = hands.findIndex((h) => h.distanceTo(vec(q)) < 0.02);
    if (k < 0) return [q];
    const [a, b] = ROPE_SLOPES[hands[k].x >= farRight ? 1 : 0], m = 0.11;
    const left: V3 = [q[0] - m, q[1] - m * a, q[2]], right: V3 = [q[0] + m, q[1] + m * b, q[2]];
    return (points[i + 1] ?? q)[0] > (points[i - 1] ?? q)[0] ? [left, q, right] : [right, q, left];
  });
  const curve = new THREE.CatmullRomCurve3(way.map(vec), false, "centripetal"), length = curve.getLength();
  const n = Math.min(3000, Math.round(length / (r * 0.3))), round = 28;
  const skin: number[] = [], shell: number[] = [], paint: number[] = [], faces: number[] = [];
  const up = new THREE.Vector3(0, 1, 0), T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    curve.getPointAt(u, C);
    curve.getTangentAt(u, T);
    N.copy(up).addScaledVector(T, -up.dot(T)).normalize();
    B.crossVectors(T, N);
    const lit = THREE.MathUtils.smoothstep(Math.min(9, ...hands.map((h) => h.distanceTo(C))), 0.1, 0.15), twist = (u * length) / (r * 9);
    for (let k = 0; k <= round; k++) {
      const b = k / round, w = 2 * Math.PI * b, x = Math.cos(w), y = Math.sin(w), strand = 4 * (b - twist), bulge = Math.pow(Math.abs(Math.sin(Math.PI * strand)), 0.8);
      const put = (list: number[], d: number) => list.push(C.x + (N.x * x + B.x * y) * d, C.y + (N.y * x + B.y * y) * d, C.z + (N.z * x + B.z * y) * d);
      put(skin, r * (0.93 + 0.07 * bulge));
      put(shell, r * (0.955 + 0.045 * bulge) + LINE);
      paint.push(strand, x, lit);
      if (i < n && k < round) { const e = i * (round + 1) + k, v = e + round + 1; faces.push(e, e + 1, v, e + 1, v + 1, v); }
    }
  }
  const part = (g: THREE.BufferGeometry, m: THREE.Material, at?: THREE.Vector3) => {
    const q = new THREE.Mesh(g, m);
    q.castShadow = m !== outline;
    if (at) q.position.copy(at);
    o.add(q);
  };
  const net = (p: number[], c?: number[]) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    if (c) g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
    g.setIndex(faces);
    g.computeVertexNormals();
    return g;
  };
  part(net(skin, paint), strandPaint());
  part(net(shell), outline);
  const noKnot = [...hands, ...free.map(vec)], count = knots ? Math.floor(length / knots) : 0;
  if (count > 1) {
    const ball = new THREE.SphereGeometry(r * 1.5, 22, 18), around = new THREE.SphereGeometry(r * 1.5 + LINE, 22, 18), at = ball.attributes.position, c: number[] = [];
    const low = new THREE.Color("#c96f08"), high = new THREE.Color("#ffab2e"), mixed = new THREE.Color();
    for (let i = 0; i < at.count; i++) c.push(...mixed.copy(low).lerp(high, THREE.MathUtils.smoothstep(at.getY(i) / (r * 1.5), -0.9, 0.35)).toArray());
    ball.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
    for (let i = 1; i < count; i++) {
      const p = curve.getPointAt(i / count);
      if (noKnot.some((h) => h.distanceTo(p) < 0.32)) continue; // not in a fist, not next to it, not between the hands
      part(ball, knotPaint, p);
      part(around, outline, p);
    }
  }
  return o;
};
