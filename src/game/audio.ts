// All of the sound: a hoedown for plucked strings, tuba and spoons that speeds
// up and climbs a key with every act, and one noise for each thing that happens.
// Behind the menus the same band idles at half the pace. Everything runs through
// one limiter, so that it can be loud without breaking up.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'creak' | 'yoink' | 'held' | 'buck' | 'moon' | 'swipe' | 'topple' | 'splat' | 'fall' | 'thud' | 'win' | 'go' | 'act' | 'horse' | 'boing' | 'count' | 'rank' | 'miss';

export interface Sound {
  /** Call every frame. `heat` is 0 to 1 through the round, `edge` is how close the rider is to coming off. */
  update(dt: number, playing: boolean, heat: number, edge: number, act: number): void;
  play(name: SoundName, step?: number): void;
}

const pitch = (semitones: number): number => 196 * Math.pow(2, semitones / 12);
const note = pitch;
// One bar of sixteenths over each chord. null is a rest.
const TUNE: Array<number | null> = [
  12, 16, 19, 16, 12, 16, 19, 21, 19, 16, 12, 16, 14, 12, 9, 7,
  12, 17, 21, 17, 12, 17, 21, 24, 21, 17, 12, 17, 16, 14, 12, 9,
  12, 16, 19, 16, 12, 16, 19, 21, 24, 21, 19, 16, 19, 16, 14, 12,
  14, 18, 21, 18, 14, 18, 21, 24, 23, null, 19, null, 14, null, null, 7,
];
const ROOTS = [0, 5, 0, 7];
const FANFARE = [12, 16, 19, 24, 19, 24, 28];
const SAD = [7, 6, 5, 4];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const music = ctx.createGain();
  music.gain.value = 0;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -16;
  limiter.knee.value = 8;
  limiter.ratio.value = 9;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.14;
  const loud = ctx.createGain();
  loud.gain.value = 1.35;
  limiter.connect(loud).connect(out);
  music.connect(limiter);
  const effects = ctx.createGain();
  effects.gain.value = 0.95;
  effects.connect(limiter);
  // A throat: what goes in comes out sounding like somebody.
  const throat = ctx.createGain();
  for (const [vowel, much] of [[720, 1.5], [1180, 0.9], [2600, 0.35]]) {
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.value = vowel;
    formant.Q.value = 5;
    const level = ctx.createGain();
    level.gain.value = much;
    throat.connect(formant).connect(level).connect(effects);
  }

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

  // The roar of a rug over parquet, louder with speed, and rougher near the edge.
  const drag = ctx.createBufferSource();
  drag.buffer = noise;
  drag.loop = true;
  const dragTone = ctx.createBiquadFilter();
  dragTone.type = 'bandpass';
  dragTone.frequency.value = 300;
  dragTone.Q.value = 0.6;
  const dragLevel = ctx.createGain();
  dragLevel.gain.value = 0;
  drag.connect(dragTone).connect(dragLevel).connect(limiter);
  drag.start();

  const tone = (into: AudioNode, type: OscillatorType, at: number, from: number, to: number, seconds: number, level: number, attack = 0.005): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(gain).connect(into);
    osc.start(at);
    osc.stop(at + seconds + 0.02);
  };
  const hiss = (into: AudioNode, type: BiquadFilterType, at: number, from: number, to: number, seconds: number, level: number): void => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, to), at + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    source.connect(filter).connect(gain).connect(into);
    source.start(at, Math.random() * 0.5);
    source.stop(at + seconds + 0.02);
  };
  // A rubber boing: a tone that bends on a wobble.
  const boing = (at: number, pitch: number, seconds: number, level: number): void => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch * 0.6, at);
    osc.frequency.exponentialRampToValueAtTime(pitch * 2.1, at + seconds * 0.35);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.3, at + seconds);
    const wobble = ctx.createOscillator();
    wobble.frequency.value = 17;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(pitch * 0.5, at);
    depth.gain.exponentialRampToValueAtTime(1, at + seconds);
    wobble.connect(depth).connect(osc.frequency);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = pitch * 6;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(filter).connect(gain).connect(effects);
    osc.start(at);
    wobble.start(at);
    osc.stop(at + seconds + 0.02);
    wobble.stop(at + seconds + 0.02);
  };

  /** A roomful of people sliding from one note to another: "ooooh" or "yaaay". */
  const crowd = (at: number, from: number, to: number, seconds: number, level: number): void => {
    for (const [i, off] of [1, 1.19, 1.52, 0.76, 2.03].entries()) {
      tone(throat, 'sawtooth', at + i * 0.018, from * off, to * off, seconds * (0.85 + (i % 3) * 0.08), level, 0.09);
    }
  };
  /** Ha ha ha. */
  const laugh = (at: number, count: number, from: number, level: number): void => {
    for (let i = 0; i < count; i += 1) {
      tone(throat, 'sawtooth', at + i * 0.13, from * (1.12 - i * 0.045), from * (0.86 - i * 0.045), 0.1, level, 0.012);
      hiss(throat, 'bandpass', at + i * 0.13, 1500, 900, 0.05, level * 0.6);
    }
  };

  let step = 0;
  let due = 0;
  let wasPlaying = false;
  /** Seconds since the last round, so that the menu tune waits for the last laugh. */
  let idleFor = 9;

  const beat = (at: number, heat: number, act: number): void => {
    const note = (semitones: number): number => pitch(semitones + act);
    const bar = Math.floor(step / 16) % 4;
    const pick = TUNE[step % TUNE.length];
    if (pick !== null) {
      tone(music, 'sawtooth', at, note(pick), note(pick) * 0.995, 0.16, 0.085);
      tone(music, 'triangle', at, note(pick + 12), note(pick + 12), 0.09, 0.07);
    }
    if (step % 4 === 0) {
      const root = ROOTS[bar] - 24 + (step % 8 === 0 ? 0 : -5);
      tone(music, 'triangle', at, note(root) * 1.04, note(root), 0.24, 0.42, 0.012);
      tone(music, 'square', at, note(root), note(root), 0.13, 0.05);
      tone(music, 'sine', at, 120, 45, 0.12, 0.3);
    }
    if (step % 4 === 2) {
      hiss(music, 'highpass', at, 1800, 1400, 0.07, 0.16);
      for (const up of [4, 7]) tone(music, 'square', at, note(ROOTS[bar] + up), note(ROOTS[bar] + up), 0.07, 0.035);
    }
    // Every pair of hands on the rug joins the band: claps, then a cowbell, then hooves.
    if (act > 0 && step % 8 === 4) for (const late of [0, 0.012, 0.026]) hiss(music, 'bandpass', at + late, 1500, 1100, 0.08, 0.3);
    if (act > 1 && step % 4 === 0) { tone(music, 'square', at, 845, 840, 0.09, 0.05); tone(music, 'square', at, 565, 560, 0.09, 0.05); }
    if (act > 2 && step % 4 !== 3) tone(music, 'sine', at, step % 4 === 0 ? 420 : 330, 150, 0.05, 0.24);
    if (heat > 0.4 && step % 2 === 1) hiss(music, 'highpass', at, 6000, 6000, 0.03, 0.08);
    step += 1;
  };

  /** The band with its feet up: tuba, brushes and a lazy pluck now and then. */
  const amble = (at: number): void => {
    const bar = Math.floor(step / 16) % 4;
    if (step % 4 === 0) {
      const root = ROOTS[bar] - 24 + (step % 8 === 0 ? 0 : -5);
      tone(music, 'triangle', at, note(root) * 1.03, note(root), 0.34, 0.5, 0.015);
    }
    if (step % 4 === 2) hiss(music, 'highpass', at, 2600, 1900, 0.06, 0.1);
    const pick = TUNE[step % TUNE.length];
    if (pick !== null && step % 2 === 0) tone(music, 'triangle', at, note(pick), note(pick), 0.26, 0.2, 0.008);
    step += 1;
  };

  return {
    update(dt, playing, heat, edge, act) {
      const now = ctx.currentTime;
      if (playing && !wasPlaying) { step = 0; due = now + 0.05; }
      idleFor = playing ? 0 : idleFor + dt;
      const ambling = !playing && idleFor > 2.2;
      if (ambling && idleFor - dt <= 2.2) { step = 0; due = now + 0.05; }
      wasPlaying = playing;
      const slow = 1 - Math.exp(-dt * 8);
      music.gain.value += ((playing ? 0.8 : ambling ? 0.5 : 0) - music.gain.value) * slow;
      dragLevel.gain.value += ((playing ? 0.09 + heat * 0.09 + edge * 0.12 : 0) - dragLevel.gain.value) * slow;
      dragTone.frequency.value = 260 + heat * 240 + edge * 300;
      if (due < now - 0.3) due = now;
      if (ambling) while (due < now + 0.12) { amble(due); due += 60 / 92 / 4; }
      if (!playing) return;
      while (due < now + 0.12) {
        beat(due, heat, act);
        due += 60 / (122 + heat * 52) / 4;
      }
    },
    play(name, at = 0) {
      const now = ctx.currentTime;
      switch (name) {
        case 'creak':
          tone(effects, 'sawtooth', now, 90, 210, 0.4, 0.1, 0.1);
          tone(effects, 'square', now, 340, 620, 0.38, 0.045, 0.2);
          break;
        case 'yoink':
          boing(now, 150, 0.55, 0.42);
          hiss(effects, 'bandpass', now, 500, 2600, 0.22, 0.6);
          tone(effects, 'sine', now, 170, 42, 0.3, 0.6);
          // Everybody on the rope shouts together.
          crowd(now + 0.03, 190, 250, 0.24, 0.1);
          break;
        case 'act':
          hiss(effects, 'highpass', now, 7000, 2600, 0.7, 0.5);
          [0, 4, 7, 12].forEach((n, i) => tone(effects, 'sawtooth', now + i * 0.06, note(n + at), note(n + at), i === 3 ? 0.42 : 0.1, 0.13));
          tone(effects, 'sine', now, 150, 40, 0.4, 0.6);
          break;
        case 'horse':
          // A neigh: a high note that shakes itself down the scale.
          for (let i = 0; i < 9; i += 1) {
            const fall = 1180 * Math.pow(0.91, i);
            tone(effects, 'sawtooth', now + 0.1 + i * 0.075, fall * 1.13, fall * 0.9, 0.085, 0.15, 0.012);
          }
          hiss(effects, 'bandpass', now + 0.8, 1700, 420, 0.35, 0.3);
          break;
        case 'boing':
          boing(now, 240, 0.34, 0.34);
          crowd(now + 0.05, 260, 390, 0.5, 0.1);
          break;
        case 'count':
          tone(effects, 'square', now, 660 + at * 110, 660 + at * 110, 0.12, 0.14);
          tone(effects, 'triangle', now, 1320 + at * 220, 1320 + at * 220, 0.2, 0.16);
          break;
        case 'rank':
          [0, 5, 9].forEach((n, i) => tone(effects, 'triangle', now + i * 0.06, note(24 + n), note(24 + n), 0.18, 0.16));
          break;
        case 'miss':
          tone(effects, 'triangle', now, 300, 190, 0.14, 0.18);
          break;
        case 'held':
          tone(effects, 'square', now, 520, 520, 0.08, 0.09);
          tone(effects, 'square', now + 0.08, 780, 780, 0.14, 0.09);
          break;
        case 'buck':
          tone(effects, 'sine', now, 130, 48, 0.16, 0.36);
          hiss(effects, 'lowpass', now, 700, 200, 0.1, 0.24);
          // Bedsprings: every buck squeaks on another note.
          tone(effects, 'triangle', now + 0.02, note(12 + (at % 4) * 2), note(19 + (at % 4) * 2), 0.09, 0.13);
          tone(effects, 'triangle', now + 0.11, note(17 + (at % 4) * 2), note(10 + (at % 4) * 2), 0.1, 0.09);
          break;
        case 'moon':
          tone(effects, 'triangle', now, note(19 + at * 2), note(19 + at * 2), 0.16, 0.26);
          tone(effects, 'sine', now + 0.05, note(26 + at * 2), note(26 + at * 2), 0.34, 0.24);
          hiss(effects, 'highpass', now, 3000, 5200, 0.09, 0.2);
          break;
        case 'swipe':
          hiss(effects, 'bandpass', now, 700, 2400, 0.16, 0.42);
          break;
        case 'topple':
          tone(effects, 'sine', now, 95, 34, 0.5, 0.6);
          hiss(effects, 'lowpass', now, 1100, 130, 0.5, 0.6);
          break;
        case 'splat':
          tone(effects, 'square', now, 240, 60, 0.2, 0.2);
          hiss(effects, 'lowpass', now, 2600, 240, 0.3, 0.8);
          boing(now + 0.04, 110, 0.4, 0.3);
          crowd(now + 0.08, 330, 210, 0.45, 0.1);
          break;
        case 'fall':
          tone(effects, 'sine', now, 1250, 170, 0.8, 0.32, 0.02);
          tone(effects, 'triangle', now, 1258, 172, 0.8, 0.12, 0.02);
          crowd(now, 420, 240, 0.8, 0.12);
          break;
        case 'thud':
          tone(effects, 'sine', now, 120, 36, 0.3, 0.7);
          hiss(effects, 'lowpass', now, 900, 90, 0.25, 0.8);
          laugh(now + 1.15, 6, 205, 0.34);
          SAD.forEach((n, i) => {
            const last = i === SAD.length - 1;
            tone(effects, 'sawtooth', now + 0.3 + i * 0.2, note(n - 12), note(n - 12) * (last ? 0.88 : 0.99), last ? 0.7 : 0.19, 0.17, 0.02);
          });
          break;
        case 'win':
          FANFARE.forEach((n, i) => {
            tone(effects, 'square', now + i * 0.1, note(n), note(n), i === FANFARE.length - 1 ? 0.6 : 0.12, 0.1);
            tone(effects, 'triangle', now + i * 0.1, note(n - 12), note(n - 12), 0.16, 0.2);
          });
          crowd(now + 0.1, 300, 430, 1.3, 0.13);
          for (let i = 0; i < 26; i += 1) hiss(effects, 'bandpass', now + 0.3 + i * 0.055 + Math.random() * 0.03, 1700, 1100, 0.06, 0.26 * (1 - i / 34));
          break;
        case 'go':
          tone(effects, 'square', now, 440, 440, 0.08, 0.1);
          tone(effects, 'square', now + 0.1, 660, 880, 0.2, 0.12);
          crowd(now + 0.1, 240, 400, 0.6, 0.1);
          break;
      }
    },
  };
}
