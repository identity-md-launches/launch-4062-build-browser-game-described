// How the joke grows. A round is five acts, and each one brings another pair of
// hands to the far end of the rug, bigger moons and taller candles. The rules,
// the room, the people and the captions all read the same table.

/** Seconds a round lasts. */
export const ROUND = 30;
export const START_SPEED = 11;
export const END_SPEED = 21;

export interface Act {
  /** Seconds into the round. */
  from: number;
  /** Shouted as the act begins. */
  caption: string;
  /** Shouted at each pull. */
  yoink: string;
  /** How big the moons are, and what one is worth before the streak. */
  moon: number;
  worth: number;
}

export const ACTS: Act[] = [
  { from: 0, caption: 'HOLD ON!', yoink: 'YOINK!', moon: 1, worth: 50 },
  { from: 6, caption: 'CHEF HELPS!', yoink: 'DOUBLE YOINK!', moon: 1.2, worth: 60 },
  { from: 12, caption: 'NOW GRANDMA!', yoink: 'TRIPLE YOINK!', moon: 1.45, worth: 80 },
  { from: 18, caption: 'AND A HORSE!', yoink: 'HORSE YOINK!', moon: 1.75, worth: 100 },
  { from: 24, caption: 'BIG BUTLER!', yoink: 'MEGA YOINK!', moon: 2.1, worth: 150 },
];

export function actAt(time: number): number {
  let act = 0;
  ACTS.forEach(({ from }, i) => { if (time >= from) act = i; });
  return act;
}

const GAIN = (END_SPEED - START_SPEED) / ROUND;

export const speedAt = (time: number): number => START_SPEED + GAIN * Math.min(ROUND, time);
/** Metres gone after so many seconds, and the other way about. */
export const distanceAt = (time: number): number => START_SPEED * time + (GAIN * time * time) / 2;
export const timeAt = (metres: number): number => (metres <= 0 ? 0 : (Math.sqrt(START_SPEED * START_SPEED + 2 * GAIN * metres) - START_SPEED) / GAIN);
