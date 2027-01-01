// The scene from the video: an obstacle course, 16 shots, 36 seconds. Made to learn from and to take apart.
// For your own video use your own characters and your own story. A copy of this scene is not your video.
//
// scene.ts   the camera rides, light and air
// times.ts   when every word of the narrator is spoken, and the cut list
// story.ts   who is where at which moment, water jets, treadmill
// actors.ts  which pose, face and side everybody shows
// front.ts   the three shots straight from the front, they play in their own small world
import { FRIEND, RIVAL, RUNNER } from "what-if-kit/characters";
import { film, ride, sky, type RidePoint, type Shot, type World } from "what-if-kit/world";
import { course, courseSky, land } from "what-if-kit/world/course";
import { company } from "./actors";
import { frontStage } from "./front";
import { FRONT_SHOTS, PLAN, momentOf } from "./story";
import { CUTS, LENGTHS, cut } from "./times";

/**
 * Every camera ride: two to four points, the camera glides softly through them.
 * t = seconds since the cut, from = where the camera stands, to = what it looks at (x right, y up, z the way they run), lens = how wide it sees.
 * Between the start and the last log it flies in the gap between the two lanes. So ropes and cables are behind the runners and never in front of a face.
 */
const RIDES: Record<string, RidePoint[]> = {
  // the rival runs toward us and jumps on the first log
  favorite: [
    { t: 0, from: [0.2, 1.8, -8], to: [1.6, 0.6, -14], lens: 34 },
    { t: 2.2, from: [0, 1.6, -7.6], to: [1.7, 0.7, -12], lens: 34 },
  ],
  // front world: wait for the water, then closer to his hands on the rope
  hit: [
    { t: 0, from: [1.2, 1.4, 4.4], to: [1.4, 1, 0], lens: 40 },
    { t: 1.6, from: [1.5, 1.4, 4], to: [1.7, 1, 0], lens: 40 },
    { t: 4, from: [1.8, 1.4, 3.2], to: [1.9, 1.1, 0], lens: 40 },
  ],
  // up the slide, then down with the runner
  slide: [
    { t: 0, from: [0.3, 1.4, -10], to: [-1.6, 5.4, -21], lens: 40 },
    { t: 1, from: [0.6, 1.4, -9.4], to: [-1.6, 1.4, -16], lens: 42 },
    { t: 2, from: [1.4, 1.6, -7.8], to: [-1.6, 0.8, -13], lens: 40 },
  ],
  // low in front of him, around him while the log turns, then back to make room for the jump
  firstLog: [
    { t: 0, from: [-1, 0.9, -7.6], to: [-1.7, 0.9, -12], lens: 36 },
    { t: 2.2, from: [-0.2, 1.2, -7.8], to: [-1.8, 0.8, -12], lens: 36 },
    { t: 3.6, from: [0.2, 1.4, -7], to: [-1.8, 0.8, -11.6], lens: 38 },
    { t: 4.6, from: [0.4, 1.6, -5], to: [-1.7, 0.8, -10], lens: 38 },
  ],
  // both of them, the water shoots across the picture
  secondLog: [
    { t: 0, from: [0.4, 1.8, -0.6], to: [0, 0.6, -9], lens: 34 },
    { t: 2.8, from: [0.2, 1.8, -1], to: [0, 0.6, -9], lens: 34 },
  ],
  // front world: side by side
  sideBySide: [
    { t: 0, from: [-0.4, 1.7, 5.6], to: [-0.3, 1.2, 0], lens: 40 },
    { t: 2, from: [0, 1.5, 4.7], to: [0, 1.1, 0], lens: 40 },
  ],
  // he runs toward us, the whole course behind him
  overtake: [
    { t: 0, from: [0.6, 2, 8.6], to: [-0.4, 0.2, 1], lens: 38 },
    { t: 1.7, from: [0.8, 1.4, 10.4], to: [-0.6, -0.4, 4], lens: 38 },
  ],
  // from behind, up the treadmill to the finish
  ramp: [
    { t: 0, from: [-1.2, 0.8, 0.6], to: [0, 0.6, 11], lens: 44 },
    { t: 1.8, from: [-1, 1, 5.4], to: [0, 1.6, 15], lens: 44 },
  ],
  // the whole treadmill
  treadmill: [
    { t: 0, from: [-8.5, 3.4, 9], to: [-1, 3.4, 18], lens: 46 },
    { t: 1.7, from: [-8, 3.6, 10], to: [-1, 3.8, 18.5], lens: 46 },
  ],
  // next to him between posts and belt, the crowd behind him
  crowd: [
    { t: 0, from: [-2, 4.6, 24.4], to: [0.6, 3.4, 19.4], lens: 42 },
    { t: 1.6, from: [-2, 5.6, 27.4], to: [0.6, 4.5, 22.4], lens: 42 },
  ],
  // from the side, so we see how the belt pulls him back
  threeSteps: [
    { t: 0, from: [-9.4, 5.4, 23.4], to: [-1, 4, 23], lens: 34 },
    { t: 2.1, from: [-9, 5.8, 25], to: [-1, 4.6, 24.8], lens: 34 },
  ],
  // from above, the way back to the first log
  fiveMeters: [
    { t: 0, from: [-4.5, 10, 35], to: [0.4, 4.6, 26], lens: 42 },
    { t: 0.7, from: [-4.3, 9.8, 34.8], to: [0.4, 4.8, 26.4], lens: 42 },
  ],
  // along the lines: 3 meters, 2 meters, 1 meter
  lastMeter: [
    { t: 0, from: [-4, 8.2, 33], to: [0, 7.2, 32.4], lens: 42 },
    { t: 1.7, from: [-3.8, 8, 34.8], to: [0, 7.3, 35.2], lens: 42 },
  ],
  // in front of him, just high enough to look over the tape into his face
  finish: [
    { t: 0, from: [-0.5, 8.4, 41], to: [0, 7.6, 36], lens: 44 },
    { t: 0.9, from: [-0.4, 8, 42.4], to: [0, 7.6, 37], lens: 44 },
  ],
  // over his shoulder down to the rope
  lookBack: [
    { t: 0, from: [1.4, 9, 42], to: [-0.1, 6, 32], lens: 36 },
    { t: 1.4, from: [1.2, 8.9, 41.4], to: [-0.1, 6, 32], lens: 36 },
  ],
  // front world: still there
  stillThere: [
    { t: 0, from: [1.9, 1.4, 3.4], to: [1.8, 1.1, 0], lens: 40 },
    { t: 2.6, from: [2, 1.4, 3], to: [1.9, 1.1, 0], lens: 40 },
  ],
};

/** Sun behind us on the left, a wide valley, the whole course in one piece. */
const outside = (w: World): Record<string, Shot> => {
  w.sun({ from: [-30, 32, -18], color: "#fff4de", strength: 4.2, skyLight: "#dce8ff", groundLight: "#d3d6ae", fill: 1.12 });
  w.haze("#bcd6f2", 130, 1500);
  w.contact = { radius: 0.42, thickness: 0.65 };
  w.light.shadow.mapSize.set(8192, 8192);
  w.light.shadow.radius = 2.4;
  const place = land(), run = course(w.camera.position, PLAN), everybody = company(w);
  w.add(place.near, run.o);
  w.addFar(place.far, courseSky());
  const shot = (name: string): Shot => {
    const { from, until } = cut(name);
    return {
      camera: (t) => ride(RIDES[name], t),
      play: (t, _, late) => {
        const T = Math.min(until, from + t), sharp = T - late * (7 / 12); // people blur less than the world, so arms stay clean
        const eye = ride(RIDES[name], t);
        run.move(T, name);
        run.clear(RIDES[name].map((p) => p.from)); // no cable right in front of the lens
        run.turnTo(Math.atan2(eye.to[0] - eye.from[0], eye.from[2] - eye.to[2])); // the crowd turns to the camera
        const { log } = momentOf(name, sharp);
        for (const q of run.logs) {
          const own = log?.find((l) => l[0] === q.k && l[1] === q.f);
          run.log(q.k, q.f, (own ? own[2] : 0) + 0.05 * Math.sin(T * 1.7 + q.k * 1.3 + q.f));
        }
        everybody(name, sharp);
      },
    };
  };
  return Object.fromEntries(CUTS.filter((c) => !FRONT_SHOTS.includes(c.s)).map((c) => [c.s, shot(c.s)]));
};

/** The same place built once more for the view straight from the front, with the sun in front. */
const inFront = (w: World): Record<string, Shot> => {
  w.sun({ from: [-7, 11, 11], color: "#fff0cf", strength: 3, skyLight: "#cfe0ff", groundLight: "#a9b87a", fill: 1 });
  w.haze("#a9c9e6", 26, 150);
  w.contact = { radius: 0.32, thickness: 0.65 };
  w.addFar(sky("#cee7fa", "#59a2ef"));
  const stage = frontStage(w);
  const shot = (name: string): Shot => ({
    shadow: { center: [0.5, 0, -3.5], radius: 14 },
    soft: 1.6,
    farTint: [0.8, 0.84, 0.9],
    camera: (t) => {
      const c = ride(RIDES[name], t), up = stage.shake(name, cut(name).from + t);
      return { ...c, from: [c.from[0], c.from[1] + up, c.from[2]], to: [c.to[0], c.to[1] + up, c.to[2]] };
    },
    play: (t) => stage.play(name, cut(name).from + t),
  });
  return Object.fromEntries(FRONT_SHOTS.map((s) => [s, shot(s)]));
};

export default film({ title: "The obstacle course", cast: { RUNNER, RIVAL, FRIEND }, shots: LENGTHS, shutter: 0.12, build: [outside, inFront] });
