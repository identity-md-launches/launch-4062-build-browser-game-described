// The rodeo gates: a board across the hall with the game's name in lights. The
// rug passes under one as each act begins, and the last hangs over the finish.
// Each is hinged at the ceiling and swings up out of the way like a cat flap.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ACTS, distanceAt, ROUND } from './acts';
import { boardTexture, weaveTexture } from './textures';

const WIDE = 12.4;
const TALL = 2.7;
const HIGH = 7.3;
const CEILING = 12.5;
const ACROSS = 26;
const DOWN = 4;
const BULBS = (ACROSS + DOWN) * 2;
const SEEN = 78;
/** Metres ahead of the rug at which a gate starts to lift, and is right up. */
const OPENS = 21;
const OPEN = 4;

const GATES = [44, ...ACTS.slice(1).map(({ from }) => distanceAt(from)), distanceAt(ROUND)];

export interface Signs {
  group: THREE.Group;
  /** `cheer` is 0 to 1: the lights go wild. */
  update(travelled: number, time: number, cheer: number, steady: boolean): void;
}

export function buildSigns(kit: Kit): Signs {
  const group = new THREE.Group();
  const weave = weaveTexture(kit);
  weave.repeat.set(12, 3);
  const face = boardTexture(kit);
  const wood = new THREE.MeshStandardMaterial({ color: 0x6e3417, bumpMap: weave, roughness: 0.8 });
  const paint = new THREE.MeshStandardMaterial({ map: face, bumpMap: face, bumpScale: 0.6, roughness: 0.55, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: 0.62 });
  const hemp = new THREE.MeshStandardMaterial({ color: 0xd9b36a, bumpMap: weave, roughness: 0.9 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, emissive: 0xffd27a, emissiveIntensity: 0.5 });
  const board = new THREE.BoxGeometry(WIDE, TALL, 0.24);
  const front = new THREE.PlaneGeometry(WIDE - 0.3, TALL - 0.3);
  const cord = new THREE.CylinderGeometry(0.07, 0.07, CEILING - HIGH, 8);
  const bulb = new THREE.SphereGeometry(0.13, 10, 8);
  const spare = new THREE.Object3D();
  const lit = new THREE.Color();

  const made = [0, 1].map(() => {
    const gate = new THREE.Group();
    const hung = new THREE.Group();
    hung.position.y = HIGH - CEILING;
    gate.add(hung);
    const plank = new THREE.Mesh(board, wood);
    plank.castShadow = true;
    const name = new THREE.Mesh(front, paint);
    name.position.z = 0.13;
    hung.add(plank, name);
    for (const side of [-1, 1]) {
      const rope = new THREE.Mesh(cord, hemp);
      rope.position.set(side * WIDE * 0.4, (CEILING - HIGH) / 2, 0);
      hung.add(rope);
    }
    const bulbs = new THREE.InstancedMesh(bulb, glass, BULBS);
    for (let i = 0; i < BULBS; i += 1) {
      const flat = i < ACROSS * 2;
      const row = flat ? i % ACROSS : (i - ACROSS * 2) % DOWN;
      const end = (flat ? i < ACROSS : i - ACROSS * 2 < DOWN) ? 1 : -1;
      if (flat) spare.position.set(((row + 0.5) / ACROSS - 0.5) * WIDE, end * TALL / 2, 0.16);
      else spare.position.set(end * WIDE / 2, ((row + 0.5) / DOWN - 0.5) * TALL, 0.16);
      spare.updateMatrix();
      bulbs.setMatrixAt(i, spare.matrix);
      bulbs.setColorAt(i, lit.set(0xffffff));
    }
    hung.add(bulbs);
    group.add(gate);
    return { gate, bulbs };
  });

  return {
    group,
    update(travelled, time, cheer, steady) {
      // The two gates nearest ahead, or only just behind.
      const ahead = GATES.filter((at) => at - travelled > -9 && at - travelled < SEEN).slice(0, 2);
      made.forEach(({ gate, bulbs }, i) => {
        gate.visible = i < ahead.length;
        if (!gate.visible) return;
        const near = Math.min(1, Math.max(0, (OPENS - (ahead[i] - travelled)) / (OPENS - OPEN)));
        gate.position.set(0, CEILING, -(ahead[i] - travelled));
        gate.rotation.x = near * near * (3 - 2 * near) * 1.42 + (steady ? 0 : Math.sin(time * 1.6 + i) * 0.05 * (1 - near));
        // The bulbs chase one another round the board.
        for (let k = 0; k < BULBS; k += 1) {
          const on = steady ? 0.9 : (k + Math.floor(time * (6 + cheer * 12))) % 3 === 0 ? 1 : 0.28 + cheer * 0.4;
          bulbs.setColorAt(k, lit.set(0xffe2a0).multiplyScalar(on * 2.2));
        }
        if (bulbs.instanceColor) bulbs.instanceColor.needsUpdate = true;
      });
      paint.emissiveIntensity = 0.62 + (steady ? 0 : cheer * 0.35);
    },
  };
}
