/* The calm backdrop every section shares: a toned wall and a measured floor. */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { world } from "./uniforms";

const SKY_FRAG = /* glsl */ `
  uniform float uLight, uAspect;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  vec3 srgb(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    p.x *= uAspect;
    // One soft key light behind the product, nothing moving.
    float a = exp(-1.25 * length((p - vec2(0.75, 0.25)) * vec2(0.72, 1.0)));
    vec3 navy = mix(srgb(8.0, 17.0, 41.0), srgb(30.0, 62.0, 138.0), a * 0.85);
    vec3 paper = mix(srgb(226.0, 231.0, 239.0), srgb(249.0, 250.0, 251.0), smoothstep(0.05, 0.75, a + (1.0 - vUv.y) * 0.12));
    vec3 col = mix(navy, paper, uLight);
    vec2 g = abs(fract(p * 5.0) - 0.5);
    float line = smoothstep(0.4915, 0.5, max(g.x, g.y));
    col = mix(col, mix(srgb(120.0, 150.0, 220.0), srgb(120.0, 136.0, 168.0), uLight), line * mix(0.1 * a + 0.015, 0.13, uLight));
    col += (hash(gl_FragCoord.xy) - 0.5) * 0.004; // hides banding
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

function Sky() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: world,
        vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",
        fragmentShader: SKY_FRAG,
        depthWrite: false,
        depthTest: false,
      }),
    [],
  );
  return (
    <mesh material={material} frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

const FLOOR_FRAG = /* glsl */ `
  uniform float uFloor, uLight;
  uniform vec3 uFocus;
  varying vec3 vWorld;
  float lines(vec2 p, float w) {
    vec2 g = abs(fract(p - 0.5) - 0.5) / fwidth(p);
    return 1.0 - min(min(g.x, g.y) / w, 1.0);
  }
  void main() {
    vec2 p = vWorld.xz;
    float d = length(p - uFocus.xz);
    float fade = exp(-d * d * 0.008);
    // The soft shadow of whatever stands here, then a fine grid.
    float shade = exp(-pow(length((p - uFocus.xz) * vec2(0.3, 0.75)), 2.0)) * mix(0.0, 0.3, uLight);
    float grid = lines(p * 0.5, 1.2) * fade * mix(0.22, 0.3, uLight);
    vec3 col = mix(vec3(0.24, 0.38, 0.8), vec3(0.2, 0.28, 0.45), uLight);
    gl_FragColor = vec4(col, max(shade, grid) * uFloor);
    #include <colorspace_fragment>
  }
`;

function Floor() {
  const ref = useRef(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: world,
        vertexShader:
          "varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        fragmentShader: FLOOR_FRAG,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );
  useFrame(() => {
    ref.current.position.set(world.uFocus.value.x, -1.0, world.uFocus.value.z);
    ref.current.visible = world.uFloor.value > 0.01;
  });
  return (
    <mesh ref={ref} material={material} rotation-x={-Math.PI / 2} frustumCulled={false} renderOrder={-5}>
      <planeGeometry args={[50, 50]} />
    </mesh>
  );
}

export default function Atmosphere() {
  return (
    <>
      <Sky />
      <Floor />
    </>
  );
}
