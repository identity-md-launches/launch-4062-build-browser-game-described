// Every texture, drawn on canvases the kit makes: the rug, the dance floor, the
// wallpaper, the pyjamas, a paper moon and the soft glow round a flame.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

type Draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;

function make(kit: Kit, width: number, height: number, draw: Draw, colour = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(width, height);
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function speckle(ctx: CanvasRenderingContext2D, width: number, height: number, count: number, alpha: number): void {
  for (let i = 0; i < count; i += 1) {
    const light = Math.random() < 0.5 ? 0 : 255;
    ctx.fillStyle = `rgba(${light}, ${light}, ${light}, ${(Math.random() * alpha).toFixed(3)})`;
    ctx.fillRect(Math.random() * width, Math.random() * height, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}

function diamond(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x - w, y);
  ctx.closePath();
  ctx.fill();
}

/** A line of fat poster lettering with an outline, squeezed into `wide`. */
function lettering(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, wide: number, fill: string, edge: string): void {
  ctx.font = `900 ${size}px Rockwell, "Roboto Slab", Georgia, "Times New Roman", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.2;
  ctx.strokeStyle = edge;
  ctx.strokeText(text, x, y, wide);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y, wide);
}

/** The living room rug: borders inside borders, a medallion, and the name of the rodeo. */
export function rugTexture(kit: Kit): THREE.CanvasTexture {
  return make(kit, 512, 720, (ctx, w, h) => {
    const bands: Array<[number, string]> = [[0, '#5a1022'], [14, '#f0c25a'], [22, '#17335c'], [70, '#f0c25a'], [78, '#a81c2e']];
    for (const [inset, fill] of bands) {
      ctx.fillStyle = fill;
      ctx.fillRect(inset, inset, w - inset * 2, h - inset * 2);
    }
    for (let i = 0; i < 9; i += 1) {
      for (const y of [46, h - 46]) diamond(ctx, 46 + i * ((w - 92) / 8), y, 17, 17, i % 2 ? '#f0c25a' : '#e8e0cc');
    }
    for (let i = 1; i < 13; i += 1) {
      for (const x of [46, w - 46]) diamond(ctx, x, 46 + i * ((h - 92) / 13), 17, 17, i % 2 ? '#e8e0cc' : '#f0c25a');
    }
    const cx = w / 2;
    const cy = 312;
    const rings: Array<[number, string]> = [[1, '#f0c25a'], [0.93, '#17335c'], [0.7, '#e8e0cc'], [0.64, '#2f7d5b'], [0.4, '#f0c25a'], [0.34, '#a81c2e'], [0.16, '#e8e0cc']];
    for (const [size, fill] of rings) diamond(ctx, cx, cy, 165 * size, 205 * size, fill);
    for (const [x, y] of [[130, 135], [w - 130, 135], [130, 470], [w - 130, 470]]) {
      diamond(ctx, x, y, 34, 42, '#17335c');
      diamond(ctx, x, y, 20, 26, '#f0c25a');
    }
    // The name, woven into the end nearest the player.
    lettering(ctx, 'RUG RODEO', cx, 585, 76, 336, '#fff3d0', '#17335c');
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#000000';
    for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1.6);
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, 9000, 0.12);
  });
}

/** Woven relief, for the rug and the clothes. */
export function weaveTexture(kit: Kit): THREE.CanvasTexture {
  const texture = make(kit, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#777777';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      for (let x = 0; x < w; x += 8) {
        ctx.fillStyle = (x + y) % 16 ? '#aaaaaa' : '#444444';
        ctx.fillRect(x + 1, y + 1, 6, 6);
      }
    }
    speckle(ctx, w, h, 900, 0.25);
  }, false);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** A polished floor of dark and pale squares. One tile of the picture is two squares each way. */
export function floorTexture(kit: Kit): THREE.CanvasTexture {
  const texture = make(kit, 512, 512, (ctx, w, h) => {
    const half = w / 2;
    const tones = ['#8a5a3c', '#2c1a2c', '#2c1a2c', '#8a5a3c'];
    tones.forEach((tone, i) => {
      const x = (i % 2) * half;
      const y = Math.floor(i / 2) * half;
      ctx.fillStyle = tone;
      ctx.fillRect(x, y, half, half);
      ctx.lineWidth = 1.5;
      for (let k = 0; k < 26; k += 1) {
        ctx.strokeStyle = `rgba(${k % 2 ? '0, 0, 0' : '255, 220, 180'}, 0.07)`;
        ctx.beginPath();
        const gy = y + (k / 26) * half + Math.random() * 6;
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(x + half * 0.3, gy + Math.random() * 10, x + half * 0.6, gy - Math.random() * 10, x + half, gy);
        ctx.stroke();
      }
    });
    ctx.strokeStyle = 'rgba(12, 6, 12, 0.8)';
    ctx.lineWidth = 4;
    for (const at of [0, half, w]) {
      ctx.beginPath(); ctx.moveTo(at, 0); ctx.lineTo(at, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, at); ctx.lineTo(w, at); ctx.stroke();
    }
    speckle(ctx, w, h, 3000, 0.08);
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Striped wallpaper with a fleur in every other stripe. */
export function wallTexture(kit: Kit): THREE.CanvasTexture {
  const texture = make(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#4c2140';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#5d2b4c';
    ctx.fillRect(0, 0, w / 2, h);
    ctx.fillStyle = '#b58548';
    ctx.fillRect(0, 0, 3, h);
    ctx.fillRect(w / 2, 0, 3, h);
    for (const y of [64, 192]) {
      diamond(ctx, w * 0.25, y, 12, 30, '#a9763f');
      diamond(ctx, w * 0.25, y + 6, 26, 9, '#a9763f');
      diamond(ctx, w * 0.75, y - 64, 5, 12, '#a9763f');
    }
    speckle(ctx, w, h, 1600, 0.1);
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Pale blue pyjamas with moons on. */
export function pyjamaTexture(kit: Kit): THREE.CanvasTexture {
  const texture = make(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#8fd3f0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff3c4';
    for (let i = 0; i < 16; i += 1) {
      const x = (i % 4) * 64 + (Math.floor(i / 4) % 2) * 32 + 14;
      const y = Math.floor(i / 4) * 64 + 30;
      ctx.beginPath();
      ctx.arc(x, y, 13, 0.9, 5.4);
      ctx.arc(x + 6, y - 2, 9.5, 5, 1.2, true);
      ctx.closePath();
      ctx.fill();
    }
    speckle(ctx, w, h, 1400, 0.08);
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Creased paper, used over a moon. */
export function paperTexture(kit: Kit): THREE.CanvasTexture {
  const texture = make(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#fff0b8';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i += 1) {
      ctx.strokeStyle = i % 2 ? 'rgba(160, 110, 30, 0.22)' : 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(Math.random() * w, Math.random() * h);
      ctx.lineTo(Math.random() * w, Math.random() * h);
      ctx.stroke();
    }
    speckle(ctx, w, h, 1500, 0.08);
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function glowTexture(kit: Kit): THREE.CanvasTexture {
  return make(kit, 128, 128, (ctx, w, h) => {
    const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    glow.addColorStop(0.25, 'rgba(255, 255, 255, 0.35)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Diagonal stripes for the strip of floor a candle is about to land on. */
export function warningTexture(kit: Kit): THREE.CanvasTexture {
  return make(kit, 256, 64, (ctx, w, h) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255, 255, 255, 1)';
    for (let x = -h; x < w; x += 42) {
      ctx.beginPath();
      ctx.moveTo(x, h); ctx.lineTo(x + h, 0); ctx.lineTo(x + h + 20, 0); ctx.lineTo(x + 20, h);
      ctx.closePath();
      ctx.fill();
    }
  });
}

/** The board of a rodeo gate. */
export function boardTexture(kit: Kit): THREE.CanvasTexture {
  return make(kit, 1024, 208, (ctx, w, h) => {
    ctx.fillStyle = '#f0c25a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7d1226';
    ctx.fillRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#a81c2e';
    ctx.fillRect(20, 20, w - 40, h - 40);
    for (const x of [74, w - 74]) {
      ctx.save();
      ctx.translate(x, h / 2);
      ctx.fillStyle = '#fff3d0';
      ctx.beginPath();
      for (let i = 0; i < 10; i += 1) {
        const r = i % 2 ? 17 : 42;
        const turn = (i / 10) * Math.PI * 2 - Math.PI / 2;
        ctx.lineTo(Math.cos(turn) * r, Math.sin(turn) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    lettering(ctx, 'RUG RODEO', w / 2, h / 2 + 6, 158, 750, '#fff3d0', '#3a0a16');
    speckle(ctx, w, h, 2600, 0.12);
  });
}
