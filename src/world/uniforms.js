import * as THREE from "three";

/** Uniforms shared by the backdrop and the project screen. */
export const world = {
  uTime: { value: 0 },
  uAspect: { value: 1 },
  uLight: { value: 0 }, // 1 on light sections
  uFloor: { value: 1 },
  uFocus: { value: new THREE.Vector3() },
  uPointer: { value: new THREE.Vector2() },
};
