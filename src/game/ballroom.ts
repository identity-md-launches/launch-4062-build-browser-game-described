// The ballroom: a hall that keeps on coming, lit by candles as tall as a house,
// red ones down the left and green ones down the right, with paper moons on
// strings. The room is drawn from how far the rug has gone, so it holds no
// state of its own: the same distance always gives the same picture.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { CANDLE_GAP, CANDLE_TALL, CANDLE_X, candleAt, candleSize, clearOf, type Course } from './course';
import { FALL_END, FALL_START, ROCK_START } from './ride';
import { floorTexture, glowTexture, paperTexture, wallTexture, warningTexture } from './textures';

const WALL = 11;
const CEILING = 12.5;
const SLOTS = 12;
const BEHIND = 2;
const MOONS = 26;
const FLOOR_TILE = 5;

export const RED = 0xff2f22;
export const GREEN = 0x2bff66;

export interface Ballroom {
  group: THREE.Group;
  /** How bright the two nearest lamps are. The title turns them down, or the butler goes green. */
  lamplight: number;
  setCourse(course: Course): void;
  /** Draw the room `travelled` metres in. `flare` is 0 to 1: every flame leaps. Once the ride is `over`
   * the camera drops low, and whatever would drift between it and the rider shrinks away. */
  update(travelled: number, time: number, taken: Set<number>, act: number, flare: number, over: boolean): void;
  /** How high to jump at a place in the room to clear a candle lying across it. */
  hurdle(x: number, z: number, tall: number): number;
  /** Low quality: draw less of the far end of the hall. */
  thin(low: boolean): void;
}

/** A paper crescent, lying in the x and y plane. */
export function moonShape(): THREE.BufferGeometry {
  const outline = new THREE.Shape();
  outline.absarc(0, 0, 0.62, 0.75, Math.PI * 2 - 0.75, false);
  outline.absarc(0.34, 0, 0.44, Math.PI * 2 - 1.3, 1.3, true);
  return new THREE.ExtrudeGeometry(outline, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 20 }).translate(0, 0, -0.05);
}

export function moonSurface(kit: Kit): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: 0xffe9a0, map: paperTexture(kit), roughness: 0.7, emissive: 0xffc54a, emissiveIntensity: 0.55 });
}

interface CandleParts { pivot: THREE.Group; flame: THREE.Mesh; halo: THREE.Sprite; warning: THREE.Mesh; warningMaterial: THREE.MeshBasicMaterial }

export function buildBallroom(kit: Kit): Ballroom {
  const group = new THREE.Group();

  // ---- floor, walls, ceiling -------------------------------------------------
  const floorMap = floorTexture(kit);
  const length = 170;
  floorMap.repeat.set((WALL * 2) / FLOOR_TILE, length / FLOOR_TILE);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(WALL * 2, length), new THREE.MeshStandardMaterial({ map: floorMap, bumpMap: floorMap, bumpScale: 0.6, roughness: 0.34, metalness: 0.05 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = -length / 2 + 25;
  floor.receiveShadow = true;
  group.add(floor);

  const wallMap = wallTexture(kit);
  wallMap.repeat.set(length / 3, CEILING / 3);
  const wallMaterial = new THREE.MeshStandardMaterial({ map: wallMap, bumpMap: wallMap, bumpScale: 0.5, roughness: 0.85 });
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(length, CEILING), wallMaterial);
    wall.rotation.y = -side * Math.PI / 2;
    wall.position.set(side * WALL, CEILING / 2, floor.position.z);
    wall.receiveShadow = true;
    group.add(wall);
  }
  // The wallpaper on the two walls runs opposite ways, so it is the columns and windows that show the speed.
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(WALL * 2, length), new THREE.MeshStandardMaterial({ color: 0x3a1c36, map: paperTexture(kit), roughness: 0.95 }));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, CEILING, floor.position.z);
  group.add(ceiling);

  // ---- what stands along the walls, one set every candle gap ------------------
  const place = (geometry: THREE.BufferGeometry, x: number, y: number, z: number): THREE.BufferGeometry => geometry.translate(x, y, z);
  const plaster: THREE.BufferGeometry[] = [];
  const gilt: THREE.BufferGeometry[] = [];
  const cloth: THREE.BufferGeometry[] = [];
  const glass: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    const x = side * (WALL - 0.7);
    plaster.push(place(new THREE.CylinderGeometry(0.55, 0.65, CEILING - 1.6, 18), x, CEILING / 2, 0));
    plaster.push(place(new THREE.BoxGeometry(1.7, 0.8, 1.7), x, 0.4, 0));
    plaster.push(place(new THREE.BoxGeometry(1.8, 0.7, 1.8), x, CEILING - 0.35, 0));
    gilt.push(place(new THREE.TorusGeometry(0.72, 0.13, 8, 20).rotateX(Math.PI / 2), x, 0.95, 0));
    gilt.push(place(new THREE.TorusGeometry(0.64, 0.13, 8, 20).rotateX(Math.PI / 2), x, CEILING - 0.9, 0));
    // A tall window between this column and the next.
    const wx = side * (WALL - 0.12);
    glass.push(place(new THREE.BoxGeometry(0.1, 5.4, 3), wx, 5, CANDLE_GAP / 2));
    glass.push(place(new THREE.CylinderGeometry(1.5, 1.5, 0.1, 24, 1).rotateZ(Math.PI / 2), wx, 7.7, CANDLE_GAP / 2));
    for (const z of [-1.5, 0, 1.5]) gilt.push(place(new THREE.BoxGeometry(0.2, 5.6, 0.12), wx - side * 0.08, 5, CANDLE_GAP / 2 + z));
    for (const y of [2.3, 5, 7.7]) gilt.push(place(new THREE.BoxGeometry(0.2, 0.12, 3.1), wx - side * 0.08, y, CANDLE_GAP / 2));
    for (const end of [-1, 1]) {
      for (let fold = 0; fold < 4; fold += 1) {
        cloth.push(place(new THREE.CylinderGeometry(0.16, 0.3, 8.6, 8), side * (WALL - 0.4), 4.9, CANDLE_GAP / 2 + end * (1.75 + fold * 0.32)));
      }
    }
    cloth.push(place(new THREE.BoxGeometry(0.7, 0.9, 6), side * (WALL - 0.35), 9.5, CANDLE_GAP / 2));
    gilt.push(place(new THREE.BoxGeometry(0.16, 0.18, CANDLE_GAP), side * (WALL - 0.08), 1.7, 0));
  }
  const weave = paperTexture(kit);
  const setKinds: Array<[THREE.BufferGeometry[], THREE.Material]> = [
    [plaster, new THREE.MeshStandardMaterial({ color: 0xcdb9b4, map: weave, bumpMap: weave, roughness: 0.75 })],
    [gilt, new THREE.MeshStandardMaterial({ color: 0xe0a63e, bumpMap: weave, roughness: 0.32, metalness: 0.85 })],
    [cloth, new THREE.MeshStandardMaterial({ color: 0x9c1f3c, bumpMap: weave, roughness: 0.8 })],
    [glass, new THREE.MeshStandardMaterial({ color: 0x1b2a5a, emissive: 0x3350a8, emissiveIntensity: 0.55, map: weave, roughness: 0.15 })],
  ];
  const setGeometry = setKinds.map(([pieces]) => mergeGeometries(pieces));
  const sets: THREE.Group[] = [];
  for (let i = 0; i < SLOTS; i += 1) {
    const set = new THREE.Group();
    setKinds.forEach(([, material], k) => {
      const mesh = new THREE.Mesh(setGeometry[k], material);
      mesh.castShadow = k === 0;
      mesh.receiveShadow = k < 3;
      set.add(mesh);
    });
    group.add(set);
    sets.push(set);
  }

  // ---- candles -----------------------------------------------------------------
  const wax = paperTexture(kit);
  const profile = [[0, 0], [1.5, 0], [1.55, 0.25], [1.15, 0.45], [0.92, 0.9], [0.84, 2.6], [0.86, 5.6], [0.95, 6], [0.9, CANDLE_TALL], [0.55, CANDLE_TALL - 0.18], [0, CANDLE_TALL - 0.25]];
  const drips: THREE.BufferGeometry[] = [new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 26)];
  for (let i = 0; i < 11; i += 1) {
    const angle = i * 2.4;
    const long = 0.7 + ((i * 37) % 10) * 0.22;
    drips.push(new THREE.CapsuleGeometry(0.16, long, 4, 8).translate(Math.cos(angle) * 0.86, CANDLE_TALL - 0.35 - long / 2, Math.sin(angle) * 0.86));
    drips.push(new THREE.SphereGeometry(0.23, 8, 8).translate(Math.cos(angle) * 0.88, CANDLE_TALL - 0.4 - long, Math.sin(angle) * 0.88));
  }
  const candleGeometry = mergeGeometries(drips.map((g) => (g.index ? g.toNonIndexed() : g)));
  const wickGeometry = new THREE.CylinderGeometry(0.07, 0.09, 0.6, 6).translate(0, CANDLE_TALL + 0.05, 0);
  const wickMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1210, roughness: 1 });
  const flameGeometry = new THREE.LatheGeometry([[0, 0], [0.3, 0.22], [0.36, 0.5], [0.22, 1], [0.08, 1.45], [0, 1.7]].map(([r, y]) => new THREE.Vector2(r, y)), 14);
  const glow = glowTexture(kit);
  const stripes = warningTexture(kit);
  const candles: CandleParts[][] = [];
  for (const side of [-1, 1]) {
    const colour = side < 0 ? RED : GREEN;
    const waxMaterial = new THREE.MeshStandardMaterial({ color: side < 0 ? 0xb3101c : 0x0c7a3a, map: wax, bumpMap: wax, bumpScale: 0.8, roughness: 0.38, emissive: colour, emissiveIntensity: 0.1 });
    const flameMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(side < 0 ? 0xffa030 : 0xd8ff50).multiplyScalar(2.4), fog: false });
    const haloMaterial = new THREE.SpriteMaterial({ map: glow, color: colour, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const row: CandleParts[] = [];
    for (let i = 0; i < SLOTS; i += 1) {
      const pivot = new THREE.Group();
      const body = new THREE.Mesh(candleGeometry, waxMaterial);
      body.castShadow = true;
      body.receiveShadow = true;
      const flame = new THREE.Mesh(flameGeometry, flameMaterial);
      flame.position.y = CANDLE_TALL + 0.2;
      const halo = new THREE.Sprite(haloMaterial);
      halo.position.y = CANDLE_TALL + 1;
      halo.scale.setScalar(6);
      pivot.add(body, new THREE.Mesh(wickGeometry, wickMaterial), flame, halo);
      group.add(pivot);
      const warningMaterial = new THREE.MeshBasicMaterial({ map: stripes, color: colour, transparent: true, opacity: 0, depthWrite: false });
      const warning = new THREE.Mesh(new THREE.PlaneGeometry(CANDLE_TALL + 1.4, 2), warningMaterial);
      warning.rotation.x = -Math.PI / 2;
      warning.visible = false;
      group.add(warning);
      row.push({ pivot, flame, halo, warning, warningMaterial });
    }
    candles.push(row);
  }

  // ---- moons -------------------------------------------------------------------
  const moonGeometry = moonShape();
  const moonMaterial = moonSurface(kit);
  const faceMaterial = new THREE.MeshStandardMaterial({ color: 0x4a2a14, roughness: 0.8 });
  const faceGeometry = mergeGeometries([
    new THREE.SphereGeometry(0.06, 8, 8).translate(-0.33, 0.14, 0.1),
    new THREE.TorusGeometry(0.13, 0.025, 6, 10, Math.PI * 0.8).rotateZ(Math.PI * 1.1).translate(-0.28, -0.08, 0.09),
  ]);
  const stringGeometry = new THREE.CylinderGeometry(0.018, 0.018, 1, 4).translate(0, 0.5, 0);
  const stringMaterial = new THREE.MeshStandardMaterial({ color: 0xf5e6c8, roughness: 1 });
  const moons: THREE.Group[] = [];
  for (let i = 0; i < MOONS; i += 1) {
    const hung = new THREE.Group();
    const moon = new THREE.Group();
    const body = new THREE.Mesh(moonGeometry, moonMaterial);
    body.castShadow = true;
    moon.add(body, new THREE.Mesh(faceGeometry, faceMaterial));
    const string = new THREE.Mesh(stringGeometry, stringMaterial);
    string.position.y = 0.6;
    string.scale.y = 9;
    hung.add(moon, string);
    hung.visible = false;
    group.add(hung);
    moons.push(hung);
  }

  // ---- light -------------------------------------------------------------------
  const lamps: THREE.PointLight[] = [];
  for (const [side, z] of [[-1, -3], [1, -3], [-1, -24], [1, -24]]) {
    const lamp = new THREE.PointLight(side < 0 ? RED : GREEN, z > -10 ? 80 : 300, 42, 1.7);
    lamp.position.set(side * 6.2, 6.2, z);
    group.add(lamp);
    lamps.push(lamp);
  }

  let course: Course = { moons: [], falls: [] };
  let doomed = new Map<number, number>();
  let gone = 0;
  let shown = SLOTS;
  /** 0 to 1 once the ride is over: how far the candles beside the camera have ducked out of the picture. */
  let ducked = 0;
  const order: number[] = [];

  return {
    group,
    lamplight: 1,
    setCourse(next) {
      course = next;
      doomed = new Map(next.falls.map((fall) => [fall.slot, fall.side]));
    },
    thin(low) {
      shown = low ? SLOTS - 4 : SLOTS;
      sets.forEach((set, i) => { set.visible = i < shown; });
      candles.forEach((row) => row.forEach(({ pivot }, i) => { pivot.visible = i < shown; }));
    },
    hurdle(x, z, tall) {
      let jump = 0;
      const at = gone - z;
      const slot = Math.floor(at / CANDLE_GAP);
      const side = doomed.get(slot);
      if (side !== undefined && x * side > -clearOf(slot)) {
        const near = Math.abs(candleAt(slot) - at) / 3.6;
        if (near < 1) jump = (1 - near * near) * tall;
      }
      return jump;
    },
    update(travelled, time, taken, act, flare, over) {
      gone = travelled;
      ducked = over ? Math.min(1, ducked + 0.06) : 0;
      // From the third act on, the candles that are staying up sway to the music.
      const tipsy = kit.reducedMotion ? 0 : Math.max(0, act - 1) * 0.022;
      floorMap.offset.y = (travelled / FLOOR_TILE) % 1;
      const first = Math.floor(travelled / CANDLE_GAP) - BEHIND;
      for (let i = 0; i < SLOTS; i += 1) {
        const slot = first + i;
        const at = candleAt(slot) - travelled;
        sets[i].position.z = -(at + CANDLE_GAP / 2);
        candles.forEach((row, c) => {
          const side = c === 0 ? -1 : 1;
          const part = row[i];
          const big = candleSize(slot);
          part.pivot.position.set(side * CANDLE_X, 0, -at);
          const duck = Math.max(0.001, Math.min(1, (at + (doomed.get(slot) === side ? 3.5 : 1.5)) / 2.5));
          part.pivot.scale.setScalar(big * (1 + (duck - 1) * ducked));
          // A doomed candle rocks, then goes over towards the middle of the room.
          let angle = Math.sin(time * 7 + slot * 1.3) * tipsy;
          const falls = doomed.get(slot) === side;
          if (falls) {
            angle = 0;
            if (at < FALL_START) {
              const t = Math.min(1, (FALL_START - at) / (FALL_START - FALL_END));
              angle = Math.PI / 2 * t * t;
            } else if (at < ROCK_START) {
              angle = Math.sin(at * 1.3) * 0.09 * ((ROCK_START - at) / (ROCK_START - FALL_START));
            }
          }
          part.pivot.rotation.z = side * angle;
          part.pivot.position.y = falls ? Math.sin(angle) * 0.85 * big : 0;
          const flicker = 1 + Math.sin(time * 11 + slot * 2.1 + c) * 0.1 + Math.sin(time * 17.3 + slot) * 0.06;
          part.flame.scale.set(1 + flare * 0.5, flicker * (1 + flare * 0.9), 1 + flare * 0.5);
          part.flame.rotation.z = -side * angle * 0.8;
          // A flame goes out as it reaches the rug, before it is in the player's eyes.
          part.flame.visible = !falls || at > 2;
          part.halo.scale.setScalar(5.6 + flicker + flare * 4);
          part.warning.visible = i < shown && falls && at < ROCK_START && at > -8;
          if (part.warning.visible) {
            part.warning.position.set(side * (CANDLE_X - ((CANDLE_TALL + 1.4) * big) / 2), 0.03, -at);
            part.warning.scale.setScalar(big);
            part.warningMaterial.opacity = kit.reducedMotion ? 0.7 : 0.55 + 0.35 * Math.sin(time * 14);
          }
        });
      }

      order.length = 0;
      for (let i = 0; i < course.moons.length && order.length < MOONS; i += 1) {
        const ahead = course.moons[i].at - travelled;
        if (ahead > -8 && ahead < 95 && !taken.has(i)) order.push(i);
      }
      moons.forEach((hung, k) => {
        hung.visible = k < order.length;
        if (!hung.visible) return;
        const moon = course.moons[order[k]];
        hung.position.set(moon.x, moon.y, -(moon.at - travelled));
        hung.rotation.z = Math.sin(time * 2.4 + order[k]) * 0.09;
        hung.visible = !over || moon.at - travelled > 1.5;
        // One that got away shrinks as it goes by, or it would fill the view, and swells a little as it comes up.
        const ahead = moon.at - travelled;
        const near = Math.max(0, 1 - Math.abs(ahead - 3) / 6);
        const past = Math.min(1, Math.max(0.001, (ahead + 3.4) / 2.6));
        hung.children[0].scale.setScalar(moon.size * past * (1 + near * 0.12 * Math.sin(time * 13)));
        hung.children[1].visible = past > 0.9;
        hung.children[1].position.y = moon.size * 0.58;
        hung.children[0].rotation.y = Math.sin(time * 2.2 + order[k] * 1.7) * 0.45;
      });

      lamps.forEach((lamp, i) => { lamp.intensity = (i < 2 ? 80 * this.lamplight : 300) * (1 + flare * 0.9) * (1 + Math.sin(time * 9 + i * 2) * 0.05 + Math.sin(time * 15.7 + i) * 0.03); });
    },
  };
}
