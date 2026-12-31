// The two people in the joke. The rider, seen from behind in moon pyjamas with
// the back flap half undone, and the butler who wants the rug back. Both are
// balls and capsules; their arms and legs are stretched between a joint and a
// hand or foot every frame, so feet stay where the rug is and hands hold on.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { RUG_LONG, type Rug } from './rug';
import { paperTexture, pyjamaTexture, weaveTexture } from './textures';

const UP = new THREE.Vector3(0, 1, 0);
const along = new THREE.Vector3();

/** Lay a limb one unit long from one point to another. */
function stretch(limb: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3): void {
  along.subVectors(to, from);
  const length = Math.max(0.01, along.length());
  limb.position.addVectors(from, to).multiplyScalar(0.5);
  limb.scale.set(1, length, 1);
  limb.quaternion.setFromUnitVectors(UP, along.divideScalar(length));
}

const ease = (now: number, goal: number, rate: number, dt: number): number => now + (goal - now) * Math.min(1, rate * dt);

function solid(geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

interface Eyes { group: THREE.Group; pupils: THREE.Mesh[] }

/** Two googly eyes looking along +z. */
function googly(size: number, apart: number): Eyes {
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, emissive: 0xffffff, emissiveIntensity: 0.12 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.15 });
  const group = new THREE.Group();
  const pupils: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    group.add(solid(new THREE.SphereGeometry(size, 16, 14), white, side * apart, 0, 0));
    const pupil = solid(new THREE.SphereGeometry(size * 0.48, 12, 10), black, side * apart, 0, size * 0.72);
    group.add(pupil);
    pupils.push(pupil);
  }
  return { group, pupils };
}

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
  /** 0 to 1 while snatching at a moon, and which way. */
  lunge: number;
  lungeSide: number;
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
    return out.set(x, y, z).applyQuaternion(this.body.quaternion).add(this.body.position);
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
      body.position.addVectors(feet[0], feet[1]).multiplyScalar(0.5);
      body.position.y += 0.7 - pose.kick * 0.2 + hop * 0.4;
      body.position.x += pose.lean * 0.3;
      body.rotation.set(-0.16 + pose.kick * 0.22, 0, -pose.lean * 0.5 + pose.slipSpeed * 0.16 + Math.sin(time * 8) * 0.03);
      this.launch.copy(body.position);
      const flail = 0.1 + pose.panic * 0.42;
      for (let i = 0; i < 2; i += 1) {
        const s = i === 0 ? -1 : 1;
        const lunging = pose.lunge > 0 && s === pose.lungeSide;
        if (won) this.to.set(s * 0.6, 1.75, 0);
        else if (lunging) this.to.set(s * 1.35, 2.05, -0.5);
        else this.to.set(s * (0.95 + pose.panic * 0.2), (i === 0 ? 1.35 : 0.8) + Math.sin(time * (10 + pose.panic * 12) + i * 2.4) * flail, Math.cos(time * 9 + i) * flail * 0.7);
        this.spot(this.to.x, this.to.y, this.to.z, this.to);
        reach[i].lerp(this.to, dt === 0 ? 1 : Math.min(1, dt * (lunging ? 40 : 22)));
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
    const open = 0.05 + pose.panic * 0.07 + pose.lunge * 0.04;
    this.mouth.scale.set(0.7 + pose.panic * 0.4, open * 14, 0.6);
    this.eyes.pupils.forEach((pupil, i) => pupil.position.setY(Math.sin(time * 17 + i * 2) * 0.05 * (0.3 + pose.panic)));
    this.flap.rotation.x = -0.12 - pose.kick * 0.9 - Math.abs(Math.sin(time * 6)) * 0.25;
    this.at.copy(body.position);
  }
}

export interface PullerPose {
  how: 'pull' | 'gloat' | 'flop';
  since: number;
  x: number;
  z: number;
  /** 0 to 1: winding up for a pull, and the pull itself. */
  windup: number;
  heave: number;
  side: number;
  /** How fast the feet go. */
  hurry: number;
  time: number;
}

/** The butler, facing the rider, running backwards with two fistfuls of rug. */
export class Puller {
  readonly group = new THREE.Group();
  /** Just over the hat, for what he shouts. */
  readonly over = new THREE.Vector3();
  private body = new THREE.Group();
  private head = new THREE.Group();
  private brows: THREE.Mesh[] = [];
  private eyes: Eyes;
  private limbs: Limbs;
  private face: THREE.MeshStandardMaterial;
  private calm = new THREE.Color(0xf0c0a0);
  private cross = new THREE.Color(0xff3a22);
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();
  private stride = 0;

  constructor(kit: Kit) {
    const weave = weaveTexture(kit);
    weave.repeat.set(4, 4);
    const suit = new THREE.MeshStandardMaterial({ color: 0x2d2a3a, bumpMap: weave, roughness: 0.7 });
    const shirt = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, bumpMap: paperTexture(kit), roughness: 0.6 });
    const silk = new THREE.MeshStandardMaterial({ color: 0xe0245e, roughness: 0.35 });
    const hair = new THREE.MeshStandardMaterial({ color: 0x2a1a12, roughness: 0.6 });
    this.face = new THREE.MeshStandardMaterial({ color: this.calm, roughness: 0.55 });

    this.body.add(solid(new THREE.SphereGeometry(0.66, 22, 18).scale(1, 1.12, 0.92), suit, 0, 0.5, 0));
    this.body.add(solid(new THREE.SphereGeometry(0.5, 20, 16).scale(0.8, 1.25, 0.6), shirt, 0, 0.62, 0.36));
    this.body.add(solid(new THREE.SphereGeometry(0.44, 20, 16), suit, 0, 1.02, -0.04));
    for (const side of [-1, 1]) {
      this.body.add(solid(new THREE.ConeGeometry(0.14, 0.3, 12).rotateZ(side * Math.PI / 2), silk, side * 0.13, 1.2, 0.46));
      this.body.add(solid(new THREE.BoxGeometry(0.34, 0.8, 0.06), suit, side * 0.2, -0.15, -0.5));
    }
    for (const y of [0.4, 0.62, 0.84]) this.body.add(solid(new THREE.SphereGeometry(0.045, 8, 8), hair, 0, y, 0.68 - Math.abs(y - 0.6) * 0.15));

    this.head.position.set(0, 1.62, 0.06);
    this.head.add(solid(new THREE.SphereGeometry(0.42, 24, 20), this.face));
    this.head.add(solid(new THREE.SphereGeometry(0.13, 12, 10), this.face, 0, -0.02, 0.44));
    this.eyes = googly(0.15, 0.16);
    this.eyes.group.position.set(0, 0.14, 0.33);
    this.head.add(this.eyes.group);
    for (const side of [-1, 1]) {
      this.head.add(solid(new THREE.CapsuleGeometry(0.075, 0.3, 4, 10).rotateZ(side * (Math.PI / 2 - 0.35)), hair, side * 0.2, -0.17, 0.4));
      const brow = solid(new THREE.CapsuleGeometry(0.045, 0.22, 4, 8).rotateZ(Math.PI / 2), hair, side * 0.17, 0.34, 0.4);
      this.brows.push(brow);
      this.head.add(brow);
    }
    this.head.add(solid(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 26), suit, 0, 0.35, 0));
    this.head.add(solid(new THREE.CylinderGeometry(0.4, 0.36, 0.66, 24), suit, 0, 0.7, 0));
    this.head.add(solid(new THREE.CylinderGeometry(0.385, 0.375, 0.13, 24), silk, 0, 0.45, 0));
    this.body.add(this.head);
    this.group.add(this.body);
    this.limbs = limbs(this.group, suit, suit, shirt, hair, 0.15, 0.2);
  }

  private spot(x: number, y: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    return out.set(x, y, z).applyQuaternion(this.body.quaternion).add(this.body.position);
  }

  update(dt: number, rug: Rug, pose: PullerPose): void {
    const { body } = this;
    const { time, since } = pose;
    const flopped = pose.how === 'flop' ? Math.min(1, since * 2.6) : 0;
    this.stride += dt * pose.hurry;
    const gloat = pose.how === 'gloat' ? Math.abs(Math.sin(since * 9)) * 0.35 : 0;
    body.position.set(pose.x, 0.82 + Math.abs(Math.sin(this.stride)) * 0.08 - pose.windup * 0.2 + gloat - flopped * 0.25, pose.z);
    body.rotation.set(-0.12 + pose.windup * 0.35 - pose.heave * 0.6 - flopped * 1.35, 0, -pose.side * (pose.windup * 0.12 + pose.heave * 0.34));
    for (let i = 0; i < 2; i += 1) {
      const s = i === 0 ? -1 : 1;
      if (flopped > 0) {
        this.spot(s * 0.34, -0.5, 0.35 + Math.sin(time * 14 + i * 3) * 0.2 * Math.max(0, 1.6 - since), this.to);
      } else {
        const swing = this.stride + i * Math.PI;
        this.to.set(pose.x + s * 0.27, 0.13 + gloat * 0.7 + Math.max(0, Math.sin(swing)) * 0.36, pose.z - 0.1 + Math.cos(swing) * 0.5);
      }
      this.spot(s * 0.26, 0.05, 0, this.from);
      stretch(this.limbs.legs[i], this.from, this.to);
      this.limbs.feet[i].position.copy(this.to);
      if (flopped > 0) this.spot(s * 1.15, 1.2, 0.1, this.to);
      else rug.point(s * 0.85, -RUG_LONG / 2 + 0.05, this.to);
      this.spot(s * 0.5, 1.05, 0.1, this.from);
      stretch(this.limbs.arms[i], this.from, this.to);
      this.limbs.hands[i].position.copy(this.to);
      const anger = 0.3 + pose.windup * 0.45 + pose.heave * 0.3;
      this.brows[i].rotation.z = s * anger * (pose.how === 'pull' ? 1 : -0.8);
      this.brows[i].position.y = 0.36 - pose.windup * 0.05 + gloat * 0.2;
    }
    this.face.color.copy(this.calm).lerp(this.cross, Math.min(1, pose.windup * 0.85 + pose.heave * 0.5));
    this.head.rotation.set(0.1 - pose.heave * 0.2, Math.sin(time * 3) * 0.08, Math.sin(time * 22) * 0.05 * pose.windup);
    this.eyes.pupils.forEach((pupil, i) => pupil.position.setY(Math.sin(time * 13 + i * 2.2) * 0.05 - 0.02));
    this.over.copy(body.position);
    this.over.y += 2.95;
  }
}
