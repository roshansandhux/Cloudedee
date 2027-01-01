// The narrator gives the beat: every cut and every event hangs on a word. The recording is not in the kit, only the times.
const WORDS: Record<string, number[]> = {
  favorite: [0.62],
  already: [1.04],
  jet: [2.46],
  hits: [3.08],
  grabs: [4.36],
  rope: [4.82, 34.12],
  come: [6.46],
  slide: [6.92],
  stop: [7.84],
  first: [8.54, 31.26],
  turns: [8.98],
  shoe: [9.68],
  second: [10.88, 13.12],
  roll: [11.64],
  jump: [12.44, 19.94],
  one: [13.36, 19.66, 30.34],
  left: [14.42],
  right: [15.36, 16.74],
  third: [15.8],
  "you're": [16.6, 20.56, 31.06],
  looks: [17.84],
  look: [18.86, 32.68],
  more: [19.76],
  "there's": [21.6],
  running: [23.74],
  whole: [25.1],
  crowd: [25.28],
  take: [26.6],
  three: [26.74, 29.34],
  steps: [27.02],
  steals: [27.76],
  two: [28.1],
  five: [28.74],
  turn: [32.14],
  still: [33.6],
};
/** When the word is spoken for the n-th time, in seconds. */
export const W = (word: string, n = 1) => WORDS[word][n - 1];
export const FPS = 30, frameOf = (t: number) => Math.round(t * FPS), END = 36;
/** Shots and when they begin. */
const PLAN: [string, number][] = [["favorite", 0], ["hit", W("jet") - 0.2], ["slide", W("come") - 0.19], ["firstLog", W("first") - 0.22], ["secondLog", W("second", 2) - 0.2], ["sideBySide", W("third") - 0.05], ["overtake", W("more") - 0.2], ["ramp", W("there's") - 0.28], ["treadmill", W("running") - 0.6], ["crowd", W("whole") - 0.22], ["threeSteps", W("take") - 0.15], ["fiveMeters", W("five") - 0.14], ["lastMeter", W("three", 2) - 0.06], ["finish", W("you're", 3) - 0.1], ["lookBack", W("turn") - 0.2], ["stillThere", W("still") - 0.25]];
export type Cut = { s: string; from: number; until: number; b0: number; n: number };
export const CUTS: Cut[] = PLAN.map(([s, t], i) => {
  const b0 = frameOf(t), b1 = i + 1 < PLAN.length ? frameOf(PLAN[i + 1][1]) : frameOf(END);
  return { s, from: b0 / FPS, until: b1 / FPS, b0, n: b1 - b0 };
});
/** Length of every shot in seconds, for the cut list of the film. */
export const LENGTHS = Object.fromEntries(CUTS.map((c) => [c.s, c.n / FPS]));
export const cut = (s: string) => CUTS.find((q) => q.s === s)!;
export const smooth = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
