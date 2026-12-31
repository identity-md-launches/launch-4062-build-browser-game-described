// What waits along the ballroom in one round: where the paper moons hang and
// which candles are going to fall. Laid out afresh at the start of every run.
import { ACTS, actAt, distanceAt, ROUND, timeAt } from './acts';

/** Metres between one candle and the next along a wall. */
export const CANDLE_GAP = 12;

export const CANDLE_X = 7.6;
export const CANDLE_TALL = 6.4;

/** Middle of a candle, in metres from the start. */
export const candleAt = (slot: number): number => (slot + 0.5) * CANDLE_GAP;
/** Candles are taller the further in they stand: 1 at the start, 1.3 at the end. */
export const candleSize = (slot: number): number => 1 + 0.3 * Math.min(1, timeAt(candleAt(slot)) / ROUND);
/** How far to the other side of the room the rug has to be to miss a fallen candle. */
export const clearOf = (slot: number): number => CANDLE_TALL * candleSize(slot) + 1.5 - CANDLE_X;

export interface Moon { at: number; x: number; y: number; size: number; worth: number }
/** A candle that will fall: its place along the wall, and the wall (-1 left, 1 right). */
export interface Fall { slot: number; side: number }
export interface Course { moons: Moon[]; falls: Fall[] }

const LENGTH = distanceAt(ROUND) + 24;
const LANE = 3.4;
const MIDDLE = 1.5;

export function makeCourse(random: () => number): Course {
  // The first fallen candle reaches the rug after about eight seconds, and then they come closer and closer together.
  const falls: Fall[] = [];
  let slot = 8;
  let side = random() < 0.5 ? -1 : 1;
  while ((slot + 1) * CANDLE_GAP < LENGTH) {
    falls.push({ slot, side });
    const late = (slot * CANDLE_GAP) / LENGTH;
    const gap = Math.max(3, Math.round(5 - late * 2.4 + random()));
    slot += gap;
    // Two close together fall from the same side, so there is always time to get across.
    if (random() < (gap > 3 ? 0.7 : 0.2)) side = -side;
  }

  // Moons hang in short strings that drift across the room. Beside a fallen candle they hang on the clear side.
  const moons: Moon[] = [];
  let x = (random() < 0.5 ? -1 : 1) * 1.6;
  let at = 20;
  while (at < LENGTH - 12) {
    const count = 3 + Math.floor(random() * 2);
    const drift = (random() - 0.5) * 1.6;
    for (let i = 0; i < count && at < LENGTH - 12; i += 1) {
      const near = falls.find((fall) => Math.abs((fall.slot + 0.5) * CANDLE_GAP - at) < 9);
      const act = actAt(timeAt(at));
      if (near) x = -near.side * Math.min(LANE, Math.max(clearOf(near.slot) + 0.5, Math.abs(x)));
      // Behind the big butler nothing in the middle could be seen, so there they hang to the sides.
      else if (act === ACTS.length - 1 && Math.abs(x) < 2) x = x < 0 ? -2 : 2;
      // Never dead ahead: a moon is worth leaning for.
      else if (Math.abs(x) < MIDDLE) x = x < 0 ? -MIDDLE : MIDDLE;
      const { moon, worth } = ACTS[act];
      moons.push({ at, x, y: 3.55 + (moon - 1) * 0.75 + random() * 0.35, size: moon, worth });
      x = Math.max(-LANE, Math.min(LANE, x + drift));
      at += 4.6 + act * 0.5;
    }
    at += 5 + random() * 4;
    const step = 1.6 + random() * 1.8;
    x += x > LANE - step ? -step : x < step - LANE ? step : random() < 0.5 ? -step : step;
  }
  return { moons, falls };
}
