// The horse. It gallops away from the rider with its head turned right round to
// stare at them, in a top hat of its own.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Fused, googly, solid, stretch, type Eyes } from './parts';
import { paperTexture, weaveTexture } from './textures';

const BIG = 1.45;

export interface HorsePose {
  how: 'pull' | 'gloat' | 'flop';
  since: number;
  x: number;
  z: number;
  hop: number;
  heave: number;
  hurry: number;
  time: number;
  /** What the rope is tied to. */
  tied: THREE.Vector3;
}

export class Horse {
  readonly group = new THREE.Group();
  readonly over = new THREE.Vector3();
  private body = new THREE.Group();
  private head = new THREE.Group();
  private tail: THREE.Mesh;
  private eyes: Eyes;
  private legs: THREE.Mesh[] = [];
  private hooves: THREE.Mesh[] = [];
  private rope: THREE.Mesh;
  private stride = 0;
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();

  constructor(kit: Kit) {
    const weave = weaveTexture(kit);
    weave.repeat.set(5, 5);
    const hide = new THREE.MeshStandardMaterial({ color: 0xb8713c, bumpMap: weave, bumpScale: 0.5, roughness: 0.7 });
    const mane = new THREE.MeshStandardMaterial({ color: 0xffe2a6, bumpMap: weave, roughness: 0.9 });
    const muzzle = new THREE.MeshStandardMaterial({ color: 0xf0cfae, bumpMap: paperTexture(kit), roughness: 0.6 });
    const black = new THREE.MeshStandardMaterial({ color: 0x2d2a3a, bumpMap: weave, roughness: 0.5 });
    const silk = new THREE.MeshStandardMaterial({ color: 0xe0245e, bumpMap: weave, roughness: 0.4 });
    const hemp = new THREE.MeshStandardMaterial({ color: 0xd9b36a, bumpMap: weave, roughness: 0.9 });

    const trunk = new Fused();
    trunk.add(hide, new THREE.CapsuleGeometry(0.52, 1.1, 6, 20).rotateX(Math.PI / 2), 0, 0, 0);
    for (const side of [-1, 1]) trunk.add(hide, new THREE.SphereGeometry(0.4, 16, 14), side * 0.24, 0.08, 0.62);
    trunk.add(hide, new THREE.CapsuleGeometry(0.28, 0.9, 6, 16).rotateX(-0.35), 0, 0.75, -0.85);
    trunk.add(silk, new THREE.TorusGeometry(0.55, 0.1, 10, 24), 0, 0, 0.1);
    for (let i = 0; i < 6; i += 1) trunk.add(mane, new THREE.SphereGeometry(0.17, 10, 8), 0, 0.42 + i * 0.17, -0.5 - i * 0.075);
    trunk.into(this.body);

    // The head looks back along +z, at whoever is on the rug.
    this.head.position.set(0, 1.5, -1.02);
    const skull = new Fused();
    skull.add(hide, new THREE.SphereGeometry(0.36, 20, 16));
    skull.add(hide, new THREE.CapsuleGeometry(0.25, 0.4, 6, 16).rotateX(Math.PI / 2 + 0.3), 0, -0.12, 0.34);
    skull.add(muzzle, new THREE.SphereGeometry(0.29, 18, 14), 0, -0.24, 0.66);
    skull.add(black, new THREE.SphereGeometry(0.05, 8, 8), -0.11, -0.16, 0.91);
    skull.add(black, new THREE.SphereGeometry(0.05, 8, 8), 0.11, -0.16, 0.91);
    skull.add(muzzle, new THREE.BoxGeometry(0.24, 0.1, 0.06), 0, -0.4, 0.86);
    for (const side of [-1, 1]) skull.add(hide, new THREE.ConeGeometry(0.11, 0.36, 10).rotateZ(-side * 0.35), side * 0.27, 0.38, -0.04);
    skull.add(mane, new THREE.SphereGeometry(0.17, 10, 8), 0, 0.27, 0.2);
    skull.add(black, new THREE.CylinderGeometry(0.34, 0.34, 0.05, 22), 0, 0.38, -0.02);
    skull.add(black, new THREE.CylinderGeometry(0.24, 0.22, 0.42, 20), 0, 0.6, -0.02);
    skull.add(silk, new THREE.CylinderGeometry(0.235, 0.23, 0.09, 20), 0, 0.45, -0.02);
    skull.into(this.head);
    this.eyes = googly(0.17, 0.2);
    this.eyes.group.position.set(0, 0.12, 0.27);
    this.head.add(this.eyes.group);
    this.body.add(this.head);

    this.tail = solid(new THREE.CapsuleGeometry(0.13, 0.8, 5, 12).translate(0, -0.5, 0), mane, 0, 0.28, 1.02);
    this.body.add(this.tail);
    this.body.scale.setScalar(BIG);
    this.group.add(this.body);
    for (let i = 0; i < 4; i += 1) {
      this.legs.push(solid(new THREE.CylinderGeometry(0.17 * BIG, 0.1 * BIG, 1, 12), hide));
      this.hooves.push(solid(new THREE.CylinderGeometry(0.12 * BIG, 0.16 * BIG, 0.18 * BIG, 14), black));
    }
    this.rope = solid(new THREE.CylinderGeometry(0.07, 0.07, 1, 8), hemp);
    this.group.add(...this.legs, ...this.hooves, this.rope);
  }

  update(dt: number, pose: HorsePose): void {
    const { body } = this;
    const { time, since } = pose;
    const flopped = pose.how === 'flop' ? Math.min(1, since * 2.2) : 0;
    this.stride += dt * pose.hurry * (1 - flopped);
    const bound = Math.abs(Math.sin(this.stride * 0.5));
    body.position.set(pose.x, (1.42 + bound * 0.28 - flopped * 0.85) * BIG + pose.hop, pose.z);
    body.rotation.set(Math.sin(this.stride * 0.5 + 0.8) * 0.13 * (1 - flopped) + pose.heave * 0.22, 0, flopped * 1.25);
    // It stretches out with every bound.
    const long = (bound - 0.5) * 0.2 * (1 - flopped);
    body.scale.set(BIG * (1 - long * 0.5), BIG * (1 - long * 0.6), BIG * (1 + long));
    body.updateMatrixWorld();
    for (let i = 0; i < 4; i += 1) {
      const s = i % 2 === 0 ? -1 : 1;
      const hind = i > 1 ? 1 : -1;
      const swing = this.stride * 0.5 + (hind > 0 ? 0.9 : 3.4) + (s > 0 ? 0.5 : 0);
      body.localToWorld(this.from.set(s * 0.27, -0.2, hind * 0.6));
      if (flopped > 0) body.localToWorld(this.to.set(s * 0.27 + 0.1, -1.25 + Math.sin(time * 9 + i * 2) * 0.12, hind * 0.9));
      else this.to.set(this.from.x + s * 0.06, 0.12 + pose.hop + Math.max(0, Math.cos(swing)) * 0.95, this.from.z + Math.sin(swing) * 1.25);
      stretch(this.legs[i], this.from, this.to);
      this.hooves[i].position.copy(this.to);
    }
    this.head.rotation.set(0.12 + bound * 0.16 - pose.heave * 0.3, Math.sin(time * 2.1) * 0.22, Math.sin(time * 5) * 0.1);
    this.tail.rotation.set(-0.9 - bound * 0.5, 0, Math.sin(time * 9) * 0.45);
    this.eyes.group.scale.setScalar(1 + pose.heave * 0.5);
    this.eyes.pupils.forEach((pupil, i) => pupil.position.setY(Math.sin(time * 15 + i * 2.6) * 0.06));
    this.rope.visible = pose.how === 'pull';
    body.localToWorld(this.from.set(0, 0.05, 0.75));
    stretch(this.rope, this.from, pose.tied);
    body.localToWorld(this.over.set(0, 2.6, -1));
  }
}
