// What a scene file contains. A film is a cut list plus one function that builds the world and says what happens in each shot.
import type { Drawable } from "../characters/figure";
import type { Look } from "../characters/look";
import type { World } from "./world";

export type V3 = [number, number, number];
export type Camera = {
  /** where the camera stands, in meters */
  from: V3;
  /** the point it looks at */
  to: V3;
  /** vertical opening angle in degrees. 40 is normal, 25 flattens, 60 is wide. */
  lens?: number;
  /** tilt of the horizon in degrees */
  roll?: number;
};
export type Shot = {
  /** t = seconds since the shot began, k = 0 to 1 over the shot */
  camera: (t: number, k: number) => Camera;
  /**
   * Place everybody for the moment t. Called up to 8 times per frame (motion blur) and in any order,
   * so it must only depend on t: no counters, no Math.random.
   * late = seconds between the start of this frame and t. Only needed if something should blur less.
   */
  play?: (t: number, k: number, late: number) => void;
  /** blur of the far world in pixels at 1920 wide, default 1.2 */
  soft?: number;
  /** color multiplied over the far world, below 1 is darker */
  farTint?: V3;
  /** middle and radius of the area with sharp shadows. Usually found automatically. */
  shadow?: { center: V3; radius: number };
};
/** Characters for the command "cast": a Look, or your own creature with a few poses to look at. */
export type Cast = Record<string, Look | (() => { who: Drawable<never>; poses: object[] })>;
export type Film<Name extends string = string> = {
  title: string;
  /** cut list: name and length of every shot in seconds, in the order of the film */
  shots: Record<Name, number>;
  /** Builds the world and returns what happens in every shot. A film with two places can give a list, every function gets a world of its own. */
  build: ((w: World) => Record<Name, Shot>) | ((w: World) => Partial<Record<Name, Shot>>)[];
  /** part of a frame in which the picture moves, default 0.2. Above 0.3 fast arms show double lines. */
  shutter?: number;
  /** frames per second, default 30 */
  fps?: number;
  /** picture size, default [1920, 1080]. For Shorts [1080, 1920]. */
  size?: [number, number];
  /** a sound file next to the scene file, for example "voice.mp3" */
  sound?: string;
  /** who plays in this scene, so you can look at them alone first */
  cast?: Cast;
};
export const film = <Name extends string>(f: Film<Name>): Film<Name> => f;

/** Which shot runs at the time T of the whole film? */
export const shotAt = (f: Film, T: number) => {
  const list = Object.entries(f.shots);
  let from = 0;
  for (const [i, [name, seconds]] of list.entries()) {
    if (T < from + seconds - 1e-6 || i === list.length - 1) return { name, from, seconds, t: Math.min(T - from, seconds) };
    from += seconds;
  }
  throw new Error("This film has no shots.");
};
export const lengthOf = (f: Film) => Object.values(f.shots).reduce((a, b) => a + b, 0);

// ---- small helpers for timing ----
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** 0 before a, 1 after b, a soft curve between them */
export const ease = (a: number, b: number, t: number) => {
  const q = clamp((t - a) / (b - a));
  return q * q * (3 - 2 * q);
};
export const mixNumber = (a: number, b: number, k: number) => a + (b - a) * k;
export const mixPoint = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/** Smooth curve through points [time, value]. It never swings past a point. */
export const curve = (K: [number, number][], t: number) => {
  const n = K.length - 1;
  if (n < 1 || t <= K[0][0]) return K[0][1];
  if (t >= K[n][0]) return K[n][1];
  let i = 0;
  while (t > K[i + 1][0]) i++;
  const rise = (j: number) => (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]);
  const slope = (j: number) => {
    if (j === 0) return rise(0);
    if (j === n) return rise(n - 1);
    const a = rise(j - 1), b = rise(j);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * K[i][1] + (u3 - 2 * u2 + u) * h * slope(i) + (-2 * u3 + 3 * u2) * K[i + 1][1] + (u3 - u2) * h * slope(i + 1);
};
/** One point of a camera ride: t = seconds since the shot began, then where the camera stands and what it looks at. */
export type RidePoint = Camera & { t: number };
/** A soft camera ride through two to four points. */
export const ride = (points: RidePoint[], t: number): Camera => {
  const through = (f: (p: RidePoint) => number) => curve(points.map((p) => [p.t, f(p)]), t);
  return {
    from: [0, 1, 2].map((i) => through((p) => p.from[i])) as V3,
    to: [0, 1, 2].map((i) => through((p) => p.to[i])) as V3,
    lens: through((p) => p.lens ?? 40),
    roll: through((p) => p.roll ?? 0),
  };
};
/** Height of a jump over the time from a to b, 0 at both ends */
export const hop = (a: number, b: number, height: number, t: number) => {
  const q = clamp((t - a) / (b - a));
  return 4 * height * q * (1 - q);
};
/** A hit that shakes and calms down: use it for the camera or for something that lands. */
export const jolt = (at: number, t: number, speed = 60, calm = 13) => (t < at ? 0 : Math.sin((t - at) * speed) * Math.exp(-(t - at) * calm));
