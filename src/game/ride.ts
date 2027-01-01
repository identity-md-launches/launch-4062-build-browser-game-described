// The rules of the ride, with nothing drawn here: how the rider slides about on
// the rug, when the rug is pulled, what is worth points and what a score is
// called. Everything is a number, so a run can be played without a picture.
import { actAt, distanceAt, ROUND, speedAt, START_SPEED } from './acts';
import { candleAt, clearOf, makeCourse, type Course } from './course';

/** How far left and right the rug can go from the middle of the room. */
export const RUG_REACH = 4.2;
/** Half the width of the rug: a slip of 1 puts the rider's feet on its edge. */
export const RUG_HALF = 1.45;

const CONTROL = 3.5;
const WOBBLE = 1;
const DRAG = 2;
const STEER_SPEED = 6.2;
const FIRST_PULL = 2.3;
/** The tassels catch a rider who reaches the edge and fling them back: this often, and never after this many seconds. */
const TASSELS = 3;
const TASSELS_HOLD = 14;
/** Seconds without leaning before the puller goes for the rider, and before the tassels let go. */
const EASY_MARK = 5;
const DOZED_OFF = 9;
const LASTED = 1000;
const REACH = 1.05;
const LUNGE_REACH = 2.4;
const LUNGE_TIME = 0.4;
const LUNGE_REST = 0.75;
/** A lunge that closes on nothing throws the rider outwards, and it takes them longer to go again. */
const MISS_LURCH = 0.6;
const MISS_REST = 1;
const COMBO_TIME = 3.2;
const COMBO_MOST = 5;

export type PullPhase = 'rest' | 'windup' | 'pull';

export interface RideEvents {
  /** The next act has begun. */
  act(index: number): void;
  /** Caught at the edge, and thrown back on. */
  saved(side: number): void;
  /** Whole seconds left, over the last three. */
  count(seconds: number): void;
  windup(side: number): void;
  pull(side: number): void;
  held(points: number): void;
  buck(): void;
  moon(index: number, points: number): void;
  toppled(side: number): void;
  bumped(side: number): void;
  lunge(): void;
  /** A lunge that closed on nothing: the streak is over and the rider lurches outwards. */
  missed(): void;
  fell(side: number): void;
  lasted(): void;
}

export class Ride {
  time = 0;
  /** Where the rider stands across the rug: -1 the left edge, 1 the right edge, past either is a fall. */
  slip = 0;
  slipSpeed = 0;
  /** What the player asks for, smoothed. */
  lean = 0;
  rugX = 0;
  rugSpeed = 0;
  travelled = 0;
  speed = START_SPEED;
  /** The sideways shove the rug is giving right now, in the units of `slipSpeed` a second. */
  shove = 0;
  /** 1 as a buck lands, falling to 0. */
  kick = 0;
  pullPhase: PullPhase = 'rest';
  pullSide = 1;
  /** Seconds left of the present phase of the pull. */
  pullLeft = FIRST_PULL;
  /** 0 to 1 through the present phase of the pull. */
  pullAt = 0;
  score = 0;
  moons = 0;
  combo = 0;
  bestCombo = 0;
  /** Moons in a row without the streak breaking. */
  run = 0;
  pullsHeld = 0;
  bumps = 0;
  saves = 0;
  act = 0;
  lungeLeft = 0;
  over = false;
  course: Course;
  taken = new Set<number>();

  private pullLength = FIRST_PULL;
  private comboLeft = 0;
  private sameSide = 0;
  private stillFor = 0;
  private lungeRest = 0;
  private lungeEmpty = false;
  private heldIn = 0;
  private savedRest = 0;
  private slippedUp = false;
  private points = 0;
  private buckPhase = 0;
  private phaseA: number;
  private phaseB: number;
  private nextMoon = 0;
  private nextCandle = 0;
  private nextFall = 0;

  constructor(private random: () => number, private events: RideEvents) {
    this.phaseA = random() * 6.28;
    this.phaseB = random() * 6.28;
    this.pullSide = random() < 0.5 ? -1 : 1;
    this.course = makeCourse(random);
  }

  /** How hard it is now, 0 at the start and 1 at the end. */
  get heat(): number { return Math.min(1, this.time / ROUND); }

  /** Where the rider is across the room. */
  get riderX(): number { return this.rugX + this.slip * RUG_HALF * 0.8; }

  /** The way to the nearer edge of the rug. */
  private get outward(): number { return Math.sign(this.slip) || this.pullSide; }

  step(dt: number, steer: number, lunge: boolean): void {
    if (this.over) return;
    this.time += dt;
    const heat = this.heat;
    this.speed = speedAt(this.time);
    this.travelled = distanceAt(this.time);
    const left = Math.ceil(ROUND - this.time);
    if (left <= 3 && left > 0 && left < Math.ceil(ROUND - this.time + dt)) this.events.count(left);
    if (actAt(this.time) > this.act) { this.act += 1; this.events.act(this.act); }
    this.lean += (steer - this.lean) * Math.min(1, dt * 11);

    // Somebody who does not lean at all is an easy mark: the puller goes for it.
    this.stillFor = Math.abs(steer) < 0.1 ? this.stillFor + dt : 0;
    const easyMark = this.stillFor > EASY_MARK ? 2 : 1;

    // The rug bucks: two swings that never line up, stronger as the round goes on.
    const settle = Math.min(1, Math.max(0, (this.time - 0.8) / 1.5));
    const swing = Math.sin(this.time * 2.3 + this.phaseA) * 0.6 + Math.sin(this.time * 3.7 + this.phaseB) * 0.4;
    this.shove = swing * (0.55 + heat * 1.3) * settle * easyMark;
    this.buckPhase += dt * (1.5 + heat * 1.1);
    this.kick = Math.max(0, this.kick - dt * 3.2);
    if (this.buckPhase >= 1) { this.buckPhase -= 1; this.kick = 1; this.events.buck(); }

    this.pull(dt, heat, easyMark);
    // And it only gets worse, so that nobody sleeps through the round.
    if (this.stillFor > EASY_MARK) this.shove += this.outward * (this.stillFor - EASY_MARK) * 0.6;

    // Lean to stay on: the rider slides the way the rug shoves, and tips further the further out they are.
    const push = this.shove + this.slip * WOBBLE + this.lean * CONTROL - this.slipSpeed * DRAG;
    this.slipSpeed += push * dt;
    this.slip += this.slipSpeed * dt;
    // The first acts are for learning what leaning does: the tassels catch whoever reaches the edge.
    this.savedRest = Math.max(0, this.savedRest - dt);
    const caught = this.time < TASSELS_HOLD && this.stillFor < DOZED_OFF && (this.savedRest > 0 || this.saves < TASSELS);
    if (caught && Math.abs(this.slip) > 0.96) {
      const edge = Math.sign(this.slip);
      this.slip = edge * 0.96;
      this.slipSpeed = -edge * 1.7;
      this.combo = 0;
      this.slippedUp = true;
      if (this.savedRest === 0) { this.saves += 1; this.savedRest = 1.6; this.events.saved(edge); }
    }

    // Leaning also steers the rug, which is how the moons are reached.
    this.rugSpeed += (this.lean * STEER_SPEED - this.rugSpeed) * Math.min(1, dt * 7);
    this.rugX += this.rugSpeed * dt;
    if (Math.abs(this.rugX) > RUG_REACH) { this.rugX = Math.sign(this.rugX) * RUG_REACH; this.rugSpeed = 0; }

    this.lungeRest = Math.max(0, this.lungeRest - dt);
    const reaching = this.lungeLeft > 0;
    this.lungeLeft = Math.max(0, this.lungeLeft - dt);
    if (reaching && this.lungeLeft === 0 && this.lungeEmpty) {
      this.combo = 0;
      this.slipSpeed += this.outward * MISS_LURCH;
      this.lungeRest = MISS_REST;
      this.events.missed();
    }
    if (lunge && this.lungeRest === 0) {
      this.lungeLeft = LUNGE_TIME;
      this.lungeRest = LUNGE_REST;
      this.lungeEmpty = true;
      this.events.lunge();
    }

    this.passMoons();
    this.passCandles();
    if (this.combo > 0) {
      this.comboLeft -= dt;
      if (this.comboLeft <= 0) this.combo = 0;
    }
    this.points += dt * 10;
    this.score = Math.floor(this.points);

    if (Math.abs(this.slip) > 1) {
      this.over = true;
      this.events.fell(Math.sign(this.slip));
    } else if (this.time >= ROUND) {
      this.over = true;
      this.points += LASTED;
      this.score = Math.floor(this.points);
      this.events.lasted();
    }
  }

  private pull(dt: number, heat: number, easyMark: number): void {
    this.pullLeft -= dt;
    if (this.pullLeft <= 0) {
      if (this.pullPhase === 'rest') {
        const flip = this.sameSide >= 2 || this.random() < 0.6;
        if (flip) { this.pullSide = -this.pullSide; this.sameSide = 1; } else this.sameSide += 1;
        this.enter('windup', 0.62 - heat * 0.2);
        this.events.windup(this.pullSide);
      } else if (this.pullPhase === 'windup') {
        this.enter('pull', 0.5);
        this.slippedUp = false;
        this.events.pull(this.pullSide);
      } else {
        this.enter('rest', 2.1 - heat * 1.15 + this.random() * 0.5);
        this.heldIn = 0.35;
      }
    }
    this.pullAt = 1 - Math.max(0, this.pullLeft) / this.pullLength;
    if (this.pullPhase === 'pull') {
      this.shove += this.pullSide * Math.sin(this.pullAt * Math.PI) * (3.1 + heat * 3.6) * easyMark;
    }
    if (this.heldIn > 0) {
      this.heldIn -= dt;
      if (this.heldIn <= 0 && !this.slippedUp && Math.abs(this.slip) < 1) {
        this.pullsHeld += 1;
        this.points += 50;
        this.events.held(50);
      }
    }
  }

  private enter(phase: PullPhase, seconds: number): void {
    this.pullPhase = phase;
    this.pullLeft = seconds;
    this.pullLength = seconds;
    this.pullAt = 0;
  }

  private passMoons(): void {
    const { moons } = this.course;
    // A lunge reaches ahead and to the side; without one the rider has to be under the moon.
    const reach = this.lungeLeft > 0 ? LUNGE_REACH : REACH;
    const ahead = this.lungeLeft > 0 ? 2.2 : 0.6;
    for (let i = this.nextMoon; i < moons.length; i += 1) {
      const gap = moons[i].at - this.travelled;
      if (gap > ahead) break;
      if (gap < -0.8) { this.nextMoon = i + 1; continue; }
      if (this.taken.has(i) || Math.abs(moons[i].x - this.riderX) > reach + (moons[i].size - 1) * 0.35) continue;
      this.taken.add(i);
      this.moons += 1;
      this.run = this.combo === 0 ? 1 : this.run + 1;
      this.lungeEmpty = false;
      this.combo = Math.min(COMBO_MOST, this.combo + 1);
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      this.comboLeft = COMBO_TIME;
      const worth = moons[i].worth * this.combo;
      this.points += worth;
      this.events.moon(i, worth);
    }
  }

  private passCandles(): void {
    const { falls } = this.course;
    while (this.nextFall < falls.length && candleAt(falls[this.nextFall].slot) - this.travelled < FALL_END) {
      this.events.toppled(falls[this.nextFall].side);
      this.nextFall += 1;
    }
    while (this.nextCandle < falls.length && candleAt(falls[this.nextCandle].slot) - this.travelled < 1) {
      const { side, slot } = falls[this.nextCandle];
      this.nextCandle += 1;
      if (this.rugX * side < -clearOf(slot)) continue;
      this.bumps += 1;
      this.combo = 0;
      this.kick = 1;
      this.slipSpeed += (this.slip === 0 ? -side : Math.sign(this.slip)) * 1.15;
      this.events.bumped(side);
    }
  }
}

/** How far ahead of the rug a doomed candle starts to rock, starts to fall, and is down. */
export const ROCK_START = 62;
export const FALL_START = 46;
export const FALL_END = 33;

/** Worst to best. The score alone decides, so a better score never gets a worse name. */
export const RANKS: Array<[number, string]> = [
  [0, 'Carpet Burn'],
  [1500, 'Doormat Deputy'],
  [3000, 'Lint Lassoer'],
  [5000, 'Shag Wrangler'],
  [8000, 'Tassel Tamer'],
  [12000, 'Sheriff of Shagpile'],
  [17000, 'Rug Whisperer'],
];

/** The place in `RANKS` a score has reached. */
export function rankAt(score: number): number {
  let rank = 0;
  RANKS.forEach(([least], i) => { if (score >= least) rank = i; });
  return rank;
}
