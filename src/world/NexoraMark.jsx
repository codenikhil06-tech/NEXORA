import { useMemo } from "react";
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const HALF = 1.5; // half the width of the mark
const smooth = THREE.MathUtils.smoothstep;

/** Colour every vertex from its position, blending `from` into `to`. */
function paint(geometry, from, to, blend) {
  const [a, b, c] = [new THREE.Color(from), new THREE.Color(to), new THREE.Color()];
  const p = geometry.attributes.position;
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) c.copy(a).lerp(b, blend(p.getX(i), p.getY(i))).toArray(out, i * 3);
  geometry.setAttribute("color", new THREE.BufferAttribute(out, 3));
  return geometry;
}

/** The two upright blue ends of the ribbon. */
function upright(side) {
  const s = new THREE.Shape();
  s.moveTo(-1.5, 0.62);
  s.lineTo(-1.5, -1.3);
  s.lineTo(-0.74, -0.8);
  s.lineTo(-0.74, 0.62);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    bevelSegments: 4,
  });
  if (side > 0) g.rotateZ(Math.PI);
  return paint(g, "#0b2bb8", "#2f6dff", (x, y) => smooth(Math.abs(y), 0.2, 1.3) * 0.75 + smooth(Math.abs(x), 0.9, 1.5) * 0.25);
}

/** The silver band that folds across the front, curling back at both ends. */
function band() {
  // Upper outline: a rounded shoulder, then a straight run down to the right.
  const path = new THREE.CurvePath();
  const v = (x, y) => new THREE.Vector2(x, y);
  path.add(new THREE.CubicBezierCurve(v(-HALF, 0.5), v(-HALF, 0.96), v(-1.14, 1.15), v(-0.86, 1.12)));
  path.add(new THREE.CubicBezierCurve(v(-0.86, 1.12), v(-0.62, 1.09), v(-0.5, 0.95), v(-0.36, 0.84)));
  path.add(new THREE.LineCurve(v(-0.36, 0.84), v(HALF, -0.5)));
  const outline = path.curves.flatMap((c) => c.getPoints(60));
  const top = (x) => {
    const i = Math.max(1, outline.findIndex((q) => q.x >= x - 1e-6));
    const [a, b] = [outline[i - 1], outline[i]];
    return b.x === a.x ? b.y : THREE.MathUtils.lerp(a.y, b.y, THREE.MathUtils.clamp((x - a.x) / (b.x - a.x), 0, 1));
  };
  const bottom = (x) => -top(-x); // the mark is point-symmetric

  const [NX, NY, THICK] = [110, 16, 0.11];
  const point = (i, j, back) => {
    // Columns bunch toward the ends, where the outline curves most.
    const x = -HALF * Math.cos((i / NX) * Math.PI);
    const y = THREE.MathUtils.lerp(bottom(x), top(x), j / NY);
    const along = Math.abs(x * 0.81 - y * 0.59) / 1.5;
    const across = (j / NY) * 2 - 1;
    const z = 0.2 - 0.3 * along ** 3 - 0.05 * across ** 2;
    return [x, y, back ? z - THICK : z];
  };
  const pos = [];
  const quad = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j < NY; j++) {
      quad(point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1));
      quad(point(i, j + 1, 1), point(i + 1, j + 1, 1), point(i + 1, j, 1), point(i, j, 1));
    }
    quad(point(i, NY), point(i + 1, NY), point(i + 1, NY, 1), point(i, NY, 1));
    quad(point(i, 0, 1), point(i + 1, 0, 1), point(i + 1, 0), point(i, 0));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return paint(toCreasedNormals(g, 0.7), "#ffffff", "#aebbe8", (x, y) => smooth(Math.abs(x + 0.35 * y), 0.15, 1.35));
}

/** The NEXORA folded-ribbon N, modelled from the logo. */
export default function NexoraMark(props) {
  const [left, right, fold] = useMemo(() => [upright(-1), upright(1), band()], []);
  return (
    <group {...props}>
      {[left, right].map((g, i) => (
        <mesh key={i} geometry={g} castShadow receiveShadow position-z={-0.42}>
          <meshPhysicalMaterial vertexColors emissive="#1d46e8" emissiveIntensity={0.28} roughness={0.3} metalness={0.1} clearcoat={1} clearcoatRoughness={0.12} />
        </mesh>
      ))}
      <mesh geometry={fold} castShadow receiveShadow>
        <meshPhysicalMaterial vertexColors emissive="#d5defc" emissiveIntensity={0.22} roughness={0.32} metalness={0.05} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
    </group>
  );
}
