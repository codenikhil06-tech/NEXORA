/*
 * Glass for the 3D scenes. A light shader rather than real refraction: the
 * faces are shaded by direction and height, so many layers can overlap and
 * still run on office laptops.
 */
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useDark } from "../lib/theme";

const VERT = /* glsl */ `
  varying vec3 vN, vView;
  varying float vH;
  uniform float uH;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - w.xyz);
    vH = clamp(position.y / uH + 0.5, 0.0, 1.0);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;
const FRAG = /* glsl */ `
  uniform vec3 uTop, uLow, uRim;
  uniform float uAlpha;
  varying vec3 vN, vView;
  varying float vH;
  void main() {
    vec3 n = normalize(vN);
    float up = max(n.y, 0.0);
    // Light pools at the foot of each side and thins toward the top.
    vec3 col = mix(uLow, uTop, max(smoothstep(0.0, 0.95, vH), up * 0.85));
    float edge = pow(1.0 - abs(dot(n, normalize(vView))), 2.5);
    float key = pow(max(dot(n, normalize(vec3(-0.5, 0.75, 0.55))), 0.0), 6.0);
    col = mix(col, uRim, clamp(edge * 0.7 + key * 0.45, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(uAlpha + edge * 0.35 + (1.0 - vH) * 0.12, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;

// [top, low, rim] for each theme.
const TONES = {
  clear: { light: ["#f1f6ff", "#93b7ff", "#ffffff"], dark: ["#1b3263", "#2350a8", "#8fc0ff"] },
  blue: { light: ["#a8c8ff", "#2f6df0", "#eaf3ff"], dark: ["#2457c9", "#1a3f9c", "#9ccbff"] },
  cyan: { light: ["#c2efff", "#22b4f7", "#ffffff"], dark: ["#1f86cf", "#1597e6", "#bdeeff"] },
};

export function Glass({ tone = "clear", alpha = 0.7, height = 1 }) {
  const dark = useDark();
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: new THREE.Color() },
          uLow: { value: new THREE.Color() },
          uRim: { value: new THREE.Color() },
          uAlpha: { value: 1 },
          uH: { value: 1 },
        },
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );
  useEffect(() => {
    const [top, low, rim] = TONES[tone][dark ? "dark" : "light"];
    const u = material.uniforms;
    u.uTop.value.set(top);
    u.uLow.value.set(low);
    u.uRim.value.set(rim);
    u.uAlpha.value = alpha;
    u.uH.value = height;
  }, [material, tone, alpha, height, dark]);
  return <primitive object={material} attach="material" />;
}

function outline(w, d, r) {
  const s = new THREE.Shape();
  const [x, y] = [w / 2, d / 2];
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

/** A rounded glass block standing on y = 0, with bright polished edges. */
export function Slab({ w, d = w, h, r = 0.3, tone, alpha, rim = 0.012, order = 0, ...props }) {
  const dark = useDark();
  const { body, edge } = useMemo(() => {
    const shape = outline(w, d, r);
    const g = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 10 });
    g.rotateX(-Math.PI / 2);
    g.translate(0, -h / 2, 0);
    const line = shape.getSpacedPoints(96).map((p) => new THREE.Vector3(p.x, 0, -p.y));
    const curve = new THREE.CatmullRomCurve3(line.slice(0, -1), true);
    return { body: g, edge: new THREE.TubeGeometry(curve, 128, rim, 5, true) };
  }, [w, d, h, r, rim]);
  return (
    <group {...props}>
      <mesh geometry={body} position-y={h / 2} renderOrder={order}>
        <Glass tone={tone} alpha={alpha} height={h} />
      </mesh>
      {[0, h].map((y) => (
        <mesh key={y} geometry={edge} position-y={y} renderOrder={order + 0.1}>
          <meshBasicMaterial color={dark ? "#7db8ff" : "#ffffff"} transparent opacity={y ? 0.95 : 0.55} toneMapped={false} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

let blob;
/** A soft round falloff, used for contact shadows and pools of light. */
export function softTexture() {
  if (blob) return blob;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.45, "rgba(255,255,255,0.42)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  blob = new THREE.CanvasTexture(c);
  return blob;
}

/** Light or shadow lying on the floor under an object. */
export function Pool({ size, light = "#5b8def", dark = "#2f7bff", opacity = 0.4, ...props }) {
  const isDark = useDark();
  return (
    <mesh rotation-x={-Math.PI / 2} renderOrder={-1} {...props}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={softTexture()} color={isDark ? dark : light} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
