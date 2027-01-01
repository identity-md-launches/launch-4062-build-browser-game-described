// The rug: a sheet of cloth that ripples, rolls and jumps. The rider's feet ask
// it where its surface is, so they stay planted however it bucks.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { RUG_HALF } from './ride';
import { rugTexture, weaveTexture } from './textures';

export const RUG_LONG = 4.4;
const ACROSS = 10;
const ALONG = 22;
const TASSELS = 20;

export interface RugPose {
  x: number;
  z: number;
  /** Turned towards the pull. */
  yaw: number;
  /** Right edge down when negative. */
  roll: number;
  pitch: number;
  /** Height over the floor. */
  lift: number;
  /** Size of the ripples. */
  ripple: number;
  /** 0 to 1: a hump runs down the cloth from the end that was pulled. 0 when there is none. */
  snap: number;
  time: number;
}

export class Rug {
  readonly group = new THREE.Group();
  private geometry = new THREE.PlaneGeometry(RUG_HALF * 2, RUG_LONG, ACROSS, ALONG).rotateX(-Math.PI / 2);
  private flat: Float32Array;
  private positions: THREE.BufferAttribute;
  private tassels: THREE.InstancedMesh;
  private pose: RugPose = { x: 0, z: 0, yaw: 0, roll: 0, pitch: 0, lift: 0.5, ripple: 0.1, snap: 0, time: 0 };
  private spare = new THREE.Object3D();

  constructor(kit: Kit) {
    const weave = weaveTexture(kit);
    weave.repeat.set(6, 9);
    const material = new THREE.MeshStandardMaterial({ map: rugTexture(kit), bumpMap: weave, bumpScale: 1.4, roughness: 0.92, side: THREE.DoubleSide });
    this.positions = this.geometry.getAttribute('position') as THREE.BufferAttribute;
    this.flat = new Float32Array(this.positions.count * 2);
    for (let i = 0; i < this.positions.count; i += 1) {
      this.flat[i * 2] = this.positions.getX(i);
      this.flat[i * 2 + 1] = this.positions.getZ(i);
    }
    const cloth = new THREE.Mesh(this.geometry, material);
    cloth.castShadow = true;
    cloth.receiveShadow = true;
    cloth.frustumCulled = false;
    this.tassels = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.035, 0.24, 3, 6).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf3dc9a, bumpMap: weave, roughness: 0.9 }), TASSELS * 2);
    this.tassels.castShadow = true;
    this.tassels.frustumCulled = false;
    this.group.add(cloth, this.tassels);
  }

  private height(x: number, z: number): number {
    const { ripple, snap, time } = this.pose;
    const free = 0.55 + 0.45 * Math.min(1, (z + RUG_LONG / 2) / RUG_LONG); // the held end moves least
    const from = z + RUG_LONG / 2 - snap * (RUG_LONG + 1.6) + 0.5;
    const hump = snap > 0 ? Math.exp(-from * from * 2.6) * 0.46 : 0;
    return hump + (Math.sin(z * 2.1 + time * 11) + Math.sin(z * 1.2 + x * 1.4 + time * 7.3) * 0.6) * ripple * free;
  }

  /** A place on the cloth, as a point in the scene. */
  point(x: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    out.set(x, this.height(x, z), z);
    return this.group.localToWorld(out);
  }

  set(pose: RugPose): void {
    this.pose = pose;
    this.group.position.set(pose.x, pose.lift, pose.z);
    this.group.rotation.set(pose.pitch, pose.yaw, pose.roll);
    this.group.updateMatrixWorld();
    for (let i = 0; i < this.positions.count; i += 1) {
      this.positions.setY(i, this.height(this.flat[i * 2], this.flat[i * 2 + 1]));
    }
    this.positions.needsUpdate = true;
    this.geometry.computeVertexNormals();
    for (let i = 0; i < TASSELS * 2; i += 1) {
      const end = i < TASSELS ? -1 : 1;
      const x = -RUG_HALF + 0.07 + ((i % TASSELS) / (TASSELS - 1)) * (RUG_HALF * 2 - 0.14);
      const z = end * RUG_LONG / 2;
      this.spare.position.set(x, this.height(x, z) - 0.03, z + end * 0.14);
      this.spare.rotation.set(end * (0.25 + Math.sin(pose.time * 13 + i) * 0.25), 0, 0);
      this.spare.updateMatrix();
      this.tassels.setMatrixAt(i, this.spare.matrix);
    }
    this.tassels.instanceMatrix.needsUpdate = true;
  }
}
