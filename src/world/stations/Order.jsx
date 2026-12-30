/*
 * Scattered records to one system: loose sheets of paper, which settle into
 *  a finished dashboard as the section is scrolled.
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { clamp01, stage } from "../stage";
import { world } from "../uniforms";

const [COLS, ROWS] = [26, 17];
const COUNT = COLS * ROWS;

/** What each tile becomes: a colour and a height in the finished picture. */
function picture(c, r) {
  const PAPER = 0, BLUE = 1, SKY = 2, VIOLET = 3, DARK = 4;
  if (r >= 15) return [c < 5 ? BLUE : c > 21 ? VIOLET : DARK, 0.1]; // header
  if (c < 4) return [r % 3 === 1 ? BLUE : DARK, r % 3 === 1 ? 0.14 : 0.06]; // sidebar
  if (r === 14 || c === 4 || r === 7) return [DARK, 0.03];
  if (r > 7 && c < 18) {
    // Rising line chart.
    const line = 8 + Math.round(((c - 5) / 12) * 4.4 + Math.sin(c * 1.1) * 0.9);
    return r === line ? [SKY, 0.5] : r < line ? [BLUE, 0.16] : [DARK, 0.05];
  }
  if (c === 18) return [DARK, 0.03];
  if (r > 7) {
    const d = Math.hypot(c - 22, r - 10.5);
    return d > 1.6 && d < 3 ? [r > 10 ? VIOLET : SKY, 0.45] : [DARK, 0.05];
  }
  if (c < 15) {
    const h = [2, 4, 3, 5, 6][Math.floor((c - 5) / 2)] ?? 0;
    return (c - 5) % 2 === 0 && r < h ? [h === 6 ? VIOLET : BLUE, 0.55] : [DARK, 0.05];
  }
  return r % 2 && c > 15 ? [c < 21 ? PAPER : c === 24 ? SKY : DARK, 0.12] : [DARK, 0.05];
}

export default function Order() {
  const mesh = useRef(null);
  const data = useMemo(() => {
    const palette = ["#f4f6fa", "#1f57d8", "#7ea2e8", "#12295f", "#d5dce9"].map((c) => new THREE.Color(c));
    return Array.from({ length: COUNT }, (_, i) => {
      const [c, r] = [i % COLS, Math.floor(i / COLS)];
      const rnd = (k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
      const [tone, h] = picture(c, r);
      const x = (c - (COLS - 1) / 2) * 0.285;
      return {
        angle: rnd(1) * Math.PI * 2,
        radius: 1 + rnd(2) * 3.1,
        y: (rnd(3) - 0.5) * 5.2 + 1.7,
        speed: 0.02 + rnd(4) * 0.03,
        spin: [rnd(5) * 6, rnd(6) * 6, rnd(7) * 6],
        // The finished wall curves gently toward the reader.
        end: [x, (r - (ROWS - 1) / 2) * 0.285 + 1.6, x * x * 0.045 - 0.4],
        bend: -x * 0.09,
        h,
        color: palette[tone],
        delay: rnd(8) * 0.32 + (c / COLS) * 0.26,
      };
    });
  }, []);
  const tmp = useMemo(
    () => ({ o: new THREE.Object3D(), q: new THREE.Quaternion(), e: new THREE.Euler(), c: new THREE.Color(), paper: new THREE.Color("#f1ead9") }),
    [],
  );

  useFrame(() => {
    const p = clamp01((stage.progress.problem ?? 0) * 1.12);
    const t = world.uTime.value;
    for (let i = 0; i < COUNT; i++) {
      const d = data[i];
      const raw = clamp01((p - d.delay * 0.9 - 0.06) / 0.42);
      const k = raw * raw * (3 - 2 * raw);
      const a = d.angle + t * d.speed + k * 0.9;
      const r = d.radius;
      tmp.o.position.set(
        THREE.MathUtils.lerp(Math.cos(a) * r, d.end[0], k),
        THREE.MathUtils.lerp(d.y + Math.sin(t * 0.3 + i) * 0.06, d.end[1], k),
        THREE.MathUtils.lerp(Math.sin(a) * r * 0.75, d.end[2] + d.h * 0.5, k),
      );
      tmp.o.quaternion.setFromEuler(tmp.e.set(d.spin[0] + t * d.speed * 2, d.spin[1] + t * d.speed, d.spin[2]));
      tmp.o.quaternion.slerp(tmp.q.setFromEuler(tmp.e.set(0, d.bend, 0)), k);
      const s = 0.25;
      tmp.o.scale.set(THREE.MathUtils.lerp(0.36, s, k), THREE.MathUtils.lerp(0.48, s, k), THREE.MathUtils.lerp(0.012, 0.05 + d.h, k));
      tmp.o.updateMatrix();
      mesh.current.setMatrixAt(i, tmp.o.matrix);
      mesh.current.setColorAt(i, tmp.c.copy(tmp.paper).lerp(d.color, k));
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} scale={0.86} position-y={0.25} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <boxGeometry />
      <meshPhysicalMaterial roughness={0.34} metalness={0.1} clearcoat={0.7} clearcoatRoughness={0.25} />
    </instancedMesh>
  );
}
