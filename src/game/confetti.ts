// Scraps: torn paper from a moon, blobs of wax, dust off the rug, confetti at
// the end. One pool of little squares, each with its own colour and tumble.
import * as THREE from 'three';

/** Scraps shrink away before they reach the camera, or one would fill the view. */
const LENS = 6;

export class Confetti {
  readonly mesh: THREE.InstancedMesh;
  /** How many scraps may fly at once. */
  limit: number;
  private count: number;
  private next = 0;
  private place: Float32Array;
  private speed: Float32Array;
  private life: Float32Array;
  private size: Float32Array;
  private spare = new THREE.Object3D();
  private colour = new THREE.Color();

  constructor(count: number) {
    this.count = count;
    this.limit = count;
    this.place = new Float32Array(count * 3);
    this.speed = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    this.size = new Float32Array(count);
    this.mesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 0.7),
      new THREE.MeshStandardMaterial({ roughness: 0.7, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0.06 }),
      count,
    );
    this.mesh.frustumCulled = false;
    for (let i = 0; i < count; i += 1) this.mesh.setColorAt(i, this.colour.set(0xffffff));
    this.clear();
  }

  clear(): void {
    this.life.fill(0);
    this.update(0, 0);
  }

  burst(at: THREE.Vector3, count: number, force: number, size: number, colours: number[]): void {
    for (let n = 0; n < count; n += 1) {
      const i = this.next;
      this.next = (this.next + 1) % this.limit;
      this.place.set([at.x, at.y, at.z], i * 3);
      const turn = Math.random() * Math.PI * 2;
      const out = Math.random() * force;
      this.speed.set([Math.cos(turn) * out, (0.35 + Math.random() * 0.9) * force, Math.sin(turn) * out], i * 3);
      this.life[i] = 0.9 + Math.random() * 0.8;
      this.size[i] = size * (0.6 + Math.random() * 0.8);
      this.mesh.setColorAt(i, this.colour.set(colours[n % colours.length]));
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  /** `drift` is how fast the room goes by, so that scraps are left behind. */
  update(dt: number, drift: number): void {
    for (let i = 0; i < this.count; i += 1) {
      const k = i * 3;
      this.life[i] = Math.max(0, this.life[i] - dt);
      if (this.life[i] > 0) {
        this.speed[k + 1] -= 9 * dt;
        this.place[k] += this.speed[k] * dt;
        this.place[k + 1] += this.speed[k + 1] * dt;
        this.place[k + 2] += (this.speed[k + 2] + drift * 0.8) * dt;
        if (this.place[k + 1] < 0.05) { this.place[k + 1] = 0.05; this.speed[k] *= 0.8; this.speed[k + 1] = 0; }
      }
      this.spare.position.set(this.place[k], this.place[k + 1], this.place[k + 2]);
      this.spare.rotation.set(this.life[i] * 9 + i, this.life[i] * 6 + i * 2, 0);
      this.spare.scale.setScalar(Math.max(0.0001, Math.min(1, this.life[i] * 3) * this.size[i] * Math.min(1, Math.max(0, (LENS - this.place[k + 2]) / 3))));
      this.spare.updateMatrix();
      this.mesh.setMatrixAt(i, this.spare.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
