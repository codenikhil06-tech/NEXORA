/* Product screens as textures: one per screen and theme, painted on demand. */
import * as THREE from "three";
import { paintChip, paintScreen } from "./paint";

const cache = new Map();
function texture(key, paint) {
  if (!cache.has(key)) {
    const t = new THREE.CanvasTexture(paint());
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    cache.set(key, t);
  }
  return cache.get(key);
}

export const screenTexture = (id, dark = false) => texture(`${id}-${dark}`, () => paintScreen(id, dark));
export const chipTexture = (id, dark = false) => texture(`chip-${id}-${dark}`, () => paintChip(id, dark));
