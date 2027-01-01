// The character sheet: every character alone and large, before it goes into a scene.
import { draw, isFlat, type Drawable, type Drawn } from "../../characters/figure";
import { FACES, FRIEND, RIVAL, RUNNER, type HairStyle, type Look } from "../../characters/look";
import { cat } from "../../characters/cat";
import { robot } from "../../characters/robot";
import { ANGRY_RUN, CHEER_FRONT, CROUCH, FILMING, FILMING_RUN, HANG_FRONT, HANG_SIDE, JUMP, LEAP_FRONT, LOW_FRONT, RUN, RUN_FRONT, SIT, STAND, STAND_FRONT, TUCK_FRONT } from "../../characters/poses";
import type { Cast } from "../film";

type Cell = { name: string; paint: (g: CanvasRenderingContext2D) => void };
const W = 1500, H = 1640;
/** columns and size of a cell: few drawings are shown larger */
const grid = (n: number) => (n > 16 ? { cols: 8, w: 370, h: 400 } : { cols: 4, w: 740, h: 800 });

const person = (name: string, look: Look, d: Omit<Drawn, "pose"> & { pose: Drawn["pose"] }): Cell => ({ name, paint: (g) => draw(g, look, { wind: 0.3, ...d }) });
const other = (name: string, who: Drawable<never>, d: object): Cell => ({
  name,
  paint: (g) => {
    who.show({ wind: 0.3, ...d } as never);
    g.clearRect(0, 0, W, H);
    g.drawImage((who.mesh.material as unknown as { map: { image: HTMLCanvasElement } }).map.image, 0, 0);
  },
});
const TURN = [0, 30, 55, 90, 120, 150];

/** A person of a scene from all sides. */
const around = (name: string, k: Look): Cell[] => [
  person(`${name}: front`, k, { pose: STAND_FRONT, face: "smirk" }),
  person(`${name}: standing, 45`, k, { pose: STAND(0), angle: 45, face: "smile" }),
  person(`${name}: running, 55`, k, { pose: RUN(0.4), angle: 55 }),
  person(`${name}: running, 90`, k, { pose: RUN(0.2), angle: 90, face: "strained" }),
  person(`${name}: running away, 144`, k, { pose: RUN(2.6), angle: 144 }),
  person(`${name}: running, 30`, k, { pose: RUN(3.4), angle: 30, face: "happy" }),
  person(`${name}: scared`, k, { pose: CROUCH(0), angle: 40, face: "scared" }),
  person(`${name}: cheering`, k, { pose: CHEER_FRONT(1.57), face: "cheer" }),
];
const kit = (): Cell[] => {
  const kid = { jacket: "#f2b81f", trousers: "#3b4468", pattern: "band" as const, stripe: "#ffffff" }, hair = (style: HairStyle, color: string): Look => ({ ...kid, hair: { style, color } });
  const c = cat(), r = robot();
  return [
    ...around("RUNNER", RUNNER),
    person("RIVAL: HANG_FRONT", RIVAL, { pose: HANG_FRONT(1.57, 0), face: "scared" }),
    person("RIVAL: HANG_SIDE", RIVAL, { pose: HANG_SIDE(RIVAL, 0.6), angle: 73, face: "hurt" }),
    person("RIVAL: ANGRY_RUN", RIVAL, { pose: RUN(0, ANGRY_RUN), angle: 28, face: "angry" }),
    person("RIVAL: now cool", RIVAL, { pose: STAND_FRONT, face: "cool" }),
    person("FRIEND: FILMING", FRIEND, { pose: FILMING(FRIEND, 0.1), angle: 55, face: "cheer" }),
    person("FRIEND: FILMING_RUN", FRIEND, { pose: FILMING_RUN(FRIEND, 0.1), angle: 55, face: "happy" }),
    person("FRIEND: from behind", FRIEND, { pose: FILMING(FRIEND, 0, "back"), angle: 150 }),
    person("FRIEND: flat front", FRIEND, { pose: STAND_FRONT, face: "surprised" }),
    ...FACES.map((face, i) => person(`face: ${face}`, i < 4 ? RUNNER : { ...kid, hair: { style: "short", color: "#6b3a1e" } }, { pose: STAND(0), angle: 30, face })),
    person("LOW_FRONT", RUNNER, { pose: LOW_FRONT }),
    person("LEAP_FRONT", RUNNER, { pose: LEAP_FRONT(1), pull: 0.4 }),
    person("RUN_FRONT", RUNNER, { pose: RUN_FRONT(1.2) }),
    person("TUCK_FRONT", RUNNER, { pose: TUCK_FRONT, face: "closed" }),
    ...(["short", "curls", "beanie", "spikes", "bob"] as const).flatMap((h, i) => [0, 55, 90, 150].map((a) => person(`hair: ${h}, ${a}`, hair(h, ["#6b3a1e", "#2b1a24", "#e2453c", "#efb63a", "#33203f"][i]), { pose: STAND(0), angle: a, face: "smile" }))),
    person("JUMP 0.5", RUNNER, { pose: JUMP(0.5), angle: 55, pull: 0.2 }),
    person("SIT", RUNNER, { pose: SIT(RUNNER), angle: 0 }),
    ...TURN.map((a, i) => other(`cat, ${a}`, c as Drawable<never>, { pose: { ph: 0.6 + i, run: i ? 1 : 0 }, angle: a, face: (["cool", "smirk", "strained", "cheer", "cool", "cool"] as const)[i] })),
    ...TURN.map((a, i) => other(`robot, ${a}`, r as Drawable<never>, { pose: { ph: 0.6 + i, run: i ? 1 : 0, arms: i === 1 ? 1 : 0 }, angle: a, face: (["cool", "cheer", "angry", "scared", "cool", "cool"] as const)[i] })),
  ];
};
const cells = (cast?: Cast): Cell[] =>
  cast
    ? Object.entries(cast).flatMap(([name, c]) => {
        if (typeof c !== "function") return around(name, c);
        const { who, poses } = c();
        return poses.flatMap((pose) => (isFlat(pose) ? [0] : TURN).map((angle) => other(`${name}, ${angle}`, who as Drawable<never>, { pose, angle, face: "cool" })));
      })
    : kit();

let list: Cell[] | undefined;
export const castSize = (cast?: Cast): [number, number] => {
  const n = (list ??= cells(cast)).length, { cols, w, h } = grid(n);
  return [cols * w, Math.ceil(n / cols) * h];
};
export const drawCast = (g: CanvasRenderingContext2D, cast?: Cast) => {
  const all = (list ??= cells(cast)), { cols, w, h } = grid(all.length), c = document.createElement("canvas"), s = w / W, ground = 1540 * s - 8;
  c.width = W;
  c.height = H;
  all.forEach((cell, i) => {
    cell.paint(c.getContext("2d")!);
    const x = (i % cols) * w, y = Math.floor(i / cols) * h;
    g.fillStyle = "#8fce6a";
    g.fillRect(x, y, w, h);
    g.fillStyle = "#7dbb5a";
    g.fillRect(x, y + ground, w, h - ground);
    g.drawImage(c, x, y - 8, w, H * s);
    g.fillStyle = "#173016";
    g.font = `600 ${w > 500 ? 26 : 17}px Arial`;
    g.fillText(cell.name, x + 10, y + h - 8);
  });
};
