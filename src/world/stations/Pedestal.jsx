/* The selected service as an object on a lit pedestal. */
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDark } from "../../lib/theme";
import { Glass, Pool } from "../glass";
import { SERVICE_MODELS } from "../models";
import { stage } from "../stage";

const { damp } = THREE.MathUtils;

export default function Pedestal() {
  const items = useRef([]);
  const turn = useRef(null);
  const dark = useDark();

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
  });

  return (
    <group position-y={-0.35}>
      <Pool size={9} opacity={0.4} position-y={-0.64} renderOrder={-4} />
      {[1.95, 2.25, 2.6].map((r, i) => (
        <group key={r} position-y={-0.12 - i * 0.24}>
          <mesh renderOrder={-i}>
            <cylinderGeometry args={[r, r, 0.17, 80]} />
            <Glass alpha={0.8} height={0.17} tone={i ? "clear" : "blue"} />
          </mesh>
          <mesh rotation-x={Math.PI / 2} position-y={0.085} renderOrder={-i}>
            <torusGeometry args={[r - 0.01, 0.014, 8, 120]} />
            <meshBasicMaterial color={dark ? "#7db8ff" : "#ffffff"} toneMapped={false} />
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
