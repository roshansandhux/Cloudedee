// The three shots straight from the front, in their own small world.
import * as THREE from "three";
import { BALANCE, HANG_FRONT, HEAD, LEAP_FRONT, LOW_FRONT, RIVAL, ROPE_HANDS, RUNNER, RUN_FRONT, STAND_FRONT, figure, mix, type Face, type FrontPose } from "what-if-kit/characters";
import { jolt, rod, rope, type V3, type World } from "what-if-kit/world";
import { frontCourse, jet } from "what-if-kit/world/course";
import { W, cut, lerp, smooth } from "./times";
const SP = 1.7, MIDDLE = 0.74;
export const frontStage = (w: World) => {
  const eye = w.camera.position, place = frontCourse(eye);
  w.add(place.near);
  w.addFar(place.far);
  // These three stand upright in the world like cardboard figures, because the camera only looks from the front.
  const hero = figure(RUNNER), rival = figure(RIVAL), before = figure(RIVAL);
  const turn = new THREE.Group();
  turn.add(hero.mesh);
  hero.mesh.position.y = -MIDDLE;
  w.add(turn, rival.mesh, before.mesh); // before the hit: still grim and sure, the fear comes with the water
  // The hit: water from the left. First it misses and lands in the basin, then it swings up to his shoulder and belly. Hands, rope and face stay free.
  const HIT = W("hits");
  let shot = "hit";
  const hitJet = jet([-3.6, 1, 0.5], (t) => {
    const k = shot === "hit" ? smooth((t - HIT + 0.78) / 0.24) : 1; // the water flies for 0.55 seconds
    return { p: [lerp(0.4, 1.6, k) + 0.03 * Math.sin(t * 9), lerp(-0.6, 0.7, k) + 0.05 * Math.sin(t * 6.3) * k, lerp(0.5, 0.2, k)] as V3, high: lerp(0.34, 0.2, k), on: 1.3 };
  }, 0.27, eye, 33, 1.35, 0.35);
  w.add(hitJet);
  // The rope comes from the right, runs exactly through his two hands, behind his head and then back between the logs.
  const hands = ROPE_HANDS.map(([x, y]): V3 => [1.8 + x * HEAD, y * HEAD, -0.06]);
  const way: V3[] = [[4.7, 1.4, 1.8], [3.7, 1.3, 0.8], [3.1, 1.25, 0.2], [2.8, 1.2, 0], hands[1], hands[0], [1.8, 1.13, -0.1], [1.45, 1.18, -0.2], [1.15, 1.26, -0.4], [1.1, 1.3, -0.8], [1.3, 1.2, -3.2], [1.7, 1.2, -6.4], [1.7, 1.4, -8.6]];
  // Three versions: nobody holds it, the right fist is closed, both fists are closed. Only then it bends there.
  const ropes = [[], [hands[1]], hands].map((fists) => rope(way, { knots: 0.5, fists, free: hands }));
  const held = (n: number) => ropes.forEach((r, i) => (r.visible = i === n));
  for (const r of ropes) w.add(r);
  w.add(rod([1.1, 1.3, -0.6], [1.1, 4.4, -0.6], 0.019, "#e0a13c"));
  // Side by side: he lands on "third", one normal leap, he lands next to the rival on "right next to him".
  const SHIFT = cut("sideBySide").from - 1.19;
  const LEAPS = [{ a: 0.86, b: 1.26, from: 2, to: 1, h: 0.6, kind: -1 }, { a: 1.72, b: 2.24, from: 1, to: 0, h: 0.7, kind: 1 }];
  const leapNextTo = (T: number) => {
    const t = T - SHIFT;
    let zz = 0, y = 0, x = -1.8, pose: FrontPose = STAND_FRONT, face: Face = "cool", rz = 0, sy = 1, pull = 0;
    const flight = LEAPS.find((s) => t >= s.a && t < s.b);
    const land = [...LEAPS].reverse().find((s) => t >= s.b);
    const next = LEAPS.find((s) => t < s.a);
    if (flight) {
      const k = (t - flight.a) / (flight.b - flight.a);
      zz = -SP * (flight.from + (flight.to - flight.from) * (k * 0.86 + smooth(k) * 0.14));
      y = 4 * flight.h * k * (1 - k);
      pull = 2 * k - 1;
      sy = 1 + 0.07 * Math.max(0, 1 - k * 4) + 0.04 * Math.max(0, k * 4 - 3);
      const s = flight.kind as 1 | -1;
      pose = k < 0.22 ? mix(LOW_FRONT, LEAP_FRONT(s), smooth(k / 0.22)) : k > 0.7 ? mix(LEAP_FRONT(s), { ...STAND_FRONT, lift: 0.02, legL: { ...STAND_FRONT.legL, ankle: [-0.24, 0.16] }, legR: { ...STAND_FRONT.legR, ankle: [0.24, 0.16] } }, smooth((k - 0.7) / 0.3)) : LEAP_FRONT(s);
      rz = -s * 0.1 * Math.sin(k * Math.PI);
    }
    else if (land) {
      const d = t - land.b, v = next ? smooth((t - next.a + 0.15) / 0.14) : 0;
      zz = -SP * land.to;
      const st = d < 0.085 ? smooth(d / 0.085) : Math.exp(-(d - 0.085) * 7.5) * Math.cos((d - 0.085) * 14);
      sy = 1.04 - 0.04 * smooth(d / 0.05) - 0.07 * Math.max(0, st) * Math.exp(-d * 4);
      const wa = Math.sin(d * 12.5) * Math.exp(-d * 2.6) * (1 - v), at = Math.sin(t * 4.3) * smooth((d - 0.35) / 0.3) * (1 - v);
      pose = mix(STAND_FRONT, LOW_FRONT, Math.max(Math.max(0, st), v));
      pose = { ...pose, lift: pose.lift + at * 0.012, lean: pose.lean + wa * 0.13, head: [pose.head[0] + wa * 0.04, pose.head[1]], tilt: pose.tilt - wa * 0.08, armL: { ...pose.armL, elbow: [pose.armL.elbow[0], pose.armL.elbow[1] + wa * 0.24], hand: [pose.armL.hand[0] + Math.abs(wa) * 0.06, pose.armL.hand[1] + wa * 0.5 + at * 0.045] }, armR: { ...pose.armR, elbow: [pose.armR.elbow[0], pose.armR.elbow[1] - wa * 0.24], hand: [pose.armR.hand[0] - Math.abs(wa) * 0.06, pose.armR.hand[1] - wa * 0.5 - at * 0.045] } };
      pull = Math.max(0, 0.7 * Math.exp(-d * 6));
    }
    turn.position.set(x, y + MIDDLE, zz + 0.02);
    turn.rotation.z = rz;
    hero.mesh.scale.set(2 - sy, sy, 1);
    hero.show({ pose, face, gaze: 0.02, wind: t * 2.7, pull }); // he looks straight ahead
  };
  /** The rival gets hit on "hits", waves his arms, grabs the rope on "grabs": first the right hand, half a second later the left one. */
  const gotHit = (T: number) => {
    const d = T - HIT, g = T - W("grabs"); // seconds since the hit and since the first grip
    const push = d < 0 ? 0 : Math.exp(-d * 1.5) * Math.cos(d * 5.2) * smooth(d / 0.07), flail = d < 0 ? 0 : smooth(d / 0.12);
    const body = smooth((g + 0.12) / 0.34), right = smooth((g + 0.27) / 0.24), left = smooth((g - 0.17) / 0.4);
    const a = Math.sin(d * 15), b = Math.cos(d * 15);
    const l = mix(mix(STAND_FRONT, LOW_FRONT, 0.8), RUN_FRONT(T * 11), smooth(d / 0.25)); // legs and head keep the low pose from before, so nothing jumps
    const free: FrontPose = {
      ...l,
      lean: l.lean + 0.27 * push * (1 - body) + 0.1 * Math.sin(d * 7) * flail,
      head: [l.head[0] + 0.08 * push, l.head[1]],
      tilt: l.tilt - 0.18 * push,
      armL: { ...l.armL, elbow: [lerp(l.armL.elbow[0], -0.8, flail), lerp(l.armL.elbow[1], 1.62 + 0.18 * a, flail)], hand: [lerp(l.armL.hand[0], -1.04 + 0.12 * b, flail), lerp(l.armL.hand[1], 1.95 + 0.42 * a, flail)] },
      armR: { ...l.armR, elbow: [lerp(l.armR.elbow[0], 0.8, flail), lerp(l.armR.elbow[1], 1.6 - 0.18 * a, flail)], hand: [lerp(l.armR.hand[0], 1.04 - 0.12 * b, flail), lerp(l.armR.hand[1], 1.9 - 0.42 * a, flail)] },
    };
    const tug = Math.max(0, Math.sin((g - 0.5) * 3.1)) * 0.8 * smooth((g - 0.5) / 0.3), hang = HANG_FRONT(T * 8.2, tug), closed = g < 0 ? 0 : g < 0.54 ? 1 : 2;
    /** the left hand moves on a bow below, in front of the chest, never behind the head */
    const bow = (p: [number, number], over: [number, number], q: [number, number]) => [0, 1].map((i) => (1 - left) ** 2 * p[i] + 2 * left * (1 - left) * (2 * over[i] - (p[i] + q[i]) / 2) + left ** 2 * q[i]) as [number, number];
    const from = free.armL, to = hang.armL;
    held(closed);
    rival.mesh.position.set(1.8 + 0.1 * push * (1 - body), 0, 0);
    rival.show({
      pose: {
        ...mix(free, hang, body),
        armR: { ...mix(free, hang, right).armR, kind: closed > 0 ? "grip" : "open" },
        armL: { ...to, shoulder: [lerp(from.shoulder[0], to.shoulder[0], left), lerp(from.shoulder[1], to.shoulder[1], left)], elbow: bow(from.elbow, [-0.5, 1.1], to.elbow), hand: bow(from.hand, [-0.16, 1.2], to.hand), turn: lerp(from.turn ?? 0, to.turn ?? 0, left), kind: closed > 1 ? "grip" : "open" },
      },
      face: d < 0.32 || tug > 0.35 || (g > 0 && g < 0.3) ? "hurt" : "scared",
      gaze: 0.03 + 0.1 * smooth((g + 0.4) / 0.15) * (1 - smooth((g - 0.25) / 0.2)), // a short look at the rope
    });
  };
  /** Everything at the moment T of the film. */
  const play = (s: string, T: number) => {
    shot = s;
    const together = s === "sideBySide";
    place.move(together ? T - SHIFT : T + 20);
    place.jets[0].visible = place.jets[1].visible = together;
    held(s === "hit" && T < HIT ? 0 : 2);
    hitJet.visible = !together;
    hitJet.userData.move(T);
    turn.visible = together;
    before.mesh.visible = s === "hit" && T < HIT;
    rival.mesh.visible = !before.mesh.visible;
    if (before.mesh.visible) {
      before.mesh.position.set(1.8, 0, 0);
      before.show({ pose: BALANCE(T, W("already") + 0.42), face: "angry", angle: 14 }); // still grim and sure, the fear comes with the water
    }
    if (together) {
      leapNextTo(T);
      const tug = Math.max(0, Math.sin((T - SHIFT - 0.55) * 3.1)) * 0.8 * (1 - smooth((T - W("looks") + 0.2) / 0.2));
      rival.mesh.position.set(1.8, 0, 0);
      rival.show({ pose: HANG_FRONT((T - SHIFT) * 8.2, tug), face: tug > 0.35 ? "hurt" : "scared", gaze: 0.03 - 0.17 * smooth((T - W("looks")) / 0.16) });
    }
    if (s === "hit") gotHit(T);
    if (s === "stillThere") {
      const tug = Math.max(0, Math.sin((T - 33.2) * 3.4)) * 0.95, d = T - W("rope") - 0.55;
      rival.mesh.position.set(1.8, 0, 0);
      rival.show({ pose: HANG_FRONT(T * 9.5, tug * (1 - 0.6 * smooth(d / 0.3))), face: d <= 0 && tug > 0.3 ? "hurt" : "scared", gaze: d > 0 ? 0 : 0.05 * Math.sin(T * 2) });
    }
  };
  /** The picture shakes a little when somebody gets hit or lands, in meters. */
  const shake = (s: string, T: number) => {
    if (s === "hit") return 0.03 * jolt(HIT, T, 58, 11);
    if (s === "sideBySide") return LEAPS.reduce((sum, p) => sum + 0.025 * (p.to ? 0.6 : 1) * jolt(SHIFT + p.b, T), 0);
    return 0;
  };
  return { play, shake };
};
