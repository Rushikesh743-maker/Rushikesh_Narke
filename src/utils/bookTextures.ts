import * as THREE from 'three';
import { BookDesignSpec, ProjectEmblem } from '../data/projectLibrary';

const spineCache = new Map<string, THREE.CanvasTexture>();
let pagesCache: THREE.CanvasTexture | null = null;
let clothBumpCache: THREE.CanvasTexture | null = null;

function drawEmblem(
  ctx: CanvasRenderingContext2D,
  emblem: ProjectEmblem,
  cx: number,
  cy: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (emblem) {
    case 'shield': {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 22);
      ctx.lineTo(cx + 18, cy - 12);
      ctx.lineTo(cx + 14, cy + 10);
      ctx.lineTo(cx, cy + 22);
      ctx.lineTo(cx - 14, cy + 10);
      ctx.lineTo(cx - 18, cy - 12);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'gauge': {
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 18, Math.PI, 0, false);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy + 6);
      ctx.lineTo(cx + 12, cy - 8);
      ctx.stroke();
      break;
    }
    case 'wave': {
      const bars = [-14, -7, 0, 7, 14];
      const heights = [10, 20, 28, 18, 12];
      bars.forEach((dx, i) => {
        const h = heights[i];
        ctx.beginPath();
        ctx.moveTo(cx + dx, cy - h / 2);
        ctx.lineTo(cx + dx, cy + h / 2);
        ctx.stroke();
      });
      break;
    }
    case 'network': {
      const pts: [number, number][] = [
        [cx - 15, cy - 12],
        [cx + 15, cy - 10],
        [cx, cy + 14],
      ];
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.stroke();
      pts.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case 'stadium': {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 20, 12, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 10, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'beacon': {
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 13, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 21, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      break;
    }
    case 'medical': {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx, cy + 16);
      ctx.moveTo(cx - 16, cy);
      ctx.lineTo(cx + 16, cy);
      ctx.stroke();
      break;
    }
    case 'link': {
      ctx.beginPath();
      ctx.arc(cx - 8, cy, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 8, cy, 11, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'pulse': {
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy);
      ctx.lineTo(cx - 10, cy);
      ctx.lineTo(cx - 4, cy - 15);
      ctx.lineTo(cx + 5, cy + 15);
      ctx.lineTo(cx + 11, cy);
      ctx.lineTo(cx + 22, cy);
      ctx.stroke();
      break;
    }
    case 'orbit': {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 21, 9, -0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

/**
 * Generates and caches a crisp 256x1024 bookcloth spine texture with
 * volume badge, vertical title typography, embossed trims, and domain emblem.
 */
export function getBookSpineTexture(spec: BookDesignSpec, title: string): THREE.CanvasTexture {
  const cacheKey = `${spec.volume}:${title}:${spec.spineColor}`;
  const cached = spineCache.get(cacheKey);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = spec.spineColor;
  ctx.fillRect(0, 0, 256, 1024);

  // Subtle woven linen striation on spine
  for (let y = 0; y < 1024; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(0, y, 256, 2);
  }

  // Spine vertical side shading for subtle cylindrical claymation roundness
  const sideGrad = ctx.createLinearGradient(0, 0, 256, 0);
  sideGrad.addColorStop(0, 'rgba(0,0,0,0.22)');
  sideGrad.addColorStop(0.16, 'rgba(255,255,255,0.06)');
  sideGrad.addColorStop(0.5, 'rgba(255,255,255,0.0)');
  sideGrad.addColorStop(0.84, 'rgba(255,255,255,0.04)');
  sideGrad.addColorStop(1, 'rgba(0,0,0,0.24)');
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 0, 256, 1024);

  // Top and bottom embossed gold/platinum spine bands
  ctx.fillStyle = spec.accentColor;
  ctx.fillRect(28, 64, 200, 5);
  ctx.fillRect(28, 76, 200, 2);
  ctx.fillRect(28, 944, 200, 2);
  ctx.fillRect(28, 954, 200, 5);

  // Crisp top volume numeral
  ctx.fillStyle = spec.accentColor;
  ctx.font = 'bold 34px "Cascadia Code", Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.volume, 128, 124);

  // Centered vertical title rotated cleanly (-90deg reading bottom-to-top)
  ctx.save();
  ctx.translate(128, 505);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = spec.textColor;
  const fontSize = title.length > 13 ? 42 : title.length > 10 ? 48 : 56;
  ctx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 0, 0);
  ctx.restore();

  // Bottom project-specific geometric foil emblem
  drawEmblem(ctx, spec.emblem, 128, 865, spec.accentColor);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  spineCache.set(cacheKey, tex);
  return tex;
}

/**
 * Tactile matte bookcloth micro-bump shared by all library volumes.
 */
export function getBookClothBumpTexture(): THREE.CanvasTexture {
  if (clothBumpCache) return clothBumpCache;

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);

  for (let y = 0; y < 128; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? '#8e8e8e' : '#727272';
    ctx.fillRect(0, y, 128, 1);
  }
  for (let x = 0; x < 128; x += 3) {
    ctx.fillStyle = x % 6 === 0 ? 'rgba(155,155,155,0.45)' : 'rgba(105,105,105,0.45)';
    ctx.fillRect(x, 0, 1, 128);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  tex.needsUpdate = true;
  clothBumpCache = tex;
  return tex;
}

/**
 * Warm cream stacked-paper edge texture for book page blocks.
 */
export function getBookPagesTexture(): THREE.CanvasTexture {
  if (pagesCache) return pagesCache;

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#efe5d3';
  ctx.fillRect(0, 0, 128, 256);

  for (let x = 0; x < 128; x += 3) {
    ctx.fillStyle = x % 6 === 0 ? 'rgba(176, 158, 130, 0.22)' : 'rgba(255, 250, 240, 0.28)';
    ctx.fillRect(x, 0, 1, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  pagesCache = tex;
  return tex;
}
