// Small tools for building people and animals: a ball or capsule that casts a
// shadow, a limb stretched between two points, googly eyes, and a way to fuse
// everything of one material into one mesh so that a crowd stays cheap to draw.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const UP = new THREE.Vector3(0, 1, 0);
const along = new THREE.Vector3();

/** Lay a limb one unit long from one point to another. `thick` makes it fatter than it was built. */
export function stretch(limb: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3, thick = 1): void {
  along.subVectors(to, from);
  const length = Math.max(0.01, along.length());
  limb.position.addVectors(from, to).multiplyScalar(0.5);
  limb.scale.set(thick, length, thick);
  limb.quaternion.setFromUnitVectors(UP, along.divideScalar(length));
}

export const ease = (now: number, goal: number, rate: number, dt: number): number => now + (goal - now) * Math.min(1, rate * dt);
export const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));

export function solid(geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Pieces put in place one by one, then drawn as one mesh for each material. */
export class Fused {
  private pieces = new Map<THREE.Material, THREE.BufferGeometry[]>();

  add(material: THREE.Material, geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0): this {
    const placed = (geometry.index ? geometry.toNonIndexed() : geometry).translate(x, y, z);
    const list = this.pieces.get(material);
    if (list) list.push(placed); else this.pieces.set(material, [placed]);
    return this;
  }

  into(group: THREE.Group): void {
    this.pieces.forEach((list, material) => group.add(solid(mergeGeometries(list), material)));
  }
}

export interface Eyes { group: THREE.Group; pupils: THREE.Mesh[] }

/** Two googly eyes looking along +z. */
export function googly(size: number, apart: number): Eyes {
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
