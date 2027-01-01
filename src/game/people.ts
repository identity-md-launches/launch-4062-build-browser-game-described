// The people in the joke. The rider, seen from behind in moon pyjamas with the
// back flap half undone, and whoever wants the rug back: the butler, and later
// the chef and grandma, who are the same body in other clothes. All are balls and capsules; their arms and legs are stretched between a joint and a
// hand or foot every frame, so feet stay where the rug is and hands hold on.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, ease, Fused, googly, solid, stretch, type Eyes } from './parts';
import { RUG_LONG, type Rug } from './rug';
import { paperTexture, pyjamaTexture, weaveTexture } from './textures';

interface Limbs { arms: THREE.Mesh[]; legs: THREE.Mesh[]; hands: THREE.Mesh[]; feet: THREE.Mesh[] }

function limbs(group: THREE.Group, sleeve: THREE.Material, trouser: THREE.Material, hand: THREE.Material, shoe: THREE.Material, thick: number, handSize: number): Limbs {
  const made: Limbs = { arms: [], legs: [], hands: [], feet: [] };
  for (let i = 0; i < 2; i += 1) {
    made.arms.push(solid(new THREE.CylinderGeometry(thick * 0.85, thick, 1, 10), sleeve));
    made.legs.push(solid(new THREE.CylinderGeometry(thick * 1.25, thick * 1.05, 1, 10), trouser));
    made.hands.push(solid(new THREE.SphereGeometry(handSize, 12, 10), hand));
    made.feet.push(solid(new THREE.CapsuleGeometry(0.13, 0.24, 4, 10).rotateX(Math.PI / 2), shoe));
  }
  group.add(...made.arms, ...made.legs, ...made.hands, ...made.feet);
  return made;
}

export interface RiderPose {
  how: 'ride' | 'fall' | 'win';
  /** Seconds since the ride ended, for falling and winning. */
  since: number;
  /** Where the feet are across the rug, in metres. */
  across: number;
  lean: number;
  slipSpeed: number;
  /** 0 calm, 1 about to go. */
  panic: number;
  /** The moon the rider is reaching for, if there is one, and the arm that goes out to it. */
  reachFor: THREE.Vector3 | null;
  reachSide: number;
  side: number;
  kick: number;
  time: number;
}

/** Seconds from leaving the rug to meeting the floor. */
export const AIR = 0.86;

export class Rider {
  readonly group = new THREE.Group();
  /** The middle of the rider, for the camera and for anything thrown off them. */
  readonly at = new THREE.Vector3();
  /** The top of the hat, where the moons pile up. */
  readonly crown = new THREE.Vector3();
  private body = new THREE.Group();
  private head = new THREE.Group();
  private hat = new THREE.Group();
  private flap: THREE.Group;
  private mouth: THREE.Mesh;
  private eyes: Eyes;
  private limbs: Limbs;
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();
  private reach = [new THREE.Vector3(-1, 1.2, 0), new THREE.Vector3(1, 0.7, 0.3)];
  private feet = [new THREE.Vector3(), new THREE.Vector3()];
  private launch = new THREE.Vector3();
  private headTurn = 0;

  constructor(kit: Kit) {
    const weave = weaveTexture(kit);
    weave.repeat.set(4, 4);
    const pyjamas = pyjamaTexture(kit);
    pyjamas.repeat.set(1.6, 1.2);
    const cloth = new THREE.MeshStandardMaterial({ map: pyjamas, bumpMap: weave, roughness: 0.85 });
    const plain = new THREE.MeshStandardMaterial({ color: 0x8fd3f0, bumpMap: weave, roughness: 0.85 });
    const skin = new THREE.MeshStandardMaterial({ color: 0xf2b48a, roughness: 0.6 });
    const leather = new THREE.MeshStandardMaterial({ color: 0x8a4f22, bumpMap: weave, bumpScale: 0.4, roughness: 0.65 });
    const band = new THREE.MeshStandardMaterial({ color: 0xffd34d, roughness: 0.4, metalness: 0.4 });

    this.body.add(solid(new THREE.CapsuleGeometry(0.36, 0.5, 6, 18), cloth, 0, 0.45, 0));
    this.body.add(solid(new THREE.SphereGeometry(0.42, 20, 16), cloth, 0, 0.08, 0.1));
    // The back flap, hanging by one button.
    this.flap = new THREE.Group();
    this.flap.position.set(0, 0.2, 0.5);
    this.flap.add(solid(new THREE.BoxGeometry(0.56, 0.42, 0.04), plain, 0, -0.2, 0));
    for (const x of [-0.21, 0.21]) this.flap.add(solid(new THREE.SphereGeometry(0.05, 10, 8), band, x, -0.05, 0.03));
    this.body.add(this.flap);

    this.head.position.set(0, 1.18, 0);
    this.head.add(solid(new THREE.SphereGeometry(0.34, 22, 18), skin));
    this.eyes = googly(0.13, 0.14);
    this.eyes.group.position.set(0, 0.06, -0.27);
    this.eyes.group.rotation.y = Math.PI;
    this.mouth = solid(new THREE.SphereGeometry(0.1, 12, 10), new THREE.MeshStandardMaterial({ color: 0x5a0f18, roughness: 0.5 }), 0, -0.15, -0.28);
    for (const side of [-1, 1]) this.head.add(solid(new THREE.SphereGeometry(0.09, 10, 8), skin, side * 0.34, 0, 0));
    this.head.add(this.eyes.group, this.mouth);

    const brim = solid(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 28), leather);
    const curl = brim.geometry.getAttribute('position');
    for (let i = 0; i < curl.count; i += 1) curl.setY(i, curl.getY(i) + Math.pow(Math.abs(curl.getX(i)) / 0.62, 2.4) * 0.26);
    brim.geometry.computeVertexNormals();
    this.hat.add(brim, solid(new THREE.CylinderGeometry(0.24, 0.32, 0.38, 18), leather, 0, 0.2, 0), solid(new THREE.CylinderGeometry(0.325, 0.335, 0.08, 18), band, 0, 0.07, 0));
    this.head.add(this.hat);
    this.body.add(this.head);
    this.group.add(this.body);
    this.limbs = limbs(this.group, cloth, cloth, skin, leather, 0.13, 0.13);
  }

  /** A point of the body, in the scene. */
  private spot(x: number, y: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    return out.set(x, y, z).multiply(this.body.scale).applyQuaternion(this.body.quaternion).add(this.body.position);
  }

  update(dt: number, rug: Rug, pose: RiderPose): void {
    const { time, since } = pose;
    const { body, feet, reach } = this;
    const falling = pose.how === 'fall';
    let headGoal = pose.panic > 0.55 ? Math.PI * (pose.side < 0 ? -0.82 : 0.82) : pose.lean * -0.4;
    let hatLift = 0.2 + pose.kick * 0.18;

    if (falling) {
      // Off they go: up, round, and face down on the parquet.
      const t = Math.min(since, AIR) / AIR;
      const landed = Math.max(0, since - AIR);
      // Long in the air, and a pancake on the parquet.
      const splat = landed > 0 ? Math.exp(-landed * 5.5) * Math.cos(landed * 15) : 0;
      const long = Math.sin(t * Math.PI) * 0.3;
      body.scale.set(1 - long * 0.4 + splat * 0.45, 1 + long + splat * 0.25, 1 - long * 0.4 - splat * 0.6);
      body.position.set(
        this.launch.x + pose.side * (1.5 * t + 0.35 * (1 - Math.exp(-landed * 4))),
        THREE.MathUtils.lerp(this.launch.y, 0.42, t * t) + Math.sin(t * Math.PI) * 1.5 + Math.abs(Math.sin(landed * 9)) * 0.22 * Math.exp(-landed * 5),
        this.launch.z + 0.9 * t,
      );
      body.rotation.set((-Math.PI / 2 - Math.PI * 2) * t, 0, pose.side * -0.35 * t);
      headGoal = 0;
      hatLift = 0.2 + Math.sin(t * Math.PI) * 1.4;
      for (let i = 0; i < 2; i += 1) {
        const s = i === 0 ? -1 : 1;
        const twitch = landed > 0 ? Math.sin(time * 5 + i * 2.4) * 0.12 : Math.sin(time * 26 + i * 3) * 0.3;
        this.spot(s * 0.32, -0.62 + Math.abs(twitch) * 0.3, landed > 0 ? 0.5 + twitch : twitch, feet[i]);
        this.spot(s * 0.95, 0.95 + twitch, twitch * 0.4, reach[i]);
      }
    } else {
      const won = pose.how === 'win';
      const hop = won && since < 6 ? Math.abs(Math.sin(since * 7)) * 0.4 : 0;
      rug.point(pose.across - 0.4, 0.55, feet[0]);
      rug.point(pose.across + 0.4, 0.25, feet[1]);
      feet[0].y += 0.12 + hop * 0.6;
      feet[1].y += 0.12 + hop * 0.6;
      // He goes down like a concertina as a buck lands, and springs out of it again.
      const squash = won ? (0.5 - hop / 0.4) * 0.3 * Math.max(0, Math.min(1, 6 - since)) : pose.kick * Math.cos((1 - pose.kick) * 6.5) * 0.3 - (pose.reachFor ? 0.16 : 0);
      body.scale.set(1 + squash * 0.75, 1 - squash, 1 + squash * 0.75);
      body.position.addVectors(feet[0], feet[1]).multiplyScalar(0.5);
      body.position.y += 0.7 - pose.kick * 0.2 + hop * 0.4;
      body.position.x += pose.lean * 0.3;
      body.rotation.set(-0.16 + pose.kick * 0.22, 0, -pose.lean * 0.5 + pose.slipSpeed * 0.16 + Math.sin(time * 8) * 0.03);
      this.launch.copy(body.position);
      const flail = 0.1 + pose.panic * 0.42;
      for (let i = 0; i < 2; i += 1) {
        const s = i === 0 ? -1 : 1;
        const reaching = pose.reachFor !== null && s === pose.reachSide;
        if (won) this.to.set(s * 0.6, 1.75, 0);
        else if (reaching) this.to.set(s * 1.35, 2.05, -0.5);
        else this.to.set(s * (0.95 + pose.panic * 0.2), (i === 0 ? 1.35 : 0.8) + Math.sin(time * (10 + pose.panic * 12) + i * 2.4) * flail, Math.cos(time * 9 + i) * flail * 0.7);
        this.spot(this.to.x, this.to.y, this.to.z, this.to);
        // The arm is as long as it needs to be.
        if (reaching && pose.reachFor) this.to.lerp(pose.reachFor, 0.92);
        reach[i].lerp(this.to, dt === 0 ? 1 : Math.min(1, dt * (reaching ? 40 : 22)));
      }
    }

    for (let i = 0; i < 2; i += 1) {
      const s = i === 0 ? -1 : 1;
      this.spot(s * 0.34, 0.78, 0, this.from);
      stretch(this.limbs.arms[i], this.from, reach[i]);
      this.limbs.hands[i].position.copy(reach[i]);
      this.spot(s * 0.2, 0, 0.05, this.from);
      stretch(this.limbs.legs[i], this.from, feet[i]);
      this.limbs.feet[i].position.copy(feet[i]);
      this.limbs.feet[i].quaternion.copy(falling ? body.quaternion : rug.group.quaternion);
    }

    this.headTurn = ease(this.headTurn, headGoal, 13, dt);
    this.head.rotation.set(falling && since > AIR ? 0.35 : 0.1, this.headTurn, 0);
    this.hat.position.y = ease(this.hat.position.y, hatLift, 18, dt);
    this.hat.rotation.y = falling ? since * 9 * Math.max(0, 1 - since) : 0;
    const open = 0.05 + pose.panic * 0.07 + (pose.reachFor ? 0.04 : 0);
    this.mouth.scale.set(0.7 + pose.panic * 0.4, open * 14, 0.6);
    this.eyes.group.scale.setScalar(1 + pose.panic * 0.5 + (pose.reachFor ? 0.2 : 0));
    this.eyes.pupils.forEach((pupil, i) => pupil.position.setY(Math.sin(time * 17 + i * 2) * 0.05 * (0.3 + pose.panic)));
    this.flap.rotation.x = -0.12 - pose.kick * 0.9 - Math.abs(Math.sin(time * 6)) * 0.25;
    this.at.copy(body.position);
    this.crown.set(0, 0.4, 0);
    this.hat.updateWorldMatrix(true, false);
    this.hat.localToWorld(this.crown);
  }
}

export interface PullerPose {
  how: 'pull' | 'gloat' | 'flop';
  since: number;
  x: number;
  z: number;
  /** 1 is life size. */
  size: number;
  /** How far off the floor, jumping something. */
  hop: number;
  /** 0 to 1: winding up for a pull, and the pull itself. */
  windup: number;
  heave: number;
  side: number;
  /** How fast the feet go. */
  hurry: number;
  time: number;
}

export type Role = 'butler' | 'chef' | 'grandma';
interface Clothes { coat: number; front: number; trim: number; hair: number; legs: number; feet: number; skin: number }

const CLOTHES: Record<Role, Clothes> = {
  butler: { coat: 0x2d2a3a, front: 0xf6f2ea, trim: 0xe0245e, hair: 0x2a1a12, legs: 0x2d2a3a, feet: 0x2a1a12, skin: 0xf0c0a0 },
  chef: { coat: 0xf4f1ea, front: 0xfffdf6, trim: 0xff7a1f, hair: 0x7a3512, legs: 0x4a6a8c, feet: 0x33231c, skin: 0xd99a72 },
  grandma: { coat: 0xe86aa6, front: 0xffc4dc, trim: 0x49d3c2, hair: 0xd9d6e6, legs: 0xf2d9c4, feet: 0x49d3c2, skin: 0xf4cdb4 },
};

/** Someone facing the rider, running backwards with two fistfuls of rug, or of rope. */
export class Puller {
  readonly group = new THREE.Group();
  /** Just over the hat, for what is shouted there. */
  readonly over = new THREE.Vector3();
  /** Between the hands, where a rope is held. */
  readonly grip = new THREE.Vector3();
  private body = new THREE.Group();
  private head = new THREE.Group();
  private brows: THREE.Mesh[] = [];
  private eyes: Eyes;
  private limbs: Limbs;
  private rope: THREE.Mesh | null = null;
  private face: THREE.MeshStandardMaterial;
  private calm = new THREE.Color(0xf0c0a0);
  private cross = new THREE.Color(0xff3a22);
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();
  private stride = Math.random() * 6;

  constructor(kit: Kit, readonly role: Role = 'butler') {
    const wears = CLOTHES[role];
    const weave = weaveTexture(kit);
    weave.repeat.set(4, 4);
    const coat = new THREE.MeshStandardMaterial({ color: wears.coat, bumpMap: weave, roughness: 0.7 });
    const front = new THREE.MeshStandardMaterial({ color: wears.front, bumpMap: paperTexture(kit), roughness: 0.6 });
    const trim = new THREE.MeshStandardMaterial({ color: wears.trim, bumpMap: weave, roughness: 0.4 });
    const hair = new THREE.MeshStandardMaterial({ color: wears.hair, bumpMap: weave, roughness: 0.6 });
    const legs = role === 'butler' ? coat : new THREE.MeshStandardMaterial({ color: wears.legs, bumpMap: weave, roughness: 0.7 });
    const feet = role === 'butler' ? hair : new THREE.MeshStandardMaterial({ color: wears.feet, bumpMap: weave, roughness: 0.6 });
    this.calm.set(wears.skin);
    this.face = new THREE.MeshStandardMaterial({ color: this.calm, roughness: 0.55 });

    const trunk = new Fused();
    trunk.add(coat, new THREE.SphereGeometry(0.66, 22, 18).scale(1, 1.12, 0.92), 0, 0.5, 0);
    trunk.add(front, new THREE.SphereGeometry(0.5, 20, 16).scale(0.8, 1.25, 0.6), 0, 0.62, 0.36);
    trunk.add(coat, new THREE.SphereGeometry(0.44, 20, 16), 0, 1.02, -0.04);
    for (const y of [0.4, 0.62, 0.84]) trunk.add(role === 'butler' ? hair : trim, new THREE.SphereGeometry(role === 'butler' ? 0.045 : 0.065, 8, 8), 0, y, 0.68 - Math.abs(y - 0.6) * 0.15);
    for (const side of [-1, 1]) {
      if (role !== 'grandma') trunk.add(trim, new THREE.ConeGeometry(0.14, 0.3, 12).rotateZ(side * Math.PI / 2), side * 0.13, 1.2, 0.46);
      if (role === 'butler') trunk.add(coat, new THREE.BoxGeometry(0.34, 0.8, 0.06), side * 0.2, -0.15, -0.5);
    }
    // The skirt of a dressing gown.
    if (role === 'grandma') trunk.add(coat, new THREE.CylinderGeometry(0.6, 0.82, 0.62, 22), 0, 0.02, 0);
    trunk.into(this.body);

    this.head.position.set(0, 1.62, 0.06);
    const skull = new Fused();
    skull.add(this.face, new THREE.SphereGeometry(0.42, 24, 20));
    skull.add(this.face, new THREE.SphereGeometry(role === 'chef' ? 0.17 : 0.13, 12, 10), 0, -0.02, 0.44);
    this.eyes = googly(0.15, 0.16);
    this.eyes.group.position.set(0, 0.14, 0.33);
    this.head.add(this.eyes.group);
    for (const side of [-1, 1]) {
      if (role !== 'grandma') skull.add(hair, new THREE.CapsuleGeometry(0.075, role === 'chef' ? 0.16 : 0.3, 4, 10).rotateZ(side * (Math.PI / 2 - (role === 'chef' ? -0.3 : 0.35))), side * (role === 'chef' ? 0.14 : 0.2), -0.17, 0.4);
      const brow = solid(new THREE.CapsuleGeometry(0.045, 0.22, 4, 8).rotateZ(Math.PI / 2), hair, side * 0.17, 0.34, 0.4);
      this.brows.push(brow);
      this.head.add(brow);
    }
    if (role === 'butler') {
      skull.add(coat, new THREE.CylinderGeometry(0.56, 0.56, 0.06, 26), 0, 0.35, 0);
      skull.add(coat, new THREE.CylinderGeometry(0.4, 0.36, 0.66, 24), 0, 0.7, 0);
      skull.add(trim, new THREE.CylinderGeometry(0.385, 0.375, 0.13, 24), 0, 0.45, 0);
    } else if (role === 'chef') {
      skull.add(front, new THREE.CylinderGeometry(0.38, 0.36, 0.42, 22), 0, 0.5, 0);
      for (let i = 0; i < 6; i += 1) skull.add(front, new THREE.SphereGeometry(0.27, 12, 10), Math.cos(i * 1.047) * 0.27, 0.84, Math.sin(i * 1.047) * 0.27);
      skull.add(front, new THREE.SphereGeometry(0.34, 14, 12), 0, 1, 0);
    } else {
      // A cloud of grey hair full of curlers, and a mouth like a letterbox.
      skull.add(hair, new THREE.SphereGeometry(0.47, 20, 16), 0, 0.12, -0.12);
      for (let i = 0; i < 7; i += 1) {
        const turn = (i / 6 - 0.5) * 2.7;
        skull.add(trim, new THREE.CapsuleGeometry(0.1, 0.2, 4, 10).rotateX(Math.PI / 2), Math.sin(turn) * 0.42, 0.22 + Math.cos(turn) * 0.36, 0);
      }
      skull.add(trim, new THREE.CapsuleGeometry(0.05, 0.16, 4, 8).rotateZ(Math.PI / 2), 0, -0.2, 0.38);
    }
    skull.into(this.head);
    this.body.add(this.head);
    this.group.add(this.body);
    this.limbs = limbs(this.group, coat, legs, role === 'butler' ? front : this.face, feet, 0.15, 0.2);
    if (role !== 'butler') {
      this.rope = solid(new THREE.CylinderGeometry(0.06, 0.06, 1, 8), new THREE.MeshStandardMaterial({ color: 0xd9b36a, bumpMap: weave, roughness: 0.9 }));
      this.group.add(this.rope);
    }
  }

  private spot(x: number, y: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    return out.set(x, y, z).multiply(this.body.scale).applyQuaternion(this.body.quaternion).add(this.body.position);
  }

  update(dt: number, rug: Rug, pose: PullerPose): void {
    const { body, limbs: made } = this;
    const { time, since, size } = pose;
    const flopped = pose.how === 'flop' ? Math.min(1, since * 2.6) : 0;
    this.stride += dt * pose.hurry / Math.sqrt(size);
    const gloat = pose.how === 'gloat' ? Math.abs(Math.sin(since * 9 + this.group.id)) * 0.35 : 0;
    // A wound up spring: squat, then long and thin as he heaves.
    const squash = pose.how === 'flop' ? 0.22 * Math.exp(-since * 3) : pose.how === 'gloat' ? 0.16 - gloat * 0.9 : pose.windup * 0.26 - pose.heave * 0.26;
    body.scale.set(size * (1 + squash * 0.7), size * (1 - squash), size * (1 + squash * 0.7));
    body.position.set(pose.x, (0.82 + Math.abs(Math.sin(this.stride)) * 0.08 - pose.windup * 0.2 + gloat - flopped * 0.25) * size + pose.hop, pose.z);
    body.rotation.set(-0.12 + pose.windup * 0.35 - pose.heave * 0.6 - flopped * 1.35, 0, -pose.side * (pose.windup * 0.12 + pose.heave * 0.34));
    for (let i = 0; i < 2; i += 1) {
      const s = i === 0 ? -1 : 1;
      if (flopped > 0) {
        this.spot(s * 0.34, -0.5, 0.35 + Math.sin(time * 14 + i * 3) * 0.2 * Math.max(0, 1.6 - since), this.to);
      } else {
        const swing = this.stride + i * Math.PI;
        this.to.set(pose.x + s * 0.27 * size, (0.13 + gloat * 0.7 + Math.max(0, Math.sin(swing)) * 0.36) * size + pose.hop * 1.12, pose.z + (-0.1 + Math.cos(swing) * 0.5) * size);
      }
      this.spot(s * 0.26, 0.05, 0, this.from);
      stretch(made.legs[i], this.from, this.to, size);
      made.feet[i].position.copy(this.to);
      made.feet[i].scale.setScalar(size);
      if (flopped > 0) this.spot(s * 1.15, 1.2, 0.1, this.to);
      else if (pose.how === 'gloat' && this.role !== 'butler') this.spot(s * 0.8, 1.9 + Math.sin(time * 14 + i) * 0.2, 0.1, this.to);
      else if (this.role === 'butler') rug.point(s * 0.85, -RUG_LONG / 2 + 0.05, this.to);
      else this.spot(s * 0.14 + 0.05, 0.72 - pose.heave * 0.25, 1.02 - pose.heave * 0.35 + i * 0.16, this.to);
      if (i === 0) this.grip.copy(this.to); else this.grip.lerp(this.to, 0.5);
      this.spot(s * 0.5, 1.05, 0.1, this.from);
      stretch(made.arms[i], this.from, this.to, size);
      made.hands[i].position.copy(this.to);
      made.hands[i].scale.setScalar(1 + (size - 1) * 0.6);
      const anger = 0.3 + pose.windup * 0.45 + pose.heave * 0.3;
      this.brows[i].rotation.z = s * anger * (pose.how === 'pull' ? 1 : -0.8);
      this.brows[i].position.y = 0.36 - pose.windup * 0.05 + gloat * 0.2;
    }
    if (this.rope) {
      this.rope.visible = pose.how === 'pull';
      rug.point(clamp(pose.x - rug.group.position.x, -1.2, 1.2), -RUG_LONG / 2, this.to);
      stretch(this.rope, this.grip, this.to);
    }
    this.face.color.copy(this.calm).lerp(this.cross, Math.min(1, pose.windup * 0.85 + pose.heave * 0.5));
    this.head.rotation.set(0.1 - pose.heave * 0.2, Math.sin(time * 3) * 0.08, Math.sin(time * 22) * 0.05 * pose.windup);
    this.eyes.group.scale.setScalar(1 + pose.heave * 0.55 + pose.windup * 0.2);
    this.eyes.pupils.forEach((pupil, i) => pupil.position.setY(Math.sin(time * 13 + i * 2.2) * 0.05 - 0.02));
    this.over.copy(body.position);
    this.over.y += 2.95 * size;
  }
}
