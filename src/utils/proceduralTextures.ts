import * as THREE from 'three';

let cachedWoodTex: THREE.CanvasTexture | null = null;
let cachedFabricBump: THREE.CanvasTexture | null = null;
let cachedPlasterBump: THREE.CanvasTexture | null = null;
let cachedOakFloorTex: THREE.CanvasTexture | null = null;
let cachedRugTex: THREE.CanvasTexture | null = null;

function seededNoise(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Subtle warm walnut woodgrain texture for bookshelf, coffee table, and lamp trim.
 */
export function getWoodGrainTexture(): THREE.CanvasTexture {
  if (cachedWoodTex) return cachedWoodTex;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const rand = seededNoise(42);

  ctx.fillStyle = '#a8764d';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    const tone = 0.88 + rand() * 0.22;
    ctx.fillStyle = `rgba(${Math.round(138 * tone)}, ${Math.round(92 * tone)}, ${Math.round(58 * tone)}, 0.26)`;
    ctx.fillRect(0, y, 256, 1 + (rand() > 0.6 ? 1 : 0));
  }

  for (let i = 0; i < 48; i++) {
    const y = rand() * 256;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(92, 56, 32, 0.20)' : 'rgba(196, 148, 104, 0.18)';
    ctx.lineWidth = 1 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + (rand() - 0.5) * 8, 170, y + (rand() - 0.5) * 8, 256, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedWoodTex = tex;
  return tex;
}

/**
 * Soft woven fabric bump map for sofa upholstery, throw pillows, and linen lampshade.
 */
export function getFabricWeaveBumpTexture(): THREE.CanvasTexture {
  if (cachedFabricBump) return cachedFabricBump;

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const rand = seededNoise(108);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);

  for (let y = 0; y < 128; y += 4) {
    for (let x = 0; x < 128; x += 4) {
      const checker = ((x + y) / 4) % 2 === 0;
      const v = (checker ? 144 : 112) + Math.round((rand() - 0.5) * 16);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 3, 3);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.needsUpdate = true;
  cachedFabricBump = tex;
  return tex;
}

/**
 * Soft handcrafted matte clay/plaster micro-bump for walls and ceramic objects.
 */
export function getPlasterBumpTexture(): THREE.CanvasTexture {
  if (cachedPlasterBump) return cachedPlasterBump;

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const rand = seededNoise(77);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);

  for (let i = 0; i < 420; i++) {
    const v = 112 + Math.round(rand() * 32);
    ctx.fillStyle = `rgba(${v},${v},${v},0.32)`;
    ctx.beginPath();
    ctx.arc(rand() * 128, rand() * 128, 2 + rand() * 7, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  cachedPlasterBump = tex;
  return tex;
}

/**
 * Wide warm honey-oak floorboard texture for matte hardwood living room flooring.
 */
export function getOakFloorTexture(): THREE.CanvasTexture {
  if (cachedOakFloorTex) return cachedOakFloorTex;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const rand = seededNoise(313);

  ctx.fillStyle = '#d6c1a3';
  ctx.fillRect(0, 0, 512, 512);

  const plankHeight = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankHeight;
    const offset = (row % 2) * 128 + Math.round(rand() * 32);
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      const warmth = 0.93 + rand() * 0.13;
      ctx.fillStyle = `rgb(${Math.round(212 * warmth)}, ${Math.round(189 * warmth)}, ${Math.round(157 * warmth)})`;
      ctx.fillRect(x, y, 256, plankHeight);

      // Soft grain streaks inside plank
      for (let g = 0; g < 14; g++) {
        const gy = y + rand() * plankHeight;
        ctx.fillStyle = rand() > 0.5 ? 'rgba(155, 125, 92, 0.11)' : 'rgba(235, 220, 198, 0.14)';
        ctx.fillRect(x + 2, gy, 252, 1.5);
      }

      // Plank joint seams
      ctx.strokeStyle = 'rgba(130, 102, 74, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 256, plankHeight);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedOakFloorTex = tex;
  return tex;
}

/**
 * Cozy oatmeal-cream woven rug texture with sage-green and muted terracotta border bands.
 */
export function getRugTexture(): THREE.CanvasTexture {
  if (cachedRugTex) return cachedRugTex;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const rand = seededNoise(901);

  // Warm oatmeal wool base
  ctx.fillStyle = '#e7dccb';
  ctx.fillRect(0, 0, 512, 512);

  // Soft woven cross-threads
  for (let y = 0; y < 512; y += 3) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(205, 190, 168, 0.25)' : 'rgba(248, 242, 232, 0.22)';
    ctx.fillRect(0, y, 512, 2);
  }
  for (let x = 0; x < 512; x += 6) {
    ctx.fillStyle = 'rgba(190, 174, 152, 0.12)';
    ctx.fillRect(x, 0, 2, 512);
  }

  // Muted terracotta inner frame band
  ctx.strokeStyle = 'rgba(176, 105, 79, 0.72)';
  ctx.lineWidth = 14;
  ctx.strokeRect(30, 30, 452, 452);

  // Soft sage-green accent pinstripe
  ctx.strokeStyle = 'rgba(108, 138, 118, 0.72)';
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 48, 416, 416);

  // Subtle geometric diamond weave accents near ends
  ctx.strokeStyle = 'rgba(176, 105, 79, 0.36)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const cx = 96 + i * 64;
    for (const cy of [76, 436]) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx + 12, cy);
      ctx.lineTo(cx, cy + 10);
      ctx.lineTo(cx - 12, cy);
      ctx.closePath();
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedRugTex = tex;
  return tex;
}
