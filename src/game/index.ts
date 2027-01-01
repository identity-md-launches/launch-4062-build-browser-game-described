// Rug Rodeo. A cowboy in pyjamas stands on a living room rug, a butler has hold
// of the other end, and it is a long ballroom. Lean to stay on, snatch the paper
// moons, mind the candles. Every six seconds somebody else comes to help him
// pull. Thirty seconds, then a rank.
//
// This file runs the round and moves everything. The rules are in ride.ts, how
// the joke grows is acts.ts and what lies ahead is in course.ts; the room is
// ballroom.ts, the gates signs.ts, the rug rug.ts, the moons on the hat pile.ts,
// the people people.ts, horse.ts and crowd.ts, the words on the view overlay.ts, the sound audio.ts.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { ACTS, ROUND } from './acts';
import { createSound } from './audio';
import { buildBallroom, GREEN, RED } from './ballroom';
import { Confetti } from './confetti';
import { Crowd } from './crowd';
import { Overlay } from './overlay';
import { clamp } from './parts';
import { AIR, Rider } from './people';
import { Pile } from './pile';
import { RANKS, Ride, RUG_HALF, rankAt, type RideEvents } from './ride';
import { Rug, RUG_LONG } from './rug';
import { buildSigns } from './signs';

type Scene = 'attract' | 'ride' | 'fall' | 'win';

/** How long the joke plays before the end screen comes up. */
const FALL_TIME = 1.25;
const WIN_TIME = 1.35;
/** The arm goes out to a moon this many seconds before it arrives, and holds it up this long after. */
const STRETCH = 0.3;
const SNATCHED = 0.16;
/** Less motion: the moment the picture behind the title is stopped at, and the seconds an ending gets to settle. */
const STILL = 6.42;
const SETTLED = 2.5;
const PAPER = [0xffe9a0, 0xffd257, 0xffffff];
const PARTY = [RED, GREEN, 0xffd257, 0xffffff, 0x8fd3f0];

/** What a buck sounds like in print. */
const BUCKS = ['Boing!', 'Hup!', 'Bonk!', 'Wheee!', 'Oof!'];
/** One for each time the tassels hold. */
const SAVES = ['WHOA!', 'SO CLOSE!', 'LAST TASSEL!'];
const WHO_PULLED = [
  'The butler pulled and you forgot to lean back.',
  'The butler and the chef pulled. You did not lean back.',
  'Grandma is stronger than she looks.',
  'You were out-pulled by a horse in a top hat.',
  'The butler got very big and you got very flat.',
];
/** Each act is a different colour. */
const ACT_LIGHT = ['#fff3d0', '#ffb14a', '#ff9ccf', '#ffd23f', '#ff7a5c'];

/** Takes the top off the brightest spots, so that a shiny floor does not glow like a flame. */
const CAP = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(min(c.rgb, vec3(2.6)), 1.0); }',
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1c0f22);
  const haze = new THREE.Fog(0x1c0f22, 32, 118);
  scene.fog = haze;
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
  const crowd = new Crowd(kit);
  const puller = crowd.butler;
  const pile = new Pile(kit);
  const signs = buildSigns(kit);
  const confetti = new Confetti(260);
  // Every hit and every catch throws its own colour of light over the pair of them.
  const burst = new THREE.PointLight(0xffffff, 0, 16, 1.6);
  scene.add(room.group, signs.group, rug.group, rider.group, crowd.group, pile.mesh, confetti.mesh, burst);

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
  let reachSide = 1;
  let landed = false;
  let ended = false;
  let why = '';
  let lastHit = -10;
  /** Seconds the last flash of light has left, and how bright it is. */
  let glow = 0;
  let bright = 0;
  /** The candle flames leap, and settle. */
  let flare = 0;
  /** The lens snaps in on a pull. */
  let punch = 0;
  let baseFov = 50;
  let bucks = 0;
  /** The quality setting the scene is built for just now. */
  let built = '';
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  const composed = new THREE.Vector2();
  /** Seconds the last moon is still held up for. */
  let snatched = 0;
  /** The picture behind the title is standing still. */
  let posed = false;
  let rank = 0;
  const reachAt = new THREE.Vector3();

  const jolt = (amount: number): void => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };
  const shout = (text: string, at: THREE.Vector3, colour?: string, size?: number): void => overlay.pop(text, at, camera, colour, size);

  /** Shadows, scraps and the length of the hall follow the player's quality setting, which can change between rounds. */
  const fit = (): void => {
    if (built === kit.quality) return;
    built = kit.quality;
    const size = built === 'high' ? 2048 : 1024;
    key.shadow.mapSize.set(size, size);
    key.shadow.map?.dispose();
    key.shadow.map = null;
    confetti.limit = built === 'low' ? 90 : built === 'medium' ? 180 : 260;
    room.thin(built === 'low');
    haze.near = built === 'low' ? 22 : 32;
    haze.far = built === 'low' ? 70 : 118;
    composer?.passes.forEach((pass) => pass.dispose());
    composer?.dispose();
    composer = null;
  };
  /** Light from a place, gone in a third of a second. Less motion: a faint glow and no leap of the candles. */
  const flash = (at: THREE.Vector3, colour: THREE.ColorRepresentation, power: number, leap = 0): void => {
    // Up and towards the camera: any closer and it would bleach whoever is standing there.
    burst.position.set(at.x, Math.max(2.6, at.y + 1.6), at.z + 2.4);
    burst.color.set(colour);
    bright = Math.min(48, power * 0.42) * (kit.reducedMotion ? 0.2 : 1);
    glow = 0.34;
    if (!kit.reducedMotion) flare = Math.max(flare, leap);
  };

  const events: RideEvents = {
    act(index) {
      const { caption } = ACTS[index];
      overlay.shout(caption, ACT_LIGHT[index], 4, 1.5);
      sound.play('act', index);
      if (index === 3) sound.play('horse');
      jolt(0.3);
      spot.set(ride.rugX, 5, -7);
      flash(spot, ACT_LIGHT[index], 260, 1);
      confetti.burst(spot, 40, 8, 0.26, PARTY);
    },
    saved(side) {
      sound.play('boing');
      jolt(0.22);
      overlay.shout(SAVES[(ride.saves - 1) % SAVES.length], '#ffe07a', 2, 0.8);
      spot.copy(rider.at);
      flash(spot, 0xffd23f, 60);
      spot.x += side * 0.5;
      spot.y = 0.8;
      confetti.burst(spot, 22, 5, 0.2, [0xf3dc9a, 0xa81c2e]);
      pile.drop(3);
    },
    count(seconds) {
      overlay.shout(`${seconds}!`, '#ffd23f', 5, 0.8);
      sound.play('count', 3 - seconds);
      flare = kit.reducedMotion ? 0 : Math.max(flare, 0.7);
    },
    windup() { sound.play('creak'); },
    pull(to) {
      sound.play('yoink');
      if (ride.act > 2) sound.play('horse');
      jolt(0.3 + ride.act * 0.06);
      punch = kit.reducedMotion ? 0 : 1;
      spot.copy(puller.over);
      spot.x += to * 1.1;
      flash(spot, 0xff6a3c, 90 + ride.act * 24, 0.4 + ride.act * 0.12);
      confetti.burst(spot, 6 + ride.act * 5, 5, 0.2, [0xf3dc9a, 0xffffff]);
      overlay.shout(ACTS[ride.act].yoink, '#ff7a5c', 1, 0.95);
    },
    held(points) {
      sound.play('held');
      spot.copy(rider.at);
      spot.y += 1.9;
      flash(spot, 0x9dffb0, 40);
      shout(`Still on! +${points}`, spot, '#9dffb0', 0.8);
    },
    buck() {
      sound.play('buck', bucks);
      jolt(0.12);
      // Printed at the tassels, and dropped as the rug goes on.
      rug.group.localToWorld(spot.set(bucks % 2 ? 0.9 : -0.9, 0.1, RUG_LONG / 2 + 0.3));
      confetti.burst(spot, 4, 2.4, 0.12, [0xcbb49a, 0xf3dc9a]);
      overlay.pop(BUCKS[bucks % BUCKS.length], spot, camera, '#fff3d0', 0.62, -30);
      bucks += 1;
    },
    moon(index, points) {
      sound.play('moon', ride.combo);
      const moon = ride.course.moons[index];
      spot.set(moon.x, moon.y, -(moon.at - ride.travelled));
      confetti.burst(spot, 10 + ride.act * 4, 3.4 + ride.act * 0.5, 0.16 * moon.size, PAPER);
      flash(spot, 0xffd257, 70 + ride.combo * 14);
      pile.add();
      reachAt.copy(spot);
      reachSide = moon.x < ride.riderX ? -1 : 1;
      snatched = SNATCHED;
      shout(`+${points}`, spot, '#ffe07a', 0.85 + ride.combo * 0.07 + ride.act * 0.08);
      if (ride.combo === 5 && ride.run === 5) overlay.shout('MOON GREEDY!', '#ffe07a', 1, 0.8);
    },
    toppled(side) {
      sound.play('topple');
      jolt(0.14);
      spot.set(side * 3.4, 3.4, -30);
      shout('TIMBER!', spot, side < 0 ? '#ff8a78' : '#8dffae', 1.15);
      // Wax everywhere.
      spot.set(side * 1.5, 0.6, -30);
      confetti.burst(spot, 22, 8, 0.6, [side < 0 ? RED : GREEN]);
      if (!kit.reducedMotion) flare = Math.max(flare, 0.5);
    },
    bumped(from) {
      sound.play('splat');
      jolt(0.5);
      lastHit = ride.time;
      spot.set(ride.rugX, 0.8, -1.2);
      confetti.burst(spot, 34, 6, 0.24, [from < 0 ? RED : GREEN]);
      flash(spot, from < 0 ? RED : GREEN, 170, 0.6);
      pile.drop(5);
      overlay.shout('WAXED!', from < 0 ? '#ff8a78' : '#8dffae', 3, 0.9);
    },
    fell(to) {
      now = 'fall';
      since = 0;
      landed = false;
      punch = 0;
      pile.drop(99);
      flash(rider.at, 0xff4a2c, 150, 1);
      overlay.shout('OFF YOU GO!', '#ff9a5c', 6, AIR);
      if (ride.time - lastHit < 1.1) why = 'A candle the size of a lamppost got you.';
      else if (ride.pullPhase === 'pull' && ride.pullSide === to) why = WHO_PULLED[ride.act];
      else why = 'You ran out of rug. The butler sends his regards.';
      sound.play('fall');
    },
    lasted() {
      now = 'win';
      since = 0;
      why = 'Thirty seconds. The butler, the chef, grandma and the horse all need a lie down.';
      overlay.shout('YEE-HAW!', '#ffd23f', 6, WIN_TIME);
      // Lit from well over his head: this is the picture of the winner.
      spot.set(ride.rugX, 6, 3);
      flash(spot, 0xffd257, 150, 1);
      sound.play('win');
      spot.set(ride.rugX, 4.6, -1.5);
      confetti.burst(spot, 110, 9, 0.26, PARTY);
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
    const act = now === 'attract' ? 0 : ride.act;
    // The later the act, the higher a buck throws the rug, and it jumps the candles it hits.
    const buck = 0.42 + act * 0.16;
    const bump = now === 'ride' ? room.hurdle(ride.rugX, 0.4, 1.5) : 0;
    rug.set({
      x: ride.rugX,
      z: -heave * 0.35 - gone * 4.6,
      yaw: -pullerX * 0.14 - ride.rugSpeed * 0.025 * eased,
      roll: clamp(-ride.shove * 0.075 - ride.lean * 0.13, -0.5, 0.5) * eased * (1 - gone),
      pitch: (wave + ride.kick * (0.1 + act * 0.02) * calm - heave * 0.08) * (1 - gone) + gone * 0.55,
      lift: 0.52 + bump + ride.kick * buck * calm * eased + Math.sin(time * 4.3) * 0.05 * eased + gone * 0.75 - (now === 'win' ? Math.min(0.35, since * 0.7) : 0),
      snap: riding && ride.pullPhase === 'pull' ? ride.pullAt : 0,
      ripple: ((0.055 + ride.heat * 0.05 + heave * 0.05) * eased + 0.012) * (1 + gone * 0.7),
      time,
    });
    crowd.update(dt, rug, {
      how: now === 'fall' ? 'gloat' : now === 'win' ? 'flop' : 'pull',
      act, since,
      x: ride.rugX + pullerX,
      z: -(RUG_LONG / 2 + 1.45) - heave * 0.8 - gone * 4.6 - (now === 'win' ? Math.min(1.4, since * 2.4) : 0),
      windup, heave, side: ride.pullSide,
      hurry: now === 'win' ? 0 : now === 'fall' ? 9 : 11 + ride.heat * 9,
      time,
    }, room.hurdle);
    // The arm goes out by itself to a moon the rider has leaned near enough to, and is there as it arrives.
    snatched = Math.max(0, snatched - dt);
    let reaching = snatched > 0 && now === 'ride';
    if (now === 'ride' && !reaching) {
      const next = ride.course.moons.find((moon, i) => !ride.taken.has(i) && moon.at > ride.travelled);
      if (next && next.at - ride.travelled < ride.speed * STRETCH && ride.inReach(next)) {
        reaching = true;
        reachSide = next.x < ride.riderX ? -1 : 1;
        reachAt.set(next.x, next.y, -(next.at - ride.travelled));
      }
    }
    rider.update(dt, rug, {
      how: now === 'fall' || now === 'win' ? now : 'ride',
      since,
      across: clamp(ride.slip, -1, 1) * RUG_HALF * 0.8,
      lean: ride.lean * eased, slipSpeed: ride.slipSpeed * eased,
      panic: now === 'win' ? 0 : clamp((Math.abs(ride.slip) - 0.3) / 0.5, heave * 0.35, 1),
      reachSide, reachFor: reaching ? reachAt : null,
      side: Math.sign(ride.slip) || 1, kick: ride.kick, time,
    });
    pile.update(dt, rider.crown, drift, time);
    flare = Math.max(0, flare - dt * 2.2);
    glow = Math.max(0, glow - dt);
    burst.intensity = bright * (glow / 0.34);
    room.lamplight = now === 'attract' ? 0.4 : 1;
    signs.update(travelled, time, Math.max(flare, now === 'win' ? 1 : 0), kit.reducedMotion);
    room.update(travelled, time, ride.taken, act, flare, now === 'fall' || now === 'win');
    confetti.update(dt, drift);
  };

  /** The camera rides behind, a little to one side so the butler's face shows past the hat. */
  const look = (dt: number, cut: boolean): void => {
    const upright = camera.aspect < 0.8;
    if (now === 'attract') {
      const turn = 0.72 + (kit.reducedMotion ? 0 : Math.sin(time * 0.25) * 0.2);
      // The card stands on the left of a wide view and in the middle of a narrow one: keep the pair clear of it.
      const side = kit.hud.layout().shape === 'short';
      const aside = upright ? 0 : side ? 5.3 : 3.6;
      const back = upright ? 9.8 : side ? 10 : 9;
      eyeGoal.set(ride.rugX + Math.sin(turn) * back, 3, -1.4 + Math.cos(turn) * back);
      aimGoal.set(ride.rugX - Math.cos(turn) * aside, upright ? -3.5 : 1.3, -1.4 + Math.sin(turn) * aside);
    } else if (now === 'fall' || now === 'win') {
      // The same for the end card: whoever is on the floor lies to its right, or above it on a phone.
      const back = upright ? (now === 'fall' ? 10 : ended ? 16.5 : 13) : now === 'fall' ? 6.4 : 8;
      const half = Math.tan(THREE.MathUtils.degToRad(baseFov / 2)) * camera.aspect * back;
      const x = rider.at.x - (upright ? -0.4 : half * 0.52);
      eyeGoal.set(x, 3, 1.2 + back);
      aimGoal.set(x, upright ? (ended ? 3 - back * (now === 'fall' ? 0.84 : 0.7) : 1.6) : now === 'fall' ? 0.5 : 0.9, 1.2);
    } else {
      // Up and back as the crowd grows, to keep them all in the picture.
      const crew = ride.act + (ride.act > 3 ? 1 : 0);
      eyeGoal.set(ride.rugX * 0.76 + (upright ? 1.1 : 2), (upright ? 5.9 : 5.3) + crew * 0.32, (upright ? 8.4 : 7.9) + crew * 0.34);
      aimGoal.set(ride.rugX * 0.84 - 0.1, (upright ? 1.3 : 1.55) + crew * 0.1, -4.4);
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
    punch = Math.max(0, punch - dt * 3.4);
    const fov = baseFov * (1 - punch * 0.07);
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.lookAt(aim);
    fill.position.copy(eye);
    fill.target.position.set(ride.rugX, 1, -2);
    fill.intensity = now === 'ride' ? 1.1 : 1.7;
    if (now === 'ride' && !kit.reducedMotion) camera.rotateZ(-ride.lean * 0.035);
    camera.updateMatrixWorld();
  };

  /** No catch yet is no streak. */
  const streak = (moons: number): string => (moons === 0 ? '0' : `x${moons}`);

  const readouts = (): void => {
    kit.hud.counter('score', 'Score', ride.score.toLocaleString('en-US'));
    kit.hud.counter('combo', 'Moon streak', streak(ride.combo));
    kit.hud.counter('time', 'Seconds left', String(Math.ceil(Math.max(0, ROUND - ride.time))));
    const reached = rankAt(ride.score);
    if (reached > rank) {
      rank = reached;
      kit.hud.say(`Rank up: ${RANKS[rank][1]}`, 1.8);
      if (now === 'ride') {
        sound.play('rank');
        pile.cheer();
        confetti.burst(rider.crown, 18, 5, 0.2, [0xffd257, 0xffffff]);
      }
    }
    kit.hud.meter('grip', 'Grip', now === 'fall' ? 0 : 1 - Math.min(1, Math.abs(ride.slip)));
  };

  const finish = (): void => {
    ended = true;
    const won = now === 'win';
    overlay.clear();
    kit.end({
      won,
      title: RANKS[rankAt(ride.score)][1],
      reason: why,
      results: [
        { label: 'Time on the rug', value: `${Math.min(ROUND, ride.time).toFixed(1)} s` },
        { label: 'Paper moons', value: String(ride.moons) },
        { label: 'Best streak', value: streak(ride.bestCombo) },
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
      if (!ended) overlay.shout('RUG BURN!', '#ff9a5c', 7, 1);
      flash(spot, 0xffb27a, 90);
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

  /** The same rider stopped in the middle of a heave, once everybody has had time to get into place. */
  const pose = (): void => {
    posed = true;
    time = STILL;
    for (let i = 0; i < 12; i += 1) { showOff(0); show(1 / 20); }
  };

  const newRide = (falls: boolean): void => {
    ride = new Ride(Math.random, events);
    room.setCourse(falls ? ride.course : { moons: ride.course.moons, falls: [] });
    travelled = 0;
    confetti.clear();
    crowd.reset();
    pile.clear();
    snatched = 0;
    posed = false;
    glow = 0;
    flare = 0;
    punch = 0;
    rank = 0;
  };

  fit();
  newRide(false);
  show(0);
  look(0, true);

  return {
    scene,
    camera,

    start() {
      fit();
      bucks = 0;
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
      overlay.shout(ACTS[0].caption, ACT_LIGHT[0], 1, 1.3);
    },

    update(dt: number, input: InputState) {
      time += dt;
      if (now === 'ride') {
        // Keys, stick or the left thumb lean; so does sliding the mouse or the right thumb.
        mouseLean = clamp(mouseLean + input.look.x * 3.2, -1, 1) * Math.exp(-dt * 2.6);
        const steer = clamp(input.move.x + mouseLean, -1, 1);
        if (Math.abs(steer) > 0.3) leaned += dt;
        if (leaned > 0.5 || ride.time > 4) lesson = Math.max(0, lesson - dt * 3);
        ride.step(dt, steer);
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
      sound.update(dt, riding, ride.heat, riding ? clamp((edge - 0.4) / 0.6, 0, 1) : 0, ride.act);
      if (!ended && ((now === 'fall' && since > FALL_TIME) || (now === 'win' && since > WIN_TIME))) finish();
    },

    idle(dt: number) {
      if (now === 'ride') { newRide(false); now = 'attract'; }
      // Less motion: the title stands still from the start, an ending once it has played out. The music goes on.
      if (kit.reducedMotion && (now === 'attract' || since > SETTLED)) {
        if (now === 'attract' && !posed) pose();
        look(now === 'attract' ? 1 : dt, now === 'attract');
      } else {
        posed = false;
        time += dt;
        if (now === 'attract') showOff(dt); else after(dt);
        show(dt);
        look(dt, false);
      }
      sound.update(dt, false, 0, 0, 0);
    },

    snapshot() {
      return {
        score: ride.score,
        progress: Math.min(1, ride.time / ROUND),
        health: now === 'fall' ? 0 : clamp(1 - Math.abs(ride.slip), 0.01, 1),
        stats: {
          speed: ride.speed, lean: ride.lean, slip: ride.slip, rugX: ride.rugX,
          combo: ride.combo, act: ride.act + 1, moons: ride.moons, moonsOnHat: pile.size, pullsHeld: ride.pullsHeld,
          candlesHit: ride.bumps, secondsLeft: Math.max(0, ROUND - ride.time), roundSeconds: ROUND,
        },
      };
    },

    /** Flames, bulbs and flashes glow. Low quality draws the scene straight to the view. */
    render(renderer: THREE.WebGLRenderer) {
      fit();
      if (kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(sized);
      if (!composer) {
        const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 2 });
        composer = new EffectComposer(renderer, target);
        composer.setPixelRatio(1);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new ShaderPass(CAP));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.2, 0.15, 1.5));
        composer.addPass(new OutputPass());
        composed.set(0, 0);
      }
      if (!composed.equals(sized)) { composed.copy(sized); composer.setSize(sized.x, sized.y); }
      composer.render();
    },

    resize(width: number, height: number) {
      // A narrow view keeps its width: the whole rug and the butler stay in sight on an upright phone.
      const across = Math.tan(THREE.MathUtils.degToRad(23));
      const wanted = THREE.MathUtils.radToDeg(2 * Math.atan(across / (width / Math.max(1, height))));
      baseFov = clamp(wanted, 50, 74);
      camera.fov = baseFov;
      camera.updateProjectionMatrix();
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Rug Rodeo',
  tagline: 'Hold your horses. And the rug.',
  briefing: 'The butler wants his rug back and you are standing on it. Lean to stay on for 30 seconds, lean under the paper moons to grab them, and keep clear of the falling candles.',
  theme: { accent: '#e5383b', ink: '#fff3d0', surface: '#2a1230' },
  actions: {},
  setup,
};
