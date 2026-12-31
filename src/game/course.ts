// What waits along the ballroom in one round: where the paper moons hang and
// which candles are going to fall. Laid out afresh at the start of every run.

/** Metres between one candle and the next along a wall. */
export const CANDLE_GAP = 12;

export interface Moon { at: number; x: number; y: number }
/** A candle that will fall: its place along the wall, and the wall (-1 left, 1 right). */
export interface Fall { slot: number; side: number }
export interface Course { moons: Moon[]; falls: Fall[] }

const LENGTH = 440;
const LANE = 3.4;

export function makeCourse(random: () => number): Course {
  // The first fallen candle reaches the rug after about eight seconds, and then they come closer and closer together.
  const falls: Fall[] = [];
  let slot = 8;
  let side = random() < 0.5 ? -1 : 1;
  while ((slot + 1) * CANDLE_GAP < LENGTH) {
    falls.push({ slot, side });
    const late = (slot * CANDLE_GAP) / LENGTH;
    slot += Math.max(3, Math.round(5 - late * 2.4 + random()));
    if (random() < 0.65) side = -side;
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
      if (near) x = -near.side * Math.min(LANE, Math.max(1.4, Math.abs(x)));
      moons.push({ at, x, y: 3.55 + random() * 0.35 });
      x = Math.max(-LANE, Math.min(LANE, x + drift));
      at += 4.6;
    }
    at += 5 + random() * 4;
    const step = 1.6 + random() * 1.8;
    x += x > LANE - step ? -step : x < step - LANE ? step : random() < 0.5 ? -step : step;
  }
  return { moons, falls };
}
