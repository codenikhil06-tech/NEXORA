/*
 * Shared state between the page (DOM) and the 3D world. Plain mutable values:
 * the page writes them on interaction, the world reads them every frame, and
 * React never re-renders for them.
 */
export const stage = {
  /** True while every scene is drawn once, before the world is shown. */
  warm: true,
  still: false, // reduced motion
  dark: false,
  pointer: { x: 0, y: 0 }, // -0.5..0.5
  progress: {}, // section id -> 0..1 through that section
  weight: {}, // section id -> 0..1 how much it is on screen
  service: 0, // the 3D model on the pedestal
  category: null,
  spin: { x: 0.2, y: 0, vx: 0, vy: 0, dragging: false },
  labels: [],
  fit: null, // where the scene on show sits in the page, see fit.js
};

export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smooth = (x) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
export const lerp = (a, b, t) => a + (b - a) * t;

let webgl;
/** False without WebGL 2 or on software rendering. */
export function canRunWorld() {
  if (webgl !== undefined) return webgl;
  try {
    const gl = document
      .createElement("canvas")
      .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    webgl = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}
/** The world failed after starting: the page goes on as if it never could. */
export function giveUpWorld() {
  webgl = false;
}
