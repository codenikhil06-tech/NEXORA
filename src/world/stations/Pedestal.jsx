/* The selected service as an object on a lit pedestal. */
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SERVICE_MODELS } from "../models";
import { stage } from "../stage";

const { damp } = THREE.MathUtils;
const LIGHT = ["#ffffff", "#e6ebf3", "#d3dbe8"];
const DARK = ["#22386f", "#1a2c5b", "#132248"];

export default function Pedestal() {
  const items = useRef([]);
  const turn = useRef(null);
  const rings = useRef([]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    items.current.forEach((g, i) => {
      if (!g) return;
      const on = i === stage.service ? 1 : 0;
      const s = stage.still ? on : damp(g.userData.s ?? 0, on, on ? 5 : 11, dt);
      g.userData.s = s;
      g.visible = stage.warm || s > 0.02;
      g.scale.setScalar(stage.warm ? 1 : Math.max(s, 0.001));
      g.position.y = (1 - s) * (on ? 0.6 : -0.3);
      g.rotation.y = (1 - s) * (on ? -0.9 : 0.6);
    });
    turn.current.rotation.y = damp(turn.current.rotation.y, -0.35 + stage.pointer.x * 0.5, 3, dt);
    rings.current.forEach((r, i) => {
      if (r) r.children[0].material.color.set((stage.dark ? DARK : LIGHT)[i]);
    });
  });

  return (
    <group position-y={-0.35}>
      {[1.95, 2.25, 2.6].map((r, i) => (
        <group
          key={r}
          ref={(el) => {
            rings.current[i] = el;
          }}
          position-y={-0.12 - i * 0.24}
        >
          <mesh>
            <cylinderGeometry args={[r, r, 0.16, 80]} />
            <meshPhysicalMaterial metalness={0.1} roughness={0.35} clearcoat={0.6} />
          </mesh>
          <mesh rotation-x={Math.PI / 2} position-y={0.082}>
            <torusGeometry args={[r - 0.02, 0.012, 8, 120]} />
            <meshBasicMaterial color={i ? "#9fb0cf" : "#1f57d8"} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <group ref={turn}>
        {SERVICE_MODELS.map((Model, i) => (
          <group
            key={i}
            ref={(el) => {
              items.current[i] = el;
            }}
          >
            <Model />
          </group>
        ))}
      </group>
    </group>
  );
}
