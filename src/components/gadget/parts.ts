import { Shape } from "three";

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
