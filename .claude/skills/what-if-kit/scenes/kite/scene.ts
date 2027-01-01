// What if your kite was stronger than you?
// Five shots, 8.4 seconds, no words needed: proud, pulled, flying over the house, one still moment, splash.
// This is the example of the kit. Read it to see how a scene is built, then tell your own story.
import * as THREE from "three";
import { FRIEND, FILMING, HEAD, RUN, STAND, STRIDE, armTo, figure, mix3, type Look, type Pose3 } from "what-if-kit/characters";
import { at, ball, box, bush, cloud, color, curve, ease, fence, film, firs, flower, ground, group, house, jolt, mixNumber, mixPoint, moveRod, noise, path, ripples, rod, scatter, sky, solid, splash, tree, water, mountains, type V3 } from "what-if-kit/world";

const KID: Look = { jacket: "#ffb21f", stripe: "#ffffff", pattern: "band", trousers: "#2f5d9b", shoe: "#ff5a4d", hair: { style: "curls", color: "#5a3220" } };

// ---- poses of this scene ----
/** The handle: the same color and thickness in the hands (heads) and in the world (meters). */
const HANDLE = { color: "#c4472f", radius: 0.024 / HEAD };
/** Both hands on a handle. y = height, z = how far in front, wide = how far to the sides (all in heads), up = arms next to the head. */
const holding = (p: Pose3, y: number, z: number, wide: number, up: boolean): Pose3 => ({
  ...p,
  armL: armTo(p, KID, -1, [-wide, y, z - 0.22], up ? [-1, -0.2, 0.2] : [-0.7, -1, 0], "grip", 0, HANDLE),
  armR: armTo(p, KID, 1, [wide, y, z + 0.22], up ? [1, -0.2, 0.3] : [0.4, -1, 0.2], "grip", 0, HANDLE),
});
const running = (ph: number) => holding(RUN(ph), 1.42, 0.98, 0.1, false);
/** Hanging on the handle, body behind it, legs kicking. tuck = knees up to the chest. */
const flying = (t: number, tuck = 0): Pose3 => {
  const leg = (s: -1 | 1) => {
    const k = Math.sin(t * 9 + (s < 0 ? 0 : 2.4));
    const ankle: V3 = [s * 0.11, 0.38 + 0.1 * k + 0.32 * tuck, mixNumber(-0.44 - 0.22 * k, 0.16 + 0.05 * s, tuck)];
    return { ankle, foot: mixNumber(-0.9 - 0.3 * k, -0.2, tuck), toeOut: 0.1 };
  };
  const p = { ...STAND(0), lift: 0.02, lean: 0.24 + 0.05 * Math.sin(t * 5), nod: 0, head: [0, 2.14, 0.06] as V3, legL: leg(-1), legR: leg(1) };
  return holding(p, 2.88, 0.42, 0.24, true);
};
/** Hanging straight down, nothing moves. */
const still = () => holding({ ...STAND(0), lean: 0.05, legL: { ankle: [-0.13, 0.14, -0.05], foot: -0.7 }, legR: { ankle: [0.13, 0.18, -0.12], foot: -0.8 } }, 2.9, 0.16, 0.26, true);
/**
 * The kite pulls him off the ground. A plain blend from running to flying would drag the near arm straight across his face.
 * So this hand slips off, swings down and around behind his back and grabs the handle again from above. The other arm goes up behind the head.
 */
const SLIP = { from: 0.6, until: 1.05 };
const pulledUp = (ph: number, t: number): Pose3 => {
  const k = ease(0.6, 0.88, t), p = holding(mix3(running(ph), flying(t), k), mixNumber(1.42, 2.88, k), mixNumber(0.98, 0.42, k), mixNumber(0.1, 0.24, k), k > 0.5);
  if (t <= SLIP.from || t >= SLIP.until) return p;
  const way = (...points: number[]) => curve(points.map((q, i) => [mixNumber(SLIP.from, SLIP.until, i / (points.length - 1)), q]), t); // evenly through the points
  const hand: V3 = [way(-0.1, -0.35, -0.55, -0.6, -0.45, -0.24), way(1.42, 1.05, 1.3, 2.0, 2.7, 2.88), way(0.76, 0.45, -0.45, -0.85, -0.5, 0.2)];
  const holds = t < SLIP.from + 0.04 || t > SLIP.until - 0.04;
  return { ...p, armL: armTo(p, KID, -1, hand, [-1, -0.4, -0.2], holds ? "grip" : "open", 0, HANDLE), armR: { ...p.armR, turn: 0.22 } }; // turn = tilt of the handle in one hand, with two hands the kit finds it
};

// ---- the kite ----
const makeKite = () => {
  const o = new THREE.Group(), tail: THREE.Object3D[] = [];
  const corner: [number, number][] = [[0, 0.95], [0.72, 0.2], [0, -1.05], [-0.72, 0.2]];
  corner.forEach((a, i) => {
    const b = corner[(i + 1) % 4], s = new THREE.Shape();
    s.moveTo(0, 0.2);
    s.lineTo(...a);
    s.lineTo(...b);
    const cloth = new THREE.MeshStandardMaterial({ color: ["#ff4d3d", "#ffd21e", "#ff4d3d", "#ffd21e"][i], roughness: 0.8, side: THREE.DoubleSide, emissive: ["#ff4d3d", "#ffd21e"][i % 2], emissiveIntensity: 0.18 });
    o.add(solid(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), cloth));
  });
  o.add(rod([0, 0.95, 0.04], [0, -1.05, 0.04], 0.022, "#8a4a22"), rod([-0.72, 0.2, 0.04], [0.72, 0.2, 0.04], 0.022, "#8a4a22"));
  for (let i = 0; i < 6; i++) {
    const c = ["#2f7be0", "#ffffff"][i % 2], bow = group(at(box([0.2, 0.12, 0.03], c), [-0.11, 0, 0]), at(box([0.2, 0.12, 0.03], c), [0.11, 0, 0]), ball(0.045, "#ff4d3d"));
    tail.push(bow);
    o.add(bow);
  }
  const strings = Array.from({ length: 6 }, () => solid(new THREE.CylinderGeometry(1, 1, 1, 6), "#fff6e6"));
  o.add(...strings);
  return {
    o,
    /** p = middle of the kite, roll = turn in the picture, wild = how strongly the tail swings */
    fly(p: V3, roll: number, t: number, wild = 1, back = 0) {
      o.position.set(...p);
      o.rotation.set(back, 0, roll);
      let last: V3 = [0, -1.05, 0.02];
      tail.forEach((b, i) => {
        const next: V3 = [0.13 * (i + 1) * wild * Math.sin(t * 8 - i * 0.9), -1.05 - 0.3 * (i + 1), 0.02];
        b.position.set(...next);
        b.rotation.z = 0.5 * Math.sin(t * 8 - i * 0.9 + 1);
        moveRod(strings[i], last, next, 0.011);
        last = next;
      });
    },
  };
};

export default film({
  title: "What if your kite was stronger than you?",
  cast: { KID, FRIEND, flying: () => ({ who: figure(KID), poses: [flying(0.2), still()] }) },
  shots: { proud: 1.8, pulled: 1.6, over: 1.9, moment: 1.4, splash: 1.7 },
  build: (w) => {
    // ---- the world ----
    const POND: [number, number] = [20.5, -2.6], LEVEL = -0.28, LAND: V3 = [18.4, LEVEL, -0.6], HIT = 0.24; // he lands at LAND, HIT seconds after the last cut
    const shore = (x: number, z: number) => Math.hypot((x - POND[0]) / 7.4, (z - POND[1]) / 6); // 1 = edge of the pond
    const hill = (x: number, z: number) => {
      const waves = 0.5 * noise(x * 0.09, z * 0.09, 4) * ease(3, 9, Math.abs(z)), back = 0.05 * Math.max(0, -z - 12) * (1 + 0.6 * noise(x * 0.05, z * 0.05, 9));
      return Math.max(-0.12, waves + back) - 1.3 * (1 - ease(0.86, 1.14, shore(x, z)));
    };
    const free = (x: number, z: number) => shore(x, z) > 1.35 && !(Math.abs(z) < 2.4 && x < 14) && !(Math.abs(x + 3) < 4.6 && z > -7 && z < 0.5);
    w.haze("#bfe0fa", 45, 330);
    w.addFar(sky("#a8d8ff", "#2a78e8"), at(mountains(200, 46), [0, -6, 0]));
    w.addFar(firs(Array.from({ length: 90 }, (_, i): [number, number, number, number] => { const x = -75 + i * 1.75, z = -34 - 9 * Math.abs(noise(i * 0.7, 3, 5)) - (i % 3) * 3; return [x, hill(x, z) - 0.2, z, 5 + 2.5 * noise(i, 1, 6)]; })));
    w.add(ground(110, "#7cc23a", hill, [5, 0], 0.4), path([[-28, 0.2], [-18, -0.15], [-9, 0], [-2, 0.4], [6, 0.2], [13, 1.2]], 1.9, "#e9cf9d", hill));
    const home = at(house(), [-3, 0, -3.4]);
    w.add(home, fence([-16, -2.4], [-6.6, -2.4]), fence([0.6, -2.4], [9.5, -2.4]));
    water(w, [17, 14], [POND[0], LEVEL, POND[1]]);
    for (const [x, z, h, s] of [[-11, -7, 4.6, 1], [5, -7.5, 5.2, 2], [10.5, -5, 3.8, 3], [13, -12, 5.6, 4], [28.5, -11.5, 5, 5], [-18, -9, 5.4, 6], [31, -5, 4.2, 7]]) w.add(at(tree(h, s), [x, hill(x, z), z]));
    w.add(scatter(26, [-24, -14, 34, 6], 5, (x, z, i) => at(bush(0.45 + 0.2 * noise(i, 2), i), [x, hill(x, z), z]), 3, free));
    w.add(scatter(110, [-20, -2.1, 32, 4.5], 8, (x, z, i) => at(flower(["#ffd84a", "#ffffff", "#ff7fa6"][i % 3], 0.2), [x, hill(x, z), z]), 0.5, (x, z) => shore(x, z) > 1.25 && Math.abs(z - 0.8) > 1.1));
    const clouds = [[-14, 15, -30, 7, 1], [8, 19, -34, 9, 2], [26, 14, -30, 6, 3], [2, 8.5, -13, 3.2, 4], [-9, 7.6, -11, 2.6, 5]].map(([x, y, z, s, i]) => at(cloud(s, i), [x, y, z]));
    w.add(...clouds);

    // ---- who plays ----
    const kid = w.actor(KID), friend = w.actor(FRIEND), kite = makeKite(), spray = splash(w, LAND, 1.05), rings = ripples(w);
    const bar = solid(new THREE.CylinderGeometry(1, 1, 1, 12), color(HANDLE.color, 0.6)), lines = [0, 1].map(() => solid(new THREE.CylinderGeometry(1, 1, 1, 5), "#ffffff", [0, 0, 0], false));
    w.add(kite.o, bar, ...lines);
    /** Call after kid.show(): the handle lies in both fists, two lines go up to the kite. alone = 1: only the far hand holds it. */
    const tie = (top: V3, alone = 0) => {
      const b = kid.hand(1), a = mixPoint(kid.hand(-1), [b[0] - 0.27, b[1] - 0.06, b[2] + 0.1], alone), d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize().multiplyScalar(0.13);
      const ends: V3[] = [[a[0] - d.x, a[1] - d.y, a[2] - d.z], [b[0] + d.x, b[1] + d.y, b[2] + d.z]];
      moveRod(bar, ends[0], ends[1], HANDLE.radius * HEAD);
      lines.forEach((l, i) => moveRod(l, ends[i], [top[0], top[1] + 0.2, top[2]], 0.007));
    };
    const step = (way: number) => (way / (STRIDE * HEAD)) * 2 * Math.PI; // step counter from the way, so no foot slides

    return {
      // 1. He runs, proud of his kite.
      proud: {
        camera: (t) => ({ from: [-15.2 + 4.1 * t, 1.05, 6.6], to: [-15.6 + 4.4 * t, 2.25, 0], lens: 46 }),
        play: (t) => {
          const x = -16.5 + 4.6 * t, k: V3 = [x - 1.7 + 0.15 * Math.sin(t * 3), 4.3 + 0.12 * Math.sin(t * 5), -0.6];
          kid.show({ at: [x, 0, 0], heading: 90, pose: running(step(4.6 * t)), face: "happy" });
          kite.fly(k, 0.35 + 0.08 * Math.sin(t * 4), t, 0.7);
          tie(k);
        },
      },
      // 2. The kite has its own plan. The line gets tight, his feet leave the ground.
      pulled: {
        camera: (t) => ({ from: [-3.4 + 0.5 * t, 1.25 + 0.5 * ease(0.5, 1.5, t), 4.3], to: [-6 + 0.8 * t, 1.5 + 1.3 * ease(0.6, 1.6, t), 0], lens: 45 }),
        play: (t) => {
          const run = 4.2 * t - 1.6 * ease(0, 0.7, t) * t, up = ease(0.72, 1.5, t), y = 2.0 * up * up, x = -9 + run + 1.2 * up;
          const k: V3 = [x + mixNumber(-1.5, 2.0, ease(0.15, 0.75, t)), 4.2 + 0.7 * ease(0.2, 0.8, t) + y, -0.4];
          kid.show({ at: [x, y, 0], heading: 90, pose: pulledUp(step(run), t), face: t < 0.55 ? "happy" : "surprised" });
          kite.fly(k, mixNumber(0.35, -0.75, ease(0.15, 0.75, t)), t, 1.2);
          tie(k, ease(SLIP.from, SLIP.from + 0.04, t) * (1 - ease(SLIP.until - 0.04, SLIP.until, t)));
        },
      },
      // 3. Over the roof. At the chimney he pulls his legs in.
      over: {
        camera: (t) => ({ from: [-5.9 + 3.6 * t, 6.5, 3.6], to: [-6.1 + 3.7 * t, 6.65, -4], lens: 44 }),
        play: (t) => {
          const x = -6.9 + 4.3 * t, y = 4.72 + 0.14 * Math.sin(t * 3.4), k: V3 = [x + 1.9, y + 3.2 + 0.12 * Math.sin(t * 5), -4.1];
          const tuck = ease(0.7, 0.95, t) * (1 - ease(1.5, 1.8, t));
          kid.show({ at: [x, y, -4.1], heading: 90, pose: flying(t, tuck), face: tuck > 0.5 ? "hurt" : "scared" });
          kite.fly(k, -0.65 + 0.1 * Math.sin(t * 6), t, 1.3);
          tie(k);
        },
      },
      // 4. The wind stops. One still moment, then he is gone. The water below says where.
      moment: {
        camera: (t) => ({ from: [LAND[0] + 1.7, 9.5, 4.3], to: [LAND[0] + 0.35, 6.5 + 0.02 * jolt(0.35, t), -0.6], lens: 39 }),
        play: (t) => {
          const fall = Math.max(0, t - 0.98), y = 5.6 - 8 * fall * fall, drop = Math.max(0, t - 0.3);
          const k: V3 = [LAND[0] + 1.2 + 0.7 * drop, 8.5 - 5.4 * drop * drop - 0.4 * drop, -3.2]; // far enough back, so the lines run behind his hands
          const face = t < 0.42 ? "scared" : t < 0.98 ? "cool" : "surprised";
          kid.show({ at: [LAND[0], y, LAND[2]], heading: 60, pose: still(), face, gaze: t > 0.3 && t < 0.72 ? 0.12 : 0, stretch: 1 + 0.1 * ease(0, 0.25, fall) });
          kite.fly(k, -0.5 - 2.6 * drop, t, 0.4);
          tie(k);
        },
      },
      // 5. Splash. His friend has everything on video.
      splash: {
        camera: (t) => ({ from: [16.9, 1.75 + 0.03 * jolt(HIT, t), 6.4 - 0.5 * ease(0.4, 1.7, t)], to: [17.0, 0.72 + 0.04 * jolt(HIT, t), 0], lens: 39 }),
        play: (t) => {
          const d = t - HIT, wet = LEVEL - 0.93; // d = seconds since he hit the water, wet = he stands on the bottom of the pond
          const y = d < 0 ? LEVEL - 9.4 * d : wet - 1.2 * (1 - ease(0.45, 0.85, d)) + 0.03 * Math.sin(d * 4);
          kid.show({ at: [LAND[0], y, LAND[2]], heading: d < 0 ? 60 : 12, pose: d < 0 ? still() : STAND(t), face: d < 0 ? "surprised" : d < 1.0 ? "closed" : "cool", ahead: 0, shadow: d < 0 });
          friend.show({ at: [14.1, hill(14.1, 1.3), 1.3], heading: 78, pose: FILMING(FRIEND, t), face: "cheer" });
          kite.fly([LAND[0] + 1.8 - 0.4 * Math.sin(t * 2.6), Math.max(LEVEL + 0.06, 3.4 - 2.3 * t), -1.9], 0.5 * Math.sin(t * 3.2) - 0.3, t, 0.5, -1.25 * ease(0.9, 1.5, t));
          bar.position.y = lines[0].position.y = lines[1].position.y = -50; // he let go
          spray.show(d);
          if (d > 0.6) rings.show(LAND, 0.36, d);
        },
      },
    };
  },
});
