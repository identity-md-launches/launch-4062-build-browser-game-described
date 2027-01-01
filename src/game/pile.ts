// The moons the rider has caught, stacked on the hat. The stack lags behind the
// rider and sways more the taller it is, and comes down when things go wrong.
import * as THREE from 'three';
import { moonShape, moonSurface } from './ballroom';
import type { Kit } from '../platform/kit/types';

const MOST = 8;
const LOOSE = 24;
const TALL = 0.33;

export class Pile {
  readonly mesh: THREE.InstancedMesh;
  private count = 0;
  private pop = 0;
  private sway = 0;
  private swaySpeed = 0;
  private lastX = 0;
  private next = 0;
  private place = new Float32Array(LOOSE * 3);
  private speed = new Float32Array(LOOSE * 3);
  private life = new Float32Array(LOOSE);
  private spare = new THREE.Object3D();
  private top = new THREE.Vector3();

  constructor(kit: Kit) {
    this.mesh = new THREE.InstancedMesh(moonShape(), moonSurface(kit), MOST + LOOSE);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.clear();
  }

  clear(): void { this.count = 0; this.life.fill(0); }

  /** One more on top. With no room left, it lands and the rest bounce. */
  add(): void { this.count = Math.min(MOST, this.count + 1); this.pop = 1; }

  /** The whole stack jumps. */
  cheer(): void { this.pop = 1; }

  /** Lose this many, thrown up and out. */
  drop(many: number): void {
    for (let n = 0; n < many && this.count > 0; n += 1) {
      this.count -= 1;
      const i = this.next;
      this.next = (this.next + 1) % LOOSE;
      this.place.set([this.top.x, this.top.y + this.count * TALL, this.top.z], i * 3);
      this.speed.set([(Math.random() - 0.5) * 7, 3 + Math.random() * 4, (Math.random() - 0.7) * 4], i * 3);
      this.life[i] = 1.5;
    }
  }

  get size(): number { return this.count; }

  update(dt: number, crown: THREE.Vector3, drift: number, time: number): void {
    // A spring that is dragged along by the hat.
    this.top.copy(crown);
    const moved = dt > 0 ? (crown.x - this.lastX) / dt : 0;
    this.lastX = crown.x;
    this.swaySpeed += (-moved * 1.6 - this.sway * 42 - this.swaySpeed * 4.5) * dt;
    this.sway = Math.max(-0.3, Math.min(0.3, this.sway + this.swaySpeed * dt));
    this.pop = Math.max(0, this.pop - dt * 5);
    for (let i = 0; i < MOST + LOOSE; i += 1) {
      const { position, rotation, scale } = this.spare;
      if (i < MOST) {
        const shown = i < this.count;
        const newest = i === this.count - 1 ? 1 + this.pop * 0.9 : 1 + this.pop * 0.12;
        position.set(crown.x + this.sway * Math.pow(i + 1, 1.35) * 0.32 + Math.sin(time * 7 + i * 0.8) * 0.012 * i, crown.y + 0.2 + i * TALL * (1 + this.pop * 0.12), crown.z + (i % 2) * 0.05);
        // Every other one faces the other way, so the horns show down both sides.
        rotation.set(0, i % 2 ? Math.PI : 0, (i % 2 ? 1 : -1) * (0.45 + this.sway * (i + 1) * 0.16));
        scale.setScalar(shown ? 0.4 * newest : 0.0001);
      } else {
        const k = i - MOST;
        this.life[k] = Math.max(0, this.life[k] - dt);
        this.speed[k * 3 + 1] -= 12 * dt;
        for (let axis = 0; axis < 3; axis += 1) this.place[k * 3 + axis] += (this.speed[k * 3 + axis] + (axis === 2 ? drift * 0.5 : 0)) * dt;
        position.set(this.place[k * 3], Math.max(0.2, this.place[k * 3 + 1]), this.place[k * 3 + 2]);
        rotation.set(this.life[k] * 8 + k, this.life[k] * 5, k);
        scale.setScalar(Math.max(0.0001, Math.min(1, this.life[k] * 3) * 0.44));
      }
      this.spare.updateMatrix();
      this.mesh.setMatrixAt(i, this.spare.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
