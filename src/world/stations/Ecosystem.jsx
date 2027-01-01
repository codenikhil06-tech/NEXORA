/*
 * The technology ecosystem: every tool in the stack on a turning sphere.
 *
 * Adapted from "Topology Field" in ThreeUI Community (MIT, (c) 2026 Meng To).
 * See THIRD_PARTY_NOTICES.md. The node spiral, distance-based links and pulse
 * are from the original; labels, filtering, dragging and orbits are new.
 */
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { TECHS } from "../../data";
import NexoraMark from "../NexoraMark";
import { stage } from "../stage";
import { world } from "../uniforms";

const NODES = 170;
const LINK = 0.38;
const R = 2.05;
const { damp, smoothstep } = THREE.MathUtils;

const POINTS = Array.from({ length: NODES }, (_, i) => {
  const phi = Math.acos(-1 + (2 * i + 1) / NODES);
  const theta = Math.sqrt(NODES * Math.PI) * phi;
  return new THREE.Vector3(Math.cos(theta) * Math.sin(phi), Math.cos(phi), Math.sin(theta) * Math.sin(phi)).multiplyScalar(R);
});
const OWNER = new Map(TECHS.map((_, i) => [Math.round(((i + 0.5) / TECHS.length) * (NODES - 1)), i]));

export default function Ecosystem() {
  const group = useRef(null);
  const dots = useRef(null);
  const core = useRef(null);
  const shell = useRef(null);
  const size = useThree((s) => s.size);

  const links = useMemo(() => {
    const pos = [];
    const col = [];
    for (let i = 0; i < NODES; i++)
      for (let j = i + 1; j < NODES; j++) {
        const d = POINTS[i].distanceTo(POINTS[j]) / R;
        if (d >= LINK) continue;
        const a = 0.15 + (1 - d / LINK) * 0.85;
        pos.push(...POINTS[i], ...POINTS[j]);
        col.push(0.3, 0.55, 0.98, a, 0.3, 0.55, 0.98, a);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4));
    return g;
  }, []);
  const tmp = useMemo(
    () => ({
      o: new THREE.Object3D(), v: new THREE.Vector3(), c: new THREE.Color(), n: new THREE.Vector3(), w: new Float32Array(NODES),
      dim: new THREE.Color("#5b74e6"), hot: new THREE.Color("#ffffff"),
    }),
    [],
  );

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = world.uTime.value;
    const s = stage.spin;
    shell.current.color.set(stage.dark ? "#0b1733" : "#ffffff");
    tmp.dim.set(stage.dark ? "#4a72c4" : "#a9c6f5");
    tmp.hot.set(stage.dark ? "#7dd3fc" : "#2563eb");
    if (!s.dragging) {
      s.vx = damp(s.vx, stage.still ? 0 : 0.045, 1.6, dt);
      s.vy = damp(s.vy, 0, 2, dt);
      s.y += s.vx * dt;
      s.x = damp(s.x + s.vy * dt, 0.2, 0.5, dt);
    }
    const g = group.current;
    g.rotation.set(s.x, s.y, 0);
    g.updateWorldMatrix(true, false);
    core.current.rotation.y = -s.y * 0.6;
    const onScreen = stage.weight.tech ?? 0;
    // Labels are in the page: follow its scroll, and shrink with a small sphere.
    const pageTop = stage.fit?.top ?? 0;
    const fitted = stage.fit ? Math.min(1, Math.max(0.6, (stage.fit.zoom * size.height) / 400)) : 1;

    for (let i = 0; i < NODES; i++) {
      const owner = OWNER.get(i);
      const on = owner !== undefined && (!stage.category || TECHS[owner].category === stage.category);
      tmp.w[i] = damp(tmp.w[i], on ? 1 : 0, 6, dt);
      const w = tmp.w[i];
      tmp.o.position.copy(POINTS[i]);
      tmp.o.scale.setScalar(0.019 + ((Math.sin(t * 0.5 + i * 1.7) + 1) / 2) * 0.012 + w * 0.042);
      tmp.o.updateMatrix();
      dots.current.setMatrixAt(i, tmp.o.matrix);
      dots.current.setColorAt(i, tmp.c.copy(tmp.dim).lerp(tmp.hot, w));

      const el = owner !== undefined && stage.labels[owner];
      if (!el) continue;
      tmp.v.copy(POINTS[i]).applyMatrix4(g.matrixWorld);
      tmp.n.copy(tmp.v).sub(tmp.o.position.setFromMatrixPosition(g.matrixWorld)).normalize();
      const facing = tmp.n.dot(camera.position.clone().sub(tmp.o.position).normalize());
      const front = smoothstep(facing, 0.02, 0.5) * smoothstep(onScreen, 0.75, 1);
      // Labels facing away cost nothing.
      el.style.visibility = front > 0.01 ? "visible" : "hidden";
      if (front <= 0.01) {
        el.style.opacity = "0";
        continue;
      }
      tmp.v.project(camera);
      const x = (tmp.v.x * 0.5 + 0.5) * size.width;
      const y = (-tmp.v.y * 0.5 + 0.5) * size.height - pageTop;
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-165%) scale(${(fitted * (0.8 + front * 0.2)).toFixed(3)})`;
      el.style.opacity = (front * (0.1 + w * 0.9)).toFixed(3);
    }
    dots.current.instanceMatrix.needsUpdate = true;
    dots.current.instanceColor.needsUpdate = true;
  });

  return (
    <group>
      <group ref={group}>
        <instancedMesh ref={dots} args={[undefined, undefined, NODES]} frustumCulled={false}>
          <sphereGeometry args={[1, 14, 10]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>
        <lineSegments geometry={links}>
          <lineBasicMaterial vertexColors transparent opacity={0.62} depthWrite={false} toneMapped={false} />
        </lineSegments>
        <mesh>
          <sphereGeometry args={[R * 0.97, 48, 32]} />
          <meshBasicMaterial ref={shell} transparent opacity={0.6} depthWrite={false} />
        </mesh>
      </group>
      <group ref={core}>
        <NexoraMark scale={0.62} />
      </group>
      {[[2.75, 1.35, 0.3]].map(([r, x, y]) => (
        <mesh key={r} rotation={[x, y, 0]}>
          <torusGeometry args={[r, 0.01, 6, 160]} />
          <meshBasicMaterial color="#6fa8f7" transparent opacity={0.6} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
