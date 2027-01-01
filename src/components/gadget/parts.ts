import { CanvasTexture, LinearFilter, RepeatWrapping, Shape } from "three";

export const cream = "#EFEFED";
export const black = "#121212";
export const orange = "#FF5A1F";

// One unit per reference pixel, centered on the housing. Positive Z faces the viewer.
export const body = { width: 840, height: 1014, radius: 148, front: -6 };
export const display = { width: 722, height: 398, radius: 82, y: 249 };

export function rounded(width: number, height: number, radius: number) {
  const x = width / 2 - radius;
  const y = height / 2 - radius;
  const shape = new Shape();
  const quarter = Math.PI / 2;
  shape.absarc(x, y, radius, 0, quarter, false);
  shape.absarc(-x, y, radius, quarter, 2 * quarter, false);
  shape.absarc(-x, -y, radius, 2 * quarter, 3 * quarter, false);
  shape.absarc(x, -y, radius, 3 * quarter, 4 * quarter, false);
  shape.closePath();
  return shape;
}

let cachedGrain: CanvasTexture | null = null;
let cachedBadge: CanvasTexture | null = null;

/** Procedural bead-blasted ABS plastic roughness texture (cached singleton). */
export function getPlasticGrainTexture(): CanvasTexture | null {
  if (typeof document === "undefined") return null;
  if (cachedGrain) return cachedGrain;

  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(size, size);
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < img.data.length; i += 4) {
    // 0.39 - 0.57 roughness band for tactile matte-satin ABS housing
    const v = Math.floor(100 + rand() * 46);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  const tex = new CanvasTexture(canvas);
  tex.wrapS = RepeatWrapping;
  tex.wrapT = RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.minFilter = LinearFilter;
  tex.magFilter = LinearFilter;
  tex.needsUpdate = true;
  cachedGrain = tex;
  return tex;
}

/** Crisp debossed serial mark texture for the FrontPanel badge plate. */
export function getSerialBadgeTexture(): CanvasTexture | null {
  if (typeof document === "undefined") return null;
  if (cachedBadge) return cachedBadge;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "700 62px 'JetBrains Mono', ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Subtle lower highlight for debossed look
  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  ctx.fillText("GK — 01", canvas.width / 2, canvas.height / 2 + 2.5);
  // Recessed dark ink
  ctx.fillStyle = "rgba(62, 52, 41, 0.62)";
  ctx.fillText("GK — 01", canvas.width / 2, canvas.height / 2);

  const tex = new CanvasTexture(canvas);
  tex.minFilter = LinearFilter;
  tex.magFilter = LinearFilter;
  tex.needsUpdate = true;
  cachedBadge = tex;
  return tex;
}
