// Rug Rodeo. A cowboy in pyjamas stands on a living room rug, a butler has hold
// of the other end, and it is a long ballroom. Lean to stay on, snatch the paper
// moons, mind the candles. Thirty seconds, then a rank.
//
// This file runs the round and moves everything. The rules are in ride.ts and
// what lies ahead is in course.ts; the room is ballroom.ts, the rug rug.ts, the
// two people people.ts, the words on the view overlay.ts, the sound audio.ts.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { buildBallroom, GREEN, RED } from './ballroom';
import { Confetti } from './confetti';
import { Overlay } from './overlay';
import { AIR, Puller, Rider } from './people';
import { Ride, ROUND, RUG_HALF, rankFor, type RideEvents } from './ride';
import { Rug, RUG_LONG } from './rug';

type Scene = 'attract' | 'ride' | 'fall' | 'win';

/** How long the joke plays before the end screen comes up. */
const FALL_TIME = 1.25;
const WIN_TIME = 1.35;
const PAPER = [0xffe9a0, 0xffd257, 0xffffff];
const PARTY = [RED, GREEN, 0xffd257, 0xffffff, 0x8fd3f0];

const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1c0f22);
  scene.fog = new THREE.Fog(0x1c0f22, 32, 118);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  scene.environment = generator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.32;
  generator.dispose();

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 160);

  // A warm light from the chandeliers above, which is what casts the shadows.
  const key = new THREE.DirectionalLight(0xffe2b8, 2.5);
  key.position.set(3, 13, 5);
  key.target.position.set(0, 0, -5);
  key.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.camera.left = -13;
  key.shadow.camera.right = 13;
  key.shadow.camera.top = 26;
  key.shadow.camera.bottom = -12;
  key.shadow.camera.far = 50;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key, key.target, new THREE.HemisphereLight(0xffc9d8, 0x3a1430, 0.5));

  // A soft light from the camera, so faces keep their own colour between the red candles and the green.
  const fill = new THREE.DirectionalLight(0xfff0dc, 0.9);
  scene.add(fill, fill.target);

  const room = buildBallroom(kit);
  const rug = new Rug(kit);
  const rider = new Rider(kit);
  const puller = new Puller(kit);
  const confetti = new Confetti(kit.quality === 'low' ? 90 : 220);
  scene.add(room.group, rug.group, rider.group, puller.group, confetti.mesh);

  const overlay = new Overlay(kit.hud.canvas);
  const sound = createSound(kit);
  const spot = new THREE.Vector3();
  const eye = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const eyeGoal = new THREE.Vector3();
  const aimGoal = new THREE.Vector3();

  let now: Scene = 'attract';
  let time = 0;
  /** Seconds since the fall or the win. */
  let since = 0;
  let travelled = 0;
  let drift = 0;
  let mouseLean = 0;
  let lesson = 0;
  let leaned = 0;
  let shake = 0;
  let pullerX = 0;
  let lungeSide = 1;
  let landed = false;
  let ended = false;
  let why = '';
  let lastHit = -10;

  const jolt = (amount: number): void => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };
  const shout = (text: string, at: THREE.Vector3, colour?: string, size?: number): void => overlay.pop(text, at, camera, colour, size);

  const events: RideEvents = {
    windup() { sound.play('creak'); },
    pull(to) {
      sound.play('yoink');
      jolt(0.32);
      spot.copy(puller.over);
      spot.x += to * 1.1;
      shout('YOINK!', spot, '#ff7a5c', 1.35);
    },
    held(points) {
      sound.play('held');
      spot.copy(rider.at);
      spot.y += 1.9;
      shout(`Still on! +${points}`, spot, '#9dffb0', 0.8);
    },
    buck() { sound.play('buck'); jolt(0.09); },
    moon(index, points) {
      sound.play('moon', ride.combo);
      const moon = ride.course.moons[index];
      spot.set(moon.x, moon.y, -(moon.at - ride.travelled));
      confetti.burst(spot, 14, 3.4, 0.16, PAPER);
      if (moon.x !== ride.riderX) lungeSide = Math.sign(moon.x - ride.riderX);
      shout(`+${points}`, spot, '#ffe07a', 0.85 + ride.combo * 0.07);
    },
    toppled() { sound.play('topple'); jolt(0.14); },
    bumped(from) {
      sound.play('splat');
      jolt(0.5);
      lastHit = ride.time;
      spot.set(ride.rugX, 0.8, -1.2);
      confetti.burst(spot, 34, 6, 0.24, [from < 0 ? RED : GREEN]);
      spot.y = 3.4;
      shout('WAXED!', spot, from < 0 ? '#ff8a78' : '#8dffae', 1.3);
    },
    lunge() {
      sound.play('swipe');
      // Reach for whichever moon is nearest, or the way the player leans.
      const next = ride.course.moons.find((moon, i) => !ride.taken.has(i) && moon.at > ride.travelled - 0.5);
      const way = next ? next.x - ride.riderX : ride.lean;
      lungeSide = way < 0 ? -1 : 1;
    },
    fell(to) {
      now = 'fall';
      since = 0;
      landed = false;
      if (ride.time - lastHit < 1.1) why = 'A candle the size of a lamppost got you.';
      else if (ride.pullPhase === 'pull' && ride.pullSide === to) why = 'The butler pulled and you forgot to lean back.';
      else why = 'You ran out of rug. The butler sends his regards.';
      sound.play('fall');
    },
    lasted() {
      now = 'win';
      since = 0;
      why = 'Thirty seconds. The butler needs a lie down.';
      sound.play('win');
      spot.set(ride.rugX, 2.4, -0.5);
      confetti.burst(spot, 80, 8, 0.24, PARTY);
    },
  };
  let ride = new Ride(Math.random, events);

  /** Put everything where the ride says it is. */
  const show = (dt: number): void => {
    const riding = now === 'ride' || now === 'attract';
    const windup = riding && ride.pullPhase === 'windup' ? ride.pullAt : 0;
    const heave = riding && ride.pullPhase === 'pull' ? Math.sin(Math.min(1, ride.pullAt * 1.15) * Math.PI) : 0;
    const gone = now === 'fall' ? 1 - Math.exp(-since * 4) : 0;
    const eased = now === 'win' ? Math.max(0, 1 - since * 2) : 1;
    const calm = kit.reducedMotion ? 0.5 : 1;

    pullerX += (ride.pullSide * (windup * 0.5 + heave * 1.5) - pullerX) * Math.min(1, dt * 14);
    const wave = Math.sin(time * 5.1) * 0.05 * eased;
    rug.set({
      x: ride.rugX,
      z: -heave * 0.35 - gone * 4.6,
      yaw: -pullerX * 0.14 - ride.rugSpeed * 0.025 * eased,
      roll: clamp(-ride.shove * 0.075 - ride.lean * 0.13, -0.5, 0.5) * eased * (1 - gone),
      pitch: (wave + ride.kick * 0.1 * calm - heave * 0.08) * (1 - gone) + gone * 0.55,
      lift: 0.52 + ride.kick * 0.42 * calm * eased + Math.sin(time * 4.3) * 0.05 * eased + gone * 0.75 - (now === 'win' ? Math.min(0.35, since * 0.7) : 0),
      ripple: ((0.055 + ride.heat * 0.05 + heave * 0.05) * eased + 0.012) * (1 + gone * 0.7),
      time,
    });
    puller.update(dt, rug, {
      how: now === 'fall' ? 'gloat' : now === 'win' ? 'flop' : 'pull',
      since,
      x: ride.rugX + pullerX,
      z: -(RUG_LONG / 2 + 1.45) - heave * 0.8 - gone * 4.6 - (now === 'win' ? Math.min(1.4, since * 2.4) : 0),
      windup, heave, side: ride.pullSide,
      hurry: now === 'win' ? 0 : now === 'fall' ? 9 : 11 + ride.heat * 7,
      time,
    });
    rider.update(dt, rug, {
      how: now === 'fall' || now === 'win' ? now : 'ride',
      since,
      across: clamp(ride.slip, -1, 1) * RUG_HALF * 0.8,
      lean: ride.lean * eased, slipSpeed: ride.slipSpeed * eased,
      panic: now === 'win' ? 0 : clamp((Math.abs(ride.slip) - 0.3) / 0.5, heave * 0.35, 1),
      lunge: ride.lungeLeft > 0 ? 1 : 0, lungeSide,
      side: Math.sign(ride.slip) || 1, kick: ride.kick, time,
    });
    room.update(travelled, time, ride.taken);
    confetti.update(dt, drift);
  };

  /** The camera rides behind, a little to one side so the butler's face shows past the hat. */
  const look = (dt: number, cut: boolean): void => {
    const upright = camera.aspect < 0.8;
    if (now === 'attract') {
      const turn = 0.9 + (kit.reducedMotion ? 0 : Math.sin(time * 0.25) * 0.35);
      // The card stands on the left of a wide view and in the middle of a narrow one: keep the pair clear of it.
      const aside = upright ? 0 : 3.6;
      const back = upright ? 9.8 : 9;
      eyeGoal.set(ride.rugX + Math.sin(turn) * back, 3, -1.4 + Math.cos(turn) * back);
      aimGoal.set(ride.rugX - Math.cos(turn) * aside, upright ? -3.5 : 1.3, -1.4 + Math.sin(turn) * aside);
    } else if (now === 'fall' || now === 'win') {
      // The same for the end card: whoever is on the floor lies to its right, or above it on a phone.
      const back = now === 'fall' ? 6.4 : 8;
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect * back;
      const x = rider.at.x - (upright ? -0.4 : half * 0.52);
      eyeGoal.set(x, upright ? 2.3 : 3, 1.2 + back);
      aimGoal.set(x, upright ? 2.3 - back * 0.9 : now === 'fall' ? 0.5 : 0.9, 1.2);
    } else {
      eyeGoal.set(ride.rugX * 0.76 + (upright ? 1.1 : 2), upright ? 5.9 : 5.1, upright ? 8.4 : 6.9);
      aimGoal.set(ride.rugX * 0.84 - 0.1, upright ? 1.3 : 1.55, -4.4);
    }
    const follow = cut ? 1 : 1 - Math.exp(-dt * (now === 'ride' ? 7 : 3.2));
    eye.lerp(eyeGoal, follow);
    aim.lerp(aimGoal, follow);
    camera.position.copy(eye);
    shake = Math.max(0, shake - dt * 1.1);
    if (shake > 0) {
      camera.position.x += Math.sin(time * 71) * shake * 0.35;
      camera.position.y += Math.sin(time * 83) * shake * 0.3;
    }
    camera.lookAt(aim);
    fill.position.copy(eye);
    fill.target.position.set(ride.rugX, 1, -2);
    if (now === 'ride' && !kit.reducedMotion) camera.rotateZ(-ride.lean * 0.035);
    camera.updateMatrixWorld();
  };

  const readouts = (): void => {
    kit.hud.counter('score', 'Score', ride.score.toLocaleString('en-US'));
    kit.hud.counter('combo', 'Moon streak', `x${Math.max(1, ride.combo)}`);
    kit.hud.counter('time', 'Seconds left', String(Math.ceil(Math.max(0, ROUND - ride.time))));
    kit.hud.meter('grip', 'Grip', now === 'fall' ? 0 : 1 - Math.min(1, Math.abs(ride.slip)));
  };

  const finish = (): void => {
    ended = true;
    const won = now === 'win';
    overlay.clear();
    kit.end({
      won,
      title: rankFor(ride.score, won),
      reason: why,
      results: [
        { label: 'Time on the rug', value: `${Math.min(ROUND, ride.time).toFixed(1)} s` },
        { label: 'Paper moons', value: String(ride.moons) },
        { label: 'Best streak', value: `x${Math.max(1, ride.bestCombo)}` },
        { label: 'Pulls held', value: String(ride.pullsHeld) },
      ],
    });
  };

  /** What goes on after the ride is over, on the way to the end screen and behind it. */
  const after = (dt: number): void => {
    since += dt;
    drift = ride.speed * Math.max(0, 1 - since * (now === 'fall' ? 1.15 : 0.9));
    travelled += drift * dt;
    ride.kick = Math.max(0, ride.kick - dt * 3);
    if (now === 'fall' && !landed && since > AIR) {
      landed = true;
      sound.play('thud');
      jolt(0.45);
      spot.copy(rider.at);
      confetti.burst(spot, 26, 4, 0.2, [0xcbb49a, 0x9c8770]);
      spot.y += 1.4;
      if (!ended) shout('RUG BURN!', spot, '#ff9a5c', 1.4);
    }
    if (now === 'win' && !kit.reducedMotion && since < 5 && Math.random() < dt * 5) {
      spot.set(ride.rugX + (Math.random() - 0.5) * 8, 4 + Math.random() * 2, -2 - Math.random() * 5);
      confetti.burst(spot, 12, 3, 0.22, PARTY);
    }
  };

  /** Behind the title: a rider who never falls, leaning this way and that while the butler heaves. */
  const showOff = (dt: number): void => {
    const beat = time % 3.4;
    ride.pullPhase = beat < 2.3 ? 'rest' : beat < 2.85 ? 'windup' : 'pull';
    ride.pullAt = beat < 2.3 ? 0 : beat < 2.85 ? (beat - 2.3) / 0.55 : (beat - 2.85) / 0.55;
    if (beat < 2.2) ride.pullSide = Math.floor(time / 3.4) % 2 ? 1 : -1;
    ride.lean = Math.sin(time * 1.7) * 0.5;
    ride.slip = Math.sin(time * 1.7 + 2.6) * 0.62;
    ride.kick = Math.max(0, 1 - (time % 0.7) * 3);
    ride.shove = Math.sin(time * 2.3) * 1.5;
    drift = 9;
    travelled = (travelled + drift * dt) % 400;
  };

  const newRide = (falls: boolean): void => {
    ride = new Ride(Math.random, events);
    room.setCourse(falls ? ride.course : { moons: ride.course.moons, falls: [] });
    travelled = 0;
    confetti.clear();
  };

  newRide(false);
  show(0);
  look(0, true);

  return {
    scene,
    camera,

    start() {
      newRide(true);
      overlay.clear();
      now = 'ride';
      since = 0;
      mouseLean = 0;
      lesson = 1;
      leaned = 0;
      shake = 0;
      pullerX = 0;
      ended = false;
      landed = false;
      lastHit = -10;
      kit.hud.objective('Stay on the rug');
      readouts();
      show(0);
      look(0, true);
      sound.play('go');
    },

    update(dt: number, input: InputState) {
      time += dt;
      if (now === 'ride') {
        // Keys, stick or the left thumb lean; so does sliding the mouse or the right thumb.
        mouseLean = clamp(mouseLean + input.look.x * 3.2, -1, 1) * Math.exp(-dt * 2.6);
        const steer = clamp(input.move.x + mouseLean, -1, 1);
        if (Math.abs(steer) > 0.3) leaned += dt;
        if (leaned > 0.5 || ride.time > 4) lesson = Math.max(0, lesson - dt * 3);
        ride.step(dt, steer, input.pressed('jump') || input.pressed('primary'));
        travelled = ride.travelled;
        drift = ride.speed;
      } else {
        after(dt);
      }
      show(dt);
      look(dt, false);
      readouts();
      const riding = now === 'ride';
      const edge = Math.abs(ride.slip);
      // Which way out of trouble: away from the edge, or against the pull that is coming.
      const slipping = edge > 0.42;
      const pulling = ride.pullPhase !== 'rest' && ride.heat < 0.5;
      overlay.draw(dt, {
        layout: kit.hud.layout(), camera, rider: rider.at,
        lean: slipping ? -Math.sign(ride.slip) : -ride.pullSide,
        urgency: !riding ? 0 : slipping ? clamp(0.45 + (edge - 0.42) * 1.4, 0, 1) : pulling ? 0.7 : 0,
        lesson: riding ? lesson : 0,
        device: input.device,
        windup: riding && ride.pullPhase === 'windup' ? 0.3 + ride.pullAt * 0.7 : 0,
        puller: puller.over, steady: kit.reducedMotion, time,
      });
      sound.update(dt, riding, ride.heat, riding ? clamp((edge - 0.4) / 0.6, 0, 1) : 0);
      if (!ended && ((now === 'fall' && since > FALL_TIME) || (now === 'win' && since > WIN_TIME))) finish();
    },

    idle(dt: number) {
      time += dt;
      if (now === 'ride') { newRide(false); now = 'attract'; }
      if (now === 'attract') showOff(dt); else after(dt);
      show(dt);
      look(dt, false);
      sound.update(dt, false, 0, 0);
    },

    snapshot() {
      return {
        score: ride.score,
        progress: Math.min(1, ride.time / ROUND),
        health: now === 'fall' ? 0 : clamp(1 - Math.abs(ride.slip), 0.01, 1),
        stats: {
          speed: ride.speed, lean: ride.lean, slip: ride.slip, rugX: ride.rugX,
          combo: ride.combo, moons: ride.moons, pullsHeld: ride.pullsHeld,
          candlesHit: ride.bumps, secondsLeft: Math.max(0, ROUND - ride.time), roundSeconds: ROUND,
        },
      };
    },

    resize(width: number, height: number) {
      // A narrow view keeps its width: the whole rug and the butler stay in sight on an upright phone.
      const across = Math.tan(THREE.MathUtils.degToRad(23));
      const wanted = THREE.MathUtils.radToDeg(2 * Math.atan(across / (width / Math.max(1, height))));
      camera.fov = clamp(wanted, 50, 74);
      camera.updateProjectionMatrix();
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Rug Rodeo',
  tagline: 'Hold your horses. And the rug.',
  briefing: 'The butler wants his rug back and you are standing on it. Lean to stay on for 30 seconds, grab the paper moons, and keep clear of the falling candles.',
  theme: { accent: '#e5383b', ink: '#fff3d0', surface: '#2a1230' },
  actions: { jump: 'Grab' },
  setup,
};
