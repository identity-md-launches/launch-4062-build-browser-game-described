// What is drawn over the view: the big caption of the moment, the shouts and points that pop up where they
// happened, and the arrows that say which way to lean. Everything is kept
// inside the part of the view the kit leaves free.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

/**
 * A caption that slams in at the top. The higher `rank` has the big line, and whichever gives way to it takes the
 * smaller line kept underneath, so that a hit is still named while an act or the last seconds are being called.
 */
interface Headline {
  text: string; colour: string; age: number; lasts: number; rank: number; tilt: number;
  /** Where the smaller line stands: left, middle or right. Chosen once, as it goes there. */
  side: number | null;
}
interface Pop { text: string; x: number; y: number; age: number; size: number; colour: string; rise: number }
/** The box the overlay may draw in. */
interface Field { left: number; top: number; right: number; bottom: number }

export interface OverlayState {
  layout: HudLayout;
  camera: THREE.PerspectiveCamera;
  rider: THREE.Vector3;
  /** Which way to lean to stay on (-1, 0, 1), and how badly, 0 to 1. */
  lean: number;
  urgency: number;
  /** 1 while the first lesson shows, fading to 0. */
  lesson: number;
  device: 'keyboard' | 'touch' | 'gamepad';
  /** 0 to 1: winding up for a pull. */
  windup: number;
  puller: THREE.Vector3;
  steady: boolean;
  time: number;
}

const FACE = 'ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif';
const INK = '#21101f';
const CREAM = '#fff3d0';
const WARN = '#ffd23f';
const POP_TIME = 1.05;

export class Overlay {
  private pops: Pop[] = [];
  private headline: Headline | null = null;
  private second: Headline | null = null;
  /** Each caption leans the other way from the last. */
  private tilt = 1;
  /** What has been drawn so far this frame, for the pops to keep clear of. */
  private placed: Field[] = [];
  private seen = new THREE.Vector3();
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) { this.canvas = canvas; }

  clear(): void {
    this.pops = [];
    this.headline = null;
    this.second = null;
    this.canvas.getContext('2d')?.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private project(at: THREE.Vector3, camera: THREE.PerspectiveCamera): { x: number; y: number } {
    this.seen.copy(at).project(camera);
    return { x: (this.seen.x * 0.5 + 0.5) * this.canvas.width, y: (0.5 - this.seen.y * 0.5) * this.canvas.height };
  }

  shout(text: string, colour = CREAM, rank = 1, lasts = 0.95): void {
    this.tilt = -this.tilt;
    const line: Headline = { text, colour, age: 0, lasts, rank, tilt: this.tilt, side: null };
    const top = this.headline;
    const under = top !== null && top.rank > rank ? line : top;
    if (under !== line) this.headline = line;
    if (under && (!this.second || this.second.rank <= under.rank)) this.second = under;
  }

  /** `rise` is in pixels a second; below zero it sinks. */
  pop(text: string, at: THREE.Vector3, camera: THREE.PerspectiveCamera, colour = CREAM, size = 1, rise = 46): void {
    const { x, y } = this.project(at, camera);
    if (this.pops.length > 5) this.pops.shift();
    this.pops.push({ text, x, y, age: 0, size, colour, rise });
  }

  draw(dt: number, state: OverlayState): void {
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;
    const { free, shape } = state.layout;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const field: Field = { left: free.left + 8, top: free.top + 6, right: free.right - 8, bottom: free.bottom - 6 };
    const wide = field.right - field.left;
    const tall = field.bottom - field.top;
    if (wide < 60 || tall < 60) return;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    const base = shape === 'wide' ? 34 : 24;
    this.placed = [];

    const rider = this.project(state.rider, state.camera);
    const crown = this.project(this.seen.copy(state.rider).setY(state.rider.y + 1.75), state.camera);
    const high = Math.max(20, rider.y - crown.y);

    // The big caption keeps the top of the view, with room for one more under it, and everything smaller stays below.
    const top = field.top;
    const huge = Math.min(shape === 'wide' ? 104 : shape === 'short' ? 58 : 64, tall * 0.26);
    for (const line of [this.headline, this.second]) {
      if (!line) continue;
      const first = line === this.headline;
      line.age += dt;
      if (line.age >= line.lasts) { if (first) this.headline = null; else this.second = null; } else {
        const size = first ? huge : huge * 0.62;
        field.top = first ? top : top + huge * 1.36;
        const slam = state.steady ? 1 : 1 + Math.pow(Math.max(0, 1 - line.age * 6), 2) * 0.9 + Math.sin(Math.min(1, line.age * 3) * Math.PI) * 0.05;
        const jiggle = state.steady ? 0 : Math.sin(line.age * 46) * size * 0.06 * Math.max(0, 1 - line.age * 3);
        const centre = (field.left + field.right) / 2;
        // Where it would be printed over the rider's head, the smaller line goes to the side with more room.
        if (!first && line.side === null) line.side = crown.y - high * 0.3 > field.top + size * 1.4 ? 0 : rider.x > centre ? -1 : 1;
        const x = centre + (first ? 0 : (line.side ?? 0) * wide);
        this.words(ctx, line.text, x + jiggle, field.top + size * 0.66, size, line.colour, Math.min(1, (line.lasts - line.age) * 6), field, first ? slam : Math.min(slam, 1.2), false, line.tilt * 0.035);
        field.top += size * 1.36;
      }
    }

    // The arrows stand either side of the rider, clear of the edges of the view.
    const big = Math.min(shape === 'wide' ? 66 : 44, tall * 0.2);
    const apart = Math.min(wide / 2 - big, shape === 'wide' ? 250 : 170);
    const reach = apart + big * 0.95;
    const middle = Math.min(Math.max(rider.x, field.left + reach), field.right - reach);
    const line = Math.min(Math.max(rider.y - big * 0.4, field.top + big), field.bottom - big * 2.4);
    for (const side of [-1, 1]) {
      const called = state.lean === side ? state.urgency : 0;
      const show = Math.max(called, state.lesson * 0.95);
      if (show < 0.05) continue;
      const beat = state.steady ? 0 : Math.sin(state.time * (called > 0.2 ? 20 : 7)) * 0.5 + 0.5;
      this.arrow(ctx, middle + side * (apart + beat * big * 0.12), line, side, big * (0.8 + called * 0.25), show * 2.2, called > 0.2 ? WARN : CREAM);
      const ax = middle + side * apart;
      this.placed.push({ left: ax - big * 0.75, right: ax + big * 0.75, top: line - big * 0.7, bottom: line + big * 0.7 });
      if (state.lesson > 0.3 && state.device === 'keyboard') {
        this.words(ctx, side < 0 ? 'A' : 'D', middle + side * apart, line + big * 1.05, base * 0.8, CREAM, state.lesson, field);
      }
    }
    if (state.lesson > 0.3) {
      if (state.device === 'touch') this.words(ctx, 'Drag here to lean', field.left + wide * 0.25, field.bottom - base, base * 0.75, CREAM, state.lesson, field);
      else this.words(ctx, state.device === 'gamepad' ? 'Left stick to lean' : 'Lean!', middle + apart, line - big * 1.15, base, CREAM, state.lesson, field);
    }

    // The butler winds up: a grunt over his hat, longer and louder until he lets go.
    if (state.windup > 0) {
      const at = this.project(state.puller, state.camera);
      const shiver = state.steady ? 0 : Math.sin(state.time * 60) * state.windup * 5;
      this.words(ctx, `H${'N'.repeat(1 + Math.floor(state.windup * 4))}G!`, at.x + shiver, at.y, base * (0.8 + state.windup * 0.75), '#ff7a5c', 1, field);
    }

    // Nothing smaller is printed over the rider.
    this.placed.push({ left: rider.x - high * 0.42, right: rider.x + high * 0.42, top: crown.y, bottom: rider.y + high * 0.2 });

    this.pops = this.pops.filter((pop) => pop.age < POP_TIME);
    for (const pop of this.pops) {
      pop.age += dt;
      const grow = state.steady ? 1 : Math.min(1, pop.age * 9) * (1 + Math.max(0, 0.18 - pop.age) * 2.4);
      this.words(ctx, pop.text, pop.x, pop.y - pop.age * pop.rise, base * pop.size * grow, pop.colour, Math.min(1, (POP_TIME - pop.age) * 3), field, 1, true);
    }
  }

  /** One line of outlined lettering, shrunk and moved as needed to stay in the field. */
  private words(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, fill: string, alpha: number, field: Field, zoom = 1, giveWay = false, tilt = 0): void {
    let px = Math.max(8, size);
    const set = (): number => { ctx.font = `900 ${px.toFixed(1)}px ${FACE}`; return ctx.measureText(text).width + px * 0.3; };
    let room = set();
    const wide = field.right - field.left;
    if (room > wide) { px *= wide / room; room = set(); }
    // A line that slams in may not swell past the sides.
    const grow = Math.min(zoom, wide / room);
    const half = (room * Math.max(1, grow)) / 2;
    const cx = Math.min(Math.max(x, field.left + half), field.right - half);
    let cy = Math.min(Math.max(y, field.top + px * 0.65), field.bottom - px * 0.65);
    const box = (): Field => ({ left: cx - room / 2, right: cx + room / 2, top: cy - px * 0.58, bottom: cy + px * 0.58 });
    if (giveWay) {
      // A newer word goes above whatever is already there, or else below it, and is left out if there is no room at all.
      const start = cy;
      let clear = false;
      for (const way of [-1, 1]) {
        cy = start;
        for (let tries = 0; tries < 7 && !clear; tries += 1) {
          const mine = box();
          const hit = this.placed.find((other) => other.left < mine.right && other.right > mine.left && other.top < mine.bottom && other.bottom > mine.top);
          if (!hit) clear = true;
          else cy = way < 0 ? hit.top - px * 0.6 : hit.bottom + px * 0.6;
        }
        if (clear && cy > field.top + px * 0.5 && cy < field.bottom - px * 0.5) break;
        clear = false;
      }
      if (!clear) return;
    }
    this.placed.push(box());
    ctx.save();
    ctx.translate(cx, cy + (grow - 1) * px * 0.65); // it swells downwards, away from the readouts above
    // Tilted, but no further than the room over it allows.
    ctx.rotate(tilt * Math.min(1, (px * 3.4) / room));
    ctx.scale(grow, grow);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.lineWidth = px * 0.24;
    ctx.strokeStyle = INK;
    ctx.strokeText(text, 0, 0);
    ctx.fillStyle = fill;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  private arrow(ctx: CanvasRenderingContext2D, x: number, y: number, side: number, size: number, alpha: number, fill: string): void {
    const points: Array<[number, number]> = [[0.6, 0], [-0.05, -0.55], [-0.05, -0.24], [-0.6, -0.24], [-0.6, 0.24], [-0.05, 0.24], [-0.05, 0.55]];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(side * size, size);
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.beginPath();
    points.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
    ctx.closePath();
    ctx.lineWidth = 0.16;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }
}
