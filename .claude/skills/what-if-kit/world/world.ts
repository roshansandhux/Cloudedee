// The world of a scene: things, far things, sun, sky light, haze, characters.
import * as THREE from "three";
import { figure, type Drawable, type Pose } from "../characters/figure";
import type { Look } from "../characters/look";
import { Actor, type Show } from "./actor";
import type { V3 } from "./film";

export type Sun = { from?: V3; color?: string; strength?: number; skyLight?: string; groundLight?: string; fill?: number };

export type Player<P> = {
  /** Show the character in this moment. Everybody you do not show stays hidden. */
  show: (s: Show<P>) => void;
  /** After show(): the place of a hand in the world, for things it holds. side -1 = left arm of the pose, 1 = right arm. */
  hand: (side: -1 | 1, behind?: number) => V3;
};

export class World {
  readonly scene = new THREE.Scene();
  /** Everything in here is drawn first and then softened: mountains, far trees, sky. */
  readonly far = new THREE.Group();
  readonly light = new THREE.DirectionalLight("#fff0cf", 3.05);
  readonly fill = new THREE.HemisphereLight("#cfe0ff", "#a9b87a", 1);
  /** direction to the sun */
  readonly sunFrom = new THREE.Vector3(-6.5, 11, 7.5).normalize();
  /** color multiplied over the far world, below 1 is darker */
  farTint: V3 = [1, 1, 1];
  /** contact shadows: how far they reach (meters) and how thick things are */
  contact = { radius: 0.34, thickness: 0.6 };
  /** the camera of this moment, set by the stage before play() runs */
  readonly camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 1600);
  readonly actors: Pick<Actor, "mesh" | "marks" | "hide">[] = [];
  private always: ((T: number) => void)[] = [];

  constructor() {
    this.scene.add(this.far, this.light, this.light.target, this.fill);
    this.haze("#a9c9e6", 40, 260);
    this.light.castShadow = true;
    this.light.shadow.mapSize.set(4096, 4096);
    this.light.shadow.radius = 2.6;
    for (const l of [this.light, this.fill]) l.layers.enable(1);
  }
  /** Put things into the world. Returns the first one. */
  add<T extends THREE.Object3D>(o: T): T;
  add(...o: THREE.Object3D[]): THREE.Object3D;
  add(...o: THREE.Object3D[]) {
    this.scene.add(...o);
    return o[0];
  }
  /** Put things into the soft distance. */
  addFar<T extends THREE.Object3D>(o: T): T;
  addFar(...o: THREE.Object3D[]): THREE.Object3D;
  addFar(...o: THREE.Object3D[]) {
    this.far.add(...o);
    return o[0];
  }
  /** Sun and sky light. from = direction, the default is upper left in front, like the light on the characters. */
  sun(s: Sun) {
    if (s.from) this.sunFrom.set(...s.from).normalize();
    if (s.color) this.light.color.set(s.color);
    if (s.strength !== undefined) this.light.intensity = s.strength;
    if (s.skyLight) this.fill.color.set(s.skyLight);
    if (s.groundLight) this.fill.groundColor.set(s.groundLight);
    if (s.fill !== undefined) this.fill.intensity = s.fill;
  }
  /** Things fade into this color between near and far (meters). */
  haze(color: string, near: number, far: number) {
    this.scene.fog = new THREE.Fog(color, near, far);
  }
  /** A character. Give it a Look, or your own drawing made with creature(). */
  actor(who: Look): Player<Pose>;
  actor<P extends object>(who: Drawable<P>): Player<P>;
  actor(who: Look | Drawable<object>): Player<never> {
    const a = new Actor<object>("mesh" in who ? who : (figure(who) as unknown as Drawable<object>));
    this.actors.push(a);
    this.scene.add(a.mesh, a.shadow);
    return { show: (s: Show<object>) => a.place(s, this.camera, this.sunFrom), hand: (side, behind) => a.hand(side, this.camera.position, behind) };
  }
  /** Something that always moves, in every shot: water, clouds, a crowd. T = time of the whole film. */
  each(fn: (T: number) => void) {
    this.always.push(fn);
  }
  /** Called by the stage. Everybody is hidden until the shot shows them. */
  tick(T: number) {
    for (const a of this.actors) a.hide();
    for (const fn of this.always) fn(T);
  }
}
