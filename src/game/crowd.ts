// Everybody on the far end of the rug, and where they run. The butler is there
// from the start; each act brings another, who comes tearing in from the side of
// the room, and in the last act the butler himself swells up like a balloon.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp } from './parts';
import { Horse } from './horse';
import { Puller } from './people';
import { RUG_LONG, type Rug } from './rug';

export interface CrowdPose {
  how: 'pull' | 'gloat' | 'flop';
  /** The act being played, 0 for the butler alone. */
  act: number;
  since: number;
  x: number;
  z: number;
  windup: number;
  heave: number;
  side: number;
  hurry: number;
  time: number;
}

/** Height to jump at a place in the room, to clear whatever lies there. */
export type Hurdle = (x: number, z: number, tall: number) => number;

const BUTLER_BIG = 1.75;

export class Crowd {
  readonly group = new THREE.Group();
  readonly butler: Puller;
  private chef: Puller;
  private grandma: Puller;
  private horse: Horse;
  /** 0 to 1 for each: how far they have come in from the side. */
  private joined = [0, 0, 0];
  private swell = 0;
  private tied = new THREE.Vector3();

  constructor(kit: Kit) {
    this.butler = new Puller(kit);
    this.chef = new Puller(kit, 'chef');
    this.grandma = new Puller(kit, 'grandma');
    this.horse = new Horse(kit);
    this.group.add(this.butler.group, this.chef.group, this.grandma.group, this.horse.group);
  }

  reset(): void {
    this.joined = [0, 0, 0];
    this.swell = 0;
  }

  /** Where the newest arrival is, for the caption and the burst of confetti. */
  newest(act: number, out: THREE.Vector3): THREE.Vector3 {
    return out.copy(act === 1 ? this.chef.over : act === 2 ? this.grandma.over : act === 3 ? this.horse.over : this.butler.over);
  }

  update(dt: number, rug: Rug, pose: CrowdPose, hurdle: Hurdle): void {
    const { how, since, windup, heave, side, hurry, time } = pose;
    this.joined = this.joined.map((at, i) => (pose.act > i ? Math.min(1, at + dt * 0.95) : 0));
    // He goes up in three puffs, and fuller still as he winds up.
    this.swell = pose.act > 3 ? Math.min(1, this.swell + dt * 0.8) : 0;
    const puffs = how === 'flop' ? Math.max(0, this.swell - since * 1.6) : (Math.floor(this.swell * 3) + Math.min(1, ((this.swell * 3) % 1) * 3)) / 3;
    const size = 1 + Math.min(1, puffs) * (BUTLER_BIG - 1) * (1 + windup * 0.14 - heave * 0.05);

    const z = pose.z - (size - 1) * 1.5;
    this.butler.update(dt, rug, { how, since, x: pose.x, z, size, hop: hurdle(pose.x, z, 2.1), windup, heave, side, hurry, time });

    const run = (who: Puller, i: number, sideways: number, back: number): void => {
      const at = this.joined[i];
      who.group.visible = at > 0;
      if (at === 0) return;
      const near = 1 - (1 - at) * (1 - at);
      const x = clamp(pose.x + sideways * (2.3 + (size - 1) * 1.1) + side * heave * 0.4, -5.3, 5.3);
      const place = z - back - heave * 0.35;
      const from = sideways * 9.6;
      const px = from + (x - from) * near;
      const pz = place - (1 - near) * 5;
      who.update(dt, rug, {
        how, since: Math.max(0, since - 0.08 * (i + 1)), x: px, z: pz, size: i === 1 ? 0.88 : 1.04,
        hop: Math.max(hurdle(px, pz, 2.1), Math.sin(at * Math.PI * 3) * (1 - at) * 0.9),
        windup: windup * at, heave, side, hurry: hurry * (i === 1 ? 1.35 : 1.1), time: time + i * 1.7,
      });
    };
    run(this.chef, 0, -1, 1.5);
    run(this.grandma, 1, 1, 1.9);

    const at = this.joined[2];
    this.horse.group.visible = at > 0;
    if (at > 0) {
      const near = 1 - (1 - at) * (1 - at);
      const hx = pose.x * 0.8;
      const hz = z - 4.8 - (size - 1) * 1.4 - (1 - near) * 9;
      this.tied.set(pose.x, 1.25 * size, z - 0.5 * size);
      this.horse.update(dt, { how, since, x: hx + (1 - near) * 8, z: hz - heave * 0.9, hop: hurdle(hx, hz, 2.3), heave, hurry: hurry * 1.25, time, tied: this.tied });
    }
  }
}
