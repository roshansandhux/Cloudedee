// Puts a drawing into the 3D world: right angle, right size, feet on the ground, real shadow.
import * as THREE from "three";
import { HEAD, isFlat, type Drawable, type Drawn, type Pose } from "../characters/figure";
import { BX, BY, U } from "../characters/pen";
import type { V3 } from "./film";

export type Show<P = Pose> = Omit<Drawn<P>, "angle" | "high" | "flipped"> & {
  /** the point between the shoes, in meters */
  at: V3;
  /** where the character looks or walks, in degrees: 0 = toward +z, 90 = toward +x (right), 180 = away, -90 = left */
  heading?: number;
  /** 1 = normal, 1.7 m tall */
  size?: number;
  /** turn the whole drawing in the picture, in radians, around the hips (somersault, falling over) */
  spin?: number;
  /** stretch (above 1) or squash (below 1), width follows */
  stretch?: number;
  /** fix the side: true = looks left in the picture, false = right. Normally found from the heading. */
  flipped?: boolean;
  /** fix the angle, normally found from heading and camera */
  angle?: number;
  /**
   * Meters the card moves toward the camera so shoes never sink into the ground, default 0.45.
   * Use 0 when the character stands in water or behind something thin.
   */
  ahead?: number;
  shadow?: boolean;
};

const RAD = Math.PI / 180, HIPS = 1.16 * HEAD;
/** Seen from above, the drawing lifts the feet by this much (heads). The card goes down by the same amount. */
const liftOf = (high: number) => (0.2 + 0.25 * high) * high;

export class Actor<P extends object = Pose> {
  readonly mesh: THREE.Mesh;
  readonly shadow: THREE.Mesh;
  private last = "";
  get marks() {
    return this.paper.marks;
  }
  constructor(private paper: Drawable<P>) {
    this.mesh = paper.mesh;
    this.mesh.castShadow = false;
    this.mesh.rotation.order = "YXZ";
    // The shadow comes from an invisible twin that stands upright at the real place.
    // It needs the picture and alphaTest too, otherwise three.js throws the shadow of the whole rectangle.
    const map = (this.mesh.material as THREE.MeshBasicMaterial).map;
    this.shadow = new THREE.Mesh(this.mesh.geometry, new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
    this.shadow.castShadow = true;
    this.shadow.customDepthMaterial = this.mesh.customDepthMaterial;
    this.shadow.userData.noShade = true;
    this.hide();
  }
  hide() {
    this.mesh.visible = this.shadow.visible = false;
  }
  /**
   * Where a hand of the last drawing is in the world: side -1 = left arm of the pose, 1 = right arm.
   * Put a handle, a rope or a cup exactly there. It lies `behind` meters behind the card, so the fingers close around it.
   */
  hand(side: -1 | 1, eye: THREE.Vector3, behind = 0.03): V3 {
    const m = this.paper.marks.find((q) => q.name === "hand" && q.side === side) ?? { x: BX, y: BY - 1.2 * U };
    this.mesh.updateMatrixWorld();
    const p = this.mesh.localToWorld(new THREE.Vector3(((m.x - BX) / U) * HEAD, ((BY - m.y) / U) * HEAD, 0));
    return p.addScaledVector(p.clone().sub(eye).normalize(), behind).toArray() as V3;
  }
  /** Called by the world. */
  place(s: Show<P>, cam: THREE.PerspectiveCamera, sun: THREE.Vector3) {
    const eye = cam.position, at = new THREE.Vector3(...s.at), size = s.size ?? 1, h = (s.heading ?? 0) * RAD;
    const look = cam.getWorldDirection(new THREE.Vector3()), yaw = Math.atan2(-look.x, -look.z), pitch = Math.asin(look.y);
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), up = new THREE.Vector3().crossVectors(right, look).normalize();
    const dx = eye.x - at.x, dz = eye.z - at.z, away = Math.hypot(dx, dz) || 1e-6, dy = eye.y - (at.y + 0.857 * size);
    const flat = isFlat(s.pose), sideways = Math.sin(h) * right.x + Math.cos(h) * right.z;
    const angle = s.angle ?? Math.acos(THREE.MathUtils.clamp((Math.sin(h) * dx + Math.cos(h) * dz) / away, -1, 1)) / RAD;
    const flipped = s.flipped ?? (!flat && sideways < -0.02);
    const high = flat ? 0 : THREE.MathUtils.clamp(dy / Math.hypot(away, dy), 0.03, 0.6);
    const drawn: Drawn<P> = { pose: s.pose, face: s.face, gaze: s.gaze, wind: s.wind, pull: s.pull, angle, high, flipped };
    const key = JSON.stringify(drawn);
    if (key !== this.last) this.paper.show(drawn);
    this.last = key;
    // the card stands parallel to the picture, so the head stays round, and a little closer to the camera
    const down = flat ? 0 : liftOf(high) * HEAD * size, depth = Math.max(0.5, at.clone().sub(eye).dot(look));
    const near = Math.min(0.12, (s.ahead ?? 0.45) / depth), g = size * (1 - near), sy = s.stretch ?? 1, spin = s.spin ?? 0, x = flipped ? -1 : 1, hips = HIPS * size;
    const foot = at.clone().addScaledVector(up, -down);
    if (spin) foot.addScaledVector(up, hips * (1 - Math.cos(spin))).addScaledVector(right, hips * Math.sin(spin));
    this.mesh.position.copy(foot).lerp(eye, near);
    this.mesh.rotation.set(pitch, yaw, spin);
    this.mesh.scale.set(g * x * (2 - sy), g * sy, g);
    this.mesh.visible = true;
    // the twin never stands edge-on to the sun, otherwise the shadow would be a thin line
    const light = Math.atan2(sun.x, sun.z), facing = Math.cos(yaw - light);
    const turn = Math.abs(facing) > 0.5 ? yaw : yaw + (facing >= 0 ? 1 : -1) * Math.sign(Math.sin(light - yaw)) * 0.6;
    this.shadow.position.set(at.x, at.y - down + (spin ? hips * (1 - Math.cos(spin)) : 0), at.z);
    this.shadow.rotation.set(0, turn, spin);
    this.shadow.scale.set(size * x, size * sy, size);
    this.shadow.visible = s.shadow ?? true;
  }
}
