// What is drawn over the view: the shouts and points that pop up where they
// happened, and the arrows that say which way to lean. Everything is kept
// inside the part of the view the kit leaves free.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

interface Pop { text: string; x: number; y: number; age: number; size: number; colour: string }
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
  private seen = new THREE.Vector3();
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) { this.canvas = canvas; }

  clear(): void {
    this.pops = [];
    this.canvas.getContext('2d')?.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private project(at: THREE.Vector3, camera: THREE.PerspectiveCamera): { x: number; y: number } {
    this.seen.copy(at).project(camera);
    return { x: (this.seen.x * 0.5 + 0.5) * this.canvas.width, y: (0.5 - this.seen.y * 0.5) * this.canvas.height };
  }

  pop(text: string, at: THREE.Vector3, camera: THREE.PerspectiveCamera, colour = CREAM, size = 1): void {
    const { x, y } = this.project(at, camera);
    // A second word in the same place goes above the first.
    const crowd = this.pops.filter((pop) => pop.age < 0.5 && Math.abs(pop.x - x) < 130 && Math.abs(pop.y - pop.age * 46 - y) < 34).length;
    if (this.pops.length > 4) this.pops.shift();
    this.pops.push({ text, x, y: y - crowd * 38, age: 0, size, colour });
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

    // The arrows stand either side of the rider, clear of the edges of the view.
    const rider = this.project(state.rider, state.camera);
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
      this.arrow(ctx, middle + side * (apart + beat * big * 0.12), line, side, big * (0.8 + called * 0.25), show, called > 0.2 ? WARN : CREAM);
      if (state.lesson > 0.3 && state.device === 'keyboard') {
        this.words(ctx, side < 0 ? 'A' : 'D', middle + side * apart, line + big * 1.05, base * 0.8, CREAM, state.lesson, field);
      }
    }
    if (state.lesson > 0.3) {
      if (state.device === 'touch') this.words(ctx, 'Drag here to lean', field.left + wide * 0.25, field.bottom - base, base * 0.75, CREAM, state.lesson, field);
      else this.words(ctx, state.device === 'gamepad' ? 'Left stick to lean' : 'Lean!', middle + apart, line - big * 1.15, base, CREAM, state.lesson, field);
    }

    // The butler winds up: a mark over his hat, growing.
    if (state.windup > 0) {
      const at = this.project(state.puller, state.camera);
      this.words(ctx, '!', at.x, at.y, base * (1.1 + state.windup * 1.1), '#ff5a3c', 1, field);
    }

    this.pops = this.pops.filter((pop) => pop.age < POP_TIME);
    for (const pop of this.pops) {
      pop.age += dt;
      const grow = state.steady ? 1 : Math.min(1, pop.age * 9) * (1 + Math.max(0, 0.18 - pop.age) * 2.4);
      this.words(ctx, pop.text, pop.x, pop.y - pop.age * 46, base * pop.size * grow, pop.colour, Math.min(1, (POP_TIME - pop.age) * 3), field);
    }
  }

  /** One line of outlined lettering, shrunk and moved as needed to stay in the field. */
  private words(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, fill: string, alpha: number, field: Field): void {
    let px = Math.max(8, size);
    const set = (): number => { ctx.font = `900 ${px.toFixed(1)}px ${FACE}`; return ctx.measureText(text).width + px * 0.3; };
    let room = set();
    const wide = field.right - field.left;
    if (room > wide) { px *= wide / room; room = set(); }
    const cx = Math.min(Math.max(x, field.left + room / 2), field.right - room / 2);
    const cy = Math.min(Math.max(y, field.top + px * 0.65), field.bottom - px * 0.65);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.lineWidth = px * 0.24;
    ctx.strokeStyle = INK;
    ctx.strokeText(text, cx, cy);
    ctx.fillStyle = fill;
    ctx.fillText(text, cx, cy);
    ctx.globalAlpha = 1;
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
