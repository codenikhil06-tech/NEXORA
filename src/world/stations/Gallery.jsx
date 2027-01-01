/* Full-width project screen whose images dissolve through sliding columns. */
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "../../projects";
import { useDark } from "../../lib/theme";
import { FITTED_SCREEN } from "../fit";
import { standBack } from "../rig";
import { screenTexture } from "../screens";
import { stage } from "../stage";
import { world } from "../uniforms";

const FRAG = /* glsl */ `
  uniform sampler2D uA, uB;
  uniform float uMix, uRatio, uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  vec2 cover(vec2 uv) { // keep 16:10 images undistorted, top in view
    float r = uRatio / 1.6;
    return r > 1.0 ? vec2(uv.x, (uv.y - 1.0) / r + 1.0) : vec2((uv.x - 0.5) * r + 0.5, uv.y);
  }
  void main() {
    float cols = 8.0;
    float c = floor(vUv.x * cols) / cols;
    float k = smoothstep(0.0, 1.0, clamp(uMix * 1.7 - c * 0.7, 0.0, 1.0));
    float bow = sin(k * 3.14159);
    vec2 uv = (vUv - 0.5) * (0.97 - bow * 0.05) + 0.5 - uPointer * 0.012;
    float inner = (fract(vUv.x * cols) - 0.5) * 0.05 * bow;
    vec3 a = texture2D(uA, cover(uv + vec2(inner, k * 0.32))).rgb;
    vec3 b = texture2D(uB, cover(uv + vec2(inner, (k - 1.0) * 0.32))).rgb;
    vec3 col = mix(a, b, k) ;
    // Rounded corners.
    vec2 h = vec2(uRatio, 1.0) * 0.5;
    vec2 q = abs((vUv - 0.5) * vec2(uRatio, 1.0)) - h + 0.045;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.045;
    // A fine polished edge, so a light screen stands off a light page.
    col = mix(col, vec3(0.42, 0.62, 0.98), smoothstep(-0.006, -0.0035, d) * 0.75);
    gl_FragColor = vec4(col, smoothstep(0.0, -0.0025, d));
    #include <colorspace_fragment>
  }
`;

export default function Gallery() {
  const ref = useRef(null);
  const dark = useDark();
  const images = useTexture(PROJECTS.map((p) => p.image));
  const textures = useMemo(
    () => PROJECTS.map((p, i) => (p.screen ? screenTexture(p.screen, dark) : images[i])),
    [images, dark],
  );
  const size = useThree((s) => s.size);
  const narrow = size.width < size.height;
  const ratio = narrow ? 1.35 : 1.6;

  const material = useMemo(() => {
    images.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
    });
    return new THREE.ShaderMaterial({
      uniforms: {
        uA: { value: null },
        uB: { value: null },
        uMix: { value: 0 },
        uRatio: { value: 2 },
        uTime: world.uTime,
        uPointer: world.uPointer,
      },
      vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: FRAG,
      transparent: true,
    });
  }, [images]);

  useFrame(({ camera }) => {
    const at = (stage.progress.work ?? 0) * (PROJECTS.length - 1);
    const i = Math.min(Math.floor(at), PROJECTS.length - 2);
    const u = material.uniforms;
    u.uA.value = textures[i];
    u.uB.value = textures[i + 1];
    u.uMix.value = THREE.MathUtils.smoothstep(at - i, 0.25, 0.75);
    // Fill the frame while held; stand back and tilt while arriving.
    const inn = 1 - (stage.weight.work ?? 0);
    const visibleH = 2 * 8.4 * standBack(size.width / size.height) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const visibleW = visibleH * (size.width / size.height);
    // Set into the page, the whole screen shows, uncropped.
    const r = stage.fit ? FITTED_SCREEN.ratio : ratio;
    const w = stage.fit ? FITTED_SCREEN.width : Math.min(visibleW * (narrow ? 0.9 : 0.6), visibleH * 0.78 * ratio);
    u.uRatio.value = r;
    ref.current.scale.set(w, w / r, 1);
    ref.current.rotation.set(-inn * 0.35, stage.pointer.x * 0.05, 0);
  });

  return (
    <mesh ref={ref} material={material}>
      <planeGeometry />
    </mesh>
  );
}
